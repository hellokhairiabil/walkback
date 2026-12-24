"""Tes prototipe di browser beneran. Pakai: python3 e2e.py [folder buat screenshot]

Loop gambarnya dimatiin lewat window.__uji, jadi tiap frame dijalanin sendiri dan hasilnya selalu sama.
"""
import functools, http.server, io, math, pathlib, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

PUBLIC = pathlib.Path(__file__).parent / 'public'
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
LAYAR = {'hp kecil': (360, 640), 'hp biasa': (390, 760), 'hp tinggi': (412, 915), 'hp miring': (844, 390), 'laptop': (1280, 720)}
EARTH_DEG = 1.954  # lebar Bumi dari Mare Crisium, 17 Agustus 2045 jam 15.30 WIB


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(PUBLIC)))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/'
gagal = []


def cek(nama, ok, detail=''):
    print(('ok    ' if ok else 'GAGAL ') + nama + (f' ({detail})' if detail else ''), flush=True)
    if not ok: gagal.append(nama)


def buka(browser, ukuran, dpr=1, hook=True, init='', **opsi):
    w, h = ukuran; hp = w != 1280
    page = browser.new_context(viewport={'width': w, 'height': h}, screen={'width': w, 'height': h}, device_scale_factor=dpr, has_touch=hp, is_mobile=hp, **opsi).new_page()
    page.salah = []
    page.on('pageerror', lambda e: page.salah.append(str(e)))
    page.on('console', lambda m: page.salah.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
    page.route('**/fonts.g*/**', lambda r: r.abort())
    if hook: page.add_init_script('window.__uji = (a) => { window.U = a }')
    if init: page.add_init_script(init)
    page.goto(URL)
    if hook: page.wait_for_function('window.U', timeout=90000); page.wait_for_timeout(300)
    return page


jalan = lambda page, detik, dt=0.02: page.evaluate('([n, dt]) => { for (let i = 0; i < n; i++) U.step(dt, i * dt * 1000); U.draw(); }', [round(detik / dt), dt])
info = lambda page: page.evaluate('U.info()')
kotak = lambda page, sel: page.evaluate('(s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }', sel)
simpan = lambda page, nama: OUT and page.screenshot(path=str(OUT / f'{nama}.png'))


def lebar_bumi(page, fokus):
    """Arahin kamera pas ke Bumi, warnain Bumi hijau polos, hitung pikselnya."""
    page.evaluate('(f) => { const i = U.info(); U.set({ yaw: i.EARTH_AZ, pitch: i.EARTH_EL, focus: f, flat: 1, touched: 1 }); U.step(0, 0); U.draw(); }', fokus)
    im = Image.open(io.BytesIO(page.screenshot())).convert('RGB'); px = im.load(); n = 0
    x, y, _ = info(page)['earth']; dpr = page.evaluate('devicePixelRatio'); R = 90
    for j in range(max(0, int((y - R) * dpr)), min(im.height, int((y + R) * dpr))):
        for i in range(max(0, int((x - R) * dpr)), min(im.width, int((x + R) * dpr))):
            r, g, b = px[i, j]; n += g > 90 and g > 2 * r and g > 2 * b
    page.evaluate('U.set({ flat: 0 })')
    return 2 * math.sqrt(n / math.pi) / dpr


with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    for nama, ukuran in LAYAR.items():
        page = buka(b, ukuran, 2); w, h = ukuran
        jalan(page, 6); i = info(page); x, y, z = i['earth']
        cek(f'{nama}: habis intro Bumi kelihatan, nggak ketutup tulisan', 30 < x < w - 30 and kotak(page, 'header')[3] < y < h * 0.55, f'{x:.0f},{y:.0f}'); simpan(page, nama + ' 1 awal')
        for fokus, mode in ((0, 'biasa'), (1, 'fokus')):
            px = lebar_bumi(page, fokus); i = info(page); harus = h * math.tan(math.radians(EARTH_DEG / 2)) / math.tan(math.radians(i['fov'] / 2))
            cek(f'{nama}: lebar Bumi di kamera {mode} pas {EARTH_DEG} derajat', abs(px - harus) < 0.9, f'{px:.1f} px, hitungan {harus:.1f}, {px * i["mm"]:.1f} mm')
        asli = 2 * i['eyeMm'] * math.tan(math.radians(EARTH_DEG / 2))
        cek(f'{nama}: di Fokus, lebar di layar = ukuran asli', abs(px * i['mm'] - asli) < 0.3, f'{px * i["mm"]:.1f} mm vs {asli:.1f} mm')
        kiri, tengah, kanan, judul = (kotak(page, s) for s in ('#fokus', '#keadaan', '#lompat', 'header'))
        cek(f'{nama}: tombol nggak tabrakan dan muat', kiri[0] >= 0 and kiri[2] <= tengah[0] and tengah[2] <= kanan[0] and kanan[2] <= w and max(kiri[3], tengah[3], kanan[3]) <= h and judul[3] < kiri[1])
        cek(f'{nama}: tombol minimal 48 px', min(kiri[2] - kiri[0], kiri[3] - kiri[1], kanan[2] - kanan[0], kanan[3] - kanan[1]) >= 48)
        cek(f'{nama}: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    page = buka(b, LAYAR['hp biasa']); jalan(page, 6)
    dulu = info(page); page.locator('#fokus').tap(); jalan(page, 2.5); i = info(page)
    cek('Fokus: kamera nyari Bumi sendiri, geser dikit ke kiri buat tempat pembanding', -45 < i['earth'][0] - 195 < 5 and abs(i['earth'][1] - 380) < 40, f"{i['earth'][0]:.0f},{i['earth'][1]:.0f}")
    cek('Fokus: tombolnya jadi Balik', page.locator('#fokus').inner_text() == 'Balik' and page.locator('#fokus').get_attribute('aria-pressed') == 'true')
    cek('Fokus: pembanding Bulan muncul', page.locator('#pembanding.ada').count() == 1); simpan(page, 'hp biasa 2 fokus')
    page.locator('#fokus').tap(); jalan(page, 2.5); i = info(page)
    cek('Balik: pandangan balik ke tempat semula', abs(i['yaw'] - dulu['yaw']) < 0.5 and abs(i['pitch'] - dulu['pitch']) < 0.5 and abs(i['fov'] - i['normal']) < 0.1)

    page.locator('#lompat').tap(); puncak = lama = 0
    for _ in range(300):
        jalan(page, 1 / 120, 1 / 120); y = info(page)['y']; puncak = max(puncak, y); lama += (y > 0) / 120
    cek('Lompat: setinggi dan selama lompatan John Young', abs(puncak - 0.42) < 0.015 and abs(lama - 1.45) < 0.03, f'{puncak:.2f} m, {lama:.2f} detik')
    cek('Lompat: abis mendarat bisa lompat lagi', not info(page)['hop'])

    dulu = info(page)['yaw']; page.mouse.move(300, 300); page.mouse.down(); page.mouse.move(200, 300, steps=4); page.mouse.move(100, 300, steps=4); beda = info(page)['yaw'] - dulu; page.mouse.up()
    cek('Geser 200 px = nengok 16 derajat', 14 < beda < 18, f'{beda:.1f}'); cek('Petunjuk ilang abis disentuh', page.locator('#petunjuk.hilang').count() == 1)
    cek('Interaksi: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    page = buka(b, LAYAR['hp biasa'], reduced_motion='reduce'); awal = info(page); jalan(page, 0.02); tinggi = {round(info(page)['camY'], 5)}
    for _ in range(12): jalan(page, 0.3); tinggi.add(round(info(page)['camY'], 5))
    cek('Kurangi gerakan: tanpa intro, kamera diem', abs(info(page)['yaw'] - awal['yaw']) < 0.01 and len(tinggi) == 1); page.context.close()

    pesan = lambda page: page.locator('#tunggu').inner_text()
    page = buka(b, LAYAR['hp biasa'], hook=False, init='HTMLCanvasElement.prototype.getContext = ((f) => function (t, ...a) { return /webgl/.test(t) ? null : f.call(this, t, ...a); })(HTMLCanvasElement.prototype.getContext)')
    page.wait_for_function('document.getElementById("tunggu").textContent.includes("3D")', timeout=60000)
    cek('Tanpa 3D: pesannya jelas dan nggak nyebut HP', pesan(page).startswith('Browser ini nggak bisa nampilin 3D.'))
    tepi = page.evaluate('() => { const r = document.createRange(); r.selectNodeContents(document.getElementById("tunggu")); const b = r.getBoundingClientRect(); return [b.left, innerWidth - b.right]; }')
    cek('Pesan: di tengah, nggak nempel pinggir', min(tepi) >= 24 and abs(tepi[0] - tepi[1]) < 2, f'{tepi[0]:.0f} dan {tepi[1]:.0f} px'); simpan(page, 'pesan'); page.context.close()

    page = b.new_context(viewport={'width': 390, 'height': 760}).new_page(); tahan = []
    page.route('**/fonts.g*/**', lambda r: r.abort()); page.route('**/three.js', lambda r: tahan.append(r)); page.goto(URL, wait_until='commit'); page.wait_for_timeout(1500)
    cek('Font gagal, sisanya masih dimuat: tetap bilang lagi nyiapin', pesan(page) == 'Nyiapin Bulan…', pesan(page))
    tahan[0].abort(); page.wait_for_timeout(500)
    cek('Internet putus pas dimuat: disuruh cek internet', pesan(page).startswith('Gagal dimuat.'), pesan(page)); page.context.close()

    page = buka(b, (300, 560), hook=False); page.wait_for_selector('body.siap', timeout=90000); page.wait_for_timeout(6000)
    cek('Jalan normal tanpa alat tes: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close(); b.close()

print(f'\n{len(gagal)} gagal' if gagal else '\nSemua lolos'); sys.exit(bool(gagal))
