// Langit dari Mare Crisium (17 LU, 62 BT di Bulan): arah Bumi, Matahari, dan bintang, pas ada Matahari dan pas udah tenggelam.
// Jalanin: npm install --no-save astronomy-engine@2.1.19 d3-celestial@0.7.35 && node alat/langit.mjs
// Hasil: public/bintang.bin, alat/langit.json (dipakai bima-sakti.py), dan angka buat TIMES di public/scene.js.
import fs from 'node:fs';
import * as A from 'astronomy-engine';

const D = Math.PI / 180,
  AU = 149597870.7,
  FAINTEST = 7; // magnitudo paling redup yang diambil, sedikit di bawah batas mata manusia
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  mul = (a, k) => a.map((x) => x * k),
  add = (a, b) => a.map((x, i) => x + b[i]),
  unit = (a) => mul(a, 1 / Math.hypot(...a)),
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  vec = (ra, dec) => [Math.cos(dec * D) * Math.cos(ra * D), Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)],
  km = (v) => mul([v.x, v.y, v.z], AU),
  short = (v) => v.map((x) => +x.toFixed(5));
// kutub, bujur 0, dan bujur 90 sebuah benda langit, di koordinat J2000
const axes = (body, t) => {
  const r = A.RotationAxis(body, t),
    pole = vec(r.ra * 15, r.dec),
    node = vec(r.ra * 15 + 90, 0),
    x = add(mul(node, Math.cos(r.spin * D)), mul(cross(pole, node), Math.sin(r.spin * D)));
  return { pole, x, y: cross(pole, x) };
};
function sky(iso, lat = 17, lon = 62) {
  const t = A.MakeTime(new Date(iso)),
    moon = axes(A.Body.Moon, t),
    earth = axes(A.Body.Earth, t),
    up = add(
      add(mul(moon.x, Math.cos(lat * D) * Math.cos(lon * D)), mul(moon.y, Math.cos(lat * D) * Math.sin(lon * D))),
      mul(moon.pole, Math.sin(lat * D)),
    ),
    east = unit(cross(moon.pole, up)),
    south = mul(cross(up, east), -1),
    local = (v) => [dot(v, east), dot(v, up), dot(v, south)], // x timur, y atas, z selatan
    eye = add(km(A.GeoMoon(t)), mul(up, 1737.4)),
    sun = km(A.GeoVector(A.Body.Sun, t, true));
  return {
    frame: [east, up, south].map(short), // koordinat J2000 ke koordinat game
    sun: short(local(unit(add(sun, mul(eye, -1))))),
    earth: short(local(unit(mul(eye, -1)))),
    axis: short(local(earth.pole)),
    lon0: short(local(earth.x)),
    deg: +((2 * Math.asin(6371 / Math.hypot(...eye))) / D).toFixed(3),
  };
}

const night = sky('2026-06-15T04:06:49Z'); // detik foto EPIC epic_1b_20260615041138
console.log('siang', sky('2045-08-17T08:30:00Z'));
console.log('malam', night);
fs.writeFileSync(new URL('./langit.json', import.meta.url), JSON.stringify(night.frame));

// seluruh langit, arahnya di koordinat J2000
const stars = JSON.parse(fs.readFileSync(new URL('../node_modules/d3-celestial/data/stars.8.json', import.meta.url)))
  .features.map((f) => ({
    mag: +f.properties.mag,
    bv: Math.min(2, Math.max(-0.4, +f.properties.bv || 0.6)),
    at: vec(...f.geometry.coordinates),
  }))
  .filter((s) => s.mag <= FAINTEST)
  .sort((a, b) => a.mag - b.mag);
const buf = Buffer.alloc(stars.length * 8);
stars.forEach((s, i) => {
  s.at.forEach((x, k) => buf.writeInt16LE(Math.round(x * 32767), i * 8 + k * 2));
  buf[i * 8 + 6] = Math.round((s.mag + 2) * 25);
  buf[i * 8 + 7] = Math.round((s.bv + 0.5) * 100);
});
fs.writeFileSync(new URL('../public/bintang.bin', import.meta.url), buf);
console.log(stars.length, 'bintang');
