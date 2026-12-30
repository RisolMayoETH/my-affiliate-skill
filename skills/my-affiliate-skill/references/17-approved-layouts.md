# Tata letak dan font yang disetujui · 2.0.0-rc.4

Default untuk video vertikal **1080 × 1920, 30 fps**. Semua perubahan dalam tabel
dihitung dari koordinat template **asli (belum digeser)**, bukan ditumpuk di atas
proyek sebelumnya. Satu persen tinggi layar = 19,2px. Tanda + berarti turun.
Ukuran 90% adalah skala linear, bukan luas; pusat produk tetap di pusat wadah.
Pilihan font berasal dari template yang telah dipratinjau; tidak ada pemelaran font.

| Style | Font judul / pendukung | Judul dan teks | Produk | Skala/framing |
|---|---|---:|---:|---|
| 1 Bright Sky | Anton / Plus Jakarta Sans | +192 | +192 | Tetap seperti rc.3 |
| 2 Editorial | Plus Jakarta Sans / Instrument Serif italic | +192 | +192 | Wadah utama 900 × 610, top lokal 414; CTA lineup 880 × 555, top lokal 402 |
| 3 POV Organic | Outfit / Caveat | +192 | +192 | Wadah asli 935 × 935 |
| 4 Kinetic Pop | Bricolage Grotesque / Plus Jakarta Sans | +192 | +192 | Wadah asli 940 × 940 |
| 5 Upgrade Check | Space Grotesk / Plus Jakarta Sans | +192 | +192 | Wadah asli 930 × 930 |
| 6 Femme Chic | Instrument Serif / Plus Jakarta Sans | +192 | +192 | Wadah asli 920 × 920, tanpa perubahan skala |
| 7 Real Life UGC | Arial, rata kiri | +192 | 0 | 100% |
| 8 Premium Cinematic | Georgia serif italic, rata tengah / Arial untuk label | +192 | +96 | 100% |
| 9 Product Demonstration | Arial, rata kiri | +96 | +96 | 90% |
| 10 Native Social Review | Arial, rata tengah | +192 | 0 | 90% |

Style 2: judul utama 58px dengan Instrument Serif 68px, headline berikutnya 59px,
headline detail 48px; aksen garis emas dekoratif #B98922. Label kecil mengikuti
warna pendukung palet. Rentang zoom dan geser dibatasi agar produk lebar tetap
utuh. Sesuaikan asal zoom dan titik callout dengan foto produk sesungguhnya,
bukan koordinat contoh. Wadah bersifat responsif terhadap rasio foto
(`objectFit: "contain"`); ukuran tampak dapat berbeda pada produk tinggi/sempit.

Style 3–6 memakai ukuran produk dan font bawaan masing-masing, latar/dekorasi
tetap diam ketika headline dan foto digeser. Style 2–6 juga menggeser proof
tambahan (beat 5) tepat satu kali; Style 1 sudah menanganinya melalui stage asli.
CTA mengikuti +192px dari tempat lokal (studio top 996 → 1188, media top 1000 →
1192). Perubahan judul khusus Style 9 tidak mengubah CTA. Agar foto tidak tertutup
CTA, pada beat penutup saja Style 3–6 menempatkan lineup dalam wadah
850 × 510 (top lokal 420). Preset media memuat shot penutup di ruang kosong
antara blok judul dan CTA dengan jarak 32px, menggunakan skala masing-masing
(100% atau 90%). Ukuran dan posisi pembuka/proof tetap seperti preview.

## Pilihan warna

Gunakan [referensi 16](16-palette-guide.md) dan [galeri palet](../Palet-Affiliate.html).
Seluruh sepuluh pilihan yang disetujui tersedia pada Styles 1–10, ditambah tiga
palet legacy yang tetap dipertahankan. Latar, tinta judul, teks pendukung, aksen dan
CTA dipilih sebagai satu kombinasi; jangan mewarnai ulang produk. Style 4
menggunakan gelombang warna aksen transparan dan Style 2 mempertahankan garis
emas tipis dekoratif. Palet otomatis dan ID lama tetap berlaku.

## Implementasi / pemeriksaan

- `templates/layout.mjs` adalah satu sumber offset Style 2–10; builder
  menyalinnya menjadi `src/layout.mjs` dalam RenderKit, sehingga bisa diedit
  tanpa mengubah skill global. Style 1 tetap memakai `STYLE1_OFFSET_Y`.
- Preview memeriksa foto ilustrasi saja. Style 7 dan 9 **tetap memerlukan rekaman
  MP4/WebM asli untuk produksi**; jangan gunakan foto AI sebagai bukti demo.
- Periksa setiap shot, proof dan CTA terhadap overlay Shopee/TikTok sebenarnya.
  Posisi pilihan pengguna tidak menjamin area aman. Jika teks/produk terpotong,
  CTA menutupi detail penting, atau terhalang UI, sesuaikan offset, asal zoom,
  framing/shot pada salinan proyek dan cek ulang; jangan mengubah template global
  secara diam-diam. Konten lapangan boleh menempatkan caption/CTA di atas media
  tetapi jangan menutupi bukti yang relevan. Tidak ada klaim performa tanpa data.
