---
name: my-affiliate-skill
description: >-
  Create, audit or revise Indonesian Shopee Video and TikTok affiliate campaigns.
  Use for women's shopping decisions, standalone ideas, color pairing, product screenshot analysis, Muse studio prompts, verified product demos,
  hook or CTA writing, voice-over, vertical Remotion ads, RenderKit delivery
  and performance comparisons. Supports six studio templates and four optional media presets.
compatibility: >-
  Text work needs no tools. Video needs Node 20+, npm, FFmpeg, FFprobe and Chrome.
  Cutouts require Python 3.10+, NumPy, Pillow and SciPy. Online voice requires
  ElevenLabs credentials or an optional Edge TTS installation.
metadata:
  version: "2.0.0-rc.4"
---

# My Affiliate Skill

**Before any visual or video work, read [PANDUAN-AGENT.md](PANDUAN-AGENT.md) and follow its order.**
It overrides every other file on choosing a style and palette: both are drawn by
`node scripts/pick-look.mjs job/brief.json`, never picked by you, and never the legacy blue.

Respond in the user's language. Produce Indonesian consumer copy by default.
Start at the requested phase and stop at the requested deliverable. A script request
does not require images or a render. Resolve paths from the skill directory.
For commands and example inputs see [RUNBOOK.md](RUNBOOK.md).

## Choose a route

Read [01](references/01-rules-and-preferences.md) for truthfulness and safe zones.
For ideas, scripts or production, follow [the buyer workflow](references/15-buyer-workflow.md).
Default to one self-contained video for women, with one concrete purchase decision.
Use context over stereotypes. Consider alternate ideas and hooks internally. Pick one
supported by the original SKU. No numbered episodes, cliffhangers or forced series.
Use product-only AI illustrations or a headless, faceless mannequin where helpful.
Do not treat generated images as real demonstrations. If the source is missing,
mark the draft as illustrative and ask only for the evidence needed to proceed.

Read [09](references/09-category-and-women-audience-engine.md) at intake.
Create a Product Identity Lock Card with visible facts, sources, unknowns, category, audience,
platform, objections, approved claims, and supporting shots. Never treat generated
imagery as evidence of real performance. Ask only for missing inputs needed now.

- Apply [16](references/16-palette-guide.md) to every new visual brief. Run
  `node scripts/pick-look.mjs job/brief.json` once per video. It writes a random style and
  a named palette into the brief. Use a specific style or palette only if the user asks. Preserve the actual product color. Legacy colors apply only to old briefs.
  Use [03](references/03-remotion-editing-architecture.md) for the six visual designs.
  Use [17](references/17-approved-layouts.md) for the approved Style 1–10 typography, framing, sizes and vertical offsets. Verify actual mobile overlays and adapt offsets or framing if needed.
  The palette guide and local gallery map the ten preview choices to stable IDs.
- Optional presets 7–10 share FieldVideo.tsx. Use [12](references/12-product-demonstration.md)
  for real footage or a documented product demonstration. Studio cutout rules apply
  to studio shots only. Respect the user's explicit choice.
- A/B tests keep all but one variable fixed. Exploration changes at least five of eight
  axes. See [14](references/14-experiment-design.md) before creating variants.
- For published results start at [10](references/10-performance-learning.md).

## 1. Prepare shots

For studio read [02](references/02-photo-prompt-guide.md). Produce 6–8 individual
3:4 Muse prompts using the hero shot as anchor, 20% margin, full subject, neutral
lighting and a soft contact shadow. Include the following exact block in each prompt.

```text
PRODUCT QUALITY CONTROL: clean, flawless product edges; no black marks, no black patches, no dark artifacts, and no unwanted objects underneath the product; no black outlines and no unnatural dark areas; a soft, subtle, realistic contact shadow directly beneath the product; the entire bottom surface of the product clearly visible; clean studio product photography; preserve the original design, shape, color, and details exactly; the product must not look like it is floating; no excessive dark shadows.
```

Use magenta #FF00FF for a green product, otherwise green. Replace every screen-color
instruction in the prompt consistently. Use a supplied matte for conflicting colors.
Use 2×2 only if requested. Wait for missing assets if needed.

## 2. Inspect and cut out

Compare each image to the original. Check the underside, logos, color, edges and shadow.
Run `python scripts/chroma-key-green-shadow.py input output --key-color auto` or use
`--mask-dir masks` with grayscale mattes. Reject mismatched images.
If the script refuses a photo, reshoot it on green. Do not switch to another background
remover: it leaves a white patch around the shadow. For a photo that only exists on white,
use `--key-color white`, never for white, cream or gray products. Then run
`node scripts/check-cutout.mjs <studio folder>`; the builder runs it too. Never revive
the legacy blue-key script. Keep original footage intact for field presets.

## 3. Write, score and voice

1. For a new concept, assemble evidence and angles from available inputs as in
   [buyer.json](examples/buyer.json). Use `node scripts/plan-content.mjs buyer.json`
   when available or follow 15 manually. Improve the draft for natural speech.
   Keep the question, matching source, decision method and destination in sync.
   Use [07](references/07-audience-storytelling-and-pacing.md) for audience and
   structure. Pick 3–5 beats in 14–35 seconds at 30 fps.
2. Choose hook and platform CTA with [06](references/06-hook-library-and-layout-variants.md).
   Plan the [opening](references/11-first-three-seconds.md) and a
   [creator voice](references/13-indonesian-creator-personas.md).
3. Apply [08](references/08-creative-variation-and-script-qa.md). Record scores, opening,
   and evidence in qa.json using [qa-buyer.json](examples/qa-buyer.json) for new work.
   Document one skeptical objection, weak line, revision, click reason and destination.
   Require a complete standalone answer and a verified CTA for production. Run `node scripts/check-script.mjs qa.json` if available.
   Require total ≥80, credibility ≥9, each category ≥7 and no unsupported claims.
   Rewrite and re-score failures before generating audio.
4. Read [04](references/04-copywriting-voiceover-audio.md). Choose per-beat VO and
   breathing gaps. Use the generated transcript sidecar for timing. If the actual
   speech is too long or short, revise and regenerate. Do not truncate the CTA.

## 4. Build the composition

Use `node scripts/create-project.mjs brief.json out/project` and the runbook. It rejects
a brief without a palette. Never assemble a Remotion project by hand.
For studio, adapt template wording, slug, images, platform CTA and factual labels
before marking copy reviewed. Include `"qa":"qa.json"` in new production briefs.
Copy the reviewed lines into qa.approvedText in beat order, without the synthetic flag. For presets use one documented shot per beat.
The timeline consumes transcript starts directly, including the voice delay.
The final beat is always CTA. Three beats omit the third studio scene.
Five add a second proof using proof-b.png. All music and footage require usage rights.

## 5. Verify and deliver

Follow [05](references/05-rendering-bt709-and-delivery.md). Compile, check files and
preview all beats. Report missing media or checks honestly. Use `npm run render`
for MP4 or `npm run kit` for ZIP from the generated project. Never publish or upload
unless requested. State the verified output, remaining manual checks and limitations.
