# 02 — Muse Single-Shot HD Photo Prompt Engineering Manual (PRIMARY)

This guide defines the **exact primary methodology** for turning messy Shopee/marketplace product screenshots into **6 to 8 razor-sharp, 100% faithful, uncropped, pure-white `#FFFFFF` studio HD photographs** — **1 single image per prompt (`3:4`)** inside **Muse** (or Gemini/Nano Banana) so every frame has **4× higher native HD resolution** and **exact 1:1 fidelity** to the real product.

> **Why Muse Single-Shot HD (`1 image = 1 angle`) Beats 2×2 Grids:**
> Squeezing 4 panels into one image splits the generator's pixels and attention by 4×, causing soft textures, drifted handles/logos, or accidental edge cropping. Generating **1 full uncropped HD angle per prompt** in Muse produces ultra-crisp commercial sharpness, rock-solid 1:1 fidelity to the real Shopee item, and zero grid-slicing artifacts!

---

## Step 1: Forensic Product Analysis (Before Writing Any Prompt)

Inspect EVERY screenshot the user provides and extract an exact factual inventory:
1. **Exact Product Identity:** Exact silhouette, proportions, handles/rivets/straps/buckles/sole/ports/logo placement.
2. **Exact Material & Texture:** Hammered stainless steel + laser-etched honeycomb interior, matte EVA foam, ribbed corduroy fabric, breathable woven mesh, smooth PU leather, printed microtex cotton, etc.
3. **Exact Colorways & Variants:** List ONLY colors/sizes actually visible in the screenshots.
4. **Key Functional Proofs:** What visual angle proves the benefit? (e.g., fried egg sliding on honeycomb pan, anti-slip outsole tread, open bag interior, flat induction heat base, full size/color lineup).
5. **What to STRIP Out:** Remove all Shopee banners, orange promo frames, price badges, `"COD"`, `"Gratis Ongkir"`, seller watermarks, hands, tables, and busy rooms.

---

## Step 2: The 4 Non-Negotiable Rules of Muse Single-Shot HD Prompts

### Rule A — 1 Image = 1 Full Uncropped HD Angle (`3:4` Vertical)
- Deliver **6 to 8 separate copy-paste prompts (`Shot 1..Shot 8`)**, each generating **1 single high-resolution commercial studio photo** (`aspect ratio 3:4`, **NEVER** a collage or multi-panel grid).
- **The 99% Fidelity Anchor Trick (CRITICAL FOR MUSE):**
  1. First upload **1–2 cleanest Shopee product photos** from `ref-photos/` into Muse and run **Shot 1 — Clean Hero Anchor (`studio/01-hero.png`)**. This strips away all Shopee stickers, promo banners, and cluttered backgrounds while preserving 100% of the real product!
  2. Then attach the clean **Shot 1** result (alongside 1 clean detail ref photo if needed) as your **primary reference in Muse** when generating **Shots 2–8**! Because Muse no longer sees noisy Shopee text/banners, every angle stays **99% identical** in shape, color, handle/logo, and material!

### Rule B — 100% Seamless Pure Solid White `#FFFFFF` Background
Every single prompt MUST explicitly enforce:
- `"100% seamless pure solid white (#FFFFFF) studio cyclorama background"`
- `"ZERO Shopee banners, ZERO text, ZERO stickers, ZERO numbers, ZERO watermarks, ZERO tables, ZERO walls, ZERO room props, ZERO hands"`
- `"Bright even commercial softbox lighting with ONLY a subtle soft natural studio contact shadow directly underneath the base"`

> **Why Keep Muse Prompts Pure `#FFFFFF` Even Though Remotion Uses Full Sky-Blue Gradient Backdrops?**
> 1. **Zero box seams:** AI generators rarely render a uniform sky-blue edge-to-edge fill — slight corner vignetting creates visible rectangular borders when composited.
> 2. **Zero blue color cast:** A blue studio backdrop reflects blue light onto white, cream, or metallic product surfaces, distorting real product colors.
> 3. **1 photo set → all 5 styles:** Keeping studio photos pure `#FFFFFF` lets `scripts/prep-single-shots.mjs` cleanly convert them into **transparent RGBA cutout PNGs** (auto-using `rembg` if installed, or built-in zero-dependency BFS white-floor cutout + de-fringe) so products sit directly on any Sky-Blue gradient with **zero white spotlight circle** and **zero blue edge fade**.

### Rule C — ALWAYS 100% Full Uncropped Product (ZERO Macro / Cropped Prompts!)
- **NEVER write:** `"macro close-up"`, `"extreme close-up"`, `"close-up detail shot"`, `"tight crop"`, `"cropped front view"`.
- **ALWAYS write:** `"Show 100% COMPLETE, FULL, UNCROPPED product centered in frame with generous 20% empty pure-white (#FFFFFF) margin on ALL 4 SIDES. Never clip or cut off any edge, handle, strap, or tip."`
- **How to show close-up details:** Shoot the **entire full product** in razor-sharp HD angled so the detail faces the lens, then zoom in smoothly inside Remotion (`mode="detailZoom"`).

### Rule D — Strict 1:1 Product Fidelity Lock
- Every prompt MUST lock: `"STRICT 1:1 FIDELITY to the reference image: keep exact shape, proportions, material texture, motif/print, hardware/handles, logo placement, and colorway — ZERO redesign, ZERO added parts."`

---

## Step 3: Ready-to-Paste 8 Single-Shot Muse HD Prompts (PRIMARY TEMPLATE)

When responding to user screenshots, fill in the exact visual traits and output **6–8 clean fenced blocks** ready for instant copy-paste into Muse:

1. **Shot 1 — Clean Hero Anchor (`studio/01-hero-34.png`) *(Generate FIRST & reuse as Muse Reference!)***
   ```text
   Single ultra-sharp HD commercial e-commerce studio photograph (vertical 3:4, NOT a grid/collage) of the EXACT product in the reference image ([EXACT PRODUCT NAME & KEY VISUAL DETAILS]). Remove all Shopee banners, text, stickers, badges, and colored backgrounds. STRICT 1:1 FIDELITY: preserve 100% identical shape, proportions, material texture, hardware/details, and colors — zero redesign. Photographed at an appealing commercial 3/4 front hero angle, showing 100% COMPLETE FULL UNCROPPED product centered on a pure solid white (#FFFFFF) seamless background with 20% empty white margin on all 4 sides. Bright softbox studio lighting, subtle natural contact shadow directly underneath only, zero text, zero watermarks, zero props, zero hands.
   ```
2. **Shot 2 — Straight Side Profile (`studio/02-side-profile.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) matching the EXACT product from Shot 1 ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — identical shape, material finish, hardware, and colorway, zero redesign. Straight clean side profile view clearly showing complete silhouette, depth/thickness, and proportions from end to end. 100% COMPLETE FULL UNCROPPED product centered on a pure solid white (#FFFFFF) seamless background with 20% empty white margin on all 4 sides, softbox lighting, subtle contact shadow directly underneath only, zero text, zero props, zero hands.
   ```
3. **Shot 3 — Elevated HD Key-Detail View (`studio/03-key-detail.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Elevated front-top 3/4 studio view angled so [KEY FUNCTIONAL SURFACE/TEXTURE, e.g., honeycomb interior / breathable mesh upper / open compartment] is razor-sharp in HD (for later digital zoom) while keeping 100% COMPLETE FULL UNCROPPED product inside the frame. Pure solid white (#FFFFFF) seamless background with 20% white margin on all 4 sides, subtle contact shadow directly underneath only, zero text, zero props, zero hands.
   ```
4. **Shot 4 — Full Variant / Size Lineup (`studio/04-lineup.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]) showing [ALL REAL VARIANTS / SIZES / COLORWAYS FROM SCREENSHOTS] neatly arranged side-by-side or cleanly nested in a balanced studio lineup. STRICT 1:1 FIDELITY on every unit — identical design, textures, and proportions. Every single item 100% COMPLETE FULL UNCROPPED with 18–20% empty pure solid white (#FFFFFF) margin on all 4 sides, bright softbox lighting, subtle contact shadows directly underneath only, zero text, zero props, zero hands.
   ```
5. **Shot 5 — Dynamic Floating Studio Tilt (`studio/05-floating-tilt.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Dynamic angled 3/4 floating studio hero pose tilted gracefully to show dimensional form and craftsmanship cleanly, 100% COMPLETE FULL UNCROPPED product centered on pure solid white (#FFFFFF) seamless background with 20% empty white margin on all 4 sides, subtle soft drop shadow below, bright softbox lighting, zero text, zero props, zero hands.
   ```
6. **Shot 6 — Clean Action / Functional Proof (`studio/06-usage-proof.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Show [CLEAN FUNCTIONAL PROOF OR SECOND COLORWAY, e.g., single neat sunny-side-up egg gliding cleanly inside the pan / bottle open with cap placed neatly beside it / alternate colorway hero] while keeping the 100% COMPLETE FULL UNCROPPED product inside the frame on pure solid white (#FFFFFF) seamless background with 20% white margin on all 4 sides, subtle contact shadow directly underneath only, zero text, zero extra cluttered props, zero hands.
   ```
7. **Shot 7 — Underside / Rear Ergonomic View (`studio/07-rear-base.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Clean rear or underside 3/4 view clearly showcasing [REAR/BASE FEATURE, e.g., flat multi-stove induction heat base / anti-slip outsole tread / ergonomic back straps] while keeping the 100% COMPLETE FULL UNCROPPED product centered on pure solid white (#FFFFFF) seamless background with 20% empty white margin on all 4 sides, bright softbox lighting, subtle contact shadow directly underneath only, zero text, zero props, zero hands.
   ```
8. **Shot 8 — Opposite 3/4 Texture Showcase (`studio/08-alt-34.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Opposite-side 3/4 studio hero angle with crisp softbox highlights emphasizing [EXTERIOR MATERIAL FINISH / THIRD COLORWAY, e.g., hammered stainless sheen & rivets / corduroy weave / matte waterproof shell]. 100% COMPLETE FULL UNCROPPED product centered on pure solid white (#FFFFFF) seamless background with 20% empty white margin on all 4 sides, subtle contact shadow directly underneath only, zero text, zero props, zero hands.
   ```

---

## Step 4: Category-Specific 8-Shot Playbooks

| Category | Shots 1–4 (Core) | Shots 5–8 (Dynamic & Proof) |
|---|---|---|
| **Cookware / Homeware** | 1. Hero 3/4 anchor · 2. Straight side depth profile · 3. Elevated high-angle interior texture · 4. Full size/piece lineup | 5. Dynamic floating tilt · 6. Clean usage proof (e.g., gliding egg inside pan) · 7. Underside flat heat base · 8. Opposite 3/4 exterior finish |
| **Shoes / Sandals / Clogs** | 1. Hero pair 3/4 anchor · 2. Straight side sole profile · 3. Elevated front-top mesh/strap view · 4. Full 3–4 colorway row | 5. Dynamic floating stride tilt · 6. Alternate colorway B pair · 7. Tilted pair showing full anti-slip outsole · 8. Rear 3/4 heel & collar view |
| **Backpacks / Clutches / Bags** | 1. Hero straight front anchor · 2. 3/4 side depth profile · 3. Unzipped/open full bag showing tidy interior · 4. Full colorway lineup | 5. Dynamic floating tilt · 6. Alternate colorway B hero · 7. Rear ergonomic straps/pocket view · 8. Opposite 3/4 fabric weave highlight |
| **Tumblers / Bottles** | 1. Hero upright anchor · 2. Two-tone/pair side-by-side · 3. Elevated 3/4 handle & lid detail · 4. Full 4–5 color family row | 5. Dynamic tilted bottle with cool droplets · 6. Open bottle with cap placed cleanly beside it · 7. Underside/base & slim silhouette · 8. Brushed/alternate colorway hero |
| **Tech / Cables / Gadgets** | 1. Hero 3/4 complete unit anchor · 2. Side thickness profile · 3. Elevated 3/4 buttons/ports/connectors · 4. Complete kit + accessories neatly laid out | 5. Dynamic floating tilt · 6. Active lit LED/display state (full unit) · 7. Rear vents/mount/ports view · 8. Opposite 3/4 finish highlight |

---

## Step 5: Transparent Cutout PNG Cleanup for Muse Single-Shot HD (`scripts/prep-single-shots.mjs`)

Even when Muse generates pure `#FFFFFF` studio backgrounds, compositing with `mixBlendMode: "multiply"` on a Sky-Blue gradient causes either a visible white spotlight circle or blue-washed/faded product edges.

Run the primary single-shot processor (converts pure-`#FFFFFF` backgrounds into **TRUE transparent RGBA cutout PNGs** without slicing or downscaling):
```bash
node scripts/prep-single-shots.mjs "<input-muse-shots-dir>" "<project>/public/<slug>/studio" 1
```
What `prep-single-shots.mjs` does automatically:
- If Python `rembg` + `pillow` are installed: runs **AI Transparent Cutout with alpha matting** (best for pure-white products on white backgrounds).
- Otherwise: runs a **zero-dependency built-in Node + FFmpeg cutout** (4-edge BFS pure-white flood-fill + enclosed pure-white hole removal + 2-pass boundary white-matte de-fringe, keeping cream/off-white products 100% opaque!).
- Keeps native Muse HD resolution (only gently upscales with Lanczos if `< 1080px` wide).
- Outputs cleanly numbered transparent PNGs (`01-*.png..08-*.png`) ready for all 5 Remotion Sky-Blue templates. *(Pass `--no-cutout` only if you explicitly want legacy solid-`#FFFFFF` output.)*

---

## Optional Secondary Fallback: 2×2 Studio Grid Mode (Only When Explicitly Requested)

If the user explicitly asks for fast 2-image batch generation (4 panels per image), provide 2 prompts of a `2x2` grid (`3:4`, razor-thin white divider, 18% white margin per panel, 100% uncropped) and slice them with:
```bash
node scripts/slice-2x2-grid.mjs "<gridA.jpg>" "<project>/public/<slug>/studio" 1
node scripts/slice-2x2-grid.mjs "<gridB.jpg>" "<project>/public/<slug>/studio" 5
```
