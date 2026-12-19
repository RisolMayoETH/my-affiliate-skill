# 04 — Natural Indonesian Copywriting, Expressive Mona VO & Sound Design

A great visual edit fails if the voice-over sounds like a robotic textbook reader. Follow this guide to craft **conversational, high-converting Bahasa Indonesia scripts** and generate **expressive ElevenLabs voice-overs** with word-level frame alignment.

---

## 1. Conversational Indonesian Creator Copywriting Formula

Write like a friendly, genuinely excited Indonesian creator recommending a favorite find to a friend — **NOT** like a formal Shopee product description!

### Natural Rhythm Rules
1. **Rotate Across 28 Hook Patterns (Anti-Monoton):** Never repeat *"Lagi cari..."* on consecutive videos! Pick a fresh psychological family from [06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md) (*Pain Interrupt*, *POV / Nyesel Baru Tahu*, *Contrarian / Stop-Doing*, *Visual Detail Curiosity*, *Before–After Upgrade*, or *Direct Honest Recommendation*).
2. **Use Real Spoken Indonesian:** `"Capek nggak sih..."`, `"Asli nyesel baru tahu..."`, `"Kenalin nih..."`, `"Enaknya tuh..."`, `"Ringan banget dipakai..."`, `"Pilihan warnanya keren-keren semua..."`, `"Yuk, cek detailnya di keranjang bawah!"`.
2. **Write Punctuation for Intonation:**
   - Use **`?`** for rising hook questions (*"Lagi cari sepatu jogging yang super ringan tapi solnya tetap empuk dan nggak bikin kaki sakit?"*).
   - Use **`...`** or **`,`** for natural breathing pauses before a reveal (*"Kenalin nih, ..."*).
   - Use **`!`** for warm enthusiasm (*"...meredam benturan tiap langkah!"*).
3. **Target Word Budget (26–34 seconds @ speed `1.14`):**
   - **Scene 1 (`s1_hook`):** 18–26 words (~7–9s) — Pain question + warm reveal.
   - **Scene 2 (`s2_feature`):** 18–24 words (~7–8s) — 2 concrete material/functional benefits visible in the photos.
   - **Scene 3 (`s3_angles`):** 16–22 words (~6–7s) — Everyday comfort, versatility, grip/durability, or usage scenarios.
   - **Scene 4 (`s4_cta`):** 15–22 words (~5–7s) — Color/variant hype + **High-CTR Closing Line** from [06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md) (`click-curiosity` zero-pressure peek OR `buy-conversion` direct checkout push).

### Strictly Forbidden Copy (Both VO & On-Screen Text)
- **NO technical SKU/model codes** (`iMFG-SCC`, `YLE-01`, `M10-TWS-V5.3`) unless it's a clean consumer brand name (`Oldiac`, `Eatkit`, `Valenita`).
- **NO fake urgency or marketplace spam:** NEVER write or say `Diskon 60%`, `Flash Sale`, `Mall ORI`, `Garansi 12 bulan`, `Star+ Seller`, `10RB+ Terjual`, `Gratis Ongkir`, `COD`, or `Klik keranjang oranye sekarang sebelum kehabisan`.
- **NO hallucinated claims:** Only talk about features actually visible in the user's product screenshots.

### Example Approved 4-Scene Script (Oldiac Running Shoes)
- `s1_hook`: *"Lagi cari sepatu jogging yang super ringan tapi solnya tetap empuk dan nggak bikin kaki sakit? Kenalin nih, sepatu sport running Oldiac ini!"*
- `s2_feature`: *"Bagian atasnya pakai jaring breathable yang bikin kaki tetap adem, plus midsole tebal bergaya aerodinamis yang meredam benturan tiap langkah!"*
- `s3_angles`: *"Bagian bawahnya punya pola grip anti-slip yang mantap, ringan banget dipakai lari, gym, sampai nongkrong santai harian!"*
- `s4_cta` *(Mode `click-curiosity`)*: *"Pilihan warnanya sporty dan keren-keren semua! Nggak harus langsung beli kok — intip aja dulu harga dan warnanya di keranjang bawah!"*
- `s4_cta` *(Mode `buy-conversion`)*: *"Pilihan warnanya sporty dan keren-keren semua! Mumpung warna favoritnya masih lengkap, langsung amankan punya kamu di keranjang bawah sekarang!"*

---

## 2. ElevenLabs Expressive Voice Over Configuration (Mona)

Always use **ElevenLabs `eleven_multilingual_v2`** with Voice **Mona** (`zjmMdjff4JG35O3EQJBV`) and low-stability / high-style tuning so pitch, micro-pauses, and inflection sound genuinely human:

```json
{
  "voice_id": "zjmMdjff4JG35O3EQJBV",
  "model_id": "eleven_multilingual_v2",
  "endpoint": "https://api.elevenlabs.io/v1/text-to-speech/zjmMdjff4JG35O3EQJBV/with-timestamps",
  "voice_settings": {
    "stability": 0.28,
    "similarity_boost": 0.78,
    "style": 0.70,
    "speed": 1.14,
    "use_speaker_boost": true
  }
}
```

### Generating VO + Word-Level Frame Alignment (`scripts/generate-vo.mjs`)
1. Put `ELEVENLABS_API_KEY` in your environment (or `.env` file — **never commit `.env` to Git!**).
2. Prepare a small JSON script file (`scenes.json`) with the 4 scenes (`s1_hook`, `s2_feature`, `s3_angles`, `s4_cta`).
3. Run:
   ```bash
   node scripts/generate-vo.mjs scenes.json "<project>/public/<slug>/audio/<slug>-vo.mp3" "<project>/src/<slug>/<slug>Transcript.ts"
   ```
4. What the script does automatically:
   - Calls `/with-timestamps` on all 4 scenes cleanly (passing `previous_text` / `next_text` for natural tonal flow, or single-pass stitched with `0.28s` natural breath gaps between scenes).
   - Normalizes loudness via FFmpeg (`loudnorm=I=-15:TP=-1.5:LRA=10`, `44100 Hz` stereo `192k`).
   - Computes exact `30 fps` word-level `startFrame` / `endFrame`, scene boundaries, and `TOTAL_FRAMES` (including `+45 frames` / `1.5s` clean CTA breathing tail after the final word!).

---

## 3. Sound Design & Audio Mix Choreography

Layer 3 clean audio beds inside Remotion:
1. **Upbeat Commercial BGM (`bgm.mp3`):**
   - Volume `0.16` (sits softly under Mona's expressive VO without ever competing).
   - Smooth fade-in (`0..14 frames`) and smooth fade-out (`TOTAL_FRAMES - 24 .. TOTAL_FRAMES`).
2. **Expressive VO (`<slug>-vo.mp3`):**
   - Starts at `from={8}` (`0.27s`, right as the 4-angle opening flash catches the viewer's eye), `volume={1.0}`.
3. **Precision UI & Transition SFX:**
   - `f = 0` & `f = 12`: `sfx-beat-snap.mp3` (`0.48`, `0.36`) — accentuates the rapid 4-angle opening flash.
   - `f = S1_solutionReveal`: `sfx-pop-ui.mp3` (`0.50`) — pops right when the product switches to the Hero angle & solution headline enters.
   - `f = S2_start - 1`, `S3_start - 1`, `S4_start - 1`: `sfx-whoosh-clean.mp3` (`0.48–0.50`) — synced directly to every diagonal `SlashWipe`!
   - Mid-scene angle switches (Scene 2 Beat 2, Scene 3 Beat 2/3): `sfx-pop-ui.mp3` (`0.40`).
   - Closing CTA pop (`S4_start + ctaDelay`): `sfx-beat-snap.mp3` (`0.55`).

---

## 4. Shopee Video Caption & Hashtags (When Requested)

When the user asks for Shopee Video caption + hashtags:
- Keep total length **<= 150 characters** (caption + spaces + hashtags combined).
- Keep the caption **very short** (3–6 punchy words) and focus most of the character budget on **relevant, high-search Indonesian buyer hashtags** (e.g., `#SepatuRunning #SepatuLariPria #SepatuOlahraga #ShopeeHaul #RacunShopee`).
