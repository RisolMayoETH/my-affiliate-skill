#!/usr/bin/env node
// Undi style dan palet untuk satu video, lalu tulis ke brief. Jangan pilih sendiri.
// node scripts/pick-look.mjs job/brief.json [--footage] [--style 1-10] [--palette ID] [--history file] [--reroll]
import fs from "node:fs";
import path from "node:path";
import { randomInt } from "node:crypto";
import { pathToFileURL } from "node:url";
import { check, read } from "./project.mjs";
import { choose, contrast, palettes } from "./palettes.mjs";

export const approved = ["oat-cherry","ice-cobalt","sage-ink","lilac-berry","butter-teal",
  "dusty-rose","urban-mist","aqua-turquoise","denim-blue","pistachio"];
export const names = [null,"Bright Studio","Editorial","POV Organic","Kinetic Pop","Upgrade Check",
  "Femme Chic","Real Life UGC","Premium Cinematic","Product Demonstration","Native Social Review"];
// Style 7 dan 9 wajib memakai rekaman asli.
export const stylePool = footage => footage ? [1,2,3,4,5,6,7,8,9,10] : [1,2,3,4,5,6,8,10];
export function palettePool(productHex) {
  if (!productHex) return approved;
  const ratio = id => contrast(productHex, palettes[id].bg);
  const clear = approved.filter(id => ratio(id) >= 3);
  // Produk terang tenggelam di latar pastel: pakai lima latar yang paling terpisah.
  return clear.length >= 5 ? clear : Object.keys(palettes).sort((a,b) => ratio(b)-ratio(a)).slice(0,5);
}
// Seperti mengambil kartu: yang paling jarang dipakai diundi dulu, dan pilihan terakhir tidak diulang.
export function draw(pool, used, random = randomInt) {
  const last = used.at(-1), count = x => used.filter(y => y === x).length;
  const fresh = pool.length > 1 ? pool.filter(x => x !== last) : pool;
  const low = Math.min(...fresh.map(count)), bag = fresh.filter(x => count(x) === low);
  return bag[random(bag.length)];
}

function main(argv) {
  const value = flag => { const i = argv.indexOf(flag); return i < 0 ? undefined : argv[i+1]; };
  const file = argv[0];
  check(file && !file.startsWith("--"), "Usage: node scripts/pick-look.mjs job/brief.json [--footage] [--style N] [--palette ID] [--history file] [--reroll]");
  const job = path.dirname(path.resolve(file));
  const brief = fs.existsSync(file) ? read(file) : {};
  check(!brief.look || argv.includes("--reroll"), "Tampilan sudah diundi: Style " + brief.style + ", " + brief.palette + ". Pakai itu. --reroll hanya bila pengguna meminta tampilan lain.");
  const log = path.resolve(value("--history") ?? path.join(job, "..", "riwayat-tampilan.json"));
  const history = fs.existsSync(log) ? read(log) : [];
  check(Array.isArray(history), "Riwayat tampilan rusak: " + log);
  const style = argv.includes("--style") ? Number(value("--style")) : draw(stylePool(argv.includes("--footage")), history.map(h => h.style));
  check(Number.isInteger(style) && style >= 1 && style <= 10, "Style harus 1 sampai 10");
  const palette = value("--palette") ?? draw(palettePool(brief.productHex), history.map(h => h.palette));
  check(Object.hasOwn(palettes, palette), "Palet tidak dikenal");
  const theme = choose({ palette, productHex: brief.productHex });
  const template = style <= 6 ? fs.readdirSync(new URL("../templates/", import.meta.url)).find(n => n.startsWith("Style"+style) && n.endsWith(".tsx")) : "FieldVideo.tsx";
  const next = { ...brief, style, palette, look: { by: "pick-look" } };
  if (style <= 6) next.studioSource = template; else delete next.studioSource;
  fs.mkdirSync(job, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(next, null, 2) + "\n");
  fs.writeFileSync(path.join(job, "theme.json"), JSON.stringify(theme, null, 2) + "\n");
  fs.writeFileSync(log, JSON.stringify([...history, { style, palette }].slice(-200), null, 2) + "\n");
  console.log(`TAMPILAN TERKUNCI
Style   : ${style} ${names[style]} (templates/${template})
Palet   : ${palette} (${theme.name})
Latar   : ${theme.bg}
Judul   : ${theme.ink}
Teks    : ${theme.muted}
Aksen   : ${theme.accent}
Tombol  : ${theme.cta}, teks ${theme.onCta}`);
  if (theme.productContrast && theme.productContrast < 3) console.log("PERIKSA: tepi produk mirip latar. Cek siluet pada preview.");
}
if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) main(process.argv.slice(2));
