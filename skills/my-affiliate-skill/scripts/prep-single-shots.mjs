#!/usr/bin/env node
/**
 * ⚠️ DEPRECATED (2026-12-22) — no longer the primary pipeline.
 * Current method: generate product shots on a PLAIN GREEN background with
 * the baked-in soft contact shadow, then key out only the green with
 * `scripts/chroma-key-green-shadow.py` (shadow preserved semi-transparent),
 * composite over plain light-blue video background `#92E0FD`, and do NOT
 * add a template `drop-shadow`. This script (Sky-Blue `#87CEEB` / white
 * adaptive cutout) is kept only as a legacy fallback for old shots.
 *
 * prep-single-shots.mjs
 * Legacy Muse Single-Shot HD processor (`1 image = 1 full uncropped HD product angle`).
 *
 * Default Mode (`adaptive-cutout`) — Eliminates visible moving blue/white boxes on transitions!
 * Works automatically on BOTH Sky-Blue (`#87CEEB`) AND White (`#FFFFFF`) Muse studio photos:
 *   1) If Python `rembg` + `pillow` are installed -> uses AI cutout with alpha matting
 *      (best quality even for blue products on blue backgrounds).
 *   2) Otherwise -> runs a zero-dependency built-in Node + FFmpeg **Adaptive Border-Sampling Cutout**:
 *      - Samples actual background RGB from all 4 corners (16x16 patches) so slight Muse shade
 *        shifts (e.g. #6ABBE8 or #9AD4EE instead of #87CEEB) are handled automatically.
 *      - 4-edge gradient-aware BFS flood-fill removes uneven studio lighting gradients cleanly
 *        all the way to the product silhouette (ZERO moving blue box during slides/swipes!).
 *      - Enclosed interior hole removal (`dist <= 26`, cluster >= 24px) clears strap gaps/handles.
 *      - 2-pass boundary anti-alias & background-color de-fringe removes blue/white halo spill
 *        while keeping cream/white products 100% solid opaque (`alpha = 255`).
 *
 * Optional Fallback Flags:
 *   --feather : Legacy outer-12% 4-side cosine alpha feather (only if photo matches canvas exactly).
 *   --raw     : Convert to PNG (and upscale if < 1080px) without alpha modification.
 *
 * Usage:
 *   node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1] [--feather | --raw]
 */
import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const rawArgs = process.argv.slice(2);
const useFeatherFlag = rawArgs.includes("--feather");
const useRawFlag = rawArgs.includes("--raw");
const positional = rawArgs.filter((a) => !a.startsWith("--"));
const [inputDirArg, outputDirArg, startIdxArg = "1"] = positional;

if (!inputDirArg || !outputDirArg) {
  console.error('Usage: node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1] [--feather | --raw]');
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

function decodeRgba(srcPath, origW, origH) {
  const needsScale = origW && origW < 1080;
  const decodeArgs = ["-v", "error", "-i", srcPath];
  let targetW = origW;
  let targetH = origH;
  if (needsScale) {
    decodeArgs.push("-vf", "scale=1080:-2:flags=lanczos");
    targetW = 1080;
    targetH = Math.round((origH * 1080) / origW / 2) * 2;
  }
  decodeArgs.push("-f", "rawvideo", "-pix_fmt", "rgba", "-");

  const rawBuf = execFileSync("ffmpeg", decodeArgs, { maxBuffer: 128 * 1024 * 1024 });
  if (rawBuf.length !== targetW * targetH * 4) {
    targetH = Math.floor(rawBuf.length / (targetW * 4));
  }
  const rgba = Buffer.from(rawBuf.subarray(0, targetW * targetH * 4));
  return { rgba, w: targetW, h: targetH };
}

function encodeRgbaPng(rgba, w, h, outPath) {
  execFileSync(
    "ffmpeg",
    ["-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${w}x${h}`, "-i", "-", "-frames:v", "1", outPath],
    { input: rgba, maxBuffer: 128 * 1024 * 1024 }
  );
}

// Compute median-like average background color from 4 corner 16x16 patches
function sampleCornerBg(rgba, w, h) {
  const patch = Math.min(16, Math.floor(w / 8), Math.floor(h / 8));
  const corners = [
    [0, 0],
    [w - patch, 0],
    [0, h - patch],
    [w - patch, h - patch],
  ];
  let sr = 0;
  let sg = 0;
  let sb = 0;
  let count = 0;
  for (const [cx, cy] of corners) {
    for (let y = cy; y < cy + patch; y++) {
      for (let x = cx; x < cx + patch; x++) {
        const o = (y * w + x) * 4;
        sr += rgba[o];
        sg += rgba[o + 1];
        sb += rgba[o + 2];
        count++;
      }
    }
  }
  const r = sr / count;
  const g = sg / count;
  const b = sb / count;
  const isBlueBg = b - r >= 18;
  const isWhiteBg = Math.min(r, g, b) >= 230 && Math.max(r, g, b) - Math.min(r, g, b) <= 18;
  return { r, g, b, isBlueBg, isWhiteBg };
}

function rgbDist(r, g, b, br, bg, bb) {
  const dr = r - br;
  const dg = g - bg;
  const db = b - bb;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

// Default: Adaptive Gradient-Aware Transparent Cutout (works on Sky-Blue #87CEEB AND White #FFFFFF)
function removeAdaptiveBgBuiltIn(srcPath, outPath, origW, origH) {
  const { rgba, w, h } = decodeRgba(srcPath, origW, origH);
  const total = w * h;
  const bgColor = sampleCornerBg(rgba, w, h);
  const bg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const matchesBgType = (r, g, b) => {
    if (bgColor.isBlueBg) return b - r >= 18 && b >= g - 10;
    if (bgColor.isWhiteBg) return Math.min(r, g, b) >= 225 && Math.max(r, g, b) - Math.min(r, g, b) <= 20;
    return true;
  };

  const canFlood = (idx, parentIdx) => {
    if (bg[idx]) return false;
    const o = idx * 4;
    if (rgba[o + 3] < 20) return true;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const dGlobal = rgbDist(r, g, b, bgColor.r, bgColor.g, bgColor.b);
    if (dGlobal <= 48 && matchesBgType(r, g, b)) return true;
    if (parentIdx >= 0 && dGlobal <= 92 && matchesBgType(r, g, b)) {
      const po = parentIdx * 4;
      const dStep = rgbDist(r, g, b, rgba[po], rgba[po + 1], rgba[po + 2]);
      if (dStep <= 10) return true;
    }
    return false;
  };

  const seed = (idx) => {
    if (canFlood(idx, -1)) {
      bg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed all 4 borders
  for (let x = 0; x < w; x++) {
    seed(x);
    seed((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    seed(y * w);
    seed(y * w + w - 1);
  }

  while (head < tail) {
    const cur = queue[head++];
    const x = cur % w;
    const y = (cur - x) / w;
    if (x > 0 && canFlood(cur - 1, cur)) { bg[cur - 1] = 1; queue[tail++] = cur - 1; }
    if (x < w - 1 && canFlood(cur + 1, cur)) { bg[cur + 1] = 1; queue[tail++] = cur + 1; }
    if (y > 0 && canFlood(cur - w, cur)) { bg[cur - w] = 1; queue[tail++] = cur - w; }
    if (y < h - 1 && canFlood(cur + w, cur)) { bg[cur + w] = 1; queue[tail++] = cur + w; }
  }

  // Clear enclosed interior background holes (e.g., strap gaps, handle loops)
  const visited = new Uint8Array(total);
  const isStrictHole = (idx) => {
    const o = idx * 4;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const thresh = bgColor.isBlueBg ? 30 : 12;
    return rgbDist(r, g, b, bgColor.r, bgColor.g, bgColor.b) <= thresh && matchesBgType(r, g, b);
  };
  const cluster = [];
  for (let i = 0; i < total; i++) {
    if (bg[i] || visited[i] || !isStrictHole(i)) continue;
    cluster.length = 0;
    let qh = 0;
    visited[i] = 1;
    cluster.push(i);
    while (qh < cluster.length) {
      const cur = cluster[qh++];
      const x = cur % w;
      const y = (cur - x) / w;
      if (x > 0 && !bg[cur - 1] && !visited[cur - 1] && isStrictHole(cur - 1)) { visited[cur - 1] = 1; cluster.push(cur - 1); }
      if (x < w - 1 && !bg[cur + 1] && !visited[cur + 1] && isStrictHole(cur + 1)) { visited[cur + 1] = 1; cluster.push(cur + 1); }
      if (y > 0 && !bg[cur - w] && !visited[cur - w] && isStrictHole(cur - w)) { visited[cur - w] = 1; cluster.push(cur - w); }
      if (y < h - 1 && !bg[cur + w] && !visited[cur + w] && isStrictHole(cur + w)) { visited[cur + w] = 1; cluster.push(cur + w); }
    }
    if (cluster.length >= 24) {
      for (const px of cluster) bg[px] = 1;
    }
  }

  for (let i = 0; i < total; i++) {
    if (bg[i]) rgba[i * 4 + 3] = 0;
  }

  // 2-pass boundary anti-alias & background-spill de-fringe (eliminates blue/white edge halo)
  const clampByte = (v) => (v < 0 ? 0 : v > 255 ? 255 : Math.round(v));
  for (let pass = 0; pass < 2; pass++) {
    const nextAlpha = new Uint8Array(total);
    for (let i = 0; i < total; i++) nextAlpha[i] = rgba[i * 4 + 3];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        const o = idx * 4;
        const curA = rgba[o + 3];
        if (curA === 0) continue;
        const adjBg =
          rgba[(idx - 1) * 4 + 3] < 40 ||
          rgba[(idx + 1) * 4 + 3] < 40 ||
          rgba[(idx - w) * 4 + 3] < 40 ||
          rgba[(idx + w) * 4 + 3] < 40;
        if (!adjBg) continue;
        const r = rgba[o];
        const g = rgba[o + 1];
        const b = rgba[o + 2];
        const dist = rgbDist(r, g, b, bgColor.r, bgColor.g, bgColor.b);
        if (dist <= 82 && matchesBgType(r, g, b)) {
          const a = Math.max(0, Math.min(1, (dist - 22) / 56));
          if (a < 0.1) {
            nextAlpha[idx] = 0;
          } else {
            rgba[o] = clampByte((r - (1 - a) * bgColor.r) / a);
            rgba[o + 1] = clampByte((g - (1 - a) * bgColor.g) / a);
            rgba[o + 2] = clampByte((b - (1 - a) * bgColor.b) / a);
            nextAlpha[idx] = clampByte(curA * a);
          }
        }
      }
    }
    for (let i = 0; i < total; i++) rgba[i * 4 + 3] = nextAlpha[i];
  }

  encodeRgbaPng(rgba, w, h, outPath);
}

// Optional --feather fallback: outer 12% cosine alpha feather
function applySkyEdgeFeather(srcPath, outPath, origW, origH) {
  const { rgba, w, h } = decodeRgba(srcPath, origW, origH);
  const marginX = Math.max(1, Math.round(w * 0.12));
  const marginY = Math.max(1, Math.round(h * 0.12));
  const fxLut = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    if (x < marginX) fxLut[x] = 0.5 - 0.5 * Math.cos((Math.PI * x) / marginX);
    else if (x >= w - marginX) fxLut[x] = 0.5 - 0.5 * Math.cos((Math.PI * (w - 1 - x)) / marginX);
    else fxLut[x] = 1.0;
  }
  for (let y = 0; y < h; y++) {
    let fy = 1.0;
    if (y < marginY) fy = 0.5 - 0.5 * Math.cos((Math.PI * y) / marginY);
    else if (y >= h - marginY) fy = 0.5 - 0.5 * Math.cos((Math.PI * (h - 1 - y)) / marginY);
    const rowOff = y * w * 4;
    for (let x = 0; x < w; x++) {
      rgba[rowOff + x * 4 + 3] = Math.round(rgba[rowOff + x * 4 + 3] * fxLut[x] * fy);
    }
  }
  encodeRgbaPng(rgba, w, h, outPath);
}

function removeBgRembg(srcPath, outPath, origW) {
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

const useRembg = !useFeatherFlag && !useRawFlag && hasRembg();
const modeLabel = useRawFlag
  ? "raw PNG (--raw)"
  : useFeatherFlag
    ? "Legacy outer-12% edge feather (--feather)"
    : useRembg
      ? "AI Adaptive Transparent Cutout (rembg + alpha matting)"
      : "Adaptive Gradient-Aware Transparent Cutout (border-sample BFS + de-fringe)";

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
  const { w, h, dims } = probeDims(srcPath);

  if (useRawFlag) {
    const args = ["-y", "-v", "error", "-i", srcPath];
    if (w && w < 1080) args.push("-vf", "scale=1080:-2:flags=lanczos");
    args.push("-frames:v", "1", outPath);
    execFileSync("ffmpeg", args);
  } else if (useFeatherFlag) {
    applySkyEdgeFeather(srcPath, outPath, w, h);
  } else if (useRembg) {
    removeBgRembg(srcPath, outPath, w);
  } else {
    removeAdaptiveBgBuiltIn(srcPath, outPath, w, h);
  }
  console.log(`  [${idxNum}] ${file} (${dims}) -> ${path.basename(outPath)}`);
});

if (!useFeatherFlag && !useRawFlag && !useRembg) {
  console.log('Tip: Install optional AI cutout (\'pip install "rembg[cpu]" pillow\') for blue-on-blue products.');
}
console.log(`DONE! ${files.length} transparent HD studio PNGs ready (zero moving box!).`);
