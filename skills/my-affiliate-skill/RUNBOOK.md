# Panduan produksi 2.0.0-rc.4

Jalankan perintah awal dari folder yang berisi SKILL.md. Gunakan Node.js 20 atau
lebih baru, npm, Python 3.10+, FFmpeg, FFprobe dan Chrome. Di Linux/macOS sediakan
zip untuk RenderKit. Di Windows gunakan PowerShell dan perintah python. Jika hanya
tersedia python3 gunakan itu untuk semua perintah Python. Instalasi pertama memerlukan
internet. Remotion dapat mengunduh browser saat render pertama. Variabel lingkungan
CHROME_BIN dapat menunjuk ke instalasi Chrome yang kompatibel.

## Uji cepat tanpa API

```sh
npm ci
python -m pip install -r requirements.txt
npm test
node scripts/check-script.mjs examples/qa.json
node scripts/analyze-performance.mjs examples/performance.json
node scripts/generate-vo.mjs examples/scenes.json test.mp3 Transcript.ts --dry-run
npm run demo
cd out/demo
npm run check
npm run render
npm run qc
npm run kit
```

Demo menggunakan komposisi 15 detik, grafis uji dan nada sintetis. Jangan dipublikasikan.
Hasil ada di out/video.mp4 dan out/contoh-RenderKit.zip di dalam folder demo.
Jika out/demo sudah ada, buat demo baru dari direktori skill dengan
`node scripts/create-project.mjs examples/brief.json out/demo2 --demo`.
Proyek berdiri sendiri yang dipindah ke tempat lain memerlukan `npm ci` di foldernya.

## Produksi dengan aset sendiri

1. Kembali ke folder skill. Buat folder kerja di luar repositori, misalnya my-job.
   Contoh di bawah memakai job sebagai nama relatif. Simpan file pribadi di luar Git.
   Salin examples/scenes.json dan examples/qa-buyer.json ke sana. Ganti seluruh contoh
   dengan naskah 3–5 beat, sumber bukti dan skor nyata sesuai urutan referensi 08.
   Hapus penanda synthetic. Catat pemeriksaan pertama tanpa suara. Jalankan
   `node scripts/check-script.mjs job/qa.json`. Perintah ini memvalidasi isian dan
   ambang skor. Kejujuran klaim memerlukan peninjauan sumber.
2. Jalankan perintah VO berikut bila siap memakai layanan. Naskah dikirim ke
   penyedia terpilih. Gunakan --dry-run untuk melihat konfigurasi secara lokal.
   Untuk ElevenLabs, siapkan ELEVENLABS_API_KEY sebagai variabel lingkungan.
   Jangan memasukkannya ke file proyek. Pilih salah satu jalur.

```sh
node scripts/generate-vo.mjs job/scenes.json job/public/tas/audio/tas-vo.mp3 job/Transcript.ts
```

```sh
python -m pip install "edge-tts>=7.2.3"
python scripts/generate-vo-edge.py job/scenes.json job/public/tas/audio/tas-vo.mp3 job/Transcript.ts
```

Kedua jalur menghasilkan MP3, Transcript.ts, dan Transcript.ts.json. Pembuat proyek
membaca berkas terakhir. Jangan tambahkan penundaan VO lagi. Periksa durasi akhir
14–35 detik, tiap beat minimal 30 frame dan bagian CTA minimal 90 frame dengan
minimal 15 frame setelah ucapan terakhir. Jika gagal, revisi naskah atau tempo.

### Undi tampilan

Salin examples/studio.json menjadi job/brief.json (examples/footage.json bila memakai
rekaman). Sesuaikan slug, platform, category dan productHex, lalu jalankan sekali:

```sh
node scripts/pick-look.mjs job/brief.json
```

Skrip mengisi style, palette dan studioSource. Tambahkan --footage bila ada rekaman
asli. Hasil 1–6 memakai Pilihan A, 7–10 memakai Pilihan B. Lihat [panduan agent](PANDUAN-AGENT.md).

### Pilihan A · Studio 1–6

Salin template yang tertulis di studioSource ke job. Periksa slug dan platform (shopee atau tiktok).
Ubah seluruh judul dan klaim contoh dalam TSX. Periksa CTA, palet, urutan bukti,
ukuran teks dan arah panah. Pertahankan nama ekspor dan penanda product_slug di
template agar builder menggantinya. Tandai copyReviewed true setelah diperiksa.

```sh
python scripts/chroma-key-green-shadow.py job/raw job/public/tas/studio --key-color auto
```

Periksa hasilnya dengan `node scripts/check-cutout.mjs job/public/tas/studio`. Untuk foto
yang terlanjur berlatar putih, pakai `--key-color white` (bukan untuk produk putih, krem,
atau abu-abu). Rinciannya di [panduan agent](PANDUAN-AGENT.md).

Pilih latar magenta bila produk berwarna hijau. Untuk masker manual tambahkan
`--mask-dir job/masks` dengan PNG abu-abu bernama sama dan dimensi setara.
Periksa transparansi dan bayangan secara visual. Batas peringatan warna tersisa
0,1% bersifat heuristik. Periksa pula bila produk memiliki warna yang mirip layar.

Sesuaikan nama PNG di studio dan MP3 di audio dengan template. Untuk Style 6,
gunakan 01-angle.png sampai 08-angle.png, bgm-femme.mp3, sfx-whoosh-clean.mp3,
sfx-chime-brand.mp3 dan tas-vo.mp3. Untuk lima beat, tambahkan proof-b.png dan buat
teks beat ketiga singkat. Untuk aset tambahan yang dirangkai saat runtime, isi
extraAssets dengan jalur relatif dari public. Builder mengenali pola nama standar
studio dan audio. Tinjau semua rujukan kustom sebelum membuat ZIP.

### Pilihan B · Preset 7–10

Lengkapi job/brief.json dengan voice, bgm dan shots seperti pada examples/footage.json. Sesuaikan media di job/public,
slug dan voice. Isi satu shot untuk setiap beat. Judul maksimal 48 karakter, label
26 karakter. start dalam frame 30 fps, bgm opsional. Gunakan MP4/WebM dan evidence
untuk 7 atau 9. Untuk 8 atau 10 juga dapat memakai PNG, JPG, SVG atau WebP.
Sediakan rekaman cukup panjang untuk seluruh beat. Lihat referensi 12.

### Bangun dan validasi

```sh
node scripts/create-project.mjs job/brief.json out/tas-v1
cd out/tas-v1
npm run check
node scripts/validate-production.mjs
npx remotion still src/index.ts Affiliate preview.png --frame=45
npm run render
npm run qc
npm run kit
```

Gunakan folder baru pada setiap revisi. Periksa frame yang disarankan oleh
visualReviewFrames dan bandingkan dengan produk asli. Periksa posisi teks, CTA,
logo, tepian, frame bergerak, hak musik dan sinkronisasi suara secara manual.
Hasil QC mencakup berkas manifest, struktur timeline, durasi VO dan klip,
metadata video dan puncak audio terdekode. Nilai puncak tidak menjamin mutu mix.
Berkas ZIP memuat transkrip yang dipakai dalam produksi. Tinjau isi sebelum dikirim.

## Setelah publikasi

Gunakan data sendiri seperti pada referensi 10 dan 14. Mode explore dan ab memiliki
aturan terpisah. Riwayat dipasok secara manual. Simpan laporan per eksperimen dengan
`node scripts/analyze-performance.mjs job/riwayat.json > job/hasil.json`.

## Rencanakan satu konten dari pertanyaan pembeli

Untuk pekerjaan baru, pakai [alur pembeli](references/15-buyer-workflow.md) sebelum produksi. Agen dapat mengisi data dari foto asli dan informasi penjual. Gunakan berkas di examples hanya untuk simulasi. Semua perintah berikut dijalankan dari folder SKILL.md dan tidak perlu akses akun.

```sh
node scripts/plan-content.mjs examples/buyer.json
node scripts/plan-content.mjs examples/buyer.json --scenes
node scripts/check-script.mjs examples/qa-buyer.json
node scripts/analyze-performance.mjs examples/performance.json
```

Untuk produksi, salin buyer.json dan qa-buyer.json ke job sebagai buyer.json dan qa.json. Ganti seluruh data simulasi serta hapus synthetic. Isi decision agar sama persis dengan focus ide utama. Sediakan setidaknya satu sumber dengan ID yang dirujuk oleh evidence pada ide. Rencana memilih ide pertama yang cocok dan didukung. Jika status revise, perbaiki sumber dahulu. Jika draft, pilih dan sunting hook terbaik. Simpan keluaran --scenes sebagai job/scenes.json dalam UTF-8 dan sesuaikan naskah sebelum mengisi QA. Salin teks final tiap beat ke approvedText dalam urutan VO. Jalankan pemeriksaan pada job/qa.json dan baca bukti asli sebelum VO. Brief studio dan media baru menyertakan "qa":"qa.json". Builder menolak data simulasi, QA gagal, atau transkrip yang berbeda dari approvedText. Bila naskah berubah, ulangi penilaian sebelum membangun proyek. Laporan QA tetap lokal dan tidak masuk RenderKit. Pemeriksa lama masih menerima format lama untuk kompatibilitas.

Gunakan posisi dan font di [referensi 17](references/17-approved-layouts.md). Layout 7–10 berasal dari koordinat asli, bukan penambahan pada proyek yang sudah direvisi. Builder menyertakan src/layout.mjs di RenderKit; ubah salinan itu jika perbandingan dengan overlay ponsel menunjukkan benturan. Style 1 tetap memiliki STYLE1_OFFSET_Y di template.

Isi palette, category dan productHex yang sama pada job/brief.json sebagaimana di job/buyer.json. Gunakan [panduan warna](references/16-palette-guide.md) dan periksa nama palet akhir di production.json. Template lama perlu diperbarui agar bisa memilih palet baru. Berkas tema sudah disertakan builder ke RenderKit.
