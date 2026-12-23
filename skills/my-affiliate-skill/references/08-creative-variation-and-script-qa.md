# 08 — Creative Variation Engine & Mandatory Script QA System (Gate 0)

> Core Principle: **Visual uniqueness is NOT creative uniqueness.** Changing background color, font, transition, or opening photo alone still creates repetitive, fatiguing affiliate content.

---

## Part 1 — Creative Variation Engine (8 True Creative Axes)

The 6 studio styles (`Style 1..6`) handle **Visual Variation**. To prevent audience fatigue and platform repetition, vary videos across these **8 Creative Axes**:

| # | Creative Axis | Options / Source | Example Variation on the Same Product |
|---|---|---|---|
| **1** | **Hook Angle** | 15 Hook Families ([06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md)) | Problem-based vs Visual curiosity vs Objection-based |
| **2** | **Narrative Structure** | 7 Structures ([07-audience-storytelling-and-pacing.md](./07-audience-storytelling-and-pacing.md)) | `Old Way vs New Way` vs `Detail → Unexpected Function` vs `Objection → Demo` |
| **3** | **USP / Selling Point Slice** | Focus each video on **1–2 primary angles**, NOT all specs every time | Video A: ringkas/mudah disimpan · Video B: mudah dibersihkan · Video C: variasi warna/ukuran |
| **4** | **Emotional Approach** | Relatable frustration · Quiet curiosity · Practical relief · Smart-buyer pragmatism · Visual satisfaction | Calm tidy-home relief vs sharp no-nonsense comparison |
| **5** | **VO Delivery & Prosody** | Adaptive profiles ([04-copywriting-voiceover-audio.md](./04-copywriting-voiceover-audio.md)) | Calm observational vs energetic concise vs reassuring explanatory |
| **6** | **Scene Sequencing** | Lead with Result/Demo vs Detail vs Problem vs Comparison | Start with gliding/working angle vs start with underside/rear proof |
| **7** | **Visual Demonstration Method** | `detailZoom` texture proof · Side-by-side lineup · Functional usage shot · Rear/ergonomic reveal | Macro-style virtual zoom on stitch/etching vs full multi-variant `panAcross` |
| **8** | **CTA Strategy** | 10 CTA Strategies ([06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md)) | Variant exploration vs Objection removal vs Save-for-later vs Product detail |

### Multi-Concept Anti-Repetition Rule (1 Product → 3 to 5 Genuinely Distinct Concepts)
For exploration on the **same product** only. A/B experiments use [14](14-experiment-design.md) instead.
- Every new concept **MUST differ from every other concept on at least 5 of the 8 Creative Axes**.
- **HARD LOCK:** Never reuse the same Hook Family, primary USP slice, Narrative Structure, and CTA Strategy across two concepts of the same product.
- Pair distinct creative concepts with distinct visual styles (`Style 1..5`), opening photos, and BGM tracks so **both creative strategy AND visual execution** are genuinely unique.

#### Concept Planning Matrix Template
| Concept | Visual Style | Hook Family | Narrative Structure | Primary USP Slice | Emotional Tone | Demo Focus | CTA Strategy |
|---|---|---|---|---|---|---|---|
| **Concept A** | Style 1 / 5 | Problem-based | Problem → Demo → Payoff | Saves daily time/effort | Practical relief | Functional shot | Practical need CTA |
| **Concept B** | Style 2 | Visual curiosity | Detail → Function → Life | Build/material detail | Quiet curiosity | `detailZoom` proof | Product detail CTA |
| **Concept C** | Style 3 | Objection-based | Objection → Demo → Reassure | Addresses #1 hesitation | Reassuring trust | Rear/base/fit angle | Objection-removal CTA |
| **Concept D** | Style 4 | Comparison | Old Way vs New Way | Replaces clutter/old habit | Crisp smart-buyer | Lineup `panAcross` | Variant exploration CTA |
| **Concept E** | Style 1 / 3 | Specific audience | Daily Situation → Benefit | Fits specific routine | Relatable ease | Usage context angle | Specific audience / Save CTA |

> **Women-Mode Multi-Concept Pairing (1 Women's Product → 3 Distinct Videos):** Rotate `Style 6 (Femme Chic — Lookbook/Mix-and-Match)` + `Style 3 (POV Organik — Fit/Doubt Q&A + "Ga percaya?")` + `Style 2 (Editorial — Craft/Detail Zoom)` across **≥ 5 of 8 Creative Axes** ([09-category-and-women-audience-engine.md](./09-category-and-women-audience-engine.md)).

---

## Part 2 — Mandatory Script Quality Control System (Gate 0 — Pre-VO)

Run **Gate 0** on **every** generated script **BEFORE** generating voice-over (`generate-vo.mjs` / `generate-vo-edge.py`) or editing any Remotion TSX file.

> **Evaluation Rule:** NEVER give a script a high score merely because it follows a template, word count, or scene layout. Evaluate its **actual persuasive, natural, and factual quality** as a skeptical Indonesian viewer scrolling at full speed — including **category/audience tone fit** (e.g., *Women Mode* bestie-curator vs *General* pragmatic tone) and **spoken breath rhythm (`6–11 words/clause`)**.

### 10-Category Scoring Rubric (1–10 Each, Total /100)

| # | Category | 1–4 (Weak / Fail) | 5–7 (Average / Needs Work) | 8–10 (Strong / Ready) |
|---|---|---|---|---|
| **1** | **Hook Strength** | Generic cliché, `"Stop scroll"`, zero tension or curiosity | Somewhat relevant but predictable or slow to click | Specific, fresh angle tied tightly to product trait; interrupts scroll naturally |
| **2** | **First-3-Second Effectiveness** | Vague intro, wastes words before showing value, mismatched visual | Clear topic but takes >3s to reach the interesting hook | Instant verbal + visual alignment; viewer knows why to keep watching inside 3s |
| **3** | **Storytelling Quality** | Disconnected bullet points, robotic catalog order | Logical sequence but predictable transitions | Smooth human progression; chosen structure fits the product naturally |
| **4** | **Product Explanation Clarity** | Confusing, jargon-heavy, assumes viewer knows how it works | Understandable with slight re-reading | Effortless first-listen clarity: what it is, how it works, why it matters |
| **5** | **Benefit Communication** | Mostly raw specs/materials with no viewer meaning | Mixes specs and benefits inconsistently | Translates every mentioned feature into concrete everyday convenience/value |
| **6** | **Credibility (HARD GATE)** | Any fabricated personal story, fake comment, fake urgency, unseen spec, or promo spam | Slightly exaggerated phrasing ("dijamin", "pasti kaget", "terbaik") | 100% grounded in supplied facts/visible proof; honest, proportionate claims |
| **7** | **Retention Potential** | Flat middle, spoils everything early, or drags empty suspense | Decent pace but 1 scene adds little new information | Every scene earns the next; clear visual payoffs and smooth pacing for product tier |
| **8** | **Natural Indonesian Language** | Stiff translationese, textbook formal, AI buzzwords, repetitive crutch phrases | Readable but slightly scripted or overly polished | Sounds effortlessly spoken by a real Indonesian creator — natural cadence |
| **9** | **CTA Relevance** | Hard-sell push, generic mismatch, or ignores platform norms | Low-pressure but disconnected from the video's narrative | Seamlessly extends final insight, matches buyer stage & platform (Shopee/TikTok) |
| **10** | **Overall Conversion Potential** | Viewer has no clear desire or reason to tap the basket | Mild interest but weak bridge to basket exploration | Cohesive journey: stop → watch → understand → value → voluntary basket tap |

### Pass / Revise Thresholds
- **Minimum Total Score:** **`80 / 100`**
- **Hard Credibility Gate:** **`>= 9 / 10`** *(any fabricated experience, fake testimonial, fake stock/discount, or unverified spec = **automatic FAIL**, regardless of total score)*
- **Minimum Category Floor:** **No single category `< 7 / 10`**

### Mandatory Gate 0 Output Format
Whenever running QA on a script, output ALL 5 items below:
1. **Score Table:** Each of the 10 categories (`x/10`) + **Total (`xx/100`)** + Pass/Fail verdict.
2. **Weakest Elements:** Name the 2–3 lowest-scoring dimensions.
3. **Specific Diagnostic Reasons:** Quote exact weak lines and explain *why* they hurt retention, trust, or clicks.
4. **Recommended Improvements:** Concrete rewrite direction (not vague advice like "make it better").
5. **Revised Script + Re-Score:** Provide the upgraded script and verify it clears all thresholds (`>= 80/100`, Credibility `>= 9/10`, floor `>= 7/10`).

### Anti-Fake-Metrics Rule
- **NEVER** predict or promise specific CTR percentages, conversion rates, view counts, or revenue uplift without real historical performance data from the user's account.
- Frame QA scores strictly as **pre-production creative quality diagnostics**, not guaranteed platform outcomes.
