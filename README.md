# Walkback

Versi: 0.3

Kamu berdiri di Bulan. Di depanmu ada Bumi, seukuran yang beneran kelihatan dari sana.

- **Jalan-jalan.** Bebas, nggak ada oksigen, nggak bisa kalah. Bisa pas Matahari di Bulan udah tenggelam, atau pas ada Matahari.
- **Tantangan oksigen.** Ambil batu sejauh yang kamu berani, terus pulang sebelum oksigen habis.

Walkback itu istilah misi Apollo: batas sejauh mana astronot boleh pergi, dihitung dari sisa bekal di ranselnya, supaya masih bisa jalan kaki pulang.

## Cara main

- **Jalan:** tahan jempol di setengah layar bawah, dorong ke atas. Mentok = lari, miringin = belok.
- **Nengok:** geser di setengah layar atas.
- **Lompat** buat ngelewatin batu. **Fokus** buat lihat Bumi seukuran aslinya di mata.
- **Teleskop** buat lihat Bumi dari dekat, 5 sampai 60 kali. Geser buat ngarahin, tarik penggeser atau cubit buat deketin. Kalau belum digeser, lensanya ngarah sendiri ke Pulau Jawa.
- Dekat batu incaran atau tangga, tahan tombol yang muncul.
- **Lihat bintang:** pas Matahari tenggelam, nengok ke atas sampai Bumi dan tanah nggak kelihatan, terus tunggu belasan detik. Pas ada Matahari, masuk dulu ke bayangan modul.
- Laptop: W jalan, Shift lari, A dan D belok, geser mouse buat nengok, spasi lompat, F fokus, T teleskop, tahan E buat ambil dan naik, Esc jeda.

Di tantangan, lari lebih irit oksigen per meter, tapi jatuh itu mahal. Di bar oksigen ada dua tanda: kuning berarti masih cukup buat pulang jalan kaki, merah berarti cuma cukup kalau lari dan nggak jatuh.

## Yang asli dan yang karangan

| Yang kelihatan | Asalnya |
| --- | --- |
| Ukuran, posisi, dan sisi terang Bumi | Dihitung dari satu titik di Mare Crisium, terus dicocokin ke data posisi dari NASA |
| Langit yang selalu hitam | Asli. Di Bulan nggak ada udara yang bikin langitnya biru |
| Bintang | 15.544 bintang dari katalog Hipparcos: arah, terang, dan warnanya asli |
| Kapan bintangnya kelihatan | Perkiraan. Bintangnya selalu ada, yang berubah mata kamu: kalah silau sama tanah yang kena Matahari, dan malam-malam sama Bumi purnama. Biasa gelapnya dipercepat, aslinya belasan menit |
| Bima Sakti | Citra langit dari teleskop luar angkasa Gaia, dibikin samar dan nyaris tanpa warna kayak di mata |
| Bumi, termasuk awannya | Foto asli dari satelit NASA, 15 Juni 2026. Dari jauh pakai foto seluruh Bumi (8 km per piksel), dari dekat pakai foto Indonesia (2 km per piksel) yang diambil sekitar 2 jam sesudahnya. Jadi awannya beda dikit |
| Warna dan terangnya Bumi | Fotonya, dinaikin kontrasnya |
| Zoom teleskop | Berhenti di 60 kali karena fotonya nggak lebih tajam dari itu. Setara teleskop 6 cm. Di luar Indonesia berhenti di 22 kali |
| Pinggir Bumi yang nggak kefoto | Dicerminin dari sebelahnya. Cuma tipis di tepi, dan agak lebar di sisi selatan pas ada Matahari |
| Bentuk tanah, batu, dan modul | Karangan |
| Lompatan, melayang, jatuh | Gravitasi Bulan, 1,62 m/detik² |

Dua keadaan langitnya diambil dari 15 Juni 2026 jam 04.07 UTC (Matahari tenggelam, Bumi purnama) dan 17 Agustus 2045 jam 08.30 UTC (ada Matahari).

## Ngembangin

- Jalanin di lokal: `python3 -m http.server -d public`, buka http://localhost:8000. Tambah `?peta=21` buat main di peta yang sama terus.
- Tes aturan main: `node --test`. Tambah `TABEL=1` buat lihat hasil tiap gaya main.
- Tes browser (butuh Playwright untuk Python dan Pillow): `python3 e2e.py`, atau `python3 e2e.py folder` buat nyimpen screenshot.

| File | Isi |
| --- | --- |
| `public/rules.js` | Aturan main: peta, gerak, jatuh, oksigen, tanda pulang. Tanpa gambar, jadi bisa dites tanpa browser |
| `public/scene.js` | Semua gambar 3D |
| `public/langit.js` | Arah Bumi, Matahari, dan bintang di dua keadaan |
| `public/teleskop.js` | Hitungan teleskop: lintang bujur ke titik di Bumi, batas zoom. Tanpa gambar |
| `public/app.js` | Kendali, kamera, dan tulisan di layar |
| `public/three.js` | Three.js 0.187.0 (MIT), cuma bagian yang dipakai |
| `alat/` | Buat bikin ulang `three.js`, `bintang.bin`, `bima-sakti.webp`, dan foto Bumi |

Deploy: otomatis tiap push ke `main` (Cloudflare Workers, `wrangler.jsonc`).

## Kredit

- `bima-sakti.webp`: ESA/Gaia/DPAC, terima kasih ke A. Moitinho, [CC BY-SA 3.0 IGO](https://creativecommons.org/licenses/by-sa/3.0/igo/). Diputar ke langit Mare Crisium dan dinaikin kontrasnya. File ini lisensinya sama kayak aslinya.
- `bintang.bin`: katalog Hipparcos lewat [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD-3-Clause, Olaf Frohn).
- `bumi.webp` dan `bumi-kecil.webp`: foto `epic_1b_20260615041138` dari kamera EPIC di satelit DSCOVR, NASA.
- `indonesia.webp`: VIIRS di satelit NOAA-20, dari [NASA Worldview Snapshots](https://wvs.earthdata.nasa.gov), bagian dari Earth Science Data and Information System (ESDIS) NASA. Terang dan warnanya disamain ke foto EPIC.
