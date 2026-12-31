// node scripts/check-cutout.mjs job/public/<slug>/studio   Tolak PNG yang masih membawa sisa latar di tepinya.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { check, probe } from "./project.mjs";
const SIDE = 540;
/** Bagian tepi produk yang putih atau abu-abu terang, dibandingkan dengan badan produknya. */
export function inspect(file) {
  const v = probe(file).streams.find((s) => s.codec_type === "video"),
    k = Math.min(1, SIDE / Math.max(v.width, v.height)),
    w = Math.max(1, Math.round(v.width * k)),
    h = Math.max(1, Math.round(v.height * k));
  const p = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-frames:v", "1", "-vf", `format=rgba,scale=${w}:${h}:flags=neighbor`, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1 << 26 });
  const near = new Uint8Array(w * h), R = 3;
  let empty = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] < 20) {
    empty++;
    for (let j = Math.max(0, y - R); j <= Math.min(h - 1, y + R); j++) for (let i = Math.max(0, x - R); i <= Math.min(w - 1, x + R); i++) near[j * w + i] = 1;
  }
  let rim = 0, pale = 0, body = 0, bodyPale = 0;
  for (let i = 0; i < w * h; i++) {
    const [r, g, b, a] = p.subarray(i * 4, i * 4 + 4);
    if (a < 200) continue;
    const top = Math.max(r, g, b), light = top - Math.min(r, g, b) < top * 0.1 && top > 165;
    if (near[i]) { rim++; pale += light; }
    else { body++; bodyPale += light; }
  }
  const out = { file: path.basename(file), transparent: empty / (w * h), rim: pale / Math.max(1, rim), body: bodyPale / Math.max(1, body) };
  out.problem = out.transparent < 0.02 ? "latar belum dipotong, akan terlihat sebagai kotak"
    : out.rim > 0.08 && out.rim > out.body * 1.5 ? `${Math.round(out.rim * 100)}% tepinya putih atau abu-abu, kemungkinan sisa latar putih`
    : null;
  return out;
}
export function checkCutouts(files, reviewed = false) {
  const bad = files.map(inspect).filter((x) => x.problem);
  if (!bad.length) return;
  const text = bad.map((x) => `- ${x.file}: ${x.problem}`).join("\n");
  if (reviewed) return console.warn("Sudah ditinjau lewat cutoutReviewed:\n" + text);
  throw Error(`Tepi foto belum bersih:\n${text}\nBuat ulang fotonya di latar hijau #00FF00, atau bersihkan dengan: python scripts/chroma-key-green-shadow.py <folder> <folder-baru> --key-color white\nHanya bila bagian itu memang milik produk, misalnya sol putih, isi "cutoutReviewed": true di brief setelah dilihat pada ukuran penuh.`);
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const dir = process.argv[2];
  check(dir && fs.existsSync(dir), "Pakai: node scripts/check-cutout.mjs <folder PNG>");
  const files = fs.readdirSync(dir).filter((f) => /\.(png|webp)$/i.test(f)).sort().map((f) => path.join(dir, f));
  check(files.length, "Tidak ada PNG di " + dir);
  for (const f of files) { const x = inspect(f); console.log(x.problem ? "PERIKSA" : "BERSIH ", x.file, `tepi pucat ${(x.rim * 100).toFixed(1)}%, badan ${(x.body * 100).toFixed(1)}%`); }
  try { checkCutouts(files); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
