"""Bagian kain: celana, badan, lengan. Bentuk dasar + panel putih + lipatan."""
import numpy as np
import numba as nb
from scipy.interpolate import LinearNDInterpolator, PchipInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates, spline_filter
from alat import *
from susun import Susun


class Tabung:
    """tabung tegak: tiap tinggi y punya pusat, setengah lebar, batas belakang dan depan"""
    def __init__(s, tabel, n=2.3):
        T = np.array(sorted(tabel), float)
        s.y = np.linspace(T[0, 0], T[-1, 0], 500)
        s.k = [PchipInterpolator(T[:, 0], T[:, i])(s.y) for i in range(1, 5)]
        s.n = n

    def irisan(s, y):
        cx, ax, zb, zf = (np.interp(y, s.y, k) for k in s.k)
        return cx, ax, (zb + zf) / 2, (zf - zb) / 2

    def jarak(s, x, y, z):
        cx, ax, cz, b = s.irisan(y)
        dx, dz = x - cx, z - cz
        rho = ((np.abs(dx) / ax) ** s.n + (np.abs(dz) / b) ** s.n) ** (1 / s.n)
        q = np.hypot(dx, dz)
        return (rho - 1) * np.minimum(ax, b) * .5 + (q - q / np.maximum(rho, 1e-3)) * .5

    def sudut(s, x, y, z):
        """0 depan, 90 luar, 180 belakang, -90 dalam"""
        cx, _, cz, _ = s.irisan(y)
        return np.degrees(np.arctan2(x - cx, z - cz))

    def titik(s, sudut, y, geser=0.0):
        """titik di permukaan tabung"""
        cx, ax, cz, b = s.irisan(y)
        a = np.radians(sudut)
        r = ((np.abs(np.sin(a)) / ax) ** s.n + (np.abs(np.cos(a)) / b) ** s.n) ** (-1 / s.n) + geser
        return cx + r * np.sin(a), y, cz + r * np.cos(a)

    def lihat(s, arah, P):
        """titik di gambar (d depan, b belakang, s samping, i sisi dalam) -> (sudut, tinggi) di tabung"""
        out = []
        for p, q in P:
            y = q
            for _ in range(3):
                cx, ax, cz, b = s.irisan(y)
                dalam = {'d': cz + b, 'b': -(cz - b), 's': cx + ax, 'i': cx}[arah] * .85
                k = (5 - dalam) / 5
                y = 1.1 + (q - 1.1) * k
            cx, ax, cz, b = s.irisan(y)
            if arah in 'db':
                t = np.clip((p * k - cx) / ax, -.9995, .9995)
                a = np.arctan2(t * ax, (1 if arah == 'd' else -1) * b * (1 - abs(t) ** s.n) ** (1 / s.n))
            else:
                t = np.clip((p * k - cz) / b, -.9995, .9995)
                a = np.arctan2((1 if arah == 's' else -1) * ax * (1 - abs(t) ** s.n) ** (1 / s.n), t * b)
            a = np.degrees(a)
            out.append((a + 360 if a < -91 else a, y))
        return out


KAKI = Tabung([(1.12, .088, .075, -.115, .112), (1.06, .090, .083, -.125, .108), (1.02, .092, .092, -.137, .107), (.98, .095, .100, -.149, .112), (.94, .100, .106, -.153, .116), (.90, .104, .109, -.146, .118),
               (.86, .1085, .1075, -.124, .118), (.82, .1125, .103, -.110, .1165), (.77, .118, .0995, -.108, .114), (.72, .125, .094, -.107, .110), (.67, .132, .089, -.103, .103),
               (.62, .139, .084, -.098, .090), (.57, .146, .078, -.096, .078), (.53, .152, .0745, -.106, .071), (.49, .158, .0745, -.124, .061), (.45, .1625, .077, -.140, .052),
               (.40, .165, .080, -.149, .042), (.35, .169, .079, -.152, .031), (.30, .1745, .077, -.153, .030), (.25, .178, .0715, -.151, .030), (.20, .181, .067, -.150, .016),
               (.15, .185, .0675, -.147, .002), (.10, .187, .066, -.140, -.012), (.06, .188, .065, -.138, -.02)])
PINGGUL = Tabung([(1.14, 0, .158, -.115, .118), (1.08, 0, .163, -.125, .12), (1.04, 0, .172, -.137, .12), (1.0, 0, .185, -.144, .12), (.96, 0, .197, -.147, .118), (.92, 0, .205, -.144, .113), (.88, 0, .20, -.128, .10), (.83, 0, .17, -.09, .07)])
TORSO = Tabung([(1.03, 0, .170, -.135, .118), (1.08, 0, .161, -.120, .118), (1.12, 0, .158, -.112, .121), (1.16, 0, .158, -.110, .125), (1.20, 0, .160, -.113, .128), (1.25, 0, .166, -.120, .130), (1.30, 0, .174, -.128, .130), (1.35, 0, .181, -.135, .128),
                (1.40, 0, .186, -.138, .121), (1.45, 0, .188, -.138, .108), (1.50, 0, .183, -.133, .090), (1.54, 0, .165, -.125, .073), (1.57, 0, .135, -.115, .055), (1.60, 0, .09, -.10, .03)])
LENGAN = Tabung([(1.56, .195, .055, -.120, .010), (1.52, .205, .062, -.130, .018), (1.46, .232, .066, -.140, .018), (1.40, .249, .063, -.144, .006), (1.35, .2565, .0585, -.144, .003), (1.30, .265, .057, -.143, -.004), (1.25, .275, .0575, -.140, -.014),
                 (1.20, .291, .0565, -.138, -.016), (1.15, .303, .0565, -.129, .002), (1.10, .311, .0555, -.110, .014), (1.05, .319, .0505, -.084, .027), (1.0, .326, .046, -.055, .042), (.95, .331, .042, -.032, .053)])


@nb.njit(parallel=True, cache=True, fastmath=True)
def _tenda(x, y, R, wa, wb):
    out = np.zeros(len(x))
    for i in nb.prange(len(x)):
        m = 0.0
        for j in range(len(R)):
            ex, ey = R[j, 3] - R[j, 0], R[j, 4] - R[j, 1]
            wx, wy = x[i] - R[j, 0], y[i] - R[j, 1]
            t = min(1.0, max(0.0, (wx * ex + wy * ey) / (ex * ex + ey * ey + 1e-30)))
            bx, by = wx - ex * t, wy - ey * t
            m = max(m, (R[j, 2] + (R[j, 5] - R[j, 2]) * t) * (1 - np.sqrt(bx * bx + by * by) / (wa if by > 0 else wb)))
        out[i] = m
    return out


def tenda(u, y, jalur, wa, wb):
    """lipatan kain tebal: punggungnya garis tegas, lereng atas landai, lereng bawah curam. jalur: titik (u, y, tinggi)"""
    return _tenda(u, y, np.array([(*p, *q) for J in jalur for p, q in zip(J, J[1:])], float), wa, wb)


def kerut(u, v, fu, fv, benih, tajam=1.6):
    """kerutan acak memanjang: jarang ke arah u, rapat ke arah v. hasil 0..1"""
    a = kabut(u * fu * .5, v * fv * .35, 0, benih, 2) - .5
    n = derau(u * fu + a * 1.5, v * fv + a * 3.0, 0, benih + 1)
    m = derau(u * fu * 1.7 + 3 - a * 2, v * fv * 1.8 + a * 2.5, 0, benih + 2)
    return .68 * (1 - np.abs(2 * n - 1)) ** tajam + .32 * (1 - np.abs(2 * m - 1)) ** tajam


class Peta:
    """lipatan kain dihitung sekali di kisi (sudut, tinggi), lalu dibaca halus di mana saja"""
    def __init__(s, fungsi, u0, u1, y0, y1, h=.0007):
        s.u0, s.y0, s.h = u0, y0, h
        U, Y = np.meshgrid(np.arange(u0, u1 + h, h), np.arange(y0, y1 + h, h), indexing='ij')
        s.isi = [spline_filter(g.reshape(U.shape), 3).astype(np.float32) for g in fungsi(U.ravel(), Y.ravel(), U.shape, h)]

    def __call__(s, k, u, y):
        return map_coordinates(s.isi[k], [(u - s.u0) / s.h, (y - s.y0) / s.h], order=3, prefilter=False, mode='nearest')


def bidang_lipat(u, y, titik, bentuk, h, haluskan):
    """lipatan bersegi: titik kontrol (u, y, tinggi) disambung segitiga, lipatannya lalu dihaluskan sedikit"""
    T = np.asarray(titik, float)
    g = LinearNDInterpolator(T[:, :2], T[:, 2], fill_value=0)(np.stack([u, y], 1)).reshape(bentuk)
    return gaussian_filter(g, haluskan / h, mode='nearest').ravel()


RU = .09  # jari-jari rata-rata buat mengubah sudut kaki jadi meter


def u_kaki(P):
    return [(np.radians(a) * RU, y) for a, y in P]


_d, _b, _s, _i = (lambda P, a=a: KAKI.lihat(a, P) for a in 'dbsi')
# panel putih paha: tepi dalam depan ke bawah, lutut, naik lagi lewat belakang luar
PAHA = tumpul(u_kaki(_d([(.171, 1.008), (.150, .957), (.125, .905), (.100, .855), (.0815, .822), (.0835, .805), (.0895, .770), (.096, .740), (.1015, .700), (.1045, .655),
                         (.103, .635), (.097, .612), (.085, .586), (.0665, .5755), (.070, .556), (.079, .541), (.0865, .527), (.0885, .509), (.082, .5035)])
                     + _s([(.030, .485), (.010, .490), (-.010, .497), (-.012, .540), (-.040, .548), (-.062, .566), (-.085, .585)])
                     + _b([(.2135, .588), (.195, .600), (.175, .606), (.157, .625), (.148, .646), (.140, .720), (.137, .790), (.150, .812), (.155, .850), (.152, .880), (.165, .920), (.178, .965)])
                     + _s([(-.045, .988), (-.015, 1.004), (.030, 1.012), (.055, 1.009)])), .005, 3)
# tulang kering: dari lutut ke gaiter, plus pita putih di atas betis
KERING = tumpul(u_kaki(_d([(.0885, .530), (.0885, .509), (.079, .5000), (.0775, .481), (.100, .452), (.1215, .4265), (.128, .405), (.1305, .368), (.1195, .349), (.1025, .3255), (.100, .28)])
                       + _s([(-.06, .270), (-.098, .2905), (-.044, .333), (-.030, .400), (-.034, .418), (-.060, .4615), (-.105, .4735)])
                       + _b([(.226, .482), (.209, .4865), (.199, .4950), (.206, .505), (.216, .516)])
                       + _s([(-.095, .4915), (-.050, .4965), (-.010, .4975), (.000, .515), (.02, .54), (.05, .55)]) + _d([(.18, .55)])), .004, 3)
GAITER = u_kaki([(-125, .322), (-112, .330), (-98, .336), (-84, .3385), (-72, .352), (-55, .366), (60, .366), (88, .350), (102, .335), (116, .3205), (127, .336), (142, .3515), (160, .3565), (190, .3560), (212, .350), (226, .338), (235, .322)])
GAITER = GAITER + [(GAITER[2][0] + 2 * np.pi * RU, GAITER[2][1])]
RESLET_L = u_kaki(_s([(-.105, .30), (-.1015, .285), (-.090, .240), (-.080, .190), (-.0795, .140), (-.083, .085), (-.093, .050)]))
RESLET_D = u_kaki(_i([(-.106, .310), (-.0995, .285), (-.088, .240), (-.080, .190), (-.080, .140), (-.085, .085), (-.095, .050)]))
PELAT_PAHA = tumpul(u_kaki(_d([(.171, 1.02), (.2145, .905), (.201, .872), (.1935, .850), (.1925, .830), (.1920, .652), (.158, .6435), (.1445, .627), (.100, .60), (.05, .60), (.05, 1.02)])), .004, 3)
PANGGUL_D = tumpul([(-.2, 1.08), (.079, 1.08), (.0815, 1.045), (.0838, 1.007), (.0745, .985), (.0610, .953), (.0497, .924), (.0413, .899), (.0347, .878), (.026, .8655), (.012, .8605), (-.2, .8595)], .004, 3)
PERUT = tumpul([(-.2, 1.38), (.104, 1.36), (.1035, 1.30), (.0985, 1.262), (.0905, 1.208), (.0838, 1.158), (.0785, 1.110), (.0775, 1.03), (-.2, 1.03)], .004, 3)
PELAT_B1 = tumpul([(-.2, 1.150), (.066, 1.150), (.0745, 1.142), (.0840, 1.127), (.0735, 1.106), (.073, 1.05), (-.2, 1.05)], .004, 3)
PELAT_B2 = tumpul([(-.2, 1.07), (.123, 1.07), (.1185, 1.050), (.1075, 1.020), (.0935, .983), (.082, .9745), (.062, .9735), (.035, .9800), (-.2, .9835)], .005, 3)


def _lipatan_kaki(benih):
    def f(u, y, bentuk, h):
        a = np.degrees(u / RU)
        U = lambda t: np.radians(t) * RU
        blk = halus(95, 130, a) * halus(265, 235, a)
        dlm = halus(-15, -45, a) + halus(255, 262, a)
        # gaiter: kain tebal jatuh di atas sepatu, lipatannya menyilang dari sudut luar ke tengah
        jalur = [[(-94, .340, 8), (-62, .329, 12), (-30, .306, 9), (0, .283, 4)], [(102, .336, 8), (72, .327, 13), (40, .307, 10), (8, .283, 4)],
                 [(-94, .288, 6), (-55, .277, 9), (-15, .258, 8), (22, .246, 3)], [(104, .283, 6), (66, .271, 10), (34, .254, 7), (12, .245, 2)],
                 [(-94, .238, 3), (-50, .227, 7), (-10, .221, 7), (34, .229, 5), (72, .242, 2)],
                 [(-94, .178, 9), (-60, .187, 12), (-28, .199, 8), (4, .211, 2)], [(102, .172, 9), (68, .185, 12), (34, .199, 8), (4, .211, 2)],
                 [(118, .302, 1), (150, .271, 4), (185, .252, 4), (206, .246, 1)], [(248, .290, 1), (214, .262, 4), (182, .238, 3), (166, .231, 1)],
                 [(126, .181, 2), (158, .197, 5), (196, .189, 5), (240, .203, 2)]]
        ac = np.random.default_rng(benih)
        jalur = [[(U(q + ac.normal(0, 3)), yy + ac.normal(0, .0025), t * .001 * ac.uniform(.85, 1.15)) for q, yy, t in J] for J in jalur]
        besar = np.maximum(tenda(u, y, jalur, .034, .0125), .005 * halus(.170, .118, y))
        besar = gaussian_filter(besar.reshape(bentuk), .0017 / h, mode='nearest').ravel() * halus(.366, .345, y)
        # belakang lutut: kerutan mendatar bertumpuk
        r = .0066 * kerut(u, y, 9, 40, benih + 1) * blk * halus(.625, .595, y) * halus(.478, .510, y)
        r = r + .0035 * kerut(u, y + .35 * (u - .28), 8, 30, benih + 3) * blk * halus(.70, .62, y) * halus(.57, .61, y)
        r = r + .0014 * kerut(u, y, 10, 26, benih + 5) * blk * halus(.50, .47, y) * halus(.33, .36, y)
        r = r + .0020 * kerut(u, y, 7, 18, benih + 9) * dlm * halus(.86, .80, y) * halus(.55, .60, y)
        r = r + .0016 * kerut(u, y + .2 * u, 8, 14, benih + 15) * blk * halus(.86, .80, y) * halus(.62, .68, y)
        # paha putih: tarikan kain dekat lutut dan di belakang luar
        r = r + .0034 * kerut(u, y + .55 * u, 6, 13, benih + 11) * halus(70, 105, a) * halus(165, 145, a) * halus(.90, .80, y) * halus(.55, .60, y)
        r = r + .0020 * kerut(u, y - .4 * u, 8, 20, benih + 13) * halus(-60, -30, a) * halus(55, 30, a) * halus(.66, .635, y) * halus(.60, .615, y)
        # selangkangan depan: kerut menyebar serong ke pinggul
        s_ = .0042 * kerut(u + .5 * y, y - .75 * u, 7, 24, 7) * dlm * halus(.80, .86, y) * halus(1.03, .97, y)
        return besar, r, s_
    return f


LIPAT_KAKI = [Peta(_lipatan_kaki(b), np.radians(-92) * RU, np.radians(272) * RU, .04, 1.12) for b in (1, 2)]


def celana(P, rinci=True, kasar=False):
    """pinggul, dua kaki, sampai ujung gaiter. kasar=True: cuma lipatan besar, untuk titik jaring"""
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    kaki = KAKI.jarak(x, y, z)
    ping = np.maximum(PINGGUL.jarak(x, y, z), (.845 - y) * .8)
    s.tambah(gab(kaki, ping, .035), 'kain')
    a = KAKI.sudut(x, y, z)
    a = np.where(a < -90, a + 360, a)
    u = np.radians(a) * RU
    pu = lambda G, **k: np.minimum(poli(u, y, G, **k), poli(u - 2 * np.pi * RU, y, G, **k))
    U = lambda t: np.radians(t) * RU
    besar, h = (np.where(s.x > 0, LIPAT_KAKI[0](k, u, y), LIPAT_KAKI[1](k, u, y)) for k in (0, 1))
    dpnn = halus(.02, .05, z)
    h = h + LIPAT_KAKI[0](2, u, y) * dpnn
    h = h + besar
    s.d = s.d - (besar if kasar else h)
    if kasar:
        return s
    s.d = s.d - .00010 * (kabut(u * 420, y * 420, 0, 5, 2) - .5) * (1 if rinci else 0)
    # ---- panel putih ----
    paha, kering = pu(PAHA, jauh=.05), pu(KERING, jauh=.05)
    gt = y - np.interp(np.where(u > GAITER[-1][0], u - 2 * np.pi * RU, u), *np.array(sorted(GAITER)).T)
    putih = np.minimum(np.minimum(paha, kering), gt * .8)
    s.lapis(putih, .0030, 'kainputih', .0016)
    s.lapis(np.abs(putih + .0022) - .0012, .0008, None, .0009)
    # panggul depan dan pelat belakang
    pd = np.where(z > -.02, poli(x, y, PANGGUL_D, .05), .05)
    s.lapis(pd, .0065, 'putih2', .0022)
    s.lapis(np.abs(pd + .0024) - .0012, .0007, None, .0009)
    pb = np.where(z < 0, poli(x, y, PELAT_B2, .05), .05)
    s.lapis(pb, .0060, 'putih2', .0022)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        ln = lambda Q: np.minimum(garis(u, y, u_kaki(Q)), garis(u - 2 * np.pi * RU, y, u_kaki(Q)))
        # keliman: garis jahitan sejajar tepi panel
        lem(np.abs(putih + .0062), putih < 0, lebar=.0004, dalam=.0004, gelap=.35)
        lem(np.abs(putih - .0004), lebar=.0007, dalam=.0008, gelap=.5)
        # pelat paha depan yang menonjol + parit lampu
        plt = pu(PELAT_PAHA, jauh=.05)
        diputih = paha < -.002
        s.lapis(np.where(diputih, plt, 1), .0032, 'putih', .0018)
        parit = kotak(u - U(48.5), y - .742, z * 0, .0060, .046, 1, .005)
        s.lapis(np.where(diputih, parit, 1), -.0030, 'abu', .0008)
        for yy, t in ((.7565, .0105), (.7245, .0115)):
            q = kotak(u - U(48.5), y - yy, z * 0, .0036, t, 1, .003)
            s.cat(np.where(diputih, 1 - halus(-.0006, .0006, q), 0), warna=(.8, .95, 1), kasar=.2, logam=0, pijar=(.62, .90, 1.0))
        s.cat(np.where(diputih, 1 - halus(.0005, .0012, garis(u, y, [(U(48.5), .785), (U(48.5), .700)])), 0), warna=(.7, .9, 1), kasar=.2, pijar=(.40, .68, .82))
        lem(ln(_d([(.2125, .835), (.206, .817), (.2045, .772)]) + _d([(.2045, .770), (.2035, .690)])), diputih, lebar=.0006, dalam=.0009)
        lem(ln(_s([(.098, .640), (.070, .6185), (.030, .604), (-.028, .582)])), diputih, lebar=.0008, dalam=.0011, gelap=.6)
        lem(ln(_s([(-.013, .672), (-.022, .63), (-.026, .585), (-.026, .55)])), diputih, lebar=.0006, dalam=.0007, gelap=.55)
        lem(ln(_d([(.1155, .5465), (.097, .5435), (.079, .5475)])), diputih, lebar=.0006, dalam=.0007, gelap=.55)
        # cekungan sekitar bantalan lutut
        ling = ln(_d([(.222, .600), (.205, .6225), (.180, .6285), (.158, .6245), (.141, .610), (.129, .588), (.1215, .562), (.1185, .535), (.1195, .512)]))
        lem(ling, y > .5, lebar=.0011, dalam=.0018, gelap=.7)
        lem(ln(_d([(.215, .437), (.196, .4245), (.176, .4205), (.156, .4235), (.140, .433)])), lebar=.0009, dalam=.0012, gelap=.45)
        lem(ln(_s([(.012, .497), (.020, .455), (.030, .425)])), lebar=.0008, dalam=.001, gelap=.5)
        # gesper kecil di samping lutut
        g = kotak(u - U(118), y - .5290, z * 0, .0215, .0175, 1, .004)
        s.lapis(g, .0045, 'abu_tua', .0014)
        s.lapis(np.where(g < -.003, np.abs(np.abs(y - .529) - .0085) - .0016, 1), -.0016, 'karet', .0007)
        lem(np.abs(u - U(118) - .009), g < 0, lebar=.0008)
        # ritsleting gaiter, dua sisi
        for R in (RESLET_L, RESLET_D):
            q = np.minimum(garis(u, y, R, .03), garis(u - 2 * np.pi * RU, y, R, .03))
            m = (gt < .001) | (putih < 0)
            s.lapis(np.where(m, q - .0062, 1), -.0034, 'karet', .0011)
            s.lapis(np.where(m, np.abs(q - .0082) - .0011, 1), .0010, None, .0008)
            gg = np.abs(((y / .0042) % 1) - .5) * .0042
            s.lapis(np.where(m & (q < .0022), gg - .0012, 1), .0010, 'tali', .0005)
        # kelim gaiter belakang dan panel kecilnya
        bl = (a > 128) & (a < 252)
        lem(np.abs(gt + .031), bl & (gt < -.02), lebar=.0006, dalam=.0007, gelap=.5)
        pn = kotak(u - U(188), y - .2620, z * 0, .0125, .0420, 1, .003)
        lem(np.abs(pn), bl, lebar=.0005, dalam=.0006, gelap=.5)
        for yy in (.2945, .2215):
            s.cat(np.where(bl, (1 - halus(-.0004, .0004, kotak(u - U(188), y - yy, z * 0, .0085, .0042, 1, .001))) * .75, 0), 'abu_tua')
        # jahitan kain gelap: depan, belakang, bokong
        gelap = putih > .004
        dp, bk = (z > .02) & gelap & (pd > .004), (z < -.02) & gelap & (pb > .004)
        lem(garis(x, y, [(.108, 1.06), (.111, 1.00), (.1125, .95), (.108, .90)]), dp, lebar=.0006, dalam=.0009, gelap=.45)
        lem(ln(_d([(.076, .815), (.062, .775), (.049, .735), (.044, .70)])), gelap, lebar=.0006, dalam=.0008, gelap=.45)
        lem(x, bk & (y > .85), lebar=.0009, dalam=.0016, gelap=.6)
        lem(garis(x, y, lengkung([(.083, .985), (.096, .945), (.108, .905), (.1155, .872), (.108, .862)])), bk & (y > .85), lebar=.0008, dalam=.0012, gelap=.5)
        lem(garis(x, y, lengkung([(.0, .846), (.04, .8515), (.09, .857), (.135, .868), (.16, .872)])), (z < 0) & gelap, lebar=.0011, dalam=.0016, gelap=.55)
        for k in (.0, .045):
            lem(garis(x, y, lengkung([(.03, .822 - k), (.08, .832 - k), (.12, .843 - k), (.16, .850 - k)])), (z < 0) & gelap, lebar=.0007, dalam=.0012, gelap=.45)
        lem(ln(_b([(.146, .640), (.120, .628), (.093, .606), (.066, .572)])), gelap, lebar=.0009, dalam=.0013, gelap=.5)
        lem(ln(_b([(.1755, .497), (.166, .477), (.151, .470), (.136, .474), (.120, .487), (.098, .492)])), gelap, lebar=.0009, dalam=.0012, gelap=.5)
        lem(np.abs(u - U(186)), gelap & (y < .40) & (y > .32), lebar=.0006, dalam=.0008, gelap=.45)
        # panel panggul dan pelat belakang
        lem(np.where(s.z > 0, x, 1), pd < -.001, lebar=.0006, dalam=.0010, gelap=.6)
        lem(np.abs(pd + .0080), pd < 0, lebar=.0004, dalam=.0004, gelap=.3)
        s.baut(np.where(pd < 0, np.hypot(x - .0655, y - 1.0135), 1), .0026)
        lem(np.abs(np.maximum(kotak(x, y - 1.052, z * 0, .056, .0165, 1, .006), -1)), pb < 0, lebar=.0007, dalam=.001)
        lem(garis(x, y, [(0, .9925), (.035, .9895), (.062, .9835), (.082, .985)]), pb < 0, lebar=.0005, dalam=.0007)
        lem(garis(s.x, y, [(0, 1.026), (0, 1.004)]), pb < 0, lebar=.0011, dalam=.0012, gelap=.8)
        for bx, by in ((.0645, .9825), (.0875, 1.0055), (.0600, 1.0455)):
            s.baut(np.where(pb < 0, np.hypot(x - bx, y - by), 1), .0024)
        # goresan kecil di paha
        for sx, sy, gx in ((-1, .815, 24), (-1, .772, 20), (1, .79, 26), (1, .745, 22)):
            q = garis(u, y, [(U(gx), sy), (U(gx - 1.5), sy - .028)])
            s.cat(np.where((s.x * sx > 0) & diputih, (1 - halus(.0003, .0009, q)) * .55 * halus(.35, .6, derau(y * 300, 0, 0, 3)), 0), 'abu_tua')
    return s


def _lipatan_badan(u, y, bentuk, h):
    a = np.degrees(u / .15)
    sisi = halus(35, 60, a)
    out = []
    for kr in (0, 40):
        r = .0050 * kerut(u, y - .25 * u, 6, 26, kr + 21) * sisi * halus(1.31, 1.24, y)
        out.append(r + .0046 * kerut(y * .6 + u, u - .5 * y, 8, 24, kr + 23) * halus(1.27, 1.33, y) * halus(1.49, 1.44, y) * sisi)
    return out


LIPAT_BADAN = Peta(_lipatan_badan, 0, np.pi * .15, 1.0, 1.62)


def torso(P, rinci=True, kasar=False):
    """badan kain dari pinggang ke bahu"""
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    t = TORSO.jarak(x, y, z)
    b = (np.sqrt(((x - .176) / .078) ** 2 + ((y - 1.484) / .082) ** 2 + ((z + .056) / .079) ** 2) - 1) * .079
    s.tambah(gab(t, b, .05), 'kain')
    if kasar:
        return s
    a = np.degrees(np.arctan2(x, z))
    u = np.radians(a) * .15
    h = np.where(s.x > 0, LIPAT_BADAN(0, u, y), LIPAT_BADAN(1, u, y))
    s.d = s.d - h - .00010 * (kabut(u * 420, y * 420, 0, 6, 2) - .5) * (1 if rinci else 0)
    # bahu putih di antara tali dan pelindung pundak
    bahu = np.maximum(1.4185 + .88 * np.maximum(x - .150, 0) - y, .118 - x) * .75
    s.lapis(bahu, .0025, 'kainabu', .0016)
    pr = np.where(z > 0, poli(x, y, PERUT, .05), .05)
    s.lapis(pr, .0095, 'putih2', .0028)
    s.lapis(np.abs(pr + .0026) - .0013, .0009, None, .001)
    pb = np.where(z < 0, poli(x, y, PELAT_B1, .05), .05)
    s.lapis(pb, .0060, 'putih2', .0022)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        dl = pr < -.001
        lem(np.abs(bahu + .005), bahu < 0, lebar=.0004, dalam=.0004, gelap=.35)
        lem(garis(x, y, [(.168, 1.485), (.163, 1.462)]), (bahu < 0) & (z > 0), lebar=.0006, gelap=.5)
        s.baut(np.where((bahu < 0) & (z > 0), np.hypot(x - .1555, y - 1.4435), 1), .0022)
        # panel perut: garis tengah, tepi, lekuk ganda, jahitan
        lem(x, dl & (z > 0), lebar=.0007, dalam=.0012, gelap=.65)
        lem(garis(x, y, [(.084, 1.300), (.0775, 1.258), (.0705, 1.208), (.0665, 1.158), (.0635, 1.10)]), dl, lebar=.0008, dalam=.0012, gelap=.5)
        l1 = garis(x, y, lengkung([(0, 1.2645), (.030, 1.2645), (.050, 1.2625), (.059, 1.2550), (.0655, 1.2455)], 6))
        l2 = garis(x, y, lengkung([(0, 1.2420), (.030, 1.2420), (.048, 1.2395), (.056, 1.2320), (.061, 1.2240)], 6))
        lem(l1, dl, lebar=.0011, dalam=.0020, gelap=.6)
        lem(l2, dl, lebar=.0011, dalam=.0020, gelap=.6)
        lem(np.abs(y - 1.1570), dl & (x < .066), lebar=.0005, dalam=.0007, gelap=.35)
        for bx, by in ((.0725, 1.1235), (.0675, 1.1305)):
            s.baut(np.where(dl, np.hypot(x - bx, y - by), 1), .0024)
        # jahitan samping dan pelat belakang
        lem(garis(x, y, [(.128, 1.30), (.1225, 1.22), (.118, 1.15), (.112, 1.10)]), (z > 0) & (pr > .004), lebar=.0006, dalam=.0009, gelap=.45)
        lem(garis(x, y, [(.128, 1.30), (.118, 1.20), (.115, 1.10)]), (z < 0) & (pb > .004), lebar=.0006, dalam=.0009, gelap=.45)
        lem(np.abs(pb + .0055), pb < 0, lebar=.0005, dalam=.0005, gelap=.4)
        s.baut(np.where(pb < 0, np.hypot(x - .0665, y - 1.1335), 1), .0026)
    return s


RL = .058
u_lengan = lambda P: [(np.radians(a) * RL, y) for a, y in P]
_ld, _lb, _ls = (lambda P, a=a: LENGAN.lihat(a, P) for a in 'dbs')
# kain putih lengan atas: dari depan, bawah siku, lalu belakang
ATAS = tumpul(u_lengan(_ld([(.2555, 1.3775), (.2245, 1.3555), (.2575, 1.2640), (.277, 1.2400), (.2855, 1.2245), (.299, 1.2075)]) + _ls([(-.030, 1.212), (-.050, 1.250), (-.080, 1.277), (-.112, 1.283)])
                       + _lb([(.335, 1.2765), (.300, 1.2720), (.280, 1.2625), (.2385, 1.3685), (.268, 1.400)]) + _ls([(-.140, 1.385), (-.108, 1.3455), (-.045, 1.3435), (-.002, 1.3885)])), .004, 3)
BAWAH = tumpul(u_lengan(_ld([(.299, 1.215), (.290, 1.195), (.2885, 1.170), (.2925, 1.122), (.272, 1.101), (.2555, 1.083)]) + [(-100, 1.0835), (-100, .93), (260, .93)] + _lb([(.264, 1.084), (.300, 1.0705), (.2945, 1.137), (.312, 1.1315), (.340, 1.1330), (.356, 1.1460)])
                        + _ls([(-.118, 1.165), (-.108, 1.188), (-.060, 1.206), (-.030, 1.205)])), .004, 3)
GARIS_D = tumpul(u_lengan(_ld([(.343, 1.212), (.331, 1.208), (.3215, 1.185), (.3195, 1.160), (.3215, 1.135), (.3265, 1.1185), (.3335, 1.123), (.3345, 1.140), (.3335, 1.165), (.339, 1.185), (.349, 1.200)])), .003, 3)


def _lipatan_lengan(benih):
    def f(u, y, bentuk, h):
        a = np.degrees(u / RL)
        U = lambda t: np.radians(t) * RL
        dlm = halus(40, 5, a) + halus(222, 250, a)
        siku = halus(1.160, 1.190, y) * halus(1.290, 1.258, y)
        r = .0060 * kerut(u, y + .25 * u, 9, 42, benih + 51) * dlm * siku
        r = r + .0036 * kerut(u, y - .6 * u, 8, 22, benih + 53) * halus(1.24, 1.30, y) * (.35 + .65 * dlm)
        r = r + .0016 * kerut(u, y + .3 * u, 7, 18, benih + 55) * halus(1.17, 1.12, y) * halus(.98, 1.02, y)
        T = [(q, yy, t * .001) for q, yy, t in (
            (-102, 1.40, 0), (-20, 1.40, 0), (40, 1.40, 0), (100, 1.36, 0), (180, 1.38, 0), (262, 1.40, 0), (-60, 1.33, 1), (-10, 1.325, 0), (25, 1.318, 4), (62, 1.322, 0), (100, 1.31, 2), (150, 1.325, 0), (190, 1.31, 4), (230, 1.32, 0),
            (-40, 1.283, 2), (-5, 1.286, 5), (30, 1.290, 1), (68, 1.283, 5), (104, 1.290, 2), (150, 1.290, 4), (195, 1.283, 1), (230, 1.283, 2),
            (-40, 1.262, 0), (0, 1.262, -1), (36, 1.258, 7), (74, 1.262, 2), (-30, 1.240, 3), (12, 1.243, 7), (48, 1.238, 0), (84, 1.240, 2),
            (-30, 1.222, 0), (14, 1.222, -1), (44, 1.216, 5), (80, 1.220, 0), (-30, 1.200, 2), (10, 1.202, 4), (45, 1.198, 0), (-20, 1.170, 0), (40, 1.170, 0), (100, 1.200, 0), (180, 1.24, 0), (262, 1.24, 0), (-102, 1.24, 0),
            (-102, 1.12, 0), (-50, 1.10, 3), (-15, 1.085, 0), (20, 1.10, 3), (100, 1.10, 0), (180, 1.10, 0), (262, 1.12, 0), (-60, 1.05, 0), (-20, 1.045, 3), (20, 1.05, 0), (-102, .95, 0), (100, .95, 0), (262, .95, 0))]
        ac = np.random.default_rng(benih)
        T = [(U(q + ac.normal(0, 3) * (t != 0)), yy + ac.normal(0, .0022) * (t != 0), t * ac.uniform(.85, 1.15)) for q, yy, t in T]
        return bidang_lipat(u, y, T, bentuk, h, .0024), r
    return f


LIPAT_LENGAN = [Peta(_lipatan_lengan(b), np.radians(-102) * RL, np.radians(262) * RL, .93, 1.56) for b in (1, 2)]


def lengan(P, rinci=True, kasar=False):
    """lengan kain dari bahu sampai pergelangan"""
    s = Susun(P, rinci)
    x, y, z = np.abs(s.x), s.y, s.z
    s.tambah(LENGAN.jarak(x, y, z), 'kain')
    yw = y - .218 * (x - .3285) - .25 * (z - .0060)  # tinggi yang tegak lurus arah lengan bawah, untuk manset
    a = LENGAN.sudut(x, y, z)
    a = np.where(a < -100, a + 360, a)
    u = np.radians(a) * RL
    U = lambda t: np.radians(t) * RL
    pu = lambda G, **k: np.minimum(poli(u, y, G, **k), poli(u - 2 * np.pi * RL, y, G, **k))
    besar, h = (np.where(s.x > 0, LIPAT_LENGAN[0](k, u, y), LIPAT_LENGAN[1](k, u, y)) for k in (0, 1))
    s.d = s.d - (besar if kasar else h + besar)
    if kasar:
        return s
    s.d = s.d - .00010 * (kabut(u * 420, y * 420, 0, 7, 2) - .5) * (1 if rinci else 0)
    atas, bawah = pu(ATAS, jauh=.04), np.maximum(pu(BAWAH, jauh=.04), .957 - yw)
    putih = np.minimum(atas, bawah)
    s.lapis(putih, .0026, 'kainputih', .0014)
    s.lapis(np.abs(putih + .0020) - .0011, .0007, None, .0008)
    # manset pergelangan
    kerah = np.abs(yw - .9660) - .0090
    s.lapis(kerah, .0040, 'karet', .0016)
    if rinci:
        lem = lambda p, syarat=True, **k: s.alur(np.where(syarat, p, 1), **k)
        ln = lambda Q: np.minimum(garis(u, y, u_lengan(Q)), garis(u - 2 * np.pi * RL, y, u_lengan(Q)))
        lem(np.abs(putih + .0052), putih < 0, lebar=.0004, dalam=.0004, gelap=.35)
        lem(np.abs(putih - .0004), lebar=.0006, dalam=.0007, gelap=.5)
        g = pu(GARIS_D)
        s.lapis(g, -.0022, 'karet', .0010)
        # tali gelap di bawah pelindung pundak, dengan gesper kecil
        tl = np.maximum(np.abs(y - 1.3700) - .0165, -atas + .003)
        lem(np.abs(tl), (a > 10) & (a < 170) & (atas > 0), lebar=.0006, gelap=.4)
        g = kotak(u - U(97), y - 1.3690, z * 0, .0145, .0088, 1, .003)
        s.lapis(g, .0050, 'abu_tua', .0012)
        s.lapis(np.abs(g + .0035) - .0010, -.0012, None, .0006)
        lem(np.abs(y - 1.3690), g < -.003, lebar=.0008)
        # tambalan gelap di pergelangan depan + kancing
        t = tumpul(u_lengan(_ld([(.3305, 1.0530), (.2775, 1.0185), (.2785, .950), (.3315, .950)])), .003, 3)
        q = np.maximum(pu(t), .957 - yw)
        s.lapis(q, .0012, 'abu_tua', .0010)
        lem(np.abs(y - 1.0125), q < 0, lebar=.0008)
        s.baut(np.where(q < 0, np.hypot(u - U(-28), y - 1.0290), 1), .0048, 'karet')
        # pita gelap di pergelangan belakang
        bl = (a > 118) & (a < 262)
        q = np.where(bl, np.abs(yw - .9905) - .0185, 1)
        s.lapis(np.maximum(q, np.maximum(118.5 - a, a - 261) * .001), .0014, 'karet', .0010)
        lem(np.abs(yw - .9880), bl & (q < 0), lebar=.0009)
        s.cat(np.where(bl & (a > 200), 1 - halus(.0005, .0011, np.abs(yw - .9835)), 0), 'abu')
        lem(ln(_lb([(.318, 1.004), (.321, 1.028), (.3245, 1.044), (.310, 1.0565), (.300, 1.070)])), lebar=.0024, dalam=.0018, gelap=.8)
        for k in (-.0045, .0045):
            lem(np.abs(yw - .9660 - k), lebar=.0008, dalam=.0010, gelap=.5)
    return s
