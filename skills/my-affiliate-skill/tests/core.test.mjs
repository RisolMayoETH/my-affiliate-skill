import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { buildTimeline } from "../templates/timeline.mjs";
import { resolveScenes } from "../scripts/voice-settings.mjs";
import { analyze } from "../scripts/analyze-performance.mjs";
import { read, audit } from "../scripts/project.mjs";
const fixture = (count, totalFrames) => ({
  totalFrames,
  scenes: Array.from({ length: count }, (_, i) => ({
    id: "b" + i,
    text: "Detail " + i,
    startFrame: i ? Math.floor((i * totalFrames) / count) : 8,
    endFrame: Math.floor(((i + 1) * totalFrames) / count) - 20,
  })),
});
for (const [n, frames, pattern] of [
  [3, 420, "124"],
  [3, 450, "124"],
  [4, 690, "1234"],
  [5, 1050, "12534"],
]) {
  test("timeline " + n + " beats / " + frames + " frames", () => {
    const seq = buildTimeline(fixture(n, frames));
    assert.equal(seq.map((b) => b.slot).join(""), pattern);
    assert.equal(
      seq.reduce((sum, b) => sum + b.duration, 0),
      frames,
    );
    assert.equal(seq.at(-1).from + seq.at(-1).duration, frames);
    assert.ok(seq.at(-1).duration >= 90);
  });
}
test("reject overlap and truncated CTA", () => {
  const t = fixture(3, 450);
  t.scenes[1].startFrame = 50;
  assert.throws(() => buildTimeline(t));
  t.scenes[1].startFrame = 150;
  t.scenes[2].startFrame = 415;
  assert.throws(() => buildTimeline(t));
});
test("profiles, override and pause", () => {
  const s = resolveScenes(read("examples/scenes.json"));
  assert.equal(s[0].settings.speed, 1.07);
  assert.equal(s[0].pauseAfterMs, 180);
  assert.equal(s[1].settings.speed, 1.06);
  assert.equal(s[1].pitch, "+1Hz");
  s[0].speed = 3;
  assert.throws(() => resolveScenes(s));
});
test("reports aggregate rates using denominators", () => {
  const d = read("examples/performance.json");
  assert.equal(analyze(d).totals.ctr, 60 / 2500);
  d.rows[0].views = d.rows[0].held3 = 0;
  assert.equal(analyze(d).summary[0].retention3, null);
});
test("prevent confounding and near-duplicate exploration", () => {
  const d = read("examples/performance.json");
  d.rows[1].music = "drums";
  assert.throws(() => analyze(d));
  d.mode = "explore";
  assert.throws(() => analyze(d));
  Object.assign(d.rows[1], {
    usp: "shape",
    voice: "calm",
    story: "inspection",
    emotion: "relief",
  });
  assert.equal(analyze(d).summary.length, 2);
});
test("standalone project, spaces, manifest and scoped ZIP cleanup", (t) => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "affiliate test "));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const cwd = path.join(base, "demo");
  execFileSync(process.execPath, [
    "scripts/create-project.mjs",
    "examples/brief.json",
    cwd,
    "--demo",
  ]);
  const m = audit(cwd);
  assert.equal(m.beats.at(-1).from, 300);
  fs.mkdirSync(path.join(cwd, ".tmp"));
  for (const rel of [".tmp/keep", ".env", "src/Other.ts", "public/extra.png"])
    fs.writeFileSync(path.join(cwd, rel), "spare");
  execFileSync(process.execPath, ["scripts/package-renderkit.mjs"], { cwd });
  assert.ok(fs.existsSync(path.join(cwd, ".tmp/keep")));
  const list = execFileSync(
    process.platform === "win32" ? "python" : "python3",
    ["-m", "zipfile", "-l", "out/contoh-RenderKit.zip"],
    { cwd, encoding: "utf8" },
  );
  assert.match(list, /01.svg/);
  assert.match(list, /src\/layout\.mjs/);
  assert.doesNotMatch(list, /Other.ts|extra.png|\.env|\.tmp/);
  fs.unlinkSync(path.join(cwd, "public", m.assets[0]));
  assert.throws(() => audit(cwd));
});
test("all six original designs use the adaptive timeline", () => {
  const tsx = fs
    .readdirSync("templates")
    .filter((f) => /^Style[1-6].+tsx$/.test(f));
  assert.equal(tsx.length, 6);
  for (const f of tsx)
    assert.match(
      fs.readFileSync("templates/" + f, "utf8"),
      /<StudioTimeline slug=/,
    );
});
import { review } from "../scripts/check-script.mjs";
test("gate 0 refuses fabricated claims even with a high score", () => {
  const qa = read("examples/qa.json");
  assert.equal(review(qa).pass, true);
  qa.unsupportedClaims.push("Anti-air");
  assert.equal(review(qa).pass, false);
  qa.unsupportedClaims = [];
  qa.scores[5] = 8;
  assert.equal(review(qa).pass, false);
});

test("offline VO through FFmpeg, timing and the JSON sidecar", (t) => {
  const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'mock voice '));
  t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}));
  const TEST_BODY=path.join(cwd,'requests.jsonl');
  const ts=path.join(cwd,'Transcript.ts');
  execFileSync(process.execPath,['--import','./tests/mock-voice.mjs','scripts/generate-vo.mjs','examples/scenes.json',path.join(cwd,'voice.mp3'),ts],
    {env:{...process.env,ELEVENLABS_API_KEY:'offline-fixture',TEST_BODY}});
  const requests=fs.readFileSync(TEST_BODY,'utf8').trim().split('\n').map(r=>JSON.parse(r));
  assert.deepEqual(requests.map(b=>b.voice_settings.speed),[1.07,1.06,1.10]);
  const tr=read(ts+'.json');
  assert.equal(buildTimeline(tr).at(-1).slot,4);
  assert.ok(tr.scenes[1].startFrame>tr.scenes[0].endFrame);
  assert.ok(tr.scenes.every(s=>s.words.length>0));
});

test("approved layout offsets and scales are relative to original canvas", async () => {
  const { STUDIO_STAGE_OFFSET_Y, fieldLayout } = await import("../templates/layout.mjs");
  assert.equal(STUDIO_STAGE_OFFSET_Y, 192);
  assert.deepEqual([7,8,9,10].map(s => fieldLayout(s)), [
    { titleY:192, productY:0, productScale:1, ctaY:192 },
    { titleY:192, productY:96, productScale:1, ctaY:192 },
    { titleY:96, productY:96, productScale:0.9, ctaY:192 },
    { titleY:192, productY:0, productScale:0.9, ctaY:192 },
  ]);
  assert.throws(() => fieldLayout(6));
});
test("studio foreground offset applies once and optional proof uses same shift", () => {
  for (let style=2; style<=6; style++) {
    const file = fs.readdirSync("templates").find(f => f.startsWith("Style"+style) && f.endsWith(".tsx"));
    const code = fs.readFileSync("templates/"+file,"utf8");
    assert.match(code, /translateY\(\$\{STUDIO_STAGE_OFFSET_Y\}px\)/);
    assert.match(code, /proofOffset=\{STUDIO_STAGE_OFFSET_Y\}/);
  }
  assert.match(fs.readFileSync("templates/Style1BrightBlueTemplate.tsx","utf8"), /const STYLE1_OFFSET_Y = 192/);
  assert.doesNotMatch(fs.readFileSync("templates/Style1BrightBlueTemplate.tsx","utf8"), /proofOffset=/);
  assert.match(fs.readFileSync("templates/StudioTimeline.tsx","utf8"), /proofOffset = 0/);
  const field = fs.readFileSync("templates/FieldVideo.tsx","utf8");
  for (const k of ["productY", "productScale", "titleY", "ctaY"])
    assert.ok(field.includes("layout."+k));
});
