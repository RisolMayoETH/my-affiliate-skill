# Untuk semua agent

Baca [PANDUAN-AGENT.md](skills/my-affiliate-skill/PANDUAN-AGENT.md) sebelum membuat apa pun, lalu ikuti urutannya.

- Style dan warna diundi dengan `node scripts/pick-look.mjs job/brief.json` dari folder `skills/my-affiliate-skill`. Jangan memilih sendiri dan jangan kembali ke latar biru lama.
- Foto produk dibuat di latar hijau `#00FF00` (magenta bila produknya hijau), bukan putih, dan dipotong dengan `scripts/chroma-key-green-shadow.py`. Periksa dengan `scripts/check-cutout.mjs`.
- Bangun video dengan `scripts/create-project.mjs`, bukan proyek Remotion buatan sendiri.
- Kirim gambar preview setiap bagian dan tunggu persetujuan sebelum merender.
