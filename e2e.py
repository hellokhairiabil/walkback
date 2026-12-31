"""Tes Walkback di browser beneran. Pakai: python3 e2e.py [folder buat screenshot]

Loop gambarnya dimatiin lewat window.__uji, jadi waktunya dijalanin sendiri dan hasilnya selalu sama.
"""
import functools, http.server, io, math, pathlib, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

PUBLIC = pathlib.Path(__file__).parent / 'public'
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
LAYAR = {'hp kecil': (360, 640), 'hp biasa': (390, 760), 'hp tinggi': (412, 915), 'hp miring': (844, 390), 'laptop': (1280, 720)}
BIASA = LAYAR['hp biasa']
LEBAR = {'siang': 1.954, 'malam': 2.048}  # derajat. Lebar Bumi dari Mare Crisium, 17 Agustus 2045 jam 15.30 WIB dan 15 Juni 2026 jam 11.07 WIB
KIRA_KIRA_BEBAN = 400_000  # segitiga per gambar, biar kuat di HP


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(PUBLIC)))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/'
gagal = []


def cek(nama, ok, detail=''):
    print(('ok    ' if ok else 'GAGAL ') + nama + (f' ({detail})' if detail != '' else ''), flush=True)
    if not ok: gagal.append(nama)


def buka(ukuran=BIASA, dpr=1, hook=True, init='', peta=5, **opsi):
    w, h = ukuran; hp = w != 1280
    page = b.new_context(viewport={'width': w, 'height': h}, screen={'width': w, 'height': h}, device_scale_factor=dpr, has_touch=hp, is_mobile=hp, **opsi).new_page()
    page.salah = []
    page.on('pageerror', lambda e: page.salah.append(str(e)))
    page.on('console', lambda m: page.salah.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
    page.route('**/fonts.g*/**', lambda r: r.abort())
    if hook: page.add_init_script('window.__uji = (a) => { window.U = a; window.T = 0 }')
    if init: page.add_init_script(init)
    page.goto(f'{URL}?peta={peta}')
    if hook: page.wait_for_function('window.U', timeout=60000)
    return page


jalan = lambda page, detik, dt=1 / 60: page.evaluate('([n, dt]) => { for (let i = 0; i < n; i++) { T += dt * 1000; U.tick(dt, T, i === n - 1); } }', [max(1, round(detik / dt)), dt])
S = lambda page: page.evaluate('(({ x, z, vx, vz, alt, o2, zone, mode, falls, got, t, take, end, far }) => ({ x, z, v: Math.hypot(vx, vz), alt, o2, zone, mode, falls, got, t, take, end, far }))(U.S())')
info = lambda page: page.evaluate('U.info()')
fase = lambda page: page.evaluate('document.body.dataset.fase')
taruh = lambda page, **o: page.evaluate('(o) => U.put(o)', o)
teks = lambda page, sel: page.evaluate('(s) => document.querySelector(s).innerText', sel)
kotak = lambda page, sel: page.evaluate('(s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }', sel)
isi = lambda page, sel: page.evaluate('(s) => { const r = document.createRange(); r.selectNodeContents(document.querySelector(s)); const q = r.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }', sel)
simpan = lambda page, nama: OUT and (page.wait_for_timeout(500), page.screenshot(path=str(OUT / f'{nama}.png')))
tabrak = lambda p, q, jarak=0: p[0] < q[2] + jarak and q[0] < p[2] + jarak and p[1] < q[3] + jarak and q[1] < p[3] + jarak
JARI = """([id, tipe, x, y, sel]) => { const el = document.querySelector(sel || '#layar'); el.setPointerCapture = () => {};
  el.dispatchEvent(new PointerEvent('pointer' + tipe, { pointerId: id, pointerType: 'touch', clientX: x, clientY: y, bubbles: true })); }"""
jari = lambda page, id, tipe, x=0, y=0, sel=None: page.evaluate(JARI, [id, tipe, x, y, sel])


def mulai(page):
    """Tantangan oksigen, selalu siang."""
    jalan(page, 0.7); page.locator('#tantangan').click(); page.locator('#mulai').click(); jalan(page, 1.3); page.evaluate('U.go()')


def santai(page, waktu='malam'):
    jalan(page, 0.7); page.locator(f'#judul [data-waktu={waktu}]').click(); page.locator('#santai').click(); jalan(page, 1.3); page.evaluate('U.go()')


def langit(page):
    """Langit di kiri atas layar, jauh dari tombol: rata-rata terangnya (0 sampai 255), sama jumlah piksel seterang bintang."""
    page.wait_for_timeout(400); im = Image.open(io.BytesIO(page.screenshot())).convert('L'); w, h = im.size; px = im.crop((int(w * .08), int(h * .1), int(w * .66), int(h * .55))).tobytes()
    return sum(px) / len(px), sum(v > 70 for v in px)


def sebelah_bumi(page):
    x, y, _ = page.evaluate("U.G.skyPoint('bumi')"); dpr = page.evaluate('devicePixelRatio'); px = Image.open(io.BytesIO(page.screenshot())).convert('L').crop([int(v * dpr) for v in (x + 30, y - 25, x + 80, y + 25)]).tobytes(); return sum(px) / len(px)


def cek_lebar(page, nama, waktu, ukuran):
    for f, mode in ((0, 'biasa'), (1, 'Fokus')):
        px = lebar_bumi(page, f); i = info(page); harus = ukuran[1] * math.tan(math.radians(LEBAR[waktu] / 2)) / math.tan(math.radians(i['fov'] / 2))
        cek(f'{nama}: lebar Bumi di kamera {mode} pas {LEBAR[waktu]} derajat', abs(px - harus) < 0.9, f"{px:.1f} px, hitungan {harus:.1f}, {px * i['mm']:.1f} mm")
    cek(f'{nama}: di Fokus, lebar di layar = ukuran asli', abs(px * i['mm'] - 2 * i['eyeMm'] * math.tan(math.radians(LEBAR[waktu] / 2))) < 0.35)


def lebar_bumi(page, fokus):
    """Arahin kamera pas ke Bumi, warnain Bumi hijau polos, hitung pikselnya."""
    page.evaluate('(f) => { U.look({ yaw: U.G.EARTH_AZ, pitch: U.G.EARTH_EL, focus: f }); U.G.setFlat(1); }', fokus); jalan(page, 1 / 60)
    x, y, _ = page.evaluate("U.G.skyPoint('bumi')")
    im = Image.open(io.BytesIO(page.screenshot())).convert('RGB'); px = im.load(); n = 0; dpr = page.evaluate('devicePixelRatio'); R = 90
    for j in range(max(0, int((y - R) * dpr)), min(im.height, int((y + R) * dpr))):
        for i in range(max(0, int((x - R) * dpr)), min(im.width, int((x + R) * dpr))):
            r, g, bl = px[i, j]; n += g > 90 and g > 2 * r and g > 2 * bl
    page.evaluate('U.G.setFlat(0)')
    return 2 * math.sqrt(n / math.pi) / dpr


with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    # ---------- semua ukuran layar ----------
    for nama, ukuran in LAYAR.items():
        page = buka(ukuran, 2 if ukuran[0] < 1000 else 1); w, h = ukuran
        for mode in ('santai', 'oksigen'):
            if mode == 'oksigen': page.locator('#tantangan').click()
            jalan(page, 2); x, y, _ = page.evaluate("U.G.skyPoint('bumi')"); judul, kartu = isi(page, '#judul .langit'), kotak(page, f'#judul .kartu.mode-{mode}')
            cek(f'{nama}, {mode}: judul, kartu, dan Bumi nggak saling nutupin', not tabrak(judul, kartu) and not tabrak([x - 14, y - 14, x + 14, y + 14], judul) and y > 14 and kartu[3] <= h and kartu[0] >= 0 and kartu[2] <= w, f'Bumi di {x:.0f},{y:.0f}')
            simpan(page, f'{nama} 1 judul {mode}')
            if mode == 'santai': cek(f'{nama}: tulisan tombol Matahari muat, nggak ada jam WIB', page.evaluate("[...document.querySelectorAll('#judul .pilih button')].every((q) => q.scrollWidth <= q.clientWidth)") and 'WIB' not in teks(page, '#judul'))
        page.locator('#balik').click(); mulai(page)
        taruh(page, x=-30, z=-4, o2=64, far=40); page.evaluate('U.look({ free: 1 })'); jalan(page, 2.5)
        x, y, _ = page.evaluate("U.G.skyPoint('bumi')"); bumi = [x - 12, y - 12, x + 12, y + 12]
        K = {'oksigen': kotak(page, '#oksigen'), 'arah': isi(page, '#radio'), 'fokus': kotak(page, '#fokus'), 'lompat': kotak(page, '#lompat'), 'bumi': bumi}
        nabrak = [f'{i}+{j}' for i in K for j in K if i < j and tabrak(K[i], K[j])]
        cek(f'{nama}: pas berhenti, Bumi kelihatan dan nggak ada yang nabrak', not nabrak and 0 < x < w and 0 < y < h * 0.4, ', '.join(nabrak)); simpan(page, nama + ' 2 main')
        cek(f'{nama}: tombol minimal 48 px dan muat di layar', all(K[k][2] - K[k][0] >= 48 and K[k][3] - K[k][1] >= 48 and K[k][2] <= w and K[k][3] <= h for k in ('fokus', 'lompat')))
        beban = page.evaluate('U.G.stats()'); cek(f'{nama}: beban gambar wajar', beban['triangles'] < KIRA_KIRA_BEBAN and beban['calls'] < 180, f"{beban['triangles']} segitiga, {beban['calls']} panggilan")
        cek_lebar(page, nama, 'siang', ukuran)
        cek(f'{nama}: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    # ---------- santai: malam, jeda, ganti ke siang ----------
    for nama in ('hp biasa', 'hp miring', 'laptop'):
        ukuran = LAYAR[nama]; page = buka(ukuran, 2 if ukuran[0] < 1000 else 1); w, h = ukuran; page.wait_for_load_state('networkidle')
        cek(f'{nama}, santai: kredit langit kelihatan', 'ESA/Gaia/DPAC' in teks(page, '.kredit')); santai(page); taruh(page, x=-30, z=-4, far=40); page.evaluate('U.look({ free: 1 })'); jalan(page, 4)
        x, y, _ = page.evaluate("U.G.skyPoint('bumi')"); K = {'jeda': kotak(page, '#menu'), 'fokus': kotak(page, '#fokus'), 'lompat': kotak(page, '#lompat'), 'teleskop': kotak(page, '#teleskop'), 'bumi': [x - 13, y - 13, x + 13, y + 13]}
        nabrak = [f'{i}+{j}' for i in K for j in K if i < j and tabrak(K[i], K[j])]
        cek(f'{nama}, santai: nggak ada bar oksigen, langitnya kosong dari tulisan', not page.locator('#oksigen').is_visible() and teks(page, '#radio') == '' and not nabrak and 0 < x < w and 0 < y < h * 0.4, ', '.join(nabrak)); simpan(page, nama + ' 3 malam')
        hitam = sebelah_bumi(page); cek_lebar(page, nama + ', malam', 'malam', ukuran)
        page.evaluate('U.look({ focus: 0, yaw: 318, pitch: 52 })'); jalan(page, 2); awal = langit(page); jalan(page, 16); gelap = langit(page); simpan(page, nama + ' 4 mata biasa gelap')
        cek(f'{nama}, malam: ngadep Bumi langitnya hitam, nengok ke atas bintangnya makin banyak dan Bima Sakti muncul', hitam < 12 and awal[1] > 5 and gelap[1] > 2 * awal[1] and gelap[0] > awal[0] + 12, f'{hitam:.0f}, lalu {awal[0]:.0f} jadi {gelap[0]:.0f}, bintang {awal[1]} jadi {gelap[1]} piksel')
        page.evaluate('U.look({ yaw: U.G.EARTH_AZ, pitch: U.G.EARTH_EL - 5 })'); jalan(page, 1.5); cek(f'{nama}, malam: lihat Bumi lagi, langsung silau lagi', sebelah_bumi(page) < 14)
        page.locator('#menu').click(); beku = S(page)['t']; jalan(page, 2); cek(f'{nama}, santai: tombol jeda', fase(page) == 'jeda' and S(page)['t'] == beku); simpan(page, nama + ' 5 jeda')
        page.locator('#jeda [data-waktu=siang]').click(); page.locator('#lanjut').click(); taruh(page, x=-2.2, z=3); page.evaluate('U.look({ yaw: 200, pitch: 50 })'); jalan(page, 5); terik = langit(page)
        taruh(page, x=-2.2, z=-3.35); jalan(page, 5); teduh = langit(page); simpan(page, nama + ' 6 bayangan modul'); ajakan = teks(page, '#petunjuk'); taruh(page, x=-2.2, z=3); jalan(page, 1.5); lagi = langit(page)
        cek(f'{nama}, ada Matahari: bintang cuma kelihatan dari bayangan modul', terik[1] == 0 and terik[0] < 1 and teduh[1] > 5 and lagi[1] == 0, f'{terik[1]}, {teduh[1]}, {lagi[1]} piksel'); cek(f'{nama}, ada Matahari: dikasih tau pas masuk bayangan', 'bayangan modul' in ajakan, ajakan)
        page.evaluate('U.look({ yaw: U.G.EARTH_AZ, pitch: U.G.EARTH_EL - 5 })'); jalan(page, 1); simpan(page, nama + ' 7 siang')
        page.locator('#menu').click(); jalan(page, 0.5); page.locator('#keluar').click(); cek(f'{nama}, santai: Ke awal', fase(page) == 'judul' and page.locator('#santai').is_visible())
        cek(f'{nama}, santai: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()
    page = buka(); santai(page); page.evaluate('U.look({ free: 1 })'); jari(page, 1, 'down', 200, 200); jari(page, 1, 'move', 200, 420); jari(page, 1, 'up', 200, 420); tinggi = info(page)['pitch']; jalan(page, 6)
    cek('Lagi lihat bintang di atas: kameranya nggak ditarik balik', tinggi > 20 and abs(info(page)['pitch'] - tinggi) < 1, f'{tinggi:.0f} derajat'); jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 500); jalan(page, 3)
    cek('Begitu lari, kameranya lihat tanah lagi', info(page)['pitch'] < -6); jari(page, 1, 'up'); taruh(page, x=-0.6, z=0.3, vx=0, vz=0, far=50, mode='main'); jalan(page, 1)
    jari(page, 4, 'down', 195, 586, '#tugas'); jalan(page, 3.8); cek('Santai: naik tangga balik ke judul', fase(page) == 'judul' and page.evaluate("document.body.dataset.waktu || document.body.dataset.mode") == 'santai')
    page.locator('#tantangan').click(); siang = page.evaluate('U.G.EARTH_DEG'); page.locator('#balik').click(); cek('Tantangan selalu siang, balik lagi ke malam', siang == LEBAR['siang'] and page.evaluate('U.G.EARTH_DEG') == LEBAR['malam']); page.context.close()

    # ---------- teleskop ----------
    def buka_lensa(page, tunggu=2):
        page.locator('#teleskop').click(); jalan(page, 1); page.wait_for_function(f'U.lens().sharpness >= {tunggu}', timeout=30000); jalan(page, 0.5)
    for nama in ('hp kecil', 'hp biasa', 'hp miring', 'laptop'):
        ukuran = LAYAR[nama]; page = buka(ukuran, 2 if ukuran[0] < 1000 else 1); w, h = ukuran; santai(page); buka_lensa(page); l = page.evaluate('U.lens()'); atur = kotak(page, '#teropong')
        cek(f'{nama}, teleskop: lingkarannya utuh, nggak nabrak tombol', l['cx'] - l['r'] >= 0 and l['cy'] - l['r'] >= 0 and l['cx'] + l['r'] <= w and l['cy'] + l['r'] <= h and not tabrak([l['cx'] - l['r'], l['cy'] - l['r'], l['cx'] + l['r'], l['cy'] + l['r']], atur) and atur[3] <= h and not page.locator('#lompat').evaluate('(q) => +getComputedStyle(q.closest(".main")).opacity'), f"jari-jari {l['r']:.0f}")
        page.evaluate('U.G.setFlat(1)'); jalan(page, 1 / 60); im = Image.open(io.BytesIO(page.screenshot())).convert('RGB'); dpr = page.evaluate('devicePixelRatio'); y = int(l['cy'] * dpr); hijau = [i for i in range(im.width) if (lambda r, g, q: g > 90 and g > 2 * r and g > 2 * q)(*im.getpixel((i, y)))]; page.evaluate('U.G.setFlat(0)')
        i = info(page); harus = min(2 * 5 * i['eyeMm'] * math.tan(math.radians(LEBAR['malam'] / 2)) / i['mm'], 2 * l['r']); cek(f'{nama}, teleskop: di 5 kali, Bumi 5 kali lebih lebar dari di mata', abs(len(hijau) / dpr - harus) < 2.5, f"{len(hijau) / dpr:.0f} px, hitungan {harus:.0f}"); simpan(page, nama + ' 8 teleskop 5 kali')
        page.locator('#zum').focus(); page.keyboard.press('End'); jalan(page, 2.5); cek(f'{nama}, teleskop: penggeser mentok = 60 kali', teks(page, '#kali') == '60 kali', teks(page, '#kali')); simpan(page, nama + ' 9 teleskop 60 kali')
        if nama == 'hp biasa':
            # fotonya jatuh di tempat yang bener: warna di layar dibandingin sama warna di foto, di lintang bujur yang sama
            foto = Image.open(PUBLIC / 'indonesia.webp').convert('L'); layar = Image.open(io.BytesIO(page.screenshot())).convert('L'); titik = [(-9 + 0.23 * a, 106.5 + 0.31 * c) for a in range(16) for c in range(24)]
            pos = page.evaluate('(t) => t.map((q) => U.G.lensPoint(...q))', titik)
            def cocok(geser):
                A, B_ = [], []
                for (la, lo), (px, py, _) in zip(titik, pos):
                    if math.hypot(px - l['cx'], py - l['cy']) < l['r'] * 0.8: A.append(layar.getpixel((int((px + geser) * dpr), int(py * dpr)))); B_.append(foto.getpixel((int((lo - 94) / 48 * foto.width), int((9 - la) / 22 * foto.height))))
                ma, mb = sum(A) / len(A), sum(B_) / len(B_); return sum((p - ma) * (q - mb) for p, q in zip(A, B_)) / math.sqrt(sum((p - ma) ** 2 for p in A) * sum((q - mb) ** 2 for q in B_))
            pas, meleset = cocok(0), cocok(12); cek('Teleskop: Jawa ada di tempat yang bener', pas > 0.9 and pas > meleset + 0.2, f'kecocokan {pas:.2f}, digeser 12 px jadi {meleset:.2f}')
            jkt, sby = page.evaluate('[U.G.lensPoint(-6.2, 106.85), U.G.lensPoint(-7.25, 112.75)]'); cek('Teleskop: jarak Jakarta ke Surabaya di layar sesuai skala', 210 < math.hypot(jkt[0] - sby[0], jkt[1] - sby[1]) < 235, f'{math.hypot(jkt[0] - sby[0], jkt[1] - sby[1]):.0f} px')
            a = page.evaluate('U.lens()'); jari(page, 1, 'down', 200, 300); jari(page, 1, 'move', 260, 300); c = page.evaluate('U.lens()'); cek('Teleskop: digeser, gambarnya nempel di jari', abs((a['x'] - c['x']) / a['perPx'] - 60) < 1.5, f"{(a['x'] - c['x']) / a['perPx']:.1f} px"); jari(page, 1, 'up')
            page.evaluate('U.lens({ x: 0, y: 0 })'); jalan(page, 2); cek('Teleskop: di luar foto dekat, zoom-nya mundur sendiri', teks(page, '#kali') == '22 kali', teks(page, '#kali'))
            page.evaluate('U.lens({ x: 0, y: 0, want: 0 })'); jalan(page, 2); jari(page, 1, 'down', 150, 300); jari(page, 2, 'down', 250, 300); jari(page, 2, 'move', 350, 300); jalan(page, 1); cek('Teleskop: cubit buat deketin', 9 < page.evaluate('U.lens().zoom') < 11, f"{page.evaluate('U.lens().zoom'):.1f} kali"); jari(page, 1, 'up'); jari(page, 2, 'up')
            page.locator('#tutup').click(); jalan(page, 1); cek('Teleskop: Balik, tombolnya muncul lagi', page.locator('#teleskop').is_visible() and page.evaluate('U.lens().k') == 0 and not page.evaluate("'teleskop' in document.body.dataset"))
            page.locator('#teleskop').click(); jalan(page, 1); page.evaluate("() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }"); jalan(page, 0.2); cek('Teleskop: pindah app, jedanya bisa dipencet', fase(page) == 'jeda' and page.evaluate('U.lens().k') == 0); page.locator('#lanjut').click(); jalan(page, 0.2); cek('Teleskop: habis jeda balik ke mata biasa', fase(page) == 'main')
        if nama == 'laptop': page.keyboard.press('Escape'); jalan(page, 1); cek('Laptop: Esc nutup teleskop, bukan jeda', fase(page) == 'main' and page.evaluate('U.lens().k') == 0); page.keyboard.press('t'); jalan(page, 1); cek('Laptop: T buka teleskop', page.evaluate('U.lens().k') == 1)
        cek(f'{nama}, teleskop: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()
    page = buka(); page.route('**/indonesia.webp', lambda r: r.abort()); santai(page); buka_lensa(page, 1); page.wait_for_function("document.getElementById('lensa-info').textContent.startsWith('Foto detailnya gagal')", timeout=20000); page.locator('#zum').focus(); page.keyboard.press('End'); jalan(page, 2.5)
    cek('Foto dekat gagal dimuat: dikasih tau, Bumi utuhnya tetap ada', teks(page, '#kali') == '22 kali', teks(page, '#kali')); page.unroute('**/indonesia.webp'); page.locator('#tutup').click(); jalan(page, 1); buka_lensa(page); cek('Foto dekat dicoba lagi pas dibuka lagi', page.evaluate('U.lens().sharpness') == 2); page.context.close()
    page = buka(); jalan(page, 0.7); page.locator('#tantangan').click(); page.locator('#mulai').click(); jalan(page, 1.3); page.evaluate('U.go()'); jalan(page, 0.5); cek('Tantangan oksigen: nggak ada teleskop', not page.locator('#teleskop').is_visible()); page.context.close()

    # ---------- gerak pakai jempol ----------
    page = buka(); mulai(page)
    jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 572); jalan(page, 3); v = S(page)['v']; cek('Stik setengah: jalan 1 m/detik', 0.85 < v < 1.05, f'{v:.2f}')
    jari(page, 1, 'move', 140, 500); jalan(page, 3); s = S(page); cek('Stik mentok: lari 2 m/detik ke barat', 1.9 < s['v'] < 2.05 and s['x'] < -5, f"{s['v']:.2f}, x {s['x']:.0f}")
    i = info(page); cek('Lari: kamera nunduk lihat tanah', i['pitch'] < -6, f"{i['pitch']:.0f} derajat")
    yaw = i['yaw']; jari(page, 1, 'move', 196, 560); jalan(page, 0.5); cek('Stik dimiringin: belok', info(page)['yaw'] - yaw > 15, f"{info(page)['yaw'] - yaw:.0f} derajat")
    jari(page, 1, 'move', 140, 500); yaw = info(page)['yaw']; jari(page, 2, 'down', 300, 200); jari(page, 2, 'move', 200, 200); jalan(page, 0.3); s = S(page)
    cek('Dua jari: nengok sambil tetap lari', 8 < info(page)['yaw'] - yaw < 12 and s['v'] > 1.5, f"{info(page)['yaw'] - yaw:.0f} derajat, {s['v']:.1f} m/detik"); jari(page, 2, 'up')
    jari(page, 1, 'up'); jalan(page, 2.4); cek('Stik dilepas: berhenti', S(page)['v'] < 0.05)
    page.evaluate('U.look({ yaw: 268, pitch: 15 })'); titik = []
    for x in (-10, -70, -140): taruh(page, x=x, z=x / 5, vx=0, vz=0, o2=90, mode='main'); jalan(page, 1 / 60); titik.append(page.evaluate("U.G.skyPoint('bumi')")[:2])
    cek('Bumi nggak geser di langit biarpun pindah 130 meter', max(math.dist(titik[0], t) for t in titik) < 0.3)
    page.evaluate('U.look({ free: 1 })'); taruh(page, x=-20, z=3, vx=0, vz=0); jalan(page, 1); page.locator('#fokus').click(); jalan(page, 2); x, y, _ = page.evaluate("U.G.skyPoint('bumi')")
    cek('Fokus: kamera nyari Bumi sendiri', abs(x - 180) < 40 and abs(y - 380) < 45 and teks(page, '#fokus') == 'Balik', f'{x:.0f},{y:.0f}'); simpan(page, 'fokus')
    jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 540); jalan(page, 1.5); cek('Jalan lagi: Fokus lepas sendiri', teks(page, '#fokus') == 'Fokus' and abs(info(page)['fov'] - 60) < 1); jari(page, 1, 'up'); jalan(page, 1.5)
    dasar = S(page)['alt']; jari(page, 3, 'down', 0, 0, '#lompat'); tinggi = 0; lama = 0
    for _ in range(110): jalan(page, 1 / 60); a = S(page)['alt'] - dasar; tinggi = max(tinggi, a); lama += a > 0.004
    cek('Lompat: 0,42 meter, melayang 1,45 detik', abs(tinggi - 0.42) < 0.04 and abs(lama / 60 - 1.45) < 0.12, f'{tinggi:.2f} m, {lama / 60:.2f} detik')
    cek('Gerak: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    # ---------- satu ronde sampai pulang ----------
    page = buka(); mulai(page)
    page.evaluate('() => { const k = U.S().map.craters[1], d = Math.hypot(k.spot.x, k.spot.z), u = 1 - 1.5 / d; U.put({ x: k.spot.x * u, z: k.spot.z * u, far: 85, o2: 70 }); U.look({ yaw: 285, pitch: 0, free: 1 }); }'); jalan(page, 1.5)
    x, y, ada = page.evaluate('() => { const k = U.S().map.craters[1].spot; return U.G.worldPoint(k.x, U.R.ground(U.S().map, k.x, k.z), k.z); }'); tugas = kotak(page, '#tugas')
    cek('Di depan batu: batunya kelihatan, tombol Ambil muncul dan nggak nutupin', ada and y < tugas[1] and 'Ambil' in teks(page, '#tugas'), f'batu di {x:.0f},{y:.0f}'); simpan(page, 'ambil')
    jari(page, 4, 'down', 195, 586, '#tugas'); jalan(page, 1.5); setengah = S(page)['take']; jari(page, 4, 'up', 195, 586, '#tugas'); jalan(page, 1.2); s = S(page)
    cek('Ambil dilepas di tengah: batal', 0.4 < setengah < 0.6 and s['take'] == 0 and not s['got'])
    jari(page, 4, 'down', 195, 586, '#tugas'); jalan(page, 3.2); jari(page, 4, 'up', 195, 586, '#tugas'); jalan(page, 0.3); cek('Ambil ditahan 3 detik: dapat 4', S(page)['got'] == [1] and teks(page, '#nilai') == 'Nilai 4' and not page.locator('#tugas').is_visible())
    d = math.hypot(S(page)['x'], S(page)['z']); k, m, isi_bar = (page.evaluate(f"parseFloat(document.getElementById('{q}').style.left)") for q in ('kuning', 'merah', 'merah'))
    need = page.evaluate('(d) => [U.R.needWalk(d), U.R.needRun(d)]', d); cek('Dua tanda ada di tempat yang bener', abs(k - need[0]) < 0.3 and abs(m - need[1]) < 0.3 and m < k, f'merah {m:.0f}%, kuning {k:.0f}%')
    for o2, zona, kata in ((need[0] - 1, 'lari', 'Harus lari pulang'), (need[1] - 1, 'telat', 'Udah lewat batas. Lari!')):
        taruh(page, o2=o2); jalan(page, 0.05); cek(f'Lewat tanda: "{kata}"', page.evaluate('document.body.dataset.tanda') == zona and teks(page, '#status') == kata)
    simpan(page, 'lewat batas'); page.evaluate('window.dulu = U.S().map.seed'); taruh(page, x=-0.6, z=0.3, vx=0, vz=0, o2=30); jalan(page, 0.3); cek('Di tangga: tombol Naik muncul', 'Naik' in teks(page, '#tugas'))
    jari(page, 4, 'down', 195, 586, '#tugas'); jalan(page, 3.6)
    cek('Pulang: nilai 4 dan jadi yang terbaik', fase(page) == 'hasil' and teks(page, '#akhir') == 'Pulang.' and teks(page, '#rincian').split() [:4] == ['Nilai', '4', 'Terbaik', '4'], teks(page, '#sebab')); simpan(page, 'pulang')
    page.locator('#lagi').click(); cek('Tombol yang baru muncul nggak kepencet nggak sengaja', fase(page) == 'hasil')
    jalan(page, 1); page.locator('#lagi').click(); jalan(page, 1.4); s = S(page); cek('Main lagi: peta baru, oksigen penuh', fase(page) == 'main' and page.evaluate('U.S().map.seed !== dulu') and s['o2'] > 99 and not s['got'] and teks(page, '#nilai') == '')

    # ---------- gagal ----------
    taruh(page, x=-70, z=10, vx=0, vz=0, o2=0.3, falls=3, got=[2], far=90); page.evaluate('U.look({ yaw: 120, pitch: -5, free: 1 })'); jalan(page, 1); cek('Oksigen habis: kendali lepas', fase(page) == 'tamat')
    jalan(page, 3); i = info(page); cek('Oksigen habis: kamera nengok ke Bumi', abs((i['yaw'] - 265.55 + 180) % 360 - 180) < 6 and i['pitch'] > 24 and i['view']['y'] - S(page)['alt'] < 1.1, f"{i['yaw']:.0f}, {i['pitch']:.0f}")
    jalan(page, 1.5); cek('Gagal: ada sebabnya, nilai nol, rekor tetap 4', teks(page, '#akhir') == 'Nggak sempet pulang.' and 'jatuh 3 kali' in teks(page, '#sebab') and teks(page, '#rincian').split()[:4] == ['Nilai', '0', 'Terbaik', '4'], teks(page, '#sebab'))
    cek('Satu ronde: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    # ---------- jatuh, jeda, laptop, kurangi gerakan ----------
    SANDUNG = '() => { const o = U.S().map.rocks.filter((q) => q.x < -20 && q.x > -90 && Math.abs(q.z) < 40)[3]; U.put({ x: o.x + 1.2, z: o.z, vx: -2, vz: 0, o2: 80 }); U.look({ yaw: 270, pitch: -9, free: 1 }); }'
    for tenang in (False, True):
        page = buka(**({'reduced_motion': 'reduce'} if tenang else {})); mulai(page); page.evaluate(SANDUNG); jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 500); rendah = 9; miring = 0
        for _ in range(40): jalan(page, 0.1); i = info(page); rendah = min(rendah, i['view']['y'] - S(page)['alt']); miring = max(miring, abs(i['view']['roll']))
        nama = 'Kurangi gerakan, jatuh' if tenang else 'Jatuh'; s = S(page); jari(page, 1, 'up'); jalan(page, 4); i = info(page); tegak = i['view']['y'] - S(page)['alt']
        cek(f'{nama}: kamera turun ke tanah, terus berdiri lagi', s['falls'] == 1 and rendah < 0.7 and abs(tegak - 1.7) < 0.05 and (miring < 0.01 if tenang else miring > 8), f'paling rendah {rendah:.2f} m, miring {miring:.0f} derajat')
        if tenang:
            taruh(page, x=-3, z=0, vx=0, vz=0); jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 572); jalan(page, 2); naik = set()
            for _ in range(20): jalan(page, 0.05); naik.add(round(info(page)['view']['y'] - S(page)['alt'], 3))
            cek('Kurangi gerakan: kamera nggak goyang pas jalan', max(naik) - min(naik) < 0.003)
        page.context.close()
    page = buka(); mulai(page); jalan(page, 1); page.evaluate("() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }"); o2 = S(page)['o2']; jalan(page, 30)
    cek('Pindah app: jeda, oksigen diem', fase(page) == 'jeda' and S(page)['o2'] == o2); page.locator('#lanjut').click(); jalan(page, 1); cek('Lanjut: oksigen jalan lagi, nggak lompat', fase(page) == 'main' and 0.2 < o2 - S(page)['o2'] < 0.5); page.context.close()
    page = buka(LAYAR['laptop']); mulai(page); page.keyboard.down('w'); jalan(page, 2.5); a = S(page)['v']; page.keyboard.down('Shift'); jalan(page, 2.5); s = S(page)['v']; page.keyboard.up('w'); page.keyboard.up('Shift'); yaw = info(page)['yaw']; page.keyboard.down('d'); jalan(page, 0.5); page.keyboard.up('d')
    cek('Laptop: W jalan, Shift lari, D belok', 0.9 < a < 1.05 and s > 1.85 and info(page)['yaw'] - yaw > 30, f'{a:.2f}, {s:.2f}'); jalan(page, 2.5); page.keyboard.press('Space'); jalan(page, 0.5); cek('Laptop: spasi lompat', page.evaluate('U.S().air')); page.context.close()

    # ---------- pesan pas gagal dimuat ----------
    pesan = lambda page: page.locator('#tunggu').inner_text()
    page = buka(hook=False, init='HTMLCanvasElement.prototype.getContext = ((f) => function (t, ...a) { return /webgl/.test(t) ? null : f.call(this, t, ...a); })(HTMLCanvasElement.prototype.getContext)')
    page.wait_for_function('document.getElementById("tunggu").textContent.includes("3D")', timeout=60000); tepi = isi(page, '#tunggu')
    cek('Tanpa 3D: pesannya jelas dan di tengah', pesan(page).startswith('Browser ini nggak bisa nampilin 3D.') and tepi[0] >= 24 and abs(tepi[0] - (390 - tepi[2])) < 2); page.context.close()
    page = b.new_context(viewport={'width': 390, 'height': 760}).new_page(); tahan = []
    page.route('**/fonts.g*/**', lambda r: r.abort()); page.route('**/three.js', lambda r: tahan.append(r)); page.goto(URL, wait_until='commit'); page.wait_for_timeout(1500)
    cek('Font gagal, sisanya masih dimuat: tetap bilang lagi nyiapin', pesan(page) == 'Nyiapin Bulan…', pesan(page))
    tahan[0].abort(); page.wait_for_timeout(500); cek('Internet putus pas dimuat: disuruh cek internet', pesan(page).startswith('Gagal dimuat.'), pesan(page)); page.context.close()

    # ---------- tanpa alat tes, loop asli, jari asli ----------
    page = buka((300, 560), 3, hook=False); page.wait_for_selector('body.siap', timeout=60000); page.wait_for_timeout(1500); page.locator('#tantangan').tap(); page.locator('#mulai').tap(); page.wait_for_function("document.body.dataset.fase === 'main'", timeout=60000)
    cdp = page.context.new_cdp_session(page); cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': 110, 'y': 460}]}); cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': 110, 'y': 390}]})
    page.wait_for_function("parseInt(document.getElementById('persen').textContent) < 97", timeout=60000); ada = page.locator('#stik.ada').count(); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); page.wait_for_timeout(300)
    lebar = page.evaluate("document.getElementById('layar').width"); cek('Loop asli: stik ikut jari, oksigen jalan, nggak ada error', ada and page.locator('#stik.ada').count() == 0 and not page.salah, '; '.join(page.salah)[:200])
    cek('Mesin pelan: ketajaman turun sendiri', lebar < 300 * 2.5, f'{lebar} px dari {300 * 2.5:.0f}'); page.context.close(); b.close()

print(f'\n{len(gagal)} gagal: ' + ', '.join(gagal) if gagal else '\nSemua lolos'); sys.exit(bool(gagal))
