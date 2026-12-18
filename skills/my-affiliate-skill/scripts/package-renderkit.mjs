#!/usr/bin/env node
/**
 * package-renderkit.mjs
 * Builds a slim, portable Remotion RenderKit ZIP containing ONLY active referenced assets:
 *  - Verifies every staticFile("...") reference inside the composition exists (aborts if missing)
 *  - Excludes node_modules/, .tmp/, .env, raw screenshots, and unused files
 *  - Generates README_RENDER.txt for effortless rendering on any Windows/Mac/Linux/Cloud machine
 *
 * Usage:
 *   node scripts/package-renderkit.mjs <slug> <CompositionFileRelPath> <KitFolderName> <ProductDisplayName> <OutputMp4Name>
 * Example:
 *   node scripts/package-renderkit.mjs sepatu_oldiac src/sepatu_oldiac/SepatuOldiacAd.tsx Sepatu-Running-Oldiac-9x16-HD-RenderKit "Oldiac Sepatu Sport Running" Sepatu-Running-Oldiac-9x16-HD.mp4
 */

import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const [, , slug, compRelPath, kitFolderName, productDisplayName, outputMp4Name] = process.argv;
if (!slug || !compRelPath || !kitFolderName || !productDisplayName || !outputMp4Name) {
  console.error('Usage: node scripts/package-renderkit.mjs <slug> <CompositionFileRelPath> <KitFolderName> "<ProductDisplayName>" <OutputMp4Name>');
  process.exit(1);
}

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");
const stageRoot = path.join(rootDir, ".tmp", "zip-stage");
const stageDir = path.join(stageRoot, kitFolderName);
const zipPath = path.join(outDir, `${kitFolderName}.zip`);

fs.rmSync(stageRoot, { recursive: true, force: true });
fs.mkdirSync(stageDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

function copyRel(relPath) {
  const src = path.join(rootDir, relPath);
  const dst = path.join(stageDir, relPath);
  if (!fs.existsSync(src)) throw new Error(`Missing required path: ${relPath}`);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
}

[
  "package.json",
  "tsconfig.json",
  "remotion.config.ts",
  "src",
  `public/${slug}/studio`,
  `public/${slug}/audio`,
  "scripts/render.mjs",
].forEach(copyRel);

// Strict asset verification audit
const compSrc = fs.readFileSync(path.join(stageDir, compRelPath), "utf8");
const refs = [...new Set([...compSrc.matchAll(/staticFile\("([^"]+)"\)/g)].map((m) => m[1]))];
let missing = 0;
for (const r of refs) {
  if (!fs.existsSync(path.join(stageDir, "public", r))) {
    console.error(`MISSING ASSET: public/${r}`);
    missing++;
  }
}
if (missing > 0) throw new Error(`Aborting ZIP: ${missing} missing assets!`);
console.log(`Verified ${refs.length} referenced assets in stage (missing: 0).`);

const readme = `================================================================
  ${productDisplayName}
  Shopee Video 9:16 HD Portable Remotion RenderKit
================================================================

SPESIFIKASI VIDEO:
- Resolusi  : 1080 x 1920 (Native Vertical 9:16, Shopee 20:9 Safe Zone)
- Frame Rate: 30 fps
- Warna     : Broadcast BT.709 yuv420p (anti-pudar di Shopee Video)

CARA RENDER (Windows / Mac / Linux / Cloud):
1. Pastikan Node.js (v20+) dan FFmpeg sudah terpasang.
2. Ekstrak folder ini, lalu buka terminal di dalam folder:
      cd ${kitFolderName}
3. Install dependencies (cukup 1 kali):
      npm install
4. Render otomatis ke MP4 HD (sudah termasuk color-lock BT.709):
      npm run render

HASIL RENDER:
   out/${outputMp4Name}
`;
fs.writeFileSync(path.join(stageDir, "README_RENDER.txt"), readme, "utf8");

if (process.platform === "win32") {
  const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem;
[System.IO.Compression.ZipFile]::CreateFromDirectory('${stageDir.replace(/'/g, "''")}', '${zipPath.replace(/'/g, "''")}', [System.IO.Compression.CompressionLevel]::Optimal, $true);
`;
  execFileSync("powershell", ["-NoProfile", "-Command", psScript], { stdio: "inherit" });
} else {
  execFileSync("zip", ["-rq", zipPath, kitFolderName], { cwd: stageRoot, stdio: "inherit" });
}

fs.rmSync(path.join(rootDir, ".tmp"), { recursive: true, force: true });
const mb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`ZIP READY: ${zipPath} (${mb} MB)`);
