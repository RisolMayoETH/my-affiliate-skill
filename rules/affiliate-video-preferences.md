---
trigger: always_on
---

# My Affiliate Video Production Rules (Permanent Guardrails)

Follow these non-negotiable rules strictly on EVERY Shopee Video / TikTok Affiliate video project. These rules take precedence over generic defaults.

## 1. Screenshot-to-Prompt Photo Workflow (2×2 Studio Grid, Full Uncropped Only)
- When the user shares raw product screenshots (SS) or points to a product folder, inspect all real product details (shape, colorways, textures, materials, ports/straps/soles, accessories) and immediately deliver **1 to 2 studio grid prompts**.
- Each prompt generates a **2×2 grid = 4 panels** in vertical **`3:4`** aspect ratio (**4 to 8 distinct studio angles total** per product).
- **100% Pure Solid White `#FFFFFF` Background:** Every panel MUST use a seamless pure solid white `#FFFFFF` studio background (NO gray/blue/beige tint, NO wooden desks, NO bedroom walls, NO room props, NO gradient backdrops, NO text, NO logos/watermarks, NO price badges).
- **ALWAYS 100% Full Uncropped Product (ZERO Macro/Cropped Prompts):**
  - **NEVER** prompt `"macro close-up"`, `"extreme close-up"`, `"cropped detail"`, `"partial view"`, or any framing that cuts off any part of the product at the panel edge.
  - Every panel MUST show the **complete, 100% uncropped product** in sharp HD with generous `#FFFFFF` breathing room on all 4 sides.
  - Whenever the video needs to highlight a specific detail (front mesh, massage sole, zipper, charm, stitching, fabric weave, nozzle), shoot the **full product** cleanly in HD and perform a **smooth digital zoom-in (`detailZoom`) during Remotion video editing** instead.

## 2. Seamless Visual Layout — NO Boxed Designs & Dynamic Pacing
- **NEVER use boxed / framed product cards** ("tidak suka desain kotak"). Never trap product PNGs inside rectangular borders, card frames, or drop-shadow photo boxes.
- **Mandatory Seamless Studio Architecture ("Kipas Angin / Kabel Data Standard"):**
  - Vertical studio gradient cycling the user's **10 Bright Blue Palette** at top & bottom, fading smoothly into **pure `#FFFFFF` white** across the central product stage (`28%..72%`).
  - Render pure-white studio product images using **`mixBlendMode: "multiply"`** directly on the **outer transformed wrapper `div`** (never only on `<Img>`).
  - **Mandatory Anti-Bleed Radial Shield:** Place a circular pure-white radial shield (`borderRadius: "50%"`, `radial-gradient(circle closest-side, #FFFFFF 58%, rgba(255,255,255,0.9) 74%, rgba(255,255,255,0) 100%)`) **ABOVE** gliding `KineticMarquee` watermarks and **DIRECTLY BEHIND** the `multiply` product so background text never bleeds through light/white product parts and never shows a rectangular edge.
- **Dynamic Animated Opening Hook (NEVER Static):**
  - Never hold 1 static product photo across the opening hook.
  - Open with a **rapid 4-angle beat-flash (`0.0–0.8s`, 6 frames each)** → **pain headline + animated diagonal strikethrough slash** over a sliding product angle → **mid-hook angle swap (`popTilt`)** + sweeping highlighter marker bar (`hlBar`) when the product solution reveals.
- **Snappy Product Pacing + Calm Readable Headlines (Decoupled Cadence Rule):**
  - **Product Layer (Fast — every 1.8–2.6s):** Switch the product photo angle or virtual camera move (`flash`, `slideLeft`, `slideRight`, `popTilt`, `detailZoom`, `panAcross`, `pullOut`, `popUp`) every **1.8–2.6 seconds** (~12–13 visual beats in a 30s video) utilizing all 6–8 generated studio photos.
  - **Top Headline / Caption Layer (Calm — 3.5–5.0s hold):** **ALWAYS DECOUPLE top headlines from rapid product photo switches!** Never change the top headline/pill every 2 seconds (it makes viewers dizzy). Hold each top headline cleanly for **3.5–5.0 seconds** (max **1–2 headlines per scene**, aligned to full VO clauses) while only the product transitions smoothly beneath it.
- **Zero Clutter & Zero Promo Spam:**
  - **FORBIDDEN tiny clutter text:** Never add micro-labels (`NO. 01`), SKU/model codes (`iMFG-SCC`, `YOUNGPRO YLE-01`), sales counters (`10RB+ TERJUAL`), or tiny secondary captions.
  - **FORBIDDEN promo/store spam:** Never add `Diskon 60%`, `Mall ORI`, `Garansi 12 bulan`, `Flash Sale`, `Star+ Seller`, `Gratis Ongkir`, or trust sub-lines.
- **No Mid-Video Bottom Caption / HUD Bar:** NEVER render any caption strip, benefit bar, or dark HUD pill underneath the product during Scenes 1–3. Keep the space below the product 100% clean until the closing CTA appears in Scene 4.
- **100% Click-Curiosity Closing CTA (6 Human Click-Psychology Triggers — NO Hard-Sell):**
  - Focus **100%** on making viewers tap the orange basket out of natural human curiosity (even if they don't intend to buy right now). **NEVER** push `"Beli sekarang"` / `"Checkout sekarang"` or promo/discount/warranty spam.
  - Rotate crisp **1-line** Scene 4 buttons synced to Mona's zero-pressure VO across 6 behavioral triggers:
    1. *Zero-Pressure Permission:* `NGGAK HARUS BELI, INTIP AJA ↓` / `CUMA INTIP HARGANYA DI BAWAH ↓`
    2. *Price-Shock Open Loop:* `TEBAK HARGANYA? CEK DI BAWAH ↓` / `KAGET LIHAT HARGANYA DI BAWAH ↓`
    3. *Hidden-Variant Curiosity:* `INTIP WARNA LAINNYA DI BAWAH ↓` / `CEK MOTIF & WARNA DI BAWAH ↓`
    4. *Real-Buyer Spy:* `INTIP FOTO ASLI PEMBELI DI BAWAH ↓` / `CEK REVIEW ASLINYA DI BAWAH ↓`
    5. *Personal Status Check:* `CEK UKURANMU MASIH ADA? ↓` / `CEK WARNA INCARANMU DI BAWAH ↓`
    6. *Micro-Commitment Save:* `SIMPAN DULU BIAR NGGAK HILANG ↓` / `INTIP & SIMPAN DI KERANJANG ↓`

## 3. Natural, Expressive Indonesian Voice Over (NOT Flat Reading)
- Write lively, conversational Bahasa Indonesia creator copywriting with rising questions, warm human reactions, and natural spoken pauses (`...`, `?`, `!`) — never stiff textbook spec reading.
- ElevenLabs settings: Voice **Mona** (`zjmMdjff4JG35O3EQJBV`), model **`eleven_multilingual_v2`**, expressive tuning:
  - `stability: 0.28`
  - `similarity_boost: 0.78`
  - `style: 0.70`
  - `speed: 1.14`
  - `use_speaker_boost: true`
- End every VO script with a warm, **zero-pressure Click-Curiosity prompt** (from the 6 psychological triggers) that invites viewers to peek, guess the price, check real buyer photos, or save for later — NEVER pushy sales language.

## 4. Technical, Safe Zone & Delivery Standards
- **Format:** **9:16 Native Vertical ONLY (`1080×1920`, `30 fps`)**.
- **Shopee Video `20:9` Safe Zone:** Keep ALL critical headlines, pills, HUD bars, hero product focus, color swatches, and CTA strictly inside **`x = 135..915` (`width: 780px`, `SAFE_CX = 525`)** and **`y = 228..1118`**.
- **Broadcast BT.709 Color Lock (Anti-Washed-Out Shopee Upload):**
  - `remotion.config.ts`: `Config.setVideoImageFormat("png"); Config.setColorSpace("bt709");`
  - Automatic FFmpeg post-pass in `scripts/render.mjs`: `scale=out_range=tv:out_color_matrix=bt709,eq=saturation=1.08:contrast=1.02:gamma=0.99,format=yuv420p` + `h264_metadata` VUI flags (`colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0`).
- **Delivery:** Verify visual keyframes across all 4 scenes before delivery. Package as a **slim portable RenderKit ZIP** (containing only active `staticFile()` assets inside `public/`) and upload/update into Google Drive folder **`Affiliate Not Render`** (when the user requests Drive upload or ZIP delivery).
- **10 Bright Blue Palette Cycle:** Rotate cleanly through all 10 bright sky-blue tones (`#87CEEB`, `#89CFF0`, `#B0D9F5`, `#6495ED`, `#74C7F8`, `#A7C7E7`, `#B8E3F5`, `#9CCBEB`, `#4FAEDB`, `#A5BDF5`), then repeat from #1 on the next batch.
