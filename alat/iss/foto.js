// Panggung uji: pencahayaannya niru game (peta lingkungan dari Bumi di bawah, satu Matahari pakai bayangan, lampu langit tipis).
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const gl = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
document.body.append(gl.domElement);
gl.toneMapping = T.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.05;
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFShadowMap;
gl.autoClear = false;

const bumi = new T.Scene(),
  adegan = new T.Scene(),
  matahari = new T.DirectionalLight(0xffffff, 3.6);
const bola = new T.Mesh(new T.SphereGeometry(6371000, 512, 256), new T.MeshStandardMaterial({ color: 0x3a6ea8, roughness: 1 }));
bola.position.y = -6779000;
const siang = new T.DirectionalLight(0xffffff, 3);
siang.position.set(-0.3, 1, 0.5);
bumi.add(bola, siang);

const ruang = new T.Scene();
ruang.add(
  new T.Mesh(
    new T.SphereGeometry(10, 64, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader:
        'varying float y; void main() { y = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader:
        'varying float y; void main() { gl_FragColor = vec4(mix(vec3(0.0), vec3(0.42, 0.62, 0.95), smoothstep(-0.30, -0.36, y)), 1.0); }',
    }),
  ),
);
adegan.environment = new T.PMREMGenerator(gl).fromScene(ruang).texture;
adegan.environmentIntensity = 0.8;
adegan.add(new T.HemisphereLight(0x101418, 0x4a78b8, 0.5), matahari, matahari.target);
matahari.castShadow = true;
matahari.shadow.mapSize.set(2048, 2048);
matahari.shadow.normalBias = 0.05;
matahari.shadow.bias = -0.0004;
Object.assign(matahari.shadow.camera, { near: 1, far: 160 });

const muat = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),
  model = {};
window.muat = async (nama) => {
  model[nama] = (await muat.loadAsync(`${nama}.glb`)).scene;
  adegan.add(model[nama]);
  model[nama].traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = !o.material.name.startsWith('kaca');
  });
  return true;
};
window.jepret = ({ pos, look, up, fov }, w, h, skala, dalam, surya, luasBayangan) => {
  gl.setPixelRatio(skala);
  gl.setSize(w, h);
  if (model.cupola) model.cupola.visible = dalam;
  model.iss.traverse((o) => {
    if (o.name === 'cupola-luar') o.visible = !dalam;
  });
  matahari.target.position.set(...pos);
  matahari.position.set(...pos).add(new T.Vector3(...surya).normalize().multiplyScalar(80));
  Object.assign(matahari.shadow.camera, { left: -luasBayangan, right: luasBayangan, top: luasBayangan, bottom: -luasBayangan });
  matahari.shadow.camera.updateProjectionMatrix();
  const dekat = new T.PerspectiveCamera(fov, w / h, 0.03, 300),
    jauh = new T.PerspectiveCamera(fov, w / h, 1e4, 1e7);
  for (const k of [dekat, jauh]) {
    k.position.set(...pos);
    k.up.set(...up);
    k.lookAt(...look);
  }
  gl.clear();
  gl.render(bumi, jauh);
  gl.clearDepth();
  gl.info.reset();
  gl.render(adegan, dekat);
  return { panggilan: gl.info.render.calls, segitiga: gl.info.render.triangles };
};
