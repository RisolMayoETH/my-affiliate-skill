# my-affiliate-skill · 2.0.0-rc.2

Skill untuk membuat satu video affiliate Shopee atau TikTok yang membantu pembeli mengambil keputusan. Fokus awalnya perempuan. Setiap video menyelesaikan satu pertanyaan. Tidak perlu membuat serial.

[Instruksi agen](skills/my-affiliate-skill/SKILL.md) · [Panduan produksi](skills/my-affiliate-skill/RUNBOOK.md) · [Alur 10 modul](skills/my-affiliate-skill/references/15-buyer-workflow.md) · [Panduan warna](skills/my-affiliate-skill/references/16-palette-guide.md) · [Pengujian](TESTING.md)

## Coba langsung

Buka [Palet-Affiliate.html](skills/my-affiliate-skill/Palet-Affiliate.html) setelah diekstrak. Ubah judul, coba foto produk transparan dan buka detail warna. Foto hanya diproses di perangkat. Gunakan nama palet pilihan pada brief, misalnya `"palette":"sage-ink"`. Mode auto memilih palet berdasarkan kategori dan warna produk. Palet lama tetap tersedia untuk proyek terdahulu.

Untuk menggunakan skill, salin seluruh folder `skills/my-affiliate-skill` ke lokasi skill agenmu. Contoh tujuan adalah `.agents/skills/my-affiliate-skill`. Simpan salinan versi terdahulu. [Aturan proyek](rules/affiliate-video-preferences.md) bersifat opsional. Paket ini berbasis commit `42299fa1afbb9a5c9b30d32372836390039a1a45`.

Contoh permintaan setelah pemasangan

> Ini foto kulot dan tabel ukurannya. Buat satu konten Shopee untuk perempuan yang sering salah pilih panjang celana. Pilih palet otomatis. Tampilkan hook, urutan gambar, narasi dan alasan untuk klik. Kritik dari sudut pembeli sebelum memberi versi akhir.

## Yang berubah

- Agen memilih situasi belanja, menimbang ide, menulis alternatif hook, lalu menyusun satu cerita utuh.
- Bukti dipisahkan menurut sumber. Ilustrasi AI boleh untuk penataan gaya. Spesifikasi harus punya sumber penjual dan demonstrasi memerlukan rekaman asli.
- Perencanaan mencakup perubahan informasi per adegan, identitas konten yang bisa dipakai ulang, serta ajakan yang sesuai tujuan.
- Pemeriksaan baru mencatat keberatan pembeli dan membandingkan naskah yang disetujui dengan transkrip. Laporan evaluasi mengusulkan satu variabel untuk diperiksa.
- Delapan pilihan latar, teks dan tombol berlaku untuk enam gaya studio dan empat preset media. Foto produk dan warna asli varian tetap utuh.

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
