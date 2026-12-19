# 04 — Watch-to-End Human Psychology Copywriting, Expressive VO & Sound Design

A great visual edit still loses viewers at second 4 if the script reads like a flat product catalog — and loses basket clicks if it reveals 100% of everything before the CTA. Follow this behavioral psychology blueprint to keep viewers **glued from second 0 to the end (`18–28s`)** AND make their thumb reflexively tap Shopee's bottom-left orange basket.

---

## 1. The Watch-to-End Human Psychology Copywriting Engine (`18–28s`, ~46–72 Words)

Write like an excited, trustworthy Indonesian friend sharing a genuine discovery — **NOT** a formal Shopee store brochure!

### 5 Behavioral Retention Mechanisms
1. **Open-Loop Hook (`0–6s` — Loewenstein Information Gap):** Never dump every fact in the first 3 seconds! Open an irresistible mental puzzle (*"Sekilas kelihatan kayak wajan ratusan ribu... tapi tunggu dulu!"*, *"3 alasan wajan ini bikin kamu lupa wajan lama!"*, follower comment reply, or pain-to-upgrade tension).
2. **Sensory Micro-Proof (`6–14s` — Embodied Mental Simulation):** Use tactile, concrete Indonesian sensory words the brain can *physically feel* — NEVER empty catalog buzzwords:
   - **Use tactile words:** `"telur langsung meluncur"`, `"cukup lap langsung bersih"`, `"empuk pas diinjak"`, `"adem nggak bikin gerah"`, `"gagangnya mantap dipegang"`, `"panas cepat merata"`.
   - **Avoid empty words:** `"kualitas terbaik"`, `"produk unggulan"`, `"sangat direkomendasikan"`, `"stop scroll"`.
3. **Mid-Video Forward Bridge (`~10–13s` — Zeigarnik Retention Pull):** Right before viewers feel a "clause ending", drop a 1–3 word forward bridge:
   - `"Belum selesai, lihat bagian luarnya..."`
   - `"Dan yang bikin kaget lagi..."`
   - `"Bukan cuma itu aja..."`
   - `"Yang paling enak justru pas dipakai..."`
4. **Daily Identity Mirror + 1 Controlled Mystery (`14–20s`):** Mirror daily use (*"buat masak harian"*, *"buat kerja, kuliah, sampai jalan santai"*) while deliberately leaving **1 concrete question unanswered** (exact Rupiah price / hidden colorways / size availability / real buyer photos).
5. **Zero-Pressure Click Payoff (`20–28s` — Psychological Reactance Removal):** Disarm sales defense (*"Nggak harus beli kok..."*, *"Nggak usah percaya aku dulu..."*) and aim curiosity straight at Shopee's bottom-left orange basket using the **6 Click-Curiosity Triggers** in [06-hook-library-and-layout-variants.md](./06-hook-library-and-layout-variants.md).

### Strictly Forbidden Copy (Both VO & On-Screen Text)
- **NO `"Stop scroll"` / awkward English-Indonesian filler** (jump straight into the real hook!).
- **NO technical SKU/model codes** (`iMFG-SCC`, `YLE-01`, `M10-TWS-V5.3`).
- **NO hard-sell pressure:** NEVER say `Beli sekarang`, `Langsung checkout`, `Ambil sekarang`, `Jangan sampai kehabisan`.
- **NO marketplace/promo spam:** NEVER say `Diskon 60%`, `Flash Sale`, `Mall ORI`, `Garansi 12 bulan`, `Star+ Seller`, `10RB+ Terjual`, `Gratis Ongkir`, or `COD`.
- **NO hallucinated claims:** Only mention features clearly visible in the user's product screenshots/description.

---

## 2. Expressive Indonesian Voice Over Engines (Primary + Free Fallback)

### Option A — PRIMARY: ElevenLabs Mona (`scripts/generate-vo.mjs`)
Use **ElevenLabs `eleven_multilingual_v2`** with Voice **Mona** (`zjmMdjff4JG35O3EQJBV`) and low-stability / high-style tuning so pitch, suspense pauses, and curiosity inflection sound genuinely human:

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
Run:
```bash
node scripts/generate-vo.mjs scenes.json "<project>/public/<slug>/audio/<slug>-vo.mp3" "<project>/src/<slug>/<slug>Transcript.ts"
```
- Requires `ELEVENLABS_API_KEY` in environment / `.env` (**never commit `.env` to Git!**).

### Option B — FREE NEURAL FALLBACK: Microsoft Edge TTS Indonesian (`scripts/generate-vo-edge.py`)
Whenever ElevenLabs credits run low or when batch-generating 5 styles per product, use **`scripts/generate-vo-edge.py`** (`id-ID-GadisNeural`) with lively per-scene `rate` and `pitch` prosody directly inside `scenes.json`:

```json
[
  { "id": "s1_hook", "rate": "+14%", "pitch": "+5Hz", "text": "Tiga alasan kenapa wajan ini bikin kamu lupa wajan lama!" },
  { "id": "s2_feature", "rate": "+13%", "pitch": "+4Hz", "text": "Pertama, dalam sarang lebahnya anti lengket... telur langsung meluncur!" },
  { "id": "s3_angles", "rate": "+12%", "pitch": "+4Hz", "text": "Ketiga, gagang emasnya kokoh dan aman buat semua jenis kompor!" },
  { "id": "s4_cta", "rate": "+11%", "pitch": "+5Hz", "text": "Ada ukuran 22, 24, sampai 26 senti — cek ukuranmu masih ada di keranjang bawah!" }
]
```
Run:
```bash
python scripts/generate-vo-edge.py scenes.json "<project>/public/<slug>/audio/<slug>-vo.mp3" "<project>/src/<slug>/<slug>Transcript.ts"
```
- Automatically trims dead silence, stitches `0.24s` natural breath gaps, normalizes to `-15 LUFS`, and generates the exact same `30fps` word-level `Transcript.ts` schema as `generate-vo.mjs`!

---

## 3. Sound Design & Anti-Duplicate BGM Strategy

Layer 3 clean audio beds inside Remotion:
1. **Distinct BGM per Style (`0.14–0.16` volume):**
   - When producing multiple styles (`Style 1..5`) for the **same product**, use a **different BGM track per style** (`bgm-style1.mp3`..`bgm-style5.mp3` — upbeat pop for Style 1, sleek luxury minimalist for Style 2, warm lo-fi chill for Style 3, snappy upbeat pop for Style 4, clean modern tech pulse for Style 5) so Shopee Video treats each video as 100% original!
   - Smooth fade-in (`0..14 frames`) and fade-out (last `24` frames).
2. **Expressive VO (`from={8}`, `volume={1.0}`):**
   - Starts right as the visual intro catches the eye; polished cleanly in the FFmpeg render pass (`-af "volume=3.0dB,alimiter=limit=0.92"` → `-14.5 dB` average loudness).
3. **Precision UI & Transition SFX:**
   - `sfx-beat-snap.mp3` (`0.44–0.52`), `sfx-click-soft.mp3` (`0.38–0.44`), `sfx-pop-ui.mp3` (`0.42–0.48`), `sfx-whoosh-clean.mp3` (`0.38–0.48`), `sfx-chime-brand.mp3` (`0.48–0.50` on Scene 4 CTA entrance).

---

## 4. Shopee Video Caption & Hashtags (When Requested)
- Keep total length **<= 150 characters** (short 3–6 word curiosity caption + relevant high-search Indonesian buyer hashtags).
