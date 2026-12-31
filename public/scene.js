// Semua gambar 3D Walkback. Aturan mainnya di rules.js, kendali dan layarnya di app.js.
import * as T from './three.js';
import { TIMES } from './langit.js';
import { DEKAT, FOTO, globe, spot } from './teleskop.js';
import { AREA, LANDER, POLE, clamp, fbm, ground, hash, noise, plain, smooth } from './rules.js';

const SUN = new T.Vector3(),
  EARTH = new T.Vector3(),
  LIGHT = new T.Vector3(); // yang nerangin tanah: siang Matahari, malam Bumi
export let EARTH_DEG = 0,
  EARTH_AZ = 0,
  EARTH_EL = 0,
  GLOBE = null; // sumbu Bumi buat hitungan teleskop
let night = false,
  lightAz = 0;
export const MOON_DEG = 0.518;
const SUN_DEG = 0.533;
const D = Math.PI / 180;
const azel = (v) => [(Math.atan2(v.x, -v.z) / D + 360) % 360, Math.asin(v.y) / D];

// ---------- bahan: tanah Bulan ----------
// Tanah Bulan mantulin cahaya balik ke arah datangnya, jadi terang di seberang Matahari dan ada halo di sekitar bayangan kepala.
const LUNAR = /* glsl */ `
  vec3 lunar(vec3 N, vec3 L, vec3 V, vec3 albedo, float shade) {
    float m0 = max(dot(N, L), 0.0), m = max(dot(N, V), 0.03), a = acos(clamp(dot(L, V), -1.0, 1.0));
    float phase = exp(-0.82 * a) * (1.0 + 0.5 * exp(-a / 0.06) + 0.22 * exp(-a / 0.3));
    float lit = mix(m0 * 1.5, 2.0 * m0 / (m0 + m), 0.62) * phase;
    vec3 bounce = (vec3(0.013, 0.0125, 0.012) * (0.55 + 0.45 * N.y) + vec3(0.0006, 0.0009, 0.0015)) / 1.56;
    return albedo * (lit * shade + bounce) * uLight;
  }`;
const VERT = /* glsl */ `
  #include <common>
  #include <shadowmap_pars_vertex>
  varying vec3 vP; varying vec3 vN; varying float vTone;
  attribute float tone;
  uniform vec2 uEye;
  void main() {
    #include <beginnormal_vertex>
    #include <defaultnormal_vertex>
    vec4 local = vec4(position, 1.0); vec3 n = normal;
    #ifdef USE_INSTANCING
      #ifdef PEBBLE
      local.xyz *= 1.0 - smoothstep(8.5, 11.5, distance(instanceMatrix[3].xz, uEye));
    #endif
    local = instanceMatrix * local; n = mat3(instanceMatrix) * n;
    #endif
    vec4 worldPosition = modelMatrix * local;
    vP = worldPosition.xyz; vN = normalize(mat3(modelMatrix) * n); vTone = tone;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
    #include <shadowmap_vertex>
  }`;
const FRAG = /* glsl */ `
  #include <common>
  #include <packing>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  uniform vec3 uSun, uLight; uniform sampler2D uGrain; uniform float uGain;
  varying vec3 vP; varying vec3 vN; varying float vTone;
  ${LUNAR}
  void main() {
    vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
    float d = length(cameraPosition - vP);
    vec3 albedo = vec3(0.202, 0.192, 0.179) * vTone;
    #ifdef GROUND
      vec2 p = vP.xz; mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
      vec4 a = texture2D(uGrain, p * 1.15), b = texture2D(uGrain, r * p * 0.31), c = texture2D(uGrain, r * r * p * 0.067), e = texture2D(uGrain, p * 0.0091);
      float dekat = 1.0 - smoothstep(0.7, 2.8, d); // butiran halus, cuma kelihatan dari dekat
    vec4 f = texture2D(uGrain, r * p * 6.3);
    vec2 g = (a.xy - 0.5) * 0.85 * (1.0 - smoothstep(5.0, 22.0, d)) + (b.xy - 0.5) * 0.75 * (1.0 - smoothstep(20.0, 90.0, d)) + (c.xy - 0.5) * 0.6 * (1.0 - smoothstep(110.0, 420.0, d)) + (e.xy - 0.5) * 0.55 + (f.xy - 0.5) * 0.9 * dekat;
      N = normalize(N + vec3(g.x, 0.0, g.y));
      albedo *= (1.0 + 0.3 * (f.z - 0.5) * dekat) * (0.86 + 0.2 * (a.z - 0.5) * (1.0 - smoothstep(4.0, 16.0, d)) + 0.24 * b.z * 0.6 + 0.3 * (c.z - 0.5) + 0.34 * (e.z - 0.5));
    #else
      // butiran ditempel dari tiga arah, biar nggak melar di sisi batu yang tegak
      vec3 w = pow(abs(N), vec3(4.0)), q = vP * 1.8;
      w /= w.x + w.y + w.z;
      vec4 kx = texture2D(uGrain, q.zy), ky = texture2D(uGrain, q.xz), kz = texture2D(uGrain, q.xy);
      vec3 bump = vec3(0.0, kx.y - 0.5, kx.x - 0.5) * w.x + vec3(ky.x - 0.5, 0.0, ky.y - 0.5) * w.y + vec3(kz.x - 0.5, kz.y - 0.5, 0.0) * w.z;
      N = normalize(N + bump * 0.95);
      albedo *= 0.82 + 0.36 * (kx.z * w.x + ky.z * w.y + kz.z * w.z);
    #endif
    gl_FragColor = vec4(lunar(N, uSun, V, albedo, getShadowMask()) * uGain, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

function grain() {
  // tekstur butiran yang nyambung di tepinya: arah lereng di xy, gelap terang di z
  const n = 256,
    h = new Float32Array(n * n),
    w = (v, m) => ((v % m) + m) % m,
    px = new Uint8Array(n * n * 4);
  const tile = (x, y, f, s) => {
    const i = Math.floor(x * f),
      j = Math.floor(y * f),
      u = x * f - i,
      v = y * f - j,
      a = u * u * (3 - 2 * u),
      b = v * v * (3 - 2 * v);
    const q = (p, r) => hash(w(p, f), w(r, f), s);
    return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
  };
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let v = 0;
      [
        [8, 1],
        [19, 0.7],
        [43, 0.5],
        [97, 0.36],
      ].forEach(([f, k], s) => {
        v += tile(x / n, y / n, f, 200 + s) * k;
      });
      h[y * n + x] = v;
    }
  for (let k = 0; k < 90; k++) {
    // lubang kecil
    const cx = hash(k, 1, 5) * n,
      cy = hash(k, 2, 5) * n,
      r = 2 + 9 * hash(k, 3, 5) ** 3,
      dp = r * 0.09;
    for (let y = -Math.ceil(r * 1.6); y <= r * 1.6; y++)
      for (let x = -Math.ceil(r * 1.6); x <= r * 1.6; x++) {
        const t = Math.hypot(x, y) / r;
        if (t < 1.6)
          h[w(Math.round(cy + y), n) * n + w(Math.round(cx + x), n)] += t < 1 ? -dp * (1 - t * t) : dp * 0.35 * (1.6 - t);
      }
  }
  const at = (x, y) => h[w(y, n) * n + w(x, n)];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4,
        s = 1.5;
      px[i] = clamp(127.5 - (at(x + 1, y) - at(x - 1, y)) * 127 * s, 0, 255);
      px[i + 1] = clamp(127.5 - (at(x, y + 1) - at(x, y - 1)) * 127 * s, 0, 255);
      px[i + 2] = clamp((at(x, y) / 2.56) * 255, 0, 255);
      px[i + 3] = 255;
    }
  const t = new T.DataTexture(px, n, n, T.RGBAFormat);
  Object.assign(t, {
    wrapS: T.RepeatWrapping,
    wrapT: T.RepeatWrapping,
    minFilter: T.LinearMipmapLinearFilter,
    magFilter: T.LinearFilter,
    generateMipmaps: true,
    anisotropy: 8,
    needsUpdate: true,
  });
  return t;
}
const shared = {
  uSun: { value: LIGHT },
  uLight: { value: new T.Vector3() },
  uGrain: { value: grain() },
  uGain: { value: 1 },
  uEye: { value: new T.Vector2() },
};
const lunarMat = (defines) => {
  const m = new T.ShaderMaterial({
    uniforms: T.UniformsUtils.merge([T.UniformsLib.lights, {}]),
    vertexShader: VERT,
    fragmentShader: FRAG,
    lights: true,
    defines,
  });
  Object.assign(m.uniforms, shared);
  return m;
};

// ---------- adegan ----------
const canvas = document.getElementById('layar');
const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
gl.setClearColor(0x000000, 1);
gl.autoClear = false;
gl.info.autoReset = false;
gl.toneMapping = T.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.05;
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFShadowMap;
gl.shadowMap.autoUpdate = false;

const world = new T.Scene(),
  sky = new T.Scene();
const cam = new T.PerspectiveCamera(60, 1, 0.08, 6000),
  skyCam = new T.PerspectiveCamera(60, 1, 10, 3000);
cam.rotation.order = skyCam.rotation.order = 'YXZ';
let map = null,
  dirty = true,
  W = 1,
  H = 1;

const SHADE = { x: 26, y: 18, px: 2048 };
const lamp = new T.DirectionalLight(0xfff3e2, 4.4);
lamp.castShadow = true;
Object.assign(lamp.shadow.camera, { left: -SHADE.x, right: SHADE.x, top: SHADE.y, bottom: -SHADE.y, near: 10, far: 130 });
lamp.shadow.mapSize.set(SHADE.px, SHADE.px);
lamp.shadow.bias = -0.0002;
lamp.shadow.normalBias = 0.02;
lamp.shadow.radius = 1.6;
const bounce = new T.HemisphereLight(0x0a0c12, 0x9a9385, 0.62); // sisi gelap kena pantulan tanah
world.add(lamp, lamp.target, bounce);
const lampRight = new T.Vector3(),
  lampUp = new T.Vector3();

// ---------- tanah: petak 25,6 meter di area main, cincin renggang sampai cakrawala ----------
const groundMat = lunarMat({ GROUND: 1 }),
  rockMat = lunarMat({});
rockMat.shadowSide = 0; // bayangan dihitung dari sisi yang kena cahaya, jadi nggak bocor di kaki batu
const Q = 64,
  tiles = [];
const weave = (skip) => {
  const idx = [],
    V = Q + 1;
  for (let j = 0; j < Q; j += skip)
    for (let i = 0; i < Q; i += skip) {
      const a = j * V + i,
        b = a + skip,
        c = a + skip * V;
      idx.push(a, c, b, b, c, c + skip);
    }
  return new T.BufferAttribute(new Uint16Array(idx), 1);
};
const FINE = weave(1),
  COARSE = weave(2);
{
  const V = Q + 1;
  for (let tj = 0; tj < (AREA.nz - 1) / Q; tj++)
    for (let ti = 0; ti < (AREA.nx - 1) / Q; ti++) {
      const pos = new Float32Array(V * V * 3),
        tone = new Float32Array(V * V);
      for (let j = 0, k = 0; j < V; j++)
        for (let i = 0; i < V; i++, k++) {
          const x = AREA.x0 + (ti * Q + i) * AREA.cell,
            z = AREA.z0 + (tj * Q + j) * AREA.cell;
          pos[k * 3] = x;
          pos[k * 3 + 2] = z;
          tone[k] = 1 + fbm(x / 34, z / 34, 77, 3) * 0.28;
        }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setAttribute('normal', new T.BufferAttribute(new Float32Array(V * V * 3), 3));
      g.setAttribute('tone', new T.BufferAttribute(tone, 1));
      g.setIndex(FINE);
      const m = new T.Mesh(g, groundMat);
      m.receiveShadow = true;
      m.matrixAutoUpdate = false;
      world.add(m);
      tiles.push({ m, ti, tj, x: AREA.x0 + (ti + 0.5) * Q * AREA.cell, z: AREA.z0 + (tj + 0.5) * Q * AREA.cell });
    }
}
const horizon = (() => {
  const SEG = 240,
    RING = 62,
    R0 = 60,
    R1 = 3700,
    cx = AREA.x0 + ((AREA.nx - 1) * AREA.cell) / 2,
    pos = new Float32Array(SEG * RING * 3),
    tone = new Float32Array(SEG * RING),
    idx = [];
  for (let i = 0; i < RING; i++)
    for (let j = 0; j < SEG; j++) {
      const r = R0 * (R1 / R0) ** (i / (RING - 1)),
        a = (j / SEG) * Math.PI * 2,
        k = i * SEG + j,
        j2 = (j + 1) % SEG;
      pos[k * 3] = cx + Math.cos(a) * r;
      pos[k * 3 + 2] = Math.sin(a) * r;
      tone[k] = 1 + fbm(pos[k * 3] / 34, pos[k * 3 + 2] / 34, 77, 3) * 0.28;
      if (i) idx.push(k - SEG, i * SEG + j2, k, k - SEG, (i - 1) * SEG + j2, i * SEG + j2);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('tone', new T.BufferAttribute(tone, 1));
  g.setIndex(idx);
  const m = new T.Mesh(g, groundMat);
  m.receiveShadow = false;
  m.frustumCulled = false;
  world.add(m);
  return m;
})();
function buildGround() {
  const { x0, z0, cell, nx, nz } = AREA,
    h = map.h,
    at = (i, j) => h[clamp(j, 0, nz - 1) * nx + clamp(i, 0, nx - 1)];
  for (const { m, ti, tj } of tiles) {
    const p = m.geometry.attributes.position,
      q = m.geometry.attributes.normal;
    for (let j = 0, k = 0; j <= Q; j++)
      for (let i = 0; i <= Q; i++, k += 3) {
        const gi = ti * Q + i,
          gj = tj * Q + j,
          sx = (at(gi - 1, gj) - at(gi + 1, gj)) / (2 * cell),
          sz = (at(gi, gj - 1) - at(gi, gj + 1)) / (2 * cell),
          f = 1 / Math.sqrt(sx * sx + 1 + sz * sz);
        p.array[k + 1] = h[gj * nx + gi];
        q.array[k] = sx * f;
        q.array[k + 1] = f;
        q.array[k + 2] = sz * f;
      }
    p.needsUpdate = q.needsUpdate = true;
    m.geometry.computeBoundingSphere();
  }
  // cincin jauh diturunin di bawah petak biar nggak nembus
  const p = horizon.geometry.attributes.position,
    x1 = x0 + (nx - 1) * cell,
    z1 = z0 + (nz - 1) * cell;
  for (let k = 0; k < p.count; k++) {
    const x = p.getX(k),
      z = p.getZ(k),
      inside = Math.min(x - x0, x1 - x, z - z0, z1 - z);
    p.setY(k, plain(x, z, map.salt) - (inside > 6 ? 4 : inside > 0 ? 0.15 : 0));
  }
  p.needsUpdate = true;
  horizon.geometry.computeVertexNormals();
}

// ---------- batu ----------
const rockGeo = (seed, detail) => {
  const src = new T.IcosahedronGeometry(1, detail).attributes.position,
    v = new T.Vector3(),
    seen = new Map(),
    pos = [],
    idx = [];
  for (let i = 0; i < src.count; i++) {
    v.fromBufferAttribute(src, i);
    const key = [v.x, v.y, v.z].map((n) => Math.round(n * 1e4)).join(); // titik yang sama digabung, jadi permukaannya mulus
    if (!seen.has(key)) {
      seen.set(key, pos.length / 3);
      const k =
        0.66 +
        0.6 * noise(v.x * 1.5 + seed, v.y * 1.5 + v.z * 1.9 + seed, 31) +
        0.22 * noise(v.x * 3.4 + seed, v.z * 3.4 + v.y * 2.6, 37) +
        0.09 * noise(v.x * 9 + v.y * 5, v.z * 9 + seed, 41);
      pos.push(v.x * k * 1.14, v.y * k * 0.76, v.z * k);
    }
    idx.push(seen.get(key));
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('tone', new T.BufferAttribute(new Float32Array(pos.length / 3).fill(0.76), 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
const many = (geo, mat, count, shadow) => {
  const m = new T.InstancedMesh(geo, mat, count);
  m.count = 0;
  m.castShadow = shadow;
  m.receiveShadow = true;
  m.frustumCulled = false;
  world.add(m);
  return m;
};
const FAR = [20, 60, 999]; // makin jauh, batunya makin kasar
const rockSets = [3, 11].map((seed) => [3, 2, 1].map((detail, k) => many(rockGeo(seed, detail), rockMat, 700, k < 2)));
let rockMats = [],
  rocksAt = null;
const m4 = new T.Matrix4(),
  quat = new T.Quaternion(),
  euler = new T.Euler(),
  vs = new T.Vector3(),
  vo = new T.Vector3();
const pose = (x, y, z, s, k) =>
  m4.compose(
    vo.set(x, y, z),
    quat.setFromEuler(euler.set(hash(k, 1, 101) * 0.7, hash(k, 2, 103) * 6.3, hash(k, 3, 107) * 0.7)),
    vs.setScalar(s),
  );
function sortRocks(x, z) {
  const n = [
    [0, 0, 0],
    [0, 0, 0],
  ];
  map.rocks.forEach((o, i) => {
    const d = Math.hypot(o.x - x, o.z - z),
      k = d < FAR[0] ? 0 : d < FAR[1] ? 1 : 2,
      s = i % 2;
    rockSets[s][k].setMatrixAt(n[s][k]++, rockMats[i]);
  });
  rockSets.forEach((set, s) =>
    set.forEach((m, k) => {
      m.count = n[s][k];
      m.instanceMatrix.needsUpdate = true;
    }),
  );
  for (const t of tiles) t.m.geometry.setIndex(Math.hypot(t.x - x, t.z - z) < 62 ? FINE : COARSE);
  rocksAt = { x, z };
}
const PEB = 26,
  pebMat = Object.assign(lunarMat({ PEBBLE: 1 }), { shadowSide: 0 }),
  pebbles = [many(rockGeo(23, 1), pebMat, PEB * PEB, true), many(rockGeo(23, 0), pebMat, PEB * PEB, false)];
let pebAt = '';
function sortPebbles(x, z) {
  const ci = Math.round(x) - PEB / 2,
    cj = Math.round(z) - PEB / 2;
  if (pebAt === ci + ',' + cj) return;
  pebAt = ci + ',' + cj;
  const n = [0, 0];
  for (let i = ci; i < ci + PEB; i++)
    for (let j = cj; j < cj + PEB; j++) {
      const k = i * 1013 + j;
      if (hash(i, j, 301) > 0.86) continue;
      const px = i + hash(i, j, 302),
        pz = j + hash(i, j, 303),
        r = 0.01 + 0.06 * hash(i, j, 304) ** 4;
      if (Math.hypot(px - LANDER.x, pz - LANDER.z) < 3) continue;
      const b = r > 0.024 ? 0 : 1;
      pebbles[b].setMatrixAt(n[b]++, pose(px, ground(map, px, pz) + r * 0.2, pz, r, k));
    }
  pebbles.forEach((m, b) => {
    m.count = n[b];
    m.instanceMatrix.needsUpdate = true;
  });
}

const std = (color, roughness = 0.8, metalness = 0, extra = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const put = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz, 'YXZ');
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
};
const rod = (parent, a, b, r, mat) => {
  const A = new T.Vector3(...a),
    B = new T.Vector3(...b),
    m = put(parent, new T.CylinderGeometry(r, r, A.distanceTo(B), 10), mat);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize());
  return m;
};

let lander;
{
  // modul pendarat fiktif. Tangganya ngadep barat daya, ke arah pemain mulai
  const g = new T.Group(),
    foil = std(0xc98a2c, 0.42, 0.55, { flatShading: true }),
    hull = std(0xd8d5cd, 0.72),
    dark = std(0x26272b, 0.6),
    steel = std(0x9b9b98, 0.45, 0.5);
  const body = new T.CylinderGeometry(2.15, 2.15, 1.7, 72, 16),
    p = body.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.atan2(z, x),
      oct = (1 / Math.cos(((a + 9 * Math.PI) % (Math.PI / 4)) - Math.PI / 8)) * 0.95,
      w = (hash(Math.round(x * 90), Math.round(z * 90) + Math.round(y * 90) * 7, 5) - 0.5) * 0.032;
    p.setXYZ(i, x * (oct + w), y, z * (oct + w));
  }
  body.computeVertexNormals();
  put(g, body, foil, 0, 2.05);
  const prof = [
    [0, 0],
    [1.72, 0],
    [1.8, 0.1],
    [1.78, 0.32],
    [1.5, 1.72],
    [1.3, 2.02],
    [0.86, 2.24],
    [0.72, 2.27],
    [0.7, 2.5],
    [0.6, 2.56],
    [0, 2.56],
  ].map(([r, y]) => new T.Vector2(r, y));
  put(g, new T.LatheGeometry(prof, 56), hull, 0, 3.06);
  put(g, new T.CylinderGeometry(1.86, 2.0, 0.2, 40), dark, 0, 2.98);
  put(g, new T.ConeGeometry(0.72, 0.95, 24, 1, true), dark, 0, 0.92).material.side = T.DoubleSide;
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2,
      c = Math.cos(a),
      s = Math.sin(a);
    rod(g, [c * 1.9, 2.7, s * 1.9], [c * 3.35, 0.14, s * 3.35], 0.085, steel);
    rod(g, [c * 1.95, 1.35, s * 1.95], [c * 2.95, 0.85, s * 2.95], 0.05, steel);
    put(g, new T.CylinderGeometry(0.46, 0.4, 0.1, 22), steel, c * 3.35, 0.09, s * 3.35);
  }
  const L = Math.PI * 0.75,
    lx = Math.cos(L),
    lz = Math.sin(L); // tangga di kaki yang ngadep pemain
  for (let k = 0; k < 8; k++) {
    const u = k / 7,
      r = 3.2 - 1.15 * u;
    put(g, new T.BoxGeometry(0.46, 0.035, 0.035), hull, lx * r, 0.45 + u * 2.15, lz * r, 0, -L + Math.PI / 2, 0);
  }
  const face = Math.atan2(lx, lz),
    lean = -0.198,
    warm = new T.MeshBasicMaterial({ color: 0xffd6a0 }); // jendela nyala: dari jauh kelihatan ada rumah
  const onCabin = (da, y) => {
    const R = 1.78 - (y - 3.38) * 0.2,
      q = face + da;
    return [Math.sin(q) * R, y, Math.cos(q) * R, lean, q];
  };
  {
    const [x, y, z, rx, ry] = onCabin(0, 3.86);
    put(g, new T.BoxGeometry(0.82, 0.96, 0.07), steel, x, y, z, rx, ry);
    put(g, new T.BoxGeometry(0.7, 0.84, 0.1), dark, x, y, z, rx, ry);
  }
  for (const da of [-0.62, 0.62]) {
    const [x, y, z, rx, ry] = onCabin(da, 4.3);
    put(g, new T.BoxGeometry(0.5, 0.42, 0.06), dark, x, y, z, rx, ry);
    put(g, new T.BoxGeometry(0.38, 0.3, 0.085), warm, x, y, z, rx, ry).castShadow = false;
  }
  {
    const [x, y, z, rx, ry] = onCabin(0, 4.72);
    for (const [c, d] of [
      [0xd0111f, 0.05],
      [0xf4f2ee, -0.05],
    ])
      put(g, new T.BoxGeometry(0.3, 0.1, 0.05), std(c, 0.8), x, y + d, z, rx, ry);
  }
  put(g, new T.BoxGeometry(1.0, 0.05, 0.8), steel, lx * 2.2, 3.1, lz * 2.2, 0, face, 0);
  for (const k of [-1, 1]) {
    const ox = Math.cos(face) * 0.48 * k,
      oz = -Math.sin(face) * 0.48 * k;
    rod(g, [lx * 2.56 + ox, 3.1, lz * 2.56 + oz], [lx * 2.56 + ox, 3.92, lz * 2.56 + oz], 0.018, hull);
    rod(g, [lx * 1.9 + ox, 3.92, lz * 1.9 + oz], [lx * 2.56 + ox, 3.92, lz * 2.56 + oz], 0.018, hull);
  }
  for (let i = 0; i < 4; i++) {
    const q = face + Math.PI / 4 + (i * Math.PI) / 2,
      R = 1.82;
    put(g, new T.BoxGeometry(0.3, 0.3, 0.26), hull, Math.sin(q) * R, 3.62, Math.cos(q) * R, 0, q, 0);
    put(
      g,
      new T.ConeGeometry(0.08, 0.16, 12, 1, true),
      dark,
      Math.sin(q) * R,
      3.86,
      Math.cos(q) * R,
      Math.PI,
      0,
      0,
    ).material.side = T.DoubleSide;
  }
  rod(g, [0.5, 5.3, 0.3], [0.62, 6.35, 0.36], 0.022, steel);
  put(g, new T.SphereGeometry(0.4, 20, 10, 0, 6.3, 0, 1.1), hull, 0.62, 6.38, 0.36, 0.5, 0, 0.6);
  g.position.set(LANDER.x, 0.02, LANDER.z);
  world.add(g);
  lander = g;
}
// bayangan modul buat dilihat dari jauh, pas udah di luar jangkauan bayangan beneran
const farShade = new T.Mesh(
  new T.PlaneGeometry(1, 1, 6, 30),
  new T.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  }),
);
farShade.frustumCulled = false;
world.add(farShade);

let flag;
{
  // Merah Putih. Nggak ada angin, jadi kainnya diem, kerutannya sisa lipatan
  const g = new T.Group(),
    pole = std(0xc9cac8, 0.4, 0.6),
    W = 1.05,
    H = 0.7;
  rod(g, [0, -0.3, 0], [0, 2.25, 0], 0.014, pole);
  rod(g, [0, 2.23, 0], [W + 0.03, 2.23, 0], 0.009, pole);
  [
    [0xd0111f, 0],
    [0xf4f2ee, 1],
  ].forEach(([c, k]) => {
    const f = new T.PlaneGeometry(W, H / 2, 40, 10),
      p = f.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + W / 2,
        y = p.getY(i) - H / 4 - (k * H) / 2;
      p.setXYZ(i, x + 0.012, 2.225 + y, 0.05 * fbm(x * 3.1 + y, y * 2.2, 61) + 0.012 * Math.sin(x * 9 + y * 5));
    }
    f.computeVertexNormals();
    put(g, f, std(c, 0.85, 0, { side: T.DoubleSide }));
  });
  g.rotation.set(0.02, 14 * D, -0.035);
  world.add(g);
  flag = g;
}
const FLAG = { x: Math.sin(275 * D) * 6.8, z: -Math.cos(275 * D) * 6.8 };

// ---------- jejak sepatu: tetap ada sampai ronde selesai ----------
const PRINTS = 1400;
let printed = 0;
const prints = (() => {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const k = c.getContext('2d'); // jejak sepatu
  const sole = () => {
    k.beginPath();
    k.moveTo(32, 4);
    k.bezierCurveTo(58, 5, 58, 48, 50, 68);
    k.bezierCurveTo(48, 80, 52, 88, 50, 104);
    k.bezierCurveTo(47, 128, 17, 128, 14, 104);
    k.bezierCurveTo(12, 88, 16, 80, 14, 68);
    k.bezierCurveTo(6, 48, 6, 5, 32, 4);
    k.closePath();
  };
  k.save();
  sole();
  k.clip();
  k.fillStyle = 'rgba(12,11,10,.3)';
  k.fillRect(0, 0, 64, 128);
  for (let i = 9; i < 124; i += 12) {
    k.fillStyle = 'rgba(8,8,8,.42)';
    k.fillRect(0, i, 64, 5);
    k.fillStyle = 'rgba(255,250,240,.13)';
    k.fillRect(0, i + 5, 64, 2);
  }
  k.restore();
  sole();
  k.lineWidth = 2;
  k.strokeStyle = 'rgba(10,10,10,.35)';
  k.stroke();
  const plane = new T.PlaneGeometry(0.15, 0.33);
  plane.rotateX(-Math.PI / 2);
  const m = many(
    plane,
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    }),
    PRINTS,
    false,
  );
  m.receiveShadow = false;
  return m;
})();
const up = new T.Vector3(0, 1, 0),
  tilt = new T.Quaternion(),
  turn = new T.Quaternion(),
  nrm = new T.Vector3();
export function footprint(x, z, yaw, side) {
  const a = yaw * D,
    px = x + Math.cos(a) * 0.13 * side,
    pz = z + Math.sin(a) * 0.13 * side,
    e = 0.2,
    y = ground(map, px, pz);
  nrm
    .set(ground(map, px - e, pz) - ground(map, px + e, pz), 2 * e, ground(map, px, pz - e) - ground(map, px, pz + e))
    .normalize();
  tilt.setFromUnitVectors(up, nrm).multiply(turn.setFromAxisAngle(up, -a));
  const i = printed++ % PRINTS;
  prints.setMatrixAt(i, m4.compose(vo.set(px, y + 0.012, pz), tilt, vs.setScalar(1)));
  prints.count = Math.min(printed, PRINTS);
  prints.instanceMatrix.needsUpdate = true;
}
function walked(x0, z0, x1, z1) {
  const L = Math.hypot(x1 - x0, z1 - z0),
    n = Math.round(L / 0.6),
    a = Math.atan2(x1 - x0, -(z1 - z0));
  for (let i = 1; i < n; i++) {
    const u = i / n,
      bend = Math.sin(u * Math.PI) * 0.35;
    footprint(
      x0 + (x1 - x0) * u + Math.cos(a) * bend,
      z0 + (z1 - z0) * u + Math.sin(a) * bend,
      a / D + (hash(i, 7, 3) - 0.5) * 17,
      i % 2 ? 1 : -1,
    );
  }
}

// ---------- suar: tiang berlampu di tiap kawah, kedipnya 1, 2, atau 3 kali ----------
const beacons = [0, 1, 2].map((k) => {
  const g = new T.Group(),
    steel = std(0xb9b9b4, 0.5, 0.4),
    dark = std(0x2a2b2f, 0.6);
  rod(g, [0, 0, 0], [0, POLE, 0], 0.028, steel);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    rod(g, [0, 0.75, 0], [Math.cos(a) * 0.55, -0.02, Math.sin(a) * 0.55], 0.016, steel);
  }
  put(g, new T.BoxGeometry(0.34, 0.24, 0.02), dark, 0.0, 1.9, 0.03, -0.5, 0.6, 0);
  const bulb = new T.MeshBasicMaterial({ color: 0xffb35c });
  for (let i = 0; i <= k; i++) put(g, new T.SphereGeometry(0.05, 14, 10), bulb, 0, POLE + 0.04 + i * 0.15, 0).castShadow = false;
  world.add(g);
  // batu incaran: putih, kayak Genesis Rock-nya Apollo 15
  const loot = put(world, rockGeo(41 + k * 7, 6), std(0xf6efdc, 0.85), 0, 0, 0);
  loot.material.emissive.set(0x2a2822);
  return { g, loot, bulb, grab: -1, on: 1 };
});
const glow = (() => {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(9), 3));
  g.setAttribute('on', new T.BufferAttribute(new Float32Array(3), 1));
  const m = new T.Points(
    g,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { uPx: { value: 1 } },
      vertexShader: `attribute float on; uniform float uPx; varying float vOn;
        void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; vOn = on; gl_PointSize = uPx * (22.0 + 160.0 / max(-p.z, 4.0)); }`,
      fragmentShader: `varying float vOn; void main() { float r = length(gl_PointCoord - 0.5) * 2.0;
        float v = (exp(-r * r * 26.0) * 1.3 + exp(-r * r * 5.0) * 0.42) * vOn * smoothstep(1.0, 0.75, r); gl_FragColor = vec4(vec3(1.0, 0.72, 0.36) * v + vec3(0.5, 0.5, 0.45) * exp(-r * r * 60.0) * vOn, 1.0); }`,
    }),
  );
  m.frustumCulled = false;
  world.add(m);
  return m;
})();
// satu kedip, dua kedip, tiga kedip, terus jeda. Kayak mercusuar
export const blink = (k, now) => {
  const t = (now / 1000 + k * 0.9) % 3;
  for (let i = 0; i <= k; i++) {
    const u = t - i * 0.42;
    if (u >= 0 && u < 0.34) return 1 - smooth(0.16, 0.34, u);
  }
  return 0.1;
};

// ---------- badan pemain: cuma kelihatan bayangannya, sama sepatunya kalau nunduk ----------
const body = new T.Group(),
  limbs = [];
{
  const ghost = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
    suit = std(0xb9b5ab, 0.9);
  const part = (parent, geo, x, y, z, rx = 0, rz = 0) => {
    const m = put(parent, geo, ghost, x, y, z, rx, 0, rz);
    m.receiveShadow = false;
  };
  for (const s of [-1, 1]) {
    const leg = new T.Group(),
      arm = new T.Group();
    leg.position.set(s * 0.14, 0.92, 0.02);
    put(leg, new T.BoxGeometry(0.13, 0.11, 0.32), suit, 0, -0.865, -0.07);
    part(leg, new T.CapsuleGeometry(0.105, 0.62, 4, 10), 0, -0.4, 0);
    arm.position.set(s * 0.33, 1.4, 0);
    part(arm, new T.CapsuleGeometry(0.075, 0.42, 4, 10), s * 0.05, -0.28, -0.06, 0.25, s * 0.22);
    body.add(leg, arm);
    limbs.push({ leg, arm, s });
  }
  part(body, new T.CapsuleGeometry(0.225, 0.34, 4, 14), 0, 1.16, 0);
  part(body, new T.BoxGeometry(0.46, 0.6, 0.26), 0, 1.2, 0.28);
  part(body, new T.SphereGeometry(0.175, 18, 14), 0, 1.68, 0);
  world.add(body);
}

// ---------- langit: Bumi, Matahari, pembanding ----------
const far = 1000,
  rad = (deg) => far * Math.sin((deg * D) / 2),
  texture = (u, srgb) => {
    const t = new T.TextureLoader().load(u, () => {
      dirty = true;
    });
    if (srgb) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

// Bumi: foto asli NASA EPIC 15 Juni 2026, ditempel ke bola dari arah kameranya. Dari dekat diganti foto VIIRS di hari yang sama.
// Sisi yang nggak kefoto dicerminin dari sebelahnya.
const earthU = {
  uFoto: { value: texture('./bumi-kecil.webp', true) },
  uDekat: { value: null },
  uKam: { value: new T.Matrix3() },
  uSun: { value: SUN },
  uSunFoto: { value: new T.Vector3() },
  uView: { value: new T.Vector3() },
  uNear: { value: 0 },
  uTepi: { value: 0 },
  uFlat: { value: 0 },
};
{
  // sumbu bola: x ke bujur 0, y ke kutub utara, z ke bujur 90 barat
  const at = (lat, lon) =>
      new T.Vector3(Math.cos(lat * D) * Math.cos(lon * D), Math.sin(lat * D), -Math.cos(lat * D) * Math.sin(lon * D)),
    c = at(FOTO.lat, FOTO.lon),
    r = at(0, FOTO.lon + 90),
    u = new T.Vector3().crossVectors(c, r);
  earthU.uKam.value.set(r.x, r.y, r.z, u.x, u.y, u.z, c.x, c.y, c.z);
  const t = TIMES.malam, // fotonya diambil di detik ini, jadi Mataharinya juga dari situ
    lon0 = new T.Vector3(...t.lon0),
    axis = new T.Vector3(...t.axis),
    s = new T.Vector3(...t.sun);
  earthU.uSunFoto.value.set(s.dot(lon0), s.dot(axis), s.dot(new T.Vector3().crossVectors(lon0, axis))).normalize();
}
const earth = (() => {
  const v =
    'varying vec3 vN, vQ; void main(){ vQ = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const ball = new T.Mesh(
    new T.SphereGeometry(1, 128, 96),
    new T.ShaderMaterial({
      uniforms: earthU,
      vertexShader: v,
      fragmentShader: `
    uniform sampler2D uFoto, uDekat; uniform mat3 uKam; uniform vec3 uSun, uSunFoto, uView; uniform float uNear, uFlat, uTepi; varying vec3 vN, vQ;
    // pembesaran halus (Catmull-Rom), biar pas di-zoom nggak kotak-kotak
    vec3 halus(sampler2D t, vec2 uv) {
      vec2 s = vec2(textureSize(t, 0)), p = uv * s, q = floor(p - 0.5) + 0.5, f = p - q, f2 = f * f, f3 = f2 * f;
      vec2 a = f2 - 0.5 * (f3 + f), b = 1.5 * f3 - 2.5 * f2 + 1.0, d = 0.5 * (f3 - f2), c = 1.0 - a - b - d, g = b + c;
      vec2 u0 = (q - 1.0) / s, u1 = (q + c / g) / s, u2 = (q + 2.0) / s;
      vec3 k = texture2D(t, vec2(u1.x, u0.y)).rgb * g.x * a.y + texture2D(t, vec2(u0.x, u1.y)).rgb * a.x * g.y + texture2D(t, u1).rgb * g.x * g.y
        + texture2D(t, vec2(u2.x, u1.y)).rgb * d.x * g.y + texture2D(t, vec2(u1.x, u2.y)).rgb * g.x * d.y;
      return max(k / (g.x * a.y + a.x * g.y + g.x * g.y + d.x * g.y + g.x * d.y), 0.0);
    }
    void main() {
      vec3 n = normalize(vN), q = normalize(vQ);
      vec3 P = uKam * (q * vec3(1.0, 0.99331, 1.0) / sqrt(1.0 - 0.00669 * q.y * q.y)); // Bumi agak gepeng
      // makin ke pinggir fotonya makin gepeng. Lewat dari uTepi, dicerminin balik ke tengah
      float t = asin(clamp(P.z / length(P), -1.0, 1.0));
      t = uTepi + abs(t - uTepi);
      vec2 p = normalize(P.xy + 1e-6) * cos(t) * length(P) / (1.0 - sin(t) / 235.0);
      vec3 col = halus(uFoto, 0.5 + p * ${FOTO.half.toFixed(5)});
      vec2 g = vec2(degrees(atan(-q.z, q.x)), degrees(asin(clamp(q.y, -1.0, 1.0))));
      vec2 lo = g - vec2(${DEKAT.lon[0].toFixed(1)}, ${DEKAT.lat[0].toFixed(1)}), hi = vec2(${DEKAT.lon[1].toFixed(1)}, ${DEKAT.lat[1].toFixed(1)}) - g;
      float dekat = uNear * smoothstep(0.0, ${DEKAT.fade.toFixed(1)}, min(min(lo.x, lo.y), min(hi.x, hi.y)));
      if (dekat > 0.0) col = mix(col, halus(uDekat, lo / (lo + hi)), dekat);
      // cahaya: bagi dulu sama Matahari pas difoto, terus kaliin sama Matahari yang sekarang
      float lit = smoothstep(-0.06, 0.12, dot(n, uSun)) * clamp((max(dot(n, uSun), 0.0) + 0.05) / (max(dot(q, uSunFoto), 0.0) + 0.05), 0.0, 1.5);
      float l = dot(col, vec3(0.25, 0.6, 0.15));
      col = max(mix(vec3(l), col, 1.3), 0.0) * lit * 1.9;
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      if (uFlat > 0.5) gl_FragColor = vec4(0.0, 1.0, 0.0, 1.0); // hijau polos, cuma buat ngukur lebar Bumi di tes
    }`,
    }),
  );
  ball.matrixAutoUpdate = false;
  sky.add(ball);
  // selubung udara: garis biru setebal 30 km, cuma kelihatan lewat teleskop
  const halo = new T.Mesh(
    new T.SphereGeometry(1, 128, 96),
    new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: earthU,
      vertexShader: v,
      fragmentShader: `
    uniform vec3 uSun, uView; varying vec3 vN; void main() { vec3 n = normalize(vN); float m = dot(n, uView), km = (1.012 * sqrt(max(1.0 - m * m, 0.0)) - 1.0) * 6371.0;
      gl_FragColor = vec4((1.0 - exp(-vec3(1.6, 3.2, 7.0) * exp(-km / 8.4))) * vec3(0.55, 0.72, 0.95) * smoothstep(-0.2, 0.5, dot(n, uSun)) * 0.55, 1.0);
      #include <colorspace_fragment>
    }`,
    }),
  );
  sky.add(halo);
  // silau Bumi purnama di mata yang udah biasa gelap
  const glow = new T.Mesh(
    new T.PlaneGeometry(700, 700),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader:
        'varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vQ; void main() { float r = degrees(atan(length(vQ) / 1000.0)), e = max(0.0, 1.0 - r / 19.0);
      float v = 0.2 * exp(-max(r - 1.0, 0.0) / 0.45) + 0.055 * exp(-r / 3.2) * e; v += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
      gl_FragColor = vec4(vec3(0.62, 0.8, 1.0) * max(v, 0.0), 1.0); }`,
    }),
  );
  sky.add(glow);
  return { ball, halo, glow };
})();

const daySky = new T.Group();
{
  const glare = new T.Mesh(
    new T.PlaneGeometry(1500, 1500),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      vertexShader:
        'varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vQ; void main() { float r = degrees(atan(length(vQ) / 1000.0)), e = max(0.0, 1.0 - r / 36.0);
      float v = 0.95 * exp(-r / 0.62) + 0.34 * exp(-r / 2.6) + 0.13 * exp(-r / 9.0) * e * e; v += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
      gl_FragColor = vec4(vec3(1.0, 0.95, 0.86) * max(v, 0.0) * step(r, 36.0), 1.0); }`,
    }),
  );
  daySky.glare = glare;
  const disc = new T.Mesh(
    new T.CircleGeometry(rad(SUN_DEG), 40),
    new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
  );
  daySky.disc = disc;
  daySky.add(glare, disc);
  sky.add(daySky);
}

const twin = new T.Vector3(); // Bulan seukuran yang kelihatan dari rumah, dipajang di sebelah Bumi pas mode fokus
const ghostMoon = new T.Group();
{
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const k = c.getContext('2d');
  k.fillStyle = '#d9d5cb';
  k.beginPath();
  k.arc(64, 64, 62, 0, 7);
  k.fill();
  k.fillStyle = 'rgba(120,116,108,.55)';
  [
    [44, 40, 17, 13],
    [70, 34, 12, 10],
    [84, 50, 11, 12],
    [40, 66, 15, 20],
    [60, 88, 12, 8],
    [92, 70, 8, 9],
  ].forEach(([x, y, a, b]) => {
    k.beginPath();
    k.ellipse(x, y, a, b, 0.4, 0, 7);
    k.fill();
  });
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(
    new T.CircleGeometry(rad(MOON_DEG), 40),
    new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }),
  );
  ghostMoon.add(m);
  ghostMoon.disc = m;
  ghostMoon.mat = m.material;
  sky.add(ghostMoon);
}

// ---------- bintang: selalu ada di tempat aslinya, yang berubah mata kamu ----------
// uLimit: bintang paling redup yang lagi kelihatan (magnitudo, makin gede makin redup). uGlow: terangnya Bima Sakti.
// Bima Sakti: ESA/Gaia/DPAC, CC BY-SA 3.0 IGO. Bintang: katalog Hipparcos, 8 byte per bintang (arah x y z, terang, warna).
const starU = { uMap: { value: null }, uGlow: { value: 0 }, uLimit: { value: 0 }, uPx: { value: 1 } };
const stars = new T.Group(),
  milky = new T.Group();
stars.matrixAutoUpdate = false;
sky.add(milky, stars);
const show = (parent, m, order) => {
  m.frustumCulled = false;
  m.renderOrder = order;
  parent.add(m);
};
let asked = false;
function loadStars() {
  if (asked) return;
  asked = true;
  fetch('./bintang.bin')
    .then((r) => r.arrayBuffer())
    .then((buf) => {
      const v = new DataView(buf),
        n = buf.byteLength / 8,
        pos = new Float32Array(n * 3),
        star = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        for (let k = 0; k < 3; k++) pos[i * 3 + k] = (v.getInt16(i * 8 + k * 2, true) / 32767) * 2000;
        star[i * 2] = v.getUint8(i * 8 + 6) / 25 - 2;
        star[i * 2 + 1] = v.getUint8(i * 8 + 7) / 100 - 0.5;
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setAttribute('star', new T.BufferAttribute(star, 2));
      show(
        stars,
        new T.Points(
          g,
          new T.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: T.AdditiveBlending,
            uniforms: starU,
            // warna cuma kebaca di bintang yang terang, yang redup kelihatan putih. Mata emang gitu
            vertexShader: `attribute vec2 star; uniform float uPx, uLimit; varying vec3 vC;
            void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              float f = pow(10.0, -0.4 * star.x), b = star.y, seen = 1.0 - smoothstep(uLimit - 1.1, uLimit + 0.5, star.x);
              if (seen <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = uPx * (1.5 + 5.0 * pow(f, 0.3));
              vec3 c = b < 0.4 ? mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.98, 0.95), (b + 0.4) / 0.8) : mix(vec3(1.0, 0.98, 0.95), vec3(1.0, 0.7, 0.42), clamp((b - 0.4) / 1.4, 0.0, 1.0));
              vC = mix(c, vec3(0.94, 0.97, 1.0), smoothstep(2.0, 4.5, star.x)) * seen * min(2.6 * pow(f, 0.42), 1.7); }`,
            fragmentShader: `varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5) * 2.0;
              gl_FragColor = vec4(vC * (exp(-r * r * 9.0) + 0.12 * exp(-r * r * 2.5)) * smoothstep(1.0, 0.7, r), 1.0);
              #include <colorspace_fragment>
            }`,
          }),
        ),
        -1,
      );
    })
    .catch(() => {}); // internet putus: langitnya hitam polos, gamenya tetap jalan
}
function loadMilky() {
  if (milky.asked) return;
  milky.asked = true;
  new T.TextureLoader().load('./bima-sakti.webp', (t) => {
    Object.assign(t, {
      colorSpace: T.SRGBColorSpace,
      wrapS: T.RepeatWrapping,
      minFilter: T.LinearFilter,
      generateMipmaps: false,
    });
    starU.uMap.value = t;
    show(
      milky,
      new T.Mesh(
        new T.SphereGeometry(2500, 48, 24),
        new T.ShaderMaterial({
          side: T.BackSide,
          depthWrite: false,
          uniforms: starU,
          vertexShader:
            'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          // di gelap, mata hampir nggak bisa lihat warna
          fragmentShader: `varying vec3 vD; uniform sampler2D uMap; uniform float uGlow; void main() { vec3 d = normalize(vD);
          vec3 c = texture2D(uMap, vec2(fract(atan(d.x, -d.z) / 6.2831853), (degrees(asin(d.y)) + 8.0) / 98.0)).rgb;
          c = mix(vec3(0.9, 0.96, 1.05) * dot(c, vec3(0.3, 0.5, 0.2)), c, 0.3);
          gl_FragColor = vec4(c * uGlow, 1.0);
          #include <colorspace_fragment>
          gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 200.0;
        }`,
        }),
      ),
      -2,
    );
  });
}
// matanya ada di bayangan modul? Ditarik garis dari mata ke Matahari
let shade = 0;
function shaded(x, y, z) {
  const l = Math.hypot(SUN.x, SUN.z),
    dx = LANDER.x - x,
    dz = LANDER.z - z,
    ahead = (dx * SUN.x + dz * SUN.z) / l,
    side = Math.abs(dx * SUN.z - dz * SUN.x) / l,
    h = y + (ahead * SUN.y) / l;
  return ahead > 0 && !night ? smooth(2.3, 1.9, side) * smooth(5.8, 5.2, h) * smooth(0.9, 1.3, h) : 0;
}
function adapt(v, dt) {
  shade = shaded(v.x, v.y, v.z);
  const [ex, ey] = skyPoint('bumi'),
    front = p3.z < 1,
    // yang bikin silau: tanah yang masuk pandangan, dan malam-malam juga Buminya
    soil = smooth(3, -5, v.pitch - v.fov / 2),
    earthlight = front ? smooth(1.3, 1, Math.max(Math.abs((2 * ex) / W - 1), Math.abs((2 * ey) / H - 1))) : 0,
    to = night ? 6.8 - 2.3 * Math.max(soil, earthlight) : -3 + 6 * shade * (1 - soil),
    e = starU.uLimit.value;
  // silau langsung kerasa, biasa gelap butuh waktu. Aslinya belasan menit, di sini belasan detik
  starU.uLimit.value += (to - e) * (1 - Math.exp(-dt / (to < e ? 0.35 : e < 4.4 ? 1.1 : 6)));
  starU.uGlow.value = night ? 0.4 * smooth(5, 6.6, starU.uLimit.value) : 0;
  stars.visible = starU.uLimit.value > -1.6;
  milky.visible = starU.uGlow.value > 0;
}
export const inShade = () => shade > 0.8;

// ---------- dipanggil dari app.js ----------
export function setTime(name) {
  const t = TIMES[name];
  night = name === 'malam';
  SUN.set(...t.sun).normalize();
  EARTH.set(...t.earth).normalize();
  LIGHT.copy(night ? EARTH : SUN);
  EARTH_DEG = t.deg;
  [EARTH_AZ, EARTH_EL] = azel(EARTH);
  GLOBE = globe(t);
  [lightAz] = azel(LIGHT);

  // Bumi, silaunya, dan Bulan pembanding
  const lon0 = new T.Vector3(...t.lon0),
    axis = new T.Vector3(...t.axis),
    at = EARTH.clone().multiplyScalar(far),
    size = rad(EARTH_DEG);
  earthU.uView.value.copy(EARTH).negate();
  earthU.uTepi.value = (night ? 6 : 17) * D; // malam: Bulan hampir searah sama kamera NASA, jadi hampir semuanya kefoto
  earth.ball.matrix.makeBasis(lon0, axis, new T.Vector3().crossVectors(lon0, axis)).scale(vs.setScalar(size)).setPosition(at);
  earth.halo.position.copy(at);
  earth.halo.scale.setScalar(size * 1.012);
  earth.glow.position.copy(at).multiplyScalar(0.98);
  earth.glow.lookAt(0, 0, 0);
  earth.glow.visible = night;
  twin
    .crossVectors(EARTH, up)
    .normalize()
    .multiplyScalar(Math.tan(2.35 * D))
    .add(EARTH)
    .normalize();
  ghostMoon.disc.position.copy(twin).multiplyScalar(far);
  ghostMoon.disc.lookAt(0, 0, 0);
  daySky.visible = !night;
  daySky.glare.position.copy(SUN).multiplyScalar(far);
  daySky.glare.lookAt(0, 0, 0);
  daySky.disc.position.copy(SUN).multiplyScalar(far * 0.99);
  daySky.disc.lookAt(0, 0, 0);
  loadStars();
  if (night) loadMilky();
  const [a, b, c] = t.frame;
  stars.matrix.set(...a, 0, ...b, 0, ...c, 0, 0, 0, 0, 1);
  stars.matrixWorldNeedsUpdate = true;
  starU.uLimit.value = 0;

  // cahaya di tanah
  shared.uLight.value.set(...(night ? [0.42, 0.5, 0.61] : [1.62, 1.56, 1.47]));
  lamp.color.set(night ? 0xc9dcff : 0xfff3e2);
  lamp.intensity = night ? 1.4 : 4.4;
  lamp.shadow.radius = night ? 3.4 : 1.6; // Bumi hampir 4 kali lebih lebar dari Matahari, bayangannya lebih lembut
  bounce.intensity = night ? 0.18 : 0.62;
  prints.material.color.setScalar(night ? 0.32 : 1);
  lampRight.crossVectors(up, LIGHT).normalize();
  lampUp.crossVectors(LIGHT, lampRight);
  if (map) farShadow();
  dirty = true;
}
// bayangan modul: 13 meter, menjauh dari sumber cahaya
function farShadow() {
  const q = farShade.geometry.attributes.position,
    l = Math.hypot(LIGHT.x, LIGHT.z),
    sx = -LIGHT.x / l,
    sz = -LIGHT.z / l;
  for (let k = 0, j = 0; j <= 30; j++)
    for (let i = 0; i <= 6; i++, k++) {
      const u = j / 30,
        w = (i / 6 - 0.5) * 2 * (u < 0.45 ? 2.15 : 2.15 - (u - 0.45) * 2.6) * (u > 0.93 ? 0.6 : 1),
        x = LANDER.x + sx * u * 12.6 - sz * w,
        z = LANDER.z + sz * u * 12.6 + sx * w;
      q.setXYZ(k, x, ground(map, x, z) + 0.02, z);
    }
  q.needsUpdate = true;
}
export function resize(w, h, ratio) {
  W = w;
  H = h;
  gl.setPixelRatio(ratio);
  gl.setSize(w, h, false);
  glow.material.uniforms.uPx.value = starU.uPx.value = gl.getPixelRatio();
  dirty = true;
}
export function load(m) {
  map = m;
  buildGround();
  rockMats = map.rocks.map((o, i) => pose(o.x, ground(map, o.x, o.z) + o.r * 0.2, o.z, o.r, i).clone());
  rocksAt = null;
  pebAt = '';
  const p = glow.geometry.attributes.position;
  map.craters.forEach((c, k) => {
    const b = beacons[k],
      d = Math.hypot(c.spot.x, c.spot.z),
      ux = c.spot.x / d,
      uz = c.spot.z / d,
      side = hash(k, map.seed, 9) < 0.5 ? -1 : 1,
      x = c.spot.x + ux * 1.5 - uz * side * 1.1,
      z = c.spot.z + uz * 1.5 + ux * side * 1.1,
      y = ground(map, x, z);
    b.g.position.set(x, y, z);
    b.home = new T.Vector3(c.spot.x, ground(map, c.spot.x, c.spot.z) + 0.08, c.spot.z);
    b.loot.position.copy(b.home);
    b.loot.rotation.set(0.2, k * 2, 0.1);
    b.loot.scale.setScalar(0.17);
    b.loot.visible = true;
    b.grab = -1;
    b.on = 1;
    p.setXYZ(k, x, y + POLE + 0.04 + k * 0.075, z);
  });
  p.needsUpdate = true;
  flag.position.set(FLAG.x, ground(map, FLAG.x, FLAG.z), FLAG.z);
  farShadow();
  printed = 0;
  walked(0.2, -0.2, FLAG.x + 0.5, FLAG.z + 0.35);
  walked(FLAG.x + 0.3, FLAG.z + 0.9, 0, 0.4);
  dirty = true;
}
export function grab(k) {
  beacons[k].grab = 0;
  beacons[k].on = 0;
}
const last = { x: 1e9, z: 0, y: 0, yaw: 0, tx: 0, tz: 0 };
// v: kamera {x, y, z, yaw, pitch, roll, fov}. b: badan {x, y, z, yaw, swing, show}
export function place(v, b, dt, now) {
  cam.fov = v.fov;
  cam.aspect = W / H;
  cam.position.set(v.x, v.y, v.z);
  cam.rotation.set(v.pitch * D, -v.yaw * D, v.roll * D);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  Object.assign(skyCam, { fov: cam.fov, aspect: cam.aspect });
  skyCam.rotation.copy(cam.rotation);
  skyCam.updateProjectionMatrix();
  skyCam.updateMatrixWorld();
  shared.uEye.value.set(v.x, v.z);
  adapt(v, dt);

  body.visible = b.show;
  body.position.set(b.x, b.y, b.z);
  body.rotation.set(-(b.lean || 0) * D, -b.yaw * D, 0, 'YXZ');
  for (const { leg, arm, s } of limbs) {
    leg.rotation.x = s * b.swing * 0.5 + (b.tuck || 0) * 0.35;
    arm.rotation.x = -s * b.swing * 0.35 + (b.tuck || 0) * 0.5;
  }

  if (!rocksAt || Math.hypot(rocksAt.x - v.x, rocksAt.z - v.z) > 2) sortRocks(v.x, v.z);
  sortPebbles(v.x, v.z);
  beacons.forEach((o, k) => {
    const b = o.on * blink(k, now);
    glow.geometry.attributes.on.setX(k, b);
    o.bulb.color.setRGB(0.05 + 0.95 * b, 0.045 + 0.5 * b, 0.04 + 0.12 * b); // batunya udah diambil: lampunya mati
    if (o.grab < 0) return;
    o.grab += dt / 0.6; // batunya keangkat ke arah dada
    const u = smooth(0, 1, o.grab);
    vo.set(v.x + Math.sin(v.yaw * D) * 0.35, v.y - 0.55, v.z - Math.cos(v.yaw * D) * 0.35);
    o.loot.position.lerpVectors(o.home, vo, u);
    o.loot.rotation.x += dt * 2;
    o.loot.visible = o.grab < 1;
    if (o.grab >= 1) o.grab = -1;
    dirty = true;
  });
  glow.geometry.attributes.on.needsUpdate = true;

  // kotak bayangan ngikut pemain, digeser pas sepiksel-sepiksel biar tepinya nggak kedip
  const t = vo.set(v.x + Math.sin(v.yaw * D) * 9, b.y, v.z - Math.cos(v.yaw * D) * 9),
    sx = (2 * SHADE.x) / SHADE.px,
    sy = (2 * SHADE.y) / SHADE.px,
    a = t.dot(lampRight),
    c = t.dot(lampUp);
  t.addScaledVector(lampRight, Math.round(a / sx) * sx - a).addScaledVector(lampUp, Math.round(c / sy) * sy - c);
  lamp.target.position.copy(t);
  lamp.position.copy(t).addScaledVector(LIGHT, 70);
  farShade.material.opacity = 0.93 * smooth(28, 38, Math.hypot(t.x - LANDER.x, t.z - LANDER.z));
  if (
    last.x !== b.x ||
    last.y !== b.y ||
    last.z !== b.z ||
    last.yaw !== b.yaw ||
    last.tx !== t.x ||
    last.tz !== t.z ||
    last.s !== b.swing ||
    b.lean
  )
    dirty = true;
  Object.assign(last, { x: b.x, y: b.y, z: b.z, yaw: b.yaw, tx: t.x, tz: t.z, s: b.swing });

  // mata nyesuain pas ngadep Matahari, atau ngadep Bumi pas malam
  const toSun = Math.cos((v.yaw - lightAz) * D);
  shared.uGain.value += (1 + 2.2 * smooth(-0.35, 0.8, toSun) - shared.uGain.value) * (1 - Math.exp(-dt * 2.2));
}
// ---------- teleskop: cuma langit yang digambar, dari lensa yang ngarah ke Bumi, utara selalu di atas ----------
const lens = new T.PerspectiveCamera(10, 1, 10, 3000);
export let sharpness = 0; // 0 foto kecil, 1 foto utuh, 2 sama foto dekat Indonesia
let fetching = null;
const photo = (u) =>
  new Promise((ok, no) =>
    new T.TextureLoader().load(
      u,
      (t) => {
        t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = 4;
        ok(t);
      },
      undefined,
      no,
    ),
  );
export function loadEarth() {
  fetching ??= (async () => {
    try {
      if (sharpness < 1) {
        earthU.uFoto.value = await photo('./bumi.webp');
        sharpness = 1;
      }
      if (sharpness < 2) {
        earthU.uDekat.value = await photo('./indonesia.webp');
        sharpness = 2;
      }
    } finally {
      fetching = null;
    }
  })();
  return fetching;
}
function aimLens({ x, y, fov, cx, cy }) {
  const { c, n, e } = GLOBE,
    size = rad(EARTH_DEG);
  lens.fov = fov;
  lens.aspect = W / H;
  lens.up.set(...n);
  lens.lookAt(
    vo
      .set(...c)
      .multiplyScalar(-far)
      .addScaledVector(vs.set(...e), x * size)
      .addScaledVector(vs.set(...n), y * size),
  );
  lens.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H); // titik yang dibidik jatuh di tengah lingkaran
  lens.updateMatrixWorld();
}
// posisi lintang bujur di layar, pas lagi di teleskop
export const lensPoint = (lat, lon) => {
  const q = spot(GLOBE, lat, lon),
    size = rad(EARTH_DEG);
  p3.set(...GLOBE.c)
    .multiplyScalar(-far)
    .addScaledVector(vs.set(...GLOBE.e), q.x * size)
    .addScaledVector(vs.set(...GLOBE.n), q.y * size)
    .project(lens);
  return [((p3.x + 1) / 2) * W, ((1 - p3.y) / 2) * H, q.seen];
};
// o: null = mata biasa. {x, y, fov, cx, cy, near} = lewat teleskop
export function draw(focus = 0, o = null) {
  gl.info.reset();
  if (o) {
    aimLens(o);
    const { uLimit } = starU,
      was = [uLimit.value, stars.visible, milky.visible, earth.glow.visible, daySky.visible, ghostMoon.visible];
    uLimit.value = 7.5;
    earthU.uNear.value = sharpness > 1 ? o.near : 0;
    stars.visible = true;
    milky.visible = earth.glow.visible = daySky.visible = ghostMoon.visible = false;
    gl.clear();
    gl.render(sky, lens);
    [uLimit.value, stars.visible, milky.visible, earth.glow.visible, daySky.visible, ghostMoon.visible] = was;
    earthU.uNear.value = 0;
    return;
  }
  ghostMoon.mat.opacity = smooth(0.55, 1, focus) * 0.92;
  ghostMoon.visible = focus > 0.5;
  if (dirty) {
    gl.shadowMap.needsUpdate = true;
    dirty = false;
  }
  gl.clear();
  gl.render(sky, skyCam);
  gl.clearDepth();
  gl.render(world, cam);
}
const p3 = new T.Vector3();
const toScreen = (p) => [((p.x + 1) / 2) * W, ((1 - p.y) / 2) * H, p.z < 1 && Math.abs(p.x) < 1 && Math.abs(p.y) < 1];
export const skyPoint = (name) =>
  toScreen(
    p3
      .copy(name === 'bumi' ? EARTH : twin)
      .multiplyScalar(far)
      .project(skyCam),
  ); // titik di langit -> layar
export const worldPoint = (x, y, z) => toScreen(p3.set(x, y, z).project(cam));
export const setFlat = (on) => {
  earthU.uFlat.value = on; // cuma buat tes: Bumi hijau polos biar gampang diukur
  earth.halo.visible = !on;
  earth.glow.visible = !on && night;
};
export const stats = () => ({ triangles: gl.info.render.triangles, calls: gl.info.render.calls });
setTime('siang');
