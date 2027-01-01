"""Tulis glb mentah dari tmp/model.pkl dan tekstur, lalu dipadatkan kemas.mjs (meshopt)."""
import json
import os
import pickle
import struct
import subprocess
import numpy as np
import rangka as R

DIR = os.path.dirname(os.path.abspath(__file__))


def tulis():
    B = pickle.load(open(DIR + '/tmp/model.pkl', 'rb'))
    biner, tampilan, akses = bytearray(), [], []

    def taruh(data, target=None, langkah=None):
        while len(biner) % 4:
            biner.append(0)
        v = dict(buffer=0, byteOffset=len(biner), byteLength=len(data))
        if target:
            v['target'] = target
        if langkah:
            v['byteStride'] = langkah
        biner.extend(data)
        tampilan.append(v)
        return len(tampilan) - 1

    def larik(a, jenis, tipe, normal=False, target=34962, langkah=None, batas=False):
        d = dict(bufferView=taruh(a.tobytes(), target, langkah), componentType=jenis, count=len(a), type=tipe)
        if normal:
            d['normalized'] = True
        if batas:
            d['min'], d['max'] = a.min(0).tolist(), a.max(0).tolist()
        akses.append(d)
        return len(akses) - 1

    jala, simpul = [], []
    for i, n in enumerate(R.TULANG):
        t = np.array(R.SENDI[n], float) - (R.SENDI[R.INDUK[n]] if R.INDUK[n] else 0)
        anak = [R.TULANG.index(k) for k in R.TULANG if R.INDUK[k] == n]
        simpul.append(dict(name=n, translation=[round(float(q), 5) for q in t], **(dict(children=anak) if anak else {})))
    total = 0
    for nama in ('badan', 'helm', 'visor'):
        K = [b for b in B if b['tubuh'] == nama]
        geser = np.cumsum([0] + [len(b['V']) for b in K])
        V, F = np.vstack([b['V'] for b in K]).astype(np.float32), np.vstack([b['F'] + g for b, g in zip(K, geser)])
        n8 = np.zeros((len(V), 4), np.int8)
        n8[:, :3] = np.vstack([b['n8'] for b in K])
        W = np.vstack([b['W'] for b in K])
        J = np.argsort(-W, axis=1)[:, :4]
        w = np.take_along_axis(W, J, 1)
        w /= w.sum(1, keepdims=True)
        w8 = np.floor(w * 255).astype(int)
        w8[:, 0] += 255 - w8.sum(1)
        J = np.where(w8 > 0, J, 0)
        atr = dict(POSITION=larik(V, 5126, 'VEC3', langkah=12, batas=True), NORMAL=larik(n8, 5120, 'VEC3', True, langkah=4))
        if nama != 'visor':
            uv = np.vstack([b['uv'] for b in K])
            atr['TEXCOORD_0'] = larik(np.round(np.clip(uv, 0, 1) * 65535).astype(np.uint16), 5123, 'VEC2', True, langkah=4)
        atr['JOINTS_0'] = larik(J.astype(np.uint8), 5121, 'VEC4', langkah=4)
        atr['WEIGHTS_0'] = larik(w8.astype(np.uint8), 5121, 'VEC4', True, langkah=4)
        ix = larik(F.astype(np.uint32).reshape(-1, 1), 5125, 'SCALAR', target=34963)
        jala.append(dict(name=nama, primitives=[dict(attributes=atr, indices=ix, material=1 if nama == 'visor' else 0)]))
        simpul.append(dict(name=nama, mesh=len(jala) - 1, skin=0))
        total += len(F)
        print(f'{nama}: {len(V)} titik, {len(F)} segitiga, y {V[:, 1].min():.4f} sampai {V[:, 1].max():.4f}')
    ibm = np.tile(np.eye(4, dtype=np.float32), (len(R.TULANG), 1, 1))
    for i, n in enumerate(R.TULANG):
        ibm[i, 3, :3] = -np.array(R.SENDI[n])
    kulit = dict(name='rangka', joints=list(range(len(R.TULANG))), skeleton=0, inverseBindMatrices=larik(ibm.reshape(-1, 16), 5126, 'MAT4', target=None))
    gambar = [dict(name=n, mimeType='image/webp', bufferView=taruh(open(f'{DIR}/tmp/{n}.webp', 'rb').read())) for n in ('warna', 'normal', 'orm', 'pijar')]
    ext = ['KHR_mesh_quantization', 'EXT_texture_webp']
    J = dict(asset=dict(version='2.0', generator='astronot.py'), extensionsUsed=ext, extensionsRequired=ext, scene=0,
             scenes=[dict(name='astronot', nodes=[0] + list(range(len(R.TULANG), len(simpul))))], nodes=simpul, meshes=jala, skins=[kulit],
             materials=[dict(name='baju', pbrMetallicRoughness=dict(baseColorTexture=dict(index=0), metallicRoughnessTexture=dict(index=2)), normalTexture=dict(index=1), occlusionTexture=dict(index=2),
                             emissiveTexture=dict(index=3), emissiveFactor=[1, 1, 1]),
                        dict(name='visor', pbrMetallicRoughness=dict(baseColorFactor=[.006, .0065, .008, 1], metallicFactor=0, roughnessFactor=.06))],
             textures=[dict(sampler=0, extensions=dict(EXT_texture_webp=dict(source=i))) for i in range(4)], images=gambar,
             samplers=[dict(magFilter=9729, minFilter=9987, wrapS=33071, wrapT=33071)], accessors=akses, bufferViews=tampilan, buffers=[dict(byteLength=len(biner))])
    js = json.dumps(J, separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    biner.extend(b'\0' * (-len(biner) % 4))
    J['buffers'][0]['byteLength'] = len(biner)
    mentah = DIR + '/tmp/mentah.glb'
    with open(mentah, 'wb') as fp:
        fp.write(struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(biner)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(biner), 0x004E4942) + bytes(biner))
    subprocess.run(['node', DIR + '/kemas.mjs', mentah, DIR + '/astronot.glb'], check=True)
    print(f'astronot.glb: {total} segitiga, {os.path.getsize(DIR + "/astronot.glb") / 1024:.0f} KB')


if __name__ == '__main__':
    tulis()
