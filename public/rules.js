// Aturan main Walkback. Nggak ada gambar di sini, jadi bisa dites tanpa browser.
// Satuan meter, detik, derajat. x ke timur, z ke selatan, y ke atas. Arah kayak kompas: 0 utara, 90 timur, 270 barat.
export const CFG = {
  g: 1.62,
  walk: 1,
  run: 2,
  back: 0.5,
  grip: 1, // sepatu cuma sanggup ngerem 1 m/detik tiap detik
  idle: 0.34, // % oksigen per detik
  perMeter: 0.17, // tambahan % per meter
  jump: 1.17, // m/detik ke atas: lompatan John Young, naik 0,42 m, melayang 1,45 detik
  jumpCost: 1.5,
  jumpRest: 0.35,
  trip: 1.25, // lebih cepat dari ini, nyenggol batu = jatuh
  tripRock: 0.18, // jari-jari batu paling kecil yang bisa bikin jatuh, kira-kira segede helm
  slip: 0.404, // kemiringan 22 derajat
  fallTime: 6,
  fallCost: 6,
  takeTime: 3,
  reach: 1.9,
  ladder: 1.9,
  climbTime: 2.5,
  climbCost: 3.5,
  detour: 1.1, // jalan pulang nggak pernah lurus
  spare: 4, // buat ngerem dan muter balik
  craters: [
    { name: 'dekat', d: 58, r: 5, value: 2 },
    { name: 'tengah', d: 92, r: 9, value: 4 },
    { name: 'jauh', d: 130, r: 13, value: 7 },
  ],
  rocks: 0.01, // batu per meter persegi di dataran
  rimRocks: 0.05, // dan di sekitar kawah
};
export const EARTH_AZ = 265.6;
export const LANDER = { x: 2.6, z: -2.6 }; // tangganya di (0, 0), ngadep barat daya
export const AREA = { x0: -166.4, z0: -128, cell: 0.4, nx: 513, nz: 641 };
const EDGE = 5;

const D = Math.PI / 180;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const short = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
export const bearing = (dx, dz) => (Math.atan2(dx, -dz) / D + 360) % 360;

// ---------- acak yang bisa diulang ----------
export function rng(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash(x, z, s) {
  let n = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ Math.imul(s, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  n ^= n >>> 16;
  return (n >>> 0) / 4294967296;
}
export function noise(x, z, s) {
  const i = Math.floor(x),
    j = Math.floor(z),
    u = x - i,
    v = z - j,
    a = u * u * (3 - 2 * u),
    b = v * v * (3 - 2 * v);
  const p = hash(i, j, s),
    q = hash(i + 1, j, s),
    r = hash(i, j + 1, s),
    t = hash(i + 1, j + 1, s);
  return p + (q - p) * a + (r - p) * b + (p - q - r + t) * a * b;
}
export function fbm(x, z, s, octaves = 4) {
  let v = 0,
    a = 0.5;
  for (let i = 0; i < octaves; i++) {
    v += a * (noise(x, z, s + i) - 0.5);
    x *= 2.03;
    z *= 2.03;
    a *= 0.5;
  }
  return v;
}

// ---------- medan ----------
// Gelombang tanah. Cukup tinggi buat nutupin modul dari jauh, dan rata di sekitar modul.
export function plain(x, z, salt) {
  const d = Math.hypot(x - LANDER.x, z - LANDER.z);
  let h =
    (5 * (noise(x / 62, z / 62, salt) - 0.5) +
      1.4 * (noise(x / 24, z / 24, salt + 1) - 0.5) +
      0.35 * (noise(x / 8, z / 8, salt + 2) - 0.5)) *
    smooth(7, 32, d);
  if (d > 180) {
    h += fbm(x / 420, z / 420, 15) * 14 * smooth(180, 700, d);
    h += smooth(900, 2600, d) * (fbm(x / 1000 + 4, z / 1000, 21, 5) + 0.16) * 120;
  }
  return h - (x * x + z * z) / 3474800; // lengkung Bulan, jari-jari 1.737,4 km
}
const SMALL = [
  [1.1, 0.4],
  [2.6, 0.34],
  [6, 0.3],
  [14, 0.26],
];
function stamp(h, cx, cz, r, deep, rim) {
  const { x0, z0, cell, nx, nz } = AREA,
    R = r * 2.2;
  const i0 = Math.max(0, Math.ceil((cx - R - x0) / cell)),
    i1 = Math.min(nx - 1, Math.floor((cx + R - x0) / cell));
  const j0 = Math.max(0, Math.ceil((cz - R - z0) / cell)),
    j1 = Math.min(nz - 1, Math.floor((cz + R - z0) / cell));
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      const t = Math.hypot(x0 + i * cell - cx, z0 + j * cell - cz) / r;
      if (t > 2.2) continue;
      const w = (t - 1) / 0.27;
      h[j * nx + i] += deep * (rim * Math.exp(-w * w) - (t < 1 ? (1 - t * t) ** 1.25 : 0));
    }
}
function relief(salt, craters) {
  const { x0, z0, cell, nx, nz } = AREA,
    h = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) h[j * nx + i] = plain(x0 + i * cell, z0 + j * cell, salt);
  SMALL.forEach(([size, chance], o) => {
    const c = size * 2.1;
    for (let j = Math.floor(z0 / c); j <= (z0 + nz * cell) / c; j++)
      for (let i = Math.floor(x0 / c); i <= (x0 + nx * cell) / c; i++) {
        if (hash(i, j, salt + 40 + o) > chance) continue;
        const x = (i + hash(i, j, salt + 50 + o)) * c,
          z = (j + hash(i, j, salt + 60 + o)) * c,
          r = size * (0.28 + 0.4 * hash(i, j, salt + 70 + o) ** 1.6);
        if (Math.hypot(x, z) < r * 2.2 + 2 || Math.hypot(x - LANDER.x, z - LANDER.z) < r * 2.2 + 5) continue;
        if (craters.some((k) => Math.hypot(x - k.spot.x, z - k.spot.z) < r * 1.3 + 1.5)) continue;
        stamp(h, x, z, r, r * 0.27 * (0.16 + 0.84 * hash(i, j, salt + 80 + o) ** 4), 0.3); // kebanyakan udah landai, yang curam jarang
      }
  });
  for (const k of craters) stamp(h, k.x, k.z, k.r, k.r * 0.2, 0.32);
  return h;
}
export function ground(map, x, z) {
  const { x0, z0, cell, nx, nz } = AREA,
    u = (x - x0) / cell,
    v = (z - z0) / cell;
  if (u < 0 || v < 0 || u >= nx - 1 || v >= nz - 1) return plain(x, z, map.salt);
  const i = Math.floor(u),
    j = Math.floor(v),
    a = u - i,
    b = v - j,
    k = j * nx + i,
    h = map.h;
  return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + nx] * (1 - a) + h[k + nx + 1] * a) * b;
}
// kemiringan yang kerasa di kaki: lubang kecil nggak dihitung
export function slope(map, x, z) {
  const e = 0.8;
  return {
    x: (ground(map, x + e, z) - ground(map, x - e, z)) / (2 * e),
    z: (ground(map, x, z + e) - ground(map, x, z - e)) / (2 * e),
  };
}
export function sees(map, a, b) {
  const L = Math.hypot(b.x - a.x, b.z - a.z),
    n = Math.ceil(L);
  for (let i = 1; i < n; i++) {
    const u = i / n;
    if (ground(map, a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u) > a.y + (b.y - a.y) * u) return false;
  }
  return true;
}

// ---------- peta: beda tiap ronde ----------
export const POLE = 3.2; // tinggi tiang suar
const GRID = 4;
const cellOf = (x, z) => Math.floor(x / GRID) + ',' + Math.floor(z / GRID);
export function makeMap(seed, C = CFG) {
  const r = rng(seed),
    slot = [-1, 0, 1];
  for (let i = 2; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [slot[i], slot[j]] = [slot[j], slot[i]];
  }
  const craters = C.craters.map((c, i) => {
    const az = 270 + slot[i] * 28 + (r() - 0.5) * 16,
      d = c.d * (0.93 + 0.14 * r()),
      size = c.r * (0.88 + 0.24 * r());
    const x = Math.sin(az * D) * d,
      z = -Math.cos(az * D) * d,
      u = 1 - (size * 1.12) / d; // tiangnya di bibir kawah yang paling dekat ke modul
    return { ...c, id: i, x, z, r: size, spot: { x: x * u, z: z * u } };
  });
  const map = { seed, craters, rocks: [], grid: new Map(), salt: 0, h: null };
  // pilih gelombang tanah yang bikin suar terdekat kelihatan dari tangga, biar pemain baru punya tujuan
  const eye = { x: 0, y: 0, z: 0 },
    near = craters[0].spot;
  for (let k = 0; k < 24; k++) {
    map.salt = 1000 + (Math.abs(seed) % 100000) * 97 + k * 13;
    eye.y = plain(0, 0, map.salt) + 1.7;
    const top = { ...near, y: plain(near.x, near.z, map.salt) + POLE };
    let ok = true;
    for (let i = 1; i < 40 && ok; i++) {
      const u = i / 40;
      ok = plain(near.x * u, near.z * u, map.salt) < eye.y + (top.y - eye.y) * u - 0.4;
    }
    if (ok) break;
  }
  map.h = relief(map.salt, craters);

  const x1 = AREA.x0 + (AREA.nx - 1) * AREA.cell,
    z1 = AREA.z0 + (AREA.nz - 1) * AREA.cell;
  const add = (x, z, size) => {
    if (Math.hypot(x, z) < 6 + size || Math.hypot(x - LANDER.x, z - LANDER.z) < 6 + size) return;
    if (craters.some((k) => Math.hypot(x - k.spot.x, z - k.spot.z) < 2 + size)) return;
    const rock = { id: map.rocks.length, x, z, r: size },
      key = cellOf(x, z);
    map.rocks.push(rock);
    if (!map.grid.has(key)) map.grid.set(key, []);
    map.grid.get(key).push(rock);
  };
  const n = Math.round((x1 - AREA.x0) * (z1 - AREA.z0) * C.rocks);
  for (let i = 0; i < n; i++) add(AREA.x0 + (x1 - AREA.x0) * r(), AREA.z0 + (z1 - AREA.z0) * r(), C.tripRock + 0.3 * r() ** 2.2);
  for (const k of craters) {
    const m = Math.round(Math.PI * (k.r * 2.4) ** 2 * C.rimRocks);
    for (let i = 0; i < m; i++) {
      const a = r() * Math.PI * 2,
        d = k.r * (0.7 + 1.7 * Math.sqrt(r()));
      add(k.x + Math.cos(a) * d, k.z + Math.sin(a) * d, C.tripRock + (0.2 + 0.05 * k.r) * r() ** 3);
    }
  }
  return map;
}
export function rocksNear(map, x, z, R) {
  const out = [],
    q = Math.ceil(R / GRID),
    i = Math.floor(x / GRID),
    j = Math.floor(z / GRID);
  for (let a = i - q; a <= i + q; a++)
    for (let b = j - q; b <= j + q; b++)
      for (const o of map.grid.get(a + ',' + b) || []) if (Math.hypot(o.x - x, o.z - z) < R + o.r) out.push(o);
  return out;
}

// ---------- tanda pulang ----------
export const burn = (v, C = CFG) => C.idle + C.perMeter * v;
// kuning: masih cukup buat pulang jalan kaki
export const needWalk = (d, C = CFG) => ((d * C.detour) / C.walk) * burn(C.walk, C) + C.climbCost + C.spare;
// merah: cukup kalau lari dan nggak jatuh
export const needRun = (d, C = CFG) =>
  Math.min(needWalk(d, C), ((d * C.detour) / C.run + 2) * burn(C.run, C) + C.climbCost + C.spare);
export const zone = (S, C = CFG) => {
  const d = Math.hypot(S.x, S.z);
  return S.o2 >= needWalk(d, C) ? 'jalan' : S.o2 >= needRun(d, C) ? 'lari' : 'telat';
};

// ---------- satu ronde ----------
// santai: jalan-jalan doang, oksigennya nggak pernah habis
export const newRound = (map, santai = false) => ({
  map,
  santai,
  x: 0,
  z: 0,
  vx: 0,
  vz: 0,
  alt: ground(map, 0, 0),
  vy: 0,
  air: false,
  rest: 0,
  yaw: 270,
  o2: 100,
  t: 0,
  mode: 'main', // main, jatuh, naik
  timer: 0,
  take: 0,
  got: [],
  falls: 0,
  jumps: 0,
  far: 0,
  ran: false,
  waste: { diem: 0, pelan: 0, telat: 0 },
  events: [], // dibaca sama gambar dan suara, terus dikosongin
  end: null,
});
export function target(S, C = CFG) {
  if (S.end || S.mode !== 'main' || S.air) return null;
  const k = S.map.craters.find((c) => !S.got.includes(c.id) && Math.hypot(c.spot.x - S.x, c.spot.z - S.z) < C.reach);
  if (k) return { kind: 'ambil', crater: k, time: C.takeTime };
  if (S.far > 8 && Math.hypot(S.x, S.z) < C.ladder) return { kind: 'naik', time: 0.6 };
  return null;
}
function fall(S, C, why) {
  S.mode = 'jatuh';
  S.timer = C.fallTime;
  S.o2 -= C.fallCost;
  S.falls++;
  S.air = false;
  S.take = 0;
  S.events.push({ type: 'jatuh', why });
}
// I: yaw (derajat), go (-1 mundur, 0 diem, 0,5 jalan, 1 lari), jump (baru dipencet), hold (tombol tugas ditahan)
export function step(S, I, dt, C = CFG) {
  if (S.end) return;
  const map = S.map;
  S.t += dt;
  S.yaw = I.yaw;
  S.rest = Math.max(0, S.rest - dt);
  const before = Math.hypot(S.x, S.z);
  let v = Math.hypot(S.vx, S.vz);

  if (S.mode === 'jatuh') {
    S.timer -= dt;
    const k = Math.max(0, 1 - (dt * 1.1) / Math.max(v, 0.01)); // nyeret dikit di debu
    S.vx *= k;
    S.vz *= k;
    if (S.timer <= 0) {
      S.mode = 'main';
      S.vx = S.vz = 0;
      S.events.push({ type: 'bangun' });
    }
  } else if (S.mode === 'naik') {
    S.vx = S.vz = 0;
    S.timer -= dt;
    S.o2 -= (C.climbCost / C.climbTime - C.idle) * dt;
  } else if (!S.air) {
    const go = clamp(I.go, -1, 1),
      fx = Math.sin(I.yaw * D),
      fz = -Math.cos(I.yaw * D);
    let want = go < 0 ? go * C.back : go <= 0.5 ? go * 2 * C.walk : C.walk + (go - 0.5) * 2 * (C.run - C.walk);
    const g = slope(map, S.x, S.z),
      up = (g.x * fx + g.z * fz) * Math.sign(want || 1);
    if (up > 0) want /= 1 + 2.2 * up; // nanjak lebih pelan
    let ax = fx * want - S.vx,
      az = fz * want - S.vz;
    const a = Math.hypot(ax, az),
      lim = C.grip * dt;
    if (a > lim) {
      ax *= lim / a;
      az *= lim / a;
    }
    S.vx += ax;
    S.vz += az;
    v = Math.hypot(S.vx, S.vz);
    if (v > 1.4) S.ran = true;
    if (v > C.trip && -(g.x * S.vx + g.z * S.vz) / v > C.slip)
      fall(S, C, 'miring'); // lari di turunan curam
    else if (I.jump && S.rest <= 0) {
      S.air = true;
      S.vy = C.jump;
      S.o2 -= C.jumpCost;
      S.jumps++;
      S.take = 0;
      S.events.push({ type: 'lompat' });
    }
  }

  S.x += S.vx * dt;
  S.z += S.vz * dt;
  const x1 = AREA.x0 + (AREA.nx - 1) * AREA.cell - EDGE,
    z1 = AREA.z0 + (AREA.nz - 1) * AREA.cell - EDGE;
  S.edge = S.x < AREA.x0 + EDGE || S.x > x1 || S.z < AREA.z0 + EDGE || S.z > z1;
  S.x = clamp(S.x, AREA.x0 + EDGE, x1);
  S.z = clamp(S.z, AREA.z0 + EDGE, z1);
  const dl = Math.hypot(S.x - LANDER.x, S.z - LANDER.z); // badan modul
  if (dl < 2.6) {
    S.x = LANDER.x + ((S.x - LANDER.x) / (dl || 1)) * 2.6;
    S.z = LANDER.z + ((S.z - LANDER.z) / (dl || 1)) * 2.6;
  }

  const floor = ground(map, S.x, S.z);
  if (S.air) {
    S.vy -= C.g * dt;
    S.alt += S.vy * dt;
    if (S.alt <= floor && S.vy < 0) {
      S.air = false;
      S.rest = C.jumpRest;
      S.events.push({ type: 'mendarat', v: -S.vy });
    }
  }
  if (!S.air) S.alt = floor;

  if (S.mode === 'main') {
    v = Math.hypot(S.vx, S.vz);
    for (const o of rocksNear(map, S.x, S.z, 0.14)) {
      const dx = S.x - o.x,
        dz = S.z - o.z,
        d = Math.hypot(dx, dz) || 0.01;
      if (S.alt > ground(map, o.x, o.z) + o.r * 0.8) continue; // kelewatan di atasnya
      const nx = dx / d,
        nz = dz / d,
        hit = -(S.vx * nx + S.vz * nz);
      if (v > C.trip || S.air) {
        // kesandung: badan kelempar lewat samping batunya, bukan nindih batunya
        const fx = S.vx / (v || 1),
          fz = S.vz / (v || 1),
          side = dx * -fz + dz * fx >= 0 ? 1 : -1;
        S.x = o.x - fz * side * (o.r + 0.5);
        S.z = o.z + fx * side * (o.r + 0.5);
        S.vx *= 0.75;
        S.vz *= 0.75;
        fall(S, C, 'batu');
        break;
      }
      S.x = o.x + nx * (o.r + 0.145);
      S.z = o.z + nz * (o.r + 0.145);
      if (hit > 0) {
        // pelan: nggak jatuh, badannya kegeser ke samping batu
        const side = S.vx * -nz + S.vz * nx >= 0 ? 1 : -1;
        S.vx += nx * hit - nz * side * hit * 0.8;
        S.vz += nz * hit + nx * side * hit * 0.8;
        const k = Math.min(1, v / Math.hypot(S.vx, S.vz)); // geserannya nggak boleh nambah laju, nanti orang jalan kaki ikut kesandung
        S.vx *= k;
        S.vz *= k;
      }
    }
    if (!S.air) S.alt = ground(map, S.x, S.z);
  }

  const T = target(S, C);
  if (T && I.hold && Math.hypot(S.vx, S.vz) < 0.5) {
    S.take += dt / T.time;
    if (S.take >= 1) {
      S.take = 0;
      if (T.kind === 'ambil') {
        S.got.push(T.crater.id);
        S.events.push({ type: 'ambil', crater: T.crater });
      } else {
        S.mode = 'naik';
        S.timer = C.climbTime;
        S.events.push({ type: 'naik' });
      }
    }
  } else S.take = Math.max(0, S.take - dt * 2);

  v = Math.hypot(S.vx, S.vz);
  const d = Math.hypot(S.x, S.z),
    was = S.zone || 'jalan';
  S.o2 = S.santai ? 100 : S.o2 - burn(v, C) * dt;
  S.far = Math.max(S.far, d);
  S.zone = S.santai ? 'jalan' : zone(S, C);
  if (S.zone !== was) S.events.push({ type: 'tanda', from: was, to: S.zone });
  if (S.mode === 'main') {
    if (v < 0.2 && !(T && I.hold)) S.waste.diem += C.idle * dt;
    else if (v > 0.2 && v < 1.3) S.waste.pelan += (burn(v, C) / v - burn(C.run, C) / C.run) * v * dt;
    if (S.zone !== 'jalan' && d > before) S.waste.telat += (d - before) * 2 * (burn(C.run, C) / C.run);
  }

  if (S.o2 <= 0) {
    S.o2 = 0;
    S.vx = S.vz = 0;
    S.end = finish(S, false, C);
    S.events.push({ type: 'habis' });
  } else if (S.mode === 'naik' && S.timer <= 0) {
    S.end = finish(S, true, C);
    S.events.push({ type: 'pulang' });
  }
}
export function finish(S, home, C = CFG) {
  const loot = S.got.reduce((a, id) => a + C.craters[id].value, 0);
  const cost = {
    jatuh: S.falls * (C.fallCost + C.fallTime * C.idle),
    lompat: S.jumps * C.jumpCost,
    ...S.waste,
  };
  const cause = home ? null : Object.keys(cost).reduce((a, k) => (cost[k] > cost[a] ? k : a));
  return { home, score: home ? loot : 0, loot, got: [...S.got], o2: S.o2, falls: S.falls, far: S.far, t: S.t, cause, cost };
}

// ---------- arah pakai Bumi ----------
export function where(S, p) {
  const dist = Math.hypot(p.x - S.x, p.z - S.z),
    a = short(bearing(p.x - S.x, p.z - S.z) - EARTH_AZ),
    b = short(a - 180);
  const side = (x) => (x < 0 ? 'kiri' : 'kanan');
  let text;
  if (Math.abs(a) <= 5) text = 'lurus ke Bumi';
  else if (Math.abs(a) <= 16) text = `agak ${side(a)} Bumi`;
  else if (Math.abs(a) <= 60) text = `${side(a)} Bumi`;
  else if (Math.abs(b) <= 25) text = 'punggungin Bumi';
  else if (Math.abs(b) <= 60) text = `punggungin Bumi, agak ke ${side(b)}`;
  else text = `jauh di ${side(a)} Bumi`;
  return { dist, angle: a, text };
}

// HP pelan: turunin ketajaman, jangan patah-patah. Tapi kalau tadinya lancar terus mendadak cuma segambar per detik,
// itu browsernya lagi ngerem layar yang ketutupan. Jangan ikut diturunin
export function pacer() {
  let slow = 0,
    pace = 1e3, // jeda antar gambar belakangan ini, milidetik
    n = 0;
  return {
    reset: () => ((slow = n = 0), (pace = 1e3)),
    // gap: jeda ke gambar sebelumnya. true = waktunya turun satu tingkat
    step(gap) {
      if (++n <= 20 || (gap > 400 && pace < 60)) return false;
      pace += (gap - pace) * 0.2;
      slow = Math.max(0, slow + (gap > 30 ? 1 : -0.5));
      if (slow <= 24) return false;
      slow = 0;
      return true;
    },
  };
}
