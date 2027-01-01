"""Alat bareng: pulau, sinar, atlas, ambient occlusion, tulis data mentah."""
import json
import subprocess

import cv2
import numpy as np
import trimesh
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from trimesh.ray.ray_pyembree import RayMeshIntersector

from sumber import DI, KERJA

ATLAS = 2048


def unik(*kolom):
    a = np.ascontiguousarray(np.column_stack([np.asarray(k, np.int32) for k in kolom]))
    _, i, b = np.unique(a.view(np.dtype((np.void, a.itemsize * a.shape[1]))).ravel(), return_index=True, return_inverse=True)
    return i, b.ravel()


def sambung(F, n):
    """nomor kelompok tiap segitiga yang titiknya nyambung"""
    g = coo_matrix((np.ones(2 * len(F), np.int8), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (n, n))
    return np.unique(connected_components(g, False)[1][F[:, 0]], return_inverse=True)[1]


def bola(n):
    k = np.arange(n) + 0.5
    y, t = 1 - 2 * k / n, np.pi * (1 + 5 ** 0.5) * k
    return np.c_[np.cos(t) * np.sqrt(1 - y * y), y, np.sin(t) * np.sqrt(1 - y * y)]


def tembak(P, F):
    return RayMeshIntersector(trimesh.Trimesh(P, F, process=False), scale_to_box=False)


def arah_muka(P, F):
    """normal dan luas tiap segitiga"""
    T = P[F]
    n = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0])
    a = np.linalg.norm(n, axis=1)
    return n / (a[:, None] + 1e-20), a / 2


def ke_linear(c):
    c = np.asarray(c, np.float32) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def teduh(P, F, jauh, sinar=48):
    """ambient occlusion per titik, dirata-rata dari segitiga di sekelilingnya"""
    R, rng = tembak(P, F), np.random.default_rng(4)
    n, luas = arah_muka(P, F)
    T = P[F]
    pusat = T.mean(1, keepdims=True)
    # sampelnya dimasukin dikit dari sudut, paling jauh 6 cm
    o = (T + (pusat - T) * np.clip(0.06 / (np.linalg.norm(pusat - T, axis=2, keepdims=True) + 1e-9), 0, 0.4)).reshape(-1, 3)
    m, terang = np.repeat(n, 3, 0), np.zeros(len(o))
    for _ in range(sinar):
        d = rng.normal(size=(len(o), 3))
        d = d / np.linalg.norm(d, axis=1, keepdims=True) + m
        d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        loc, ray, _ = R.intersects_location(o + m * jauh / 400, d, multiple_hits=False)
        r = np.full(len(o), jauh)
        r[ray] = np.minimum(np.linalg.norm(loc - o[ray], axis=1), jauh)
        terang += np.sqrt(r / jauh)
    berat = np.repeat(np.sqrt(luas) + 1e-6, 3)
    ao = np.bincount(F.ravel(), terang / sinar * berat, len(P)) / (np.bincount(F.ravel(), berat, len(P)) + 1e-12)
    return 0.3 + 0.7 * np.clip(ao * 1.08, 0, 1)


def simpan_mentah(nama, **isi):
    for k, v in isi.items():
        np.ascontiguousarray(v if v.dtype == np.uint32 else v.astype(np.float32)).tofile(KERJA / f'{nama}.{k}')


def ringkas(pos, sifat, F, isl, galat, anggaran):
    """sederhanain tiap pulau. galat = meter per pulau, dikali rata sampai jumlahnya masuk anggaran"""
    urut = np.argsort(isl, kind='stable')
    batas = np.r_[0, np.flatnonzero(np.diff(isl[urut])) + 1, len(urut)]
    simpan_mentah('ringkas', pos=pos, sifat=sifat, idx=F[urut].astype(np.uint32), batas=batas.astype(np.uint32), galat=galat[isl[urut[batas[:-1]]]])
    subprocess.run(['node', DI / 'ringkas.mjs', KERJA / 'ringkas', str(anggaran)], check=True)
    G = np.fromfile(KERJA / 'ringkas.hasil', np.uint32).reshape(-1, 3).astype(np.int64)
    return G[arah_muka(pos, G)[1] > 1e-8]


def kemas(nama, bahan, simpul, benda, tekstur):
    """tulis daftar isi, terus kemas.mjs yang bikin GLB-nya"""
    for t, (im, _) in tekstur.items():
        cv2.imwrite(str(KERJA / f'{t}.png'), im[..., [2, 1, 0, 3][:im.shape[2]]])
    (KERJA / f'{nama}.json').write_text(json.dumps({'bahan': bahan, 'simpul': simpul, 'benda': benda, 'tekstur': {t: q for t, (_, q) in tekstur.items()}}))
    subprocess.run(['node', DI / 'kemas.mjs', KERJA / f'{nama}.json', DI / f'{nama}.glb'], check=True)


class Atlas:
    """kotak-kotak tekstur yang beneran dipakai, dipadatin ke satu lembar. ambil(m) -> (rgba, normal map)"""

    def __init__(self, ambil):
        self.ambil, self.muat = ambil, {}

    def sumber(self, m):
        if m not in self.muat:
            self.muat[m] = self.ambil(m)
        return self.muat[m]

    def warna(self, m, uv):
        w = self.sumber(m)[0]
        h, l = w.shape[:2]
        uv = uv - np.floor(uv)
        return w[np.minimum((uv[..., 1] * h).astype(int), h - 1), np.minimum((uv[..., 0] * l).astype(int), l - 1)]

    def susun(self, FM, UV, bagan, butuh):
        """uv baru tiap segitiga, lembar warna, lembar normal.

        butuh = kepadatan yang diperlukan dibanding tekstur asalnya. Yang di atas 1,6 dapat jatah 1,6 kali lebih tajam, yang di atas 50 nggak dikecilin sama sekali.
        """
        n = bagan.max() + 1
        m = np.zeros(n, int)
        m[bagan] = FM
        geser = np.floor(np.column_stack([np.bincount(bagan, UV[..., k].mean(1), n) / np.bincount(bagan, minlength=n) for k in (0, 1)]))
        UV = UV - geser[bagan][:, None]
        lo, hi, sk = np.full((n, 2), 1e9), np.full((n, 2), -1e9), np.zeros(n)
        for k in (0, 1):
            np.minimum.at(lo[:, k], bagan, UV[..., k].min(1))
            np.maximum.at(hi[:, k], bagan, UV[..., k].max(1))
        np.maximum.at(sk, bagan, butuh)
        kotak, wadah = [], np.zeros(n, int)
        for b in np.argsort(-(hi - lo).prod(1)):
            l, t = self.sumber(m[b])[0].shape[1::-1]
            a, z = np.floor(lo[b] * [l, t]) - 1, np.ceil(hi[b] * [l, t]) + 1
            s, dekat = min(sk[b], 1, 1000 / (z - a).max()), (sk[b] > 1.6) + (sk[b] > 50) * 1
            baru, pas = (z - a).prod() * s ** 2, None
            for i, (mi, ai, zi, si, _) in enumerate(kotak):
                if mi == m[b] and (ai <= a).all() and (zi >= z).all():
                    tambah = (zi - ai).prod() * (max(si, s) ** 2 - si ** 2)
                    if tambah <= baru:
                        baru, pas = tambah, i
            if pas is None:
                pas = len(kotak)
                kotak.append([m[b], a, z, s, dekat])
            wadah[b] = pas
            kotak[pas][3:] = max(kotak[pas][3], s), max(kotak[pas][4], dekat)
        ukur, dekat, kali = np.array([(z - a) * s for _, a, z, s, _ in kotak]), np.array([k[4] for k in kotak]), 1.0
        while (tempat := self.kemas(wh := np.maximum(np.ceil(ukur * np.choose(dekat, (kali, min(1.6 * kali, 1), 1))[:, None]), 3).astype(int))) is None:
            kali *= 0.96
        print(f'atlas: {len(kotak)} kotak, {(dekat == 2).sum()} utuh, yang dekat dikali {min(1.6 * kali, 1):.2f}, sisanya {kali:.2f}', flush=True)
        warna, nor = np.full((ATLAS, ATLAS, 4), (150, 150, 150, 255), np.uint8), np.full((ATLAS, ATLAS, 3), (128, 128, 255), np.uint8)
        for (mi, a, z, _, _), (x, y), (w, h) in zip(kotak, tempat, wh):
            langkah = (z - a) / (w, h)
            gx, gy = (o - 2 * e + (np.arange(k + 4) + 0.5) * e - 0.5 for o, e, k in zip(a, langkah, (w, h)))  # tepi 2 piksel biar mipmap nggak bocor
            petak = np.meshgrid(gx.astype(np.float32), gy.astype(np.float32))
            baris, kolom = (np.arange(int(g.min()) - 9, int(g.max()) + 10) for g in (gy, gx))
            for asal, tujuan in zip(self.sumber(mi), (warna, nor)):
                im = asal[np.ix_(baris % asal.shape[0], kolom % asal.shape[1])]
                if langkah.max() > 1.3:
                    im = cv2.GaussianBlur(im, (0, 0), langkah.max() * 0.42)
                tujuan[y:y + h + 4, x:x + w + 4] = cv2.remap(im, *((g - k[0]).astype(np.float32) for g, k in zip(petak, (kolom, baris))), cv2.INTER_LINEAR)
        warna[:4, :4], nor[:4, :4] = 255, (128, 128, 255)  # titik putih polos buat bagian yang warnanya dari titik
        l = np.array([self.sumber(k[0])[0].shape[1::-1] for k in kotak])
        a, z, w = np.array([k[1] for k in kotak]), np.array([k[2] for k in kotak]), wadah[bagan]
        return ((UV * l[w][:, None] - a[w][:, None]) / (z - a)[w][:, None] * wh[w][:, None] + tempat[w][:, None] + 2) / ATLAS, warna, nor

    @staticmethod
    def kemas(wh):
        """dari yang paling tinggi, taruh di tempat yang paling rendah, tepinya 2 piksel"""
        wh = wh + 4
        langit, hasil = np.zeros(ATLAS, int), np.zeros((len(wh), 2), int)
        langit[:8] = 8
        for i in np.lexsort((-wh[:, 0], -wh[:, 1])):
            w, h = wh[i]
            if w > ATLAS:
                return None
            atas = np.lib.stride_tricks.sliding_window_view(langit, w)[::4].max(1)
            k = atas.argmin()
            if atas[k] + h > ATLAS:
                return None
            hasil[i] = k * 4, atas[k]
            langit[k * 4:k * 4 + w] = atas[k] + h
        return hasil
