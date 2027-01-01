// Bumi dari dekat: 408 km di atas Indonesia, setinggi stasiun luar angkasa ISS.
// Tiap piksel ditembakin garis dari mata: kena awan, tanah, laut, atau lewat di pinggir udara. Semua hitungannya di kartu grafis.
import * as T from './three.js';

const D = Math.PI / 180;
export const R = 6371,
  ALT = 408;
// kotak peta: bujur kiri, lintang bawah, lebar, tinggi. Peta dekat 0,6 km per piksel, peta jauh sampai cakrawala
export const NEAR = [103, -14, 22, 22],
  FAR = [83, -33, 62, 62];
export const PEAK = 18; // km, puncak awan paling tinggi di peta

// ---------- lintasan: dari Samudra Hindia ke timur laut, lewat Semarang, antara Jakarta dan Surabaya ----------
const START = [-11.2, 107.35],
  HEADING = 35.7, // derajat dari utara. Miringnya orbit ISS 51,6 derajat, dikurangi putaran Bumi
  SPEED = 6.92; // km per detik di tanah
export const PASS = 362; // detik sampai lewat Kalimantan
export const place = (lat, lon) => {
  const c = Math.cos(lat * D);
  return new T.Vector3(c * Math.cos(lon * D), Math.sin(lat * D), -c * Math.sin(lon * D)); // x bujur 0, y kutub utara
};
export const latlon = (p) => [Math.asin(p.y / p.length()) / D, Math.atan2(-p.z, p.x) / D];
const from = place(...START),
  north = new T.Vector3(0, 1, 0).addScaledVector(from, -from.y).normalize(),
  east = new T.Vector3().crossVectors(north, from),
  ahead = north.multiplyScalar(Math.cos(HEADING * D)).addScaledVector(east, Math.sin(HEADING * D));
// posisi stasiun di detik ke-t. x: kanan, y: menjauh dari Bumi, z: ke belakang. Sama kayak sumbu model stasiunnya
export function station(t, m) {
  const a = (t * SPEED) / R,
    up = from.clone().multiplyScalar(Math.cos(a)).addScaledVector(ahead, Math.sin(a)),
    back = ahead.clone().multiplyScalar(-Math.cos(a)).addScaledVector(from, Math.sin(a));
  return m.makeBasis(new T.Vector3().crossVectors(up, back), up, back);
}

// ---------- Matahari dan bintang ----------
const days = (iso) => (Date.parse(iso) - Date.UTC(2000, 0, 1, 12)) / 864e5;
export const spin = (n) => (((18.697374558 + 24.06570982441908 * n) * 15) % 360) * D; // putaran Bumi
export function sunAt(n, v) {
  const g = (357.528 + 0.9856003 * n) * D,
    l = (280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D,
    e = 23.439 * D,
    dec = Math.asin(Math.sin(e) * Math.sin(l)),
    lon = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) - spin(n);
  return v.set(Math.cos(dec) * Math.cos(lon), Math.sin(dec), -Math.cos(dec) * Math.sin(lon));
}
// jam mulainya, 15 Juni 2026. Siang: jam setengah 10 pagi WIB. Senja: Mataharinya tinggal 3 derajat, tenggelam di tengah jalan. Malam: jam 9 malam
export const HOURS = {
  siang: days('2026-06-15T02:25:00Z'),
  senja: days('2026-06-15T10:18:00Z'),
  malam: days('2026-06-15T14:00:00Z'),
};
// puncak awan badai yang beneran ada hari itu, semuanya di atas 12,5 km: lintang, bujur. Petirnya cuma dari sini
export const STORMS = [
  [-2.25, 103.44],
  [-0.52, 117.22],
  [-2.77, 107.08],
  [-4.27, 103.19],
  [0.69, 117.21],
  [-1.96, 105.54],
  [-5.78, 104.32],
  [-1.16, 107.08],
  [4.41, 118.27],
  [4.21, 114.02],
  [6.61, 122.14],
  [6.57, 120.01],
  [-3.23, 104.25],
  [1.12, 118.43],
  [2.38, 112.48],
  [6.93, 103.28],
  [0.39, 104.58],
  [2.98, 116.93],
  [-6.16, 105.89],
  [7.91, 122.2],
  [4.41, 116.67],
  [3.61, 115.48],
  [1.18, 111.13],
  [6.08, 124.65],
  [1.21, 120.9],
  [7.38, 117.28],
  [4.8, 115.53],
  [-1.89, 115.53],
  [5.76, 116.22],
  [3.23, 113.32],
  [-2.52, 108.18],
  [0.62, 119.45],
  [3.32, 119.02],
];

// ---------- gumpalan awan: pola yang bisa disambung terus, dibikin sekali di kartu grafis ----------
const QUAD = 'varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const PUFF = /* glsl */ `
  varying vec2 vP;
  vec2 acak(vec2 p, float n) { p = mod(p, n); vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
  float gumpal(vec2 p, float n) { p *= n; vec2 c = floor(p), f = p - c; float d = 1.0;
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 o = vec2(i, j), q = o + acak(c + o, n) - f; d = min(d, dot(q, q)); }
    return 1.0 - d; }
  float halus(vec2 p, float n) { p *= n; vec2 c = floor(p), f = p - c; f *= f * (3.0 - 2.0 * f);
    return mix(mix(acak(c, n).x, acak(c + vec2(1, 0), n).x, f.x), mix(acak(c + vec2(0, 1), n).x, acak(c + 1.0, n).x, f.x), f.y); }
  void main() { vec2 u = vP * 0.5 + 0.5;
    float a = gumpal(u, 7.0), b = gumpal(u + 0.37, 16.0), c = gumpal(u + 0.71, 35.0), d = gumpal(u + 0.13, 78.0);
    gl_FragColor = vec4(a * 0.5 + b * 0.27 + c * 0.15 + d * 0.08, c * 0.62 + d * 0.38, halus(u, 6.0) * 0.5 + halus(u + 0.3, 13.0) * 0.3 + halus(u, 29.0) * 0.2, acak(floor(u * 512.0), 512.0).x); }`;

const EARTH = /* glsl */ `
  precision highp float; precision highp int; precision highp sampler2D;
  varying vec2 vP;
  uniform sampler2D uAwan, uTinggi, uTanah, uLampu, uAwanJ, uTinggiJ, uTanahJ, uLampuJ, uPuff;
  uniform mat3 uRay; uniform vec3 uEye, uSun, uMoon; uniform vec2 uTan; uniform float uPix, uEv, uNight, uLamp; uniform vec4 uFlash[4];
  const float R = ${R.toFixed(1)}, ALT = ${ALT.toFixed(1)}, PEAK = ${PEAK.toFixed(1)}, AIR = 80.0, KM = 111.195;
  const vec4 N = vec4(${NEAR.map((x) => x.toFixed(1)).join(', ')}), F = vec4(${FAR.map((x) => x.toFixed(1)).join(', ')});

  vec2 peta(vec3 p) { vec3 n = normalize(p); return vec2(degrees(atan(-n.z, n.x)), degrees(asin(n.y))); }
  float dekat(vec2 g) { vec2 a = g - N.xy, b = N.xy + N.zw - g; return smoothstep(0.0, 1.5, min(min(a.x, a.y), min(b.x, b.y))); }
  // jarak ke bola setinggi h km di atas tanah. -1 kalau nggak kena
  float kena(float b, float h, float arah) { float c = (ALT - h) * (2.0 * R + ALT + h), q = b * b - c; return q < 0.0 ? -1.0 : -b + arah * sqrt(q); }

  // ---------- awan ----------
  // x: tebalnya 0 sampai 1, y: tinggi puncaknya. km: lebar satu piksel layar di sana
  vec2 awan(vec2 g, float km) {
    float w = dekat(g); vec2 c = vec2(0.0);
    if (w > 0.0) { vec2 u = (g - N.xy) / N.zw; c = w * vec2(textureLod(uAwan, u, log2(km / 0.6)).r, textureLod(uTinggi, u, log2(km / 1.2)).r * PEAK); }
    if (w < 1.0) { vec2 u = (g - F.xy) / F.zw; c += (1.0 - w) * vec2(textureLod(uAwanJ, u, log2(km / 3.4)).r, textureLod(uTinggiJ, u, log2(km / 6.7)).r * PEAK); }
    return c;
  }
  // tinggi permukaan awan. Bentuk besarnya dari satelit, gumpalan di bawah 2 km ditambahin
  float puncak(vec2 g, float km, out float tebal) {
    vec2 c = awan(g, km); tebal = c.x;
    if (c.x < 0.015) return 0.0;
    vec2 q = g * KM, serat = vec2(q.x * 0.42 + q.y * 0.16, q.y * 0.94 - q.x * 0.34); float l = log2(max(km, 0.02) / 0.176);
    vec4 besar = textureLod(uPuff, q / 90.0 + 0.013 * textureLod(uPuff, q / 260.0, 2.0).b, l), kecil = textureLod(uPuff, q / 31.0, l + 1.54);
    float badai = smoothstep(4.0, 11.0, c.y), isi = smoothstep(0.02, 0.6, c.x), rata = badai * smoothstep(0.55, 0.95, c.x);
    float n = mix(kecil.g * 0.7 + besar.g * 0.3, besar.r * 0.65 + kecil.r * 0.35, badai) - 0.62, halusnya = textureLod(uPuff, serat / 70.0, l + 0.36).b + 0.5 * textureLod(uPuff, serat / 23.0, l + 1.97).b - 0.75;
    return max(0.0, c.y * (0.35 + 0.65 * sqrt(isi)) + isi * mix(n * mix(1.1, 4.6, badai), halusnya * 1.7 + n * 0.9, rata));
  }

  // ---------- udara: hamburan Rayleigh, debu, dan ozon ----------
  const vec3 BR = vec3(0.0058, 0.0135, 0.0331), OZ = vec3(0.020, 0.030, 0.0015); const float BM = 0.0035, HR = 8.0, HM = 1.25;
  float chapman(float x, float c) { float k = sqrt(1.5708 * x); if (c >= 0.0) return k / ((k - 1.0) * c + 1.0); float s = sqrt(max(1.0 - c * c, 0.0)); return 2.0 * k * exp(min(x - x * s, 50.0)) * sqrt(s) - k / ((k - 1.0) * -c + 1.0); }
  // sisa cahaya Matahari sampai di ketinggian h, kalau sinus tinggi Mataharinya m
  vec3 sampai(float h, float m) {
    h = max(h, 0.0); float k = (R + h) / (R + 25.0), s2 = (1.0 - m * m) * k * k, oz = 1.0 / sqrt(max(1.0 - s2, 0.006));
    if (m < 0.0) oz = 2.0 * 11.3 - min(oz, 11.3);
    return exp(-min(BR * HR * exp(-h / HR) * chapman((R + h) / HR, m) + BM * 1.1 * HM * exp(-h / HM) * chapman((R + h) / HM, m) + OZ * oz, vec3(60.0)));
  }
  void udara(vec3 d, float b, float t1, bool tembus, out vec3 L, out vec3 sisa) {
    float mu = dot(d, uSun), pr = 0.0597 * (1.0 + mu * mu), pm = 0.0597 * 0.42 * (1.0 + mu * mu) / pow(1.58 - 1.52 * mu, 1.5) * 2.0, rendah = tembus ? sqrt(max((R + ALT) * (R + ALT) - b * b, 0.0)) - R : 0.0;
    vec3 od = vec3(0.0); L = vec3(0.0); float t = max(kena(b, AIR, -1.0), 0.0); const int S = 9; int n = tembus ? 2 * S : S;
    float akhir = tembus ? 0.0 : length(uEye + d * t1) - R;
    for (int i = 0; i < n; i++) {
      float u, ta;
      if (i < S) { u = float(i + 1) / float(S); float a = akhir + (AIR - akhir) * (exp(4.6 * (1.0 - u)) - 1.0) / 98.5; if (tembus) a = rendah + (AIR - rendah) * (1.0 - u) * (1.0 - u); ta = i == S - 1 && !tembus ? t1 : tembus && i == S - 1 ? -b : kena(b, a, -1.0); }
      else { u = float(i - S + 1) / float(S); ta = kena(b, rendah + (AIR - rendah) * u * u, 1.0); }
      float dt = max(ta - t, 0.0), tm = t + dt * 0.5; vec3 p = uEye + d * tm; float r = length(p), h = max(r - R, 0.0), m = dot(p, uSun) / r, er = exp(-h / HR), em = exp(-h / HM), oz = (h - 25.0) / 9.0;
      vec3 k = BR * er + BM * 1.1 * em + OZ * exp(-oz * oz) / 16.0, lama = exp(-od - k * dt * 0.5);
      L += lama * dt * sampai(h, m) * (BR * er * (pr + 0.035) + BM * em * pm);
      od += k * dt; t = ta;
    }
    sisa = exp(-od); L *= 3.14159;
  }

  // ---------- cahaya di awan dan tanah ----------
  float bayangan(vec2 g, float h, vec3 l, float km, float awal) {
    float gelap = 0.0, s = awal; if (l.z < -0.07) return 1.0;
    for (int i = 0; i < 6; i++) { float c, a = h + l.z * s + s * s / (2.0 * R); if (a > PEAK) break; float p = puncak(g + l.xy * s / vec2(KM * cos(radians(g.y)), KM), max(km, s * 0.12), c); gelap = max(gelap, smoothstep(-0.1 - 0.05 * s, 0.25 + 0.1 * s, p - a) * smoothstep(0.05, 0.6, c)); s *= 1.95; }
    return 1.0 - gelap;
  }
  vec3 kilat(vec3 p) { float v = 0.0; for (int i = 0; i < 4; i++) { float q = length(p - uFlash[i].xyz); v += uFlash[i].w * (exp(-q * q / 90.0) * 1.6 + exp(-q / 16.0) * 0.55); } return vec3(0.68, 0.74, 1.0) * v; }
  vec3 lampu(vec2 g, float km) {
    float w = dekat(g), v = 0.0, s = 0.0;
    if (w > 0.0) { vec2 u = (g - N.xy) / N.zw; float l = log2(km / 0.6), a = textureLod(uLampu, u, l).r, q = textureLod(uLampu, u, l + 3.2).r; v += w * a * a; s += w * q * q; }
    if (w < 1.0) { vec2 u = (g - F.xy) / F.zw; float l = log2(km / 3.4), a = textureLod(uLampuJ, u, l).r, q = textureLod(uLampuJ, u, l + 2.2).r; v += (1.0 - w) * a * a; s += (1.0 - w) * q * q; }
    float titik = mix(textureLod(uPuff, g * KM / 24.0, log2(max(km, 0.02) / 0.047)).a * 2.0, 1.0, smoothstep(0.1, 0.7, km)); // titik lampu satu-satu, cuma kelihatan dari dekat
    return (mix(vec3(1.0, 0.47, 0.15), vec3(1.0, 0.82, 0.58), smoothstep(0.12, 0.95, v)) * v * titik * mix(0.34, 0.5, v) + vec3(1.0, 0.56, 0.26) * s * 0.07) * uLamp;
  }

  vec3 film(vec3 c) { // sama kayak ACES di Three.js
    c *= uEv / 0.6; c = mat3(0.59719, 0.076, 0.0284, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c;
    c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
    return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0);
  }
  vec3 gamma(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(0.41666)) - 0.055, step(0.0031308, c)); }

  void main() {
    vec3 d = normalize(uRay * vec3(vP * uTan, -1.0)); float b = dot(uEye, d), tG = kena(b, 0.0, -1.0); bool tembus = tG < 0.0 || b > 0.0;
    vec3 col = vec3(0.0); float tutup = 0.0, tMasuk = kena(b, PEAK, -1.0), t1 = tembus ? 0.0 : tG;
    float acakan = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

    if (b < 0.0 && tMasuk > 0.0) {
      // jalan nurunin lapisan awan sampai nyentuh permukaannya
      float t = tMasuk, tp = t, sela = 0.0, selaP = 1.0, c = 0.0, tExit = tembus ? kena(b, PEAK, 1.0) : tG; bool nyentuh = false; vec3 P; vec2 g; float h, km;
      for (int i = 0; i < 46; i++) {
        P = uEye + d * t; float r = length(P); g = peta(P); km = t * uPix; h = puncak(g, km * 1.4, c); sela = r - R - h;
        if (sela < 0.0) { nyentuh = true; break; }
        tp = t; selaP = sela; float turun = max(-dot(d, P) / r, 0.03); t += max(min(clamp(sela * 0.55, 0.16, 5.0) / turun, 6.0 + t * 0.012) * mix(0.88 + 0.24 * acakan, 1.0, smoothstep(700.0, 1500.0, t)), km);
        if (t > tExit) break;
      }
      if (nyentuh) { // dirapetin
        float a = tp, z = t; for (int i = 0; i < 5; i++) { float m = mix(a, z, clamp(selaP / (selaP - sela), 0.15, 0.85)); P = uEye + d * m; g = peta(P); h = puncak(g, m * uPix, c); float s = length(P) - R - h; if (s < 0.0) { z = m; sela = s; } else { a = m; selaP = s; } }
        t = z; P = uEye + d * t; g = peta(P); km = t * uPix; h = puncak(g, km, c);
      }
      vec3 up = normalize(P), E = normalize(vec3(-up.z, 0.0, up.x) * -1.0), U = cross(up, E);

      // tanah dan laut
      if (!tembus) {
        vec3 Q = uEye + d * tG, n = normalize(Q); vec2 q = peta(Q); float kt = tG * uPix, w = dekat(q); vec3 e = normalize(vec3(-n.z, 0.0, n.x) * -1.0), u2 = cross(n, e), l = vec3(dot(uSun, e), dot(uSun, u2), dot(uSun, n));
        vec4 peta4 = vec4(0.0); float ka = max(kt, kt * 0.35 / max(-dot(d, n), 0.05));
        if (w > 0.0) peta4 += w * textureLod(uTanah, (q - N.xy) / N.zw, log2(ka / 1.2)); if (w < 1.0) peta4 += (1.0 - w) * textureLod(uTanahJ, (q - F.xy) / F.zw, log2(ka / 3.4));
        vec3 warna = peta4.rgb; float laut = clamp(peta4.a * 2.008 - 1.008, 0.0, 1.0), teduh = bayangan(q, 0.0, l, kt, 1.1); vec3 sinar = sampai(0.0, l.z) * teduh;
        vec3 langit = vec3(0.05, 0.10, 0.2) * smoothstep(-0.12, 0.35, l.z);
        col = warna * (sinar * max(l.z, 0.0) + langit * 0.7);
        vec3 v = -d, hv = normalize(uSun + v); float nh = max(dot(n, hv), 0.001), nv = max(dot(n, v), 0.03), tan2 = (1.0 - nh * nh) / (nh * nh), kasar = 0.022 + 0.02 * textureLod(uPuff, q * KM / 210.0, 0.0).b;
        float kaca = 0.02 + 0.98 * pow(1.0 - clamp(dot(v, hv), 0.0, 1.0), 5.0); col += sinar * laut * kaca * exp(-tan2 / kasar) / (kasar * pow(nh, 4.0) * 4.0 * nv) * smoothstep(-0.02, 0.1, l.z);
        float bulan = max(dot(n, uMoon), 0.0); vec3 hm = normalize(uMoon + v); float nm = max(dot(n, hm), 0.001); col += uNight * vec3(0.55, 0.68, 1.0) * (warna * bulan * 0.055 + laut * 0.0011 * exp(-(1.0 - nm * nm) / (nm * nm) / 0.05) / nv);
        col += lampu(q, kt) * (1.0 - smoothstep(-0.09, 0.03, l.z)) + warna * kilat(Q) * 2.0;
      }

      // awan
      if (nyentuh) {
        tutup = smoothstep(0.02, 0.5, c); tutup *= 0.45 + 0.55 * tutup; float e = max(km * 1.3, 0.3), z; vec2 s = vec2(e / (KM * cos(radians(g.y))), e / KM);
        vec3 nn = normalize(vec3((h - vec2(puncak(g + vec2(s.x, 0.0), km, z), puncak(g + vec2(0.0, s.y), km, z))) / e, 1.35)), l = vec3(dot(uSun, E), dot(uSun, U), dot(uSun, up)); float a = length(P) - R;
        float kena1 = dot(nn, l), lembut = pow(clamp(kena1 * 0.5 + 0.5, 0.0, 1.0), 1.7), teduh = bayangan(g, a + 0.12, l, km, 0.55), celah = clamp(0.72 + 0.5 * (nn.z - 0.6), 0.5, 1.0);
        vec3 sinar = sampai(a, l.z), langit = vec3(0.10, 0.155, 0.255) * smoothstep(-0.15, 0.4, l.z) + sinar * 0.10 * max(l.z, 0.0);
        vec3 putih = sinar * mix(lembut * 0.55, max(kena1, 0.0) * 0.75 + lembut * 0.35, 0.65) * mix(0.16, 1.0, teduh) * smoothstep(-0.09, 0.02, l.z + a * 0.004) + langit * celah;
        vec3 lm = vec3(dot(uMoon, E), dot(uMoon, U), dot(uMoon, up)); putih += uNight * vec3(0.55, 0.68, 1.0) * 0.055 * (0.25 + 0.75 * max(dot(nn, lm), 0.0)) * celah;
        putih += kilat(P) * (0.35 + 1.1 * (1.0 - nn.z) + 0.8 * (1.0 - c)) + lampu(g, km * 9.0) * 0.12 * (1.0 - smoothstep(-0.09, 0.03, l.z));
        col = mix(col, putih * (0.6 + 0.32 * smoothstep(0.25, 1.0, c)), tutup); t1 = tembus ? t : mix(tG, t, tutup);
        if (tembus && tutup > 0.5) tembus = false;
      }
    }
    vec3 L, sisa; float rendah = sqrt(max((R + ALT) * (R + ALT) - b * b, 0.0)) - R; float tutupLangit = 1.0;
    if (b < 0.0 && rendah < AIR) { udara(d, b, t1, tembus, L, sisa); col = (tembus ? vec3(0.0) : col) * sisa + L; tutupLangit = tembus ? 1.0 - dot(sisa, vec3(0.33)) : 1.0; }
    else tutupLangit = 0.0;
    // cahaya udara malam: lapisan tipis 95 km di atas tanah
    if (b < 0.0) { float x = (rendah - 93.0) / 5.0; float g = rendah > 0.0 ? exp(-x * x) + 0.28 * smoothstep(20.0, 90.0, rendah) * step(rendah, 93.0) : 0.05 * smoothstep(-1200.0, 0.0, rendah);
      vec3 q = uEye - d * b; float gelap = 1.0 - smoothstep(-0.2, 0.02, dot(normalize(q), uSun)); col += uNight * gelap * g * vec3(0.040, 0.046, 0.018) * 0.55; }
    col = gamma(film(col)) + (acakan - 0.5) / 255.0;
    gl_FragColor = vec4(col, tutupLangit);
  }`;

const map = (file, srgb) =>
  new Promise((ok, no) =>
    new T.TextureLoader().load(
      `./${file}.webp`,
      (t) => {
        Object.assign(t, {
          wrapS: T.ClampToEdgeWrapping,
          wrapT: T.ClampToEdgeWrapping,
          minFilter: T.LinearMipmapLinearFilter,
          generateMipmaps: true,
          format: srgb ? T.RGBAFormat : T.RedFormat,
        });
        if (srgb) t.colorSpace = T.SRGBColorSpace;
        ok(t);
      },
      undefined,
      () => no(new Error(file)),
    ),
  );

export function makeEarth(gl, dir = 'orbit/') {
  const quad = new T.BufferGeometry();
  quad.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(),
    mesh = new T.Mesh(quad);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const pass = (material, target) => {
    mesh.material = material;
    gl.setRenderTarget(target);
    gl.render(scene, cam);
    gl.setRenderTarget(null);
  };
  const puff = new T.WebGLRenderTarget(512, 512, {
    wrapS: T.RepeatWrapping,
    wrapT: T.RepeatWrapping,
    minFilter: T.LinearMipmapLinearFilter,
    generateMipmaps: true,
    depthBuffer: false,
  });
  pass(new T.ShaderMaterial({ vertexShader: QUAD, fragmentShader: PUFF, depthTest: false }), puff);
  const U = {
    uAwan: { value: null },
    uTinggi: { value: null },
    uTanah: { value: null },
    uLampu: { value: null },
    uAwanJ: { value: null },
    uTinggiJ: { value: null },
    uTanahJ: { value: null },
    uLampuJ: { value: null },
    uPuff: { value: puff.texture },
    uRay: { value: new T.Matrix3() },
    uEye: { value: new T.Vector3() },
    uSun: { value: new T.Vector3() },
    uMoon: { value: new T.Vector3() },
    uTan: { value: new T.Vector2() },
    uPix: { value: 0.001 },
    uEv: { value: 1 },
    uNight: { value: 0 },
    uLamp: { value: 0 },
    uFlash: { value: [0, 1, 2, 3].map(() => new T.Vector4()) },
  };
  const earth = new T.ShaderMaterial({
    uniforms: U,
    vertexShader: QUAD,
    fragmentShader: EARTH,
    depthTest: false,
    depthWrite: false,
  });
  const load = () =>
    Promise.all(
      [
        ['uAwan', 'dekat-awan'],
        ['uTinggi', 'dekat-tinggi'],
        ['uTanah', 'dekat-tanah', 1],
        ['uLampu', 'dekat-lampu'],
        ['uAwanJ', 'jauh-awan'],
        ['uTinggiJ', 'jauh-tinggi'],
        ['uTanahJ', 'jauh-tanah', 1],
        ['uLampuJ', 'jauh-lampu'],
      ].map(async ([u, f, srgb]) => gl.initTexture((U[u].value = await map(dir + f, srgb)))),
    );
  // shadernya panjang. Disusun duluan di belakang layar, biar layarnya nggak beku pas gambar pertama
  const warm = (target) => {
    mesh.material = earth;
    gl.setRenderTarget(target);
    const done = gl.compileAsync(scene, cam);
    gl.setRenderTarget(null);
    return done;
  };
  return { U, load, warm, draw: (target = null) => pass(earth, target) };
}
