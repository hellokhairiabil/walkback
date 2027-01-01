"""Perkakas dasar: fungsi jarak (SDF), penjaringan, dan penyederhanaan jaring."""
import numpy as np
import numba as nb

# ---------- campur-campur bentuk ----------

def halus(a, b, x):
    """smoothstep dari a ke b"""
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def gab(a, b, k):
    """gabung dua bentuk dengan lekuk lembut selebar k"""
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def iris(a, b, r=0.0):
    """irisan dua bentuk, sudutnya dibulatkan sejari r"""
    if np.isscalar(r) and r == 0:
        return np.maximum(a, b)
    return np.minimum(np.maximum(a, b), -r) + np.hypot(np.maximum(a + r, 0), np.maximum(b + r, 0))


def gabr(a, b, r):
    """gabung, sudut dalamnya dibulatkan sejari r"""
    return np.maximum(np.minimum(a, b), r) - np.hypot(np.maximum(r - a, 0), np.maximum(r - b, 0))


def kotak(x, y, z, a, b, c, r=0.0):
    """balok setengah-ukuran a b c, sudut bulat r"""
    dx, dy, dz = np.abs(x) - a + r, np.abs(y) - b + r, np.abs(z) - c + r
    luar = np.sqrt(np.maximum(dx, 0) ** 2 + np.maximum(dy, 0) ** 2 + np.maximum(dz, 0) ** 2)
    return luar + np.minimum(np.maximum(dx, np.maximum(dy, dz)), 0) - r


def kapsul(P, a, b, ra, rb=None):
    """kapsul dari titik a ke b, jari-jari ra ke rb. balikin (jarak, t)"""
    a, b = np.asarray(a, float), np.asarray(b, float)
    d = b - a
    t = np.clip(((P - a) @ d) / (d @ d), 0, 1)
    r = ra if rb is None else ra + (rb - ra) * t
    return np.linalg.norm(P - a - t[:, None] * d, axis=1) - r, t


@nb.njit(parallel=True, cache=True, fastmath=True)
def _poli(x, y, P):
    n = len(P)
    out = np.empty(len(x))
    for i in nb.prange(len(x)):
        px, py, d, s = x[i], y[i], 1e18, 1.0
        k = n - 1
        for j in range(n):
            ex, ey = P[k, 0] - P[j, 0], P[k, 1] - P[j, 1]
            wx, wy = px - P[j, 0], py - P[j, 1]
            e2 = ex * ex + ey * ey + 1e-30
            t = min(1.0, max(0.0, (wx * ex + wy * ey) / e2))
            bx, by = wx - ex * t, wy - ey * t
            d = min(d, bx * bx + by * by)
            c1, c2, c3 = py >= P[j, 1], py < P[k, 1], ex * wy > ey * wx
            if (c1 and c2 and c3) or (not c1 and not c2 and not c3):
                s = -s
            k = j
        out[i] = s * np.sqrt(d)
    return out


@nb.njit(parallel=True, cache=True, fastmath=True)
def _garis(x, y, P):
    out = np.empty(len(x))
    for i in nb.prange(len(x)):
        px, py, d = x[i], y[i], 1e18
        for j in range(len(P) - 1):
            ex, ey = P[j + 1, 0] - P[j, 0], P[j + 1, 1] - P[j, 1]
            wx, wy = px - P[j, 0], py - P[j, 1]
            t = min(1.0, max(0.0, (wx * ex + wy * ey) / (ex * ex + ey * ey + 1e-30)))
            bx, by = wx - ex * t, wy - ey * t
            d = min(d, bx * bx + by * by)
        out[i] = np.sqrt(d)
    return out


def _dekat(fn, x, y, P, jauh):
    """hitung cuma titik yang dekat kotak P, sisanya diisi jarak ke kotak itu"""
    P = np.asarray(P, float)
    x, y = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float))
    lo, hi = P.min(0) - jauh, P.max(0) + jauh
    out = jauh + np.hypot(np.maximum(np.maximum(lo[0] - x, x - hi[0]), 0), np.maximum(np.maximum(lo[1] - y, y - hi[1]), 0))
    m = (x > lo[0]) & (x < hi[0]) & (y > lo[1]) & (y < hi[1])
    if m.any():
        out[m] = fn(np.ascontiguousarray(x[m]), np.ascontiguousarray(y[m]), P)
    return out


def poli(x, y, P, jauh=0.03):
    """jarak bertanda ke poligon 2D, negatif di dalam"""
    return _dekat(_poli, x, y, P, jauh)


def garis(x, y, P, jauh=0.02):
    """jarak ke garis patah 2D"""
    return _dekat(_garis, x, y, P, jauh)


def tumpul(P, r, n=4):
    """tumpulkan sudut poligon dengan busur kecil sejari kira-kira r"""
    P = np.asarray(P, float)
    out = []
    for i in range(len(P)):
        a, b, c = P[i - 1], P[i], P[(i + 1) % len(P)]
        u, v = a - b, c - b
        lu, lv = np.linalg.norm(u), np.linalg.norm(v)
        s = min(r, lu * 0.45, lv * 0.45)
        p, q = b + u / lu * s, b + v / lv * s
        for t in np.linspace(0, 1, n):
            out.append((1 - t) ** 2 * p + 2 * t * (1 - t) * b + t * t * q)
    return np.array(out)


def lengkung(P, n=12):
    """garis lewat titik-titik kontrol, dihaluskan Catmull-Rom"""
    P = np.asarray(P, float)
    Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    t = np.linspace(0, 1, n, endpoint=False)[:, None]
    out = [0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)
           for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:])]
    return np.vstack(out + [P[-1:]])


# ---------- derau ----------

def _acak(i, j, k, s):
    h = (i * 374761393 + j * 668265263 + k * 1274126177 + s * 974634777) & 0xFFFFFFFF
    h = ((h ^ (h >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((h ^ (h >> 16)) & 0xFFFFFF) / 0xFFFFFF


def derau(x, y, z=0.0, s=0):
    """value noise halus, hasil 0..1"""
    x, y, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float), np.asarray(z, float))
    i, j, k = np.floor(x), np.floor(y), np.floor(z)
    u, v, w = x - i, y - j, z - k
    u, v, w = (q * q * q * (q * (q * 6 - 15) + 10) for q in (u, v, w))
    i, j, k = i.astype(np.int64), j.astype(np.int64), k.astype(np.int64)
    out = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                out = out + _acak(i + a, j + b, k + c, s) * (u if a else 1 - u) * (v if b else 1 - v) * (w if c else 1 - w)
    return out


def kabut(x, y, z=0.0, s=0, okt=4):
    """derau bertumpuk, hasil kira-kira 0..1"""
    out, a, t = 0, 1.0, 0.0
    for o in range(okt):
        out = out + a * derau(x * 2 ** o, y * 2 ** o, np.asarray(z) * 2 ** o, s + o * 7)
        t += a
        a *= 0.5
    return out / t


# ---------- dari fungsi jarak ke jaring ----------

def gradien(f, P, e=4e-4):
    """arah normal dari fungsi jarak f"""
    g = np.empty_like(P)
    for a in range(3):
        d = np.zeros(3)
        d[a] = e
        g[:, a] = f(P + d) - f(P - d)
    return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-12)


def jaring(f, lo, hi, h, longgar=1.6):
    """dual contouring: fungsi jarak f jadi jaring segitiga dengan sudut yang tetap tajam"""
    lo, hi = np.asarray(lo, float), np.asarray(hi, float)
    B = 4
    nb_ = np.maximum(np.ceil((hi - lo) / (h * B)).astype(int), 1)
    n = nb_ * B + 1
    # pilih blok yang dilewati permukaan biar hemat
    I = np.stack(np.meshgrid(*[np.arange(q) for q in nb_], indexing='ij'), -1).reshape(-1, 3)
    tengah = lo + (I + 0.5) * B * h
    ft = f(tengah)
    aktif = np.abs(ft) < longgar * B * h * 0.87
    val = np.repeat(np.repeat(np.repeat(np.where(ft < 0, -1.0, 1.0).reshape(nb_), B, 0), B, 1), B, 2)
    val = np.pad(val, ((0, 1),) * 3, mode='edge')
    perlu = np.zeros(n, bool)
    o = np.stack(np.meshgrid(*[np.arange(B + 1)] * 3, indexing='ij'), -1).reshape(-1, 3)
    J = (I[aktif][:, None] * B + o[None]).reshape(-1, 3)
    perlu[J[:, 0], J[:, 1], J[:, 2]] = True
    N = np.argwhere(perlu)
    val[perlu] = f(lo + N * h)
    val[val == 0] = 1e-9
    # titik potong di tiap rusuk kisi
    sel, titik, norm, wajah = [], [], [], []
    nc = n + 1
    for ax in range(3):
        a = val[tuple(slice(0, -1) if q == ax else slice(None) for q in range(3))]
        b = val[tuple(slice(1, None) if q == ax else slice(None) for q in range(3))]
        E = np.argwhere((a < 0) != (b < 0))
        if not len(E):
            continue
        va, vb = a[tuple(E.T)], b[tuple(E.T)]
        u = np.eye(3)[ax] * h
        p0 = lo + E * h
        t0, t1, f0, f1 = np.zeros(len(E)), np.ones(len(E)), va, vb
        for _ in range(3):
            t = np.clip(t0 + (t1 - t0) * f0 / (f0 - f1), t0 + 0.02 * (t1 - t0), t1 - 0.02 * (t1 - t0))
            ft = f(p0 + t[:, None] * u)
            m = (ft < 0) == (f0 < 0)
            t0, f0 = np.where(m, t, t0), np.where(m, ft, f0)
            t1, f1 = np.where(m, t1, t), np.where(m, f1, ft)
        t = t0 + (t1 - t0) * f0 / (f0 - f1)
        p = p0 + t[:, None] * u
        g = gradien(f, p, h * 0.12)
        q, r = (ax + 1) % 3, (ax + 2) % 3
        eq, er = np.eye(3, dtype=int)[q], np.eye(3, dtype=int)[r]
        # sel digeser +1 biar indeksnya tidak negatif
        S = np.stack([E + 1 - eq - er, E + 1 - er, E + 1, E + 1 - eq], 1)
        S = S[..., 0] * nc[1] * nc[2] + S[..., 1] * nc[2] + S[..., 2]
        S = np.where((va < 0)[:, None], S, S[:, ::-1])
        sel.append(S)
        wajah.append(S)
        titik.append(np.repeat(p[:, None], 4, 1))
        norm.append(np.repeat(g[:, None], 4, 1))
    S = np.concatenate([s.ravel() for s in sel])
    p = np.concatenate([t.reshape(-1, 3) for t in titik])
    g = np.concatenate([t.reshape(-1, 3) for t in norm])
    uniq, inv = np.unique(S, return_inverse=True)
    m = len(uniq)
    bc = lambda w: np.bincount(inv, w, m)
    cnt = bc(np.ones(len(inv)))
    pusat = np.stack([bc(p[:, i]) for i in range(3)], 1) / cnt[:, None]
    q = p - pusat[inv]
    d = (g * q).sum(1)
    A = np.empty((m, 3, 3))
    for i in range(3):
        for j in range(i, 3):
            A[:, i, j] = A[:, j, i] = bc(g[:, i] * g[:, j])
    rhs = np.stack([bc(g[:, i] * d) for i in range(3)], 1)
    A += np.eye(3) * (0.06 * cnt)[:, None, None]
    V = np.linalg.solve(A, rhs[..., None])[..., 0]
    V *= np.minimum(1, 1.1 * h / np.maximum(np.linalg.norm(V, axis=1), 1e-12))[:, None]
    V += pusat
    Q = np.searchsorted(uniq, np.concatenate(wajah))
    # belah tiap kotak lewat diagonal yang pendek
    pendek = np.linalg.norm(V[Q[:, 0]] - V[Q[:, 2]], axis=1) <= np.linalg.norm(V[Q[:, 1]] - V[Q[:, 3]], axis=1)
    F = np.where(pendek[:, None], Q[:, [0, 1, 2, 0, 2, 3]], Q[:, [1, 2, 3, 1, 3, 0]]).reshape(-1, 3)
    F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    return V, F


def rapikan(V, F):
    """buang titik yang tidak dipakai"""
    pakai, inv = np.unique(F, return_inverse=True)
    return V[pakai], inv.reshape(F.shape)


def normal_muka(V, F):
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    luas = np.linalg.norm(n, axis=1)
    return n / np.maximum(luas, 1e-15)[:, None], luas / 2
