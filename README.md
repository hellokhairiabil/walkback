# Walkback

Versi: 0.2

Kamu berdiri di Bulan. Di depanmu ada Bumi, seukuran yang beneran kelihatan dari sana.

- **Jalan-jalan.** Bebas, nggak ada oksigen, nggak bisa kalah. Bisa malam atau siang.
- **Tantangan oksigen.** Ambil batu sejauh yang kamu berani, terus pulang sebelum oksigen habis.

Walkback itu istilah misi Apollo: batas sejauh mana astronot boleh pergi, dihitung dari sisa bekal di ranselnya, supaya masih bisa jalan kaki pulang.

## Cara main

- **Jalan:** tahan jempol di setengah layar bawah, dorong ke atas. Mentok = lari, miringin = belok.
- **Nengok:** geser di setengah layar atas.
- **Lompat** buat ngelewatin batu. **Fokus** buat lihat Bumi seukuran aslinya di mata.
- Dekat batu incaran atau tangga, tahan tombol yang muncul.
- Laptop: W jalan, Shift lari, A dan D belok, geser mouse buat nengok, spasi lompat, F fokus, tahan E buat ambil dan naik, Esc jeda.

Di tantangan, lari lebih irit oksigen per meter, tapi jatuh itu mahal. Di bar oksigen ada dua tanda: kuning berarti masih cukup buat pulang jalan kaki, merah berarti cuma cukup kalau lari dan nggak jatuh.

## Yang asli dan yang karangan

| Yang kelihatan | Asalnya |
| --- | --- |
| Ukuran, posisi, dan sisi terang Bumi | Dihitung. Lokasinya Mare Crisium. Malam: 15 Juni 2026 jam 11.07 WIB, siang: 17 Agustus 2045 jam 15.30 WIB |
| Bintang | 22.374 bintang dari katalog Hipparcos: arah, terang, dan warnanya asli |
| Bima Sakti | Citra langit dari teleskop luar angkasa Gaia. Kontrasnya aku naikin. Aslinya bakal ketutup silau Bumi purnama |
| Daratan dan laut Bumi | NASA Blue Marble |
| Awan Bumi | Karangan |
| Bentuk tanah, batu, dan modul | Karangan |
| Lompatan, melayang, jatuh | Gravitasi Bulan, 1,62 m/detik² |

Siang nggak ada bintang karena matanya silau sama tanah yang kena Matahari.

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
| `alat/` | Buat bikin ulang `three.js`, `bintang.bin`, `bima-sakti.webp`, dan `awan.jpg` |

Deploy: otomatis tiap push ke `main` (Cloudflare Workers, `wrangler.jsonc`).

## Kredit

- `bima-sakti.webp`: ESA/Gaia/DPAC, terima kasih ke A. Moitinho, [CC BY-SA 3.0 IGO](https://creativecommons.org/licenses/by-sa/3.0/igo/). Diputar ke langit Mare Crisium dan dinaikin kontrasnya. File ini lisensinya sama kayak aslinya.
- `bintang.bin`: katalog Hipparcos lewat [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD-3-Clause, Olaf Frohn).
- `bumi.jpg` dan laut di `awan.jpg`: NASA Blue Marble, dari paket three-globe (MIT).
