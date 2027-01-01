"""Tekstur yang dibikin sendiri: jalur panel (sel surya, punggungnya, radiator) dan kerutan selimut."""
import cv2
import numpy as np

# jalur di tekstur panel: nama -> (u awal, u akhir)
JALUR = {'sel': (0.0, 0.375), 'punggung': (0.375, 0.625), 'irosa': (0.625, 0.75), 'irosa_balik': (0.75, 0.875), 'radiator': (0.875, 1.0)}
UBIN = 10.24  # meter, panjang yang diwakili satu ulangan
S = 1024


def acak_mulus(rng, n, pangkat, arah=1.0):
    """medan acak yang nyambung di tepinya"""
    f = np.hypot(np.fft.fftfreq(n)[:, None] * arah, np.fft.fftfreq(n)[None])
    f[0, 0] = 1
    h = np.fft.ifft2(np.fft.fft2(rng.normal(size=(n, n))) * f ** -pangkat).real
    return h / h.std()


def normal(h, kuat):
    """tinggi -> normal map glTF (hijau ke atas), ngulang di tepi"""
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * kuat
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * kuat
    n = np.dstack([-dx, dy, np.ones_like(h)])
    return np.uint8(np.round((n / np.linalg.norm(n, axis=2, keepdims=True) * 0.5 + 0.5) * 255))


def kerutan(n=512):
    """lipatan selimut isolasi: punggungan tajam di beberapa ukuran, ditambah kusut halus"""
    rng = np.random.default_rng(7)
    h = np.zeros((n, n))
    for pangkat, arah, berat in ((2.2, 0.5, 1.0), (2.0, 1.8, 0.8), (1.7, 1.0, 0.45)):
        h -= berat * np.sqrt(np.abs(acak_mulus(rng, n, pangkat, arah)) + 0.02)
    return normal(cv2.GaussianBlur(np.tile(h, (3, 3)), (0, 0), 1.2)[n:2 * n, n:2 * n], 1.6)


def panel():
    """warna dan normal map jalur panel, S x S piksel, arah v diulang"""
    rng = np.random.default_rng(11)
    warna, tinggi = np.zeros((S, S, 3), np.float32), np.zeros((S, S), np.float32)
    v = (np.arange(S) + 0.5) / S * UBIN

    def garis(x, jarak, tebal):
        return np.abs((x / jarak + 0.5) % 1 - 0.5) * jarak < tebal / 2

    def isi(nama):
        a, b = (round(k * S) for k in JALUR[nama])
        return slice(a, b), (np.arange(b - a) + 0.5) / (b - a)

    baris = UBIN / 26  # satu lipatan panel sayap 0,394 m
    # muka sel: 5 kelompok x 8 sel, garis tembaga di antaranya
    s, u = isi('sel')
    x = u * 4.54
    beda = np.repeat(rng.normal(0, 1, (26, 5)), 5, 0)[(v / (baris / 5)).astype(int) % 130][:, np.minimum((u * 5).astype(int), 4)]
    c = np.array([20, 31, 74]) + beda[..., None] * np.array([2.0, 2.5, 5.0])
    halus = garis(x, 4.54 / 40, 0.018)[None] | garis(v, baris / 5, 0.014)[:, None]
    c = np.where(halus[..., None], [32, 38, 72], c)
    tembaga = garis(x, 4.54 / 5, 0.036)[None] | garis(v, baris, 0.022)[:, None]
    warna[:, s] = np.where(tembaga[..., None], [112, 72, 52], c)
    tinggi[:, s] = -0.7 * tembaga
    # punggung: kapton tembaga-oranye, jalur kabel lebih terang
    s, u = isi('punggung')
    x = u * 4.54
    c = np.array([176, 104, 44]) + acak_mulus(rng, S, 1.0)[:, s][..., None] * np.array([7, 5, 3])
    c = np.where((garis(x, 4.54 / 40, 0.03)[None] | garis(v, baris / 5, 0.02)[:, None])[..., None], c * 0.86, c)
    kabel = garis(x, 4.54 / 5, 0.06)[None] | garis(v, baris, 0.04)[:, None]
    warna[:, s] = np.where(kabel[..., None], [214, 158, 84], c)
    tinggi[:, s] = 0.7 * kabel
    # iROSA: sel gelap di selimut anyaman, tepinya jingga
    s, u = isi('irosa')
    x = u * 2.22
    c = np.array([18, 26, 62]) + rng.normal(0, 1, (S // 8, 1, 1)).repeat(8, 0) * np.array([1.5, 2, 4])
    c = np.where((garis(x, 2.22 / 16, 0.02)[None] | garis(v, 0.16, 0.02)[:, None])[..., None], [34, 38, 68], c)
    warna[:, s] = np.where(((u < 0.05) | (u > 0.95) | (np.abs(u - 0.5) < 0.02))[None, :, None], [136, 76, 54], c)
    s, u = isi('irosa_balik')
    c = np.array([172, 118, 96]) + acak_mulus(rng, S, 0.8)[:, s][..., None] * 5
    warna[:, s] = np.where((garis(u * 2.22, 0.37, 0.04)[None] | garis(v, 0.32, 0.03)[:, None])[..., None], [212, 170, 146], c)
    # radiator: panel putih, pipa halus memanjang, engsel tiap 2,56 m
    s, u = isi('radiator')
    x = u * 3.5
    c = np.full((S, len(u), 3), [226, 227, 224], np.float32) + acak_mulus(rng, S, 1.4)[:, s][..., None] * 2.0
    pipa = garis(x, 3.5 / 11, 0.045)
    c = np.where(pipa[None, :, None], c - 9, c)
    engsel = garis(v, UBIN / 4, 0.07)
    warna[:, s] = np.where(engsel[:, None, None] | ((u < 0.02) | (u > 0.98))[None, :, None], [172, 174, 176], c)
    tinggi[:, s] = 0.5 * pipa[None] - 1.2 * engsel[:, None]
    return np.uint8(np.clip(warna, 0, 255)), normal(cv2.GaussianBlur(tinggi, (0, 0), 0.7), 1.0)
