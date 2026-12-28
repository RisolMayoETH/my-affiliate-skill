import { read, check } from "./project.mjs";
export const palettes = read(new URL("../config/palettes.json", import.meta.url));
function light(hex) {
  check(typeof hex === "string" && /^#[0-9a-f]{6}$/i.test(hex), "Use #RRGGBB");
  const linear = hex.slice(1).match(/../g).map(byte => {
    const v = parseInt(byte, 16) / 255;
    return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  });
  return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
}
export function contrast(a,b) {
  const x = light(a), y = light(b);
  return (Math.max(x,y) + .05) / (Math.min(x,y) + .05);
}
export function validateColors(p) {
  for (const [a,b] of [["ink","bg"],["muted","bg"],["accent","bg"],["onCta","cta"],["cta","bg"]])
    check(contrast(p[a], p[b]) >= 4.5, "Low contrast: " + a + "/" + b);
  return p;
}
// Product-edge contrast is a layout heuristic, not a promise of legibility on photos.
export function choose({palette = "legacy", productHex, category}) {
  if (palette === "legacy") return null;
  if (productHex !== undefined) light(productHex);
  let key = palette;
  if (key === "auto") {
    check(category === undefined || (Number.isInteger(category) && category >= 1 && category <= 8),
      "Use a category number from 1 to 8");
    const preference = [null, "oat-cherry", "sage-ink", "peach-cocoa", "oat-cherry",
      "lilac-berry", "butter-teal", "sage-ink", "ice-cobalt"][category] ?? "oat-cherry";
    const score = id => {
      const ratio = productHex ? contrast(productHex,palettes[id].bg) : 3;
      return Math.min(3,ratio) + (id === preference && ratio >= 3 ? 1 : 0)
        + Math.min(20,ratio)/100;
    };
    key = Object.keys(palettes).sort((a,b) => score(b) - score(a))[0];
  }
  check(typeof key === "string" && Object.hasOwn(palettes,key), "Unknown palette");
  const p = validateColors(palettes[key]);
  const edge = productHex ? contrast(productHex,p.bg) : null;
  return { key, ...p, productContrast: edge, checkEdges: edge === null || edge < 3 };
}
