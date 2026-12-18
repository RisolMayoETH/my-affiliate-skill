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

6. **Editorial Typography, Pills, HUD & CTA (Layer 6 — Strictly Inside Safe Zone `x=135..915`, `y=228..1118`):**
   - Headline font: `'Anton', Impact, sans-serif` (bold, punchy, `whiteSpace: "nowrap"`, `fontSize: 60..80`, sized cleanly so it never exceeds `780px` width).
   - Body/pill/HUD font: `'Plus Jakarta Sans', 'Segoe UI', sans-serif` (`fontWeight: 800..900`).
   - Animated via `MaskedLine` (spring slide-up from hidden overflow mask) and `PopPill` (spring scale pop `0.55 -> 1`).

7. **`SlashWipe` (Layer 7 — Diagonal Curtain Scene Transition):**
   - Dual skewed ribbons (`skewX(-12deg)`) sweeping cleanly left-to-right across the first `13 frames` (`0.43s`) of Scenes 2, 3, and 4 using `Easing.bezier(0.22, 1, 0.36, 1)`.

---

## 2. The 6 Product Motion Modes (`DynamicProduct`)

Never rely on one static motion! Rotate across all 6 modes so every 2–3 second beat feels crisp and energetic:

| Mode | Visual Behavior | Best Used For |
|---|---|---|
| `flash` | Rapid punch-down `scale 1.08 -> 0.96` over 6 frames (no float) | Scene 1 opening 4-angle beat-flash (`f=0..24`) |
| `slideLeft` | Enters from left (`tx: -150 -> 0`, `rot: -5deg -> 0`) + gentle zoom `0.97 -> 1.07` + float | Pain angle, mid-scene fresh colorways |
| `slideRight` | Enters from right (`tx: +150 -> 0`, `rot: +5deg -> 0`) + gentle zoom `0.97 -> 1.07` + float | Second feature beat, lifestyle angles |
| `popTilt` | Dynamic spring pop from below (`ty: +70 -> 0`, `rot: -7deg -> 0`, `scale: 0.78 -> 1`) + zoom `0.98 -> 1.10` | Mid-hook solution reveal, bold outsole/hero angles |
| `detailZoom` | Smooth HD digital zoom-in (`zoom: 0.95 -> 1.24`) anchored to custom `transformOrigin` (e.g. `"50% 60%"` for front mesh or `"50% 35%"` for top handle) | Highlighting specific product details from an uncropped full HD photo! |
| `popUp` | Clean vertical spring rise (`ty: +65 -> 0`, `scale: 0.85 -> 1`) + subtle zoom `0.96 -> 1.06` | Final full colorway lineup in Scene 4 |

---

## 3. Exact 4-Scene Choreography & Pacing Blueprint (~26–34s)

> **Batch Layout Rotation:** Rotate between **Variant A (`classic-dynamic-showcase`, detailed below)**, **Variant B (`before-after-upgrade`)**, and **Variant C (`three-reasons-editorial`)** defined in [06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md) so consecutive videos stay fresh and varied while remaining 100% seamless and box-free.

Calculate scene boundaries directly from `SCENES` inside `<slug>Transcript.ts` so every visual cut lands cleanly on the natural pause between VO sentences.

### Scene 1 — Dynamic Opening Hook (`0.0s .. ~9.0s`, NEVER Static!)
- **`0.0–0.8s` (`f = 0..24`):** **Rapid 4-Angle Beat-Flash** — 4 distinct studio photos flash at `6 frames` (`0.2s`) each (`mode="flash"`), paired with `sfx-beat-snap.mp3` at `f=0` and `f=12`. Instantly stops the scroll!
- **`0.8s .. mid-hook` (`f = 24..mid`):** **Relatable Pain Beat** — slides in angle #5 (`mode="slideLeft"`). Top headline (`top: 228`) shows the relatable pain point in 2 lines:
  - Line 1 (`C.ink`, `Anton 70px`): e.g. `SEPATU LARI BERAT`
  - Line 2 (`C.crimson` inside clean white rounded pill): e.g. `BIKIN KAKI CEPAT SAKIT?`
  - Right before the solution beat (`mid - 40 .. mid - 26`), a bold dark **diagonal strikethrough slash** (`height: 9`, `rotate(-2.6deg)`) slices smoothly across Line 2!
- **`mid-hook .. end` (`f = mid..S1_end`):** **Solution Hero Reveal** — Pain text slides up & fades out; Solution text springs up (`C.ink` product name + `C.accent` main promise with a sweeping `C.hlBg` highlight marker bar behind it!). Simultaneously, the product swaps cleanly to the Hero angle (`mode="popTilt"`) synced with `sfx-pop-ui.mp3`.

### Scene 2 — Feature Deep-Dive (`~9.0s .. ~17.5s`)
- Opens with `SlashWipe` (`colorA={C.blue}`, `colorB={C.ink}`) + `sfx-whoosh-clean.mp3`.
- **2 Distinct Photo Beats** (switching smoothly every `~3.5–4.2s`, synced to the 2 features mentioned in VO):
  - **Beat 1:** `mode="detailZoom"` on a full HD shot oriented toward Feature 1 (custom `origin`, e.g., `"50% 60%"` for front mesh/sole/zipper) + `MaskedLine` title + `PopPill` (`bg={C.accent}`).
  - **Beat 2:** `mode="slideRight"` switching to Feature 2 studio angle + refreshed title & `PopPill` + `sfx-pop-ui.mp3`.
- **Bottom Contrast HUD (`top: 992`, `width: SAFE_W - 32`):** Sleek dark navy pill (`rgba(11,30,56,0.95)`, `border: 3px solid C.blue`) displaying 1 concise benefit summary on the left + 1 crisp green confirmation (`#86EFAC`) on the right (e.g. `REDAM BENTURAN ✓`).

### Scene 3 — Multi-Angle Benefit Showcase (`~17.5s .. ~25.0s`)
- Opens with `SlashWipe` (`colorA={C.ink}`, `colorB={C.blue}`) + `sfx-whoosh-clean.mp3`.
- **3 Snappy Photo Transitions** every **`2.2–2.6 seconds`** (`popTilt` → `slideLeft` → `slideRight`), utilizing the remaining unused studio angles (outsole/grip, alternate colorways, open interior, back straps, etc.) so **every single generated studio photo** shines in the video!
- Each beat updates its top `MaskedLine` headline + `PopPill` (`bg={C.ink}`).

### Scene 4 — Color/Variant Swatches & Clean Closing CTA (`~25.0s .. end`)
- Opens with `SlashWipe` (`colorA={C.orange}`, `colorB={C.blue}`) + `sfx-whoosh-clean.mp3`.
- **2 Photo Beats:** Quick hero/alternate angle (`slideLeft`) → switches cleanly into the **Full Colorway / Variant Lineup** (`mode="popUp"`) right as the VO mentions color choices!
- **Animated Color Swatch Pills (`marginTop: 14` below headline):** Small crisp white pills with real color dots (`13px` circle) that gently pulse sequentially (`scale 1.0 -> 1.12 -> 1.0` wave) as the VO praises the color options.
- **Clean Single-Line Closing CTA (`top: 996`, synced to closing VO phrase):**
  - Orange Shopee-native gradient (`linear-gradient(135deg, #EE4D2D, #FF6633)`), gentle heartbeat pulse (`ctaBeat`), sweeping diagonal specular light shine (`shineX`), animated bouncing downward SVG arrow (`arrowY`), and EXACT text:
  - **`CEK DETAILNYA DI KERANJANG BAWAH`** (+ bouncing `↓` icon).
  - ZERO extra sub-lines, ZERO warranty/discount/store spam!

---

## 4. Zero-Bug Remotion Rules

- **NO CSS `transition` or `@keyframes`:** 100% of animation MUST use `useCurrentFrame()`, `spring()`, and `interpolate(..., clamp)`.
- **Dynamic `key` on Beat Swaps:** Always pass `key={`s2-${idx}`}` to `DynamicProduct` and headline wrappers so React cleanly re-mounts and triggers entrance animations on each angle switch.
- **No Text Wrapping Collisions:** Use `whiteSpace: "nowrap"` on `Anton` display headlines and keep each headline concise (3–5 short words, `fontSize: 54..72`) so it never overflows `SAFE_W = 780px`.
- **No Unreferenced Assets:** Every image inside `public/<slug>/studio/` must be used, and every `staticFile()` path must exist on disk.
