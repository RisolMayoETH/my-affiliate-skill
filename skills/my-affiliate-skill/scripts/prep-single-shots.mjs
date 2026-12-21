#!/usr/bin/env node
/**
 * prep-single-shots.mjs
 * Primary Muse Single-Shot HD processor (`1 image = 1 full uncropped HD product angle`).
 *
 * Outputs TRUE Transparent RGBA Cutout PNGs so products sit directly on Full Sky-Blue
 * gradient backgrounds with ZERO white spotlight circle, ZERO `multiply` blue edge fade,
 * and ZERO white halo fringe:
 *   1) If Python `rembg` + `pillow` are installed -> uses AI cutout with alpha matting
 *      (best quality for pure-white products on white backgrounds).
 *   2) Otherwise -> runs a zero-dependency built-in Node + FFmpeg studio white-floor cutout:
 *      - 4-edge BFS flood-fill removing connected studio-white background (`alpha = 0`)
 *      - Enclosed pure-white hole removal (`min >= 250`, `sat <= 4`, cluster `>= 24px`)
 *      - 2-pass boundary feather & white-matte de-fringe (preserves cream/off-white products 100% opaque!)
 *
 * Usage:
 *   node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1] [--no-cutout]
 */
import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const rawArgs = process.argv.slice(2);
const noCutout = rawArgs.includes("--no-cutout");
const positional = rawArgs.filter((a) => !a.startsWith("--"));
const [inputDirArg, outputDirArg, startIdxArg = "1"] = positional;

if (!inputDirArg || !outputDirArg) {
  console.error('Usage: node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1] [--no-cutout]');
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

function hasRembg() {
  if (noCutout) return false;
  const check = spawnSync("python", ["-c", "import rembg, PIL"], { stdio: "ignore" });
  return check.status === 0;
}

function probeDims(srcPath) {
  const dims = execFileSync(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=s=x:p=0", srcPath],
    { encoding: "utf8" }
  ).trim();
  const [w, h] = dims.split("x").map(Number);
  return { w, h, dims };
}

function upscaleFilter(w) {
  return w && w < 1080 ? "scale=1080:-2:flags=lanczos" : "";
}

function removeWhiteBgBuiltIn(srcPath, outPath, origW) {
  const vf = upscaleFilter(origW);
  const decodeArgs = ["-v", "error", "-i", srcPath];
  if (vf) decodeArgs.push("-vf", vf);
  decodeArgs.push("-f", "rawvideo", "-pix_fmt", "rgba", "-");

  // Compute target dimensions cleanly via ffprobe (or post-scale)
  let targetW = origW;
  let targetH = 0;
  if (vf) {
    // Let ffmpeg scale to a temp buffer size we know exactly
    const probeH = probeDims(srcPath).h;
    targetW = 1080;
    targetH = Math.round((probeH * 1080) / origW / 2) * 2;
  } else {
    targetH = probeDims(srcPath).h;
  }

  const rawBuf = execFileSync("ffmpeg", decodeArgs, { maxBuffer: 128 * 1024 * 1024 });
  const expected = targetW * targetH * 4;
  if (rawBuf.length !== expected) {
    // Re-compute height from exact buffer length if rounding differed by 2px
    targetH = Math.floor(rawBuf.length / (targetW * 4));
  }

  const total = targetW * targetH;
  const rgba = Buffer.from(rawBuf.subarray(0, total * 4));
  const bg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // Threshold tuned so studio white (#ECECEC..#FFFFFF neutral) clears while cream/beige products stay solid opaque
  const isBorderWhite = (idx) => {
    const o = idx * 4;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const a = rgba[o + 3];
    if (a < 20) return true;
    const mn = Math.min(r, g, b);
    const mx = Math.max(r, g, b);
    return mn >= 236 && mx - mn <= 16;
  };

  const pushIfWhite = (idx) => {
    if (!bg[idx] && isBorderWhite(idx)) {
      bg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed 4-edge BFS flood-fill
  for (let x = 0; x < targetW; x++) {
    pushIfWhite(x);
    pushIfWhite((targetH - 1) * targetW + x);
  }
  for (let y = 1; y < targetH - 1; y++) {
    pushIfWhite(y * targetW);
    pushIfWhite(y * targetW + targetW - 1);
  }

  while (head < tail) {
    const cur = queue[head++];
    const x = cur % targetW;
    const y = (cur - x) / targetW;
    if (x > 0) pushIfWhite(cur - 1);
    if (x < targetW - 1) pushIfWhite(cur + 1);
    if (y > 0) pushIfWhite(cur - targetW);
    if (y < targetH - 1) pushIfWhite(cur + targetW);
  }

  // Clear enclosed interior pure-white studio holes (handles, strap loops) only if cluster >= 24px
  const visited = new Uint8Array(total);
  const isPureHoleWhite = (idx) => {
    const o = idx * 4;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const mn = Math.min(r, g, b);
    const mx = Math.max(r, g, b);
    return mn >= 250 && mx - mn <= 4;
  };

  const cluster = [];
  for (let i = 0; i < total; i++) {
    if (bg[i] || visited[i] || !isPureHoleWhite(i)) continue;
    cluster.length = 0;
    let qh = 0;
    visited[i] = 1;
    cluster.push(i);
    while (qh < cluster.length) {
      const cur = cluster[qh++];
      const x = cur % targetW;
      const y = (cur - x) / targetW;
      const neighbors = [];
      if (x > 0) neighbors.push(cur - 1);
      if (x < targetW - 1) neighbors.push(cur + 1);
      if (y > 0) neighbors.push(cur - targetW);
      if (y < targetH - 1) neighbors.push(cur + targetW);
      for (const nb of neighbors) {
        if (!bg[nb] && !visited[nb] && isPureHoleWhite(nb)) {
          visited[nb] = 1;
          cluster.push(nb);
        }
      }
    }
    if (cluster.length >= 24) {
      for (const px of cluster) bg[px] = 1;
    }
  }

  // Apply transparent alpha to marked background
  for (let i = 0; i < total; i++) {
    if (bg[i]) rgba[i * 4 + 3] = 0;
  }

  // 2-pass boundary feather & white-matte de-fringe (eliminates white halo & blue edge wash)
  const clampByte = (v) => (v < 0 ? 0 : v > 255 ? 255 : Math.round(v));
  for (let pass = 0; pass < 2; pass++) {
    const nextAlpha = new Uint8Array(total);
    for (let i = 0; i < total; i++) nextAlpha[i] = rgba[i * 4 + 3];

    for (let y = 1; y < targetH - 1; y++) {
      for (let x = 1; x < targetW - 1; x++) {
        const idx = y * targetW + x;
        const o = idx * 4;
        const curA = rgba[o + 3];
        if (curA === 0) continue;

        const adjBg =
          rgba[(idx - 1) * 4 + 3] < 40 ||
          rgba[(idx + 1) * 4 + 3] < 40 ||
          rgba[(idx - targetW) * 4 + 3] < 40 ||
          rgba[(idx + targetW) * 4 + 3] < 40;
        if (!adjBg) continue;

        const r = rgba[o];
        const g = rgba[o + 1];
        const b = rgba[o + 2];
        const mn = Math.min(r, g, b);
        const mx = Math.max(r, g, b);
        const sat = mx - mn;
        if (mn >= 210 && sat <= 18) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const a = Math.max(0, Math.min(1, (248 - lum) / 42));
          if (a < 0.08) {
            nextAlpha[idx] = 0;
          } else {
            rgba[o] = clampByte((r - (1 - a) * 255) / a);
            rgba[o + 1] = clampByte((g - (1 - a) * 255) / a);
            rgba[o + 2] = clampByte((b - (1 - a) * 255) / a);
            nextAlpha[idx] = clampByte(curA * a);
          }
        }
      }
    }
    for (let i = 0; i < total; i++) rgba[i * 4 + 3] = nextAlpha[i];
  }

  execFileSync(
    "ffmpeg",
    ["-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${targetW}x${targetH}`, "-i", "-", "-frames:v", "1", outPath],
    { input: rgba, maxBuffer: 128 * 1024 * 1024 }
  );
}

function removeWhiteBgRembg(srcPath, outPath, origW) {
  const py = [
    "import sys",
    "from PIL import Image",
    "from rembg import remove",
    "src, dst, min_w = sys.argv[1], sys.argv[2], int(sys.argv[3])",
    "img = Image.open(src).convert('RGBA')",
    "if img.width < min_w:",
    "    nh = int(round(img.height * min_w / img.width))",
    "    img = img.resize((min_w, nh), Image.LANCZOS)",
    "out = remove(img, alpha_matting=True)",
    "out.save(dst, 'PNG')",
  ].join("\n");
  execFileSync("python", ["-c", py, srcPath, outPath, origW && origW < 1080 ? "1080" : "0"]);
}

const useRembg = hasRembg();
const modeLabel = noCutout
  ? "pure-#FFFFFF white-floor (--no-cutout)"
  : useRembg
    ? "AI Transparent Cutout (rembg + alpha matting)"
    : "Built-in Transparent Cutout (BFS white-floor + de-fringe)";

console.log(`Preparing ${files.length} Muse Single-Shot HD image(s) -> ${outputDir}`);
console.log(`Mode: ${modeLabel}`);

files.forEach((file, i) => {
  const srcPath = path.join(inputDir, file);
  const idxNum = String(startIdx + i).padStart(2, "0");
  const cleanStem =
    path
      .basename(file, path.extname(file))
      .replace(/^\d+[-_\s]*/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "angle";
  const outPath = path.join(outputDir, `${idxNum}-${cleanStem}.png`);
  const { w, dims } = probeDims(srcPath);

  if (noCutout) {
    const filters = ["curves=all='0/0 0.85/0.85 0.965/1 1/1'"];
    if (w && w < 1080) filters.push("scale=1080:-2:flags=lanczos");
    execFileSync("ffmpeg", ["-y", "-v", "error", "-i", srcPath, "-vf", filters.join(","), "-frames:v", "1", outPath]);
  } else if (useRembg) {
    removeWhiteBgRembg(srcPath, outPath, w);
  } else {
    removeWhiteBgBuiltIn(srcPath, outPath, w);
  }
  console.log(`  [${idxNum}] ${file} (${dims}) -> ${path.basename(outPath)}`);
});

if (!noCutout && !useRembg) {
  console.log('Tip: Install optional AI cutout (\'pip install "rembg[cpu]" pillow\') for pure-white-on-white products.');
}
console.log(`DONE! ${files.length} HD studio PNGs ready.`);
