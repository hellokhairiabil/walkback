"""Perlengkapan kaku: pelindung pundak, siku, bracer, lutut, kantong paha, sabuk, sepatu, sarung tangan."""
import numpy as np
from alat import *
from susun import NAMA, Susun
from lunak import LENGAN, RL, u_lengan, _ls, _ld
from dada import elips_tegak, dpn

# ---------- pelindung pundak ----------
PUNDAK_S = tumpul([(-.062, 1.62), (.03, 1.60), (.060, 1.55), (.056, 1.478), (.043, 1.448), (.031, 1.428), (.014, 1.404), (-.026, 1.3715), (-.108, 1.3735),
                   (-.136, 1.402), (-.150, 1.432), (-.158, 1.465), (-.168, 1.50), (-.158, 1.60)], .006, 4)
PUNDAK_D = tumpul([(.190, 1.64), (.1885, 1.53), (.192, 1.492), (.200, 1.468), (.2165, 1.4535), (.236, 1.443), (.26, 1.415), (.295, 1.36), (.36, 1.33), (.36, 1.64)], .006, 4)
HURUF_A = np.array([(0, 0), (8.2, 0), (12.6, 7.4), (28.2, 7.4), (32.6, 0), (41.5, 0), (26.2, 30), (15.4, 30)]) * 1e-3
LUBANG_A = np.array([(16.0, 13.2), (25.0, 13.2), (20.6, 21.4)]) * 1e-3
HURUF_7 = np.array([(0, 30), (32, 30), (32, 24.2), (14.8, 0), (5.6, 0), (21.4, 23.4), (0, 23.4)]) * 1e-3


def pundak(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    dx, dy, dz = (x - .205) / .1085, np.maximum(y - 1.452, 0) / .1165, (z + .057) / .1025
    # dari depan landai seperti di lembar (pangkat 1.55), dari samping bulat penuh (2.35)
    rho = ((np.abs(dx) ** 1.55 + dy ** 1.55) ** (2.35 / 1.55) + np.abs(dz) ** 2.35) ** (1 / 2.35)
    luar = (rho - 1) * .1035 - .05 * np.maximum(1.45 - y, 0)
    tepi = np.maximum(poli(z, y, PUNDAK_S, .06), poli(x, y, PUNDAK_D, .06))
    s.tambah(iris(luar, tepi, .0030), 'putih')
    s.gali(luar + .0085, 'abu_tua')
    if rinci:
        kiri = s.x > 0
        t = np.where(kiri, -z, z)  # arah baca dari luar
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat & (luar > -.004), p, 1), **k)
        samping = x > .235
        # bibir dalam yang lebih tebal
        bibir = x - np.interp(y, [1.44, 1.50, 1.56, 1.58], [.2175, .2225, .2345, .240])
        s.lapis(np.where(luar > -.004, bibir, 1), .0016, None, .0012)
        # lengkung atas dan panel bawah
        lem(garis(z, y, lengkung([(-.128, 1.515), (-.105, 1.5385), (-.060, 1.5475), (-.018, 1.5385), (.012, 1.515)])), samping | (y > 1.53), lebar=.0006, dalam=.0009, gelap=.5)
        pan = np.maximum(poli(z, y, tumpul([(-.112, 1.4660), (-.104, 1.4715), (-.026, 1.4700), (-.018, 1.4640), (-.030, 1.3920), (-.036, 1.3860), (-.100, 1.3870), (-.106, 1.3920)], .004)), .25 - x)
        s.lapis(np.where(samping, pan, 1), .0012, 'putih2', .0010)
        lem(np.abs(pan), samping, lebar=.0006, dalam=.0008, gelap=.5)
        lem(garis(z, y, [(-.112, 1.4640), (-.1185, 1.500), (-.110, 1.525)]), samping, lebar=.0005, dalam=.0006, gelap=.35)
        # tulisan A7, terbaca benar di dua sisi
        pus = np.where(kiri, .0565, -.0565)
        a, b = (t - pus + .0385) / .94, (y - 1.4810) / .94
        huruf = np.minimum(np.maximum(poli(a, b, HURUF_A), -poli(a, b, LUBANG_A)), poli(a - .0455, b, HURUF_7))
        s.cat(np.where(samping & (luar > -.004), 1 - halus(-.0004, .0004, huruf), 0), warna=(.17, .175, .19), kasar=.5)
        # tulisan mini, celah, baut
        s.cat(np.where(samping, (1 - halus(-.0003, .0003, kotak(t - pus, y - 1.4530, z * 0, .0150, .0022, 1, 0))) * (derau(t * 620, y * 330, 0, 15) > .5) * .55, 0), 'abu')
        lem(garis(z, y, [(-.080, 1.4060), (-.040, 1.4055)]), samping, lebar=.0004, dalam=.0004, gelap=.35)
        s.lapis(np.where(samping, kotak(z + .0610, y - 1.3950, x * 0, .0085, .0018, 1, .0008), 1), -.0022, 'karet', .0006)
        s.lapis(np.where(samping, garis(z, y, [(-.146, 1.4890), (-.1425, 1.4960)]) - .0016, 1), -.0020, 'karet', .0006)
        for bz, by in ((.0220, 1.4335), (.0065, 1.4120), (-.1330, 1.4180), (-.1430, 1.4420)):
            q = np.hypot(z - bz, (y - by) * 1.0)
            s.baut(np.where(samping, q, 1), .0026)
        for sisi in (1, -1):
            s.baut(np.where((sisi * (z + .057) > 0), np.hypot(x - .2230, y - 1.4695), 1), .0030, 'karet')
            s.lapis(np.where((sisi * (z + .057) > .03), garis(x, y, [(.2495, 1.4470), (.2570, 1.4355)]) - .0017, 1), -.0018, 'karet', .0006)
    return s


# ---------- siku, bracer, layar lengan ----------
def siku(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    q = [(x - .3135) / .0405, (y - 1.1935) / .0575, (z + .1130) / .0370]
    datar = (np.abs(q[0]) ** 2.7 + np.abs(q[1]) ** 2.7) ** (1 / 2.7)
    k0 = np.hypot(datar, q[2])
    f = (k0 - 1) * .039
    s.tambah(iris(f, z + .1085 + .25 * (x - .3135), .002), 'krem')
    if rinci:
        muka = z < -.112
        s.alur(np.where(muka, np.abs(datar - .80) * .042, 1), .0005, .0005, .30)
    return s


_BR = _ls([(-.106, 1.176), (-.094, 1.1935), (-.055, 1.2010), (-.022, 1.1930)]) + _ld([(.349, 1.199), (.3430, 1.186), (.3385, 1.165), (.3400, 1.135), (.3380, 1.115), (.3370, 1.060), (.3355, .984)]) + \
      [(60, .9795), (100, .9700), (140, .9620)] + _ls([(-.0475, .985), (-.064, 1.020), (-.088, 1.070), (-.106, 1.120)])
BRACER = tumpul(u_lengan(_BR), .006, 4)
BANTAL = tumpul(u_lengan(_ls([(-.073, 1.150), (-.066, 1.168), (-.048, 1.1765), (-.030, 1.170), (-.020, 1.150), (-.010, 1.100), (.000, 1.062), (-.010, 1.047), (-.028, 1.050), (-.044, 1.070), (-.058, 1.105)])), .006, 4)


def bracer(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    d = LENGAN.jarak(x, y, z)
    a = LENGAN.sudut(x, y, z)
    a = np.where(a < -100, a + 360, a)
    u = np.radians(a) * RL
    q = poli(u, y, BRACER, .05)
    s.tambah(iris(d - .0085, q, .0035), 'putih')
    s.gali(d + .003, 'karet')
    # layar di lengan kiri: rumah kotak menonjol, kaca cekung
    ul, kiri = np.radians(66) * RL, s.x > 0
    m = kotak(u - ul, y - 1.0580, z * 0, .0200, .0300, 1, .0055)
    s.tambah(np.where(kiri, iris(iris(d - .0150, m, .0030), -(d + .002)), 1), 'putih2')
    s.gali(np.where(kiri, iris(kotak(u - ul, y - 1.0600, z * 0, .0145, .0215, 1, .003), .0128 - d), 1), 'layar', .0010)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        atas = d > .004
        bt = poli(u, y, BANTAL, .04)
        tutup = np.where(kiri, m, 1)
        s.lapis(np.where(atas, np.maximum(bt, -tutup), 1), .0024, None, .0018)
        lem(np.abs(bt - .0075), atas & (tutup > .001) & (y > 1.045), lebar=.0006, dalam=.0008, gelap=.45)
        lem(np.abs(q + .0060), atas & (tutup > .001), lebar=.0005, dalam=.0006, gelap=.4)
        lem(np.abs(y - 1.0220 - .10 * (u - ul)), atas & (np.abs(u - ul) < .030) & (tutup > .001) & (q < -.006), lebar=.0006, dalam=.0008, gelap=.5)
        lem(np.abs(y - .9935 - .10 * (u - ul)), atas & (tutup > .001) & (q < -.003), lebar=.0006, dalam=.0008, gelap=.5)
        s.cat(np.where(atas & ~kiri, 1 - halus(.0008, .0014, garis(u, y, [(ul + .012, 1.0665), (ul + .024, 1.0615)])), 0), 'abu_tua')
        s.lapis(np.where(~kiri & atas, kotak(u - ul - .018, y - 1.0075, z * 0, .0075, .0035, 1, .001), 1), -.0016, 'abu_tua', .0006)
        # isi layar: angka dan grafik
        kc = kiri & (np.abs(d - .0128) < .0022)
        lx, ly = u - ul, y - 1.0600
        dl = 1 - halus(-.0006, .0006, kotak(lx, ly, z * 0, .0140, .0210, 1, .003))
        s.cat(np.where(kc, dl, 0), warna=(.06, .20, .25), kasar=.13, logam=0, pijar=(.045, .19, .25))
        cahaya = dict(warna=(.6, .95, 1), kasar=.13, logam=0, pijar=(.34, .80, .95))
        for k in range(4):
            s.cat(np.where(kc & (np.abs(lx) < .0110), (1 - halus(.0005, .0010, np.abs(ly - .0155 + k * .0034))) * (derau(lx * 560, k * 4.7, 0, 41) > .46), 0), **cahaya)
        s.cat(np.where(kc & (np.abs(lx) < .0110), 1 - halus(.0004, .0009, np.abs(ly + .0010 - .0032 * np.sin(lx * 900) * np.exp(-(lx / .007) ** 2))), 0), **cahaya)
        for k in range(6):
            t = .0018 + .0075 * derau(k * 3.1, .5, 0, 43)
            s.cat(np.where(kc, 1 - halus(-.0002, .0003, kotak(lx + .0098 - k * .0039, ly + .0168 - t / 2, z * 0, .0012, t / 2, 1, 0)), 0), **cahaya)
        # tombol di bawah layar dan pinggir rumah
        for k in (-.0095, 0, .0095):
            s.lapis(np.where(kiri & atas, kotak(lx - k, y - 1.0318, z * 0, .0032, .0017, 1, .0008), 1), .0009, 'abu_tua', .0006)
        s.cat(np.where(kiri & atas, 1 - halus(.0008, .0014, np.hypot(lx - .0168, y - 1.0318)), 0), warna=(1, .55, .2), pijar=(.8, .35, .08))
        lem(np.abs(m + .0032), kiri & (d > .0135), lebar=.0005, dalam=.0006, gelap=.45)
        lem(np.abs(m - .0006), kiri & atas & (d < .0100), lebar=.0008, dalam=.0008, gelap=.6)
        for by, ba in ((1.186, 88), (.9830, 105), (1.128, 38)):
            s.baut(np.where(atas, np.hypot(u - np.radians(ba) * RL, y - by), 1), .0022)
    return s


# ---------- bantalan lutut ----------
LUTUT = tumpul(dpn([(.208, .6065), (.146, .6065), (.1335, .586), (.1225, .556), (.1215, .521), (.1345, .486), (.1500, .4615), (.1600, .4535), (.1995, .4555), (.2115, .476), (.2225, .521), (.2225, .557), (.2130, .5905)], .09), .003, 3)


def lutut(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    zf = np.interp(y, [.440, .462, .478, .500, .526, .552, .580, .602, .618], [.050, .0575, .0645, .0770, .0890, .0975, .1020, .1015, .0965])
    tepi = poli(x, y, LUTUT, .05)
    f = iris((z - zf) * .92, (z - zf + 1.15 * (x - .1985)) / 1.52, .003)
    f = iris(f, (z - zf + .95 * (.1555 - x)) / 1.38, .003)
    f = iris(iris(f, tepi, .0035), .018 - z)
    s.tambah(iris(iris(f + .0085, tepi - .0045, .002), .018 - z), 'abu_tua')
    s.tambah(f, 'putih2')
    # sisipan karet di bawahnya
    b = kotak(x - .1755, y - .4555, z - .043, .0235, .0125, .0165, .004)
    s.tambah(b, 'karet')
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        mk = np.abs(f) < .004
        lem(np.abs(y - .5985 - .03 * np.cos((x - .176) * 30) + .03), mk & (tepi < .001), lebar=.0008, dalam=.0011, gelap=.5)
        lem(garis(x, y, [(.166, .5800), (.186, .5780)]), mk, lebar=.0008, dalam=.0010, gelap=.7)
        lem(garis(x, y, [(.1535, .4785), (.1990, .4785)]), mk, lebar=.0006, dalam=.0008, gelap=.5)
        lem(np.abs(tepi + .0045), mk & (z > .045), lebar=.0005, dalam=.0005, gelap=.3)
        for bx, by in ((.1300, .5600), (.2130, .5650), (.1585, .4720)):
            s.baut(np.where(mk, np.hypot(x - bx, y - by), 1), .0021)
    return s


# ---------- kantong hitam di paha ----------
def kantong(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    a, b = y - .7935, z + .0110
    sil = np.maximum(np.maximum(np.abs(b) - .0555, np.abs(a) - .1005), (np.abs(b) + np.abs(a) - .1395) * .7071)
    s.tambah(iris(iris(sil, .200 - x, 0), iris(x - .2385, (x - .2385 + 1.1 * (np.abs(b) - .046)) / 1.49, .002), .004), 'hitam')
    # dua sel tegak dan penutup atas
    for c in (-.0265, .0265):
        s.tambah(kotak(x - .230, a + .036, b - c, .0140, .0500, .0215, .006), 'karet', .002)
    s.tambah(kotak(x - .230, a - .0520, b, .0165, .0360, .0470, .006), 'karet', .002)
    s.tambah(kotak(x - .230, a - .0105, b, .0190, .0130, .0165, .004), 'abu_tua', .001)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        mk = x > .236
        for c in (-.0265, .0265):
            lem(np.abs(kotak(a + .036, b - c, x * 0, .0435, .0155, 1, .004)), mk & (a < 0), lebar=.0006, dalam=.0007, gelap=.4)
        lem(np.abs(kotak(a - .0520, b, x * 0, .0305, .0410, 1, .005)), mk & (a > .015), lebar=.0006, dalam=.0007, gelap=.4)
        s.lapis(np.where(mk, kotak(a - .0105, b, x * 0, .0055, .0095, 1, .001), 1), -.0020, 'hitam', .0006)
        for k in (.066, .074, .082):
            lem(np.abs(a - k), mk & (np.abs(b) < .030), lebar=.0008, dalam=.0011, gelap=.4)
        s.cat(np.where(mk, (1 - halus(-.0003, .0004, kotak(a - .0405, b, x * 0, .0030, .0125, 1, .001))) * .8, 0), 'abu')
        s.d = s.d - .00012 * (derau(y * 900, z * 900, 0, 2) - .5)
    return s


# ---------- sabuk ----------
CARABINER = tumpul([(-.0095, .031), (.0105, .031), (.0145, .010), (.0120, -.027), (.0030, -.0345), (-.0075, -.0315), (-.0120, -.020)], .008, 5)


def sabuk(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    ring = elips_tegak(x, z, .1735, -.1370, .1335, 2.35)
    phi = np.degrees(np.arctan2(x, z))
    w = np.radians(phi) * .160
    W = lambda t: np.radians(t) * .160
    band = np.abs(y - 1.0790) - .0255
    dalam = -(ring + .026)
    ktk = lambda c, a, b, t, r=.003, yy=1.0790: iris(iris(ring - t, kotak(w - W(c), y - yy, z * 0, a, b, 1, .003), r), dalam)
    s.tambah(iris(iris(ring - .0045, band, .002), dalam), 'tali')
    # gesper depan
    s.tambah(ktk(0, .0355, .0295, .0125, .004), 'karet')
    s.tambah(ktk(16.2, .0065, .0275, .0100), 'hitam')
    # klip samping depan, kotak samping, kantong kecil di belakang samping
    s.tambah(ktk(52, .0175, .0305, .0150, .004), 'karet')
    s.tambah(ktk(80, .0235, .0330, .0170, .005), 'karet')
    for c, t in ((106, .0230), (125, .0230), (143, .0210)):
        s.tambah(ktk(c, .0215, .0335, t, .005, 1.0755), 'tali')
    # bantalan punggung
    s.tambah(ktk(180, .0530, .0300, .0110, .005), 'karet')
    # karabiner di pinggul kiri
    t = np.radians(93)
    p = np.array([np.sin(t), 0, np.cos(t)])
    q = np.array([np.cos(t), 0, -np.sin(t)])
    R = P - (np.array([.0, 1.0140, .0]) + p * .2065)
    a, n = R @ q, R @ p
    b = R[:, 1] + 0 * n
    n = n + .10 * b
    s.tambah(np.hypot(np.abs(poli(a, b, CARABINER, .05)), n) - .0032, 'logam')
    s.tambah(kotak(a - .0005, b - .0390, n, .0075, .0120, .0032, .0015), 'tali')
    s.tambah(np.hypot(np.hypot(a - .0132, np.maximum(np.abs(b + .004) - .012, 0)), n) - .0044, 'logam_tua')
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        dpn_ = lambda c, a, b, yy=1.0790: kotak(w - W(c), y - yy, z * 0, a, b, 1, .002)
        # anyaman tali: dua jahitan tepi dan lekuk tiap segmen
        polos = np.abs(ring - .0045) < .0012
        lem(np.abs(np.abs(y - 1.0790) - .0215), polos, lebar=.0005, dalam=.0006, gelap=.4)
        for c in (23, 30, 37.5, 66, 92, 158):
            lem(np.abs(w - W(c)), polos, lebar=.0011, dalam=.0014, gelap=.6)
        # gesper
        dg = (z > 0) & (ring > .009)
        lem(np.abs(dpn_(0, .0265, .0225)), dg, lebar=.0009, dalam=.0012, gelap=.6)
        s.lapis(np.where(dg, dpn_(0, .0235, .0195), 1), .0010, 'abu_tua', .0008)
        lem(np.abs(np.abs(y - 1.0790) - .0060), dg & (x < .010), lebar=.0006, gelap=.5)
        s.lapis(np.where(ring > .007, dpn_(16.2, .0028, .0215), 1), -.0030, 'karet', .0006)
        # aksen perunggu di klip
        kl = ring > .0118
        k1 = dpn_(52, .0175, .0305)
        lem(np.abs(k1 + .0050), kl & (k1 < 0), lebar=.0008, dalam=.0011, gelap=.6)
        s.lapis(np.where(kl & (k1 < 0), dpn_(52, .0095, .0125), 1), .0012, 'logam_tua', .0008)
        for sy in (-1, 1):
            s.cat(np.where(kl & (k1 < 0), (1 - halus(-.0004, .0005, dpn_(52, .0110, .0022, 1.0790 + sy * .0215))) * .85, 0), warna=(.60, .36, .20), kasar=.45, logam=.6)
        k2 = dpn_(80, .0235, .0330)
        lem(np.abs(k2 + .0055), (ring > .0140) & (k2 < 0), lebar=.0008, dalam=.0010, gelap=.55)
        s.cat(np.where((ring > .0140) & (k2 < 0), (1 - halus(-.0004, .0005, dpn_(80, .0030, .0110))) * .85, 0), warna=(.60, .36, .20), kasar=.45, logam=.6)
        # kantong: tutup, lidah, label
        for c in (106, 125, 143):
            k = dpn_(c, .0215, .0335, 1.0755)
            m = (k < .001) & (ring > .0165)
            tut = garis(w - W(c), y, [(-.03, 1.0690), (-.012, 1.0690), (-.007, 1.0620), (.007, 1.0620), (.012, 1.0690), (.03, 1.0690)])
            lem(tut, m, lebar=.0009, dalam=.0014, gelap=.65)
            lem(np.abs(k + .0045), m, lebar=.0004, dalam=.0005, gelap=.35)
            s.lapis(np.where(m, dpn_(c, .0055, .0095, 1.0640), 1), .0014, 'karet', .0008)
            s.cat(np.where(m, 1 - halus(-.0003, .0004, dpn_(c, .0058, .0016, 1.0900)), 0), 'abu')
        pb = dpn_(180, .0530, .0300)
        m = (ring > .0085) & (phi > 150)
        lem(np.abs(pb + .0060), m, lebar=.0006, dalam=.0008, gelap=.45)
        for c in (-.028, .028):
            lem(np.abs(w - W(180) - c), m & (np.abs(y - 1.0790) < .024), lebar=.0008, dalam=.0010, gelap=.5)
        lem(np.abs(x - .024), m & (np.abs(y - 1.0790) < .024), lebar=.0008, dalam=.0010, gelap=.5)
        s.d = s.d - .00016 * (derau(phi * 16, y * 900, 0, 2) - .5) * (s.m == NAMA.index('tali'))
    return s


# ---------- sepatu ----------
PUTAR_KAKI = np.radians(9)
TELAPAK = lengkung([(-.081, 0), (-.0745, .027), (-.056, .0435), (-.020, .0475), (.035, .0455), (.095, .0515), (.145, .0590), (.190, .0590), (.225, .0450), (.2455, .0200), (.2505, -.008),
                    (.2430, -.034), (.2150, -.0520), (.170, -.0560), (.110, -.0500), (.050, -.0415), (-.010, -.0430), (-.055, -.0430), (-.0740, -.0270), (-.081, 0)], 5)[:-1]


def ke_kaki(x, y, z):
    """koordinat sepatu: maju, keluar"""
    c, si = np.cos(PUTAR_KAKI), np.sin(PUTAR_KAKI)
    dx, dz = x - .1865, z + .0800
    return dz * c + dx * si, dx * c - dz * si


def sepatu(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    l, w = ke_kaki(x, y, z)
    tap = poli(l, w, TELAPAK, .08)
    atas = np.interp(l, [-.09, -.075, -.02, .045, .075, .100, .125, .155, .185, .215, .232, .243, .252], [.118, .128, .146, .1525, .1500, .1385, .1205, .1010, .0870, .0780, .0695, .0570, .0400])
    r = np.interp(l, [-.08, 0, .10, .18, .25], [.026, .020, .030, .034, .024])
    miring = tap + .0045 + np.where(l > .02, .115, .10) * np.maximum(y - .035, 0)
    kulit = iris(iris(miring, (y - atas) * .88, r), .012 - y)
    s.tambah(kulit, 'putih')
    # batang gelap di dalam gaiter, bergerigi
    bt = elips_tegak(x - .1865, z, .0500, -.1400, -.0190, 2.3)
    gerigi = .0016 * np.cos((y - .10) * 2 * np.pi / .0125) * halus(.10, .11, y)
    s.tambah(iris(bt - gerigi, np.maximum(y - .215, .06 - y), .002), 'karet')
    # sol karet tebal dengan bumper depan dan tumit
    sa = np.interp(l, [-.085, -.05, .0, .040, .085, .11, .17, .200, .222, .238, .252], [.0400, .0385, .0365, .0330, .0190, .0165, .0165, .0215, .0320, .0420, .0450])
    lengk = .0075 * halus(.020, .036, l) * halus(.088, .070, l)
    s.tambah(iris(iris(tap - .0025, y - sa, .003), lengk - y, .002), 'karet')
    tumit = iris(iris(miring - .0032, y - np.interp(l, [-.09, -.06, -.03, .0, .03], [.0985, .0935, .0720, .0480, .0300]), .003), .02 - y)
    s.tambah(tumit, 'abu_tua')
    # tali penutup di punggung kaki
    tl = poli(l, np.abs(w + .002), tumpul([(.052, -.1), (.052, .034), (.066, .047), (.112, .052), (.122, .034), (.126, -.1)], .004), .04)
    s.tambah(iris(kulit - .0042, tl, .0025), 'putih')
    # putaran bulat di mata kaki luar
    rd = np.hypot(l - .0420, y - .0980)
    s.tambah(iris(iris(rd - .0205, w - .0530, .003), .02 - w), 'putih2')
    s.tambah(iris(iris(np.abs(rd - .0152) - .0024, w - .0552, .0012), .02 - w), 'logam')
    s.gali(iris(rd - .0128, .0515 - w), 'hitam', .0008)
    s.tambah(iris(iris(rd - .0075, w - .0535, .002), .02 - w), 'logam_tua')
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        kl = np.abs(kulit) < .003
        # ujung kaki, jahitan samping
        lem(np.abs(l - .1700 - .30 * np.maximum(.060 - y, 0) + .10 * np.abs(w)), kl & (y > .016), lebar=.0008, dalam=.0011, gelap=.5)
        lem(np.abs(l - .1755 - .30 * np.maximum(.060 - y, 0) + .10 * np.abs(w)), kl & (y > .016), lebar=.0004, dalam=.0004, gelap=.3)
        lem(garis(l, y, [(-.060, .1100), (-.020, .0830), (.020, .0560), (.055, .0360)]), kl, lebar=.0007, dalam=.0010, gelap=.45)
        lem(garis(l, y, [(.040, .1220), (.075, .0850), (.105, .0700)]), kl & (tl > .002), lebar=.0006, dalam=.0008, gelap=.4)
        lem(garis(l, y, [(.128, .0980), (.112, .0600), (.108, .0220)]), kl & (tl > .002), lebar=.0006, dalam=.0008, gelap=.4)
        s.lapis(np.where(kl, kotak(l - .1020, y - .0300, z * 0, .0065, .0125, 1, .001), 1), -.0010, 'abu_tua', .0007)
        # sisipan gelap di depan tali
        s.lapis(np.where(kulit < .004, np.maximum(np.abs(l - .1375) - .0095, np.abs(w + .002) - .0300) , 1), -.0020, 'karet', .0010)
        lem(np.abs(np.abs(l - .1375) - .0035), (np.abs(w + .002) < .028) & kl, lebar=.0007, dalam=.0009, gelap=.4)
        # jahitan tali
        lem(np.abs(tl + .0042), tl < 0, lebar=.0004, dalam=.0004, gelap=.35)
        for lb, wb in ((.0660, .0290), (.1100, .0300)):
            s.baut(np.where((tl < 0) & (y > .06), np.hypot(l - lb, np.abs(w + .002) - wb), 1), .0026)
        # lampu di tepi tumit: garis biru muda di kedua sisi
        q = garis(l, y, [(.0340, .0395), (.0900, .0245)])
        s.lapis(np.where(np.abs(w) > .02, q - .0042, 1), .0020, 'hitam', .0010)
        s.cat(np.where(np.abs(w) > .02, 1 - halus(.0018, .0026, q), 0), warna=(.75, .97, 1), kasar=.2, logam=0, pijar=(.55, .95, 1.0))
        # tapak sol: coakan di tepi bawah dan garis tengah
        kel = np.arctan2(w * 2.2, l - .085) * .115
        lem(np.abs(((kel / .0135) % 1) - .5) * .0135, (y < .0105) & (tap > -.004), lebar=.0024, dalam=.0030, gelap=.5)
        lem(np.abs(y - .0135), tap > -.004, lebar=.0009, dalam=.0012, gelap=.45)
        lem(np.abs(y - .0270), (tap > -.004) & (l < .02), lebar=.0008, dalam=.0010, gelap=.4)
        lem(np.abs(((l / .021) % 1) - .5) * .021, (y < .0025) & (tap < -.006), lebar=.0040, dalam=.0025, gelap=.5)
        # tumit: tarikan kecil dan garis
        lem(np.abs(y - .0640), (l < -.02) & (np.abs(tumit) < .003), lebar=.0008, dalam=.0010, gelap=.4)
        s.lapis(np.where((l < -.05) & (y > .09), kotak(w, y - .1100, z * 0, .0150, .0050, 1, .002), 1), .0022, 'karet', .0010)
        for k in range(3):
            lem(np.abs(y - .1440 - k * .0125), (np.abs(bt) < .004) & (z > -.05), lebar=.0010, dalam=.0012, gelap=.3)
    return s


# ---------- sarung tangan ----------
PERGELANGAN = np.array([.3285, .9620, .0060])
_D = np.array([.205, -.9405, .235])
_D /= np.linalg.norm(_D)
_B = np.array([.95, .25, -.16])
_B -= _D * (_B @ _D)
_B /= np.linalg.norm(_B)
_S = np.cross(_B, _D)
_S *= np.sign(_S[2])
JARI = dict(telunjuk=(.0315, .0920, (.044, .027, .023), .0112, (16, 26, 20), 5), tengah=(.0108, .0950, (.048, .031, .024), .0115, (20, 31, 22), 1), manis=(-.0102, .0905, (.045, .029, .023), .0111, (24, 35, 24), -3),
            kelingking=(-.0300, .0810, (.036, .022, .021), .0100, (28, 38, 26), -8))


def _titik(d, si, b):
    return PERGELANGAN + _D * d + _S * si + _B * b


def ruas_jari(nama):
    """titik sendi satu jari, dari pangkal ke ujung"""
    si, d0, pj, r, tk, bk = JARI[nama]
    p = [_titik(d0, si, .0025)]
    sudut = 0
    kes = _S * np.sin(np.radians(bk)) + _D * np.cos(np.radians(bk))
    for L, t in zip(pj, tk):
        sudut += np.radians(t)
        p.append(p[-1] + L * (kes * np.cos(sudut) - _B * np.sin(sudut)))
    return np.array(p), r


JEMPOL = np.array([_titik(.020, .022, -.006), _titik(.052, .043, -.0155), _titik(.083, .0545, -.027), _titik(.1085, .0555, -.0390)])


def sarung(P, rinci=True):
    s = Susun(np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1), rinci)
    Q = s.P - PERGELANGAN
    d, si, b = Q @ _D, Q @ _S, Q @ _B
    # telapak: beberapa kapsul dilebur
    tp = None
    for nm, (sb, d0, _, r, _, _) in JARI.items():
        c, _ = kapsul(s.P, _titik(.012, sb * .72, 0), _titik(d0, sb, .0005), .0190, .0150)
        tp = c if tp is None else gab(tp, c, .014)
    tenar, _ = kapsul(s.P, JEMPOL[0], JEMPOL[1], .0180, .0155)
    tp = gab(tp, tenar, .016)
    pangkal, _ = kapsul(s.P, _titik(-.030, 0, 0), _titik(.018, 0, 0), .0320, .0290)
    pangkal = np.maximum(pangkal, np.abs(b) - .0265)
    tp = gab(tp, pangkal, .014)
    s.tambah(tp, 'karet')
    jari = []
    for nm in JARI:
        p, r = ruas_jari(nm)
        g = None
        for k in range(3):
            c, t = kapsul(s.P, p[k], p[k + 1], r * (1.02 - .06 * k), r * (.97 - .07 * k))
            c = c - .0009 * np.exp(-((t - .5) / .30) ** 2)
            g = c if g is None else gab(g, c, .0030)
        jari.append((nm, p, r, g))
        s.tambah(g, 'karet', .0035)
    g = None
    for k in range(1, 3):
        c, t = kapsul(s.P, JEMPOL[k], JEMPOL[k + 1], .0142 - .0012 * k, .0132 - .0014 * k)
        g = c if g is None else gab(g, c, .003)
    s.tambah(g, 'karet', .008)
    # pelat putih punggung tangan dengan tepi bergerigi di buku jari
    dk = np.interp(si, [-.040, -.030, -.0102, .0108, .0315, .042], [.079, .0855, .0955, .1000, .0965, .092])
    pel = np.maximum(np.maximum(d - dk, .0065 - d), np.maximum(si - np.interp(d, [0, .03, .06, .1], [.0265, .0350, .0430, .0455]), -si - np.interp(d, [0, .03, .06, .1], [.0290, .0350, .0415, .0425])))
    s.tambah(iris(iris(tp - .0034, pel, .0025), -b - .0005), 'putih')
    for nm, p, r, g in jari:
        # tudung buku jari
        c = p[0] + _B * .0040 - _D * .004
        q = s.P - c
        e = np.sqrt((q @ _S / .0098) ** 2 + (q @ _D / .0150) ** 2 + (q @ _B / .0130) ** 2)
        s.tambah((e - 1) * .0105, 'putih', .0012)
        # pelat kecil di punggung tiap ruas
        for k in range(3):
            u = p[k + 1] - p[k]
            L = np.linalg.norm(u)
            u /= L
            nb_ = _B - u * (_B @ u)
            nb_ /= np.linalg.norm(nb_)
            sm = np.cross(u, nb_)
            q = s.P - p[k]
            t, h, m = q @ u, q @ nb_, q @ sm
            a0, a1 = ((.40, .90), (.16, .86), (.18, 1.02))[k]
            kt = np.maximum(np.maximum(a0 * L - t, t - a1 * L), np.abs(m) - r * .72)
            s.tambah(iris(iris(g - .0021, kt, .0014), -h), 'abu' if k < 2 else 'putih2')
    # manset
    s.tambah(iris(np.maximum(pangkal - .0035, np.abs(d + .004) - .0062), -d - .014, .001), 'abu_tua', .001)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        pg = (b > .002) & (np.abs(tp - .0034) < .0022) & (pel < .001)
        # ukiran U dan sisipan gelap di punggung tangan
        lem(garis(d, si, lengkung([(.012, .020), (.030, .0215), (.0425, .0165), (.0455, .0), (.0425, -.0165), (.030, -.0215), (.012, -.021)], 6)), pg, lebar=.0007, dalam=.0011, gelap=.5)
        q = kotak(d - .0265, si, b * 0, .0085, .0125, 1, .003)
        s.lapis(np.where(pg, q, 1), -.0020, 'abu_tua', .0009)
        lem(np.abs(np.abs(d - .0265) - .0030), pg & (q < -.001), lebar=.0005, gelap=.35)
        lem(garis(d, si, lengkung([(.066, .040), (.0635, .020), (.0650, .0), (.0610, -.020), (.0550, -.036)], 6)), pg, lebar=.0006, dalam=.0010, gelap=.45)
        for sb in (-.0200, .0, .0210):
            lem(garis(d, si, [(.0665, sb), (.0860, sb * 1.03)]), pg, lebar=.0006, dalam=.0010, gelap=.45)
        # LED biru mungil di ruas tengah dan ujung jari
        for nm, p, r, g in jari:
            for k, t in ((1, .52), (2, .62)):
                u = p[k + 1] - p[k]
                L = np.linalg.norm(u)
                u /= L
                nb_ = _B - u * (_B @ u)
                nb_ /= np.linalg.norm(nb_)
                q = s.P - p[k] - u * L * t
                kt = kotak(q @ u, q @ np.cross(u, nb_), b * 0, .0016 if k == 1 else .0028, .0042 if k == 1 else .0024, 1, .0010)
                s.cat(np.where(q @ nb_ > 0, 1 - halus(.0008, .0016, kt), 0), 'hitam')
                s.cat(np.where(q @ nb_ > 0, 1 - halus(-.0004, .0004, kt), 0), warna=(.75, .95, 1), kasar=.2, logam=0, pijar=(.45, .82, 1.0))
        # lipatan telapak
        tlp = b < -.004
        for a0, a1 in (((.030, .036), (.052, -.034)), ((.052, .030), (.070, -.030)), ((.020, .010), (.066, .030))):
            lem(garis(d, si, [a0, a1]), tlp, lebar=.0012, dalam=.0014, gelap=.35)
        s.d = s.d - .00010 * (derau(d * 800, si * 800, b * 800, 2) - .5)
    return s
