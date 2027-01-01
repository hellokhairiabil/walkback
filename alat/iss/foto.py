"""Foto model di Three.js lewat Chrome tanpa layar. Jalanin sendiri: python3 foto.py [folder] buat bikin lembar.png."""
import base64
import functools
import http.server
import io
import json
import subprocess
import threading

from PIL import Image
from playwright.sync_api import sync_playwright

from sumber import DI, KERJA

SURYA = (-0.5, 0.25, 0.83)
UKURAN = ((390, 760), (844, 390), (1280, 720))


class Diam(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class Panggung:
    def __enter__(self):
        subprocess.run([DI / 'node_modules/.bin/esbuild', DI / 'foto.js', '--bundle', '--format=iife', f'--outfile={KERJA / "foto.bundel.js"}', '--log-level=error'], check=True)
        (DI / 'foto.html').write_text('<!doctype html><body style="margin:0"><script src="/kerja/foto.bundel.js"></script>')
        self.server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Diam, directory=DI))
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.pw = sync_playwright().start()
        self.chrome = self.pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        self.hal, self.pesan = self.chrome.new_page(), []
        self.hal.on('console', lambda m: self.pesan.append(f'{m.type}: {m.text}'))
        self.hal.on('pageerror', lambda e: self.pesan.append(f'galat: {e}'))
        self.hal.goto(f'http://127.0.0.1:{self.server.server_port}/foto.html')
        return self

    def __exit__(self, *_):
        self.chrome.close()
        self.pw.stop()
        self.server.shutdown()

    def muat(self, nama):
        self.hal.evaluate('(n) => window.muat(n)', nama)

    def jepret(self, titik, ukuran, skala=1, dalam=False, bayangan=18, surya=SURYA):
        info = self.hal.evaluate('([t, w, h, s, d, m, b]) => window.jepret(t, w, h, s, d, m, b)', [titik, *ukuran, skala, dalam, surya, bayangan])
        data = self.hal.evaluate("document.querySelector('canvas').toDataURL('image/png')")
        return Image.open(io.BytesIO(base64.b64decode(data.split(',')[1]))).convert('RGB'), info


def lembar():
    titik = {t['nama']: t for t in json.loads((DI / 'tempat.json').read_text())}
    lebar, tinggi = sum(w for w, _ in UKURAN) + 40, max(h for _, h in UKURAN)
    kertas = Image.new('RGB', (lebar, 2 * tinggi + 30), (40, 40, 44))
    with Panggung() as p:
        p.muat('iss'), p.muat('cupola')
        for b, nama in enumerate(('cupola', 'luar')):
            x = 10
            for ukuran in UKURAN:
                im, info = p.jepret(titik[nama], ukuran, dalam=nama == 'cupola', bayangan=6 if nama == 'cupola' else 18)
                kertas.paste(im, (x, 10 + b * (tinggi + 10)))
                x += ukuran[0] + 10
            print(nama, info)
        print('pesan browser:', p.pesan or 'nggak ada')
    kertas.save(DI / 'lembar.png')


if __name__ == '__main__':
    lembar()
