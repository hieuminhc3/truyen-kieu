"""Khoang thuyền trên sông Tiền Đường ban đêm (H7-09, H7-10). Chạy python -B ve.py.
Mui thuyền đan cót, cửa khoang hình vòm nhìn ra sông và trăng, rèm tre cuộn nửa chừng.
Án nhỏ có đèn dầu, giấy bút bên trái cho cảnh Kiều thắp đèn viết thơ.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

CHAN = 650
TRANG = (1210, 300, 52)


def ngoai():
    R(480, 120, 960, 540, 'b9cfd6', None)
    O(*TRANG[:2], TRANG[2], TRANG[2], 'f4efe0', None)
    may(620, 260, .5, 'dfe3dc', 'd3d9d2')
    may(1300, 200, -.45, 'dfe3dc', 'd3d9d2')
    nui([(640, 400, 200), (900, 380, 220), (1300, 410, 210)], 480, '8ea2a6', x0=480, x1=1440)
    R(480, 480, 960, 180, '9fbcc4', None)
    for i, y in enumerate(range(500, 650, 22)):
        for x in range(500 + (i % 2) * 60, 1430, 120):
            L(f'{x} {y} L{x+50} {y}', 'c9dde0', 2.5)
    # Vệt trăng trên nước
    for i, y in enumerate(range(492, 650, 14)):
        w = 22 + i * 6
        L(f'{TRANG[0]-w} {y} L{TRANG[0]+w} {y}', 'eef0e4', 3)
    # Bóng một con thuyền xa
    with T(760, 500, .5):
        P('-90 0 Q0 30 90 0 L70 -12 -70 -12', '5f6b70', INK, 3)
        P('-30 -12 Q0 -50 30 -12', '6f7b80', INK, 3)


def cot_dan(x0, y0, x1, y1):
    R(x0, y0, x1 - x0, y1 - y0, 'b59a6e', None)
    for y in range(y0 - y0 % 28, y1, 28):
        for x in range(x0 - x0 % 56 + ((y // 28) % 2) * 28, x1, 56):
            F([(max(x, x0), max(y, y0)), (min(x + 28, x1), max(y, y0)), (min(x + 28, x1), min(y + 28, y1)),
               (max(x, x0), min(y + 28, y1))], 'ab9064')


def mui():
    ngoai()
    # Vách khoang đan cót quanh cửa vòm
    cot_dan(-10, 0, 480, CHAN)
    cot_dan(1440, 0, 1930, CHAN)
    cot_dan(480, 0, 1440, 130)
    F('476 108 L476 300 Q480 120 960 110 L960 100 L476 100', 'b59a6e')
    F('1444 108 L1444 300 Q1440 120 960 110 L960 100 L1444 100', 'b59a6e')
    # Mui thuyền cong phía trên
    F('-10 -10 L1930 -10 L1930 230 Q960 10 -10 230', '8c7250')
    for k in (0, 1, 2):
        d = f'-10 {230-k*70} Q960 {10-k*60} 1930 {230-k*70}'
        L(d, INK, 12)
        L(d, '7a5a3e', 6)
    # Vòm cửa khoang
    L('480 660 L480 300 Q480 120 960 110 Q1440 120 1440 300 L1440 660', INK, 18)
    L('480 660 L480 300 Q480 120 960 110 Q1440 120 1440 300 L1440 660', '7a5a3e', 10)
    L('492 660 L492 302 Q494 136 960 126', 'a8825a', 3)
    # Rèm tre cuộn nửa trên cửa
    for x0, x1, h in ((540, 950, 250), (970, 1380, 200)):
        P(f'{x0} 150 L{x1} 150 L{x1} {h} L{x0} {h}', 'c7ad78', INK, 4)
        for y in range(158, h, 10):
            L(f'{x0+4} {y} L{x1-4} {y}', 'a68d5e', 2)
        O((x0 + x1) / 2, h + 6, (x1 - x0) / 2, 14, 'b39a68', INK, 4)
        for x in (x0 + 60, x1 - 60):
            L(f'{x} 140 L{x} {h+10}', '7a2e22', 4)
            O(x, h + 14, 6, 6, 'd9a54a', INK, 2)
    R(-10, CHAN - 20, 1940, 30, '6e5034', INK, 4)


def an_viet():
    with T(300, 860):
        O(0, 60, 250, 24, '5c4232', None)
        P('-220 -20 L220 -20 250 20 -250 20', '8a5a38', INK, 5)
        R(-250, 20, 500, 26, '6f4630', INK, 4)
        for s in (-1, 1):
            with T(s * 220, 46, s, 0, 1):
                P('-14 0 L14 0 L16 60 L-12 60', '5a3526', INK, 4)
        # Giấy, nghiên, bút
        with T(-40, -20, 1, -6):
            P('-90 0 L80 0 L70 -18 L-80 -18', 'efe8d4', INK, 3)
            for y in (-6, -12):
                L(f'-60 {y} L40 {y}', 'c9c0a8', 2)
        O(110, -24, 40, 10, '3e3a3a', INK, 3)
        O(110, -26, 26, 6, '1f1c1c', None)
        with T(60, -34, 1, -25):
            L('0 0 L120 0', INK, 8)
            L('0 0 L120 0', 'a8825a', 4)
            P('120 -4 L150 0 L120 4', '2c2624', INK, 2)
        # Đèn dầu
        with T(-170, -20):
            P('-24 0 L24 0 L14 -14 L8 -60 L-8 -60 L-14 -14', 'b58a45', INK, 3)
            P('-30 -60 Q0 -50 30 -60 Q24 -76 0 -78 Q-24 -76 -30 -60', 'c99b45', INK, 3)
            P('0 -80 Q-10 -94 0 -114 Q10 -94 0 -80', 'ffd36e', 'e07a2e', 2.5)
            F('0 -84 Q-4 -94 0 -104 Q4 -94 0 -84', 'fff4c8')


def ve():
    moi('b59a6e')
    R(480, 100, 960, 560, 'b9cfd6', None)
    san_van(CHAN, 'a07e58', buoc=.33, seed=21)
    mui()
    an_viet()
    # Gối tựa và tấm chiếu phía phải
    with T(1600, 900):
        P('-200 -30 L200 -30 260 60 -260 60', 'c7ad78', INK, 4)
        for x in range(-240, 260, 26):
            L(f'{x*.82} -28 L{x} 58', 'a68d5e', 2)
        with T(80, -40):
            P('-70 0 Q-80 -40 -40 -44 L50 -44 Q84 -40 74 0 Z', '6a7f8c', INK, 4)
            L('-50 -20 L60 -20', '4f6270', 3)
    den = [(140, 760, 520, 1.0)]
    p = dem(xuat(), den, trang=TRANG)
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'thuyen-song_dem.png', compress_level=4)
    so_do(im)
