# Affiliate Video Production Preferences (Permanent Rules)

Follow these user-mandated rules strictly for EVERY Shopee / TikTok Affiliate video project in this workspace:

## 1. Screenshot-to-Prompt Photo Workflow — Muse Single-Shot HD (PRIMARY)
- **PRIMARY MODE = Muse Single-Shot HD (`1 image = 1 full uncropped HD product angle`):**
  - Whenever the user sends product screenshots (SS) or uses the Affiliate Grabber extension, analyze the real product specs and provide **6 to 8 individual Single-Shot HD prompts** (`Shot 1..Shot 8`, aspect ratio **`3:4`**, **1 single full product angle per generated image**) so Muse generates maximum HD sharpness and **100% 1:1 fidelity** to the actual Shopee product!
  - **Shot 1 (Clean Hero Anchor)** strips all Shopee stickers/banners/colored backdrops first so the user can reuse that clean result as the master reference image for Shots 2–8 in Muse.
  - Process Muse Single-Shot HD images with `scripts/prep-single-shots.mjs` (pure `#FFFFFF` white-floor cleanup without slicing or downscaling).
  - *(Secondary Fallback: Only provide 2×2 4-panel grid prompts when the user explicitly requests quick 2-image batch generation.)*
- **Pure `#FFFFFF` Studio Background:** Every prompt MUST enforce a **100% seamless pure solid white `#FFFFFF` studio background** (NO gray/blue tint, NO wooden desks, NO room walls, NO gradients, NO text/labels/watermarks, NO props, NO hands) with subtle natural contact shadow directly underneath only.
- **ALWAYS Full Uncropped Product (NO Macro/Cropped Prompts):** NEVER prompt `"macro close-up"`, `"extreme close-up"`, or partial detail shots that cut off any part of the product at the image edge. Every shot MUST show the **100% complete, full, uncropped product** in sharp HD with generous **20% pure-white `#FFFFFF` margin on all 4 sides**. To highlight details (texture, honeycomb pattern, handle, mesh, sole, zipper), capture the **full product** cleanly in HD and **zoom in smoothly during Remotion editing** (`mode="detailZoom"`).

## 2. 5 Permanent Studio Video Styles (Anti-Duplicate Multi-Style Engine)
One product can be produced in up to **5 visually distinct, user-approved styles** (all 100% NO-BOX seamless `mixBlendMode: "multiply"` + circular `AntiBleedShield`, Shopee `20:9` Safe Zone, and BT.709 color-locked):
1. **Style 1 — Bright Blue Dynamic Studio (`Style1BrightBlueTemplate.tsx` / `AffiliateAdTemplate.tsx`):** 10-Blue cycling gradient → `#FFFFFF` center, `Anton + Plus Jakarta Sans`, opposing `KineticMarquee`, rotating `StudioHalo`, diagonal `SlashWipe`, 4-angle flash hook.
2. **Style 2 — Editorial Minimalist (`Style2EditorialMinimalistTemplate.tsx`):** Warm Gallery Stone `#ECE8E0` → `#FFFFFF`, `Plus Jakarta Sans + Instrument Serif Italic`, Curved SVG Callout Pointers pointing directly at product parts, Jet-Black + Metallic Gold `EditorialShutter`, **Editorial Redacted Jet-Black Ink Block `Rp ??.???` + Gold Hairline**, clean hairline spec line (`— A / B / C —`).
3. **Style 3 — POV Organik / Viral Story (`Style3PovOrganicStoryTemplate.tsx`):** Warm Sage Cream `#D9E8DC` → `#FFFFFF`, **NO top story progress bar**, authentic flat comment-reply sticker opener, Mobile Gallery Swipe transitions, `Outfit + Caveat`, **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows & Squiggle Underlines**, `↙ INTIP PRODUKNYA DI BAWAH`.
4. **Style 4 — Kinetic Pop Flash (`Style4KineticPopTemplate.tsx`):** Organic animated Coral Apricot `#FFD8C8` & Mint Aqua `#C4F1DF` SVG waves → `#FFFFFF`, **Direct `3 ALASAN [PRODUK] INI` Hook (NEVER write `"Stop scroll"`)**, **`Bricolage Grotesque 800`** display font, sharp tilted `01 / 02 / 03` `KineticTape`, Whip-Pan cuts, animated hopping variant underline (`22 CM · 24 CM · 26 CM`).
5. **Style 5 — Upgrade Check / Compare (`Style5UpgradeCheckTemplate.tsx`):** Cool Pearl Slate `#DCE5F0` → `#FFFFFF`, `Space Grotesk + Plus Jakarta Sans`, **Silky Blur-Lift Before→After Reveal (ZERO `✕` icon & ZERO red diagonal slash!)**, **Active-Focus Cobalt `#2563EB` Architectural Split Feature Columns** synced to VO (ZERO generic green progress bars!), 360° multi-angle inspect, `↙ NGGAK HARUS BELI, INTIP AJA`.

## 3. Visual Taste Rules — NO Boxed Designs & NO AI-Template UI Pills ("Anti-AI-Pill Rule")
- **NO Boxed Photo Frames ("Tidak Suka Desain Kotak"):** NEVER put products inside rectangular photo frames or boxed card borders. Always use `mixBlendMode: "multiply"` on the outer transformed wrapper `div` + circular pure-white `AntiBleedShield` directly behind the product. Size portrait `3:4` studio PNG containers generously (`width: 920–960, height: 920–940` at `top: 224–268`) so the real product looks large and dominant using its own natural studio contact shadow (never add a disconnected fake shadow strip below the PNG).
- **NO Generic AI-Template SaaS Pills / Sterile Widgets:**
  - NEVER use generic rounded white SaaS chips (`borderRadius: 999`, thin border, soft shadow, `✓` circle icons) for callouts, specs, or price tags.
  - NEVER add fake top story progress bars (Style 3), generic green benchmark/progress bars (Style 5), `✕` icons + red diagonal slash overlays (Style 5), `"Stop scroll"` filler text (Style 4), or stretched/weird display fonts like `Syne`.
  - Use authentic pro motion design elements: editorial ink redaction + gold hairlines, curved SVG pointers, brushed highlighter marker strokes + hand-drawn SVG arrows/underlines, sharp tilted kinetic tape, and Cobalt active-focus architectural split columns.
- **Tight High-Retention Pacing (`18–29s`) & Decoupled Cadence:**
  - **Product Layer (Fast — every 1.8–2.6s):** Transition the product to a fresh HD studio angle, `detailZoom`, `panAcross`, or `pullOut` every **1.8–2.6s** using all 6–8 HD studio images.
  - **Top Headline Layer (Calm — 3.5–5.0s):** DECOUPLE top headlines from rapid product cuts (max 1–2 headlines per scene, synced to VO clauses) so viewers read effortlessly.
- **No Tiny Clutter Text, No Promo Spam, No Mid-Video Bottom Bars:**
  - Never add micro-labels (`NO. 01`, SKU codes like `iMFG-SCC`), promo spam (`Diskon 60%`, `Mall ORI`, `Garansi`, `Flash Sale`, `Star+ Seller`), hard-sell marquees (`LANGSUNG CHECKOUT`), or any caption/HUD bar below the product in Scenes 1–3.
- **100% Click-Curiosity Closing CTA ONLY (`↙` Bottom-Left Arrow, `~4.5–5.8s` Hold):**
  - Focus **100%** on making viewers reflexively tap Shopee's bottom-left orange basket out of pure curiosity (ZERO hard-sell `Beli sekarang` / `Langsung checkout`).
  - Rotate across the **6 Human Click-Curiosity Triggers**:
    1. *Zero-Pressure Permission:* `↙ NGGAK HARUS BELI, INTIP AJA`
    2. *Price-Shock Open Loop:* `↙ TEBAK HARGANYA? CEK DI BAWAH` (pair with editorial redacted `Rp ??.???`)
    3. *Unseen-Variant Curiosity:* `↙ INTIP WARNA LAINNYA DI BAWAH`
    4. *Real-Buyer Spy / Organic Peek:* `↙ INTIP PRODUKNYA DI BAWAH` / `↙ INTIP FOTO ASLI PEMBELI DI BAWAH`
    5. *Personal Status Check:* `↙ CEK UKURANMU MASIH ADA?` / `↙ CEK WARNA INCARANMU DI BAWAH`
    6. *Micro-Commitment Save:* `↙ SIMPAN DULU BIAR NGGAK HILANG`

## 4. Watch-to-End Human Psychology Copywriting & Expressive Indonesian VO
- Write tight, natural conversational Bahasa Indonesia (**Open-Loop Hook → Sensory Micro-Proof + Forward Bridge → Identity Mirror + 1 Controlled Mystery → Zero-Pressure Click Payoff**) with expressive punctuation (`?`, `...`, `!`) — never stiff textbook spec reading.
- **Primary VO:** ElevenLabs Voice **Mona** (`zjmMdjff4JG35O3EQJBV`, `eleven_multilingual_v2`, `stability: 0.28`, `similarity_boost: 0.78`, `style: 0.70`, `speed: 1.14`) via `scripts/generate-vo.mjs`.
- **Free Neural Fallback VO (when ElevenLabs quota is low):** Python `edge-tts` (`id-ID-GadisNeural` with per-scene rate/pitch prosody + 30fps word timestamps + `-15 LUFS` loudnorm) via `scripts/generate-vo-edge.py`.

## 5. Technical & Delivery Standards
- Format: **9:16 Native Vertical ONLY (`1080×1920`, `30 fps`)**.
- **Shopee Video `20:9` Safe Zone:** Keep all critical text, callouts, product focus, and CTA strictly inside **`x = 135..915` (`width: 780px`)** and **`y = 228..1118`**.
- **Broadcast BT.709 Color Lock & Loudness:** `remotion.config.ts` (`png` + `bt709`) + `scripts/render-bt709.mjs` using relative `"out/_raw_bt709.mp4"` (safe for Windows paths with spaces!) + FFmpeg `yuv420p` (`tv` + `bt709` + `h264_metadata` VUI) + `-af "volume=3.0dB,alimiter=limit=0.92"` (`~-14.5 dB` mean volume, never clips). Render at default `Concurrency 1x`.
- Package slim portable RenderKit ZIP (only active referenced assets inside `public/`) and upload/update to Google Drive folder **`Affiliate Not Render`** when requested.

## 6. Style 1 — 10 Bright Blue Palette Tracker
1. Sky Blue `#87CEEB` · 2. Baby Blue `#89CFF0` · 3. Powder Blue `#B0D9F5` · 4. Cornflower Blue `#6495ED` · 5. Light Azure `#74C7F8` · 6. Pastel Blue `#A7C7E7` · 7. Ice Blue `#B8E3F5` · 8. Soft Blue `#9CCBEB` · 9. Cerulean `#4FAEDB` · 10. Periwinkle Blue `#A5BDF5` (cycle continuously 1→10).
