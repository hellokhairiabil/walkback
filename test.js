// Tes aturan main, tanpa browser: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as R from './public/rules.js';
import { TIMES } from './public/langit.js';
import * as V from './public/teleskop.js';
import * as O from './public/orbit.js';
import { Matrix4, Vector3 } from './public/three.js';

const { CFG: C } = R,
  DT = 1 / 60,
  D = Math.PI / 180;
const maps = new Map();
const mapOf = (seed) => maps.get(seed) || maps.set(seed, R.makeMap(seed)).get(seed);
const flat = () => {
  const m = { seed: 0, salt: 0, craters: [], rocks: [], grid: new Map(), h: new Float32Array(R.AREA.nx * R.AREA.nz) };
  return m;
};
const put = (m, x, z, r) => {
  const o = { id: m.rocks.length, x, z, r },
    k = Math.floor(x / 4) + ',' + Math.floor(z / 4);
  m.rocks.push(o);
  m.grid.set(k, [...(m.grid.get(k) || []), o]);
};
const run = (S, I, sec) => {
  for (let i = 0; i < Math.round(sec / DT) && !S.end; i++) R.step(S, typeof I === 'function' ? I(S) : I, DT);
  return S;
};
const W = { yaw: 270, go: 0.5 },
  L = { yaw: 270, go: 1 },
  STOP = { yaw: 270, go: 0 };

// ---------- pemain buatan ----------
// see: peluang sadar ada batu di depan. look: sejauh apa lihat ke depan. crowd: sebanyak apa batu sebelum milih pelan
function bot(seed, B, S = R.newRound(mapOf(seed))) {
  const r = R.rng(seed * 31 + 7),
    seen = new Map();
  let steer = 0;
  const go = (p, reach, mode, stop) => {
    let hop = false;
    while (!S.end) {
      const dx = p.x - S.x,
        dz = p.z - S.z,
        d = Math.hypot(dx, dz),
        v = Math.hypot(S.vx, S.vz);
      if (d < reach && v < 0.45 && !S.air && S.mode === 'main') return true;
      if (stop && stop()) return false;
      let ux = dx / d,
        uz = dz / d,
        want = mode.run ? 1 : 0.5;
      if (mode.look) {
        let push = 0,
          crowd = 0;
        for (const o of R.rocksNear(S.map, S.x + (ux * mode.look) / 2, S.z + (uz * mode.look) / 2, mode.look / 2 + 1)) {
          const px = o.x - S.x,
            pz = o.z - S.z,
            f = px * ux + pz * uz,
            s = px * -uz + pz * ux,
            w = o.r + 0.75;
          if (f < 0.2 || f > mode.look) continue;
          crowd++;
          if (!seen.has(o.id)) seen.set(o.id, r());
          if (seen.get(o.id) > (v > 1.4 ? mode.see : 0.98)) continue;
          if (Math.abs(s) < w) push += (s >= 0 ? -1 : 1) * (1.35 - Math.abs(s) / w) * (1 - f / (mode.look * 1.2));
        }
        const e = 2.4,
          g = R.slope(S.map, S.x + ux * e, S.z + uz * e);
        if (crowd > mode.crowd || (Math.hypot(g.x, g.z) > C.slip * 0.8 && mode.see > 0.7)) want = 0.5;
        steer += (push - steer) * 0.12;
        const a = R.clamp(steer * 1.5, -0.9, 0.9);
        [ux, uz] = [ux * Math.cos(a) - uz * Math.sin(a), ux * Math.sin(a) + uz * Math.cos(a)];
      }
      const brake = Math.sqrt(2 * C.grip * Math.max(0, d - reach * 0.5)); // ngerem sebelum sampai, terus lepas
      want = d < reach ? 0 : Math.min(want, brake <= C.walk ? brake / 2 : 0.5 + (brake - 1) / 2);
      hop = !!mode.hop && !S.air && S.rest <= 0 && v > 1.6;
      R.step(S, { yaw: R.bearing(ux, uz), go: want, jump: hop }, DT);
      if (S.t > 2000) return false;
    }
    return false;
  };
  const hold = () => {
    const n = S.got.length;
    while (!S.end && S.got.length === n && S.mode !== 'naik') {
      R.step(S, { yaw: S.yaw, go: 0, hold: true }, DT);
      if (!R.target(S) && S.mode === 'main' && S.got.length === n) break;
    }
  };
  const dist = () => Math.hypot(S.x, S.z),
    turn = B.turn && (() => S.o2 - (B.turn === 'kuning' ? R.needWalk : R.needRun)(dist()) < 0.4);
  for (const k of typeof B.plan === 'function' ? B.plan(S) : B.plan) {
    if (!go(S.map.craters[k].spot, C.reach * 0.8, B, turn)) break;
    hold();
  }
  if (go({ x: 0, z: 0 }, C.ladder * 0.8, { ...B, ...B.home })) {
    S.far = Math.max(S.far, 9);
    while (!S.end) R.step(S, { yaw: S.yaw, go: 0, hold: true }, DT);
  }
  return S.end;
}
const WALK = { run: false, look: 5, crowd: 99, see: 1 },
  RUN = { run: true, look: 6.5, crowd: 2, see: 0.85 };
// taksiran di kepala pemain yang mikir: jarak lurus, lari, tanpa jatuh
const PLANS = [
  [0],
  [1],
  [2],
  [0, 1],
  [1, 0],
  [0, 2],
  [2, 0],
  [1, 2],
  [2, 1],
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];
const cost = (S, p) => {
  let x = 0,
    z = 0,
    o = C.climbCost;
  for (const q of [...p.map((k) => S.map.craters[k].spot), { x: 0, z: 0 }]) {
    o += ((Math.hypot(q.x - x, q.z - z) * 1.03) / 1.9 + 1.8) * R.burn(1.95);
    [x, z] = [q.x, q.z];
  }
  return o + p.length * C.takeTime * C.idle;
};
const worth = (p) => p.reduce((a, k) => a + C.craters[k].value, 0);
const plan = (spare) => (S) =>
  PLANS.filter((p) => cost(S, p) < 100 - spare).sort((a, b) => worth(b) - worth(a) || cost(S, a) - cost(S, b))[0] || [0];
const BOTS = {
  'asal gas, yang terjauh': { run: true, look: 0, plan: [2] },
  'lari terus, jarang lihat jalan': { run: true, look: 4, crowd: 99, see: 0.6, plan: [2, 1] },
  'spam lompat sambil lari': { run: true, look: 0, hop: true, plan: [2] },
  'jalan terus, kawah dekat': { ...WALK, plan: [0] },
  'jalan terus, kawah tengah': { ...WALK, plan: [1] },
  'jalan terus, kawah jauh': { ...WALK, plan: [2] },
  'mikir, nyisain buat dua kali jatuh': { ...RUN, plan: plan(16) },
  'serakah, ngabisin sampai mepet': { ...RUN, plan: plan(3) },
  'balik JALAN pas tanda kuning': { ...RUN, turn: 'kuning', home: WALK, plan: [2, 1, 0] },
  'balik LARI pas tanda merah': { ...RUN, turn: 'merah', plan: [2, 1, 0] },
};
const N = +process.env.N || 40;
const results = {};
const all = (name) => (results[name] ||= Array.from({ length: N }, (_, i) => bot(i + 1, BOTS[name])));
const share = (name, f = (e) => e.home) => (100 * all(name).filter(f).length) / N;
const mean = (name, f, only = () => true) => {
  const a = all(name).filter(only);
  return a.reduce((s, e) => s + f(e), 0) / (a.length || 1);
};
if (process.env.TABEL)
  test('tabel', () => {
    console.table(
      Object.keys(BOTS).map((k) => ({
        gaya: k,
        'pulang %': Math.round(share(k)),
        nilai: +mean(k, (e) => e.score).toFixed(1),
        'sisa O2': +mean(
          k,
          (e) => e.o2,
          (e) => e.home,
        ).toFixed(0),
        jatuh: +mean(k, (e) => e.falls).toFixed(1),
        detik: +mean(k, (e) => e.t).toFixed(0),
        sebab: Object.entries(all(k).reduce((a, e) => ((a[e.cause || '-'] = (a[e.cause || '-'] || 0) + 1), a), {}))
          .map(([a, b]) => a + ' ' + b)
          .join(', '),
      })),
    );
  });

// ---------- gerak ----------
test('jalan 1 m/detik, lari 2 m/detik', () => {
  assert.ok(Math.abs(Math.hypot(run(R.newRound(flat()), W, 4).vx) - 1) < 0.02);
  assert.ok(Math.abs(Math.hypot(run(R.newRound(flat()), L, 4).vx) - 2) < 0.02);
});
test('dari lari butuh sekitar 2 detik dan 2 meter buat berhenti', () => {
  const S = run(R.newRound(flat()), L, 5),
    x = S.x;
  let t = 0;
  while (Math.hypot(S.vx, S.vz) > 0.02) (R.step(S, STOP, DT), (t += DT));
  assert.ok(t > 1.8 && t < 2.1, `${t.toFixed(2)} detik`);
  assert.ok(x - S.x > 1.8 && x - S.x < 2.2, `${(x - S.x).toFixed(2)} meter`);
});
test('lompat naik 0,42 m, melayang 1,45 detik, di udara nggak bisa belok', () => {
  const S = run(R.newRound(flat()), L, 4);
  R.step(S, { ...L, jump: true }, DT);
  let top = 0,
    t = 0;
  const vz = S.vz;
  while (S.air) (R.step(S, { yaw: 0, go: 1 }, DT), (top = Math.max(top, S.alt - R.ground(S.map, S.x, S.z))), (t += DT));
  assert.ok(Math.abs(top - 0.42) < 0.02, `${top.toFixed(3)} m`);
  assert.ok(Math.abs(t - 1.45) < 0.04, `${t.toFixed(2)} detik`);
  assert.ok(Math.abs(S.vz - vz) < 0.02);
});
test('lari nyenggol batu = jatuh, jalan pelan nggak, kerikil nggak ada di daftar batu', () => {
  const m = flat();
  put(m, -6, 0.05, 0.25);
  assert.equal(run(R.newRound(m), L, 6).falls, 1);
  const S = run(R.newRound(m), W, 9);
  assert.equal(S.falls, 0);
  assert.ok(S.x < -6.4, 'kegeser lewat samping batu, nggak nyangkut');
  assert.ok(mapOf(1).rocks.every((o) => o.r >= C.tripRock));
});
test('nyerempet batu sambil jalan nggak nambah laju, dari sudut mana pun', () => {
  for (let s = -0.45; s <= 0.45; s += 0.03) {
    const m = flat();
    put(m, -3, s, 0.35);
    const S = R.newRound(m);
    let top = 0;
    run(S, () => ((top = Math.max(top, Math.hypot(S.vx, S.vz))), W), 8);
    assert.ok(top < C.walk + 0.01, `geser ${s.toFixed(2)} m: ${top.toFixed(2)} m/detik`);
  }
});
test('yang cuma jalan kaki nggak pernah jatuh', () => {
  for (const k of ['jalan terus, kawah dekat', 'jalan terus, kawah tengah', 'jalan terus, kawah jauh'])
    assert.equal(all(k).filter((e) => e.falls).length, 0, k);
});
test('batu bisa dilompatin, asal waktunya pas', () => {
  const leap = (from) => {
    const m = flat();
    put(m, -8, 0, 0.3);
    return run(R.newRound(m), (S) => ({ ...L, jump: S.x < from && !S.jumps }), 7);
  };
  assert.equal(leap(-6.6).falls, 0);
  assert.equal(leap(-5.2).falls, 1, 'kecepetan: mendarat di batunya');
});
test('jatuh makan 6 detik dan sekitar 8% oksigen, terus bisa jalan lagi', () => {
  const m = flat();
  put(m, -4, 0, 0.3);
  const S = R.newRound(m);
  while (!S.falls) R.step(S, L, DT);
  const o = S.o2 + C.fallCost;
  let t = 0;
  while (S.mode === 'jatuh') (R.step(S, L, DT), (t += DT));
  assert.ok(Math.abs(t - 6) < 0.05);
  assert.ok(o - S.o2 > 7.5 && o - S.o2 < 8.8, (o - S.o2).toFixed(1));
  assert.ok(run(S, L, 5).x < -6);
});

// ---------- oksigen ----------
test('lari lebih boros per detik, lebih irit per meter, dan sekali jatuh ngehapus untungnya di 40 meter', () => {
  assert.ok(R.burn(2) > R.burn(1) && R.burn(1) > R.burn(0));
  assert.ok(R.burn(2) / 2 < R.burn(1));
  assert.ok(C.fallCost + C.fallTime * C.idle > 40 * (R.burn(1) - R.burn(2) / 2));
});
test('diem aja: habis sendiri di sekitar 5 menit, sebabnya kebanyakan diem', () => {
  const S = run(R.newRound(flat()), STOP, 400);
  assert.equal(S.end.home, false);
  assert.ok(S.t > 280 && S.t < 300, `${S.t.toFixed(0)} detik`);
  assert.equal(S.end.cause, 'diem');
});

// ---------- peta ----------
test('peta sama kalau seed sama, beda kalau seed beda', () => {
  const a = R.makeMap(7),
    b = R.makeMap(8);
  assert.deepEqual(R.makeMap(7).craters, a.craters);
  assert.notDeepEqual(a.craters, b.craters);
  assert.ok(a.h.some((v, i) => v !== b.h[i]));
});
test('dari tangga, suar terdekat selalu kelihatan dan nggak ada batu di kaki', () => {
  for (let i = 1; i <= N; i++) {
    const m = mapOf(i),
      p = m.craters[0].spot,
      eye = { x: 0, z: 0, y: R.ground(m, 0, 0) + 1.7 };
    assert.ok(R.sees(m, eye, { ...p, y: R.ground(m, p.x, p.z) + R.POLE }), `peta ${i}`);
    assert.ok(m.rocks.every((o) => Math.hypot(o.x, o.z) > 5));
  }
});
test('semua batu incaran di sisi barat, dan letaknya beda-beda', () => {
  const side = new Set();
  for (let i = 1; i <= N; i++)
    for (const c of mapOf(i).craters) {
      const w = R.where({ x: 0, z: 0 }, c.spot);
      assert.ok(Math.abs(w.angle) < 45);
      if (c.id === 2) side.add(w.text);
    }
  assert.ok(side.size >= 3, [...side].join(', '));
});

// ---------- tanda pulang ----------
const goHome = (S, B) => bot(S.map.seed, { ...B, plan: [] }, S);
test('tanda jujur: balik jalan kaki sebelum kuning atau lari tanpa jatuh sebelum merah selalu sempat', () => {
  for (const [B, need] of [
    [WALK, R.needWalk],
    [RUN, R.needRun],
  ])
    for (let i = 1; i <= N; i++)
      for (const c of mapOf(i).craters) {
        const S = R.newRound(mapOf(i));
        Object.assign(S, { x: c.spot.x, z: c.spot.z, far: c.d, o2: need(Math.hypot(c.spot.x, c.spot.z)) });
        const e = goHome(S, B);
        if (!e.falls) assert.ok(e.home, `peta ${i} kawah ${c.name} ${B.run ? 'lari' : 'jalan'}`);
      }
});
test('makin jauh, dua tandanya makin tinggi, dan merah selalu di bawah kuning', () => {
  for (let d = 0; d < 160; d += 5) {
    assert.ok(R.needRun(d) <= R.needWalk(d));
    assert.ok(R.needWalk(d + 5) > R.needWalk(d));
  }
});

// ---------- main asal kalah, main mikir menang ----------
test('main asal jarang pulang', () => {
  assert.ok(share('asal gas, yang terjauh') <= 25, `${share('asal gas, yang terjauh')}%`);
  assert.ok(share('lari terus, jarang lihat jalan') <= 15);
  assert.ok(share('spam lompat sambil lari') <= 5);
  assert.equal(share('jalan terus, kawah jauh'), 0);
});
test('main mikir hampir selalu pulang, dan nilainya lebih gede dari main aman', () => {
  assert.ok(share('mikir, nyisain buat dua kali jatuh') >= 88, `${share('mikir, nyisain buat dua kali jatuh')}%`);
  assert.ok(share('jalan terus, kawah dekat') === 100);
  const s = (k) => mean(k, (e) => e.score);
  assert.ok(s('mikir, nyisain buat dua kali jatuh') > s('jalan terus, kawah tengah'));
  assert.ok(s('jalan terus, kawah tengah') > s('jalan terus, kawah dekat'));
});
test('serakah lebih sering gagal daripada mikir, tapi batu terjauh bisa didapat', () => {
  assert.ok(share('serakah, ngabisin sampai mepet') < share('mikir, nyisain buat dua kali jatuh'));
  assert.ok(all('serakah, ngabisin sampai mepet').some((e) => e.home && e.got.includes(2)));
});
test('nggak ada satu urutan yang selalu paling bagus', () => {
  const best = {};
  for (let i = 1; i <= 80; i++) {
    const p = plan(10)({ map: mapOf(i) }).join('');
    best[p] = (best[p] || 0) + 1;
  }
  assert.ok(Object.keys(best).length >= 3 && Math.max(...Object.values(best)) < 56, JSON.stringify(best));
});

// ---------- sudut-sudut ----------
test('pulang tanpa batu tetap dihitung pulang, nilainya nol', () => {
  const S = run(R.newRound(flat()), W, 12);
  Object.assign(S, { x: 1, z: 0, vx: 0, vz: 0 });
  run(S, { ...STOP, hold: true }, 5);
  assert.deepEqual([S.end.home, S.end.score], [true, 0]);
});
test('baru mulai, tombol naik belum muncul', () => assert.equal(R.target(R.newRound(flat())), null));
test('ambil batu harus ditahan 3 detik sambil berhenti', () => {
  const S = R.newRound(mapOf(1)),
    p = S.map.craters[0].spot;
  Object.assign(S, { x: p.x + 1, z: p.z, far: 50 });
  run(S, { ...STOP, hold: true }, 2);
  assert.equal(S.got.length, 0);
  run(S, STOP, 2);
  run(S, { ...STOP, hold: true }, 2.5);
  assert.equal(S.got.length, 0, 'dilepas di tengah, ulang dari awal');
  run(S, { ...STOP, hold: true }, 0.7);
  assert.deepEqual(S.got, [0]);
});
test('oksigen habis di tengah tangga = nggak pulang', () => {
  const S = R.newRound(flat());
  Object.assign(S, { far: 50, o2: 2 });
  run(S, { ...STOP, hold: true }, 9);
  assert.equal(S.end.home, false);
});
test('nggak bisa mentok: jalan acak 6 menit, terus tetap bisa pulang', () => {
  for (let i = 1; i <= 12; i++) {
    const S = R.newRound(mapOf(i)),
      r = R.rng(i);
    S.o2 = 1e6;
    let yaw = 270;
    for (let k = 0; k < 90; k++) {
      yaw = 200 + 140 * r();
      run(S, { yaw, go: r() < 0.5 ? 0.5 : 1, jump: r() < 0.3 }, 4);
    }
    const e = goHome(S, WALK);
    assert.ok(e && e.home, `peta ${i}`);
  }
});
test('dari dasar tiap kawah bisa keluar', () => {
  for (let i = 1; i <= 12; i++)
    for (const c of mapOf(i).craters) {
      const S = R.newRound(mapOf(i));
      Object.assign(S, { x: c.x, z: c.z, far: 99, o2: 1e6 });
      assert.ok(goHome(S, WALK).home, `peta ${i} ${c.name}`);
    }
});
test('nggak bisa keluar dari area main atau nembus modul', () => {
  const m = mapOf(2);
  for (const yaw of [0, 90, 180, 270]) {
    const S = R.newRound(m);
    S.o2 = 1e6;
    run(S, { yaw, go: 0.5 }, 260);
    assert.ok(S.x > R.AREA.x0 && S.x < 39 && Math.abs(S.z) < 128, `${S.x} ${S.z}`);
    assert.ok(Math.hypot(S.x - R.LANDER.x, S.z - R.LANDER.z) > 2.5);
  }
});
test('60 Hz dan 120 Hz hasilnya nyaris sama', () => {
  const go = (dt) => {
    const S = R.newRound(mapOf(3));
    for (let t = 0; t < 40; t += dt) R.step(S, { yaw: 268, go: 0.5 }, dt);
    return S;
  };
  const a = go(1 / 60),
    b = go(1 / 120);
  assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 0.5 && Math.abs(a.o2 - b.o2) < 0.3);
});
test('arah pakai Bumi', () => {
  const o = { x: 0, z: 0 },
    at = (az, d = 50) => ({ x: Math.sin(az * D) * d, z: -Math.cos(az * D) * d });
  assert.equal(R.where(o, at(266)).text, 'lurus ke Bumi');
  assert.equal(R.where(o, at(254)).text, 'agak kiri Bumi');
  assert.equal(R.where(o, at(300)).text, 'kanan Bumi');
  assert.equal(R.where(o, at(90)).text, 'punggungin Bumi');
  assert.equal(R.where(o, at(120)).text, 'punggungin Bumi, agak ke kanan');
});
test('kalau gagal, sebabnya nyambung', () => {
  const causes = (k) =>
    all(k)
      .filter((e) => !e.home)
      .map((e) => e.cause);
  assert.ok(causes('asal gas, yang terjauh').filter((c) => c === 'jatuh').length > causes('asal gas, yang terjauh').length * 0.7);
  assert.ok(causes('jalan terus, kawah jauh').every((c) => c === 'pelan' || c === 'telat'));
  assert.ok(causes('spam lompat sambil lari').filter((c) => c === 'lompat').length > N * 0.7);
});

// ---------- santai ----------
test('santai: 20 menit jalan, lari, lompat, dan jatuh, oksigennya tetap penuh', () => {
  const S = R.newRound(mapOf(4), true),
    r = R.rng(4);
  for (let k = 0; k < 300; k++) run(S, { yaw: 360 * r(), go: r(), jump: r() < 0.3 }, 4);
  assert.ok(S.falls > 0 && S.jumps > 0 && S.t > 1190);
  assert.deepEqual([S.o2, S.zone, S.end], [100, 'jalan', null]);
  assert.ok(!S.events.some((e) => e.type === 'tanda' || e.type === 'habis'));
});
test('santai: naik tangga = selesai', () => {
  const S = R.newRound(flat(), true);
  S.far = 50;
  run(S, { ...STOP, hold: true }, 9);
  assert.equal(S.end.home, true);
});

// ---------- langit ----------
const vec = (ra, dec) => [Math.cos(dec * D) * Math.cos(ra * D), Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  apart = (a, b) => Math.acos(dot(a, b) / Math.hypot(...a) / Math.hypot(...b)) / D;
test('bintang di berkasnya cocok sama koordinat yang udah umum diketahui', () => {
  const b = fs.readFileSync(new URL('./public/bintang.bin', import.meta.url));
  for (const [name, mag, ra, dec] of [
    ['Sirius', -1.44, 101.287, -16.716],
    ['Vega', 0.03, 279.235, 38.784],
    ['Altair', 0.76, 297.696, 8.868],
    ['Antares', 1.06, 247.352, -26.432],
    ['Deneb', 1.25, 310.358, 45.28],
  ]) {
    let near = 180;
    for (let i = 0; i < b.length; i += 8)
      if (Math.abs(b[i + 6] / 25 - 2 - mag) < 0.03)
        near = Math.min(
          near,
          apart(
            [0, 2, 4].map((k) => b.readInt16LE(i + k)),
            vec(ra, dec),
          ),
        );
    assert.ok(near < 0.05, `${name} meleset ${near.toFixed(2)} derajat`);
  }
});
test('Bumi dan Matahari di langit cocok sama data posisi dari NASA', () => {
  // dari metadata foto EPIC epic_1b_20260615041138, km, J2000. Dilihat dari permukaan, bukan pusat Bulan, jadi boleh beda sampai 0,3 derajat
  const moon = [34217, 313647, 167549],
    sun = [16588470, 138581582, 60072857],
    { frame, earth, sun: s, deg } = TIMES.malam,
    turn = (v) => frame.map((r) => dot(r, v));
  assert.ok(apart(turn(moon.map((x) => -x)), earth) < 0.3);
  assert.ok(apart(turn(sun.map((x, i) => x - moon[i])), s) < 0.3);
  assert.ok(Math.abs((2 * Math.asin(6371 / Math.hypot(...moon))) / D - deg) < 0.015);
});
test('arah timur, atas, dan selatan tegak lurus, nggak kebalik', () => {
  for (const { frame: f, axis, lon0, sun, earth } of Object.values(TIMES)) {
    for (const v of [...f, axis, lon0, sun, earth]) assert.ok(Math.abs(Math.hypot(...v) - 1) < 1e-4);
    assert.ok(Math.abs(dot(f[0], f[1])) < 1e-4 && Math.abs(dot(f[1], f[2])) < 1e-4 && Math.abs(dot(axis, lon0)) < 1e-4);
    const [a, b] = f;
    assert.ok(dot([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], f[2]) > 0.999);
  }
  assert.ok(TIMES.siang.sun[1] > 0.3 && TIMES.malam.sun[1] < -0.3, 'malam: Matahari di bawah cakrawala');
});

// ---------- teleskop ----------
const bola = Object.fromEntries(Object.entries(TIMES).map(([k, t]) => [k, V.globe(t)]));
test('teleskop: titik di piringan Bumi dan lintang bujurnya bolak-balik cocok', () => {
  for (const g of Object.values(bola))
    for (const [lat, lon] of [V.JAWA, [-6.2, 106.8], [35, 105], [20, 80], [0, 140], [-25, 130]]) {
      const p = V.spot(g, lat, lon),
        q = V.under(g, p.x, p.y);
      assert.ok(p.seen, `${lat},${lon} harusnya kelihatan dari Bulan`);
      assert.ok(Math.abs(q.lat - lat) < 1e-6 && Math.abs(q.lon - lon) < 1e-6);
    }
  assert.equal(V.under(bola.malam, 1.1, 0), null, 'di luar Bumi');
  assert.ok(!V.spot(bola.malam, 40, -75).seen, 'New York ada di sisi belakang');
});
test('teleskop: tengah Bumi pas di bawah Bulan, sesuai data NASA', () => {
  const moon = [34217, 313647, 167549]; // posisi Bulan di metadata foto EPIC
  const mid = V.under(bola.malam, 0, 0);
  assert.ok(Math.abs(mid.lat - Math.asin(moon[2] / Math.hypot(...moon)) / D) < 0.4, `lintang ${mid.lat}`);
});
test('teleskop: utara di atas, timur di kanan', () => {
  for (const g of Object.values(bola)) {
    const jakarta = V.spot(g, -6.2, 106.8),
      surabaya = V.spot(g, -7.25, 112.75),
      pontianak = V.spot(g, 0, 109.3);
    assert.ok(surabaya.x > jakarta.x && pontianak.y > jakarta.y);
  }
});
test('teleskop: zoom nggak pernah lebih jauh dari tajamnya foto', () => {
  assert.ok(Math.abs(V.sharpest({ lat: V.JAWA[0], lon: V.JAWA[1] }, 2) - V.ZOOM.max) < 1e-9);
  assert.equal(V.sharpest({ lat: 35, lon: 105 }, 2), V.ZOOM.foto, 'Cina cuma ada di foto utuh');
  assert.equal(V.sharpest({ lat: V.JAWA[0], lon: V.JAWA[1] }, 1), V.ZOOM.foto, 'foto dekatnya belum ada');
  assert.equal(V.sharpest(null, 0), V.ZOOM.kecil);
  // satu piksel foto nggak boleh jadi lebih dari 3 piksel layar HP
  const km = (px) => (67 / 390 / 350 / px) * bola.malam.far * 6371;
  assert.ok(2.07 / km(V.ZOOM.max) < 3 && 7.6 / km(V.ZOOM.foto) < 3, `${2.07 / km(V.ZOOM.max)}, ${7.6 / km(V.ZOOM.foto)}`);
});
test('teleskop: penggeser dan zoom bolak-balik cocok', () => {
  for (const u of [0, 0.3, 1]) assert.ok(Math.abs(V.toSlide(V.toZoom(u)) - u) < 1e-9);
  assert.equal(V.toZoom(0), V.ZOOM.min);
  assert.ok(Math.abs(V.toZoom(1) - V.ZOOM.max) < 1e-9);
});

// ---------- stasiun ----------
const stasiunDi = (t) => {
  const m = O.station(t, new Matrix4()),
    [x, y, z] = [0, 1, 2].map((k) => new Vector3().setFromMatrixColumn(m, k));
  return { x, y, z, lat: O.latlon(y)[0], lon: O.latlon(y)[1] };
};
test('stasiun: kanan, atas, belakang tegak lurus dan nggak kebalik', () => {
  for (const t of [0, 100, O.PASS]) {
    const { x, y, z } = stasiunDi(t);
    for (const v of [x, y, z]) assert.ok(Math.abs(v.length() - 1) < 1e-6);
    assert.ok(new Vector3().crossVectors(x, y).dot(z) > 1 - 1e-6);
  }
});
test('stasiun: terbang ke timur laut, lewat Semarang, sekencang ISS', () => {
  const near = (lat, lon) =>
    Math.min(...Array.from({ length: O.PASS }, (_, t) => stasiunDi(t).y.angleTo(O.place(lat, lon)) * O.R));
  assert.ok(near(-6.97, 110.42) < 20, `Semarang ${near(-6.97, 110.42).toFixed(0)} km`);
  assert.ok(near(-6.2, 106.85) < 400 && near(-7.25, 112.75) < 300, 'Jakarta dan Surabaya kelihatan di kiri dan kanan');
  const a = stasiunDi(10),
    b = stasiunDi(11);
  assert.ok(b.lat > a.lat && b.lon > a.lon);
  const orbit = (a.y.angleTo(b.y) * (O.R + O.ALT)) / 1; // km per detik, dibanding Bumi yang muter
  assert.ok(orbit > 7.2 && orbit < 7.5, `${orbit}`);
  assert.ok(a.z.dot(b.y.clone().sub(a.y).normalize()) < -0.99, 'hadap depan = arah terbang');
});
test('stasiun: semua yang kelihatan sampai cakrawala ada di peta', () => {
  const far = Math.acos(O.R / (O.R + O.ALT)) / D;
  for (const t of [0, 90, 180, 270, O.PASS]) {
    const { lat, lon } = stasiunDi(t),
      [x, y, w, h] = O.FAR;
    assert.ok(lat - far > y && lat + far < y + h, `lintang ${lat}`);
    assert.ok(
      lon - far / Math.cos((Math.abs(lat) + far) * D) > x - 3 && lon + far / Math.cos((Math.abs(lat) + far) * D) < x + w + 3,
      `bujur ${lon}`,
    );
  }
});
test('stasiun: Matahari di tempat yang bener menurut data NASA', () => {
  const sun = [16588470, 138581582, 60072857], // J2000, jam 04.06.49 UTC, dari metadata foto EPIC
    n = (Date.parse('2026-06-15T04:06:49Z') - Date.UTC(2000, 0, 1, 12)) / 864e5,
    want = O.place(Math.asin(sun[2] / Math.hypot(...sun)) / D, (Math.atan2(sun[1], sun[0]) - O.spin(n)) / D);
  // koordinat J2000 dan koordinat hari itu beda sekitar 0,37 derajat, soalnya sumbu Bumi goyang pelan
  assert.ok(O.sunAt(n, new Vector3()).angleTo(want) / D < 0.4);
  const tinggi = (jam) => Math.asin(stasiunDi(85).y.dot(O.sunAt(O.HOURS[jam] + 85 / 86400, new Vector3()))) / D;
  assert.ok(
    tinggi('siang') > 35 && Math.abs(tinggi('senja')) < 4 && tinggi('malam') < -30,
    `${tinggi('siang')}, ${tinggi('senja')}, ${tinggi('malam')}`,
  );
});

// dua hal ini boleh dihitung beda-beda sama tiap kartu grafis: pow dari angka minus, dan smoothstep yang batasnya kebalik
test('shader: nggak pakai hitungan yang hasilnya nggak pasti', () => {
  for (const f of ['scene', 'orbit', 'bintang', 'stasiun']) {
    const code = fs.readFileSync(new URL(`./public/${f}.js`, import.meta.url), 'utf8');
    for (const [all, a, b] of code.matchAll(/smoothstep\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,/g))
      assert.ok(+a < +b, `${f}.js: ${all}`);
    assert.ok(!/pow\([^;]*?, 2\.0\)/.test(code), `${f}.js: pow(x, 2.0), pakai x * x`);
  }
});

test('Dekat Bumi: ukuran unduhan yang ditulis di layar cocok sama aslinya', () => {
  const dir = new URL('./public/orbit/', import.meta.url),
    mb = fs.readdirSync(dir).reduce((n, f) => n + fs.statSync(new URL(f, dir)).size, 0) / 1e6,
    said = +fs.readFileSync(new URL('./public/app.js', import.meta.url), 'utf8').match(/sekitar (\d+) MB/)[1];
  assert.ok(Math.abs(mb - said) <= 0.7, `aslinya ${mb.toFixed(1)} MB, ditulis ${said} MB`);
});
