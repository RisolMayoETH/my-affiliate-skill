# 03 — Remotion 5-Style Editing & Anti-AI-Pill Motion Architecture

This manual documents the **5 permanent, user-approved Remotion studio styles (`Style 1..5`)** for producing high-converting, box-free, anti-AI-pill **9:16 vertical Shopee & TikTok Affiliate videos (`1080×1920 @ 30fps`)**.

---

## 1. Universal Architectural Invariants (NEVER Break Across All 5 Styles!)

1. **Full Sky-Blue Gradient Stage Harmonized to `#87CEEB` (NO Boxed Frames, NO White Circle):**
   - Every style (`Style 1..5`) centers cleanly around **Sky Blue `#87CEEB` – `#98D9F4`** so **Muse Single-Shot HD photos generated on solid `#87CEEB`** melt right into the canvas with **zero white spotlight circle** and **zero rectangular box seam**.
2. **Adaptive Transparent Cutout PNGs + Silhouette `drop-shadow` (NO `mixBlendMode: "multiply"`, NO Moving Blue Box):**
   - Process Muse `#87CEEB` (or legacy `#FFFFFF`) renders through `scripts/prep-single-shots.mjs` (**mandatory!** — default `adaptive-cutout` removes 100% of the studio background into `alpha = 0` via `rembg` or built-in border-sampling gradient-aware BFS + de-fringe). Render directly as `<Img>` with a soft sky-matched silhouette `filter: "drop-shadow(0 22px 24px rgba(12, 74, 110, 0.22))"` — **zero moving blue box during transitions, zero white spotlight circle, zero edge fade**.
3. **Generous Portrait `3:4` Studio Container Scale + Natural Studio Shadow Only:**
   - Portrait `3:4` Muse HD PNGs (`~1080×1446`) carry clean 20% white studio margin around the product. Size the product wrapper generously (`width: 920..960`, `height: 920..940`, `top: 224..268`, `objectFit: "contain"`) so the real product looks bold and commanding on mobile screens, relying on the photorealistic contact shadow already inside the studio PNG (**NEVER** draw a disconnected fake gray oval/strip underneath!).
4. **Strict Anti-AI-Pill Taste Rule:**
   - **FORBIDDEN:** Generic Tailwind/SaaS rounded white pill chips (`borderRadius: 999`, thin border, soft shadow, `✓` circle icons), fake top story progress bars, generic green benchmark/progress bars, red `✕` + diagonal slash overlays in Style 5, `"Stop scroll"` filler text, and wide stretched fonts like `Syne`.
5. **Shopee `20:9` Safe Zone (`x = 135..915`, `y = 218..1118`) & Clean Bottom Stage:**
   - **NEVER** put any bottom caption/HUD bar underneath the product during Scenes 1–3.
   - Only Scene 4 displays the single-line orange Click-Curiosity CTA at `top: 996` with an animated **bottom-left diagonal arrow (`↙`)** aimed straight at Shopee Video's real bottom-left orange basket (held **`~4.5–5.8s`**).
6. **Decoupled Cadence (Fast Product Cuts + Calm Readable Headlines):**
   - Switch product angles / camera moves every **`1.8–2.6 seconds`** using all 6–8 HD studio images (`detailZoom`, `panAcross`, `pullOut`, slides/swipes/whip-pans).
   - Hold top headlines calmly for **`3.5–5.0 seconds`** (max 1–2 headlines per scene, synced to full VO clauses).
7. **Zero CSS `transition` / `@keyframes`:** 100% driven by `useCurrentFrame()`, `spring()`, and `interpolate(..., clamp)`, with dynamic `key` props on every beat swap.

---

## 2. Architecture Breakdown of the 5 Permanent Studio Styles

### Style 1 — Bright Sky Studio (`Style1BrightBlueTemplate.tsx` / `AffiliateAdTemplate.tsx`)
- **Backdrop:** 10-Blue cycling Full Sky-Blue gradient (`#5BB8F0` → `#87CEEB` → `#93D4F2` → `#87CEEB` → `#5BB8F0`).
- **Typography:** `'Anton'` display headlines + `'Plus Jakarta Sans'` body.
- **Signature Elements:** Dual opposing `KineticMarquee` (`146px`, low alpha `0.08`, curiosity-safe copy only — NEVER `"LANGSUNG CHECKOUT"`), rotating thin dual-ring `StudioHalo`, rapid 4-angle `0.0–0.8s` opening beat-flash, diagonal `SlashWipe` transitions, Curiosity Open-Loop OR Pain-Slash opener.
- **Best For:** Hero launches, everyday gadgets, footwear, bags, broad Shopee audience.

### Style 2 — Editorial Sky & Gold (`Style2EditorialMinimalistTemplate.tsx`)
- **Backdrop:** Horizon/Sky-Blue gradient (`#6BB7E8` → `#87CEEB` → `#96D6F4` → `#87CEEB` → `#74BCE8`) + whisper-thin top metallic gold hairline (`#C6932A`).
- **Typography:** `'Plus Jakarta Sans' 700–900` paired with italic **`'Instrument Serif'`** accents.
- **Signature Elements:**
  - **Animated Curved SVG Callout Pointers (`CurvedCallout`):** Fine architectural ink Bezier curve + pulsing gold pinpoint ring landing dead-center on key product features + clean gold-underlined uppercase label (NO boxes or pills!).
  - **`EditorialShutter`:** Sleek vertical Jet-Black curtain with a metallic Gold razor-edge sweeping upward.
  - **Editorial Redacted Ink Price (`Rp ??.???`):** Italic serif `Rp` beside a sharp Jet-Black typographic ink block (`background: #111111`, `borderBottom: 3px solid #C6932A`) with moving glass sheen — NO plastic rounded pill!
  - **Minimal Tracked Spec Hairline:** `— KOMPOR GAS / LISTRIK / KERAMIK —` framed by thin gold horizontal rules.
- **Best For:** Cookware, minimalist gadgets, aesthetic homeware, "Kelihatan Mahal" price-shock hooks.

### Style 3 — POV Organik Breeze Sky (`Style3PovOrganicStoryTemplate.tsx`)
- **Backdrop:** Breeze/Aqua Sky-Blue gradient (`#6FC0EB` → `#87CEEB` → `#98D9F4` → `#87CEEB` → `#76C3EC`) with Deep Teal (`#0F3D3E` / `#0F766E`) + Warm Butter (`#FDE68A`) & Mint (`#A7F3D0`) markers. **ZERO top story progress bar!**
- **Typography:** `'Outfit' 600–900` paired with expressive handwriting **`'Caveat' 700`**.
- **Signature Elements:**
  - **Authentic Flat Comment-Reply Sticker Opener:** Clean flat creator sticker (`borderRadius: "20px 20px 20px 6px"`, `"Balas pertanyaan"`, soft shadow) — feels native to Shopee Video / TikTok.
  - **Mobile Gallery Swipe (`SwipeProduct`):** Outgoing product glides left & fades while incoming springs in cleanly from the right.
  - **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows (`MarkerCreatorNote`) & Squiggle Underlines (`HandUnderline`):** Skewed yellow (`#FDE68A`) or sage (`#CBE5D2`) marker brush sweeping directly behind `Caveat` text + animated hand-drawn curved SVG arrow pointing down at the product (ZERO AI pills, ZERO `✓` circles!).
  - **Scene 4 Organic Peek:** **`"Ga percaya?"`** + brushed yellow highlight `"COBA INTIP PRODUKNYA"` + `↙ INTIP PRODUKNYA DI BAWAH`. *(Short & punchy — NEVER use wordy `"Jangan percaya aku dulu"` / `"Nggak usah percaya aku dulu"`!)*
- **Best For:** Honest creator spill videos, kitchen/daily essentials, apparel, peer-trust products.

### Style 4 — Kinetic Pop Pure Sky-Blue Waves (`Style4KineticPopTemplate.tsx`)
- **Backdrop:** Pure monochromatic Sky-Blue gradient (`#6ABFF0` → `#87CEEB` → `#96D6F4`) framed top & bottom by gently undulating dual-layer curved SVG waves in **matching Sky-Blue shades (`#3EA3E8` / `#5BB8F0` / `#78C7F5`)** — **ZERO clashing mint or peach waves!** (`PopWaveCanvas`).
- **Typography:** **`'Bricolage Grotesque' 800`** (attractive, modern, proportional display face — NEVER stretched `Syne`!) + `'Plus Jakarta Sans' 700–900`.
- **Signature Elements:**
  - **Direct Listicle Hook (ZERO `"Stop scroll"` filler!):** Lightning 3-angle `whipFlash` (`0.0–0.6s`) opening directly into **`3 ALASAN [PRODUK] INI`** + tilted Coral `KineticTape` (`BIKIN LUPA YANG LAMA!`).
  - **Sharp Kinetic Tape Number Badges (`01`, `02`, `03`):** Slight `-2.5deg` tilt + `-5deg` skew (`borderRadius: 6`, solid Coral `#F95738` or Mint `#0F766E` — sharp editorial tape, NOT a giant clipped background number and NOT a generic white pill!).
  - **Whip-Pan High-Energy Product Cuts:** Fast spring `whipRight` / `whipLeft` (`±340px`, `±9deg` tilt) + `elasticPop` + `detailZoom`.
  - **Animated Hopping Variant Underline:** Clean typographic row (`22 CM · 24 CM · 26 CM` or colors) where the active item enlarges in Coral with a solid underline bar syncing to VO.
- **Best For:** Fast-paced 3-reason breakdowns, impulse products, multi-size/multi-color items.

### Style 5 — Upgrade Check Cobalt Sky (`Style5UpgradeCheckTemplate.tsx`)
- **Backdrop:** Glacier/Sky-Blue gradient (`#63AEE6` → `#87CEEB` → `#94D4F2` → `#87CEEB` → `#70B7E8`) with subtle architectural `+` registration marks at the top safe-zone corners.
- **Typography:** **`'Space Grotesk' 600–700`** + **`'Plus Jakarta Sans' 600–900`** with crisp Deep Cobalt Blue (`#1D4ED8`) accent.
- **Signature Elements:**
  - **Silky Blur-Lift Before→After Reveal (ZERO `✕` icon & ZERO red diagonal slash!):** Opening pain headline smoothly lifts upward and dissolves with a soft blur (`blur(0 -> 8px)`), revealing crisp Cobalt **`WAKTUNYA UPGRADE`** + bold product headline + expanding Cobalt underline bar as the hero `upgradePop` springs in.
  - **Active-Focus Architectural Split Feature Strip (`ActiveFeatureSplit` — ZERO green progress bars!):** Two clean architectural columns separated by `4px` vertical Cobalt/Slate bars directly under the scene headline — spotlights the **Left column (`100%` opacity + full Cobalt vertical bar)** while VO explains Benefit A, then glides focus smoothly to the **Right column** when VO shifts to Benefit B!
  - **360°-Style Multi-Angle Inspection (`orbitTurn` → `detailZoom` → `crossSlide`)** + horizontal architectural `LabWipe`.
  - **Zero-Pressure Closing:** Cobalt eyebrow `SIMPAN DULU BIAR NGGAK HILANG` + `INTIP DETAILNYA DULU` + `↙ NGGAK HARUS BELI, INTIP AJA`.
- **Best For:** Problem-solving upgrades, durable replacements, cookware, ergonomic gear, tech accessories.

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

All 5 templates default to a 4-scene structure for readability, but **should adapt to the product's Pacing Tier** ([07-audience-storytelling-and-pacing.md](./07-audience-storytelling-and-pacing.md)) rather than forcing every product into a fixed `23s` or `28s` duration:

- **Drive `<Sequence>` Boundaries from `Transcript.ts`:** Import `SCENES` and `TOTAL_FRAMES` from `./<slug>Transcript` and compute `S1_DUR`, `S2_START/DUR`, etc. from `SCENES[i].startFrame` / `SCENES[i].endFrame` so audio and visuals stay locked cleanly across any runtime (`14–35s`).
- **3-Beat (Tier A, `14–18s`):** Render `Scene1` (Hook) → `Scene2` (Proof + Variant) → `Scene4` (CTA), omitting `Scene3` so simple products stay tight.
- **4-Beat (Tier B, `19–26s`):** Use the standard `Scene1 → Scene2 → Scene3 → Scene4` flow.
- **5-Beat (Tier C, `26–35s`):** Split `Scene2` into two proof/objection `<Sequence>` blocks (`Scene2A` = core feature proof, `Scene2B` = secondary proof or objection handling) before `Scene3` and `Scene4`.
- **Platform CTA Adaptation:**
  - **Shopee Video:** Keep the single-line orange CTA at `top: 996` with the animated bottom-left diagonal arrow (`↙`) aimed at Shopee's bottom-left basket (`4.5–5.8s` hold).
  - **TikTok Shop:** Swap copy to `keranjang kuning` / `cek di keranjang`, soften pulsing animation if desired, and keep CTA concise (`<= 28–32 chars`, `4.0–5.2s` hold) so it never competes with TikTok's bottom caption overlay.

