# 05 — Gate 0 Script QA, Visual QC, Windows-Safe BT.709 + Loudness Render, RenderKit ZIP & Drive Delivery

> **2.0.0-rc.3** — For new briefs, follow references 15 and 16 in the skill. Use one complete video by default. The selected palette overrides legacy color examples, including CTA colors. Product color, key screen and swatches remain unchanged.

Shopee Video re-encodes uploaded MP4s aggressively. Every video must clear **Gate 0 (Script Quality)** before VO generation and **Gates 1–4 (Visual & Technical Quality)** before final delivery.

---

## Gate 0 — Pre-VO Script Quality Control (Before Generating Audio or Editing TSX)

Before running `generate-vo.mjs` / `generate-vo-edge.py` or authoring a Remotion composition, execute the **10-Category Script QA Rubric** in [08-creative-variation-and-script-qa.md](./08-creative-variation-and-script-qa.md):
- [ ] **Total Score `>= 80 / 100`** (evaluated on actual persuasive, natural, factual quality — NOT template compliance).
- [ ] **Credibility `>= 9 / 10`** (hard gate: zero fabricated personal experiences, fake comments, fake urgency/scarcity, or unseen specs).
- [ ] **No single category `< 7 / 10`** — revise and re-score before proceeding to Gate 1.

---

## Gate 1 — Mandatory Visual Keyframe Verification (Before Final Render or ZIP)

Never ship a video or RenderKit ZIP blind! Always run:
1. **TypeScript Check:** `npx tsc --noEmit` → MUST exit `0`.
2. **Extract 6–8 Verification Keyframes** using `npx remotion still` across all active beats + every beat swap.
3. **Inspect every keyframe. Check Styles 1–6 against the chosen palette in production.json. For presets 7–10 inspect the real media, title size and CTA** visually and verify:
   - [ ] Green-chroma-key transparent cutout PNGs (`python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>`) sit directly on the **selected solid backdrop (seamless in every scene, no gradient)** with **no template `drop-shadow`** — **verify on mid-transition frames (`swipeIn`, `whipRight`, `popTilt`) that ZERO rectangular box moves with the product, ZERO white spotlight circle appears, and ZERO green fringe/halo/tint washes white/cream product edges**.
   - [ ] **Zoom into the area under the product in EVERY shot/scene:** no black marks, black patches, or dark artifacts underneath; the preserved built-in shadow is soft, subtle, and natural (not excessive, product not floating, not doubled by any template shadow); edges clean and flawless; entire bottom surface clearly visible.
   - [ ] Product fills the center stage cleanly (portrait `3:4` container sized generously at `920–960 × 920–940` for strong mobile impact; **+30% in Style 2–5, original size in Style 1**) with ZERO clipped edges, **never covering on-screen text**; annotation labels only in empty space, never over the product.
   - [ ] **Anti-AI-Pill Taste Audit:** ZERO generic Tailwind/SaaS rounded white pill chips with `✓` circles, ZERO top story progress bars (Style 3), ZERO green benchmark bars or `✕`/red slash overlays (Style 5), ZERO `"Stop scroll"` text (Style 4), and clean proportional display fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `Instrument Serif`, `Outfit + Caveat`, `Space Grotesk`, `Anton`).
   - [ ] All headlines, callouts, pointers and closing CTA remain visible, inside **`x=135..915`**. Use conservative **`y=218..1118`** for unshifted layouts; Style 1 intentionally defaults to +192px, so inspect actual app overlays and reduce the offset if critical content is obscured (0 restores the conservative zone). Keep **ZERO mid-video bottom bars**.
   - [ ] Closing CTA enters early in Scene 4 (`~4.5–5.8s` hold), reads in 1 clean line with animated **bottom-left arrow (`↙`)**, and has ZERO hard-sell or promo/warranty/SKU spam.

---

> **DEPRECATED — historical only, do NOT use for new production:** the old pipeline (Sky-Blue `#87CEEB` photo background, gradient video backdrop, template CSS `drop-shadow`, `scripts/prep-single-shots.mjs`) was replaced on 2026-12-22 by the green chroma-key + preserved-shadow pipeline described here.

## Gate 2 — MP4

Run `npm run render` from the generated project. The renderer uses a unique staging
folder and local CLI, H.264, limited range BT.709, yuv420p and stereo AAC.
No saturation boost. Audio applies +3 dB and a limiter with automatic makeup disabled.
Run `npm run qc` after encoding. Check loudness by ear on a phone as well.
A passing sample peak does not establish integrated loudness or true peak.

## Gate 3 — Portable RenderKit

Run `npm run kit` from the generated project. The manifest supplies the file list.
Check dynamic media and extraAssets against the source. Do not include secrets, raw
screenshots or unrelated files. Validate the extracted ZIP with `npm ci` and
`npm run check`. For a full delivery test run `npm run render` there.

## Gate 4 — Delivery

Return the requested file. Use Drive folder **Affiliate Not Render** only when
requested. Verify the destination before replacing a previous version.
