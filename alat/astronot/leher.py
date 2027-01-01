"""Leher bergerigi antara cincin dada dan helm. Lentur: bawah ikut dada, atas ikut kepala."""
import numpy as np
from alat import *
from susun import Susun
from dada import cincin


def leher(P, rinci=True, kasar=False):
    s = Susun(P, rinci)
    x, y, z = s.P.T
    rc, v = cincin(x, y, z)
    r = (rc - 1) * .118
    gelombang = .0042 * np.cos(v * 2 * np.pi / .0125)
    s.tambah(r + .0135 + .10 * np.maximum(v - .02, 0) - (0 if kasar else gelombang), 'karet')
    if rinci:
        s.hias.append(('gelap', .45 * halus(.2, -1, np.cos(v * 2 * np.pi / .0125))))
        s.d = s.d - .00012 * (derau(np.arctan2(x, z) * 60, v * 500, 0, 3) - .5)
    return s
