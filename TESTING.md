# Verifikasi 2.0.0-rc.2

Basis GitHub `42299fa1afbb9a5c9b30d32372836390039a1a45`. Pengujian dilakukan di Linux dengan Node 24, Python, FFmpeg, Remotion 4.0.551 dan Chromium headless.

| Pemeriksaan | Hasil |
|---|---|
| npm test | 21 tes Node, 4 tes Python dan kompilasi TypeScript berhasil |
| Alur pembeli | Draf empat bagian, pemilihan fokus, penolakan bukti AI dan ajakan sesuai platform |
| QA | Menolak bukti yang tidak sesuai, ulasan yang belum lengkap, data sintetis untuk produksi dengan QA dan perubahan transkrip |
| Warna | 8 palet, 5 pasang warna dasar per palet, pilihan otomatis, manual dan mode lama |
| Galeri | Data warna sama dengan konfigurasi. Unggah lokal, ubah judul, buka rincian dan atur ulang diuji pada lebar 360 piksel |
| Studio 1–6 | Proyek uji, pemeriksaan TypeScript dan render frame CTA 390 memakai aset geometris |
| Preset 7–10 | Pengujian pembuatan proyek dan manifest dengan berkas contoh. Preset 8 juga diperiksa lewat render frame CTA 390 |
| Evaluasi | Uji satu variabel warna, diagnosis per tahap serta penyebut nol |

Chromium dijalankan dengan konfigurasi loopback khusus lingkungan pengujian. Konfigurasi tersebut tidak disertakan dalam paket. Frame uji hanya menilai tata letak dan warna dengan aset sintetis. Teks contoh setiap template studio harus disesuaikan dan ditinjau sebelum dipakai. Pengujian ini tidak mencakup render video penuh setiap gaya, pengiriman VO ke layanan, perangkat pengguna, isi listing nyata, atau performa penjualan.
