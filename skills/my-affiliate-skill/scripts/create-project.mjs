import { review } from "./check-script.mjs";
import { checkCutouts } from "./check-cutout.mjs";
import { choose } from "./palettes.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { check, read, local, audit } from "./project.mjs";
import { buildTimeline } from "../templates/timeline.mjs";
const home = fileURLToPath(new URL("../", import.meta.url));
const [input, target, flag] = process.argv.slice(2);
check(
  input && target,
  "Usage: node scripts/create-project.mjs brief.json new-directory [--demo]",
);
const base = path.dirname(path.resolve(input)),
  dest = path.resolve(target);
const b = read(input),
  demo = flag === "--demo",
  { slug, style, platform } = b;
check(b.palette, "Brief belum punya palet. Jalankan: node scripts/pick-look.mjs " + input);
check(
  /^[a-zA-Z0-9_-]+$/.test(slug) && slug && slug !== "product_slug",
  "Use a real product slug",
);
check(
  ["shopee", "tiktok"].includes(platform) &&
    Number.isInteger(style) &&
    style >= 1 &&
    style <= 10,
  "Bad platform or style",
);
if (demo)
  check(
    style === 8 && slug === "contoh" && platform === "shopee",
    "Demo uses the included example only",
  );
const palette = choose(b);
if (palette?.checkEdges) console.warn("Inspect product edges on", palette.key);
const tr = demo
  ? {
      totalFrames: 450,
      fps: 30,
      delay: 8,
      scenes: [
        { id: "hook", startFrame: 8, endFrame: 86, text: "Lihat bentuknya." },
        {
          id: "proof",
          startFrame: 90,
          endFrame: 286,
          text: "Perhatikan bagian sisinya.",
        },
        {
          id: "cta",
          startFrame: 300,
          endFrame: 405,
          text: "Cek di keranjang bawah.",
        },
      ],
    }
  : read(local(base, b.transcript));
check(tr.fps === 30 && Number.isInteger(tr.delay), "Missing fps/delay");
const beats = buildTimeline(tr);
if (b.qa !== undefined) {
  const qa = read(local(base,b.qa));
  check(!qa.synthetic && qa.buyerReview, "Use a real buyer review for this production");
  const verdict = review(qa);
  check(verdict.pass, "Buyer review failed: " + verdict.reasons.join(", "));
  check(Array.isArray(qa.approvedText) && qa.approvedText.length === beats.length &&
    beats.every((beat,i) => beat.text === qa.approvedText[i]),
    "The transcript differs from the reviewed script");
}
check(!fs.existsSync(dest), "Choose a new directory");
fs.mkdirSync(path.dirname(dest), { recursive: true });
const stage = fs.mkdtempSync(dest + "-build-");
const files = ["production.json"],
  assets = new Set();
function write(rel, value) {
  const f = path.join(stage, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, value);
  files.push(rel);
}
function copy(rel, out = rel) {
  write(out, fs.readFileSync(local(home, rel)));
}
try {
  for (const f of [
    "tsconfig.json",
    "package-lock.json",
    "scripts/project.mjs",
    "scripts/render-bt709.mjs",
    "scripts/validate-production.mjs",
    "scripts/package-renderkit.mjs",
  ])
    copy(f);
  const pkg = read(home + "package.json");
  pkg.scripts = {
    render: "node scripts/render-bt709.mjs Affiliate video.mp4",
    qc: "node scripts/validate-production.mjs out/video.mp4",
    kit: "node scripts/package-renderkit.mjs",
    check: "tsc --noEmit",
  };
  write("package.json", JSON.stringify(pkg, null, 2));
  copy("templates/timeline.mjs", "src/timeline.mjs");
  copy("templates/layout.mjs", "src/layout.mjs");
  write(
    "src/Transcript.ts",
    "export const FPS=30, VO_DELAY=" +
      tr.delay +
      ", TOTAL_FRAMES=" +
      tr.totalFrames +
      ";\nexport const SCENES=" +
      JSON.stringify(tr.scenes, null, 2) +
      " as const;\n",
  );
  copy("templates/theme.ts", "src/theme.ts");
  write("src/theme.json", JSON.stringify(palette, null, 2));
  let imports, component;
  if (style <= 6) {
    check(!demo, "Use the provided style 8 demo");
    const name = fs
      .readdirSync(home + "templates")
      .find((n) => n.startsWith("Style" + style) && n.endsWith(".tsx"));
    const source = fs.readFileSync(local(base, b.studioSource), "utf8");
    check(
      source.includes("export const " + name.slice(0, -4)) &&
        source.includes("StudioTimeline") &&
        b.copyReviewed === true,
      "Provide a customized, reviewed studio template",
    );
    if (palette) check(source.includes('from "./theme"') && source.includes("...overrides"),
      "Use the current studio template for palette support");
    let code = source.replaceAll("product_slug", slug);
    if (platform === "tiktok") {
      code = code
        .replaceAll("DI BAWAH", "DI KERANJANG")
        .replaceAll("INTIP DI KERANJANG", "CEK KERANJANG")
        .replace(
          /^( +)(TEBAK HARGANYA\? CEK DI KERANJANG|INTIP PRODUKNYA DI KERANJANG|CEK VARIANMU MASIH ADA\?|NGGAK HARUS BELI, INTIP AJA|INTIP WARNA &amp; SIZE DI KERANJANG|\{ACTIVE_TRIGGER.ctaLabel\})$/gm,
          "$1CEK KERANJANG KUNING",
        );
    }
    check(code.includes('const SLUG = "' + slug + '"'), "Wrong template SLUG");
    write("src/Studio.tsx", code);
    copy("templates/StudioTimeline.tsx", "src/StudioTimeline.tsx");
    imports = "import {" + name.slice(0, -4) + ' as Video} from "./Studio";';
    component = "Video";
    for (const [, file] of code.matchAll(
      /([\w.-]+\.(?:png|webp|jpe?g|mp3|wav))\b/g,
    ))
      assets.add(
        slug + (/\.(wav|mp3)$/.test(file) ? "/audio/" : "/studio/") + file,
      );
    if (beats.length === 5) assets.add(slug + "/studio/proof-b.png");
    b.voice = slug + "/audio/" + slug + "-vo.mp3";
    for (const item of b.extraAssets ?? []) assets.add(item);
    checkCutouts(
      [...assets].filter((a) => a.startsWith(slug + "/studio/") && /\.(png|webp)$/i.test(a)).map((a) => local(path.join(base, "public"), a)),
      b.cutoutReviewed === true,
    );
  } else {
    check(b.shots?.length === beats.length, "Provide one shot per beat");
    for (const shot of b.shots) {
      check(
        shot.label?.trim() &&
          shot.label.length <= 26 &&
          shot.title?.trim() &&
          shot.title.length <= 48,
        "Caption too long or missing",
      );
      check(
        /\.(png|jpg|webp|svg|mp4|webm)$/i.test(shot.media) &&
          Number.isInteger(shot.start ?? 0) &&
          (shot.start ?? 0) >= 0,
        "Invalid shot",
      );
      if (style === 7 || style === 9)
        check(
          /\.(mp4|webm)$/i.test(shot.media) && shot.evidence?.trim(),
          "Use documented real footage",
        );
      assets.add(shot.media);
    }
    if (b.bgm) assets.add(b.bgm);
    copy("templates/FieldVideo.tsx", "src/FieldVideo.tsx");
    const clean = {
      style,
      platform,
      voice: b.voice,
      bgm: b.bgm,
      shots: b.shots.map(({ media, label, title, start }) => ({
        media,
        label,
        title,
        start,
      })),
    };
    write("src/brief.json", JSON.stringify(clean, null, 2));
    imports =
      'import {FieldVideo} from "./FieldVideo";\nimport brief from "./brief.json";';
    component = "()=>React.createElement(FieldVideo,{brief})";
  }
  assets.add(b.voice);
  write(
    "src/index.ts",
    `import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {FPS,TOTAL_FRAMES} from './Transcript';
${imports}
const Ad=${component};
const Root=()=>React.createElement(Composition,{id:'Affiliate',component:Ad,width:1080,height:1920,fps:FPS,durationInFrames:TOTAL_FRAMES});
registerRoot(Root);
`,
  );
  let i = 0;
  for (const a of assets) {
    const rel = "public/" + a;
    if (!demo) {
      write(rel, fs.readFileSync(local(path.join(base, "public"), a)));
      continue;
    }
    check(
      /^contoh\/(0[123]\.svg|audio\/contoh-vo\.mp3)$/.test(a),
      "Only use the supplied demo assets",
    );
    if (a === b.voice) {
      write(rel, "");
      execFileSync("ffmpeg", [
        "-v",
        "error",
        "-y",
        "-f",
        "lavfi",
        "-i",
        "sine=frequency=220:duration=13.25",
        "-af",
        "volume=0.25",
        path.join(stage, rel),
      ]);
    } else {
      const color = ["#d9a66e", "#bdd4da", "#dc907b"][i++];
      write(
        rel,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><g fill="none" stroke="${color}" stroke-width="7" transform="translate(525 760) rotate(${i * 15})">${Array.from({ length: 12 }, (_, j) => '<ellipse rx="245" ry="110" transform="rotate(' + j * 15 + ')"/>').join("")}</g><text x="525" y="1290" fill="white" text-anchor="middle" font-size="24" font-family="sans-serif">DEMO  /  ${i}   •   UJI TIMELINE</text></svg>`,
      );
    }
  }
  fs.writeFileSync(
    path.join(stage, "production.json"),
    JSON.stringify(
      {
        slug,
        style,
        platform,
        demo,
        palette,
        voice: b.voice,
        files,
        assets: [...assets],
        beats,
        tr,
      },
      null,
      2,
    ),
  );
  audit(stage);
  fs.renameSync(stage, dest);
  console.log("Ready:", dest);
} finally {
  if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true, force: true });
}
