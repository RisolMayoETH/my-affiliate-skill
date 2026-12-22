/**
 * Style6FemmeChicTemplate.tsx
 * STYLE 6 — FEMME CHIC / BOUTIQUE LOOKBOOK (Dedicated Women-Targeted Track)
 *
 * Designed specifically for Women-Targeted Shopee Video & TikTok Affiliate products:
 *   - Sepatu wanita (heels, flatshoes, loafers, sandals, clogs)
 *   - Baju wanita (blouse, cardigan, dress, outerwear, hijab)
 *   - Celana wanita (kulot, jeans, rok)
 *   - Tas wanita, skincare, beauty & personal care
 *
 * Design Signature (100% NO-BOX, Anti-AI-Pill, Chroma-Key Ready):
 *  - 4 Solid Seamless Feminine Boutique Backdrops: "blush-rose" | "warm-cream" | "lavender-mist" | "sage-silk"
 *  - Product photos generated on solid green chroma-key background with built-in soft contact shadow; ONLY green is keyed out via
 *    scripts/chroma-key-green-shadow.py (preserving the product's own shadow semi-transparent and natural)
 *  - NO template CSS drop-shadow (shadow comes purely from the cutout PNG), ZERO white circle, ZERO moving box!
 *  - Typography: Instrument Serif Italic + Plus Jakarta Sans (clean proportional luxury lookbook)
 *  - Delicate Hairline Eyebrows + Diamond Occasion Strip + Clean SwatchDots (ZERO generic white bordered pills with checkmarks!)
 *  - Shopee Video 20:9 Safe Zone (x=135..915, y=218..1118), ZERO mid-video bottom bars in Scenes 1-3
 *  - Adaptive Pacing Ready: wire S1..S4 directly from SCENES / TOTAL_FRAMES in ./<slug>Transcript
 *  - Platform CTA note: Shopee uses "keranjang bawah" + bottom-left arrow; swap wording & soften pulse for TikTok "keranjang kuning"
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
// import { SCENES, TOTAL_FRAMES } from "./<slug>Transcript";

const SLUG = "product_slug";
const TOTAL_FRAMES = 690; // Replace with imported TOTAL_FRAMES (supports 14-35s adaptive pacing)

// Pick curated feminine palette matching product mood (references/09-category-and-women-audience-engine.md):
//  - "blush-rose"    : Heels, flatshoes, Mary Jane, dresses, feminine bags, makeup
//  - "warm-cream"    : Kulot, blouses, knitwear, loafers, hijab, earth-tone fashion
//  - "lavender-mist" : Skincare, haircare, beauty tools, pastel accessories
//  - "sage-silk"     : Casual daily wear, modest fashion, linen sets, clean beauty
type FemmePaletteKey = "blush-rose" | "warm-cream" | "lavender-mist" | "sage-silk";
const PALETTE_MODE: FemmePaletteKey = "blush-rose";

interface FemmePalette {
  bg: string;
  ink: string;
  inkSoft: string;
  accent: string;
  accentSoft: string;
  hairline: string;
  ctaStart: string;
  ctaEnd: string;
}

const FEMME_PALETTES: Record<FemmePaletteKey, FemmePalette> = {
  "blush-rose": {
    bg: "#FADCE6",
    ink: "#4A1D35",
    inkSoft: "#7A4860",
    accent: "#BE7487",
    accentSoft: "rgba(190,116,135,0.16)",
    hairline: "rgba(74,29,53,0.20)",
    ctaStart: "#EE4D2D",
    ctaEnd: "#FF6A45",
  },
  "warm-cream": {
    bg: "#F5E9DC",
    ink: "#2C1E1A",
    inkSoft: "#6E5449",
    accent: "#B68256",
    accentSoft: "rgba(182,130,86,0.16)",
    hairline: "rgba(44,30,26,0.18)",
    ctaStart: "#EE4D2D",
    ctaEnd: "#FF6A45",
  },
  "lavender-mist": {
    bg: "#EAE2FB",
    ink: "#2E1E4A",
    inkSoft: "#66528A",
    accent: "#7858BA",
    accentSoft: "rgba(120,88,186,0.15)",
    hairline: "rgba(46,30,74,0.18)",
    ctaStart: "#EE4D2D",
    ctaEnd: "#FF6A45",
  },
  "sage-silk": {
    bg: "#E2F0E8",
    ink: "#1B3B33",
    inkSoft: "#4C6E65",
    accent: "#B38E58",
    accentSoft: "rgba(179,142,88,0.16)",
    hairline: "rgba(27,59,51,0.18)",
    ctaStart: "#EE4D2D",
    ctaEnd: "#FF6A45",
  },
};

const P = FEMME_PALETTES[PALETTE_MODE];

const S1_DUR = 165;
const S2_START = 165;
const S2_DUR = 195;
const S3_START = 360;
const S3_DUR = 150;
const S4_START = 510;
const S4_DUR = Math.max(180, TOTAL_FRAMES - S4_START);

const FONTS = {
  serif: "'Instrument Serif', Georgia, serif",
  sans: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
};

// Shopee Video 20:9 Safe Zone Lock (x=135..915, y=218..1118)
const SAFE_L = 135;
const SAFE_W = 780;
const SAFE_CX = SAFE_L + SAFE_W / 2; // 525
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');
    * { box-sizing: border-box; }
  `}</style>
);

const BoutiqueCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: P.bg,
      overflow: "hidden",
    }}
  >
    {/* Whisper-thin top boutique shimmer hairline */}
    <div
      style={{
        position: "absolute",
        left: SAFE_L + 160,
        width: SAFE_W - 320,
        top: 202,
        height: 1.5,
        background: `linear-gradient(90deg, transparent, ${P.accent}, transparent)`,
        opacity: 0.65,
        pointerEvents: "none",
      }}
    />
    {/* Delicate editorial L corner brackets (non-boxed framing accent) */}
    <div
      style={{
        position: "absolute",
        left: SAFE_L + 6,
        top: 204,
        width: 18,
        height: 18,
        borderTop: `1.5px solid ${P.hairline}`,
        borderLeft: `1.5px solid ${P.hairline}`,
        pointerEvents: "none",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: SAFE_L + SAFE_W - 24,
        top: 204,
        width: 18,
        height: 18,
        borderTop: `1.5px solid ${P.hairline}`,
        borderRight: `1.5px solid ${P.hairline}`,
        pointerEvents: "none",
      }}
    />
    {children}
  </AbsoluteFill>
);

type LookbookMotion = "silkFlash" | "silkFloat" | "lookbookGlide" | "detailZoom" | "runwayPan" | "softPullOut";

const LookbookProduct: React.FC<{
  src: string;
  top?: number;
  width?: number;
  height?: number;
  startFrame?: number;
  duration?: number;
  mode?: LookbookMotion;
  origin?: string;
}> = ({
  src,
  top = 262,
  width = 920,
  height = 920,
  startFrame = 0,
  duration = 75,
  mode = "silkFloat",
  origin = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, f - startFrame);
  const enter = spring({ frame: lf, fps, config: { damping: 18, stiffness: 165 } });

  let tx = 0;
  let ty = 0;
  let rot = 0;
  let scale = 1;
  const floatY = mode === "runwayPan" ? 0 : Math.sin(lf * 0.085) * 4;

  if (mode === "silkFlash") {
    scale = interpolate(lf, [0, duration], [1.06, 1.0], clamp);
  } else if (mode === "silkFloat") {
    ty = interpolate(enter, [0, 1], [34, 0]);
    scale = interpolate(enter, [0, 1], [0.92, 1.0]) * interpolate(lf, [0, duration], [0.99, 1.04], clamp);
  } else if (mode === "lookbookGlide") {
    tx = interpolate(enter, [0, 1], [150, 0]);
    rot = interpolate(enter, [0, 1], [2.2, 0]);
    scale = interpolate(lf, [0, duration], [1.0, 1.05], clamp);
  } else if (mode === "detailZoom") {
    ty = interpolate(enter, [0, 1], [16, 0]);
    scale = interpolate(lf, [0, duration], [1.04, 1.26], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "runwayPan") {
    tx = interpolate(lf, [0, duration], [78, -78], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    scale = 1.15;
  } else if (mode === "softPullOut") {
    scale = interpolate(lf, [0, duration], [1.11, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) });
  }

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_CX - width / 2,
        top,
        width,
        height,
        transformOrigin: origin,
        transform: `translate3d(${tx}px, ${ty + floatY}px, 0) scale(${scale}) rotate(${rot}deg)`,
        opacity: mode === "silkFlash" ? 1 : interpolate(enter, [0, 0.28], [0, 1], clamp),
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
};

const SilkWipe: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 13], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
  if (p >= 1) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: interpolate(p, [0, 1], [0, 1080]),
          width: 1080,
          background: P.bg,
          opacity: 0.94,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: interpolate(p, [0, 1], [-4, 1076]),
          width: 4,
          background: P.accent,
        }}
      />
    </AbsoluteFill>
  );
};

const EditorialEyebrow: React.FC<{ delay?: number; children: React.ReactNode }> = ({ delay = 0, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 18, stiffness: 190 } });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        opacity: interpolate(p, [0, 0.35], [0, 1], clamp),
        transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
      }}
    >
      <span style={{ width: 28, height: 1.5, background: P.accent, display: "inline-block" }} />
      <span
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: "0.18em",
          color: P.accent,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </span>
      <span style={{ width: 28, height: 1.5, background: P.accent, display: "inline-block" }} />
    </div>
  );
};

const SoftFadeLine: React.FC<{ delay?: number; children: React.ReactNode }> = ({ delay = 0, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 18, stiffness: 185 } });
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 0.32], [0, 1], clamp),
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
      }}
    >
      {children}
    </div>
  );
};

// Scene 1: Graceful Lookbook Opener — 3-angle silk flash (0..18) + Hook Headline -> Hero Reveal
const Scene1LookbookHook: React.FC = () => {
  const f = useCurrentFrame();
  const flashes = ["05-angle.png", "02-angle.png", "08-angle.png"];
  const isFlash = f < 18;
  const flashIdx = Math.min(2, Math.floor(f / 6));
  const mid = Math.round(S1_DUR * 0.56);
  const swapOut = interpolate(f, [mid - 8, mid + 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

  return (
    <BoutiqueCanvas>
      {isFlash ? (
        <LookbookProduct key={`f1-${flashIdx}`} src={`${SLUG}/studio/${flashes[flashIdx]}`} startFrame={flashIdx * 6} duration={6} mode="silkFlash" />
      ) : f < mid ? (
        <LookbookProduct key="s1-a" src={`${SLUG}/studio/01-angle.png`} startFrame={18} duration={mid - 18} mode="silkFloat" />
      ) : (
        <LookbookProduct key="s1-b" src={`${SLUG}/studio/05-angle.png`} startFrame={mid} duration={S1_DUR - mid} mode="lookbookGlide" />
      )}

      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 222, textAlign: "center" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            opacity: interpolate(swapOut, [0, 0.85], [1, 0], clamp),
            transform: `translateY(${interpolate(swapOut, [0, 1], [0, -28])}px)`,
          }}
        >
          <EditorialEyebrow delay={2}>DAILY PICK</EditorialEyebrow>
          <SoftFadeLine delay={6}>
            <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 64, lineHeight: 0.98, color: P.ink, marginTop: 6, whiteSpace: "nowrap" }}>
              Rapi tanpa ribet?
            </div>
          </SoftFadeLine>
        </div>

        {f >= mid && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 0 }}>
            <EditorialEyebrow delay={mid + 2}>SILUET BERSIH</EditorialEyebrow>
            <SoftFadeLine delay={mid + 6}>
              <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 52, lineHeight: 1.04, letterSpacing: "-0.02em", color: P.ink, marginTop: 6, whiteSpace: "nowrap" }}>
                NAMA PRODUK WANITA
              </div>
            </SoftFadeLine>
          </div>
        )}
      </div>
    </BoutiqueCanvas>
  );
};

// Scene 2: Craft, Silhouette & Fit Proof (2 calm headlines over 3 snappy visual angles)
const Scene2SilhouetteProof: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S2_DUR * 0.36);
  const c2 = Math.round(S2_DUR * 0.68);
  const beats = [
    { from: 0, img: "03-angle.png", mode: "detailZoom" as LookbookMotion, origin: "50% 52%" },
    { from: c1, img: "02-angle.png", mode: "lookbookGlide" as LookbookMotion, origin: "50% 50%" },
    { from: c2, img: "06-angle.png", mode: "detailZoom" as LookbookMotion, origin: "50% 58%" },
  ];
  let pIdx = 0;
  for (let i = 0; i < beats.length; i++) if (f >= beats[i].from) pIdx = i;
  const b = beats[pIdx];
  const nextFrom = pIdx + 1 < beats.length ? beats[pIdx + 1].from : S2_DUR;
  const isSecond = f >= Math.round(S2_DUR * 0.52);

  return (
    <BoutiqueCanvas>
      <LookbookProduct key={`s2-${pIdx}`} src={`${SLUG}/studio/${b.img}`} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <div key={isSecond ? "h2" : "h1"} style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 222, textAlign: "center" }}>
        <EditorialEyebrow delay={isSecond ? Math.round(S2_DUR * 0.52) + 2 : 2}>
          {isSecond ? "DETAIL & POTONGAN" : "FITUR UTAMA"}
        </EditorialEyebrow>
        <SoftFadeLine delay={isSecond ? Math.round(S2_DUR * 0.52) + 6 : 6}>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 58, lineHeight: 1.0, color: P.ink, marginTop: 4, whiteSpace: "nowrap" }}>
            {isSecond ? "Jatuhnya tetap rapi" : "Nyaman dipakai gerak"}
          </div>
        </SoftFadeLine>
        <SoftFadeLine delay={isSecond ? Math.round(S2_DUR * 0.52) + 12 : 12}>
          <div style={{ fontFamily: FONTS.sans, fontWeight: 600, fontSize: 25, color: P.inkSoft, marginTop: 8, whiteSpace: "nowrap" }}>
            {isSecond ? "Ganti ke manfaat terverifikasi produk" : "Detail bersih dari samping & depan"}
          </div>
        </SoftFadeLine>
      </div>
      <SilkWipe />
    </BoutiqueCanvas>
  );
};

// Scene 3: Mix-and-Match Versatility (customize OccasionStrip ONLY to verified occasions)
const Scene3MixAndMatch: React.FC = () => {
  const f = useCurrentFrame();
  const mid = Math.round(S3_DUR * 0.5);
  const occasions = ["NGANTOR", "KULIAH", "HANGOUT"]; // Customize per product!

  return (
    <BoutiqueCanvas>
      {f < mid ? (
        <LookbookProduct key="s3-a" src={`${SLUG}/studio/07-angle.png`} startFrame={0} duration={mid} mode="silkFloat" />
      ) : (
        <LookbookProduct key="s3-b" src={`${SLUG}/studio/08-angle.png`} startFrame={mid} duration={S3_DUR - mid} mode="lookbookGlide" />
      )}
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 222, textAlign: "center" }}>
        <EditorialEyebrow delay={2}>MIX &amp; MATCH</EditorialEyebrow>
        <SoftFadeLine delay={6}>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 58, lineHeight: 1.0, color: P.ink, marginTop: 4, whiteSpace: "nowrap" }}>
            Satu item, banyak gaya
          </div>
        </SoftFadeLine>
        <SoftFadeLine delay={12}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 18, marginTop: 12 }}>
            {occasions.map((item, idx) => (
              <React.Fragment key={item}>
                <span style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 21, letterSpacing: "0.14em", color: P.inkSoft }}>
                  {item}
                </span>
                {idx < occasions.length - 1 && (
                  <span style={{ color: P.accent, fontSize: 16 }}>◇</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </SoftFadeLine>
      </div>
      <SilkWipe />
    </BoutiqueCanvas>
  );
};

// Scene 4: Clean SwatchDots + Early Click-Curiosity CTA (Shopee "keranjang bawah" / TikTok "keranjang kuning")
const Scene4LookbookCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(S4_DUR * 0.40);
  const idx = f < b1 ? 0 : 1;
  const ctaDelay = 34;
  const ctaIn = spring({ frame: Math.max(0, f - ctaDelay), fps, config: { damping: 14, stiffness: 205 } });
  const ctaBeat = f > ctaDelay + 14 ? 1 + 0.022 * Math.sin((f - (ctaDelay + 14)) * 0.21) : 1;
  const shineX = interpolate(Math.max(0, f - ctaDelay) % 58, [0, 28], [-220, 820], clamp);
  const arrowNudge = Math.sin(f * 0.26) * 4;

  // Customize swatches ONLY to verified product colorways from screenshots
  const swatches = [
    { lbl: "CREAM", hex: "#E8DDD0" },
    { lbl: "HITAM", hex: "#1F1F23" },
    { lbl: "MOCHA", hex: "#9E7B66" },
  ];

  return (
    <BoutiqueCanvas>
      <LookbookProduct
        key={`s4-${idx}`}
        src={`${SLUG}/studio/04-angle.png`}
        top={236}
        width={940}
        height={900}
        startFrame={idx === 0 ? 0 : b1}
        duration={idx === 0 ? b1 : S4_DUR - b1}
        mode={idx === 0 ? "runwayPan" : "softPullOut"}
      />

      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 220, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <EditorialEyebrow delay={2}>PILIHAN WARNA</EditorialEyebrow>
        <SoftFadeLine delay={6}>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 58, lineHeight: 1.0, color: P.ink, marginTop: 4, whiteSpace: "nowrap" }}>
            Cek warna &amp; size chart
          </div>
        </SoftFadeLine>
        {/* Minimal dot swatches (ZERO bordered white SaaS pills!) */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 28, marginTop: 14 }}>
          {swatches.map((sw, sIdx) => {
            const pop = spring({ frame: Math.max(0, f - (10 + sIdx * 8)), fps, config: { damping: 14, stiffness: 220 } });
            return (
              <div
                key={sw.lbl}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: interpolate(pop, [0, 0.3], [0, 1], clamp),
                  transform: `scale(${interpolate(pop, [0, 1], [0.75, 1])})`,
                }}
              >
                <span
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: sw.hex,
                    border: `1.5px solid ${P.hairline}`,
                    display: "inline-block",
                  }}
                />
                <span style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 18, letterSpacing: "0.08em", color: P.ink }}>
                  {sw.lbl}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Single-line zero-pressure Click-Curiosity CTA — adapt text for TikTok ("keranjang kuning") */}
      <div style={{ position: "absolute", left: SAFE_L + 8, width: SAFE_W - 16, top: 996 }}>
        <div
          style={{
            position: "relative",
            padding: "24px 24px",
            borderRadius: 28,
            background: `linear-gradient(135deg, ${P.ctaStart}, ${P.ctaEnd})`,
            boxShadow: "0 18px 40px rgba(238,77,45,0.34)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            overflow: "hidden",
            transform: `translateY(${interpolate(ctaIn, [0, 1], [54, 0])}px) scale(${ctaBeat})`,
            opacity: interpolate(ctaIn, [0, 0.25], [0, 1], clamp),
          }}
        >
          <div style={{ position: "absolute", top: -40, left: shineX, width: 90, height: 180, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.38), transparent)", transform: "skewX(-22deg)" }} />
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none" style={{ transform: `translate3d(${-arrowNudge}px, ${arrowNudge}px, 0)`, flexShrink: 0 }}>
            <path d="M17 7L7 17M7 9v8h8" stroke="#FFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 30, color: "#FFF", lineHeight: 1.0, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
            INTIP WARNA &amp; SIZE DI BAWAH
          </span>
        </div>
      </div>
      <SilkWipe />
    </BoutiqueCanvas>
  );
};

export const Style6FemmeChicTemplate: React.FC = () => (
  <AbsoluteFill style={{ background: P.bg }}>
    <FontLoader />
    <Sequence from={0} durationInFrames={S1_DUR}><Scene1LookbookHook /></Sequence>
    <Sequence from={S2_START} durationInFrames={S2_DUR}><Scene2SilhouetteProof /></Sequence>
    <Sequence from={S3_START} durationInFrames={S3_DUR}><Scene3MixAndMatch /></Sequence>
    <Sequence from={S4_START} durationInFrames={S4_DUR}><Scene4LookbookCTA /></Sequence>

    <Audio
      src={staticFile(`${SLUG}/audio/bgm-femme.mp3`)}
      volume={(f) => Math.min(interpolate(f, [0, 16], [0, 0.14], clamp), interpolate(f, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0.14, 0], clamp))}
      loop
    />
    <Sequence from={8}><Audio src={staticFile(`${SLUG}/audio/${SLUG}-vo.mp3`)} volume={1.0} /></Sequence>
    <Sequence from={S2_START - 1} durationInFrames={26}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.34} /></Sequence>
    <Sequence from={S3_START - 1} durationInFrames={26}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.34} /></Sequence>
    <Sequence from={S4_START - 1} durationInFrames={26}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.36} /></Sequence>
    <Sequence from={S4_START + 34} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-chime-brand.mp3`)} volume={0.44} /></Sequence>
  </AbsoluteFill>
);
