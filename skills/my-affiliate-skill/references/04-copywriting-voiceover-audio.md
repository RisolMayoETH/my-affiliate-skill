# 04 — Natural Indonesian Copywriting Hygiene, Adaptive VO Profiles & Sound Design

> For **Audience Brief, Storytelling Structures, and Adaptive Pacing Tiers**, see [07-audience-storytelling-and-pacing.md](./07-audience-storytelling-and-pacing.md).
> For **15 Hook Families & 10 CTA Strategies**, see [06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md).
> For **Gate 0 Script QA Scoring**, see [08-creative-variation-and-script-qa.md](./08-creative-variation-and-script-qa.md).

This guide covers **spoken Bahasa Indonesia copy hygiene**, **adaptive voice-over prosody**, **sound design**, and **platform captions**.

---

## 1. Spoken Bahasa Indonesia Copywriting Hygiene

Write short, natural spoken clauses meant to be **heard out loud** — NOT stiff written prose or marketplace bullet lists.
- **Spoken Breath-Unit Rule (`6–11 words/clause`):** Break explanations into tight spoken phrases (`6–11` words per breath/sentence) so ElevenLabs Mona and Edge-TTS deliver lively, natural pitch curves instead of flat run-on readings.
- **Audience Tone Fit:** Use crisp pragmatic tone for utility/tech products, and the **bestie fashion-curator tone** ([09-category-and-women-audience-engine.md](./09-category-and-women-audience-engine.md)) for **Women Mode** products (sepatu, baju, celana, tas, beauty).

### Tactile, Specific Language vs Empty Catalog Words
- **Prefer concrete everyday verbs/sensations (ONLY when visibly/factually supported):** `"ringkas diselipin ke tas"`, `"gampang dibilas habis pakai"`, `"potongannya jatuh rapi"`, `"sekatnya misahin kabel dan charger"`, `"permukaannya rata buat semua jenis kompor"`.
- **Avoid empty buzzwords:** `"kualitas terbaik"`, `"produk unggulan"`, `"sangat direkomendasikan"`, `"wajib banget punya"`, `"auto jatuh cinta"`, `"stop scroll"`.
- **Vary natural transitions:** Don't repeat `"Belum selesai..."` in every video! Mix: `"Di sisi satunya..."`, `"Nah, kalau dipakai harian..."`, `"Yang sering ditanya juga..."`, `"Bagian praktisnya lagi..."`, or simply let the visual cut carry the turn.
- **Short punchy skepticism hook/bridge:** Use **`"Ga percaya?"`** instead of wordy `"Jangan percaya aku dulu..."` or `"Nggak usah percaya aku dulu..."`.

### Strictly Forbidden Copy (VO & On-Screen Text)
- **NO `"Stop scroll"`** or awkward forced slang fillers.
- **NO SKU/model codes** (`iMFG-SCC`, `YLE-01`, `M10-TWS-V5.3`).
- **NO hard-sell pressure:** `Beli sekarang`, `Langsung checkout`, `Ambil sekarang`, `Jangan sampai kehabisan`.
- **NO unverified promo/urgency/trust spam:** `Diskon 60%`, `Flash Sale`, `Mall ORI`, `Garansi 12 bulan`, `Star+ Seller`, `10RB+ Terjual`, `Stok tinggal 3`, `Gratis Ongkir`, `COD` (unless explicitly verified and genuinely relevant — never default spam).
- **NO fabricated claims, personal tests, comments, or testimonials.** Only state facts supplied in product screenshots/data or clearly visible on camera.

### Weak vs Better Spoken Rewrite Examples
| WEAK (Catalog / Artificial AI) | BETTER (Natural, Evidence-Safe Indonesian) |
|---|---|
| *"Produk ini memiliki bahan stainless steel berkualitas tinggi yang sangat awet dan tahan lama."* | *"Bagian dalamnya pakai stainless steel, jadi lebih praktis untuk kebutuhan masak sehari-hari."* |
| *"Jujur, nyesel banget baru tahu! Wajib banget checkout sekarang mumpung diskon!"* | *"Kalau sering masak porsi kecil, desain ringkas kayak gini lebih gampang dikeluarkan dan dicuci."* |
| *"Kira-kira harganya berapa? Cek di keranjang, dijamin kaget!"* | *"Kalau lihat detail finishing dan ukuran kayak gini, penasaran harga aslinya berapa? Cek di keranjang bawah."* |

---

## 2. Adaptive Indonesian Voice Over Engines & Delivery Profiles

Set `voiceProfile` to `calm`, `warm`, `warm_feminine`, `energetic` (default), or `crisp`.
Per-scene fields override presets. ElevenLabs uses speed, style and stability. Edge uses
rate and pitch. Both accept pauseAfterMs (0–3000 between scenes, default 280).
Read config/voice-profiles.json and examples/scenes.json for executable examples.

Match the voice energy to the **product tone and creative angle** instead of using identical speed/pitch on every video!

### Option A — PRIMARY: ElevenLabs Mona (`scripts/generate-vo.mjs`)
- Voice: **Mona** (`zjmMdjff4JG35O3EQJBV`), model **`eleven_multilingual_v2`**
- Endpoint: `https://api.elevenlabs.io/v1/text-to-speech/zjmMdjff4JG35O3EQJBV/with-timestamps`
- Requires `ELEVENLABS_API_KEY` in environment / `.env` (**never commit `.env` to Git!**).
- Default settings in `generate-vo.mjs`: `stability: 0.28`, `similarity_boost: 0.78`, `style: 0.70`, `speed: 1.14`, `use_speaker_boost: true`.

```bash
node scripts/generate-vo.mjs scenes.json "<project>/public/<slug>/audio/<slug>-vo.mp3" "<project>/src/<slug>/<slug>Transcript.ts"
```

### Option B — FREE NEURAL FALLBACK: Edge-TTS Indonesian (`scripts/generate-vo-edge.py`)
Supports per-scene `rate` and `pitch` tuning directly inside `scenes.json`, trailing-only silence trim (preserving exact `WordBoundary` sync!), `0.28s` breath gaps, `-15 LUFS` loudnorm, and exact 30fps `Transcript.ts` output compatible with all 6 studio templates.

```bash
python scripts/generate-vo-edge.py scenes.json "<project>/public/<slug>/audio/<slug>-vo.mp3" "<project>/src/<slug>/<slug>Transcript.ts"
```

### Adaptive Delivery Profiles (Match Tone to Creative Concept)
| Delivery Profile | Best For | Edge-TTS `rate` / `pitch` | ElevenLabs Tuning Guide |
|---|---|---|---|
| **Calm Observational** | Style 2 Editorial, aesthetic homeware, minimalist fashion | `+4% to +8%` / `+0Hz to +2Hz` | `stability: 0.42`, `style: 0.45`, `speed: 1.05` |
| **Warm Conversational** | Style 3 Organic, personal care, daily essentials | `+8% to +11%` / `+2Hz to +4Hz` | `stability: 0.34`, `style: 0.60`, `speed: 1.10` |
| **Warm Feminine Curator** | **Style 6 Femme Chic (`Women Mode`)**: sepatu wanita, baju, celana, tas, beauty | `+6% to +9%` / `+2Hz to +3Hz` | `stability: 0.36`, `style: 0.58`, `speed: 1.07` |
| **Energetic Concise** | Style 4 Kinetic Pop, fast Tier-A impulse items, comparisons | `+12% to +15%` / `+4Hz to +5Hz` | `stability: 0.28`, `style: 0.70`, `speed: 1.14` |
| **Crisp Explanatory** | Style 5 Upgrade Check, multi-feature gadgets, objection handling | `+9% to +12%` / `+1Hz to +3Hz` | `stability: 0.38`, `style: 0.50`, `speed: 1.10` |

### Adaptive `scenes.json` Schema (Supports 3, 4, or 5 Beats!)
```json
[
  { "id": "s1_hook", "rate": "+10%", "pitch": "+2Hz", "text": "Masak porsi kecil tapi malas keluarin blender besar?" },
  { "id": "s2_proof", "rate": "+9%", "pitch": "+2Hz", "text": "Ukuran 250 mili ini ringkas, cukup untuk bawang atau cabai harian." },
  { "id": "s3_fit", "rate": "+8%", "pitch": "+1Hz", "text": "Dicas lewat USB, jadi nggak perlu cari colokan tiap mau dipakai." },
  { "id": "s4_cta", "rate": "+8%", "pitch": "+2Hz", "text": "Penasaran detail dan ukuran lengkapnya? Cek di keranjang bawah." }
]
```

---

## 3. Sound Design & Anti-Duplicate BGM Strategy

Layer 3 clean audio beds inside Remotion:
1. **Distinct BGM per Video/Concept (`0.14–0.16` volume):**
   - When producing multiple concepts/styles for the **same product**, use a **different BGM track per video** (`bgm-style1.mp3`..`bgm-style5.mp3` + `bgm-femme.mp3` soft acoustic/lo-fi chic for Style 6 Women Mode) so audio fingerprints never duplicate.
   - Smooth fade-in (`0..14 frames`) and fade-out (last `24` frames).
2. **Expressive VO (`from={8}`, `volume={1.0}`):**
   - Starts right as the opening visual catches attention; polished cleanly in the FFmpeg render pass (`-af "volume=3.0dB,alimiter=limit=0.92"` → `~-14.5 dB` average loudness).
3. **Precision UI & Transition SFX:**
   - `sfx-beat-snap.mp3` (`0.44–0.52`), `sfx-click-soft.mp3` (`0.38–0.44`), `sfx-pop-ui.mp3` (`0.42–0.48`), `sfx-whoosh-clean.mp3` (`0.38–0.48`), `sfx-chime-brand.mp3` (`0.48–0.50` on Scene 4 CTA entrance).

---

## 4. Platform Captions & Hashtags (When Requested)
- **Shopee Video:** Keep total length **`<= 150 characters`** — short natural curiosity line + 3–5 relevant Indonesian buyer-search hashtags (no promo spam).
- **TikTok:** Short conversational line that reinforces the hook or answers 1 likely question + 3–5 focused niche/product hashtags (avoid hashtag stuffing or clickbait promises).
