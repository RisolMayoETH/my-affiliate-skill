# 03 — Remotion 6-Style Editing & Anti-AI-Pill Motion Architecture

> **2.0.0-rc.4** — For new briefs, follow references 15 and 16 in the skill. Use one complete video by default. The selected palette overrides legacy color examples, including CTA colors. Product color, key screen and swatches remain unchanged.

This manual documents the **6 Remotion studio styles (`Style 1..6`)** for producing high-converting, box-free, anti-AI-pill **9:16 vertical Shopee & TikTok Affiliate videos (`1080×1920 @ 30fps`)**.

---

## 1. Studio design rules (select a palette for Styles 1–6)

1. **Selected Solid Stage, Seamless in Every Scene (NO Gradient, NO Boxed Frames, NO White Circle):**
   - Use one selected solid background for all studio beats. **Muse Single-Shot HD photos are generated on solid flat chroma-key green** and cut out before compositing, so there is **zero white spotlight circle** and **zero rectangular box seam**.
2. **Green Chroma-Key Transparent Cutout PNGs, Built-In Shadow Only (NO Template `drop-shadow`, NO `mixBlendMode: "multiply"`, NO Moving Box):**
   - Process Muse green-background renders through `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` (**mandatory!** — removes **only the solid green**, preserves the product's built-in contact shadow semi-transparent and natural, despills, leaves **no green fringe**; transparent PNG per input image, same stem, .png extension). Render directly as `<Img>` with **no CSS `filter: drop-shadow(...)`** — the shadow baked into the PNG is the only shadow; stacking a template shadow on it creates a black smudge under the product. **Zero moving box during transitions, zero white spotlight circle.**
3. **Generous Portrait `3:4` Studio Container Scale + Built-In Shadow Only:**
   - Portrait `3:4` Muse HD PNGs (`~1080×1446`) carry clean 20% transparent margin around the product (never crop the preserved shadow off). Use the per-style wrapper geometry and vertical shift in [17](17-approved-layouts.md) with `objectFit: "contain"` so the product looks bold without covering on-screen text; annotation labels go only in empty space, never over the product. Rely on the photorealistic contact shadow already inside the studio PNG (**NEVER** draw a disconnected fake gray oval/strip underneath, and never add a template `drop-shadow`!).
4. **Strict Anti-AI-Pill Taste Rule:**
   - **FORBIDDEN:** Generic Tailwind/SaaS rounded white pill chips (`borderRadius: 999`, thin border, soft shadow, `✓` circle icons), fake top story progress bars, generic green benchmark/progress bars, red `✕` + diagonal slash overlays in Style 5, `"Stop scroll"` filler text, and wide stretched fonts like `Syne`.
5. **Shopee `20:9` Safe Zone (`x = 135..915`, unshifted `y = 218..1118`) & Clean Bottom Stage:**
   - **NEVER** put any bottom caption/HUD bar underneath the product during Scenes 1–3.
   - Only the last scene displays the single-line palette-matched Click-Curiosity CTA at local `top: 996` with an animated **bottom-left diagonal arrow (`↙`)** aimed straight at Shopee Video's real bottom-left orange basket (held **`~4.5–5.8s`**).
6. **Decoupled Cadence (Fast Product Cuts + Calm Readable Headlines):**
   - Switch product angles / camera moves every **`1.8–2.6 seconds`** using all 6–8 HD studio images (`detailZoom`, `panAcross`, `pullOut`, slides/swipes/whip-pans).
   - Hold top headlines calmly for **`3.5–5.0 seconds`** (max 1–2 headlines per scene, synced to full VO clauses).
7. **Zero CSS `transition` / `@keyframes`:** 100% driven by `useCurrentFrame()`, `spring()`, and `interpolate(..., clamp)`, with dynamic `key` props on every beat swap.
8. **Mandatory Under-Product QC:** Before delivery, zoom into the area **under the product in every scene** — no black marks/patches or dark artifacts, soft natural built-in shadow (product grounded, not floating), clean flawless edges, no green fringe; confirm text is not covered, labels sit in empty space only, and sizing matches [17](17-approved-layouts.md).

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.

---

## 2. Architecture Breakdown of the 6 Studio Styles

### Style 1 — Bright Sky Studio (`Style1BrightBlueTemplate.tsx` / `AffiliateAdTemplate.tsx`)
- **Backdrop:** Selected solid color, seamless in every scene (no gradient, no color cycling); no template `drop-shadow` — built-in image shadow only. Product at original size (no +30%).
- **Vertical placement:** default `STYLE1_OFFSET_Y = 192` shifts the entire visual stage 10% down, including CTA and optional second proof, without resizing or retiming. Keep the background stationary. The CTA top becomes 1188; check actual mobile overlays and reduce the offset (0 restores the conservative zone) if needed. Other styles are unchanged.
- **Typography:** `'Anton'` display headlines + `'Plus Jakarta Sans'` body.
- **Signature Elements:** Dual opposing `KineticMarquee` (`146px`, low alpha `0.08`, curiosity-safe copy only — NEVER `"LANGSUNG CHECKOUT"`), rotating thin dual-ring `StudioHalo`, rapid 4-angle `0.0–0.8s` opening beat-flash, diagonal `SlashWipe` transitions, Curiosity Open-Loop OR Pain-Slash opener.
- **Best For:** Hero launches, everyday gadgets, footwear, bags, broad Shopee audience.

### Style 2 — Editorial Sky & Gold (`Style2EditorialMinimalistTemplate.tsx`)
- **Backdrop:** Selected solid color, seamless in every scene + whisper-thin top metallic gold hairline (`#B98922`); no template `drop-shadow`. Use the approved per-style framing in reference 17.
- **Typography:** `'Plus Jakarta Sans' 700–900` paired with italic **`'Instrument Serif'`** accents.
- **Signature Elements:**
  - **Animated Curved SVG Callout Pointers (`CurvedCallout`):** Fine architectural ink Bezier curve + pulsing gold pinpoint ring landing dead-center on key product features + clean gold-underlined uppercase label (NO boxes or pills!).
  - **`EditorialShutter`:** Sleek vertical Jet-Black curtain with a metallic Gold razor-edge sweeping upward.
  - **Editorial Redacted Ink Price (`Rp ??.???`):** Italic serif `Rp` beside a sharp Jet-Black typographic ink block (`background: #111111`, `borderBottom: 3px solid #C6932A`) with moving glass sheen — NO plastic rounded pill!
  - **Minimal Tracked Spec Hairline:** `— KOMPOR GAS / LISTRIK / KERAMIK —` framed by thin gold horizontal rules.
- **Best For:** Cookware, minimalist gadgets, aesthetic homeware, "Kelihatan Mahal" price-shock hooks.

### Style 3 — POV Organik Breeze Sky (`Style3PovOrganicStoryTemplate.tsx`)
- **Backdrop:** Selected solid color, seamless in every scene, with Deep Teal (`#0F3D3E` / `#0F766E`) + Warm Butter (`#FDE68A`) & Mint (`#A7F3D0`) markers; no template `drop-shadow`. Use the approved per-style framing in reference 17. **ZERO top story progress bar!**
- **Typography:** `'Outfit' 600–900` paired with expressive handwriting **`'Caveat' 700`**.
- **Signature Elements:**
  - **Authentic Flat Comment-Reply Sticker Opener:** Clean flat creator sticker (`borderRadius: "20px 20px 20px 6px"`, `"Balas pertanyaan"`, soft shadow) — feels native to Shopee Video / TikTok.
  - **Mobile Gallery Swipe (`SwipeProduct`):** Outgoing product glides left & fades while incoming springs in cleanly from the right.
  - **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows (`MarkerCreatorNote`) & Squiggle Underlines (`HandUnderline`):** Skewed yellow (`#FDE68A`) or sage (`#CBE5D2`) marker brush sweeping directly behind `Caveat` text + animated hand-drawn curved SVG arrow pointing down at the product (ZERO AI pills, ZERO `✓` circles!).
  - **Scene 4 Organic Peek:** **`"Ga percaya?"`** + brushed yellow highlight `"COBA INTIP PRODUKNYA"` + `↙ INTIP PRODUKNYA DI BAWAH`. *(Short & punchy — NEVER use wordy `"Jangan percaya aku dulu"` / `"Nggak usah percaya aku dulu"`!)*
- **Best For:** Honest creator spill videos, kitchen/daily essentials, apparel, peer-trust products.

### Style 4 — Kinetic Pop Blue Waves (`Style4KineticPopTemplate.tsx`)
- **Backdrop:** Selected solid color, seamless in every scene, framed top & bottom by gently undulating dual-layer curved SVG waves in **subtle tints of the selected accent** at low opacity (legacy blue tints only when using legacy theme) (`PopWaveCanvas`). No template `drop-shadow`. Use approved per-style framing in reference 17.
- **Typography:** **`'Bricolage Grotesque' 800`** (attractive, modern, proportional display face — NEVER stretched `Syne`!) + `'Plus Jakarta Sans' 700–900`.
- **Signature Elements:**
  - **Direct Listicle Hook (ZERO `"Stop scroll"` filler!):** Lightning 3-angle `whipFlash` (`0.0–0.6s`) opening directly into **`3 ALASAN [PRODUK] INI`** + tilted Coral `KineticTape` (`BIKIN LUPA YANG LAMA!`).
  - **Sharp Kinetic Tape Number Badges (`01`, `02`, `03`):** Slight `-2.5deg` tilt + `-5deg` skew (`borderRadius: 6`, solid Coral `#F95738` or Mint `#0F766E` — sharp editorial tape, NOT a giant clipped background number and NOT a generic white pill!).
  - **Whip-Pan High-Energy Product Cuts:** Fast spring `whipRight` / `whipLeft` (`±340px`, `±9deg` tilt) + `elasticPop` + `detailZoom`.
  - **Animated Hopping Variant Underline:** Clean typographic row (`22 CM · 24 CM · 26 CM` or colors) where the active item enlarges in Coral with a solid underline bar syncing to VO.
- **Best For:** Fast-paced 3-reason breakdowns, impulse products, multi-size/multi-color items.

### Style 5 — Upgrade Check Cobalt Sky (`Style5UpgradeCheckTemplate.tsx`)
- **Backdrop:** Selected solid color, seamless in every scene, with subtle architectural `+` registration marks at the top safe-zone corners; no template `drop-shadow`. Use the approved per-style framing in reference 17.
- **Typography:** **`'Space Grotesk' 600–700`** + **`'Plus Jakarta Sans' 600–900`** with crisp Deep Cobalt Blue (`#1D4ED8`) accent.
- **Signature Elements:**
  - **Silky Blur-Lift Before→After Reveal (ZERO `✕` icon & ZERO red diagonal slash!):** Opening pain headline smoothly lifts upward and dissolves with a soft blur (`blur(0 -> 8px)`), revealing crisp Cobalt **`WAKTUNYA UPGRADE`** + bold product headline + expanding Cobalt underline bar as the hero `upgradePop` springs in.
  - **Active-Focus Architectural Split Feature Strip (`ActiveFeatureSplit` — ZERO green progress bars!):** Two clean architectural columns separated by `4px` vertical Cobalt/Slate bars directly under the scene headline — spotlights the **Left column (`100%` opacity + full Cobalt vertical bar)** while VO explains Benefit A, then glides focus smoothly to the **Right column** when VO shifts to Benefit B!
  - **360°-Style Multi-Angle Inspection (`orbitTurn` → `detailZoom` → `crossSlide`)** + horizontal architectural `LabWipe`.
  - **Zero-Pressure Closing:** Cobalt eyebrow `SIMPAN DULU BIAR NGGAK HILANG` + `INTIP DETAILNYA DULU` + `↙ NGGAK HARUS BELI, INTIP AJA`.
- **Best For:** Problem-solving upgrades, durable replacements, cookware, ergonomic gear, tech accessories.

### Style 6 — Femme Chic / Boutique Lookbook (`Style6FemmeChicTemplate.tsx`) *(Dedicated Women Mode)*
- **Backdrop:** Legacy setting **`PALETTE_MODE`** across 4 solid seamless feminine boutique colors (`blush-rose` `#FADCE6`, `warm-cream` `#F5E9DC`, `lavender-mist` `#EAE2FB`, `sage-silk` `#E2F0E8`) + whisper-thin top shimmer hairline + delicate editorial corner brackets (`L` marks). **No template `drop-shadow`** — uses the exact same preserved built-in shadow PNGs from `scripts/chroma-key-green-shadow.py`!
- **Typography:** **`'Instrument Serif'`** italic + **`'Plus Jakarta Sans' 500–800`**.
- **Signature Elements:** Editorial hairline eyebrows (ZERO white SaaS pills!), graceful lookbook motion (`silkFlash`, `silkFloat`, `lookbookGlide`, `detailZoom`, `runwayPan`, `softPullOut`), translucent `SilkWipe`, diamond `OccasionStrip` (`NGANTOR ◇ KULIAH ◇ HANGOUT`), and minimal `SwatchDots` paired with early CTA (`↙ INTIP WARNA & SIZE DI BAWAH`).
- **Best For:** **Women-Targeted products** — sepatu wanita (heels, flatshoes, loafers, sandals), baju/blouse/dress/outerwear/hijab, celana kulot/jeans/rok, tas wanita, beauty & skincare ([09-category-and-women-audience-engine.md](./09-category-and-women-audience-engine.md)).

---

## 3. Product Motion Modes Cheat Sheet

| Motion | Behavior | Best Used For |
|---|---|---|
| `flash` / `apertureFlash` / `whipFlash` | Rapid 6–8 frame multi-angle intro pulse | First `0.6–0.8s` scroll-stopper |
| `detailZoom` | Smooth HD virtual-macro zoom (`1.03 -> 1.28`) onto custom `transformOrigin` | Showcasing texture/handle/etching from a full uncropped Muse HD photo |
| `panAcross` | Smooth horizontal sweep (`+90px -> -90px` at `1.18–1.24x`) | Scene 4 multi-variant / multi-size lineup reveal |
| `pullOut` | Crisp studio pull-back (`1.13 -> 1.00`) | Scene 4 clean full-frame hold as CTA button pops up |
| `swipeIn` / `whipRight` / `crossSlide` | Directional horizontal entrance synced to SFX whoosh | Snappy `1.8–2.6s` mid-scene angle changes |
| `gentleSpin` / `orbitTurn` | Subtle `-6deg -> +6deg` slow turntable tilt | Rear/underside heat base or outsole 360° inspection |

---

## 4. Adaptive 3-, 4-, or 5-Beat Pacing & Platform CTA Notes

The six studio templates use a shared transcript-driven timeline. Choose the pacing tier ([07-audience-storytelling-and-pacing.md](./07-audience-storytelling-and-pacing.md)) rather than forcing every product into a fixed `23s` or `28s` duration:

- **Timing.** The project builder creates Transcript.ts from the VO sidecar. StudioTimeline maps each real beat onto its native animation length. Keep local animation constants unchanged. The CTA beat must be ≥90 frames with ≥15 frames after speech.
- **3-Beat (Tier A, `14–18s`):** Render `Scene1` (Hook) → `Scene2` (Proof + Variant) → `Scene4` (CTA), omitting `Scene3` so simple products stay tight.
- **4-Beat (Tier B, `19–26s`):** Use the standard `Scene1 → Scene2 → Scene3 → Scene4` flow.
- **5-Beat (Tier C, `26–35s`):** Supply a concise third beat and `studio/proof-b.png` for the two proof/objection blocks (`Scene2A` = core feature proof, `Scene2B` = secondary proof or objection handling) before `Scene3` and `Scene4`.
- **Platform CTA Adaptation:**
  - **Shopee Video:** Keep the single-line palette-matched CTA at local `top: 996` (studio defaults shift CTA by 192px, to y=1188; check actual app overlay) with the animated bottom-left diagonal arrow (`↙`) aimed at Shopee's bottom-left basket (`4.5–5.8s` hold).
  - **TikTok Shop:** Swap copy to `keranjang kuning` / `cek di keranjang`, soften pulsing animation if desired, and keep CTA concise (`<= 28–32 chars`, `4.0–5.2s` hold) so it never competes with TikTok's bottom caption overlay.

