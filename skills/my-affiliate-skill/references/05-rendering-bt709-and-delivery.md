# 05 — Gate 0 Script QA, Visual QC, Windows-Safe BT.709 + Loudness Render, RenderKit ZIP & Drive Delivery

Shopee Video re-encodes uploaded MP4s aggressively. Every video must clear **Gate 0 (Script Quality)** before VO generation and **Gates 1–4 (Visual & Technical Quality)** before final delivery.

---

## Gate 0 — Pre-VO Script Quality Control (Before Generating Audio or Editing TSX)

Before running `generate-vo.mjs` / `generate-vo-edge.py` or authoring a Remotion composition, execute the **10-Category Script QA Rubric** in [08-creative-variation-and-script-qa.md](./08-creative-variation-and-script-qa.md):
- [ ] **Total Score `>= 80 / 100`** (evaluated on actual persuasive, natural, factual quality — NOT template compliance).
- [ ] **Credibility `>= 9 / 10`** (hard gate: zero fabricated personal experiences, fake comments, fake urgency/scarcity, or unseen specs).
- [ ] **No single category `< 7 / 10`** — revise and re-score before proceeding to Gate 1.

---

## Gate 1 — Mandatory Visual Keyframe Verification (Before Final Render or ZIP)

Never ship a video or RenderKit ZIP blind! Always run:
1. **TypeScript Check:** `npx tsc --noEmit` → MUST exit `0`.
2. **Extract 6–8 Verification Keyframes** using `npx remotion still` across all 4 scenes + every beat swap.
3. **Inspect EVERY Single Keyframe** visually and verify:
   - [ ] Green-chroma-key transparent cutout PNGs (`python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>`) sit directly on the **solid light-blue `#92E0FD` backdrop (seamless in every scene, no gradient)** with **no template `drop-shadow`** — **verify on mid-transition frames (`swipeIn`, `whipRight`, `popTilt`) that ZERO rectangular box moves with the product, ZERO white spotlight circle appears, and ZERO green fringe/halo/tint washes white/cream product edges**.
   - [ ] **Zoom into the area under the product in EVERY shot/scene:** no black marks, black patches, or dark artifacts underneath; the preserved built-in shadow is soft, subtle, and natural (not excessive, product not floating, not doubled by any template shadow); edges clean and flawless; entire bottom surface clearly visible.
   - [ ] Product fills the center stage cleanly (portrait `3:4` container sized generously at `920–960 × 920–940` for strong mobile impact; **+30% in Style 2–5, original size in Style 1**) with ZERO clipped edges, **never covering on-screen text**; annotation labels only in empty space, never over the product.
   - [ ] **Anti-AI-Pill Taste Audit:** ZERO generic Tailwind/SaaS rounded white pill chips with `✓` circles, ZERO top story progress bars (Style 3), ZERO green benchmark bars or `✕`/red slash overlays (Style 5), ZERO `"Stop scroll"` text (Style 4), and clean proportional display fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `Instrument Serif`, `Outfit + Caveat`, `Space Grotesk`, `Anton`).
   - [ ] All headlines, callouts, pointers (landing dead-center on actual product features!), and Scene 4 CTA fit strictly inside **`x=135..915`, `y=218..1118`**, with **ZERO mid-video bottom bars in Scenes 1–3**.
   - [ ] Closing CTA enters early in Scene 4 (`~4.5–5.8s` hold), reads in 1 clean line with animated **bottom-left arrow (`↙`)**, and has ZERO hard-sell or promo/warranty/SKU spam.

---

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.

## Gate 2 — Broadcast BT.709 Color Lock + Loudness Polish (`scripts/render-bt709.mjs`)

Every Remotion affiliate project MUST have BOTH layers:

### Layer A — `remotion.config.ts`
```ts
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("png");
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
```

### Layer B — Windows-Safe Relative Render + FFmpeg BT.709 VUI + Loudness Post-Pass
- **Windows Path-Space Guardrail:** Always pass relative **`"out/_raw_bt709.mp4"`** (NOT an absolute path containing spaces like `Affiliate Video\...`) when spawning `npx.cmd remotion render ...` with `shell: true` so Windows cmd never splits the output path!
- **Concurrency Rule:** Run at default **`Concurrency 1x`** on Windows laptops/desktops (do NOT pass `--concurrency=2`, which can double memory thrash and slow renders 2.5×). Render one video per command.
- **FFmpeg Post-Pass (BT.709 VUI + Broadcast Loudness):**
  ```bash
  ffmpeg -y -i out/_raw_bt709.mp4 \
    -vf "scale=out_range=tv:out_color_matrix=bt709,eq=saturation=1.08:contrast=1.02:gamma=0.99,format=yuv420p" \
    -c:v libx264 -profile:v high -level 4.2 -crf 17 -preset slow \
    -pix_fmt yuv420p -color_range tv \
    -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -bsf:v "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0" \
    -af "volume=3.0dB,alimiter=limit=0.92" \
    -c:a aac -b:a 192k -ar 44100 -ac 2 -movflags +faststart \
    out/<Product-Slug>-StyleX-9x16-HD.mp4
  ```
  - `-af "volume=3.0dB,alimiter=limit=0.92"` lifts mobile playback loudness smoothly into the crisp broadcast sweet spot (`-14.9 dB` to `-14.0 dB` mean) with zero digital clipping (`max_volume <= -0.1 dB`).

### Post-Render Technical QC (When Rendering MP4 Locally)
- Confirm via `ffprobe`: `1080x1920`, `30/1 fps`, `h264`, `yuv420p`, `color_range=tv`, `color_space=bt709`, `aac 44100Hz stereo`.
- Confirm via `ffmpeg -i out.mp4 -af volumedetect -f null -`: `mean_volume` between `-15.5 dB` and `-12.5 dB`, `max_volume <= 0.0 dB`.

---

## Gate 3 — Slim Portable RenderKit ZIP (`scripts/package-renderkit.mjs`)

When delivering a ZIP for remote/cloud rendering:
1. Include ONLY active project files (`package.json`, `tsconfig.json`, `remotion.config.ts`, `src/`, active referenced assets in `public/<slug>/`, `scripts/render-bt709.mjs` *(or legacy `scripts/render.mjs`)*, `README_RENDER.txt`).
2. **NEVER include** `node_modules/`, `.tmp/`, raw screenshots, unused grid sheets, or `.env` secrets!
3. Run `staticFile()` audit (checks both quoted string literals and `` `${SLUG}/...` `` template literals) — abort if any referenced file is missing.

---

## Gate 4 — Google Drive Delivery Convention
- Target folder: **`Affiliate Not Render`**.
- Replace existing file in place when revising the same product; report clickable file link and exact MB size.
