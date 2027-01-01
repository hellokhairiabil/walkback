"""Merakit semua bagian jadi jaring low-poly berbobot. Hasil: tmp/jaring.pkl"""
import os
import pickle
import time
import numpy as np
import fast_simplification
from alat import halus, jaring, rapikan, normal_muka
import dada
import helm as H
import leher
import lunak
import pelengkap as K
import ransel
import rangka as R
from susun import NAMA

DIR = os.path.dirname(os.path.abspath(__file__))
os.makedirs(DIR + '/tmp', exist_ok=True)
HEM = np.array([(-90, .122), (-70, .113), (-50, .112), (-40, .116), (-32, .126), (-21, .155), (-15, .175), (-8, .184), (0, .1865), (25, .1865), (34, .182), (41, .170), (48, .150), (56, .134), (65, .124), (80, .109), (100, .0975),
                (118, .106), (131, .122), (145, .136), (152, .156), (160, .171), (170, .1745), (200, .1745), (208, .167), (215, .150), (223, .135), (235, .126), (250, .121), (270, .122)])


def sinar(f, asal, arah, r0, r1, n=26):
    """cari titik permukaan di sepanjang sinar, dari dalam ke luar"""
    lo, hi = np.full(len(asal), r0, float), np.full(len(asal), r1, float)
    for _ in range(n):
        m = (lo + hi) / 2
        dl = f(asal + arah * m[:, None]) < 0
        lo, hi = np.where(dl, m, lo), np.where(dl, hi, m)
    return asal + arah * ((lo + hi) / 2)[:, None]


def anyam(kol, baris, tutup, balik=False):
    """muka segitiga untuk kisi baris x kolom"""
    F = []
    for i in range(baris - 1):
        for j in range(kol if tutup else kol - 1):
            a, b = i * kol + j, i * kol + (j + 1) % kol
            c, d = a + kol, b + kol
            F += [(a, c, b), (b, c, d)] if (i + j) % 2 else [(a, c, d), (a, d, b)]
    F = np.array(F)
    return F[:, ::-1] if balik else F


def celana(sisi):
    """satu sisi celana: kisi panggul yang terbuka di tengah, lalu tabung kaki. UV = pola celana sungguhan"""
    sg = 1 if sisi == 'L' else -1
    f = lambda P: lunak.celana(P * [sg, 1, 1], False, True).d
    M, N = 22, 32
    # sudut kolom di kaki: 0..M dari depan tengah lewat luar ke belakang tengah, sisanya sisi dalam
    kk = np.concatenate([np.linspace(-37, 218, M + 1), np.linspace(218, 323, N - M + 1)[1:-1]])
    baris_p = [1.088, 1.062, 1.035, 1.010, .985, .960, .935, .910, .888]
    baris_k = [.846, .805, .760, .715, .675, .645, .620, .600, .583, .567, .552, .538, .524, .510, .495, .477, .454, .424, .390, .364, .347, .328, .306, .284, .262, .240, .218]
    V = []
    for y in baris_p:
        ax = lambda s_: sinar(f, np.array([[0, y, -.01]]), np.array([[0, 0, s_]]), 0, .3)[0]
        d, b = ax(1.0), ax(-1.0)
        cx, _, cz, _ = lunak.KAKI.irisan(y)
        a0, a1 = np.degrees(np.arctan2(-cx, d[2] - cz)), np.degrees(np.arctan2(-cx, b[2] - cz)) + 360
        a = np.radians(np.linspace(a0, a1, M + 1))
        p = sinar(f, np.repeat([[cx, y, cz]], M + 1, 0), np.stack([np.sin(a), 0 * a, np.cos(a)], 1), 0, .35)
        p[0], p[-1] = d, b
        V.append(p)
    pel = np.vstack(V)
    # busur selangkangan di bidang x = 0, dari belakang ke depan
    q0, q1 = pel[-1], pel[-(M + 1)]
    c = np.array([0, .925, -.012])
    b0, b1 = np.arctan2(q0[2] - c[2], q0[1] - c[1]), np.arctan2(q1[2] - c[2], q1[1] - c[1])
    b1 = b1 if b1 > 0 else b1 + 2 * np.pi
    b0 = b0 + 2 * np.pi if b0 < 0 else b0
    b = np.linspace(b0, b1, N - M + 1)[1:-1]
    sel = sinar(lambda P: np.minimum(f(P), .5), np.repeat([c], len(b), 0), np.stack([0 * b, np.cos(b), np.sin(b)], 1), 0, .2)
    sel[:, 0] = 0
    kaki = []
    a = np.radians(kk)
    ka = np.where(kk > 270, kk - 360, kk)
    hem = np.interp(ka, *HEM.T)
    rata = [np.full(N, y) for y in baris_k]
    rata[0] = .846 - .030 * np.exp(-(((ka + 90) / 38) ** 2)) - .030 * np.exp(-(((ka - 270) / 38) ** 2))
    rata += [.218 + (hem - .218) * t for t in (.36, .70, 1.0)]
    for y in rata:
        cx, _, cz, _ = lunak.KAKI.irisan(y)
        kaki.append(sinar(f, np.stack([cx, y, cz], 1), np.stack([np.sin(a), 0 * a, np.cos(a)], 1), 0, .2))
    # bibir hem dilipat ke dalam
    for turun, masuk in ((.0, .0055), (-.030, .0110)):
        p = kaki[len(rata) - 1].copy()
        cx, _, cz, _ = lunak.KAKI.irisan(p[:, 1])
        r = np.stack([p[:, 0] - cx, 0 * cx, p[:, 2] - cz], 1)
        r /= np.linalg.norm(r, axis=1, keepdims=True)
        kaki.append(p - r * masuk - np.array([0, turun, 0]))
    # sekat di dalam kelim, supaya dari bawah celananya tidak kelihatan kosong
    p = kaki[-1]
    kaki.append(p.mean(0) * [1, 0, 1] + (p - p.mean(0) * [1, 0, 1]) * [.40, 1, .40] + [0, .004, 0])
    V = np.vstack([pel, sel] + kaki)
    npel, nsel, bp, bk = len(pel), len(sel), len(baris_p), len(kaki)
    F = [anyam(M + 1, bp, False)]
    # sambungan panggul + busur selangkangan ke cincin kaki pertama
    atas = np.concatenate([np.arange(npel - (M + 1), npel), npel + np.arange(nsel)])
    k0 = npel + nsel
    for j in range(N):
        a_, b_ = atas[j], atas[(j + 1) % N]
        c_, d_ = k0 + j, k0 + (j + 1) % N
        F.append(np.array([(a_, c_, d_), (a_, d_, b_)]))
    F.append(anyam(N, bk, True) + k0)
    F = np.vstack(F)
    # UV pola: kolom luar jadi garis lurus, sisanya dibentang menurut panjang busur. kelim dibuka di sisi dalam
    acu = int(np.argmin(np.abs(kk[:M + 1] - 90)))
    uv = np.zeros((len(V), 2))
    tegak = [pel[i * (M + 1) + acu] for i in range(bp)] + [k[acu] for k in kaki]
    vv = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(tegak, axis=0), axis=1))])
    for i in range(bp):
        p = pel[i * (M + 1):(i + 1) * (M + 1)]
        s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))])
        uv[i * (M + 1):(i + 1) * (M + 1)] = np.stack([s - s[acu], np.full(M + 1, vv[i])], 1)
    jp = N - (N - M) // 2  # kolom kelim di tengah sisi dalam
    urut = [(jp + q) % N for q in range(N)] + [jp]
    pos = {}
    for i, k in enumerate(kaki):
        p = k[urut]
        s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))])
        s -= s[urut.index(acu)]
        hem_ = kaki[min(i, len(rata) - 1)]
        dy = hem_[acu][1] - hem_[urut][:, 1]
        for q, j in enumerate(urut):
            pos[(i, q)] = (s[q], vv[bp + i] + dy[q])
            if q < N:
                uv[k0 + i * N + j] = pos[(i, q)]
    for m in range(nsel):
        q = urut.index(M + 1 + m)
        u_, v_ = pos[(0, q)]
        uv[npel + m] = (u_, v_ - np.linalg.norm(sel[m] - kaki[0][M + 1 + m]))
    C = uv[F].copy()  # uv per sudut muka, supaya kelim bisa pecah
    kelim = np.zeros(len(V), bool)
    kelim[k0 + jp::N] = True
    kelim[npel + jp - M - 1] = True
    for t in np.flatnonzero(kelim[F].any(1)):
        m = kelim[F[t]]
        if C[t, ~m, 0].max() > 0:
            for c3 in np.flatnonzero(m):
                v = F[t, c3]
                C[t, c3] = pos[((v - k0) // N, N)] if v >= k0 else (pos[(0, N)][0], uv[v, 1])
    V = V * [sg, 1, 1]
    if sg < 0:
        F, C = F[:, ::-1], C[:, ::-1]
    W = R.bobot_celana(V, sisi)
    return dict(nama='celana' + sisi, V=V, F=F, uv=C, W=W, f=lunak.celana, tubuh='badan', rapat=.86)


def tabung(nama, f, kolom, baris, pusat, bobot, sudut0, rapat, rmaks=.26, saring=None, cermin=1, manset=False):
    """tabung umum: cincin mendatar dari sinar mendatar. manset: ujungnya tegak lurus lengan bawah dan ditutup ke dalam"""
    a = np.radians(sudut0 + np.arange(kolom) * 360 / kolom)
    g = lambda P: f(P * [cermin, 1, 1], False, True).d
    B = []
    for y in baris:
        cx, cz = pusat(y)
        arah = np.stack([np.sin(a), 0 * a, np.cos(a)], 1)
        p = sinar(g, np.repeat([[cx, y, cz]], kolom, 0), arah, 0, rmaks)
        for _ in range(3 if manset and y < 1.06 else 0):
            yy = y + halus(1.06, .985, y) * (.218 * (p[:, 0] - .3285) + .25 * (p[:, 2] - .0060))
            qx, qz = pusat(yy)
            p = sinar(g, np.stack([qx, yy, qz], 1), arah, 0, rmaks)
        B.append(p)
    if manset:
        B.append(B[-1].mean(0) + (B[-1] - B[-1].mean(0)) * .58)
    V = np.vstack(B)
    F = anyam(kolom, len(B), True, baris[0] < baris[-1])
    acu = kolom // 2
    C = np.zeros((len(B), kolom + 1, 2))
    vv = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff([b[acu] for b in B], axis=0), axis=1))])
    for i, b in enumerate(B):
        s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(np.vstack([b, b[:1]]), axis=0), axis=1))])
        C[i] = np.stack([s - s[acu], np.full(kolom + 1, vv[i])], 1)
    kol, brs = F % kolom, F // kolom
    lompat = (kol.max(1) == kolom - 1) & (kol.min(1) == 0)
    kol = np.where(lompat[:, None] & (kol == 0), kolom, kol)
    uv = C[brs, kol]
    V = V * [cermin, 1, 1]
    if cermin < 0:
        F, uv = F[:, ::-1], uv[:, ::-1]
    W = bobot(V)
    if saring is not None:
        m = saring(V[F].mean(1))
        F, uv = F[m], uv[m]
        pakai, inv = np.unique(F, return_inverse=True)
        V, W, F = V[pakai], W[pakai], inv.reshape(F.shape)
    return dict(nama=nama, V=V, F=F, uv=uv, W=W, f=f, tubuh='badan', rapat=rapat)


def batas_badan(P):
    """tinggi sambungan badan atas dan bawah, disembunyikan di balik zirah"""
    phi = np.degrees(np.arctan2(np.abs(P[:, 0]), P[:, 2]))
    return np.interp(phi, [0, 28, 42, 60, 75, 100, 180], [1.372, 1.368, 1.335, 1.292, 1.265, 1.250, 1.250])


def kaku(nama, f, lo, hi, h, target, tulang, rapat, tubuh='badan', tersembunyi=(), bobot=None, syarat=None):
    """bagian keras: dual contouring, buang yang terkubur, sederhanakan"""
    V, F = jaring(lambda P: f(P, False).d, lo, hi, h)
    c = V[F].mean(1)
    buang = np.zeros(len(F), bool)
    for g, dalam in tersembunyi:
        buang |= g(c) < -dalam
    if syarat is not None:
        buang |= ~syarat(c)
    V, F = rapikan(V, F[~buang])
    # buang serpihan kecil
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    n, lab = connected_components(coo_matrix((np.ones(3 * len(F)), (F.ravel(), F[:, [1, 2, 0]].ravel())), shape=(len(V),) * 2))
    besar = np.bincount(lab[F[:, 0]], normal_muka(V, F)[1], n)
    V, F = rapikan(V, F[besar[lab[F[:, 0]]] > 4e-5])
    v, g = fast_simplification.simplify(V.astype(np.float64), F.astype(np.int64), target_count=target, agg=4)
    v, g = np.asarray(v, float), np.asarray(g, int)
    v, g = rapikan(v, g[normal_muka(v, g)[1] > 1e-10])
    W = bobot(v) if bobot else R.campur(len(v), (tulang, 1.0))
    return dict(nama=nama, V=v, F=g, uv=None, W=W, f=f, tubuh=tubuh, rapat=rapat)


def cermin(b):
    """salinan sisi kanan: bentuk dicerminkan, tekstur dipakai bersama"""
    W = np.zeros_like(b['W'])
    for i, n in enumerate(R.TULANG):
        W[:, R.TULANG.index(n[:-1] + 'R' if n.endswith('L') else n)] += b['W'][:, i]
    return dict(b, nama=b['nama'][:-1] + 'R', V=b['V'] * [-1, 1, 1], F=b['F'][:, ::-1], W=W, dari=b['nama'])


def semua():
    d_torso = lambda P: lunak.torso(P, False, True).d
    d_kerah = lambda P: dada.kerah(P, False).d
    d_celana = lambda P: np.maximum(lunak.celana(P, False, True).d, .10 - P[:, 1])
    # ujung atas dibatasi, kalau tidak tabung lengan dianggap memanjang terus ke atas
    d_lengan = lambda P: np.maximum(lunak.lengan(P, False, True).d, np.maximum(.957 - P[:, 1], P[:, 1] - 1.49))
    # bola di sendi bahu: bagian badan di dalamnya tetap tertutup lengan di pose apa pun
    bola_bahu = lambda P: np.linalg.norm(np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1) - R.SENDI['armL'], axis=1) - .050
    d_zirah = lambda P: dada.zirah(P, False).d
    d_ransel = lambda P: ransel.ransel(P, False).d
    d_leher = lambda P: leher.leher(P, False, True).d
    B = []
    t0 = time.time()

    def catat(b):
        B.append(b)
        print(f"{b['nama']:14s} {len(b['F']):6d} segitiga  {time.time() - t0:6.1f} dtk", flush=True)
    for s in 'LR':
        catat(celana(s))
    catat(tabung('perut', lunak.torso, 40, [1.056, 1.080, 1.105, 1.125, 1.145, 1.165, 1.185, 1.205, 1.228, 1.254, 1.282, 1.310, 1.342, 1.385], lambda y: (0, -.002), R.bobot_badan, 180 + 4.5, 1.0,
                 saring=lambda c: (c[:, 1] < batas_badan(c) + .012)))
    catat(kaku('badanatas', lunak.torso, [-.29, 1.22, -.17], [.29, 1.60, .15], .004, 1200, 'chest', .9, tersembunyi=((d_zirah, .006), (d_kerah, .003), (d_ransel, .006), (bola_bahu, 0)),
               syarat=lambda c: (c[:, 1] > batas_badan(c)) & (c[:, 1] < 1.592) & ~((np.hypot(c[:, 0], c[:, 2] + .014) < .108) & (c[:, 1] > 1.53))))
    for s, m in (('L', 1), ('R', -1)):
        catat(tabung('lengan' + s, lunak.lengan, 24, [1.505, 1.475, 1.445, 1.415, 1.388, 1.362, 1.337, 1.312, 1.290, 1.272, 1.256, 1.242, 1.229, 1.216, 1.203, 1.189, 1.172, 1.150, 1.125, 1.097, 1.067, 1.037, 1.008, .9835, .9755, .9570],
                     lambda y: (lunak.LENGAN.irisan(y)[0], lunak.LENGAN.irisan(y)[2]), lambda V, s=s: R.bobot_lengan(V, s), -90, 1.0, .12, cermin=m, manset=True))
    catat(kaku('zirah', dada.zirah, [-.26, 1.18, -.27], [.26, 1.68, .2], .0025, 5100, 'chest', 1.2, tersembunyi=((d_torso, .008), (d_kerah, .005), (d_ransel, .007), (bola_bahu, 0))))
    catat(kerah_jaring())
    catat(kaku('ransel', ransel.ransel, [-.2, 1.13, -.32], [.2, 1.70, -.09], .0025, 5350, 'chest', 1.1, tersembunyi=((d_torso, .008), (d_zirah, .007))))
    catat(kaku('sabuk', K.sabuk, [-.23, .95, -.18], [.23, 1.13, .18], .0022, 2700, 'hips', 1.15, tersembunyi=((d_torso, .007), (lambda P: np.maximum(d_celana(P), P[:, 1] - 1.085), .007))))
    for s, m in (('L', 1), ('R', -1)):
        kt = lambda a, b: (np.array([min(a[0] * m, b[0] * m), a[1], a[2]]), np.array([max(a[0] * m, b[0] * m), b[1], b[2]]))
        catat(kaku('pundak' + s, K.pundak, *kt([.17, 1.34, -.19], [.33, 1.60, .07]), .0028, 900, 'arm' + s, 1.1))
        catat(kaku('bracer' + s, K.bracer, *kt([.27, .94, -.17], [.41, 1.22, .08]), .0022, 900 if s == 'L' else 600, 'forearm' + s, 1.3, tersembunyi=((lambda P: np.where(P[:, 1] > 1.06, 1, d_lengan(P)), .0015),)))
    for b in (kaku('sikuL', K.siku, [.26, 1.12, -.17], [.37, 1.27, -.09], .0025, 180, None, .9, tersembunyi=((d_lengan, .007),), bobot=lambda V: R.bobot_lengan(V, 'L')),
              kaku('lututL', K.lutut, [.10, .42, 0], [.25, .64, .13], .0025, 520, None, 1.1, tersembunyi=((d_celana, .008),), bobot=lambda V: R.bobot_celana(V, 'L')),
              kaku('kantongL', K.kantong, [.19, .67, -.09], [.27, .92, .07], .0022, 640, 'thighL', 1.15, tersembunyi=((d_celana, .008),)),
              kaku('sepatuL', K.sepatu, [.10, -.01, -.18], [.30, .23, .19], .0025, 1840, None, 1.35, syarat=lambda c: c[:, 1] < .208,
                   bobot=lambda V: R.bobot_sepatu(V, (K.sepatu(V, False).m == NAMA.index('karet')) & (V[:, 1] > .09))),
              kaku('sarungL', K.sarung, [.23, .73, -.07], [.42, 1.0, .12], .0016, 2620, None, 1.7, tersembunyi=((d_lengan, .004),), bobot=lambda V: R.bobot_sarung(V, 'L'))):
        catat(b)
        catat(cermin(b))
    catat(kaku('helm', H.helm, [-.2, 1.5, -.2], [.2, 1.93, .2], .0022, 5400, 'head', 1.12, 'helm', tersembunyi=((lambda P: H.visor(P, False).d + .0, .006), (lambda P: np.maximum(d_leher(P), dada.cincin(*P.T)[1] - .052), .004))))
    catat(leher_jaring())
    catat(kaku('visor', H.visor, [-.2, 1.5, -.05], [.2, 1.93, .2], .003, 900, 'head', 1.0, 'visor', syarat=lambda c: H.kaca_helm(*H.ke_lembar(c).T) > -.004))
    return B


def kerah_jaring():
    """cincin leher dibubut: penampangnya diputar mengikuti elips yang miring"""
    kolom, c, s = 60, np.cos(.42), np.sin(.42)
    luar = [(.0300, -.0445), (.0185, -.0240), (.0072, -.0040), (.0063, .0055), (.0048, .0086), (.0023, .0130), (-.0036, .0130), (-.0060, .0070), (-.0062, -.0018)]
    dalam = [(-.0062, -.0016), (-.045, -.0118), (-.085, -.0220)]
    a = np.radians(180 + np.arange(kolom) * 360 / kolom)
    V, F, C = [], [], []
    n = 0
    for bagian, skala in ((luar, 1.0), (dalam, .5)):
        for dr, v in bagian:
            rc = 1 + dr / .118
            x, w = .1125 * rc * np.sin(a), .1235 * rc * np.cos(a)
            V.append(np.stack([x, 1.583 + v * c - w * s, -.014 + v * s + w * c], 1))
        f = anyam(kolom, len(bagian), True, True)
        if bagian is luar:
            t = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(luar, axis=0), axis=1))])
            uv = np.array([[(j * .0124, -q) for j in range(kolom + 1)] for q in t])
            kol = f % kolom
            kol = np.where(((kol.max(1) == kolom - 1) & (kol.min(1) == 0))[:, None] & (kol == 0), kolom, kol)
            C.append(uv[f // kolom, kol])
        else:
            datar = np.vstack([np.stack([(.118 + dr) * np.sin(a), (.118 + dr) * np.cos(a)], 1) for dr, _ in dalam] + [[[0, 0]]]) * skala + [.37, .20]
            akhir = (len(dalam) - 1) * kolom
            f = np.vstack([f, [(akhir + j, akhir + (j + 1) % kolom, akhir + kolom) for j in range(kolom)]])
            V.append(np.array([[0, 1.583 - .030 * c, -.014 - .030 * s]]))
            C.append(datar[f])
        F.append(f + n)
        n = sum(len(q) for q in V)
    V, F, C = np.vstack(V), np.vstack(F), np.vstack(C)
    n_, _ = normal_muka(V, F)
    putar = (n_ * (V[F].mean(1) - [0, 1.56, -.014])).sum(1) < 0
    assert putar.mean() < .5
    return dict(nama='kerah', V=V, F=F, uv=C, W=R.campur(len(V), ('chest', 1.0)), f=dada.kerah, tubuh='badan', rapat=1.6)


def leher_jaring():
    """cincin leher mengikuti kemiringan kerah"""
    kolom, tinggi = 36, [-.004, .006, .016, .026, .037, .049, .062]
    c, s = np.cos(.42), np.sin(.42)
    a = np.radians(180 + np.arange(kolom) * 360 / kolom)
    pus, arah = np.array([0, 1.583, -.014]), np.stack([np.sin(a), -np.cos(a) * s, np.cos(a) * c], 1)
    f = lambda P: leher.leher(P, False, True).d
    B = [sinar(f, np.repeat([pus + np.array([0, c, s]) * v], kolom, 0), arah, 0, .2) for v in tinggi]
    V, F = np.vstack(B), anyam(kolom, len(tinggi), True, True)
    C = np.array([[(j * .0195, v) for j in range(kolom + 1)] for v in tinggi])
    kol, brs = F % kolom, F // kolom
    lompat = (kol.max(1) == kolom - 1) & (kol.min(1) == 0)
    kol = np.where(lompat[:, None] & (kol == 0), kolom, kol)
    return dict(nama='leher', V=V, F=F, uv=C[brs, kol], W=R.bobot_leher(V, dada.cincin(*V.T)[1]), f=leher.leher, tubuh='helm', rapat=.85)


def buang_tak_terlihat(B, n_sinar=44, batas=3):
    """hapus muka keras yang tidak pernah kelihatan dari luar, biar segitiga dan tekstur tidak mubazir"""
    from mathutils import Vector
    from mathutils.bvhtree import BVHTree
    ada = {b['nama']: b for b in B}
    k = np.arange(n_sinar) + .5
    th, fi = np.arccos(1 - k / n_sinar * .97), np.pi * (1 + 5 ** .5) * k
    arah = np.stack([np.sin(th) * np.cos(fi), np.sin(th) * np.sin(fi), np.cos(th)], 1)
    bhr = np.array([(1, 1, 1), (4, 1, 1), (1, 4, 1), (1, 1, 4)], float)
    bhr /= bhr.sum(1, keepdims=True)
    for grup, sasaran in ((('perut', 'badanatas', 'zirah', 'ransel'), ('badanatas', 'zirah', 'ransel')), (('helm', 'visor', 'leher'), ('helm',)), (('sabuk', 'celanaL', 'celanaR', 'perut'), ('sabuk',)),
                          (('kantongL', 'celanaL'), ('kantongL',)), (('lututL', 'celanaL'), ('lututL',))):
        V, F, g = [], [], 0
        for n in grup:
            V.append(ada[n]['V'])
            F.append(ada[n]['F'] + g)
            g += len(ada[n]['V'])
        pohon = BVHTree.FromPolygons(np.vstack(V).tolist(), np.vstack(F).tolist())
        for n in sasaran:
            b = ada[n]
            T, nn = b['V'][b['F']], normal_muka(b['V'], b['F'])[0]
            lihat = np.zeros(len(T), bool)
            for i in range(len(T)):
                z = nn[i]
                x = np.cross(z, (0, 1, 0) if abs(z[1]) < .9 else (1, 0, 0))
                x /= np.linalg.norm(x)
                D = [Vector(q) for q in (arah @ np.stack([x, np.cross(z, x), z])).tolist()]
                lolos = 0
                for p in (bhr @ T[i] + z * 6e-4).tolist():
                    p = Vector(p)
                    lolos += sum(pohon.ray_cast(p, d, .45)[0] is None for d in D)
                    if lolos >= batas:
                        lihat[i] = True
                        break
            pakai, inv = np.unique(b['F'][lihat], return_inverse=True)
            print(f"  {n}: {len(T)} -> {lihat.sum()} segitiga kelihatan", flush=True)
            b['V'], b['W'], b['F'] = b['V'][pakai], b['W'][pakai], inv.reshape(-1, 3)
            kembar = ada.get(n[:-1] + 'R')
            if kembar is not None and kembar.get('dari') == n:
                kembar.update({q: v for q, v in cermin(b).items() if q in 'VFW'})
    return B


if __name__ == '__main__':
    import bpy  # noqa: F401  (menyediakan mathutils)
    B = buang_tak_terlihat(semua())
    for b in B:
        b['f'] = (b['f'].__module__, b['f'].__name__)
    pickle.dump(B, open(DIR + '/tmp/jaring.pkl', 'wb'))
    print('total', sum(len(b['F']) for b in B))
