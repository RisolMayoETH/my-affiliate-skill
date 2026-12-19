# 03 — Remotion 5-Style Editing & Anti-AI-Pill Motion Architecture

This manual documents the **5 permanent, user-approved Remotion studio styles (`Style 1..5`)** for producing high-converting, box-free, anti-AI-pill **9:16 vertical Shopee & TikTok Affiliate videos (`1080×1920 @ 30fps`)**.

---

## 1. Universal Architectural Invariants (NEVER Break Across All 5 Styles!)

1. **Pure `#FFFFFF` Seamless Center Stage (NO Boxed Photo Frames):**
   - Every style's backdrop fades cleanly to pure solid **`#FFFFFF`** across the central hero product zone (`~24%..75%`) so pure-white Muse Single-Shot HD PNGs float seamlessly without rectangular card boxes.
2. **`mixBlendMode: "multiply"` on Outer Transformed Wrapper + Circular `AntiBleedShield`:**
   - Always apply `mixBlendMode: "multiply"` directly on the **outer transformed `div`** (NOT only on `<Img>`), and place a circular pure-white radial `AntiBleedShield` (`borderRadius: "50%"`, `r = 355..400`, `radial-gradient(circle closest-side, #FFFFFF 63%, rgba(255,255,255,0.92) 79%, rgba(255,255,255,0) 100%)`) behind the product above any ambient background graphics.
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

### Style 1 — Bright Blue Dynamic Studio (`Style1BrightBlueTemplate.tsx` / `AffiliateAdTemplate.tsx`)
- **Backdrop:** 10-Blue cycling vertical gradient (`blue` → `blueMid` → `#FFFFFF` `28%..72%` → `blueMid` → `blue`).
- **Typography:** `'Anton'` display headlines + `'Plus Jakarta Sans'` body.
- **Signature Elements:** Dual opposing `KineticMarquee` (`146px`, low alpha `0.08`, curiosity-safe copy only — NEVER `"LANGSUNG CHECKOUT"`), rotating thin dual-ring `StudioHalo`, rapid 4-angle `0.0–0.8s` opening beat-flash, diagonal `SlashWipe` transitions, Curiosity Open-Loop OR Pain-Slash opener.
- **Best For:** Hero launches, everyday gadgets, footwear, bags, broad Shopee audience.

### Style 2 — Editorial Minimalist (`Style2EditorialMinimalistTemplate.tsx`)
- **Backdrop:** Warm Gallery Stone `#ECE8E0` → `#F6F4EF` → pure `#FFFFFF` (`24%..75%`) + whisper-thin top metallic gold hairline (`#C6932A`).
- **Typography:** `'Plus Jakarta Sans' 700–900` paired with italic **`'Instrument Serif'`** accents.
- **Signature Elements:**
  - **Animated Curved SVG Callout Pointers (`CurvedCallout`):** Fine architectural ink Bezier curve + pulsing gold pinpoint ring landing dead-center on key product features + clean gold-underlined uppercase label (NO boxes or pills!).
  - **`EditorialShutter`:** Sleek vertical Jet-Black curtain with a metallic Gold razor-edge sweeping upward.
  - **Editorial Redacted Ink Price (`Rp ??.???`):** Italic serif `Rp` beside a sharp Jet-Black typographic ink block (`background: #111111`, `borderBottom: 3px solid #C6932A`) with moving glass sheen — NO plastic rounded pill!
  - **Minimal Tracked Spec Hairline:** `— KOMPOR GAS / LISTRIK / KERAMIK —` framed by thin gold horizontal rules.
- **Best For:** Cookware, minimalist gadgets, aesthetic homeware, "Kelihatan Mahal" price-shock hooks.

### Style 3 — POV Organik / Viral Story (`Style3PovOrganicStoryTemplate.tsx`)
- **Backdrop:** Warm Sage Cream `#D9E8DC` → `#EEF5F0` → pure `#FFFFFF` (`24%..75%`). **ZERO top story progress bar!**
- **Typography:** `'Outfit' 600–900` paired with expressive handwriting **`'Caveat' 700`**.
- **Signature Elements:**
  - **Authentic Flat Comment-Reply Sticker Opener:** Clean flat creator sticker (`borderRadius: "20px 20px 20px 6px"`, `"Balas pertanyaan"`, soft shadow) — feels native to Shopee Video / TikTok.
  - **Mobile Gallery Swipe (`SwipeProduct`):** Outgoing product glides left & fades while incoming springs in cleanly from the right.
  - **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows (`MarkerCreatorNote`) & Squiggle Underlines (`HandUnderline`):** Skewed yellow (`#FDE68A`) or sage (`#CBE5D2`) marker brush sweeping directly behind `Caveat` text + animated hand-drawn curved SVG arrow pointing down at the product (ZERO AI pills, ZERO `✓` circles!).
  - **Scene 4 Organic Peek:** `"Nggak usah percaya aku dulu..."` + brushed yellow highlight `"COBA INTIP PRODUKNYA"` + `↙ INTIP PRODUKNYA DI BAWAH`.
- **Best For:** Honest creator spill videos, kitchen/daily essentials, apparel, peer-trust products.

### Style 4 — Kinetic Pop Flash (`Style4KineticPopTemplate.tsx`)
- **Backdrop:** Pure `#FFFFFF` framed top & bottom by gently undulating dual-layer curved SVG organic waves in **Coral Apricot (`#FFD8C8`)** and **Mint Aqua (`#C4F1DF`)** (`PopWaveCanvas`).
- **Typography:** **`'Bricolage Grotesque' 800`** (attractive, modern, proportional display face — NEVER stretched `Syne`!) + `'Plus Jakarta Sans' 700–900`.
- **Signature Elements:**
  - **Direct Listicle Hook (ZERO `"Stop scroll"` filler!):** Lightning 3-angle `whipFlash` (`0.0–0.6s`) opening directly into **`3 ALASAN [PRODUK] INI`** + tilted Coral `KineticTape` (`BIKIN LUPA YANG LAMA!`).
  - **Sharp Kinetic Tape Number Badges (`01`, `02`, `03`):** Slight `-2.5deg` tilt + `-5deg` skew (`borderRadius: 6`, solid Coral `#F95738` or Mint `#0F766E` — sharp editorial tape, NOT a giant clipped background number and NOT a generic white pill!).
  - **Whip-Pan High-Energy Product Cuts:** Fast spring `whipRight` / `whipLeft` (`±340px`, `±9deg` tilt) + `elasticPop` + `detailZoom`.
  - **Animated Hopping Variant Underline:** Clean typographic row (`22 CM · 24 CM · 26 CM` or colors) where the active item enlarges in Coral with a solid underline bar syncing to VO.
- **Best For:** Fast-paced 3-reason breakdowns, impulse products, multi-size/multi-color items.

### Style 5 — Upgrade Check / Compare (`Style5UpgradeCheckTemplate.tsx`)
- **Backdrop:** Cool Pearl Slate `#DCE5F0` → `#F1F5F9` → pure `#FFFFFF` (`24%..75%`) with subtle architectural `+` registration marks at the top safe-zone corners.
- **Typography:** **`'Space Grotesk' 600–700`** + **`'Plus Jakarta Sans' 600–900`** with crisp Cobalt Blue (`#2563EB`) accent.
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
