---
name: my-affiliate-skill
description: >-
  Complete end-to-end Shopee Video & TikTok Affiliate 9:16 vertical video production skill and creative
  conversion optimization system in Remotion featuring 5 permanent anti-duplicate studio styles (Style 1 Bright
  Blue Dynamic, Style 2 Editorial Minimalist, Style 3 POV Organik Story, Style 4 Kinetic Pop Flash, Style 5
  Upgrade Check): analyzes raw product screenshots, engineers Muse Single-Shot HD (1 image = 1 full uncropped
  solid chroma-key green angle with the product's own soft contact shadow, 6-8 prompts) for 1:1 fidelity, chroma-keys ONLY the green away into transparent PNGs that keep that shadow semi-transparent and natural (zero moving box!), applies Audience Intelligence (6-point brief),
  15-Family Hook Intelligence, 7 natural Indonesian storytelling structures, adaptive pacing tiers (14-35s),
  10-Strategy platform-matched CTA engine (Shopee vs TikTok), 8-axis Creative Variation Engine, and mandatory
  Gate 0 Script QA (10-category rubric) before expressive VO (ElevenLabs Mona + Edge-TTS fallback), builds
  seamless no-box Remotion compositions (solid light-blue #92E0FD backdrop in every scene + transparent cutout PNGs with built-in shadow and NO template drop-shadow + safe zone + BT.709
  color & loudness lock), verifies keyframes visually, and renders MP4 or packages portable RenderKit ZIPs.
  Use whenever the user uploads product screenshots, asks for Muse/Gemini product photo prompts, asks to create,
  audit, or revise Shopee/TikTok affiliate product scripts or videos across Styles 1-5, or wants RenderKit ZIPs.
---

# My Affiliate Skill (`my-affiliate-skill`)

Creative Intelligence, Conversion Optimization, and End-to-End Production System for **9:16 vertical Shopee Video & TikTok Affiliate ads (`1080×1920 @ 30fps`)** built with **Muse Single-Shot HD** solid chroma-key green studio photography (product's own soft contact shadow preserved), **5 permanent studio visual styles** (zero boxed frames, zero white spotlight circle, zero AI-template SaaS pills), evidence-safe Indonesian storytelling, mandatory **Gate 0 Script QA**, expressive adaptive VO, and broadcast BT.709 color + loudness-locked delivery.

## Current Pipeline (approved 2026-12-22) — Green Chroma Key + Preserved Shadow + Solid `#92E0FD`

1. **Generate:** 1 image = 1 clear HD shot, product 100% complete/uncropped, on a **solid flat chroma-key green background** (uniform, no gradient/vignette). Shot 1 is the Clean Hero Anchor / fidelity reference for Shots 2–8. The product's **own soft contact shadow must be present** in the generated image. Every prompt MUST include this PRODUCT QUALITY CONTROL block verbatim (also in [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md)):

   ```text
   PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
2. **Cutout:** run `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` (relative to this skill folder). It removes **only the solid green**; the built-in shadow is preserved semi-transparent and natural, with despill and **no green fringe**. Each input image becomes a transparent PNG with the same filename in the output dir. Never crop the preserved shadow off.
3. **Video backdrop:** **solid light blue `#92E0FD`, seamless in every scene** (no gradient). Templates Style 1–5 carry **no template `drop-shadow`** — the only shadow is the one baked into the cutout PNG.
4. **QC (mandatory):** zoom into the area **under the product** in every shot/scene — no black marks/patches, soft natural shadow, clean edges; text never covered by the product, annotation labels only in empty space; product enlarged **+30% in Style 2–5** (Style 1 keeps its original size).

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.

---

## Mandatory Reference Reading Map

Before executing each phase, read the corresponding reference manual inside this skill directory:

| Phase | Trigger | Required Reference File |
|---|---|---|
| **Always** | Every affiliate task | [references/01-rules-and-preferences.md](./references/01-rules-and-preferences.md) |
| **Phase 1–2** | Raw product screenshots / Muse Single-Shot HD prompts / studio image cleanup | [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md) |
| **Phase 3A** | **Category Intelligence, Product Identity Lock, Women Mode Routing**, Audience Brief, 7 Storytelling Structures & Adaptive Pacing (`14–35s`) | [references/09-category-and-women-audience-engine.md](./references/09-category-and-women-audience-engine.md) & [references/07-audience-storytelling-and-pacing.md](./references/07-audience-storytelling-and-pacing.md) |
| **Phase 3B** | 15-Family Hook Intelligence, 10-Strategy CTA Engine (Shopee vs TikTok) & 5-Style Pairing | [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) |
| **Phase 3C** | 8-Axis Creative Variation & **Mandatory Gate 0 Script QA** (`10 categories /100`) | [references/08-creative-variation-and-script-qa.md](./references/08-creative-variation-and-script-qa.md) |
| **Phase 3D** | Indonesian Copy Hygiene, Adaptive VO Delivery Profiles, BGM & SFX | [references/04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md) |
| **Phase 4** | Remotion TSX across **5 Permanent Studio Styles (`Style 1..5`)**, adaptive beats & safe zone | [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md) |
| **Phase 5** | Visual Keyframe QC, BT.709 + loudness render, RenderKit ZIP & Drive delivery | [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md) |

---

## 5 Permanent Studio Styles Roster (`templates/`)

All 5 user-approved visual styles use a **solid light-blue `#92E0FD` backdrop (seamless, every scene) + green-chroma-key transparent cutout PNGs (`scripts/chroma-key-green-shadow.py`) whose built-in soft contact shadow is preserved** — **NO template `drop-shadow`** (ZERO white spotlight circle, ZERO moving box during transitions, ZERO green fringe), **Anti-AI-Pill taste**, and **Shopee `20:9` Safe Zone (`x=135..915`, `y=218..1118`)**:

| Style | Template File | Backdrop & Typography | Signature Motion Craft |
|---|---|---|---|
| **Style 1 — Bright Sky Studio** | [Style1BrightBlueTemplate.tsx](./templates/Style1BrightBlueTemplate.tsx) (`AffiliateAdTemplate.tsx`) | Solid light blue `#92E0FD` · `Anton + Plus Jakarta Sans` | Opposing `KineticMarquee`, rotating `StudioHalo`, diagonal `SlashWipe`, 4-angle flash hook |
| **Style 2 — Editorial Sky & Gold** | [Style2EditorialMinimalistTemplate.tsx](./templates/Style2EditorialMinimalistTemplate.tsx) | Solid light blue `#92E0FD` + gold hairline · `Plus Jakarta Sans + Instrument Serif` | Curved SVG Callout Pointers, Jet-Black + Gold `EditorialShutter`, Redacted Ink `Rp ??.???` |
| **Style 3 — POV Organik Breeze Sky** | [Style3PovOrganicStoryTemplate.tsx](./templates/Style3PovOrganicStoryTemplate.tsx) | Solid light blue `#92E0FD` + deep-teal/butter accents · `Outfit + Caveat` | NO top progress bar, truthful question sticker, Mobile Gallery Swipe, brushed marker tape + hand-drawn SVG arrows |
| **Style 4 — Kinetic Pop Sky Waves** | [Style4KineticPopTemplate.tsx](./templates/Style4KineticPopTemplate.tsx) | Solid light blue `#92E0FD` + decorative blue waves (`#3EA3E8 / #5BB8F0`) · `Bricolage Grotesque 800` | Direct listicle/discovery hook (NO `"Stop scroll"`), tilted `KineticTape`, Whip-Pan cuts, hopping variant underline |
| **Style 5 — Upgrade Check Cobalt Sky** | [Style5UpgradeCheckTemplate.tsx](./templates/Style5UpgradeCheckTemplate.tsx) | Solid light blue `#92E0FD` + cobalt accents · `Space Grotesk + Plus Jakarta Sans` | Blur-Lift Before→After Reveal (NO `✕`/red slash), Active-Focus Cobalt `#1D4ED8` Split Columns, 360° inspect |
| **Style 6 — Femme Chic *(Women Mode)*** | [Style6FemmeChicTemplate.tsx](./templates/Style6FemmeChicTemplate.tsx) | 4 solid boutique colors (`#FADCE6`, `#F5E9DC`, `#EAE2FB`, `#E2F0E8`), no template `drop-shadow` · `Instrument Serif + Plus Jakarta Sans` | Hairline eyebrows, graceful `LookbookProduct` glides, `SilkWipe`, diamond `OccasionStrip`, minimal `SwatchDots` |

---

## 5-Phase Production Workflow

### Phase 1 — Product Screenshot Intake & Muse Single-Shot HD Prompts (PRIMARY)
Follow [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md):
1. Inspect every supplied screenshot firsthand; fill out the **Product Identity Lock Card** ([references/09-category-and-women-audience-engine.md](./references/09-category-and-women-audience-engine.md)) locking ONLY factual, visible product details, Category (`#1–#8`), and Visual Track (`Women Mode` vs `General #92E0FD Mode`).
2. Deliver **6–8 Muse Single-Shot HD prompts (`1 image = 1 full uncropped 3:4 angle`)** on a **solid flat chroma-key green background** with **20% empty green margin on all 4 sides**, color-neutral front softbox lighting (zero green tint/color cast on products), the product's own soft subtle contact shadow directly beneath it, and the mandatory PRODUCT QUALITY CONTROL block (see reference 02) in every prompt, using Shot 1 (Clean Hero Anchor) as reference for Shots 2–8. *(Only use 2×2 grids when explicitly asked.)*
3. Stop and wait for the generated studio images unless asked to continue directly.

### Phase 2 — Green Chroma-Key Cutout (`scripts/chroma-key-green-shadow.py` Primary / `slice-2x2-grid.mjs` Fallback)
1. Visually inspect all generated studio shots for 1:1 fidelity, uncropped framing, zero text/watermarks, sharpness, and — zoomed in under the product — no black marks/patches, a soft natural built-in shadow, and clean edges. Regenerate any shot that drifts from the real product or fails this check; never force it into render.
2. **MANDATORY — NEVER skip cutout processing:** Run `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` *(primary: removes ONLY the solid green, preserves the built-in shadow semi-transparent and natural, despills, leaves no green fringe; each input image becomes a transparent PNG with the same filename in `<output-dir>`, e.g. `<project>/public/<slug>/studio`)* or `node scripts/slice-2x2-grid.mjs "<grid.jpg>" "<sliced-dir>" 1` *(fallback only, then run the chroma-key script on the sliced folder)*. `scripts/prep-single-shots.mjs` is **DEPRECATED** (old pipeline) — do not use it.

### Phase 3 — Creative Intelligence, Script QA & Expressive VO

#### 3A. Category Intelligence, Women Mode & Creative Strategy Brief
Read [09-category-and-women-audience-engine.md](./references/09-category-and-women-audience-engine.md), [07-audience-storytelling-and-pacing.md](./references/07-audience-storytelling-and-pacing.md), and [08-creative-variation-and-script-qa.md](./references/08-creative-variation-and-script-qa.md):
- Select Category Profile (`#1–#8`) and Visual Track (**`Women Mode`** -> `Style 6 Femme Chic` + bestie-curator tone for sepatu/baju/celana/tas/beauty wanita, vs **`General #92E0FD Mode`** -> `Style 1..5`).
- Build the **6-Point Audience Brief** (target audience, friction, motivations, objections, desired outcome, basket-click reason).
- Select **Adaptive Pacing Tier** (`Tier A 14–18s` / `Tier B 19–26s` / `Tier C 26–35s`).
- If generating multiple videos for the same product, assign distinct values on **≥ 5 of the 8 Creative Axes** (never just swapping style colors/fonts).

#### 3B. Hook, Narrative, Product Explanation & Platform-Matched CTA
Read [06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md), [07](./references/07-audience-storytelling-and-pacing.md), and [04](./references/04-copywriting-voiceover-audio.md):
- Select a product-fit **Hook Family (`#1–#15`)**, avoiding consecutive repeats and the cliché blacklist.
- Select a product-fit **Narrative Structure (`#1–#7`)**; answer all 5 Product Explanation questions; prioritize **practical benefits over raw specs**; ground 100% of claims in supplied evidence.
- Match **CTA Strategy (`#1–#10`)** to narrative, buyer stage, evidence, and platform (**Shopee Video `keranjang bawah` + `↙`** vs **TikTok Shop `keranjang kuning`**).

#### 3C. Mandatory Gate 0 — Pre-VO Script QA & Revision
Read [08-creative-variation-and-script-qa.md](./references/08-creative-variation-and-script-qa.md):
- Score the draft script across all **10 categories (`1–10`, Total `/100`)**.
- **MUST PASS** before VO generation: **Total ≥ 80/100**, **Credibility ≥ 9/10** (hard gate), **every category ≥ 7/10**.
- If below threshold, diagnose exact weak lines, revise, and re-score. Never predict numeric CTR%/CVR%.

#### 3D. Adaptive Expressive VO & Sound Design
Read [04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md):
- Match VO delivery profile to the creative tone.
- Generate VO + 30fps word-level `Transcript.ts` for 3, 4, or 5 adaptive beats:
  - **Primary (ElevenLabs Mona):** `node scripts/generate-vo.mjs scenes.json "<out-vo.mp3>" "<outTranscript.ts>"`
  - **Free Fallback (Edge-TTS Indonesian):** `python scripts/generate-vo-edge.py scenes.json "<out-vo.mp3>" "<outTranscript.ts>"`
- Stage a distinct BGM track per concept/style + precision SFX in `public/<slug>/audio/`.

### Phase 4 — Seamless No-Box, Anti-AI-Pill Remotion Composition (`Style 1..5`)
Follow [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md):
- Canvas: `1080×1920 @ 30fps`; safe zone **`x=135..915`, `y=218..1118`**.
- Drive `<Sequence>` durations from imported `SCENES`/`TOTAL_FRAMES` for adaptive 3-, 4-, or 5-beat scripts.
- Render **green-chroma-key transparent cutout PNGs** (built-in shadow preserved) directly over the **solid light-blue `#92E0FD` backdrop** with **NO template `drop-shadow`** (the image's own shadow is the only shadow; NO white spotlight circle, NO moving box, NO green fringe, NO `mixBlendMode: "multiply"`) + clean empty bottom stage in Scenes 1–3 + Anti-AI-Pill hygiene. Enlarge the product **+30% in Style 2–5** (Style 1 keeps its original size) without covering any on-screen text; annotation labels go only in empty space, never over the product.
- Decoupled cadence (`1.8–2.6s` product cuts under `3.5–5.0s` headlines) and platform-matched closing CTA.

### Phase 5 — Visual QC, BT.709 + Loudness Render & Delivery
Follow [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md):
1. Run `npx tsc --noEmit`, extract 6–8 keyframes across every scene/beat, and inspect visually — including a **zoomed check of the area under the product in every scene** (no black marks/patches, soft natural shadow, clean edges, no green fringe), text not covered, labels in empty space only.
2. Render MP4 via `scripts/render-bt709.mjs` (Windows path-space safe, BT.709 `yuv420p` VUI + `+3dB` limiter) OR package slim ZIP via `scripts/package-renderkit.mjs`.
3. Verify MP4 with `ffprobe` + `volumedetect`. Upload to Google Drive folder **`Affiliate Not Render`** only when requested.
