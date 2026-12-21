#!/usr/bin/env node
/**
 * prep-single-shots.mjs
 * Primary Muse Single-Shot HD processor (`1 image = 1 full uncropped HD product angle`).
 *
 * Default Mode (`sky-feather`) — Designed for Sky-Blue (`#87CEEB`) Muse studio photos:
 *   - Keeps native HD resolution (gently Lanczos-upscales only if width < 1080px).
 *   - Applies a smooth cosine alpha feather strictly on the outer 12% margin of all 4 sides
 *     (leaving the inner 76% x 76% product + natural studio contact shadow at 100% alpha = 255).
 *   - Eliminates any visible rectangular seam when composited onto any of the 5 Sky-Blue
 *     Remotion gradients — ZERO white circle, ZERO color cast shift, ZERO fake CSS drop-shadow!
 *
 * Optional Fallback Flags:
 *   --cutout  : Convert legacy pure-#FFFFFF studio shots into transparent RGBA cutouts
 *               (uses Python `rembg` if installed, else built-in 4-edge BFS flood-fill + de-fringe).
 *   --raw     : Convert to PNG (and upscale if < 1080px) without alpha modification.
 *
 * Usage:
 *   node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1] [--cutout | --raw]
 */
import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const rawArgs = process.argv.slice(2);
const useCutoutFlag = rawArgs.includes("--cutout");
const useRawFlag = rawArgs.includes("--raw");
const positional = rawArgs.filter((a) => !a.startsWith("--"));
const [inputDirArg, outputDirArg, startIdxArg = "1"] = positional;

if (!inputDirArg || !outputDirArg) {
  console.error('Usage: node scripts/prep-single-shots.mjs "<inputDir>" "<outputStudioDir>" [startIndex=1] [--cutout | --raw]');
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

// Default: outer 12% 4-side cosine alpha feather inside the 20% empty sky-blue margin
function applySkyEdgeFeather(srcPath, outPath, origW, origH) {
  const { rgba, w, h } = decodeRgba(srcPath, origW, origH);
  const marginX = Math.max(1, Math.round(w * 0.12));
  const marginY = Math.max(1, Math.round(h * 0.12));

  const fxLut = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    if (x < marginX) {
      fxLut[x] = 0.5 - 0.5 * Math.cos((Math.PI * x) / marginX);
    } else if (x >= w - marginX) {
      fxLut[x] = 0.5 - 0.5 * Math.cos((Math.PI * (w - 1 - x)) / marginX);
    } else {
      fxLut[x] = 1.0;
    }
  }

  for (let y = 0; y < h; y++) {
    let fy = 1.0;
    if (y < marginY) {
      fy = 0.5 - 0.5 * Math.cos((Math.PI * y) / marginY);
    } else if (y >= h - marginY) {
      fy = 0.5 - 0.5 * Math.cos((Math.PI * (h - 1 - y)) / marginY);
    }
    const rowOff = y * w * 4;
    if (fy === 1.0) {
      for (let x = 0; x < marginX; x++) {
        rgba[rowOff + x * 4 + 3] = Math.round(rgba[rowOff + x * 4 + 3] * fxLut[x]);
      }
      for (let x = w - marginX; x < w; x++) {
        rgba[rowOff + x * 4 + 3] = Math.round(rgba[rowOff + x * 4 + 3] * fxLut[x]);
      }
    } else {
      for (let x = 0; x < w; x++) {
        rgba[rowOff + x * 4 + 3] = Math.round(rgba[rowOff + x * 4 + 3] * fxLut[x] * fy);
      }
    }
  }

  encodeRgbaPng(rgba, w, h, outPath);
}

// Optional --cutout fallback: built-in BFS white-floor cutout + 2-pass de-fringe
function removeWhiteBgBuiltIn(srcPath, outPath, origW, origH) {
  const { rgba, w, h } = decodeRgba(srcPath, origW, origH);
  const total = w * h;
  const bg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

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

  for (let x = 0; x < w; x++) {
    pushIfWhite(x);
    pushIfWhite((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    pushIfWhite(y * w);
    pushIfWhite(y * w + w - 1);
  }
  while (head < tail) {
    const cur = queue[head++];
    const x = cur % w;
    const y = (cur - x) / w;
    if (x > 0) pushIfWhite(cur - 1);
    if (x < w - 1) pushIfWhite(cur + 1);
    if (y > 0) pushIfWhite(cur - w);
    if (y < h - 1) pushIfWhite(cur + w);
  }

  const visited = new Uint8Array(total);
  const isPureHoleWhite = (idx) => {
    const o = idx * 4;
    const mn = Math.min(rgba[o], rgba[o + 1], rgba[o + 2]);
    const mx = Math.max(rgba[o], rgba[o + 1], rgba[o + 2]);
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
      const x = cur % w;
      const y = (cur - x) / w;
      const neighbors = [];
      if (x > 0) neighbors.push(cur - 1);
      if (x < w - 1) neighbors.push(cur + 1);
      if (y > 0) neighbors.push(cur - w);
      if (y < h - 1) neighbors.push(cur + w);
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

  for (let i = 0; i < total; i++) {
    if (bg[i]) rgba[i * 4 + 3] = 0;
  }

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
        if (Math.min(r, g, b) >= 210 && Math.max(r, g, b) - Math.min(r, g, b) <= 18) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const a = Math.max(0, Math.min(1, (248 - lum) / 42));
          if (a < 0.08) nextAlpha[idx] = 0;
          else {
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

  encodeRgbaPng(rgba, w, h, outPath);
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

const useRembg = useCutoutFlag && hasRembg();
const modeLabel = useRawFlag
  ? "raw PNG (--raw)"
  : useCutoutFlag
    ? useRembg
      ? "Legacy white-bg AI cutout (--cutout / rembg)"
      : "Legacy white-bg built-in cutout (--cutout / BFS)"
    : "Sky-Blue Seamless Edge Feather (outer 12% cosine alpha)";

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
  } else if (useCutoutFlag) {
    if (useRembg) removeWhiteBgRembg(srcPath, outPath, w);
    else removeWhiteBgBuiltIn(srcPath, outPath, w, h);
  } else {
    applySkyEdgeFeather(srcPath, outPath, w, h);
  }
  console.log(`  [${idxNum}] ${file} (${dims}) -> ${path.basename(outPath)}`);
});

console.log(`DONE! ${files.length} HD studio PNGs ready.`);
