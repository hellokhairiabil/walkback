// Padatkan geometri glb dengan EXT_meshopt_compression. Pakai: node kemas.mjs masuk.glb keluar.glb
import { readFileSync, writeFileSync } from 'node:fs'
import { MeshoptEncoder } from 'meshoptimizer'

await MeshoptEncoder.ready
const [masuk, keluar] = process.argv.slice(2)
const b = readFileSync(masuk)
const nj = b.readUInt32LE(12)
const J = JSON.parse(b.subarray(20, 20 + nj).toString())
const bin = b.subarray(28 + nj)
const isi = i => { const v = J.bufferViews[i]; return new Uint8Array(bin.subarray(v.byteOffset, v.byteOffset + v.byteLength)) }

const potong = [], hasil = new Map()
let panjang = 0, asli = 0
const taruh = d => { const p = panjang; const u = Buffer.alloc(Math.ceil(d.length / 4) * 4); u.set(d); potong.push(u); panjang += u.length; return p }
const padat = (iv, data, jumlah, langkah, mode, filter) => {
  const e = MeshoptEncoder.encodeGltfBuffer(data, jumlah, langkah, mode)
  const v = { buffer: 1, byteOffset: asli, byteLength: jumlah * langkah, target: J.bufferViews[iv].target }
  if (mode === 'ATTRIBUTES') v.byteStride = langkah
  v.extensions = { EXT_meshopt_compression: { buffer: 0, byteOffset: taruh(e), byteLength: e.length, byteStride: langkah, count: jumlah, mode, ...(filter && { filter }) } }
  asli += Math.ceil(v.byteLength / 4) * 4
  hasil.set(iv, v)
}

for (const m of J.meshes) for (const p of m.primitives) {
  const ai = J.accessors[p.indices]
  const ix = new Uint32Array(isi(ai.bufferView).buffer.slice(0))
  const [peta, jumlah] = MeshoptEncoder.reorderMesh(ix, true, true)
  for (const [nama, a] of Object.entries(p.attributes)) {
    const ak = J.accessors[a], l = J.bufferViews[ak.bufferView].byteStride, lama = isi(ak.bufferView), baru = new Uint8Array(jumlah * l)
    for (let i = 0; i < ak.count; i++) if (peta[i] !== 0xffffffff) baru.set(lama.subarray(i * l, i * l + l), peta[i] * l)
    ak.count = jumlah
    if (nama === 'POSITION') padat(ak.bufferView, MeshoptEncoder.encodeFilterExp(new Float32Array(baru.buffer), jumlah, l, 16, 'SharedComponent'), jumlah, l, 'ATTRIBUTES', 'EXPONENTIAL')
    else padat(ak.bufferView, baru, jumlah, l, 'ATTRIBUTES')
  }
  const kecil = jumlah < 65536
  ai.componentType = kecil ? 5123 : 5125
  const u = kecil ? new Uint16Array(ix) : ix
  padat(ai.bufferView, new Uint8Array(u.buffer), u.length, kecil ? 2 : 4, 'TRIANGLES')
}
J.bufferViews = J.bufferViews.map((v, i) => hasil.get(i) ?? { ...v, byteOffset: taruh(isi(i)) })
J.buffers = [{ byteLength: panjang }, { byteLength: asli, extensions: { EXT_meshopt_compression: { fallback: true } } }]
for (const k of ['extensionsUsed', 'extensionsRequired']) J[k].push('EXT_meshopt_compression')
let js = Buffer.from(JSON.stringify(J))
js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)])
const kepala = (...n) => { const h = Buffer.alloc(n.length * 4); n.forEach((q, i) => h.writeUInt32LE(q, i * 4)); return h }
writeFileSync(keluar, Buffer.concat([kepala(0x46546C67, 2, 28 + js.length + panjang), kepala(js.length, 0x4E4F534A), js, kepala(panjang, 0x004E4942), ...potong]))
