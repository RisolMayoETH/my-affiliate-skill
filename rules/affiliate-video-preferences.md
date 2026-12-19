# Affiliate Video Production Preferences (Permanent Rules)

Follow these user-mandated rules strictly for EVERY Shopee / TikTok Affiliate video project in this workspace:

## 1. Screenshot-to-Prompt Photo Workflow
- Whenever the user sends product screenshots (SS), analyze the real product specs and immediately provide **1 to 2 studio grid prompts** (each prompt generates a **2×2 grid = 4 panels**, vertical `3:4`, for **4 to 8 total distinct studio angles**).
- Every generated panel **MUST have a 100% seamless pure solid white `#FFFFFF` studio background** (NO gray/blue tint, NO wooden desks, NO room walls, NO gradients, NO text/labels/watermarks) with generous pure-white margin around every product.
- **ALWAYS Full Uncropped Product (NO Macro/Cropped Prompts):** NEVER prompt "macro close-up", "extreme close-up", or partial detail shots that cut off any part of the product at the panel edge. Every panel MUST show the **100% complete, full, uncropped product** in sharp HD with pure-white `#FFFFFF` breathing room on all 4 sides. Whenever a video needs to highlight a specific detail (e.g. front mesh, massage sole, flower charm, texture, zipper), shoot the **full product** cleanly in HD and **zoom in smoothly during Remotion video editing** instead.

## 2. Visual Layout — NO Boxed / Framed Designs ("Tidak Suka Desain Kotak") & High-Retention Pacing
- **NEVER** put products inside rectangular photo frames or boxed card borders.
- Always use the **Kipas Angin Seri Tosca / Kipas Mini Portable seamless studio technique**:
  - Soft bright sky-blue gradient (cycling the user's 10-color blue palette) at the top & bottom of the canvas fading smoothly into **pure `#FFFFFF` white** across the central hero product stage (`26%..72%`).
  - Render pure-white studio product PNGs via **`mixBlendMode: "multiply"`** directly on the outer transformed wrapper `div`.
  - **Anti-Bleed Shield:** Always place a circular pure-white radial shield (`borderRadius: "50%"`, `radial-gradient(circle closest-side, #FFFFFF 58%, rgba(255,255,255,0.9) 74%, rgba(255,255,255,0) 100%)`) ABOVE any gliding `KineticMarquee` watermark and DIRECTLY BEHIND the `multiply` product so background watermark text NEVER bleeds through white/light product areas and never leaves a faint square border.
- **Tight High-Retention Duration (`18–24 seconds` Target):**
  - Keep affiliate videos tight and curiosity-charged at **18–24 seconds** (instead of dragging to 32–34s where viewers drop off or feel "fully informed" without needing to tap the basket). Leave **1 deliberate unanswered detail** (price / unseen colors / real buyer photos / size stock) so viewers tap the orange basket to close the curiosity loop!
- **Dynamic Animated Opening Hook — 2 Modes (NEVER Static Image):**
  - NEVER hold 1 static photo through the opening hook! Always open with a high-energy **rapid 4-angle beat-flash (`0.0–0.8s`)**, then rotate between:
    1. **Curiosity Open-Loop Hook:** Intriguing mystery/surprise headline (`TEBAK HARGANYA BERAPA?` / `RAHASIANYA DI SINI...`) with an animated curiosity pill → mid-hook hero reveal (`popTilt`) + sweeping highlight marker bar.
    2. **Relatable Pain + Slash Hook:** Animated pain typography with a dramatic diagonal strikethrough slash → mid-hook photo angle transition (`popTilt`) + sweeping highlight marker bar.
- **Frequent Snappy Photo Transitions + Calm Readable Headlines (Decoupled Cadence Rule):**
  - **Product Layer (Fast — every 1.8–2.4s):** Transition the product to a fresh studio angle, `detailZoom` virtual macro, `panAcross` lineup sweep, or `pullOut` reveal every **1.8–2.4 seconds** (9–11 visual moments across an 18–24s video using all 6–8 HD studio photos).
  - **Top Headline / Caption Layer (Calm — 3.5–5.0s per headline):** **DECOUPLE top headlines from rapid product photo cuts!** Never swap the top headline/pill every 2 seconds — hold each top headline steadily for **3.5–5.0 seconds** (at most **1–2 headlines per scene**, synced to full VO clauses) so the viewer reads effortlessly while only the product animates/switches smoothly underneath.
- **No Tiny Clutter Text & No Hard-Sell Watermarks:** Never add micro-labels (`NO. 01`, model codes like `iMFG-SCC` or `YOUNGPRO YLE-01`, `10RB+ TERJUAL`) and NEVER put hard-sell text like `"LANGSUNG CHECKOUT"` even in background marquees (use `"INTIP DI BAWAH"` / `"CEK DI KERANJANG"` instead).
- **No Promo/Warranty/Store Spam:** Never add `Diskon 60%`, `Mall ORI`, `Garansi 12 bulan`, `Flash Sale`, `Star+ Seller`, or small trust sub-lines.
- **No Mid-Video Bottom Caption / HUD Bar:** NEVER render any caption bar, spec strip, or dark HUD pill underneath the product during Scenes 1–3. Keep the area below the hero product 100% clean and empty until the closing CTA in Scene 4.
- **100% Click-Curiosity Closing CTA & Trigger-Matched Scene 4 Visuals (NO Hard-Sell):**
  - Focus **100%** on making viewers reflexively tap Shopee's bottom-left orange basket out of pure curiosity (removes sales resistance, captures Shopee Affiliate cookie, boosts basket CTR).
  - **NEVER** use pushy hard-sell phrases (`Beli sekarang`, `Langsung checkout`, `Ambil sekarang`) or promo/warranty/store spam.
  - **Trigger-Matched Scene 4 Visuals:** Match Scene 4's visual accent directly to the active psychology trigger (e.g. pulsing mystery price pill **`Rp ??.???`** for Price-Shock Open Loop, **`+ WARNA LAIN`** Zeigarnik pill alongside swatches for Unseen-Variant Curiosity, or synced spy/check headlines).
  - **Bottom-Left Shopee Basket Arrow (`↙`) & Earlier Hold (`4.5–5.0s`):** Use an animated diagonal **bottom-left arrow (`↙`)** pointing straight toward Shopee Video's real bottom-left orange basket widget, and bring the CTA in early in Scene 4 so it stays cleanly visible for **4.5–5.0 seconds**!
  - Rotate across **6 Human Click-Psychology Triggers**:
    1. *Zero-Pressure Permission:* `↙ NGGAK HARUS BELI, INTIP AJA` (*"Nggak harus beli kok — intip aja dulu harga aslinya di keranjang bawah!"*)
    2. *Price-Shock Open Loop:* `↙ TEBAK HARGANYA? CEK DI BAWAH` (*"Kira-kira menurut kamu ini harganya berapa? Cek sendiri di keranjang bawah, dijamin kaget!"*) — pair with pulsing **`Rp ??.???`** badge
    3. *Unseen-Variant Curiosity:* `↙ INTIP WARNA LAINNYA DI BAWAH` (*"Di keranjang bawah masih ada pilihan warna lain yang nggak kalah cakep — coba intip deh!"*) — pair with swatches + **`+ WARNA LAIN`** pill
    4. *Real-Buyer Spy:* `↙ INTIP FOTO ASLI PEMBELI DI BAWAH` (*"Biar makin yakin, intip foto asli dan review pembelinya langsung di keranjang bawah!"*)
    5. *Personal Status Check:* `↙ CEK UKURANMU MASIH ADA?` / `↙ CEK WARNA INCARANMU DI BAWAH` (*"Penasaran warna atau ukuran incaranmu masih ready nggak? Cek sebentar di keranjang bawah ya!"*)
    6. *Micro-Commitment Save:* `↙ SIMPAN DULU BIAR NGGAK HILANG` (*"Belum butuh sekarang? Simpan dulu aja di keranjang bawah biar nanti pas butuh nggak susah nyari!"*)

## 3. Watch-to-End Human Psychology Copywriting & Expressive Indonesian VO
- Write **tight, high-retention conversational Bahasa Indonesia (~46–62 words total for 18–24s)** engineered to make viewers watch all the way to the end:
  1. **Scene 1 — Open-Loop Hook (Information Gap / Pattern Interrupt):** Don't reveal everything upfront — spark instant curiosity or a sharp relatable annoyance.
  2. **Scene 2 — Sensory Micro-Proof + Forward Bridge (Zeigarnik Pull):** Give 1 tangible sensory payoff (*"empuk pas diinjak"*, *"adem"*, *"rapi"*) then bridge forward (*"Belum selesai, lihat bagian ini..."* / *"Dan yang bikin kaget lagi..."*) so the viewer doesn't swipe early.
  3. **Scene 3 — Identity Mirror + Controlled Mystery:** Mirror their daily routine (*"Buat kerja, kuliah, sampai jalan santai..."*) while deliberately leaving **1 unanswered detail** (price / hidden colors / buyer photos / size stock) open for Scene 4!
  4. **Scene 4 — Zero-Pressure Click-Curiosity Payoff:** Disarm sales resistance and direct their unresolved curiosity straight to the bottom-left orange basket.
- Use natural spoken rhythm, rising questions, warm reactions, and real pauses (`...`, `?`, `!`) — never stiff textbook spec reading.
- ElevenLabs settings (Mona `zjmMdjff4JG35O3EQJBV`, `eleven_multilingual_v2`): use expressive low-stability / high-style tuning (`stability: 0.28`, `similarity_boost: 0.78`, `style: 0.70`, `speed: 1.14`) so pitch and intonation sound naturally enthusiastic and human.

## 4. Technical & Delivery Standards
- Format: **9:16 Native Vertical ONLY (`1080×1920`, `30 fps`)**.
- **Shopee Video `20:9` Safe Zone:** Keep all critical text, badges, product focus, and CTA strictly inside **`x = 135..915` (`width: 780px`)** and **`y = 228..1118`**.
- **Broadcast BT.709 Color Lock:** `Config.setVideoImageFormat("png"); Config.setColorSpace("bt709");` in `remotion.config.ts` plus automatic FFmpeg `yuv420p` (`tv` + `bt709` + `h264_metadata` VUI) post-pass in `scripts/render.mjs`.
- Package as slim portable RenderKit ZIP (only active referenced assets inside `public/`) and upload/update into Google Drive (`danielvexora01@gmail.com`) folder **`Affiliate Not Render`** (`1Fm1HLFQBBOFAu3WYZ-VZ3CFTAsDd3M-C`).

## 5. User's 10 Bright Blue Palette Tracker
- Used (1–10 — All 10 Complete!):
  1. **Sky Blue `#87CEEB`** — Kabel Data
  2. **Baby Blue `#89CFF0`** — Lampu Meja
  3. **Powder Blue `#B0D9F5`** — Pompa Ban
  4. **Cornflower Blue `#6495ED`** — Tumbler
  5. **Light Azure `#74C7F8`** — TWS M10
  6. **Pastel Blue `#A7C7E7`** — Sandal Pria Sport Pijat
  7. **Ice Blue `#B8E3F5`** — Sandal Clog Platform 8cm
  8. **Soft Blue `#9CCBEB`** — Sandal Mules Jaring Wanita
  9. **Cerulean `#4FAEDB`** — Tas Ransel Corduroy Bintang
  10. **Periwinkle Blue `#A5BDF5`** — Handbag Clutch Waterproof Pria
