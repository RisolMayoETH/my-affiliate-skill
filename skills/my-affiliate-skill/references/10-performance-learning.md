# 10 · Evaluasi hasil publikasi

Gunakan data agregat dari pemilik akun dengan definisi dan periode pengamatan yang sama.
Buat salinan lokal examples/performance.json untuk setiap kelompok pembanding. Hapus
synthetic dan ganti seluruh contoh dengan data asli. Gunakan id unik untuk setiap posting.
Jangan masukkan nama pembeli, token atau informasi pelanggan.

Jalankan `node scripts/analyze-performance.mjs riwayat.json`. Nilai ctr = klik produk /
impresi, retention3 = penonton yang bertahan tiga detik / penayangan, ordersPerClick =
pesanan / klik, ordersPer1000 = 1000 × pesanan / impresi. Tiga rasio pertama bernilai
0–1 untuk data biasa. Total dihitung dari hitungan gabungan. Penyebut nol menghasilkan
null. Jika platform tidak menyediakan hitungan yang sesuai, jangan isi perkiraan.

Gunakan hasil untuk memilih satu hipotesis berikutnya. Bila retensi melemah, periksa
kecocokan frame pembuka dengan hook. Bila klik banyak dan pesanan sedikit, cek kesesuaian
varian, halaman produk, harga dan penawaran. Tinjau sumber lalu lintas dan jumlah sampel.
Rekomendasi bersifat deskriptif. Tidak ada akses otomatis ke akun, pelatihan model,
atau kesimpulan kausal. Simpan temuan bersama tanggal, perubahan berikutnya dan ID video.

## Membaca diagnostics

Setiap baris dibandingkan dengan rasio gabungan semua posting lain yang sekelompok.
Tahap pertama yang lebih rendah menjadi bahan pemeriksaan. Jika penyebut tidak
tersedia, tidak ada usulan variabel untuk baris itu. Hasil ini sensitif terhadap
sampel kecil. Periksa jumlah dan periode sebelum mengambil tindakan. nextTest
membahas pengulangan eksperimen awal. Gunakan diagnostics sebagai hipotesis untuk
eksperimen terpisah. Jangan mengubah keduanya sekaligus.
