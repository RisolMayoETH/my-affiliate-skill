# Verifikasi kandidat rilis 2.0.0-rc.1

Basis publik adalah commit f1340da960c48fda5b520301197f7089fe292b8d. Pengujian ini
berjalan di Linux dengan Node 24, Python, Remotion 4.0.551 dan FFmpeg.

| Pengujian | Hasil |
|---|---|
| npm test | 12 tes Node, 4 tes Python dan kompilasi TypeScript berhasil |
| Timeline | 14 dan 15 detik dengan 3 beat, 23 detik dengan 4 beat, 35 detik dengan 5 beat |
| VO | Respons sintetis untuk 3 beat, profil dan jeda berbeda, pengolahan FFmpeg hingga MP3 dan transkrip |
| Studio 1–6 | Pembuatan proyek dari aset uji dan pemeriksaan berkas serta waktu |
| Style 6 | Frame 390 dari 450 menampilkan tombol CTA. Pengujian diulang memakai font lokal |
| Preset 7, 9 dan 10 | Pembuatan proyek dan pemeriksaan durasi memakai klip sintetis |
| Preset 8 | Render MP4 dari ZIP yang diekstrak, npm ci, kompilasi dan QC berhasil |
| Media demo | 1080×1920, 450 frame, 30 fps, H.264 yuv420p BT.709 limited, AAC. Beat CTA mulai pada frame 300 |

Browser uji menggunakan Chromium headless terpisah. Karena lingkungan pengujian
tidak dapat membaca daftar antarmuka jaringan, pengujian Remotion memakai daftar
lokal loopback. Pengaturan ini hanya ada pada komputer uji dan tidak disertakan di rilis.

Verifikasi ini tidak mencakup Windows, macOS, panggilan nyata ElevenLabs atau Edge
TTS, kinerja akun affiliate, maupun render penuh seluruh gaya. Data contoh, nada,
grafis dan klip uji bersifat sintetis. Tinjau kualitas, fakta dan izin aset sendiri.
