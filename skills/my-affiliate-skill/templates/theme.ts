import selected from "./theme.json";
type Theme = {
  bg: string; ink: string; muted: string; accent: string;
  cta: string; onCta: string;
};
export const theme = selected as Theme | null;
const p = theme;
export const onCta = p?.onCta ?? "#FFF";
export const inverse = p?.bg ?? "#FFF";
export const surface = p?.bg ?? "#FFF";
// Each style keeps its typography, geometry and animation. Swatches are product data.
export const overrides = p ? {
  bg: p.bg, ink: p.ink, forest: p.ink, inkSoft: p.muted, steel: p.muted, muted: p.muted,
  accent: p.accent, accentDeep: p.accent, sageAccent: p.accent, gold: p.accent,
  crimson: p.accent, cobalt: p.accent, white: p.bg,
  orange: p.cta, orangeBright: p.cta, ctaStart: p.cta, ctaEnd: p.cta,
  waveDeep: p.accent+"26", waveMid: p.accent+"19", waveLight: p.accent+"0D",
  markerYellow: p.accent+"22", markerSage: p.accent+"18", blue: p.accent,
  accentSoft: p.accent+"26", goldSoft: p.accent+"33", cobaltSoft: p.accent+"1F",
  hairline: p.ink+"33", divider: p.ink+"24", marqueeRgba: p.accent+"14",
  haloOuter: p.accent+"38", haloInner: p.ink+"1F", hlBg: p.accent+"12"
} : {};
