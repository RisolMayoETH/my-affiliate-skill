# 01 — Permanent Rules, Safe Zones & 10 Bright Blue Palette

Every agent using `my-affiliate-skill` MUST treat these rules as hard acceptance gates. Violating any rule below requires an immediate fix before delivery.

---

## Hard "MUST" vs "NEVER" Checklist

| Area | MUST DO | NEVER DO |
|---|---|---|
| **Photo Prompts** | Provide 1–2 prompts of **2×2 studio grid (`3:4`, 4 panels/prompt = 4–8 angles)** with **100% pure `#FFFFFF` white background** and generous margin on all 4 sides. | Never prompt lifestyle rooms, wooden tables, marble counters, colored backdrops, gradients, text, logos, or watermarks. |
| **Product Framing** | Show the **100% complete, full, uncropped product** in every panel. Highlight details via Remotion digital `detailZoom`. | Never prompt `"macro close-up"`, `"extreme close-up"`, `"zoomed-in detail"`, or any angle that clips the product at the panel edge. |
| **Layout Style** | Seamless **Kipas Angin / Kabel Data** studio look: Bright Blue → `#FFFFFF` center gradient + `mixBlendMode: "multiply"` on outer wrapper `div` + circular `AntiBleedShield`. | Never place products inside rectangular boxes, polaroid frames, rounded card borders, or drop-shadow photo containers ("tidak suka desain kotak"). |
| **Opening Hook** | Dynamic 3-stage hook (`0.0–0.8s` **4-angle rapid beat-flash**) → rotate **Curiosity Open-Loop Hook** (`TEBAK HARGANYA?` / `RAHASIANYA DI SINI`) OR **Pain + diagonal slash** → **mid-hook angle swap (`popTilt`) + highlight bar**. | Never hold 1 static product image through the opening hook or reveal 100% of everything in second 1. |
| **Duration & Pacing** | **Tight 18–24s High-Retention Arc** + **Decoupled Cadence:** Switch **product photo/camera angle every 1.8–2.4s** (9–11 beats via `detailZoom`, `panAcross`, `pullOut`) while holding **top headlines calmly for 3.5–5.0s** (max 1–2 headlines per scene). | Never drag to 33–35s (causes swipe-aways & resolves curiosity too early), never leave 1 angle static >4s, and **never swap top headlines every 2s**. |
| **On-Screen Copy** | Bold, punchy, scannable `Anton` headlines + short `Plus Jakarta Sans` benefit pills (max 2–5 words). Use curiosity-safe marquees (`INTIP DI BAWAH`, `CEK DI KERANJANG`). | Never add tiny clutter (`NO. 01`, SKU/model codes like `iMFG-SCC` / `YLE-01`, `10RB+ TERJUAL`), hard-sell marquees (`LANGSUNG CHECKOUT`), or promo spam (`Diskon 60%`, `Mall ORI`, `Garansi`, `Flash Sale`, `Star+ Seller`). |
| **Bottom Space** | Keep the area underneath the product **100% clean & empty in Scenes 1–3**; only show the single-line closing CTA in Scene 4. | Never render mid-video bottom caption bars, dark HUD strips, or spec bars below the product in Scenes 1–3. |
| **Closing CTA & Scene 4** | **100% Click-Curiosity Psychology + Trigger-Matched Visuals (`Rp ??.???` / `+ WARNA LAIN` / spy check)** + **bottom-left diagonal arrow (`↙`)** pointing to Shopee's real bottom-left basket, held **4.5–5.0s** in Scene 4 (*`↙ NGGAK HARUS BELI, INTIP AJA`*, *`↙ TEBAK HARGANYA? CEK DI BAWAH`*, *`↙ INTIP FOTO ASLI PEMBELI DI BAWAH`*, *`↙ SIMPAN DULU BIAR NGGAK HILANG`*). | Never use hard-sell push (`Beli sekarang`, `Langsung checkout`), show CTA for only 2–3s at the very end, use generic static Scene 4 visuals, or add `"Diskon 60% / Mall ORI / Garansi"` clutter. |
| **Copywriting & VO** | **Watch-to-End Human Psychology** (Open-Loop Hook → Sensory Micro-Proof + Forward Bridge → Identity Mirror + 1 Controlled Mystery → Zero-Pressure Click Payoff, ~46–62 words) via ElevenLabs **Mona** (`stability: 0.28`, `style: 0.70`, `speed: 1.14`). | Never write stiff spec-sheet sentences, never spoil every detail before Scene 4, and never use flat/robotic high-stability TTS settings. |
| **Format & Color** | **9:16 Native Vertical ONLY (`1080×1920`, `30fps`)**, Shopee `20:9` Safe Zone, **Broadcast BT.709 `yuv420p` color lock**. | Never export 16:9 letterboxed affiliate videos or raw uncalibrated full-range Rec.601 MP4s (they look washed out on Shopee Video). |

---

## Shopee Video `20:9` Safe Zone Specification (`1080×1920`)

Shopee Video mobile feeds crop the outer left/right margins on narrow `20:9` screens and overlay heavy UI chrome (top header tabs, right-side like/comment/share buttons, bottom product anchor card, caption & username).

Keep **100% of critical headlines, pills, hero product focus, HUD bars, color swatches, and the CTA button** inside this exact box:

```ts
export const CANVAS_W = 1080;
export const CANVAS_H = 1920;
export const SAFE_L = 135;          // Left boundary: x = 135px
export const SAFE_W = 780;          // Safe width: 780px (right boundary: x = 915px)
export const SAFE_CX = 525;         // Horizontal center of safe zone (135 + 780/2)
export const SAFE_TOP = 228;        // Top headline start: y = 228px
export const SAFE_BOTTOM = 1118;    // Bottom-most HUD / CTA bottom edge: y <= 1118px
```

### Vertical Band Map (Inside Safe Zone)
- `y = 228..395`: Top Headlines (`MaskedLine`), Pain/Solution Swap, `PopPill` badges, or Color Swatch row.
- `y = 410..985`: Central Pure-White Hero Product Stage (`AntiBleedShield` at `cy = 695..735`, `r = 345`; `StudioHalo` at `r = 300..308`; `DynamicProduct` `width: 740..780`, `height: 560..635`).
- `y = 996..1105`: **Scene 4 ONLY** — Closing CTA Button (`top: 996`, height `~90px` → ends cleanly around `y = 1086`, well above `1118`). Keep this band **100% empty** in Scenes 1–3 (NO mid-video bottom caption/HUD bars!).
- `y = 1118..1920`: Intentionally kept clear of critical text/CTA (only smooth gradient bleed into Bright Blue so Shopee's bottom product card, caption, and buttons never cover any text!).

---

## 10 Bright Blue Studio Palette (Complete Pre-Calculated Tokens)

Cycle sequentially from **#1 to #10** across each batch of 10 videos so an affiliate channel looks cohesive, bright, clean, and premium while every video still has its own distinct shade. After #10, restart from #1.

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

### Shared Constant Colors Across All 10 Palettes
```ts
ink: "#0F172A",
crimson: "#E11D48",
haloInner: "rgba(15,23,42,0.18)",
orange: "#EE4D2D",
orangeBright: "#FF6633",
```
