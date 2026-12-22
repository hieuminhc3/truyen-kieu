"""Trướng tiệc của Hồ Tôn Hiến ban đêm (H7-07, H7-08). Chạy python -B ve.py.
Trong trướng vải: bàn tiệc thấp bày rượu thịt bên phải (chỗ Hồ Tôn Hiến), đèn lồng, chân nến đứng.
Khoảng trống bên trái và giữa cho Kiều ngồi đánh đàn.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

CHAN = 620


def vai_truong():
    R(-10, 0, 1940, CHAN, 'c9b088', None)
    # Các múi vải trướng xếp nếp
    for i, x in enumerate(range(-40, 1960, 160)):
        F(f'{x} 0 L{x+160} 0 L{x+160} {CHAN} L{x} {CHAN}', 'cdb58e' if i % 2 else 'bfa57e')
        L(f'{x} 60 Q{x+10} 300 {x} {CHAN}', '9f8762', 3)
        L(f'{x+80} 90 Q{x+88} 330 {x+80} {CHAN-10}', 'dcc8a2', 2.5)
    # Diềm vải đỏ võng phía trên
    R(-10, -10, 1940, 70, '7a2e22', INK, 5)
    for x in range(-60, 1960, 240):
        P(f'{x} 56 Q{x+120} 170 {x+240} 56', '9e3021', INK, 4)
        F(f'{x+20} 70 Q{x+120} 150 {x+220} 70 Q{x+120} 130 {x+20} 70', '7a2622')
        O(x, 60, 14, 14, 'd9a54a', INK, 3)
        L(f'{x} 72 L{x} 150', 'd9a54a', 4)
        P(f'{x-8} 148 L{x+8} 148 L{x+10} 186 L{x-10} 186', '9e3021', INK, 2.5)
    # Bình phong gấm sau chỗ ngồi chủ tiệc
    with T(1340, CHAN):
        for i in range(4):
            x = -320 + i * 160
            P(f'{x} 0 L{x} -400 L{x+160} -400 L{x+160} 0', '5e3a2c', INK, 5)
            R(x + 14, -386, 132, 372, '8f6a3a', INK, 3)
            R(x + 22, -378, 116, 356, 'b48a4a', None)
            with T(x + 80, -200, .9):
                O(0, 40, 50, 14, '7d6034', None)
                L('0 40 Q-10 -40 20 -120', '5a4430', 4)
                for px, py in [(20, -120), (-14, -60), (18, -40), (-6, -100)]:
                    O(px, py, 18, 14, 'c8553e', '7a2622', 2.5)
                    O(px, py, 6, 5, 'f0d08a', None)
        R(-330, -412, 660, 16, '3e2a22', INK, 4)
    R(-10, CHAN - 40, 1940, 40, '6e5034', INK, 4)


def ban_tiec():
    # Nệm chủ tiệc
    with T(1340, 712):
        O(0, 0, 150, 30, '9e3021', INK, 4)
        O(0, -6, 128, 18, 'b8493a', None)
    with T(1340, 790):
        O(0, 70, 380, 36, '5c4232', None)
        P('-330 -30 L330 -30 370 26 -370 26', '7a3a26', INK, 5)
        F('-370 14 L370 14 370 26 -370 26', '5a2a20')
        R(-360, 26, 720, 34, '8f4a2e', INK, 4)
        L('-350 40 L350 40', 'd9a54a', 3)
        for s in (-1, 1):
            with T(s * 330, 60, s, 0, 1):
                P('-16 0 L16 0 L20 80 Q0 92 -12 80', '6f3020', INK, 4)
        binh_ruou(-230, -24, 1.05)
        binh_ruou(-150, -24, .8, 'cfc4a8', '7a2e22')
        bat_dia(-40, -22, 1.2, mon='c8743e')
        bat_dia(90, -26, 1.0, mon='e3c27a')
        bat_dia(200, -20, 1.1, mon='b45a3a')
        for dx in (-90, 30, 150, 270):
            chen(dx, -14, .85)
        # Đĩa trái cây
        with T(290, -30, .9):
            O(0, 10, 50, 12, 'e9e2cf', INK, 3)
            for x, y, c in [(-20, -10, 'd9853a'), (16, -12, 'c9a03a'), (-2, -30, 'b4532e')]:
                O(x, y, 18, 18, c, INK, 3)


def chan_nen(x, day, k=1):
    with T(x, day, k):
        O(0, 6, 80, 12, '5c4232', None)
        P('-60 0 Q-30 -20 -10 -30 L-10 -360 L10 -360 L10 -30 Q30 -20 60 0', 'b58a45', INK, 4)
        F('2 -360 L10 -360 L10 -30 Q30 -20 60 0 L10 0', '8a6430')
        O(0, -360, 50, 12, 'c99b45', INK, 4)
    nen_do(x, day - 360 * k - 6, k * 1.1, 60)


def ve():
    moi('c9b088')
    san_van(CHAN, 'a07a54', buoc=.4, seed=12)
    # Thảm lớn dưới sàn
    P('180 700 L1740 700 1900 1085 20 1085', '7a2e22', INK, 4)
    P('240 720 L1680 720 1820 1060 100 1060', '8f3a28', 'd9a54a', 3)
    vai_truong()
    ban_tiec()
    chan_nen(200, 1000, 1.3)
    chan_nen(1760, 760, .9)
    for x, y in [(420, 230), (960, 210), (1560, 230)]:
        den_long(x, y, .85, True, day=170)
    cot(60, 1040, 1060, 1.15, '7a3a26')
    cot(1860, 1040, 1060, 1.15, '7a3a26')
    den = [(200, 520, 340, .62), (1760, 430, 260, .5), (420, 230, 280, .55), (960, 210, 280, .55),
           (1560, 230, 290, .55), (1340, 760, 360, .3)]
    p = dem(xuat(), den, he=(.40, .44, .68))
    lum = (p @ np.array([.299, .587, .114]))[:, :, None]
    p = p * .82 + lum * .18
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'tiec-ho-ton-hien_dem.png', compress_level=4)
    so_do(im)
