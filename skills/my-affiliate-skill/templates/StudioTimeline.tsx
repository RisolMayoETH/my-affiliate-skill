import { theme } from "./theme";
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FPS, VO_DELAY, TOTAL_FRAMES, SCENES } from "./Transcript";
import { buildTimeline } from "./timeline.mjs";

const MotionScale = React.createContext(1);
// Preserve the local choreography of each art-directed shot as its duration changes.
export function useMotionFrame() {
  const f = useCurrentFrame();
  return f * React.useContext(MotionScale);
}
type Props = {
  slug: string;
  scenes: React.FC[];
  lengths: number[];
  bgm: string;
  level: number;
  effects: [number, number, number, string, number][];
  proofOffset?: number;
};
export function StudioTimeline({
  slug,
  scenes,
  lengths,
  bgm,
  level,
  effects,
  proofOffset = 0,
}: Props) {
  const config = useVideoConfig();
  if (config.durationInFrames !== TOTAL_FRAMES || config.fps !== FPS)
    throw Error("Use Transcript.TOTAL_FRAMES and FPS in Composition");
  const beats = buildTimeline({
    scenes: SCENES,
    totalFrames: TOTAL_FRAMES,
    fps: FPS,
    delay: VO_DELAY,
  });
  return (
    <>
      {beats.map(({ slot, id, from, duration, text }) => {
        const Shot = scenes[slot - 1];
        const native = lengths[slot - 1] ?? duration;
        return (
          <Sequence key={id} from={from} durationInFrames={duration}>
            <MotionScale.Provider value={(native - 1) / (duration - 1)}>
              {slot === 5 ? (
                <AbsoluteFill style={{ alignItems: "center", transform: proofOffset ? `translateY(${proofOffset}px)` : undefined }}>
                  <Img
                    src={staticFile(slug + "/studio/proof-b.png")}
                    style={{
                      position: "absolute",
                      top: 480,
                      width: 740,
                      height: 630,
                      objectFit: "contain",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 235,
                      width: 730,
                      font: "bold 40px/1.16 Arial",
                      textAlign: "center",
                      color: theme?.ink ?? "#152533",
                    }}
                  >
                    {text}
                  </div>
                </AbsoluteFill>
              ) : (
                <Shot />
              )}
            </MotionScale.Provider>
            {effects
              .filter(
                (e) =>
                  e[0] === slot || (slot === 5 && e[0] === 2 && e[1] === 0),
              )
              .map(([, offset, len, file, volume], i) => {
                const at = Math.round((offset * duration) / native);
                return (
                  <Sequence
                    key={i}
                    from={at}
                    durationInFrames={Math.min(len, duration - at)}
                  >
                    <Audio
                      src={staticFile(slug + "/audio/" + file)}
                      volume={volume}
                    />
                  </Sequence>
                );
              })}
          </Sequence>
        );
      })}
      <Audio
        loop
        src={staticFile(slug + "/audio/" + bgm)}
        volume={(f) => level * Math.min(1, f / 14, (TOTAL_FRAMES - f) / 24)}
      />
      <Sequence from={VO_DELAY}>
        <Audio src={staticFile(slug + "/audio/" + slug + "-vo.mp3")} />
      </Sequence>
    </>
  );
}
