# Walkback

Versi: 0.0.2 (prototipe)

Walkback itu istilah misi Apollo: batas sejauh mana astronot boleh pergi, dihitung dari sisa bekal di ranselnya, supaya masih bisa jalan kaki pulang.

Di prototipe ini kamu berdiri di Mare Crisium, Bulan, 17 Agustus 2045 jam 15.30 WIB. Satu layar, belum ada gamenya. Yang dites cuma satu: Bumi seukuran aslinya itu kerasa wow atau nggak?

- **Geser** buat lihat sekeliling, **Lompat** buat ngerasain gravitasi Bulan.
- **Fokus** nyempitin pandangan sampai Bumi di layar selebar aslinya di mata: sekitar 12 mm kalau HP-nya 35 cm dari mata.
- Bumi nggak pernah digedein. Lebarnya 1,95 derajat, sama kayak yang bakal kelihatan dari sana di jam itu.

Posisi Matahari, posisi Bumi, bagian Bumi yang terang, dan benua yang ngadep Bulan dihitung dari posisi benda langit di tanggal itu. Awannya karangan.

- Jalanin di lokal: `python3 -m http.server -d public`, buka http://localhost:8000
- Tes browser (butuh Playwright untuk Python dan Pillow): `python3 e2e.py`, atau `python3 e2e.py folder` buat nyimpen screenshot

| File | Isi |
| --- | --- |
| `public/main.js` | Semua adegan: tanah, batu, modul, bendera, Bumi, Matahari, dan kendali |
| `public/three.js` | Three.js 0.187.0 (MIT), cuma bagian yang dipakai |
| `public/bumi.jpg` | NASA Blue Marble, dari paket three-globe (MIT) |
| `public/awan.jpg` | Awan bikinan sendiri, plus peta laut dari three-globe (MIT) |
| `alat/` | Buat bikin ulang `three.js` dan `awan.jpg` |

Deploy: otomatis tiap push ke `main` (Cloudflare Workers, `wrangler.jsonc`), setelah repo disambungin.
