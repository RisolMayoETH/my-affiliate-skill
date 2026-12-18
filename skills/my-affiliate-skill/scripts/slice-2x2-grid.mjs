#!/usr/bin/env node
/**
 * slice-2x2-grid.mjs
 * Slices a 2x2 studio product photography grid (3:4) into 4 clean HD PNGs:
 *  - Automatically trims 2.2% inner gutter on all 4 sides (removes divider hairlines)
 *  - Smoothly lifts near-white studio edges (>= 96.5%) to pure #FFFFFF for seamless mixBlendMode: "multiply"
 *  - Outputs 01.png..04.png (or startIndex..startIndex+3)
 *
 * Usage:
 *   node scripts/slice-2x2-grid.mjs "<input-grid.jpg>" "<output-dir>" [startIndex=1] [gutterPct=0.022]
 */

import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const [, , inputPath, outputDir, startArg = "1", gutterArg = "0.022"] = process.argv;

if (!inputPath || !outputDir) {
  console.error('Usage: node scripts/slice-2x2-grid.mjs "<input-grid.jpg>" "<output-dir>" [startIndex=1] [gutterPct=0.022]');
  process.exit(1);
}

const startIndex = Number(startArg);
const gutterPct = Number(gutterArg);
if (!fs.existsSync(inputPath)) {
  console.error(`Input image not found: ${inputPath}`);
  process.exit(1);
}
fs.mkdirSync(outputDir, { recursive: true });

// Probe exact dimensions via ffprobe
const probe = execFileSync("ffprobe", [
  "-v", "error",
  "-select_streams", "v:0",
  "-show_entries", "stream=width,height",
  "-of", "csv=p=0:s=x",
  inputPath,
], { encoding: "utf8" }).trim();

const [W, H] = probe.split("x").map(Number);
if (!W || !H) {
  console.error(`Could not read image dimensions from: ${inputPath}`);
  process.exit(1);
}

const halfW = Math.floor(W / 2);
const halfH = Math.floor(H / 2);
const padX = Math.max(4, Math.round(halfW * gutterPct));
const padY = Math.max(4, Math.round(halfH * gutterPct));
const cropW = halfW - padX * 2;
const cropH = halfH - padY * 2;

const panels = [
  { name: "top-left", x: padX, y: padY },
  { name: "top-right", x: halfW + padX, y: padY },
  { name: "bottom-left", x: padX, y: halfH + padY },
  { name: "bottom-right", x: halfW + padX, y: halfH + padY },
];

console.log(`Slicing ${path.basename(inputPath)} (${W}x${H}) -> 4 panels (${cropW}x${cropH} each, gutter=${(gutterPct * 100).toFixed(1)}%)...`);

panels.forEach((p, idx) => {
  const num = String(startIndex + idx).padStart(2, "0");
  const outPath = path.join(outputDir, `${num}-panel-${p.name}.png`);

  // Crop quadrant with safe gutter inset + gentle highlight lift to pure #FFFFFF + ensure >= 1000px HD width
  const scaleFilter = cropW < 1000 ? ",scale=1080:-2:flags=lanczos" : "";
  const vf = `crop=${cropW}:${cropH}:${p.x}:${p.y},curves=all='0/0 0.85/0.85 0.965/1 1/1'${scaleFilter}`;

  execFileSync("ffmpeg", [
    "-y", "-v", "error",
    "-i", inputPath,
    "-vf", vf,
    "-frames:v", "1",
    outPath,
  ]);
  console.log(`  [+] ${outPath}`);
});

console.log("DONE! Inspect all 4 sliced PNGs visually before renaming and editing.");
