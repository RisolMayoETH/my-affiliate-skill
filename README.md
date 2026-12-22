# `my-affiliate-skill` — Shopee & TikTok Affiliate Creative Intelligence & 5-Style Video Production System

Portable Agent Skill + Permanent Ruleset for turning raw product screenshots into **persuasive, credible, high-retention 9:16 vertical Shopee Video & TikTok Affiliate ads (`1080×1920 @ 30fps`)** in Remotion — combining a **Creative Intelligence & Conversion Optimization Layer** (Audience Brief, 15-Family Hook Intelligence, 7 natural Indonesian storytelling structures, adaptive `14–35s` pacing, 10-Strategy platform-matched CTA Engine, 8-Axis Creative Variation, and mandatory **Gate 0 Script QA**) with **5 permanent studio styles (`Style 1–5`) on a solid light-blue `#92E0FD` backdrop**, **Muse Single-Shot HD (`1 image = 1 full uncropped solid chroma-key green angle, built-in soft contact shadow preserved`)**, **Anti-AI-Pill motion craft**, **Adaptive VO (ElevenLabs Mona + Edge-TTS fallback)**, and **Broadcast BT.709 + loudness-locked delivery**.

## Current Pipeline (approved 2026-12-22)

1. **Generate** each product shot (1 image = 1 clear HD shot, product complete/uncropped, Shot 1 = hero fidelity anchor) on a **solid flat chroma-key green background**, with the product's own soft contact shadow present and the mandatory PRODUCT QUALITY CONTROL prompt block (reference 02) in every prompt.
2. **Cut out** with `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` — removes only the green, preserves the built-in shadow semi-transparent and natural, despills, no green fringe; output is a transparent PNG per input image, same filename.
3. **Compose** Style 1–5 over a **solid light-blue `#92E0FD` backdrop, seamless in every scene** (no gradient), with **no template `drop-shadow`** — the shadow comes only from the image. Product **+30% in Style 2–5** (Style 1 original size).
4. **QC:** zoom under the product in every shot/scene — no black marks/patches, soft natural shadow, clean edges; text not covered; labels in empty space only.

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.

---

## Repository Structure

```text
my-affiliate-skill/
├── README.md
├── rules/
│   └── affiliate-video-preferences.md                    # Permanent always-on rules (Antigravity / Cursor / Claude Code)
└── skills/
    └── my-affiliate-skill/
        ├── SKILL.md                                      # Master 5-phase production router (incl. 3A–3D Creative Intelligence)
        ├── references/
        │   ├── 01-rules-and-preferences.md               # SSOT: Hard MUST/NEVER rules, Truthfulness Lock, Safe Zone, solid #92E0FD backdrop
        │   ├── 02-photo-prompt-guide.md                  # PRIMARY Muse Single-Shot HD on solid chroma-key green (6-8 prompts, PRODUCT QUALITY CONTROL block) + 2x2 grid fallback
        │   ├── 03-remotion-editing-architecture.md       # 5 Permanent Studio Styles on solid #92E0FD (no template drop-shadow), adaptive 3–5 beat mapping
        │   ├── 04-copywriting-voiceover-audio.md         # Indonesian copy hygiene, adaptive VO delivery profiles, BGM/SFX, captions
        │   ├── 05-rendering-bt709-and-delivery.md        # Gate 0–4 pipeline: Script QA, Visual QC, BT.709 render, RenderKit ZIP
        │   ├── 06-hook-library-and-layout-variants.md    # 15-Family Hook Intelligence + 10-Strategy CTA Engine (Shopee vs TikTok)
        │   ├── 07-audience-storytelling-and-pacing.md    # 6-Point Audience Brief + 7 Narrative Structures + Adaptive Pacing (14–35s)
        │   ├── 08-creative-variation-and-script-qa.md    # 8-Axis Creative Variation Engine + Mandatory Gate 0 Script QA (/100)
        │   └── 09-category-and-women-audience-engine.md  # Product Identity Lock + 8-Category Matrix + Dedicated Women Mode (Style 6)
        ├── scripts/
        │   ├── chroma-key-green-shadow.py               # PRIMARY green chroma-key cutout: removes only solid green, preserves built-in shadow, despill, no green fringe
        │   ├── prep-single-shots.mjs                     # DEPRECATED old-pipeline cutout — do not use for new production
        │   ├── slice-2x2-grid.mjs                        # Optional fallback: slices 2x2 grids (gutter trim, preserves green-background fidelity; then chroma-key)
        │   ├── generate-vo.mjs                           # Primary VO: ElevenLabs Mona /with-timestamps + 30fps word Transcript.ts
        │   ├── generate-vo-edge.py                       # Free neural fallback VO: Edge-TTS Indonesian (frame-accurate WordBoundary sync)
        │   ├── render-bt709.mjs                          # Windows-safe BT.709 color-lock + broadcast loudness (+3dB limiter) MP4 renderer
        │   └── package-renderkit.mjs                     # Audits literal + `${SLUG}` staticFile() refs & packages RenderKit ZIP
        └── templates/
            ├── AffiliateAdTemplate.tsx                   # Backwards-compatible Style 1 entry (UTF-8 clean)
            ├── Style1BrightBlueTemplate.tsx              # Style 1 — Bright Sky Studio (solid #92E0FD backdrop, no template drop-shadow)
            ├── Style2EditorialMinimalistTemplate.tsx     # Style 2 — Editorial Sky & Gold (solid #92E0FD, Serif, Gold Hairline, Ink Rp ??.???)
            ├── Style3PovOrganicStoryTemplate.tsx         # Style 3 — POV Organik Breeze Sky (solid #92E0FD, Deep Teal, Marker Tape)
            ├── Style4KineticPopTemplate.tsx              # Style 4 — Kinetic Pop Sky Waves (solid #92E0FD + decorative blue SVG waves, Bricolage Grotesque)
            ├── Style5UpgradeCheckTemplate.tsx            # Style 5 — Upgrade Check Cobalt Sky (solid #92E0FD, Blur-Lift, Cobalt Split Focus)
            └── Style6FemmeChicTemplate.tsx               # Style 6 — Femme Chic / Boutique Lookbook (Dedicated Women Mode, 4 solid palettes, no template drop-shadow)
```

---

## Quick Install on Any AI Agent

### 1. Antigravity / Codex / Open-Standard Agent Skills
```bash
# Option A — skills CLI
npx skills add RisolMayoETH/my-affiliate-skill

# Option B — manual copy into your workspace .agents/ folder
git clone https://github.com/RisolMayoETH/my-affiliate-skill.git /tmp/my-affiliate-skill
cp -r /tmp/my-affiliate-skill/skills/my-affiliate-skill .agents/skills/
mkdir -p .agents/rules
cp /tmp/my-affiliate-skill/rules/affiliate-video-preferences.md .agents/rules/
```

### 2. Claude Code
```bash
git clone https://github.com/RisolMayoETH/my-affiliate-skill.git /tmp/my-affiliate-skill
mkdir -p .claude/skills
cp -r /tmp/my-affiliate-skill/skills/my-affiliate-skill .claude/skills/
cat /tmp/my-affiliate-skill/rules/affiliate-video-preferences.md >> CLAUDE.md
```

### 3. Cursor
```bash
git clone https://github.com/RisolMayoETH/my-affiliate-skill.git /tmp/my-affiliate-skill
mkdir -p .cursor/rules .agents/skills
cp -r /tmp/my-affiliate-skill/skills/my-affiliate-skill .agents/skills/
cp /tmp/my-affiliate-skill/rules/affiliate-video-preferences.md .cursor/rules/affiliate-video-preferences.mdc
```

---

## Key Capabilities & Standards

1. **Creative Intelligence, Category Routing & Conversion Layer (`06`–`09`):**
   - **Product Identity Lock Card & 8-Category Intelligence Matrix (`09`)** adapting psychology, objections, visual demos, hooks, and CTAs per category.
   - **Dedicated Women Mode (`Style 6 — Femme Chic`):** 4 solid boutique palettes (`#FADCE6`, `#F5E9DC`, `#EAE2FB`, `#E2F0E8`) + bestie-curator copy & `Warm Feminine Curator` VO for women's shoes, apparel, pants, bags, and beauty.
   - **6-Point Audience Brief** + 15-Family Hook Intelligence + 7 Indonesian storytelling structures (`6–11 words/clause` breath rhythm) + adaptive `14–35s` pacing + 10-Strategy CTA Engine (**Shopee vs TikTok**) + 8-Axis Creative Variation + mandatory **Gate 0 Script QA** (`/100`).
2. **Muse Single-Shot HD Studio Workflow (`02`):** 6–8 individual `3:4` uncropped HD angles on a **solid flat chroma-key green background** using Shot 1 as master anchor (color-neutral lighting on products, zero green tint, built-in soft contact shadow preserved). Every prompt carries the mandatory PRODUCT QUALITY CONTROL block:

   ```text
   PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
3. **5 Permanent Studio Styles on Solid `#92E0FD` (`03`):** `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` removes only the solid green from Muse photos into transparent PNGs that keep the product's own shadow semi-transparent and natural (despill, no green fringe), so the product + its real shadow move over the **solid light-blue `#92E0FD` backdrop, seamless in every scene, with no template `drop-shadow`** (zero moving box, zero white spotlight circle), Anti-AI-Pill craft, product **+30% in Style 2–5** (Style 1 original size), and unified safe zone (`x=135..915`, `y=218..1118`).
4. **Broadcast BT.709 Color & Loudness Lock (`05`):** `1080×1920 @ 30fps`, `yuv420p` (`tv` + VUI), `+3dB` limiter (`~-14.5 dB` mean volume), and RenderKit ZIP packaging.

---

## Prerequisites for Scripts

- **Node.js** `v20+`
- **Python 3** for `scripts/chroma-key-green-shadow.py` (green chroma-key cutout)
- **FFmpeg & FFprobe** available on `PATH`
- **Primary VO:** `ELEVENLABS_API_KEY` environment variable (never commit `.env` to Git)
- **Optional Free Fallback VO:** Python 3.10+ with `pip install edge-tts`
