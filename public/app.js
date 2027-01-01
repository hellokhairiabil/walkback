// Kendali, kamera, dan layar Walkback. Aturannya di rules.js, gambarnya di scene.js.
import * as R from './rules.js';
import * as G from './scene.js';
import * as V from './teleskop.js';
import { frameTitle } from './judul.js';
import { EYE, bob, follow, key, newMan } from './gerak.js';

const { CFG: C, clamp, smooth, short } = R,
  D = Math.PI / 180,
  STEP = 1 / 60;
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touchy = matchMedia('(pointer: coarse)').matches;
const NAMES = ['dekat', 'tengah', 'jauh'];

let phase = 'muat',
  santai = true, // jalan-jalan doang. false: tantangan oksigen
  pick = 'malam', // malam: Matahari di Bulan udah tenggelam. siang: Mataharinya ada
  where = 'bulan', // atau 'stasiun', 408 km di atas Bumi
  St = null, // stasiun.js, baru diambil pas dipilih
  S = null,
  seed = 0,
  clock = 0, // detik sejak fase ini mulai
  acc = 0,
  prev = null;
const setPhase = (p) => {
  phase = p;
  clock = 0;
  document.body.dataset.fase = p;
};

// ---------- layar: berapa milimeter satu piksel, kira-kira ----------
let W = 1,
  H = 1,
  mm = 0.17,
  eyeMm = 350,
  sharp = 2.5,
  NORMAL = 60,
  restPitch = 15;
const focusFov = () => (2 * Math.atan((H * mm) / 2 / eyeMm)) / D; // FOV yang bikin ukuran di layar = ukuran di mata
function size() {
  W = innerWidth;
  H = innerHeight;
  const phone = touchy && Math.min(W, H) < 620;
  mm = phone ? 67 / Math.min(screen.width, screen.height) : 0.22; // layar HP rata-rata 67 mm lebarnya
  eyeMm = phone ? 350 : 550;
  NORMAL = W < H ? 60 : (2 * Math.atan(Math.tan(42.5 * D) / (W / H))) / D;
  restPitch = G.EARTH_EL - NORMAL * 0.335;
  lensBox();
  const dpr = Math.min(devicePixelRatio || 1, sharp);
  G.resize(W, H, dpr);
  aimTitle();
  St?.resize(W, H, dpr);
}

// ---------- kendali ----------
const R_STICK = 56;
const stick = { id: null, x: 0, y: 0, dx: 0, dy: 0 },
  look = { id: null, x: 0, y: 0, at: -9e9 },
  keys = {};
let yaw = 268.5,
  pitch = 15,
  jump = false,
  hold = false,
  focus = 0,
  wantFocus = false,
  aim = null,
  back = null,
  gazing = false; // lagi lihat-lihat langit: kameranya jangan ditarik balik
const canvas = $('layar');
function drawStick() {
  $('stik').style.transform = `translate(${stick.x}px, ${stick.y}px)`;
  $('stik').firstElementChild.style.transform = `translate(${stick.dx}px, ${stick.dy}px)`;
}
canvas.addEventListener('pointerdown', (e) => {
  if (phase !== 'main') return;
  canvas.setPointerCapture(e.pointerId);
  if (scope.on || where === 'stasiun') return void fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const low = e.pointerType !== 'mouse' && e.clientY > H * 0.5;
  if (low && stick.id === null) {
    Object.assign(stick, {
      id: e.pointerId,
      x: clamp(e.clientX, 64, W - 64),
      y: Math.min(e.clientY, H - 64),
      dx: 0,
      dy: 0,
    });
    $('stik').className = 'ada';
    drawStick();
  } else if (look.id === null) Object.assign(look, { id: e.pointerId, x: e.clientX, y: e.clientY });
});
canvas.addEventListener('pointermove', (e) => {
  if (scope.on) return dragLens(e);
  if (where === 'stasiun') return drift(e);
  if (e.pointerId === stick.id) {
    const dx = e.clientX - stick.x,
      dy = e.clientY - stick.y,
      k = Math.min(1, R_STICK / (Math.hypot(dx, dy) || 1));
    stick.dx = dx * k;
    stick.dy = dy * k;
    drawStick();
  } else if (e.pointerId === look.id) {
    const k = (G_fov() / H) * 1.15;
    yaw -= (e.clientX - look.x) * k;
    pitch = clamp(pitch + (e.clientY - look.y) * k, -80, 82);
    Object.assign(look, { x: e.clientX, y: e.clientY, at: performance.now() });
    aim = back = null;
    gazing = true;
  }
});
const release = (e) => {
  fingers.delete(e.pointerId);
  if (e.pointerId === stick.id) {
    Object.assign(stick, { id: null, dx: 0, dy: 0 });
    $('stik').className = '';
  }
  if (e.pointerId === look.id) look.id = null;
};
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', release);
addEventListener('contextmenu', (e) => e.preventDefault());
const press = (el, down, up) => {
  el.addEventListener('pointerdown', (e) => {
    el.setPointerCapture(e.pointerId);
    down();
  });
  if (up) for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, up);
};
press($('lompat'), () => (jump = true));
press(
  $('tugas'),
  () => (hold = true),
  () => (hold = false),
);
$('fokus').addEventListener('click', () => setFocus(!wantFocus));
addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (where === 'stasiun') {
    if (e.code === 'Escape' && phase === 'main') pause();
    keys[e.code] = true;
    return;
  }
  if (e.code === 'Space' && phase === 'main') {
    e.preventDefault();
    jump = true;
  } else if (e.code === 'KeyT' && phase === 'main' && santai) openLens(!scope.on);
  else if (scope.on && e.code === 'Escape') openLens(false);
  else if (e.code === 'KeyF' && phase === 'main' && !scope.on) setFocus(!wantFocus);
  else if (e.code === 'KeyE') hold = true;
  else if (e.code === 'Escape' && phase === 'main') pause();
  keys[e.code] = true;
});
addEventListener('keyup', (e) => {
  if (e.code === 'KeyE') hold = false;
  delete keys[e.code];
});
addEventListener('blur', () => {
  for (const k in keys) delete keys[k];
  hold = false;
});
function letGo() {
  fingers.clear();
  Object.assign(stick, { id: null, dx: 0, dy: 0 });
  look.id = null;
  hold = jump = false;
  $('stik').className = '';
}
// stik jadi laju dan belok. Setengah lingkaran = jalan, mentok = lari
export function steer(dx, dy) {
  const f = -dy / R_STICK,
    l = dx / R_STICK,
    m = Math.hypot(f, l);
  if (m < 0.16) return { go: 0, turn: 0 };
  const turn = Math.abs(l) > 0.2 ? Math.sign(l) * ((Math.abs(l) - 0.2) / 0.8) ** 1.4 * 95 : 0;
  if (f < -0.4) return { go: f, turn: 0 };
  return { go: clamp(Math.hypot(Math.max(f, 0), l * 0.5), 0, 1), turn };
}
function controls() {
  if (scope.on) return { go: 0, turn: 0 };
  const s = steer(stick.dx, stick.dy),
    on = (...c) => c.some((k) => keys[k]);
  if (on('KeyW', 'ArrowUp')) s.go = on('ShiftLeft', 'ShiftRight') ? 1 : 0.5;
  if (on('KeyS', 'ArrowDown')) s.go = -1;
  if (on('KeyA', 'ArrowLeft')) s.turn = -80;
  if (on('KeyD', 'ArrowRight')) s.turn = 80;
  return s;
}
function setFocus(on) {
  wantFocus = on;
  if (on) {
    back = { yaw, pitch };
    const near = Math.hypot(short(G.EARTH_AZ - yaw), G.EARTH_EL - pitch) < 48;
    aim = near ? { yaw: G.EARTH_AZ + 1.1, pitch: G.EARTH_EL - 0.6 } : null;
  } else {
    aim = back;
    back = null;
  }
  $('fokus').setAttribute('aria-pressed', on);
  $('fokus').firstElementChild.textContent = on ? 'Balik' : 'Fokus';
}

// ---------- teleskop ----------
// dua jari: seberapa jauh jadinya dibanding tadi. Satu jari: 1
function pinch(e, f) {
  const all = [...fingers.values()],
    gap = () => Math.hypot(all[0].x - all[1].x, all[0].y - all[1].y),
    was = all.length > 1 ? gap() : 0;
  Object.assign(f, { x: e.clientX, y: e.clientY });
  return was > 20 ? gap() / was : 1;
}
// k: 0 mata biasa, 1 lensanya kebuka penuh. x y: titik yang dibidik. want: posisi penggeser. free: udah pernah digeser sendiri
const scope = { on: false, k: 0, x: 0, y: 0, zoom: V.ZOOM.min, want: 0, free: false },
  fingers = new Map(),
  box = { r: 180, cx: 195, cy: 320 };
function lensBox() {
  const low = H <= 480, // HP miring: tombolnya di kanan, bukan di bawah
    room = low ? 0 : 172;
  box.r = Math.min(W - 12 - (low ? 260 : 0), H - 16 - room) / 2;
  box.cx = low ? (W - 260) / 2 : W / 2;
  box.cy = (H - room) / 2 + (low ? 0 : 8);
}
const perPx = () => (mm / eyeMm / scope.zoom) * G.GLOBE.far; // satu piksel layar itu berapa jari-jari Bumi
function openLens(on) {
  if (on && (S.mode !== 'main' || S.air)) return;
  scope.on = on;
  letGo();
  untip();
  if (on) {
    if (wantFocus) setFocus(false);
    Object.assign(scope, { x: 0, y: 0, zoom: V.ZOOM.min, want: 0, free: false });
    $('zum').value = 0;
    lensInfo(G.sharpness > 1 ? '' : 'Ngambil foto yang lebih tajam...');
    G.loadEarth().then(
      () => lensInfo(''),
      () => lensInfo('Foto detailnya gagal dimuat. Tutup, terus buka lagi.'),
    );
  }
}
const lensInfo = (t) => set('lensa-info', t);
function dragLens(e) {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  const k = perPx() / fingers.size;
  scope.x -= (e.clientX - f.x) * k;
  scope.y += (e.clientY - f.y) * k;
  const by = pinch(e, f);
  if (by !== 1) zoomTo(V.toSlide(scope.zoom * by));
  scope.free = true;
  hold2Earth();
}
function hold2Earth() {
  const l = Math.hypot(scope.x, scope.y),
    k = Math.min(1, 1.04 / (l || 1)); // jangan sampai Bumi-nya hilang dari lensa
  scope.x *= k;
  scope.y *= k;
}
function zoomTo(u) {
  scope.want = clamp(u, 0, 1);
  $('zum').value = scope.want;
}
$('teleskop').addEventListener('click', () => openLens(true));
$('tutup').addEventListener('click', () => openLens(false));
$('zum').addEventListener('input', (e) => (scope.want = +e.target.value));
canvas.addEventListener(
  'wheel',
  (e) => {
    if (phase === 'main' && where === 'stasiun') St.zoom(Math.exp(-e.deltaY * 0.0012));
    if (!scope.on) return;
    e.preventDefault();
    zoomTo(scope.want - e.deltaY * 0.0011);
  },
  { passive: false },
);
function lensTick(dt) {
  const u = scope.k + (scope.on ? 1 : -1) * (calm ? 1 : dt / 0.55);
  scope.k = clamp(u, 0, 1);
  const state = scope.k === 0 ? '' : scope.on && scope.k > 0.4 ? 'buka' : 'gerak';
  if ((document.body.dataset.teleskop || '') !== state)
    state ? (document.body.dataset.teleskop = state) : delete document.body.dataset.teleskop;
  if (!scope.k) return;
  for (const [c, x, y] of [
    ['ArrowLeft', -1, 0],
    ['ArrowRight', 1, 0],
    ['ArrowUp', 0, 1],
    ['ArrowDown', 0, -1],
  ])
    if (keys[c] && scope.on) {
      scope.x += x * perPx() * 260 * dt;
      scope.y += y * perPx() * 260 * dt;
      scope.free = true;
      hold2Earth();
    }
  if (!scope.free) {
    // belum digeser sendiri: makin dekat, makin ngarah ke Jawa
    const j = V.spot(G.GLOBE, ...V.JAWA),
      m = smooth(6, 24, scope.zoom);
    scope.x = j.x * m;
    scope.y = j.y * m;
  }
  const most = V.sharpest(V.under(G.GLOBE, scope.x, scope.y), G.sharpness),
    to = Math.min(V.toZoom(scope.want), most);
  scope.zoom *= (to / scope.zoom) ** (1 - Math.exp(-dt * 9));
  set('kali', `${Math.round(scope.zoom)} kali`);
  // layarnya nutup dulu sampai hitam, baru lensanya kebuka
  const r = scope.k < 0.4 ? (Math.hypot(W, H) / 2) * (1 - scope.k / 0.4) ** 2 : box.r * (1 - (1 - (scope.k - 0.4) / 0.6) ** 3),
    st = $('lensa').style;
  st.setProperty('--r', `${r.toFixed(1)}px`);
  st.setProperty('--cx', `${scope.k < 0.4 ? W / 2 : box.cx}px`);
  st.setProperty('--cy', `${scope.k < 0.4 ? H / 2 : box.cy}px`);
}
const lensView = () =>
  scope.k < 0.4
    ? null
    : {
        x: scope.x,
        y: scope.y,
        fov: (2 * Math.atan((H * mm) / 2 / eyeMm / scope.zoom)) / D,
        cx: box.cx,
        cy: box.cy,
        near: smooth(8, 16, scope.zoom),
      };

// ---------- stasiun ----------
const JAM = {
  siang: 'Jam setengah sepuluh pagi di Jawa.',
  senja: 'Matahari hampir tenggelam di Jawa.',
  malam: 'Jam sembilan malam di Jawa.',
};
let hour = 'siang',
  spot = 'cupola';
const check = (attr, value) => {
  for (const b of document.querySelectorAll(`[data-${attr}]`)) b.setAttribute('aria-checked', b.dataset[attr] === value);
};
function setHour(h) {
  hour = h;
  check('jam', h);
  if (St?.ready()) St.set({ hour });
  if (where === 'stasiun') set('tanggal', JAM[h]);
}
function setSpot(s) {
  spot = s;
  $('pindah').firstElementChild.textContent = s === 'cupola' ? 'Keluar' : 'Masuk';
  St.set({ spot });
}
async function setPlace(p) {
  where = p;
  check('tujuan', p);
  document.body.dataset.tempat = p;
  $('santai').disabled = p === 'stasiun' && !St?.ready();
  if (p === 'bulan') {
    G.wake();
    return setTime(pick);
  }
  if (St?.ready()) return void (St.wake(), setHour(hour));
  set('tanggal', 'Nyiapin Bumi, sekitar 8 MB...');
  try {
    St ??= await import('./stasiun.js');
    await St.load();
    size();
    St.set({ hour, spot });
    if (where !== 'stasiun') return;
    St.wake();
    setHour(hour);
    $('santai').disabled = false;
  } catch {
    if (where === 'stasiun') set('tanggal', 'Gagal dimuat. Cek internetnya, terus pencet Dekat Bumi lagi.');
  }
}
function drift(e) {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  St.look((e.clientX - f.x) / fingers.size, (e.clientY - f.y) / fingers.size);
  St.zoom(pinch(e, f));
}
function orbitTick(dt, paint) {
  if (phase === 'main') {
    for (const [c, x, y] of [
      ['ArrowLeft', 1, 0],
      ['ArrowRight', -1, 0],
      ['ArrowUp', 0, 1],
      ['ArrowDown', 0, -1],
    ])
      if (keys[c]) St.look(x * 420 * dt, y * 420 * dt);
    if (tipUntil && performance.now() > tipUntil) untip();
  }
  St.tick(phase === 'jeda' ? 0 : dt);
  $('helm').style.setProperty('--gelap', 1 - St.now.fade);
  if (paint) St.draw();
}
$('pindah').addEventListener('click', () => setSpot(spot === 'cupola' ? 'luar' : 'cupola'));
for (const b of document.querySelectorAll('[data-tujuan]')) b.addEventListener('click', () => setPlace(b.dataset.tujuan));
for (const b of document.querySelectorAll('[data-jam]')) b.addEventListener('click', () => setHour(b.dataset.jam));

// ---------- kamera ----------
const homeYaw = () => G.EARTH_AZ + 2.95; // Bumi sedikit di kiri tengah
const view = { x: 0, y: EYE, z: 0, yaw: 268.5, pitch: 15, roll: 0, fov: 60, shift: 0 },
  man = newMan(),
  at = { x: 0, y: 0, z: 0 };
const G_fov = () => view.fov;
let still = 0,
  fallRoll = 1;
// jatuh: detik sejak kesandung, terus nilainya
const FALL = {
  high: [1.29, 0.35, 1.6, 0.44, 2, 0.36, 3.9, 0.4, 5.1, 1.2, 6, EYE],
  calm: [0, EYE, 0.6, 0.6, 4.6, 0.6, 6, EYE],
  pitch: [0, 0, 1.2, -52, 1.7, -26, 3.9, -30, 5.1, -34, 6, 0],
  roll: [0, 0, 1.3, 15, 3.9, 11, 5.1, -6, 6, 0],
};

// ---------- layar judul dan hasil: astronotnya dari belakang, ngadep Bumi ----------
let shot = null; // kameranya. null: dihitung lagi
const aimTitle = () => (shot = null);
const boxOf = (sel) => {
  for (const el of document.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (r.width) return [r.left, r.top, r.right, r.bottom];
  }
  return [W * 0.1, H * 0.23, W * 0.6, H * 0.4];
};
function showcase(breath) {
  const panel = phase === 'hasil' ? '#hasil' : '#judul',
    { SPOT } = G,
    foot = R.ground(S.map, SPOT.x, SPOT.z);
  shot ??= frameTitle({
    W,
    H,
    fov: NORMAL,
    text: boxOf(`${panel} .langit`),
    card: boxOf(`${panel} .kartu`),
    earth: { az: G.EARTH_AZ, el: G.EARTH_EL },
    spot: { x: SPOT.x - Math.sin(G.EARTH_AZ * D) * 0.2, y: foot, z: SPOT.z + Math.cos(G.EARTH_AZ * D) * 0.2 },
    floor: (x, z) => R.ground(S.map, x, z),
  });
  yaw = homeYaw();
  pitch = restPitch;
  Object.assign(man, {
    x: SPOT.x,
    y: foot,
    z: SPOT.z,
    yaw: G.EARTH_AZ,
    vx: 0,
    vz: 0,
    mode: 'main',
    air: false,
    duck: 0,
    stow: 0,
  });
  man.knee = phase === 'hasil' && !S.end?.home ? 1 : 0; // nggak sempet pulang: tetap berlutut lihat Bumi
  man.eye = EYE - 0.75 * man.knee;
  man.look = 0;
  man.nod = G.EARTH_EL;
  man.back = 0.06;
  man.inside = phase === 'turun' && (calm || clock > 0.8);
  if (man.inside) {
    Object.assign(view, { x: man.x, y: foot + EYE + breath * 0.004, z: man.z, yaw, pitch, roll: 0, shift: 0 });
    view.fov = NORMAL * (0.9 + 0.1 * smooth(0.8, 1.35, clock));
    return;
  }
  // mulai: kameranya terbang ke belakang helm, makin cepat, sambil ngadep ke helmnya
  const t = phase === 'turun' ? clamp(clock / 0.78, 0, 1) : 0,
    u = t ** 2.3,
    w = smooth(0, 0.62, t),
    to = (a, b, k = u) => a + (b - a) * k;
  view.x = to(shot.x, man.x - Math.sin(yaw * D) * 0.62);
  view.y = to(shot.y, foot + EYE + 0.05);
  view.z = to(shot.z, man.z + Math.cos(yaw * D) * 0.62);
  const hx = man.x - Math.sin(G.EARTH_AZ * D) * 0.1 - view.x,
    hz = man.z + Math.cos(G.EARTH_AZ * D) * 0.1 - view.z,
    hy = foot + 1.7 - view.y;
  view.yaw = shot.yaw + short(R.bearing(hx, hz) - shot.yaw) * w;
  view.pitch = to(shot.pitch, Math.atan2(hy, Math.hypot(hx, hz)) / D, w);
  view.roll = 0;
  view.fov = to(shot.fov, NORMAL);
  view.shift = shot.shift * (1 - w);
}
function camera(dt, now) {
  view.fov = NORMAL + (focusFov() - NORMAL) * focus;
  const breath = calm ? 0 : Math.sin((now / 1000) * 1.45);
  if (phase !== 'main' && phase !== 'jeda' && phase !== 'tamat') return showcase(breath);
  const a = clamp(acc / STEP, 0, 1);
  at.x = prev ? prev.x + (S.x - prev.x) * a : S.x;
  at.z = prev ? prev.z + (S.z - prev.z) * a : S.z;
  at.y = prev ? prev.alt + (S.alt - prev.alt) * a : S.alt;
  const climbing = S.mode === 'naik' && !calm;
  if (climbing) {
    yaw += short(45 - yaw) * (1 - Math.exp(-dt * 6)); // ngadep tangga
    pitch += (-12 - pitch) * (1 - Math.exp(-dt * 5)); // tangannya kelihatan
  }
  const v = follow(man, S, at, yaw, phase === 'jeda' ? 0 : dt, calm ? null : G.LADDER),
    { x, y, z } = man,
    walking = man.go;
  man.inside = true;

  let h = EYE + (walking && !calm ? bob(man.gait, v) : 0) + man.dip * (calm ? 0.2 : 1) - 0.88 * man.duck,
    dp = 0,
    dr = walking && !calm ? Math.sin(man.gait * Math.PI) * 0.45 : 0;
  if (S.mode === 'jatuh') {
    const t = C.fallTime - S.timer;
    if (calm) h = key(t, FALL.calm);
    else {
      h = t < 1.29 ? EYE - 0.81 * t * t : key(t, FALL.high); // jatuhnya pelan, gravitasi Bulan
      dp = key(t, FALL.pitch);
      dr = fallRoll * key(t, FALL.roll);
    }
  }
  man.knee = 0;
  if (phase === 'tamat') {
    // oksigen habis: lutut jatuh, kepala nengok ke Bumi
    const k = calm ? 1 : smooth(0.2, 2.6, clock);
    h = EYE - 0.75 * k;
    man.knee = k;
    yaw += short(G.EARTH_AZ - yaw) * (1 - Math.exp(-dt * 1.6));
    pitch += (G.EARTH_EL - 5 - pitch) * (1 - Math.exp(-dt * 1.6));
    dr *= 1 - k;
  }

  // kepala: lari lihat tanah, berhenti lihat Bumi. Kalau pemain baru aja nengok sendiri, jangan diganggu
  still = v < 0.15 ? still + dt : 0;
  if (v > 0.4) gazing = false;
  if (aim) {
    const k = 1 - Math.exp(-dt * 7);
    yaw += short(aim.yaw - yaw) * k;
    pitch += (aim.pitch - pitch) * k;
    if (Math.hypot(short(aim.yaw - yaw), aim.pitch - pitch) < 0.05) aim = null;
  } else if (phase === 'main' && !wantFocus && look.id === null && now - look.at > 1600 && S.mode === 'main') {
    const T = R.target(S),
      k = 1 - Math.exp(-dt * (v > 0.4 ? 2.6 : 3.2));
    if (T && T.kind === 'ambil' && v < 0.7) {
      // udah di depan batunya: lihat batunya
      const dx = T.crater.spot.x - x,
        dz = T.crater.spot.z - z,
        d = Math.max(0.3, Math.hypot(dx, dz));
      pitch += (-Math.atan((h - 0.1) / d) / D + 5 - pitch) * k;
      yaw += short(R.bearing(dx, dz) - yaw) * k;
    } else pitch += ((v > 0.4 ? -5 - 6 * smooth(0.9, 1.9, v) : still > 0.9 && !gazing ? restPitch : pitch) - pitch) * k;
  }
  focus += ((wantFocus ? 1 : 0) - focus) * (1 - Math.exp(-dt * 6.5));
  if (!wantFocus && focus < 0.001) focus = 0;

  man.eye = h;
  h += breath * 0.004;
  Object.assign(view, { x, y: y + h, z, yaw, pitch: pitch + dp + breath * 0.1 * (1 - focus * 0.8), roll: dr });
  man.nod = clamp(view.pitch, -50, 45);
  man.back = 0.06 + 0.12 * smooth(-30, -66, view.pitch); // nunduk lihat kaki: pinggulnya mundur
}

// ---------- tulisan di layar ----------
const STATUS = { jalan: 'Masih bisa jalan pulang', lari: 'Harus lari pulang', telat: 'Udah lewat batas. Lari!' };
const blinks = (k) => `${k + 1} kedip`;
const metres = (d) => `${Math.round(d)} m`;
const set = (id, text) => {
  if ($(id).textContent !== text) $(id).textContent = text;
};
let tipUntil = 0;
const told = new Set();
function tip(id, text, sec = 4.5) {
  if (told.has(id)) return;
  told.add(id);
  $('petunjuk').textContent = text;
  $('petunjuk').classList.add('ada');
  tipUntil = performance.now() + sec * 1000;
}
const untip = () => {
  tipUntil = 0;
  $('petunjuk').classList.remove('ada');
};
let gaze = null,
  gazeAt = 0;
function hud(now) {
  const d = Math.hypot(S.x, S.z),
    x = (v) => `${clamp(v, 0, 100).toFixed(2)}%`;
  if (!santai) {
    $('isi').style.transform = `scaleX(${S.o2 / 100})`;
    $('kuning').style.left = x(R.needWalk(d));
    $('merah').style.left = x(R.needRun(d));
    set('persen', `${Math.ceil(S.o2)}%`);
  }
  if (tipUntil && now > tipUntil) untip();

  // yang lagi dilihat: suar atau modul
  if (now - gazeAt > 160) {
    gazeAt = now;
    const eye = { x: view.x, y: view.y, z: view.z },
      spots = S.map.craters
        .filter((c) => !S.got.includes(c.id))
        .map((c) => ({
          x: c.spot.x,
          z: c.spot.z,
          up: R.POLE + 0.7,
          text: santai ? 'Suar' : `${blinks(c.id)}, nilai ${c.value}`,
        }));
    if (d > 12) spots.push({ ...R.LANDER, up: 7.2, text: 'Modul' });
    gaze = null;
    let best = 7;
    for (const p of spots) {
      const dist = Math.hypot(p.x - eye.x, p.z - eye.z),
        off = Math.abs(short(R.bearing(p.x - eye.x, p.z - eye.z) - yaw)),
        y = R.ground(S.map, p.x, p.z) + p.up;
      if (off < best && dist > 5 && S.mode === 'main' && focus < 0.3 && R.sees(S.map, eye, { x: p.x, y, z: p.z })) {
        best = off;
        gaze = { ...p, y };
      }
    }
  }
  const t = $('tanda');
  if (gaze) {
    const [px, py, seen] = G.worldPoint(gaze.x, gaze.y, gaze.z);
    set('tanda', `${gaze.text}, ${metres(Math.hypot(gaze.x - S.x, gaze.z - S.z))}`);
    const half = t.offsetWidth / 2 + 8;
    t.style.transform = `translate(${clamp(px, half, W - half)}px, ${Math.max(py - 10, W < H ? 132 : px < 350 ? 118 : 28)}px) translate(-50%, -100%)`;
    t.classList.toggle('ada', seen);
  } else t.classList.remove('ada');

  // berhenti sebentar: radio ngasih arah pakai Bumi. Pas santai radionya diem, biar langitnya kosong
  if (!santai && still > 1.1 && S.mode === 'main' && !R.target(S)) {
    const left = S.map.craters
        .filter((c) => !S.got.includes(c.id))
        .sort((a, b) => R.where(S, a.spot).dist - R.where(S, b.spot).dist),
      lines = [];
    if (left.length && S.zone === 'jalan') {
      const w = R.where(S, left[0].spot);
      lines.push(`Suar ${blinks(left[0].id)}: ${w.text}, ${metres(w.dist)}`);
    }
    if (d > 6) lines.push(`Modul: ${R.where(S, { x: 0, z: 0 }).text}, ${metres(d)}`);
    set('radio', lines.join('\n'));
  } else set('radio', '');

  // tombol tugas
  const T = R.target(S),
    b = $('tugas');
  if (T && !(T.kind === 'naik' && Math.hypot(S.vx, S.vz) > 0.5)) {
    const label = T.kind === 'ambil' ? 'Ambil' : 'Naik';
    if (b.hidden || b.dataset.kind !== T.kind) {
      b.dataset.kind = T.kind;
      b.lastElementChild.innerHTML = `${label}<small>tahan</small>`;
      b.hidden = false;
    }
    $('cincin').style.strokeDashoffset = 289 * (1 - S.take);
  } else if (!b.hidden) {
    b.hidden = true;
    hold = false;
  }

  // Bulan dari rumah, buat pembanding pas Fokus
  const [mx, my, there] = G.skyPoint('bulan'),
    p = $('pembanding'),
    r = (H * Math.tan((G.MOON_DEG * D) / 2)) / Math.tan((view.fov * D) / 2) / 2;
  p.classList.toggle('ada', there && focus > 0.85);
  if (focus > 0.5) p.style.transform = `translate(${mx}px, ${my + r + 8}px) translateX(-50%)`;

  // petunjuk, masing-masing sekali
  const v = Math.hypot(S.vx, S.vz);
  if (S.t > 6 && !S.ran && S.far > 5)
    tip(
      'lari',
      (touchy ? 'Dorong mentok buat lari.' : 'Tambah Shift buat lari.') + (santai ? '' : ' Lebih irit, asal nggak jatuh.'),
    );
  if (santai && !tipUntil && scope.k === 1) tip('teleskop', 'Geser buat ngarahin. Tarik penggeser di bawah buat deketin.', 5);
  else if (santai && !tipUntil && !scope.k) {
    if (G.inShade()) tip('bayangan', 'Kamu di bayangan modul. Nengok ke atas, tunggu sebentar.', 6);
    else if (S.t > 14)
      tip(
        'langit-' + pick,
        pick === 'malam'
          ? 'Nengok ke atas, jauh dari Bumi. Tunggu matamu biasa gelap.'
          : 'Mau lihat bintang? Masuk ke bayangan modul.',
        6,
      );
  }
  if (v > 1.5 && !told.has('batu')) {
    const fx = S.vx / v,
      fz = S.vz / v,
      o = R.rocksNear(S.map, S.x + fx * 4, S.z + fz * 4, 3.4).find((q) => {
        const f = (q.x - S.x) * fx + (q.z - S.z) * fz;
        return f > 2 && Math.abs((q.x - S.x) * -fz + (q.z - S.z) * fx) < 1;
      });
    if (o) tip('batu', 'Awas batu. Belok, atau lompatin.', 3);
  }
  if (S.edge) {
    told.delete('batas');
    tip('batas', 'Kejauhan. Radio nggak nyampe ke sana.', 1.5);
  }
}

// ---------- kejadian ----------
function react() {
  for (const e of S.events) {
    if (e.type === 'mendarat') {
      navigator.vibrate?.(12);
    } else if (e.type === 'jatuh') {
      fallRoll = Math.random() < 0.5 ? -1 : 1;
      if (wantFocus) setFocus(false);
      aim = null;
      navigator.vibrate?.(60);
    } else if (e.type === 'ambil') {
      G.grab(e.crater.id);
      showLoot();
      if (santai) tip('batu' + S.got.length, S.got.length < 3 ? 'Dapet batu Bulan.' : 'Tiga batunya udah kamu ambil semua.', 3);
      navigator.vibrate?.(25);
    } else if (e.type === 'tanda') {
      document.body.dataset.tanda = e.to;
      set('status', STATUS[e.to]);
      const s = $('status');
      s.classList.remove('baru');
      void s.offsetWidth;
      if (e.to !== 'jalan') s.classList.add('baru');
    } else if (e.type === 'naik') document.body.classList.add('naik');
    else if (e.type === 'habis') {
      letGo();
      untip();
      wantFocus = false;
      setPhase('tamat');
    } else if (e.type === 'pulang') santai ? title() : result();
  }
  S.events.length = 0;
}
const showLoot = () => {
  const n = S.got.reduce((a, id) => a + C.craters[id].value, 0);
  set('nilai', n ? `Nilai ${n}` : '');
};

// ---------- mulai dan selesai ----------
const BEST = 'walkback.terbaik.v1';
const best = {
  get: () => {
    try {
      return +localStorage.getItem(BEST) || 0;
    } catch {
      return 0;
    }
  },
  set: (n) => {
    try {
      localStorage.setItem(BEST, n);
    } catch {
      /* mode privat: ya udah, nggak kesimpen */
    }
  },
};
const CAUSE = {
  jatuh: (e) => `Kamu jatuh ${e.falls} kali. Itu ngabisin ${Math.round(e.cost.jatuh)}% oksigen.`,
  telat: () => 'Kamu masih maju padahal tanda pulangnya udah lewat.',
  pelan: () => 'Kamu kebanyakan jalan pelan. Di Bulan, lari lebih irit.',
  diem: () => 'Kamu kebanyakan diem. Oksigen jalan terus.',
  lompat: () => 'Kamu kebanyakan lompat. Tiap lompat makan oksigen.',
};
function newMap(n) {
  seed = n;
  S = R.newRound(R.makeMap(seed), santai);
  Object.assign(S, G.SPOT);
  S.alt = R.ground(S.map, S.x, S.z);
  G.load(S.map);
  Object.assign(man, newMan(), { x: S.x, y: S.alt, z: S.z, sx: S.x, sz: S.z });
  aimTitle();
  prev = null;
  acc = still = focus = 0;
  wantFocus = gazing = false;
  aim = back = null;
  Object.assign(scope, { on: false, k: 0 });
  letGo();
  untip();
  document.body.dataset.tanda = 'jalan';
  document.body.classList.remove('naik');
  set('status', STATUS.jalan);
  set('radio', '');
  $('status').classList.remove('baru');
  $('tugas').hidden = true;
  $('tanda').classList.remove('ada');
  $('pembanding').classList.remove('ada');
  $('fokus').setAttribute('aria-pressed', false);
  $('fokus').firstElementChild.textContent = 'Fokus';
  $('helm').style.setProperty('--gelap', 0);
  showLoot();
}
function brief() {
  $('suar').innerHTML = S.map.craters
    .map((c) => {
      const w = R.where({ x: 0, z: 0 }, c.spot);
      return `<li data-k="${c.id}"><span aria-label="${blinks(c.id)}">${'<i></i>'.repeat(c.id + 1)}</span><span>${metres(w.dist)}, ${w.text}</span><b>${c.value} poin</b></li>`;
    })
    .join('');
}
const ABOUT = {
  malam: 'Yang nerangin tanah cuma cahaya Bumi. Bintangnya kelihatan.',
  siang: 'Langitnya tetap hitam. Bintangnya ada, tapi kalah silau.',
};
function setTime(name) {
  G.setTime(name);
  set('tanggal', ABOUT[name]);
  check('waktu', name);
  size();
}
function setMode(on) {
  santai = S.santai = on;
  document.body.dataset.mode = on ? 'santai' : 'oksigen';
  setTime(on ? pick : 'siang'); // tantangannya selalu siang, biar batunya kelihatan
}
function title() {
  $('helm').style.setProperty('--gelap', 0);
  if (where === 'bulan') {
    newMap(fresh());
    brief();
    setMode(true);
  }
  setPhase('judul');
  aimTitle();
}
function pause() {
  Object.assign(scope, { on: false, k: 0 });
  letGo();
  setPhase('jeda');
}
function start() {
  if (where === 'bulan') return setPhase('turun');
  setPhase('main');
  tip('nengok', touchy ? 'Geser buat nengok. Cubit buat deketin.' : 'Geser mouse buat nengok. Gulir buat deketin.', 5);
}
function begin() {
  setPhase('main');
  look.at = performance.now() - 1600;
  if (!told.has('stik')) {
    told.add('stik');
    if (touchy) {
      Object.assign(stick, { x: W * 0.36, y: H - 118, dx: 0, dy: 0 });
      drawStick();
      $('stik').firstElementChild.style.transform = '';
      $('stik').className = 'ada contoh';
      tip('mulai', 'Tahan di sini, dorong ke atas buat jalan', 12);
    } else tip('mulai', 'W jalan, Shift lari, A dan D belok, spasi lompat, tahan E buat ambil', 9);
  }
}
function result() {
  const e = S.end,
    was = best.get(),
    record = e.score > was;
  if (record) best.set(e.score);
  letGo();
  untip();
  focus = 0;
  set('akhir', e.home ? (e.got.length ? 'Pulang.' : 'Pulang, tangan kosong.') : 'Nggak sempet pulang.');
  set(
    'sebab',
    e.home
      ? record
        ? was
          ? `Rekor baru. Sebelumnya ${was}.`
          : 'Batu pertama kamu dari Bulan.'
        : e.o2 > 30 && e.got.length < 3
          ? `Oksigenmu masih ${Math.round(e.o2)}%. Berani lebih jauh?`
          : e.o2 < 8
            ? 'Mepet banget.'
            : ''
      : CAUSE[e.cause](e) + (e.loot ? ` Batu senilai ${e.loot} ketinggalan.` : ''),
  );
  $('sebab').hidden = !$('sebab').textContent;
  const row = (k, v, c = '') => `<div class="${c}"><dt>${k}</dt><dd>${v}</dd></div>`;
  $('rincian').innerHTML =
    row('Nilai', e.score, 'utama') +
    row('Terbaik', Math.max(was, e.score)) +
    (e.home ? row('Sisa oksigen', `${Math.round(e.o2)}%`) : '') +
    row('Paling jauh', metres(e.far)) +
    row('Jatuh', e.falls ? `${e.falls} kali` : 'nggak pernah');
  setPhase('hasil');
  aimTitle();
}
// tombol cuma jalan kalau pencetannya mulai di tombol itu, dan nggak langsung pas panelnya baru muncul
const tap = (id, fn, wait = 0.6) => {
  let armed = false;
  $(id).addEventListener('pointerdown', () => (armed = clock > wait));
  $(id).addEventListener('click', (e) => {
    if (e.detail === 0 ? clock > wait : armed) fn();
    armed = false;
  });
};
tap('santai', start, 0.2);
tap('tantangan', () => setMode(false), 0.2);
tap('balik', () => setMode(true), 0.2);
tap('mulai', start, 0.2);
tap('menu', pause, 0.2);
tap('keluar', title, 0.2);
tap('awal', title);
for (const b of document.querySelectorAll('[data-waktu]')) b.addEventListener('click', () => setTime((pick = b.dataset.waktu)));
tap('lagi', () => {
  newMap(fresh());
  brief();
  start();
});
tap('lanjut', () => setPhase('main'), 0.1);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && phase === 'main') pause();
});
const fresh = () => Math.floor(Math.random() * 1e9) + 1;

// ---------- satu gambar ----------
function tick(dt, now, paint = true) {
  clock += dt;
  if (where === 'stasiun' && St?.ready()) return orbitTick(dt, paint);
  if (phase === 'turun' && clock > (calm ? 0.05 : 1.35)) begin();
  if (phase === 'main') {
    const c = controls();
    if (c.go || c.turn) {
      if (wantFocus && c.go) setFocus(false);
      if ($('stik').classList.contains('contoh')) $('stik').className = stick.id === null ? '' : 'ada';
      if (
        Math.hypot(S.x - G.SPOT.x, S.z - G.SPOT.z) > 1.5 &&
        told.has('mulai') &&
        $('petunjuk').textContent.startsWith('Tahan di sini')
      )
        untip();
    }
    if (S.mode === 'main') yaw += c.turn * dt;
    acc += dt;
    while (acc >= STEP && phase === 'main') {
      prev = { x: S.x, z: S.z, alt: S.alt };
      R.step(S, { yaw, go: c.go, jump, hold }, STEP);
      jump = false;
      acc -= STEP;
      if (S.events.length) react();
    }
  }
  if (phase === 'tamat') {
    $('helm').style.setProperty('--gelap', smooth(2.2, 4.2, clock));
    if (clock > 4.4) result();
  } else if (phase === 'main')
    $('helm').style.setProperty('--gelap', S.mode === 'naik' ? smooth(0.45, 0.88, 1 - S.timer / C.climbTime) : 0);
  else if (phase === 'turun')
    $('helm').style.setProperty('--gelap', calm ? 0 : clock < 0.8 ? smooth(0.52, 0.76, clock) : 1 - smooth(0.86, 1.3, clock));
  else if (phase === 'hasil') $('helm').style.setProperty('--gelap', 1 - smooth(0, 1.1, clock));
  camera(dt, now);
  G.place(view, man, dt, now);
  lensTick(dt);
  if (phase === 'main') hud(now);
  if (phase === 'judul')
    for (const li of $('suar').children) li.firstElementChild.style.opacity = 0.3 + 0.7 * G.blink(+li.dataset.k, now);
  if (paint) G.draw(focus, lensView());
}

newMap(+new URLSearchParams(location.search).get('peta') || fresh());
brief();
setMode(true);
setPhase('judul');
addEventListener('resize', size);
document.body.classList.add('siap');

let last = performance.now(),
  slow = 0,
  frames = 0;
function loop(now) {
  const gap = now - last;
  last = now;
  if (++frames > 20) {
    slow = Math.max(0, slow + (gap > 30 ? 1 : -0.5)); // HP pelan: turunin ketajaman, jangan patah-patah
    if (slow > 24 && where === 'stasiun') {
      St.sharpen(0.8);
      slow = 0;
    } else if (slow > 24 && sharp > 1) {
      sharp = Math.max(1, sharp - 0.6);
      slow = 0;
      size();
    }
  }
  tick(Math.min(gap / 1000, 0.1), now);
  requestAnimationFrame(loop);
}
if (window.__uji)
  window.__uji({
    R,
    G,
    tick,
    S: () => S,
    lens: (o) => (o && Object.assign(scope, o), { ...scope, ...box, perPx: perPx(), sharpness: G.sharpness }),
    openLens,
    place: setPlace,
    St: () => St,
    info: () => ({ phase, yaw, pitch, focus, fov: view.fov, normal: NORMAL, mm, eyeMm, sharp, view: { ...view } }),
    load: (n) => (newMap(n), brief(), setPhase('judul')),
    mode: setMode,
    time: (w) => setTime((pick = w)),
    man,
    put: (o) => (Object.assign(S, o), (prev = null)),
    look: (o) => {
      if ('yaw' in o) yaw = o.yaw;
      if ('pitch' in o) pitch = o.pitch;
      if ('focus' in o) wantFocus = !!(focus = o.focus);
      look.at = o.free ? -9e9 : 9e15;
      aim = null;
    },
    go: () => {
      begin();
      untip();
      $('stik').className = '';
    },
  });
else requestAnimationFrame(loop);
// modelnya dimuat habis gambar pertama. Kalau gagal, mainnya tetap jalan
requestAnimationFrame(() => setTimeout(() => G.astronaut.load(G.wake), 0));
document.fonts?.ready.then(aimTitle); // hurufnya ganti, kotak tulisannya ikut berubah
