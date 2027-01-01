"""Bikin ulang semua aset ISS dari file NASA: python3 iss.py (kira-kira 6 menit)

Hasilnya iss.glb, cupola.glb, tempat.json, dan lembar.png. Butuh repo nasa-3d-resources (jalurnya di sumber.py),
npm install di folder ini, terus pip install bpy numpy scipy opencv-python trimesh embreex pillow py7zr playwright.
"""
import subprocess
import sys
from pathlib import Path

# satu langkah satu proses, biar memorinya lepas tiap selesai
for langkah in ('tempat.py', 'stasiun.py', 'cupola.py', 'foto.py'):
    print('==', langkah, flush=True)
    subprocess.run([sys.executable, Path(__file__).parent / langkah], check=True)
