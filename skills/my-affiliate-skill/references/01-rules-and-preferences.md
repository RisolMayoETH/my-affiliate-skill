# 01 — Permanent Rules, 6-Style Roster, Anti-AI-Pill Taste, Safe Zones & Adaptive Palette

> **2.0.0-rc.3** — For new briefs, follow references 15 and 16 in the skill. Use one complete video by default. The selected palette overrides legacy color examples, including CTA colors. Product color, key screen and swatches remain unchanged.

> **v2 scope.** Studio photo instructions use green as the default. For green products substitute magenta #FF00FF throughout the prompt and processing steps. For conflicting colors use a reviewed matte. Presets 7–10 use independent media layouts. In A/B mode change only the declared variable.

Every agent using `my-affiliate-skill` MUST treat these rules as hard acceptance gates. Violating any rule below requires an immediate fix before delivery.

---

## Hard "MUST" vs "NEVER" Checklist

| Area | MUST DO | NEVER DO |
|---|---|---|
| **Photo Prompts (PRIMARY)** | Generate **6–8 individual Muse Single-Shot HD prompts (`1 image = 1 clear HD shot = 1 full uncropped HD angle`, vertical `3:4`)** on a **solid flat chroma-key green background** (uniform, no gradient/vignette) with **20% empty green margin on all 4 sides**, color-neutral front softbox lighting (zero green tint/color cast on white/cream surfaces), the product's **own soft subtle contact shadow directly beneath it**, the mandatory **PRODUCT QUALITY CONTROL** block (below) verbatim in every prompt, and strict **1:1 fidelity**. Inspect each shot before render; regenerate any that drifts from the real product. Use **Shot 1 (Clean Hero Anchor)** as reference for Shots 2–8 in Muse! *(Only use 2×2 grids when explicitly asked.)* | Never cram 4 angles into a low-res grid when Muse single-shot HD is preferred; never prompt rooms, wooden tables, marble counters, dark vignettes, gradient backgrounds, text, logos, or watermarks; never generate on a blue/white background for new production. |
| **Product Framing** | Show the **100% complete, full, uncropped product** in every shot. Highlight details via Remotion digital `detailZoom`. | Never prompt `"macro close-up"`, `"extreme close-up"`, `"zoomed-in detail"`, or any angle that clips the product at the image edge. |
| **Layout Style (NO BOXES)** | **Selected palette for Styles 1–6** + **green-chroma-key transparent cutout PNGs (`python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` — built-in shadow preserved semi-transparent/natural, despill, no green fringe)** + **NO template `drop-shadow`** (the image's own shadow is the only shadow; **ZERO white spotlight circle, ZERO moving box, ZERO `mixBlendMode: "multiply"`**) + generous `920–960 × 920–940` portrait `3:4` container, product enlarged **+30% in Style 2–5** (Style 1 original size). | Never place products inside rectangular boxes, polaroid frames, rounded card borders, or opaque moving rectangles, never add a template `drop-shadow` on top of the built-in shadow, never skip the chroma-key cutout, and never use deprecated `prep-single-shots.mjs`. |
| **Anti-AI-Pill Visual Taste** | Use authentic human motion design: **Editorial Jet-Black Ink Redaction + Gold Hairlines** (Style 2), **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows/Squiggles** (Style 3), **Proportional `Bricolage Grotesque 800` + Tilted `KineticTape`** (Style 4), **Cobalt `#1D4ED8` Active-Focus Architectural Split Columns + Blur-Lift Reveal** (Style 5). *(Style 1's bold solid typographic highlight tag `PopPill` is permitted — it is NOT a bordered white SaaS chip.)* | **NEVER** use generic Tailwind/SaaS rounded white pill chips (`borderRadius: 999`, thin border, `✓` circle icon), fake top story progress bars (Style 3), generic green benchmark/progress bars (Style 5), `✕` icons + red slash overlays (Style 5), `"Stop scroll"` filler text (Style 4), or stretched/weird fonts like `Syne`. |
| **Duration & Pacing (Adaptive)** | **3 Adaptive Pacing Tiers** ([07-audience-storytelling-and-pacing.md](./07-audience-storytelling-and-pacing.md)): Tier A **`14–18s`** (simple/visual, 3–4 beats), Tier B **`19–26s`** (core practical, 4 beats), Tier C **`26–35s`** (multi-feature/objection-heavy, 4–5 beats). **Decoupled Cadence:** Switch **product angle every `1.8–2.6s`** while holding **top headlines calmly for `3.5–5.0s`**. | Never leave 1 angle static >4s, never pad a simple product with filler just to hit a longer runtime, and **never swap top headlines every 2s**. |
| **Truthfulness & Evidence Lock** | Ground **100%** of claims, specs, materials, variants, prices, and social proof in supplied screenshots/data or clearly visible evidence. | **NEVER** fabricate personal usage stories (*"aku udah pakai 6 bulan"*), fake follower comments, fake testimonials, fake scarcity/urgency, unverified durability claims, or unseen specs/discounts. |
| **Gate 0 — Script QA (Pre-VO)** | Score every script on the **10-Category Rubric** ([08-creative-variation-and-script-qa.md](./08-creative-variation-and-script-qa.md)) before generating VO/TSX: **Total ≥ 80/100**, **Credibility ≥ 9/10**, **Floor ≥ 7/10**. Revise if failing. | Never skip QA, never award high scores just for matching template format, and never predict numeric CTR%/CVR% without real performance data. |
| **On-Screen Copy** | Clean, proportional typography + curiosity-safe ambient copy (`INTIP DI BAWAH`, `CEK DI KERANJANG`). | Never add tiny clutter (`NO. 01`, SKU/model codes like `iMFG-SCC`, `10RB+ TERJUAL`), hard-sell marquees (`LANGSUNG CHECKOUT`), or promo spam (`Diskon 60%`, `Mall ORI`, `Garansi`, `Flash Sale`, `Star+ Seller`). |
| **Bottom Space** | Keep the area underneath the product **100% clean & empty in Scenes 1–3**; only show the single-line closing CTA in Scene 4. | Never render mid-video bottom caption bars, dark HUD strips, or spec bars below the product in Scenes 1–3. |
| **Under-Product QC, Sizing & Labels** | **Zoom into the area under the product in every shot/scene:** no black marks/patches, soft natural built-in shadow, clean edges, no green fringe. Product **+30% in Style 2–5** (Style 1 original size), never covering on-screen text; annotation labels only in empty space. | Never ship black smudges under the product, a doubled (built-in + template) shadow, text hidden behind the enlarged product, or labels placed over the product. |
| **Closing CTA & Platform Fit** | **10-Strategy Intelligent CTA Engine** ([06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md)) matched to product, narrative, buyer stage & platform: **Shopee Video** (`keranjang bawah`, animated `↙` bottom-left arrow, **`4.5–5.8s`** hold) vs **TikTok Shop** (`keranjang kuning`, softer non-spammy cue, **`4.0–5.2s`** hold). | Never use hard-sell push (`Beli sekarang`, `Langsung checkout`), repeat the exact same CTA across consecutive videos, show CTA for only 2s, or invent prices/stock/discounts. |
| **Copywriting & VO** | **Natural Indonesian Storytelling** (7 Narrative Structures + Adaptive VO Profiles in [04](./04-copywriting-voiceover-audio.md) & [07](./07-audience-storytelling-and-pacing.md)) via ElevenLabs **Mona** or free neural fallback **`edge-tts` (`id-ID-GadisNeural`)**. | Never write catalog spec dumps, cliché openers (`"Jujur, nyesel baru tahu..."`), or flat/robotic monotonic TTS. |
| **Format and audio** | 1080×1920, 30fps, BT.709 limited range, H.264 yuv420p, AAC. Verify peak and review loudness. | Never deliver clipped speech or unverified colors. |

---

## Shopee Video `20:9` Safe Zone Specification (`1080×1920`)

Shopee Video mobile feeds crop the outer left/right margins on narrow `20:9` screens and overlay heavy UI chrome (top header tabs, right-side like/comment/share buttons, bottom product anchor card, caption & username).

Use this conservative reference box for critical headlines, callouts, hero product focus, specs and CTA in Styles 2–6 and for Style 1 when its offset is reset to zero:

```ts
export const CANVAS_W = 1080;
export const CANVAS_H = 1920;
export const SAFE_L = 135;          // Left boundary: x = 135px
export const SAFE_W = 780;          // Safe width: 780px (right boundary: x = 915px)
export const SAFE_CX = 525;         // Horizontal center of safe zone (135 + 780/2)
export const SAFE_TOP = 218;        // Unified top safe boundary: y = 218..228px (decorative marks allowed >= 200)
export const SAFE_BOTTOM = 1118;    // Bottom-most CTA bottom edge: y <= 1118px
```

### Vertical Band Map (Unshifted Local Coordinates)
- `y = 218..395`: Top Headlines, Editorial Callout Labels, Highlighter Marker Notes, Active Split Feature Strips, or Redacted `Rp ??.???` Header.
- `y = 240..1120` (Visual Product Body centered around `y = 430..960`): Central Hero Product Stage directly on the **selected solid backdrop** (green-chroma-key transparent cutout PNG with preserved built-in shadow, wrapper sized generously at `width: 920..960`, `height: 920..940`, `top: 224..268` with `objectFit: "contain"`, **no template `drop-shadow`**, zero white glow circle, zero moving box; product +30% in Style 2–5, Style 1 original size).
- `y = 996..1105`: **Scene 4 ONLY** — Closing CTA Button (`top: 996`, height `~90px` → ends cleanly around `y = 1086`, well above `1118`). Keep this band **100% empty** in Scenes 1–3!
- `y = 1118..1920`: Keep clear of critical content in the unshifted layout to reduce interference from mobile UI.

**Style 1 exception — default lower layout:** `STYLE1_OFFSET_Y = 192` (10% of the 1920px canvas). Shift the complete visual stage together (headline, product, marquee, halo, optional second proof and CTA), without scaling the product or altering timing. The CTA local top 996 becomes y=1188. This extends beyond the conservative vertical safe zone above; it is a layout preference, not a verified platform-safe area. Check the actual Shopee/TikTok mobile preview. If UI obscures critical content, reduce the offset or set it to 0 in the copied Style 1 template before rendering. Styles 2–6 and media presets remain unchanged. Horizontal safety and clean-bottom rules still apply.

---

## Mandatory PRODUCT QUALITY CONTROL Prompt Block (verbatim in EVERY generation prompt)

```text
PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
```

## Video Backdrop — Selected solid color (Styles 1–6)

- Use the selected palette consistently across studio scenes. No gradients or cycling the background between shots.
- Product photos are generated on **solid flat chroma-key green** and cut out with `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` (transparent PNG per input image, same stem, .png extension; only the green is removed, the built-in shadow stays semi-transparent and natural, despill, no green fringe).
- Templates carry **no `drop-shadow`** — do not re-add one; a template shadow stacked on the built-in shadow creates the black smudge under the product that QC must reject.

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.
