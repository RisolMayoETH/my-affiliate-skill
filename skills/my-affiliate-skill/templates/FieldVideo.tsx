import { fieldLayout } from "./layout.mjs";
import { theme } from "./theme";
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { buildTimeline } from "./timeline.mjs";
import { FPS, VO_DELAY, TOTAL_FRAMES, SCENES } from "./Transcript";

type Shot = { media: string; title: string; label: string; start?: number };
type Brief = {
  style: number;
  platform: string;
  shots: Shot[];
  voice: string;
  bgm?: string;
};
const art = {
  7: {
    background: "#f6efe5",
    ink: "#232719",
    accent: "#376044",
    face: "Arial",
    left: true,
  },
  8: {
    background: "#161b21",
    ink: "#fff4e1",
    accent: "#e7bd7c",
    face: "Georgia,serif",
    left: false,
  },
  9: {
    background: "#f1f6f4",
    ink: "#072f31",
    accent: "#00756e",
    face: "Arial",
    left: true,
  },
  10: {
    background: "#201f29",
    ink: "#ffffff",
    accent: "#fbce55",
    face: "Arial",
    left: false,
  },
};
function Panel({
  shot,
  index,
  cta,
  brief,
}: {
  shot: Shot;
  index: number;
  cta: boolean;
  brief: Brief;
}) {
  const f = useCurrentFrame();
  const { style, platform } = brief;
  const layout = fieldLayout(style);
  const base = art[style as keyof typeof art];
  const a = theme ? { ...base, background: theme.bg, ink: theme.ink, accent: theme.accent } : base;
  // Closing frame reserves the free band, preventing the CTA from hiding the product.
  const titleTop = 226 + layout.titleY;
  const ctaTop = 1000 + layout.ctaY;
  const ctaMediaTop = titleTop + 280;
  const film = style === 8,
    demo = style === 9,
    social = style === 10;
  const t = interpolate(f, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const src = staticFile(shot.media);
  const frame: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  };
  const label = demo
    ? String(index + 1).padStart(2, "0") + "   /   " + shot.label
    : shot.label;
  const ctaText =
    platform === "tiktok" ? "Cek keranjang kuning" : "Cek keranjang bawah";
  const title = shot.title;
  const copy = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const el = copy.current;
    if (el && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > 272)) {
      throw Error("Shorten title or label at beat " + (index + 1));
    }
  }, [index, title, label]);
  return (
    <AbsoluteFill
      style={{ background: a.background, color: a.ink, fontFamily: a.face }}
    >
      <div
        style={{
          position: "absolute",
          inset: "0 0 0 0",
          background: film && !theme
            ? "radial-gradient(ellipse at 50% 42%,#39424c,transparent 65%)"
            : "transparent",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: cta ? ctaMediaTop : (film ? 104 : 0) + layout.productY,
          transform: `scale(${layout.productScale})`,
          transformOrigin: "center center",
          height: cta ? ctaTop - ctaMediaTop - 32 : film ? 1520 : 1920,
          width: 1080,
          overflow: "hidden",
        }}
      >
        {/\.(mp4|webm)$/i.test(shot.media) ? (
          <OffthreadVideo
            muted
            src={src}
            startFrom={shot.start ?? 0}
            style={frame}
          />
        ) : (
          <Img src={src} style={frame} />
        )}
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          height: 540,
          width: 1080,
          background: "linear-gradient(" + a.background + " 21%,transparent)",
        }}
      />
      <div
        ref={copy}
        style={{
          position: "absolute",
          top: titleTop,
          left: 145,
          width: 760,
          textAlign: a.left ? "left" : "center",
          transform: "translateY(" + (1 - t) * 14 + "px)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            background: a.background,
            color: a.accent,
            padding: "6px 12px",
            font: "bold 24px Arial",
            letterSpacing: 2,
          }}
        >
          {label.toUpperCase()}
        </span>
        <div style={{ marginTop: 8 }}>
          <span
            style={{
              background: a.background,
              padding: "0 10px",
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
              fontSize: title.length > 26 ? 48 : 58,
              lineHeight: 1.2,
              fontWeight: film ? 400 : 800,
              fontStyle: film ? "italic" : "normal",
              overflowWrap: "anywhere",
              borderBottom: social ? "6px solid " + a.accent : undefined,
            }}
          >
            {title}
          </span>
        </div>
        {demo && (
          <div
            style={{
              height: 7,
              width: ((index + 1) * 100) / brief.shots.length + "%",
              background: a.accent,
              marginTop: 14,
            }}
          />
        )}
      </div>
      {cta && (
        <div
          style={{
            position: "absolute",
            top: ctaTop,
            left: 145,
            width: 760,
            lineHeight: "92px",
            textAlign: "center",
            color: theme?.onCta ?? a.background,
            background: theme?.cta ?? a.accent,
            fontFamily: "Arial",
            fontWeight: 700,
            fontSize: 42,
          }}
        >
          {platform === "shopee" && (
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" style={{ verticalAlign: "middle", marginRight: 12 }}>
              <path d="M19 5 5 19M5 7v12h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {ctaText}
        </div>
      )}
    </AbsoluteFill>
  );
}
export const FieldVideo: React.FC<{ brief: Brief }> = ({ brief }) => {
  const beats = buildTimeline({
    scenes: SCENES,
    totalFrames: TOTAL_FRAMES,
    fps: FPS,
    delay: VO_DELAY,
  });
  return (
    <AbsoluteFill>
      {beats.map((b, i) => (
        <Sequence key={b.id} from={b.from} durationInFrames={b.duration}>
          <Panel
            shot={brief.shots[i]}
            index={i}
            cta={b.slot === 4}
            brief={brief}
          />
        </Sequence>
      ))}
      <Sequence from={VO_DELAY}>
        <Audio src={staticFile(brief.voice)} />
      </Sequence>
      {brief.bgm && (
        <Audio
          loop
          src={staticFile(brief.bgm)}
          volume={(f) => 0.12 * Math.min(1, f / 14, (TOTAL_FRAMES - f) / 24)}
        />
      )}
    </AbsoluteFill>
  );
};
