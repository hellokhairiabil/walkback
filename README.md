# Walkback

Versi: 0.1, irisan 1

Kamu di Bulan, 17 Agustus 2045. Ambil batu sejauh yang kamu berani, terus pulang sebelum oksigen habis.

Walkback itu istilah misi Apollo: batas sejauh mana astronot boleh pergi, dihitung dari sisa bekal di ranselnya, supaya masih bisa jalan kaki pulang.

## Cara main

- **Jalan:** tahan jempol di setengah layar bawah, dorong ke atas. Mentok = lari, miringin = belok.
- **Nengok:** geser di setengah layar atas.
- **Lompat** buat ngelewatin batu. **Fokus** buat lihat Bumi seukuran aslinya di mata.
- Dekat batu incaran atau tangga, tahan tombol yang muncul.
- Laptop: W jalan, Shift lari, A dan D belok, geser mouse buat nengok, spasi lompat, F fokus, tahan E buat ambil dan naik.

Lari lebih irit oksigen per meter, tapi jatuh itu mahal. Di bar oksigen ada dua tanda: kuning berarti masih cukup buat pulang jalan kaki, merah berarti cuma cukup kalau lari dan nggak jatuh.

Bumi nggak pernah digedein. Lebarnya 1,95 derajat, sama kayak yang bakal kelihatan dari Mare Crisium di jam itu. Posisinya, sisi terangnya, dan benua yang ngadep Bulan dihitung dari posisi benda langit. Awannya karangan.

## Ngembangin

- Jalanin di lokal: `python3 -m http.server -d public`, buka http://localhost:8000. Tambah `?peta=21` buat main di peta yang sama terus.
- Tes aturan main: `node --test`. Tambah `TABEL=1` buat lihat hasil tiap gaya main.
- Tes browser (butuh Playwright untuk Python dan Pillow): `python3 e2e.py`, atau `python3 e2e.py folder` buat nyimpen screenshot.

| File | Isi |
| --- | --- |
| `public/rules.js` | Aturan main: peta, gerak, jatuh, oksigen, tanda pulang. Tanpa gambar, jadi bisa dites tanpa browser |
| `public/scene.js` | Semua gambar 3D |
| `public/app.js` | Kendali, kamera, dan tulisan di layar |
| `public/three.js` | Three.js 0.187.0 (MIT), cuma bagian yang dipakai |
| `public/bumi.jpg` | NASA Blue Marble, dari paket three-globe (MIT) |
| `public/awan.jpg` | Awan bikinan sendiri, plus peta laut dari three-globe (MIT) |
| `alat/` | Buat bikin ulang `three.js` dan `awan.jpg` |

Deploy: otomatis tiap push ke `main` (Cloudflare Workers, `wrangler.jsonc`).
