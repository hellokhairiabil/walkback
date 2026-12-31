// Hitungan teleskop, tanpa gambar: titik di piringan Bumi <-> lintang bujur, dan seberapa jauh boleh zoom.
// Titik di piringan: x ke timur, y ke utara, satuannya jari-jari Bumi, 0 di tengah.
const D = Math.PI / 180,
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  mix = (a, b, k) => a.map((x, i) => x + b[i] * k),
  mul = (a, k) => a.map((x) => x * k),
  unit = (a) => mul(a, 1 / Math.hypot(...a)),
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  smooth = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x));

// Foto utuh: NASA EPIC. Arah kameranya dicari dari garis pantai (alat/bumi.py). half: jari-jari Bumi dibagi lebar fotonya
export const FOTO = { lat: 18.748, lon: 115.816, half: 0.48964 };
// Foto dekat: VIIRS, 2 km per piksel. fade: lebar pinggiran yang dibaurin, derajat
export const DEKAT = { lon: [94, 142], lat: [-13, 9], fade: 2.5 };
// Paling dekat 60 kali, soalnya fotonya nggak lebih tajam dari itu. Setara teleskop 6 cm. Di luar foto dekat cukup 22 kali
export const ZOOM = { min: 5, foto: 22, max: 60, kecil: 7 };
export const JAWA = [-7.2, 110.2];

export function globe(t) {
  const c = unit(mul(t.earth, -1)), // dari Bumi ke Bulan
    axis = unit(t.axis),
    lon0 = unit(mix(t.lon0, axis, -dot(t.lon0, axis))),
    n = unit(mix(axis, c, -dot(axis, c)));
  return { c, n, e: cross(n, c), axis, lon0, lon90: cross(axis, lon0), far: 1 / Math.sin((t.deg / 2) * D) };
}
// lintang bujur -> titik di piringan. seen: ada di sisi yang ngadep Bulan
export function spot(g, lat, lon) {
  const k = Math.cos(lat * D),
    p = mix(mix(mul(g.lon0, k * Math.cos(lon * D)), g.lon90, k * Math.sin(lon * D)), g.axis, Math.sin(lat * D)),
    w = g.far / (g.far - dot(p, g.c));
  return { x: dot(p, g.e) * w, y: dot(p, g.n) * w, seen: dot(p, g.c) > 1 / g.far };
}
// titik di piringan -> lintang bujur. null kalau di luar Bumi
export function under(g, x, y) {
  const d = unit(mix(mix(mul(g.c, -g.far), g.e, x), g.n, y)),
    b = g.far * dot(d, g.c),
    h = b * b - (g.far * g.far - 1);
  if (h < 0) return null;
  const p = mix(mul(g.c, g.far), d, -b - Math.sqrt(h));
  return { lat: Math.asin(Math.max(-1, Math.min(1, dot(p, g.axis)))) / D, lon: Math.atan2(dot(p, g.lon90), dot(p, g.lon0)) / D };
}
// 1 di dalam foto dekat, 0 di luar, dibaurin di pinggirnya. Rumus yang sama ada di shader Bumi
export const close = (lat, lon) =>
  smooth(0, DEKAT.fade, Math.min(lon - DEKAT.lon[0], DEKAT.lon[1] - lon, lat - DEKAT.lat[0], DEKAT.lat[1] - lat));
// zoom paling jauh yang masih tajam di titik ini. ready: 0 baru foto kecil, 1 foto utuh, 2 foto dekat juga
export function sharpest(at, ready) {
  if (ready < 1) return ZOOM.kecil;
  if (ready < 2 || !at) return ZOOM.foto;
  return ZOOM.foto * (ZOOM.max / ZOOM.foto) ** close(at.lat, at.lon);
}
// penggeser 0 sampai 1 <-> zoom. Tiap geseran yang sama ngalinya sama
export const toZoom = (u) => ZOOM.min * (ZOOM.max / ZOOM.min) ** u;
export const toSlide = (z) => Math.log(z / ZOOM.min) / Math.log(ZOOM.max / ZOOM.min);
