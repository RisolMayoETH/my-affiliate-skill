# `my-affiliate-skill` — Shopee & TikTok Affiliate Video Production Skill + Permanent Rules

Portable Agent Skill + Permanent Ruleset for producing high-converting **9:16 vertical Shopee Video & TikTok Affiliate product ads (`1080×1920 @ 30fps`)** in Remotion — covering **every step** from raw product screenshot analysis and **full-uncropped 2×2 pure-white `#FFFFFF` studio photo prompting**, to **seamless no-box Remotion animation**, **natural expressive Indonesian VO (ElevenLabs Mona)**, **Shopee `20:9` safe-zone alignment**, **Broadcast BT.709 anti-fade color lock**, and **slim RenderKit ZIP delivery**.

---

## Repository Structure

```text
my-affiliate-skill/
├── README.md
├── rules/
│   └── affiliate-video-preferences.md        # Permanent always-on rules (Antigravity / Cursor / Claude Code)
└── skills/
    └── my-affiliate-skill/
        ├── SKILL.md                          # Master 5-phase production router & operating manual
        ├── references/
        │   ├── 01-rules-and-preferences.md   # Hard MUST/NEVER rules, Shopee 20:9 safe zone, 10 Bright Blue Palette
        │   ├── 02-photo-prompt-guide.md      # Detailed 2x2 studio grid prompting (100% full uncropped, #FFFFFF)
        │   ├── 03-remotion-editing-architecture.md  # Seamless multiply stage, AntiBleedShield, 8 motion modes, 18-24s high-retention pacing
        │   ├── 04-copywriting-voiceover-audio.md    # Watch-to-end human psychology copywriting, Mona ElevenLabs tuning, SFX/BGM mix
        │   ├── 05-rendering-bt709-and-delivery.md   # Visual QC gates, BT.709 color lock, RenderKit ZIP & Google Drive upload
        │   └── 06-hook-library-and-layout-variants.md  # 34 High-CTR/Open-Loop hooks + 3 seamless layouts + 6-Trigger Click-Curiosity CTA Engine
        ├── scripts/
        │   ├── slice-2x2-grid.mjs            # Auto-slices 2x2 grids (gutter trim + pure #FFFFFF white-floor cleanup)
        │   ├── generate-vo.mjs               # ElevenLabs Mona /with-timestamps VO + 30fps word-level Transcript.ts
        │   ├── render-bt709.mjs              # Remotion PNG/BT.709 render + FFmpeg yuv420p VUI broadcast color lock
        │   └── package-renderkit.mjs         # Audits staticFile() refs & packages slim portable RenderKit ZIP
        └── templates/
            └── AffiliateAdTemplate.tsx       # Drop-in seamless studio Remotion TSX composition
```

---

## Quick Install on Any AI Agent

### 1. Antigravity / Codex / Open-Standard Agent Skills
Install the skill via CLI or clone directly into `.agents/`:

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
# Optional: append permanent rules into your project's CLAUDE.md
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

1. **Screenshot → 2×2 Studio Grid Prompts (`3:4`, 4–8 angles):**
   - 100% pure solid white `#FFFFFF` seamless studio background (no tables, walls, tint, text, or watermarks).
   - **100% full, complete, uncropped product** in every panel (zero macro/edge crops) — details are showcased via smooth HD `detailZoom` inside Remotion.
2. **Seamless No-Box Remotion Architecture ("Kipas Angin / Kabel Data Standard"):**
   - Bright Blue Palette (10 cycling shades) fading smoothly into pure `#FFFFFF` center stage (`28%..72%`).
   - `mixBlendMode: "multiply"` on the outer transformed product wrapper + circular `AntiBleedShield` directly behind the product above `KineticMarquee` watermarks.
   - Tight **18–24s high-retention arc** with dynamic opening hooks (**4-angle rapid beat-flash `0.0–0.8s`** → rotating **Curiosity Open-Loop Hook** OR **Pain + diagonal slash** → **mid-hook angle swap + highlight bar**) + decoupled cadence (fast `1.8–2.4s` product cuts under calm `3.5–5.0s` headlines).
   - Zero tiny clutter codes, zero hard-sell marquees, zero promo/discount/warranty spam, zero mid-video bottom bars, and **100% Click-Curiosity Psychology Scene 4** with trigger-matched visuals (`Rp ??.???` mystery badge, `+ WARNA LAIN` Zeigarnik pill) + single-line orange CTA with a **bottom-left diagonal arrow (`↙`)** pointing straight at Shopee's bottom-left basket (held **4.5–5.0s**).
3. **Watch-to-End Human Psychology Copywriting & Expressive Indonesian VO (ElevenLabs Mona):**
   - High-retention 4-beat psychological script (*Open-Loop Hook → Sensory Micro-Proof + Forward Bridge → Identity Mirror + 1 Controlled Mystery → Zero-Pressure Click Payoff*, ~46–62 words) + `eleven_multilingual_v2` (`stability: 0.28`, `similarity_boost: 0.78`, `style: 0.70`, `speed: 1.14`) with word-level `30fps` alignment.
4. **Shopee Video Safe Zone & Broadcast BT.709 Color Lock:**
   - Strictly `1080×1920 @ 30fps`, all critical UI inside `x=135..915`, `y=228..1118`.
   - `remotion.config.ts` (`png` + `bt709`) + FFmpeg `yuv420p` (`tv` + `bt709` + `h264_metadata` VUI) so bright blues never fade after Shopee Video upload.

---

## Prerequisites for Scripts

- **Node.js** `v20+`
- **FFmpeg & FFprobe** available on `PATH`
- **Environment Variable:** `ELEVENLABS_API_KEY` (only needed when running `scripts/generate-vo.mjs`; never commit API keys to Git)
