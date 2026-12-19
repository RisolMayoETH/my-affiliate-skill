#!/usr/bin/env node
/**
 * prep-single-shots.mjs
 * Primary Muse Single-Shot HD processor (`1 image = 1 full uncropped HD product angle`).
 *
 * Cleans near-white studio corners (>= 96.5% luminance -> pure #FFFFFF) so `mixBlendMode: "multiply"`
 * leaves ZERO faint gray box borders, while preserving full native HD resolution (upscaling only if
 * width < 1080px, never downscaling crisp Muse HD renders).
 *
 * Usage:
 *   node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1]
 */
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const [, , inputDirArg, outputDirArg, startIdxArg = "1"] = process.argv;
if (!inputDirArg || !outputDirArg) {
  console.error('Usage: node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1]');
  process.exit(1);
}

const inputDir = path.resolve(inputDirArg);
const outputDir = path.resolve(outputDirArg);
const startIdx = Math.max(1, Number(startIdxArg) || 1);

if (!fs.existsSync(inputDir)) {
  console.error(`Input directory not found: ${inputDir}`);
  process.exit(1);
}

const files = fs
  .readdirSync(inputDir)
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .sort();

if (files.length === 0) {
  console.error(`No image files (.png/.jpg/.webp) found in: ${inputDir}`);
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });
console.log(`Preparing ${files.length} Muse Single-Shot HD image(s) -> ${outputDir}`);

files.forEach((file, i) => {
  const srcPath = path.join(inputDir, file);
  const idxNum = String(startIdx + i).padStart(2, "0");
  const cleanStem = path
    .basename(file, path.extname(file))
    .replace(/^\d+[-_\s]*/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "angle";
  const outPath = path.join(outputDir, `${idxNum}-${cleanStem}.png`);

  // Probe width so we never downscale high-res Muse HD shots; gently upscale only if < 1080px wide
  const dims = execFileSync(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=s=x:p=0", srcPath],
    { encoding: "utf8" }
  ).trim();
  const [w] = dims.split("x").map(Number);

  const filters = ["curves=all='0/0 0.85/0.85 0.965/1 1/1'"];
  if (w && w < 1080) {
    filters.push("scale=1080:-2:flags=lanczos");
  }

  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", srcPath, "-vf", filters.join(","), "-frames:v", "1", outPath]);
  console.log(`  [${idxNum}] ${file} (${dims}) -> ${path.basename(outPath)}`);
});

console.log(`DONE! ${files.length} pure-#FFFFFF single-shot HD PNGs ready for seamless multiply compositing.`);
