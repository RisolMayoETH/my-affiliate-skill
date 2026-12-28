# Dari pertanyaan pembeli sampai evaluasi

Kerjakan langkah yang relevan dengan permintaan. Untuk satu produk, hasil standar adalah **satu konten lengkap**. Kerjakan alternatif secara internal. Tampilkan pilihan lain bila diminta. Pakai bahasa Indonesia yang wajar dibaca keras. Foto hasil AI boleh menjadi ilustrasi. Pertahankan bentuk dan warna SKU sesuai sumber. Jika perlu manekin, gunakan manekin tanpa kepala dan wajah.

## 1. Female Audience Intelligence

Utamakan perempuan sesuai konteks akun. Tentukan dua situasi penggunaan dari masalah yang masuk akal. Tandai asumsi yang belum didukung ulasan atau data akun. Bedakan siapa yang memakai, kapan, dan apa yang bisa membuatnya batal. Jangan menebak selera, tinggi badan, daya beli, warna kulit, bentuk tubuh, atau gaya bicara dari gender.

| Situasi | Yang menghambat keputusan | Yang perlu terlihat |
|---|---|---|
| Naik motor ke kantor dengan kulot | Takut ujung celana kepanjangan | Panjang per ukuran dan titik ukur penjual |
| Kerja sambil sering mengambil kartu akses | Harus membuka kompartemen utama? | Letak kantong luar dari foto asli atau rekaman |
| Beli sepatu lewat ponsel | Bingung antara dua nomor | Panduan ukuran penjual dan cara ukurnya |
| Memilih hijab untuk kemeja bermotif | Motif bertabrakan | Foto asli warna yang tersedia dan ilustrasi kombinasi berlabel |
| Membawa skincare saat perjalanan | Takut salah pilih isi | Volume pada label varian yang ditautkan |
| Menata rak di dapur sempit | Apakah pintu lemari masih bisa ditutup? | Kedalaman rak dan ruang yang dibutuhkan saat terpasang |

Pilih satu situasi yang punya bukti paling berguna. Ringkas sebagai “Saat …, ia ingin …, tetapi ragu …, jadi tunjukkan …”. Gunakan [09](09-category-and-women-audience-engine.md) untuk kartu identitas dan daftar pertanyaan kategori.

## 2. Content Ideation Engine

Dari satu SKU, cari tiga keputusan yang berbeda. Mulai dari risiko salah pilih, detail yang sering terlewat, dan kecocokan dalam rutinitas. Buat satu baris per ide berisi pertanyaan, jawaban yang terlihat, aset, dan langkah pembeli berikutnya. Buang ide yang hanya mengganti kata sifat, warna, atau musik. Pilih ide dengan konsekuensi jelas jika salah beli dan bukti yang bisa diperlihatkan paling awal. Jika bukti hanya cukup untuk satu ide, gunakan itu.

Contoh kulot dalam [buyer.json](../examples/buyer.json) memakai data simulasi. Ide panjang lebih berguna untuk kekhawatiran menyapu lantai. Bentuk lebar bisa jadi ide lain. Ilustrasi padu padan tidak menjawab pertanyaan ukuran. Jangan meminta pengguna mengisi JSON bila informasi tersedia dari unggahan. Agen menyusun data tersebut.

## 3. Hook Intelligence V2

Tulis tiga pembuka pendek untuk ide terpilih. Coba pertanyaan, konsekuensi, lalu petunjuk visual. Nilai apakah setiap pembuka menyebut keputusan nyata, bisa dipahami tanpa suara, dan punya jawaban pada gambar yang tersedia. Hilangkan pembuka yang bisa dipakai untuk produk apa saja. Hindari rasa malu, komentar rekaan dan promosi tanpa sumber.

- “Takut kulotnya nyapu lantai?” Tunjukkan ujung kulot lalu masuk ke kolom panjang.
- “Lingkar pinggangnya pas. Panjangnya gimana?” Tunjukkan dua kolom pada baris yang sama.
- “Cari angka ini sebelum pilih kulot.” Tampilkan kolom panjang sebelum detik ketiga.

Pilih satu, uji bacaan tiga detik, lalu ikuti [11](11-first-three-seconds.md). Jika pembuka dapat dijawab tanpa menunjukkan produk, perjelas pertanyaannya.

## 4. Storytelling Engine V2

Susun 3–5 bagian. Setiap bagian mengubah apa yang diketahui penonton. Untuk keraguan ukuran, mulai dari masalah, tunjukkan data, berikan cara membandingkan, lalu arahkan ke tabel. Untuk fitur nyata, gunakan kendala, satu tindakan yang terlihat, hasil yang dapat diamati, lalu batas penggunaan dan ajakan. Untuk gaya, tampilkan pilihan, satu detail pembeda, contoh padu padan, lalu foto varian. Buang bagian yang hanya mengulang gambar dari sudut lain. Hindari kalimat pengalaman pribadi kecuali ada sumber nyata.

## 5. Product Evidence Engine

Sebelum menulis klaim, hubungkan setiap kalimat faktual, label, perbandingan dan CTA dengan sumber yang spesifik. Simpan ID aset dan lokasi detail. Cocokkan SKU. Periksa sendiri apakah sumber benar-benar menunjukkan hal itu.

| kind | claim pada buyer.json | Boleh | Batas |
|---|---|---|---|
| photo | visual | Detail terlihat di foto asli | Tidak membuktikan bahan, kenyamanan atau kapasitas |
| listing | spec atau visual | Ukuran, isi, opsi dan tampilan yang dicantumkan penjual | Sebut konteks varian dan sumber. Periksa ulang informasi yang berubah |
| footage | demo atau visual | Hasil teramati dalam rekaman asli | Batasi pada kondisi yang diperlihatkan |
| ai | illustration | Ide gaya dan konteks berlabel | Tidak menjadi sumber bukti, testimoni, klaim ukuran, atau hasil |

Jika hanya ada AI, buat konsep eksplorasi berlabel ilustrasi dan sebutkan satu bukti yang diperlukan. Jangan loloskan untuk publikasi. Bila tidak ada ukuran dalam listing, jangan mengarahkan ke tabel fiktif. Ubah fokus ke fakta yang tersedia atau minta sumber yang benar-benar dibutuhkan. Untuk pemotongan foto, latar kunci mengikuti [02](02-photo-prompt-guide.md) dan dipisahkan dari warna video.

## 6. Retention Engine

Contoh susunan 16 detik dengan tabel simulasi. Sesuaikan dengan transkrip aktual, 14–35 detik. Gunakan [07](07-audience-storytelling-and-pacing.md) untuk tempo.

| Detik | Gambar dan teks | Narasi |
|---|---|---|
| 0–3 | Siluet penuh. Sorot ujung kulot dan tampilkan baris ukuran menjelang detik 2 | Takut kulotnya nyapu lantai? |
| 3–7 | Perbesar kolom panjang. Pertahankan label M dan satuan | Di tabel penjual, panjang ukuran M tertulis 96 sentimeter. |
| 7–11,5 | Diagram titik ukur sesuai cara penjual. Tandai sebagai ilustrasi | Bandingkan sama celana yang pas. Ukur dari pinggang sampai ujung bawah. |
| 11,5–16 | Produk utuh. Satu ajakan yang sesuai platform | Cek tabel ukurannya di keranjang bawah. |

Tonton tanpa suara. Pada detik 1, 3, pertengahan, dan sebelum CTA, sebutkan apa yang baru dipahami. Bila tidak ada hal baru, pangkas atau pindahkan bukti lebih awal. Jangan menutup data dengan transisi. Beri setidaknya 3 detik untuk CTA dan setengah detik setelah ucapan terakhir.

## 7. Content Series Engine

Gunakan identitas yang bisa berulang, misalnya “Cek sebelum pilih”. Pertahankan ciri pembuka visual dan cara menandai bukti. Setiap unggahan punya pertanyaan, jawaban, dan penutup sendiri. Audiens yang baru melihat satu video langsung memperoleh manfaat. Hindari nomor episode, janji sambungan, dan kewajiban membuat tiga video. Bila diminta banyak konsep, gunakan [08](08-creative-variation-and-script-qa.md) untuk variasi mandiri.

## 8. Conversion Engine V2

Selesaikan keraguan utama di video. Ajakan memberi alasan **spesifik** untuk membuka halaman yang benar.

| Pembeli ingin | Bila tersedia di tujuan | Narasi |
|---|---|---|
| Menentukan panjang | Tabel per ukuran | Cek panjang ukuranmu di keranjang bawah. |
| Melihat kompartemen | Foto bagian dalam | Lihat foto bagian dalamnya di keranjang kuning. |
| Menentukan warna | Daftar varian yang sama | Bandingkan dua warnanya di keranjang bawah. |

Sesuaikan Shopee atau TikTok dan samakan teks, suara, serta tujuan klik. Tanpa halaman terverifikasi, tandai sebagai draf dan jangan menyatakan harga, stok, diskon, varian, atau tautan aktif. Untuk materi edukasi tanpa tujuan klik, tutup dengan langkah yang bisa dicoba langsung.

## 9. Critical Reviewer

Ambil posisi pembeli yang skeptis. Beri putusan “lewat”, “tonton”, atau “cek produk”, dengan alasan yang merujuk ke detik dan kalimat. Identifikasi satu alasan batal, satu kalimat lemah, satu pengganti konkret dan satu alasan klik. Jangan menganggap rasa penasaran sama dengan niat membeli. Uji apakah keputusan terjawab, video lengkap, dan tujuan CTA benar. Bila ragu, revisi dan nilai ulang sesuai [08](08-creative-variation-and-script-qa.md). Simpan dalam [qa-buyer.json](../examples/qa-buyer.json). Di berkas QA, claim berisi kalimat, type berisi jenis klaim. Hapus data sintetis untuk produksi. Pemeriksa hanya memvalidasi struktur dan batas jenis bukti. Cocokkan isinya dengan sumber asli secara manual.

## 10. Performance Learning V2

Baca [10](10-performance-learning.md) dan [14](14-experiment-design.md) ketika ada data. Periksa tahap paling awal yang tertinggal dari pembanding. Mulai dari retensi tiga detik, lalu klik, lalu pesanan per klik. Tulis hipotesis, satu variabel berikutnya dan apa yang harus tetap sama. Simpan hasil per produk dan platform dengan tanggal dan jendela observasi. Pakai temuan itu pada rancangan berikutnya. Bila tidak ada data, perlakukan usulan sebagai hipotesis.
