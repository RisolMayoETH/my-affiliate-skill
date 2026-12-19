---
name: my-affiliate-skill
description: >-
  Complete end-to-end Shopee Video & TikTok Affiliate 9:16 vertical video production skill in Remotion featuring
  5 permanent anti-duplicate studio styles (Style 1 Bright Blue Dynamic, Style 2 Editorial Minimalist,
  Style 3 POV Organik Story, Style 4 Kinetic Pop Flash, Style 5 Upgrade Check): analyzes raw product screenshots,
  engineers Muse Single-Shot HD (1 image = 1 full uncropped #FFFFFF angle, 6-8 prompts) for maximum sharpness &
  1:1 product fidelity (with optional 2x2 grid fallback), preps/cleans studio PNGs, writes Watch-to-End Human
  Psychology Bahasa Indonesia copywriting + expressive VO (ElevenLabs Mona primary + Edge-TTS fallback), builds
  seamless no-box, anti-AI-pill Remotion compositions (multiply blend + AntiBleedShield + Shopee 20:9 safe zone +
  BT.709 color & loudness lock), verifies keyframes visually, and renders MP4 or packages portable RenderKit ZIPs.
  Use whenever the user uploads product screenshots, asks for Muse/Gemini product photo prompts, asks to create or
  revise Shopee/TikTok affiliate product videos across Styles 1-5, or wants portable Remotion RenderKit ZIPs.
---

# My Affiliate Skill (`my-affiliate-skill`)

End-to-end production system for high-converting **9:16 vertical Shopee Video & TikTok Affiliate ads (`1080×1920 @ 30fps`)** built with **Muse Single-Shot HD (`1 image = 1 angle`)** pure-white studio photography, **5 permanent studio visual styles** (zero boxed frames, zero AI-template SaaS pills), expressive Indonesian voice-over, Click-Curiosity psychology, and broadcast BT.709 color + loudness-locked delivery.

---

## Mandatory Reference Reading Map

Before executing each phase, read the corresponding reference manual inside this skill directory:

| Phase | Trigger | Required Reference File |
|---|---|---|
| **Always** | Every affiliate task | [references/01-rules-and-preferences.md](./references/01-rules-and-preferences.md) |
| **Phase 1–2** | User sends raw product screenshots / asks for Muse Single-Shot HD prompts or uploads generated studio photos | [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md) |
| **Phase 3** | Watch-to-End Psychology Copywriting, Hook Rotation, ElevenLabs Mona VO (or Edge-TTS fallback), BGM & SFX | [references/04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md) & [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) |
| **Phase 4** | Writing/editing Remotion TSX across **5 Permanent Studio Styles (`Style 1..5`)**, Anti-AI-Pill rules, safe zones, motion pacing | [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md) & [references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md) |
| **Phase 5** | Visual QC, BT.709 + loudness rendering, RenderKit ZIP packaging & Google Drive upload | [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md) |

---

## 5 Permanent Studio Styles Roster (`templates/`)

Every single product can be rendered in up to **5 completely distinct visual styles** (zero visual fatigue, anti-duplicate ready, all 100% NO-BOX & Anti-AI-Pill):

| Style | Template File | Backdrop & Typography | Signature Motion & Anti-AI-Pill Craft |
|---|---|---|---|
| **Style 1 — Bright Blue Dynamic** | [Style1BrightBlueTemplate.tsx](./templates/Style1BrightBlueTemplate.tsx) (`AffiliateAdTemplate.tsx`) | 10-Blue cycling gradient → `#FFFFFF` · `Anton + Plus Jakarta Sans` | Opposing `KineticMarquee`, rotating `StudioHalo`, diagonal `SlashWipe`, 4-angle flash opener |
| **Style 2 — Editorial Minimalist** | [Style2EditorialMinimalistTemplate.tsx](./templates/Style2EditorialMinimalistTemplate.tsx) | Warm Gallery Stone `#ECE8E0` → `#FFFFFF` · `Plus Jakarta Sans + Instrument Serif` | Curved SVG Callout Pointers, Jet-Black + Gold `EditorialShutter`, **Redacted Ink Block `Rp ??.???` + Gold Hairline**, hairline spec strip |
| **Style 3 — POV Organik Story** | [Style3PovOrganicStoryTemplate.tsx](./templates/Style3PovOrganicStoryTemplate.tsx) | Warm Sage Cream `#D9E8DC` → `#FFFFFF` · `Outfit + Caveat` | **NO top progress bar**, flat comment-reply sticker, Mobile Gallery Swipe, **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows/Squiggles** |
| **Style 4 — Kinetic Pop Flash** | [Style4KineticPopTemplate.tsx](./templates/Style4KineticPopTemplate.tsx) | Flowing Coral `#FFD8C8` & Mint `#C4F1DF` SVG waves → `#FFFFFF` · `Bricolage Grotesque 800 + Plus Jakarta Sans` | **Direct `3 ALASAN ...` hook (NO "Stop scroll")**, sharp tilted `01 / 02 / 03` `KineticTape`, Whip-Pan cuts, animated hopping variant underline |
| **Style 5 — Upgrade Check** | [Style5UpgradeCheckTemplate.tsx](./templates/Style5UpgradeCheckTemplate.tsx) | Cool Pearl Slate `#DCE5F0` → `#FFFFFF` · `Space Grotesk + Plus Jakarta Sans` | **Silky Blur-Lift Before→After Reveal (ZERO `✕` & ZERO red slash)**, **Active-Focus Cobalt `#2563EB` Architectural Split Feature Columns**, 360° inspect |

---

## 5-Phase Production Workflow

### Phase 1 — Product Screenshot Intake & Muse Single-Shot HD Prompt Engineering (PRIMARY)

Activate whenever the user uploads product screenshots (SS) or points to an `Affiliate-Inbox/<slug>/` folder.

1. **Inspect EVERY screenshot firsthand** (read every image). Extract ONLY factual, visible product details — never hallucinate specs, wattages, capacities, or unseen colorways.
2. **Deliver 6 to 8 Ready-to-Paste Muse Single-Shot HD Prompts (`1 image = 1 full uncropped HD angle`)** following [references/02-photo-prompt-guide.md](./references/02-photo-prompt-guide.md):
   - **Shot 1 (Clean Hero Anchor)** removes all Shopee stickers/text/colored backgrounds first so the user can attach that clean output as the primary reference for Shots 2–8 inside Muse for **99% 1:1 product fidelity**.
   - **Shots 2–8** cover Side Profile, Key Functional Detail (full uncropped!), Full Variant/Size Lineup, Dynamic Floating Tilt, Clean Usage Proof, Underside/Rear View, and Alternate 3/4 HD — each in **native vertical `3:4` HD**!
   - **NON-NEGOTIABLE GUARDRAILS IN EVERY PROMPT:**
     - **100% pure solid white `#FFFFFF` seamless studio background** (zero tint, zero props/desks/rooms, zero text/labels/watermarks, soft natural contact shadow directly underneath only).
     - **100% full, complete, uncropped product** with generous **20% pure-white margin on all 4 sides** — ZERO `"macro close-up"` or cropped edges!
   - *(Only output 2×2 4-panel grid prompts when the user explicitly requests quick 2-image batch mode.)*
3. **Stop and wait** for the user to generate and save the HD studio images into `studio/` (or generate them directly if requested).

---

### Phase 2 — Studio Image Cleanup (`prep-single-shots.mjs` Primary / `slice-2x2-grid.mjs` Fallback)

1. **Inspect every generated studio image** before processing to verify 1:1 product fidelity, full uncropped framing, zero text/watermarks, and crisp HD sharpness.
2. **Run the matching prep script:**
   - **Primary (Muse Single-Shot HD — 1 image per angle):**
     ```bash
     node scripts/prep-single-shots.mjs "<input-single-shots-dir>" "<project>/public/<slug>/studio" 1
     ```
     Cleans near-white studio corners (`>= 96.5%` → pure `#FFFFFF`) so `mixBlendMode: "multiply"` leaves **zero faint gray borders**, while preserving full native HD width (`>= 1080px`).
   - **Secondary Fallback (2×2 Grid Sheet):**
     ```bash
     node scripts/slice-2x2-grid.mjs "<gridA.jpg>" "<project>/public/<slug>/studio" 1
     node scripts/slice-2x2-grid.mjs "<gridB.jpg>" "<project>/public/<slug>/studio" 5
     ```

---

### Phase 3 — Watch-to-End Psychology Copywriting & Expressive Indonesian VO

Follow [references/04-copywriting-voiceover-audio.md](./references/04-copywriting-voiceover-audio.md):

1. **Write a High-Retention 4-Scene Watch-to-End Script (`18–28 seconds`, ~46–72 words):**
   - Pick a fresh hook from the **34 Hook Patterns** ([references/06-hook-library-and-layout-variants.md](./references/06-hook-library-and-layout-variants.md)) tailored to the chosen **Style (`1..5`)**.
   - **Scene 1:** Open-Loop Curiosity / Relatable Pain / Follower Comment Reply / Direct 3-Reasons / Upgrade Flip.
   - **Scene 2:** Concrete Sensory Micro-Proof + Zeigarnik Forward Bridge (*"Belum selesai..."*).
   - **Scene 3:** Daily Identity Mirror + Controlled Mystery (leave 1 detail unanswered for Scene 4!).
   - **Scene 4:** Zero-Pressure Click-Curiosity Payoff from the **6 Behavioral Triggers** — zero hard-sell!
2. **Generate Expressive VO + 30fps Word Timestamps:**
   - **Primary (ElevenLabs Mona):** `node scripts/generate-vo.mjs scenes.json "<out-vo.mp3>" "<outTranscript.ts>"` (`zjmMdjff4JG35O3EQJBV`, `eleven_multilingual_v2`, `stability: 0.28`, `style: 0.70`, `speed: 1.14`).
   - **Free Neural Fallback (Edge-TTS Indonesian):** `python scripts/generate-vo-edge.py scenes.json "<out-vo.mp3>" "<outTranscript.ts>"` (`id-ID-GadisNeural` with per-scene rate/pitch prosody + `-15 LUFS` loudnorm).
3. **Stage Distinct BGM & Precision SFX** in `public/<slug>/audio/` (use different BGM tracks per style when producing Styles 1–5 for the same product!).

---

### Phase 4 — Seamless No-Box, Anti-AI-Pill Remotion Composition (`Style 1..5`)

Follow [references/03-remotion-editing-architecture.md](./references/03-remotion-editing-architecture.md) and start from the matching permanent template (`Style1BrightBlueTemplate.tsx` .. `Style5UpgradeCheckTemplate.tsx`):

1. **Canvas & Shopee `20:9` Safe Zone Lock:** `1080×1920 @ 30fps`, all critical elements strictly inside **`x = 135..915` (`SAFE_W = 780`, `SAFE_CX = 525`)** and **`y = 228..1118`**.
2. **Seamless No-Box Studio Stage:** Always put `mixBlendMode: "multiply"` on the outer transformed wrapper `div` + circular `AntiBleedShield` behind the product. Size portrait `3:4` studio PNG containers generously (`920–960 × 920–940`) and rely on the PNG's own photorealistic studio contact shadow.
3. **Strict Anti-AI-Pill Hygiene:** NEVER use generic Tailwind/SaaS rounded pill chips (`borderRadius: 999`, border, `✓` circle), NEVER add top story progress bars (Style 3), NEVER add `✕` or red slash lines or green progress bars (Style 5), NEVER write `"Stop scroll"` (Style 4), NEVER render mid-video bottom HUD bars in Scenes 1–3, and NEVER use promo/warranty/SKU spam.
4. **Decoupled Cadence & Early Bottom-Left CTA (`↙`):** Fast product cuts every `1.8–2.6s` underneath calm `3.5–5.0s` headlines, closing with a single-line orange Click-Curiosity CTA (`top: 996`, held `~4.5–5.8s`) with animated **`↙`** arrow aimed at Shopee Video's real bottom-left basket.

---

### Phase 5 — Visual Keyframe QC, BT.709 + Loudness Render & Delivery

Follow [references/05-rendering-bt709-and-delivery.md](./references/05-rendering-bt709-and-delivery.md):

1. **Typecheck & Visual Inspection (MANDATORY):** Run `npx tsc --noEmit`, extract 6–8 keyframes covering every scene + beat swap, and inspect every frame visually for zero bleed, zero gray boxes, zero clipping, zero AI-pill clutter, and exact safe-zone alignment.
2. **Render MP4 (`scripts/render-bt709.mjs`) OR Package Slim RenderKit ZIP (`scripts/package-renderkit.mjs`):**
   - `render-bt709.mjs` uses safe relative `"out/_raw_bt709.mp4"` (Windows path-space safe!), runs default `Concurrency 1x`, locks BT.709 `yuv420p` (`tv` + VUI metadata), and polishes loudness (`-af "volume=3.0dB,alimiter=limit=0.92"` → `~-14.5 dB` mean volume).
   - Verify rendered MP4 via `ffprobe` + `volumedetect`.
3. **Google Drive Upload (when requested):** Upload/replace ZIP or MP4 into **`Affiliate Not Render`** and report file links + specs concisely.
