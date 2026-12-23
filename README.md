# my-affiliate-skill · 2.0.0-rc.1

Skill produksi video affiliate Shopee dan TikTok dalam bahasa Indonesia. Paket ini
mengembangkan snapshot GitHub `f1340da` dan mempertahankan enam desain studio.
Empat preset tambahan berbagi komponen media. Output MP4 vertikal 1080×1920, 30 fps.

[Instruksi agen](skills/my-affiliate-skill/SKILL.md) · [Panduan instalasi, demo dan produksi](skills/my-affiliate-skill/RUNBOOK.md) · [Aturan proyek](rules/affiliate-video-preferences.md)

## Mulai dari salinan lokal

Salin seluruh folder `skills/my-affiliate-skill` ke direktori skill yang dipakai
agen, misalnya `.agents/skills/my-affiliate-skill`. Simpan cadangan versi lama.
Gunakan folder hasil ekstraksi untuk menguji kandidat rilis sebelum dipasang.
Perintah yang mengunduh GitHub main masih mengambil versi publik hingga perubahan
ini digabungkan. Aturan proyek bersifat opsional dan harus mengikuti versi skill.

```sh
cd skills/my-affiliate-skill
npm ci
python -m pip install -r requirements.txt
npm test
npm run demo
cd out/demo
npm run render
npm run qc
npm run kit
```

Gunakan Node 20+, Python 3.10+, FFmpeg, FFprobe dan Chrome. Pengemasan menggunakan
zip pada Linux/macOS atau PowerShell di Windows. Demo memakai nada uji dan grafis
geometris. Untuk audio berbayar atau Edge TTS, ikuti panduan produksi.

## Perubahan utama

| Prioritas | Implementasi |
|---|---|
| P0 | Metadata ringkas, timeline 3–5 beat bersama, layar hijau/magenta, matte manual, manifest RenderKit, folder sementara per pekerjaan |
| P1 | Profil VO per beat, skor Gate 0, tiga detik pembuka, QC teknis, analisis metrik deskriptif dan eksperimen satu variabel |
| P2 | Panduan demonstrasi dan persona Indonesia, preset 7 UGC, 8 Cinematic, 9 Demo, 10 Social Review |

## Migrasi

Template studio kini memerlukan StudioTimeline.tsx, timeline.mjs dan transkrip.
Gunakan create-project.mjs sesuai RUNBOOK.md agar semua modul ikut tersedia.
AffiliateAdTemplate.tsx mengekspor ulang Style 1. RenderKit v2 memakai production.json
dan perintah npm run kit dalam proyek baru. Arsip lama tetap dapat memakai skrip
lamanya. Warna ekspor tidak diberi tambahan saturasi. Font studio dipasang lokal
lewat npm. Folder node_modules, media produk, kredensial dan data akun tidak disertakan.

Pengujian dengan aset sintetis tidak membuktikan performa penjualan atau kecocokan
semua produk. Periksa bukti, materi berizin, audio dan tampilan sebelum publikasi.

## Menerapkan perubahan melalui Git

Jika sudah memakai commit dasar f1340da, gunakan patch terpisah dari root repo
yang bersih. Pilih salah satu cara instalasi, ZIP atau patch. Buat branch kerja,
jalankan `git apply --check my-affiliate-skill-v2.0.0-rc.1.patch`, lalu
`git apply my-affiliate-skill-v2.0.0-rc.1.patch` jika pemeriksaan berhasil.
Bila cabang utama berubah, selesaikan konflik terlebih dahulu. Perubahan ini
tidak mengirim commit ke GitHub.

Lihat [hasil verifikasi](TESTING.md) untuk cakupan uji dan batasannya.
