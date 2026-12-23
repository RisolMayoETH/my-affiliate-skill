#!/usr/bin/env node
/**
 * generate-vo.mjs
 * Generates expressive natural Indonesian creator VO via ElevenLabs (Mona, eleven_multilingual_v2)
 * using /with-timestamps and writes:
 *   1) Normalized broadcast MP3 (<outAudioPath>)
 *   2) Beat-locked 30fps TypeScript transcript (<outTranscriptPath>) with word-level startFrame/endFrame & TOTAL_FRAMES
 *
 * Requires environment variable: ELEVENLABS_API_KEY
 *
 * Usage:
 *   node scripts/generate-vo.mjs "<scenes.json>" "<out-vo.mp3>" "<outTranscript.ts>"
 *
 * See examples/scenes.json for the input format. Append --dry-run to inspect settings offline.
 */

import { execFileSync } from "child_process";
import fs from "fs";
import { resolveScenes } from "./voice-settings.mjs";
import path from "path";

const [, , scenesJsonPath, outAudioPath, outTranscriptPath] = process.argv;

if (!scenesJsonPath || !outAudioPath || !outTranscriptPath) {
  console.error(
    'Usage: node scripts/generate-vo.mjs "<scenes.json>" "<out-vo.mp3>" "<outTranscript.ts>"',
  );
  process.exit(1);
}

const inputScenes = resolveScenes(
  JSON.parse(fs.readFileSync(scenesJsonPath, "utf8").replace(/^\uFEFF/, "")),
);
if (process.argv.includes("--dry-run")) {
  console.log(JSON.stringify(inputScenes, null, 2));
  process.exit(0);
}
const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error("Missing ELEVENLABS_API_KEY environment variable!");
  process.exit(1);
}

const VOICE_ID = "zjmMdjff4JG35O3EQJBV"; // Mona - Natural Expressive Indonesian Storyteller
const MODEL_ID = "eleven_multilingual_v2";
const FPS = 30;
const VO_DELAY = 8; // Start VO at frame 8 (0.27s) right inside the opening 4-angle flash
const CTA_TAIL_FRAMES = 45;
const audioDir = path.dirname(path.resolve(outAudioPath));
fs.mkdirSync(audioDir, { recursive: true });
const tmpDir = fs.mkdtempSync(path.join(audioDir, ".tmp-vo-"));
fs.mkdirSync(path.dirname(outTranscriptPath), { recursive: true });

function charsToWords(alignment, offsetSec) {
  if (!alignment?.characters?.length) return [];
  const {
    characters,
    character_start_times_seconds: starts,
    character_end_times_seconds: ends,
  } = alignment;
  const words = [];
  let cur = "";
  let wStart = null;
  let wEnd = null;

  for (let i = 0; i < characters.length; i++) {
    const ch = characters[i];
    if (/\s/.test(ch)) {
      if (cur) {
        const s = Number((wStart + offsetSec).toFixed(3));
        const e = Number((wEnd + offsetSec).toFixed(3));
        words.push({
          word: cur,
          clean: cur.toLowerCase().replace(/[^a-z0-9]/g, ""),
          startSec: s,
          endSec: e,
          startFrame: VO_DELAY + Math.round(s * FPS),
          endFrame: VO_DELAY + Math.round(e * FPS),
        });
        cur = "";
        wStart = null;
      }
    } else {
      if (wStart === null) wStart = starts[i];
      wEnd = ends[i];
      cur += ch;
    }
  }
  if (cur) {
    const s = Number((wStart + offsetSec).toFixed(3));
    const e = Number((wEnd + offsetSec).toFixed(3));
    words.push({
      word: cur,
      clean: cur.toLowerCase().replace(/[^a-z0-9]/g, ""),
      startSec: s,
      endSec: e,
      startFrame: VO_DELAY + Math.round(s * FPS),
      endFrame: VO_DELAY + Math.round(e * FPS),
    });
  }
  return words;
}

async function main() {
  const clipFiles = [];
  const transcriptScenes = [];
  let offsetSec = 0;

  for (let i = 0; i < inputScenes.length; i++) {
    const sc = inputScenes[i];
    console.log(
      `[${i + 1}/${inputScenes.length}] Synthesizing ${sc.id} (Mona expressive)...`,
    );

    const body = {
      text: sc.text,
      model_id: MODEL_ID,
      voice_settings: sc.settings,
    };
    if (i > 0) body.previous_text = inputScenes[i - 1].text;
    if (i < inputScenes.length - 1) body.next_text = inputScenes[i + 1].text;

    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps`,
      {
        method: "POST",
        headers: { "xi-api-key": API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    if (!res.ok)
      throw new Error(`ElevenLabs error (${sc.id}): ${await res.text()}`);

    const data = await res.json();
    const rawMp3 = path.join(tmpDir, `${sc.id}.raw.mp3`);
    const normWav = path.join(tmpDir, `${sc.id}.wav`);
    fs.writeFileSync(rawMp3, Buffer.from(data.audio_base64, "base64"));

    // Normalize per-scene audio cleanly without trimming timestamp reference at start
    execFileSync("ffmpeg", [
      "-y",
      "-v",
      "error",
      "-i",
      rawMp3,
      "-af",
      "loudnorm=I=-15:TP=-1.5:LRA=10",
      "-ar",
      "44100",
      "-ac",
      "2",
      normWav,
    ]);

    const dur = parseFloat(
      execFileSync(
        "ffprobe",
        [
          "-v",
          "error",
          "-show_entries",
          "format=duration",
          "-of",
          "csv=p=0",
          normWav,
        ],
        { encoding: "utf8" },
      ).trim(),
    );

    const words = charsToWords(data.alignment, offsetSec);
    if (!words.length) throw Error("Missing alignment: " + sc.id);
    const startFrame = words.length
      ? words[0].startFrame
      : VO_DELAY + Math.round(offsetSec * FPS);
    const endFrame = words.length
      ? words[words.length - 1].endFrame
      : VO_DELAY + Math.round((offsetSec + dur) * FPS);

    transcriptScenes.push({
      id: sc.id,
      text: sc.text,
      startFrame,
      endFrame,
      words,
    });

    clipFiles.push(normWav);
    offsetSec += dur;

    if (i < inputScenes.length - 1 && sc.pauseAfterMs > 0) {
      const SCENE_GAP_SEC = sc.pauseAfterMs / 1000;
      const gapWav = path.join(tmpDir, `gap-${i}.wav`);
      execFileSync("ffmpeg", [
        "-y",
        "-v",
        "error",
        "-f",
        "lavfi",
        "-i",
        `anullsrc=r=44100:cl=stereo:d=${SCENE_GAP_SEC}`,
        gapWav,
      ]);
      clipFiles.push(gapWav);
      offsetSec += SCENE_GAP_SEC;
    }
  }

  // Stitch all scene clips + natural breath gaps into one clean MP3
  const concatList = path.join(tmpDir, "list.txt");
  fs.writeFileSync(
    concatList,
    clipFiles.map((f) => `file '${path.basename(f)}'`).join("\n"),
    "utf8",
  );
  execFileSync("ffmpeg", [
    "-y",
    "-v",
    "error",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    concatList,
    "-c:a",
    "libmp3lame",
    "-b:a",
    "192k",
    "-ar",
    "44100",
    "-ac",
    "2",
    outAudioPath,
  ]);

  const lastEndFrame = transcriptScenes[transcriptScenes.length - 1].endFrame;
  const totalFrames = lastEndFrame + CTA_TAIL_FRAMES;

  const tsOut = `// Auto-generated expressive natural Indonesian VO alignment (Mona / eleven_multilingual_v2)
export const FPS = ${FPS};
export const VO_DELAY = ${VO_DELAY};
export const TOTAL_FRAMES = ${totalFrames};
export const SCENES = ${JSON.stringify(transcriptScenes, null, 2)} as const;
`;
  fs.writeFileSync(outTranscriptPath, tsOut, "utf8");
  fs.writeFileSync(
    outTranscriptPath + ".json",
    JSON.stringify(
      {
        scenes: transcriptScenes,
        fps: FPS,
        delay: VO_DELAY,
        totalFrames,
      },
      null,
      2,
    ),
  );

  console.log(`\nDONE! VO MP3: ${outAudioPath}`);
  console.log(`Transcript : ${outTranscriptPath}`);
  console.log(
    `Duration   : ${(totalFrames / FPS).toFixed(2)}s (${totalFrames} frames @ ${FPS}fps)`,
  );
  for (const s of transcriptScenes) {
    console.log(`  ${s.id}: frames ${s.startFrame}..${s.endFrame}`);
  }
}

main()
  .finally(() => fs.rmSync(tmpDir, { recursive: true, force: true }))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
