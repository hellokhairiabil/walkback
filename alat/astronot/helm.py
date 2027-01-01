"""Helm, leher, dan kaca. Angka dibaca langsung dari lembar desain (meter di lembar), lalu dipindah ke ukuran model."""
import numpy as np
from alat import *
from susun import Susun

SKALA = 1.05


def ke_lembar(P):
    """koordinat model -> koordinat lembar. bagian atas kubah sedikit lebih tinggi biar mata pas"""
    t = P[:, 1] - 1.715
    y = 1.7425 + np.where(t < 0, t, t - 0.804 * np.maximum(t, 0) ** 2)
    return np.stack([P[:, 0] / SKALA, y, P[:, 2] / SKALA], 1)


_Y = [1.52, 1.58, 1.60, 1.612, 1.627, 1.645, 1.66, 1.70, 1.755]
_AX = [.066, .088, .100, .1080, .1160, .1220, .1255, .1315, .1335]
_BF = [.085, .121, .1425, .1465, .146, .149, .152, .158, .160]


def bola(x, y, z, bb, tebal=0.0, h=.145):
    """badan helm: elips di atas, makin sempit ke dagu. bb = tebal ke belakang"""
    ax, bf = np.interp(y, _Y, _AX) + tebal, np.interp(y, _Y, _BF) + tebal
    b = np.where(z > 0, bf, bb + tebal)
    dy = np.maximum(y - 1.755, 0)
    k0 = np.sqrt((x / ax) ** 2 + (z / b) ** 2 + (dy / (h + tebal)) ** 2)
    k1 = np.sqrt((x / ax ** 2) ** 2 + (z / b ** 2) ** 2 + (dy / (h + tebal) ** 2) ** 2)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


# garis-garis dilihat dari samping: (z, y)
BUKA = tumpul([(.25, 1.852), (.121, 1.8495), (.104, 1.858), (.085, 1.860), (.06, 1.849), (.04, 1.829), (.026, 1.806), (.0245, 1.795),
               (.031, 1.780), (.034, 1.765), (.033, 1.747), (.026, 1.729), (.0265, 1.717), (.04, 1.70), (.065, 1.681), (.085, 1.660),
               (.10, 1.640), (.114, 1.628), (.130, 1.6265), (.25, 1.6265)], .006)
RAHANG = tumpul([(-.052, 1.715), (-.02, 1.702), (-.003, 1.689), (.008, 1.668), (.018, 1.648), (.04, 1.633), (.08, 1.611), (.105, 1.597),
                 (.120, 1.578), (.20, 1.56), (.25, 1.75), (.0, 1.80), (-.06, 1.78)], .006)
KUBAH = tumpul([(-.30, 1.70), (-.17, 1.880), (-.129, 1.853), (-.045, 1.789), (-.02, 1.74), (.3, 1.60), (.3, 2.1), (-.3, 2.1)][1:], .003)
PITA = tumpul([(-.20, 1.773), (-.145, 1.774), (-.10, 1.758), (-.05, 1.735), (-.045, 1.715), (-.060, 1.704), (-.066, 1.690), (-.069, 1.676),
               (-.135, 1.711), (-.150, 1.724), (-.20, 1.735)], .004)
PIPI = tumpul([(-.066, 1.700), (-.060, 1.712), (-.045, 1.710), (-.02, 1.699), (-.005, 1.688), (.006, 1.667), (.014, 1.648), (.0, 1.647),
               (-.066, 1.676)], .006)
TELINGA = (-.024, 1.758)


def kaca_helm(x, y, z, tebal=0.0):
    """kaca bulat besar"""
    a, b, c = .1245 + tebal, .168 + tebal, .1685 + tebal
    q = np.stack([x / a, (y - 1.739) / b, (z + .0125) / c])
    k0 = np.sqrt((q ** 2).sum(0))
    k1 = np.sqrt((x / a ** 2) ** 2 + ((y - 1.739) / b ** 2) ** 2 + ((z + .0125) / c ** 2) ** 2)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def helm(P, rinci=True):
    s = Susun(ke_lembar(P), rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    buka, tz, ty = poli(z, y, BUKA, .05), z - TELINGA[0], y - TELINGA[1]
    # leher dalam dan dasar gelap
    s.tambah(iris(bola(x, y, z, .128, -.012), 1.648 - .41 * (z + .02) - y, .004), 'karet')
    # jendela belakang: kaca gelap yang masuk ke dalam
    s.tambah(iris(iris(bola(x, y, z, .147, -.0065, .1455), z - .0, .002), 1.742 - y, .002), 'kaca')
    # rahang putih dari telinga ke dagu
    s.tambah(iris(bola(x, y, z, .150, .0015), poli(z, y, RAHANG, .05), .003), 'putih')
    # kubah atas dengan bibir belakang
    s.tambah(iris(bola(x, y, z, .169), poli(z, y, KUBAH, .05), .003), 'putih')
    # pita putih belakang
    s.tambah(iris(bola(x, y, z, .154, .002), poli(z, y, PITA, .05), .003), 'putih')
    # panel pipi abu
    s.tambah(iris(bola(x, y, z, .140, -.004), poli(z, y, PIPI, .05), .002), 'abu_tua')
    # bukaan kaca, bibir bezel, dan karet
    s.gali(buka, 'putih', .002)
    s.tambah(iris(iris(bola(x, y, z, .16, .0042), np.abs(buka - .0035) - .0042, .0018), y - 1.95), 'putih')
    s.tambah(iris(kaca_helm(x, y, z, .0035), np.abs(buka + .0065) - .0085, .002), 'hitam')
    s.tambah(iris(kaca_helm(x, y, z, .0062), np.abs(buka + .0125) - .0016, .001), 'logam_tua')
    # dagu: blok depan
    dagu = iris(iris(bola(x, y, z, .15, .0045), x - .056, .002), np.maximum(1.5905 - y, y - 1.6385), .002)
    isi = -bola(x, y, z, .15, -.012)
    s.tambah(iris(iris(dagu, -(z - .05), .002), isi), 'putih')
    s.gali(iris(kotak(x, y - 1.6035, z - .15, .0295, .0085, .0105), -(z - .10), 0), 'abu_tua', .001)
    # lampu dagu
    lampu = iris(bola(x, y, z, .15, .0055), kotak(x - .083, y - 1.6215, z * 0, .0135, .0085, 1, .0075), .003)
    s.tambah(iris(iris(lampu, -(z - .05)), isi), 'layar')
    # modul telinga
    r = np.hypot(tz, ty)
    s.tambah(iris(r - .0415, np.maximum(x - .1475, .09 - x), .007), 'putih')
    s.tambah(iris(np.abs(r - .0315) - .0042, np.maximum(x - .1530, .09 - x), .0022), 'logam')
    s.gali(iris(r - .0275, .1455 - x), 'hitam', .0008)
    s.tambah(iris(np.abs(r - .0185) - .0022, np.maximum(x - .1478, .09 - x), .0008), 'logam_tua')
    s.tambah(iris(r - .0095, np.maximum(x - .1485, .09 - x), .003), 'kaca')
    # rumah LED di depan telinga
    led = kapsul(np.stack([x, y, z], 1), (.1370, 1.738, .0150), (.1370, 1.778, .0150), .0100)[0]
    s.tambah(led, 'abu')
    # panel tengah jendela belakang
    dalam = bola(x, y, z, .147, -.0065, .1455)
    trap = np.maximum(x - np.interp(y, [1.77, 1.822, 1.86], [.0215, .0225, .041]), 1.77 - y)
    s.tambah(iris(iris(dalam - .0035, trap, .0015), z + .05), 'abu')
    s.tambah(iris(iris(dalam - .0052, kotak(x, y - 1.8035, z * 0, .0165, .0155, 1, .004), .0012), z + .05), 'hitam')
    if rinci:
        depan, blk, samping = z > .02, z < -.05, x > .06
        lem = lambda p, syarat, **k: s.alur(np.where(syarat, p, 1), **k)
        # garis panel
        lem(garis(x, y, [(.066, 1.89), (.0625, 1.879), (.051, 1.853)]), depan)
        lem(garis(x, y, [(-.01, 1.8775), (.024, 1.8765)]), depan, lebar=.0005)
        lem(garis(z, y, lengkung([(-.069, 1.8625), (-.04, 1.8755), (0, 1.8805), (.035, 1.8765), (.062, 1.867)])), samping)
        lem(garis(z, y, [(-.078, 1.8735), (-.069, 1.8625)]), samping)
        lem(garis(z, y, [(-.0785, 1.8735), (-.050, 1.836), (-.043, 1.80)]), samping, dalam=.0008)
        lem(garis(z, y, [(-.04, 1.8345), (-.033, 1.8375), (-.004, 1.8365), (.001, 1.833)]), samping, lebar=.0005)
        lem(garis(x, y, [(.0605, 1.89), (.0605, 1.868), (.052, 1.8635)]), blk)
        # pita belakang: lambang kecil, tulisan mini, dan lekuk
        lem(garis(z, y, [(-.16, 1.7385), (-.14, 1.7275), (-.072, 1.692)]), samping | blk, dalam=.0008)
        tanda = np.minimum(np.abs(kotak(s.x + .0045, y - 1.7535, z * 0, .0052, .0045, 1, .001)), np.abs(kotak(s.x - .0065, y - 1.7535, z * 0, .0052, .0045, 1, .001)))
        s.cat(np.where(blk, 1 - halus(.0006, .0012, tanda), 0), 'abu_tua')
        s.cat(np.where(blk, 1 - halus(.0005, .0011, garis(s.x, y, [(.0117, 1.749), (.0117, 1.7415)])), 0), 'abu_tua')
        for px in (-.061, .066):
            s.cat(np.where(blk, 1 - halus(.0011, .0018, garis(s.x, y, [(px - .003, 1.7485), (px + .003, 1.7468)])), 0), 'abu_tua')
        lencana = np.abs(kotak(x, y - 1.8045, z * 0, .0088, .0078, 1, .003)) - .0008
        s.cat(np.where(blk, 1 - halus(0, .0008, lencana), 0), 'abu')
        s.cat(np.where(blk, 1 - halus(0, .0008, kotak(x, y - 1.8045, z * 0, .0042, .0032, 1, .0015)), 0), 'abu')
        # dagu: kisi, belahan, dan lubang sebelah lampu
        kisi = np.abs(((y - 1.5955) / .0052) % 1 - .5) * .0052
        s.alur(np.where((x < .029) & depan & (y < 1.612), kisi, 1), .0009, .0012)
        for yy in (1.6175, 1.6245, 1.6315):
            lem(garis(x, y, [(0, yy), (.031, yy)]), depan, lebar=.0008)
        lem(garis(x, y, [(.033, 1.595), (.033, 1.64)]), depan)
        lubang = kotak(x - .063, y - 1.6125, z * 0, .0052, .0075, 1, .002)
        s.lapis(np.where(depan, lubang, 1), -.003, 'karet')
        lubang = poli(z, y, tumpul([(.054, 1.664), (.066, 1.656), (.070, 1.645), (.060, 1.643), (.050, 1.652)], .003))
        s.lapis(np.where(samping, lubang, 1), -.0032, 'karet')
        lem(np.abs(poli(z, y, tumpul([(.026, 1.678), (.052, 1.668), (.078, 1.643), (.104, 1.622), (.104, 1.612), (.062, 1.633), (.032, 1.660)], .008))), samping, lebar=.0006)
        lem(garis(z, y, [(.026, 1.672), (.034, 1.6745), (.040, 1.668), (.034, 1.664), (.027, 1.667)]), samping, lebar=.0009, dalam=.0012)
        # baut dan bintik
        for bz, by in ((-.056, 1.8165), (.019, 1.8345), (.0195, 1.6855), (-.0135, 1.8265), (.003, 1.7975), (-.012, 1.8235)):
            s.baut(np.where(samping, np.hypot(z - bz, y - by), 1), .0021)
        s.baut(np.where(depan, np.hypot(x - .045, y - 1.6295), 1), .0016)
        # cahaya
        s.cat(np.where(depan, 1 - halus(-.0045, .0005, kotak(x - .083, y - 1.6215, z * 0, .0135, .0085, 1, .0075)), 0), warna=(.75, .93, 1), kasar=.2, pijar=(.62, .90, 1.0))
        for yy in (1.7475, 1.7690):
            s.cat(np.where(z > .016, 1 - halus(-.001, .0008, kotak(x - .1410, y - yy, z * 0, .0044, .0070, 1, .003)), 0), warna=(.75, .93, 1), kasar=.2, pijar=(.62, .90, 1.0))
        s.cat(np.where(x > .144, 1 - halus(.0012, .002, np.hypot(tz + .006, ty - .003)), 0), warna=(.8, .5, .2))
    s.d = s.d * 1.03
    return s


def visor(P, rinci=True):
    s = Susun(ke_lembar(P), rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    s.tambah(iris(kaca_helm(x, y, z), poli(z, y, BUKA, .05) + .009), 'kaca')
    s.d = s.d * 1.03
    return s
