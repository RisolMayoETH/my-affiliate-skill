# Affiliate Video Production Preferences (Permanent Rules)

> **2.0.0-rc.4** — For new briefs, follow references 15 and 16 in the skill. Use one complete video by default. The selected palette overrides legacy color examples, including CTA colors. Product color, key screen and swatches remain unchanged.

> **v2 scope.** Studio photo instructions use green as the default. For green products substitute magenta #FF00FF throughout the prompt and processing steps. For conflicting colors use a reviewed matte. Presets 7–10 use independent media layouts. In A/B mode change only the declared variable.

Follow these permanent rules strictly for EVERY Shopee Video / TikTok Affiliate script and video project in this workspace:

## 1. Screenshot-to-Prompt Photo Workflow — Muse Single-Shot HD (PRIMARY)
- **PRIMARY MODE = Muse Single-Shot HD (`1 image = 1 full uncropped HD product angle`):**
  - Provide **6 to 8 individual Single-Shot HD prompts** (`Shot 1..Shot 8`, vertical **`3:4`**) with **Shot 1 (Clean Hero Anchor)** reused as master reference for Shots 2–8 for 99% 1:1 fidelity.
  - Process with `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` (removes only the solid green, preserves the built-in shadow semi-transparent and natural, despill, no green fringe; transparent PNG per input image, same stem, .png extension). `scripts/prep-single-shots.mjs` is **DEPRECATED** (old pipeline) — never use it for new production. *(Use 2×2 grid prompts + `scripts/slice-2x2-grid.mjs` only when explicitly requested, then chroma-key the slices.)*
- **Solid Chroma-Key Green Studio Background & Full Uncropped Framing:** Every Muse prompt MUST specify a **solid flat chroma-key green background** (uniform edge-to-edge, zero gradient/vignette, zero rooms/tables/text/props/hands), **color-neutral front softbox lighting** (so white/cream/metallic products keep true colors with ZERO green tint/color cast), the product's **own soft subtle realistic contact shadow directly beneath it (present in the image and preserved through cutout)**, and **20% empty green margin on all 4 sides** — NEVER prompt `"macro close-up"` or cropped edges (use Remotion `detailZoom` instead). Inspect every generated shot before render: if it drifts from the real product, regenerate — never force it.
- **Mandatory PRODUCT QUALITY CONTROL block (paste verbatim into EVERY generation prompt):**

  ```text
  PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
  ```

## 2. 6 Studio Video Styles (one selected palette per project)
The style and palette are drawn per video by `scripts/pick-look.mjs` (see `PANDUAN-AGENT.md`), including media presets 7–10 when eligible. Never default to blue. The six studio designs use a **selected solid backdrop, seamless in every scene (no gradient)** (Muse photos on solid chroma-key green; **MANDATORY:** run `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` so only the green becomes transparent while the built-in shadow stays semi-transparent and natural — **NO template `drop-shadow`, ZERO white spotlight circle, ZERO moving box on transitions, ZERO green fringe, ZERO `mixBlendMode: "multiply"`**, safe zone locked, BT.709):
1. **Style 1 — Bright Sky Studio (`Style1BrightBlueTemplate.tsx` / `AffiliateAdTemplate.tsx`):** Selected solid color, `Anton + Plus Jakarta Sans`, opposing `KineticMarquee`, rotating `StudioHalo`, diagonal `SlashWipe`, 4-angle flash hook. Default stage lower 10% (192px) without resizing; verify platform UI before delivery.
2. **Style 2 — Editorial Sky & Gold (`Style2EditorialMinimalistTemplate.tsx`):** Selected solid color, `Plus Jakarta Sans + Instrument Serif Italic`, Curved SVG Callout Pointers, Jet-Black + Gold `EditorialShutter`, Redacted Ink `Rp ??.???` + Gold Hairline.
3. **Style 3 — POV Organik Breeze Sky (`Style3PovOrganicStoryTemplate.tsx`):** Selected solid color, Deep Teal + Warm Butter marker, **NO top progress bar**, truthful question sticker (NO fake follower comments!), Mobile Gallery Swipe, `Outfit + Caveat`, Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows/Squiggles.
4. **Style 4 — Kinetic Pop Sky Waves (`Style4KineticPopTemplate.tsx`):** Selected solid color framed by decorative low-opacity SVG waves derived from the selected accent, `Bricolage Grotesque 800`, **NO `"Stop scroll"` filler**, sharp tilted `01 / 02 / 03` `KineticTape`, Whip-Pan cuts, hopping variant underline.
5. **Style 5 — Upgrade Check Cobalt Sky (`Style5UpgradeCheckTemplate.tsx`):** Selected solid color, `Space Grotesk + Plus Jakarta Sans`, Silky Blur-Lift Before→After Reveal (**ZERO `✕` & ZERO red slash**), Active-Focus Cobalt `#1D4ED8` Split Feature Columns (**ZERO green progress bars**), 360° inspect.
6. **Style 6 — Femme Chic / Boutique Lookbook (`Style6FemmeChicTemplate.tsx` — Dedicated Women Mode):** For **women-targeted products** (sepatu wanita, baju/blouse/dress/hijab, celana kulot/jeans/rok, tas wanita, beauty/skincare). Uses the selected palette, or 4 legacy solid boutique colors (`blush-rose #FADCE6`, `warm-cream #F5E9DC`, `lavender-mist #EAE2FB`, `sage-silk #E2F0E8`), `Instrument Serif + Plus Jakarta Sans`, hairline eyebrows, `SilkWipe`, diamond `OccasionStrip`, and minimal `SwatchDots` — **no template `drop-shadow`**, using the exact same `chroma-key-green-shadow.py` preserved-shadow PNGs (`references/09`).

## 3. Creative Intelligence, Storytelling & Gate 0 QA
- **Routing.** Use references 09, 15 and 16 for product evidence, the buyer decision and color. Aim at women by default while respecting the brief. Deliver one complete video unless more are requested. Mannequins have no head or face.
- **Audience Brief First:** Identify target audience, everyday friction, motivations, purchase objections, desired outcome, and basket-click reason before writing any script (`references/07`).
- **Truthfulness & Evidence Lock:** Ground **100%** of claims, specs, materials, variants, prices, and social proof in supplied product screenshots/facts. **NEVER** fabricate personal usage stories (*"aku udah pakai 6 bulan"*), fake comments/testimonials, fake scarcity/urgency, discounts, or unseen specs.
- **15-Family Hook Intelligence (`references/06`):** Select hooks from product characteristics — NEVER repeat the same hook family consecutively or default to cliché openers (*"Jujur, nyesel baru tahu..."*, *"Sekilas kelihatan kayak..."*, *"Banyak banget yang nanya..."*, *"Stop scroll"*).
- **7 Natural Indonesian Storytelling Structures (`references/07`):** Sound like a helpful, observant human — never a catalog, marketplace ad, or exaggerated influencer. Prioritize **practical benefits over raw specs**. Prefer punchy **`"Ga percaya?"`** over wordy `"Jangan percaya aku dulu"` / `"Nggak usah percaya aku dulu"`.
- **True Creative Variation (`references/08`):** Changing colors/fonts/animations alone is NOT uniqueness. Exploration videos for the same product must differ on **≥ 5 of the 8 Creative Axes** (hook angle, narrative structure, USP slice, emotional tone, VO delivery, sequencing, demo method, CTA strategy).
- **Mandatory Gate 0 Script QA (`references/08`):** Score every script across 10 categories (`/100`) BEFORE generating VO/TSX: **Total ≥ 80/100**, **Credibility ≥ 9/10** (hard gate), **every category ≥ 7/10**. Never predict numeric CTR%/CVR% without real performance data.

## 4. Visual Taste Rules — NO Boxes & NO AI-Template SaaS Pills
- **NO Boxed Photo Frames, NO White Circle & NO Moving Box:** Use green-chroma-key transparent cutout PNGs (`scripts/chroma-key-green-shadow.py`, built-in shadow preserved) directly on the **selected solid backdrop** with **NO template `drop-shadow`** — the image's own shadow is the only shadow (**NO `AntiBleedShield` white circle, NO opaque moving rectangle, NO green fringe, NO `mixBlendMode: "multiply"`**), approved per-style framing described in reference 17. The product must never cover on-screen text, and annotation labels go only in empty space, never over the product.
- **Anti-AI-Pill Rule:** NEVER use generic white bordered Tailwind/SaaS rounded pills (`borderRadius: 999`, thin border, `✓` circle icon), top story progress bars (Style 3), green progress bars or `✕`/red slash (Style 5), `"Stop scroll"` (Style 4), or stretched fonts like `Syne`. *(Style 1's solid typographic highlight tag `PopPill` is permitted.)*
- **No Clutter, Promo Spam, or Mid-Video Bottom Bars:** Zero SKU codes, zero fake promo/warranty/sold-count spam, zero hard-sell marquees (`LANGSUNG CHECKOUT`), and keep below the product **100% clean in Scenes 1–3**.

## 5. Adaptive Pacing, Platform-Matched CTA & Expressive VO
- **Adaptive Duration (`references/07`):** Match duration to complexity — **Tier A `14–18s`** (3–4 beats), **Tier B `19–26s`** (4 beats), **Tier C `26–35s`** (4–5 beats). Decoupled cadence: product cut every **`1.8–2.6s`**, headline held **`3.5–5.0s`**.
- **10-Strategy Intelligent CTA Engine (`references/06`):** Match CTA to product, narrative, buyer stage & platform (ZERO hard-sell `Beli sekarang` / `Checkout`):
  - **Shopee Video:** `keranjang bawah`, single-line palette-matched CTA with bottom-left arrow (`↙`), held **`4.5–5.8s`**.
  - **TikTok Shop:** `keranjang kuning`, calm non-spammy wording without clickbait price promises, held **`4.0–5.2s`**.
- **Adaptive VO (`references/04`):** ElevenLabs **Mona** (`scripts/generate-vo.mjs`) primary + Edge-TTS **`id-ID-GadisNeural`** (`scripts/generate-vo-edge.py`) free neural fallback, tuned to the concept's delivery profile.

## 6. Technical & Delivery Standards
- Format: **9:16 Native Vertical ONLY (`1080×1920`, `30 fps`)**.
- **Safe Zone:** Keep critical content inside **`x = 135..915`** and the conservative unshifted **`y = 218..1118`**. Style 1 stays at +192px; Styles 2–6 foreground +192px; Styles 7–10 use the approved per-style offsets and sizes in reference 17. Studio CTA starts at y=1188, media CTA at y=1192. These are design defaults, not verified app safe zones. Check live mobile UI and adapt offsets or framing if obscured.
- **Rendering.** Use the generated project commands in RUNBOOK.md and verify metadata, duration, audio and final frames.
- Portable RenderKit ZIP (`scripts/package-renderkit.mjs`) & upload to Google Drive **`Affiliate Not Render`** when requested.

## 7. Video Backdrop — Selected solid color (Styles 1–6)
- Use the selected palette consistently across studio scenes. No gradients or cycling the background between shots.
- Templates carry **no `drop-shadow`**; the only shadow under the product is the built-in shadow preserved from the green-screen generation.

## 8. Mandatory Visual QC Before Delivery
- **Zoom into the area under the product in every shot and every scene:** no black marks/patches or dark artifacts, soft natural built-in shadow (not excessive, product not floating), clean flawless edges, no green fringe.
- Approved product sizing in reference 17, never covering on-screen text; annotation labels only in empty space, never over the product; bottom area clean in Scenes 1–3; no photo boxes/frames and no AI-style pills/chips.
- If a generated shot drifts from the real product or fails the under-product check, regenerate it — never force it into render.

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.
