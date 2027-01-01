// Data mentah dari Python -> GLB: posisi 16 bit, meshopt, tekstur WebP.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization, KHRTextureTransform } from '@gltf-transform/extensions';
import { quantize, reorder } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';

const [daftar, hasil] = process.argv.slice(2);
const isi = JSON.parse(fs.readFileSync(daftar));
const folder = path.dirname(daftar);
const doc = new Document(),
  wadah = doc.createBuffer(),
  adegan = doc.createScene();
const ubin = doc.createExtension(KHRTextureTransform);
doc.createExtension(EXTTextureWebP).setRequired(true);

const tekstur = {};
for (const [nama, mutu] of Object.entries(isi.tekstur)) {
  const im = await sharp(`${folder}/${nama}.png`).webp({ quality: mutu, effort: 6, smartSubsample: true }).toBuffer();
  tekstur[nama] = doc.createTexture(nama).setImage(im).setMimeType('image/webp');
  console.log(`  ${nama} ${(im.length / 1024).toFixed(0)} KB`);
}
const bahan = {};
for (const [nama, b] of Object.entries(isi.bahan)) {
  const m = doc
    .createMaterial(nama)
    .setBaseColorFactor(b.warna ?? [1, 1, 1, 1])
    .setMetallicFactor(b.logam)
    .setRoughnessFactor(b.kasar)
    .setAlphaMode(b.alfa ?? 'OPAQUE')
    .setDoubleSided(!b.satu_sisi);
  if (b.pijar) m.setEmissiveFactor(b.pijar);
  if (b.gambar) m.setBaseColorTexture(tekstur[b.gambar]);
  if (b.normal) m.setNormalTexture(tekstur[b.normal]).setNormalScale(b.kuat ?? 1);
  for (const info of b.ulang ? [b.gambar && m.getBaseColorTextureInfo(), b.normal && m.getNormalTextureInfo()] : [])
    if (info)
      info
        .setWrapS(10497)
        .setWrapT(10497)
        .setExtension('KHR_texture_transform', ubin.createTransform().setScale(b.ulang.skala).setOffset(b.ulang.geser));
  bahan[nama] = m;
}
const simpul = {};
for (const [nama, s] of Object.entries(isi.simpul)) {
  simpul[nama] = doc
    .createNode(nama)
    .setTranslation(s.pos ?? [0, 0, 0])
    .setRotation([Math.sin((s.putar ?? 0) / 2), 0, 0, Math.cos((s.putar ?? 0) / 2)]);
  adegan.addChild(simpul[nama]);
}
for (const b of isi.benda) {
  const baca = (k, Tipe) => {
    const d = fs.readFileSync(`${folder}/${b.nama}.${k}`);
    return new Tipe(d.buffer.slice(d.byteOffset, d.byteOffset + d.length));
  };
  const isiKe = (jenis, array) => doc.createAccessor().setType(jenis).setArray(array).setBuffer(wadah);
  const p = doc
    .createPrimitive()
    .setMaterial(bahan[b.bahan])
    .setIndices(isiKe('SCALAR', baca('idx', Uint32Array)))
    .setAttribute('POSITION', isiKe('VEC3', baca('pos', Float32Array)));
  if (b.halus) p.setAttribute('NORMAL', isiKe('VEC3', baca('nor', Float32Array)));
  if (isi.bahan[b.bahan].gambar || isi.bahan[b.bahan].normal)
    p.setAttribute('TEXCOORD_0', isiKe('VEC2', baca('uv', Float32Array)));
  if (b.warna) {
    const c = baca('warna', Float32Array),
      w = new Uint8Array((c.length / 3) * 4).fill(255);
    for (let i = 0; i < c.length; i++) w[Math.floor(i / 3) * 4 + (i % 3)] = Math.round(c[i] * 255);
    p.setAttribute('COLOR_0', isiKe('VEC4', w).setNormalized(true));
  }
  simpul[b.simpul].addChild(doc.createNode(b.nama).setMesh(doc.createMesh(b.nama).addPrimitive(p)));
}
await MeshoptEncoder.ready;
await doc.transform(
  reorder({ encoder: MeshoptEncoder, target: 'size' }),
  quantize({ quantizePosition: 16, quantizeNormal: 8, quantizeTexcoord: 15, quantizeColor: 8 }),
);
doc
  .createExtension(EXTMeshoptCompression)
  .setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
const io = new NodeIO()
  .registerExtensions([EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization, KHRTextureTransform])
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
await io.write(hasil, doc);
console.log(`${path.basename(hasil)}: ${(fs.statSync(hasil).size / 1048576).toFixed(2)} MB, ${isi.benda.length} draw call`);
