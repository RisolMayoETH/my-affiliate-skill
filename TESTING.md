# Verifikasi pembersih tepi foto (31 Desember 2026)

| Pemeriksaan | Hasil |
|---|---|
| Tes Node dan Python | 29 dan 9 lolos. Kompilasi TypeScript tidak dijalankan karena berkas TSX tidak berubah |
| Latar putih | 16 foto sepatu yang sudah bersih ditempel ke latar putih lalu dipotong lagi. Selisih yang terlihat paling banyak 0,54% luas produk |
| PNG berpinggiran putih | Potongan handuk dari video asli: tepi pucat 27% dan 39% menjadi di bawah 1% |
| Produk putih dan abu-abu | Ditolak, dengan saran membuat ulang di latar hijau |

Belum diuji dengan foto asli hasil generator yang berlatar putih, dan belum dijalankan di Windows.

---

# Verifikasi 2.0.0-rc.4

Basis GitHub: `adcefb60e24ff570b1287ff48fc5586f02dcf0c1`. Pengujian lokal dengan Node, Python, FFmpeg dan Remotion 4.0.551.

| Pemeriksaan | Hasil |
|---|---|
| npm test | 25 tes Node, 4 tes Python, kompilasi TypeScript berhasil |
| Builder | 9 proyek fixture Style 2–10 dan tambahan proof lima beat Style 2 berhasil dibuat, diperiksa manifest/transkrip dan dikompilasi; layout.mjs tercantum dalam paket |
| Framing dan warna | Sembilan frame pembuka dari template hasil builder pada Ice Blue cocok piksel demi piksel dengan masing-masing preview akhir yang disetujui (MAE = 0 pada skala 0,5); 13 ID palet tetap dan lima pasangan kontras tiap palet diuji |
| Closing dan proof | Sembilan frame CTA, tambahan proof, serta delapan frame CTA yang dibatasi ulang agar tidak menutupi produk diperiksa secara visual; 7/9 juga menjalankan frame dari klip uji sintetis, bukan rekaman asli atau bukti demo |
| Regresi | Style 1 dan config/palettes.json tidak berubah; proof tambahan hanya digeser sekali; tiga preset lama dan 10 palet pilihan tetap kompatibel |

Pengujian still menggunakan aset foto yang ada pada ruang kerja privat serta klip geometris sintetis untuk jalur media; aset, hasil render, dan data produk tidak ikut diterbitkan. Foto Style 7/9 hanya untuk pencocokan layout; produksi tetap memerlukan rekaman asli. Tidak ada render video penuh baru. Benturan UI Shopee/TikTok pada perangkat nyata belum terverifikasi; lakukan pemeriksaan visual setiap produksi, termasuk ukuran foto dan hasil animasi.

---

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
