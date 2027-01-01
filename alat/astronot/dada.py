"""Zirah dada, tali bahu, cincin leher. Semua kaku, nempel ke tulang dada."""
import numpy as np
from alat import *
from susun import Susun


def dpn(P, z):
    """titik di gambar depan -> meter sebenarnya, kalau bendanya di kedalaman z (kamera lembar 5 m, tinggi 1.1 m)"""
    s = (5 - z) / 5
    return [(x * s, 1.1 + (y - 1.1) * s) for x, y in P]


def smp(P, x):
    """titik di gambar samping -> meter sebenarnya, kalau bendanya sejauh x dari sumbu badan"""
    s = (5 - x) / 5
    return [(z * s, 1.1 + (y - 1.1) * s) for z, y in P]


def elips_tegak(x, z, ax, zb, zf, n):
    """penampang datar superelips, jaraknya kira-kira"""
    cz, b = (zb + zf) / 2, (zf - zb) / 2
    rho = ((np.abs(x) / ax) ** n + (np.abs(z - cz) / b) ** n) ** (1 / n)
    q = np.hypot(x, z - cz)
    return (rho - 1) * np.minimum(ax, b) * .5 + (q - q / np.maximum(rho, 1e-3)) * .5


# garis tepi pelat dada dilihat dari depan (separuh kiri astronot)
TEPI = tumpul(dpn([(-.3, 1.484), (.042, 1.484), (.055, 1.496), (.069, 1.513), (.086, 1.537), (.0985, 1.556), (.150, 1.534), (.30, 1.50), (.30, 1.36),
                   (.150, 1.355), (.105, 1.345), (.0985, 1.315), (.089, 1.3065), (.046, 1.3465), (-.3, 1.3465)], .14), .003, 3)
LIPAT_Y = np.array([1.30, 1.37, 1.402, 1.46, 1.475, 1.50, 1.53, 1.56])
LIPAT_X = np.array([.134, .134, .1345, .1195, .1195, .130, .1445, .152])
PITA_RUSUK = np.array([(30, 1.335), (37, 1.316), (45, 1.288), (56, 1.256), (70, 1.231), (90, 1.213), (107, 1.206), (125, 1.203), (165, 1.205),
                       (165, 1.305), (130, 1.293), (108, 1.290), (90, 1.295), (80, 1.312), (69, 1.341), (62.5, 1.362), (61, 1.392), (56, 1.405), (45, 1.392), (30, 1.38)])
SISI_X = np.array([.150, .150, .160, .1655, .1645, .157, .146, .1405, .146, .154, .160])
SISI_Y = np.array([1.20, 1.31, 1.345, 1.365, 1.383, 1.402, 1.44, 1.47, 1.50, 1.53, 1.56])
TALI = tumpul(smp([(.102, 1.520), (.098, 1.5385), (.08, 1.554), (.05, 1.578), (0, 1.607), (-.05, 1.624), (-.10, 1.630), (-.15, 1.624), (-.20, 1.607), (-.26, 1.575),
                   (-.26, 1.50), (-.19, 1.53), (-.165, 1.56), (-.13, 1.580), (-.09, 1.586), (-.04, 1.583), (0, 1.568), (.04, 1.537), (.062, 1.510), (.075, 1.49)], .14), .008, 3)


def bidang(x, y, z, z0, x0, y0, sx, sy):
    """setengah ruang di belakang bidang z = z0 + sx (x-x0) + sy (y-y0)"""
    return (z - z0 - sx * (x - x0) - sy * (y - y0)) / np.sqrt(1 + sx * sx + sy * sy)


def cincin(x, y, z):
    """koordinat cincin leher yang miring ke depan: (jari-jari elips, tinggi sepanjang sumbu)"""
    c, s = np.cos(.42), np.sin(.42)
    dy, dz = y - 1.583, z + .014
    v, w = dy * c + dz * s, -dy * s + dz * c
    return np.hypot(x / .1125, w / .1235), v


def kerah(P, rinci=True):
    """cincin leher logam, corong putih di bawahnya, dan sumbat gelap bergerigi (kelihatan waktu helm disembunyikan)"""
    s = Susun(P, rinci)
    rc, v = cincin(*s.P.T)
    r = (rc - 1) * .118
    s.tambah(iris(np.abs(r) - .0062, np.abs(v) - .0085, .003), 'abu')
    s.tambah(iris(np.abs(r + .0008) - .0030, np.abs(v - .0095) - .0038, .0016), 'logam')
    s.tambah(iris(iris(r - .006 - np.maximum(-v, 0) * .55, -(r + .004)), np.maximum(v + .003, -v - .045), .003), 'putih2')
    s.tambah(iris(iris(r + .004, v + .0015 + .03 * np.maximum(1 - rc, 0)), -v - .050), 'karet')
    if rinci:
        dalam = r < -.0085
        s.d = s.d - np.where(dalam, .0011 * np.cos(r * 2 * np.pi / .0085), 0)
        s.hias.append(('gelap', np.where(dalam, .40 * halus(.1, -1, np.cos(r * 2 * np.pi / .0085)), 0)))
        s.alur(np.where(r > .003, np.abs(v - .0015), 1), .0006, .0009, .5)
    return s


def sudut_rusuk(x, z):
    return np.degrees(np.arctan2(x, z))


def zirah(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    tepi = poli(x, y, TEPI, .05)
    # pelat dada: beberapa bidang miring yang bertemu di garis lipat
    dada = bidang(x, y, z, .167, .039, 1.377, -.33, -.30)
    dada = iris(dada, bidang(x, y, z, .1385, .039, 1.477, -.24, -.50), .002)
    lip = np.interp(y, LIPAT_Y, LIPAT_X)
    dada = iris(dada, (z - (.167 - .33 * (lip - .039) - .30 * (y - 1.377)) + 2.0 * (x - lip)) / 2.26, .003)
    dada = iris(dada, bidang(x, y, z, .167, .039, 1.3815 - .30 * (x - .039), -.33 + .12, .46), .003)
    dada = iris(dada, tepi, .0035)
    dada = iris(dada, np.maximum(x - np.interp(y, SISI_Y, SISI_X), .02 - z), .002)
    s.tambah(dada, 'putih')
    # kolom tengah
    kolom = iris(bidang(x, y, z, .1715, 0, 1.377, 0, -.27), bidang(x, y, z, .1715, 0, 1.3785, 0, .40), .003)
    kolom = iris(iris(kolom, x - .0385, .003), np.maximum(y - 1.4705, 1.3445 - y), .003)
    s.tambah(iris(kolom, .05 - z), 'putih')
    # pita rusuk membungkus ke belakang
    phi = sudut_rusuk(x, z)
    rusuk = elips_tegak(x, z, np.interp(y, [1.20, 1.30, 1.40], [.186, .194, .199]), -.215, np.interp(y, [1.22, 1.30, 1.40], [.147, .149, .147]), 2.5)
    pr = poli(np.radians(phi) * .165, y, PITA_RUSUK * [np.pi / 180 * .165, 1], .05)
    s.tambah(iris(iris(rusuk, pr, .003), -(rusuk + .022), 0), 'putih')
    # bantalan karet di dalam lubang lengan
    s.tambah(iris(iris(rusuk + .006, poli(np.radians(phi) * .165, y - .011, PITA_RUSUK * [np.pi / 180 * .165, 1], .05), .003), -(rusuk + .024)), 'karet')
    # tali bahu melengkung lewat pundak
    xc = np.interp(z, [-.25, -.17, -.05, .10], [.128, .138, .138, .1225])
    tp = poli(z, y, TALI, .05)
    # puncak tali miring ke luar seperti punuk di lembar desain
    miring = .80 * np.maximum(x - xc - .006, 0) + .35 * np.maximum(xc - x - .014, 0)
    tali = iris((tp + miring) * .80, np.abs(x - xc - .005) - .0345, .006)
    s.tambah(tali, 'putih', .002)
    s.tambah(iris((poli(z, y + .010, TALI, .05) + .0015 + miring) * .80, np.abs(x - xc - .005) - .0315, .004), 'karet')
    # kancing tenggorokan
    teng = iris(iris(bidang(x, y, z, .1385, 0, 1.49, -.25, -.62), x - np.interp(y, [1.47, 1.50, 1.53], [.046, .0445, .038]), .003), np.maximum(y - 1.5275, 1.468 - y), .003)
    s.tambah(iris(teng, .03 - z), 'abu')
    s.gali(iris(kotak(x, y - 1.4895, z * 0, .0285, .0085, 1, .003), .1385 - .62 * (y - 1.49) - .007 - z), 'karet', .001)
    s.tambah(iris(kotak(x, y - 1.5135, z * 0, .0255, .0058, 1, .002), bidang(x, y, z, .1410, 0, 1.49, -.1, -.62), .0015), 'putih2')
    # rumah layar dada
    muka = bidang(x, y, z, .1715, 0, 1.377, 0, -.27)
    s.tambah(iris(iris(muka - .0062, kotak(x, y - 1.4035, z * 0, .0325, .0405, 1, .005), .0028), .1 - z), 'abu_tua')
    s.gali(iris(kotak(x, y - 1.4125, z * 0, .0245, .0265, 1, .003), .0040 - muka), 'layar', .0008)
    s.gali(iris(kotak(x, y - 1.3730, z * 0, .0265, .0058, 1, .002), .0012 - muka), 'karet', .0008)
    # gagang kait di bawah layar
    kait = kapsul(np.stack([x, y, z], 1), (0, 1.3335, .1605), (.0285, 1.3335, .1575), .0068)[0]
    s.tambah(kait, 'abu')
    s.tambah(kotak(x, y - 1.3205, z - .1500, .0185, .0048, .0075, .0015), 'karet')
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        D = lambda p: dpn(p, .14)
        depan = z > .06
        # garis ukir pelat dada
        lem(garis(x, y, D([(.0405, 1.475), (.0405, 1.350)])), depan & (muka < .001))
        lem(garis(x, y, D([(.054, 1.4885), (.0715, 1.507), (.1005, 1.549)])), depan, dalam=.0006, lebar=.0005)
        lem(garis(x, y, D([(.0405, 1.3925), (.103, 1.3735)])), depan, dalam=.0004, lebar=.0004)
        lem(np.abs(poli(x, y, D([(.043, 1.467), (.060, 1.478), (.112, 1.476), (.1195, 1.457), (.1285, 1.408), (.101, 1.383), (.043, 1.400)]))), depan, lebar=.0004, dalam=.0004, gelap=.35)
        # indikator oranye kecil
        ux, uy = (x - .1005), (y - 1.4865)
        ca, sa = np.cos(.18), np.sin(.18)
        px, py = ux * ca + uy * sa, -ux * sa + uy * ca
        kot = kotak(px, py, z * 0, .0122, .0116, 1, .0035)
        s.lapis(np.where(depan, kot, 1), .0018, None, .0008)
        s.cat(np.where(depan, 1 - halus(-.0004, .0004, kot), 0), warna=(.33, .27, .22), kasar=.42, logam=.55)
        s.lapis(np.where(depan, kot + .0032, 1), -.0012, None, .0005)
        s.cat(np.where(depan, 1 - halus(-.0004, .0004, kot + .0032), 0), warna=(.62, .35, .19), kasar=.4, logam=0, pijar=(.05, .016, .004))
        ikon = np.minimum(np.abs(np.hypot(px + .0015, py - .0008) - .0034) - .0008, kotak(px - .0035, py + .0035, z * 0, .0018, .0014, 1, .0004))
        s.cat(np.where(depan, 1 - halus(-.0003, .0004, ikon), 0), warna=(.93, .72, .52), kasar=.4, pijar=(.16, .08, .03))
        # layar dada: grafik kecil
        lay = depan & (np.abs(muka - .004) < .004)
        g = np.exp(-((x / .017) ** 2 + ((y - 1.4285) / .008) ** 2))
        s.cat(np.where(lay, 1 - halus(-.0005, .0005, kotak(x, y - 1.4125, z * 0, .0235, .0255, 1, .003)), 0), warna=(.10, .20, .23), kasar=.14, logam=0, pijar=(.030, .085, .105))
        s.cat(np.where(lay, g * .9, 0), warna=(.5, .7, .8), kasar=.14, logam=0, pijar=(.30, .56, .68))
        for k, (yy, w) in enumerate(((1.4145, .0022), (1.4075, .0016), (1.3975, .0036))):
            s.cat(np.where(lay, 1 - halus(w * .6, w * 1.3, np.hypot(x, y - yy)), 0), warna=(.8, 1, 1), kasar=.14, logam=0, pijar=(.6, .9, 1))
        for k in range(5):
            s.cat(np.where(lay & (x < .019), (1 - halus(.0003, .0008, np.abs(y - 1.4030 + k * .0032))) * (derau(s.x * 900, k * 7.3, 0, 4) > .45), 0), warna=(.5, .85, .9), kasar=.14, logam=0, pijar=(.12, .30, .34))
        for yy in (1.3545, 1.3605, 1.3665):
            lem(garis(x, y, [(0, yy - .004), (.030, yy - .004)]), depan & (muka > -.03), lebar=.0008)
        # ventilasi, label, dan garis di pita rusuk. u searah pita, v melintang
        u, w = np.radians(phi) * .17, y
        du, dw = u - np.radians(49) * .17, w - 1.334
        c1, s1 = np.cos(-.80), np.sin(-.80)
        a, b = du * c1 + dw * s1, -du * s1 + dw * c1
        dipita = (np.abs(rusuk) < .006) & (pr < 0)
        for a0, b0, ha, hb, m in ((-.0215, .001, .0066, .0195, 'karet'), (.0025, .001, .0118, .0195, 'karet')):
            q = kotak(a - a0, b - b0 - .25 * (a - a0), z * 0, ha, hb, 1, .0015)
            s.lapis(np.where(dipita, q, 1), -.0042, m, .0008)
            for k in (-.33, .33):
                s.cat(np.where(dipita & (q < 0), 1 - halus(.0006, .0012, np.abs(b - b0 - k * 2 * hb * .9)), 0), 'abu_tua')
        q = kotak(a - .0300, b - .001, z * 0, .0085, .0165, 1, .0012)
        s.cat(np.where(dipita, 1 - halus(-.0003, .0003, q), 0), 'putih2')
        s.cat(np.where(dipita & (q < -.0015), (derau(a * 700, b * 420, 0, 8) > .56) * .75, 0), 'abu_tua')
        for a0, b0 in ((.0465, .012), (.0465, -.0135), (.055, -.002)):
            s.baut(np.where(dipita, np.hypot(a - a0, b - b0), 1), .0021)
        lem(garis(phi, y * 1000, [(70, 1300), (90, 1258), (108, 1250)], 40) * .0011, dipita & (phi > 72), lebar=.0005, dalam=.0007)
        lem(np.abs(phi - 101) * .0033, dipita, lebar=.0008)
        s.lapis(np.where(dipita, kotak(phi - 113, (y - 1.245) * 330, 0 * z, 6, 9, 1, 1), 1), -.0025, 'karet', .1)
        # tali bahu: gesper gelap bergerigi, garis, tulisan
        g0 = smp([(.078, 1.555), (.020, 1.597)], .14)
        t = ((z - g0[0][0]) * (g0[1][0] - g0[0][0]) + (y - g0[0][1]) * (g0[1][1] - g0[0][1])) / ((g0[1][0] - g0[0][0]) ** 2 + (g0[1][1] - g0[0][1]) ** 2)
        ges = np.maximum(np.abs(t - .5) - .5, 0) * .07 + np.where(np.abs(t - .5) < .5, -.002, 0)
        gigi = np.abs(((t * 4) % 1) - .5) * .018
        s.lapis(np.where((tp + miring > -.02) & (y > 1.45), ges, 1), -.0028, 'abu_tua', .0008)
        s.lapis(np.where((tp + miring > -.02) & (ges < 0) & (np.abs(x - xc) < .024), .0035 - gigi, 1), -.0035, 'karet', .0008)
        for zz in (-.112, -.012):
            lem(np.abs(z - zz), (tp + miring > -.01) & (y > 1.52))
        lem(np.abs(np.abs(x - xc) - .0225), (tp + miring > -.004) & (y > 1.56) & (ges > .003), lebar=.0005, dalam=.0006)
        for zz in (-.155, -.036):
            s.baut(np.where((tp + miring > -.004) & (y > 1.56), np.hypot(z - zz, x - xc - .013), 1), .0032)
        s.cat(np.where((tp + miring > -.004) & (np.abs(z + .072) < .017) & (np.abs(x - xc - .012) < .0035), (derau(z * 700, x * 500, 0, 5) > .5) * .8, 0), 'abu_tua')
        # baut pelat dada
        for bx, by in ((.1055, 1.441), (.0995, 1.3785), (.0905, 1.377), (.1105, 1.5285), (.0480, 1.4715), (.064, 1.4195)):
            s.baut(np.where(depan, np.hypot(x - bx, y - by), 1), .0021)
    return s
