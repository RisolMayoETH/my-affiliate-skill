/**
 * Style2EditorialMinimalistTemplate.tsx
 * STYLE 2 — EDITORIAL MINIMALIST ("Apple / Luxury Gallery Clean")
 *
 * Permanent User-Approved Design Signature:
 *  - Horizon/Powder/Ice Sky-Blue Gradient (#76BBE8 -> #B2DCF7 -> #DFF1FD -> #9CD0F2) + Champagne Gold (#C6932A)
 *  - ZERO boxed photo frames (mixBlendMode: "multiply" on outer wrapper + feathered softbox AntiBleedShield + natural studio shadow)
 *  - ZERO generic AI/SaaS rounded pills (uses Editorial Typography + Curved SVG Callouts + Jet-Black Ink Redacted Price)
 *  - Typography: Plus Jakarta Sans 700-900 + Instrument Serif Italic
 *  - Signature Transitions: Jet-Black + Metallic Gold EditorialShutter wipe
 *  - Scene 4: Editorial Redacted Ink Block (`Rp ??.???` + Gold hairline) + Clean tracked spec line + Early bottom-left CTA (`↙`)
 *  - 100% Shopee Video 20:9 Safe Zone (x=135..915, y=228..1118), ZERO mid-video bottom bars in Scenes 1-3
 *
 * Customize: replace `SLUG`, image filenames, copy strings, callout coordinates, and scene frame numbers from `<slug>Transcript.ts`.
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
// import { TOTAL_FRAMES } from "./<slug>Transcript";

const SLUG = "product_slug";
const TOTAL_FRAMES = 768; // Replace with imported TOTAL_FRAMES from ./<slug>Transcript

const S1_DUR = 176;
const S2_START = 176;
const S2_DUR = 236;
const S3_START = 412;
const S3_DUR = 164;
const S4_START = 576;
const S4_DUR = Math.max(180, TOTAL_FRAMES - S4_START);

const C = {
  skyTop: "#76BBE8",
  skyMid: "#B2DCF7",
  skyCenter: "#DFF1FD",
  skyBottom: "#9CD0F2",
  white: "#FFFFFF",
  ink: "#111111",
  inkSoft: "#334155",
  gold: "#C6932A",
  goldSoft: "rgba(198,147,42,0.20)",
  orange: "#EE4D2D",
  orangeBright: "#FF6633",
};

const FONTS = {
  display: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
  serif: "'Instrument Serif', Georgia, serif",
};

const SAFE_L = 135;
const SAFE_W = 780;
const SAFE_CX = SAFE_L + SAFE_W / 2; // 525
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@500;600;700;800;900&display=swap');
    * { box-sizing: border-box; }
  `}</style>
);

const EditorialCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 24%, ${C.skyCenter} 50%, ${C.skyMid} 78%, ${C.skyBottom} 100%)`,
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: SAFE_L + 220,
        width: SAFE_W - 440,
        top: 204,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`,
        opacity: 0.55,
        pointerEvents: "none",
      }}
    />
    {children}
  </AbsoluteFill>
);

const AntiBleedShield: React.FC<{ cy?: number; r?: number }> = ({ cy = 720, r = 400 }) => (
  <div
    style={{
      position: "absolute",
      left: SAFE_CX - r,
      top: cy - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background:
        "radial-gradient(circle closest-side, rgba(255,255,255,0.98) 44%, rgba(255,255,255,0.84) 64%, rgba(255,255,255,0.34) 82%, rgba(255,255,255,0) 100%)",
      pointerEvents: "none",
    }}
  />
);

const StudioGlow: React.FC<{ cy?: number; r?: number }> = ({ cy = 720, r = 340 }) => (
  <div
    style={{
      position: "absolute",
      left: SAFE_CX - r,
      top: cy - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(198,147,42,0.06) 0%, rgba(255,255,255,0) 68%)",
      pointerEvents: "none",
    }}
  />
);

type EditorialMotion =
  | "apertureFlash"
  | "cinematicPull"
  | "floatTilt"
  | "detailZoom"
  | "glideSlide"
  | "gentleSpin"
  | "panAcross"
  | "pullOut";

const EditorialProduct: React.FC<{
  src: string;
  top?: number;
  width?: number;
  height?: number;
  startFrame?: number;
  duration?: number;
  mode?: EditorialMotion;
  origin?: string;
}> = ({
  src,
  top = 240,
  width = 930,
  height = 930,
  startFrame = 0,
  duration = 70,
  mode = "cinematicPull",
  origin = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, f - startFrame);
  const enter = spring({ frame: lf, fps, config: { damping: 18, stiffness: 195 } });

  let tx = 0;
  let ty = 0;
  let rot = 0;
  let scale = 1;
  const floatY = mode === "apertureFlash" || mode === "panAcross" ? 0 : Math.sin(lf * 0.1) * 4.5;

  if (mode === "apertureFlash") {
    scale = interpolate(lf, [0, 8], [1.07, 0.99], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "cinematicPull") {
    ty = interpolate(enter, [0, 1], [34, 0]);
    scale = interpolate(lf, [0, duration], [1.1, 0.99], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "floatTilt") {
    ty = interpolate(enter, [0, 1], [56, 0]);
    rot = interpolate(enter, [0, 1], [-5.5, 0]);
    scale = interpolate(lf, [0, duration], [0.94, 1.05], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "detailZoom") {
    ty = interpolate(enter, [0, 1], [20, 0]);
    scale = interpolate(lf, [0, duration], [1.03, 1.28], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "glideSlide") {
    tx = interpolate(enter, [0, 1], [110, 0]);
    rot = interpolate(enter, [0, 1], [3, 0]);
    scale = interpolate(lf, [0, duration], [0.98, 1.1], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "gentleSpin") {
    ty = interpolate(enter, [0, 1], [28, 0]);
    rot = interpolate(lf, [0, duration], [-6, 5], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(lf, [0, duration], [0.95, 1.03], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "panAcross") {
    tx = interpolate(lf, [0, duration], [88, -88], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(enter, [0, 1], [1.14, 1.2]);
  } else if (mode === "pullOut") {
    ty = interpolate(enter, [0, 1], [24, 0]);
    scale = interpolate(lf, [0, duration], [1.13, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) });
  }

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_CX - width / 2,
        top,
        width,
        height,
        mixBlendMode: "multiply",
        transformOrigin: origin,
        transform: `translate3d(${tx}px, ${ty + floatY}px, 0) scale(${scale}) rotate(${rot}deg)`,
        opacity: mode === "apertureFlash" ? 1 : interpolate(enter, [0, 0.22], [0, 1], clamp),
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
    </div>
  );
};

const EditorialShutter: React.FC<{ barColor?: string; edgeColor?: string }> = ({
  barColor = C.ink,
  edgeColor = C.gold,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
  if (p >= 1) return null;
  const topY = interpolate(p, [0, 1], [0, -1960]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: topY, height: 1920, background: barColor }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: topY + 1914, height: 8, background: edgeColor }} />
    </AbsoluteFill>
  );
};

const EditorialLine: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 18, stiffness: 210 } });
  return (
    <div style={{ overflow: "hidden", paddingBottom: 8, marginBottom: -8 }}>
      <div
        style={{
          transform: `translateY(${interpolate(p, [0, 1], [62, 0])}px)`,
          opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
        }}
      >
        {children}
      </div>
    </div>
  );
};

const CurvedCallout: React.FC<{
  label: string;
  startFrame: number;
  endFrame: number;
  labelX: number;
  labelY: number;
  pathD: string;
  dotX: number;
  dotY: number;
  align?: "left" | "right";
}> = ({ label, startFrame, endFrame, labelX, labelY, pathD, dotX, dotY, align = "left" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < startFrame || f > endFrame + 6) return null;
  const lf = f - startFrame;
  const fadeOut = interpolate(f, [endFrame - 6, endFrame + 2], [1, 0], clamp);
  const draw = interpolate(lf, [0, 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const textIn = spring({ frame: Math.max(0, lf - 4), fps, config: { damping: 16, stiffness: 220 } });
  const pulse = 1 + 0.22 * Math.sin(lf * 0.25);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: fadeOut }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <path
          d={pathD}
          fill="none"
          stroke={C.ink}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeDasharray="360"
          strokeDashoffset={360 * (1 - draw)}
        />
        <circle cx={dotX} cy={dotY} r={12 * pulse} fill={C.goldSoft} opacity={draw} />
        <circle cx={dotX} cy={dotY} r={5.5} fill={C.gold} stroke={C.white} strokeWidth={2} opacity={draw} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: labelX,
          top: labelY,
          textAlign: align,
          transform: `translateY(${interpolate(textIn, [0, 1], [14, 0])}px)`,
          opacity: interpolate(textIn, [0, 0.3], [0, 1], clamp),
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontFamily: FONTS.display,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "0.08em",
            color: C.ink,
            borderBottom: `2.5px solid ${C.gold}`,
            paddingBottom: 4,
            background: "rgba(255,255,255,0.88)",
            paddingLeft: 6,
            paddingRight: 6,
          }}
        >
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flashes = ["05-angle.png", "02-angle.png", "08-angle.png"];
  const isFlash = f < 24;
  const flashIdx = Math.min(2, Math.floor(f / 8));
  const mid = Math.round(S1_DUR * 0.72);
  const underlineW = interpolate(f, [mid - 42, mid - 16], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  const swapOut = interpolate(f, [mid - 6, mid + 5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const waitIn = spring({ frame: Math.max(0, f - mid), fps, config: { damping: 15, stiffness: 220 } });
  const waitPulse = 1 + 0.03 * Math.sin(f * 0.25);

  return (
    <EditorialCanvas>
      <AntiBleedShield cy={720} r={400} />
      <StudioGlow cy={720} r={340} />
      {isFlash ? (
        <EditorialProduct key={`s1-fl-${flashIdx}`} src={`${SLUG}/studio/${flashes[flashIdx]}`} startFrame={flashIdx * 8} duration={8} mode="apertureFlash" />
      ) : f < mid ? (
        <EditorialProduct key="s1-hero" src={`${SLUG}/studio/01-angle.png`} startFrame={24} duration={mid - 24} mode="cinematicPull" />
      ) : (
        <EditorialProduct key="s1-tilt" src={`${SLUG}/studio/05-angle.png`} startFrame={mid} duration={S1_DUR - mid} mode="floatTilt" />
      )}
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 228, textAlign: "center" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translateY(${interpolate(swapOut, [0, 1], [0, -44])}px)`,
            opacity: interpolate(swapOut, [0, 0.85], [1, 0], clamp),
          }}
        >
          <EditorialLine delay={8}>
            <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 22, letterSpacing: "0.22em", color: C.gold }}>
              SEKILAS KELIHATAN
            </div>
          </EditorialLine>
          <EditorialLine delay={26}>
            <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 58, lineHeight: 1.04, letterSpacing: "-0.03em", color: C.ink, marginTop: 6, whiteSpace: "nowrap" }}>
              PRODUK{" "}
              <span style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontWeight: 400, fontSize: 68 }}>
                Ratusan Ribu
              </span>
            </div>
          </EditorialLine>
          <div style={{ position: "relative", height: 5, width: 340, marginTop: 8, overflow: "hidden", borderRadius: 99 }}>
            <div style={{ height: "100%", width: `${underlineW}%`, background: C.orange, borderRadius: 99 }} />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 4,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translateY(${interpolate(waitIn, [0, 1], [44, 0])}px)`,
            opacity: interpolate(waitIn, [0, 0.3], [0, 1], clamp),
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 64, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
            TAPI TUNGGU DULU...
          </div>
          <div
            style={{
              marginTop: 12,
              padding: "9px 26px",
              background: C.ink,
              borderBottom: `3px solid ${C.gold}`,
              color: C.white,
              fontFamily: FONTS.display,
              fontWeight: 800,
              fontSize: 21,
              letterSpacing: "0.08em",
              transform: `scale(${waitPulse})`,
            }}
          >
            LIHAT DETAILNYA SEBENTAR
          </div>
        </div>
      </div>
    </EditorialCanvas>
  );
};

const Scene2Feature: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S2_DUR * 0.34);
  const c2 = Math.round(S2_DUR * 0.64);
  const productBeats = [
    { from: 0, img: "03-angle.png", mode: "detailZoom" as EditorialMotion, origin: "50% 56%" },
    { from: c1, img: "06-angle.png", mode: "glideSlide" as EditorialMotion, origin: "52% 58%" },
    { from: c2, img: "02-angle.png", mode: "cinematicPull" as EditorialMotion, origin: "50% 55%" },
  ];
  const headers = [
    { from: 0, eyebrow: "01 • DETAIL UTAMA", title: "MATERIAL RAPI & HALUS", sub: "Terasa premium saat dipakai" },
    { from: c2 - 4, eyebrow: "BELUM SELESAI", title: "LIHAT BAGIAN LUARNYA", sub: "Finishing rapi dari setiap sisi" },
  ];

  let pIdx = 0;
  for (let i = 0; i < productBeats.length; i++) if (f >= productBeats[i].from) pIdx = i;
  const b = productBeats[pIdx];
  const nextFrom = pIdx + 1 < productBeats.length ? productBeats[pIdx + 1].from : S2_DUR;
  const hIdx = f < headers[1].from ? 0 : 1;
  const h = headers[hIdx];

  return (
    <EditorialCanvas>
      <AntiBleedShield cy={720} r={400} />
      <StudioGlow cy={720} r={340} />
      <EditorialProduct key={`s2-p-${pIdx}`} src={`${SLUG}/studio/${b.img}`} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <CurvedCallout label="DETAIL UTAMA" startFrame={16} endFrame={c1 - 4} labelX={150} labelY={426} pathD="M 310 468 Q 385 520 470 680" dotX={470} dotY={680} />
      <CurvedCallout label="TERBUKTI PRAKTIS" startFrame={c1 + 12} endFrame={c2 - 4} labelX={565} labelY={426} pathD="M 680 468 Q 640 595 550 755" dotX={550} dotY={755} />
      <div key={`s2-hdr-${hIdx}`} style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 228, textAlign: "center" }}>
        <EditorialLine delay={h.from + 2}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 20, letterSpacing: "0.22em", color: C.gold }}>{h.eyebrow}</div>
        </EditorialLine>
        <EditorialLine delay={h.from + 7}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 56, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.ink, marginTop: 4, whiteSpace: "nowrap" }}>{h.title}</div>
        </EditorialLine>
        <EditorialLine delay={h.from + 12}>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 36, color: C.inkSoft, marginTop: 2 }}>{h.sub}</div>
        </EditorialLine>
      </div>
      <EditorialShutter barColor={C.ink} edgeColor={C.gold} />
    </EditorialCanvas>
  );
};

const Scene3Craft: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S3_DUR * 0.30);
  const c2 = Math.round(S3_DUR * 0.56);
  const productBeats = [
    { from: 0, img: "08-angle.png", mode: "detailZoom" as EditorialMotion, origin: "48% 66%" },
    { from: c1, img: "01-angle.png", mode: "detailZoom" as EditorialMotion, origin: "78% 46%" },
    { from: c2, img: "07-angle.png", mode: "gentleSpin" as EditorialMotion, origin: "50% 50%" },
  ];
  let pIdx = 0;
  for (let i = 0; i < productBeats.length; i++) if (f >= productBeats[i].from) pIdx = i;
  const b = productBeats[pIdx];
  const nextFrom = pIdx + 1 < productBeats.length ? productBeats[pIdx + 1].from : S3_DUR;

  return (
    <EditorialCanvas>
      <AntiBleedShield cy={720} r={400} />
      <StudioGlow cy={720} r={340} />
      <EditorialProduct key={`s3-p-${pIdx}`} src={`${SLUG}/studio/${b.img}`} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 228, textAlign: "center" }}>
        <EditorialLine delay={2}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 20, letterSpacing: "0.22em", color: C.gold }}>
            02 • KOKOH & SERBAGUNA
          </div>
        </EditorialLine>
        <EditorialLine delay={7}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 56, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.ink, marginTop: 4, whiteSpace: "nowrap" }}>
            TAMPILAN{" "}
            <span style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontWeight: 400, fontSize: 66 }}>
              Elegan
            </span>
          </div>
        </EditorialLine>
        <EditorialLine delay={12}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 16, marginTop: 12, fontFamily: FONTS.display, fontWeight: 700, fontSize: 18, letterSpacing: "0.18em", color: C.inkSoft }}>
            <span style={{ width: 28, height: 1.5, background: C.gold, display: "inline-block" }} />
            <span>RINGAN &nbsp;/&nbsp; AWET &nbsp;/&nbsp; NYAMAN HARIAN</span>
            <span style={{ width: 28, height: 1.5, background: C.gold, display: "inline-block" }} />
          </div>
        </EditorialLine>
      </div>
      <EditorialShutter barColor={C.ink} edgeColor={C.gold} />
    </EditorialCanvas>
  );
};

const Scene4PriceShockCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(S4_DUR * 0.36);
  const idx = f < b1 ? 0 : 1;
  const ctaDelay = 34;
  const ctaIn = spring({ frame: Math.max(0, f - ctaDelay), fps, config: { damping: 14, stiffness: 215 } });
  const ctaBeat = f > ctaDelay + 14 ? 1 + 0.028 * Math.sin((f - (ctaDelay + 14)) * 0.23) : 1;
  const shineX = interpolate(Math.max(0, f - ctaDelay) % 54, [0, 27], [-220, 820], clamp);
  const arrowNudge = Math.sin(f * 0.3) * 4.5;
  const redactReveal = interpolate(f, [10, 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const redactSheen = interpolate(Math.max(0, f - 20) % 64, [0, 28], [-120, 260], clamp);

  return (
    <EditorialCanvas>
      <AntiBleedShield cy={695} r={400} />
      <StudioGlow cy={695} r={340} />
      <EditorialProduct
        key={`s4-p-${idx}`}
        src={`${SLUG}/studio/04-angle.png`}
        top={225}
        width={960}
        height={930}
        startFrame={idx === 0 ? 0 : b1}
        duration={idx === 0 ? b1 : S4_DUR - b1}
        mode={idx === 0 ? "panAcross" : "pullOut"}
      />

      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 218, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <EditorialLine delay={3}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 54, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
            TEBAK{" "}
            <span style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontWeight: 400, fontSize: 64 }}>
              Harganya?
            </span>
          </div>
        </EditorialLine>

        {/* Sleek Editorial Redacted Price Ink Block (ZERO generic AI pills!) */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "baseline",
            gap: 10,
            marginTop: 10,
            opacity: interpolate(redactReveal, [0, 0.4], [0, 1], clamp),
            transform: `translateY(${interpolate(redactReveal, [0, 1], [16, 0])}px)`,
          }}
        >
          <span style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 40, color: C.inkSoft, lineHeight: 1 }}>Rp</span>
          <div style={{ position: "relative", display: "inline-block", padding: "4px 18px 6px", background: C.ink, borderBottom: `3px solid ${C.gold}`, overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -10, left: redactSheen, width: 54, height: 80, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)", transform: "skewX(-20deg)" }} />
            <span style={{ position: "relative", fontFamily: FONTS.display, fontWeight: 900, fontSize: 34, letterSpacing: "0.14em", color: C.white, lineHeight: 1 }}>
              ??.???
            </span>
          </div>
        </div>

        <EditorialLine delay={14}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 14, marginTop: 10, fontFamily: FONTS.display, fontWeight: 700, fontSize: 16, letterSpacing: "0.22em", color: C.inkSoft }}>
            <span style={{ width: 22, height: 1.5, background: C.gold, display: "inline-block" }} />
            <span>VARIAN LENGKAP DI KERANJANG</span>
            <span style={{ width: 22, height: 1.5, background: C.gold, display: "inline-block" }} />
          </div>
        </EditorialLine>
      </div>

      <div style={{ position: "absolute", left: SAFE_L + 8, width: SAFE_W - 16, top: 996 }}>
        <div
          style={{
            position: "relative",
            padding: "24px 24px",
            borderRadius: 28,
            background: `linear-gradient(135deg, ${C.orange}, ${C.orangeBright})`,
            boxShadow: "0 18px 42px rgba(238,77,45,0.38)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            overflow: "hidden",
            transform: `translateY(${interpolate(ctaIn, [0, 1], [60, 0])}px) scale(${ctaBeat})`,
            opacity: interpolate(ctaIn, [0, 0.25], [0, 1], clamp),
          }}
        >
          <div style={{ position: "absolute", top: -40, left: shineX, width: 90, height: 180, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)", transform: "skewX(-22deg)" }} />
          <svg width={34} height={34} viewBox="0 0 24 24" fill="none" style={{ transform: `translate3d(${-arrowNudge}px, ${arrowNudge}px, 0)`, flexShrink: 0 }}>
            <path d="M17 7L7 17M7 9v8h8" stroke="#FFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 31, color: "#FFF", lineHeight: 1.0, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
            TEBAK HARGANYA? CEK DI BAWAH
          </span>
        </div>
      </div>

      <EditorialShutter barColor={C.orange} edgeColor={C.ink} />
    </EditorialCanvas>
  );
};

export const Style2EditorialMinimalistTemplate: React.FC = () => (
  <AbsoluteFill style={{ background: C.skyMid }}>
    <FontLoader />
    <Sequence from={0} durationInFrames={S1_DUR}><Scene1Hook /></Sequence>
    <Sequence from={S2_START} durationInFrames={S2_DUR}><Scene2Feature /></Sequence>
    <Sequence from={S3_START} durationInFrames={S3_DUR}><Scene3Craft /></Sequence>
    <Sequence from={S4_START} durationInFrames={S4_DUR}><Scene4PriceShockCTA /></Sequence>
    <Audio
      src={staticFile(`${SLUG}/audio/bgm.mp3`)}
      volume={(f) => Math.min(interpolate(f, [0, 14], [0, 0.15], clamp), interpolate(f, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0.15, 0], clamp))}
      loop
    />
    <Sequence from={8}><Audio src={staticFile(`${SLUG}/audio/${SLUG}-vo.mp3`)} volume={1.0} /></Sequence>
    <Sequence from={0} durationInFrames={16}><Audio src={staticFile(`${SLUG}/audio/sfx-beat-snap.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S2_START - 1} durationInFrames={28}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S3_START - 1} durationInFrames={28}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S4_START - 1} durationInFrames={28}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.48} /></Sequence>
    <Sequence from={S4_START + 34} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.48} /></Sequence>
  </AbsoluteFill>
);
