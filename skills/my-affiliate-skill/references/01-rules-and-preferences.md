# 01 — Permanent Rules, 5-Style Roster, Anti-AI-Pill Taste, Safe Zones & 10 Blue Palette

Every agent using `my-affiliate-skill` MUST treat these rules as hard acceptance gates. Violating any rule below requires an immediate fix before delivery.

---

## Hard "MUST" vs "NEVER" Checklist

| Area | MUST DO | NEVER DO |
|---|---|---|
| **Photo Prompts (PRIMARY)** | Generate **6–8 individual Muse Single-Shot HD prompts (`1 image = 1 full uncropped HD angle`, vertical `3:4`)** on **100% pure `#FFFFFF` white background** with **20% white margin on all 4 sides** and strict **1:1 fidelity** to the real product. Use **Shot 1 (Clean Hero Anchor)** as reference for Shots 2–8 in Muse! *(Only use 2×2 grids when explicitly asked.)* | Never cram 4 angles into a low-res grid when Muse single-shot HD is preferred; never prompt rooms, wooden tables, marble counters, colored backdrops, gradients, text, logos, or watermarks. |
| **Product Framing** | Show the **100% complete, full, uncropped product** in every shot. Highlight details via Remotion digital `detailZoom`. | Never prompt `"macro close-up"`, `"extreme close-up"`, `"zoomed-in detail"`, or any angle that clips the product at the image edge. |
| **Layout Style (NO BOXES)** | Seamless **5-Style Studio Architecture** (`mixBlendMode: "multiply"` on outer wrapper `div` + circular `AntiBleedShield` + generous `920–960 × 920–940` portrait `3:4` container using natural studio shadow). | Never place products inside rectangular boxes, polaroid frames, rounded card borders, drop-shadow photo containers ("tidak suka desain kotak"), or add fake disconnected ground-shadow strips below PNGs. |
| **Anti-AI-Pill Visual Taste** | Use authentic human motion design: **Editorial Jet-Black Ink Redaction + Gold Hairlines** (Style 2), **Brushed Highlighter Marker Tape + Hand-Drawn SVG Doodle Arrows/Squiggles** (Style 3), **Proportional `Bricolage Grotesque 800` + Tilted `KineticTape`** (Style 4), **Cobalt `#2563EB` Active-Focus Architectural Split Columns + Blur-Lift Reveal** (Style 5). | **NEVER** use generic Tailwind/SaaS rounded white pill chips (`borderRadius: 999`, thin border, `✓` circle icon), fake top story progress bars (Style 3), generic green benchmark/progress bars (Style 5), `✕` icons + red slash overlays (Style 5), `"Stop scroll"` filler text (Style 4), or stretched/weird fonts like `Syne`. |
| **Duration & Pacing** | **Tight `18–28s` High-Retention Arc** + **Decoupled Cadence:** Switch **product photo/camera angle every `1.8–2.6s`** (using all 6–8 HD shots via `detailZoom`, `panAcross`, `pullOut`) while holding **top headlines calmly for `3.5–5.0s`** (max 1–2 headlines per scene). | Never leave 1 angle static >4s, never drag past 30s, and **never swap top headlines every 2s**. |
| **On-Screen Copy** | Clean, proportional typography + curiosity-safe ambient copy (`INTIP DI BAWAH`, `CEK DI KERANJANG`). | Never add tiny clutter (`NO. 01`, SKU/model codes like `iMFG-SCC`, `10RB+ TERJUAL`), hard-sell marquees (`LANGSUNG CHECKOUT`), or promo spam (`Diskon 60%`, `Mall ORI`, `Garansi`, `Flash Sale`, `Star+ Seller`). |
| **Bottom Space** | Keep the area underneath the product **100% clean & empty in Scenes 1–3**; only show the single-line closing CTA in Scene 4. | Never render mid-video bottom caption bars, dark HUD strips, or spec bars below the product in Scenes 1–3. |
| **Closing CTA & Scene 4** | **100% Click-Curiosity Psychology + Trigger-Matched Visuals** + **bottom-left diagonal arrow (`↙`)** pointing to Shopee's real bottom-left basket, held **`4.5–5.8s`** in Scene 4 (*`↙ NGGAK HARUS BELI, INTIP AJA`*, *`↙ TEBAK HARGANYA? CEK DI BAWAH`*, *`↙ INTIP PRODUKNYA DI BAWAH`*, *`↙ CEK UKURANMU MASIH ADA?`*, *`↙ SIMPAN DULU BIAR NGGAK HILANG`*). | Never use hard-sell push (`Beli sekarang`, `Langsung checkout`), show CTA for only 2s, or add `"Diskon 60% / Mall ORI / Garansi"` clutter. |
| **Copywriting & VO** | **Watch-to-End Human Psychology** (Open-Loop Hook → Sensory Micro-Proof + Forward Bridge → Identity Mirror + 1 Controlled Mystery → Zero-Pressure Click Payoff) via ElevenLabs **Mona** (`stability: 0.28`, `style: 0.70`, `speed: 1.14`) or free neural fallback **`edge-tts` (`id-ID-GadisNeural`)**. | Never write stiff spec-sheet sentences, never spoil every detail before Scene 4, and never use flat/robotic monotonic TTS. |
| **Format, Color & Loudness** | **9:16 Native Vertical ONLY (`1080×1920`, `30fps`)**, Shopee `20:9` Safe Zone, **Broadcast BT.709 `yuv420p` VUI color lock** + **`+3dB` broadcast limiter (`~-14.5 dB` mean volume)**. | Never export 16:9 letterboxed affiliate videos, uncalibrated Rec.601 MP4s, or quiet (`< -18 dB`) audio mixes. |

---

## Shopee Video `20:9` Safe Zone Specification (`1080×1920`)

Shopee Video mobile feeds crop the outer left/right margins on narrow `20:9` screens and overlay heavy UI chrome (top header tabs, right-side like/comment/share buttons, bottom product anchor card, caption & username).

Keep **100% of critical headlines, callouts, hero product focus, specs, and the CTA button** inside this exact box:

```ts
export const CANVAS_W = 1080;
export const CANVAS_H = 1920;
export const SAFE_L = 135;          // Left boundary: x = 135px
export const SAFE_W = 780;          // Safe width: 780px (right boundary: x = 915px)
export const SAFE_CX = 525;         // Horizontal center of safe zone (135 + 780/2)
export const SAFE_TOP = 220;        // Top headline start: y = 218..228px
export const SAFE_BOTTOM = 1118;    // Bottom-most CTA bottom edge: y <= 1118px
```

### Vertical Band Map (Inside Safe Zone)
- `y = 218..395`: Top Headlines, Editorial Callout Labels, Highlighter Marker Notes, Active Split Feature Strips, or Redacted `Rp ??.???` Header.
- `y = 240..1120` (Visual Product Body centered around `y = 430..960`): Central Pure-White Hero Product Stage (`AntiBleedShield` at `cy = 695..735`, `r = 355..400`; portrait `3:4` Muse HD PNG wrapper sized generously at `width: 920..960`, `height: 920..940`, `top: 224..268` with `objectFit: "contain"` so the product looks bold and dominant!).
- `y = 996..1105`: **Scene 4 ONLY** — Closing CTA Button (`top: 996`, height `~90px` → ends cleanly around `y = 1086`, well above `1118`). Keep this band **100% empty** in Scenes 1–3!
- `y = 1118..1920`: Intentionally clear of critical text/CTA so Shopee's bottom product anchor card, caption, and buttons never cover any text.

---

## Style 1 — 10 Bright Blue Studio Palette (Complete Pre-Calculated Tokens)

Cycle sequentially from **#1 to #10** whenever producing **Style 1 (`Bright Blue Dynamic Studio`)** videos. After #10, restart from #1.

| # | Name | `blue` (Outer) | `blueMid` (15%/85%) | `accent` (Highlight/Pill) | `marqueeRgba` | `haloOuter` | `hlBg` (Marker Bar) |
|---|---|---|---|---|---|---|---|
| **1** | **Sky Blue** | `#87CEEB` | `#BFE5F5` | `#0369A1` | `rgba(3,105,161,0.08)` | `rgba(135,206,235,0.82)` | `rgba(135,206,235,0.68)` |
| **2** | **Baby Blue** | `#89CFF0` | `#C2E6F8` | `#0284C7` | `rgba(2,132,199,0.08)` | `rgba(137,207,240,0.82)` | `rgba(137,207,240,0.68)` |
| **3** | **Powder Blue** | `#B0D9F5` | `#D6ECFA` | `#1D4ED8` | `rgba(29,78,216,0.07)` | `rgba(176,217,245,0.85)` | `rgba(176,217,245,0.75)` |
| **4** | **Cornflower Blue** | `#6495ED` | `#AEC8F6` | `#1E40AF` | `rgba(30,64,175,0.08)` | `rgba(100,149,237,0.78)` | `rgba(100,149,237,0.58)` |
| **5** | **Light Azure** | `#74C7F8` | `#B6E1FC` | `#0369A1` | `rgba(3,105,161,0.08)` | `rgba(116,199,248,0.82)` | `rgba(116,199,248,0.68)` |
| **6** | **Pastel Blue** | `#A7C7E7` | `#D1E2F3` | `#1E3A8A` | `rgba(30,58,138,0.08)` | `rgba(167,199,231,0.84)` | `rgba(167,199,231,0.74)` |
| **7** | **Ice Blue** | `#B8E3F5` | `#DAF1FA` | `#0E7490` | `rgba(14,116,144,0.08)` | `rgba(184,227,245,0.85)` | `rgba(184,227,245,0.75)` |
| **8** | **Soft Blue** | `#9CCBEB` | `#CCE4F5` | `#0F4C81` | `rgba(15,76,129,0.08)` | `rgba(156,203,235,0.82)` | `rgba(156,203,235,0.72)` |
| **9** | **Cerulean** | `#4FAEDB` | `#A2D5EE` | `#0C4A6E` | `rgba(12,74,110,0.08)` | `rgba(79,174,219,0.78)` | `rgba(79,174,219,0.62)` |
| **10** | **Periwinkle Blue** | `#A5BDF5` | `#CFDDF9` | `#3730A3` | `rgba(55,48,163,0.08)` | `rgba(165,189,245,0.82)` | `rgba(165,189,245,0.72)` |
