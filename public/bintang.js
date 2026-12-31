// Bintang dan Bima Sakti asli, dipakai di Bulan dan di stasiun.
// Bima Sakti: ESA/Gaia/DPAC, CC BY-SA 3.0 IGO. Bintang: katalog Hipparcos, 8 byte per bintang (arah x y z di J2000, terang, warna).
import * as T from './three.js';

// uLimit: bintang paling redup yang lagi kelihatan (magnitudo, makin gede makin redup). uGlow: terangnya Bima Sakti
export const starUniforms = () => ({ uMap: { value: null }, uGlow: { value: 0 }, uLimit: { value: 0 }, uPx: { value: 1 } });
const fixed = (m, order) => Object.assign(m, { frustumCulled: false, renderOrder: order });
let catalog = null;
const read = () =>
  (catalog ??= fetch('./bintang.bin')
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
      return g;
    }));
export const starPoints = async (uniforms) =>
  fixed(
    new T.Points(
      await read(),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms,
        // warna cuma kebaca di bintang yang terang, yang redup kelihatan putih. Mata emang gitu
        vertexShader: `attribute vec2 star; uniform float uPx, uLimit; varying vec3 vC;
            void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              float f = pow(10.0, -0.4 * star.x), b = star.y, seen = 1.0 - smoothstep(uLimit - 1.1, uLimit + 0.5, star.x);
              if (seen <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = uPx * (1.5 + 5.0 * pow(f, 0.3));
              vec3 c = b < 0.4 ? mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.98, 0.95), (b + 0.4) / 0.8) : mix(vec3(1.0, 0.98, 0.95), vec3(1.0, 0.7, 0.42), clamp((b - 0.4) / 1.4, 0.0, 1.0));
              vC = mix(c, vec3(0.94, 0.97, 1.0), smoothstep(2.0, 4.5, star.x)) * seen * min(2.6 * pow(f, 0.42), 1.7); }`,
        fragmentShader: `varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5) * 2.0;
              gl_FragColor = vec4(vC * (exp(-r * r * 9.0) + 0.12 * exp(-r * r * 2.5)) * (1.0 - smoothstep(0.7, 1.0, r)), 1.0);
              #include <colorspace_fragment>
            }`,
      }),
    ),
    -1,
  );
// kubahnya udah diputar ke langit Mare Crisium pas Matahari tenggelam (TIMES.malam)
export const milkyDome = (uniforms) =>
  new Promise((ok, no) =>
    new T.TextureLoader().load(
      './bima-sakti.webp',
      (t) => {
        Object.assign(t, {
          colorSpace: T.SRGBColorSpace,
          wrapS: T.RepeatWrapping,
          minFilter: T.LinearFilter,
          generateMipmaps: false,
        });
        uniforms.uMap.value = t;
        ok(
          fixed(
            new T.Mesh(
              new T.SphereGeometry(2500, 48, 24),
              new T.ShaderMaterial({
                side: T.BackSide,
                depthWrite: false,
                uniforms,
                vertexShader:
                  'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
                // di gelap, mata hampir nggak bisa lihat warna
                fragmentShader: `varying vec3 vD; uniform sampler2D uMap; uniform float uGlow; void main() { vec3 d = normalize(vD); float v = (degrees(asin(d.y)) + 8.0) / 98.0;
                  vec3 c = texture2D(uMap, vec2(fract(atan(d.x, -d.z) / 6.2831853), v)).rgb * smoothstep(0.0, 0.08, v);
                  c = mix(vec3(0.9, 0.96, 1.05) * dot(c, vec3(0.3, 0.5, 0.2)), c, 0.3);
                  gl_FragColor = vec4(c * uGlow, 1.0);
                  #include <colorspace_fragment>
                  gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 200.0;
                }`,
              }),
            ),
            -2,
          ),
        );
      },
      undefined,
      no,
    ),
  );
