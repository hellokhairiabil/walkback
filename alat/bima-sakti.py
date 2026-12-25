"""Putar citra langit Gaia EDR3 (koordinat galaksi) jadi langit di atas Mare Crisium: x = azimut 0..360, y = tinggi 90..-8 derajat.

Gambar asal: ESA/Gaia/DPAC, CC BY-SA 3.0 IGO, ucapan terima kasih ke A. Moitinho. Diambil dari paket mw-plot 0.13.1.
Pakai: python3 alat/bima-sakti.py MW_edgeon_edr3_unannotate.jpg   (butuh numpy dan opencv-python, sesudah langit.mjs)
"""
import json, pathlib, sys
import cv2, numpy as np

DI = pathlib.Path(__file__).parent; W, ATAS, BAWAH = 4096, 90.0, -8.0; H = round(W * (ATAS - BAWAH) / 360)
timur, atas, selatan = (np.array(v) for v in json.loads((DI / 'langit.json').read_text()))
im = cv2.imread(sys.argv[1]).astype(np.float32); h, w = im.shape[:2]
im = cv2.GaussianBlur(im, (0, 0), 0.9) * 0.6 + cv2.bilateralFilter(cv2.GaussianBlur(im, (0, 0), 1.0), 5, 14, 2) * 0.4  # bintik paling halus dikurangin, bintangnya digambar sendiri dari katalog
im = cv2.copyMakeBorder(im, 0, 0, 4, 4, cv2.BORDER_WRAP)
az, el = np.meshgrid((np.arange(W) + .5) / W * 2 * np.pi, np.radians(ATAS - (np.arange(H) + .5) / H * (ATAS - BAWAH)))
v = (np.cos(el) * np.sin(az))[..., None] * timur + np.sin(el)[..., None] * atas - (np.cos(el) * np.cos(az))[..., None] * selatan

arah = lambda ra, dec: np.array([np.cos(np.radians(dec)) * np.cos(np.radians(ra)), np.cos(np.radians(dec)) * np.sin(np.radians(ra)), np.sin(np.radians(dec))])
kutub, pusat = arah(192.85948, 27.12825), arah(266.40510, -28.93617); pusat -= kutub * (pusat @ kutub); pusat /= np.linalg.norm(pusat)
bujur, lintang = np.arctan2(v @ np.cross(kutub, pusat), v @ pusat), np.arcsin(np.clip(v @ kutub, -1, 1))
x, y = ((0.5 - bujur / (2 * np.pi)) % 1) * w + 3.5, (0.5 - lintang / np.pi) * h - .5
lin = (cv2.remap(im, x.astype(np.float32), y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) / 255) ** 2.2

terang = lin.mean(2); lantai = np.percentile(terang, 12) * 1.05  # langit kosong dibikin hitam beneran, terus kontrasnya dinaikin. Warnanya tetap
k = 0.5 * (np.clip(terang - lantai, 0, None) / (1 - lantai)) ** 1.35 / np.maximum(terang, 1e-6)
s = np.clip(lin * k[..., None], 0, 1) ** (1 / 2.2)
cv2.imwrite(str(DI.parent / 'public' / 'bima-sakti.webp'), (s * 255 + np.random.default_rng(1).random(s.shape[:2])[..., None] - .5).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
