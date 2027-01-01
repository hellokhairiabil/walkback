// Sederhanain tiap pulau sendiri-sendiri. Galat tiap pulau dikali rata sampai jumlah segitiganya masuk anggaran.
import fs from 'fs';
import { MeshoptSimplifier } from 'meshoptimizer';

const [jalur, anggaran] = [process.argv[2], Number(process.argv[3])];
const baca = (nama, Tipe) => {
  const b = fs.readFileSync(`${jalur}.${nama}`);
  return new Tipe(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
};
await MeshoptSimplifier.ready;
const [pos, sifat, idx, batas, galat] = [
  baca('pos', Float32Array),
  baca('sifat', Float32Array),
  baca('idx', Uint32Array),
  baca('batas', Uint32Array),
  baca('galat', Float32Array),
];
const pulau = Array.from(galat, (g, i) => {
  const asal = [],
    nomor = new Map();
  const f = idx.slice(batas[i] * 3, batas[i + 1] * 3).map((v) => {
    if (!nomor.has(v)) nomor.set(v, asal.push(v) - 1);
    return nomor.get(v);
  });
  const kumpul = (a, n) => {
    const r = new Float32Array(asal.length * n);
    asal.forEach((v, k) => r.set(a.subarray(v * n, v * n + n), k * n));
    return r;
  };
  return { g, asal, f, p: kumpul(pos, 3), s: kumpul(sifat, 6) };
});
const jalan = (kali) =>
  pulau.map(
    ({ g, f, p, s }) =>
      MeshoptSimplifier.simplifyWithAttributes(f, p, 3, s, 6, [1, 1, 1, 1, 1, 1], null, 0, g * kali, [
        'ErrorAbsolute',
        'Prune',
      ])[0],
  );
const jumlah = (h) => h.reduce((n, f) => n + f.length / 3, 0);
let [bawah, atas, hasil] = [0.25, 6, null];
for (let i = 0; i < 9; i++) {
  const kali = Math.sqrt(bawah * atas),
    h = jalan(kali);
  if (jumlah(h) <= anggaran) [atas, hasil] = [kali, h];
  else bawah = kali;
}
console.log(`ringkas: ${idx.length / 3} -> ${jumlah(hasil)} segitiga, galat dikali ${atas.toFixed(2)}`);
fs.writeFileSync(
  `${jalur}.hasil`,
  Buffer.from(Uint32Array.from(hasil.flatMap((f, i) => Array.from(f, (v) => pulau[i].asal[v]))).buffer),
);
