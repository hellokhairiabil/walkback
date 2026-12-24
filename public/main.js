// PROTOTIPE, bakal dibuang. Satu pertanyaan: Bumi seukuran asli di layar HP kerasa wow atau nggak?
import * as T from './three.js';

// Mare Crisium 17 LU 62 BT, 17 Agustus 2045 jam 15.30 WIB. Dihitung dari posisi Bumi, Bulan, dan Matahari. x timur, y atas, z selatan.
const SUN = new T.Vector3(0.88164, 0.45105, 0.13881).normalize();
const EARTH = new T.Vector3(-0.81495, 0.57604, 0.06342).normalize();
const EARTH_DEG = 1.954,
  MOON_DEG = 0.518,
  SUN_DEG = 0.533,
  G = 1.62,
  EYE = 1.7;
const AXIS_N = new T.Vector3(0.06071, 0.62725, -0.77644),
  LON0 = new T.Vector3(0.16836, 0.7603, 0.62738);

const LANDER = [8.6, -11]; // timur laut pemain, 14 m
const D = Math.PI / 180,
  $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const azel = (v) => [Math.atan2(v.x, -v.z) / D, Math.asin(v.y) / D];
const [EARTH_AZ, EARTH_EL] = azel(EARTH),
  [SUN_AZ, SUN_EL] = azel(SUN),
  SHADOW_AZ = SUN_AZ - 180;

// ---------- medan ----------
const hash = (x, z, s) => {
  let n = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ Math.imul(s, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  n ^= n >>> 16;
  return (n >>> 0) / 4294967296;
};
const noise = (x, z, s) => {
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
};
const fbm = (x, z, s, o = 4) => {
  let v = 0,
    a = 0.5;
  for (let i = 0; i < o; i++) {
    v += a * (noise(x, z, s + i) - 0.5);
    x *= 2.03;
    z *= 2.03;
    a *= 0.5;
  }
  return v;
};

const CRATERS = [
  [0.7, 0.42],
  [1.7, 0.34],
  [4.2, 0.3],
  [11, 0.3],
  [27, 0.34],
  [70, 0.36],
  [180, 0.4],
];
function craters(x, z) {
  let h = 0;
  CRATERS.forEach(([size, chance], o) => {
    const cell = size * 2.1,
      ci = Math.floor(x / cell),
      cj = Math.floor(z / cell);
    for (let i = ci - 1; i <= ci + 1; i++)
      for (let j = cj - 1; j <= cj + 1; j++) {
        if (hash(i, j, 40 + o) > chance) continue;
        const cx = (i + hash(i, j, 50 + o)) * cell,
          cz = (j + hash(i, j, 60 + o)) * cell;
        const r = size * (0.28 + 0.4 * hash(i, j, 70 + o) ** 1.6);
        if (Math.hypot(cx, cz) < r * 1.7 + 0.9) continue; // jangan pas di kaki pemain
        const t = Math.hypot(x - cx, z - cz) / r;
        if (t > 2.2) continue;
        const deep = r * 0.36 * (0.25 + 0.75 * hash(i, j, 80 + o) ** 1.5) * (r > 20 ? 0.6 : 1);
        if (t < 1) h -= deep * (1 - t * t) ** 1.25;
        h += deep * 0.3 * Math.exp(-(((t - 1) / 0.27) ** 2));
      }
  });
  return h;
}
const swell = (x, z) => {
  const d = Math.hypot(x, z);
  return (
    fbm(x / 9, z / 9, 3) * 0.22 +
    fbm(x / 52, z / 52, 9) * 1.5 +
    fbm(x / 420, z / 420, 15) * 14 * smooth(60, 500, d) +
    smooth(900, 2600, d) * (fbm(x / 1000 + 4, z / 1000, 21, 5) + 0.16) * 120
  );
};
const raw = (x, z) => swell(x, z) + craters(x, z),
  base0 = raw(0, 0);
const height = (x, z) => raw(x, z) - base0 - (x * x + z * z) / 3474800; // lengkung Bulan, jari-jari 1.737,4 km

// ---------- bahan: tanah Bulan ----------
// Tanah Bulan mantulin cahaya balik ke arah datangnya, jadi terang di seberang Matahari dan ada halo di sekitar bayangan kepala.
const LUNAR = /* glsl */ `
  vec3 lunar(vec3 N, vec3 L, vec3 V, vec3 albedo, float shade) {
    float m0 = max(dot(N, L), 0.0), m = max(dot(N, V), 0.03), a = acos(clamp(dot(L, V), -1.0, 1.0));
    float phase = exp(-0.82 * a) * (1.0 + 0.5 * exp(-a / 0.06) + 0.22 * exp(-a / 0.3));
    float lit = mix(m0 * 1.5, 2.0 * m0 / (m0 + m), 0.62) * phase;
    vec3 bounce = vec3(0.013, 0.0125, 0.012) * (0.55 + 0.45 * N.y) + vec3(0.0006, 0.0009, 0.0015);
    return albedo * (lit * shade * vec3(1.62, 1.56, 1.47) + bounce);
  }`;
const VERT = /* glsl */ `
  #include <common>
  #include <shadowmap_pars_vertex>
  varying vec3 vP; varying vec3 vN; varying float vTone;
  attribute float tone;
  void main() {
    #include <beginnormal_vertex>
    #include <defaultnormal_vertex>
    vec4 local = vec4(position, 1.0); vec3 n = normal;
    #ifdef USE_INSTANCING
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
  uniform vec3 uSun; uniform sampler2D uGrain; uniform float uGain;
  varying vec3 vP; varying vec3 vN; varying float vTone;
  ${LUNAR}
  void main() {
    vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
    float d = length(cameraPosition - vP);
    vec3 albedo = vec3(0.225, 0.214, 0.199) * vTone;
    #ifdef GROUND
      vec2 p = vP.xz; mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
      vec4 a = texture2D(uGrain, p * 1.15), b = texture2D(uGrain, r * p * 0.31), c = texture2D(uGrain, r * r * p * 0.067), e = texture2D(uGrain, p * 0.0091);
      vec2 g = (a.xy - 0.5) * 0.85 * (1.0 - smoothstep(5.0, 22.0, d)) + (b.xy - 0.5) * 0.75 * (1.0 - smoothstep(20.0, 90.0, d)) + (c.xy - 0.5) * 0.6 * (1.0 - smoothstep(110.0, 420.0, d)) + (e.xy - 0.5) * 0.55;
      N = normalize(N + vec3(g.x, 0.0, g.y));
      albedo *= 0.86 + 0.2 * (a.z - 0.5) * (1.0 - smoothstep(4.0, 16.0, d)) + 0.24 * b.z * 0.6 + 0.3 * (c.z - 0.5) + 0.34 * (e.z - 0.5);
    #else
      vec4 k = texture2D(uGrain, vP.xz * 1.9 + vP.y * 1.3), l = texture2D(uGrain, vP.zy * 2.7 + vP.x);
      N = normalize(N + (vec3(k.x, l.x, k.y) - 0.5) * 0.7); albedo *= 0.82 + 0.36 * k.z;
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
const shared = { uSun: { value: SUN }, uGrain: { value: grain() }, uGain: { value: 1 } };
const lunarMat = (ground) => {
  const m = new T.ShaderMaterial({
    uniforms: T.UniformsUtils.merge([T.UniformsLib.lights, {}]),
    vertexShader: VERT,
    fragmentShader: FRAG,
    lights: true,
    defines: ground ? { GROUND: 1 } : {},
  });
  Object.assign(m.uniforms, shared);
  return m;
};

// ---------- adegan ----------
const canvas = $('layar');
const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
gl.setClearColor(0x000000, 1);
gl.autoClear = false;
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

const lamp = new T.DirectionalLight(0xfff3e2, 4.4);
lamp.position.copy(SUN).multiplyScalar(70);
lamp.castShadow = true;
Object.assign(lamp.shadow.camera, { left: -26, right: 26, top: 18, bottom: -18, near: 10, far: 130 });
lamp.shadow.mapSize.set(2048, 2048);
lamp.shadow.bias = -0.0006;
lamp.shadow.normalBias = 0.02;
lamp.shadow.radius = 1.6;
world.add(lamp, lamp.target, new T.HemisphereLight(0x0a0c12, 0x9a9385, 0.62)); // sisi gelap kena pantulan tanah

{
  // tanah: cincin rapat di dekat kaki, renggang di jauh
  const SEG = 300,
    RING = 236,
    R0 = 0.3,
    R1 = 3700,
    n = RING * SEG + 1,
    pos = new Float32Array(n * 3),
    tone = new Float32Array(n),
    idx = [];
  tone[n - 1] = 1;
  pos[(n - 1) * 3 + 1] = height(0, 0);
  for (let i = 0; i < RING; i++) {
    const r = R0 * (R1 / R0) ** (i / (RING - 1));
    for (let j = 0; j < SEG; j++) {
      const a = (j / SEG) * Math.PI * 2,
        x = Math.cos(a) * r,
        z = Math.sin(a) * r,
        k = i * SEG + j;
      pos.set([x, height(x, z), z], k * 3);
      tone[k] = 1 + fbm(x / 34, z / 34, 77, 3) * 0.28;
      const j2 = (j + 1) % SEG;
      if (i === 0) idx.push(n - 1, i * SEG + j2, k);
      else idx.push(k - SEG, i * SEG + j2, k, k - SEG, (i - 1) * SEG + j2, i * SEG + j2);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('tone', new T.BufferAttribute(tone, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.Mesh(g, lunarMat(true));
  m.receiveShadow = true;
  m.castShadow = true;
  m.frustumCulled = false;
  world.add(m);
}

{
  // batu
  const geo = (seed, detail) => {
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
    g.setAttribute('tone', new T.BufferAttribute(new Float32Array(pos.length / 3).fill(1.04), 1));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };
  const blocked = (x, z, r) => {
    if (x < 0 && x > -13 && Math.abs(z) < 0.9 + r) return true;
    const u = clamp((x * LANDER[0] + z * LANDER[1]) / (LANDER[0] ** 2 + LANDER[1] ** 2), 0, 1),
      d = Math.hypot(x - LANDER[0] * u, z - LANDER[1] * u);
    return r > 0.12 && (d < 2.2 + r || Math.hypot(x - LANDER[0], z - LANDER[1]) < 5 + r);
  };
  const mat = lunarMat(false),
    m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    e = new T.Euler(),
    s = new T.Vector3(),
    o = new T.Vector3();
  [
    [geo(3, 3), 90, 7, 95, 0.1, 1.05],
    [geo(11, 2), 260, 3.2, 44, 0.03, 0.26],
    [geo(23, 1), 420, 1.3, 13, 0.008, 0.05],
  ].forEach(([g, count, near, far, small, big], k) => {
    const inst = new T.InstancedMesh(g, mat, count);
    inst.castShadow = inst.receiveShadow = true;
    inst.frustumCulled = false;
    for (let i = 0; i < count; i++) {
      let x,
        z,
        r,
        tries = 0;
      r = small + (big - small) * hash(i, k, 91) ** 4;
      do {
        const a = hash(i, tries, 93 + k) * Math.PI * 2,
          d = near + (far - near) * hash(i, tries, 97 + k) ** 1.3;
        x = Math.cos(a) * d;
        z = Math.sin(a) * d;
        tries++;
      } while (tries < 12 && blocked(x, z, r)); // jalur bayangan pemain, jalur ke modul, dan bawah modul dikosongin
      e.set(hash(i, k, 101) * 0.7, hash(i, k, 103) * 6.3, hash(i, k, 107) * 0.7);
      q.setFromEuler(e);
      inst.setMatrixAt(i, m4.compose(o.set(x, height(x, z) + r * 0.22, z), q, s.setScalar(r)));
    }
    world.add(inst);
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

{
  // modul pendarat fiktif, di kanan belakang pemain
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
  const [gx, gz] = LANDER;
  g.position.set(gx, height(gx, gz) + 0.02, gz);
  world.add(g);
}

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
  const a = 275 * D,
    r = 6.8,
    x = Math.sin(a) * r,
    z = -Math.cos(a) * r;
  g.position.set(x, height(x, z), z);
  g.rotation.set(0.02, 14 * D, -0.035);
  world.add(g);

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
  const steps = [];
  const walk = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0),
      n = Math.round(L / 0.62),
      h = Math.atan2(x1 - x0, -(z1 - z0));
    for (let i = 1; i < n; i++) {
      const u = i / n,
        s = i % 2 ? 0.13 : -0.13,
        bend = Math.sin(u * Math.PI) * 0.35;
      steps.push([
        x0 + (x1 - x0) * u + Math.cos(h) * (s + bend),
        z0 + (z1 - z0) * u + Math.sin(h) * (s + bend),
        h + (hash(i, 7, 3) - 0.5) * 0.3,
      ]);
    }
  };
  walk(6.0, -8.2, 0.3, -0.4);
  walk(-0.4, -0.1, x + 0.5, z + 0.35);
  walk(x + 0.3, z + 0.9, -0.5, 0.5);
  const inst = new T.InstancedMesh(
      plane,
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(c),
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      }),
      steps.length,
    ),
    o = new T.Group();
  steps.forEach(([sx, sz, h], i) => {
    o.position.set(sx, height(sx, sz) + 0.012, sz);
    o.rotation.y = -h;
    o.updateMatrix();
    inst.setMatrixAt(i, o.matrix);
  });
  inst.frustumCulled = false;
  world.add(inst);
}

// badan pemain: cuma kelihatan bayangannya, sama sepatunya kalau nunduk
const body = new T.Group();
{
  const ghost = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
    suit = std(0xb9b5ab, 0.9);
  const part = (geo, x, y, z, rx = 0, rz = 0) => {
    const m = put(body, geo, ghost, x, y, z, rx, 0, rz);
    m.receiveShadow = false;
    return m;
  };
  for (const s of [-1, 1]) {
    put(body, new T.BoxGeometry(0.13, 0.11, 0.32), suit, s * 0.14, 0.055, -0.05);
    part(new T.CapsuleGeometry(0.105, 0.62, 4, 10), s * 0.14, 0.52, 0.02);
    part(new T.CapsuleGeometry(0.075, 0.42, 4, 10), s * 0.37, 1.12, -0.05, 0.25, s * 0.22);
  }
  part(new T.CapsuleGeometry(0.225, 0.34, 4, 14), 0, 1.16, 0);
  part(new T.BoxGeometry(0.5, 0.68, 0.27), 0, 1.24, 0.29);
  part(new T.SphereGeometry(0.175, 18, 14), 0, 1.68, 0);
  world.add(body);
}

// ---------- langit: Bumi, Matahari, pembanding ----------
const far = 1000,
  rad = (deg) => far * Math.sin((deg * D) / 2),
  load = (u, srgb) => {
    const t = new T.TextureLoader().load(u, () => {
      dirty = true;
    });
    if (srgb) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
let dirty = true;
const earthU = {
  uDay: { value: load('./bumi.jpg', true) },
  uCloud: { value: load('./awan.jpg') },
  uSun: { value: SUN },
  uView: { value: EARTH.clone().negate() },
  uFlat: { value: 0 },
};
{
  const basis = new T.Matrix4().makeBasis(LON0, AXIS_N, new T.Vector3().crossVectors(LON0, AXIS_N));
  const v =
    'varying vec3 vN; varying vec2 vUv; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const earth = new T.Mesh(
    new T.SphereGeometry(1, 96, 64),
    new T.ShaderMaterial({
      uniforms: earthU,
      vertexShader: v,
      fragmentShader: `
    uniform sampler2D uDay, uCloud; uniform vec3 uSun, uView; uniform float uFlat; varying vec3 vN; varying vec2 vUv;
    void main() {
      vec3 n = normalize(vN), base = texture2D(uDay, vUv).rgb; float s = dot(n, uSun), m = max(dot(n, uView), 0.0), c = texture2D(uCloud, vUv).r;
      float sea = texture2D(uCloud, vUv).g;
      base = mix(base * vec3(1.5, 1.45, 1.35), mix(vec3(0.012, 0.062, 0.2), base * vec3(1.0, 1.9, 1.9), 0.28), sea);
      vec3 col = mix(base, vec3(0.96, 0.97, 1.0), smoothstep(0.05, 0.9, c) * 0.95) * smoothstep(-0.05, 1.0, s) * 1.75;
      col += vec3(1.0, 0.93, 0.8) * pow(max(dot(n, normalize(uSun + uView)), 0.0), 38.0) * sea * (1.0 - c) * 0.16;
      col += vec3(0.16, 0.42, 1.0) * pow(1.0 - m, 2.6) * smoothstep(-0.12, 0.5, s) * 1.25;
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      if (uFlat > 0.5) gl_FragColor = vec4(0.0, 1.0, 0.0, 1.0); // hijau polos, cuma buat ngukur lebar Bumi di tes
    }`,
    }),
  );
  earth.matrixAutoUpdate = false;
  earth.matrix
    .copy(basis)
    .scale(new T.Vector3().setScalar(rad(EARTH_DEG)))
    .setPosition(EARTH.clone().multiplyScalar(far));
  sky.add(earth);
  const halo = new T.Mesh(
    new T.SphereGeometry(1, 64, 48),
    new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: earthU,
      vertexShader: v,
      fragmentShader: `
    uniform vec3 uSun, uView; varying vec3 vN; void main() { vec3 n = normalize(vN); float e = clamp(-dot(n, uView) / 0.2, 0.0, 1.0); gl_FragColor = vec4(vec3(0.2, 0.48, 1.0) * e * smoothstep(-0.2, 0.6, dot(n, uSun)) * 0.8, 1.0);
      #include <colorspace_fragment>
    }`,
    }),
  );
  halo.position.copy(EARTH).multiplyScalar(far);
  halo.scale.setScalar(rad(EARTH_DEG) * 1.02);
  sky.add(halo);
  earthU.halo = halo;
}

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
  glare.position.copy(SUN).multiplyScalar(far);
  glare.lookAt(0, 0, 0);
  sky.add(glare);
  const disc = new T.Mesh(
    new T.CircleGeometry(rad(SUN_DEG), 40),
    new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
  );
  disc.position.copy(SUN).multiplyScalar(far * 0.99);
  disc.lookAt(0, 0, 0);
  sky.add(disc);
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
  const right = new T.Vector3().crossVectors(EARTH, new T.Vector3(0, 1, 0)).normalize();
  twin
    .copy(EARTH)
    .addScaledVector(right, Math.tan(2.35 * D))
    .normalize();
  const m = new T.Mesh(
    new T.CircleGeometry(rad(MOON_DEG), 40),
    new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }),
  );
  m.position.copy(twin).multiplyScalar(far);
  m.lookAt(0, 0, 0);
  ghostMoon.add(m);
  ghostMoon.mat = m.material;
  sky.add(ghostMoon);
}

// ---------- layar: berapa milimeter satu piksel, kira-kira ----------
let W = 1,
  H = 1,
  mm = 0.17,
  eyeMm = 350,
  sharp = 2.5,
  NORMAL = 60;
const focusFov = () => (2 * Math.atan((H * mm) / 2 / eyeMm)) / D; // FOV yang bikin ukuran di layar = ukuran di mata
const earthPx = (fov) => (H * Math.tan((EARTH_DEG * D) / 2)) / Math.tan((fov * D) / 2);
function size() {
  W = innerWidth;
  H = innerHeight;
  const phone = matchMedia('(pointer: coarse)').matches && Math.min(W, H) < 620;
  mm = phone ? 67 / Math.min(screen.width, screen.height) : 0.22;
  eyeMm = phone ? 350 : 550;
  NORMAL = W < H ? 60 : (2 * Math.atan(Math.tan(42.5 * D) / (W / H))) / D;
  const was = REST.pitch;
  REST.pitch = EARTH_EL - NORMAL * 0.335;
  if (!touched && intro === null) pitch += REST.pitch - was;
  gl.setPixelRatio(Math.min(devicePixelRatio || 1, sharp));
  gl.setSize(W, H, false);
  dirty = true;
  label();
}

// ---------- kendali ----------
const REST = { yaw: 268.5, pitch: 15 };
let yaw = REST.yaw,
  pitch = REST.pitch,
  vy = 0,
  vp = 0,
  focus = 0,
  wantFocus = false,
  back = null,
  aim = null,
  bodyYaw = yaw,
  hop = null,
  dip = 0,
  intro = calm ? null : 0,
  drag = null,
  touched = false;
const short = (a) => ((a + 540) % 360) - 180;
const say = () => {
  if (!touched) {
    touched = true;
    $('petunjuk').classList.add('hilang');
  }
};
function label() {
  const px = earthPx(wantFocus ? focusFov() : NORMAL) * mm;
  $('keadaan').innerHTML =
    `<b>${px.toFixed(0)} mm</b>${wantFocus ? `kayak aslinya, kalau layar ${eyeMm / 10} cm dari mata` : 'lebar Bumi di layar'}`;
  $('fokus').setAttribute('aria-pressed', wantFocus);
  $('fokus').querySelector('span').textContent = wantFocus ? 'Balik' : 'Fokus';
}
function setFocus(on) {
  wantFocus = on;
  intro = null;
  say();
  if (on) {
    back = { yaw, pitch };
    const near = Math.hypot(short(EARTH_AZ - yaw), EARTH_EL - pitch) < 48;
    aim = near ? { yaw: EARTH_AZ + 1.1, pitch: EARTH_EL - 0.6 } : null;
  } else {
    aim = back;
    back = null;
  }
  label();
}
const jump = () => {
  say();
  if (!hop) hop = { t: -0.13 };
};

canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  aim = null;
  intro = null;
  vy = vp = 0;
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const k = cam.fov / H;
  vy = -(e.clientX - drag.x) * k;
  vp = (e.clientY - drag.y) * k;
  yaw += vy;
  pitch += vp;
  drag.x = e.clientX;
  drag.y = e.clientY;
  if (wantFocus) back = null;
  say();
});
for (const n of ['pointerup', 'pointercancel'])
  canvas.addEventListener(n, () => {
    drag = null;
  });
$('fokus').addEventListener('click', () => setFocus(!wantFocus));
$('lompat').addEventListener('pointerdown', jump);
$('lompat').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') jump();
});
const keys = {};
addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    if (!e.repeat) jump();
  } else if (e.key === 'f') setFocus(!wantFocus);
  else keys[e.key] = 1;
});
addEventListener('keyup', (e) => {
  delete keys[e.key];
});
addEventListener('resize', size);

// ---------- jalan ----------
const p3 = new T.Vector3();
function step(dt, now) {
  if (intro !== null) {
    intro += dt / 4.6;
    const u = smooth(0.12, 1, intro);
    yaw = SHADOW_AZ - 4 + (REST.yaw - SHADOW_AZ + 4) * u;
    pitch = -31 + (REST.pitch + 31) * u;
    if (intro >= 1) intro = null;
  }
  if (aim) {
    const k = 1 - Math.exp(-dt * 7);
    yaw += short(aim.yaw - yaw) * k;
    pitch += (aim.pitch - pitch) * k;
    if (Math.hypot(short(aim.yaw - yaw), aim.pitch - pitch) < 0.01) aim = null;
  }
  if (!drag) {
    yaw += vy;
    pitch += vp;
    const f = Math.exp(-dt * 6);
    vy *= f;
    vp *= f;
  }
  const s = 46 * dt;
  if (keys.ArrowLeft) yaw -= s;
  if (keys.ArrowRight) yaw += s;
  if (keys.ArrowUp) pitch += s;
  if (keys.ArrowDown) pitch -= s;
  pitch = clamp(pitch, -62, 82);
  focus += ((wantFocus ? 1 : 0) - focus) * (1 - Math.exp(-dt * 6.5));

  let y = 0,
    squat = 0;
  if (hop) {
    hop.t += dt;
    const v = 1.17,
      fly = (2 * v) / G; // lompatan John Young: 0,42 m, 1,45 detik
    if (hop.t < 0) squat = Math.sin(((hop.t + 0.13) / 0.13) * Math.PI) * 0.07;
    else if (hop.t < fly) y = v * hop.t - (G * hop.t * hop.t) / 2;
    else {
      const u = (hop.t - fly) / 0.42;
      squat = Math.sin(Math.min(u, 1) * Math.PI) * 0.06 * (1 - u * 0.4);
      if (u >= 1) hop = null;
    }
  }
  dip = squat;
  const lag = short(yaw - bodyYaw),
    was = bodyYaw;
  if (Math.abs(lag) > 28) bodyYaw += lag - Math.sign(lag) * 28;
  if (y !== body.position.y || was !== bodyYaw) dirty = true;
  body.position.y = y;
  body.rotation.y = -bodyYaw * D;

  const breath = calm ? 0 : Math.sin((now / 1000) * 1.45);
  cam.fov = NORMAL + (focusFov() - NORMAL) * focus;
  cam.aspect = W / H;
  cam.position.set(0, EYE + y - dip + breath * 0.004, 0);
  cam.rotation.set((pitch + breath * 0.1 * (1 - focus * 0.8)) * D, -yaw * D, 0);
  const toSun = Math.cos(short(yaw - SUN_AZ) * D);
  shared.uGain.value += (1 + 1.9 * smooth(-0.35, 0.8, toSun) - shared.uGain.value) * (1 - Math.exp(-dt * 2.2)); // mata nyesuain pas ngadep Matahari
}
function draw() {
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  skyCam.fov = cam.fov;
  skyCam.aspect = cam.aspect;
  skyCam.rotation.copy(cam.rotation);
  skyCam.updateProjectionMatrix();
  skyCam.updateMatrixWorld();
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
  p3.copy(twin).multiplyScalar(far).project(skyCam);
  const show = focus > 0.85 && Math.abs(p3.x) < 1 && Math.abs(p3.y) < 1 && p3.z < 1,
    el = $('pembanding');
  el.classList.toggle('ada', show);
  if (show)
    el.style.transform = `translate(${((p3.x + 1) / 2) * W}px, ${((1 - p3.y) / 2) * H + (H * Math.tan((MOON_DEG * D) / 2)) / Math.tan((cam.fov * D) / 2) / 2 + 8}px) translateX(-50%)`;
  $('helm').style.transform = `scale(${1 + focus * 0.22})`;
}
size();
document.body.classList.add('siap');
let last = performance.now();
let slow = 0,
  seen = 0;
const loop = (now) => {
  if (++seen > 20) {
    slow += now - last > 30 ? 1 : -0.5;
    slow = Math.max(slow, 0);
    if (slow > 24 && sharp > 1) {
      sharp = Math.max(1, sharp - 0.6);
      slow = 0;
      size();
    }
  }
  step(Math.min((now - last) / 1000, 0.05), now);
  last = now;
  draw();
  requestAnimationFrame(loop);
};
if (window.__uji)
  window.__uji({
    step,
    draw,
    set: (o) => {
      intro = null;
      aim = null;
      if ('yaw' in o) yaw = bodyYaw = o.yaw;
      if ('pitch' in o) pitch = o.pitch;
      if ('focus' in o) {
        wantFocus = !!o.focus;
        focus = o.focus;
        label();
      }
      if ('touched' in o) say();
      if ('flat' in o) {
        earthU.uFlat.value = o.flat;
        earthU.halo.visible = !o.flat;
      }
      dirty = true;
    },
    focusTap: () => setFocus(true),
    jump,
    info: () => ({
      yaw,
      pitch,
      normal: NORMAL,
      mm,
      eyeMm,
      hop: !!hop,
      camY: cam.position.y,
      earth: (() => {
        p3.copy(EARTH).multiplyScalar(far).project(skyCam);
        return [((p3.x + 1) / 2) * W, ((1 - p3.y) / 2) * H, p3.z];
      })(),
      fov: cam.fov,
      focusFov: focusFov(),
      W,
      H,
      y: body.position.y,
      px: earthPx(cam.fov),
      EARTH_AZ,
      EARTH_EL,
      SUN_AZ,
      SUN_EL,
    }),
  });
else requestAnimationFrame(loop);
