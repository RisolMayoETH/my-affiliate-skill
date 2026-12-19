---
name: my-affiliate-skill
description: >-
  Complete end-to-end Shopee Video & TikTok Affiliate 9:16 vertical video production skill in Remotion:
  analyzes raw product screenshots, engineers full-uncropped 2x2 pure-white (#FFFFFF) studio grid photo prompts,
  slices and cleans studio PNGs, writes natural expressive Bahasa Indonesia creator copywriting + ElevenLabs Mona VO
  with word-level timestamps, builds seamless no-box dynamic Remotion compositions (Kipas Angin / Kabel Data standard
  with multiply blend + anti-bleed radial shield + 10-blue palette + Shopee 20:9 safe zone + BT.709 color lock),
  verifies keyframes visually, and packages portable RenderKit ZIPs for local/cloud rendering and Google Drive upload.
  Use whenever the user uploads product screenshots, asks for product photo prompts, asks to create or revise
  Shopee/TikTok affiliate product videos, or wants portable Remotion RenderKit ZIPs.
---

# My Affiliate Skill (`my-affiliate-skill`)

End-to-end production system for high-converting **9:16 vertical Shopee Video & TikTok Affiliate ads (`1080×1920 @ 30fps`)** built with pure-white studio photography, expressive Indonesian voice-over, seamless no-box Remotion motion graphics, and broadcast BT.709 color-locked delivery.

---

## Mandatory Reference Reading Map

Before executing each phase, read the corresponding reference manual inside this skill directory:

| Phase | Trigger | Required Reference File |
|---|---|---|
| **Always** | Every affiliate task | [references/01-rules-and-preferences.md](./references/01-rules-and-preferences.md) |
| **Phase 1–2** | User sends raw product screenshots / asks for image prompts or uploads generated 2×2 grids | [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md) |
| **Phase 3** | Copywriting, Hook Rotation, ElevenLabs VO generation, word timestamps, BGM & SFX | [references/04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md) & [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) |
| **Phase 4** | Writing/editing Remotion TSX, Layout Variant Rotation (A/B/C), safe zones, blue palette, motion pacing | [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md) & [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) |
| **Phase 5** | Visual QC, BT.709 rendering, RenderKit ZIP packaging & Google Drive upload | [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md) |

---

## 5-Phase Production Workflow

### Phase 1 — Product Screenshot Intake & 2×2 Studio Grid Prompt Engineering

Activate whenever the user uploads product screenshots (SS) or points to a folder of product screenshots.

1. **Inspect EVERY screenshot firsthand** (read every image). Extract ONLY factual, visible product details:
   - Exact product category, silhouette, material/texture, visible colorways/variants, key functional parts (straps, zippers, sole pattern, ports, buttons, lids, attachments), and honest selling points.
   - Never hallucinate specs, wattages, capacities, or colors that are not visible in the screenshots.
2. **Assign the next color** from the **10 Bright Blue Palette** (`references/01-rules-and-preferences.md`).
3. **Deliver 1 to 2 Ready-to-Paste Studio Grid Prompts** following [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md):
   - Each prompt generates **1 image containing a 2×2 grid = 4 distinct studio panels** (aspect ratio **`3:4`**).
   - **1 prompt = 4 angles** (for simpler products) or **2 prompts = 8 angles** (recommended standard for rich, anti-boring video transitions).
   - **NON-NEGOTIABLE GUARDRAILS IN EVERY PROMPT:**
     - **100% pure solid white `#FFFFFF` seamless studio background** (zero tint, zero props/desks/rooms, zero text/labels/watermarks, soft natural contact shadow directly beneath the product only).
     - **100% full, complete, uncropped product** in every single panel with generous `#FFFFFF` white margin on all 4 sides.
     - **ZERO macro/cropped shots** — never prompt `"macro close-up"`, `"extreme close-up"`, or partial detail shots that clip the product edge. To highlight details later, capture the full product in crisp HD and zoom in digitally inside Remotion (`mode="detailZoom"`).
4. **Stop and wait** for the user to generate and send the 2×2 grid image(s) (or generate them yourself if explicitly asked and image generation is available).

---

### Phase 2 — 2×2 Grid Slicing & Pure-White Studio QC

Activate once the user sends back the generated 2×2 grid image(s).

1. **Inspect every generated grid image** before slicing to confirm:
   - Clean 2×2 quadrants, no cropped product parts, no weird text/watermarks, and bright pure-white background.
2. **Slice each 2×2 grid into 4 clean HD PNGs** (`01-*.png`..`04-*.png` for Grid A, `05-*.png`..`08-*.png` for Grid B) using the bundled script:
   ```bash
   node scripts/slice-2x2-grid.mjs "<gridA.jpg>" "<project>/public/<slug>/studio" 1
   node scripts/slice-2x2-grid.mjs "<gridB.jpg>" "<project>/public/<slug>/studio" 5
   ```
   - The script automatically trims inner grid divider lines (`2.2%` safe gutter inset), normalizes near-white background pixels cleanly to pure `#FFFFFF` so `mixBlendMode: "multiply"` leaves **zero faint gray box borders**, and upscales/preserves crisp HD resolution (`>= 1000px` wide).
3. **Rename files descriptively** (`01-hero-pair.png`, `02-side-profile.png`, `03-outsole-grip.png`, `04-color-lineup.png`, etc.) and visually verify the sliced PNGs.

---

### Phase 3 — Conversational Indonesian Copywriting & Expressive Mona VO

Follow [references/04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md):

1. **Write a High-Retention 4-Scene Watch-to-End Creator Script (`18–24 seconds`, ~46–62 words):**
   - Pick a fresh hook from the **34 High-CTR & Open-Loop Hook Library** ([references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md)) — **never repeat the same hook family** on consecutive videos!
   - **Scene 1 (`s1_hook`, ~5–6s):** Open-Loop Curiosity Hook OR Relatable Pain Interrupt — spark an unanswered mental itch right away (don't give everything away in 3 seconds!).
   - **Scene 2 (`s2_feature`, ~5–6s):** Concrete **Sensory Micro-Proof** (1–2 visible tactile benefits) + a **Zeigarnik Forward Bridge** (*"Belum selesai, lihat bagian ini..."* / *"Dan yang bikin kaget lagi..."*) so viewers never swipe early.
   - **Scene 3 (`s3_angles`, ~4–5s):** **Daily Identity Mirror** (*"Buat kerja, kuliah, sampai jalan santai..."*) + **Controlled Mystery** (deliberately leave 1 detail unanswered: price, unseen colors, real buyer photos, or size stock!).
   - **Scene 4 (`s4_cta`, ~5–6s):** **Zero-Pressure Click-Curiosity Payoff** from the **6 Human Behavioral Triggers** in [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) — direct the viewer's unresolved curiosity straight to the bottom-left orange basket with zero hard-sell pressure.
2. **Enforce Zero-Spam Copy Hygiene:**
   - NO model codes (`iMFG-SCC`, `YLE-01`), NO `NO. 01`, NO `10RB+ Terjual`, NO `Diskon 60%`, NO `Mall ORI`, NO `Garansi`, NO `Flash Sale`, NO `Star+ Seller`.
3. **Generate Expressive Voice Over + Word-Level Timestamps** using `scripts/generate-vo.mjs`:
   - ElevenLabs Voice **Mona** (`zjmMdjff4JG35O3EQJBV`), model **`eleven_multilingual_v2`**, endpoint `/with-timestamps`.
   - Settings: `stability: 0.28`, `similarity_boost: 0.78`, `style: 0.70`, `speed: 1.14`, `use_speaker_boost: true`.
   - Outputs normalized `<slug>-vo.mp3` + `<slug>Transcript.ts` with exact `SCENES` `startFrame`/`endFrame`, word timestamps, and `TOTAL_FRAMES` (`30fps`).
4. **Stage Audio Assets** in `public/<slug>/audio/`: `bgm.mp3`, `<slug>-vo.mp3`, `sfx-beat-snap.mp3`, `sfx-pop-ui.mp3`, `sfx-whoosh-clean.mp3`.

---

### Phase 4 — Seamless Dynamic Remotion Composition (9:16 Vertical)

Follow [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md), choose the next **Seamless Layout Variant** (`Variant A: classic-dynamic-showcase`, `Variant B: before-after-upgrade`, or `Variant C: three-reasons-editorial` from [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md)), and start from [templates/AffiliateAdTemplate.tsx](./templates/AffiliateAdTemplate.tsx):

1. **Canvas & Shopee `20:9` Safe Zone Lock:**
   - Canvas: `1080×1920`, `30 fps`, `durationInFrames = TOTAL_FRAMES`.
   - Safe Zone: **`SAFE_L = 135`**, **`SAFE_W = 780`** (`x = 135..915`, `SAFE_CX = 525`), **`y = 228..1118`**. Every headline, pill, product center, HUD, swatch, and CTA MUST live cleanly inside this rectangle so Shopee Video never crops UI edges.
2. **Seamless No-Box Studio Stage (Exact Layer Stack):**
   - `StageCanvas`: 6-stop vertical gradient from chosen Bright Blue (`0%`) → `blueMid` (`15%`) → pure `#FFFFFF` (`28%..72%`) → `blueMid` (`85%`) → Bright Blue (`100%`).
   - Dual opposing `KineticMarquee` watermarks (`Anton`, `146px`, low alpha `0.07–0.09`).
   - `AntiBleedShield`: circular pure-white radial shield (`borderRadius: "50%"`, `radial-gradient(circle closest-side, #FFFFFF 58%, rgba(255,255,255,0.9) 74%, rgba(255,255,255,0) 100%)`) placed **ABOVE** marquees and **DIRECTLY BEHIND** the product.
   - `StudioHalo`: subtly rotating thin dual-ring SVG vector halo.
   - `DynamicProduct`: pure-white studio PNG with **`mixBlendMode: "multiply"` on the outer transformed wrapper `div`**. ZERO boxes, ZERO borders, ZERO rectangular cards.
3. **Mandatory Dynamic Hook, Tight 18–24s Retention Pacing & Trigger-Matched Scene 4:**
   - **Scene 1 Hook (2 Modes):** Always open with `f=0..24` rapid 4-angle beat-flash (`6 frames` per angle) → then alternate between **Curiosity Open-Loop Hook** (`TEBAK HARGANYA?` / `RAHASIANYA DI SINI` mystery badge → hero `popTilt` reveal) and **Pain + Diagonal Slash Hook** → mid-hook photo switch (`popTilt`) + sweeping highlight marker bar (`hlBar`).
   - **Scene 2–4 Decoupled Pacing (Fast Product + Calm Headlines + Clean Bottom):** Target **18–24s total** so completion rate stays high and curiosity peaks right at Scene 4! Switch the **product** to a fresh studio angle or camera move (`slideLeft`, `slideRight`, `popTilt`, `detailZoom`, `panAcross`, `pullOut`) every **1.8–2.4 seconds** (~9–11 visual beats using ALL 6–8 studio photos), while holding **top headlines calmly for 3.5–5.0 seconds** (max 1–2 headlines per scene, decoupled from product cuts). **NEVER render any bottom caption or HUD bar underneath the product in Scenes 1–3, and NEVER use hard-sell text (`"LANGSUNG CHECKOUT"`) even in background marquees.**
   - **Scene 4 Trigger-Matched Visuals & Bottom-Left CTA (`↙`, 4.5–5.0s Hold):** Sync Scene 4 visuals to the active psychology trigger (e.g., pulsing mystery price pill **`Rp ??.???`** for Price-Shock Open Loop, color swatches + **`+ WARNA LAIN`** Zeigarnik pill for Unseen-Variant Curiosity, or synced spy/check headlines). Bring the single-line orange CTA button (`top: 996`) in **early in Scene 4** so it stays visible for **4.5–5.0 seconds**, with an animated **bottom-left diagonal arrow (`↙`)** pointing straight toward Shopee Video's real bottom-left orange basket! ZERO hard-sell (`Beli sekarang`) and ZERO promo/discount/warranty clutter!
4. **Beat-Locked Audio Mix:**
   - BGM at `0.16` (fade-in `0..14`, fade-out last `24` frames), VO at `1.0` (`from={8}`), SFX synced to flash hook, solution reveal, scene wipes, angle switches, and CTA pop.

---

### Phase 5 — Visual Keyframe QC, BT.709 RenderKit ZIP & Delivery

Follow [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md):

1. **Typecheck & Visual Inspection (MANDATORY):**
   - Run `npx tsc --noEmit` (must exit `0`).
   - Render 6–8 verification keyframes covering: Scene 1 flash/pain slash, Scene 1 solution reveal, Scene 2 `detailZoom` + HUD, Scene 3 multi-angle beats, Scene 4 swatches + closing CTA.
   - Visually inspect EVERY keyframe to confirm:
     - Zero marquee text bleeding through white/light products.
     - Zero faint gray square border around any `multiply` product.
     - Zero clipped headlines or elements outside `x=135..915`, `y=228..1118`.
     - Zero clutter codes, zero promo spam, crisp single-line CTA.
2. **BT.709 Broadcast Color-Lock Render (`scripts/render-bt709.mjs`) OR Slim RenderKit ZIP (`scripts/package-renderkit.mjs`):**
   - If the user wants **ZIP-only delivery** (default for fast batch production): run `package-renderkit.mjs` to verify `0` missing `staticFile()` references, include only active assets in `public/`, attach `README_RENDER.txt` + BT.709 `scripts/render.mjs`, and create `out/<Product-Slug>-9x16-HD-RenderKit.zip`.
   - If the user wants **rendered MP4**: run `scripts/render-bt709.mjs` (`png` + `bt709` + FFmpeg `yuv420p` `tv` + `bt709` + `h264_metadata` VUI) and verify streams with `ffprobe` + `volumedetect`.
3. **Google Drive Upload (when requested / active workflow):**
   - Upload/update the ZIP into the user's Google Drive folder **`Affiliate Not Render`** (replace existing file if revising the same product).
4. **Report Back Concisely:**
   - Product name, assigned Blue Palette color, exact duration & frame count, list of studio angles used, ZIP/MP4 path (and Drive link if uploaded), plus optional short Shopee caption + hashtags (<= 150 chars when asked).
