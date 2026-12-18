# 02 — Screenshot-to-Prompt Photo Engineering Manual

This guide defines the **exact methodology** for turning messy Shopee/marketplace product screenshots into **4 to 8 razor-sharp, uncropped, pure-white `#FFFFFF` studio photographs** using 1–2 prompts (2×2 grids) that blend seamlessly into Remotion via `mixBlendMode: "multiply"`.

---

## Step 1: Forensic Product Analysis (Before Writing Any Prompt)

Open and read EVERY screenshot the user provides. Extract an exact inventory:
1. **Exact Product Identity:** Exact shape, proportions, lid/cap/strap/buckle/sole/port/logo placement.
2. **Exact Material & Texture:** Matte EVA foam, ribbed corduroy fabric, breathable woven mesh, brushed stainless steel, braided nylon cable, smooth PU waterproof leather, printed microtex cotton, etc.
3. **Exact Colorways & Accents:** List every color shown in the screenshots accurately (e.g., *Matte Black with silver chevron logo*, *Cream/Beige with tan footbed*, *Sage Green botanical leaf print*).
4. **Key Functional Features to Showcase Across Angles:**
   - What makes a buyer click? (e.g., outsole anti-slip tread, open laptop compartment, detachable lid/straw, 4-color lineup, thick ergonomic midsole, rear padded straps).
5. **What to STRIP Out:** Remove all marketplace banners, Shopee frames, Indonesian price tags, watermark logos, `"COD"`, `"Gratis Ongkir"`, messy bedroom/table backgrounds, and hands/models unless required.

---

## Step 2: The 4 Non-Negotiable Rules of Studio Grid Prompts

### Rule A — 2×2 Grid Format (`3:4` Vertical Aspect Ratio)
- Always generate **1 image = 2×2 grid = 4 cleanly separated panels** (thin clean white gutter between quadrants, ZERO black borders, ZERO thick gray grid frames).
- Provide **2 prompts (Grid A = Panels 1–4, Grid B = Panels 5–8)** for 8 total HD angles. (Use 1 prompt / 4 angles only if the user asks for a quick single-grid run.)
- Always specify **`aspect ratio 3:4`** so each individual panel has generous vertical studio space when sliced.

### Rule B — 100% Seamless Pure Solid White `#FFFFFF` Background
Every prompt MUST explicitly enforce:
- `"100% seamless pure solid white #FFFFFF studio cyclorama background"`
- `"Zero gray tint, zero off-white, zero beige/blue cast, zero gradients, zero tables, zero desks, zero walls, zero room props, zero hands"`
- `"Only a very soft, subtle, natural studio contact shadow directly underneath the base of the product"`
- `"Zero text, zero typography, zero numbers, zero arrows, zero labels, zero watermarks, zero borders"`

Why? Because in Remotion we render the product with `mixBlendMode: "multiply"` over a pure `#FFFFFF` center stage. Pure `#FFFFFF` (`RGB 255,255,255`) becomes **100% invisible** in `multiply` mode, while the product and its soft natural contact shadow sit seamlessly on the canvas without ugly hard cutout edges or rectangular boxes!

### Rule C — ALWAYS 100% Full Uncropped Product (ZERO Macro / Cropped Prompts!)
This is one of the user's strictest preferences:
- **NEVER write:** `"macro close-up"`, `"extreme close-up"`, `"close-up detail shot"`, `"tight crop"`, `"cropped front view"`, `"partial texture shot"`.
- **WHY:** AI image generators obey "close-up" by slicing off the back/top/sides of the product at the panel edge. When placed on a seamless white stage without a box frame, a cropped product floats awkwardly with a hard cut edge!
- **ALWAYS write:**
  - `"100% COMPLETE, FULL, UNCROPPED product visible from edge to edge inside every panel"`
  - `"Generous pure-white #FFFFFF breathing room / margin (at least 15–20% empty white space) on ALL FOUR SIDES of the product in every panel"`
- **HOW TO SHOW DETAILS:** Prompt a crisp **full-product HD angle** oriented so that detail faces the camera (e.g., *full uncropped shoe shown from a front-top 3/4 angle clearly displaying the breathable mesh upper*, or *full uncropped shoe tilted to clearly show the entire anti-slip outsole*), then **zoom in smoothly inside Remotion** (`mode="detailZoom"`, `origin="50% 60%"`).

### Rule D — Strict Visual Consistency With Reference Screenshots
- Tell the image generator explicitly: `"Strictly preserve the exact design, proportions, material texture, stitching, logo placement, and colors of the uploaded reference product screenshots—do not invent extra logos, buckles, or altered shapes."`

---

## Step 3: Ready-to-Use 2×2 Studio Grid Prompt Templates

Whenever delivering prompts to the user, output them cleanly in fenced code blocks labeled **`Prompt 1 (Grid A — 4 Angle Utama)`** and **`Prompt 2 (Grid B — 4 Angle Variasi & Detail Full HD)`** so the user can copy-paste directly into Gemini / Nano Banana / Imagen / Midjourney with their reference screenshots attached.

### Master Template — Prompt 1 (Grid A: Panels 1–4)
```text
Create a clean 2x2 studio product photography grid (4 equal panels separated only by a razor-thin pure white hairline, aspect ratio 3:4) based strictly on the uploaded reference screenshots of [EXACT PRODUCT NAME & KEY VISUAL DETAILS].

CRITICAL STUDIO RULES FOR ALL 4 PANELS:
- 100% seamless pure solid white (#FFFFFF) studio background in every panel — NO gray cast, NO beige/blue tint, NO gradients, NO wooden tables, NO room interiors, NO hands, NO props.
- EVERY panel MUST show the 100% COMPLETE, FULL, UNCROPPED product in ultra-sharp commercial HD with generous pure-white #FFFFFF margin (at least 18% empty white space) on ALL 4 sides. NEVER crop or cut off any part of the product at any panel edge.
- Clean softbox e-commerce lighting with crisp micro-textures and only a soft subtle natural contact shadow directly beneath the product.
- STRICTLY NO text, NO labels, NO numbers, NO watermarks, NO badges, NO frames.

PANEL LAYOUT:
- Top-Left (Panel 1 — Hero 3/4): Full uncropped [HERO COLORWAY PRODUCT] photographed from an appealing commercial 3/4 front hero angle, centered with generous white margin.
- Top-Right (Panel 2 — Clean Side Profile): Full uncropped [HERO COLORWAY PRODUCT] photographed in a crisp straight side profile showing the complete silhouette, thickness, and proportions from end to end.
- Bottom-Left (Panel 3 — Key Functional Angle, Full Uncropped): Full uncropped [PRODUCT] positioned to clearly showcase [KEY FEATURE, e.g., entire anti-slip outsole / open main compartment / detached lid beside bottle / folded strap & buckle] while keeping 100% of the product completely inside the frame.
- Bottom-Right (Panel 4 — Full Colorway / Variant Lineup): Full uncropped [ALL AVAILABLE COLORWAYS FROM SCREENSHOTS] neatly arranged side-by-side in a balanced horizontal studio row, every unit 100% visible with generous white margins.
```

### Master Template — Prompt 2 (Grid B: Panels 5–8)
```text
Create a second clean 2x2 studio product photography grid (4 equal panels separated only by a razor-thin pure white hairline, aspect ratio 3:4) strictly matching the EXACT same [EXACT PRODUCT NAME] design, materials, and proportions from the uploaded reference screenshots.

CRITICAL STUDIO RULES FOR ALL 4 PANELS:
- 100% seamless pure solid white (#FFFFFF) studio background — NO gray tint, NO desks, NO walls, NO props, NO hands, NO text, NO watermarks, NO borders.
- EVERY panel MUST show the 100% COMPLETE, FULL, UNCROPPED product in sharp HD with generous pure-white #FFFFFF margin on ALL 4 sides. NO macro crops, NO cut-off edges.
- Identical bright commercial softbox lighting and subtle contact shadow directly under the product.

PANEL LAYOUT:
- Top-Left (Panel 5 — Alternate Colorway 1): Full uncropped [SECOND COLORWAY] in a dynamic 3/4 commercial hero angle.
- Top-Right (Panel 6 — Alternate Colorway 2 or Active State): Full uncropped [THIRD COLORWAY or ACTIVE/OPEN STATE, e.g. backpack unzipped with neat laptop peeking out / tumbler with condensation droplets] completely inside the frame.
- Bottom-Left (Panel 7 — Front-Top High Angle for HD Detail Zoom): Full uncropped [HERO COLORWAY] photographed from an elevated front-top studio angle so [FRONT DETAIL, e.g., breathable mesh upper / weave texture / top controls / pattern print] is tack-sharp in HD while the entire product remains 100% uncropped.
- Bottom-Right (Panel 8 — Rear / Back Ergonomic View): Full uncropped [HERO COLORWAY] photographed from a clean rear 3/4 angle showing [BACK DETAIL, e.g., heel pull-tab & contoured sole / padded shoulder straps / rear ports / folded stack], completely centered with pure-white margin.
```

---

## Step 4: Category-Specific 8-Angle Playbooks

Use these proven full-uncropped angle combinations by category:

| Category | Grid A (Panels 1–4) | Grid B (Panels 5–8) |
|---|---|---|
| **Shoes / Sandals / Clogs** | 1. Hero pair 3/4 · 2. Straight side profile (shows sole height) · 3. Pair tilted showing full anti-slip outsole · 4. Full 3–4 colorway lineup | 5. Colorway B full pair · 6. Colorway C full pair · 7. High front-top full pair (for HD mesh/strap zoom) · 8. Rear 3/4 heel/strap view |
| **Backpacks / Clutches / Bags** | 1. Hero straight front · 2. Dynamic 3/4 side depth · 3. Unzipped/open full bag showing tidy interior capacity · 4. Full colorway lineup | 5. Back view showing ergonomic straps/wrist-strap · 6. Colorway B + C pair · 7. High front-3/4 crisp fabric/texture view (full bag!) · 8. Angled floating studio hero |
| **Tumblers / Bottles** | 1. Hero matte colorway upright · 2. Two-tone/pair colorways · 3. Slight dynamic tilt with subtle cool condensation droplets (full bottle!) · 4. Size comparison or 4–5 color lineup | 5. Brushed steel / alternate finish upright · 6. Open bottle with cap placed cleanly beside it · 7. High 3/4 angle showing handle & lid seal (full bottle) · 8. Full color family row |
| **Tech / Cables / Gadgets** | 1. Hero 3/4 complete unit · 2. Coiled/extended full layout showing connectors/ports · 3. Active lit LED/display state (full unit) · 4. Complete kit + included accessories neatly laid out | 5. Side thickness profile · 6. Rear vents/mount/ports view · 7. Elevated 3/4 angle for HD zoom on buttons/connectors · 8. Floating dynamic studio tilt |
| **Bedding / Sprei / Home** | 1. Floating fitted mattress sheet 3/4 view (shows corner elastic bands) · 2. Full set with 2 pillowcases + 2 bolster covers arranged neatly · 3. Top-down flat-lay complete bed set · 4. 3–4 motif folded lineup | 5. Motif B complete floating bed set · 6. Motif C complete floating bed set · 7. Neat folded hotel-style stack showing fabric print · 8. Crisp 3/4 view highlighting corner elastic & weave (full item) |

---

## Step 5: Slicing & White-Floor Cleanup (`scripts/slice-2x2-grid.mjs`)

Never slice 2×2 grids carelessly with raw 50/50 crops, because:
1. Thin divider lines along the middle horizontal/vertical seam will appear as an ugly thin line on one edge of the sliced PNG.
2. AI generators sometimes output `#F8F8F8` or `#FAFAFA` near-white studio corners instead of pure `#FFFFFF`, causing a faint square rectangle when composited with `mixBlendMode: "multiply"`.

Always run the bundled slicer script:
```bash
node scripts/slice-2x2-grid.mjs "<input-grid.jpg>" "<output-studio-dir>" <startIndex>
```
What the script does automatically:
- Splits the 2×2 image into 4 quadrants with a **`2.2%` inner gutter trim** on every side so divider hairlines are completely eliminated.
- Applies a gentle **pure-white edge & near-white levels cleanup** (mapping subtle off-white studio backgrounds `>= 244` cleanly to `#FFFFFF` while preserving crisp product details and natural contact shadows).
- Exports crisp PNGs (`01.png..04.png` or `05.png..08.png`) ready for immediate inspection and descriptive renaming.
