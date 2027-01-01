"""Atlas UV, normal titik, dan panggangan tekstur langsung dari fungsi bentuk. Hasil: tmp/model.pkl + tmp/*.webp"""
import importlib
import os
import pickle
import sys
import time
from multiprocessing import get_context
import numba as nb
import numpy as np
import xatlas
from PIL import Image
from scipy.ndimage import distance_transform_edt
from scipy.sparse import coo_matrix
from alat import normal_muka
from susun import bahan_titik, usang

DIR = os.path.dirname(os.path.abspath(__file__))
UK = 2048
# benda di sekitar yang ikut menggelapkan celah. lengan dan badan sengaja dipisah karena saling bergerak
_BADAN = [('lunak', 'torso'), ('dada', 'zirah'), ('ransel', 'ransel'), ('pelengkap', 'sabuk'), ('lunak', 'celana')]
_KAKI = [('lunak', 'celana'), ('pelengkap', 'sabuk'), ('pelengkap', 'kantong'), ('pelengkap', 'lutut')]
_TANGAN = [('lunak', 'lengan'), ('pelengkap', 'siku'), ('pelengkap', 'bracer'), ('pelengkap', 'sarung')]
_KEPALA = [('helm', 'helm'), ('helm', 'visor'), ('leher', 'leher')]
TETANGGA = dict(perut=_BADAN, badanatas=_BADAN, zirah=_BADAN, ransel=_BADAN, sabuk=_BADAN, kerah=[('dada', 'kerah'), ('dada', 'zirah')], celana=_KAKI, lutut=_KAKI, kantong=_KAKI, sepatu=[('pelengkap', 'sepatu')],
                lengan=_TANGAN + [('pelengkap', 'pundak')], siku=_TANGAN, bracer=_TANGAN, sarung=_TANGAN, pundak=[('pelengkap', 'pundak'), ('lunak', 'lengan'), ('lunak', 'torso')], helm=_KEPALA, leher=_KEPALA + [('dada', 'zirah')])


def fungsi(q):
    return getattr(importlib.import_module(q[0]), q[1])


# ---------- UV ----------
def pecah(b, biaya=3.0, belok=1.5):
    """satukan (titik, uv) jadi titik unik, uv dalam meter"""
    V, F = b['V'], b['F']
    if b['uv'] is None:
        a = xatlas.Atlas()
        a.add_mesh(V.astype(np.float32), F.astype(np.uint32))
        co, po = xatlas.ChartOptions(), xatlas.PackOptions()
        co.max_cost, co.normal_deviation_weight, co.max_iterations = biaya, belok, 3
        po.padding, po.texels_per_unit = 2, 1200
        a.generate(co, po)
        asal, F, uv = a[0]
        uv = uv * [a.width, a.height]
        F = F.astype(int)
        uv *= np.sqrt(normal_muka(V[asal], F)[1].sum() / np.abs(luas_uv(uv, F)).sum())
    else:
        kunci = np.column_stack([F.ravel(), np.round(b['uv'].reshape(-1, 2) * 1e6)]).astype(np.int64)
        K, inv = np.unique(kunci, axis=0, return_inverse=True)
        asal, uv, F = K[:, 0], K[:, 1:] / 1e6, inv.reshape(F.shape)
    return dict(b, V=V[asal], F=F, uv=uv, W=b['W'][asal], asal=np.asarray(asal, int))


def luas_uv(uv, F):
    a, b, c = uv[F[:, 0]], uv[F[:, 1]], uv[F[:, 2]]
    return .5 * ((b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (b[:, 1] - a[:, 1]))


def kemas(B):
    """muat semua pulau UV ke satu atlas, serapat mungkin"""
    def coba(tpu, teliti=False):
        a = xatlas.Atlas()
        # larik disimpan dulu: xatlas mengira alamat memori yang sama = benda yang sama
        isi = [((b['uv'] * b['rapat']).astype(np.float32), b['F'].astype(np.uint32)) for b in B]
        for q in isi:
            a.add_uv_mesh(*q)
        po = xatlas.PackOptions()
        po.padding, po.resolution, po.texels_per_unit, po.bruteForce = 4, UK, tpu, teliti
        a.generate(pack_options=po)
        return a
    lo, hi = 600.0, 1800.0
    for _ in range(7):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if coba(m).atlas_count == 1 else (lo, m)
    a = coba(lo)
    print(f'atlas: {lo:.0f} texel per meter, terisi {a.utilization * 100:.0f}%, {a.chart_count} pulau')
    out = []
    for i, b in enumerate(B):
        vm, F, uv = a[i]
        out.append(dict(b, V=b['V'][vm], W=b['W'][vm], asal=b['asal'][vm], F=F.astype(int), uv=uv.astype(float)))
    return out


# ---------- normal titik ----------
def normal_titik(b):
    """rata-rata berbobot sudut. rusuk yang tajam (di atas 55 derajat) dibiarkan patah di batas pulau"""
    V, F, asal = b['V'], b['F'], b['asal']
    n, _ = normal_muka(V, F)
    sdt = []
    for i in range(3):
        p, q = V[F[:, (i + 1) % 3]] - V[F[:, i]], V[F[:, (i + 2) % 3]] - V[F[:, i]]
        sdt.append(np.arccos(np.clip((p * q).sum(1) / np.maximum(np.linalg.norm(p, axis=1) * np.linalg.norm(q, axis=1), 1e-15), -1, 1)))
    sdt, tri, ttk = np.concatenate(sdt), np.tile(np.arange(len(F)), 3), F.T.ravel()
    jum = lambda k, w, m: np.stack([np.bincount(k, w[:, i], m) for i in range(3)], 1)
    rapi = lambda q: q / np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-12)
    dasar = rapi(jum(ttk, n[tri] * sdt[:, None], len(V)))
    A = coo_matrix((np.ones(len(V)), (np.arange(len(V)), asal)), shape=(len(V), asal.max() + 1)).tocsr()
    C = coo_matrix((np.ones(len(ttk)), (asal[ttk], np.arange(len(ttk)))), shape=(asal.max() + 1, len(ttk))).tocsr()
    p = (A @ C).tocoo()
    m = (dasar[p.row] * n[tri[p.col]]).sum(1) > np.cos(np.radians(55))
    r, c = p.row[m], p.col[m]
    out = jum(r, n[tri[c]] * sdt[c][:, None], len(V))
    return rapi(np.where(np.linalg.norm(out, axis=1, keepdims=True) > 1e-9, out, dasar))


def samakan(B):
    """normal di titik yang berimpit (termasuk antar bagian) dibuat sama persis, lalu dibulatkan ke int8"""
    V, N = np.vstack([b['V'] for b in B]), np.vstack([b['n'] for b in B])
    _, g = np.unique(np.round(V * 2e4).astype(np.int64), axis=0, return_inverse=True)
    g = g.ravel()
    for _ in range(3):
        r = np.stack([np.bincount(g, N[:, i]) for i in range(3)], 1)[g]
        r /= np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-12)
        N = np.where(((r * N).sum(1) > np.cos(np.radians(30)))[:, None], r, N)
    q = np.round(N * 127).astype(np.int8)
    k = 0
    for b in B:
        b['n8'] = q[k:k + len(b['V'])]
        k += len(b['V'])
        t = b['n8'].astype(float)
        b['n'] = t / np.linalg.norm(t, axis=1, keepdims=True)


# ---------- panggang ----------
@nb.njit(cache=True)
def _isi_texel(uv, F, N, T, X, W):
    n = 0
    for t in range(len(F)):
        x0, y0, x1, y1, x2, y2 = uv[F[t, 0], 0] * N, uv[F[t, 0], 1] * N, uv[F[t, 1], 0] * N, uv[F[t, 1], 1] * N, uv[F[t, 2], 0] * N, uv[F[t, 2], 1] * N
        ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
        if abs(ar) < 1e-9:
            continue
        for i in range(max(int(min(y0, y1, y2) - .5), 0), min(int(max(y0, y1, y2) + 1.5), N)):
            for j in range(max(int(min(x0, x1, x2) - .5), 0), min(int(max(x0, x1, x2) + 1.5), N)):
                px, py = j + .5, i + .5
                w1 = ((px - x0) * (y2 - y0) - (x2 - x0) * (py - y0)) / ar
                w2 = ((x1 - x0) * (py - y0) - (px - x0) * (y1 - y0)) / ar
                if w1 < 0 or w2 < 0 or w1 + w2 > 1:
                    continue
                if n < len(T):
                    T[n], X[n], W[n, 0], W[n, 1], W[n, 2] = t, i * N + j, 1 - w1 - w2, w1, w2
                n += 1
    return n


def texel(uv, F, N):
    """daftar texel yang tertutup segitiga: (nomor segitiga, piksel, bobot)"""
    kosong = lambda n: (np.empty(n, np.int32), np.empty(n, np.int64), np.empty((n, 3)))
    T, X, W = kosong(_isi_texel(uv, F, N, *kosong(0)))
    _isi_texel(uv, F, N, T, X, W)
    return T, X, W


def gradien_uv(V, F, uv):
    e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]
    d1, d2 = uv[F[:, 1]] - uv[F[:, 0]], uv[F[:, 2]] - uv[F[:, 0]]
    a, b, c = (e1 * e1).sum(1), (e1 * e2).sum(1), (e2 * e2).sum(1)
    det = np.maximum(a * c - b * b, 1e-20)
    g = []
    for k in range(2):
        p, q = (c * d1[:, k] - b * d2[:, k]) / det, (a * d2[:, k] - b * d1[:, k]) / det
        g.append(e1 * p[:, None] + e2 * q[:, None])
    return g


def panggang_bagian(isi):
    """warna, normal ruang singgung (rumus persis getTangentFrame three.js), kasar, logam, pijar"""
    b, ss = isi
    f = fungsi(b['f'])
    V, F, uv = b['V'], b['F'], b['uv']
    T, X, W = texel(uv, F.astype(np.int64), UK * ss)
    Ng = normal_muka(V, F)[0]
    gu, gv = gradien_uv(V, F, uv)
    keluar = []
    for i0 in range(0, len(T), 120000):
        t, w = T[i0:i0 + 120000], W[i0:i0 + 120000]
        P = np.einsum('ij,ijk->ik', w, V[F[t]])
        N = np.einsum('ij,ijk->ik', w, b['n'][F[t]])
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        # tembak dari luar ke dalam supaya celah dalam kena dasarnya; yang meleset pakai titik terdekat
        P0, P = P, P + N * .004
        luput = f(P, True).d < 0
        for k in range(5):
            P = P - N * np.clip(f(P, k > 1).d, -.002, .006)[:, None]
        d = f(P, True).d
        luput |= (np.abs(d) > 4e-4) | (((P - P0) * N).sum(1) < -.0135)
        if luput.any():
            Q, M = P0[luput], N[luput]
            for _ in range(2):
                d[luput] = f(Q, True).d
                Q = Q - M * np.clip(d[luput], -.004, .004)[:, None]
            P[luput] = Q
        h = usang(bahan_titik(f, P), P)
        n = h['n']
        dot = (n * N).sum(1)
        # sisi dalam kelim dan sejenisnya: pakai normal polos dan warna gelap
        dalam = (dot < .10) | (np.abs(d) > .0035)
        n = np.where(dalam[:, None], N, n)
        gelap = (dot < .10) & (np.abs(d) > .0035)
        h['warna'][gelap] = (.06, .062, .067)
        h['pijar'][dalam] = 0
        g = Ng[t]
        gn = (g * N).sum(1)
        gn = np.where(np.abs(gn) < .2, .2, gn)[:, None]
        Tt, Bb = gu[t] - g * (gu[t] * N).sum(1, keepdims=True) / gn, -(gv[t] - g * (gv[t] * N).sum(1, keepdims=True) / gn)
        pj = np.sqrt(np.maximum((Tt * Tt).sum(1), (Bb * Bb).sum(1)))[:, None]
        Tt, Bb = Tt / pj, Bb / pj
        a11, a12, a22 = (Tt * Tt).sum(1), (Tt * Bb).sum(1), (Bb * Bb).sum(1)
        r1, r2, z = (n * Tt).sum(1), (n * Bb).sum(1), np.maximum((n * N).sum(1), .08)
        det = np.maximum(a11 * a22 - a12 * a12, 1e-6)
        nt = np.stack([(a22 * r1 - a12 * r2) / det, (a11 * r2 - a12 * r1) / det, z], 1)
        nt /= np.linalg.norm(nt, axis=1, keepdims=True)
        keluar.append(np.column_stack([h['warna'], nt, h['kasar'], h['logam'], h['pijar']]).astype(np.float32))
    x = X // (UK * ss) // ss * UK + X % (UK * ss) // ss
    u, inv = np.unique(x, return_inverse=True)
    data = np.vstack(keluar)
    n = np.bincount(inv)
    return u, np.stack([np.bincount(inv, data[:, i]) for i in range(11)], 1) / n[:, None]


def rongga_bagian(b):
    """gelap di celah, dari jarak ke benda sekitar di sepanjang normal"""
    nama = b['nama'].rstrip('LR')
    tetangga = [fungsi(q) for q in TETANGGA[nama]]
    U2 = UK // 2
    T, X, W = texel(b['uv'], b['F'].astype(np.int64), U2)
    ao = np.ones(len(T))
    for k in range(0, len(T), 150000):
        t, w = T[k:k + 150000], W[k:k + 150000]
        P = np.einsum('ij,ijk->ik', w, b['V'][b['F'][t]])
        N = np.einsum('ij,ijk->ik', w, b['n'][b['F'][t]])
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        tutup = 0
        for h, bbt in ((.008, .30), (.020, .32), (.042, .30)):
            d = np.min([g(P + N * h, False).d for g in tetangga], 0)
            tutup = tutup + bbt * np.clip(1 - d / h, 0, 1.15)
        ao[k:k + 150000] = np.clip(1 - tutup, .12, 1)
    return X, ao


def rembes(G, isi, jarak=10):
    """lebarkan tepi pulau supaya mip dan filter tidak bocor, sisanya warna rata-rata"""
    d, (i, j) = distance_transform_edt(~isi, return_indices=True)
    out = G[i, j]
    out[d > jarak] = G[isi].mean(0)
    return out


def srgb(x):
    x = np.clip(x, 0, 1)
    return np.where(x < .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)


def tekstur(B, ss):
    t0 = time.time()
    G, isi = np.zeros((UK * UK, 11), np.float32), np.zeros(UK * UK, bool)
    A, isa = np.ones(UK * UK // 4, np.float32), np.zeros(UK * UK // 4, bool)
    urut = sorted(B, key=lambda b: -len(b['F']))
    # spawn, bukan fork: numba sudah terlanjur pakai banyak benang di proses induk
    with get_context('spawn').Pool(2) as kolam:
        for u, g in kolam.imap_unordered(panggang_bagian, [(b, ss) for b in urut]):
            G[u], isi[u] = g, True
        print(f'warna dan normal {time.time() - t0:.0f} dtk', flush=True)
        for x, a in kolam.imap_unordered(rongga_bagian, urut):
            A[x], isa[x] = a, True
    print(f'rongga {time.time() - t0:.0f} dtk', flush=True)
    G, isi, A, isa = G.reshape(UK, UK, 11), isi.reshape(UK, UK), A.reshape(UK // 2, UK // 2, 1), isa.reshape(UK // 2, UK // 2)
    G = rembes(G, isi)
    A = rembes(A, isa)
    np.savez_compressed(DIR + '/tmp/peta.npz', G=G.astype(np.float16), A=A.astype(np.float16), isi=isi)


def simpan_gambar(q_warna=90, q_normal=93, q_orm=86, q_pijar=88):
    """peta float -> WebP. orm dan pijar cukup setengah ukuran"""
    d = np.load(DIR + '/tmp/peta.npz')
    G, A = d['G'].astype(np.float32), d['A'].astype(np.float32)
    kecil = lambda g: g.reshape(UK // 2, 2, UK // 2, 2, -1).mean((1, 3))
    n = G[..., 3:6]
    n = n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-6)
    orm = np.concatenate([A, kecil(G[..., 6:8])], -1)
    besar = 0
    for nama, g, q in (('warna', G[..., :3], q_warna), ('normal', n * .5 + .5, q_normal), ('orm', orm, q_orm), ('pijar', srgb(kecil(G[..., 8:11])), q_pijar)):
        im = Image.fromarray((np.clip(g, 0, 1) * 255 + .5).astype(np.uint8))
        im.save(f'{DIR}/tmp/{nama}.webp', quality=q, method=6)
        u = os.path.getsize(f'{DIR}/tmp/{nama}.webp')
        besar += u
        print(f'{nama}.webp {im.size[0]} px, {u / 1024:.0f} KB')
    print(f'tekstur total {besar / 1024:.0f} KB')


def siapkan():
    B = pickle.load(open(DIR + '/tmp/jaring.pkl', 'rb'))
    visor = [b for b in B if b['tubuh'] == 'visor']
    asli = [pecah(b) for b in B if b['tubuh'] != 'visor' and 'dari' not in b]
    for b in asli:
        a = luas_uv(b['uv'], b['F'])
        balik = min((a > 0).sum(), (a < 0).sum())
        if balik:
            print(f"  {b['nama']}: {balik} segitiga uv terbalik dari {len(a)}")
    asli = kemas(asli)
    for b in asli:
        b['n'] = normal_titik(b)
    for t in ('badan', 'helm'):
        samakan([b for b in asli if b['tubuh'] == t])
    semua = list(asli)
    import rakit
    for b in B:
        if 'dari' in b:
            a = next(q for q in asli if q['nama'] == b['dari'])
            c = rakit.cermin(a)
            c['n8'] = a['n8'] * np.array([-1, 1, 1], np.int8)
            semua.append(c)
    for b in visor:
        b['asal'] = np.arange(len(b['V']))
        b['n'] = normal_titik(b)
        samakan([b])
        b['uv'] = None
        semua.append(b)
    pickle.dump([{k: v for k, v in b.items() if k != 'asal'} for b in semua], open(DIR + '/tmp/model.pkl', 'wb'))
    return asli


if __name__ == '__main__':
    ss = int(sys.argv[1]) if len(sys.argv) > 1 else 2
    B = siapkan()
    tekstur(B, ss)
    simpan_gambar()
