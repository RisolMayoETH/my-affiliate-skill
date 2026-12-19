# 03 — Remotion Editing & Seamless Studio Animation Architecture

This manual documents the **exact Remotion engineering blueprint** ("Kipas Angin Seri Tosca / Kabel Data / Sepatu Oldiac Standard") for building high-converting, non-boxed, visually lively **9:16 vertical Shopee & TikTok Affiliate videos (`1080×1920 @ 30fps`)**.

---

## 1. Core Visual Principle: Seamless Studio Stage (NO Boxed Cards!)

The user strictly dislikes boxed/framed product layouts ("tidak suka desain kotak"). Products must float seamlessly on a crisp pure-white center stage bordered softly at top and bottom by the assigned **Bright Blue** gradient.

### Exact Z-Index Layer Stack (Bottom → Top)
Every scene MUST follow this exact layering order:

1. **`StageCanvas` (Layer 1 — Backdrop):**
   ```tsx
   background: `linear-gradient(180deg, ${C.blue} 0%, ${C.blueMid} 15%, #FFFFFF 28%, #FFFFFF 72%, ${C.blueMid} 85%, ${C.blue} 100%)`
   ```
   - Top (`0%..28%`) and bottom (`72%..100%`) carry the bright sky-blue identity.
   - Center (`28%..72%`, roughly `y = 537..1382`, plus soft transition around `y = 400..1100`) is **pure `#FFFFFF`**, creating an invisible seamless floor for `multiply` products.

2. **Dual Opposing `KineticMarquee` (Layer 2 — Ambient Depth Watermark):**
   - Two large typographic ribbons (`Anton`, `fontSize: 146`, `letterSpacing: "0.06em"`, `color: C.marqueeRgba`) gliding continuously in opposite horizontal directions (`speed: +2.4..2.6` at `top: 470..480`, and `speed: -1.8..-2.0` at `top: 715..735`).
   - Adds constant studio kinetic energy without stealing focus from the product.

3. **`AntiBleedShield` (Layer 3 — CRITICAL Anti-Bleed White Shield):**
   ```tsx
   const AntiBleedShield: React.FC<{ cy?: number; r?: number }> = ({ cy = 725, r = 345 }) => (
     <div
       style={{
         position: "absolute",
         left: SAFE_CX - r,
         top: cy - r,
         width: r * 2,
         height: r * 2,
         borderRadius: "50%",
         background:
           "radial-gradient(circle closest-side, #FFFFFF 58%, rgba(255,255,255,0.9) 74%, rgba(255,255,255,0) 100%)",
         pointerEvents: "none",
       }}
     />
   );
   ```
   - **WHY THIS IS MANDATORY:** Because `DynamicProduct` uses `mixBlendMode: "multiply"`, any light/white area on the product (cream sandals, white shoes, silver stainless steel, light blue bedding) is semi-transparent over dark pixels behind it. Placing `AntiBleedShield` **ABOVE `KineticMarquee`** and **DIRECTLY BEHIND `DynamicProduct`** guarantees watermark text NEVER bleeds through the product and NEVER leaves a faint square edge!

4. **`StudioHalo` (Layer 4 — Rotating Vector Focus Ring):**
   - Thin circular SVG halo (`r = 300..308`, outer solid stroke `C.haloOuter` + inner dashed ring `C.haloInner`), gently rotating at `f * 0.72 deg`. Frames the product artistically without ever creating a square box.

5. **`DynamicProduct` (Layer 5 — Seamless `multiply` Hero Product):**
   - **CRITICAL CSS RULE:** Always place `mixBlendMode: "multiply"` directly on the **outer transformed wrapper `div`** (NOT only on the inner `<Img>`), because CSS `transform` creates an isolated stacking context!
   - Use `objectFit: "contain"` inside a generous safe-zone box (`width: 740..780`, `height: 560..635`, centered at `left: SAFE_CX - width / 2`).

6. **Editorial Typography, Pills & Scene 4 CTA (Layer 6 — Strictly Inside Safe Zone `x=135..915`, `y=228..1118`):**
   - Headline font: `'Anton', Impact, sans-serif` (bold, punchy, `whiteSpace: "nowrap"`, `fontSize: 60..80`, sized cleanly so it never exceeds `780px` width).
   - Body/pill font: `'Plus Jakarta Sans', 'Segoe UI', sans-serif` (`fontWeight: 800..900`).
   - Animated via `MaskedLine` (spring slide-up from hidden overflow mask) and `PopPill` (spring scale pop `0.55 -> 1`).
   - **NO Mid-Video Bottom Bar:** Keep the space beneath the product 100% clear during Scenes 1–3 — NEVER place caption strips or dark HUD bars under the product mid-video. Only the closing orange CTA appears at `top: 996` in Scene 4.

7. **`SlashWipe` (Layer 7 — Diagonal Curtain Scene Transition):**
   - Dual skewed ribbons (`skewX(-12deg)`) sweeping cleanly left-to-right across the first `13 frames` (`0.43s`) of Scenes 2, 3, and 4 using `Easing.bezier(0.22, 1, 0.36, 1)`.

---

## 2. The 8 Product Motion Modes (`DynamicProduct`)

Never rely on one static motion! Rotate across all 8 modes so every 1.8–2.6s product cut feels crisp and energetic (using just 8 uncropped HD studio photos to create 12–13 distinct visual moments in 30 seconds):

| Mode | Visual Behavior | Best Used For |
|---|---|---|
| `flash` | Rapid punch-down `scale 1.08 -> 0.96` over 6 frames (no float) | Scene 1 opening 4-angle beat-flash (`f=0..24`) |
| `slideLeft` | Enters from left (`tx: -170 -> 0`, `rot: -6deg -> 0`) + gentle zoom `0.97 -> 1.07` + float | Pain angle, mid-scene fresh colorways |
| `slideRight` | Enters from right (`tx: +170 -> 0`, `rot: +6deg -> 0`) + gentle zoom `0.97 -> 1.07` + float | Second feature beat, lifestyle angles |
| `popTilt` | Dynamic spring pop from below (`ty: +76 -> 0`, `rot: -8deg -> 0`, `scale: 0.76 -> 1`) + zoom `0.98 -> 1.10` | Mid-hook solution reveal, bold outsole/hero angles |
| `detailZoom` | Smooth HD virtual-macro zoom-in (`zoom: 1.04 -> 1.32`) anchored to custom `transformOrigin` (e.g. `"50% 62%"` for front mesh or `"60% 66%"` for heel cushion) | Highlighting specific product details from an uncropped full HD photo! |
| `panAcross` | Horizontal camera sweep (`tx: +105 -> -105`, `scale: 1.24`) gliding smoothly left-to-right across multi-variant lineup | Scene 4 opening sweep across 3–5 colorways |
| `pullOut` | Smooth wide studio pull-back (`zoom: 1.14 -> 0.99`) revealing the complete product/lineup cleanly | Scene 4 closing reveal right as CTA button springs up |
| `popUp` | Clean vertical spring rise (`ty: +65 -> 0`, `scale: 0.85 -> 1`) + subtle zoom `0.96 -> 1.06` | Clean centered product showcases |

### MANDATORY Decoupled Visual-vs-Headline Cadence Rule (Zero Reading Fatigue!)
- **Product Layer (`productBeats`):** Switch angles / camera moves every **`1.8–2.6 seconds`** (`54–78 frames`) so the video stays visually exciting with zero 4–7s static holds.
- **Top Headline Layer (`headers`):** **ALWAYS DECOUPLE top headlines from `productBeats`!** Keep `headers` in a separate array with **at most 1–2 calm headlines per scene (`3.5–5.0 seconds` each)** synced to full VO clauses. When the product switches angle mid-sentence (e.g. Beat 1 → Beat 2 inside Scene 2), **ONLY `DynamicProduct` animates/switches — the top headline stays steady and easy to read!**

---

## 3. Exact 4-Scene High-Retention Choreography & Pacing Blueprint (`18–24s` Target)

> **Why `18–24s` Beats `33s` for Click-Curiosity:** Tighter videos drive dramatically higher Shopee Video completion rates and hit Scene 4 while curiosity is STILL unresolved (instead of over-explaining every detail until viewers feel no need to tap the basket).
> **Batch Layout Rotation:** Rotate between **Variant A (`classic-dynamic-showcase`, detailed below)**, **Variant B (`before-after-upgrade`)**, and **Variant C (`three-reasons-editorial`)** defined in [06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md) so consecutive videos stay fresh and varied while remaining 100% seamless and box-free.

Calculate scene boundaries directly from `SCENES` inside `<slug>Transcript.ts` so every visual cut lands cleanly on the natural pause between VO sentences.

### Scene 1 — Dynamic Opening Hook (`0.0s .. ~5.5–6.0s`, NEVER Static!)
- **`0.0–0.8s` (`f = 0..24`):** **Rapid 4-Angle Beat-Flash** — 4 distinct studio photos flash at `6 frames` (`0.2s`) each (`mode="flash"`), paired with `sfx-beat-snap.mp3` at `f=0` and `f=12`. Instantly stops the scroll!
- **Rotate 2 Hook Visual Modes (`HOOK_STYLE`):**
  1. **`curiosity-open-loop` (Watch-to-End Retention Mode):**
     - `0.8s .. mid`: Intriguing open-loop question headline (`TEBAK HARGANYA?` / `RAHASIANYA DI SINI...`) + pulsing dark-accent curiosity pill (`LIHAT DETAILNYA SEBENTAR`) over a fresh `slideLeft` angle.
     - `mid .. end`: Smooth text swap to crisp product reveal + sweeping highlight marker bar (`hlBar`) while product snaps to the Hero angle (`mode="popTilt"`) synced with `sfx-pop-ui.mp3`.
  2. **`pain-slash` (Relatable Problem Mode):**
     - `0.8s .. mid`: Relatable pain headline (`C.ink`, `Anton 70px`) + `C.crimson` rounded pill with an animated dark **diagonal strikethrough slash** (`height: 9`, `rotate(-2.6deg)`).
     - `mid .. end`: Pain slides up & fades out; Solution springs up with sweeping `hlBar` while product swaps cleanly to Hero (`mode="popTilt"`).

### Scene 2 — Sensory Micro-Proof & Forward Bridge (`~5.5s .. ~11.5s`)
- Opens with `SlashWipe` (`colorA={C.blue}`, `colorB={C.ink}`) + `sfx-whoosh-clean.mp3`.
- **3 Snappy Product Cuts (`~1.8–2.1s` each: `detailZoom` → `slideLeft` → `detailZoom`) + ONLY 1–2 Calm Readable Top Headlines (`3.0–5.5s`):**
  - Product angles cut smoothly underneath while the top headline holds steady so viewers never feel dizzy reading.
- **Clean Bottom Stage:** Leave the area beneath the product **100% clean and empty** (NO dark HUD bar or bottom caption strip under the product!).

### Scene 3 — Identity Mirror & Controlled Mystery (`~11.5s .. ~16.5s`)
- Opens with `SlashWipe` (`colorA={C.ink}`, `colorB={C.blue}`) + `sfx-whoosh-clean.mp3`.
- **2–3 Snappy Photo Transitions** every **`1.9–2.4 seconds`** (`popTilt` → `slideRight`) using remaining unused studio angles so **every single generated studio photo** shines in the video!
- **1 Calm Top Headline (`4.0–5.0s`)** (`MaskedLine` + `PopPill` `bg={C.ink}`), keeping the bottom stage 100% unobstructed.

### Scene 4 — Trigger-Matched Curiosity Reveal & Bottom-Left CTA (`~16.5s .. ~22.0s`)
- Opens with `SlashWipe` (`colorA={C.orange}`, `colorB={C.blue}`) + `sfx-whoosh-clean.mp3`.
- **Zero Hard-Sell Marquees:** NEVER put `"LANGSUNG CHECKOUT"` in background marquees — use curiosity-safe ambient text like `"INTIP DI BAWAH"` and `"CEK DI KERANJANG"`.
- **2 Snappy Lineup Beats (`panAcross` → `pullOut`):** Smooth horizontal sweep across multi-variant lineup (`panAcross`) transitioning into a crisp `pullOut` full reveal right as the CTA springs up!
- **Trigger-Matched Scene 4 Visual Accents (Synced to Active Psychology Trigger):**
  - *Trigger 1 (Zero-Pressure Permission):* Headline `PENASARAN HARGANYA?` + clean color swatch pills.
  - *Trigger 2 (Price-Shock Open Loop):* Headline `TEBAK HARGANYA BERAPA?` + pulsing **Mystery Price Badge `Rp ??.???`** (clean curiosity gap — zero fake discount spam!).
  - *Trigger 3 (Unseen-Variant Curiosity):* Headline `PILIHAN WARNA CAKEP` + color swatch pills + highlighted **`+ WARNA LAIN`** Zeigarnik pill!
  - *Trigger 4 (Real-Buyer Spy):* Headline `LIHAT FOTO ASLI PEMBELI?` + clean pill `FOTO & REVIEW ASLI DI KERANJANG`.
  - *Trigger 5 (Personal Status Check):* Headline `UKURANMU MASIH READY?` (or `WARNA INCARANMU READY?`) + color swatch pills.
  - *Trigger 6 (Micro-Commitment Save):* Headline `BIAR NGGAK LUPA NANTI` + clean pill `SIMPAN DULU DI KERANJANG`.
- **Early-Entry Click-Curiosity Single-Line CTA (`top: 996`, `~4.5–5.0s` On-Screen Hold, Bottom-Left `↙` Arrow):**
  - Springs in **early in Scene 4** (`~f = 34`, ~`1.1s` after Scene 4 starts) right as Mona begins her curiosity closing line — giving viewers a comfortable **4.5–5.0 seconds** of reaction time to tap before the video loops!
  - Orange Shopee-native gradient (`linear-gradient(135deg, #EE4D2D, #FF6633)`), gentle heartbeat pulse (`ctaBeat`), sweeping diagonal specular light shine (`shineX`), and an animated **diagonal bottom-left SVG arrow (`↙`)** positioned on the **left** side of the button (`translate3d(-arrowShift, arrowShift, 0)`) guiding the eye & thumb straight down-left onto Shopee Video's real bottom-left orange basket!
  - Size `fontSize: 36..38` (`whiteSpace: "nowrap"`) inside `SAFE_W = 780px`. ZERO hard-sell, ZERO extra sub-lines, ZERO warranty/discount/store spam!

---

## 4. Zero-Bug Remotion Rules

- **NO CSS `transition` or `@keyframes`:** 100% of animation MUST use `useCurrentFrame()`, `spring()`, and `interpolate(..., clamp)`.
- **Dynamic `key` on Beat Swaps:** Always pass `key={`s2-${idx}`}` to `DynamicProduct` and headline wrappers so React cleanly re-mounts and triggers entrance animations on each angle switch.
- **No Text Wrapping Collisions:** Use `whiteSpace: "nowrap"` on `Anton` display headlines and keep each headline concise (3–5 short words, `fontSize: 54..72`) so it never overflows `SAFE_W = 780px`.
- **No Unreferenced Assets:** Every image inside `public/<slug>/studio/` must be used, and every `staticFile()` path must exist on disk.
