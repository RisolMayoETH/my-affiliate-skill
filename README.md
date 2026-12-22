# `my-affiliate-skill` — Shopee & TikTok Affiliate Creative Intelligence & 5-Style Video Production System

Portable Agent Skill + Permanent Ruleset for turning raw product screenshots into **persuasive, credible, high-retention 9:16 vertical Shopee Video & TikTok Affiliate ads (`1080×1920 @ 30fps`)** in Remotion — combining a **Creative Intelligence & Conversion Optimization Layer** (Audience Brief, 15-Family Hook Intelligence, 7 natural Indonesian storytelling structures, adaptive `14–35s` pacing, 10-Strategy platform-matched CTA Engine, 8-Axis Creative Variation, and mandatory **Gate 0 Script QA**) with **5 permanent `#87CEEB`-harmonized Sky-Blue studio styles (`Style 1–5`)**, **Muse Single-Shot HD (`1 image = 1 full uncropped #87CEEB Sky-Blue angle`)**, **Anti-AI-Pill motion craft**, **Adaptive VO (ElevenLabs Mona + Edge-TTS fallback)**, and **Broadcast BT.709 + loudness-locked delivery**.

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
        │   ├── 01-rules-and-preferences.md               # SSOT: Hard MUST/NEVER rules, Truthfulness Lock, Safe Zone, 10 Blue Palette
        │   ├── 02-photo-prompt-guide.md                  # PRIMARY Muse Single-Shot HD (6-8 individual 3:4 prompts) + 2x2 grid fallback
        │   ├── 03-remotion-editing-architecture.md       # 5 Permanent Studio Styles, multiply stage, adaptive 3–5 beat mapping
        │   ├── 04-copywriting-voiceover-audio.md         # Indonesian copy hygiene, adaptive VO delivery profiles, BGM/SFX, captions
        │   ├── 05-rendering-bt709-and-delivery.md        # Gate 0–4 pipeline: Script QA, Visual QC, BT.709 render, RenderKit ZIP
        │   ├── 06-hook-library-and-layout-variants.md    # 15-Family Hook Intelligence + 10-Strategy CTA Engine (Shopee vs TikTok)
        │   ├── 07-audience-storytelling-and-pacing.md    # 6-Point Audience Brief + 7 Narrative Structures + Adaptive Pacing (14–35s)
        │   └── 08-creative-variation-and-script-qa.md    # 8-Axis Creative Variation Engine + Mandatory Gate 0 Script QA (/100)
        ├── scripts/
        │   ├── prep-single-shots.mjs                     # PRIMARY Adaptive Transparent Cutout PNG processor (rembg or border-sample BFS + de-fringe)
        │   ├── slice-2x2-grid.mjs                        # Optional fallback: slices 2x2 grids (gutter trim, preserves #87CEEB fidelity)
        │   ├── generate-vo.mjs                           # Primary VO: ElevenLabs Mona /with-timestamps + 30fps word Transcript.ts
        │   ├── generate-vo-edge.py                       # Free neural fallback VO: Edge-TTS Indonesian (frame-accurate WordBoundary sync)
        │   ├── render-bt709.mjs                          # Windows-safe BT.709 color-lock + broadcast loudness (+3dB limiter) MP4 renderer
        │   └── package-renderkit.mjs                     # Audits literal + `${SLUG}` staticFile() refs & packages RenderKit ZIP
        └── templates/
            ├── AffiliateAdTemplate.tsx                   # Backwards-compatible Style 1 entry (UTF-8 clean)
            ├── Style1BrightBlueTemplate.tsx              # Style 1 — Bright Sky Studio (10-Blue cycling Sky-Blue gradient)
            ├── Style2EditorialMinimalistTemplate.tsx     # Style 2 — Editorial Sky & Gold (Horizon/Ice Sky, Serif, Gold Hairline, Ink Rp ??.???)
            ├── Style3PovOrganicStoryTemplate.tsx         # Style 3 — POV Organik Breeze Sky (Breeze/Aqua Sky, Deep Teal, Marker Tape)
            ├── Style4KineticPopTemplate.tsx              # Style 4 — Kinetic Pop Sky Waves (Pure Sky-Blue + matching Sky-Blue SVG waves, Bricolage Grotesque)
            └── Style5UpgradeCheckTemplate.tsx            # Style 5 — Upgrade Check Cobalt Sky (Glacier/Arctic Sky, Blur-Lift, Cobalt Split Focus)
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

1. **Creative Intelligence & Conversion Layer (`06`, `07`, `08`):**
   - **6-Point Audience Brief** + responsible buyer psychology (zero fake scarcity, testimonials, or personal test claims).
   - **15-Family Hook Intelligence** with product-driven selection matrix + cliché blacklist.
   - **7 Natural Indonesian Storytelling Structures** + benefit-first explanation rules.
   - **Adaptive Pacing Tiers:** Tier A `14–18s`, Tier B `19–26s`, Tier C `26–35s` (3–5 beats synced to `Transcript.ts`).
   - **10-Strategy Intelligent CTA Engine** differentiated for **Shopee Video (`keranjang bawah`)** vs **TikTok Shop (`keranjang kuning`)**.
   - **8-Axis Creative Variation Engine** (requires ≥ 5/8 distinct axes for multi-video concepts on the same product).
   - **Mandatory Gate 0 Script QA:** 10-category `/100` rubric (`Total ≥ 80`, `Credibility ≥ 9`, `Floor ≥ 7`) before VO or Remotion editing.
2. **Muse Single-Shot HD Studio Workflow (`02`):** 6–8 individual `3:4` seamless Sky-Blue (`#87CEEB`) uncropped HD angles using Shot 1 as master anchor (color-neutral lighting on products, zero blue tint).
3. **5 Permanent `#87CEEB`-Harmonized Sky-Blue Studio Styles (`03`):** `scripts/prep-single-shots.mjs` converts Muse `#87CEEB` (or `#FFFFFF`) photos into adaptive transparent RGBA cutout PNGs so only the crisp product silhouette moves over all 5 Sky-Blue gradients (zero moving blue box, zero white spotlight circle, Style 4 monochromatic Sky-Blue waves), Anti-AI-Pill craft, and unified safe zone (`x=135..915`, `y=218..1118`).
4. **Broadcast BT.709 Color & Loudness Lock (`05`):** `1080×1920 @ 30fps`, `yuv420p` (`tv` + VUI), `+3dB` limiter (`~-14.5 dB` mean volume), and RenderKit ZIP packaging.

---

## Prerequisites for Scripts

- **Node.js** `v20+`
- **FFmpeg & FFprobe** available on `PATH`
- **Primary VO:** `ELEVENLABS_API_KEY` environment variable (never commit `.env` to Git)
- **Optional Free Fallback VO:** Python 3.10+ with `pip install edge-tts`
