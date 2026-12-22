"""Chiến trường sau trận phục kích (H7-04, H7-05, MD-02). Chạy python -B ve.py.
Khói xám, cờ đổ, tên cắm đất, lửa hắt cam ở chân trời. Giữa khung để trống cho Từ Hải chết đứng.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do


def khoi(x, y, k=1, m='8d8883', seed=1):
    rng = Random(seed)
    with T(x, y, k):
        puffs = []
        for i in range(10):
            puffs.append((rng.randint(-20, 20) + i * i * 3.5, -i * 40 + rng.randint(-8, 8), 34 + i * 11))
        for i, (dx, dy, r) in reversed(list(enumerate(puffs))):
            c = mau(m, 1 + i * .025, 1 + i * .025, 1 + i * .025)
            with T(dx, dy, r / 70):
                P('-70 10 Q-80 -30 -40 -46 Q-20 -76 14 -62 Q50 -70 62 -36 Q84 -10 60 18 Q0 34 -70 10',
                  c, mau(c, .9, .9, .91), 2.5)


def ten(x, y, k=1, g=0):
    with T(x, y, k, g):
        L('0 0 L0 -70', INK, 6)
        L('0 0 L0 -70', '8a6a4c', 3)
        P('0 -58 L-10 -76 L-10 -90 L0 -74 L10 -90 L10 -76', 'ded6c4', INK, 2.4)


def co_do(x, y, k=1, g=0, m='9e3021'):
    """Cờ gãy đổ nghiêng, lá cờ rách phủ đất."""
    with T(x, y, k, g):
        L('0 0 L0 -360', INK, 10)
        L('0 0 L0 -360', '6b4a34', 6)
        P('-6 -360 L4 -362 L-2 -380 L-8 -370', '6b4a34', INK, 3)
        P('4 -340 Q60 -350 110 -326 L96 -300 L128 -280 L90 -262 Q50 -250 4 -260', m, INK, 4)
        F('4 -276 Q50 -266 90 -276 L128 -280 L90 -262 Q50 -250 4 -260', bong(m))
        P('40 -300 L60 -292 L52 -280', mau(m, .6, .55, .6), None, 0)


def banh_xe(x, y, k=1, g=0):
    with T(x, y, k, g, k * .5):
        O(0, 0, 110, 110, None, INK, 14)
        O(0, 0, 110, 110, None, '7b5a3e', 8)
        for a in range(0, 180, 30):
            with T(0, 0, 1, a):
                L('-104 0 L104 0', INK, 9)
                L('-104 0 L104 0', '8f6a48', 5)
        O(0, 0, 22, 22, '6b4a34', INK, 4)


def khien(x, y, k=1):
    with T(x, y, k, 0, k * .55):
        O(0, 0, 70, 70, '7a4a32', INK, 5)
        O(0, 0, 54, 54, '9e3021', None)
        O(0, 0, 16, 16, 'c3c3b8', INK, 3)
        L('-50 -10 L-20 30', '5a3526', 4)


def cay_chet(x, y, k=1):
    with T(x, y, k):
        P('-26 0 Q-14 -160 -30 -300 L-6 -300 Q10 -160 30 0', '4f4038', INK, 5)
        for d in ['-20 -200 Q-90 -260 -150 -250', '-18 -260 Q40 -330 110 -340',
                  '-28 -290 Q-60 -360 -50 -420', '-90 -250 L-120 -300', '50 -320 L70 -380']:
            L(d, INK, 12)
            L(d, '5f4d42', 6)


def ve():
    moi('9a9790')
    R(-10, -10, 1940, 470, '9fa09a', None)
    nui([(300, 300, 260), (760, 330, 220), (1240, 290, 270), (1700, 320, 240)], 450, '7f847f')
    # Đồn trại cháy rụi ở xa
    for x in range(380, 1560, 70):
        h = Random(x).randint(20, 60)
        P(f'{x-8} 470 L{x-8} {470-h} L{x} {462-h} L{x+8} {470-h} L{x+8} 470', '3e3530', INK, 2.5)
    for x, k in [(560, .5), (1360, .55), (900, .4)]:
        with T(x, 470, k):
            P('-140 0 L-60 -120 L0 -200 L40 -120 L-10 -60 L60 -90 L140 0', '4a3e36', INK, 4)
    R(-10, 465, 1940, 620, 'a08a6c', None)
    F('0 470 L1920 470 1920 520 0 520', '8a765c')
    for x, y, k, s in [(560, 450, 1.0, 1), (1360, 450, 1.1, 4), (900, 455, .8, 7), (220, 470, .9, 9)]:
        khoi(x, y, k, 'a39e98', s)
    F('0 430 Q480 400 960 440 Q1440 410 1920 430 L1920 480 0 480', 'aca69e')
    # Vết cháy và đất bị dẫm nát
    rng = Random(77)
    for i in range(26):
        x, y = rng.randrange(0, 1920), rng.randrange(540, 1070)
        if 450 < x < 1470 and 600 < y < 980:
            continue
        O(x, y, rng.randrange(30, 90), rng.uniform(6, 14), rng.choice(['8f7a60', '937d62', '86725a']), None)
    for i in range(60):
        x, y = rng.randrange(0, 1920), rng.randrange(560, 1060)
        if 470 < x < 1450 and 620 < y < 960:
            continue
        ten(x, y, .5 + (y - 520) / 900, rng.uniform(-25, 25))
    co_do(330, 760, 1.0, -35)
    co_do(1590, 740, -.95, 30, 'c9a03a')
    co_do(740, 600, .6, 50)
    co_do(1240, 610, -.6, -55, '9e3021')
    banh_xe(1450, 900, .9, 20)
    khien(500, 930, 1.1)
    khien(1300, 1010, .9)
    for x, y, g in [(620, 1000, 12), (1180, 950, -18)]:
        with T(x, y, 1, g):
            L('-160 0 L120 0', INK, 9)
            L('-160 0 L120 0', '6b4a34', 5)
            P('120 -8 L180 0 L120 8', 'c3c3b8', INK, 3)
    cay_chet(120, 1080, 1.4)
    for x, y, k in [(540, 1050, .8), (1380, 1060, .7), (60, 700, .6), (1850, 760, .7), (300, 600, .5), (1650, 620, .5)]:
        co(x, y, k, '8f8a5c', '5e5a3c')
    for x, y, g, k in [(1780, 900, -60, .7), (420, 650, 70, .5)]:
        with T(x, y, k, g):
            L('-100 0 L80 0', INK, 9)
            L('-100 0 L80 0', '6b4a34', 5)
    da(1700, 1050, 1.2, '8a8076')
    p = khoi_xam(xuat(), lua=(980, 470, 900, 190))
    # Tàn lửa bay
    y, x = np.ogrid[:1080, :1920]
    rng2 = np.random.default_rng(5)
    for u, v in rng2.integers([0, 80], [1920, 900], (70, 2)):
        d = np.hypot(x - u, y - v)
        p += (np.clip(3.2 - d, 0, 1))[:, :, None] * np.array([120, 50, 0])
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'chien-truong.png', compress_level=4)
    so_do(im)
