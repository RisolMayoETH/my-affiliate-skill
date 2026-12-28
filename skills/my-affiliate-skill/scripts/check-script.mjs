import { isProof } from "./plan-content.mjs";
import { read, check } from "./project.mjs";
import { pathToFileURL } from "node:url";
export function review({ scores, unsupportedClaims, opening, proof, buyerReview }) {
  check(
    Array.isArray(scores) &&
      scores.length === 10 &&
      scores.every((v) => Number.isInteger(v) && v >= 1 && v <= 10),
    "Need 10 rubric scores, 1–10",
  );
  check(
    Array.isArray(unsupportedClaims) &&
      Array.isArray(proof) &&
      proof.length &&
      proof.every((p) => p.claim?.trim() && p.source?.trim()),
    "List claim sources and unresolved claims",
  );
  check(
    ["firstFrame", "reveal", "payoff"].every((k) => opening?.[k]?.trim()),
    "Missing first 3 seconds plan",
  );
  const total = scores.reduce((a, b) => a + b, 0);
  const reasons = [];
  if (total < 80) reasons.push("Total below 80");
  if (scores[5] < 9) reasons.push("Credibility below 9");
  if (scores.some((v) => v < 7)) reasons.push("Category below 7");
  if (unsupportedClaims.length) reasons.push("Unverified claims");
  if (opening.readableMuted !== true) reasons.push("Opening unclear on mute");
  if (buyerReview !== undefined) {
    const required = ["objection","weakLine","revision","reasonToClick"];
    if (!required.every(k => typeof buyerReview?.[k] === "string" && buyerReview[k].trim()))
      reasons.push("Incomplete skeptical buyer review");
    if (buyerReview?.standalone !== true || buyerReview?.decisionAnswered !== true)
      reasons.push("Resolve the decision in this video");
    if (buyerReview?.destinationChecked !== true) reasons.push("Check CTA destination");
    if (!proof.every(p => isProof({...p, fact:p.claim, claim:p.type})))
      reasons.push("Claim type or source cannot support this proof");
  } else if (proof.some(p => p.kind || p.type)) {
    reasons.push("Typed proof requires buyerReview");
  }
  return { total, pass: !reasons.length, reasons };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const result = review(read(process.argv[2]));
  console.log(JSON.stringify(result, null, 2));
  if (!result.pass) process.exitCode = 1;
}
