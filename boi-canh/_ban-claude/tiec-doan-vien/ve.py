"""Sảnh tiệc đoàn viên nhà Kim Trọng ban đêm (H10-03..H10-06, H10-09). Chạy python -B ve.py.
Gian giữa có hoành phi, cửa bức bàn chạm song, hai cột đỏ, rèm đỏ vén hai bên.
Bàn tiệc thấp ở hậu cảnh giữa (chỗ cho ba người), đèn lồng đỏ, nến đỏ. Tiền cảnh trống cho cả nhà.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

CHAN = 630
GO = '8a5a38'


def cua_bang(x0, x1, y0, y1):
    """Dãy cửa bức bàn có song chạm, chia đố."""
    n = max(2, int((x1 - x0) / 130))
    w = (x1 - x0) / n
    for i in range(n):
        x = x0 + i * w
        P(f'{x} {y0} L{x+w} {y0} L{x+w} {y1} L{x} {y1}', GO, INK, 5)
        R(x + 14, y0 + 16, w - 28, (y1 - y0) * .55, 'e3c99a', INK, 3)
        for k in range(1, 5):
            xx = x + 14 + (w - 28) * k / 5
            L(f'{xx} {y0+18} L{xx} {y0+16+(y1-y0)*.55-2}', '9e6a40', 3)
        for k in range(1, 6):
            yy = y0 + 16 + (y1 - y0) * .55 * k / 6
            L(f'{x+16} {yy} L{x+w-16} {yy}', '9e6a40', 3)
        R(x + 14, y0 + 30 + (y1 - y0) * .55, w - 28, (y1 - y0) * .3, '7a4a2e', INK, 3)
        O(x + w / 2, y0 + 30 + (y1 - y0) * .7, (w - 50) / 2, (y1 - y0) * .1, '9e6a40', '5e3a24', 3)


def hoanh_phi():
    with T(960, 120):
        P('-260 -60 L260 -60 L280 60 L-280 60', '3a2620', INK, 6)
        R(-250, -46, 500, 92, '9e3021', 'd9a54a', 4)
        for i, x in enumerate((-160, -54, 54, 160)):
            with T(x, 0, .9):
                for d in ['-24 -26 L24 -28', '0 -34 L0 30', '-26 0 Q0 -8 26 4', '-20 24 Q-8 10 -2 18',
                          '20 22 Q8 12 4 18'][i % 2::1][:4]:
                    L(d, 'e3c27a', 6)


def ban_tiec():
    with T(960, 690):
        O(0, 70, 330, 30, '4a2e22', None)
        P('-300 -20 L300 -20 330 20 -330 20', '7a3a26', INK, 5)
        R(-330, 20, 660, 30, '8f4a2e', INK, 4)
        L('-320 34 L320 34', 'd9a54a', 3)
        for s in (-1, 1):
            with T(s * 290, 50, s, 0, 1):
                P('-14 0 L14 0 L18 70 Q0 80 -10 70', '6f3020', INK, 4)
        bat_dia(-170, -16, 1.0, mon='c8743e')
        bat_dia(-40, -20, 1.15, mon='e3c27a')
        bat_dia(100, -18, 1.0, mon='b45a3a')
        binh_ruou(220, -18, .85)
        for dx in (-240, -100, 30, 160, 270):
            chen(dx, -10, .8)
        with T(-260, -24, .8):
            O(0, 10, 50, 12, 'e9e2cf', INK, 3)
            for x, y, c in [(-20, -10, 'd9853a'), (16, -12, 'c9a03a'), (-2, -30, 'b4532e')]:
                O(x, y, 18, 18, c, INK, 3)


def ve():
    moi('b48a5a')
    san_gach(CHAN, 'a7865e')
    # Thảm đỏ
    P('620 640 L1300 640 1560 1085 360 1085', '8f2e22', INK, 4)
    P('650 660 L1270 660 1500 1070 420 1070', '9e3021', 'd9a54a', 3)
    # Vách gỗ hậu cảnh
    R(-10, 0, 1940, CHAN, '9e6a40', None)
    cua_bang(200, 760, 220, CHAN - 10)
    cua_bang(1160, 1720, 220, CHAN - 10)
    # Khám giữa sau bàn tiệc: bình phong nền đỏ, chữ Hỷ cách điệu tròn
    P('790 220 L1130 220 L1130 620 L790 620', '7a2e22', INK, 6)
    R(810, 240, 300, 360, '9e3021', 'd9a54a', 4)
    with T(960, 400):
        O(0, 0, 110, 110, None, 'd9a54a', 6)
        O(0, 0, 84, 84, None, 'd9a54a', 3)
        for g in range(0, 360, 45):
            with T(0, 0, 1, g):
                P('0 -14 Q-22 -44 0 -70 Q22 -44 0 -14', 'c8553e', 'd9a54a', 3)
        O(0, 0, 18, 18, 'e3c27a', 'd9a54a', 3)
    R(-10, 0, 1940, 60, '5a3526', INK, 5)
    R(-10, 180, 1940, 34, '6f4630', INK, 5)
    hoanh_phi()
    R(-10, CHAN - 16, 1940, 20, '5a3526', INK, 4)
    ban_tiec()
    cot(110, 1060, 1080, 1.15, '9f452f')
    cot(1810, 1060, 1080, 1.15, '9f452f')
    rem(150, 60, '9e3021', 300, True)
    rem(1770, 60, '9e3021', 300, False)
    for x, y in [(480, 300), (1440, 300)]:
        den_long(x, y, .8, True, day=110)
    for x in (700, 1220):
        nen_do(x, 600, 1.0, 70)
    den = [(480, 300, 300, .8), (1440, 300, 300, .8), (700, 560, 220, .6),
           (1220, 560, 220, .6), (960, 700, 400, .35)]
    p = dem(xuat(), den, he=(.40, .44, .68))
    lum = (p @ np.array([.299, .587, .114]))[:, :, None]
    p = p * .85 + lum * .15
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'tiec-doan-vien_dem.png', compress_level=4)
    so_do(im)
