# Verifikasi 2.0.0-rc.3

Basis pembaruan rc.3: `e85f34de1649114b88891a0368bac8a0fafe1682`. Pengujian lokal di Linux dengan Node 24, Python, FFmpeg dan Remotion 4.0.551.

| Pemeriksaan | Hasil |
|---|---|
| npm test | 23 tes Node, 4 tes Python dan kompilasi TypeScript lulus |
| Palet | 13 palet lulus lima pemeriksaan rasio kontras; 10 pilihan preview memakai ID dan latar yang disetujui; mode auto serta legacy tetap bekerja |
| Galeri | JSON galeri identik dengan konfigurasi; uji eksekusi skrip galeri memverifikasi 13 kartu dan urutan 01–10, diikuti tiga palet terdahulu |
| Template Style 1 | Builder menghasilkan dua proyek fixture dengan offset 192 dan 0. Render tiga frame (pembuka, proof tambahan, CTA) pada skala 0,5. Perbandingan piksel membuktikan pergeseran 96px pada skala uji (192px pada Full HD), warna latar tetap, tanpa perubahan posisi relatif atau skala |
| Layout lain | Template Style 2–6 dan preset media 7–10 tidak diubah |

Uji frame memakai aset geometri sintetis dan audio diam, tidak merender video penuh. Perlu memeriksa overlay aplikasi Shopee/TikTok pada ponsel sebelum publikasi; lokasi CTA Style 1 yang diturunkan adalah preferensi desain, bukan batas aman platform yang terverifikasi. Pemeriksaan `quick_validate.py` bawaan Codex melaporkan field `compatibility` pada frontmatter yang sudah ada di rc.2; field tersebut dipertahankan agar perubahan ini tetap fokus.

---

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
