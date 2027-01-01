#!/usr/bin/env python3
"""Bikin semua peta orbit (hasil/*.webp, badai.json, angka.json, lembar.png) dari citra NASA asli, 15 Juni 2026.

nice -n 10 python3 orbit.py --suhu I5.png --halus baratdaya.jpg tenggara.jpg baratlaut.jpg timurlaut.jpg --lebar 2km.jpg \
  --epic epic.png --kamera kamera.json --pantai land.json --bluemarble DIR/tiles --blackmarble DIR/tiles --ubin8 DIR --keluar DIR

suhu   : VIIRS NOAA-20 I5 (11,45 um), lintang -14..8, bujur 103..125
halus  : VIIRS warna asli 0,49 km, urutannya (-14..-5, 103..112), (-14..-5, 112..121), (-5..4, 107..116), (-5..4, 116..125)
lebar  : VIIRS warna asli 2 km, lintang -13..9, bujur 94..142
ubin8  : tempat ubin zoom 8, yang belum ada diunduh sendiri dari GitHub freetiler
"""
import argparse, json, os, urllib.request
import cv2, numpy as np
from numba import njit
from PIL import Image
from scipy import ndimage as nd

N, M = 4096, 2048
DEKAT, JAUH = (-14, 8, 103, 125), (-33, 29, 83, 145)
HALUS = ((-14, -5, 103, 112), (-14, -5, 112, 121), (-5, 4, 107, 116), (-5, 4, 116, 125))
PX2 = 48/2576                                     # ukuran piksel citra 2 km, derajat
XI = np.array([0, 30, 60, 120, 190, 255])/255*1.1  # regangan warna asli NASA: reflektansi ->
XO = np.array([0, 110, 160, 210, 240, 255.])       # -> nilai piksel
PUTIH = .95                                       # reflektansi awan paling tebal
LAUT = np.array([.0131, .0169, .0341], np.float32)  # laut lepas yang bener-bener cerah (Hindia barat daya)
KABUT = np.array([[1, .8, .7], [1, .9, .85], [1, 1.07, 1.12], [1, 1.25, 1.4], [1, 1.5, 2.1]], np.float32)     # kabut hangat, kilau dan awan, kabut putih, kabut biru, sirus tipis
MATAHARI = (23.28, 118.3)                         # titik yang mataharinya pas di atas kepala waktu foto EPIC (04:06:49 UTC)
BARAT, TIMUR = (103.440, -.2328, 0.), (128.819, -.23022, -.00017658)   # jahitan dua lintasan: bujur = a + b*lintang + c*lintang^2
DANAU = ((-2.75, 121.5, .3), (-1.95, 120.6, .25), (-2.48, 121.35, .2), (7.88, 124.26, .2), (-4.86, 103.93, .12),
         (2.42, 98.95, .55), (2.8, 98.65, .4), (-.62, 100.54, .15), (12.85, 104.1, 1.))     # Towuti Poso Matano Lanao Ranau Toba (selatan, utara) Singkarak TonleSap

# ---------- alat kecil
def grid(n, box): s, u, w, e = box; return u-(u-s)*(np.arange(n)+.5)/n, w+(e-w)*(np.arange(n)+.5)/n
def gb(a, s): return cv2.GaussianBlur(a, (0, 0), s)
def halus(x, a, b): t = np.clip((x-a)/(b-a), 0, 1); return (t*t*(3-2*t)).astype(np.float32)
def separuh(a): return a.reshape(a.shape[0]//2, 2, a.shape[1]//2, 2, *a.shape[2:]).mean((1, 3), dtype=np.float32)
def besar(a, n, cara=cv2.INTER_LINEAR): return cv2.resize(a, (n, n), interpolation=cara)
def sampel(a, x, y, cara=cv2.INTER_LINEAR):
    X, Y = np.meshgrid(x.astype(np.float32), y.astype(np.float32)); return cv2.remap(a, X, Y, cara, borderMode=cv2.BORDER_REPLICATE)
def dn(r): return np.interp(r, XI, XO).astype(np.float32)
def rho(v): return np.interp(v, XO, XI).astype(np.float32)
def lin(a): return np.where(a <= .04045, a/12.92, ((np.maximum(a, 0)+.055)/1.055)**2.4).astype(np.float32)
def gam(a): return np.where(a <= .0031308, a*12.92, 1.055*np.maximum(a, 1e-6)**(1/2.4)-.055).astype(np.float32)
def buka(p): return np.asarray(Image.open(p).convert('RGB'))
def derau(benih, ny, nx, s):
    k = int(4*s)+2; n = gb(np.random.default_rng(benih).standard_normal((ny+2*k, nx+2*k)).astype(np.float32), s)[k:-k, k:-k]; return n/n.std()
def isi(v, w):
    # tambal yang bolong: rata berbobot makin kasar, kepakai cuma di tempat yang datanya kurang
    e = (lambda a: a[..., None]) if v.ndim == 3 else (lambda a: a); P = [(v*e(w), w)]
    while min(P[-1][1].shape) > 6: P.append((cv2.pyrDown(P[-1][0]), cv2.pyrDown(P[-1][1])))
    a, b = P.pop(); o = a/e(np.maximum(b, 1e-6))
    for a, b in P[::-1]: o = cv2.resize(o, b.shape[::-1]); t = e(np.clip(b*4, 0, 1)); o = o*(1-t)+a/e(np.maximum(b, 1e-6))*t
    return o
def amplop(v, ok, blk, p, jen, p2, s, minn=30):
    # nilai cerah skala besar: persentil per blok, persentil lagi antar blok tetangga, diisi, dihalusin
    H = v.shape[0]//blk; o = np.full((H, H), np.nan, np.float32); z = o.copy()
    for i, j in np.ndindex(H, H):
        k = np.s_[i*blk:(i+1)*blk, j*blk:(j+1)*blk]; q = v[k][ok[k]]
        if q.size >= minn: o[i, j] = np.percentile(q, p)
    for i, j in np.ndindex(H, H):
        q = o[max(0, i-jen):i+jen+1, max(0, j-jen):j+jen+1]; q = q[np.isfinite(q)]
        if q.size >= 5: z[i, j] = np.percentile(q, p2)
    return besar(cv2.GaussianBlur(isi(np.nan_to_num(z), np.isfinite(z).astype(np.float32)), (0, 0), s, borderType=cv2.BORDER_REPLICATE), v.shape[0], cv2.INTER_CUBIC)

# ---------- baca citra
def baca_suhu(p):
    # palet = 200 entri berurutan dari tabel warna resmi NASA buat kanal ini (180..340 K, 255 langkah); yang di atas 307 K entrinya jarang
    a = buka(p).astype(np.int64); u, k = np.unique(a[..., 0] << 16 | a[..., 1] << 8 | a[..., 2], return_inverse=True); assert len(u) == 200
    r = np.empty(200); r[np.argsort((u >> 16)*.299+(u >> 8 & 255)*.587+(u & 255)*.114)] = np.arange(200)
    return np.where(r > 188, 307.06+(r-188)*.849, 180+160*(14.5+r)/255)[k.reshape(a.shape[:2])].astype(np.float32)
def tambal(a):
    # strip pindaian rusak di citra pertama: diisi cermin baris di atas dan di bawahnya
    H = 6.5; x = np.arange(640, 1575, dtype=np.float32); yc = 1182.5-.1298*(x-641.7); n = derau(3, 40, len(x), 1.6)
    y0, y1 = int(yc.min()-H)-1, int(yc.max()+H)+2; Y, X = np.meshgrid(np.arange(y0, y1, dtype=np.float32), x, indexing='ij'); t = (Y-yc+H)/(2*H)
    atas, bawah = (cv2.remap(a, X, 2*(yc+k)-Y, cv2.INTER_LINEAR) for k in (-H, H)); w = halus(t+.13*n[np.clip((Y-yc+20).astype(int), 0, 39), np.arange(len(x))[None]], .35, .65)[..., None]
    b = a.copy(); m = (t > 0) & (t < 1); b[y0:y1, 640:1575][m] = (atas*(1-w)+bawah*w)[m]; return b
def bobot_halus(la, lo):
    # 1 = ada citra 0,49 km, pinggirnya dilandaiin ke citra 2 km
    t = .12; y, x = la[:, None], lo[None]; tengah = halus(x-107, 0, t)
    return np.where(y < -5, np.maximum(halus(-5-y, 0, t), tengah)*halus(121-x, 0, t), halus(4-y, 0, t)*tengah*np.where(x > 121, halus(y+5, 0, t), 1)).astype(np.float32)
def rakit(halusan, lebar):
    la, lo = grid(N, DEKAT); R = sampel(lebar, (lo-94)/PX2-.5, (9-la)/PX2-.5, cv2.INTER_CUBIC); a = bobot_halus(la, lo)
    for im, (s, u, w, e) in zip(halusan, HALUS):
        i, j = np.nonzero((la > s) & (la < u))[0], np.nonzero((lo > w) & (lo < e))[0]; k = np.s_[i[0]:i[-1]+1, j[0]:j[-1]+1]; t = a[k][..., None]
        R[k] = R[k]*(1-t)+sampel(im, (lo[j]-w)/9*2048-.5, (u-la[i])/9*2048-.5, cv2.INTER_CUBIC)*t
    return np.clip(R, 0, 1.1, out=R), a
def ubin(jenis, z, x, y):
    p = f'{A.ubin8}/nasa-{jenis}/8/{x}/{y}.jpeg' if z == 8 else f'{getattr(A, jenis)}/{z}/{x}/{y}.jpeg'
    if z == 8 and not os.path.exists(p):
        os.makedirs(os.path.dirname(p), exist_ok=True); urllib.request.urlretrieve(f'https://raw.githubusercontent.com/freetiler/nasa-{jenis}/main/tiles/8/{x}/{y}.jpeg', p)
    return buka(p)
def mosaik(jenis, z, box):
    # ubin mercator disusun; balikin juga rumus bujur -> x dan lintang -> y
    s, u, w, e = box; n = 2**z; me = lambda la: (1-np.arcsinh(np.tan(np.radians(la)))/np.pi)/2
    xa, xb, ya, yb = int((w+180)/360*n), int((e+180)/360*n), int(me(u)*n), int(me(s)*n)
    im = np.concatenate([np.concatenate([ubin(jenis, z, x, y) for x in range(xa, xb+1)], 1) for y in range(ya, yb+1)])
    return im, lambda lo: ((lo+180)/360*n-xa)*256-.5, lambda la: (me(la)*n-ya)*256-.5

# ---------- darat, laut, lampu
def nyebrang(a, b): return b[0]-a[0] > 300 and b[1] < 40      # Fiji dkk. nyebrang garis tanggal, isinya jadi pita keliling bumi (Eurasia juga lebar, tapi nyebrangnya jauh di utara)
def poligon(n, box, pantai):
    s, u, w, e = box; k = n/(e-w); m = np.zeros((n, n), np.uint8)
    for p in pantai:
        a, b = np.min(p[0], 0), np.max(p[0], 0)
        if nyebrang(a, b) or b[0] < w or a[0] > e or b[1] < s or a[1] > u: continue
        cv2.fillPoly(m, [np.round((np.array(r)*[k, -k]+[-w*k-.5, u*k-.5])*16).astype(np.int32) for r in p], 1, cv2.LINE_8, 4)
    return m
def topeng_darat(bm, box, pantai):
    # garis pantai ikut warna Blue Marble di sekitar garis poligon, sisanya ikut poligon; muara keruh dan danau besar = air
    n = len(bm); la, lo = grid(n, box); ppd = n/(box[3]-box[2]); kk, tepi, luas = (5, 4, 60) if ppd > 100 else (3, 2, 20)
    ne = poligon(n, box, pantai); r, g, b = (gb(bm[..., i].astype(np.float32), .4) for i in range(3)); biru = b-np.maximum(r, .8*g) > 2; dalam = cv2.distanceTransform(ne, cv2.DIST_L2, 5)
    darat = (~biru & (np.maximum(np.maximum(r, g), b) >= 14)).astype(np.uint8); del r, g, b; _, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(darat*(1-ne), cv2.MORPH_OPEN, np.ones((kk, kk))), connectivity=4)
    pilih = st[:, 4] > luas; pilih[0] = False; keruh = cv2.dilate(pilih[lab].astype(np.uint8), np.ones((5, 5))); L = np.where(ne > 0, 1-(biru & (dalam <= tepi)), darat*(1-keruh)).astype(np.uint8)
    for a, o, r in DANAU:
        if box[0] < a < box[1] and box[2] < o < box[3]:
            # tumbuhin dari piksel paling nggak merah di dekat titiknya: air nyerap merah, hutan yang kena bayangan nggak
            k = np.ix_(abs(la-a) < r, abs(lo-o) < r); w = gb(bm[k].astype(np.float32), .9); Y, X = np.ogrid[:w.shape[0], :w.shape[1]]; jr = np.hypot(Y-w.shape[0]/2, X-w.shape[1]/2)/ppd; i, j = np.unravel_index(np.argmin(np.where(jr < .07, w[..., 0]+jr, 999)), jr.shape)
            _, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(((np.abs(w-w[i, j]).max(2) < 13) & (w[..., 0] < w[i, j, 0]+9) & (dalam[k] > tepi)).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3))), connectivity=4)
            if lab[i, j]: d = cv2.dilate((lab == lab[i, j]).astype(np.uint8), np.ones((3, 3)) if ppd > 100 else np.ones((1, 1))); L[k] = L[k]*(1-d); print(f'  danau {a},{o}: {d.sum()*(111.2/ppd)**2*np.cos(np.radians(a)):.0f} km2, warna {w[i, j].round()}')
    for nilai in (1, 0):   # bintik < 6 piksel yang nggak didukung poligon
        _, lab, st, _ = cv2.connectedComponentsWithStats((L == nilai).astype(np.uint8), connectivity=4); dukung = np.bincount(lab.ravel(), (ne == nilai).ravel(), len(st)) > 0; L[((st[:, 4] < 6) & ~dukung)[lab] & (lab > 0)] = 1-nilai
    return L
def urai(d):
    # selisih dari laut lepas = bagian netral (yang paling cocok dari lima warna kabut) + warna air; q = 1 kalau jelas berwarna
    h = np.zeros(d.shape[:2], np.float32); r = d; mx = np.full_like(h, 9)
    for K in KABUT: h1 = np.maximum((d/K).min(2), 0); r1 = d-h1[..., None]*K; m1 = r1.max(2); k = m1 < mx; h = np.where(k, h1, h); r = np.where(k[..., None], r1, r); mx = np.where(k, m1, mx)
    hijau = halus(r[..., 1]/np.maximum(mx, 1e-4), .25, .5); return h, r*hijau[..., None], d-r, halus(mx/np.maximum(d.max(2), .004), .10, .24)*hijau      # air dangkal atau keruh selalu ada hijaunya, yang ungu itu kabut
def latar_cerah(S, w):
    # kanal paling gelap dari laut cerah di sekitarnya, kabutnya dibiarin: pembanding buat ngitung tutupan awan
    h, _, _, q = urai(S-LAUT); m = S.min(2); G = None
    for s in (24, 10): w = w*(q+(1-q)*np.exp(-(np.maximum(h-gb(h*w, s)/np.maximum(gb(w, s), 1e-5), 0)/.005)**2))     # netral dan lebih terang dari sekitar = sisa awan
    for s in (25, 9, 3, 1.2):       # makin jarang datanya makin lebar ratanya
        b = gb(w, s); a = gb(m*w, s)/np.maximum(b, 1e-5); t = halus(b, .04, .3); G = isi(a, (b > .01).astype(np.float32)) if G is None else G*(1-t)+a*t
    return G
def warna_laut(S, w, sk, blk, jarak):
    # lapis dasar: warna tengah per blok (sekitar 20 km) tanpa kabut; lapis detail: karang dan semburan sungai
    n = len(S)//blk; T = np.zeros((n, n, 3), np.float32)+LAUT; ada = np.zeros((n, n), np.float32); dekatnya = lambda i, j, k: np.s_[max(0, i-k):i+k+1, max(0, j-k):j+k+1]
    for i, j in np.ndindex(n, n):
        k = np.s_[i*blk:(i+1)*blk, j*blk:(j+1)*blk]; u = S[k][w[k] > .3]
        if len(u) >= blk: u = u[np.argsort(u.sum(1))]; T[i, j] = u[len(u)//5:len(u)*3//5+1].mean(0); ada[i, j] = len(u)/blk**2
    h, d, netral, q = urai(T-LAUT); isian = list(zip(*np.nonzero(ada)))
    for i, j in isian: k = dekatnya(i, j, 3); d[i, j] += netral[i, j]*q[i, j]*max(h[i, j]-np.percentile(h[k][ada[k] > 0], 25), 0)/max(h[i, j], 1e-4)      # air keruh yang pucat nyisain terangnya, kabut skala besar nggak
    d0 = d.copy()
    for i, j in isian: k = dekatnya(i, j, 2); d[i, j] = np.maximum(d0[i, j], .75*np.median(d0[k][ada[k] > 0], 0))        # lebih gelap dari tetangganya = kena bayangan awan
    d[..., 2] = np.minimum(d[..., 2], 1.35*np.maximum(d[..., 1], 0)+.002); d *= halus(d.max(2), .0015, .007)[..., None]; d = gb(besar(gb(isi(d, np.minimum(ada*4, 1)), .7), len(S), cv2.INTER_CUBIC), blk*.35)
    def rata(s): b = gb(w, s); return gb(S*w[..., None], s)/np.maximum(b, 1e-5)[..., None], b
    a, b = rata(1.2*sk); D = a-rata(12*sk)[0]; mn, mx = D.min(2), D.max(2); D = D-np.where(mn > 0, mn, np.where(mx < 0, mx, 0))[..., None]
    pantai = 1-halus(jarak, 25, 60); percaya = halus(b, .05, .3)*pantai+halus(gb(w, 3*sk), .35, .8)*(1-pantai)      # lepas pantai: detail di sela awan nggak dipercaya
    D *= (halus(np.sqrt(gb((D*D).sum(2)*(b > .05), 1.5*sk)), .006, .014)*percaya*np.where(D.sum(2) < 0, .25+.5*pantai, 1))[..., None]      # yang lebih gelap biasanya bayangan awan
    return np.maximum(LAUT+d+D, LAUT*.75)
def cocok_darat(bm, V, w, kabut):
    # Blue Marble -> VIIRS dari blok darat cerah tanpa kabut; tiap kotak warna bobotnya mirip
    ok = (w > 40) & (kabut < .034); Q, V = bm[ok], dn(V[ok]); kot = np.clip(Q[:, 0]/8, 0, 19).astype(int)*20+np.clip((Q[:, 0]-Q[:, 1]+30)/6, 0, 19).astype(int)
    k = [kot == j for j in np.unique(kot) if (kot == j).sum() >= 5]; q, v, b = (np.array(a) for a in ([np.median(Q[i], 0) for i in k], [np.median(V[i], 0) for i in k], [min(i.sum(), 60)**.5 for i in k])); C = np.zeros((4, 3), np.float32)
    for c in range(3):   # kanalnya sendiri + kekeringan (merah kurang hijau)
        x = np.linalg.lstsq(np.c_[np.ones(len(q)), q[:, c], q[:, 0]-q[:, 1]]*b[:, None], v[:, c]*b, rcond=None)[0]; C[0, c] = x[0]; C[1+c, c] += x[1]; C[1, c] += x[2]; C[2, c] -= x[2]
    print(f'  warna darat dari {ok.sum()} blok cerah'); return C
def ke_pantai(f, box): return cv2.distanceTransform((f < .5).astype(np.uint8), cv2.DIST_L2, 5)*(box[3]-box[2])/len(f)*111.2     # km
def warna_darat(bm, L, C):
    r, g, b = (bm[..., i].astype(np.float32) for i in range(3)); t = L*(b-np.maximum(r, .8*g) <= 2).astype(np.uint8); w = (.02*t+cv2.erode(t, np.ones((3, 3)))).astype(np.float32)   # biru di tengah darat = Blue Marble yang bolong
    w2 = separuh(w); D = isi(np.dstack([separuh(a*w) for a in (r, g, b)])/np.maximum(w2, 1e-4)[..., None], np.minimum(w2*50, 1)); del r, g, b, t, w
    gurun = halus(D[..., 0]-D[..., 1], 8, 26)[..., None]; H = np.concatenate([np.ones(D.shape[:2]+(1,), np.float32), D], 2)@C      # tanah merah Australia nggak ada di contoh, jadi warnanya ikut Blue Marble
    return np.clip(H*(1-gurun)+(D*np.array([.86, .86, .9], np.float32)+4)*gurun, 0, 255)
def gabung(H, laut, f, v):
    # darat + laut dicampur linear di pantai, lalu warna kota siang hari (diukur dari VIIRS cerah terhadap terang lampu)
    l = gb(v, 1.)*halus(f, .2, .8); f = f[..., None]
    return gam(lin(H/255)*f+lin(dn(laut)/255)*(1-f))*255+np.stack([14*l+24*l**4, 8*l+12*l**4, 11*l+19*l**4], 2)
def lampu(im):
    # terang linear dikurangi latar lokal; yang kebiruan (tanah kena cahaya bulan) dan noise JPEG dibuang
    t = lin(np.arange(256)/255); Y = .2126*t[im[..., 0]]+.7152*t[im[..., 1]]+.0722*t[im[..., 2]]; hangat = im[..., 0].astype(np.float32)-im[..., 2]; h, w = Y.shape
    bg = np.minimum(np.percentile(Y.reshape(h//8, 8, w//8, 8).transpose(0, 2, 1, 3).reshape(h//8, w//8, -1), 20, axis=2).astype(np.float32), .009); bg = gb(cv2.erode(bg, np.ones((3, 3))), 1.5)
    d = Y-cv2.resize(bg, (w, h)); return np.maximum(d, 0)*np.maximum(halus(d, .0025, .008)*halus(hangat, -14, -3), halus(Y, .05, .12))

# ---------- tutupan dan tinggi awan
def tajamin(c2, B, target, a):
    # citra 2 km ditajamin pakai detail suhu 1,2 km; saringannya dilatih di wilayah yang punya citra 0,49 km
    P = -B; Pl = gb(P, 1.1); mp, mc = gb(Pl, 4), gb(c2, 4); d = gb(np.clip((gb(Pl*c2, 4)-mp*mc)/(gb(Pl*Pl, 4)-mp**2+.3), 0, .2), 2)*(P-Pl)
    fitur = lambda ambil: np.stack([ambil(np.ones_like(d))]+[ambil(np.roll(d, (y, x), (0, 1))) for y in range(-2, 3) for x in range(-2, 3)]+[ambil(np.roll(c2, (y, x), (0, 1))) for y in range(-1, 2) for x in range(-1, 2)], -1)
    I = np.random.default_rng(0).choice(np.flatnonzero(cv2.erode((separuh(a) > .999).astype(np.uint8), np.ones((25, 25)))), 500000, replace=False); X = fitur(lambda a: a.ravel()[I]); z = c2.ravel()[I]; sub = [(y, x) for y in (0, 1) for x in (0, 1)]
    Y = np.stack([target[y::2, x::2].ravel()[I] for y, x in sub], 1); tep = [-1, .03, .08, .15, .25, .4, .6, .8, 2]; pusat = [.015, .055, .115, .2, .325, .5, .7, .9]; W = []; o = np.empty((N, N), np.float32)
    for a, b in zip(tep, tep[1:]): Q = X[(z >= a) & (z < b)].astype(np.float64); W.append(np.linalg.solve(Q.T@Q+1e-6*len(Q)*np.eye(35), Q.T@Y[(z >= a) & (z < b)]).astype(np.float32))
    for r in range(0, M, 256):     # per 256 baris biar hemat memori
        F = fitur(lambda a: a[r:r+256]); H = sum(np.interp(c2[r:r+256], pusat, np.eye(8)[i]).astype(np.float32)[..., None]*(F@W[i]) for i in range(8))
        for i, (y, x) in enumerate(sub): o[2*r+y:2*r+512:2, x::2] = np.clip(H[..., i], 0, 1)
    return o
def rad(T): return 1/(np.exp(14387.8/11.45/T)-1)
def suhu(r): return 14387.8/11.45/np.log(1/np.maximum(r, 1e-6)+1)
def suhu_di(z): return 300-6.4*z-5*np.exp(-z/2)       # 6,4 K per km dari 300 K; suku terakhir uap air, jadi laut cerah kebaca 295 K
def km(T): z = np.linspace(-1, 18.5, 2000); return np.interp(-T, -suhu_di(z), z).astype(np.float32)
def tinggi_awan(c, B, Tb):
    # piksel = campuran awan dan dasar cerah: suhu awan aslinya dihitung balik dari emisivitas, tepi tipis ikut tetangga yang padat
    c2 = separuh(c); q = np.clip(c, 0, .98); e = separuh(1-np.exp(-6*q/(1-q))); dT = Tb-B; mu = gb(c2, 3); sd = np.sqrt(np.maximum(gb(separuh(c*c), 3)-mu*mu, 0))
    pecah = halus(sd/np.maximum(mu, .01), .45, 1.)*halus(12-gb(dT, 3), 0, 6); e = np.maximum(e*(1-pecah)+np.minimum(2*c2, 1)*pecah, 1e-4)    # kumulus kecil: nutup sebagian piksel, bukan tembus pandang
    R0 = rad(np.maximum(Tb, B)); dR = np.maximum(rad(Tb-.8)-rad(B), 0); zp = 1.8+9.2*halus(gb(dT, 4), 3, 9)*(1-pecah); num, den = .004*np.maximum(R0-rad(np.minimum(suhu_di(zp), Tb-1)), 0), .004
    for s, b in ((.8, 1.), (2.5, .25), (8, .04), (20, .008)): num = num+b*gb(e*dR, s); den = den+b*gb(e*e, s)
    z = km(suhu(np.maximum(R0-num/den, rad(188.)))); padat = halus(c2, .35, .6); b = gb(padat, 10)
    atap = np.maximum(12, gb(z*padat, 10)/np.maximum(b, 1e-3)*halus(b, .02, .1)+.7); z = np.clip(np.minimum(z, np.where(c2 > .5, 18, atap)), 1, 17.9)
    w = c2+1e-4*(c2 > 0); return np.where(c2 > 0, gb(z*w, .6)/np.maximum(gb(w, .6), 1e-6), 0).astype(np.float32)

# ---------- jahitan dua lintasan
@njit
def jalur(C, m, g):
    # jalan termurah dari utara ke selatan
    H, W = C.shape; D = C.copy(); P = np.zeros((H, W), np.int32); o = np.zeros(H, np.int32)
    for i in range(1, H):
        for j in range(W):
            b = 1e18; q = j
            for k in range(max(0, j-m), min(W, j+m+1)):
                v = D[i-1, k]+g*abs(k-j)
                if v < b: b = v; q = k
            D[i, j] += b; P[i, j] = q
    o[-1] = np.argmin(D[-1])
    for i in range(H-1, 0, -1): o[i-1] = P[i, o[i]]
    return o
def panjangin(I, s, t, px, R, benih):
    # lintasan sisi t (-1 barat, +1 timur) dilanjutin lewat jahitan pakai potongan awannya sendiri yang paling nyambung
    H, W, K = I.shape; d = t*s; tinggi, langkah = int(1.3/px), int(.8/px); acu = gb(I, .012/px); out = np.zeros_like(I); tot = np.zeros((H, W), np.float32)
    jit = np.repeat(derau(benih, 9, W, .05/px)[4:5], H, 0)*.10*langkah
    for y0 in range(-tinggi//3, H, langkah):
        a, b = max(0, y0), min(H, y0+tinggi); m = (d[a:b] > .03) & (d[a:b] < .33); c = np.nonzero(m.any(0))[0]
        if b-a < tinggi//4 or m.sum() < .2*(b-a)*.3/px: continue
        c0, c1 = c[0], c[-1]+1; C = sum(cv2.matchTemplate(acu[..., k], acu[a:b, c0:c1, k], cv2.TM_SQDIFF, mask=m[:, c0:c1].astype(np.float32)) for k in range(K)); yy, xx = np.arange(C.shape[0])[:, None], np.arange(C.shape[1])[None]
        jauh = t*(s[np.clip(yy+(b-a)//2, 0, H-1), np.clip(xx+(c1-c0)//2, 0, W-1)]-s[(a+b)//2, min((c0+c1)//2, W-1)]); C = np.where((jauh > R+.04) & (np.abs(yy-a)*px < 4), C/m.sum()*(1+.05*np.abs(yy-a)*px), 1e9)
        if C.min() > 1e8: continue
        q = np.unravel_index(np.argmin(C), C.shape); Y, X = np.meshgrid(np.arange(a, b), np.arange(W), indexing='ij'); v, u = Y+int(q[0])-a, X+int(q[1])-c0; ada = (v >= 0) & (v < H) & (u >= 0) & (u < W); v, u = np.clip(v, 0, H-1), np.clip(u, 0, W-1); ada &= d[v, u] > .03
        tenda = (halus(1-np.abs((Y-(y0+tinggi/2)+jit[a:b])/(langkah*.5+.05/px)), 0, .25)+1e-4)*ada; out[a:b] += I[v, u]*tenda[..., None]; tot[a:b] += tenda
    ok = tot > 0; al = np.where(ok, halus(d+.05*derau(benih+1, H, W, .03/px), .06, .22), d > .03)[..., None]
    return I*al+out/np.maximum(tot, 1e-9)[..., None]*(1-al), ok | (d > .03)
def sambung(I, s, px, benih, R=.62):
    # dua lintasan yang udah dilanjutin dipotong di jalur yang bedanya paling kecil. I[..., 0] = tutupan awan, s = jarak dari jahitan (derajat)
    (B, okb), (T, okt) = panjangin(I, s, -1, px, R, benih), panjangin(I, s, 1, px, R, benih+10); H, W, _ = I.shape; S = np.arange(-R+.05, R-.05, px, dtype=np.float32); x0 = np.argmin(np.abs(s), 1)
    X = ((x0-s[np.arange(H), x0]/px)[:, None]+S[None]/px).astype(np.float32); Y = np.repeat(np.arange(H, dtype=np.float32)[:, None], len(S), 1); am = lambda a: cv2.remap(a, X, Y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    beda = am(gb(np.abs(B[..., 0]-T[..., 0])+.5*np.abs(B[..., -1]-T[..., -1]), .02/px)); n = np.clip(derau(benih+2, H, len(S), .30/px)+.5*derau(benih+3, H, len(S), .1/px)+1.5, 0, 4)
    C = beda+.10*n*np.clip(3*beda+.1, .1, 1)+.03*(S/R)**2+50*am((~okb | ~okt).astype(np.float32))+50*((X < 0) | (X > W-1))
    x = nd.gaussian_filter1d(S[jalur(C.astype(np.float32), 3, .004)], .02/px)[:, None]-s+.03*derau(benih+4, H, W, .05/px)+.015*derau(benih+5, H, W, .018/px); hb, ht = (Q[..., 0]-gb(Q[..., 0], .04/px) for Q in (B, T))
    al = halus(x+.22*(hb-ht)*np.exp(-(x/.12)**2), -.035, .035); al = np.where(~okb, 0, np.where(~okt, 1, al))[..., None]
    return np.where((np.abs(s) < R)[..., None], B*al+T*(1-al), I).astype(np.float32)
def jarak_jahitan(la, lo, p): return (lo[None]-(p[0]+p[1]*la+p[2]*la*la)[:, None]).astype(np.float32)

# ---------- simpan
def catat(p): print(f'  {os.path.basename(p)} {os.path.getsize(p)/1024:.0f} KB', flush=True)
def simpan_abu(a, nama, **k): p = f'{A.keluar}/{nama}.webp'; Image.fromarray((np.clip(a, 0, 1)*255+.5).astype(np.uint8)).convert('RGB').save(p, method=4, **k); catat(p)
def simpan_tanah(T, air, nama, q):
    # alfa 255 = air, 128 = darat. Nggak dimulai dari 0, soalnya sebagian browser ngitemin warna yang alfanya 0
    p = f'{A.keluar}/{nama}.webp'; Image.fromarray(np.dstack([np.clip(T+.5, 0, 255), np.clip(air, 0, 1)*127+128.5]).astype(np.uint8), 'RGBA').save(p, quality=q, method=6, exact=True, alpha_quality=100); catat(p)
def baca_abu(nama): return np.asarray(Image.open(f'{A.keluar}/{nama}.webp').convert('RGB'))[..., 1].astype(np.float32)/255

def dekat(pantai, lebar):
    print('kotak dekat'); la, lo = grid(N, DEKAT); up = lambda a: besar(a, N); B = baca_suhu(A.suhu); halusan = [rho(buka(p)) for p in A.halus]; halusan[0] = tambal(halusan[0]); R, ah = rakit(halusan, lebar); del halusan; m = R.min(2); m2 = separuh(m)
    im, fx, fy = mosaik('bluemarble', 8, DEKAT); bm = sampel(im, fx(lo), fy(la)); L = topeng_darat(bm, DEKAT, pantai); f = separuh(L.astype(np.float32))
    im, fx, fy = mosaik('blackmarble', 8, DEKAT); v = np.sqrt(np.clip(sampel(lampu(im), fx(lo), fy(la), cv2.INTER_CUBIC), 0, 1)); v[v < .05] = 0
    # laut: pilih piksel cerah dari suhu, kehalusan, dan warna
    laut = cv2.dilate(L, np.ones((5, 5))) == 0; laut2 = separuh(laut.astype(np.float32)) > .99; TC = amplop(B, laut2 & (B > 280), 32, 92, 4, 80, 1.5); EL = up(amplop(m2, laut2 & (B > 284) & (m2 < .12), 32, 8, 4, 25, 1.5))
    bulat = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)); O = gb(cv2.morphologyEx(m, cv2.MORPH_OPEN, bulat), 2); dT4 = up(gb(TC-B, 1.)); keruh = (R[..., 1] > R[..., 2]*1.03) | (R[..., 0] < .55*R[..., 1])
    cer = (m-O < .006) & (((O < EL*1.3+.010) & (dT4 < 2.5)) | (keruh & (dT4 < 4) & (O < .2))) & laut; cer[np.ix_(la < -12.95, lo > 120.95)] = False
    w = separuh(cer.astype(np.float32)); S = np.dstack([separuh(R[..., i]*cer) for i in range(3)])/np.maximum(w, 1e-3)[..., None]; w = np.where(w > .3, w, 0).astype(np.float32); air, latar = warna_laut(S, w, 1., 16, ke_pantai(f, DEKAT)), latar_cerah(S, w); print(f'  laut yang warnanya keukur langsung: {(w[f < .01] > 0).mean():.0%}')
    # darat: cocokin nada Blue Marble ke darat cerah
    darat2 = cv2.erode((f > .99).astype(np.uint8), np.ones((3, 3))) > 0; ED = amplop(m2, darat2, 32, 10, 3, 30, 1.5); dT4 = up(amplop(B, darat2, 16, 85, 3, 75, 1.5, 40)-B)
    cer = (up(f) > .99) & (m < up(ED)+.02) & (dT4 < 5) & (R[..., 1] > .03) & (np.abs(m-cv2.medianBlur(m, 5)) < .01); cer = cer.astype(np.float32); blok = lambda a: a.reshape(256, 16, 256, 16).sum((1, 3)); w = blok(cer); q = np.maximum(w, 1)[..., None]
    C = cocok_darat(*(np.dstack([blok(a[..., i]*cer) for i in range(3)])/q for a in (bm, R)), w, ED.reshape(256, 8, 256, 8).mean((1, 3))); H = warna_darat(bm, L, C); T = gabung(H, air, f, np.sqrt(separuh(v*v)))
    del R, bm, im, O, EL, dT4, cer, S, laut, keruh; simpan_abu(v, 'dekat-lampu', lossless=True, quality=50); simpan_tanah(T, 1-separuh(gb(L.astype(np.float32), .6)), 'dekat-tanah', 96)
    # tutupan = seberapa jauh kanal paling gelap naik dari latar cerah ke putih awan
    TL = amplop(B, darat2, 32, 90, 3, 70, 1.5, 60); Dm = rho(H).min(2); kabut = np.clip(amplop(m2-Dm, darat2 & (TL-B < 5), 16, 12, 3, 35, 1.5, 25), 0, .12); g = latar*(1-f)+(Dm+kabut)*f; G = up(g); c = np.clip((m-G)/(PUTIH-G), 0, 1)
    la2, lo2 = grid(M, DEKAT); c2 = np.clip((sampel(lebar.min(2), (lo2-94)/PX2-.5, (9-la2)/PX2-.5, cv2.INTER_CUBIC)-g)/(PUTIH-g), 0, 1); c = c*ah+tajamin(c2, B, c, ah*(la > -12.9)[:, None])*(1-ah)
    Tb = TC*(1-f)+np.maximum(TL, 290)*f; dT = Tb-B; pojok = halus(-12.85-la, 0, .12)[:, None]*halus(lo-120.95, 0, .1)[None]; c = c*(1-pojok)+np.clip((up(dT)-1.5)*.035, 0, 1)*pojok     # pojok tenggara nggak ada citra tampak: dari suhu doang
    mulus = np.minimum(gb(cv2.morphologyEx(c, cv2.MORPH_OPEN, bulat), 2), c); c = c-mulus*(1-np.maximum(halus(up(gb(dT, 1.5)), 1.5, 4.5), halus(mulus, .07, .18)))        # mulus, tipis, dan nggak dingin = kabut, bukan awan
    tepi = cv2.morphologyEx(L, cv2.MORPH_GRADIENT, np.ones((5, 5))) > 0; c = np.where(tepi & (c < .12), np.maximum(c-.05, 0), c); c = np.where(c < .008+.007*(1-ah), 0, c).astype(np.float32); z = tinggi_awan(c, B, Tb)
    k = np.s_[1100:, :1100]; I = sambung(np.dstack([c[k], cv2.resize(z, (N, N), interpolation=cv2.INTER_NEAREST)[k]/18]), jarak_jahitan(la[k[0]], lo[k[1]], BARAT), 22/N, 1); c[k] = I[..., 0]; zc = separuh(I[..., 1]*I[..., 0])*18; k2 = np.s_[550:, :550]; c2 = separuh(c)
    z[k2] = np.where(c2[k2] > 0, np.clip(zc/np.maximum(c2[k2], 1e-6), 1, 17.9), 0); simpan_abu(c, 'dekat-awan', quality=76); simpan_abu(z/18, 'dekat-tinggi', quality=88)
    print(f'  suhu {B.min():.1f}..{B.max():.1f} K, puncak {z.max():.1f} km, tinggi awan tebal (p5/50/95/99.9)', np.percentile(z[c2 > .6], [5, 50, 95, 99.9]).round(1)); return c, z, T, 1-f, v, C, air

# ---------- kotak jauh
def epic(n):
    # foto EPIC ke lintang-bujur pakai kamera yang udah dipecahin; balikin juga kosinus sudut dari tengah foto dan jarak (radian) dari pusat kilau matahari
    a, b, jarak = 6378.137, 6356.752, 1.5e6; lat0, lon0, rol, cx, cy, R = json.load(open(A.kamera)); la, lo = (np.radians(x) for x in np.meshgrid(*grid(n, JAUH), indexing='ij')); p, q, r = np.radians([lat0, lon0, rol])
    arah = lambda a, o: np.array([np.cos(a)*np.cos(o), np.cos(a)*np.sin(o), np.sin(a)]); t = arah(p, q); kilau = t+arah(*np.radians(MATAHARI)); k = np.array([-np.sin(q), np.cos(q), 0]); u = np.cross(t, k); k, u = k*np.cos(r)+u*np.sin(r), u*np.cos(r)-k*np.sin(r)
    E = a/np.sqrt(1-(1-b*b/a/a)*np.sin(la)**2); P = np.stack([E*np.cos(la)*np.cos(lo), E*np.cos(la)*np.sin(lo), E*b*b/a/a*np.sin(la)], -1); w = R*np.sqrt(jarak**2-a*a)/a/(jarak-P@t); r = np.linalg.norm(P, axis=-1)
    return cv2.remap(buka(A.epic).astype(np.float32), (cx+w*(P@k)).astype(np.float32), (cy-w*(P@u)).astype(np.float32), cv2.INTER_CUBIC), (P@t/r).astype(np.float32), np.arccos(np.minimum(P@kilau/r/np.linalg.norm(kilau), 1)).astype(np.float32)
def jauh(pantai, lebar, c4, z4, T4, air4, v4, C, laut4):
    print('kotak jauh'); la, lo = grid(M, JAUH); LA, LO = np.meshgrid(la, lo, indexing='ij'); dalam = np.minimum(np.minimum(LA+14, 8-LA), np.minimum(LO-103, 125-LO)); wd = halus(dalam, .02, .7); w3 = wd[..., None]    # wd = 1: pakai peta dekat
    def dari_dekat(a): n = len(a); return sampel(gb(a, 62/22*n/M*.42), (lo-103)/22*n-.5, (8-la)/22*n-.5)
    def ke_lebar(a): h, w, *_ = lebar.shape; return sampel(a, (94+PX2*(np.arange(w)+.5)-83)/62*M-.5, (29-9+PX2*(np.arange(h)+.5))/62*M-.5)
    def dari_lebar(a, s=.68): return sampel(gb(a, s), (lo-94)/PX2-.5, (9-la)/PX2-.5)
    tepi = np.minimum(np.minimum(LA+13, 9-LA), np.minimum(LO-94, 142-LO)); la8, lo8 = grid(N, JAUH); luar = (-33.2, 29.2, 82.8, 145.2)
    im, fx, fy = mosaik('blackmarble', 7, luar); v = np.sqrt(np.maximum(sampel(gb(lampu(im), 1.15), fx(lo), fy(la))*(1-wd)+dari_dekat(v4**2)*wd, 0)); v[v < .035] = 0; simpan_abu(v, 'jauh-lampu', lossless=True, quality=50)
    im, fx, fy = mosaik('bluemarble', 7, luar); bm = sampel(gb(im, .5), fx(lo8), fy(la8)); L = topeng_darat(bm, JAUH, pantai); f = separuh(L.astype(np.float32)); H = warna_darat(bm, L, C)
    # tutupan dari citra 2 km
    m = lebar.min(2); h, w = m.shape; fl = ke_lebar(f); Dm = rho(ke_lebar(H)).min(2); q = np.where(fl > .5, m-Dm, m)[:h//16*16, :w//16*16].reshape(h//16, 16, w//16, 16).transpose(0, 2, 1, 3).reshape(h//16, w//16, -1); E = np.percentile(q, 8, axis=2).astype(np.float32)
    E = nd.percentile_filter(np.where(E < .075, E, 1), 25, size=(7, 7)); E = cv2.resize(gb(isi(E, (E < .08).astype(np.float32)), 1.2), (w, h)); g = np.clip(E, .008, .07)+np.where(fl > .5, np.minimum(Dm, .12), 0); c = np.clip((m-g)/(PUTIH-g), 0, 1).astype(np.float32)
    O = gb(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5))), 1.2); keruh = (lebar[..., 1] > lebar[..., 2]*1.03) | (lebar[..., 0] < .55*lebar[..., 1]); cer = ((m-O < .008) & ((O < E*1.3+.008) | (keruh & (O < .2))) & (cv2.dilate(fl, np.ones((3, 3))) < .01)).astype(np.float32)
    mulus = np.minimum(gb(cv2.morphologyEx(c, cv2.MORPH_OPEN, np.ones((5, 5))), 1.5), c); c = c-mulus*(1-halus(mulus, .03, .10)); c[c < .015] = 0; lat, lon = 9-PX2*(np.arange(h)+.5), 94+PX2*(np.arange(w)+.5)
    for p, a, b in ((BARAT, 97.5, 109.5), (TIMUR, 123.5, 135.5)): j = np.nonzero((lon > a) & (lon < b))[0]; k = np.s_[:, j[0]:j[-1]+1]; c[k] = sambung(np.dstack([c[k], gb(c, 2)[k]]), jarak_jahitan(lat, lon[k[1]], p), PX2, 21)[..., 0]
    cv = dari_lebar(c)
    # permukaan: warna laut dari citra 2 km, di luar itu biru laut lepas
    w = np.where(tepi > 0, dari_lebar(cer), 0).astype(np.float32); S = dari_lebar(lebar*cer[..., None])/np.maximum(w, 1e-3)[..., None]; w = np.where(w > .3, w, 0).astype(np.float32); air = LAUT+(warna_laut(S, w, .36, 8, ke_pantai(f, JAUH))-LAUT)*halus(tepi, 0, 1.5)[..., None]
    T = gabung(H, air*(1-w3)+dari_dekat(laut4)*w3, f, v)*(1-w3)+dari_dekat(T4)*w3; simpan_tanah(T, (1-separuh(gb(L.astype(np.float32), .6)))*(1-wd)+dari_dekat(air4)*wd, 'jauh-tanah', 93)
    # tutupan dari EPIC: dikurangi hamburan udara, ditajamin, sebarannya disamain sama VIIRS di wilayah bareng
    e, mu, kl = epic(M); e = lin(np.clip(e, 0, 255)/255); x = np.arange(.5, .96, .05); B0 = np.stack([np.interp(mu, x+.025, np.minimum.accumulate([np.percentile(e[..., k][(f < .02) & (mu >= a) & (mu < a+.05)], 4) for a in x])) for k in range(3)], 2)
    x = np.radians(np.arange(3, 22)); k = np.array([np.percentile((e-B0).min(2)[(f < .02) & (np.abs(kl-a) < .009)], 10) for a in x]); j = k > .004; q = np.polyfit(np.tan(x[j])**2, np.log(k[j]*np.cos(x[j])**4), 1, w=k[j])     # kilau di laut: turun sesuai kemiringan ombak (Cox-Munk)
    print(f'  kilau EPIC: puncak {np.exp(q[1]):.3f}, ragam kemiringan ombak {-1/q[0]:.3f}'); B0 = B0+(np.exp(np.polyval(q, np.tan(np.minimum(kl, 1))**2))/np.cos(np.minimum(kl, 1))**4*(1-f))[..., None]
    bg = B0+.75*rho(H)*(f*mu)[..., None]*np.array([1, .9, .8]); ce = ((e-bg)/(.9*mu[..., None]-bg)).min(2).astype(np.float32); ce = np.clip(ce+1.1*(ce-gb(ce, 2.2))+.5*(ce-gb(ce, 4.5)), 0, 1.2); sama = tepi > .4; qs = np.linspace(0, 1, 257)
    ce = np.interp(ce, np.quantile(ce[sama], qs)+np.arange(257)*1e-6, np.quantile(gb(cv, 1.2)[sama], qs)); ce = np.where((cv2.morphologyEx((f > .5).astype(np.uint8), cv2.MORPH_GRADIENT, np.ones((7, 7))) > 0) & (ce < .15), np.maximum(ce-.07, 0), ce); ce[ce < .012] = 0      # jejak garis pantai
    wv = halus(tepi+(.55*derau(31, M, M, 28)+.28*derau(32, M, M, 9))*np.clip(tepi/1.2, 0, 1), .15, 2.3)
    c = np.clip((ce*(1-wv)+cv*wv)*(1-wd)+dari_dekat(c4)*wd, 0, 1).astype(np.float32); simpan_abu(c, 'jauh-awan', quality=80)
    # tinggi di luar citra suhu: ditebak dari terang di tiga skala dan teksturnya, dilatih di kotak dekat
    zd = dari_dekat(z4*separuh(c4))/np.maximum(dari_dekat(separuh(c4)), 1e-3); b = gb(c, 3); F = np.stack([np.ones_like(c), b, gb(c, 9), gb(c, 24), np.sqrt(np.maximum(gb(c*c, 3)-b*b, 0))], -1); k = (dalam > .8) & (c > .03); W = np.sqrt(c[k]+.05)
    p = F@np.linalg.lstsq(F[k]*W[:, None], zd[k]*W, rcond=None)[0]; print(f'  tinggi tebakan vs termal: r = {np.corrcoef(p[k], zd[k])[0, 1]:.2f}, beda tengah {np.median(np.abs(np.interp(p[k], np.quantile(p[k], qs), np.quantile(zd[k], qs))-zd[k])):.1f} km')
    z = np.interp(p, np.quantile(p[k], qs), np.quantile(zd[k], qs))*(1-wd)+zd*wd; c2 = separuh(c); z = np.where(c2 > .004, np.clip(separuh(z*c)/np.maximum(c2, 1e-5), 1, 17.9), 0); simpan_abu(z/18, 'jauh-tinggi', quality=88)

# ---------- daftar buat gim dan buat tes, semuanya dibaca balik dari WebP yang udah jadi
def badai(lampiran):
    z, c = baca_abu('dekat-tinggi')*18, separuh(baca_abu('dekat-awan')); la, lo = grid(M, DEKAT); s = gb(np.where(c > .55, z, 0).astype(np.float32), 2.5); y, x = np.nonzero((cv2.dilate(s, np.ones((41, 41))) == s) & (s > 11)); out = []
    for i, j in sorted(zip(y, x), key=lambda k: -s[k]):
        k = np.s_[max(0, i-14):i+15, max(0, j-14):j+15]; out.append(dict(lat=round(float(la[i]), 3), lon=round(float(lo[j]), 3), tinggi_km=round(float(s[i, j]), 1), awan=round(float(c[i, j]), 2), jari_km=round(float(np.sqrt((z[k] > 11).mean())*29*1.19/2), 1)))
    json.dump(dict(sumber='VIIRS NOAA-20 I5 + warna asli, 15 Juni 2026, kira-kira 05:40 UTC (dihitung dari orbit; barat jahitan sekitar 100 menit kemudian)', badai=out), open(f'{lampiran}/badai.json', 'w'), indent=0); print(f'badai: {len(out)} puncak di atas 11 km, tertinggi {out[0]}')
def angka(lampiran):
    c = separuh(baca_abu('dekat-awan')); z = baca_abu('dekat-tinggi')*18; v = baca_abu('dekat-lampu'); air = np.asarray(Image.open(f'{A.keluar}/dekat-tanah.webp'))[..., 3]; la, lo = grid(M, DEKAT); la4, lo4 = grid(N, DEKAT); K = np.ones((15, 15)); mx, mz = cv2.dilate(c, K), cv2.dilate(z, K); T, lampu_kota = [], {}
    def ambil(s, n, jenis, r):
        s = s.copy(); s[:40] = s[-40:] = s[:, :40] = s[:, -40:] = 0
        for _ in range(n):
            i, j = np.unravel_index(np.argmax(s), s.shape); T.append(dict(lat=round(float(la[i]), 4), lon=round(float(lo[j]), 4), awan=round(float(c[i, j]), 3), tinggi_km=round(float(z[i, j]), 2), jenis=jenis)); s[max(0, i-r):i+r, max(0, j-r):j+r] = 0
    bersih = ((mx <= .004) & (mz <= .08) & (air > 254)).astype(np.uint8); ambil(cv2.distanceTransform(bersih, cv2.DIST_L2, 5), 5, 'laut cerah', 200)
    ambil(((c > .3) & (c < .7) & (cv2.erode(z, np.ones((3, 3))) > 1) & (mz < 2.8))*c, 5, 'kumulus', 200); ambil(((cv2.erode(c, np.ones((5, 5))) > .85) & (z > 12) & (np.abs(z-gb(z, 3)) < .5))*gb(z, 2), 6, 'puncak badai', 160)
    for n, a, o in (('Jakarta', -6.2, 106.83), ('Bandung', -6.92, 107.61), ('Semarang', -6.98, 110.42), ('Yogyakarta', -7.79, 110.37), ('Surabaya', -7.26, 112.74), ('Denpasar', -8.66, 115.21)):
        r = np.hypot(la4[:, None]-a, (lo4[None]-o)*np.cos(np.radians(a))); i, j = np.unravel_index(np.argmax(np.where(r < .2, v+gb(v, 3)*.02-r*.002, -1)), v.shape); lampu_kota[n] = dict(lat=round(float(la4[i]), 4), lon=round(float(lo4[j]), 4), nilai=round(float(v[i, j]), 3))
    json.dump(dict(catatan='dibaca balik dari WebP jadi; awan = rata 2x2 piksel dekat-awan, tinggi_km dari dekat-tinggi, lampu = akar terang linear', titik=T, lampu=lampu_kota), open(f'{lampiran}/angka.json', 'w'), indent=1); print('angka:', len(T), 'titik')
def render(c, z, T, px):
    # awan jadi medan tinggi, disinari dari barat, matahari 22 derajat di atas cakrawala; sinar dirunut ke arah matahari
    ax, ay, tan = -np.cos(.35), -np.sin(.35), np.tan(np.radians(22)); alas = z-(z-1)*halus(c, .35, .75)-.4*(z > 0); geser = lambda a, t: cv2.warpAffine(a, np.float32([[1, 0, -ax*t], [0, 1, -ay*t]]), a.shape[::-1], borderMode=cv2.BORDER_REPLICATE)
    tau = [np.zeros_like(c), np.zeros_like(c)]
    for t in range(1, int(17/tan/px), 2):
        cs, zs, bs = geser(c, t), geser(z, t), geser(alas, t)
        for i, h0 in enumerate((0, z)): h = h0+t*px*tan; tau[i] += 1.6*cs*halus(zs-h, 0, .5)*halus(h-bs, -.5, 0)
    s = gb(z*halus(c, 0, .25), 1.3); gx, gy = cv2.Sobel(s, cv2.CV_32F, 1, 0, scale=1/8/px), cv2.Sobel(s, cv2.CV_32F, 0, 1, scale=1/8/px); cos = np.cos(np.radians(22)); lam = np.clip((-gx*ax*cos-gy*ay*cos+np.sin(np.radians(22)))/np.sqrt(1+gx*gx+gy*gy), 0, 1)
    tanah = rho(T)*(.3+.7*np.exp(-tau[0]))[..., None]; a = c[..., None]; return dn(tanah*(1-a)+PUTIH*a*(.38+.75*lam*np.exp(-.5*tau[1]))[..., None])
def lembar(lampiran, pantai):
    k = 760; peta = {}; baca = lambda n: np.asarray(Image.open(f'{A.keluar}/{n}.webp').convert('RGBA'))
    def garis(im, box, warna):
        s, u, w, e = box; im = np.ascontiguousarray(im); q = im.shape[1]/(e-w)
        for p in pantai:
            for r in p:
                r = np.array(r); a, b = r.min(0), r.max(0)
                if not nyebrang(a, b) and b[0] > w and a[0] < e and b[1] > s and a[1] < u: cv2.polylines(im, [np.round((r*[q, -q]+[-w*q-.5, u*q-.5])*16).astype(np.int32)], False, warna, 1, cv2.LINE_AA, 4)
        return im
    def tulis(im, t):
        im = np.ascontiguousarray(im)
        for w, b in (((0, 0, 0), 5), ((255, 255, 255), 2)): cv2.putText(im, t, (12, 30), cv2.FONT_HERSHEY_SIMPLEX, .8, w, b, cv2.LINE_AA)
        return im
    def potong(im, box, dari, ppd): n = im.shape[0]; s, u, w, e = box; h, l = round((u-s)*ppd), round((e-w)*ppd); la, lo = u-(np.arange(h)+.5)/ppd, w+(np.arange(l)+.5)/ppd; return sampel(im, (lo-dari[2])/(dari[3]-dari[2])*n-.5, (dari[1]-la)/(dari[1]-dari[0])*n-.5)
    for d, box in (('dekat', DEKAT), ('jauh', JAUH)):
        for n in ('awan', 'tinggi', 'tanah', 'lampu'):
            im = baca(f'{d}-{n}'); q = cv2.resize(im, (k, k), interpolation=cv2.INTER_AREA); q = q[..., :3] if n != 'tanah' else np.clip(q[..., :3]*2., 0, 255).astype(np.uint8); peta[d+n] = tulis(q, f'{d}-{n} {im.shape[1]}x{im.shape[0]}'+(' (terang x2)' if n == 'tanah' else ''))
    jawa = (-9, -5.6, 105, 115.8); ppd = 2*k/10.8; tanah, lp = baca('dekat-tanah')[..., :3], baca('dekat-lampu')[..., :3]; a = tulis(garis(np.clip(potong(tanah, jawa, DEKAT, ppd)*2., 0, 255).astype(np.uint8), jawa, (255, 70, 50)), 'dekat-tanah + garis pantai (x2)'); b = tulis(garis(potong(lp, jawa, DEKAT, ppd), jawa, (0, 130, 255)), 'dekat-lampu + garis pantai')
    box = (-8, 0, 107, 116); i, j = np.s_[int(8/22*N):int(16/22*N)], np.s_[int(4/22*N):int(13/22*N)]; c = baca_abu('dekat-awan')[i, j]; z = besar(baca_abu('dekat-tinggi')*18, N)[i, j]; r = render(c, z, besar(tanah.astype(np.float32), N)[i, j], 22/N*111.2)
    r = tulis(cv2.resize(r, (2*k, int(2*k*8/9)), interpolation=cv2.INTER_AREA).astype(np.uint8), f'uji render lintang {box[0]}..{box[1]}, bujur {box[2]}..{box[3]}: cahaya dari barat, bayangan dari tinggi asli'); sisa = len(r)-len(a)-len(b); bawah = np.zeros((sisa, 2*k, 3), np.uint8); 
    for i, d in enumerate(('dekat', 'jauh')): bawah[:, i*(sisa+20):i*(sisa+20)+sisa] = cv2.putText(cv2.cvtColor(cv2.resize(baca(d+'-tanah')[..., 3], (sisa, sisa), interpolation=cv2.INTER_AREA), cv2.COLOR_GRAY2RGB), f'alfa {d}-tanah: putih = air', (10, sisa-12), cv2.FONT_HERSHEY_SIMPLEX, .6, (255, 60, 60), 2, cv2.LINE_AA)
    Image.fromarray(np.concatenate([np.concatenate([peta[d+n] for n in ('awan', 'tinggi', 'tanah', 'lampu')], 1) for d in ('dekat', 'jauh')]+[np.concatenate([r, np.concatenate([a, b, bawah])], 1)])).save(f'{lampiran}/lembar.png'); print('lembar.png jadi')

if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('--halus', nargs=4, required=True)
    for n in ('suhu', 'lebar', 'epic', 'kamera', 'pantai', 'bluemarble', 'blackmarble', 'ubin8', 'keluar'): p.add_argument('--'+n, required=True)
    p.add_argument('--lampiran', help='folder badai.json, angka.json, lembar.png (bawaan: folder induk --keluar)'); A = p.parse_args(); os.makedirs(A.keluar, exist_ok=True); cv2.setNumThreads(2)
    pantai = json.load(open(A.pantai)); lebar = rho(buka(A.lebar)); jauh(pantai, lebar, *dekat(pantai, lebar)); lampiran = A.lampiran or os.path.dirname(os.path.abspath(A.keluar)); badai(lampiran); angka(lampiran); lembar(lampiran, pantai)
