"""Titik kamera buat game, ditulis ke tempat.json."""
import json
import math
from pathlib import Path

# nama: posisi, yaw (0 = depan, 270 = kiri), pitch, sudut pandang kalau bukan 60
TITIK = {
    'cupola': ((0, 0.9, 0.5), 0, -46, 75),
    'luar': ((4.3, 1.2, 2.2), 285, -31),
    'luar-sayap': ((5, 7.5, 9), 288, -35),
    'luar-palet': ((-21.5, 7.2, -1.2), 93, -34),
}


def tulis(jalur=Path(__file__).parent / 'tempat.json'):
    hasil = []
    for nama, (pos, yaw, pitch, *fov) in TITIK.items():
        a, p = math.radians(yaw), math.radians(pitch)
        arah = (math.sin(a) * math.cos(p), math.sin(p), -math.cos(a) * math.cos(p))
        atas = (-math.sin(a) * math.sin(p), math.cos(p), math.cos(a) * math.sin(p))
        hasil.append({'nama': nama, 'pos': list(pos), 'look': [round(o + d, 4) for o, d in zip(pos, arah)], 'up': [round(v, 4) for v in atas], 'fov': fov[0] if fov else 60})
    jalur.write_text(json.dumps(hasil, indent=1))


if __name__ == '__main__':
    tulis()
