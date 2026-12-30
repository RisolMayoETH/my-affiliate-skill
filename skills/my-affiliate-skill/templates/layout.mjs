// Approved 1080×1920 layout defaults. Offsets are relative to the old,
// unshifted template, not to a previously lowered project.
// Keep the stage backgrounds stationary. Change a copy of this file if
// real mobile overlays require a safer framing.
export const STUDIO_STAGE_OFFSET_Y = 192;
export const FIELD_LAYOUT = Object.freeze({
  7: Object.freeze({ titleY: 192, productY: 0, productScale: 1, ctaY: 192 }),
  8: Object.freeze({ titleY: 192, productY: 96, productScale: 1, ctaY: 192 }),
  9: Object.freeze({ titleY: 96, productY: 96, productScale: 0.9, ctaY: 192 }),
  10: Object.freeze({ titleY: 192, productY: 0, productScale: 0.9, ctaY: 192 }),
});
export function fieldLayout(style) {
  const layout = FIELD_LAYOUT[style];
  if (!layout) throw new Error("Unknown field layout: " + style);
  return layout;
}
