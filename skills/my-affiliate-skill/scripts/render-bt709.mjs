#!/usr/bin/env node
/**
 * render-bt709.mjs
 * Renders a 9:16 Remotion affiliate composition and applies the mandatory
 * Shopee Video Broadcast BT.709 yuv420p color-lock post-pass (prevents washed-out uploads).
 *
 * Usage:
 *   node scripts/render-bt709.mjs <CompositionId> <OutputFileName.mp4>
 * Example:
 *   node scripts/render-bt709.mjs SepatuOldiacAd Sepatu-Running-Oldiac-9x16-HD.mp4
 */

import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const [, , compId, outFileName] = process.argv;
if (!compId || !outFileName) {
  console.error("Usage: node scripts/render-bt709.mjs <CompositionId> <OutputFileName.mp4>");
  process.exit(1);
}

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");
const tmpDir = path.join(rootDir, ".tmp", "render-tmp");
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const rawOut = path.join(outDir, "_raw_bt709.mp4");
const finalOut = path.join(outDir, outFileName);
const env = { ...process.env, TEMP: tmpDir, TMP: tmpDir };

console.log(`[1/2] Rendering ${compId} (1080x1920 @ 30fps, PNG + BT.709)...`);
const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";
const res = spawnSync(
  npxCmd,
  [
    "remotion", "render", "src/index.ts", compId, rawOut,
    "--codec=h264", "--crf=17", "--image-format=png", "--color-space=bt709", "--overwrite",
  ],
  { stdio: "inherit", env, shell: process.platform === "win32" }
);
if (res.status !== 0) process.exit(res.status ?? 1);

console.log("[2/2] Applying Shopee Video Broadcast BT.709 yuv420p color-lock pass...");
execFileSync(
  "ffmpeg",
  [
    "-y", "-i", rawOut,
    "-vf", "scale=out_range=tv:out_color_matrix=bt709,eq=saturation=1.08:contrast=1.02:gamma=0.99,format=yuv420p",
    "-c:v", "libx264", "-profile:v", "high", "-level", "4.2", "-crf", "17", "-preset", "slow",
    "-pix_fmt", "yuv420p", "-color_range", "tv",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-bsf:v", "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0",
    "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2", "-movflags", "+faststart",
    finalOut, "-loglevel", "warning",
  ],
  { stdio: "inherit" }
);

try { fs.unlinkSync(rawOut); } catch {}
const mb = (fs.statSync(finalOut).size / (1024 * 1024)).toFixed(2);
console.log(`\nDONE! Final Shopee Video HD MP4 ready:\n  ${finalOut} (${mb} MB)`);

console.log("\n=== FFPROBE STREAM QC ===");
execFileSync("ffprobe", [
  "-v", "error",
  "-show_entries", "format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt,color_space,sample_rate,channels",
  "-of", "default=noprint_wrappers=1",
  finalOut,
], { stdio: "inherit" });

console.log("\n=== AUDIO LOUDNESS QC ===");
const vd = spawnSync("ffmpeg", ["-i", finalOut, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" });
const lines = (vd.stderr || "").split("\n").filter((l) => /mean_volume|max_volume/.test(l));
console.log(lines.join("\n"));
