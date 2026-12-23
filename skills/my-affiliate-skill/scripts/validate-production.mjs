import { audit, probe, check, read } from "./project.mjs";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import path from "node:path";
const m = audit("."),
  { totalFrames, fps, delay } = m.tr;
const { buildTimeline } = await import(
  pathToFileURL(path.resolve("src/timeline.mjs"))
);
const beats = buildTimeline(m.tr);
check(
  JSON.stringify(beats) === JSON.stringify(m.beats),
  "Manifest differs from transcript",
);
check(
  fs.readFileSync("src/Transcript.ts", "utf8") ===
    "export const FPS=30, VO_DELAY=" +
      delay +
      ", TOTAL_FRAMES=" +
      totalFrames +
      ";\nexport const SCENES=" +
      JSON.stringify(m.tr.scenes, null, 2) +
      " as const;\n",
  "Regenerate from updated transcript",
);
const audio = probe("public/" + m.voice);
const voiceEnd = delay + Math.round(Number(audio.format.duration) * fps);
check(
  audio.streams.some((s) => s.codec_type === "audio") &&
    voiceEnd <= totalFrames + 1 &&
    voiceEnd >= m.tr.scenes.at(-1).endFrame - 3,
  "VO out of sync or clipped",
);
if (m.style >= 7) {
  const brief = read("src/brief.json");
  check(
    brief.voice === m.voice &&
      brief.style === m.style &&
      brief.platform === m.platform &&
      brief.shots.length === beats.length,
    "Brief mismatch",
  );
  for (const [i, s] of brief.shots.entries()) {
    check(
      m.assets.includes(s.media) &&
        s.title.length <= 48 &&
        s.label.length <= 26,
      "Bad shot",
    );
    if (/\.(mp4|webm)$/i.test(s.media)) {
      const clip = probe("public/" + s.media);
      const v = clip.streams.find((s) => s.codec_type === "video");
      check(
        v &&
          Number(v.duration ?? clip.format.duration) * fps + 0.01 >=
            beats[i].duration + (s.start ?? 0),
        "Short clip " + s.media,
      );
    }
  }
}
const file = process.argv[2];
if (file) {
  const p = probe(file),
    v = p.streams.find((s) => s.codec_type === "video");
  check(
    v?.width === 1080 &&
      v.height === 1920 &&
      v.codec_name === "h264" &&
      v.pix_fmt === "yuv420p",
    "Wrong video format",
  );
  check(
    v.avg_frame_rate === "30/1" && Number(v.nb_frames) === totalFrames,
    "Wrong FPS or duration",
  );
  check(
    v.color_space === "bt709" &&
      v.color_transfer === "bt709" &&
      v.color_primaries === "bt709" &&
      v.color_range === "tv",
    "Wrong BT.709 tags",
  );
  check(
    p.streams.some(
      (a) =>
        a.codec_name === "aac" &&
        Math.abs(Number(a.duration) - totalFrames / fps) < 0.15,
    ),
    "Audio track mismatch",
  );
  const log = spawnSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-i",
      file,
      "-vn",
      "-af",
      "volumedetect",
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" },
  );
  const peak = Number(log.stderr.match(/max_volume: ([-.\d]+) dB/)?.[1]);
  check(
    log.status === 0 && peak <= -0.1 && peak > -80,
    "Silent or near clipping: " + peak,
  );
  const mean = Number(log.stderr.match(/mean_volume: ([-.\d]+) dB/)?.[1]);
  if (!m.demo && (mean < -18 || mean > -12))
    console.warn("Review mean volume", mean, "dBFS. Listen before delivery.");
  console.log("Decoded peak", peak, "dBFS");
}
console.log(
  JSON.stringify({
    demo: m.demo,
    frames: totalFrames,
    ctaFrame: beats.at(-1).from,
    assets: m.assets.length,
    visualReviewFrames: [
      ...new Set([
        0,
        15,
        45,
        89,
        ...beats.flatMap((b) => [
          b.from + 10,
          b.from + Math.floor(b.duration / 2),
        ]),
        totalFrames - 5,
      ]),
    ].sort((a, b) => a - b),
  }),
);
