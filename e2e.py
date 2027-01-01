"""Tes Walkback di browser beneran. Pakai: python3 e2e.py [folder buat screenshot] [bagian yang mau dites]

Tanpa nama bagian, semuanya dites. Loop gambarnya dimatiin lewat window.__uji, jadi waktunya dijalanin sendiri dan hasilnya selalu sama.
"""
import functools, http.server, io, math, pathlib, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

PUBLIC = pathlib.Path(__file__).parent / 'public'
BAGIAN = {}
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


def buka(ukuran=BIASA, dpr=1, hook=True, init='', peta=5, model=None, **opsi):
    w, h = ukuran; hp = w != 1280
    page = b.new_context(viewport={'width': w, 'height': h}, screen={'width': w, 'height': h}, device_scale_factor=dpr, has_touch=hp, is_mobile=hp, **opsi).new_page()
    page.salah = []
    page.on('pageerror', lambda e: page.salah.append(str(e)))
    page.on('console', lambda m: page.salah.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
    page.route('**/fonts.g*/**', lambda r: r.abort())
    if hook: page.add_init_script('window.__uji = (a) => { window.U = a; window.T = 0 }')
    if init: page.add_init_script(init)
    if model: page.route('**/astronot.glb', model)
    page.goto(f'{URL}?peta={peta}')
    if hook: page.wait_for_function('window.U', timeout=60000)
    if hook and not model: page.wait_for_function('U.G.astronaut.state', timeout=60000)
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


def bagian(f): BAGIAN[f.__name__] = f; return f

# ---------- semua ukuran layar ----------
@bagian
def layar():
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
@bagian
def santai_malam():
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
@bagian
def teleskop():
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

# ---------- stasiun luar angkasa ----------
@bagian
def stasiun():
    St = lambda page, js: page.evaluate(f'U.St().{js}')
    maju = lambda page, detik: jalan(page, detik, 0.1)
    def siap(page):
        jalan(page, 0.7); page.locator('#judul [data-tujuan=stasiun]').click(); page.wait_for_function("U.St() && U.St().ready() && !document.getElementById('santai').disabled", timeout=60000); maju(page, 2)
    def masuk(page, jam='siang'):
        siap(page); page.locator(f'#judul [data-jam={jam}]').click(); page.locator('#santai').click(); maju(page, 2)
    def lihat(page, t, tempat=None):
        """Dari luar stasiun, lurus lihat ke satu tempat di Bumi (kosong: pas di bawah). Hasilnya gambar layar yang hitam putih."""
        page.evaluate("([t, p]) => { const s = U.St(); s.set({ spot: 'luar' }); s.now.t = t; s.now.fov = 60; s.tick(0); s.aim(...(p || s.below())) }", [t, tempat]); maju(page, 0.1); page.evaluate('() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 50))))'); return Image.open(io.BytesIO(page.screenshot())).convert('L')
    rata = lambda im, k: (lambda q: sum(q) / len(q))(im.crop([int(v) for v in k]).tobytes())
    for nama, ukuran in LAYAR.items():
        page = buka(ukuran, 2 if ukuran[0] < 1000 else 1); w, h = ukuran; siap(page); judul, kartu = isi(page, '#judul .langit'), kotak(page, '#judul .kartu.mode-santai')
        cek(f'{nama}, stasiun: judul dan kartu muat, tulisan tombolnya nggak kepotong', not tabrak(judul, kartu) and judul[1] >= 0 and kartu[1] >= 0 and kartu[3] <= h and page.evaluate("[...document.querySelectorAll('#judul .kartu.mode-santai button')].filter((q) => q.offsetWidth).every((q) => q.scrollWidth <= q.clientWidth)")); simpan(page, nama + ' s1 judul')
        page.locator('#santai').click(); maju(page, 2); K = {'jeda': kotak(page, '#menu'), 'pindah': kotak(page, '#pindah')}
        cek(f'{nama}, stasiun: cuma ada tombol Jeda dan Keluar, muat dan gampang dipencet', all(k[2] - k[0] >= 44 and k[3] - k[1] >= 44 and k[0] >= 0 and k[1] >= 0 and k[2] <= w and k[3] <= h for k in K.values()) and not tabrak(*K.values()) and not any(page.locator(q).is_visible() for q in ('#fokus', '#lompat', '#teleskop', '#oksigen', '#tugas')) and teks(page, '#radio') == '' and not page.locator('#tanda.ada').count())
        page.evaluate("document.getElementById('petunjuk').classList.remove('ada')"); simpan(page, nama + ' s2 cupola'); beban = page.evaluate('U.G.stats()'); page.locator('#pindah').click(); maju(page, 1); luar = page.evaluate('U.G.stats()'); simpan(page, nama + ' s3 luar')
        cek(f'{nama}, stasiun: beban gambar wajar', max(beban['triangles'], luar['triangles']) < KIRA_KIRA_BEBAN and max(beban['calls'], luar['calls']) < 180, f"dalam {beban['triangles']} segitiga dan {beban['calls']} panggilan, luar {luar['triangles']} dan {luar['calls']}")
        cek(f'{nama}, stasiun: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    page = buka(dpr=2); masuk(page); w, h = BIASA
    # awannya jatuh di tempat yang bener: terang di layar dibandingin sama peta awan di lintang bujur yang sama
    im = lihat(page, 170); awan = Image.open(PUBLIC / 'orbit/dekat-awan.webp').convert('L'); la0, lo0 = St(page, 'below()'); titik = [(la0 + 0.09 * a, lo0 + 0.09 * c) for a in range(-14, 15) for c in range(-9, 10)]
    pos = page.evaluate('(t) => t.map((q) => U.St().onScreen(...q))', titik)
    def cocok(gx, gy):
        A, B_ = [], []
        for (la, lo), (px, py, ada) in zip(titik, pos):
            if ada and 20 < px < w - 20 and 90 < py < h - 170: A.append(rata(im, [2 * (px + gx) - 3, 2 * (py + gy) - 3, 2 * (px + gx) + 3, 2 * (py + gy) + 3])); B_.append(awan.getpixel((int((lo - 103) / 22 * awan.width), int((8 - la) / 22 * awan.height))))
        ma, mb = sum(A) / len(A), sum(B_) / len(B_); return sum((p - ma) * (q - mb) for p, q in zip(A, B_)) / math.sqrt(sum((p - ma) ** 2 for p in A) * sum((q - mb) ** 2 for q in B_)), len(A)
    (pas, n), meleset = cocok(0, 0), max(cocok(gx, gy)[0] for gx, gy in ((25, 0), (-25, 0), (0, 25), (0, -25))); cek('Stasiun: awan ada di lintang bujur yang bener', n > 150 and pas > 0.6 and pas > meleset + 0.2, f'kecocokan {pas:.2f}, digeser 25 px paling tinggi {meleset:.2f}, {n} titik')
    a, c = St(page, 'below()'), None; maju(page, 10); c = St(page, 'below()'); laju = math.hypot((c[0] - a[0]) * 111.2, (c[1] - a[1]) * 110.5) / 10; cek('Stasiun: jalan 6,9 km per detik ke timur laut', 6.7 < laju < 7.1 and c[0] > a[0] and c[1] > a[1], f'{laju:.2f} km/detik')
    page.evaluate("U.St().set({ spot: 'cupola' })"); maju(page, 0.1); la, lo = St(page, 'below()'); St(page, f'aim({la}, {lo})'); maju(page, 0.1); a = St(page, f'onScreen({la}, {lo})'); page.evaluate('U.St().now.t -= 0.1'); jari(page, 1, 'down', 200, 380); jari(page, 1, 'move', 240, 380); maju(page, 0.1); c = St(page, f'onScreen({la}, {lo})'); jari(page, 1, 'up')
    cek('Stasiun: digeser, Bumi-nya ikut jari', abs(c[0] - a[0] - 40) < 2.5, f'{c[0] - a[0]:.0f} px dari 40')
    fov = St(page, 'now.fov'); jari(page, 1, 'down', 150, 300); jari(page, 2, 'down', 250, 300); jari(page, 2, 'move', 350, 300); maju(page, 0.1); dekat = St(page, 'now.fov'); jari(page, 2, 'move', 900, 300); mentok = St(page, 'now.fov'); jari(page, 1, 'up'); jari(page, 2, 'up'); cek('Stasiun: cubit buat deketin, ada batasnya', abs(dekat - fov / 2) < 1 and mentok >= 22, f'{fov:.0f}, {dekat:.0f}, {mentok:.0f} derajat')
    page.locator('#pindah').click(); maju(page, 0.2); luar = St(page, 'now.spot'), teks(page, '#pindah'); page.locator('#pindah').click(); maju(page, 0.2); cek('Stasiun: Keluar dan Masuk', luar == ('luar', 'Masuk') and St(page, 'now.spot') == 'cupola' and teks(page, '#pindah') == 'Keluar')
    page.locator('#menu').click(); t = St(page, 'now.t'); maju(page, 3); beku = St(page, 'now.t') == t; page.locator('#jeda [data-jam=malam]').click(); page.locator('#lanjut').click(); maju(page, 0.5); cek('Stasiun: jeda, ganti jam, lanjut', beku and fase(page) == 'main' and St(page, 'now.hour') == 'malam' and St(page, 'now.sunUp') < -20, f"Matahari {St(page, 'now.sunUp'):.0f} derajat")
    page.evaluate('U.St().now.t = 361'); maju(page, 1); gelap = St(page, 'now.fade'); maju(page, 3); cek('Stasiun: habis satu lewatan, gelap sebentar terus balik ke awal', gelap < 0.8 and St(page, 'now.t') < 5 and St(page, 'now.fade') > 0.9, f"{gelap:.2f}, lalu {St(page, 'now.fade'):.2f}")
    page.evaluate("() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }"); cek('Stasiun: pindah app, jeda sendiri', fase(page) == 'jeda'); maju(page, 0.5); page.locator('#keluar').click(); maju(page, 0.5); cek('Stasiun: Ke awal, pilihannya tetap di stasiun', fase(page) == 'judul' and page.evaluate('document.body.dataset.tempat') == 'stasiun')
    page.locator('#judul [data-tujuan=bulan]').click(); jalan(page, 0.7); page.locator('#santai').click(); jalan(page, 1.3); page.evaluate('U.go()'); jalan(page, 1); cek_lebar(page, 'Balik ke Bulan', 'malam', BIASA); cek('Balik ke Bulan: tombolnya balik lagi', page.locator('#lompat').is_visible() and page.locator('#teleskop').is_visible() and not page.locator('#pindah').is_visible())
    cek('Stasiun: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    # siang, senja, malam
    KOTA = {'Semarang': (-6.97, 110.42), 'Jakarta': (-6.2, 106.85), 'Surabaya': (-7.25, 112.75)}; terang, kilat = {}, {}; page = buka(dpr=2); masuk(page)
    for jam in ('siang', 'senja', 'malam'):
        page.evaluate(f"U.St().set({{ hour: '{jam}' }})"); terang[jam] = rata(lihat(page, 95), (40, 180, 740, 1150)); simpan(page, 'stasiun bawah ' + jam)
        kilat[jam] = sum(page.evaluate("() => { const n = []; for (let i = 0; i < 300; i++) { T += 100; U.tick(0.1, T, false); n.push(U.St().now.flash > 0.2); } return n; }"))
    cek('Stasiun: siang terang, senja dan malam gelap', min(terang['siang'] / max(1, terang[q]) for q in ('senja', 'malam')) > 2, ', '.join(f'{k} {v:.0f}' for k, v in terang.items())); cek('Stasiun: petir cuma pas gelap', kilat['siang'] == 0 and kilat['malam'] > 5, f'{kilat}')
    nyala = {}
    for nama, tempat in KOTA.items():
        im = lihat(page, 95, tempat); x, y, _ = St(page, f'onScreen({tempat[0]}, {tempat[1]})'); nyala[nama] = max(im.crop([int(v) for v in (2 * x - 24, 2 * y - 24, 2 * x + 24, 2 * y + 24)]).tobytes()); simpan(page, 'stasiun malam ' + nama)
    cek('Stasiun: malam, lampu kotanya nyala di tempat yang bener', all(v > 120 for v in nyala.values()), f'{nyala}')
    cek('Siang, senja, malam: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    page = buka(); page.route('**/orbit/iss.glb', lambda r: r.abort()); jalan(page, 0.7); page.locator('#judul [data-tujuan=stasiun]').click(); page.wait_for_function("document.getElementById('tanggal').textContent.startsWith('Gagal dimuat')", timeout=60000); mati = page.locator('#santai').is_disabled()
    page.locator('#judul [data-tujuan=bulan]').click(); hidup = not page.locator('#santai').is_disabled(); page.unroute('**/orbit/iss.glb'); siap(page); cek('Stasiun gagal dimuat: dikasih tau, Bulan tetap bisa, terus bisa dicoba lagi', mati and hidup and page.evaluate('U.St().ready()')); page.context.close()
    page = buka(); jalan(page, 0.7); page.locator('#judul [data-tujuan=stasiun]').click(); page.locator('#judul [data-tujuan=bulan]').click(); page.wait_for_function('U.St() && U.St().ready()', timeout=60000); jalan(page, 0.5); cek('Berubah pikiran pas lagi dimuat: tetap di Bulan', page.evaluate('document.body.dataset.tempat') == 'bulan' and 'Bumi' in teks(page, '#tanggal') and 'MB' not in teks(page, '#tanggal') and not page.salah); page.context.close()
    page = buka(reduced_motion='reduce'); masuk(page); a = St(page, 'eye()'); maju(page, 3); cek('Kurangi gerakan: di stasiun kameranya diem', a == St(page, 'eye()')); page.context.close()
    page = buka(LAYAR['laptop']); masuk(page); page.keyboard.down('ArrowRight'); maju(page, 0.5); page.keyboard.up('ArrowRight'); a = St(page, 'now.yaw'); page.keyboard.press('Escape'); cek('Laptop di stasiun: panah buat nengok, Esc buat jeda', a > 5 and fase(page) == 'jeda', f'{a:.0f} derajat'); page.context.close()

# ---------- gerak pakai jempol ----------
@bagian
def gerak():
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
@bagian
def ronde():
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
@bagian
def jatuh():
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
@bagian
def pesan_gagal():
    pesan = lambda page: page.locator('#tunggu').inner_text()
    page = buka(hook=False, init='HTMLCanvasElement.prototype.getContext = ((f) => function (t, ...a) { return /webgl/.test(t) ? null : f.call(this, t, ...a); })(HTMLCanvasElement.prototype.getContext)')
    page.wait_for_function('document.getElementById("tunggu").textContent.includes("3D")', timeout=60000); tepi = isi(page, '#tunggu')
    cek('Tanpa 3D: pesannya jelas dan di tengah', pesan(page).startswith('Browser ini nggak bisa nampilin 3D.') and tepi[0] >= 24 and abs(tepi[0] - (390 - tepi[2])) < 2); page.context.close()
    page = b.new_context(viewport={'width': 390, 'height': 760}).new_page(); tahan = []
    page.route('**/fonts.g*/**', lambda r: r.abort()); page.route('**/three.js', lambda r: tahan.append(r)); page.goto(URL, wait_until='commit'); page.wait_for_timeout(1500)
    cek('Font gagal, sisanya masih dimuat: tetap bilang lagi nyiapin', pesan(page) == 'Nyiapin Bulan…', pesan(page))
    tahan[0].abort(); page.wait_for_timeout(500); cek('Internet putus pas dimuat: disuruh cek internet', pesan(page).startswith('Gagal dimuat.'), pesan(page)); page.context.close()

# ---------- astronot: layar judul, badan sendiri, bayangannya ----------
# titik-titik modelnya di layar, sepatunya dibanding tanah, dan jaraknya ke kamera
ASTRONOT = """() => { const { meshes, body } = U.G.astronaut, map = U.S().map, v = U.G.astronaut.root.position.clone(), kam = U.info().view, b = [9e9, 9e9, -9e9, -9e9], sol = { L: 9, R: 9 }; let dekat = 9;
  for (const m of [...meshes.badan, ...meshes.helm]) { const { skinIndex: j, skinWeight: w, position: p } = m.geometry.attributes, tulang = m.skeleton.bones;
    for (let i = 0; i < p.count; i += 1) { const kaki = p.getY(i) < 0.012 && w.getX(i) > 0.5 && tulang[j.getX(i)].name; if (!kaki && i % 5) continue;
      m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); const [x, y] = U.G.worldPoint(v.x, v.y, v.z); b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y);
      m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); if (kaki) sol[kaki.at(-1)] = Math.min(sol[kaki.at(-1)], v.y - U.R.ground(map, v.x, v.z)); if (meshes.badan.includes(m)) dekat = Math.min(dekat, Math.hypot(v.x - kam.x, v.y - kam.y, v.z - kam.z)); } }
  return { kotak: b, sol, napak: body.sides.map((o) => o.foot.on), dekat, helm: meshes.helm[0].visible || meshes.visor[0].visible }; }"""
foto = lambda page: (page.wait_for_timeout(120), Image.open(io.BytesIO(page.screenshot())).convert('L'))[1]


@bagian
def astronot():
    for nama, ukuran in LAYAR.items():
        page = buka(ukuran); w, h = ukuran
        for mode in ('malam', 'siang', 'oksigen'):
            page.locator('#tantangan').click() if mode == 'oksigen' else page.locator(f'#judul [data-waktu={mode}]').click()
            page.wait_for_timeout(500); jalan(page, 1, 1 / 30); a = page.evaluate(ASTRONOT); q = a['kotak']; x, y, _ = page.evaluate("U.G.skyPoint('bumi')")
            tulisan, kartu, bumi = isi(page, '#judul .langit'), kotak(page, f"#judul .kartu.mode-{'oksigen' if mode == 'oksigen' else 'santai'}"), [x - 13, y - 13, x + 13, y + 13]
            nabrak = [n for n, k in (('tulisan', tulisan), ('kartu', kartu), ('Bumi', bumi)) if tabrak(q, k)] + [n for n, k in (('Bumi+tulisan', tulisan), ('Bumi+kartu', kartu)) if tabrak(bumi, k)]
            beban = page.evaluate('U.G.stats()'); simpan(page, f'{nama} astronot {mode}'); ada = foto(page); page.evaluate('() => { U.G.astronaut.root.visible = false; U.G.wake(); U.G.draw() }'); hilang = foto(page); page.evaluate('() => { U.G.astronaut.root.visible = true; U.G.wake() }')
            k = [int(v) for v in q]; beda = sum(abs(p - r) > (12 if mode != 'malam' else 5) for p, r in zip(ada.crop(k).tobytes(), hilang.crop(k).tobytes())) / max(1, (k[2] - k[0]) * (k[3] - k[1]))
            cek(f'{nama}, {mode}: astronotnya kelihatan utuh, nggak nutupin tulisan, kartu, atau Bumi', not nabrak and 0 <= q[0] and q[2] <= w and 0 <= q[1] and q[3] <= h and 0.26 * h < q[3] - q[1] < 0.55 * h and beda > (0.3 if mode != 'malam' else 0.2), f"tinggi {(q[3] - q[1]) / h:.2f} layar, kelihatan {beda:.0%} kotaknya {', '.join(nabrak)}")
            cek(f'{nama}, {mode}: sepatunya napak', all(abs(v) < 0.03 for v in a['sol'].values()), f"{a['sol']['L'] * 100:.1f} dan {a['sol']['R'] * 100:.1f} cm")
            cek(f'{nama}, {mode}: beban layar judul wajar', beban['triangles'] < KIRA_KIRA_BEBAN and beban['calls'] < 180, f"{beban['triangles']} segitiga, {beban['calls']} panggilan")
        cek(f'{nama}, astronot: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    # mulai: kameranya terbang ke belakang helm, gelap, terus kebuka dari dalam helm
    gelap = lambda page: float(page.evaluate("getComputedStyle(document.getElementById('helm')).getPropertyValue('--gelap')") or 0)
    kepala = lambda page: page.evaluate('() => { const v = U.info().view, m = U.man; return Math.hypot(v.x - m.x, v.y - m.y - 1.7, v.z - m.z) }')
    page = buka(); jalan(page, 1, 1 / 30); jauh = kepala(page); page.locator('#santai').click(); jalan(page, 0.45); tengah, terang, luar = kepala(page), gelap(page), page.evaluate(ASTRONOT)['helm']; jalan(page, 0.32); dekat, pas = kepala(page), gelap(page); jalan(page, 0.1); dalam = page.evaluate(ASTRONOT)['helm']; jalan(page, 0.6)
    cek('Mulai: kameranya terbang ke helm, gelap sebentar, terus dilihat dari dalam', jauh > tengah + 0.5 and tengah > dekat + 0.5 and dekat < 1 and terang < 0.05 and pas > 0.95 and luar and not dalam and fase(page) == 'main' and gelap(page) == 0 and kepala(page) < 0.1, f'{jauh:.1f}, {tengah:.1f}, {dekat:.1f} m, gelap {pas:.2f}'); page.context.close()
    page = buka(reduced_motion='reduce'); jalan(page, 1, 1 / 30); page.locator('#santai').click(); jalan(page, 1 / 60); langsung = kepala(page); jalan(page, 0.1); cek('Kurangi gerakan: langsung pindah ke dalam helm, nggak terbang', langsung < 0.1 and fase(page) == 'main', f'{langsung:.2f} m'); page.context.close()

    # dari dalam helm: helmnya nggak digambar, bayangannya ada. Kamera nggak pernah masuk ke badan, sepatunya nempel di tanah
    page = buka(); santai(page, 'siang'); taruh(page, x=-9, z=6); page.evaluate('U.look({ yaw: 279, pitch: -24 })'); jalan(page, 1.5)
    titik = page.evaluate('() => { const { root, body } = U.G.astronaut, p = root.localToWorld(body.P.head.clone().setY(body.P.head.y + 0.16)), sun = [0.88044, 0.45312, 0.1397]; let t = p.y / sun[1]; for (let i = 0; i < 9; i++) t = (p.y - U.R.ground(U.S().map, p.x - sun[0] * t, p.z - sun[2] * t)) / sun[1]; const x = p.x - sun[0] * t, z = p.z - sun[2] * t; return U.G.worldPoint(x, U.R.ground(U.S().map, x, z), z); }')
    terang = lambda: (lambda c: sum(c) / len(c))(foto(page).crop([int(titik[0]) - 4, int(titik[1]) - 4, int(titik[0]) + 5, int(titik[1]) + 5]).tobytes()); ada = terang(); simpan(page, 'bayangan sendiri')
    page.evaluate('() => { for (const m of U.G.astronaut.meshes.bayangan.slice(1)) m.castShadow = false; U.G.wake(); U.G.draw() }'); tanpa = terang(); page.evaluate('() => { for (const m of U.G.astronaut.meshes.bayangan) m.castShadow = true; U.G.wake() }')
    cek('Dari dalam helm: helmnya nggak digambar, tapi bayangannya ada di tanah', not page.evaluate(ASTRONOT)['helm'] and titik[2] and tanpa > ada + 25, f'terangnya {ada:.0f}, tanpa helm {tanpa:.0f}')
    paling, sol, kaki = 9, [], 0
    def periksa(detik, tiap=0.1):
        nonlocal paling, kaki
        for _ in range(round(detik / tiap)):
            jalan(page, tiap); a = page.evaluate(ASTRONOT); paling = min(paling, a['dekat']); sol.extend(a['sol'][s] for s, n in zip('LR', a['napak']) if n); kaki += sum(a['napak'])
    for pitch in (-80, -60, -30, 10): page.evaluate('(p) => U.look({ yaw: 268, pitch: p })', pitch); periksa(0.8, 0.2)
    beban = page.evaluate('() => { U.look({ pitch: -60 }); U.tick(1 / 60, T += 16); return U.G.stats(); }'); cek('Nunduk lihat badan sendiri: bebannya wajar', beban['triangles'] < KIRA_KIRA_BEBAN and beban['calls'] < 180, f"{beban['triangles']} segitiga"); page.evaluate('U.look({ pitch: -78 })'); jalan(page, 1); simpan(page, 'nunduk')
    jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 572); jalan(page, 1); periksa(1.5); jari(page, 1, 'move', 140, 500); jalan(page, 1); periksa(1.5); jari(page, 1, 'up'); jalan(page, 2.2); jari(page, 3, 'down', 0, 0, '#lompat'); periksa(2.2)
    cek('Badan sendiri: sepatunya nempel di tanah pas diem, jalan, lari, dan mendarat', kaki > 40 and min(sol) > -0.03 and max(sol) < 0.03, f'{min(sol) * 100:.1f} sampai {max(sol) * 100:.1f} cm dari {kaki} pijakan')
    page.evaluate('() => { const k = U.S().map.craters[1], d = Math.hypot(k.spot.x, k.spot.z), u = 1 - 1.4 / d; U.put({ x: k.spot.x * u, z: k.spot.z * u, far: 85, vx: 0, vz: 0 }); U.look({ yaw: 285, pitch: 0, free: 1 }); }'); jalan(page, 1); jari(page, 4, 'down', 195, 586, '#tugas'); periksa(2.8, 0.2); rendah = info(page)['view']['y'] - S(page)['alt']
    tangan = page.evaluate('() => { const { root, body } = U.G.astronaut, k = U.S().map.craters[1].spot, p = root.localToWorld(body.P.handR.clone()); return Math.hypot(p.x - k.x, p.z - k.z, p.y - U.R.ground(U.S().map, k.x, k.z) - 0.25) }'); simpan(page, 'tangan di batu'); jari(page, 4, 'up', 195, 586, '#tugas'); periksa(1.4, 0.2)
    cek('Ambil batu: jongkok, tangan kanannya nyampe ke batu', 0.75 < rendah < 1 and tangan < 0.2, f'mata {rendah:.2f} m, tangan {tangan:.2f} m dari batu')
    taruh(page, mode='jatuh', timer=6, vx=-1.5, vz=0); periksa(6.2, 0.25); taruh(page, x=-0.6, z=0.3, vx=0, vz=0, far=50, mode='main'); jalan(page, 0.6); jari(page, 4, 'down', 195, 586, '#tugas'); bawah = info(page)['view']['y']; jalan(page, 0.7); periksa(0.8, 0.2); simpan(page, 'naik tangga'); periksa(0.6, 0.2); atas = info(page)['view']['y']
    cek('Naik tangga: matanya ikut naik', atas > bawah + 0.4, f'naik {atas - bawah:.2f} m'); cek('Kameranya nggak pernah masuk ke badan sendiri', paling > 0.1, f'paling dekat {paling * 100:.0f} cm'); cek('Badan sendiri: nggak ada error', not page.salah, '; '.join(page.salah)[:200]); page.context.close()

    # modelnya telat atau gagal dimuat: mainnya jalan terus
    tahan = []; page = buka(model=lambda r: tahan.append(r)); santai(page); jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 500); jalan(page, 3); lari = S(page)['v']; page.wait_for_timeout(300); tahan[0].continue_(); page.wait_for_function('U.G.astronaut.state', timeout=60000); jalan(page, 1); cek('Modelnya telat: udah bisa lari duluan, terus badannya diganti', lari > 1.8 and page.evaluate('U.G.astronaut.state') == 'siap' and not page.salah, '; '.join(page.salah)[:200]); page.context.close()
    page = buka(model=lambda r: r.abort()); page.wait_for_function('U.G.astronaut.state', timeout=60000); jalan(page, 1); simpan(page, 'model gagal'); santai(page, 'siang'); jari(page, 1, 'down', 140, 600); jari(page, 1, 'move', 140, 500); jalan(page, 3); page.evaluate('U.look({ yaw: 279, pitch: -24 })'); jalan(page, 1); simpan(page, 'model gagal, main'); cek('Modelnya gagal dimuat: tetap bisa main', page.evaluate('U.G.astronaut.state') == 'gagal' and S(page)['v'] > 1.8 and fase(page) == 'main' and not page.salah, '; '.join(page.salah)[:200]); page.context.close()

# ---------- tanpa alat tes, loop asli, jari asli ----------
@bagian
def loop_asli():
    page = buka((300, 560), 3, hook=False); page.wait_for_selector('body.siap', timeout=60000); page.wait_for_timeout(1500); page.locator('#tantangan').tap(); page.locator('#mulai').tap(); page.wait_for_function("document.body.dataset.fase === 'main'", timeout=60000)
    cdp = page.context.new_cdp_session(page); cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': 110, 'y': 460}]}); cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': 110, 'y': 390}]})
    page.wait_for_function("parseInt(document.getElementById('persen').textContent) < 97", timeout=60000); ada = page.locator('#stik.ada').count(); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); page.wait_for_timeout(300)
    lebar = page.evaluate("document.getElementById('layar').width"); cek('Loop asli: stik ikut jari, oksigen jalan, nggak ada error', ada and page.locator('#stik.ada').count() == 0 and not page.salah, '; '.join(page.salah)[:200])
    cek('Mesin pelan: ketajaman turun sendiri', lebar < 300 * 2.5, f'{lebar} px dari {300 * 2.5:.0f}'); page.context.close()

pilih = [a for a in sys.argv[1:] if a in BAGIAN]; folder = [a for a in sys.argv[1:] if a not in BAGIAN]; OUT = pathlib.Path(folder[0]) if folder else None
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for nama, f in BAGIAN.items():
        if not pilih or nama in pilih: f()
    b.close()

print(f'\n{len(gagal)} gagal: ' + ', '.join(gagal) if gagal else '\nSemua lolos'); sys.exit(bool(gagal))
