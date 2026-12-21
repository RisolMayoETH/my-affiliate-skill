/**
 * Style1BrightBlueTemplate.tsx
 * Reference Drop-In Seamless Studio Remotion Composition (9:16 Native Vertical, 1080x1920 @ 30fps)
 * Implements 100% of my-affiliate-skill permanent rules + 5 Click-Curiosity Video Upgrades:
 *  - Tight 18-24s high-retention arc (default 23.0s / 690f) so curiosity peaks right at Scene 4
 *  - Full Sky-Blue Studio Gradient (NO boxed frames) + Feathered Softbox Spotlight AntiBleedShield
 *  - mixBlendMode: "multiply" on outer transformed wrapper div (keeps Muse #FFFFFF photos seamless)
 *  - Shopee Video 20:9 Safe Zone (x=135..915, y=228..1118) & ZERO mid-video bottom bars in Scenes 1-3
 *  - 2 Dynamic Opening Hook Modes: "curiosity-open-loop" OR "pain-slash" (after 0.0-0.8s 4-angle flash)
 *  - Decoupled Cadence: fast product cuts (1.8-2.4s) under calm readable headlines (3.5-4.8s)
 *  - Trigger-Matched Scene 4 visuals (Rp ??.??? mystery tag, + WARNA LAIN Zeigarnik pill, spy/check headers)
 *  - Early-entry single-line Click-Curiosity CTA (~4.8s hold) with bottom-left diagonal arrow (↙) aimed at Shopee's basket
 *  - Adaptive pacing note: defaults to 23s / 690f; swap to imported SCENES/TOTAL_FRAMES for 3–5 beat scripts (14–35s)
 *  - Platform CTA note: Shopee uses "keranjang bawah" / ↙ bottom-left arrow; adapt wording & cue for TikTok "keranjang kuning"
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

// Replace with your generated transcript import:
// import { TOTAL_FRAMES } from "./<slug>Transcript";
const TOTAL_FRAMES = 690; // 23.0s @ 30fps (18-24s high-retention Click-Curiosity target)

// Pick the next color from the 10 Bright Blue Palette (references/01-rules-and-preferences.md)
const C = {
  blue: "#5BB8F0",
  blueMid: "#87CEEB",
  blueCenter: "#CFEBFB",
  accent: "#0369A1",
  ink: "#0F172A",
  crimson: "#E11D48",
  marqueeRgba: "rgba(3,105,161,0.10)",
  haloOuter: "rgba(3,105,161,0.38)",
  haloInner: "rgba(15,23,42,0.18)",
  hlBg: "rgba(91,184,240,0.45)",
  orange: "#EE4D2D",
  orangeBright: "#FF6633",
};

const SLUG = "product_slug"; // Replace with your product asset folder slug

// Rotate between "curiosity-open-loop" (watch-to-end puzzle) and "pain-slash" (relatable problem)
const HOOK_STYLE = "curiosity-open-loop" as "curiosity-open-loop" | "pain-slash";

// Rotate across 6 Behavioral Click-Curiosity Triggers (references/06-hook-library-and-layout-variants.md)
type Scene4VisualMode = "swatches" | "price-mystery" | "swatches-plus" | "pill";
interface CuriosityTriggerPreset {
  name: string;
  scene4Headline: string;
  scene4Pill?: string;
  visualMode: Scene4VisualMode;
  ctaLabel: string;
}

const CURIOSITY_TRIGGERS: readonly CuriosityTriggerPreset[] = [
  {
    name: "Zero-Pressure Permission",
    scene4Headline: "PENASARAN HARGANYA?",
    visualMode: "swatches",
    ctaLabel: "NGGAK HARUS BELI, INTIP AJA",
  },
  {
    name: "Price-Shock Open Loop",
    scene4Headline: "TEBAK HARGANYA BERAPA?",
    visualMode: "price-mystery",
    ctaLabel: "TEBAK HARGANYA? CEK DI BAWAH",
  },
  {
    name: "Unseen-Variant Curiosity",
    scene4Headline: "PILIHAN WARNA CAKEP",
    visualMode: "swatches-plus",
    ctaLabel: "INTIP WARNA LAINNYA DI BAWAH",
  },
  {
    name: "Product Detail Check",
    scene4Headline: "CEK DETAIL PRODUKNYA",
    // Only mention buyer photos/reviews if verified on the supplied listing!
    scene4Pill: "LIHAT INFO LENGKAP DI KERANJANG",
    visualMode: "pill",
    ctaLabel: "INTIP PRODUKNYA DI BAWAH",
  },
  {
    name: "Personal Status Check",
    scene4Headline: "UKURANMU MASIH READY?",
    visualMode: "swatches",
    ctaLabel: "CEK UKURANMU MASIH ADA?",
  },
  {
    name: "Micro-Commitment Save",
    scene4Headline: "BIAR NGGAK LUPA NANTI",
    scene4Pill: "SIMPAN DULU DI KERANJANG",
    visualMode: "pill",
    ctaLabel: "SIMPAN DULU BIAR NGGAK HILANG",
  },
];

const CTA_TRIGGER_IDX = 1; // 0..5 — rotate sequentially per video!
const ACTIVE_TRIGGER = CURIOSITY_TRIGGERS[CTA_TRIGGER_IDX] ?? CURIOSITY_TRIGGERS[0];

const FONTS = {
  headline: "'Anton', Impact, sans-serif",
  body: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
};

// Shopee Video 20:9 Safe Zone Lock (NEVER place critical UI outside x=135..915, y=228..1118)
const SAFE_L = 135;
const SAFE_W = 780;
const SAFE_CX = SAFE_L + SAFE_W / 2; // 525
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@600;700;800;900&display=swap');
    * { box-sizing: border-box; }
  `}</style>
);

const StageCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, ${C.blue} 0%, ${C.blueMid} 24%, ${C.blueCenter} 50%, ${C.blueMid} 76%, ${C.blue} 100%)`,
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

const KineticMarquee: React.FC<{ text: string; top: number; speed?: number }> = ({
  text, top, speed = 2.5,
}) => {
  const f = useCurrentFrame();
  const shift = speed >= 0 ? -((f * speed) % 920) : -920 + ((f * Math.abs(speed)) % 920);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, overflow: "hidden", whiteSpace: "nowrap", pointerEvents: "none" }}>
      <div
        style={{
          display: "inline-block",
          transform: `translateX(${shift}px)`,
          fontFamily: FONTS.headline,
          fontSize: 146,
          letterSpacing: "0.06em",
          color: C.marqueeRgba,
        }}
      >
        {`${text}   •   ${text}   •   ${text}   •   ${text}`}
      </div>
    </div>
  );
};

// Feathered softbox studio spotlight shield ABOVE marquees and DIRECTLY BEHIND multiply product
const AntiBleedShield: React.FC<{ cy?: number; r?: number }> = ({ cy = 725, r = 380 }) => (
  <div
    style={{
      position: "absolute",
      left: SAFE_CX - r,
      top: cy - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: "radial-gradient(circle closest-side, rgba(255,255,255,0.98) 44%, rgba(255,255,255,0.84) 64%, rgba(255,255,255,0.34) 82%, rgba(255,255,255,0) 100%)",
      pointerEvents: "none",
    }}
  />
);

const StudioHalo: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, pointerEvents: "none", transform: `rotate(${f * 0.72}deg)` }}>
      <svg width={r * 2} height={r * 2} viewBox={`0 0 ${r * 2} ${r * 2}`}>
        <circle cx={r} cy={r} r={r - 6} fill="none" stroke={C.haloOuter} strokeWidth={3.5} />
        <circle cx={r} cy={r} r={r * 0.85} fill="none" stroke={C.haloInner} strokeWidth={2.3} strokeDasharray="18 12" />
      </svg>
    </div>
  );
};

type MotionMode = "popUp" | "popTilt" | "slideLeft" | "slideRight" | "detailZoom" | "panAcross" | "pullOut" | "flash";

const DynamicProduct: React.FC<{
  src: string;
  top?: number;
  width?: number;
  height?: number;
  startFrame?: number;
  duration?: number;
  mode?: MotionMode;
  origin?: string;
}> = ({
  src, top = 420, width = 760, height = 615, startFrame = 0, duration = 64, mode = "popUp", origin = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, f - startFrame);
  const enter = spring({ frame: lf, fps, config: { damping: 13, stiffness: 235 } });

  let tx = 0;
  let ty = 0;
  let rot = 0;
  let baseScale = 1;
  let zoom = 1;
  const floatY = mode === "flash" || mode === "panAcross" ? 0 : Math.sin(lf * 0.12) * 5;

  if (mode === "flash") {
    baseScale = interpolate(lf, [0, 6], [1.08, 0.96], clamp);
  } else if (mode === "slideRight") {
    tx = interpolate(enter, [0, 1], [170, 0]);
    rot = interpolate(enter, [0, 1], [6, 0]);
    baseScale = interpolate(enter, [0, 1], [0.88, 1]);
    zoom = interpolate(lf, [0, duration], [0.97, 1.07], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "slideLeft") {
    tx = interpolate(enter, [0, 1], [-170, 0]);
    rot = interpolate(enter, [0, 1], [-6, 0]);
    baseScale = interpolate(enter, [0, 1], [0.88, 1]);
    zoom = interpolate(lf, [0, duration], [0.97, 1.07], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "popTilt") {
    ty = interpolate(enter, [0, 1], [76, 0]);
    rot = interpolate(enter, [0, 1], [-8, 0]);
    baseScale = interpolate(enter, [0, 1], [0.76, 1]);
    zoom = interpolate(lf, [0, duration], [0.98, 1.1], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "detailZoom") {
    ty = interpolate(enter, [0, 1], [34, 0]);
    baseScale = interpolate(enter, [0, 1], [0.94, 1]);
    zoom = interpolate(lf, [0, duration], [1.04, 1.32], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "panAcross") {
    tx = interpolate(lf, [0, duration], [105, -105], { ...clamp, easing: Easing.inOut(Easing.sin) });
    baseScale = interpolate(enter, [0, 1], [1.12, 1.24]);
  } else if (mode === "pullOut") {
    ty = interpolate(enter, [0, 1], [36, 0]);
    zoom = interpolate(lf, [0, duration], [1.14, 0.99], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else {
    ty = interpolate(enter, [0, 1], [65, 0]);
    baseScale = interpolate(enter, [0, 1], [0.85, 1]);
    zoom = interpolate(lf, [0, duration], [0.96, 1.06], { ...clamp, easing: Easing.out(Easing.cubic) });
  }

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_CX - width / 2,
        top,
        width,
        height,
        mixBlendMode: "multiply", // MUST be on the outer transformed wrapper div!
        transformOrigin: origin,
        transform: `translate3d(${tx}px, ${ty + floatY}px, 0) scale(${baseScale * zoom}) rotate(${rot}deg)`,
        opacity: mode === "flash" ? 1 : interpolate(enter, [0, 0.22], [0, 1], clamp),
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
    </div>
  );
};

const MaskedLine: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 16, stiffness: 230 } });
  return (
    <div style={{ overflow: "hidden", paddingBottom: 10, marginBottom: -10 }}>
      <div style={{ transform: `translateY(${interpolate(p, [0, 1], [76, 0])}px)`, opacity: interpolate(p, [0, 0.28], [0, 1], clamp) }}>
        {children}
      </div>
    </div>
  );
};

// Style 1 solid typographic highlight tag (NOT a white bordered SaaS/Tailwind pill with checkmark icon)
const PopPill: React.FC<{ delay: number; bg: string; color?: string; children: React.ReactNode }> = ({
  delay, bg, color = "#FFF", children,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 13, stiffness: 245 } });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 24px",
        borderRadius: 999,
        background: bg,
        color,
        fontFamily: FONTS.body,
        fontWeight: 900,
        fontSize: 23,
        boxShadow: "0 10px 24px rgba(11,30,56,0.16)",
        transform: `scale(${interpolate(s, [0, 1], [0.55, 1])})`,
        opacity: interpolate(s, [0, 0.24], [0, 1], clamp),
      }}
    >
      {children}
    </div>
  );
};

const SlashWipe: React.FC<{ colorA?: string; colorB?: string }> = ({ colorA = C.blue, colorB = C.ink }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 13], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
  if (p >= 1) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -200, left: interpolate(p, [0, 1], [-220, 1380]), width: 420, height: 2350, background: colorA, transform: "skewX(-12deg)" }} />
      <div style={{ position: "absolute", top: -200, left: interpolate(p, [0, 1], [-360, 1260]), width: 100, height: 2350, background: colorB, transform: "skewX(-12deg)" }} />
    </AbsoluteFill>
  );
};

// Scene 1 (0..174f = 5.8s): 4-Angle Rapid Flash (0..24) + 2 Snappy Cuts + Curiosity Open-Loop OR Pain-Slash Hook
const Scene1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flashes = ["02-side.png", "03-feature.png", "05-alt1.png", "06-alt2.png"];
  const isFlash = f < 24;
  const flashIdx = Math.min(3, Math.floor(f / 6));
  const mid = 94;
  const slash = interpolate(f, [66, 80], [0, 1], clamp);
  const swapOut = interpolate(f, [mid - 10, mid + 2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const solIn = spring({ frame: Math.max(0, f - mid), fps, config: { damping: 13, stiffness: 230 } });
  const hlBar = interpolate(f, [mid + 12, mid + 32], [0, 100], clamp);
  const pulseQ = 1 + 0.04 * Math.sin(f * 0.25);

  return (
    <StageCanvas>
      <KineticMarquee text="TAGLINE PRODUK" top={475} speed={2.6} />
      <KineticMarquee text="NYAMAN & PRAKTIS" top={735} speed={-2.0} />
      <AntiBleedShield cy={735} r={355} />
      <StudioHalo cx={SAFE_CX} cy={735} r={308} />

      {isFlash ? (
        <DynamicProduct key={`fl-${flashIdx}`} src={`${SLUG}/studio/${flashes[flashIdx]}`} top={430} width={740} height={620} startFrame={flashIdx * 6} duration={6} mode="flash" />
      ) : f < mid ? (
        <DynamicProduct key="s1-b1" src={`${SLUG}/studio/08-rear.png`} top={430} width={750} height={630} startFrame={24} duration={mid - 24} mode="slideLeft" />
      ) : (
        <DynamicProduct key="s1-b2" src={`${SLUG}/studio/01-hero.png`} top={425} width={760} height={635} startFrame={mid} duration={174 - mid} mode="popTilt" />
      )}

      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 228, textAlign: "center" }}>
        <div
          style={{
            position: "absolute", top: 0, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center",
            transform: `translateY(${interpolate(swapOut, [0, 1], [0, -54])}px)`, opacity: interpolate(swapOut, [0, 0.8], [1, 0], clamp),
          }}
        >
          {HOOK_STYLE === "curiosity-open-loop" ? (
            <>
              <MaskedLine delay={4}>
                <div style={{ fontFamily: FONTS.headline, fontSize: 66, lineHeight: 0.98, color: C.ink, whiteSpace: "nowrap" }}>
                  TEBAK HARGANYA BERAPA?
                </div>
              </MaskedLine>
              <MaskedLine delay={16}>
                <div
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 10, marginTop: 10,
                    background: C.ink, color: "#FFF", padding: "10px 28px", borderRadius: 999,
                    fontFamily: FONTS.body, fontWeight: 900, fontSize: 24,
                    boxShadow: "0 10px 26px rgba(15,23,42,0.22)",
                    transform: `scale(${pulseQ})`,
                  }}
                >
                  TUNGGU, LIHAT DETAILNYA DULU!
                </div>
              </MaskedLine>
            </>
          ) : (
            <>
              <MaskedLine delay={4}>
                <div style={{ fontFamily: FONTS.headline, fontSize: 70, lineHeight: 0.98, color: C.ink, whiteSpace: "nowrap" }}>
                  MASALAH HARIAN
                </div>
              </MaskedLine>
              <MaskedLine delay={16}>
                <div style={{ position: "relative", display: "inline-block", marginTop: 10 }}>
                  <div style={{ fontFamily: FONTS.headline, fontSize: 54, lineHeight: 1.04, color: C.crimson, background: "#FFF", padding: "7px 28px", borderRadius: 18, boxShadow: "0 10px 26px rgba(225,29,72,0.18)", whiteSpace: "nowrap" }}>
                    BIKIN RIBET SEHARIAN?
                  </div>
                  <div style={{ position: "absolute", left: 12, top: "49%", height: 9, width: `${slash * 94}%`, background: C.ink, borderRadius: 99, transform: "rotate(-2.6deg)", opacity: slash > 0.02 ? 0.94 : 0 }} />
                </div>
              </MaskedLine>
            </>
          )}
        </div>

        <div
          style={{
            position: "absolute", top: 0, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center",
            transform: `translateY(${interpolate(solIn, [0, 1], [50, 0])}px)`, opacity: interpolate(solIn, [0, 0.28], [0, 1], clamp),
          }}
        >
          <div style={{ fontFamily: FONTS.headline, fontSize: 64, lineHeight: 0.98, color: C.ink, whiteSpace: "nowrap" }}>
            NAMA PRODUK ANDA
          </div>
          <div style={{ position: "relative", display: "inline-block", padding: "0 20px", marginTop: 4 }}>
            <div style={{ position: "absolute", left: 0, bottom: 8, height: 34, width: `${hlBar}%`, background: C.hlBg, borderRadius: 8 }} />
            <span style={{ position: "relative", fontFamily: FONTS.headline, fontSize: 74, lineHeight: 0.96, color: C.accent, whiteSpace: "nowrap" }}>
              MANFAAT UTAMA!
            </span>
          </div>
        </div>
      </div>
    </StageCanvas>
  );
};

// Scene 2 (192f = 6.4s): Sensory Micro-Proof + Forward Bridge — 3 Snappy Product Cuts (2.1s) + 2 Calm Headlines + Clean Bottom
const Scene2Feature: React.FC = () => {
  const f = useCurrentFrame();
  const productBeats = [
    { from: 0, img: "07-front-hd.png", mode: "detailZoom" as MotionMode, origin: "50% 60%" },
    { from: 64, img: "05-alt1.png", mode: "slideLeft" as MotionMode, origin: "50% 50%" },
    { from: 128, img: "02-side.png", mode: "detailZoom" as MotionMode, origin: "55% 65%" },
  ];
  const headers = [
    { from: 0, title: "FITUR UNGGULAN PERTAMA", pill: "TERASA NYAMAN & RAPI DIPAKAI", fontSize: 64 },
    { from: 112, title: "BELUM SELESAI, LIHAT INI", pill: "DETAIL KEDUA YANG BIKIN KAGET", fontSize: 62 },
  ];
  let pIdx = 0;
  for (let i = 0; i < productBeats.length; i++) if (f >= productBeats[i].from) pIdx = i;
  const b = productBeats[pIdx];
  const nextFrom = pIdx + 1 < productBeats.length ? productBeats[pIdx + 1].from : 192;
  const hIdx = f < headers[1].from ? 0 : 1;
  const h = headers[hIdx];

  return (
    <StageCanvas>
      <KineticMarquee text="BAHAN PREMIUM" top={475} speed={2.4} />
      <KineticMarquee text="NYAMAN DIPAKAI" top={730} speed={-1.9} />
      <AntiBleedShield cy={730} r={355} />
      <StudioHalo cx={SAFE_CX} cy={730} r={305} />

      <DynamicProduct key={`s2-${pIdx}`} src={`${SLUG}/studio/${b.img}`} top={425} width={760} height={630} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />

      {/* Decoupled Calm Headline; ZERO mid-video bottom caption/HUD bar */}
      <div key={`s2-hdr-${hIdx}`} style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 228, textAlign: "center" }}>
        <MaskedLine delay={h.from + 2}>
          <div style={{ fontFamily: FONTS.headline, fontSize: h.fontSize, lineHeight: 0.98, color: C.ink, whiteSpace: "nowrap" }}>{h.title}</div>
        </MaskedLine>
        <div style={{ marginTop: 10 }}>
          <PopPill delay={h.from + 10} bg={C.accent}>{h.pill}</PopPill>
        </div>
      </div>
      <SlashWipe colorA={C.blue} colorB={C.ink} />
    </StageCanvas>
  );
};

// Scene 3 (144f = 4.8s): Identity Mirror & Controlled Mystery — 2 Snappy Cuts (2.4s) + 1 Steady Calm Headline (4.8s)
const Scene3MultiAngle: React.FC = () => {
  const f = useCurrentFrame();
  const productBeats = [
    { from: 0, img: "03-feature.png", mode: "popTilt" as MotionMode },
    { from: 72, img: "06-alt2.png", mode: "slideRight" as MotionMode },
  ];
  const pIdx = f < 72 ? 0 : 1;
  const b = productBeats[pIdx];
  const nextFrom = pIdx === 0 ? 72 : 144;

  return (
    <StageCanvas>
      <KineticMarquee text="PRAKTIS HARIAN" top={480} speed={2.5} />
      <KineticMarquee text="DESAIN MODERN" top={735} speed={-2.0} />
      <AntiBleedShield cy={735} r={355} />
      <StudioHalo cx={SAFE_CX} cy={735} r={305} />

      <DynamicProduct key={`s3-${pIdx}`} src={`${SLUG}/studio/${b.img}`} top={425} width={760} height={630} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} />

      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 228, textAlign: "center" }}>
        <MaskedLine delay={2}>
          <div style={{ fontFamily: FONTS.headline, fontSize: 64, lineHeight: 0.98, color: C.ink, whiteSpace: "nowrap" }}>
            PAS BUAT SEHARIAN PENUH
          </div>
        </MaskedLine>
        <div style={{ marginTop: 10 }}>
          {/* Customize to actual verified use cases for the specific product */}
          <PopPill delay={10} bg={C.ink}>COCOK UNTUK AKTIVITAS HARIAN</PopPill>
        </div>
      </div>
      <SlashWipe colorA={C.ink} colorB={C.blue} />
    </StageCanvas>
  );
};

// Scene 4 (180f = 6.0s): Trigger-Matched Visual Accent + Early CTA Entry (4.8s hold) + Bottom-Left Arrow (↙)
const Scene4CuriosityCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = [
    { from: 0, img: "04-lineup.png", mode: "panAcross" as MotionMode },
    { from: 70, img: "04-lineup.png", mode: "pullOut" as MotionMode },
  ];
  const idx = f < 70 ? 0 : 1;
  const b = beats[idx];
  const nextFrom = idx === 0 ? 70 : 180;

  // Early CTA entry at f=34 (~1.1s into Scene 4) -> holds cleanly for ~4.87 seconds!
  const ctaDelay = 34;
  const ctaIn = spring({ frame: Math.max(0, f - ctaDelay), fps, config: { damping: 13, stiffness: 225 } });
  const ctaBeat = f > ctaDelay + 14 ? 1 + 0.03 * Math.sin((f - (ctaDelay + 14)) * 0.24) : 1;
  const shineX = interpolate(Math.max(0, f - ctaDelay) % 52, [0, 26], [-220, 820], clamp);
  // Diagonal nudge pointing down-left (↙) straight toward Shopee Video's real bottom-left orange basket!
  const arrowNudge = Math.sin(f * 0.3) * 4.5;
  const mysteryPulse = 1 + 0.05 * Math.sin(f * 0.22);

  const swatches = [
    { lbl: "HITAM", hex: "#18181B" },
    { lbl: "CREAM", hex: "#EAE3D2" },
    { lbl: "NAVY", hex: "#1E3A8A" },
  ];
  const ctaFontSize = ACTIVE_TRIGGER.ctaLabel.length > 28 ? 34 : 37;

  return (
    <StageCanvas>
      {/* Curiosity-safe ambient marquees ONLY — NEVER hard-sell "LANGSUNG CHECKOUT"! */}
      <KineticMarquee text="INTIP DI BAWAH" top={470} speed={2.3} />
      <KineticMarquee text="CEK DI KERANJANG" top={715} speed={-1.8} />
      <AntiBleedShield cy={695} r={355} />
      <StudioHalo cx={SAFE_CX} cy={695} r={305} />

      <DynamicProduct key={`s4-${idx}`} src={`${SLUG}/studio/${b.img}`} top={410} width={780} height={560} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} />

      {/* Trigger-Matched Top Visual Accent */}
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 230, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <MaskedLine delay={3}>
          <div style={{ fontFamily: FONTS.headline, fontSize: 64, lineHeight: 1.0, color: C.ink, whiteSpace: "nowrap" }}>
            {ACTIVE_TRIGGER.scene4Headline}
          </div>
        </MaskedLine>

        {ACTIVE_TRIGGER.visualMode === "price-mystery" ? (
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: 12, marginTop: 14,
              padding: "10px 28px", borderRadius: 999,
              background: "#FFF", border: `3px solid ${C.orange}`,
              boxShadow: "0 10px 28px rgba(238,77,45,0.22)",
              transform: `scale(${mysteryPulse})`,
            }}
          >
            <span style={{ fontFamily: FONTS.headline, fontSize: 36, color: C.orange, letterSpacing: "0.04em", lineHeight: 1 }}>
              Rp ??.???
            </span>
            <span style={{ fontFamily: FONTS.body, fontWeight: 900, fontSize: 18, color: C.ink, letterSpacing: "0.02em" }}>
              INTIP ASLINYA
            </span>
          </div>
        ) : ACTIVE_TRIGGER.visualMode === "pill" ? (
          <div style={{ marginTop: 12 }}>
            <PopPill delay={10} bg={C.accent}>{ACTIVE_TRIGGER.scene4Pill}</PopPill>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 14, flexWrap: "nowrap" }}>
            {swatches.map((sw, sIdx) => (
              <div
                key={sw.lbl}
                style={{
                  display: "flex", alignItems: "center", gap: 6, padding: "8px 15px", borderRadius: 999,
                  background: "#FFF", border: "2px solid rgba(11,30,56,0.16)", fontFamily: FONTS.body, fontWeight: 900, fontSize: 16, color: C.ink,
                  boxShadow: "0 6px 14px rgba(11,30,56,0.10)",
                  transform: `scale(${1 + 0.12 * Math.sin(interpolate(f, [10 + sIdx * 12, 26 + sIdx * 12], [0, Math.PI], clamp))})`,
                }}
              >
                <span style={{ width: 13, height: 13, borderRadius: "50%", background: sw.hex, border: "1.5px solid rgba(0,0,0,0.22)" }} />
                {sw.lbl}
              </div>
            ))}
            {ACTIVE_TRIGGER.visualMode === "swatches-plus" && (
              <div
                style={{
                  display: "flex", alignItems: "center", padding: "8px 16px", borderRadius: 999,
                  background: C.accent, color: "#FFF", fontFamily: FONTS.body, fontWeight: 900, fontSize: 16,
                  boxShadow: "0 8px 18px rgba(3,105,161,0.28)",
                  transform: `scale(${mysteryPulse})`,
                }}
              >
                + WARNA LAIN
              </div>
            )}
          </div>
        )}
      </div>

      {/* 100% Click-Curiosity Single-Line CTA — Bottom-Left Arrow (↙) aimed directly at Shopee's bottom-left basket! */}
      <div style={{ position: "absolute", left: SAFE_L + 8, width: SAFE_W - 16, top: 996 }}>
        <div
          style={{
            position: "relative", padding: "24px 24px", borderRadius: 28,
            background: `linear-gradient(135deg, ${C.orange}, ${C.orangeBright})`,
            boxShadow: "0 18px 42px rgba(238,77,45,0.42)", display: "flex", alignItems: "center", justifyContent: "center", gap: 14,
            overflow: "hidden", transform: `translateY(${interpolate(ctaIn, [0, 1], [60, 0])}px) scale(${ctaBeat})`, opacity: interpolate(ctaIn, [0, 0.25], [0, 1], clamp),
          }}
        >
          <div style={{ position: "absolute", top: -40, left: shineX, width: 90, height: 180, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)", transform: "skewX(-22deg)" }} />
          {/* Animated bottom-left diagonal arrow (↙) guiding eyes & thumb to Shopee Video's bottom-left orange basket */}
          <svg
            width={34}
            height={34}
            viewBox="0 0 24 24"
            fill="none"
            style={{ transform: `translate3d(${-arrowNudge}px, ${arrowNudge}px, 0)`, flexShrink: 0 }}
          >
            <path d="M17 7L7 17M7 9v8h8" stroke="#FFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: FONTS.headline, fontSize: ctaFontSize, color: "#FFF", lineHeight: 1.0, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
            {ACTIVE_TRIGGER.ctaLabel}
          </span>
        </div>
      </div>
      <SlashWipe colorA={C.orange} colorB={C.blue} />
    </StageCanvas>
  );
};

export const Style1BrightBlueTemplate: React.FC = () => (
  <AbsoluteFill style={{ background: C.blueMid }}>
    <FontLoader />
    <Sequence from={0} durationInFrames={174}><Scene1Hook /></Sequence>
    <Sequence from={174} durationInFrames={192}><Scene2Feature /></Sequence>
    <Sequence from={366} durationInFrames={144}><Scene3MultiAngle /></Sequence>
    <Sequence from={510} durationInFrames={Math.max(180, TOTAL_FRAMES - 510)}><Scene4CuriosityCTA /></Sequence>

    <Audio
      src={staticFile(`${SLUG}/audio/bgm.mp3`)}
      volume={(f) => Math.min(interpolate(f, [0, 14], [0, 0.16], clamp), interpolate(f, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0.16, 0], clamp))}
      loop
    />
    <Sequence from={8}><Audio src={staticFile(`${SLUG}/audio/${SLUG}-vo.mp3`)} volume={1.0} /></Sequence>
    <Sequence from={0} durationInFrames={16}><Audio src={staticFile(`${SLUG}/audio/sfx-beat-snap.mp3`)} volume={0.48} /></Sequence>
    <Sequence from={12} durationInFrames={14}><Audio src={staticFile(`${SLUG}/audio/sfx-beat-snap.mp3`)} volume={0.36} /></Sequence>
    <Sequence from={92} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.5} /></Sequence>
    <Sequence from={173} durationInFrames={28}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.48} /></Sequence>
    <Sequence from={238} durationInFrames={22}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.4} /></Sequence>
    <Sequence from={365} durationInFrames={28}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.48} /></Sequence>
    <Sequence from={438} durationInFrames={22}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.4} /></Sequence>
    <Sequence from={509} durationInFrames={28}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.5} /></Sequence>
    <Sequence from={544} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-beat-snap.mp3`)} volume={0.55} /></Sequence>
  </AbsoluteFill>
);
