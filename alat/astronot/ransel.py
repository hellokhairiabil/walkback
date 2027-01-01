"""Ransel penunjang hidup. Kaku, nempel ke tulang dada."""
import numpy as np
from alat import *
from susun import Susun
from dada import smp


def blk(P, z=-.30):
    """titik di gambar belakang -> meter sebenarnya"""
    s = (5 + z) / 5
    return [(x * s, 1.1 + (y - 1.1) * s) for x, y in P]


CANGKANG = tumpul(blk([(.112, 1.588), (.138, 1.590), (.156, 1.574), (.168, 1.545), (.168, 1.47), (.164, 1.423), (.168, 1.405), (.168, 1.36), (.163, 1.30), (.152, 1.25),
                       (.134, 1.207), (.119, 1.193), (.104, 1.197), (.089, 1.235), (.079, 1.275), (.067, 1.30), (.064, 1.45), (.067, 1.53), (.088, 1.568)]), .004, 3)
SISI = tumpul(smp([(-.283, 1.556), (-.298, 1.53), (-.3065, 1.45), (-.305, 1.38), (-.298, 1.32), (-.290, 1.28), (-.25, 1.236), (-.21, 1.212), (-.165, 1.208), (-.155, 1.255),
                   (-.190, 1.33), (-.200, 1.40), (-.200, 1.47), (-.190, 1.52), (-.165, 1.56), (-.150, 1.60), (-.20, 1.605), (-.25, 1.577)], .15), .004, 3)
TUDUNG_S = tumpul(smp([(-.294, 1.570), (-.288, 1.601), (-.25, 1.657), (-.234, 1.678), (-.205, 1.674), (-.18, 1.667), (-.162, 1.638), (-.140, 1.61), (-.140, 1.54), (-.25, 1.53)], .06), .005, 3)
TUDUNG_B = tumpul(blk([(-.3, 1.692), (.074, 1.692), (.090, 1.682), (.102, 1.655), (.114, 1.63), (.124, 1.598), (.108, 1.567), (.088, 1.546), (.066, 1.602), (.054, 1.6085), (-.3, 1.6085)], -.26), .004, 3)


def segi8(x, y, a, b, c):
    """segi delapan setengah lebar a, setengah tinggi b, sudut dipotong c"""
    return np.maximum(np.maximum(np.abs(x) - a, np.abs(y) - b), (np.abs(x) + np.abs(y) - a - b + c) * .7071)


def ransel(P, rinci=True):
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    # inti gelap: bantalan punggung dan lantai tulang belakang
    s.tambah(kotak(x, y - 1.375, z + .165, .140, .175, .055, .02), 'karet')
    s.tambah(kotak(x, y - 1.375, z + .20, .070, .195, .060, .006), 'hitam')
    s.tambah(iris(kotak(x, y - 1.200, z + .195, .074, .050, .062, .010), (-(z + .19) - .055 + (1.225 - y) * .25) , .006), 'abu_tua')
    # cangkang samping: punggung bukit, talang besar ke sisi, talang kecil ke dalam
    zb = np.interp(y, [1.18, 1.215, 1.275, 1.32, 1.38, 1.45, 1.53, 1.556], [-.20, -.243, -.281, -.289, -.2955, -.297, -.289, -.272])
    c = poli(x, y, CANGKANG, .06)
    kul = iris(c, poli(z, y, SISI, .08), .003)
    kul = iris(kul, .793 * (x - .112) - .609 * (z - zb), .003)
    kul = iris(kul, -.88 * (x - .0745) - .475 * (z - zb), .002)
    s.tambah(kul, 'putih')
    # tudung atas sekaligus gagang
    tb = poli(x, y, TUDUNG_B, .08)
    zt = np.interp(y, [1.50, 1.565, 1.585, 1.64, 1.661], [-.27, -.289, -.284, -.2465, -.231])
    tud = iris(iris(tb, poli(z, y, TUDUNG_S, .08), .004), .77 * (x - .066 - .10 * np.maximum(y - 1.57, 0)) - .638 * (z - zt), .003)
    s.tambah(tud, 'putih')
    s.gali(kotak(x, y - 1.6475, z + .238, .0465, .0042, .020, .001), 'karet', .001)
    # bingkai lubang tulang belakang
    ling = np.maximum(np.maximum(x - np.interp(y, [1.19, 1.30, 1.51, 1.553, 1.60], [.062, .0605, .0605, .043, .036]), y - 1.5745), 1.185 - y)
    s.tambah(iris(iris(np.abs(ling) - .0045, z + .19, 0), -z - .2755, .002), 'karet')
    # tiga layar bersusun dan modul elektronik
    s.tambah(iris(segi8(x, y - 1.5085, .0455, .0355, .020), -z - .2660, .0025), 'hitam')
    s.tambah(iris(np.abs(segi8(x, y - 1.5085, .0395, .0295, .017)) - .0016, -z - .2690, .001), 'logam_tua')
    s.tambah(iris(segi8(x, y - 1.4320, .0400, .0270, .015), -z - .2660, .0025), 'hitam')
    s.tambah(iris(np.abs(segi8(x, y - 1.4320, .0345, .0215, .012)) - .0014, -z - .2685, .001), 'logam_tua')
    s.tambah(iris(kotak(x, y - 1.3665, z * 0, .0400, .0320, 1, .003), -z - .2650, .0015), 'hitam')
    s.tambah(kotak(x, y - 1.5085, z + .26, .0250, .0160, .0105, .003), 'layar')
    s.tambah(kotak(x, y - 1.4320, z + .26, .0170, .0090, .0100, .002), 'layar')
    s.tambah(kotak(x, y - 1.3165, z + .255, .0290, .0150, .0190, .003), 'abu_tua')
    s.gali(iris(kotak(x, y - 1.3185, z * 0, .0225, .0098, 1, .0015), .2715 + z), 'layar', .0006)
    # klem putih melengkung
    s.tambah(iris(iris(np.hypot((y - 1.270) / 1.35, z + .262) - .0265, x - .0345, .003), np.abs(y - 1.270) - .032, .003), 'putih2')
    s.tambah(kotak(x - .0375, y - 1.276, z + .262, .0035, .030, .021, .002), 'abu_tua')
    # moncong gas kecil: dua di bawah, dua di samping bawah
    Q = np.stack([x, y, z], 1)
    for a, b, r in (((.105, 1.215, -.232), (.110, 1.183, -.243), .0145), ((.142, 1.262, -.212), (.165, 1.247, -.223), .0155)):
        a, b = np.array(a), np.array(b)
        u = (b - a) / np.linalg.norm(b - a)
        t = (Q - a) @ u
        rr = np.linalg.norm(Q - a - t[:, None] * u, axis=1)
        pj = np.linalg.norm(b - a)
        s.tambah(iris(rr - r * 1.12, np.abs(t - pj * .45) - pj * .16, .002), 'putih2')
        s.tambah(iris(rr - r * np.interp(t / pj, [0, .6, 1], [.86, .86, 1.0]), np.maximum(t - pj, -t - .012), .0015), 'logam_tua')
        s.gali(iris(rr - r * .70, pj - .012 - t), 'karet', .0008)
    s.d = iris(s.d, z + .108)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        punggung = (np.abs(z - zb) < .016) & (x < .1165) & (x > .060) & (c < .004)
        # panel cekung dan celah panjang di punggung bukit
        s.lapis(np.where(punggung, kotak(x - .0935, y - 1.4790, z * 0, .0150, .034, 1, .007), 1), -.0032, 'abu_muda', .001)
        s.lapis(np.where(punggung, kotak(x - .0935, y - 1.3560, z * 0, .0150, .0775, 1, .007), 1), -.0032, 'abu_muda', .001)
        s.lapis(np.where(punggung, kotak(x - .0935, y - 1.3560, z * 0, .0062, .064, 1, .006), 1), -.0060, 'karet', .001)
        s.lapis(np.where(punggung, kotak(x - .0935, y - 1.3560, z * 0, .0026, .058, 1, .002), 1), .0022, 'abu_tua', .0008)
        s.lapis(np.where(punggung & (s.x > 0), kotak(x - .0935, y - 1.4755, z * 0, .0036, .0105, 1, .002), 1), -.0040, 'karet', .0008)
        ring = np.abs(np.hypot(x - .0935, y - 1.4735) - .0070) - .0009
        s.cat(np.where(punggung & (s.x < 0), 1 - halus(-.0003, .0005, np.minimum(ring, kotak(x - .0935, y - 1.4735, z * 0, .0022, .0045, 1, .001))), 0), 'abu_tua')
        s.cat(np.where(punggung, (1 - halus(-.0003, .0003, kotak(x - .0935, y - 1.4960, z * 0, .0085, .0011, 1, 0))) * (derau(s.x * 900, 0, 0, 3) > .4) * .8, 0), 'abu_tua')
        for by in (1.2690, 1.5205):
            s.baut(np.where(punggung, np.hypot(x - .0935, y - by), 1), .0030)
        lem(np.abs(y - 1.2590), punggung, dalam=.0008)
        # ujung bawah cangkang lebih gelap
        s.cat(np.where((np.abs(kul) < .004) & (x < .1135), 1 - halus(1.2575, 1.2590, y), 0), 'abu_tua')
        # sisi luar: garis kontur, pegangan gelap, tanda
        luar = x > .1185
        S2 = lambda p: smp(p, .15)
        lem(np.abs(poli(z, y, tumpul(S2([(-.270, 1.535), (-.288, 1.50), (-.290, 1.40), (-.277, 1.31), (-.245, 1.262), (-.215, 1.262), (-.222, 1.33), (-.232, 1.40), (-.240, 1.41), (-.247, 1.49), (-.238, 1.53)]), .006), .05)), luar, lebar=.0006, dalam=.0009)
        s.lapis(np.where(luar, kotak(z + .2125, y - 1.4370, z * 0, .0150, .0230, 1, .007), 1), -.0070, 'karet', .001)
        s.lapis(np.where(luar, kotak(z + .2095, y - 1.4370, z * 0, .0055, .0155, 1, .004), 1), .0045, 'abu_tua', .001)
        for (z0, y0), (z1, y1), w in ((S2([(-.198, 1.300), (-.201, 1.285)]) + [.0028]), (S2([(-.203, 1.281), (-.213, 1.262)]) + [.0040]), (S2([(-.215, 1.257), (-.228, 1.236)]) + [.0032])):
            q = garis(z, y, [(z0, y0), (z1, y1)])
            s.lapis(np.where(luar, q - w, 1), -.0022, 'karet', .0006)
        for bz, by in S2([(-.219, 1.313), (-.276, 1.285), (-.216, 1.538), (-.245, 1.335), (-.262, 1.548)]):
            s.baut(np.where(x > .10, np.hypot(z - bz, y - by), 1), .0036)
        s.cat(np.where(luar, 1 - halus(.0010, .0018, garis(z, y, S2([(-.237, 1.580), (-.241, 1.562)]))), 0), 'karet')
        s.cat(np.where(luar, (1 - halus(-.0003, .0003, kotak(z + .262, y - 1.4555, z * 0, .010, .0020, 1, 0))) * (derau(z * 800, y * 500, 0, 9) > .5) * .75, 0), 'abu_tua')
        # tudung: garis ukir, tanda oranye, baut
        bt = (np.abs(tud) < .004) & (z < -.21) & (np.abs(z - zt) < .013)
        lem(garis(x, y, blk([(.063, 1.672), (.050, 1.6515), (.030, 1.6505), (.026, 1.6525), (-.02, 1.6525)], -.26)), bt, lebar=.0008)
        s.cat(np.where(bt, 1 - halus(.0009, .0015, garis(x, y, blk([(0, 1.6530), (.022, 1.6530)], -.26))), 0), 'abu_tua')
        kasar_o = halus(.30, .55, kabut(s.x * 160, y * 160, 0, 6, 3))
        for q in (kotak(x - .0530, y - 1.6225, z * 0, .0095, .0055, 1, .002), iris(x - .010, np.abs(y - 1.5800) - .0045)):
            s.cat(np.where(bt, (1 - halus(-.0005, .0005, q)) * kasar_o * .9, 0), warna=(.90, .55, .27), kasar=.5)
        s.cat(np.where((np.abs(tud) < .004) & (np.abs(z - zt - .006) < .009), 1 - halus(.0011, .0019, garis(x, y, blk([(.1015, 1.659), (.1065, 1.640)], -.24))), 0), warna=(.70, .33, .16), kasar=.5)
        pinggir = (np.abs(tud) < .004) & (x > .084)
        s.baut(np.where(pinggir, np.hypot(z + .2085, y - 1.6240), 1), .0062, 'abu_tua')
        # layar: cahaya biru muda
        for yy, a, b, k in ((1.5085, .0225, .0135, 1.0), (1.4320, .0148, .0070, 1.0)):
            q = kotak(x, y - yy, z * 0, a, b, 1, .003)
            m = (z < -.262)
            isi = 1 - halus(-.0012, .0006, q)
            s.cat(np.where(m, isi, 0), warna=(.80, .95, 1), kasar=.2, logam=0, pijar=(.62 * k, .92 * k, 1.0 * k))
            pend = np.exp(-np.maximum(q, 0) / .007) * (q > 0)
            s.cat(np.where((z < -.25) & (x < .06), pend * .55, 0), pijar=(.03, .12, .17))
        for k in range(3):
            s.cat(np.where((z < -.262) & (np.abs(x) < .018), (1 - halus(.0004, .0009, np.abs(y - 1.5135 + k * .005))) * (derau(s.x * 500, k * 3.1, 0, 12) > .5) * .35, 0), warna=(.3, .7, .85))
        kecil = (np.abs(z + .2715) < .0025) & (kotak(x, y - 1.3185, z * 0, .0225, .0098, 1, .0015) < .0005)
        s.cat(np.where(kecil, 1, 0), warna=(.10, .24, .27), kasar=.15, logam=0, pijar=(.07, .22, .26))
        for k in range(4):
            s.cat(np.where(kecil & (x < .019), (1 - halus(.0005, .0010, np.abs(y - 1.3245 + k * .004))) * (derau(s.x * 420, k * 5.3, 0, 21) > .42), 0), warna=(.5, .9, 1), kasar=.15, logam=0, pijar=(.30, .72, .82))
        # komponen elektronik: balok acak kecil dan lampu merah, hijau, kuning
        pcb = (z < -.255) & (x < .0385) & (np.abs(y - 1.3665) < .030)
        gx, gy = np.floor(s.x / .0075), np.floor(y / .0066)
        acak = derau(gx * 1.7 + .5, gy * 1.3 + .5, 0, 31)
        ux, uy = np.abs(s.x / .0075 - gx - .5), np.abs(y / .0066 - gy - .5)
        blok = np.maximum(ux, uy) - .40
        s.lapis(np.where(pcb & (acak > .38), blok * .007, 1), .0024 * acak, None, .0006)
        s.cat(np.where(pcb & (blok < 0) & (acak > .55), .55, 0), 'abu_tua')
        s.cat(np.where(pcb & (blok < 0) & (acak > .66), .5, 0), 'logam_tua')
        for lx, ly, w in ((-.011, 1.3780, (1, .16, .10)), (.004, 1.3780, (1, .16, .10)), (.0185, 1.3715, (.25, 1, .40)), (-.0225, 1.3655, (.25, 1, .40)), (-.004, 1.3585, (1, .16, .10)), (.0125, 1.3525, (1, .62, .15)), (-.0165, 1.3485, (1, .62, .15))):
            q = 1 - halus(.0013, .0021, np.hypot(s.x - lx, y - ly))
            s.cat(np.where(z < -.255, q, 0), warna=w, kasar=.3, logam=0, pijar=np.array(w) * .85)
        for yy in (1.4695, 1.3990):
            lem(np.abs(np.abs((s.x / .0085) % 1 - .5) - .25) * .0085, (z < -.25) & (np.abs(y - yy) < .0045) & (x < .040), lebar=.0008)
        # klem dan kotak bawah
        lem(np.abs(y - 1.2855), (z < -.262) & (x < .034), lebar=.0008)
        lem(np.abs(y - 1.2560), (z < -.262) & (x < .034), lebar=.0008)
        s.cat(np.where((z < -.27) & (np.abs(y - 1.2925) < .0016) & (x < .024), (derau(s.x * 800, 3, 0, 2) > .45) * .7, 0), 'abu_tua')
        bwh = (y < 1.232) & (x < .066) & (z < -.22)
        s.lapis(np.where(bwh, kotak(x, y - 1.2020, z * 0, .0340, .0110, 1, .003), 1), -.0030, 'karet', .0008)
        lem(np.abs(((y - 1.194) / .0055) % 1 - .5) * .0055, bwh & (kotak(x, y - 1.2020, z * 0, .032, .009, 1, .002) < 0), lebar=.0011)
        lem(np.abs(kotak(x, y - 1.2020, z * 0, .048, .021, 1, .005)), bwh)
    return s
