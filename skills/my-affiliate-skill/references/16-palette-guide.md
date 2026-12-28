# Warna untuk video dan teks

Sumber warna ada di [palettes.json](../config/palettes.json). Buka [Palet-Affiliate.html](../Palet-Affiliate.html) untuk membandingkan latar, judul, teks pendukung, aksen dan tombol.

1. Mulai dengan warna produk dari foto asli. Gunakan warna dominan di tepi produk jika ada beberapa warna. Jangan menebak kode presisi dari foto berfilter.
2. Untuk brief baru gunakan `"palette":"auto"`, `"category":2` dan, bila diketahui, `"productHex":"#382F27"`. Angka kategori mengikuti referensi 09. Tanpa kode produk, pemilihan mengikuti kategori dan tetap perlu pemeriksaan tepi.
3. Untuk pilihan manual ganti auto dengan satu ID di bawah. Gunakan satu palet sampai akhir. Jangan mengganti warna SKU, logo, foto, atau titik varian. Layar hijau atau magenta khusus untuk pemotongan gambar.
4. Builder memeriksa rasio warna dasar minimal 4,5 banding 1 untuk judul, pendukung, aksen dan tombol. Mode otomatis mengutamakan palet kategori bila kontras produk dengan latar minimal 3 banding 1. Jika lebih rendah, sistem mencari pemisahan lebih kuat. Ini hanya perkiraan dari satu warna. Periksa setiap siluet, bayangan, tepi transparan, layar kecil, transisi dan frame setelah kompresi.
5. Studio memakai warna latar solid. Preset media menerapkan warna pada bidang dan teks di atas media, tanpa mengubah piksel produk asli. Brief lama tanpa palette atau dengan legacy mempertahankan warna bawaan. Untuk memakai palet baru, salin ulang template studio versi ini dan pindahkan naskah khususnya.

| ID | Latar | Judul | Pendukung | Aksen | Tombol | Teks tombol |
|---|---|---|---|---|---|---|
| oat-cherry | #FFF1DA | #3D1927 | #744650 | #A32148 | #96163B | #FFF8EF |
| sage-ink | #DAEFE4 | #102F31 | #385C53 | #036455 | #125446 | #F6FFF4 |
| lilac-berry | #EDE7FF | #2C194C | #584777 | #912858 | #5F328B | #FFFAFF |
| ice-cobalt | #DBF1FF | #122849 | #435677 | #1349B0 | #173E9C | #FFFFFF |
| peach-cocoa | #FFDFCB | #411F1A | #754133 | #9B3420 | #69271C | #FFFAF0 |
| butter-teal | #FFF2AC | #103A39 | #455849 | #00605C | #00514F | #FFF9CB |
| plum-sorbet | #381831 | #FFF2DF | #E7BBCF | #FFAC98 | #FFB69E | #3B1329 |
| night-lime | #122537 | #FCF7E8 | #BCD3E3 | #D4F795 | #C5F477 | #122537 |

Coba Oat & Cherry untuk tas gelap, Sage & Ink untuk kulot cokelat, Lilac & Berry untuk kemasan ungu tua, dan Plum & Sorbet untuk produk krem. Night & Lime bisa memisahkan produk putih dari latar. Jangan memilih pastel semata-mata karena targetnya perempuan.
