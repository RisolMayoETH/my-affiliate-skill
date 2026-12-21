/**
 * Style5UpgradeCheckTemplate.tsx
 * STYLE 5 — UPGRADE CHECK / COMPARE (v2 — ZERO X icon, ZERO red slash, ZERO green progress bars!)
 *
 * Permanent User-Approved Design Signature:
 *  - Glacier/Arctic Sky-Blue Gradient (#68AEE6 -> #A1CFF5 -> #D5EBFB -> #8EC3EE) + Cobalt #1D4ED8
 *  - Typography: Space Grotesk + Plus Jakarta Sans
 *  - ZERO boxed photo frames (mixBlendMode: "multiply" + feathered softbox AntiBleedShield)
 *  - ZERO X marks, ZERO red strikethrough slashes, ZERO boring green progress bars, ZERO AI-template pills!
 *  - Signature Architectural Mechanics:
 *      1. Silky Blur-Lift Before->After Reveal (pain headline lifts & blurs up -> Cobalt `WAKTUNYA UPGRADE`)
 *      2. Active-Focus Architectural Split Feature Columns (4px Cobalt `#1D4ED8` accent strip spotlights Left then Right synced to VO!)
 *      3. 360°-Style Multi-Angle Inspection (`orbitTurn` -> `detailZoom` -> `crossSlide`)
 *      4. Early-entry Zero-Pressure CTA (`↙ NGGAK HARUS BELI, INTIP AJA`)
 *  - 100% Shopee Video 20:9 Safe Zone (x=135..915, y=228..1118), ZERO mid-video bottom bars in Scenes 1-3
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
const TOTAL_FRAMES = 840; // Replace with imported TOTAL_FRAMES

const S1_DUR = 200;
const S2_START = 200;
const S2_DUR = 224;
const S3_START = 424;
const S3_DUR = 206;
const S4_START = 630;
const S4_DUR = Math.max(180, TOTAL_FRAMES - S4_START);

const C = {
  skyTop: "#68AEE6",
  skyMid: "#A1CFF5",
  skyCenter: "#D5EBFB",
  skyBottom: "#8EC3EE",
  white: "#FFFFFF",
  ink: "#0F172A",
  steel: "#334155",
  muted: "#475569",
  cobalt: "#1D4ED8",
  cobaltSoft: "rgba(29,78,216,0.12)",
  divider: "rgba(15,23,42,0.14)",
  orange: "#EE4D2D",
  orangeBright: "#FF6633",
};

const FONTS = {
  grotesk: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
  sans: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
};

const SAFE_L = 135;
const SAFE_W = 780;
const SAFE_CX = SAFE_L + SAFE_W / 2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800;900&family=Space+Grotesk:wght@600;700&display=swap');
    * { box-sizing: border-box; }
  `}</style>
);

const LabCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 24%, ${C.skyCenter} 50%, ${C.skyMid} 78%, ${C.skyBottom} 100%)`,
      overflow: "hidden",
    }}
  >
    {[
      { x: SAFE_L + 8, y: 204 },
      { x: SAFE_L + SAFE_W - 22, y: 204 },
    ].map((pt, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: pt.x,
          top: pt.y,
          fontFamily: FONTS.grotesk,
          fontWeight: 700,
          fontSize: 18,
          color: "rgba(15,23,42,0.22)",
          lineHeight: 1,
          pointerEvents: "none",
        }}
      >
        +
      </div>
    ))}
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

type LabMotion = "calmInspect" | "upgradePop" | "detailZoom" | "crossSlide" | "orbitTurn" | "panAcross" | "pullOut";

const LabProduct: React.FC<{
  src: string;
  top?: number;
  width?: number;
  height?: number;
  startFrame?: number;
  duration?: number;
  mode?: LabMotion;
  origin?: string;
}> = ({
  src,
  top = 258,
  width = 930,
  height = 930,
  startFrame = 0,
  duration = 75,
  mode = "calmInspect",
  origin = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, f - startFrame);
  const enter = spring({ frame: lf, fps, config: { damping: 17, stiffness: 205 } });

  let tx = 0;
  let ty = 0;
  let rot = 0;
  let scale = 1;
  const floatY = mode === "panAcross" ? 0 : Math.sin(lf * 0.1) * 4;

  if (mode === "upgradePop") {
    ty = interpolate(enter, [0, 1], [62, 0]);
    scale = interpolate(enter, [0, 1], [0.84, 1.02]) * interpolate(lf, [0, duration], [0.98, 1.05], clamp);
  } else if (mode === "detailZoom") {
    ty = interpolate(enter, [0, 1], [22, 0]);
    scale = interpolate(lf, [0, duration], [1.03, 1.26], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "crossSlide") {
    tx = interpolate(enter, [0, 1], [130, 0]);
    scale = interpolate(lf, [0, duration], [0.98, 1.08], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "orbitTurn") {
    ty = interpolate(enter, [0, 1], [24, 0]);
    rot = interpolate(lf, [0, duration], [-6, 6], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(lf, [0, duration], [0.96, 1.05], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "panAcross") {
    tx = interpolate(lf, [0, duration], [90, -90], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(enter, [0, 1], [1.13, 1.19]);
  } else if (mode === "pullOut") {
    ty = interpolate(enter, [0, 1], [24, 0]);
    scale = interpolate(lf, [0, duration], [1.13, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else {
    scale = interpolate(lf, [0, duration], [1.04, 0.97], { ...clamp, easing: Easing.out(Easing.cubic) });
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
        opacity: interpolate(enter, [0, 0.24], [0, 1], clamp),
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
    </div>
  );
};

const LabWipe: React.FC<{ color?: string }> = ({ color = C.cobalt }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 11], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
  if (p >= 1) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: interpolate(p, [0, 1], [0, 1120]), width: 1080, background: C.ink }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: interpolate(p, [0, 1], [-8, 1112]), width: 10, background: color }} />
    </AbsoluteFill>
  );
};

const ActiveFeatureSplit: React.FC<{
  leftTitle: string;
  leftSub: string;
  rightTitle: string;
  rightSub: string;
  switchFrame: number;
}> = ({ leftTitle, leftSub, rightTitle, rightSub, switchFrame }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, f - 6), fps, config: { damping: 16, stiffness: 210 } });
  const focusShift = interpolate(f, [switchFrame - 4, switchFrame + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const leftOp = interpolate(focusShift, [0, 1], [1, 0.42]);
  const rightOp = interpolate(focusShift, [0, 1], [0.42, 1]);
  const leftBarH = interpolate(focusShift, [0, 1], [100, 32]);
  const rightBarH = interpolate(focusShift, [0, 1], [32, 100]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        justifyContent: "center",
        gap: 38,
        marginTop: 18,
        paddingLeft: 18,
        paddingRight: 18,
        transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
        opacity: interpolate(enter, [0, 0.3], [0, 1], clamp),
      }}
    >
      <div style={{ flex: 1, display: "flex", alignItems: "stretch", gap: 14, textAlign: "left", opacity: leftOp }}>
        <div style={{ width: 4, background: C.divider, position: "relative", flexShrink: 0 }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${leftBarH}%`, background: C.cobalt }} />
        </div>
        <div>
          <div style={{ fontFamily: FONTS.grotesk, fontWeight: 700, fontSize: 23, letterSpacing: "0.04em", color: C.ink, lineHeight: 1.1 }}>{leftTitle}</div>
          <div style={{ fontFamily: FONTS.sans, fontWeight: 600, fontSize: 18, color: C.steel, marginTop: 4, lineHeight: 1.25 }}>{leftSub}</div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "stretch", gap: 14, textAlign: "left", opacity: rightOp }}>
        <div style={{ width: 4, background: C.divider, position: "relative", flexShrink: 0 }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${rightBarH}%`, background: C.cobalt }} />
        </div>
        <div>
          <div style={{ fontFamily: FONTS.grotesk, fontWeight: 700, fontSize: 23, letterSpacing: "0.04em", color: C.ink, lineHeight: 1.1 }}>{rightTitle}</div>
          <div style={{ fontFamily: FONTS.sans, fontWeight: 600, fontSize: 18, color: C.steel, marginTop: 4, lineHeight: 1.25 }}>{rightSub}</div>
        </div>
      </div>
    </div>
  );
};

const Scene1UpgradeFlip: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c1 = Math.round(S1_DUR * 0.42);
  const flipF = Math.round(S1_DUR * 0.78);
  const headIn = spring({ frame: Math.max(0, f - 4), fps, config: { damping: 17, stiffness: 210 } });
  const swapOut = interpolate(f, [flipF - 14, flipF], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const upIn = spring({ frame: Math.max(0, f - flipF), fps, config: { damping: 14, stiffness: 230 } });
  const accentW = interpolate(f, [flipF + 6, flipF + 30], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });

  return (
    <LabCanvas>
      <AntiBleedShield cy={720} r={400} />
      {f < c1 ? (
        <LabProduct key="s1-a" src={`${SLUG}/studio/02-angle.png`} top={244} startFrame={0} duration={c1} mode="calmInspect" />
      ) : f < flipF ? (
        <LabProduct key="s1-b" src={`${SLUG}/studio/08-angle.png`} top={244} startFrame={c1} duration={flipF - c1} mode="crossSlide" />
      ) : (
        <LabProduct key="s1-c" src={`${SLUG}/studio/01-angle.png`} top={244} startFrame={flipF} duration={S1_DUR - flipF} mode="upgradePop" />
      )}
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 224, textAlign: "center" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translateY(${interpolate(headIn, [0, 1], [28, 0]) + interpolate(swapOut, [0, 1], [0, -48])}px)`,
            opacity: Math.min(interpolate(headIn, [0, 0.3], [0, 1], clamp), interpolate(swapOut, [0, 0.85], [1, 0], clamp)),
            filter: swapOut > 0.05 ? `blur(${interpolate(swapOut, [0, 1], [0, 8])}px)` : "none",
          }}
        >
          <div style={{ fontFamily: FONTS.grotesk, fontWeight: 700, fontSize: 21, letterSpacing: "0.22em", color: C.muted }}>
            MASIH PAKAI YANG BIASA?
          </div>
          <div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 50, lineHeight: 1.06, letterSpacing: "-0.03em", color: C.ink, marginTop: 8, whiteSpace: "nowrap" }}>
            CEPAT RUSAK & RIBET
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translateY(${interpolate(upIn, [0, 1], [44, 0])}px)`,
            opacity: interpolate(upIn, [0, 0.28], [0, 1], clamp),
          }}
        >
          <div style={{ fontFamily: FONTS.grotesk, fontWeight: 700, fontSize: 21, letterSpacing: "0.24em", color: C.cobalt }}>
            WAKTUNYA UPGRADE
          </div>
          <div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.03em", color: C.ink, marginTop: 6, whiteSpace: "nowrap" }}>
            LEBIH AWET & NYAMAN
          </div>
          <div style={{ width: 220, height: 4, background: C.cobaltSoft, marginTop: 10 }}>
            <div style={{ height: "100%", width: `${accentW}%`, background: C.cobalt }} />
          </div>
        </div>
      </div>
    </LabCanvas>
  );
};

const Scene2LabProof: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S2_DUR * 0.44);
  const c2 = Math.round(S2_DUR * 0.70);
  const beats = [
    { from: 0, img: "03-angle.png", mode: "detailZoom" as LabMotion, origin: "50% 56%" },
    { from: c1, img: "06-angle.png", mode: "crossSlide" as LabMotion, origin: "50% 56%" },
    { from: c2, img: "05-angle.png", mode: "crossSlide" as LabMotion, origin: "50% 50%" },
  ];
  let pIdx = 0;
  for (let i = 0; i < beats.length; i++) if (f >= beats[i].from) pIdx = i;
  const b = beats[pIdx];
  const nextFrom = pIdx + 1 < beats.length ? beats[pIdx + 1].from : S2_DUR;

  return (
    <LabCanvas>
      <AntiBleedShield cy={735} r={400} />
      <LabProduct key={`s2-p-${pIdx}`} src={`${SLUG}/studio/${b.img}`} top={268} width={920} height={920} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 220, textAlign: "center" }}>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 50, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
          UPGRADE KUALITAS HARIAN
        </div>
        <ActiveFeatureSplit leftTitle="FITUR UTAMA" leftSub="Terasa beda sejak pemakaian pertama" rightTitle="LEBIH PRAKTIS" rightSub="Hemat waktu dan anti ribet" switchFrame={c2} />
      </div>
      <LabWipe color={C.cobalt} />
    </LabCanvas>
  );
};

const Scene3LabInspect: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S3_DUR * 0.40);
  const c2 = Math.round(S3_DUR * 0.68);
  const beats = [
    { from: 0, img: "07-angle.png", mode: "orbitTurn" as LabMotion, origin: "50% 50%" },
    { from: c1, img: "01-angle.png", mode: "detailZoom" as LabMotion, origin: "80% 46%" },
    { from: c2, img: "02-angle.png", mode: "crossSlide" as LabMotion, origin: "50% 55%" },
  ];
  let pIdx = 0;
  for (let i = 0; i < beats.length; i++) if (f >= beats[i].from) pIdx = i;
  const b = beats[pIdx];
  const nextFrom = pIdx + 1 < beats.length ? beats[pIdx + 1].from : S3_DUR;

  return (
    <LabCanvas>
      <AntiBleedShield cy={735} r={400} />
      <LabProduct key={`s3-p-${pIdx}`} src={`${SLUG}/studio/${b.img}`} top={268} width={920} height={920} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 220, textAlign: "center" }}>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 48, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
          DETAIL KOKOH & RAPI
        </div>
        <ActiveFeatureSplit leftTitle="BAHAN PILIHAN" leftSub="Finishing rapi dan awet lama" rightTitle="NYAMAN DIPAKAI" rightSub="Pas banget buat rutinitas harian" switchFrame={c2 - 8} />
      </div>
      <LabWipe color={C.ink} />
    </LabCanvas>
  );
};

const Scene4ZeroPressureCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(S4_DUR * 0.38);
  const idx = f < b1 ? 0 : 1;
  const ctaDelay = 40;
  const ctaIn = spring({ frame: Math.max(0, f - ctaDelay), fps, config: { damping: 14, stiffness: 220 } });
  const ctaBeat = f > ctaDelay + 14 ? 1 + 0.028 * Math.sin((f - (ctaDelay + 14)) * 0.23) : 1;
  const shineX = interpolate(Math.max(0, f - ctaDelay) % 54, [0, 27], [-220, 820], clamp);
  const arrowNudge = Math.sin(f * 0.3) * 4.5;

  return (
    <LabCanvas>
      <AntiBleedShield cy={695} r={400} />
      <LabProduct
        key={`s4-p-${idx}`}
        src={`${SLUG}/studio/04-angle.png`}
        top={224}
        width={960}
        height={920}
        startFrame={idx === 0 ? 0 : b1}
        duration={idx === 0 ? b1 : S4_DUR - b1}
        mode={idx === 0 ? "panAcross" : "pullOut"}
      />
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 220, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: FONTS.grotesk, fontWeight: 700, fontSize: 20, letterSpacing: "0.2em", color: C.cobalt }}>
          SIMPAN DULU BIAR NGGAK HILANG
        </div>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.03em", color: C.ink, marginTop: 6, whiteSpace: "nowrap" }}>
          INTIP DETAILNYA DULU
        </div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, marginTop: 10, fontFamily: FONTS.grotesk, fontWeight: 700, fontSize: 17, letterSpacing: "0.16em", color: C.steel }}>
          <span style={{ width: 22, height: 1.5, background: C.cobalt, display: "inline-block" }} />
          <span>PILIHAN LENGKAP DI KERANJANG</span>
          <span style={{ width: 22, height: 1.5, background: C.cobalt, display: "inline-block" }} />
        </div>
      </div>

      <div style={{ position: "absolute", left: SAFE_L + 8, width: SAFE_W - 16, top: 996 }}>
        <div
          style={{
            position: "relative",
            padding: "24px 24px",
            borderRadius: 28,
            background: `linear-gradient(135deg, ${C.orange}, ${C.orangeBright})`,
            boxShadow: "0 18px 42px rgba(238,77,45,0.40)",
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
          <span style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 31, color: "#FFF", lineHeight: 1.0, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
            NGGAK HARUS BELI, INTIP AJA
          </span>
        </div>
      </div>
      <LabWipe color={C.orange} />
    </LabCanvas>
  );
};

export const Style5UpgradeCheckTemplate: React.FC = () => (
  <AbsoluteFill style={{ background: C.skyMid }}>
    <FontLoader />
    <Sequence from={0} durationInFrames={S1_DUR}><Scene1UpgradeFlip /></Sequence>
    <Sequence from={S2_START} durationInFrames={S2_DUR}><Scene2LabProof /></Sequence>
    <Sequence from={S3_START} durationInFrames={S3_DUR}><Scene3LabInspect /></Sequence>
    <Sequence from={S4_START} durationInFrames={S4_DUR}><Scene4ZeroPressureCTA /></Sequence>
    <Audio
      src={staticFile(`${SLUG}/audio/bgm.mp3`)}
      volume={(f) => Math.min(interpolate(f, [0, 14], [0, 0.15], clamp), interpolate(f, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0.15, 0], clamp))}
      loop
    />
    <Sequence from={8}><Audio src={staticFile(`${SLUG}/audio/${SLUG}-vo.mp3`)} volume={1.0} /></Sequence>
    <Sequence from={S2_START - 1} durationInFrames={26}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S3_START - 1} durationInFrames={26}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S4_START - 1} durationInFrames={26}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.46} /></Sequence>
    <Sequence from={S4_START + 40} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.48} /></Sequence>
  </AbsoluteFill>
);
