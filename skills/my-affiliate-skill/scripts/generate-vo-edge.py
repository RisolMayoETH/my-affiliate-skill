#!/usr/bin/env python3
"""
generate-vo-edge.py
Free expressive Indonesian neural TTS fallback (Microsoft Edge TTS `id-ID-GadisNeural`)
when ElevenLabs credits are unavailable. Supports per-scene `rate` and `pitch` tuning
inside `scenes.json`, outputs broadcast-normalized `-15 LUFS` MP3 + exact 30fps word-level
`<slug>Transcript.ts` compatible with the Remotion templates.

Usage:
    python scripts/generate-vo-edge.py scenes.json "<out-vo.mp3>" "<outTranscript.ts>"
"""
import asyncio
import json
import math
import tempfile
from pathlib import Path
import os
import re
import subprocess
import sys
import edge_tts

FPS = 30
VO_DELAY_FRAMES = 8
TAIL_FRAMES = 45
VOICE = "id-ID-GadisNeural"


async def synth_scene(scene, raw_mp3):
    comm = edge_tts.Communicate(
        text=scene["text"],
        voice=VOICE,
        rate=scene.get("rate", "+12%"),
        pitch=scene.get("pitch", "+4Hz"),
        boundary="WordBoundary",
    )
    words = []
    with open(raw_mp3, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                w = chunk["text"]
                words.append({
                    "word": w,
                    "clean": re.sub(r"[^\w]+", "", w.lower()),
                    "startSec": round(start_s, 3),
                    "endSec": round(start_s + dur_s, 3),
                })
    return words


def probe_duration(path):
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
        text=True,
    ).strip()
    return float(out)


async def run(scenes_json, out_mp3, out_ts):
    scenes = json.loads(subprocess.check_output(["node", str(Path(__file__).with_name("generate-vo.mjs")), scenes_json, out_mp3, out_ts, "--dry-run"],text=True))
    os.makedirs(os.path.dirname(os.path.abspath(out_mp3)),exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="vo-") as tmp_dir:
        await render(scenes, out_mp3, out_ts, tmp_dir)


async def render(scenes, out_mp3, out_ts, tmp_dir):
    os.makedirs(os.path.dirname(os.path.abspath(out_ts)),exist_ok=True)
    concat_list = []
    cur_sec = 0.0
    out_scenes = []

    for i, sc in enumerate(scenes):
        raw_mp3 = os.path.join(tmp_dir, f"s{i}.mp3")
        wav_path = os.path.join(tmp_dir, f"s{i}.wav")
        print(f"  [{i+1}/{len(scenes)}] Synthesizing {sc['id']} ({VOICE})...")
        words = await synth_scene(sc, raw_mp3)
        if not words:
            raise ValueError("No word timing for " + sc["id"])
        # Keep leading timing intact so edge-tts WordBoundary offsets stay frame-accurate;
        # only trim trailing dead silence (matches generate-vo.mjs non-shifting alignment).
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", raw_mp3,
                "-af", "areverse,silenceremove=start_periods=1:start_silence=0.08:start_threshold=-45dB,areverse",
                "-ar", "44100", "-ac", "2", wav_path, "-loglevel", "warning",
            ],
            check=True,
        )
        dur = probe_duration(wav_path)
        start_frame = VO_DELAY_FRAMES + round(cur_sec * FPS)
        end_frame = VO_DELAY_FRAMES + round((cur_sec + dur) * FPS)

        aligned_words = []
        for w in words:
            ws = cur_sec + min(w["startSec"], dur)
            we = cur_sec + min(w["endSec"], dur)
            aligned_words.append({
                "word": w["word"],
                "clean": w["clean"],
                "startSec": round(ws, 3),
                "endSec": round(we, 3),
                "startFrame": VO_DELAY_FRAMES + round(ws * FPS),
                "endFrame": VO_DELAY_FRAMES + round(we * FPS),
            })

        out_scenes.append({
            "id": sc["id"],
            "text": sc["text"],
            "startFrame": start_frame,
            "endFrame": end_frame,
            "words": aligned_words,
        })
        concat_list.append(wav_path)
        cur_sec += dur
        if i < len(scenes) - 1 and sc["pauseAfterMs"]:
            gap_wav = os.path.join(tmp_dir, f"gap{i}.wav")
            gap_sec = sc["pauseAfterMs"] / 1000
            subprocess.run(["ffmpeg","-v","error","-f","lavfi","-i",f"anullsrc=r=44100:cl=stereo:d={gap_sec}",gap_wav],check=True)
            concat_list.append(gap_wav)
            cur_sec += gap_sec

    list_file = os.path.join(tmp_dir, "concat.txt")
    with open(list_file, "w", encoding="utf-8") as f:
        for p in concat_list:
            f.write(f"file '{os.path.basename(p)}'\n")

    subprocess.run(
        ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", list_file, "-af", "loudnorm=I=-15:TP=-1.5:LRA=10", "-ar", "44100", "-ac", "2", "-b:a", "192k", out_mp3, "-loglevel", "warning"],
        check=True,
    )

    total_frames = VO_DELAY_FRAMES + math.ceil(cur_sec * FPS) + TAIL_FRAMES
    ts_content = (
        f"// Auto-generated expressive Indonesian VO alignment ({VOICE})\n"
        f"export const FPS = {FPS};\n"
        f"export const VO_DELAY = {VO_DELAY_FRAMES};\n"
        f"export const TOTAL_FRAMES = {total_frames};\n"
        f"export const SCENES = {json.dumps(out_scenes, indent=2, ensure_ascii=False)} as const;\n"
    )
    with open(out_ts, "w", encoding="utf-8") as f:
        f.write(ts_content)

    Path(out_ts+".json").write_text(json.dumps(dict(scenes=out_scenes, fps=FPS,
        delay=VO_DELAY_FRAMES, totalFrames=total_frames),ensure_ascii=False,indent=2),encoding="utf8")

    print(f"DONE! {out_mp3} | {total_frames}f ({total_frames/FPS:.2f}s)")
    for s in out_scenes:
        print(f"  {s['id']}: frames {s['startFrame']}..{s['endFrame']}")


if __name__ == "__main__":
    if len(sys.argv) < 4:
        print('Usage: python scripts/generate-vo-edge.py scenes.json "<out-vo.mp3>" "<outTranscript.ts>"')
        sys.exit(1)
    asyncio.run(run(sys.argv[1], sys.argv[2], sys.argv[3]))
