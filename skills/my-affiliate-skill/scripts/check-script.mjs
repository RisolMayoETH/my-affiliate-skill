import { read, check } from "./project.mjs";
import { pathToFileURL } from "node:url";
export function review({ scores, unsupportedClaims, opening, proof }) {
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
