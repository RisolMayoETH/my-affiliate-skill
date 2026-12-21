# 01 — Permanent Rules, 5-Style Roster, Anti-AI-Pill Taste, Safe Zones & 10 Blue Palette

Every agent using `my-affiliate-skill` MUST treat these rules as hard acceptance gates. Violating any rule below requires an immediate fix before delivery.

---

## Hard "MUST" vs "NEVER" Checklist

| Area | MUST DO | NEVER DO |
|---|---|---|
| **Photo Prompts (PRIMARY)** | Generate **6–8 individual Muse Single-Shot HD prompts (`1 image = 1 full uncropped HD angle`, vertical `3:4`)** on **seamless uniform solid Sky Blue (`#87CEEB`) studio cyclorama** with **20% empty sky-blue margin on all 4 sides**, color-neutral front softbox lighting (zero blue tint on white/cream surfaces), and strict **1:1 fidelity**. Use **Shot 1 (Clean Hero Anchor)** as reference for Shots 2–8 in Muse! *(Only use 2×2 grids when explicitly asked.)* | Never cram 4 angles into a low-res grid when Muse single-shot HD is preferred; never prompt rooms, wooden tables, marble counters, dark vignettes, gradients, text, logos, or watermarks. |
| **Product Framing** | Show the **100% complete, full, uncropped product** in every shot. Highlight details via Remotion digital `detailZoom`. | Never prompt `"macro close-up"`, `"extreme close-up"`, `"zoomed-in detail"`, or any angle that clips the product at the image edge. |
| **Layout Style (NO BOXES)** | **Full Sky-Blue Gradient 5-Style Studio Architecture** + **Sky-Blue `#87CEEB` Muse HD photos with outer-12% cosine edge feathering (`prep-single-shots.mjs`)** + real Muse studio contact shadow (**ZERO white spotlight circle, ZERO `mixBlendMode: "multiply"`, ZERO CSS rectangular drop-shadow**) + generous `920–960 × 920–940` portrait `3:4` container. | Never place products inside rectangular boxes, polaroid frames, rounded card borders, or drop-shadow photo containers ("tidak suka desain kotak"), and never put a white circular spotlight behind products. |
| **Anti-AI-Pill Visual Taste** | Use authentic human motion design: **Editorial Jet-Black Ink Redaction + Gold Hairlines** (Style 2), **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows/Squiggles** (Style 3), **Proportional `Bricolage Grotesque 800` + Tilted `KineticTape`** (Style 4), **Cobalt `#1D4ED8` Active-Focus Architectural Split Columns + Blur-Lift Reveal** (Style 5). *(Style 1's bold solid typographic highlight tag `PopPill` is permitted — it is NOT a bordered white SaaS chip.)* | **NEVER** use generic Tailwind/SaaS rounded white pill chips (`borderRadius: 999`, thin border, `✓` circle icon), fake top story progress bars (Style 3), generic green benchmark/progress bars (Style 5), `✕` icons + red slash overlays (Style 5), `"Stop scroll"` filler text (Style 4), or stretched/weird fonts like `Syne`. |
| **Duration & Pacing (Adaptive)** | **3 Adaptive Pacing Tiers** ([07-audience-storytelling-and-pacing.md](./07-audience-storytelling-and-pacing.md)): Tier A **`14–18s`** (simple/visual, 3–4 beats), Tier B **`19–26s`** (core practical, 4 beats), Tier C **`26–35s`** (multi-feature/objection-heavy, 4–5 beats). **Decoupled Cadence:** Switch **product angle every `1.8–2.6s`** while holding **top headlines calmly for `3.5–5.0s`**. | Never leave 1 angle static >4s, never pad a simple product with filler just to hit a longer runtime, and **never swap top headlines every 2s**. |
| **Truthfulness & Evidence Lock** | Ground **100%** of claims, specs, materials, variants, prices, and social proof in supplied screenshots/data or clearly visible evidence. | **NEVER** fabricate personal usage stories (*"aku udah pakai 6 bulan"*), fake follower comments, fake testimonials, fake scarcity/urgency, unverified durability claims, or unseen specs/discounts. |
| **Gate 0 — Script QA (Pre-VO)** | Score every script on the **10-Category Rubric** ([08-creative-variation-and-script-qa.md](./08-creative-variation-and-script-qa.md)) before generating VO/TSX: **Total ≥ 80/100**, **Credibility ≥ 9/10**, **Floor ≥ 7/10**. Revise if failing. | Never skip QA, never award high scores just for matching template format, and never predict numeric CTR%/CVR% without real performance data. |
| **On-Screen Copy** | Clean, proportional typography + curiosity-safe ambient copy (`INTIP DI BAWAH`, `CEK DI KERANJANG`). | Never add tiny clutter (`NO. 01`, SKU/model codes like `iMFG-SCC`, `10RB+ TERJUAL`), hard-sell marquees (`LANGSUNG CHECKOUT`), or promo spam (`Diskon 60%`, `Mall ORI`, `Garansi`, `Flash Sale`, `Star+ Seller`). |
| **Bottom Space** | Keep the area underneath the product **100% clean & empty in Scenes 1–3**; only show the single-line closing CTA in Scene 4. | Never render mid-video bottom caption bars, dark HUD strips, or spec bars below the product in Scenes 1–3. |
| **Closing CTA & Platform Fit** | **10-Strategy Intelligent CTA Engine** ([06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md)) matched to product, narrative, buyer stage & platform: **Shopee Video** (`keranjang bawah`, animated `↙` bottom-left arrow, **`4.5–5.8s`** hold) vs **TikTok Shop** (`keranjang kuning`, softer non-spammy cue, **`4.0–5.2s`** hold). | Never use hard-sell push (`Beli sekarang`, `Langsung checkout`), repeat the exact same CTA across consecutive videos, show CTA for only 2s, or invent prices/stock/discounts. |
| **Copywriting & VO** | **Natural Indonesian Storytelling** (7 Narrative Structures + Adaptive VO Profiles in [04](./04-copywriting-voiceover-audio.md) & [07](./07-audience-storytelling-and-pacing.md)) via ElevenLabs **Mona** or free neural fallback **`edge-tts` (`id-ID-GadisNeural`)**. | Never write catalog spec dumps, cliché openers (`"Jujur, nyesel baru tahu..."`), or flat/robotic monotonic TTS. |
| **Format, Color & Loudness** | **9:16 Native Vertical ONLY (`1080×1920`, `30fps`)**, Shopee `20:9` Safe Zone, **Broadcast BT.709 `yuv420p` VUI color lock** + **`+3dB` broadcast limiter (`~-14.5 dB` mean volume)**. | Never export 16:9 letterboxed affiliate videos, uncalibrated Rec.601 MP4s, or quiet (`< -18 dB`) audio mixes. |

---

## Shopee Video `20:9` Safe Zone Specification (`1080×1920`)

Shopee Video mobile feeds crop the outer left/right margins on narrow `20:9` screens and overlay heavy UI chrome (top header tabs, right-side like/comment/share buttons, bottom product anchor card, caption & username).

Keep **100% of critical headlines, callouts, hero product focus, specs, and the CTA button** inside this exact box:

```ts
export const CANVAS_W = 1080;
export const CANVAS_H = 1920;
export const SAFE_L = 135;          // Left boundary: x = 135px
export const SAFE_W = 780;          // Safe width: 780px (right boundary: x = 915px)
export const SAFE_CX = 525;         // Horizontal center of safe zone (135 + 780/2)
export const SAFE_TOP = 218;        // Unified top safe boundary: y = 218..228px (decorative marks allowed >= 200)
export const SAFE_BOTTOM = 1118;    // Bottom-most CTA bottom edge: y <= 1118px
```

### Vertical Band Map (Inside Safe Zone)
- `y = 218..395`: Top Headlines, Editorial Callout Labels, Highlighter Marker Notes, Active Split Feature Strips, or Redacted `Rp ??.???` Header.
- `y = 240..1120` (Visual Product Body centered around `y = 430..960`): Central Hero Product Stage directly on the `#87CEEB`-harmonized Full Sky-Blue Gradient (outer-12% feathered Sky-Blue Muse HD PNG wrapper sized generously at `width: 920..960`, `height: 920..940`, `top: 224..268` with `objectFit: "contain"`, real natural studio contact shadow, zero white glow circle).
- `y = 996..1105`: **Scene 4 ONLY** — Closing CTA Button (`top: 996`, height `~90px` → ends cleanly around `y = 1086`, well above `1118`). Keep this band **100% empty** in Scenes 1–3!
- `y = 1118..1920`: Intentionally clear of critical text/CTA so Shopee's bottom product anchor card, caption, and buttons never cover any text.

---

## Style 1 — 10 Bright Blue Studio Palette (Complete Pre-Calculated Tokens)

Cycle sequentially from **#1 to #10** whenever producing **Style 1 (`Bright Blue Dynamic Studio`)** videos. After #10, restart from #1.

| # | Name | `blue` (Outer) | `blueMid` (24%/76%) | `blueCenter` (50%) | `accent` (Highlight/Pill) | `marqueeRgba` | `haloOuter` | `hlBg` (Marker Bar) |
|---|---|---|---|---|---|---|---|---|
| **1** | **Sky Blue** | `#5BB8F0` | `#87CEEB` | `#93D4F2` | `#0369A1` | `rgba(3,105,161,0.10)` | `rgba(3,105,161,0.38)` | `rgba(91,184,240,0.45)` |
| **2** | **Baby Blue** | `#69BFF0` | `#89CFF0` | `#D1ECFA` | `#0284C7` | `rgba(2,132,199,0.10)` | `rgba(2,132,199,0.38)` | `rgba(105,191,240,0.45)` |
| **3** | **Powder Blue** | `#7CBCEB` | `#B0D9F5` | `#DEF0FC` | `#1D4ED8` | `rgba(29,78,216,0.09)` | `rgba(29,78,216,0.36)` | `rgba(124,188,235,0.48)` |
| **4** | **Cornflower Blue** | `#4E86EB` | `#6495ED` | `#C7DBFA` | `#1E40AF` | `rgba(30,64,175,0.10)` | `rgba(30,64,175,0.38)` | `rgba(100,149,237,0.42)` |
| **5** | **Light Azure** | `#4EB6F6` | `#74C7F8` | `#CBEBFF` | `#0369A1` | `rgba(3,105,161,0.10)` | `rgba(3,105,161,0.38)` | `rgba(78,182,246,0.45)` |
| **6** | **Pastel Blue** | `#78A9DA` | `#A7C7E7` | `#D9E8F6` | `#1E3A8A` | `rgba(30,58,138,0.10)` | `rgba(30,58,138,0.36)` | `rgba(120,169,218,0.46)` |
| **7** | **Ice Blue** | `#7CCCEB` | `#B8E3F5` | `#E0F4FC` | `#0E7490` | `rgba(14,116,144,0.10)` | `rgba(14,116,144,0.36)` | `rgba(124,204,235,0.46)` |
| **8** | **Soft Blue** | `#6EB4E4` | `#9CCBEB` | `#D5EBF8` | `#0F4C81` | `rgba(15,76,129,0.10)` | `rgba(15,76,129,0.38)` | `rgba(110,180,228,0.45)` |
| **9** | **Cerulean** | `#3B9CCF` | `#4FAEDB` | `#BFE4F6` | `#0C4A6E` | `rgba(12,74,110,0.10)` | `rgba(12,74,110,0.40)` | `rgba(79,174,219,0.44)` |
| **10** | **Periwinkle Blue** | `#7C9EF0` | `#A5BDF5` | `#DBE5FD` | `#3730A3` | `rgba(55,48,163,0.10)` | `rgba(55,48,163,0.36)` | `rgba(124,158,240,0.46)` |
