# `my-affiliate-skill` — Shopee & TikTok Affiliate 5-Style Video Production Skill + Permanent Rules

Portable Agent Skill + Permanent Ruleset for producing high-converting **9:16 vertical Shopee Video & TikTok Affiliate product ads (`1080×1920 @ 30fps`)** in Remotion — featuring **5 permanent anti-duplicate studio styles (`Style 1–5`)**, **Muse Single-Shot HD (`1 image = 1 full uncropped #FFFFFF angle`, 6–8 prompts)** for ultra-sharp 1:1 product fidelity, **Anti-AI-Pill pro motion craft**, **Watch-to-End Human Psychology Bahasa Indonesia copywriting**, **Expressive VO (ElevenLabs Mona + Edge-TTS fallback)**, **Shopee `20:9` safe-zone alignment**, and **Broadcast BT.709 + loudness-locked delivery**.

---

## Repository Structure

```text
my-affiliate-skill/
├── README.md
├── rules/
│   └── affiliate-video-preferences.md                  # Permanent always-on rules (Antigravity / Cursor / Claude Code)
└── skills/
    └── my-affiliate-skill/
        ├── SKILL.md                                    # Master 5-phase production router & 5-Style operating manual
        ├── references/
        │   ├── 01-rules-and-preferences.md             # Hard MUST/NEVER rules, Anti-AI-Pill rules, Shopee 20:9 safe zone, 10 Blue Palette
        │   ├── 02-photo-prompt-guide.md                # PRIMARY Muse Single-Shot HD (6-8 individual 3:4 prompts) + optional 2x2 grid fallback
        │   ├── 03-remotion-editing-architecture.md     # 5 Permanent Studio Style architectures, multiply stage, AntiBleedShield, decoupled pacing
        │   ├── 04-copywriting-voiceover-audio.md       # Watch-to-end human psychology copywriting, Mona ElevenLabs + Edge-TTS fallback, SFX/BGM
        │   ├── 05-rendering-bt709-and-delivery.md      # Visual QC gates, Windows-safe BT.709 + loudness render, RenderKit ZIP & Drive upload
        │   └── 06-hook-library-and-layout-variants.md  # 34 Hooks + 5-Style Anti-Duplicate Matrix + 6-Trigger Click-Curiosity CTA Engine
        ├── scripts/
        │   ├── prep-single-shots.mjs                   # PRIMARY Muse Single-Shot HD pure-#FFFFFF white-floor processor (no slicing/downscaling)
        │   ├── slice-2x2-grid.mjs                      # Optional fallback: slices 2x2 grids (gutter trim + pure-#FFFFFF cleanup)
        │   ├── generate-vo.mjs                         # Primary VO: ElevenLabs Mona /with-timestamps + 30fps word Transcript.ts
        │   ├── generate-vo-edge.py                     # Free neural fallback VO: Edge-TTS Indonesian (id-ID-GadisNeural) + 30fps word Transcript.ts
        │   ├── render-bt709.mjs                        # Windows-safe BT.709 color-lock + broadcast loudness (+3dB limiter) MP4 renderer
        │   └── package-renderkit.mjs                   # Audits staticFile() refs & packages slim portable RenderKit ZIP
        └── templates/
            ├── AffiliateAdTemplate.tsx                 # Backwards-compatible Style 1 entry
            ├── Style1BrightBlueTemplate.tsx            # Style 1 — Bright Blue Dynamic Studio (10-Blue cycling palette)
            ├── Style2EditorialMinimalistTemplate.tsx   # Style 2 — Editorial Minimalist (Warm Stone, Serif, Curved SVG Callouts, Ink Rp ??.???)
            ├── Style3PovOrganicStoryTemplate.tsx       # Style 3 — POV Organik / Viral Story (Sage Cream, Highlighter Tape + Hand-Drawn Arrows)
            ├── Style4KineticPopTemplate.tsx            # Style 4 — Kinetic Pop Flash (Coral/Mint SVG Waves, Bricolage Grotesque, Direct 3 Alasan)
            └── Style5UpgradeCheckTemplate.tsx          # Style 5 — Upgrade Check / Compare (Pearl Slate, Blur-Lift Reveal, Cobalt Split Focus)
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

## Key Production Standards Baked In

1. **Muse Single-Shot HD Primary Workflow (`1 image = 1 full uncropped HD angle`, 6–8 prompts):**
   - Generates **1 full uncropped product angle per `3:4` HD image** on pure solid white `#FFFFFF` (20% margin on all 4 sides, strict 1:1 fidelity to real Shopee photos, zero text/stickers/props) — yielding 4× sharper detail than 2×2 grids!
   - Shot 1 acts as the Clean Hero Anchor to feed into Muse as reference for Shots 2–8; cleaned with `scripts/prep-single-shots.mjs`.
2. **5 Permanent Anti-Duplicate Studio Styles (Zero Boxes, Zero AI-Template Pills):**
   - **Style 1:** Bright Blue Dynamic Studio (`Anton`, `KineticMarquee`, `StudioHalo`, `SlashWipe`).
   - **Style 2:** Editorial Minimalist (Warm Stone, `Instrument Serif`, Curved SVG Callout Pointers, Jet-Black Ink Redacted `Rp ??.???`).
   - **Style 3:** POV Organik Story (Sage Cream, NO progress bar, flat comment reply, Mobile Gallery Swipe, brushed highlighter tape + hand-drawn doodle arrows).
   - **Style 4:** Kinetic Pop Flash (Organic Coral/Mint SVG waves, `Bricolage Grotesque 800`, Direct `3 ALASAN` hook, Whip-Pan cuts, hopping variant underline).
   - **Style 5:** Upgrade Check / Compare (Cool Pearl Slate, silky Blur-Lift reveal with ZERO `✕`/red slash, Active-Focus Cobalt `#2563EB` Split Feature Columns, 360° inspect).
3. **100% Click-Curiosity Psychology Engine:**
   - Watch-to-End Bahasa Indonesia scripts + 6 behavioral Click-Curiosity triggers + early-entry single-line orange CTA with bottom-left diagonal arrow (`↙`) aimed directly at Shopee Video's bottom-left basket (ZERO hard-sell or promo spam).
4. **Broadcast BT.709 Color & Loudness Lock:**
   - Strictly `1080×1920 @ 30fps`, Shopee `20:9` Safe Zone (`x=135..915`, `y=228..1118`), `png` + `bt709` + FFmpeg `yuv420p` VUI + `+3dB` limiter (`~-14.5 dB` mean volume).

---

## Prerequisites for Scripts

- **Node.js** `v20+`
- **FFmpeg & FFprobe** available on `PATH`
- **Primary VO:** `ELEVENLABS_API_KEY` environment variable (never commit `.env` to Git)
- **Optional Free Fallback VO:** Python 3.10+ with `pip install edge-tts`
