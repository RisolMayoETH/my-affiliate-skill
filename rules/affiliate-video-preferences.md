# Affiliate Video Production Preferences (Permanent Rules)

Follow these permanent rules strictly for EVERY Shopee Video / TikTok Affiliate script and video project in this workspace:

## 1. Screenshot-to-Prompt Photo Workflow — Muse Single-Shot HD (PRIMARY)
- **PRIMARY MODE = Muse Single-Shot HD (`1 image = 1 full uncropped HD product angle`):**
  - Provide **6 to 8 individual Single-Shot HD prompts** (`Shot 1..Shot 8`, vertical **`3:4`**) with **Shot 1 (Clean Hero Anchor)** reused as master reference for Shots 2–8 for 99% 1:1 fidelity.
  - Process with `scripts/prep-single-shots.mjs`. *(Use 2×2 grid prompts + `scripts/slice-2x2-grid.mjs` only when explicitly requested.)*
- **Seamless Sky-Blue `#87CEEB` Studio Background & Full Uncropped Framing:** Every Muse prompt MUST specify a seamless uniform solid **Sky Blue (`#87CEEB`)** cyclorama (zero vignette, zero rooms/tables/text/props/hands), **color-neutral front softbox lighting** (so white/cream/metallic products keep true colors with ZERO blue tint), subtle natural contact shadow underneath only, and **20% empty sky-blue margin on all 4 sides** — NEVER prompt `"macro close-up"` or cropped edges (use Remotion `detailZoom` instead).

## 2. 5 Permanent Studio Video Styles (`#87CEEB`-Harmonized Sky-Blue Gradients)
One product can be produced in up to **5 visually distinct Sky-Blue gradient styles** (Muse photos on `#87CEEB`; `scripts/prep-single-shots.mjs` applies an automatic **outer-12% cosine edge feather** inside the 20% margin so photos melt seamlessly into Remotion with **ZERO white spotlight circle, ZERO `mixBlendMode: "multiply"`, ZERO CSS rectangular drop-shadow**, safe zone locked, BT.709):
1. **Style 1 — Bright Sky Studio (`Style1BrightBlueTemplate.tsx` / `AffiliateAdTemplate.tsx`):** Full 10-Blue cycling Sky-Blue gradient (`#5BB8F0 → #87CEEB → #93D4F2`), `Anton + Plus Jakarta Sans`, opposing `KineticMarquee`, rotating `StudioHalo`, diagonal `SlashWipe`, 4-angle flash hook.
2. **Style 2 — Editorial Sky & Gold (`Style2EditorialMinimalistTemplate.tsx`):** Full Horizon/Sky gradient (`#6BB7E8 → #87CEEB → #96D6F4`), `Plus Jakarta Sans + Instrument Serif Italic`, Curved SVG Callout Pointers, Jet-Black + Gold `EditorialShutter`, Redacted Ink `Rp ??.???` + Gold Hairline.
3. **Style 3 — POV Organik Breeze Sky (`Style3PovOrganicStoryTemplate.tsx`):** Full Breeze/Aqua Sky gradient (`#6FC0EB → #87CEEB → #98D9F4`), Deep Teal + Warm Butter marker, **NO top progress bar**, truthful question sticker (NO fake follower comments!), Mobile Gallery Swipe, `Outfit + Caveat`, Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows/Squiggles.
4. **Style 4 — Kinetic Pop Sky Waves (`Style4KineticPopTemplate.tsx`):** Pure monochromatic Sky-Blue gradient (`#6ABFF0 → #87CEEB → #96D6F4`) framed by matching Sky-Blue SVG waves (`#3EA3E8 / #5BB8F0` — **ZERO clashing mint or peach waves**), `Bricolage Grotesque 800`, **NO `"Stop scroll"` filler**, sharp tilted `01 / 02 / 03` `KineticTape`, Whip-Pan cuts, hopping variant underline.
5. **Style 5 — Upgrade Check Cobalt Sky (`Style5UpgradeCheckTemplate.tsx`):** Full Glacier/Sky gradient (`#63AEE6 → #87CEEB → #94D4F2`), `Space Grotesk + Plus Jakarta Sans`, Silky Blur-Lift Before→After Reveal (**ZERO `✕` & ZERO red slash**), Active-Focus Cobalt `#1D4ED8` Split Feature Columns (**ZERO green progress bars**), 360° inspect.

## 3. Creative Intelligence, Storytelling & Gate 0 QA
- **Audience Brief First:** Identify target audience, everyday friction, motivations, purchase objections, desired outcome, and basket-click reason before writing any script (`references/07`).
- **Truthfulness & Evidence Lock:** Ground **100%** of claims, specs, materials, variants, prices, and social proof in supplied product screenshots/facts. **NEVER** fabricate personal usage stories (*"aku udah pakai 6 bulan"*), fake comments/testimonials, fake scarcity/urgency, discounts, or unseen specs.
- **15-Family Hook Intelligence (`references/06`):** Select hooks from product characteristics — NEVER repeat the same hook family consecutively or default to cliché openers (*"Jujur, nyesel baru tahu..."*, *"Sekilas kelihatan kayak..."*, *"Banyak banget yang nanya..."*, *"Stop scroll"*).
- **7 Natural Indonesian Storytelling Structures (`references/07`):** Sound like a helpful, observant human — never a catalog, marketplace ad, or exaggerated influencer. Prioritize **practical benefits over raw specs**. Prefer punchy **`"Ga percaya?"`** over wordy `"Jangan percaya aku dulu"` / `"Nggak usah percaya aku dulu"`.
- **True Creative Variation (`references/08`):** Changing colors/fonts/animations alone is NOT uniqueness. Multiple videos for the same product must differ on **≥ 5 of the 8 Creative Axes** (hook angle, narrative structure, USP slice, emotional tone, VO delivery, sequencing, demo method, CTA strategy).
- **Mandatory Gate 0 Script QA (`references/08`):** Score every script across 10 categories (`/100`) BEFORE generating VO/TSX: **Total ≥ 80/100**, **Credibility ≥ 9/10** (hard gate), **every category ≥ 7/10**. Never predict numeric CTR%/CVR% without real performance data.

## 4. Visual Taste Rules — NO Boxes & NO AI-Template SaaS Pills
- **NO Boxed Photo Frames & NO White Circle:** Use outer-12% feathered Sky-Blue (`#87CEEB`) Muse HD PNGs (`prep-single-shots.mjs`) directly on Full Sky-Blue Gradient with real studio contact shadow (**NO `AntiBleedShield` white circle, NO `mixBlendMode: "multiply"`, NO CSS rectangular `drop-shadow`**), portrait `3:4` container `920–960 × 920–940`.
- **Anti-AI-Pill Rule:** NEVER use generic white bordered Tailwind/SaaS rounded pills (`borderRadius: 999`, thin border, `✓` circle icon), top story progress bars (Style 3), green progress bars or `✕`/red slash (Style 5), `"Stop scroll"` (Style 4), or stretched fonts like `Syne`. *(Style 1's solid typographic highlight tag `PopPill` is permitted.)*
- **No Clutter, Promo Spam, or Mid-Video Bottom Bars:** Zero SKU codes, zero fake promo/warranty/sold-count spam, zero hard-sell marquees (`LANGSUNG CHECKOUT`), and keep below the product **100% clean in Scenes 1–3**.

## 5. Adaptive Pacing, Platform-Matched CTA & Expressive VO
- **Adaptive Duration (`references/07`):** Match duration to complexity — **Tier A `14–18s`** (3–4 beats), **Tier B `19–26s`** (4 beats), **Tier C `26–35s`** (4–5 beats). Decoupled cadence: product cut every **`1.8–2.6s`**, headline held **`3.5–5.0s`**.
- **10-Strategy Intelligent CTA Engine (`references/06`):** Match CTA to product, narrative, buyer stage & platform (ZERO hard-sell `Beli sekarang` / `Checkout`):
  - **Shopee Video:** `keranjang bawah`, single-line orange CTA with bottom-left arrow (`↙`), held **`4.5–5.8s`**.
  - **TikTok Shop:** `keranjang kuning`, calm non-spammy wording without clickbait price promises, held **`4.0–5.2s`**.
- **Adaptive VO (`references/04`):** ElevenLabs **Mona** (`scripts/generate-vo.mjs`) primary + Edge-TTS **`id-ID-GadisNeural`** (`scripts/generate-vo-edge.py`) free neural fallback, tuned to the concept's delivery profile.

## 6. Technical & Delivery Standards
- Format: **9:16 Native Vertical ONLY (`1080×1920`, `30 fps`)**.
- **Unified Safe Zone:** Keep all critical text, callouts, product focus, and CTA inside **`x = 135..915` (`width: 780px`)** and **`y = 218..1118`** *(subtle decorative marks allowed `>= 200`)*.
- **Broadcast BT.709 & Loudness Lock:** `remotion.config.ts` (`png` + `bt709`) + `scripts/render-bt709.mjs` (`out/_raw_bt709.mp4`, `Concurrency 1x`, FFmpeg `yuv420p` `tv` + VUI + `+3dB` limiter → `~-14.5 dB` mean volume).
- Portable RenderKit ZIP (`scripts/package-renderkit.mjs`) & upload to Google Drive **`Affiliate Not Render`** when requested.

## 7. Style 1 — 10 Bright Blue Palette Tracker
1. Sky Blue `#87CEEB` · 2. Baby Blue `#89CFF0` · 3. Powder Blue `#B0D9F5` · 4. Cornflower Blue `#6495ED` · 5. Light Azure `#74C7F8` · 6. Pastel Blue `#A7C7E7` · 7. Ice Blue `#B8E3F5` · 8. Soft Blue `#9CCBEB` · 9. Cerulean `#4FAEDB` · 10. Periwinkle Blue `#A5BDF5` (cycle continuously 1→10).
