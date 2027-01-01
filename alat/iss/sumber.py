"""Baca model ISS asli dari NASA jadi array numpy di koordinat keluaran.

Meter, +Y ke langit, -Z arah terbang, +X kanan (starboard), titik nol di tengah jendela bundar Cupola.
"""
import io
import json
import math
import os
import struct
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image

DI = Path(__file__).parent
KERJA = DI / 'kerja'
NASA = Path(os.environ.get('NASA_3D', DI / 'nasa-3d-resources')) / '3D Models'  # hasil git clone github.com/nasa/NASA-3D-Resources
LUAR = NASA / 'International Space Station (ISS) (D) (IGOAL)' / 'International Space Station (ISS).glb'

SKALA = 0.0254 / 0.002581682987511158  # satuan mentahnya inci, dikecilin di simpul paling atas
NOL = np.array([-6.6428932, -8.19523443, 4.44563754])  # tengah kaca bundar Cupola
POROS = np.array([0.0, 8.2, -4.45])  # sumbu putar panel surya (sendi alfa)
ALFA = 70.0  # derajat, 0 = panel ngadep langit, 90 = ngadep belakang
# sendi beta tiap sayap: x, y. Di file NASA sayapnya miring 90 derajat, di sini dibikin ngadep penuh
BETA = {'PORT_BETA_ROT_2A': (-26.79, 8.86), 'PORT_BETA_ROT_4A': (-26.79, 7.53), 'PORT_BETA_ROT_2B': (-41.8, 7.54), 'PORT_BETA_ROT_4B': (-41.8, 8.86),
        'STBD_BETA_ROT_1A': (40.01, 8.86), 'STBD_BETA_ROT_3A': (40.01, 7.53), 'STBD_BETA_ROT_1B': (55.09, 7.53), 'STBD_BETA_ROT_3B': (55.09, 8.85)}
TIPE = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
LEBAR = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def putar(derajat, sumbu):
    c, s = math.cos(math.radians(derajat)), math.sin(math.radians(derajat))
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]] if sumbu == 'x' else [[c, -s, 0], [s, c, 0], [0, 0, 1.0]])


class Glb:
    def __init__(self, jalur):
        self.data = np.memmap(jalur, np.uint8, 'r')
        n = struct.unpack('<I', self.data[12:16].tobytes())[0]
        self.j = json.loads(self.data[20:20 + n].tobytes())
        self.awal = 28 + n

    def ambil(self, i):
        a = self.j['accessors'][i]
        v = self.j['bufferViews'][a['bufferView']]
        t, n = np.dtype(TIPE[a['componentType']]), LEBAR[a['type']]
        o, langkah = self.awal + v.get('byteOffset', 0) + a.get('byteOffset', 0), v.get('byteStride') or t.itemsize * n
        baris = np.lib.stride_tricks.as_strided(self.data[o:], (a['count'], t.itemsize * n), (langkah, 1))
        r = np.ascontiguousarray(baris).view(t).reshape(-1, n)
        return np.maximum(r / np.float32(np.iinfo(t).max), -1) if a.get('normalized') else r

    def gambar(self, info):
        if info is None:
            return None
        tekstur = self.j['textures'][info['index']]
        v = self.j['bufferViews'][self.j['images'][tekstur['extensions']['EXT_texture_webp']['source']]['bufferView']]
        o = self.awal + v.get('byteOffset', 0)
        return Image.open(io.BytesIO(self.data[o:o + v['byteLength']].tobytes()))


def matriks(n):
    m = np.eye(4)
    if 'rotation' in n:
        x, y, z, w = n['rotation']
        m[:3, :3] = [[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]
    m[:3, :3] = m[:3, :3] @ np.diag(n.get('scale', (1, 1, 1)))
    m[:3, 3] = n.get('translation', (0, 0, 0))
    return m


def simpul(j):
    """semua simpul yang punya mesh: (jalur nama, matriks dunia, mesh)"""
    antre = [(i, np.eye(4), '') for i in j['scenes'][0]['nodes']]
    while antre:
        i, atas, jalur = antre.pop()
        n = j['nodes'][i]
        m, jalur = atas @ matriks(n), f"{jalur}/{n['name']}"
        if 'mesh' in n:
            yield jalur, m, j['meshes'][n['mesh']]
        antre += [(c, m, jalur) for c in n.get('children', [])]


class Stasiun:
    """P posisi, N normal, U uv, F segitiga, FO nomor benda, FM nomor bahan. Panel surya masih di alfa 0"""

    def __init__(self):
        urai = KERJA / 'd-urai.glb'
        if not urai.exists():
            KERJA.mkdir(exist_ok=True)
            subprocess.run(['node', DI / 'urai.mjs', LUAR, urai], check=True)
        self.glb = Glb(urai)
        P, N, U, F, FO, FM, self.nama, n = [], [], [], [], [], [], [], 0
        for jalur, m, mesh in simpul(self.glb.j):
            for p in mesh['primitives']:
                a = p['attributes']
                # x dan z ditukar: sekalian ngebalikin modelnya, soalnya file NASA kecermin (tulisannya kebaca dari kanan)
                x = (self.glb.ambil(a['POSITION']) @ m[:3, :3].T + m[:3, 3])[:, [2, 1, 0]] * SKALA - NOL
                y = (self.glb.ambil(a['NORMAL']) @ np.linalg.inv(m[:3, :3]))[:, [2, 1, 0]]
                for sendi, (bx, by) in BETA.items():
                    if sendi in jalur:
                        r = putar(90 if sendi[0] == 'P' else -90, 'z').T
                        x, y = (x - [bx, by, 0]) @ r + [bx, by, 0], y @ r
                f = self.glb.ambil(p['indices']).reshape(-1, 3).astype(np.int64)
                P.append(x), N.append(y / (np.linalg.norm(y, axis=1, keepdims=True) + 1e-12)), U.append(self.glb.ambil(a['TEXCOORD_0'])), F.append(f + n)
                FO.append(np.full(len(f), len(self.nama))), FM.append(np.full(len(f), p.get('material', 0)))
                n += len(x)
            self.nama.append(jalur)
        self.P, self.N, self.U = (np.concatenate(v).astype(np.float32) for v in (P, N, U))
        self.F, self.FO, self.FM = np.concatenate(F), np.concatenate(FO), np.concatenate(FM)
        self.bahan = self.glb.j['materials']
        # beberapa segitiga urutan titiknya kebalik dari normalnya
        t = self.P[self.F]
        balik = (np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]) * self.N[self.F].sum(1)).sum(1) < 0
        self.F[balik] = self.F[balik][:, ::-1]
        self.berputar = np.array(['ALPHA_ROT' in n for n in self.nama])[self.FO]

    def dunia(self, P, berputar):
        """posisi akhir: bagian yang berputar dimiringin ke ALFA"""
        r = P.copy()
        r[berputar] = (P[berputar] - POROS) @ putar(ALFA, 'x').T + POROS
        return r
