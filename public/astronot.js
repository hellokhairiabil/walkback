// Astronot: modelnya, tulangnya, dan debu Bulan di sepatunya. Geraknya dihitung di gerak.js.
import * as T from './three.js';
import { BONES, PARENT, makeBody } from './gerak.js';

const D = Math.PI / 180;

// debu Bulan nempel di sepatu sama betis, makin ke atas makin tipis dan nggak rata. Tingginya dari posisi model pas berdiri tegak
function dusty(mat, grain) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uGrain = { value: grain };
    const put = (src, name, add) => src.replace(`#include <${name}>`, `#include <${name}>\n${add}`);
    s.vertexShader = put(put(s.vertexShader, 'common', 'varying vec3 vRest;'), 'begin_vertex', 'vRest = position;');
    let f = put(s.fragmentShader, 'common', 'varying vec3 vRest; uniform sampler2D uGrain;');
    f = put(
      f,
      'map_fragment',
      `float big = texture2D(uGrain, vec2(vRest.x * 1.9 + vRest.z * 2.3, vRest.y * 1.6)).z, fine = texture2D(uGrain, vec2(vRest.z * 7.0 + vRest.x * 5.0, vRest.y * 6.0)).z;
      float high = vRest.y + (big - 0.5) * 0.26 + (fine - 0.5) * 0.1;
      float dust = (1.0 - smoothstep(0.12, 0.46, high)) * (0.62 + 0.55 * fine);
      dust = clamp(dust + 0.3 * smoothstep(0.62, 0.72, fine) * (1.0 - smoothstep(0.35, 0.75, vRest.y)), 0.0, 0.94);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.148, 0.144, 0.137) * (0.72 + 0.56 * fine), dust);`,
    );
    f = put(f, 'roughnessmap_fragment', 'roughnessFactor = mix(roughnessFactor, 1.0, dust);');
    f = put(f, 'metalnessmap_fragment', 'metalnessFactor *= 1.0 - dust;');
    s.fragmentShader = put(f, 'emissivemap_fragment', 'totalEmissiveRadiance *= 1.0 - 0.7 * dust;');
  };
}
// jaring kasar khusus bayangan: titik yang sekotak dan setulang digabung. Dari 49 ribu segitiga jadi belasan ribu
function coarse(g, cell) {
  const { position: p, skinIndex: j, skinWeight: w } = g.attributes,
    seen = new Map(),
    to = new Uint32Array(p.count),
    idx = [];
  for (let i = 0; i < p.count; i++) {
    let best = 0;
    for (let k = 1; k < 4; k++) if (w.getComponent(i, k) > w.getComponent(i, best)) best = k;
    const at = (v) => Math.round(v / cell) + 512,
      key = ((at(p.getX(i)) * 1024 + at(p.getY(i))) * 1024 + at(p.getZ(i))) * 32 + j.getComponent(i, best);
    if (!seen.has(key)) seen.set(key, i);
    to[i] = seen.get(key);
  }
  for (let i = 0; i < g.index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => to[g.index.getX(i + k)]);
    if (a !== b && b !== c && c !== a) idx.push(a, b, c);
  }
  const out = new T.BufferGeometry();
  // dikempisin sedikit, biar nggak belang-belang di baju aslinya
  const thin = new Float32Array(p.count * 3),
    nm = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    thin[i * 3] = p.getX(i) - nm.getX(i) * 0.016;
    thin[i * 3 + 1] = p.getY(i) - nm.getY(i) * 0.016;
    thin[i * 3 + 2] = p.getZ(i) - nm.getZ(i) * 0.016;
  }
  out.setAttribute('position', new T.BufferAttribute(thin, 3));
  for (const n of ['skinIndex', 'skinWeight']) out.setAttribute(n, g.attributes[n]);
  out.setIndex(idx);
  return out;
}

// floor: (x, z) -> tinggi pijakan. grain: tekstur butiran tanah
export function makeAstronaut(world, floor, ladder, grain) {
  const root = new T.Group(),
    body = makeBody(floor, ladder),
    ghost = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, shadowSide: T.DoubleSide }), // nggak kelihatan, tapi bayangannya ada
    stand = new T.Group(),
    parts = {},
    q = new T.Quaternion(),
    qi = new T.Quaternion(),
    v = new T.Vector3();
  root.add(stand);
  world.add(root);

  // ---------- badan bayangan sederhana: dipakai selama modelnya belum ada, atau kalau gagal dimuat ----------
  {
    const { J } = body,
      add = (n, geo, at, mat = ghost) => {
        parts[n] ??= new T.Group();
        const m = new T.Mesh(geo, mat);
        m.position.copy(at).sub(J[n]);
        m.castShadow = true;
        parts[n].add(m);
        stand.add(parts[n]);
        return m;
      },
      tube = (n, to, r) => {
        const d = v.subVectors(J[to], J[n]).clone();
        add(n, new T.CapsuleGeometry(r, d.length(), 3, 8), J[n].clone().addScaledVector(d, 0.5)).quaternion.setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          d.normalize(),
        );
      },
      suit = new T.MeshStandardMaterial({ color: 0xb9b5ab, roughness: 0.9 });
    for (const s of ['L', 'R']) {
      tube('arm' + s, 'forearm' + s, 0.075);
      tube('forearm' + s, 'hand' + s, 0.058);
      add('hand' + s, new T.SphereGeometry(0.06, 8, 6), J['fingers' + s]);
      tube('thigh' + s, 'shin' + s, 0.1);
      tube('shin' + s, 'foot' + s, 0.08);
      add('foot' + s, new T.BoxGeometry(0.12, 0.1, 0.32), v.set(J['foot' + s].x, 0.05, 0.005), suit);
    }
    tube('hips', 'spine', 0.17);
    tube('spine', 'chest', 0.17);
    add('chest', new T.CapsuleGeometry(0.19, 0.16, 3, 12), v.set(0, 1.38, 0));
    add('chest', new T.BoxGeometry(0.42, 0.56, 0.2), v.set(0, 1.38, -0.2));
    add('head', new T.SphereGeometry(0.172, 14, 10), v.set(0, 1.725, 0));
  }

  // ---------- model ----------
  let bones = null,
    hips = null,
    loading = null,
    inside = false;
  const meshes = { badan: [], helm: [], visor: [], bayangan: [] };
  function dress(scene) {
    scene.updateMatrixWorld(true);
    const rest = {},
      list = BONES.map((n) => {
        const bone = scene.getObjectByName(n),
          at = new T.Vector3().setFromMatrixPosition(bone.matrixWorld),
          turned = bone.getWorldQuaternion(new T.Quaternion());
        rest[n] = at.toArray();
        // sumbu tulangnya boleh gimana aja: putarannya dihitung di sumbu badan
        return { n, bone, up: PARENT[n], pre: bone.quaternion.clone().multiply(turned.clone().invert()), post: turned };
      });
    for (const n of ['badan', 'helm', 'visor'])
      scene.getObjectByName(n).traverse((o) => {
        if (o.isMesh) meshes[n].push(o);
      });
    const grained = new Set();
    for (const n of ['badan', 'helm', 'visor'])
      for (const m of meshes[n]) {
        m.receiveShadow = true;
        m.frustumCulled = false; // kotaknya dari pose berdiri, jadi nggak bisa dipercaya
        if (n !== 'visor') {
          if (m.material.map) m.material.map.anisotropy = 4;
          if (!grained.has(m.material)) dusty(m.material, grain);
          grained.add(m.material);
        }
        const low = new T.SkinnedMesh(coarse(m.geometry, 0.022), ghost);
        low.bind(m.skeleton, m.bindMatrix);
        low.frustumCulled = false;
        low.castShadow = true;
        // cuma digambar di peta bayangan, di layar nol segitiga
        low.onBeforeShadow = () => low.geometry.setDrawRange(0, Infinity);
        low.onBeforeRender = () => low.geometry.setDrawRange(0, 0);
        meshes.bayangan.push(low);
      }
    bones = list;
    const hip = bones.find((b) => b.n === 'hips');
    hips = {
      bone: hip.bone,
      at: hip.bone.position.clone(),
      inv: new T.Matrix3().setFromMatrix4(hip.bone.parent.matrixWorld).invert(),
    };
    root.remove(stand);
    root.add(scene, ...meshes.bayangan);
    body.setRest(rest);
    view(inside, true);
  }
  // inside: dilihat dari dalam helm. Helmnya hilang, bayangannya tetap utuh. down: badannya masuk pandangan
  function view(on, down) {
    inside = on;
    for (const n of ['badan', 'helm', 'visor'])
      for (const m of meshes[n]) {
        m.visible = n === 'badan' ? !on || down : !on;
        m.castShadow = !on; // dari luar bayangannya dari model utuh, biar lekuknya tajam
      }
    for (const m of meshes.bayangan) m.visible = on;
    stand.visible = on; // di layar judul mendingan kosong daripada orang-orangan
  }
  const api = {
    body,
    root,
    meshes,
    state: '', // 'siap' atau 'gagal'
    view,
    // m: keadaan badan dari gerak.js
    move(m, dt) {
      body.step(m, dt);
      root.position.set(m.x, m.y, m.z);
      root.rotation.y = Math.PI - m.yaw * D;
      if (!bones) {
        for (const n in parts) {
          parts[n].position.copy(body.P[n]);
          parts[n].quaternion.copy(body.Q[n]);
        }
        return;
      }
      for (let i = 0; i < bones.length; i++) {
        const b = bones[i];
        q.copy(body.Q[b.n]);
        if (b.up) q.premultiply(qi.copy(body.Q[b.up]).invert());
        b.bone.quaternion.copy(b.pre).multiply(q).multiply(b.post);
      }
      hips.bone.position.copy(body.offset).applyMatrix3(hips.inv).add(hips.at);
    },
    // titik di telapak tangan kanan, buat batu yang lagi dipegang
    palm: (out) => root.localToWorld(out.set(0.075, -0.1, 0.03).applyQuaternion(body.Q.handR).add(body.P.handR)),
    load(done) {
      loading ??= new Promise((ok, no) =>
        new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder).load('./astronot.glb', (g) => ok(g.scene), undefined, no),
      )
        .then(dress)
        .then(
          () => (api.state = 'siap'),
          () => (api.state = 'gagal'), // mainnya jalan terus pakai badan bayangan
        )
        .then(() => done?.());
      return loading;
    },
  };
  return api;
}
