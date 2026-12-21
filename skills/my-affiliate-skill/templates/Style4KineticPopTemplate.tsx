/**
 * Style4KineticPopTemplate.tsx
 * STYLE 4 — KINETIC POP FLASH (v2 — Direct "3 ALASAN" Hook + Bricolage Grotesque 800!)
 *
 * Permanent User-Approved Design Signature:
 *  - Full Sky-Blue Gradient (#6EC3F4 -> #A8DCFA -> #D7EFFD) framed by Coral Apricot (#FFB89E) & Aqua Mint (#A3F0D6) SVG waves
 *  - ZERO "stop scroll" filler — opens straight into "3 ALASAN [PRODUK] INI / BIKIN LUPA YANG LAMA!"
 *  - Attractive proportional display typography: Bricolage Grotesque 800 + Plus Jakarta Sans 700-900
 *  - ZERO boxed photo frames (mixBlendMode: "multiply" + feathered softbox AntiBleedShield)
 *  - ZERO AI-template SaaS pills (sharp tilted KineticTape blocks + animated hopping variant underline)
 *  - Whip-Pan high-energy cuts synced to VO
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
const TOTAL_FRAMES = 799; // Replace with imported TOTAL_FRAMES

const S1_DUR = 120;
const S2_START = 120;
const S2_DUR = 262;
const S3_START = 382;
const S3_DUR = 172;
const S4_START = 554;
const S4_DUR = Math.max(180, TOTAL_FRAMES - S4_START);

const C = {
  skyTop: "#6EC3F4",
  skyMid: "#A8DCFA",
  skyCenter: "#D7EFFD",
  white: "#FFFFFF",
  ink: "#0F172A",
  muted: "#334155",
  coral: "#F95738",
  coralSoft: "#FFB89E",
  mint: "#0F766E",
  mintSoft: "#A3F0D6",
  orange: "#EE4D2D",
  orangeBright: "#FF6633",
};

const FONTS = {
  display: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif",
  sans: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
};

const SAFE_L = 135;
const SAFE_W = 780;
const SAFE_CX = SAFE_L + SAFE_W / 2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@600;700;800;900&display=swap');
    * { box-sizing: border-box; }
  `}</style>
);

const PopWaveCanvas: React.FC<{ topColor?: string; bottomColor?: string; children: React.ReactNode }> = ({
  topColor = C.coralSoft,
  bottomColor = C.mintSoft,
  children,
}) => {
  const f = useCurrentFrame();
  const w1 = Math.sin(f * 0.045) * 26;
  const w2 = Math.cos(f * 0.04) * 24;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 26%, ${C.skyCenter} 50%, ${C.skyMid} 76%, ${C.skyTop} 100%)`,
        overflow: "hidden",
      }}
    >
      <svg width={1080} height={360} viewBox="0 0 1080 360" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <path d={`M 0 0 L 1080 0 L 1080 ${210 + w1} Q 760 ${290 - w2} 520 ${225 + w1} T 0 ${245 - w1} Z`} fill={topColor} opacity={0.68} />
        <path d={`M 0 0 L 1080 0 L 1080 ${155 - w2} Q 680 ${215 + w1} 360 ${165 - w2} T 0 ${190 + w2} Z`} fill={topColor} opacity={0.48} />
      </svg>
      <svg width={1080} height={460} viewBox="0 0 1080 460" style={{ position: "absolute", bottom: 0, left: 0, pointerEvents: "none" }}>
        <path d={`M 0 460 L 1080 460 L 1080 ${170 - w1} Q 740 ${90 + w2} 480 ${175 - w1} T 0 ${140 + w2} Z`} fill={bottomColor} opacity={0.72} />
        <path d={`M 0 460 L 1080 460 L 1080 ${250 + w2} Q 640 ${185 - w1} 320 ${245 + w2} T 0 ${225 - w1} Z`} fill={bottomColor} opacity={0.52} />
      </svg>
      {children}
    </AbsoluteFill>
  );
};

const AntiBleedShield: React.FC<{ cy?: number; r?: number }> = ({ cy = 720, r = 395 }) => (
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

type PopMotion = "whipFlash" | "whipRight" | "whipLeft" | "elasticPop" | "detailZoom" | "panAcross" | "pullOut";

const PopProduct: React.FC<{
  src: string;
  top?: number;
  width?: number;
  height?: number;
  startFrame?: number;
  duration?: number;
  mode?: PopMotion;
  origin?: string;
}> = ({
  src,
  top = 240,
  width = 940,
  height = 940,
  startFrame = 0,
  duration = 70,
  mode = "whipRight",
  origin = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, f - startFrame);
  const snap = spring({ frame: lf, fps, config: { damping: 11, stiffness: 255 } });

  let tx = 0;
  let ty = 0;
  let rot = 0;
  let scale = 1;
  const beatFloat = mode === "whipFlash" || mode === "panAcross" ? 0 : Math.sin(lf * 0.16) * 5.5;

  if (mode === "whipFlash") {
    scale = interpolate(lf, [0, 6], [1.12, 0.98], clamp);
  } else if (mode === "whipRight") {
    tx = interpolate(snap, [0, 1], [340, 0]);
    rot = interpolate(snap, [0, 1], [9, 0]);
    scale = interpolate(lf, [0, duration], [0.97, 1.09], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "whipLeft") {
    tx = interpolate(snap, [0, 1], [-340, 0]);
    rot = interpolate(snap, [0, 1], [-9, 0]);
    scale = interpolate(lf, [0, duration], [0.97, 1.09], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "elasticPop") {
    ty = interpolate(snap, [0, 1], [90, 0]);
    rot = interpolate(snap, [0, 1], [-6, 0]);
    scale = interpolate(snap, [0, 1], [0.76, 1.02]) * interpolate(lf, [0, duration], [0.98, 1.06], clamp);
  } else if (mode === "detailZoom") {
    tx = interpolate(snap, [0, 1], [150, 0]);
    scale = interpolate(lf, [0, duration], [1.04, 1.29], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "panAcross") {
    tx = interpolate(lf, [0, duration], [95, -95], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(snap, [0, 1], [1.14, 1.2]);
  } else if (mode === "pullOut") {
    ty = interpolate(snap, [0, 1], [30, 0]);
    scale = interpolate(lf, [0, duration], [1.14, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) });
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
        transform: `translate3d(${tx}px, ${ty + beatFloat}px, 0) scale(${scale}) rotate(${rot}deg)`,
        opacity: mode === "whipFlash" ? 1 : interpolate(snap, [0, 0.2], [0, 1], clamp),
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
    </div>
  );
};

const KineticTape: React.FC<{ bg: string; color?: string; tilt?: number; delay: number; children: React.ReactNode }> = ({
  bg,
  color = "#FFF",
  tilt = -1.6,
  delay,
  children,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 12, stiffness: 260 } });
  return (
    <div
      style={{
        display: "inline-block",
        padding: "7px 22px 9px",
        background: bg,
        color,
        borderRadius: 6,
        transform: `rotate(${tilt}deg) skewX(-5deg) scale(${interpolate(s, [0, 1], [0.75, 1])})`,
        opacity: interpolate(s, [0, 0.25], [0, 1], clamp),
      }}
    >
      {children}
    </div>
  );
};

const Scene1PopHook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flashes = ["06-angle.png", "05-angle.png", "01-angle.png"];
  const isFlash = f < 18;
  const flashIdx = Math.min(2, Math.floor(f / 6));
  const mid = Math.round(S1_DUR * 0.55);
  const titleIn = spring({ frame: Math.max(0, f - 6), fps, config: { damping: 13, stiffness: 235 } });

  return (
    <PopWaveCanvas topColor={C.coralSoft} bottomColor={C.mintSoft}>
      <AntiBleedShield cy={720} r={395} />
      {isFlash ? (
        <PopProduct key={`s1-fl-${flashIdx}`} src={`${SLUG}/studio/${flashes[flashIdx]}`} startFrame={flashIdx * 6} duration={6} mode="whipFlash" />
      ) : f < mid ? (
        <PopProduct key="s1-tilt" src={`${SLUG}/studio/05-angle.png`} startFrame={18} duration={mid - 18} mode="elasticPop" />
      ) : (
        <PopProduct key="s1-hero" src={`${SLUG}/studio/01-angle.png`} startFrame={mid} duration={S1_DUR - mid} mode="whipRight" />
      )}
      <div
        style={{
          position: "absolute",
          left: SAFE_L,
          width: SAFE_W,
          top: 222,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `translateY(${interpolate(titleIn, [0, 1], [38, 0])}px)`,
          opacity: interpolate(titleIn, [0, 0.28], [0, 1], clamp),
        }}
      >
        <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 62, lineHeight: 0.98, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
          3 ALASAN PRODUK INI
        </div>
        <div style={{ marginTop: 12 }}>
          <KineticTape bg={C.coral} color="#FFF" tilt={-1.6} delay={16}>
            <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 32, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
              BIKIN LUPA YANG LAMA!
            </span>
          </KineticTape>
        </div>
      </div>
    </PopWaveCanvas>
  );
};

const Scene2FactsOneTwo: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S2_DUR * 0.35);
  const c2 = Math.round(S2_DUR * 0.63);
  const isFact2 = f >= c2;

  return (
    <PopWaveCanvas topColor={isFact2 ? C.mintSoft : C.coralSoft} bottomColor={isFact2 ? C.coralSoft : C.mintSoft}>
      <AntiBleedShield cy={720} r={395} />
      {f < c1 ? (
        <PopProduct key="s2-a" src={`${SLUG}/studio/03-angle.png`} startFrame={0} duration={c1} mode="detailZoom" origin="50% 56%" />
      ) : f < c2 ? (
        <PopProduct key="s2-b" src={`${SLUG}/studio/06-angle.png`} startFrame={c1} duration={c2 - c1} mode="whipRight" />
      ) : (
        <PopProduct key="s2-c" src={`${SLUG}/studio/08-angle.png`} startFrame={c2} duration={S2_DUR - c2} mode="whipLeft" />
      )}
      <div key={isFact2 ? "h2" : "h1"} style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 222, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <KineticTape bg={isFact2 ? C.mint : C.coral} tilt={-2.5} delay={isFact2 ? c2 + 2 : 2}>
            <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 34, lineHeight: 1 }}>{isFact2 ? "02" : "01"}</span>
          </KineticTape>
          <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 54, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
            {isFact2 ? "MATERIAL KOKOH" : "FITUR ANDALAN"}
          </span>
        </div>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 26, color: C.muted, marginTop: 10 }}>
          {isFact2 ? "Awet dipakai rutin setiap hari" : "Detail rapi • nyaman banget dipakai"}
        </div>
      </div>
    </PopWaveCanvas>
  );
};

const Scene3FactThree: React.FC = () => {
  const f = useCurrentFrame();
  const mid = Math.round(S3_DUR * 0.58);
  return (
    <PopWaveCanvas topColor={C.coralSoft} bottomColor={C.mintSoft}>
      <AntiBleedShield cy={720} r={395} />
      {f < mid ? (
        <PopProduct key="s3-a" src={`${SLUG}/studio/02-angle.png`} startFrame={0} duration={mid} mode="whipRight" />
      ) : (
        <PopProduct key="s3-b" src={`${SLUG}/studio/07-angle.png`} startFrame={mid} duration={S3_DUR - mid} mode="whipLeft" />
      )}
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 222, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <KineticTape bg={C.coral} tilt={-2.5} delay={2}>
            <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 34, lineHeight: 1 }}>03</span>
          </KineticTape>
          <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 50, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
            DESAIN SERBAGUNA
          </span>
        </div>
        <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 24, color: C.mint, letterSpacing: "0.08em", marginTop: 10 }}>
          PRAKTIS &nbsp;•&nbsp; RINGAN &nbsp;•&nbsp; ESTETIK
        </div>
      </div>
    </PopWaveCanvas>
  );
};

const Scene4SizePopCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(S4_DUR * 0.40);
  const idx = f < b1 ? 0 : 1;
  const activeVar = f < 50 ? 0 : f < 80 ? 1 : 2;
  const variants = ["VARIAN 1", "VARIAN 2", "VARIAN 3"];
  const ctaDelay = 64;
  const ctaIn = spring({ frame: Math.max(0, f - ctaDelay), fps, config: { damping: 13, stiffness: 230 } });
  const ctaBeat = f > ctaDelay + 14 ? 1 + 0.03 * Math.sin((f - (ctaDelay + 14)) * 0.24) : 1;
  const shineX = interpolate(Math.max(0, f - ctaDelay) % 52, [0, 26], [-220, 820], clamp);
  const arrowNudge = Math.sin(f * 0.3) * 4.5;

  return (
    <PopWaveCanvas topColor={C.mintSoft} bottomColor={C.coralSoft}>
      <AntiBleedShield cy={695} r={400} />
      <PopProduct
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
        <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 60, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
          PILIH FAVORITMU
        </div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 34, marginTop: 14 }}>
          {variants.map((v, sIdx) => {
            const isAct = sIdx === activeVar;
            return (
              <div key={v} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: isAct ? 34 : 28, color: isAct ? C.coral : C.muted, letterSpacing: "-0.01em" }}>
                  {v}
                </span>
                <div style={{ height: 4, width: isAct ? "100%" : "0%", background: C.coral, marginTop: 4, borderRadius: 2 }} />
              </div>
            );
          })}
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
          <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 33, color: "#FFF", lineHeight: 1.0, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
            CEK VARIANMU MASIH ADA?
          </span>
        </div>
      </div>
    </PopWaveCanvas>
  );
};

export const Style4KineticPopTemplate: React.FC = () => (
  <AbsoluteFill style={{ background: C.skyMid }}>
    <FontLoader />
    <Sequence from={0} durationInFrames={S1_DUR}><Scene1PopHook /></Sequence>
    <Sequence from={S2_START} durationInFrames={S2_DUR}><Scene2FactsOneTwo /></Sequence>
    <Sequence from={S3_START} durationInFrames={S3_DUR}><Scene3FactThree /></Sequence>
    <Sequence from={S4_START} durationInFrames={S4_DUR}><Scene4SizePopCTA /></Sequence>
    <Audio
      src={staticFile(`${SLUG}/audio/bgm.mp3`)}
      volume={(f) => Math.min(interpolate(f, [0, 12], [0, 0.16], clamp), interpolate(f, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0.16, 0], clamp))}
      loop
    />
    <Sequence from={8}><Audio src={staticFile(`${SLUG}/audio/${SLUG}-vo.mp3`)} volume={1.0} /></Sequence>
    <Sequence from={0} durationInFrames={14}><Audio src={staticFile(`${SLUG}/audio/sfx-beat-snap.mp3`)} volume={0.48} /></Sequence>
    <Sequence from={12} durationInFrames={14}><Audio src={staticFile(`${SLUG}/audio/sfx-beat-snap.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S2_START} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.46} /></Sequence>
    <Sequence from={S3_START} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.46} /></Sequence>
    <Sequence from={S4_START} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.46} /></Sequence>
  </AbsoluteFill>
);
