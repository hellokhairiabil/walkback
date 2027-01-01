"""Tulang dan bobot. Semua tulang tanpa putaran awal, jadi game tinggal memutar sumbu X, Y, Z biasa."""
import numpy as np
from alat import halus

_K = dict(arm=(.200, 1.485, -.058), forearm=(.2870, 1.2050, -.0780), hand=(.3285, .9620, .0060), fingers=(.3500, .8720, .0290),
          thigh=(.098, .925, -.008), shin=(.1500, .5400, -.0220), foot=(.1865, .1050, -.0800))
INDUK = dict(root=None, hips='root', spine='hips', chest='spine', head='chest')
SENDI = dict(root=(0, 0, 0), hips=(0, .98, -.010), spine=(0, 1.14, -.005), chest=(0, 1.30, -.010), head=(0, 1.585, -.015))
for sisi, t in (('L', 1), ('R', -1)):
    for nama, induk in (('arm', 'chest'), ('forearm', 'arm' + sisi), ('hand', 'forearm' + sisi), ('fingers', 'hand' + sisi)):
        SENDI[nama + sisi], INDUK[nama + sisi] = (_K[nama][0] * t,) + _K[nama][1:], induk
for sisi, t in (('L', 1), ('R', -1)):
    for nama, induk in (('thigh', 'hips'), ('shin', 'thigh' + sisi), ('foot', 'shin' + sisi)):
        SENDI[nama + sisi], INDUK[nama + sisi] = (_K[nama][0] * t,) + _K[nama][1:], induk
TULANG = list(SENDI)


def campur(n, *isi):
    """isi: (nama tulang, bobot larik/angka). dinormalkan, balikin (n, 19)"""
    W = np.zeros((n, len(TULANG)))
    for nama, w in isi:
        W[:, TULANG.index(nama)] += w
    return W / np.maximum(W.sum(1, keepdims=True), 1e-9)


def bobot_celana(P, sisi):
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]
    # lipat paha: batasnya miring, tinggi di luar, rendah di selangkangan
    garis_ = .905 + .22 * (x - .10) + .10 * np.maximum(-z - .03, 0)
    paha = halus(.075, -.065, y - garis_) * halus(.004, .055, x)
    lutut = y - .540 - .25 * (z + .022)
    betis = halus(.034, -.034, lutut)
    return campur(len(P), ('hips', 1 - paha), ('thigh' + sisi, paha * (1 - betis)), ('shin' + sisi, paha * betis))


def bobot_badan(P):
    y = P[:, 1]
    a, b = halus(1.105, 1.185, y), halus(1.225, 1.335, y)
    return campur(len(P), ('hips', 1 - a), ('spine', a * (1 - b)), ('chest', a * b))


def bobot_lengan(P, sisi):
    c, e = np.array(SENDI['armL']), np.array(SENDI['forearmL'])
    Q = np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1)
    u = (e - c) / np.linalg.norm(e - c)
    t = (Q - c) @ u
    atas = halus(-.010, .085, t + .25 * (Q[:, 0] - c[0] - u[0] * t))
    bawah = halus(.030, -.030, Q[:, 1] - e[1] + .30 * (Q[:, 2] - e[2]))
    return campur(len(P), ('chest', 1 - atas), ('arm' + sisi, atas * (1 - bawah)), ('forearm' + sisi, atas * bawah))


def bobot_sepatu(P, batang):
    """batang kain di atas sepatu melentur: bawah ikut kaki, atas ikut betis. sepatunya sendiri kaku"""
    k = halus(.112, .185, P[:, 1]) * batang
    return campur(len(P), ('footL', 1 - k), ('shinL', k))


def bobot_leher(P, v):
    k = halus(.002, .052, v)
    return campur(len(P), ('chest', 1 - k), ('head', k))


def bobot_sarung(P, sisi):
    from pelengkap import PERGELANGAN, _D, _S, JARI
    Q = np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1) - PERGELANGAN
    d, si = Q @ _D, Q @ _S
    pk = np.interp(si, [-.030, -.0102, .0108, .0315], [JARI[k][1] for k in ('kelingking', 'manis', 'tengah', 'telunjuk')])
    j = halus(-.010, .012, d - pk)
    # jempol ikut telapak
    j = np.where(si > .0435 + .10 * np.maximum(.09 - d, 0), 0, j)
    return campur(len(P), ('hand' + sisi, 1 - j), ('fingers' + sisi, j))
