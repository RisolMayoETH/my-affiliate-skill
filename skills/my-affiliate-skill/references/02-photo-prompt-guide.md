# 02 — Muse Single-Shot HD Photo Prompt Engineering Manual (PRIMARY — Solid Chroma-Key Green + Preserved Shadow)

> **2.0.0-rc.4** — For new briefs, follow references 15 and 16 in the skill. Use one complete video by default. The selected palette overrides legacy color examples, including CTA colors. Product color, key screen and swatches remain unchanged.

> **v2 scope.** Studio photo instructions use green as the default. For green products substitute magenta #FF00FF throughout the prompt and processing steps. For conflicting colors use a reviewed matte. Presets 7–10 use independent media layouts. In A/B mode change only the declared variable.

This guide defines the **exact primary methodology** for turning messy Shopee/marketplace product screenshots into **6 to 8 razor-sharp, 100% faithful, uncropped studio HD photographs on a solid flat chroma-key green background** — **1 single image per prompt (`3:4`)** inside **Muse** (or Gemini/Nano Banana) so every frame has **4× higher native HD resolution** and **exact 1:1 fidelity**. The product's **own soft contact shadow is generated into the image and preserved** through chroma-key cutout, then composited over the **selected solid video backdrop** with **zero white spotlight circle**, **zero green fringe**, and **no template `drop-shadow`** (approved 2026-12-22).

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
6. **Fill Out the Product Identity Lock Card:** Lock exact silhouette, Category (`#1–#8`), Visual Track (`Women Mode` vs `General Mode`), verified vs unverified claims, proof shot map, and chroma-key screen (`solid chroma-key green` default; magenta `#FF00FF` only for neon-green products) using [09-category-and-women-audience-engine.md](./09-category-and-women-audience-engine.md).

---

## Step 2: The 4 Non-Negotiable Rules of Muse Single-Shot HD Prompts

### Rule A — 1 Image = 1 Full Uncropped HD Angle (`3:4` Vertical)
- Deliver **6 to 8 separate copy-paste prompts (`Shot 1..Shot 8`)**, each generating **1 single high-resolution commercial studio photo** (`aspect ratio 3:4`, **NEVER** a collage or multi-panel grid).
- **The 99% Fidelity Anchor Trick (CRITICAL FOR MUSE):**
  1. First upload **1–2 cleanest Shopee product photos** from `ref-photos/` into Muse and run **Shot 1 — Clean Hero Anchor (`studio/01-hero-34.png`)**. This strips away all Shopee stickers, promo banners, and cluttered backgrounds while preserving 100% of the real product!
  2. Then attach the clean **Shot 1** result (alongside 1 clean detail ref photo if needed) as your **primary reference in Muse** when generating **Shots 2–8**! Because Muse no longer sees noisy Shopee text/banners, every angle stays **99% identical** in shape, color, handle/logo, and material!

### Rule B — 100% Solid Flat Chroma-Key Green Background (Built-In Shadow Preserved)
NEVER generate on white. A gray shadow on white cannot be separated cleanly and shows up as a pale patch around the product.

Every single prompt MUST explicitly enforce:
- `"100% solid flat chroma-key green background — uniform pure green edge-to-edge with ZERO gradient, ZERO vignetting, ZERO dark corners"`
- `"ZERO Shopee banners, ZERO text, ZERO stickers, ZERO numbers, ZERO watermarks, ZERO tables, ZERO walls, ZERO room props, ZERO hands"`
- `"Color-neutral front softbox lighting on the product so WHITE, CREAM, BEIGE, and METALLIC surfaces preserve 100% true original colors with ZERO green tint/color cast, plus the product's own soft subtle realistic contact shadow directly beneath it (this built-in shadow is kept, not removed)"`

> **How the Cutout Works (ZERO Moving Box, Shadow Kept!):**
> `python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>` chroma-keys **only the solid green** away: the product becomes a transparent PNG (same stem, .png extension as the input) while its **built-in contact shadow is preserved semi-transparent and natural**, with despill and **no green fringe** on the edges. Only the product + its real shadow move during slides, tilts, and swipes over the selected solid backdrop — **zero moving rectangle, zero white circle, zero green color cast**. Templates add **no `drop-shadow`** on top.

### Rule C — ALWAYS 100% Full Uncropped Product (ZERO Macro / Cropped Prompts!)
- **NEVER write:** `"macro close-up"`, `"extreme close-up"`, `"close-up detail shot"`, `"tight crop"`, `"cropped front view"`.
- **ALWAYS write:** `"Show 100% COMPLETE, FULL, UNCROPPED product centered in frame with generous 20% empty solid chroma-key green margin on ALL 4 SIDES. Never clip or cut off any edge, handle, strap, or tip."`
- **How to show close-up details:** Shoot the **entire full product** in razor-sharp HD angled so the detail faces the lens, then zoom in smoothly inside Remotion (`mode="detailZoom"`).

### Rule D — Strict 1:1 Product Fidelity Lock
- Every prompt MUST lock: `"STRICT 1:1 FIDELITY to the reference image: keep exact shape, proportions, material texture, motif/print, hardware/handles, logo placement, and true original colorway — ZERO redesign, ZERO added parts, ZERO green color cast on the product."`
- **Inspect before render:** compare every generated shot against the real product; if shape/color/details drift, **regenerate — never force a wrong image into render**.

### Rule E — Mandatory PRODUCT QUALITY CONTROL Block (verbatim in EVERY prompt)

Paste this block, unchanged, into every Shot 1–8 prompt (it is already embedded in the templates in Step 3):

```text
PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
```

---

## Step 3: Ready-to-Paste 8 Single-Shot Muse HD Prompts (PRIMARY TEMPLATE)

When responding to user screenshots, fill in the exact visual traits and output **6–8 clean fenced blocks** ready for instant copy-paste into Muse:

1. **Shot 1 — Clean Hero Anchor (`studio/01-hero-34.png`) *(Generate FIRST & reuse as Muse Reference!)***
   ```text
   Single ultra-sharp HD commercial e-commerce studio photograph (vertical 3:4, NOT a grid/collage) of the EXACT product in the reference image ([EXACT PRODUCT NAME & KEY VISUAL DETAILS]). Remove all Shopee banners, text, stickers, badges, and colored backgrounds. STRICT 1:1 FIDELITY: preserve 100% identical shape, proportions, material texture, hardware/details, and true original colors — zero redesign. Photographed at an appealing commercial 3/4 front hero angle, showing 100% COMPLETE FULL UNCROPPED product centered on a 100% solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting, zero dark corners) with 20% empty solid chroma-key green margin on all 4 sides. Color-neutral front softbox studio lighting keeping exact true product colors with zero green tint/color cast on light or white surfaces, soft subtle realistic contact shadow directly beneath the product only (built-in shadow, kept through cutout), zero text, zero watermarks, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
2. **Shot 2 — Straight Side Profile (`studio/02-side-profile.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) matching the EXACT product from Shot 1 ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — identical shape, material finish, hardware, and true original colorway, zero redesign. Straight clean side profile view clearly showing complete silhouette, depth/thickness, and proportions from end to end. 100% COMPLETE FULL UNCROPPED product centered on a solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting) with 20% empty solid chroma-key green margin on all 4 sides. Color-neutral front softbox lighting (zero green tint/color cast on the product), soft subtle realistic contact shadow directly beneath the product only (built-in shadow, kept through cutout), zero text, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
3. **Shot 3 — Elevated HD Key-Detail View (`studio/03-key-detail.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Elevated front-top 3/4 studio view angled so [KEY FUNCTIONAL SURFACE/TEXTURE, e.g., honeycomb interior / breathable mesh upper / open compartment] is razor-sharp in HD (for later digital zoom) while keeping 100% COMPLETE FULL UNCROPPED product inside the frame. Solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting) with 20% empty solid chroma-key green margin on all 4 sides. Color-neutral front softbox lighting (zero green tint/color cast on the product), soft subtle realistic contact shadow directly beneath the product only (built-in shadow, kept through cutout), zero text, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
4. **Shot 4 — Full Variant / Size Lineup (`studio/04-lineup.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]) showing [ALL REAL VARIANTS / SIZES / COLORWAYS FROM SCREENSHOTS] neatly arranged side-by-side or cleanly nested in a balanced studio lineup. STRICT 1:1 FIDELITY on every unit — identical design, textures, and proportions. Every single item 100% COMPLETE FULL UNCROPPED with 18–20% empty solid chroma-key green margin on all 4 sides (even edge-to-edge, zero vignetting). Color-neutral front softbox lighting (zero green tint/color cast on the products), soft subtle realistic contact shadows directly beneath each item only (built-in shadows, kept through cutout), zero text, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
5. **Shot 5 — Dynamic Grounded Studio Tilt (`studio/05-dynamic-tilt.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Dynamic angled 3/4 studio hero pose tilted gracefully to show dimensional form and craftsmanship cleanly, product grounded (not floating) with its soft contact shadow directly beneath it, 100% COMPLETE FULL UNCROPPED product centered on a solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting) with 20% empty solid chroma-key green margin on all 4 sides. Color-neutral front softbox lighting (zero green tint/color cast on the product), soft subtle realistic contact shadow directly beneath the product (built-in shadow, kept through cutout), zero text, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
6. **Shot 6 — Clean Action / Functional Proof (`studio/06-usage-proof.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Show [CLEAN FUNCTIONAL PROOF OR SECOND COLORWAY, e.g., single neat sunny-side-up egg gliding cleanly inside the pan / bottle open with cap placed neatly beside it / alternate colorway hero] while keeping the 100% COMPLETE FULL UNCROPPED product inside the frame on a solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting) with 20% empty solid chroma-key green margin on all 4 sides. Color-neutral front softbox lighting (zero green tint/color cast on the product), soft subtle realistic contact shadow directly beneath the product only (built-in shadow, kept through cutout), zero text, zero extra cluttered props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
7. **Shot 7 — Underside / Rear Ergonomic View (`studio/07-rear-base.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Clean rear or underside 3/4 view clearly showcasing [REAR/BASE FEATURE, e.g., flat multi-stove induction heat base / anti-slip outsole tread / ergonomic back straps] while keeping the 100% COMPLETE FULL UNCROPPED product centered on a solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting) with 20% empty solid chroma-key green margin on all 4 sides. Color-neutral front softbox lighting (zero green tint/color cast on the product), soft subtle realistic contact shadow directly beneath the product only (built-in shadow, kept through cutout), zero text, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```
8. **Shot 8 — Opposite 3/4 Texture Showcase (`studio/08-alt-34.png`)**
   ```text
   Single ultra-sharp HD commercial studio photograph (vertical 3:4, NOT a grid) of the EXACT same product ([EXACT PRODUCT NAME]). STRICT 1:1 FIDELITY — zero redesign. Opposite-side 3/4 studio hero angle with crisp color-neutral softbox highlights emphasizing [EXTERIOR MATERIAL FINISH / THIRD COLORWAY, e.g., hammered stainless sheen & rivets / corduroy weave / matte waterproof shell]. 100% COMPLETE FULL UNCROPPED product centered on a solid flat chroma-key green background (uniform pure green edge-to-edge, zero gradient, zero vignetting) with 20% empty solid chroma-key green margin on all 4 sides. Zero green tint/color cast on light/white surfaces, soft subtle realistic contact shadow directly beneath the product only (built-in shadow, kept through cutout), zero text, zero props, zero hands. PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
   ```

---

## Step 4: Category-Specific 8-Shot Playbooks

| Category | Shots 1–4 (Core) | Shots 5–8 (Dynamic & Proof) |
|---|---|---|
| **Cookware / Homeware** | 1. Hero 3/4 anchor · 2. Straight side depth profile · 3. Elevated high-angle interior texture · 4. Full size/piece lineup | 5. Dynamic grounded tilt · 6. Clean usage proof (e.g., gliding egg inside pan) · 7. Underside flat heat base · 8. Opposite 3/4 exterior finish |
| **Shoes / Sandals / Clogs** | 1. Hero pair 3/4 anchor · 2. Straight side sole profile · 3. Elevated front-top mesh/strap view · 4. Full 3–4 colorway row | 5. Dynamic grounded stride tilt · 6. Alternate colorway B pair · 7. Tilted pair showing full anti-slip outsole · 8. Rear 3/4 heel & collar view |
| **Backpacks / Clutches / Bags** | 1. Hero straight front anchor · 2. 3/4 side depth profile · 3. Unzipped/open full bag showing tidy interior · 4. Full colorway lineup | 5. Dynamic grounded tilt · 6. Alternate colorway B hero · 7. Rear ergonomic straps/pocket view · 8. Opposite 3/4 fabric weave highlight |
| **Tumblers / Bottles** | 1. Hero upright anchor · 2. Two-tone/pair side-by-side · 3. Elevated 3/4 handle & lid detail · 4. Full 4–5 color family row | 5. Dynamic tilted bottle with cool droplets · 6. Open bottle with cap placed cleanly beside it · 7. Underside/base & slim silhouette · 8. Brushed/alternate colorway hero |
| **Tech / Cables / Gadgets** | 1. Hero 3/4 complete unit anchor · 2. Side thickness profile · 3. Elevated 3/4 buttons/ports/connectors · 4. Complete kit + accessories neatly laid out | 5. Dynamic grounded tilt · 6. Active lit LED/display state (full unit) · 7. Rear vents/mount/ports view · 8. Opposite 3/4 finish highlight |
| **Women's Apparel (Baju / Blouse / Dress / Outerwear)** | 1. 3D invisible ghost-mannequin front hero (never crumpled flat!) · 2. Side waist & sleeve drape profile · 3. Elevated collar/button/fabric weave view · 4. Full colorway lineup | 5. Gentle angled drape · 6. Alternate colorway front hero · 7. Straight back cut & seam view · 8. Opposite 3/4 hem & texture finish |
| **Women's Bottoms (Celana Kulot / Jeans / Rok)** | 1. Full-length highwaist front silhouette · 2. Side wide-leg drape profile · 3. Elevated waistband/pleat/pocket view · 4. Full colorway/size row | 5. Angled graceful stride pose · 6. Alternate colorway hero · 7. Clean back cut & pockets view · 8. Opposite 3/4 fabric texture |
| **Women's Shoes (Heels / Flatshoes / Loafers / Sandals)** | 1. 3/4 hero pair anchor · 2. Straight side heel & arch profile · 3. Top-down toe-box slimming angle · 4. Full colorway lineup | 5. Dynamic grounded stride tilt · 6. Alternate colorway pair · 7. Outsole tread & grip view · 8. Rear heel collar & cushioned insole view |
| **Beauty / Skincare / Personal Care** | 1. Upright hero bottle/tube anchor · 2. Clean side slimness profile · 3. Elevated pump/cap/applicator view · 4. Full shade/variant lineup | 5. Gentle tilted hero · 6. Open bottle with clean applicator/cap beside · 7. Back packaging & label clarity · 8. Opposite 3/4 glossy/matte finish |
| **Home Essentials / Bedding / Organizers** | 1. 3D hero form anchor · 2. Side depth/fold profile · 3. Elevated weave/stitch/latch detail · 4. Full motif/size lineup | 5. Dynamic folded/unfolded state · 6. Open compartment/usage proof · 7. Underside/rear support structure · 8. Opposite 3/4 finish showcase |

---

## Step 5: Green Chroma-Key Cutout (`scripts/chroma-key-green-shadow.py` — MANDATORY!)

**NEVER skip this step!** Dropping raw green-background JPG/PNGs directly into Remotion shows a moving green rectangle during transitions (`swipeIn`, `whipRight`, `popTilt`).

```bash
python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>
```
*(Paths are relative to the skill folder; e.g. `<output-dir>` = `<project>/public/<slug>/studio`.)*

What `chroma-key-green-shadow.py` does:
- Estimates alpha from green or magenta dominance. Similar product colors may also be removed. Inspect the result.
- **Preserves the product's built-in contact shadow semi-transparent and natural**, so the product sits grounded on the selected solid backdrop with no template `drop-shadow` needed (and none may be added — a doubled shadow reads as a black smudge).
- **Despills** green spill from product edges: **no green fringe**, clean flawless edges.
- Writes one **transparent PNG per input image, same stem, .png extension**, into `<output-dir>`, ready for all 6 studio templates. Never crop the preserved shadow off when trimming margins.
- **QC after cutout:** zoom into the area under the product in every PNG — no black marks/patches, soft natural shadow, entire bottom surface visible, clean edges. Regenerate the source shot if it fails; do not patch over it in the template.

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.

---

## Optional Secondary Fallback: 2×2 Studio Grid Mode (Only When Explicitly Requested)

If the user explicitly asks for fast 2-image batch generation (4 panels per image), provide 2 prompts of a `2x2` grid (`3:4`, razor-thin white divider, 18% solid chroma-key green margin per panel, 100% uncropped, PRODUCT QUALITY CONTROL block included) and slice them with:
```bash
node scripts/slice-2x2-grid.mjs "<gridA.jpg>" "<project>/public/<slug>/studio" 1
node scripts/slice-2x2-grid.mjs "<gridB.jpg>" "<project>/public/<slug>/studio" 5
```
*(Then run `python3 scripts/chroma-key-green-shadow.py <sliced-dir> <output-dir>` on the sliced folder so only the green is removed and each panel's built-in shadow is preserved.)*
