"""Bagian dalam Cupola -> cupola.glb. Kabin dan lubang ke Node 3 dari model interior NASA; tutup jendela dan pegangan luar
dari model luar NASA; kamera dan kabel bikinan sendiri. Meja robotnya nggak dipakai, soalnya nutupin jendela depan."""
import multiprocessing

import cv2
import numpy as np

from olah import Atlas, arah_muka, bola, ke_linear, kemas, ringkas, sambung, simpan_mentah, teduh, tembak, unik
from sumber import KERJA, NASA, Stasiun
from tempat import TITIK

ANGGARAN = 37500
ARSIP = NASA / 'International Space Station (ISS) (E) (Internal)'
KEPALA = np.array(TITIK['cupola'][0])
TEKSTUR = {'Cupola_Diffuse': 'Cupola_Int', 'Generic_HubAndMetals': 'Generic_HubAndMetals', 'Generic_Lights': 'Generic_HubAndMetals',
           'Node3_Bulkhead': 'Node3_Int_Bulkhead', 'Node3_Int_Rack_01': 'Node3_Int_Rack_01', 'Node3_Int_Rack_02': 'Node3_Int_Rack_02', 'Node3_Int_Rack_WHC': 'Node3_Int_Rack_WHC', 'NewRacks59_60': 'NewRacks59-60'}
LEPAS = np.array([[-0.32, 0.165, 0.255], [-0.055, 0.165, 0.415]])  # dua kotak hitam lepas di pinggir jendela bundar, dibuang
ATAS = 0.82  # sinus 55 derajat, setinggi itu pemain bisa nengok


def urai_interior(simpanan):
    """buka arsip 7z, baca FBX-nya pakai Blender, simpan yang dipakai aja"""
    import bpy
    import py7zr
    fbx = KERJA / 'dalam' / 'dalam.fbx'
    if not fbx.exists():
        fbx.parent.mkdir(parents=True, exist_ok=True)
        gabung = KERJA / 'dalam.7z'
        with open(gabung, 'wb') as f:
            for p in sorted(ARSIP.glob('*.7z.0*')):
                f.write(p.read_bytes())
        with py7zr.SevenZipFile(gabung) as z:
            z.extractall(fbx.parent)
        gabung.unlink()
        next(fbx.parent.glob('*.fbx')).rename(fbx)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.wm.fbx_import(filepath=str(fbx), use_anim=False)
    for im in bpy.data.images:
        if im.packed_file and im.name.startswith(tuple(TEKSTUR.values())):
            (KERJA / im.name).write_bytes(im.packed_file.data)
    P, N, U, F, bahan, n = [], [], [], [], [], 0
    for o in bpy.data.objects:
        if o.type != 'MESH' or not o.name.startswith(('Cupola_Int', 'Node3_Int')) or o.name == 'Cupola_Int_MSS_AV':
            continue
        m, w = o.data, np.array(o.matrix_world)
        m.calc_loop_triangles()

        def ambil(kumpulan, sifat, lebar, jenis=np.float64):
            a = np.empty(len(kumpulan) * lebar, jenis)
            kumpulan.foreach_get(sifat, a)
            return a.reshape(-1, lebar)
        sudut = ambil(m.loop_triangles, 'loops', 3, np.int32)
        titik = ambil(m.loops, 'vertex_index', 1, np.int32)[:, 0]
        c = (ambil(m.vertices, 'co', 3) @ w[:3, :3].T + w[:3, 3])[titik]
        # desimeter, +X depan, +Y kiri, +Z atas -> meter, sumbu keluaran, pas sama jendela di model luar
        P.append(np.column_stack([98.044 - c[:, 1], c[:, 2] + 30.969 + 0.417, -c[:, 0]]) / 10)
        k = ambil(m.corner_normals, 'vector', 3) @ np.linalg.inv(w[:3, :3])
        N.append(np.column_stack([-k[:, 1], k[:, 2], -k[:, 0]]))
        U.append(ambil(m.uv_layers[0].data, 'uv', 2) * [1, -1] + [0, 1])
        F.append(sudut + n)
        slot = ambil(m.loop_triangles, 'material_index', 1, np.int32)[:, 0]
        bahan += [m.materials[q].name for q in slot]
        n += len(c)
    np.savez(simpanan, P=np.concatenate(P), N=np.concatenate(N), U=np.concatenate(U), F=np.concatenate(F), bahan=np.array(bahan))


def interior_nasa():
    simpanan = KERJA / 'interior.npz'
    if not simpanan.exists():  # di proses sendiri, biar memorinya langsung lepas
        p = multiprocessing.get_context('spawn').Process(target=urai_interior, args=(simpanan,))
        p.start()
        p.join()
        if p.exitcode:
            raise SystemExit('gagal baca FBX interior, biasanya karena memori kurang (butuh sekitar 4,3 GB kosong)')
    z = np.load(simpanan)
    return z['P'], z['N'], z['U'], z['F'], z['bahan']


class Bikinan:
    """benda buatan sendiri: kotak dan kabel, warnanya warna titik"""

    def __init__(self):
        self.P, self.N, self.F, self.W = [], [], [], []

    def tambah(self, P, N, F, warna):
        n = sum(map(len, self.P))
        self.P.append(P), self.N.append(N), self.F.append(np.asarray(F) + n), self.W.append(np.tile(warna, (len(P), 1)))

    def kotak(self, pusat, ukuran, R, warna):
        for a in range(3):
            for s in (1, -1):
                b, c = (a + 1) % 3, (a + 2) % 3
                q = np.zeros((4, 3))
                q[:, a], q[:, b], q[:, c] = s, [-1, 1, 1, -1], [-1, -1, 1, 1]
                self.tambah(q * np.array(ukuran) / 2 @ R.T + pusat, np.tile(R[:, a] * s, (4, 1)), [[0, 1, 2], [0, 2, 3]] if s > 0 else [[0, 2, 1], [0, 3, 2]], warna)

    def kabel(self, titik, tebal, warna, ruas=20, sisi=6):
        """pipa bulat yang ngikutin titik-titik, ujungnya ditutup"""
        titik = np.array(titik, float)
        t, k = np.linspace(0, len(titik) - 1, ruas), np.arange(len(titik))
        halus = np.column_stack([np.convolve(np.pad(np.interp(np.linspace(0, len(titik) - 1, ruas * 4), k, titik[:, a]), 8, 'edge'), np.ones(17) / 17, 'valid')[::4] for a in range(3)])
        halus = np.vstack([halus[: len(t)], titik[-1]])
        maju = np.gradient(halus, axis=0)
        maju /= np.linalg.norm(maju, axis=1, keepdims=True) + 1e-9
        a = np.cross(maju, [0.31, 0.9, 0.3])
        a /= np.linalg.norm(a, axis=1, keepdims=True)
        b, s = np.cross(maju, a), np.arange(sisi) / sisi * 2 * np.pi
        N = (a[:, None] * np.cos(s)[None, :, None] + b[:, None] * np.sin(s)[None, :, None]).reshape(-1, 3)
        i, j = np.meshgrid(np.arange(len(halus) - 1), np.arange(sisi), indexing='ij')
        p, q = (i * sisi + j).ravel(), (i * sisi + (j + 1) % sisi).ravel()
        P = np.repeat(halus, sisi, 0) + N * tebal / 2
        self.tambah(P, N, np.vstack([np.column_stack([p, q, q + sisi]), np.column_stack([p, q + sisi, p + sisi])]), warna)
        kipas = np.column_stack([np.zeros(sisi - 2, int), np.arange(1, sisi - 1), np.arange(2, sisi)])
        self.tambah(P[:sisi], np.tile(-maju[0], (sisi, 1)), kipas, warna), self.tambah(P[-sisi:], np.tile(maju[-1], (sisi, 1)), kipas, warna)


def hadap(depan, atas=(0, 1, 0)):
    """matriks putar: kolom X, Y, Z = kanan, atas, depan"""
    z = np.array(depan, float) / np.linalg.norm(depan)
    x = np.cross(atas, z)
    x /= np.linalg.norm(x)
    return np.column_stack([x, np.cross(z, x), z])


def isi_kabin():
    b, badan, abu = Bikinan(), (50, 51, 55), (120, 122, 124)
    # kamera melayang di pojok kiri belakang jendela bundar, lensanya ke Bumi, layarnya nampilin ufuk
    c, R = np.array([-0.372, 0.215, 0.318]), hadap((0.25, 1, 0.35), (0.35, 0, -1))
    b.kotak(c, (0.132, 0.092, 0.052), R, badan)
    b.kotak(c + R @ [-0.004, 0.056, 0.004], (0.052, 0.024, 0.044), R, badan)  # rumah prisma
    b.kotak(c + R @ [0.052, 0, -0.010], (0.032, 0.086, 0.070), R, (34, 35, 38))  # gagang
    b.kotak(c + R @ [-0.014, -0.006, 0.0268], (0.080, 0.056, 0.002), R, (8, 9, 12))
    b.kotak(c + R @ [-0.014, -0.016, 0.0282], (0.074, 0.030, 0.001), R, (70, 128, 196))
    b.kotak(c + R @ [-0.014, 0.0008, 0.0282], (0.074, 0.0036, 0.001), R, (196, 220, 240))
    for x, y in ((0.045, 0.026), (0.045, 0.004), (0.045, -0.016)):
        b.kotak(c + R @ [x, y, 0.0272], (0.011, 0.011, 0.004), R, abu)
    b.kabel([c + R @ [0, 0, -0.026], c + R @ [0, 0, -0.050], c + R @ [0, 0, -0.080]], 0.070, (28, 29, 32), 6, 20)
    # talinya disangkutin di tiang antara jendela kiri dan kiri belakang, jadi nggak lewat depan kaca
    b.kabel([c + R @ [-0.066, 0.030, 0], (-0.485, 0.285, 0.290), (-0.565, 0.385, 0.335), (-0.640, 0.480, 0.375)], 0.009, (60, 62, 68), 20)
    b.kabel([c + R @ [0.066, 0.030, 0], c + R @ [0.030, 0.080, 0.030], (-0.470, 0.300, 0.325), (-0.560, 0.392, 0.352), (-0.640, 0.480, 0.375)], 0.009, (60, 62, 68), 22)
    b.kotak(np.array([-0.648, 0.488, 0.380]), (0.040, 0.022, 0.022), hadap((0.75, 0.5, -0.43)), abu)
    # kabel putih turun di tiang jendela belakang, terus nyusur pinggir jendela bundar
    b.kabel([(0.03, 1.30, 0.92), (0.03, 0.74, 0.885), (0.022, 0.53, 0.735), (0.02, 0.25, 0.575), (0.05, 0.135, 0.525), (0.19, 0.122, 0.485), (0.33, 0.122, 0.39)], 0.008, (206, 206, 200), 40)
    for x, y, z in ((0.022, 0.50, 0.722), (0.02, 0.29, 0.602)):
        b.kotak(np.array([x, y, z]), (0.030, 0.014, 0.016), hadap((0, 0.5, -0.86)), abu)
    b.kotak(np.array([0.19, 0.122, 0.487]), (0.016, 0.026, 0.014), hadap((0, 1, 0), (0, 0, -1)), abu)
    b.kotak(np.array([0.345, 0.126, 0.378]), (0.030, 0.020, 0.030), hadap((-0.7, 0, -0.7)), abu)  # colokannya
    # selubung gelap di balik dinding, biar celah di panel dan di Node 3 nggak tembus ke luar angkasa
    s = np.arange(24) / 24 * 2 * np.pi
    cincin = [np.column_stack([r * np.cos(s), np.full(24, y), r * np.sin(s)]) for r, y in ((1.08, 0.70), (1.12, 1.30), (1.5, 1.42), (3.4, 1.6), (3.4, 5.7), (0.01, 5.9))]
    for bawah, atas in zip(cincin, cincin[1:]):
        P, i = np.vstack([bawah, atas]), np.arange(24)
        j = (i + 1) % 24
        b.tambah(P, [0, 3, 0] - P, np.vstack([np.column_stack([i, j, j + 24]), np.column_stack([i, j + 24, i + 24])]), (58, 60, 64))
    return b


def bulatkan(P, N, U, F, bahan, boleh):
    """lingkaran jendela bundar di model NASA cuma 24 ruas: tiap busurnya dipecah jadi 96 ruas, normalnya dibikin mulus"""
    r, t = np.hypot(P[:, 0], P[:, 2]), np.arctan2(P[:, 2], P[:, 0])
    cincin = (r > 0.30) & (r < 0.47) & (P[:, 1] > -0.06) & (P[:, 1] < 0.135)
    radial, singgung = np.column_stack([np.cos(t), 0 * t, np.sin(t)]), np.column_stack([-np.sin(t), 0 * t, np.cos(t)])
    datar = cincin & (np.abs((N * singgung).sum(1)) < 0.25)
    N = np.where(datar[:, None], N - singgung * (N * singgung).sum(1)[:, None], N)
    beda = (t[np.roll(F, -1, 1)] - t[F] + np.pi) % (2 * np.pi) - np.pi
    pecah = cincin[F] & cincin[np.roll(F, -1, 1)] & (np.abs(beda) > np.radians(6)) & (np.abs(beda) < np.radians(25)) & boleh[:, None]
    ruas = np.ceil(np.abs(np.degrees(beda)) / 3.75 - 0.01).astype(int)
    baru, sifat, F2, asal = len(P), [], [], []
    for f in np.flatnonzero(pecah.any(1)):
        sisi = []
        for e in range(3):
            a, z, titik = F[f, e], F[f, (e + 1) % 3], [F[f, e]]
            if pecah[f, e]:
                for k in range(1, ruas[f, e]):
                    w = k / ruas[f, e]
                    sudut, jari = t[a] + beda[f, e] * w, r[a] + (r[z] - r[a]) * w
                    c, s = np.cos(sudut), np.sin(sudut)
                    n = [(N[v] @ radial[v], N[v] @ singgung[v], N[v, 1]) for v in (a, z)]
                    nr, ns, ny = np.array(n[0]) * (1 - w) + np.array(n[1]) * w
                    sifat.append(np.r_[jari * c, P[a, 1] + (P[z, 1] - P[a, 1]) * w, jari * s, nr * c - ns * s, ny, nr * s + ns * c, U[a] + (U[z] - U[a]) * w])
                    titik.append(baru + len(sifat) - 1)
            sisi.append(titik + [z])
        if pecah[f].sum() == 2:  # dua sisi melengkung: dijahit ruas demi ruas dari titik puncaknya
            e = int(np.flatnonzero(~pecah[f])[0])
            naik, turun = sisi[(e + 1) % 3][::-1], sisi[(e + 2) % 3]
            for k in range(max(len(naik), len(turun)) - 1):
                a, b, c, d = (v[min(q, len(v) - 1)] for v, q in ((naik, k), (naik, k + 1), (turun, k), (turun, k + 1)))
                F2 += [q for q in ((a, c, d), (a, d, b)) if len(set(q)) == 3]
        else:
            e = int(np.flatnonzero(pecah[f])[0])
            puncak, tepi = F[f, (e + 2) % 3], sum((s[:-1] for s in (sisi[e], sisi[(e + 1) % 3], sisi[(e + 2) % 3])), [])
            i = tepi.index(puncak)
            tepi = tepi[i:] + tepi[:i]
            F2 += [(puncak, tepi[k], tepi[k + 1]) for k in range(1, len(tepi) - 1)]
        asal += [f] * (len(F2) - len(asal))
    sifat, utuh = np.array(sifat), ~pecah.any(1)
    print(f'jendela bundar: {(~utuh).sum()} segitiga jadi {len(F2)}', flush=True)
    bundar = np.r_[(datar[F].all(1) & boleh)[utuh], np.ones(len(F2), bool)]
    return np.vstack([P, sifat[:, :3]]), np.vstack([N, sifat[:, 3:6]]), np.vstack([U, sifat[:, 6:]]), np.vstack([F[utuh], F2]), np.r_[bahan[utuh], bahan[asal]], bundar


def rapikan(P, N, U, F, bahan):
    """buang kotak lepas, cerminin pegangan depan ke belakang, bulatin jendela bundar"""
    las = unik(np.round(P / 0.0002))[1]
    isl = sambung(las[F], las.max() + 1)
    lo, hi = np.full((isl.max() + 1, 3), 1e9), np.full((isl.max() + 1, 3), -1e9)
    for a in range(3):
        np.minimum.at(lo[:, a], isl, P[F][:, :, a].min(1))
        np.maximum.at(hi[:, a], isl, P[F][:, :, a].max(1))
    lepas = (np.linalg.norm(((lo + hi) / 2)[:, None] - LEPAS, axis=2).min(1) < 0.04) & ((hi - lo).max(1) < 0.25)
    depan = (lo[:, 1] > 0.63) & (hi[:, 1] < 0.72) & (hi[:, 2] < -0.45)
    i = np.flatnonzero(depan[isl])
    cermin, n = [1, 1, -1], len(P)
    P2, N2, U2, F2 = P[F[i]].reshape(-1, 3) * cermin, N[F[i]].reshape(-1, 3) * cermin, U[F[i]].reshape(-1, 2), np.arange(3 * len(i)).reshape(-1, 3)[:, ::-1] + n
    simpan = ~lepas[isl]
    boleh = np.r_[(np.abs((lo + hi) / 2)[:, [0, 2]].max(1) < 0.03)[isl[simpan]], np.zeros(len(i), bool)]
    return bulatkan(np.vstack([P, P2]), np.vstack([N, N2]), np.vstack([U, U2]), np.vstack([F[simpan], F2]), np.r_[bahan[simpan], bahan[i]].astype(object), boleh)


def tekstur_interior(nama):
    baca = lambda akhiran, mode: cv2.cvtColor(cv2.imread(str(KERJA / f'{TEKSTUR[nama]}_{akhiran}.png'), mode), cv2.COLOR_BGR2RGB)
    w = cv2.resize(baca('Diffuse', cv2.IMREAD_COLOR), (4096, 4096), interpolation=cv2.INTER_CUBIC).astype(np.float32)
    logam = cv2.resize(baca('Metallic', cv2.IMREAD_COLOR)[..., 0], (4096, 4096)).astype(np.float32)[..., None] / 255
    w = 255 * (0.03 + 0.97 * w / 255) ** (0.78 - 0.16 * logam)  # warna NASA gelap banget, soalnya dibuat buat ruangan penuh lampu
    n = cv2.resize(baca('Normal', cv2.IMREAD_COLOR), (4096, 4096))
    a = cv2.GaussianBlur(n[..., :2].astype(np.float32) / 128 - 1, (0, 0), 1.2)
    lekuk = np.gradient(a[..., 0], axis=1) - np.gradient(a[..., 1], axis=0)  # tepi yang nonjol dibikin aus dikit, celahnya gelap
    w *= np.clip(1 + 5 * lekuk, 0.6, 1.5)[..., None]
    return np.dstack([np.clip(w, 0, 255).astype(np.uint8), np.full((4096, 4096), 255, np.uint8)]), n


def bikin():
    P, N, U, F, bahan, bundar = rapikan(*interior_nasa())
    b = isi_kabin()
    Pb, Nb, Fb, Wb = (np.concatenate(v) for v in (b.P, b.N, b.F, b.W))
    # tutup jendela yang kebuka dan pegangan di luar, dari model luar
    s = Stasiun()
    luar = np.isin(s.FO, [i for i, n in enumerate(s.nama) if '/Cupola_Shutter' in n or '/Cupola_Details_Handrails' in n])
    titik, Fl = np.unique(s.F[luar], return_inverse=True)
    F = np.vstack([F, Fb + len(P), Fl.reshape(-1, 3) + len(P) + len(Pb)])
    warna = np.vstack([np.full((len(P), 3), 255), Wb, np.full((len(titik), 3), 255)])
    P, N, U = np.vstack([P, Pb, s.P[titik]]), np.vstack([N, Nb, s.N[titik]]), np.vstack([U, np.zeros((len(Pb), 2)), s.U[titik]])
    bahan = np.r_[bahan, ['polos'] * len(Fb), [f'luar:{m}' for m in s.FM[luar]]].astype(object)
    bundar = np.r_[bundar, np.zeros(len(F) - len(bundar), bool)]
    n, _ = arah_muka(P, F)
    balik = (n * N[F].sum(1)).sum(1) < 0
    F[balik] = F[balik][:, ::-1]
    n[balik] *= -1

    # cuma simpan yang bisa kelihatan dari kepala pemain, kepalanya boleh geser 15 cm
    kaca, rng = bahan == 'Cupola_Glass', np.random.default_rng(3)
    R, i = tembak(P, F[~kaca]), np.flatnonzero(~kaca)
    T, lihat, langit = P[F[i]], np.zeros(len(i), bool), bola(700000)
    langit = langit[langit[:, 1] < ATAS]
    for geser in np.vstack([[0, 0, 0], rng.normal(size=(9, 3)) * 0.07]):
        c = KEPALA + geser
        t = R.intersects_first(np.broadcast_to(c, langit.shape), langit)
        lihat[t[t >= 0]] = True
        for w in np.vstack([[1 / 3] * 3, np.eye(3) * 0.8 + 0.066, (1 - np.eye(3)) * 0.48 + np.eye(3) * 0.04]):
            d = np.einsum('c,tcx->tx', w, T) - c
            r = np.linalg.norm(d, axis=1)
            loc, ray, tri = R.intersects_location(np.broadcast_to(c, d.shape), d / r[:, None], multiple_hits=False)
            kena = np.ones(len(i), bool)
            kena[ray] = (np.linalg.norm(loc - c, axis=1) > r[ray] - 0.002) | (tri == ray)
            lihat |= kena & (d[:, 1] / r < ATAS) & ((n[i] * d).sum(1) < 0)
    simpan = kaca.copy()
    simpan[i[lihat]] = True
    # tutup jendela yang kelihatan sebagian disimpan utuh, biar muka bundarnya nggak bolong dari samping
    tutup = np.r_[np.full(len(F) - luar.sum(), -1), np.where(np.array(['Shutter' in n for n in s.nama])[s.FO[luar]], s.FO[luar], -1)]
    simpan |= (tutup >= 0) & np.isin(tutup, tutup[simpan])
    F, bahan, bundar = F[simpan], bahan[simpan], bundar[simpan]
    kaca = bahan == 'Cupola_Glass'
    print('segitiga yang bisa kelihatan', len(F), flush=True)

    sumber = [m for m in np.unique(bahan) if m not in ('Cupola_Glass', 'polos')]
    baca_luar = tekstur_luar(s)
    atlas = Atlas(lambda m: baca_luar(int(sumber[m][5:])) if sumber[m].startswith('luar:') else tekstur_interior(sumber[m]))
    FM, UV = np.array([sumber.index(m) if m in sumber else -1 for m in bahan]), U[F]
    gambar, luas, jauh = FM >= 0, arah_muka(P, F)[1], np.linalg.norm(P[F].mean(1) - KEPALA, axis=1)
    padat = np.ones(len(F))
    for m in range(len(sumber)):
        i = np.flatnonzero(FM == m)
        e = (UV[i][:, 1:] - UV[i][:, :1]) * atlas.sumber(m)[0].shape[1::-1]
        padat[i] = np.clip(1.15 * 658 / jauh[i] / np.sqrt(np.abs(e[:, 0, 0] * e[:, 1, 1] - e[:, 0, 1] * e[:, 1, 0]) / 2 / np.maximum(luas[i], 1e-9) + 1e-9), 0.02, 1.5)
    las = unik(np.round(P / 0.0002))[1]
    i = np.flatnonzero(gambar)
    sudut = unik(las[F[i]].ravel(), *np.round(UV[i].reshape(-1, 2) * 8192).T)[1].reshape(-1, 3)
    UA = np.full((len(F), 3, 2), 2 / 2048)
    UA[i], lembar, lembar_normal = atlas.susun(FM[i], UV[i], sambung(sudut, sudut.max() + 1), padat[i])

    halus = (np.abs((N[F] * arah_muka(P, F)[0][:, None]).sum(2)).min(1) < 0.9985) | bundar
    isl = sambung(las[F], las.max() + 1)
    J = np.where(kaca, 2, np.where(bahan == 'Generic_Lights', 3, np.where(halus, 0, 1)))
    Nk = np.where((J != 1)[:, None, None], N[F], 0)
    i, f = unik(np.repeat(isl, 3), las[F].ravel(), np.repeat(J, 3), *np.round(UA.reshape(-1, 2) * 8192).T, *np.round(Nk.reshape(-1, 3) * 8).T, *warna[F].reshape(-1, 3).T)
    asal = F.ravel()[i]
    pos, uv, nor, w, jt = P[asal], UA.reshape(-1, 2)[i], Nk.reshape(-1, 3)[i], ke_linear(warna[asal]), np.repeat(J, 3)[i]
    G = ringkas(pos, np.column_stack([nor * 0.3, w * 0.3]), f.reshape(-1, 3), isl, np.full(isl.max() + 1, 0.0005), ANGGARAN)
    padatan = G[jt[G[:, 0]] != 2]
    w = np.clip(w * teduh(pos, padatan, 0.35)[:, None], 0, 1)
    # bukti nggak ada yang bolong: semua sinar kena dinding atau lewat kaca
    d = bola(400000)
    d = d[d[:, 1] < ATAS]
    R = tembak(pos, G)
    bocor = max(1 - R.intersects_any(np.broadcast_to(KEPALA + g, d.shape), d).mean() for g in ([0, 0, 0], [0.1, 0, 0], [-0.1, 0.05, 0], [0, 0.08, -0.1], [0, -0.05, 0.1]))
    print(f'bocor ke luar tanpa lewat kaca: {bocor:.5%}', flush=True)
    benda = []
    for j, (nama, jenis) in enumerate((('dalam-halus', 'dalam'), ('dalam-datar', 'dalam'), ('kaca', 'kaca'), ('lampu', 'lampu'))):
        pakai, g = np.unique(G[jt[G[:, 0]] == j], return_inverse=True)
        simpan_mentah(nama, pos=pos[pakai], uv=uv[pakai], nor=nor[pakai], warna=w[pakai], idx=g.astype(np.uint32))
        benda.append({'nama': nama, 'simpul': 'cupola', 'bahan': jenis, 'halus': j in (0, 2), 'warna': j < 2})
        print(f'  {nama}: {g.size // 3} segitiga, {len(pakai)} titik', flush=True)
    kemas('cupola', {'dalam': {'gambar': 'dalam-warna', 'normal': 'dalam-normal', 'logam': 0.3, 'kasar': 0.52},
                     'kaca': {'warna': [0.02, 0.03, 0.045, 0.03], 'logam': 0, 'kasar': 0.04, 'alfa': 'BLEND', 'satu_sisi': True},
                     'lampu': {'pijar': [1, 0.96, 0.88], 'logam': 0, 'kasar': 0.6}},
          {'cupola': {}}, benda, {'dalam-warna': (lembar, 90), 'dalam-normal': (lembar_normal, 88)})


def tekstur_luar(s):
    def ambil(m):
        b = s.bahan[m]
        w = np.array(s.glb.gambar(b['pbrMetallicRoughness']['baseColorTexture']).convert('RGBA'))
        w[..., 3] = 255
        n = s.glb.gambar(b.get('normalTexture'))
        return w, np.full(w.shape[:2] + (3,), (128, 128, 255), np.uint8) if n is None else np.array(n.convert('RGB').resize(w.shape[1::-1]))
    return ambil


if __name__ == '__main__':
    bikin()
