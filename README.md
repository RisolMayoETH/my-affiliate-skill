# my-affiliate-skill · 2.0.0-rc.4

Skill untuk membuat satu video affiliate Shopee atau TikTok yang membantu pembeli mengambil keputusan. Fokus awalnya perempuan. Setiap video menyelesaikan satu pertanyaan. Tidak perlu membuat serial.

**[Panduan agent: mulai di sini](skills/my-affiliate-skill/PANDUAN-AGENT.md)** · [Instruksi agen](skills/my-affiliate-skill/SKILL.md) · [Panduan produksi](skills/my-affiliate-skill/RUNBOOK.md) · [Alur 10 modul](skills/my-affiliate-skill/references/15-buyer-workflow.md) · [Panduan warna](skills/my-affiliate-skill/references/16-palette-guide.md) · [Pengujian](TESTING.md)

## Coba langsung

Buka [Palet-Affiliate.html](skills/my-affiliate-skill/Palet-Affiliate.html) setelah diekstrak. Ubah judul, coba foto produk transparan dan buka detail warna. Foto hanya diproses di perangkat. Gunakan nama palet pilihan pada brief, misalnya `"palette":"sage-ink"`. Untuk video baru, `scripts/pick-look.mjs` mengundi style dan palet supaya tampilan tidak selalu sama. Palet lama tetap tersedia untuk proyek terdahulu.

Untuk menggunakan skill, salin seluruh folder `skills/my-affiliate-skill` ke lokasi skill agenmu. Contoh tujuan adalah `.agents/skills/my-affiliate-skill`. Simpan salinan versi terdahulu. [Aturan proyek](rules/affiliate-video-preferences.md) bersifat opsional. Pembaruan ini meneruskan rc.3: Style 1 tetap, lalu posisi, ukuran dan font Style 2–10 mengikuti preview yang telah disetujui.

Contoh permintaan setelah pemasangan

> Ini foto kulot dan tabel ukurannya. Buat satu konten Shopee untuk perempuan yang sering salah pilih panjang celana. Undi style dan warnanya. Tampilkan hook, urutan gambar, narasi dan alasan untuk klik. Kritik dari sudut pembeli sebelum memberi versi akhir.

## Yang berubah

- Agen memilih situasi belanja, menimbang ide, menulis alternatif hook, lalu menyusun satu cerita utuh.
- Bukti dipisahkan menurut sumber. Ilustrasi AI boleh untuk penataan gaya. Spesifikasi harus punya sumber penjual dan demonstrasi memerlukan rekaman asli.
- Perencanaan mencakup perubahan informasi per adegan, identitas konten yang bisa dipakai ulang, serta ajakan yang sesuai tujuan.
- Pemeriksaan baru mencatat keberatan pembeli dan membandingkan naskah yang disetujui dengan transkrip. Laporan evaluasi mengusulkan satu variabel untuk diperiksa.
- Tiga belas palet tersedia, termasuk 10 kombinasi preview terpilih (lima palet lama dan lima baru). Galeri menampilkan pilihan 01–10 terlebih dahulu. Foto produk dan warna asli varian tetap utuh.
- Style 1 tetap; Style 2–6 menurunkan stage visual 192px. Style 2 menggunakan framing editorial baru. Style 7–10 memiliki offset judul, produk dan skala masing-masing. Lihat [layout final dan font](skills/my-affiliate-skill/references/17-approved-layouts.md). Cek overlay aplikasi; jika tertutup, sesuaikan offset atau framing.

## Uji tanpa akun

Dari root repositori dengan Node 20 atau lebih baru, jalankan perintah berikut. Contoh memakai data fiktif.

```sh
cd skills/my-affiliate-skill
node scripts/plan-content.mjs examples/buyer.json
node scripts/check-script.mjs examples/qa-buyer.json
node scripts/analyze-performance.mjs examples/performance.json
```

Untuk pengujian media, sediakan Python 3.10+, FFmpeg, FFprobe, npm, Chrome serta zip atau PowerShell. Ikuti RUNBOOK untuk VO, penggantian materi dan pemeriksaan render.

```sh
npm ci
python -m pip install -r requirements.txt
npm test
npm run demo
cd out/demo
npm run check
npm run render
npm run qc
npm run kit
```

Pemeriksaan otomatis tidak memverifikasi isi sumber dan tidak memprediksi penjualan. Cocokkan gambar, ukuran, izin aset, tujuan CTA dan tampilan pada ponsel sebelum publikasi.
