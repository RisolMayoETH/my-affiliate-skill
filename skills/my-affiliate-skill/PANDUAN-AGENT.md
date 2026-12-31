# Panduan untuk agent

Baca berkas ini dulu, sebelum menulis naskah atau membuka template. Kerjakan berurutan. Jika isi berkas lain berbeda soal **pemilihan style dan warna**, ikuti panduan ini. Permintaan langsung dari pengguna selalu didahulukan.

## Aturan utama: style dan warna diundi

Ada 10 style (susunan, font, gerak) dan 10 palet (latar, judul, teks, aksen, tombol). Keduanya **diundi oleh skrip untuk setiap video**, bukan dipilih agent.

```sh
node scripts/pick-look.mjs job/brief.json
```

Perintah ini mengisi `style` dan `palette` di `job/brief.json`, membuat `job/theme.json`, dan mencatat hasilnya di `riwayat-tampilan.json` di sebelah folder job. Riwayat itu membuat pilihan sebelumnya tidak langsung terulang, jadi jangan dihapus dan pakai folder induk yang sama untuk semua job.

| Kondisi | Perintah |
|---|---|
| Hanya punya foto | seperti di atas (Style 1–6, 8, 10) |
| Punya rekaman asli produk | tambahkan `--footage` (membuka Style 7 dan 9) |
| Pengguna menyebut style | tambahkan `--style 3`, warnanya tetap diundi |
| Pengguna menyebut warna | tambahkan `--palette sage-ink`, stylenya tetap diundi |
| Pengguna minta tampilan lain | tambahkan `--reroll` |

Jika warna produk diketahui, isi `productHex` di brief **sebelum** mengundi. Skrip lalu menyisihkan latar yang terlalu mirip produk.

**Dilarang:**
- Memilih style atau warna sendiri, termasuk karena "cocok untuk kategori ini".
- Mengundi ulang karena kurang suka hasilnya.
- Memakai `"palette":"auto"` atau `"legacy"` untuk video baru. Auto selalu memberi warna yang sama untuk kategori yang sama. Legacy membuat Style 1–5 kembali ke biru `#92E0FD`.
- Menyalin warna dari contoh, komentar, atau nama template. Kata "Bright Blue", "Sky", dan `#92E0FD` di sana adalah sisa versi lama.
- Mengganti warna latar di tengah video, atau mengubah warna produk.

Tanpa Node: undi angka 1–10 untuk style dan palet dengan alat acak apa pun yang tersedia, sebutkan hasilnya, lalu ambil semua warnanya dari `config/palettes.json`.

## Daftar style

| No. | Style | Font judul / pendukung | Bahan |
|---|---|---|---|
| 1 | Bright Studio | Anton / Plus Jakarta Sans | Foto studio |
| 2 | Editorial | Plus Jakarta Sans / Instrument Serif italic | Foto studio |
| 3 | POV Organic | Outfit / Caveat | Foto studio |
| 4 | Kinetic Pop | Bricolage Grotesque / Plus Jakarta Sans | Foto studio |
| 5 | Upgrade Check | Space Grotesk / Plus Jakarta Sans | Foto studio |
| 6 | Femme Chic | Instrument Serif / Plus Jakarta Sans | Foto studio |
| 7 | Real Life UGC | Arial | **Rekaman asli** |
| 8 | Premium Cinematic | Georgia italic / Arial | Foto atau rekaman |
| 9 | Product Demonstration | Arial | **Rekaman asli** |
| 10 | Native Social Review | Arial | Foto atau rekaman |

Font melekat pada style, warna melekat pada palet. Jangan menukar font antar-style.

## Daftar palet

| No. | ID | Latar | Judul | Aksen | Tombol |
|---|---|---|---|---|---|
| 01 | `oat-cherry` | krem #FFF1DA | #3D1927 | #A32148 | #96163B |
| 02 | `ice-cobalt` | biru es #DBF1FF | #122849 | #1349B0 | #173E9C |
| 03 | `sage-ink` | hijau sage #DAEFE4 | #102F31 | #036455 | #125446 |
| 04 | `lilac-berry` | lavender #EDE7FF | #2C194C | #912858 | #5F328B |
| 05 | `butter-teal` | kuning mentega #FFF2AC | #103A39 | #00605C | #00514F |
| 06 | `dusty-rose` | merah muda #F6D9E3 | #442338 | #8E3D5C | #702644 |
| 07 | `urban-mist` | abu-abu #E6E9ED | #202A35 | #465972 | #30465E |
| 08 | `aqua-turquoise` | toska #9ADCE0 | #123B44 | #135F6F | #164D5B |
| 09 | `denim-blue` | biru denim #B5CDE5 | #162F4B | #28558B | #234975 |
| 10 | `pistachio` | hijau pistachio #DEE8B0 | #29381C | #4B671E | #36551C |

Untuk produk putih atau krem, skrip juga bisa mengeluarkan palet tambahan yang lebih gelap supaya produk tetap terlihat. Itu normal.

## Urutan kerja

Jalankan semua perintah dari folder yang berisi `SKILL.md`. Detail perintah ada di [RUNBOOK.md](RUNBOOK.md).

**1. Kumpulkan bahan.** Baca deskripsi penjual (`info-produk.txt` atau `product.json`) dan lihat setiap foto di `ref-photos/`. Catat fakta yang terbukti dan yang tidak diketahui. Jika bahan penting tidak ada, tanyakan.

**2. Undi tampilan.** Buat `job/brief.json` berisi `slug`, `platform`, `category`, dan `productHex` bila diketahui. Jalankan `pick-look.mjs`. Tulis ke pengguna: `Style <n> · palet <id> · latar <hex>`.

**3. Siapkan foto.** Untuk Style 1–6 perlu foto studio `01` sampai `08` berlatar hijau, atau magenta bila produknya hijau. Ikuti [referensi 02](references/02-photo-prompt-guide.md), lalu potong:

```sh
python scripts/chroma-key-green-shadow.py job/raw job/public/<slug>/studio --key-color auto
```

Hijau atau magenta hanya untuk pemotongan, bukan warna latar video.

**Jangan membuat foto di latar putih, dan jangan memotong dengan alat lain.** Bayangan di latar putih ikut terbawa sebagai pinggiran putih di video. Bila skrip menolak sebuah foto, buat ulang fotonya di latar hijau.

Fotonya sudah terlanjur berlatar putih, atau PNG-nya sudah punya pinggiran putih:

| Warna produk | Tindakan |
|---|---|
| Gelap atau pekat | `python scripts/chroma-key-green-shadow.py job/raw-putih job/public/<slug>/studio --key-color white` |
| Putih, krem, atau abu-abu | Buat ulang di latar hijau |

Tambahkan `--open-holes` hanya bila ada celah produk yang masih putih, misalnya lubang gagang tas. Jangan dipakai bila bagian putih itu label atau logo.

Setelah memotong, periksa tepinya:

```sh
node scripts/check-cutout.mjs job/public/<slug>/studio
```

Semua foto harus `BERSIH`. Pembuat proyek juga menolak foto yang belum bersih. Isi `"cutoutReviewed": true` di brief hanya bila bagian putih itu memang milik produk, misalnya sol sepatu putih, dan kamu sudah melihatnya pada ukuran penuh.

**4. Tulis naskah.** Ikuti [referensi 15](references/15-buyer-workflow.md). Satu video, satu pertanyaan pembeli, 3–5 bagian, 14–35 detik. Setiap klaim harus punya sumber penjual. Naskah harus lolos sebelum membuat suara:

```sh
node scripts/check-script.mjs job/qa.json
```

**5. Buat suara,** lalu pakai waktu dari transkrip yang dihasilkan. Jangan menebak durasi.

**6. Bangun proyek.** Untuk Style 1–6, salin `templates/<studioSource>` sesuai hasil undian ke `job`, lalu ganti semua teks contoh. Untuk Style 7–10, isi `shots`. Setelah itu:

```sh
node scripts/create-project.mjs job/brief.json out/<slug>-v1
```

Jangan menyusun proyek Remotion sendiri. Pembuat proyek yang memasang palet, posisi, dan pengaturan waktu. Jika terpaksa menyalin manual, salin `job/theme.json` menjadi `src/theme.json`. Berkas `templates/theme.json` kosong dan akan menghasilkan latar biru.

**7. Kirim preview dan berhenti.** Buat satu gambar untuk setiap bagian, kirim ke pengguna, dan tunggu persetujuan sebelum merender video:

```sh
cd out/<slug>-v1
npm run check
npx remotion still src/index.ts Affiliate preview-1.png --frame=45
```

**8. Render dan periksa** setelah disetujui: `npm run render`, `npm run qc`, lalu `npm run kit` bila diminta ZIP.

## Periksa sebelum mengirim preview

- [ ] `style` dan `palette.key` di `production.json` sama dengan `job/brief.json`.
- [ ] Warna latar di preview sama dengan hasil undian, di semua bagian. Bila `#92E0FD`, palet tidak terpasang: ulangi langkah 6. (Style 7–10 menampilkan media di latar, jadi periksa warna bidang judul, teks, dan tombolnya.)
- [ ] Font sesuai daftar style.
- [ ] Tidak ada teks contoh dari template yang tersisa.
- [ ] Bentuk, warna, logo, dan jumlah produk sama dengan foto asli. Tidak ada tepi hijau, pinggiran putih, atau kotak di sekitar produk.
- [ ] Teks tidak tertutup produk, tidak terpotong, dan masih terbaca di ukuran ponsel.
- [ ] Tidak ada klaim, harga, diskon, atau testimoni tanpa sumber.

Jika ada yang gagal, perbaiki dulu. Jika ada langkah yang tidak bisa dijalankan, katakan apa yang dilewati. Jangan menyatakan sudah diperiksa bila belum.

## Format laporan

```text
Produk   :
Tampilan : Style <n> <nama> · palet <id> · latar <hex> (hasil undian)
Naskah   : skor <n>/100, durasi <n> detik
Preview  : <berkas>
Belum diperiksa :
```
