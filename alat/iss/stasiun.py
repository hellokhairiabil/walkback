"""Bagian luar ISS -> iss.glb. Sumbernya 2,7 juta segitiga dari NASA: dipilih, disederhanain, diatlas ulang."""
import math

import cv2
import numpy as np

import tekstur
from olah import Atlas, arah_muka, bola, ke_linear, kemas, ringkas, sambung, simpan_mentah, tembak, teduh, unik
from sumber import ALFA, BETA, POROS, Stasiun
from tempat import TITIK

ANGGARAN = 157000
PX = 658  # piksel layar per radian (tinggi 760, sudut 60 derajat)
UTAMA = ('cupola', 'luar')  # titik yang dipakai game, titik lain cukup sepertiga detailnya
GALAT, KECIL, TIPIS = 1.3, 7, 40  # galat bentuk, ukuran, dan luas terkecil yang dipertahanin, dalam piksel layar
GALAT_JAUH, KECIL_JAUH = 7, 0.8  # buat yang nggak kelihatan dari titik kamera: piksel dan meter
JENIS = ('badan', 'rangka', 'lubang', 'selimut', 'panel', 'kaca')
BADAN, RANGKA, LUBANG, SELIMUT, PANEL, KACA = range(6)
ULANG_SELIMUT, ULANG_PANEL = 96, 8  # uv yang diulang dimuat di 0..1, dibuka lagi pakai KHR_texture_transform
BAHAN = {
    'badan': {'gambar': 'atlas-warna', 'normal': 'atlas-normal', 'logam': 0.25, 'kasar': 0.5},
    'rangka': {'gambar': 'atlas-warna', 'normal': 'atlas-normal', 'logam': 0.3, 'kasar': 0.5},
    'lubang': {'gambar': 'atlas-warna', 'normal': 'atlas-normal', 'logam': 0.3, 'kasar': 0.5, 'alfa': 'MASK'},
    'selimut': {'normal': 'selimut-normal', 'logam': 0.05, 'kasar': 0.55, 'ulang': {'skala': [ULANG_SELIMUT] * 2, 'geser': [-ULANG_SELIMUT / 2] * 2}},
    'panel': {'gambar': 'panel-warna', 'normal': 'panel-normal', 'logam': 0.1, 'kasar': 0.5, 'satu_sisi': True, 'ulang': {'skala': [1, ULANG_PANEL], 'geser': [0, -ULANG_PANEL / 2]}},
    'kaca': {'logam': 0.4, 'kasar': 0.06},
}


def pilih(P, F, isl, dalam_cupola):
    """segitiga yang disimpan, galat tiap pulau (meter), ukurannya di layar (piksel), dan jaraknya dari kamera"""
    n, rng = isl.max() + 1, np.random.default_rng(2)
    T = P[F]
    lo, hi = np.full((n, 3), 1e9), np.full((n, 3), -1e9)
    for a in range(3):
        np.minimum.at(lo[:, a], isl, T[:, :, a].min(1))
        np.maximum.at(hi[:, a], isl, T[:, :, a].max(1))
    besar = np.linalg.norm(hi - lo, axis=1)
    urut, isi = np.argsort(isl, kind='stable'), np.bincount(isl)
    acak = urut[np.searchsorted(isl[urut], np.arange(n))[:, None] + (rng.random((n, 10)) * isi[:, None]).astype(int)]
    X = np.einsum('ikc,ikcx->ikx', rng.dirichlet((1, 1, 1), (n, 10)), T[acak]).reshape(-1, 3)
    punya, luar = np.repeat(np.arange(n), 10), np.flatnonzero(~dalam_cupola)
    semua, tanpa = tembak(P, F), tembak(P, F[luar])
    jarak, terdekat, kena, langit = np.full(n, 1e9), np.full(n, 1e9), np.zeros(len(F)), bola(1200000)
    for nama, (pos, *_) in TITIK.items():
        kali = 1 if nama in UTAMA else 3
        d = np.maximum(np.linalg.norm(np.maximum(np.maximum(lo - pos, pos - hi), 0), axis=1) - 0.3, 0.8) * kali
        terdekat = np.minimum(terdekat, d)
        R, asal = (tanpa, luar) if nama == 'cupola' else (semua, np.arange(len(F)))
        for geser in np.vstack([[0, 0, 0], rng.normal(size=(2, 3)) * (0.1 if nama == 'cupola' else 0.35)]):
            c = pos + geser
            arah = X - c
            r = np.linalg.norm(arah, axis=1)
            loc, ray, tri = R.intersects_location(np.broadcast_to(c, arah.shape), arah / r[:, None], multiple_hits=False)
            bebas = np.ones(len(X), bool)
            bebas[ray] = (np.linalg.norm(loc - c, axis=1) > r[ray] - 0.01) | (isl[asal[tri]] == punya[ray])
            tampak = np.bincount(punya, bebas, n) > 0
            jarak[tampak] = np.minimum(jarak[tampak], d[tampak])
            t = R.intersects_first(np.broadcast_to(c, langit.shape), langit)
            kena = np.maximum(kena, np.bincount(asal[t[t >= 0]], minlength=len(F)) / kali ** 2)
    lihat = jarak < 1e8
    d = np.where(lihat, jarak, terdekat)
    px, luas = besar * PX / d, np.bincount(isl, kena, n) * 4 * np.pi / len(langit) * PX ** 2
    simpan = np.where(lihat, (px > KECIL) & ((luas > TIPIS) | (px > 40)), besar > KECIL_JAUH)[isl]
    # buang yang ketutup terus: nggak kena sinar dari kamera dan nggak ada celah ke luar
    i = np.flatnonzero(simpan)
    nor, pusat, buka = arah_muka(P, F[i])[0], T[i].mean(1), kena[i] > 0
    for k in range(14):
        sisa = np.flatnonzero(~buka)
        sisi = nor[sisa] * (1 if k < 10 else -1)
        arah = rng.normal(size=(len(sisa), 3))
        buka[sisa] = ~semua.intersects_any(pusat[sisa] + sisi * 0.002, arah / np.linalg.norm(arah, axis=1, keepdims=True) + sisi)
    simpan[i] = buka
    print(f'pulau {n}, kelihatan {lihat.sum()}, segitiga disimpan {simpan.sum()}', flush=True)
    return simpan, np.where(lihat, GALAT * d / PX, np.maximum(GALAT_JAUH * d / PX, 0.03)), px * np.where(lihat, 1, 0.35), d / np.where(lihat, 1, 0.35)


def jenis(s, F, FO, FM, isl, px):
    """jenis bahan tiap segitiga, sama uv jalur panel"""
    nama, bahan, T = np.array(s.nama), np.array([b['name'] for b in s.bahan]), s.P[F]
    lengkung = np.abs((s.N[F] * arah_muka(s.P, F)[0][:, None]).sum(2)).min(1) < 0.9985
    J = np.where(lengkung & (px[isl] > 45), BADAN, RANGKA)
    J[bahan[FM] == 'MLI.Generic'] = SELIMUT
    UJ, u = np.zeros((len(F), 3, 2)), s.U[F].mean(1) % 1
    for o in np.unique(FO):
        i, benda = np.flatnonzero(FO == o), nama[o].split('/')[-1]
        X, sisi = T[i][..., 0], u[i]
        if (benda.endswith('_Array') or '_Array_' in benda or benda.startswith('IROSA_Deployed')) and 'etail' not in benda:
            x = np.abs(X - next(v for k, v in BETA.items() if k in nama[o])[0])
            if 'IROSA' in benda:
                q, muka = (x - 0.2) / 2.22, sisi[:, 0] < 0.62
                pasang = ((muka & (sisi[:, 1] > 0.53), 'irosa'), (muka & (sisi[:, 1] < 0.33), 'irosa_balik'))
            else:
                q, muka = (x - 0.99) / 4.54, sisi[:, 0] < 0.235
                pasang = ((muka & (sisi[:, 1] > 0.5), 'sel'), (muka & (sisi[:, 1] < 0.5), 'punggung'))
        elif benda in ('P1_Radiator', 'S1_Radiator'):  # uv-nya rusak di file NASA, jadi dipasang ulang
            tengah = np.array([-11.9, -8.0, -4.1]) + (29.36 if benda[0] == 'S' else 0)
            q = (X - tengah[np.abs(X.mean(1)[:, None] - tengah).argmin(1)][:, None]) / 3.7 + 0.5
            pasang = (((np.ptp(X, 1) > 2.5) & (T[i][..., 2].mean(1) > -3.5) & (bahan[FM[i]] == 'Truss'), 'radiator'),)
        else:
            continue
        for p, jl in pasang:
            a, z = tekstur.JALUR[jl]
            UJ[i[p], :, 0], UJ[i[p], :, 1] = a + (z - a) * np.clip(q[p], 0.004, 0.996), T[i[p]][..., 2] / tekstur.UBIN / ULANG_PANEL + 0.5
            J[i[p]] = PANEL
    return J, UJ


def bikin():
    s = Stasiun()

    def tekstur_nasa(m):
        b = s.bahan[m]
        p = b.get('pbrMetallicRoughness', {})
        w = s.glb.gambar(p.get('baseColorTexture'))
        w = np.full((8, 8, 4), 231, np.uint8) if w is None else np.array(w.convert('RGBA'))
        if b.get('alphaMode') != 'BLEND':
            w[..., 3] = 255
        mr = s.glb.gambar(p.get('metallicRoughnessTexture'))
        if mr is not None:  # logamnya di game dibikin setengah kusam, jadi warnanya dinaikin dikit
            w[..., :3] = np.clip(w[..., :3] * (1 + 0.2 * cv2.resize(np.array(mr.convert('RGB'))[..., 2], w.shape[1::-1])[..., None] / 255), 0, 255)
        n = s.glb.gambar(b.get('normalTexture'))
        if n is not None:
            return w, cv2.resize(np.array(n.convert('RGB')), w.shape[1::-1], interpolation=cv2.INTER_AREA)
        g = cv2.cvtColor(w[..., :3], cv2.COLOR_RGB2GRAY).astype(np.float32)  # nggak punya normal map: kerutannya diambil dari terang-gelap fotonya
        return w, tekstur.normal(cv2.GaussianBlur(g, (0, 0), 0.8) - cv2.GaussianBlur(g, (0, 0), 14), 0.02)

    berputar = np.zeros(len(s.P), bool)
    berputar[s.F[s.berputar]] = True
    P, milik = s.dunia(s.P, berputar), np.zeros(len(s.P), np.int32)
    milik[s.F] = s.FO[:, None]
    las = unik(np.round(P / 0.0005), milik)[1]
    isl = sambung(las[s.F], las.max() + 1)
    cupola = np.array(['/Cupola' in n for n in s.nama])[s.FO]
    simpan, galat, px, jarak = pilih(P, s.F, isl, cupola)
    galat[isl[cupola]] = 0.0006  # Cupola di luar itu bintangnya, jadi nyaris utuh
    F, FO, FM, isl, cupola = (a[simpan] for a in (s.F, s.FO, s.FM, isl, cupola))
    J, UJ = jenis(s, F, FO, FM, isl, px)

    # warna polos -> warna titik, yang bergambar -> atlas
    atlas, UV = Atlas(tekstur_nasa), s.U[F].astype(np.float64)
    contoh = np.vstack([np.eye(3) * 0.94 + 0.02, np.full((1, 3), 1 / 3), [[0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.6, 0.2, 0.2], [0.2, 0.6, 0.2], [0.2, 0.2, 0.6]]])
    warna, gambar, padat, luas = np.full((len(F), 3, 3), 255, np.uint8), np.zeros(len(F), bool), np.ones(len(F)), arah_muka(P, F)[1]
    for m in np.unique(FM):
        i = np.flatnonzero((FM == m) & (J != PANEL))
        c = atlas.warna(m, np.einsum('kc,tcu->tku', contoh, UV[i])).astype(np.float32)
        ukur = np.array(atlas.sumber(m)[0].shape[1::-1])
        e = (UV[i][:, 1:] - UV[i][:, :1]) * ukur
        teksel, lebar = np.abs(e[:, 0, 0] * e[:, 1, 1] - e[:, 0, 1] * e[:, 1, 0]) / 2, np.ptp(UV[i] * ukur, 1).max(1)
        warna[i] = c[:, :3, :3]
        bolong, polos = (c[..., 3] < 110).any(1), (c[..., :3].std(1).max(1) < 7) & (lebar < 40)
        gambar[i] = (~polos | bolong) & (px[isl[i]] > 26) & (J[i] != SELIMUT) & (teksel > 2) & (lebar < 1.5 * ukur.max())
        padat[i] = np.clip(1.15 * PX / jarak[isl[i]] / np.sqrt(teksel / np.maximum(luas[i], 1e-9) + 1e-9), 0.02, 9)
        padat[i[cupola[i]]] = 99
        J[i[bolong & gambar[i] & ~cupola[i] & ~s.berputar[simpan][i]]] = LUBANG
        if s.bahan[m]['name'] == 'Node.Cupola':
            bening = i[c[..., 3].mean(1) < 200]
            J[bening], gambar[bening], warna[bening] = KACA, False, (24, 34, 46)
    abu = ~gambar & (J != KACA)
    warna[abu] = np.round(warna[abu] / 8.0) * 8
    warna[J == SELIMUT] = 226
    J[(J == SELIMUT) & cupola] = BADAN
    warna[gambar | (J == PANEL)] = 255
    i = np.flatnonzero(gambar)
    sudut = unik(las[F[i]].ravel(), *np.round(UV[i].reshape(-1, 2) * 4096).T)[1].reshape(-1, 3)
    UA = np.full((len(F), 3, 2), 2 / 2048)
    UA[i], lembar, lembar_normal = atlas.susun(FM[i], UV[i], sambung(sudut, sudut.max() + 1), padat[i])
    UA[J == PANEL] = UJ[J == PANEL]

    N = np.where(np.isin(J, (BADAN, SELIMUT, KACA))[:, None, None], s.N[F], 0)  # yang datar nggak perlu normal, dihitung sama three.js
    i, f = unik(np.repeat(isl, 3), las[F].ravel(), np.repeat(J, 3), *np.round(UA.reshape(-1, 2) * 8192).T, *np.round(N.reshape(-1, 3) * 6).T, *warna.reshape(-1, 3).T)
    asal, uv, nor, warna = F.ravel()[i], UA.reshape(-1, 2)[i], N.reshape(-1, 3)[i], ke_linear(warna.reshape(-1, 3)[i])
    pos, jt, ct, pt = P[asal], np.repeat(J, 3)[i], np.repeat(cupola, 3)[i], berputar[asal]
    G = ringkas(pos, np.column_stack([nor * 0.6, warna * 0.5]), f.reshape(-1, 3), isl, galat, ANGGARAN)
    warna = np.clip(warna * teduh(pos, G, 1.6)[:, None], 0, 1)
    pos = np.where(pt[:, None], s.P[asal], pos)  # bagian yang berputar disimpan di alfa 0, miringnya di simpulnya
    sumbu = np.abs(nor).argmax(1)
    for k, (a, b) in enumerate(((2, 1), (0, 2), (0, 1))):  # uv selimut dari posisi, sekali ulang 1,3 m
        m = (jt == SELIMUT) & (sumbu == k)
        uv[m] = pos[m][:, [a, b]] / 1.3 / ULANG_SELIMUT + 0.5
    pos[pt] -= POROS
    benda = []
    for simpul, m in (('badan', ~pt & ~ct), ('cupola-luar', ct), ('panel-putar', pt)):
        for j, bahan in enumerate(JENIS):
            g = G[(m & (jt == j))[G[:, 0]]]
            if len(g):
                pakai, g = np.unique(g, return_inverse=True)
                nama = f'{simpul}-{bahan}'
                simpan_mentah(nama, pos=pos[pakai], uv=uv[pakai], nor=nor[pakai], warna=warna[pakai], idx=g.astype(np.uint32))
                benda.append({'nama': nama, 'simpul': simpul, 'bahan': bahan, 'halus': j in (BADAN, SELIMUT, KACA), 'warna': True})
                print(f'  {nama}: {g.size // 3} segitiga, {len(pakai)} titik', flush=True)
    warna_panel, normal_panel = tekstur.panel()
    kemas('iss', BAHAN, {'badan': {}, 'cupola-luar': {}, 'panel-putar': {'pos': POROS.tolist(), 'putar': math.radians(ALFA)}}, benda,
          {'atlas-warna': (lembar, 86), 'atlas-normal': (lembar_normal, 82), 'panel-warna': (warna_panel, 72), 'panel-normal': (normal_panel, 60), 'selimut-normal': (tekstur.kerutan(), 70)})


if __name__ == '__main__':
    bikin()
