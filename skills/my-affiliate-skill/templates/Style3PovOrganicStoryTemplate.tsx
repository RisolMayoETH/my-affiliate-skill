/**
 * Style3PovOrganicStoryTemplate.tsx
 * STYLE 3 — POV ORGANIK / VIRAL STORY (v2 — ZERO Progress Bar, ZERO AI-Template Pills!)
 *
 * Permanent User-Approved Design Signature:
 *  - Breeze/Aqua Sky-Blue Gradient (#78C5EE -> #B3E2F7 -> #DCF3FC -> #9AD5F3) + Deep Teal + Warm Butter Marker
 *  - ZERO top story progress bar (clean airy top safe zone!)
 *  - ZERO boxed photo frames (mixBlendMode: "multiply" + feathered softbox AntiBleedShield)
 *  - ZERO generic SaaS/AI rounded pills or ✓ circle badges!
 *  - Signature Creator Mechanics:
 *      1. Flat authentic follower question reply sticker opener
 *      2. Smooth Mobile Gallery Swipe transitions (outgoing glides left, incoming springs right)
 *      3. Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows & Squiggle Underlines (`Outfit + Caveat`)
 *      4. Early-entry Click-Curiosity CTA (`↙ INTIP PRODUKNYA DI BAWAH`)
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
const TOTAL_FRAMES = 816; // Replace with imported TOTAL_FRAMES

const S1_DUR = 186;
const S2_START = 186;
const S2_DUR = 222;
const S3_START = 408;
const S3_DUR = 216;
const S4_START = 624;
const S4_DUR = Math.max(180, TOTAL_FRAMES - S4_START);

const C = {
  skyTop: "#78C5EE",
  skyMid: "#B3E2F7",
  skyCenter: "#DCF3FC",
  skyBottom: "#9AD5F3",
  white: "#FFFFFF",
  forest: "#0F3D3E",
  sageAccent: "#0F766E",
  markerYellow: "#FDE68A",
  markerSage: "#A7F3D0",
  muted: "#335C67",
  orange: "#EE4D2D",
  orangeBright: "#FF6633",
};

const FONTS = {
  sans: "'Outfit', 'Segoe UI', sans-serif",
  hand: "'Caveat', cursive",
};

const SAFE_L = 135;
const SAFE_W = 780;
const SAFE_CX = SAFE_L + SAFE_W / 2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Outfit:wght@500;600;700;800;900&display=swap');
    * { box-sizing: border-box; }
  `}</style>
);

const StoryCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 24%, ${C.skyCenter} 50%, ${C.skyMid} 78%, ${C.skyBottom} 100%)`,
      overflow: "hidden",
    }}
  >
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

type StoryMotion = "gentleZoom" | "swipeIn" | "detailZoom" | "panAcross" | "pullOut" | "softTurn";

const SwipeProduct: React.FC<{
  src: string;
  prevSrc?: string;
  top?: number;
  width?: number;
  height?: number;
  startFrame?: number;
  duration?: number;
  mode?: StoryMotion;
  origin?: string;
}> = ({
  src,
  prevSrc,
  top = 240,
  width = 935,
  height = 935,
  startFrame = 0,
  duration = 75,
  mode = "swipeIn",
  origin = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, f - startFrame);
  const enter = spring({ frame: lf, fps, config: { damping: 16, stiffness: 190 } });
  const exitP = interpolate(lf, [0, 11], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  let tx = 0;
  let ty = 0;
  let rot = 0;
  let scale = 1;
  const floatY = mode === "panAcross" ? 0 : Math.sin(lf * 0.1) * 4;

  if (mode === "swipeIn") {
    tx = interpolate(enter, [0, 1], [230, 0]);
    rot = interpolate(enter, [0, 1], [3.5, 0]);
    scale = interpolate(lf, [0, duration], [0.97, 1.07], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "detailZoom") {
    tx = interpolate(enter, [0, 1], [140, 0]);
    scale = interpolate(lf, [0, duration], [1.03, 1.26], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "softTurn") {
    tx = interpolate(enter, [0, 1], [190, 0]);
    rot = interpolate(lf, [0, duration], [-5, 5], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(lf, [0, duration], [0.96, 1.04], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else if (mode === "panAcross") {
    tx = interpolate(lf, [0, duration], [90, -90], { ...clamp, easing: Easing.inOut(Easing.sin) });
    scale = interpolate(enter, [0, 1], [1.12, 1.18]);
  } else if (mode === "pullOut") {
    tx = interpolate(enter, [0, 1], [170, 0]);
    scale = interpolate(lf, [0, duration], [1.12, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) });
  } else {
    ty = interpolate(enter, [0, 1], [28, 0]);
    scale = interpolate(lf, [0, duration], [0.96, 1.11], { ...clamp, easing: Easing.out(Easing.cubic) });
  }

  return (
    <>
      {prevSrc && exitP < 1 && (
        <div
          style={{
            position: "absolute",
            left: SAFE_CX - width / 2,
            top,
            width,
            height,
            mixBlendMode: "multiply",
            transform: `translate3d(${interpolate(exitP, [0, 1], [0, -240])}px, 0, 0) scale(${interpolate(exitP, [0, 1], [1, 0.92])}) rotate(${interpolate(exitP, [0, 1], [0, -4])}deg)`,
            opacity: interpolate(exitP, [0, 0.85], [1, 0], clamp),
            pointerEvents: "none",
          }}
        >
          <Img src={staticFile(prevSrc)} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
        </div>
      )}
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
    </>
  );
};

const StoryFade: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 16, stiffness: 210 } });
  return (
    <div style={{ transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`, opacity: interpolate(p, [0, 0.3], [0, 1], clamp) }}>
      {children}
    </div>
  );
};

const MarkerCreatorNote: React.FC<{
  text: string;
  startFrame: number;
  endFrame: number;
  left: number;
  top: number;
  tilt?: number;
  markerColor?: string;
  arrowDir?: "down-right" | "down-left";
}> = ({ text, startFrame, endFrame, left, top, tilt = -2.5, markerColor = C.markerYellow, arrowDir = "down-right" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < startFrame || f > endFrame + 6) return null;
  const lf = f - startFrame;
  const swipe = interpolate(lf, [0, 14], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  const textIn = spring({ frame: Math.max(0, lf - 3), fps, config: { damping: 16, stiffness: 220 } });
  const arrowDraw = interpolate(lf, [6, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fadeOut = interpolate(f, [endFrame - 6, endFrame + 2], [1, 0], clamp);

  return (
    <div style={{ position: "absolute", left, top, transform: `rotate(${tilt}deg)`, opacity: fadeOut, pointerEvents: "none" }}>
      <div style={{ position: "relative", display: "inline-block", padding: "2px 12px" }}>
        <div style={{ position: "absolute", left: 0, bottom: 3, height: 24, width: `${swipe}%`, background: markerColor, transform: "skewX(-10deg)", borderRadius: 3 }} />
        <span style={{ position: "relative", fontFamily: FONTS.hand, fontWeight: 700, fontSize: 40, lineHeight: 1.0, color: C.forest, whiteSpace: "nowrap", opacity: interpolate(textIn, [0, 0.3], [0, 1], clamp) }}>
          {text}
        </span>
      </div>
      <div style={{ display: "flex", justifyContent: arrowDir === "down-right" ? "flex-end" : "flex-start", paddingLeft: 18, paddingRight: 18, marginTop: -2 }}>
        <svg width={54} height={46} viewBox="0 0 54 46" fill="none">
          <path
            d={arrowDir === "down-right" ? "M 8 4 Q 32 10 38 38 M 28 31 L 39 40 L 45 27" : "M 46 4 Q 22 10 16 38 M 26 31 L 15 40 L 9 27"}
            stroke={C.sageAccent}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="110"
            strokeDashoffset={110 * (1 - arrowDraw)}
          />
        </svg>
      </div>
    </div>
  );
};

const HandUnderline: React.FC<{ delay: number; width?: number; color?: string }> = ({ delay, width = 280, color = C.sageAccent }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [delay, delay + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg width={width} height={14} viewBox={`0 0 ${width} 14`} fill="none" style={{ display: "block", margin: "4px auto 0" }}>
      <path
        d={`M 4 9 Q ${width * 0.25} 2 ${width * 0.5} 8 T ${width - 4} 6`}
        stroke={color}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeDasharray={width + 40}
        strokeDashoffset={(width + 40) * (1 - draw)}
      />
    </svg>
  );
};

const Scene1OrganicHook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mid = Math.round(S1_DUR * 0.56);
  const bubblePop = spring({ frame: Math.max(0, f - 4), fps, config: { damping: 14, stiffness: 210 } });
  const swapOut = interpolate(f, [mid - 6, mid + 5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const spillIn = spring({ frame: Math.max(0, f - mid), fps, config: { damping: 14, stiffness: 215 } });
  const hlSwipe = interpolate(f, [mid + 10, mid + 28], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });

  return (
    <StoryCanvas>
      <AntiBleedShield cy={720} r={400} />
      {f < mid ? (
        <SwipeProduct key="s1-a" src={`${SLUG}/studio/06-angle.png`} startFrame={0} duration={mid} mode="gentleZoom" />
      ) : (
        <SwipeProduct key="s1-b" src={`${SLUG}/studio/05-angle.png`} prevSrc={`${SLUG}/studio/06-angle.png`} startFrame={mid} duration={S1_DUR - mid} mode="swipeIn" />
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
            transform: `translateY(${interpolate(swapOut, [0, 1], [0, -40])}px) scale(${interpolate(bubblePop, [0, 1], [0.88, 1])})`,
            opacity: Math.min(interpolate(bubblePop, [0, 0.28], [0, 1], clamp), interpolate(swapOut, [0, 0.85], [1, 0], clamp)),
          }}
        >
          {/* IMPORTANT: NEVER fabricate fake follower comments or unverified personal usage claims.
              Use a real audience question or frame neutrally as a common buyer question. */}
          <div style={{ maxWidth: 680, background: C.white, borderRadius: "20px 20px 20px 6px", padding: "16px 26px 18px", boxShadow: "0 8px 24px rgba(29,59,47,0.08)", textAlign: "left" }}>
            <div style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 16, color: C.muted, marginBottom: 4 }}>Pertanyaan yang sering muncul</div>
            <div style={{ fontFamily: FONTS.sans, fontWeight: 800, fontSize: 28, lineHeight: 1.24, color: C.forest }}>
              “Ada [kategori] yang praktis buat [kebutuhan harian]?”
            </div>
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
            transform: `translateY(${interpolate(spillIn, [0, 1], [38, 0])}px)`,
            opacity: interpolate(spillIn, [0, 0.3], [0, 1], clamp),
          }}
        >
          <div style={{ fontFamily: FONTS.hand, fontWeight: 700, fontSize: 48, lineHeight: 0.95, color: C.sageAccent }}>
            Coba lihat detail yang satu ini!
          </div>
          <div style={{ position: "relative", display: "inline-block", marginTop: 4, padding: "0 14px" }}>
            <div style={{ position: "absolute", left: 0, bottom: 4, height: 22, width: `${hlSwipe}%`, background: C.markerYellow, transform: "skewX(-8deg)", borderRadius: 3 }} />
            <span style={{ position: "relative", fontFamily: FONTS.sans, fontWeight: 900, fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.02em", color: C.forest, whiteSpace: "nowrap" }}>
              RINGKAS & PRAKTIS HARIAN
            </span>
          </div>
        </div>
      </div>
    </StoryCanvas>
  );
};

const Scene2DailyProof: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S2_DUR * 0.36);
  const c2 = Math.round(S2_DUR * 0.66);
  const beats = [
    { from: 0, img: "03-angle.png", prev: "05-angle.png", mode: "detailZoom" as StoryMotion, origin: "50% 56%" },
    { from: c1, img: "08-angle.png", prev: "03-angle.png", mode: "swipeIn" as StoryMotion, origin: "50% 52%" },
    { from: c2, img: "02-angle.png", prev: "08-angle.png", mode: "swipeIn" as StoryMotion, origin: "50% 55%" },
  ];
  const headers = [
    { from: 0, hand: "Asli enak banget dipakai", title: "NYAMAN & PRAKTIS HARIAN" },
    { from: c2, hand: "Tunggu sebentar...", title: "BELUM SELESAI NIH!" },
  ];
  let pIdx = 0;
  for (let i = 0; i < beats.length; i++) if (f >= beats[i].from) pIdx = i;
  const b = beats[pIdx];
  const nextFrom = pIdx + 1 < beats.length ? beats[pIdx + 1].from : S2_DUR;
  const hIdx = f < headers[1].from ? 0 : 1;
  const h = headers[hIdx];

  return (
    <StoryCanvas>
      <AntiBleedShield cy={720} r={400} />
      <SwipeProduct key={`s2-p-${pIdx}`} src={`${SLUG}/studio/${b.img}`} prevSrc={`${SLUG}/studio/${b.prev}`} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <MarkerCreatorNote text="detailnya rapi banget!" startFrame={10} endFrame={c1 - 4} left={154} top={388} tilt={-2.8} markerColor={C.markerYellow} arrowDir="down-right" />
      <MarkerCreatorNote text="super praktis dipakai" startFrame={c1 + 6} endFrame={c2 - 4} left={528} top={388} tilt={2.4} markerColor={C.markerSage} arrowDir="down-left" />
      <div key={`s2-hdr-${hIdx}`} style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 224, textAlign: "center" }}>
        <StoryFade delay={h.from + 2}><div style={{ fontFamily: FONTS.hand, fontWeight: 700, fontSize: 46, lineHeight: 0.96, color: C.sageAccent }}>{h.hand}</div></StoryFade>
        <StoryFade delay={h.from + 7}><div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.02em", color: C.forest, marginTop: 4, whiteSpace: "nowrap" }}>{h.title}</div></StoryFade>
      </div>
    </StoryCanvas>
  );
};

const Scene3FamilyMirror: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.round(S3_DUR * 0.42);
  const c2 = Math.round(S3_DUR * 0.65);
  const beats = [
    { from: 0, img: "04-angle.png", prev: "02-angle.png", mode: "panAcross" as StoryMotion, origin: "50% 50%" },
    { from: c1, img: "01-angle.png", prev: "04-angle.png", mode: "detailZoom" as StoryMotion, origin: "78% 46%" },
    { from: c2, img: "07-angle.png", prev: "01-angle.png", mode: "softTurn" as StoryMotion, origin: "50% 50%" },
  ];
  const headers = [
    { from: 0, hand: "Pas buat kebutuhan harian", title: "RINGAN & AWET DIPAKAI", spec: "" },
    { from: c2 - 2, hand: "Praktis ke mana aja", title: "PILIHAN FAVORIT HARIAN", spec: "Kerja  /  Kuliah  /  Harian" },
  ];
  let pIdx = 0;
  for (let i = 0; i < beats.length; i++) if (f >= beats[i].from) pIdx = i;
  const b = beats[pIdx];
  const nextFrom = pIdx + 1 < beats.length ? beats[pIdx + 1].from : S3_DUR;
  const hIdx = f < headers[1].from ? 0 : 1;
  const h = headers[hIdx];

  return (
    <StoryCanvas>
      <AntiBleedShield cy={720} r={400} />
      <SwipeProduct key={`s3-p-${pIdx}`} src={`${SLUG}/studio/${b.img}`} prevSrc={`${SLUG}/studio/${b.prev}`} startFrame={b.from} duration={nextFrom - b.from} mode={b.mode} origin={b.origin} />
      <MarkerCreatorNote text="finishingnya cakep!" startFrame={c1 + 4} endFrame={c2 - 4} left={535} top={388} tilt={2.5} markerColor={C.markerYellow} arrowDir="down-left" />
      <div key={`s3-hdr-${hIdx}`} style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 224, textAlign: "center" }}>
        <StoryFade delay={h.from + 2}><div style={{ fontFamily: FONTS.hand, fontWeight: 700, fontSize: 46, lineHeight: 0.96, color: C.sageAccent }}>{h.hand}</div></StoryFade>
        <StoryFade delay={h.from + 7}><div style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.02em", color: C.forest, marginTop: 4, whiteSpace: "nowrap" }}>{h.title}</div></StoryFade>
        {h.spec && (
          <StoryFade delay={h.from + 12}>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: 22, letterSpacing: "0.06em", color: C.muted }}>{h.spec}</div>
              <HandUnderline delay={h.from + 15} width={320} color={C.sageAccent} />
            </div>
          </StoryFade>
        )}
      </div>
    </StoryCanvas>
  );
};

const Scene4BuyerSpyCTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(S4_DUR * 0.34);
  const idx = f < b1 ? 0 : 1;
  const ctaDelay = 34;
  const ctaIn = spring({ frame: Math.max(0, f - ctaDelay), fps, config: { damping: 14, stiffness: 215 } });
  const ctaBeat = f > ctaDelay + 14 ? 1 + 0.028 * Math.sin((f - (ctaDelay + 14)) * 0.23) : 1;
  const shineX = interpolate(Math.max(0, f - ctaDelay) % 54, [0, 27], [-220, 820], clamp);
  const arrowNudge = Math.sin(f * 0.3) * 4.5;
  const hlSwipe = interpolate(f, [12, 28], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });

  return (
    <StoryCanvas>
      <AntiBleedShield cy={695} r={400} />
      <SwipeProduct
        key={`s4-p-${idx}`}
        src={`${SLUG}/studio/${idx === 0 ? "01-angle.png" : "04-angle.png"}`}
        prevSrc={`${SLUG}/studio/${idx === 0 ? "07-angle.png" : "01-angle.png"}`}
        top={224}
        width={950}
        height={920}
        startFrame={idx === 0 ? 0 : b1}
        duration={idx === 0 ? b1 : S4_DUR - b1}
        mode={idx === 0 ? "swipeIn" : "pullOut"}
      />
      <div style={{ position: "absolute", left: SAFE_L, width: SAFE_W, top: 218, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <StoryFade delay={2}><div style={{ fontFamily: FONTS.hand, fontWeight: 700, fontSize: 48, lineHeight: 0.96, color: C.sageAccent }}>Nggak usah percaya aku dulu...</div></StoryFade>
        <StoryFade delay={8}>
          <div style={{ position: "relative", display: "inline-block", marginTop: 4, padding: "0 12px" }}>
            <div style={{ position: "absolute", left: 0, bottom: 4, height: 20, width: `${hlSwipe}%`, background: C.markerYellow, transform: "skewX(-8deg)", borderRadius: 3 }} />
            <span style={{ position: "relative", fontFamily: FONTS.sans, fontWeight: 900, fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.02em", color: C.forest, whiteSpace: "nowrap" }}>
              COBA INTIP PRODUKNYA
            </span>
          </div>
        </StoryFade>
        <StoryFade delay={14}>
          <div style={{ marginTop: 10, fontFamily: FONTS.sans, fontWeight: 700, fontSize: 21, letterSpacing: "0.08em", color: C.muted }}>
            PILIHAN LENGKAP DI KERANJANG
          </div>
        </StoryFade>
      </div>

      <div style={{ position: "absolute", left: SAFE_L + 8, width: SAFE_W - 16, top: 996 }}>
        <div
          style={{
            position: "relative",
            padding: "24px 22px",
            borderRadius: 28,
            background: `linear-gradient(135deg, ${C.orange}, ${C.orangeBright})`,
            boxShadow: "0 18px 42px rgba(238,77,45,0.38)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            overflow: "hidden",
            transform: `translateY(${interpolate(ctaIn, [0, 1], [60, 0])}px) scale(${ctaBeat})`,
            opacity: interpolate(ctaIn, [0, 0.25], [0, 1], clamp),
          }}
        >
          <div style={{ position: "absolute", top: -40, left: shineX, width: 90, height: 180, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)", transform: "skewX(-22deg)" }} />
          <svg width={34} height={34} viewBox="0 0 24 24" fill="none" style={{ transform: `translate3d(${-arrowNudge}px, ${arrowNudge}px, 0)`, flexShrink: 0 }}>
            <path d="M17 7L7 17M7 9v8h8" stroke="#FFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: FONTS.sans, fontWeight: 900, fontSize: 33, color: "#FFF", lineHeight: 1.0, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
            INTIP PRODUKNYA DI BAWAH
          </span>
        </div>
      </div>
    </StoryCanvas>
  );
};

export const Style3PovOrganicStoryTemplate: React.FC = () => (
  <AbsoluteFill style={{ background: C.skyMid }}>
    <FontLoader />
    <Sequence from={0} durationInFrames={S1_DUR}><Scene1OrganicHook /></Sequence>
    <Sequence from={S2_START} durationInFrames={S2_DUR}><Scene2DailyProof /></Sequence>
    <Sequence from={S3_START} durationInFrames={S3_DUR}><Scene3FamilyMirror /></Sequence>
    <Sequence from={S4_START} durationInFrames={S4_DUR}><Scene4BuyerSpyCTA /></Sequence>
    <Audio
      src={staticFile(`${SLUG}/audio/bgm.mp3`)}
      volume={(f) => Math.min(interpolate(f, [0, 14], [0, 0.14], clamp), interpolate(f, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0.14, 0], clamp))}
      loop
    />
    <Sequence from={8}><Audio src={staticFile(`${SLUG}/audio/${SLUG}-vo.mp3`)} volume={1.0} /></Sequence>
    <Sequence from={4} durationInFrames={20}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.44} /></Sequence>
    <Sequence from={S2_START} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.38} /></Sequence>
    <Sequence from={S3_START} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.38} /></Sequence>
    <Sequence from={S4_START} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-whoosh-clean.mp3`)} volume={0.40} /></Sequence>
    <Sequence from={S4_START + 34} durationInFrames={24}><Audio src={staticFile(`${SLUG}/audio/sfx-pop-ui.mp3`)} volume={0.48} /></Sequence>
  </AbsoluteFill>
);
