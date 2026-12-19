# 05 — Visual QC, BT.709 Broadcast Color Lock, RenderKit ZIP & Drive Delivery

Shopee Video re-encodes uploaded MP4s aggressively. Without strict visual verification and BT.709 VUI metadata, bright studio sky-blue gradients look washed out and faded on mobile feeds. Follow every gate below.

---

## Gate 1 — Mandatory Visual Keyframe Verification (Before Final Render or ZIP)

Never ship a video or RenderKit ZIP blind! Always run:
1. **TypeScript Check:** `npx tsc --noEmit` → MUST exit `0`.
2. **Extract 6–8 Verification Keyframes** using `remotion still` across all 4 scenes:
   - Scene 1: Pain + slash frame (e.g., `f=104`) AND Solution hero reveal frame (e.g., `f=180`).
   - Scene 2: `detailZoom` frame (confirm clean empty space beneath product — zero mid-video bottom bar) AND Beat 3 slide frame.
   - Scene 3: Multi-angle showcase frame(s).
   - Scene 4: Color swatches + lineup + closing CTA frame (`TOTAL_FRAMES - 35`).
3. **Inspect Every Single Image** with your vision tool and verify:
   - [ ] Pure white `#FFFFFF` center stage blends seamlessly — ZERO faint gray box border around any product.
   - [ ] `AntiBleedShield` prevents `KineticMarquee` text from bleeding through light/white products.
   - [ ] ZERO product parts are cropped awkwardly at image edges.
   - [ ] All headlines, pills, swatches, and Scene 4 CTA fit cleanly inside `x=135..915`, `y=228..1118` with zero clipping or overlap, and **ZERO mid-video bottom caption/HUD bars** appear under the product in Scenes 1–3.
   - [ ] ZERO tiny clutter codes (`NO. 01`, SKU codes), ZERO hard-sell marquees (`LANGSUNG CHECKOUT`), and ZERO promo spam (`Diskon`, `Mall ORI`, `Garansi`, `Flash Sale`).
   - [ ] Closing CTA appears early enough in Scene 4 (~4.5–5.0s hold), reads cleanly in 1 line with an animated **bottom-left diagonal arrow (`↙`)** pointing toward Shopee's real bottom-left basket, matches Scene 4's trigger visual (`Rp ??.???` / `+ WARNA LAIN` / spy/check header), and has zero wrapping, clipping, or hard-sell spam.

---

## Gate 2 — Broadcast BT.709 Color Lock (Anti-Washed-Out Shopee Video Fix)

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

### Layer B — Two-Step Render + FFmpeg BT.709 VUI Post-Pass (`scripts/render.mjs`)
1. Render crisp raw H.264 (`--codec=h264 --crf=17 --image-format=png --color-space=bt709`).
2. Run FFmpeg broadcast BT.709 color-lock & gentle vibrancy compensation:
   ```bash
   ffmpeg -y -i _raw_bt709.mp4 \
     -vf "scale=out_range=tv:out_color_matrix=bt709,eq=saturation=1.08:contrast=1.02:gamma=0.99,format=yuv420p" \
     -c:v libx264 -profile:v high -level 4.2 -crf 17 -preset slow \
     -pix_fmt yuv420p -color_range tv \
     -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
     -bsf:v "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0" \
     -c:a aac -b:a 192k -movflags +faststart \
     out/<Product-Slug>-9x16-HD.mp4
   ```
   - `scale=out_range=tv:out_color_matrix=bt709` + `h264_metadata` VUI guarantees Shopee's transcoder reads exact BT.709 TV-range colors without shifting gamma/contrast.
   - `eq=saturation=1.08:contrast=1.02:gamma=0.99` preserves crisp bright blue tones after Shopee's mobile compression.

### Post-Render Technical QC (When Rendering MP4 Locally)
- Confirm via `ffprobe`: `1080x1920`, `30/1 fps`, `h264`, `yuv420p`, `color_space=bt709`, `aac 44100Hz stereo`.
- Confirm via `ffmpeg -i out.mp4 -af volumedetect -f null -`: `mean_volume` between `-16.0 dB` and `-12.0 dB`, `max_volume <= -0.1 dB`.

---

## Gate 3 — Slim Portable RenderKit ZIP (`scripts/package-renderkit.mjs`)

When the user renders on another machine / cloud GPU (or requests ZIP-only delivery):

1. Include ONLY the slim active project files inside `<Product-Slug>-9x16-HD-RenderKit/`:
   - `package.json`, `tsconfig.json`, `remotion.config.ts`
   - `src/` (only active composition, transcript, `Root.tsx`, `index.ts`)
   - `public/<slug>/studio/` (ONLY the active sliced PNGs referenced by `staticFile()`)
   - `public/<slug>/audio/` (ONLY active `bgm.mp3`, `<slug>-vo.mp3`, and referenced SFX)
   - `scripts/render.mjs` (configured with the composition ID & output MP4 filename)
   - `README_RENDER.txt` (4-step `npm install` → `npm run render` guide)
2. **NEVER include** `node_modules/`, `.tmp/`, raw screenshots, unused grid sheets, or `.env` secrets inside the ZIP!
3. **Asset Reference Audit:** The packager script parses every `staticFile("...")` call in the composition and **aborts immediately** if any referenced asset is missing (`missing > 0`).

---

## Gate 4 — Google Drive Delivery Convention

When the user asks to upload RenderKit ZIPs to Google Drive:
- Target folder name: **`Affiliate Not Render`** (configured in user's connected Google Drive CLI / plugin).
- Naming convention: **`<Product-Name-Slug>-9x16-HD-RenderKit.zip`** (e.g., `Sepatu-Running-Oldiac-Sport-Ringan-9x16-HD-RenderKit.zip`).
- **Revision Hygiene:** If revising an existing product, **update/replace the existing Drive file in place** (do not leave duplicate versions with the same name).
- After successful upload, report the clickable file link and exact ZIP file size clearly.
