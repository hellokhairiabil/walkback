// PROTOTIPE, buat dibuang. Ngejawab dua pertanyaan sebelum 0.6 dibangun:
// 1. HP-nya kuat nggak gambar Bulan dan ISS barengan?
// 2. Masuk ke layar di lengan kerasa nyambung nggak?
// Tangan keangkatnya masih pose mati, layarnya masih bidang datar.
import * as T from '../three.js';
import * as R from '../rules.js';
import * as G from '../scene.js';
import { newMan } from '../gerak.js';
import * as St from './stasiun.js';
import { pegas, tarik } from './pegas.js';

// kalau ada yang salah di HP, tulis di layar biar bisa di-screenshot
const rusak = (e) => {
  document.getElementById('info').textContent = `Ada yang gagal: ${e?.message ?? e}`;
  document.getElementById('tes').textContent = 'Gagal. Muat ulang halamannya';
};
addEventListener('error', (e) => rusak(e.error ?? e.message));
addEventListener('unhandledrejection', (e) => rusak(e.reason));
document.getElementById('layar').addEventListener('webglcontextlost', () => rusak('kartu grafisnya nyerah (kehabisan memori)'));

const $ = (id) => document.getElementById(id),
  D = Math.PI / 180,
  { clamp, smooth } = R,
  lerp = (a, b, k) => a + (b - a) * k,
  geo = (a, b, k) => Math.exp(lerp(Math.log(a), Math.log(b), k)), // besarnya nambah dengan laju tetap
  V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  MAJU = V3(0, 0, -1),
  ATAS = V3(0, 1, 0);

// ---------- kaca di lengan kiri ----------
const LEBAR = 0.054,
  TINGGI = 0.097,
  JARAK = 0.12, // kameranya berhenti segini dari kaca. Kamera Bulan motong yang lebih dekat dari 8 cm
  LEBIH = 0.94, // kacanya lebih besar dari layar, biar bingkainya nggak pernah kelihatan pas penuh
  JANGKAR = {
    tengah: [0.09228, -0.14879, 0.07419],
    kanan: [-0.38796, 0.30032, 0.87137],
    atas: [0.05836, -0.93552, 0.34842],
    keluar: [0.91983, 0.18603, 0.34542],
  },
  POSE = { armL: [-55, -40, -6], forearmL: [-68, -50, 0], head: [30, 18, 0] };
const kacaU = { uMap: { value: null }, uUV: { value: new T.Vector2(1, 1) } },
  kaca = new T.Mesh(
    new T.PlaneGeometry(LEBAR, TINGGI),
    new T.ShaderMaterial({
      uniforms: kacaU,
      toneMapped: false,
      vertexShader:
        'varying vec2 vQ; void main() { vQ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vQ; uniform sampler2D uMap; uniform vec2 uUV;
        void main() {
          vec2 h = vec2(${LEBAR / 2}, ${TINGGI / 2}) - 0.004;
          float d = length(max(abs((vQ - 0.5) * vec2(${LEBAR}, ${TINGGI})) - h, 0.0)) - 0.004;
          gl_FragColor = vec4(mix(texture2D(uMap, 0.5 + (vQ - 0.5) / uUV).rgb, vec3(0.05), smoothstep(-0.0002, 0.0002, d)), 1.0);
        }`,
    }),
  ),
  bingkai = new T.Mesh(new T.BoxGeometry(0.063, 0.106, 0.01), new T.MeshStandardMaterial({ color: 0x141416, roughness: 0.6 }));
{
  const { tengah, kanan, atas, keluar } = JANGKAR,
    m = new T.Matrix4().makeBasis(V3(...kanan), V3(...atas), V3(...keluar));
  kaca.quaternion.setFromRotationMatrix(m);
  bingkai.quaternion.copy(kaca.quaternion);
  kaca.position.set(...tengah).addScaledVector(V3(...keluar), 0.0045);
  bingkai.position.set(...tengah).addScaledVector(V3(...keluar), -0.0009);
}

// ---------- layar ----------
let W = 1,
  H = 1,
  dpr = 1,
  tajam = 1,
  penuh = null, // salinan gambar ISS seukuran layar, dipakai pas masuk
  kecil = null, // seukuran kacanya, dipakai pas diem
  TW = 8,
  TH = 8;
const kanvas = (w, h, lama) => {
  lama?.dispose();
  const t = new T.DataTexture(new Uint8Array(w * h * 4), w, h, T.RGBAFormat);
  t.minFilter = t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
};
function ukuran() {
  W = innerWidth;
  H = innerHeight;
  dpr = Math.min(devicePixelRatio || 1, 2.5) * tajam;
  G.resize(W, H, dpr);
  St.resize(W, H, dpr);
  penuh = kanvas(G.gl.domElement.width, G.gl.domElement.height, penuh);
  diem = null;
}

// ---------- badan dan kameranya ----------
const man = newMan(),
  acuan = { mata: V3(0.62, 2.05, -0.58), tuju: V3(0.125, 1.46, 0.18) };
let diem = null; // kamera pas di atas bahu
function berdiri() {
  const { SPOT } = G;
  Object.assign(man, {
    x: SPOT.x,
    y: R.ground(peta, SPOT.x, SPOT.z),
    z: SPOT.z,
    yaw: G.EARTH_AZ,
    nod: G.EARTH_EL,
    back: 0.06,
    inside: false,
  });
}
const view = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, fov: 50, shift: 0 },
  eul = new T.Euler(0, 0, 0, 'YXZ'),
  m4 = new T.Matrix4(),
  tulang = {};
function pasangPose() {
  for (const n in POSE) (tulang[n] ??= G.astronaut.root.getObjectByName(n)).rotation.set(...POSE[n].map((a) => a * D));
  G.astronaut.root.updateMatrixWorld(true);
}
const lihat = (q) => {
  eul.setFromQuaternion(q);
  view.yaw = -eul.y / D;
  view.pitch = eul.x / D;
  view.roll = eul.z / D;
};
const hadap = (dari, ke, atas) => new T.Quaternion().setFromRotationMatrix(m4.lookAt(dari, ke, atas));
// kamera pas diem, dihitung sekali tiap layarnya ganti ukuran
function hitungDiem() {
  const r = G.astronaut.root,
    a = W / H,
    mata = r.localToWorld(acuan.mata.clone()),
    tf1 = (Math.min(TINGGI / 2, LEBAR / 2 / a) / JARAK) * LEBIH;
  diem = {
    mata,
    q: hadap(mata, r.localToWorld(acuan.tuju.clone()), ATAS),
    tf: a < 1 ? (Math.tan(18 * D) * (2 / 3)) / a / 1.1 : Math.tan(17 * D),
    shift: a < 1 ? (0.36 - 0.5) * H : 0,
    tf1,
    uy1: (JARAK * tf1) / (TINGGI / 2),
  };
  ukurKaca();
  // siaran kecil: seukuran kacanya di layar, dilebihin dikit
  TH = Math.max(32, Math.round(((TINGGI / diem.d / diem.tf / 2) * H * dpr * 1.25) / 4) * 4);
  TW = Math.max(20, Math.round((TH * LEBAR) / TINGGI / 4) * 4);
  kecil = kanvas(TW, TH, kecil);
  St.tinySize(TW, TH);
}
// kacanya ikut gerak pas astronotnya napas. Harus diukur ulang terus: meleset 1 milimeter aja kelihatan loncat pas layarnya penuh
function ukurKaca() {
  const o = diem,
    a = W / H,
    sumbu = (k) => V3().setFromMatrixColumn(kaca.matrixWorld, k).normalize();
  o.c = V3().setFromMatrixPosition(kaca.matrixWorld);
  [o.t, o.s, o.n] = [sumbu(0), sumbu(1), sumbu(2)];
  const arah = o.c.clone().sub(o.mata),
    lokal = arah.clone().normalize().applyQuaternion(o.q.clone().invert()),
    R0 = new T.Quaternion().setFromUnitVectors(lokal, MAJU);
  o.d = arah.length();
  o.u = arah.normalize().negate();
  o.x = lokal.x / -lokal.z / o.tf / a;
  o.y = lokal.y / -lokal.z / o.tf;
  o.atas = ATAS.clone().applyQuaternion(o.q.clone().multiply(R0.invert()));
}
const putar = (a, b, k) => {
  const w = a.angleTo(b);
  return w < 1e-5
    ? b.clone()
    : a
        .clone()
        .multiplyScalar(Math.sin((1 - k) * w) / Math.sin(w))
        .addScaledVector(b, Math.sin(k * w) / Math.sin(w));
};
// p: 0 di atas bahu, 1 udah di dalam layar. Balikin bagian kaca yang kelihatan, dan kacanya udah nutup semua belum
function kamera(p) {
  const o = diem,
    a = W / H,
    g = smooth(0, 0.85, p), // dari sini kameranya udah tegak lurus sama kaca
    d = geo(o.d, JARAK, p),
    tf = geo(o.tf, o.tf1, p),
    u = putar(o.u, o.n, g),
    pos = o.c.clone().addScaledVector(u, d),
    q = hadap(pos, o.c, putar(o.atas, o.s, g)).multiply(
      new T.Quaternion().setFromUnitVectors(V3(o.x * (1 - g) * tf * a, o.y * (1 - g) * tf, -1).normalize(), MAJU),
    );
  Object.assign(view, { x: pos.x, y: pos.y, z: pos.z, fov: (2 * Math.atan(tf)) / D, shift: o.shift * (1 - g) });
  lihat(q);
  let ux = 0,
    uy = 0;
  for (const [sx, sy] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    const r = V3(sx * tf * a, (sy + (2 * view.shift) / H) * tf, -1).applyQuaternion(q),
      t = (-d * u.dot(o.n)) / r.dot(o.n),
      h = pos.clone().addScaledVector(r, t).sub(o.c);
    if (!(t > 0)) ux = uy = 9;
    ux = Math.max(ux, Math.abs(h.dot(o.t)) / (LEBAR / 2));
    uy = Math.max(uy, Math.abs(h.dot(o.s)) / (TINGGI / 2));
  }
  return { ux: Math.min(1, ux), uy: Math.min(1, uy), tertutup: g === 1 && ux < 0.985 && uy < 0.985 };
}

// ---------- satu gambar ----------
const masuk = pegas(0);
let peta,
  jeda = 0,
  sejak = 9,
  tertutup = false;
const TF0 = Math.tan(23.5 * D);
function gambar(dt, now, siaran = true) {
  const p = masuk.x,
    { gl } = G;
  if (!diem) {
    G.place(view, man, 0, now);
    pasangPose();
    hitungDiem();
  }
  const k = kamera(p),
    S = St.siaran,
    akhir = Math.tan((St.now.fov * D) / 2) / diem.uy1;
  tertutup = k.tertutup;
  const paksa = window.coba.paksa; // buat tes: tetap lewat kaca walau udah nutup
  S.on = p < 1 || paksa;
  S.k = smooth(0, 1, p);
  S.tanY = geo(TF0, akhir, p) * k.uy;
  S.aspect = (k.ux * LEBAR) / (k.uy * TINGGI);
  S.kecil = p === 0;
  if ((tertutup || p === 1) && !paksa) {
    // kacanya udah nutup seluruh layar: Bulan nggak digambar lagi
    St.tick(dt);
    St.draw();
    return;
  }
  sejak += dt;
  if (siaran && (p > 0 || sejak > 1 / 15)) {
    St.tick(p > 0 ? dt : sejak);
    sejak = 0;
    if (p === 0) {
      const r = gl.getPixelRatio();
      gl.setViewport(0, 0, TW / r, TH / r);
      gl.setScissor(0, 0, TW / r, TH / r);
      gl.setScissorTest(true);
      St.draw();
      gl.copyFramebufferToTexture(kecil);
      gl.setScissorTest(false);
      gl.setViewport(0, 0, W, H);
    } else {
      St.draw();
      gl.copyFramebufferToTexture(penuh);
    }
  }
  kacaU.uMap.value = p === 0 ? kecil : penuh;
  kacaU.uUV.value.set(k.ux, k.uy);
  G.place(view, man, p > 0 ? 0 : dt, now);
  pasangPose();
  if (p === 0) ukurKaca();
  G.draw(0, null);
}

// ---------- tes otomatis ----------
const info = (t) => ($('info').textContent = t);
const ukur = { nama: null, data: {} };
const BABAK = ['Bulan', 'Bulan + siaran', 'Masuk layar', 'Di ISS'];
let jalan = null, // urutan tes yang lagi jalan
  hasil = [];
const PUTARAN = [
  { nama: 'Tajam penuh', k: 1 },
  { nama: 'Tajam 75%', k: 0.75 },
  { nama: 'Tajam 55%', k: 0.55, panas: true },
  { nama: 'Tajam penuh, HP udah panas', k: 1 },
];
let lanjut = null;
const selama = (detik) => new Promise((ok) => ((jeda = detik), (lanjut = ok)));
async function tes() {
  hasil = [];
  $('panel').hidden = true;
  navigator.wakeLock?.request('screen').catch(() => {});
  for (const [i, r] of PUTARAN.entries()) {
    tajam = r.k;
    ukuran();
    ukur.data = {};
    const kata = (b) => info(`Tes ${i + 1} dari ${PUTARAN.length}: ${b}`);
    jalan = { siaran: false };
    masuk.x = masuk.to = masuk.v = 0;
    ukur.nama = null;
    kata('pemanasan');
    await selama(1);
    kata(BABAK[0]);
    ukur.nama = BABAK[0];
    await selama(CEPAT ? 0.5 : 6);
    jalan.siaran = true;
    kata(BABAK[1]);
    ukur.nama = BABAK[1];
    await selama(CEPAT ? 0.5 : 8);
    kata(BABAK[2]);
    ukur.nama = BABAK[2];
    for (let n = 0; n < (CEPAT ? 1 : 6); n++) {
      masuk.to = 1;
      await selama(2.1);
      masuk.to = 0;
      await selama(2.1);
    }
    masuk.to = 1;
    ukur.nama = null;
    await selama(2);
    kata(BABAK[3]);
    ukur.nama = BABAK[3];
    await selama(CEPAT ? 0.5 : 10);
    ukur.nama = null;
    hasil.push({ nama: r.nama, layar: `${G.gl.domElement.width} x ${G.gl.domElement.height}`, data: ukur.data });
    if (r.panas && !CEPAT) {
      tajam = 1;
      ukuran();
      kata('bikin HP panas dulu, semenit');
      await selama(60);
    }
  }
  jalan = null;
  selesai();
}
const CEPAT = new URLSearchParams(location.search).has('cepat'); // buat ngetes halamannya sendiri
const ringkas = (a) => {
  const s = [...a].sort((x, y) => x - y),
    q = (k) => s[Math.min(s.length - 1, Math.floor(s.length * k))] ?? 0;
  return [q(0.5), q(0.95), q(0.99), (100 * s.filter((v) => v > 34).length) / Math.max(1, s.length), s.length];
};
function selesai() {
  info('');
  const x = G.gl.getContext(),
    e = x.getExtension('WEBGL_debug_renderer_info'),
    gpu = e ? x.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?';
  const alat = `${gpu}. Layar ${W} x ${H}, ${devicePixelRatio} piksel per titik.`;
  $('alat').textContent =
    `${alat} Angkanya milidetik per gambar: biasanya, 5% terlambat, 1% terlambat, terus berapa persen yang kerasa patah.`;
  let teks = `Hasil tes HP Walkback\n${alat}\n`;
  $('angka').innerHTML = hasil
    .map((r) => {
      teks += `\n${r.nama} (${r.layar})\n`;
      return `<table><caption>${r.nama}, ${r.layar}</caption><tr><th></th><th>biasa</th><th>5%</th><th>1%</th><th>patah</th></tr>${BABAK.map(
        (b) => {
          const [p50, p95, p99, patah, n] = ringkas(r.data[b] ?? []);
          teks += `${b}: ${p50.toFixed(1)} / ${p95.toFixed(1)} / ${p99.toFixed(1)} ms, patah ${patah.toFixed(1)}%, ${n} gambar\n`;
          return `<tr><td>${b}</td><td>${p50.toFixed(1)}</td><td>${p95.toFixed(1)}</td><td>${p99.toFixed(1)}</td><td>${patah.toFixed(1)}%</td></tr>`;
        },
      ).join('')}</table>`;
    })
    .join('');
  $('panel').hidden = false;
  $('awal').hidden = true;
  $('hasil').hidden = false;
  $('salin').onclick = () =>
    navigator.clipboard
      .writeText(teks)
      .then(() => ($('salin').textContent = 'Udah disalin'))
      .catch(() => ($('salin').textContent = 'Nggak bisa disalin, screenshot aja'));
  window.hasilTes = teks;
}
function sendiri() {
  $('panel').hidden = true;
  tajam = 1;
  ukuran();
  jalan = { siaran: true, bebas: true };
  masuk.to = 0;
  info('Sentuh layar buat masuk, sentuh lagi buat balik. Boleh dibalik di tengah jalan.');
}
$('layar').addEventListener('pointerdown', () => {
  if (jalan?.bebas) masuk.to = masuk.to ? 0 : 1;
});
$('tes').onclick = tes;
$('main').onclick = $('lagi').onclick = sendiri;

// ---------- jalan ----------
peta = R.makeMap(5);
G.load(peta);
G.setTime('siang');
berdiri();
St.siaran.on = true;
ukuran();
addEventListener('resize', ukuran);
await Promise.all([G.astronaut.load(G.wake), St.load()]).catch((e) => {
  rusak('datanya nggak keambil, cek internetnya');
  throw e;
});
ukuran();
G.place(view, man, 0, 0);
pasangPose();
tulang.forearmL ??= G.astronaut.root.getObjectByName('forearmL');
G.astronaut.root.getObjectByName('forearmL').add(kaca, bingkai);
G.astronaut.root.updateMatrixWorld(true);
$('tes').textContent = 'Mulai tes, 5 menit';
$('tes').disabled = $('main').disabled = false;

let was = 0;
function satu(now) {
  const jarak = now - was;
  was = now;
  const dt = Math.min(0.1, jarak / 1000),
    gerak = masuk.x !== masuk.to;
  if (document.hidden) return;
  tarik(masuk, dt);
  // yang dihitung di "Masuk layar" cuma pas dua tempat beneran digambar barengan
  if (ukur.nama && jarak < 1000 && (ukur.nama !== BABAK[2] || (gerak && !tertutup && masuk.x > 0)))
    (ukur.data[ukur.nama] ??= []).push(jarak);
  gambar(dt, now, jalan ? jalan.siaran !== false : true);
  if (lanjut && (jeda -= dt) <= 0) {
    const f = lanjut;
    lanjut = null;
    f();
  }
}
window.coba = { satu, masuk, gambar, kamera, St, G, view, diem: () => diem, tertutup: () => tertutup, ukuran };
if (!new URLSearchParams(location.search).has('uji'))
  (function terus(now) {
    requestAnimationFrame(terus);
    satu(now);
  })(performance.now());
