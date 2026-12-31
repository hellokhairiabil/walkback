"""Nyiapin foto Bumi buat game: public/bumi.webp, public/bumi-kecil.webp, public/indonesia.webp, dan angka FOTO di public/langit.js.

Jalanin: pip install numpy scipy pillow && python3 alat/bumi.py foto-epic.png foto-viirs.jpg daratan.json
- foto-epic.png: https://epic.gsfc.nasa.gov/archive/natural/2026/06/15/png/epic_1b_20260615041138.png
- foto-viirs.jpg: NASA Worldview Snapshots, VIIRS NOAA-20 true color, 15 Juni 2026, 13 LS sampai 9 LU, 94 sampai 142 BT
- daratan.json: land-10m dari paket npm world-atlas, diubah jadi daftar poligon [bujur, lintang]
"""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.optimize import minimize

A, B, FAR = 6378.137, 6356.752, 1.5e6  # jari-jari Bumi dan jarak kamera, km
S = 20  # piksel per derajat di peta daratan
WINDOW = (94, 142, -13, 9)  # bujur dan lintang foto dekat
epic, viirs, land = sys.argv[1:4]


def camera(lat, lon, roll):
    la, lo, ro = np.radians([lat, lon, roll])
    c = np.array([np.cos(la) * np.cos(lo), np.cos(la) * np.sin(lo), np.sin(la)])
    r = np.array([-np.sin(lo), np.cos(lo), 0])
    u = np.cross(c, r)
    return c, r * np.cos(ro) + u * np.sin(ro), -r * np.sin(ro) + u * np.cos(ro)


def to_photo(lat, lon, p):
    """lintang dan bujur -> piksel di foto EPIC"""
    c, r, u = camera(*p[:3])
    la, lo = np.radians(lat), np.radians(lon)
    n = A / np.sqrt(1 - (1 - B * B / A / A) * np.sin(la) ** 2)
    P = np.array([n * np.cos(la) * np.cos(lo), n * np.cos(la) * np.sin(lo), n * B * B / A / A * np.sin(la)])
    f = p[5] * np.sqrt(FAR**2 - A**2) / A
    w = FAR - c @ P
    return p[3] + f * (r @ P) / w, p[4] - f * (u @ P) / w


def to_globe(px, py, p):
    """piksel di foto EPIC -> lintang dan bujur"""
    c, r, u = camera(*p[:3])
    f = p[5] * np.sqrt(FAR**2 - A**2) / A
    d = -c[:, None] + r[:, None] * (px - p[3]) / f - u[:, None] * (py - p[4]) / f
    o, q = c * FAR, np.array([1 / A, 1 / A, 1 / B])
    a, b, k = ((d * q[:, None]) ** 2).sum(0), 2 * ((o * q)[:, None] * d * q[:, None]).sum(0), ((o * q) ** 2).sum() - 1
    P = o[:, None] + d * (-b - np.sqrt(np.maximum(b * b - 4 * a * k, 0))) / (2 * a)
    return np.degrees(np.arctan2(P[2] / B**2, np.hypot(P[0], P[1]) / A**2)), np.degrees(np.arctan2(P[1], P[0]))


def find_camera(photo):
    """arah kamera dicari dari fotonya sendiri: garis pantai asli digeser sampai pas sama warnanya"""
    m = Image.new('L', (360 * S, 180 * S), 0)
    d = ImageDraw.Draw(m)
    for poly in json.load(open(land)):
        for k, ring in enumerate(poly):
            d.polygon([((x + 180) * S, (90 - y) * S) for x, y in ring], fill=0 if k else 255)
    m = gaussian_filter(np.asarray(m, np.float32) / 255, 3)
    red = (photo[..., 0] - photo[..., 2]) / (photo.sum(2) + 1)  # daratan lebih merah dari laut
    y, x = np.mgrid[190:1860:3, 190:1860:3].astype(np.float32).reshape(2, -1)
    keep = np.hypot(x - 1024, y - 1023) < 760
    x, y = x[keep], y[keep]
    v = red[y.astype(int), x.astype(int)]
    w = np.clip(1 - (photo.max(2)[y.astype(int), x.astype(int)] - 110) / 70, 0, 1)  # awan tebal nggak ikut dihitung

    def miss(p):
        lat, lon = to_globe(x, y, p)
        t = map_coordinates(m, [(90 - lat) * S, ((lon + 180) % 360) * S], order=1, mode='wrap')
        a, b = t - (t * w).sum() / w.sum(), v - (v * w).sum() / w.sum()
        return -(a * b * w).sum() / np.sqrt((w * a * a).sum() * (w * b * b).sum())

    start = min((miss([la, lo, 0, 1024, 1023, 841]), la, lo) for la in range(0, 40, 5) for lo in range(95, 145, 5))
    x0 = np.array([start[1], start[2], 0, 1024, 1023, 841.0])
    steps = np.vstack([x0, x0 + np.diag([3, 3, 2, 3, 3, 3])])
    r = minimize(miss, x0, method='Nelder-Mead', options=dict(initial_simplex=steps, xatol=1e-3, fatol=1e-7, maxiter=1500))
    return minimize(miss, r.x, method='Nelder-Mead', options=dict(xatol=1e-4, fatol=1e-8, maxiter=1500)).x


linear = lambda a: np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
srgb = lambda a: np.where(a <= 0.0031308, a * 12.92, 1.055 * np.maximum(a, 1e-6) ** (1 / 2.4) - 0.055)
save = lambda a, name, q: Image.fromarray(np.clip(a, 0, 255).round().astype(np.uint8)).save(f'public/{name}', quality=q, method=6)

E = np.asarray(Image.open(epic).convert('RGB'), np.float32)
cam = find_camera(E)
print('kamera: lintang %.3f, bujur %.3f, miring %.3f, tengah %.1f %.1f, jari-jari %.1f px' % tuple(cam))

# 1. Bumi utuh, dipotong pas di pinggirnya
SIDE = 1720
cx, cy, R = cam[3:]
gy, gx = np.mgrid[0:SIDE, 0:SIDE].astype(np.float32)
disc = np.stack([map_coordinates(E[..., k], [gy + cy - SIDE / 2 + 0.5, gx + cx - SIDE / 2 + 0.5], order=3) for k in range(3)], 2)
save(disc, 'bumi.webp', 86)
Image.fromarray(np.clip(disc, 0, 255).round().astype(np.uint8)).resize((512, 512), Image.LANCZOS).save('public/bumi-kecil.webp', quality=88, method=6)
print('FOTO: lat %.3f, lon %.3f, half %.5f' % (cam[0], cam[1], R / SIDE))

# 2. foto dekat: terang dan warnanya disamain ke foto utuh, awannya beda 2 jam jadi yang disamain sebarannya
V = np.asarray(Image.open(viirs).convert('RGB'), np.float32)
h, w = V.shape[:2]
lo0, lo1, la0, la1 = WINDOW
lon, lat = np.meshgrid(lo0 + (lo1 - lo0) * (np.arange(w) + 0.5) / w, la1 - (la1 - la0) * (np.arange(h) + 0.5) / h)
x, y = to_photo(lat.ravel(), lon.ravel(), cam)
ref = np.stack([map_coordinates(E[..., k], [y, x], order=1).reshape(h, w) for k in range(3)], 2)
a, b = linear(V / 255), linear(np.clip(ref, 0, 255) / 255)
soft = np.stack([gaussian_filter(a[..., k], 2.2) for k in range(3)], 2)
q = np.linspace(0, 1, 129)
out = np.stack(
    [np.interp(a[..., k], np.maximum.accumulate(np.quantile(soft[::4, ::4, k], q) + q * 1e-5), np.quantile(b[::4, ::4, k], q)) for k in range(3)], 2
)
top = np.quantile(b.sum(2), 0.985)  # awan paling tebal: putihnya ikut putih di foto utuh, biar nggak kemerahan
white = b[b.sum(2) > top].mean(0)
lum = out.mean(2, keepdims=True)
t = np.clip((lum - 0.2) / 0.2, 0, 1)
out = out * (1 - t) + lum * white / white.mean() * t
out *= 1 + 0.25 * np.clip((a.mean(2, keepdims=True) - 0.5) / 0.5, 0, 1)  # puncak awan yang ketajemannya hilang di foto utuh
save(srgb(out) * 255, 'indonesia.webp', 84)
