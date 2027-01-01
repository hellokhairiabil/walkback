// Gerak badan astronot: dari keadaan pemain di rules.js jadi putaran tiap sendi.
// Nggak ada gambar di sini, jadi bisa dites tanpa browser. Yang nempelin ke modelnya astronot.js.
// Sumbu badan: x ke kiri astronotnya, y ke atas, z ke depan. Satuan meter, detik, derajat.
import { Matrix4, Quaternion, Vector3 } from './three.js';
import { CFG, clamp, short, smooth, target } from './rules.js';

const D = Math.PI / 180;
export const EYE = 1.7;

// ---------- kerangka ----------
// posisi sendi pas berdiri tegak. Begitu modelnya kemuat, diganti sama posisi sendi di modelnya
export const REST = {
  hips: [0, 0.98, -0.01],
  spine: [0, 1.14, -0.005],
  chest: [0, 1.3, -0.01],
  head: [0, 1.585, -0.015],
  armL: [0.2, 1.485, -0.058],
  forearmL: [0.287, 1.205, -0.078],
  handL: [0.3285, 0.962, 0.006],
  fingersL: [0.35, 0.872, 0.029],
  thighL: [0.098, 0.925, -0.008],
  shinL: [0.15, 0.54, -0.022],
  footL: [0.1865, 0.105, -0.08],
};
export const PARENT = {
  hips: null,
  spine: 'hips',
  chest: 'spine',
  head: 'chest',
  armL: 'chest',
  forearmL: 'armL',
  handL: 'forearmL',
  fingersL: 'handL',
  thighL: 'hips',
  shinL: 'thighL',
  footL: 'shinL',
};
for (const n of Object.keys(PARENT))
  if (n.endsWith('L')) {
    const [x, y, z] = REST[n],
      r = n.slice(0, -1) + 'R';
    REST[r] = [-x, y, z];
    PARENT[r] = PARENT[n].replace(/L$/, 'R');
  }
export const BONES = Object.keys(PARENT);
// telapak sepatu kiri: titik tengahnya, setengah panjangnya, dan serongnya ke luar
export const SOLE = { x: 0.2, z: 0.004, half: 0.165, out: 9 };

// ---------- langkah ----------
// panjang satu langkah. Jalan pendek-pendek, lari jadi lompatan panjang yang melayang
export const pace = (v) => (v < 1 ? 0.36 + 0.24 * smooth(0.1, 1, v) : 0.6 + 0.75 * smooth(1.1, 1.8, v));
// berapa langkah kakinya napak, sebelum dan sesudah pas di bawah badan. Kurang dari setengah: ada saatnya melayang
const touch = (v) => 0.58 - 0.34 * smooth(1.05, 1.75, v);
// naik turunnya badan, 0 pas kaki tepat di bawahnya. Lengkung melayangnya pas sama gravitasi Bulan
export function bob(gait, v) {
  const u = Math.abs(gait - Math.round(gait)),
    s = touch(v),
    step = 0.014 * Math.sin(Math.PI * u) ** 2 * smooth(0.15, 0.6, v) * (1 - smooth(1.1, 1.75, v));
  if (s >= 0.5) return step;
  const k = (CFG.g * (pace(v) / v) ** 2) / 2,
    f = 0.5 - s,
    low = k * f * s; // lututnya nahan pas napak
  return step + (u < s ? low * (u / s) ** 2 : low + k * (f * f - (0.5 - u) ** 2));
}
// [detik, nilai, detik, nilai, ...] disambung halus
export function key(t, k) {
  if (t <= k[0]) return k[1];
  for (let i = 2; i < k.length; i += 2) if (t < k[i]) return k[i - 1] + (k[i + 1] - k[i - 1]) * smooth(k[i - 2], k[i], t);
  return k[k.length - 1];
}

// ---------- dari rules.js ke badan: langkah, mendekat ke batu, jongkok, naik tangga ----------
export const newMan = () => ({
  x: 0, // titik kamera di tanah. Badannya agak di belakang titik ini
  y: 0,
  z: 0,
  yaw: 268.5,
  vx: 0,
  vz: 0,
  vy: 0,
  gait: 0, // nambah satu tiap langkah. Ganjil: kaki kiri tepat di bawah badan, genap: kaki kanan
  air: false,
  mode: 'main',
  t: 0, // detik sejak jatuh, atau anak tangga keberapa
  duck: 0, // 1: jongkok penuh, tangan kanan di batu
  stow: 0, // 1 ke 0: batunya dimasukin ke kantong paha
  rock: null,
  knee: 0, // 1: berlutut
  eye: EYE, // tinggi mata dari y
  look: 0, // kepala nengok ke kanan, dibanding badan
  nod: 0, // dan ke atas
  back: 0.06, // mata model berapa jauh di belakang kamera
  dip: 0, // lutut nahan pas mendarat, diisi makeBody
  lead: 1, // kaki yang napak duluan habis lompat: 0 kiri, 1 kanan
  gx: 0, // badannya udah geser berapa dari S, biar batunya kejangkau
  gz: 0,
  sx: 0, // posisi S terakhir
  sz: 0,
  low: 0,
  had: 0,
  go: false,
  up: null, // titik mulai naik tangga
});
const CLOSE = 0.34; // matanya segini ke dalam dari anak tangga paling bawah, biar tangannya kejangkau
const parity = (g, odd) => {
  const n = Math.ceil(g);
  return (n % 2 !== 0) === odd ? n : n + 1;
};
// at: { x, y, z } posisi S yang udah dihalusin antar langkah hitungan
export function follow(man, S, at, yaw, dt, ladder = null) {
  // S-nya loncat ke samping pas kesandung batu: badannya nyusul halus. Kalau dipindah jauh, lupain aja
  const jx = at.x - man.sx - S.vx * dt,
    jz = at.z - man.sz - S.vz * dt,
    leap = Math.hypot(jx, jz);
  if (leap > 1.5) man.gx = man.gz = 0;
  else if (leap > 0.07) {
    man.gx -= jx;
    man.gz -= jz;
  }
  man.sx = at.x;
  man.sz = at.z;
  let mx = 0,
    mz = 0,
    reach = false;
  const T = S.take > 0 && S.mode === 'main' ? target(S) : null,
    v0 = Math.hypot(S.vx, S.vz);
  if (T && (T.kind === 'ambil' || ladder)) {
    // mendekat dulu sampai batunya kejangkau, baru jongkok. Kalau mau naik: sampai di depan tangga
    const rock = T.kind === 'ambil';
    if (rock) man.rock = T.crater;
    const dx = (rock ? T.crater.spot.x : ladder.x + ladder.ux * CLOSE) - man.sx - man.gx,
      dz = (rock ? T.crater.spot.z : ladder.z + ladder.uz * CLOSE) - man.sz - man.gz,
      d = Math.hypot(dx, dz) || 1,
      far = rock ? d - 0.21 : d,
      top = man.low > 0 ? 0.14 : 1.15, // sambil jongkok: tinggal condong dikit
      go = clamp(far * 5, -Math.min(top, 0.5), top);
    mx = (dx / d) * go;
    mz = (dz / d) * go;
    reach = rock && far < (man.low > 0 ? 0.3 : 0.09);
  } else if (v0 > 0.2 || S.mode === 'jatuh') {
    const e = Math.exp(-dt * (S.mode === 'jatuh' ? 4 : v0 * 0.9)); // geserannya ilang pelan-pelan sambil jalan
    man.gx *= e;
    man.gz *= e;
  }
  man.gx += mx * dt;
  man.gz += mz * dt;
  man.low = clamp(man.low + (reach ? dt / 0.85 : -dt / 0.75), 0, 1);
  man.duck = smooth(0, 1, man.low);
  if (S.got.length > man.had) man.stow = 1;
  man.had = S.got.length;
  man.stow = Math.max(0, man.stow - dt / 1.15);

  man.x = at.x + man.gx;
  man.y = at.y;
  man.z = at.z + man.gz;
  man.vx = S.vx + mx;
  man.vz = S.vz + mz;
  man.vy = S.vy;
  man.mode = S.mode === 'naik' ? 'main' : S.mode;
  man.t = S.mode === 'jatuh' ? CFG.fallTime - S.timer : 0;
  let v = Math.hypot(man.vx, man.vz);

  if (S.mode === 'naik' && ladder) {
    // setengah detik buat sampai di depan tangga, terus dua anak tangga tiap detik
    const t = CFG.climbTime - S.timer,
      u = smooth(0, 0.55, t),
      q = -0.9 + (t - 0.5) * 2;
    man.up ??= { x: man.x, z: man.z };
    const rise = Math.max(0, q + 0.3),
      inn = CLOSE + rise * ladder.inn,
      x = ladder.x + ladder.ux * inn,
      z = ladder.z + ladder.uz * inn,
      px = man.up.x + (x - man.up.x) * u,
      pz = man.up.z + (z - man.up.z) * u;
    man.vx = man.vz = v = 0;
    if (t < 0.5) {
      const s = (6 * (t / 0.55) * (1 - t / 0.55)) / 0.55;
      man.vx = (x - man.up.x) * s;
      man.vz = (z - man.up.z) * s;
      v = Math.hypot(man.vx, man.vz);
    } else {
      man.mode = 'naik';
      man.t = q;
    }
    man.x = px;
    man.z = pz;
    man.y = at.y + rise * ladder.up;
  } else man.up = null;

  // langkah: mulai dari kaki yang di depan jadi tumpuan, dan habis lompat dari kaki yang napak duluan
  const go = man.mode === 'main' && !S.air && v > 0.15;
  if (go) {
    if (man.air) man.gait = parity(man.gait + 0.6, man.lead === 0) - touch(v) + 0.02;
    else if (!man.go) man.gait = parity(man.gait, man.lead === 1) + 0.001;
    man.gait += (v * dt) / pace(v);
  }
  man.go = go;
  man.air = S.air && S.mode === 'main';

  // badan ngikutin arah lihat. Pas diem, baru ikut muter kalau nengoknya udah jauh
  const turn = S.mode === 'jatuh' ? 0 : short(yaw - man.yaw);
  if (S.mode === 'naik') man.yaw += turn * (1 - Math.exp(-dt * 6));
  else if (v > 0.3 || man.air) man.yaw += turn * (1 - Math.exp(-dt * 14));
  else if (Math.abs(turn) > 28 - 26 * smooth(-28, -50, man.nod)) man.yaw += turn * (1 - Math.exp(-dt * 6)); // nunduk lihat kaki: dilurusin, biar nggak serong di layar
  man.look = short(yaw - man.yaw);
  return v;
}

// ---------- hitungan sendi ----------
const M = new Matrix4(),
  X = new Vector3(),
  Y = new Vector3(),
  Z = new Vector3(),
  va = new Vector3(),
  vb = new Vector3(),
  vc = new Vector3(),
  vd = new Vector3(),
  ve = new Vector3(),
  vf = new Vector3(),
  qa = new Quaternion(),
  qb = new Quaternion(),
  RIGHT = new Vector3(1, 0, 0),
  LEFT = new Vector3(-1, 0, 0),
  UP = new Vector3(0, 1, 0),
  FRONT = new Vector3(0, 0, 1);
// putaran yang y-nya ngikutin dir dan x-nya sedekat mungkin ke hinge
function frame(q, dir, hinge) {
  Y.copy(dir).normalize();
  X.copy(hinge).addScaledVector(Y, -hinge.dot(Y)).normalize();
  return q.setFromRotationMatrix(M.makeBasis(X, Y, Z.crossVectors(X, Y)));
}
// hadap kiri, terus nunduk ke depan, terus miring ke kanan
function euler(q, yaw, pitch, roll) {
  q.setFromAxisAngle(UP, yaw * D).multiply(qb.setFromAxisAngle(RIGHT, pitch * D));
  return q.multiply(qb.setFromAxisAngle(FRONT, roll * D));
}
// dua ruas: paha dan betis, atau lengan atas dan bawah. hinge: sumbu engselnya pas berdiri tegak
function limb(a, b, c, hinge) {
  const u = b.clone().sub(a),
    w = c.clone().sub(b),
    A = u.length(),
    B = w.length();
  return {
    A,
    B,
    max: (A + B) * 0.9985,
    min: Math.abs(A - B) + 0.1,
    ra: frame(new Quaternion(), u, hinge).invert(),
    rb: frame(new Quaternion(), w, hinge).invert(),
  };
}
// tekuk dua ruas dari `from` sampai ujungnya nyampe `to`, engselnya nonjol ke `pole`
function bend(L, from, to, pole, outA, outB, mid, end) {
  va.subVectors(to, from);
  const l = clamp(va.length(), L.min, L.max);
  va.normalize();
  const c = clamp((L.A * L.A + l * l - L.B * L.B) / (2 * L.A * l), -1, 1);
  vb.copy(pole).addScaledVector(va, -pole.dot(va)).normalize();
  vc.crossVectors(vb, va);
  mid
    .copy(va)
    .multiplyScalar(L.A * c)
    .addScaledVector(vb, L.A * Math.sqrt(1 - c * c));
  frame(outA, mid, vc).multiply(L.ra);
  mid.add(from);
  end.copy(from).addScaledVector(va, l);
  frame(outB, vd.subVectors(end, mid), vc).multiply(L.rb);
}
// nilai yang ngejar sasarannya dengan halus, jadi ganti gerakan nggak pernah patah. w: segesit apa
const soft = (w) => ({ v: 0, d: 0, w });
function chase(c, goal, dt, w = c.w) {
  const x = c.v - goal,
    e = Math.exp(-w * dt),
    t = (c.d + w * x) * dt;
  c.d = (c.d - w * t) * e;
  c.v = goal + (x + t) * e;
}

// ---------- jatuh ke depan terus bangun, 6 detik. Pasangannya kunci kamera di app.js ----------
const FALL = {
  lean: [0, 8, 0.35, 19, 0.6, 36, 0.9, 56, 1.1, 70, 1.3, 80, 1.6, 75, 2, 80, 4.45, 80, 5, 56, 5.5, 27, 6, 5],
  // kaki: mata kakinya berapa jauh di depan kamera, tinggi ujung sepatunya, dan jinjitnya
  L: {
    z: [0.3, -0.55, 0.6, -0.98, 0.9, -1.36, 1.3, -1.66, 4.1, -1.66, 4.55, -1.27, 5, -1.1, 5.2, -1.05, 5.65, -0.29],
    up: [0.3, 0.1, 0.9, 0.06, 1.3, 0.01, 3.9, 0, 4.2, 0.03, 4.6, 0, 5.2, 0, 5.4, 0.08, 5.65, 0],
    tip: [0.3, 30, 0.6, 48, 0.9, 66, 1.3, 106, 3.9, 110, 4.5, 84, 5, 60, 5.3, 34, 5.65, 0],
    down: 5.65,
  },
  R: {
    z: [0.3, -0.45, 0.6, -0.9, 0.9, -1.32, 1.3, -1.63, 4.1, -1.63, 4.5, -1.02, 4.9, -0.33],
    up: [0.3, 0.14, 0.9, 0.12, 1.3, 0.03, 1.7, 0, 3.9, 0, 4.4, 0.09, 4.9, 0],
    tip: [0.3, 38, 0.6, 58, 0.9, 74, 1.3, 103, 3.9, 107, 4.4, 62, 4.9, 0],
    down: 4.9,
  },
};
// berlutut: kaki kanan mundur duluan, terus kiri, terus duduk di tumit
const KNEEL = {
  L: { z: [0.34, 0, 0.62, -0.3, 1, -0.5], up: [0.34, 0, 0.48, 0.05, 0.62, 0, 1, 0.11], tip: [0.34, 0, 0.62, 58, 1, 160] },
  R: {
    z: [0.04, 0, 0.32, -0.3, 0.72, -0.5],
    up: [0.04, 0, 0.18, 0.05, 0.32, 0, 0.72, 0.11],
    tip: [0.04, 0, 0.32, 58, 0.72, 160],
  },
};
// arah jari dan telapak tangan kiri pas lengannya ngegantung
const FINGERS = new Vector3(0.205, -0.94, 0.235),
  PALM = new Vector3(-0.95, -0.25, 0.16);

// ladder: { x, y, z, ux, uz, up, inn, n }: anak tangga paling bawah, arah ke modul, jaraknya ke atas dan ke dalam, jumlahnya
// floor: (x, z) -> tinggi tanah
export function makeBody(floor, ladder = null) {
  const J = {}, // posisi sendi pas tegak
    P = {}, // posisi sendi sekarang
    Q = {}; // putaran sendi sekarang, dihitung dari posisi tegak
  for (const n of BONES) {
    J[n] = new Vector3();
    P[n] = new Vector3();
    Q[n] = new Quaternion();
  }
  const eye0 = new Vector3(0, EYE, 0.08),
    eye = new Vector3(),
    sole = { ...SOLE };
  const sides = [1, -1].map((s) => ({
    s,
    n: s > 0 ? 'L' : 'R',
    // lengan: ke depan, ke luar, tekukan siku, arah tekukannya ke dalam, jari
    fwd: soft(8),
    out: soft(7),
    bend: soft(7),
    turn: soft(6),
    curl: soft(7),
    grip: soft(9), // 1: tangannya di `hold`, telapaknya ngikutin `palm`
    hold: new Vector3(),
    palm: new Quaternion(),
    pole: new Vector3(),
    kept: false, // telapaknya udah nempel di tanah, di titik kx kz
    kx: 0,
    kz: 0,
    // kaki: titik tengah telapak di dunia, arahnya, tinggi, jinjit. sx dst: pas mulai diangkat. u > 1: lagi dipegang gerakan lain
    foot: {
      x: 0,
      z: 0,
      y: 0,
      a: 0,
      tip: 0,
      u: 1,
      on: true,
      left: 0,
      sx: 0,
      sz: 0,
      sy: 0,
      sa: 0,
      st: 0,
      tx: NaN,
      tz: 0,
      lift: 0.05,
    },
    ankle: new Vector3(),
    arm: null,
    leg: null,
    hand0: new Quaternion(),
    curlAxis: new Vector3(-0.09, -0.26 * s, -0.94 * s).normalize(),
  }));
  const [LL, RR] = sides;
  const k = {
    lean: soft(8),
    hips: soft(8),
    twist: soft(7),
    roll: soft(6),
    side: soft(5),
    sink: soft(9),
    nod: soft(6),
    look: soft(6),
    back: soft(7),
    walk: soft(9),
    run: soft(7),
    eye: soft(10), // 1: tinggi badannya ngikutin mata, bukan kaki
    base: soft(14),
    toe: soft(12),
  };
  const body = {
    J,
    P,
    Q,
    eye,
    sides,
    sole,
    offset: new Vector3(), // geseran pinggul dari posisi tegak
    printed: 0, // berapa kaki yang baru napak di gambar ini
    prints: [new Vector3(), new Vector3()], // x, arah, z
    still: false,
    step,
    setRest,
  };
  let fx = 0, // arah depan di dunia
    fz = -1,
    ox = 0, // titik kamera di tanah
    oy = 0,
    oz = 0,
    yaw = 0,
    ref = -0.2, // titik tumpu kaki, dihitung dari kamera
    dip = 0,
    dipV = 0,
    sag = 0,
    wasAir = false,
    wasWalk = false,
    wasMode = '',
    wasDuck = 0,
    hipY = 0.9, // pangkal paha kanan di gambar sebelumnya
    hipZ = -0.2,
    hit = 0,
    airTime = 0,
    clock = 0,
    fresh = true,
    A = 0, // seberapa jalan
    U = 0, // seberapa lari
    sn = 0, // 1: kaki kiri di depan
    breath = 0,
    sway = 0;

  function setRest(rest, S = SOLE) {
    for (const n of BONES) J[n].set(...rest[n]);
    Object.assign(sole, S);
    for (const o of sides) {
      const { s, n } = o;
      o.arm = limb(J['arm' + n], J['forearm' + n], J['hand' + n], LEFT);
      o.leg = limb(J['thigh' + n], J['shin' + n], J['foot' + n], RIGHT);
      o.ankle
        .set(s * sole.x, 0, sole.z)
        .sub(J['foot' + n])
        .negate()
        .applyAxisAngle(UP, -s * sole.out * D);
      const m = (v) =>
        va
          .copy(v)
          .setX(v.x * s)
          .clone();
      frame(o.hand0, m(FINGERS), m(PALM)).invert();
    }
    fresh = true;
  }
  setRest(REST);

  // ---------- kaki ----------
  const wx = (z, x) => ox + fx * z + fz * x, // dari sumbu badan ke dunia
    wz = (z, x) => oz + fz * z - fx * x;
  function land(f) {
    f.on = true;
    f.u = 1;
    body.prints[body.printed++ % 2].set(f.x, f.a, f.z);
  }
  function lift(f, high, sec) {
    f.on = false;
    f.u = 0;
    f.sx = f.x;
    f.sz = f.z;
    f.sa = f.a;
    f.sy = f.y - floor(f.x, f.z);
    f.st = f.tip;
    f.lift = high;
    f.left = sec;
    f.tx = NaN;
  }
  // ayunan kaki ke titik (x, z). f.left: sisa detik sebelum napak. r: 0 jalan, 1 lari
  function swing(f, x, z, a, r, dt) {
    if (Math.hypot(x - f.tx, z - f.tz) > 0.12) lift(f, f.lift, Math.max(f.left, 0.22 + 0.4 * Math.hypot(x - f.x, z - f.z)));
    f.tx = x;
    f.tz = z;
    f.u += (1 - f.u) * Math.min(1, dt / Math.max(f.left, 1e-4));
    f.left -= dt;
    const u = f.u,
      e = u * u * (3 - 2 * u),
      peak = 0.5 - 0.16 * r,
      high = f.st + 9 + 12 * r,
      end = -7 + 4 * r;
    f.x = f.sx + (x - f.sx) * e;
    f.z = f.sz + (z - f.sz) * e;
    f.a = f.sa + short(a - f.sa) * e;
    f.y = floor(f.x, f.z) + f.sy * (1 - smooth(0, 0.7, u)) + f.lift * smooth(0, peak, u) * (1 - smooth(peak, 1, u));
    f.tip = u < 0.22 ? f.st + (high - f.st) * smooth(0, 0.22, u) : high + (end - high) * smooth(0.22, 0.92, u);
    if (u > 0.999) land(f);
  }
  // diem: kalau kakinya ketinggalan atau badannya muter, melangkah kecil satu-satu
  function idle(dt, wide, toe, zL, zR) {
    let worst = null,
      most = 1,
      far = 0;
    for (const { s, foot: f } of sides) {
      const z = s > 0 ? zL : zR,
        x = wx(z, s * wide),
        y = wz(z, s * wide),
        a = yaw - s * toe,
        gap = Math.hypot(f.x - x, f.z - y),
        off = Math.max(gap / 0.1, Math.abs(short(f.a - a)) / 16);
      if (f.u > 1) lift(f, 0.03, 0.22);
      if (!f.on) swing(f, x, y, a, 0, dt);
      else {
        const g = floor(f.x, f.z);
        f.tip *= Math.exp(-dt * 16);
        f.y = g + (f.y - g) * Math.exp(-dt * 30);
        if (off > most) {
          most = off;
          worst = f;
          far = gap;
        }
      }
    }
    if (worst && LL.foot.on && RR.foot.on) lift(worst, 0.045, Math.max(clamp(0.46 - most * 0.04, 0.22, 0.42), far * 0.6));
  }
  // -1 sampai 1 langkah, 0: kakinya tepat di bawah badan
  function phase(gait, s) {
    const c = gait - (s > 0 ? 1 : 0);
    return c - 2 * Math.round(c / 2);
  }
  function stride(m, v, dt) {
    const s2 = touch(v),
      L = pace(v),
      r = smooth(1.05, 1.75, v),
      dx = m.vx / v,
      dz = m.vz / v,
      wide = 0.13 - 0.02 * r;
    for (const { s, foot: f } of sides) {
      const c = phase(m.gait, s);
      if (f.u > 1) lift(f, 0.05 + 0.1 * r, 1);
      // yang udah napak jangan diangkat lagi sebelum lewat belakang badan, biarpun lajunya berubah
      if (f.on ? c <= s2 && c > -0.85 : Math.abs(c) <= s2 && f.u > 0.8) {
        if (!f.on) land(f);
        const q = clamp((c + s2) / (2 * s2), 0, 1),
          g = floor(f.x, f.z),
          tip = (-7 + 4 * r) * (1 - smooth(0, 0.2, q)) + (13 + 17 * r) * smooth(0.55, 1, q) ** 1.3;
        f.tip += (tip - f.tip) * (1 - Math.exp(-dt * 30));
        f.y = g + (f.y - g) * Math.exp(-dt * 40);
        continue;
      }
      if (f.on) lift(f, 0.05 + 0.12 * r, 1);
      const rem = Math.abs(c) <= s2 ? 0.03 : (c > 0 ? 2 - c : -c) - s2, // sisa langkah sebelum napak lagi
        ahead = (rem + (Math.abs(c) <= s2 ? -c : s2)) * L;
      f.left = Math.max(0.03, (rem * L) / v);
      swing(f, wx(ref, s * wide) + dx * ahead, wz(ref, s * wide) + dz * ahead, yaw - s * (5 - 3 * r), r, dt);
    }
  }
  // melayang: kakinya ketinggalan di bawah, terus nekuk, terus siap-siap napak
  function dangle(m, dt) {
    const h = Math.max(0, m.y - floor(ox, oz)),
      toLand = (m.vy + Math.sqrt(Math.max(0, m.vy * m.vy + 2 * CFG.g * h))) / CFG.g,
      tuck = smooth(0.05, 0.42, airTime) * smooth(0.06, 0.55, toLand),
      go = clamp(Math.hypot(m.vx, m.vz) / 2, 0, 1),
      e = 1 - Math.exp(-dt * (toLand < 0.3 ? 16 + 60 * smooth(0.25, 0.03, toLand) : 3 + 7 * smooth(0.05, 0.4, airTime)));
    for (const { s, foot: f } of sides) {
      const first = s > 0 === (m.lead === 0),
        z = ref - tuck * (first ? 0.1 : 0.2) + go * (first ? 0.2 : -0.16),
        x = s * (0.16 - 0.03 * go);
      f.on = false;
      f.u = 2;
      f.x += (wx(z, x) - f.x) * e;
      f.z += (wz(z, x) - f.z) * e;
      f.a += short(yaw - s * 5 - f.a) * e;
      const soil = floor(f.x, f.z) + h; // menjelang napak ngikutin tanah di bawah kakinya, bukan di bawah kamera
      f.y += (oy + (soil - oy) * smooth(0.55, 0.1, toLand) + tuck * (first ? 0.12 : 0.17) - f.y) * e;
      f.tip += ((toLand < 0.3 ? -2 : 16 + 24 * tuck) - f.tip) * e;
      f.y = Math.max(f.y, floor(f.x, f.z));
    }
  }
  function tumble(t, start) {
    for (const o of sides) {
      const { s, n, foot: f } = o;
      if (start) lift(f, 0, 1);
      const K = FALL[n],
        e = smooth(0, 0.3, t),
        tip = key(t, K.tip),
        z = key(t, K.z) - sole.half - o.ankle.y * Math.sin(tip * D) + (sole.half - o.ankle.z) * Math.cos(tip * D),
        x = s * (0.13 + 0.05 * smooth(3.9, 5, t));
      f.u = 2;
      f.on = t >= K.down;
      f.x = f.sx + (wx(z, x) - f.sx) * e;
      f.z = f.sz + (wz(z, x) - f.sz) * e;
      f.a = f.sa + short(yaw - s * 5 - f.sa) * e;
      f.tip = f.st + (tip - f.st) * e;
      f.y = floor(f.x, f.z) + f.sy * (1 - e) + key(t, K.up) * e;
      if (f.on) f.u = 1;
    }
  }
  function kneel(u, start) {
    for (const { s, n, foot: f } of sides) {
      if (start) lift(f, 0, 1);
      const K = KNEEL[n],
        z = key(u, K.z);
      f.u = 2;
      f.on = false;
      f.x = f.sx + fx * z;
      f.z = f.sz + fz * z;
      f.a = f.sa + short(yaw - s * 3 - f.sa) * u;
      f.tip = f.st * (1 - Math.min(1, u * 6)) + key(u, K.tip);
      f.y = floor(f.x, f.z) + key(u, K.up);
    }
  }
  // titik di anak tangga ke-n, `side` meter ke kiri
  const rung = (out, n, side) => {
    const q = Math.min(n, ladder.n - 1) * ladder.inn;
    return out.set(
      ladder.x + ladder.ux * q + ladder.uz * side,
      ladder.y + Math.min(n, ladder.n - 1) * ladder.up,
      ladder.z + ladder.uz * q - ladder.ux * side,
    );
  };
  // q: badannya udah naik berapa anak tangga. Kaki kiri di anak tangga genap, kanan di ganjil, tangannya nyilang
  function climb(q, start, dt) {
    const e = 1 - Math.exp(-dt * 24);
    for (const { s, foot: f } of sides) {
      if (start) lift(f, 0, 1);
      const odd = s > 0 ? 0 : 1,
        n = 2 * Math.floor((q + 0.3 - odd) / 2) + odd,
        u = smooth(0, 1, (q - n - 1.1) / 0.6),
        arc = Math.sin(Math.PI * u);
      if (n < 0) ve.set(f.sx, floor(f.sx, f.sz), f.sz);
      else rung(ve, n, s * 0.1).y += 0.02;
      rung(vf, n + 2, s * 0.1).y += 0.02;
      ve.lerp(vf, u);
      f.u = 2;
      f.on = false;
      f.x += (ve.x - ladder.ux * (0.02 + 0.13 * arc) - f.x) * e;
      f.z += (ve.z - ladder.uz * (0.02 + 0.13 * arc) - f.z) * e;
      f.y += (ve.y + 0.06 * arc - f.y) * e;
      f.a += short(yaw - f.a) * e;
      f.tip += (10 * arc - f.tip) * e;
    }
  }

  // sepatu miring ngikutin tanah, jinjitnya muter di ujung sepatu, jadi ujungnya nggak geser
  let turn = 0,
    tilt = 0,
    bank = 0;
  const mid = new Vector3(),
    ankle = new Vector3(),
    boot = new Quaternion();
  function heel(o, tip) {
    const half = tip >= 0 ? sole.half : -sole.half;
    euler(qa, turn, tilt, bank);
    vf.set(0, 0, half).applyQuaternion(qa).add(mid);
    euler(boot, turn, tilt + tip, bank);
    ankle.copy(o.ankle);
    ankle.z -= half;
    return ankle.applyQuaternion(boot).add(vf);
  }
  // balikin: badannya mesti turun berapa biar kakinya nyampe
  function leg(o) {
    const { s, n, foot: f } = o,
      hip = P['thigh' + n],
      dx = f.x - ox,
      dz = f.z - oz,
      gx = Math.sin(f.a * D),
      gz = -Math.cos(f.a * D),
      h = 0.13,
      w = 0.045,
      g = floor(f.x, f.z),
      flat = f.u > 1 && f.y - g > 0.2 ? 0 : 1 - smooth(0.03, 0.16, f.y - g),
      t = floor(f.x + gx * h, f.z + gz * h),
      b = floor(f.x - gx * h, f.z - gz * h);
    turn = short(yaw - f.a);
    tilt = clamp(-Math.atan2(t - b, 2 * h) / D, -26, 26) * flat;
    bank = clamp(Math.atan2(floor(f.x + gz * w, f.z - gx * w) - floor(f.x - gz * w, f.z + gx * w), 2 * w) / D, -20, 20) * flat;
    mid.set(dx * fz - dz * fx, f.y - oy + ((t + b) / 2 - g) * flat, dx * fx + dz * fz);
    let need = 0;
    // yang masih diayun ikut dihitung menjelang napaknya, jadi pinggulnya udah turun duluan
    const heavy = f.on ? 1 : f.u <= 1 ? smooth(0.5, 1, f.u) : 0;
    if (heavy && heel(o, f.tip).distanceTo(hip) > o.leg.max) {
      if (f.on && ankle.z < hip.z) {
        // ketinggalan di belakang: tumitnya naik dulu
        let lo = f.tip,
          hi = 52;
        for (let i = 0; i < 6; i++) {
          const m = (lo + hi) / 2;
          if (heel(o, m).distanceTo(hip) > o.leg.max) lo = m;
          else hi = m;
        }
        f.tip = hi;
        heel(o, hi);
      }
      const flatD = Math.hypot(ankle.x - hip.x, ankle.z - hip.z);
      need = Math.max(0, hip.y - ankle.y - Math.sqrt(Math.max(0, o.leg.max ** 2 - flatD ** 2))) * heavy;
    } else heel(o, f.tip);
    // engsel lututnya selalu di sumbu kiri-kanan, ke mana pun kakinya ngarah: berdiri, jongkok, tengkurap
    vd.set(Math.cos((turn / 2) * D), 0, -Math.sin((turn / 2) * D));
    ve.subVectors(ankle, hip).cross(vd);
    bend(o.leg, hip, ankle, ve, Q['thigh' + n], Q['shin' + n], P['shin' + n], P['foot' + n]);
    if (f.u > 1 && !f.on) {
      // yang dicatat = yang kegambar, jadi pas napak nggak loncat
      vd.subVectors(P['foot' + n], ankle);
      f.x += fx * vd.z + fz * vd.x;
      f.z += fz * vd.z - fx * vd.x;
      f.y += vd.y;
    }
    Q['foot' + n].copy(boot).multiply(qa.setFromAxisAngle(UP, -s * sole.out * D));
    return need;
  }

  // ---------- tangan ----------
  // dunia -> sumbu badan
  const local = (out, x, y, z) => {
    const dx = x - ox,
      dz = z - oz;
    return out.set(dx * fz - dz * fx, y - oy, dx * fx + dz * fz);
  };
  const palm = (o, fy, fzz, px, py, pz) => frame(o.palm, vc.set(px * o.s, fy, fzz), vb.set(0, py, pz)).multiply(o.hand0);
  function arm(o, m, w, r, dt) {
    const { s, n } = o,
      S = P['arm' + n],
      late = Math.sin(m.gait * Math.PI - 0.4) * -s, // tangan kanan maju bareng kaki kiri
      right = s < 0;
    let fwd = 3 + 2 * w + 2 * r * w + (right ? 2 : 0) + 0.8 * sway * (1 - w),
      out = 17.5 + 2.5 * w + 4 * r * w + 0.8 * breath * (1 - w),
      flex = (right ? 27 : 23) + 7 * w + 42 * r * w,
      turned = 14 - 4 * r * w,
      curl = 12 + 8 * w,
      grip = 0,
      quick = 1;
    if (m.air) {
      fwd = 26;
      out = 31;
      flex = 46;
      turned = 10;
      quick = 0.62; // melayang: tangannya ketinggalan, naiknya pelan
    }
    if (m.knee) {
      fwd = 13;
      out = 15;
      flex = 20;
    }
    if (m.duck) {
      const u = m.duck;
      fwd += (right ? 30 : 24) * u;
      out += (right ? 0 : 6) * u;
      flex += (right ? 0 : 34) * u;
    }
    if (right && m.rock && (m.duck > 0.02 || m.stow > 0)) {
      // tangan kanan ke batunya, terus masukin ke kantong paha
      const c = m.rock.spot,
        u = m.stow > 0 ? smooth(1, 0.45, m.stow) : 0;
      grip = Math.max(smooth(0.3, 0.9, m.duck), smooth(0, 0.25, m.stow));
      local(o.hold, c.x, floor(c.x, c.z) + 0.29, c.z).z -= 0.07;
      o.hold.x -= 0.03;
      o.hold.lerp(vb.set(-0.135, 0.015, 0.075).applyQuaternion(Q.thighR).add(P.thighR), u);
      palm(o, -0.72, 0.7, 0.1, -0.7, -0.72);
      o.palm.slerp(Q.forearmR, u);
      o.pole.set(-0.75 + 0.2 * u, 0.25, -0.5 - 0.35 * u);
      curl = 34 + 12 * u;
    } else if (m.mode === 'jatuh') {
      // telapak tangan duluan yang nyentuh tanah, terus dorong badannya naik
      fwd = key(m.t, [0, 12, 0.5, 60, 1, 86, 4.3, 60, 5.2, 34, 6, 5]);
      out = 24;
      flex = key(m.t, [0, 40, 0.9, 16, 4.4, 20, 5.2, 46, 6, 24]);
      curl = 2;
      grip = smooth(0.6, 1.05, m.t) * (1 - smooth(4.35, 4.75, m.t));
      if (!o.kept) {
        o.kx = wx(0.1, s * 0.3);
        o.kz = wz(0.1, s * 0.3);
      }
      local(o.hold, o.kx, floor(o.kx, o.kz) + 0.062, o.kz);
      o.kept = m.t > 0.9 && m.t < 4.75 && (o.kept || o.hold.distanceTo(S) < o.arm.max);
      palm(o, -0.05, 1, -0.22, -1, 0);
      o.pole.set(s * 0.75, 0.45, -0.5);
    } else if (m.mode === 'naik') {
      // tangan kanan di anak tangga genap, setinggi mata, jadi kelihatan dari dalam helm
      const odd = right ? 0 : 1,
        i = 2 * Math.floor((m.t + 4.3 - odd) / 2) + odd,
        u = smooth(0, 1, (m.t - i + 2.9) / 0.6);
      rung(ve, i, s * 0.135).lerp(rung(vf, i + 2, s * 0.135), u);
      const off = 0.085 + 0.09 * Math.sin(Math.PI * u);
      local(o.hold, ve.x - ladder.ux * off, ve.y - 0.035, ve.z - ladder.uz * off);
      palm(o, 0.42, 0.9, 0, -0.9, 0.42);
      o.pole.set(s * 0.6, -0.75, -0.25);
      grip = 1;
      curl = 58;
    }
    if (m.mode !== 'jatuh') o.kept = false;
    chase(o.fwd, fwd, dt, o.fwd.w * quick);
    chase(o.out, out, dt, o.out.w * quick);
    chase(o.bend, flex, dt, o.bend.w * quick);
    chase(o.turn, turned, dt);
    chase(o.curl, curl, dt);
    chase(o.grip, grip, dt, m.mode === 'jatuh' ? 24 : 12);

    // arah lengan dihitung dari tegak lurus tanah, bukan dari badan yang condong
    const f = (o.fwd.v + late * (8 * A + 15 * U)) * D,
      a = (o.out.v + 2.5 * U * Math.cos(2 * Math.PI * m.gait)) * D,
      b = (o.bend.v + late * (3 * A + 7 * U)) * D;
    const elbow = ve,
      wrist = vf;
    elbow.set(s * Math.sin(a), -Math.cos(a) * Math.cos(f), Math.cos(a) * Math.sin(f));
    va.set(-Math.cos(a), -s * Math.sin(a) * Math.cos(f), s * Math.sin(a) * Math.sin(f)).applyAxisAngle(elbow, s * o.turn.v * D);
    wrist.copy(elbow).multiplyScalar(Math.cos(b)).addScaledVector(vb.crossVectors(va, elbow), Math.sin(b));
    qa.setFromAxisAngle(UP, (k.twist.v + sn * (3 * A + 7 * U)) * D);
    elbow.applyQuaternion(qa).multiplyScalar(o.arm.A);
    wrist.applyQuaternion(qa).multiplyScalar(o.arm.B).add(elbow).add(S);
    const g = o.grip.v;
    wrist.lerp(o.hold, g);
    elbow
      .normalize()
      .multiplyScalar(1 - g)
      .addScaledVector(o.pole, g);
    elbow.z -= 0.03;
    vc.copy(wrist);
    X.copy(elbow);
    bend(o.arm, S, wrist, elbow, Q['arm' + n], Q['forearm' + n], P['forearm' + n], P['hand' + n]);
    Q['hand' + n].copy(Q['forearm' + n]).multiply(qa.setFromAxisAngle(o.curlAxis, 5 * D));
    Q['hand' + n].slerp(o.palm, g);
    Q['fingers' + n].copy(Q['hand' + n]).multiply(qa.setFromAxisAngle(o.curlAxis, o.curl.v * D));
    put('fingers' + n, 'hand' + n);
  }

  function put(n, parent) {
    P[n].subVectors(J[n], J[parent]).applyQuaternion(Q[parent]).add(P[parent]);
  }
  // punggung, kepala, bahu, pangkal paha
  function chain() {
    P.hips.copy(J.hips).add(body.offset);
    put('spine', 'hips');
    put('chest', 'spine');
    put('head', 'chest');
    eye.subVectors(eye0, J.head).applyQuaternion(Q.head).add(P.head);
    put('armL', 'chest');
    put('armR', 'chest');
    put('thighL', 'hips');
    put('thighR', 'hips');
  }

  // ---------- satu gambar ----------
  // m: isi newMan()
  function step(m, dt) {
    clock += dt;
    body.printed = 0;
    yaw = m.yaw;
    fx = Math.sin(yaw * D);
    fz = -Math.cos(yaw * D);
    ox = m.x;
    oy = m.y;
    oz = m.z;
    const v = Math.hypot(m.vx, m.vz),
      { duck, knee, air } = m,
      fall = m.mode === 'jatuh',
      up = m.mode === 'naik',
      walking = m.mode === 'main' && !air && v > 0.15,
      began = wasMode !== (knee ? 'lutut' : m.mode),
      w = walking ? smooth(0.15, 0.7, v) : 0,
      r = smooth(1.05, 1.75, v),
      rest = Math.max(0, 1 - w - duck - knee - (fall || up || air ? 1 : 0));
    airTime = air ? airTime + dt : 0;
    breath = Math.sin(clock * 1.45);
    sway = Math.sin(clock * 0.41) * 0.7 + Math.sin(clock * 0.93 + 1.3) * 0.3;

    // sasaran badan
    let lean = 4.5 + 1.5 * w + 8 * r * w,
      hips = lean * 0.45,
      sink = 0.018 + 0.014 * w + 0.018 * r * w,
      follows = 0,
      quick = 8;
    if (air) {
      lean = 9;
      hips = 1;
      sink = 0.012;
    }
    if (duck || knee) {
      lean += duck ? (72 - lean) * duck : 15 * Math.sin(Math.PI * knee);
      hips = lean * 0.62;
      follows = 1;
      quick = 14;
    }
    if (fall) {
      lean = key(m.t, FALL.lean);
      hips = lean * 0.97;
      follows = smooth(0.05, 0.3, m.t) * (1 - smooth(5.6, 6, m.t));
      quick = 26;
    }
    if (up) {
      lean = 19;
      hips = 12;
    }
    const d = fresh ? 9 : dt; // pertama kali: langsung di tempatnya
    chase(k.lean, lean, d, quick);
    chase(k.hips, hips, d, quick);
    chase(k.twist, -0.35 * clamp(m.look, -60, 60) * rest + 20 * duck, d); // ambil batu: bahu kanannya maju
    chase(k.roll, -1.1 * sway * rest, d);
    chase(k.side, 0.018 * sway * rest, d);
    chase(k.sink, sink, d);
    chase(k.eye, follows, d, fall ? 26 : 12);
    chase(k.look, -clamp(m.look, -75, 75), d);
    chase(k.nod, clamp(-m.nod, -34, 40) * 0.8, d);
    chase(k.back, m.back, d);
    chase(k.walk, w, d);
    chase(k.run, r * w, d);
    U = k.run.v;
    A = Math.max(0, k.walk.v - U);
    const ph = m.gait * Math.PI,
      cs = Math.cos(ph); // 1: numpu di kaki kanan
    sn = Math.sin(ph);

    // badan. Matanya selalu di titik kamera, jadi pinggulnya yang mundur kalau badannya condong
    euler(Q.hips, -sn * (4 * A + 8 * U), k.hips.v + 0.25 * breath, -cs * (1.8 * A + 1.2 * U) - k.roll.v * 0.8);
    euler(
      Q.chest,
      k.twist.v + sn * (3 * A + 7 * U),
      k.lean.v + 0.6 * breath * (1 - 0.6 * k.walk.v) + U * 1.5 * Math.cos(2 * ph),
      cs * (2.6 * A + 1.8 * U) + k.roll.v,
    );
    Q.spine.slerpQuaternions(Q.hips, Q.chest, 0.5);
    euler(Q.head, k.look.v + k.twist.v * 0.3, k.nod.v, k.roll.v * 0.4 + cs * 0.8 * A);
    body.offset.set(0, 0, 0);
    chain();
    const z = -k.back.v - eye.z;
    ref = z + 0.04;

    // lutut nahan pas mendarat
    if (air) hit = Math.max(0, -m.vy);
    else if (wasAir && !fall) dipV = -1.15 * Math.min(1.7, hit);
    for (let i = 0; i < 4; i++) {
      dipV += (-dip * 78 - dipV * 10.5) * (dt / 4);
      dip += dipV * (dt / 4);
    }
    m.dip = dip;

    // kaki
    if (fresh || (!fall && !up && Math.hypot(LL.foot.x - ox, LL.foot.z - oz) > 1.9 && !air))
      for (const { s, foot: f } of sides) {
        f.x = wx(ref, s * 0.17);
        f.z = wz(ref, s * 0.17);
        f.y = floor(f.x, f.z);
        f.a = yaw - s * 8;
        f.tip = 0;
        f.u = 1;
        f.on = true;
      }
    if (wasAir && !air && !fall) for (const o of sides) if (v < 0.6 || Math.abs(phase(m.gait, o.s)) <= touch(v)) land(o.foot);
    if (fall) tumble(m.t, began);
    else if (up) climb(m.t, began, dt);
    else if (knee) kneel(knee, began);
    else if (air) dangle(m, dt);
    else if (walking) stride(m, v, dt);
    else if (wasWalk) {
      for (const { foot: f } of sides) if (!f.on) lift(f, 0.03, 0.3);
      idle(dt, 0.17, 8, ref, ref);
    } else if (duck > 0.02 && duck >= wasDuck) {
      // kaki kanan mundur sejauh yang kejangkau, makin jauh begitu pinggulnya turun
      const far = Math.sqrt(Math.max(0.02, RR.leg.max ** 2 - (hipY - 0.2) ** 2));
      idle(dt, 0.15, 5, -0.34, Math.max(-1.26, hipZ - far + 0.12));
      chase(k.toe, RR.foot.on ? 48 * smooth(0.25, 0.9, duck) : 0, dt); // lutut kanan turun, ujung sepatunya tetap napak
      RR.foot.tip = Math.max(RR.foot.tip, k.toe.v);
    } else idle(dt, 0.17, 8, ref, ref);
    // kaki yang di depan jadi tumpuan pas mulai jalan. Yang di belakang melangkah duluan
    if (v > 0.02 && !walking && !air) {
      const ahead = (f) => (f.x - ox) * m.vx + (f.z - oz) * m.vz;
      m.lead = !LL.foot.on ? 0 : !RR.foot.on || ahead(LL.foot) > ahead(RR.foot) + 0.002 ? 1 : 0;
    } else if (walking) m.lead = sn > 0 ? 0 : 1;

    // tinggi pinggul: dari kaki, atau dari mata
    chase(k.base, air || up ? 0 : floor(ox + fx * ref, oz + fz * ref) - floor(ox, oz), d);
    const legs = k.base.v - k.sink.v + bob(m.gait, Math.max(v, 0.2)) * k.walk.v + dip;
    body.offset.set(k.side.v - cs * (0.026 * A + 0.014 * U), legs + (m.eye - 0.02 - eye.y - legs) * k.eye.v, z);
    chain();
    // kakinya nggak nyampe: badannya yang turun, bukan kakinya yang ngambang. Naiknya lagi pelan
    sag = Math.max(leg(LL), leg(RR), sag * Math.exp(-dt * 6) - 0.0005);
    if (sag > 0) {
      body.offset.y -= sag;
      chain();
      leg(LL);
      leg(RR);
    }
    arm(LL, m, w, r, d);
    arm(RR, m, w, r, d);
    body.still =
      !fresh && rest > 0.99 && LL.foot.on && RR.foot.on && Math.abs(k.lean.d) + Math.abs(k.look.d) < 1 && Math.abs(dipV) < 0.01;
    fresh = false;
    wasAir = air;
    wasWalk = walking;
    wasMode = knee ? 'lutut' : m.mode;
    wasDuck = duck;
    hipY = P.thighR.y;
    hipZ = P.thighR.z;
  }
  return body;
}
