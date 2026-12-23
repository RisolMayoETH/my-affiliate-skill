#!/usr/bin/env node
/**
 * render-bt709.mjs
 * Renders a 9:16 Shopee/TikTok affiliate Remotion composition with:
 *  1) Private scratch directory, direct CLI invocation
 *  2) Broadcast BT.709 color lock (png + bt709 + FFmpeg yuv420p tv + h264_metadata VUI)
 *  3) Clean broadcast audio loudness polish (`volume=3.0dB,alimiter=limit=0.85:level=0:latency=1`) with sample-peak verification
 *
 * Usage:
 *   node scripts/render-bt709.mjs <CompositionId> <OutputMp4Name>
 */
import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { createRequire } from "node:module";

const [, , compId, outputName] = process.argv;
if (
  !/^[A-Za-z0-9-]+$/.test(compId ?? "") ||
  !/^[\w .-]+\.mp4$/i.test(outputName ?? "")
) {
  console.error(
    "Usage: node scripts/render-bt709.mjs <CompositionId> <OutputMp4Name>",
  );
  process.exit(1);
}

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");
if (fs.existsSync("production.json"))
  execFileSync(process.execPath, ["scripts/validate-production.mjs"], {
    stdio: "inherit",
  });
fs.mkdirSync(".tmp", { recursive: true });
const tmpDir = fs.mkdtempSync(path.resolve(".tmp", "render-"));
process.on("exit", () => fs.rmSync(tmpDir, { recursive: true, force: true }));
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const rawRelOut = ".tmp/" + path.basename(tmpDir) + "/raw.mp4";
const rawOut = path.resolve(rawRelOut);
const finalOut = path.join(outDir, outputName);

console.log(`[1/2] Rendering crisp PNG/BT.709 master for ${compId}...`);
const cli = path.join(
  path.dirname(
    createRequire(import.meta.url).resolve("@remotion/cli/package.json"),
  ),
  "remotion-cli.js",
);
const res = spawnSync(
  process.execPath,
  [
    cli,
    "render",
    "src/index.ts",
    compId,
    rawRelOut,
    "--codec=h264",
    "--crf=17",
    "--image-format=png",
    "--color-space=bt709",
    "--overwrite",
    "--concurrency=3",
    ...(process.env.CHROME_BIN
      ? ["--browser-executable=" + process.env.CHROME_BIN]
      : []),
  ],
  {
    stdio: "inherit",
    env: { ...process.env, TEMP: tmpDir, TMP: tmpDir },
    shell: false,
  },
);
if (res.status !== 0) process.exit(res.status ?? 1);

console.log(
  "[2/2] Applying FFmpeg Broadcast BT.709 color lock + loudness polish...",
);
execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    rawOut,
    "-vf",
    "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p",
    "-c:v",
    "libx264",
    "-profile:v",
    "high",
    "-level",
    "4.2",
    "-crf",
    "17",
    "-preset",
    "medium",
    "-pix_fmt",
    "yuv420p",
    "-color_range",
    "tv",
    "-colorspace",
    "bt709",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-bsf:v",
    "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0",
    "-af",
    "volume=3.0dB,alimiter=limit=0.85:level=0:latency=1",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-ar",
    "44100",
    "-ac",
    "2",
    "-movflags",
    "+faststart",
    finalOut,
    "-loglevel",
    "warning",
  ],
  { stdio: "inherit" },
);

try {
  fs.unlinkSync(rawOut);
} catch {}

const mb = (fs.statSync(finalOut).size / 1024 / 1024).toFixed(2);
console.log(`DONE! Broadcast BT.709 HD MP4 ready: ${finalOut} (${mb} MB)`);

if (fs.existsSync("production.json"))
  execFileSync(
    process.execPath,
    ["scripts/validate-production.mjs", finalOut],
    { stdio: "inherit" },
  );
