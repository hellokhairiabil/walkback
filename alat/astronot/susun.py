"""Susun: penumpuk bentuk. Menyimpan jarak, bahan terdekat, dan hiasan warnanya sekaligus."""
import numpy as np
from alat import halus, iris, gabr, kabut

# nama bahan -> (warna sRGB, kasar, logam)
BAHAN = dict(
    putih=((.835, .835, .825), .46, 0), putih2=((.755, .757, .755), .50, 0), kainabu=((.52, .525, .535), .66, 0), abu_muda=((.585, .59, .60), .50, 0), abu=((.56, .565, .575), .48, 0),
    abu_tua=((.30, .305, .32), .52, 0), kainputih=((.795, .795, .785), .62, 0), kain=((.205, .210, .224), .56, 0),
    karet=((.125, .128, .136), .56, 0), hitam=((.055, .056, .06), .42, 0), logam=((.60, .61, .63), .34, 1),
    logam_tua=((.27, .275, .29), .40, 1), kaca=((.035, .037, .042), .10, 0), krem=((.66, .565, .475), .60, 0),
    oranye=((.80, .43, .16), .50, 0), layar=((.02, .07, .09), .16, 0), tali=((.150, .152, .160), .74, 0))
NAMA = list(BAHAN)
_W = np.array([BAHAN[n][0] for n in NAMA])
_K = np.array([BAHAN[n][1] for n in NAMA])
_L = np.array([BAHAN[n][2] for n in NAMA], float)


class Susun:
    def __init__(s, P, rinci=True):
        s.P, s.rinci = P, rinci
        s.x, s.y, s.z = P.T
        s.d = np.full(len(P), 1e3)
        s.m = np.zeros(len(P), int)
        s.hias = []

    def tambah(s, d, bahan, r=0.0):
        """tempelkan bentuk baru"""
        s.m = np.where(d < s.d, NAMA.index(bahan), s.m)
        s.d = gabr(s.d, d, r) if r else np.minimum(s.d, d)

    def gali(s, d, bahan, r=0.0):
        """lubangi. dinding lubang memakai bahan ini"""
        s.m = np.where(-d > s.d, NAMA.index(bahan), s.m)
        s.d = iris(s.d, -d, r)

    def lapis(s, d2, tebal, bahan=None, tepi=0.0015):
        """tebalkan permukaan di daerah d2 < 0, tebal negatif berarti cekung"""
        s.d = s.d - tebal * (1 - halus(-tepi, tepi, d2))
        if bahan:
            s.m = np.where(d2 < 0, NAMA.index(bahan), s.m)

    def alur(s, d2, lebar=0.0007, dalam=0.0011, gelap=0.75):
        """garis ukir tipis, cuma untuk panggangan tekstur"""
        if s.rinci:
            lebar = lebar * 1.3 + .0002  # jangan lebih tipis dari satu texel
            k = 1 - halus(lebar * 0.4, lebar * 1.7, d2)
            s.d = s.d + dalam * k
            s.hias.append(('gelap', gelap * np.maximum(k, .17 * np.exp(-np.abs(d2) / .0055))))

    def cat(s, topeng, bahan=None, warna=None, kasar=None, logam=None, pijar=None):
        """timpa warna di topeng (0..1)"""
        if s.rinci:
            if bahan:
                warna, kasar, logam = BAHAN[bahan]
            s.hias.append(('cat', topeng, warna, kasar, logam, pijar))

    def baut(s, d_pusat, r=0.0028, bahan='abu_tua'):
        """kepala baut kecil: lekuk melingkar"""
        if s.rinci:
            s.d = s.d + 0.0009 * (1 - halus(r * 0.8, r * 1.25, d_pusat)) - 0.0006 * (1 - halus(r * 0.45, r * 0.6, d_pusat))
            s.cat(1 - halus(r * 0.85, r * 1.1, d_pusat), bahan)


def bahan_titik(fungsi, P, e=5e-4):
    """nilai lengkap di titik permukaan: normal halus, warna, kasar, logam, pijar, rongga"""
    s = fungsi(P, True)
    nil = np.empty((6, len(P)))
    for a in range(3):
        d = np.zeros(3)
        d[a] = e
        nil[2 * a], nil[2 * a + 1] = fungsi(P + d, True).d, fungsi(P - d, True).d
    n = np.stack([nil[0] - nil[1], nil[2] - nil[3], nil[4] - nil[5]], 1)
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    # kelengkungan: positif di tepi cembung, negatif di celah
    leng = (nil.sum(0) - 6 * s.d) / e ** 2
    warna, kasar, logam = _W[s.m].copy(), _K[s.m].copy(), _L[s.m].copy()
    pijar = np.zeros((len(P), 3))
    rongga = 1 - 0.5 * halus(60, 900, -leng)
    for h in s.hias:
        if h[0] == 'gelap':
            rongga = rongga * (1 - h[1])
            continue
        _, t, w, k, l, p = h
        if w is not None:
            warna += (np.asarray(w) - warna) * t[:, None]
        if k is not None:
            kasar += (k - kasar) * t
        if l is not None:
            logam += (l - logam) * t
        if p is not None:
            pijar += np.asarray(p) * t[:, None]
        else:
            pijar *= (1 - t)[:, None]
    return dict(n=n, warna=warna, kasar=kasar, logam=logam, pijar=pijar, rongga=rongga, leng=leng, m=s.m)


def usang(b, P, benih=0):
    """bekas pakai tipis: noda samar, lecet di tepi, celah menggelap"""
    x, y, z = P.T
    w, k = b['warna'], b['kasar']
    putih = halus(.45, .7, w.mean(1)) * (b['logam'] < .5) * (b['pijar'].sum(1) < .05)
    awan = kabut(x * 9, y * 9, z * 9, benih, 4) - .5
    bintik = kabut(x * 60, y * 60, z * 60, benih + 3, 3)
    w = w * (1 + .07 * awan)[:, None]
    tepi = halus(180, 700, b['leng']) * halus(.52, .66, bintik)
    w = w + (np.array([.42, .42, .43]) - w) * (tepi * putih * .55)[:, None]
    # goresan halus, cuma muncul di beberapa tempat
    gores = halus(.74, .84, kabut(x * 210 + y * 90, y * 42, z * 210, benih + 9, 2)) * halus(.60, .78, kabut(x * 8, y * 8, z * 8, benih + 5, 2))
    w = w * (1 - .15 * gores * putih)[:, None]
    w = w * (.30 + .70 * b['rongga'])[:, None]
    b['warna'], b['kasar'] = np.clip(w, 0, 1), np.clip(k + .10 * awan + .05 * (bintik - .5), .05, 1)
    b['ao'] = b['rongga']
    return b
