"""Potret astronot.glb di three.js lewat Chrome tanpa kepala. Pakai: python3 uji/potret3.py [lembar] [pose] [info] [lubang]"""
import functools
import http.server
import io
import json
import os
import sys
import threading
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Diam(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class Studio:
    def __enter__(s):
        s.srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Diam, directory=DIR))
        threading.Thread(target=s.srv.serve_forever, daemon=True).start()
        s.pw = sync_playwright().start()
        s.br = s.pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        s.hal = s.br.new_page(viewport=dict(width=920, height=920))
        s.pesan = []
        s.hal.on('console', lambda m: s.pesan.append(m.text))
        s.hal.on('pageerror', lambda m: s.pesan.append('GALAT ' + str(m)))
        s.hal.goto(f'http://127.0.0.1:{s.srv.server_address[1]}/uji/halaman.html')
        s.hal.wait_for_function('window.siap', timeout=90000)
        return s

    def __exit__(s, *a):
        s.br.close()
        s.pw.stop()
        s.srv.shutdown()

    def foto(s, **o):
        s.hal.evaluate('o => window.atur(o)', o)
        w, h = o.get('w', 560), o.get('h', 900)
        return Image.open(io.BytesIO(s.hal.screenshot(clip=dict(x=0, y=0, width=w, height=h), timeout=90000))).convert('RGB')


def jejer(ims):
    k = Image.new('RGB', (sum(i.width for i in ims), max(i.height for i in ims)))
    x = 0
    for i in ims:
        k.paste(i, (x, 0))
        x += i.width
    return k


SUDUT = (0, 36, 90, 217, 180)


def arah(a, q):
    r = -np.radians(a - q)
    return float(np.sin(r)), float(np.cos(r))


def lampu_studio(a):
    out = []
    for q, t, k, w, b in ((35, .9, 2.0, 0xfff6ec, 1), (-150, .55, 2.6, 0xe8f0ff, 0), (130, .5, 2.6, 0xffffff, 0), (-60, .2, .5, 0xffffff, 0)):
        x, z = arah(a, q)
        out.append([x, t, z, k, w, b])
    return out


def mata(a, D=5.0, y=1.1):
    x, z = arah(a, 0)
    return [x * D, y, z * D]


POSE = {
    'langkah': dict(pose=dict(thighL=[-35, 0, 0], shinL=[60, 0, 0], thighR=[14, 0, 0], shinR=[12, 0, 0], footL=[-8, 0, 0], armL=[22, 0, 0], armR=[-24, 0, 0], forearmL=[-14, 0, 0], forearmR=[-24, 0, 0]), a=62),
    'lengan 90': dict(pose=dict(armL=[-90, 0, 0], armR=[0, 0, -75]), a=-28),
    'siku 100': dict(pose=dict(armL=[-28, 0, 0], forearmL=[-100, 0, 0], armR=[-12, 0, 0], forearmR=[-100, 0, 0]), a=-40),
    'jongkok': dict(pose=dict(hips=[14, 0, 0], thighL=[-95, 0, 8], shinL=[120, 0, 0], footL=[-32, 0, 0], thighR=[-95, 0, -8], shinR=[120, 0, 0], footR=[-32, 0, 0], armL=[-42, 0, 0], forearmL=[-45, 0, 0], armR=[-42, 0, 0], forearmR=[-45, 0, 0]), a=55),
    'nunduk': dict(pose=dict(head=[32, 0, 0], chest=[8, 0, 0], spine=[6, 0, 0], armL=[-8, 0, 0], armR=[-8, 0, 0], forearmL=[-20, 0, 0], forearmR=[-20, 0, 0]), a=48)}


def main(apa):
    with Studio() as st:
        if 'info' in apa:
            st.foto()
            d = st.hal.evaluate('window.info()')
            print('\n'.join(json.dumps(q) for q in d['d']), '\nkotak', d['kotak'], 'panggilan gambar', d['panggil'])
        if 'lubang' in apa:
            sudut = [(float(np.radians(a)), float(np.radians(t))) for t in (-25, 5, 40) for a in range(0, 360, 30)]
            for n, p in dict(tegak=dict(pose={}), **POSE).items():
                d = st.hal.evaluate('([o, a]) => window.lubang(o, a)', [dict(w=700, h=900, pose=p['pose']), sudut])
                print(f'lubang {n}: {sum(q[2] for q in d)} piksel di {len(d)} dari {len(sudut)} arah; terburuk (arah, tinggi, piksel, x, y, z)', sorted(d, key=lambda q: -q[2])[:4])
            n = 0
            for t in (25, 50, 80):
                for a in (-50, 0, 50):
                    q, h = np.radians(t), np.radians(a)
                    m = [0, 1.71, .10 + .15 * t / 80]
                    g = np.asarray(st.foto(w=600, h=800, fov=75, mata=m, tuju=[m[0] + float(np.sin(h) * np.cos(q)), m[1] - float(np.sin(q)), m[2] + float(np.cos(h) * np.cos(q))], cek=True, sembunyi=['helm', 'visor'], pose={}))
                    n += int(((g[..., 0] > 200) & (g[..., 1] < 60)).sum())
            print('lubang dari mata:', n, 'piksel di 9 arah')
        if 'lembar' in apa:
            jejer([st.foto(w=520, h=900, fov=23.4, mata=mata(a), tuju=[0, .955, 0], lampu=lampu_studio(a), env=.35, latar=0x1c1d21, paparan=.95) for a in SUDUT]).save(DIR + '/lembar.png')
        if 'pose' in apa:
            jejer([st.foto(w=560, h=900, fov=25, mata=mata(p['a'], y=1.25), tuju=[0, .95, 0], lampu=lampu_studio(p['a']), env=.35, latar=0x1c1d21, paparan=.95, pose=p['pose'], napak=True, lantai=True) for p in POSE.values()]).save(DIR + '/pose.png')
        print('\n'.join(q for q in st.pesan if 'GPU stall' not in q)[:1500])


if __name__ == '__main__':
    main(sys.argv[1:] or ['lembar', 'pose', 'info'])
