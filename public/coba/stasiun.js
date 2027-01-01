// PROTOTIPE, salinan stasiun.js yang kameranya bisa dipinjem buat siaran di layar lengan. Dibuang nanti.
// Di stasiun luar angkasa. Bumi-nya dari orbit.js, di sini ditambah stasiun ISS, bintang, cahaya, petir, dan mata pemain.
import * as T from '../three.js';
import { gl } from '../scene.js';
import { ALT, HOURS, PASS, R, STORMS, latlon, makeEarth, place, spin, station, sunAt } from '../orbit.js';
import { milkyDome, starPoints, starUniforms } from '../bintang.js';
import { TIMES } from '../langit.js';

const D = Math.PI / 180,
  clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  smooth = (a, b, v) => ((v = clamp((v - a) / (b - a), 0, 1)), v * v * (3 - 2 * v)),
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- adegan ----------
const inside = new T.Scene(), // stasiunnya, satuan meter, sumbunya nempel di stasiun
  heaven = new T.Scene(), // bintang, sumbunya nempel di Bumi
  cam = new T.PerspectiveCamera(60, 1, 0.03, 400),
  starCam = new T.PerspectiveCamera(60, 1, 10, 3000),
  sunlight = new T.DirectionalLight(0xffffff, 0),
  glow = new T.HemisphereLight(0x000000, 0xffffff, 0), // pantulan Bumi dari bawah
  torch = new T.PointLight(0xfff0dc, 0, 14, 1.6), // lampu helm, cuma nyala pas gelap
  starU = starUniforms(),
  stars = new T.Group(),
  milky = new T.Group();
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
Object.assign(sunlight.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 120 });
sunlight.shadow.bias = -0.0004;
sunlight.shadow.normalBias = 0.03;
inside.add(sunlight, sunlight.target, glow, torch);
stars.matrixAutoUpdate = milky.matrixAutoUpdate = false;
heaven.add(milky, stars);

// Bumi digambar di kanvas kecil dulu, terus ditempel. Kalau HP-nya pelan, kanvas kecilnya yang dikecilin
const tiny = new T.WebGLRenderTarget(8, 8, { depthBuffer: false });
export const siaran = {
  on: false,
  kecil: false,
  k: 0,
  tanY: 0.435,
  aspect: 0.557,
  pos: new T.Vector3(0.1, 0.62, 0.25),
  q: new T.Quaternion(),
};
siaran.q.setFromRotationMatrix(
  new T.Matrix4().lookAt(siaran.pos, new T.Vector3(-0.36834, 0.26979, -0.56118), new T.Vector3(-0.1751, 0.93667, -0.30329)),
);
export const tinySize = (w, h) => tiny.setSize(w, h);
const small = new T.WebGLRenderTarget(8, 8, { depthBuffer: false }),
  paste = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: { uMap: { value: small.texture } },
      vertexShader: 'varying vec2 vQ; void main() { vQ = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'varying vec2 vQ; uniform sampler2D uMap; void main() { gl_FragColor = texture2D(uMap, vQ); }',
      transparent: true,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      depthTest: false,
      depthWrite: false,
    }),
  ),
  flat = new T.Scene();
paste.frustumCulled = false;
flat.add(paste);

let earth = null,
  spots = null,
  models = {},
  warmed = false,
  W = 1,
  H = 1,
  ratio = 1,
  detail = 0.62, // ketajaman Bumi, dibanding layar
  loading = null;
const glb = (url) =>
  new Promise((ok, no) =>
    new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder).load(
      url,
      (g) => ok(g.scene),
      undefined,
      () => no(new Error(url)),
    ),
  );
export function load() {
  loading ??= (async () => {
    earth ??= makeEarth(gl);
    const [where, iss, cupola] = await Promise.all([
      fetch('./orbit/tempat.json').then((r) => r.json()),
      glb('./orbit/iss.glb'),
      glb('./orbit/cupola.glb'),
      earth.load(),
    ]);
    spots = Object.fromEntries(where.map((s) => [s.nama, s]));
    for (const m of [iss, cupola])
      m.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = o.receiveShadow = o.material.name !== 'kaca';
        o.frustumCulled = true;
        if (m === cupola) o.material.side = T.DoubleSide; // tutup jendela bundar yang lagi kebuka itu cangkang, dari sini kelihatan dalamnya
      });
    models = { iss, cupola, shell: iss.getObjectByName('cupola-luar') };
    inside.add(iss, cupola);
    starPoints(starU).then(
      (m) => stars.add(m),
      () => {},
    );
    milkyDome(starU).then(
      (m) => milky.add(m),
      () => {},
    );
    set({});
    tick(0); // lampu dan pantulannya harus udah ada, biar shader yang disusun udah yang bener
    await Promise.all([earth.warm(small), gl.compileAsync(inside, cam)]);
    warmed = true;
  })().catch((e) => {
    loading = null; // boleh dicoba lagi
    throw e;
  });
  return loading;
}
export const ready = () => warmed;

// ---------- keadaan ----------
export const now = { hour: 'siang', spot: 'cupola', t: 30, yaw: 0, pitch: 0, fov: 60, dark: 0, sunUp: 0, fade: 0, flash: 0 };
let from = 30; // lewatan yang sekarang mulai di detik berapa
const base = new T.Quaternion(),
  turn = new T.Quaternion(),
  eul = new T.Euler(0, 0, 0, 'YXZ'),
  frame = new T.Matrix4(),
  m4 = new T.Matrix4(),
  sunE = new T.Vector3(),
  sunS = new T.Vector3(),
  lastSun = new T.Vector3(),
  v = new T.Vector3(),
  q = new T.Quaternion();
const indoors = () => now.spot.startsWith('cupola');
export function set(o) {
  Object.assign(now, o);
  if (!spots) return;
  const s = spots[now.spot];
  if (o.spot || !Object.keys(o).length) {
    m4.lookAt(v.set(...s.pos), new T.Vector3(...s.look), new T.Vector3(...s.up));
    base.setFromRotationMatrix(m4);
    now.yaw = now.pitch = 0;
    now.fov = s.fov;
    models.cupola.visible = indoors();
    if (models.shell) models.shell.visible = !indoors(); // dari dalam, kulit luarnya nutupin jendela
    lastSun.set(0, 0, 0);
  }
  if (o.hour) now.t = from = o.hour === 'senja' ? 0 : 30;
  if (o.hour) for (const f of flashes) f.until = 0;
}
export function look(dx, dy) {
  const k = (2 * Math.tan((now.fov * D) / 2)) / H / D; // yang di tengah layar nempel di jari
  now.yaw = indoors() ? clamp(now.yaw - dx * k, -75, 75) : now.yaw - dx * k;
  now.pitch = clamp(now.pitch + dy * k, indoors() ? -60 : -85, indoors() ? 70 : 85);
}
export const zoom = (k) => (now.fov = clamp(now.fov / k, 22, 75));

// ---------- petir: cuma di awan badai, yang puncaknya lebih dari 11 km ----------
const flashes = [0, 1, 2, 3].map(() => ({ until: 0, from: 0, hits: [], at: new T.Vector3(), power: 0 }));
let nextFlash = 0;
function strike(clock) {
  const f = flashes.find((x) => x.until < clock);
  if (!f) return;
  const under = v.setFromMatrixColumn(frame, 1).clone(),
    near = STORMS.map((s) => ({ s, p: place(s[0], s[1]) }))
      .map((o) => ({ ...o, d: o.p.angleTo(under) * R, dark: o.p.dot(sunE) }))
      .filter((o) => o.d < 1900 && o.dark < -0.03);
  if (!near.length) return;
  let sum = 0;
  for (const o of near) sum += o.w = 1 / (1 + (o.d / 500) ** 2);
  let r = Math.random() * sum;
  const { s } = near.find((o) => (r -= o.w) <= 0) || near[0];
  const jitter = () => (Math.random() - 0.5) * 0.2;
  f.at.copy(place(s[0] + jitter(), s[1] + jitter())).multiplyScalar(R + 6 + Math.random() * 4);
  f.from = clock;
  f.power = 0.7 + Math.random() * 1.1;
  // satu petir itu beberapa sambaran beruntun. Kalau pemainnya minta gerakan dikurangi: sekali terang, pelan
  f.hits = calm ? [0] : Array.from({ length: 2 + Math.floor(Math.random() * 3) }, (_, i) => i * (0.09 + Math.random() * 0.09));
  f.until = clock + f.hits.at(-1) + (calm ? 1.6 : 0.55);
}
const shine = (f, clock) => {
  if (f.until < clock) return 0;
  const t = clock - f.from;
  if (calm) return f.power * 0.5 * Math.sin(Math.PI * clamp(t / 1.6, 0, 1));
  let w = 0;
  for (const h of f.hits) if (t >= h) w = Math.max(w, Math.exp(-(t - h) / 0.085));
  return f.power * w;
};

// ---------- cahaya di stasiun ----------
// warna Matahari yang nembus udara di pinggir Bumi, h: km di atas tanah di titik paling rendahnya
const through = (h) =>
  [0.0058, 0.0135, 0.0331].map(
    (b) =>
      Math.exp(-(b * 8 * Math.exp(-h / 8) + 0.0025 * Math.exp(-h / 1.3)) * Math.sqrt((2 * Math.PI * (R + h)) / 8)) *
      smooth(-4, 4, h),
  );
let sky = null;
function reflect(up) {
  // pantulan buat bahan yang mengilap: bawah Bumi, atas hitam
  const w = 32,
    h = 16,
    px = new Uint8Array(w * h * 4),
    day = smooth(-0.12, 0.25, up);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const el = ((j + 0.5) / h - 0.5) * 180,
        e = smooth(-16, -24, el) * day,
        k = (j * w + i) * 4;
      px.set([150 * e + 5, 172 * e + 6, 205 * e + 9, 255], k);
    }
  const t = new T.DataTexture(px, w, h, T.RGBAFormat);
  t.mapping = T.EquirectangularReflectionMapping;
  t.colorSpace = T.SRGBColorSpace;
  t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  sky?.dispose();
  inside.environment = sky = t;
}
let skyAt = 9;

// ---------- satu gambar ----------
let clock = 0;
export function tick(dt) {
  if (!spots) return;
  clock += dt;
  now.t += dt;
  if (now.t > PASS) now.t = from = 0; // satu putaran penuh itu 92 menit. Di sini langsung balik ke Indonesia lagi
  now.fade = smooth(0, 1.2, now.t - from) * smooth(PASS, PASS - 1.5, now.t);
  const s = spots[now.spot],
    n = HOURS[now.hour] + now.t / 86400;
  station(now.t, frame);
  sunAt(n, sunE);
  const up = v.setFromMatrixColumn(frame, 1),
    high = up.dot(sunE);
  now.sunUp = Math.asin(high) / D;
  now.dark = smooth(0, -0.2, high);

  // mata: ngambang pelan, nggak pernah diem banget
  const sway = calm ? 0 : 1,
    a = clock * 0.31,
    b = clock * 0.23;
  eul.set(
    (now.pitch + sway * 0.5 * Math.sin(a)) * D,
    -(now.yaw + sway * 0.6 * Math.sin(b)) * D,
    sway * 0.7 * Math.sin(a * 0.7 + 1) * D,
  );
  cam.quaternion.copy(base).multiply(turn.setFromEuler(eul));
  cam.position.set(
    s.pos[0] + sway * 0.015 * Math.sin(b * 1.3),
    s.pos[1] + sway * 0.02 * Math.sin(a * 0.8),
    s.pos[2] + sway * 0.015 * Math.cos(b),
  );
  cam.fov = now.fov;
  cam.aspect = W / H;
  if (siaran.on) {
    cam.position.lerpVectors(siaran.pos, cam.position.clone(), siaran.k);
    cam.quaternion.slerpQuaternions(siaran.q, cam.quaternion.clone(), siaran.k);
    cam.fov = (2 * Math.atan(siaran.tanY)) / D;
    cam.aspect = siaran.aspect;
  }
  cam.updateProjectionMatrix();

  // Bumi
  const U = earth.U,
    k = Math.tan((cam.fov * D) / 2);
  m4.makeRotationFromQuaternion(cam.quaternion).premultiply(frame);
  U.uRay.value.setFromMatrix4(m4);
  U.uEye.value.copy(up).multiplyScalar(R + ALT);
  U.uSun.value.copy(sunE);
  U.uMoon.value.setFromMatrixColumn(frame, 0).multiplyScalar(0.7).add(up).normalize();
  U.uTan.value.set(k * cam.aspect, k);
  U.uPix.value = (2 * k) / (siaran.on && siaran.kecil ? tiny : small).height;
  U.uEv.value = 1 + 0.95 * smooth(0.2, -0.04, high); // makin gelap, matanya makin peka
  U.uNight.value = now.dark;
  U.uLamp.value = smooth(0.07, -0.09, high); // lampu kota udah kelihatan dari senja
  if (now.dark > 0.2 && clock > nextFlash) {
    strike(clock);
    nextFlash = clock + 0.35 + Math.random() * 2.2;
  }
  now.flash = 0;
  flashes.forEach((f, i) => {
    const w = shine(f, clock);
    now.flash = Math.max(now.flash, w);
    U.uFlash.value[i].set(f.at.x, f.at.y, f.at.z, w);
  });

  // bintang
  const g = spin(n),
    [c, d] = [Math.cos(g), Math.sin(g)],
    j = new T.Matrix4().set(c, d, 0, 0, 0, 0, 1, 0, d, -c, 0, 0, 0, 0, 0, 1), // J2000 ke sumbu Bumi
    f = TIMES.malam.frame;
  stars.matrix.copy(j);
  milky.matrix
    .copy(j)
    .multiply(
      new T.Matrix4().set(f[0][0], f[1][0], f[2][0], 0, f[0][1], f[1][1], f[2][1], 0, f[0][2], f[1][2], f[2][2], 0, 0, 0, 0, 1),
    );
  stars.matrixWorldNeedsUpdate = milky.matrixWorldNeedsUpdate = true;
  starU.uLimit.value = -3 + 8.9 * smooth(0.55, 1, now.dark);
  starU.uGlow.value = 0.3 * smooth(0.8, 1, now.dark);
  stars.visible = starU.uLimit.value > -1.5;
  milky.visible = starU.uGlow.value > 0;
  starCam.quaternion.setFromRotationMatrix(m4);
  Object.assign(starCam, { fov: cam.fov, aspect: cam.aspect });
  starCam.updateProjectionMatrix();

  // cahaya di badan stasiun
  sunS.copy(sunE).applyQuaternion(q.setFromRotationMatrix(frame).invert());
  const low = sunS.y < 0 ? (R + ALT) * Math.sqrt(1 - sunS.y * sunS.y) - R : 999,
    [r1, g1, b1] = low > 120 ? [1, 1, 1] : through(low);
  sunlight.color.setRGB(r1, g1, b1);
  sunlight.intensity = 2.8;
  sunlight.target.position.copy(cam.position);
  sunlight.position.copy(cam.position).addScaledVector(sunS, 60);
  const day = smooth(-0.12, 0.3, high);
  glow.groundColor.setRGB(0.62, 0.74, 0.95);
  // di dalam ada lampu ruangan dari belakang. Pas malam diredupin, sama kayak yang dilakuin kru biar bisa lihat keluar
  if (indoors()) glow.color.setRGB(0.8, 0.77, 0.72);
  else glow.color.setRGB(0.02, 0.024, 0.03);
  glow.intensity = indoors() ? 0.16 + 1.7 * day : 0.03 + 1.15 * day;
  torch.position.copy(cam.position);
  torch.intensity = (indoors() ? 0.12 : 2.6) * smooth(0.3, 0.9, now.dark);
  if (Math.abs(high - skyAt) > 0.06) reflect((skyAt = high));
  if (lastSun.angleTo(sunS) > 0.004) {
    lastSun.copy(sunS);
    gl.shadowMap.needsUpdate = true;
  }
}
export function resize(w, h, dpr) {
  W = w;
  H = h;
  ratio = dpr;
  const k = Math.min(1, detail * Math.min(1, Math.sqrt(1.5e6 / (w * h * dpr * dpr))) * 1.0);
  small.setSize(Math.max(8, Math.round(w * dpr * k)), Math.max(8, Math.round(h * dpr * k)));
  starU.uPx.value = dpr;
}
// k kurang dari 1: Bumi-nya digambar lebih kasar, biar HP pelan tetap lancar
export function sharpen(k) {
  detail = clamp(detail * k, 0.3, 1);
  resize(W, H, ratio);
}
// kanvasnya dipakai gantian sama Bulan, jadi bayangannya digambar ulang
export function wake() {
  lastSun.set(0, 0, 0);
}
export function draw() {
  if (!spots) return;
  const was = gl.toneMappingExposure;
  gl.info.reset();
  const kanvas = siaran.on && siaran.kecil ? tiny : small;
  earth.draw(kanvas);
  paste.material.uniforms.uMap.value = kanvas.texture;
  gl.clear();
  gl.render(heaven, starCam);
  gl.render(flat, starCam);
  gl.clearDepth();
  gl.toneMappingExposure = 1.02 + 0.35 * now.dark;
  gl.render(inside, cam);
  gl.toneMappingExposure = was;
}
// buat tes: matanya di mana, di atas mana sekarang, dan titik lintang bujur jatuh di mana di layar
export const eye = () => [...cam.position.toArray(), ...cam.quaternion.toArray()];
export const below = () => latlon(v.setFromMatrixColumn(frame, 1));
export function aim(lat, lon) {
  // hadapin matanya ke satu tempat di Bumi, utara stasiun di atas
  v.copy(place(lat, lon))
    .multiplyScalar(R)
    .addScaledVector(new T.Vector3().setFromMatrixColumn(frame, 1), -R - ALT);
  v.applyQuaternion(q.setFromRotationMatrix(frame).invert());
  base.setFromRotationMatrix(m4.lookAt(new T.Vector3(), v, new T.Vector3(0, 0, -1)));
  now.yaw = now.pitch = 0;
}
export const onScreen = (lat, lon) => {
  const p = place(lat, lon).multiplyScalar(R).sub(earth.U.uEye.value).normalize().multiplyScalar(100);
  starCam.updateMatrixWorld();
  p.project(starCam);
  return [((p.x + 1) / 2) * W, ((1 - p.y) / 2) * H, p.z < 1];
};
