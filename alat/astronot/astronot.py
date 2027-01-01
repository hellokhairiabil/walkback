"""Bangun ulang astronot Explorer A7 dari nol dengan satu perintah: python3 astronot.py

Urutan: bentuk -> jaring low-poly dan bobot (rakit) -> atlas dan tekstur (panggang) -> glb -> foto lembar dan pose.
Lama kira-kira 7 menit di 2 inti. Perlu Node untuk pemadat meshopt dan Chrome untuk foto.
"""
import os
import subprocess
import sys

DIR = os.path.dirname(os.path.abspath(__file__))


def main():
    os.makedirs(DIR + '/tmp', exist_ok=True)
    if not os.path.isdir(DIR + '/node_modules/meshoptimizer'):
        subprocess.run(['npm', 'ci', '--no-audit', '--no-fund'], cwd=DIR, check=True)
    for berkas, *isi in (['rakit.py'], ['panggang.py', '2'], ['glb.py'], ['uji/potret3.py', 'lembar', 'pose']):
        subprocess.run([sys.executable, f'{DIR}/{berkas}', *isi], check=True)


if __name__ == '__main__':
    main()
