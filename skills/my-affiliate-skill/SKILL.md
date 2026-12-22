---
name: my-affiliate-skill
description: >-
  Complete end-to-end Shopee Video & TikTok Affiliate 9:16 vertical video production skill and creative
  conversion optimization system in Remotion featuring 5 permanent anti-duplicate studio styles (Style 1 Bright
  Blue Dynamic, Style 2 Editorial Minimalist, Style 3 POV Organik Story, Style 4 Kinetic Pop Flash, Style 5
  Upgrade Check): analyzes raw product screenshots, engineers Muse Single-Shot HD (1 image = 1 full uncropped
  #87CEEB Sky-Blue angle, 6-8 prompts) for 1:1 fidelity, converts backdrops into adaptive transparent cutout PNGs (zero moving blue box!), applies Audience Intelligence (6-point brief),
  15-Family Hook Intelligence, 7 natural Indonesian storytelling structures, adaptive pacing tiers (14-35s),
  10-Strategy platform-matched CTA engine (Shopee vs TikTok), 8-axis Creative Variation Engine, and mandatory
  Gate 0 Script QA (10-category rubric) before expressive VO (ElevenLabs Mona + Edge-TTS fallback), builds
  seamless no-box Remotion compositions (Full Sky-Blue gradients + transparent RGBA cutout PNGs + safe zone + BT.709
  color & loudness lock), verifies keyframes visually, and renders MP4 or packages portable RenderKit ZIPs.
  Use whenever the user uploads product screenshots, asks for Muse/Gemini product photo prompts, asks to create,
  audit, or revise Shopee/TikTok affiliate product scripts or videos across Styles 1-5, or wants RenderKit ZIPs.
---

# My Affiliate Skill (`my-affiliate-skill`)

Creative Intelligence, Conversion Optimization, and End-to-End Production System for **9:16 vertical Shopee Video & TikTok Affiliate ads (`1080×1920 @ 30fps`)** built with **Muse Single-Shot HD** Sky-Blue (`#87CEEB`) studio photography, **5 permanent studio visual styles** (zero boxed frames, zero white spotlight circle, zero AI-template SaaS pills), evidence-safe Indonesian storytelling, mandatory **Gate 0 Script QA**, expressive adaptive VO, and broadcast BT.709 color + loudness-locked delivery.

---

## Mandatory Reference Reading Map

Before executing each phase, read the corresponding reference manual inside this skill directory:

| Phase | Trigger | Required Reference File |
|---|---|---|
| **Always** | Every affiliate task | [references/01-rules-and-preferences.md](./references/01-rules-and-preferences.md) |
| **Phase 1–2** | Raw product screenshots / Muse Single-Shot HD prompts / studio image cleanup | [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md) |
| **Phase 3A** | Audience Brief, 7 Storytelling Structures & Adaptive Pacing (`14–35s`) | [references/07-audience-storytelling-and-pacing.md](./references/07-audience-storytelling-and-pacing.md) |
| **Phase 3B** | 15-Family Hook Intelligence, 10-Strategy CTA Engine (Shopee vs TikTok) & 5-Style Pairing | [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) |
| **Phase 3C** | 8-Axis Creative Variation & **Mandatory Gate 0 Script QA** (`10 categories /100`) | [references/08-creative-variation-and-script-qa.md](./references/08-creative-variation-and-script-qa.md) |
| **Phase 3D** | Indonesian Copy Hygiene, Adaptive VO Delivery Profiles, BGM & SFX | [references/04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md) |
| **Phase 4** | Remotion TSX across **5 Permanent Studio Styles (`Style 1..5`)**, adaptive beats & safe zone | [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md) |
| **Phase 5** | Visual Keyframe QC, BT.709 + loudness render, RenderKit ZIP & Drive delivery | [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md) |

---

## 5 Permanent Studio Styles Roster (`templates/`)

All 5 user-approved visual styles use **`#87CEEB`-harmonized Full Sky-Blue Gradients + adaptive transparent cutout PNGs (`prep-single-shots.mjs`)** with silhouette-hugging CSS `drop-shadow` (ZERO white spotlight circle, ZERO moving blue box during transitions, ZERO `multiply` blue edge fade), **Anti-AI-Pill taste**, and **Shopee `20:9` Safe Zone (`x=135..915`, `y=218..1118`)**:

| Style | Template File | Backdrop & Typography | Signature Motion Craft |
|---|---|---|---|
| **Style 1 — Bright Sky Studio** | [Style1BrightBlueTemplate.tsx](./templates/Style1BrightBlueTemplate.tsx) (`AffiliateAdTemplate.tsx`) | Full Cerulean/Sky Blue gradient (`#5BB8F0 → #87CEEB → #93D4F2`) · `Anton + Plus Jakarta Sans` | Opposing `KineticMarquee`, rotating `StudioHalo`, diagonal `SlashWipe`, 4-angle flash hook |
| **Style 2 — Editorial Sky & Gold** | [Style2EditorialMinimalistTemplate.tsx](./templates/Style2EditorialMinimalistTemplate.tsx) | Full Horizon/Sky gradient (`#6BB7E8 → #87CEEB → #96D6F4`) · `Plus Jakarta Sans + Instrument Serif` | Curved SVG Callout Pointers, Jet-Black + Gold `EditorialShutter`, Redacted Ink `Rp ??.???` |
| **Style 3 — POV Organik Breeze Sky** | [Style3PovOrganicStoryTemplate.tsx](./templates/Style3PovOrganicStoryTemplate.tsx) | Full Breeze/Aqua Sky gradient (`#6FC0EB → #87CEEB → #98D9F4`) · `Outfit + Caveat` | NO top progress bar, truthful question sticker, Mobile Gallery Swipe, brushed marker tape + hand-drawn SVG arrows |
| **Style 4 — Kinetic Pop Sky Waves** | [Style4KineticPopTemplate.tsx](./templates/Style4KineticPopTemplate.tsx) | Pure Sky-Blue gradient (`#6ABFF0 → #87CEEB → #96D6F4`) + matching Sky-Blue waves (`#3EA3E8 / #5BB8F0`) · `Bricolage Grotesque 800` | Direct listicle/discovery hook (NO `"Stop scroll"`), tilted `KineticTape`, Whip-Pan cuts, hopping variant underline |
| **Style 5 — Upgrade Check Cobalt Sky** | [Style5UpgradeCheckTemplate.tsx](./templates/Style5UpgradeCheckTemplate.tsx) | Full Glacier/Sky gradient (`#63AEE6 → #87CEEB → #94D4F2`) · `Space Grotesk + Plus Jakarta Sans` | Blur-Lift Before→After Reveal (NO `✕`/red slash), Active-Focus Cobalt `#1D4ED8` Split Columns, 360° inspect |

---

## 5-Phase Production Workflow

### Phase 1 — Product Screenshot Intake & Muse Single-Shot HD Prompts (PRIMARY)
Follow [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md):
1. Inspect every supplied screenshot firsthand; inventory **only factual, visible product details** (zero invented specs or unseen variants).
2. Deliver **6–8 Muse Single-Shot HD prompts (`1 image = 1 full uncropped 3:4 angle`)** on seamless solid Sky Blue (`#87CEEB`) with **20% empty sky-blue margin on all 4 sides**, color-neutral front softbox lighting (zero blue tint on products), using Shot 1 (Clean Hero Anchor) as reference for Shots 2–8. *(Only use 2×2 grids when explicitly asked.)*
3. Stop and wait for the generated studio images unless asked to continue directly.

### Phase 2 — Studio Image Cleanup (`prep-single-shots.mjs` Primary / `slice-2x2-grid.mjs` Fallback)
1. Visually inspect all generated studio shots for 1:1 fidelity, uncropped framing, zero text/watermarks, and sharpness.
2. **MANDATORY — NEVER skip cutout processing:** Run `node scripts/prep-single-shots.mjs "<input-dir>" "<project>/public/<slug>/studio" 1` *(primary: removes 100% of `#87CEEB` or `#FFFFFF` backdrop into transparent RGBA PNGs so NO blue box moves during transitions)* or `node scripts/slice-2x2-grid.mjs "<grid.jpg>" "<project>/public/<slug>/studio" 1` *(fallback, then run `prep-single-shots.mjs`)*.

### Phase 3 — Creative Intelligence, Script QA & Expressive VO

#### 3A. Audience & Creative Strategy Brief
Read [07-audience-storytelling-and-pacing.md](./references/07-audience-storytelling-and-pacing.md) and [08-creative-variation-and-script-qa.md](./references/08-creative-variation-and-script-qa.md):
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
- Render **adaptive transparent cutout PNGs** directly over the `#87CEEB`-harmonized Full Sky-Blue Gradient with silhouette-hugging `drop-shadow` (NO white spotlight circle, NO moving blue box, NO `mixBlendMode: "multiply"`) + clean empty bottom stage in Scenes 1–3 + Anti-AI-Pill hygiene.
- Decoupled cadence (`1.8–2.6s` product cuts under `3.5–5.0s` headlines) and platform-matched closing CTA.

### Phase 5 — Visual QC, BT.709 + Loudness Render & Delivery
Follow [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md):
1. Run `npx tsc --noEmit`, extract 6–8 keyframes across every scene/beat, and inspect visually.
2. Render MP4 via `scripts/render-bt709.mjs` (Windows path-space safe, BT.709 `yuv420p` VUI + `+3dB` limiter) OR package slim ZIP via `scripts/package-renderkit.mjs`.
3. Verify MP4 with `ffprobe` + `volumedetect`. Upload to Google Drive folder **`Affiliate Not Render`** only when requested.
