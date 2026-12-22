"""Hiên nhà ban đêm, bàn cờ dưới trăng (H10-10, H10-11). Chạy python -B ve.py.
Nhìn từ trong hiên ra vườn: diềm mái và hai cột đỏ đóng khung, lan can gỗ, ngoài vườn có hồ nước,
cây liễu, núi xa và trăng vừa lên. Án thấp giữa hiên bày bàn cờ, bình rượu, chén; chậu hoa bên phải.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

TRANG = (1300, 300, 62)
HIEN = 690


def vuon():
    R(-10, 0, 1940, HIEN, 'b8d0d8', None)
    O(*TRANG[:2], TRANG[2], TRANG[2], 'f6f0dc', None)
    may(620, 200, .6, 'e6e8e0', 'dadfd8')
    nui([(300, 330, 260), (820, 360, 220), (1650, 350, 260)], 440, 'a2b4b0', d=2.5)
    hang_cay(410, 450, -20, 1940, ['90a690', '86a088'], seed=6, buoc=50, k=(.35, .5))
    # Hồ nước có bóng trăng
    F('-10 470 Q960 450 1930 470 L1930 600 Q960 620 -10 600', 'a9c6cf')
    for i, y in enumerate(range(482, 596, 16)):
        w = 26 + i * 6
        L(f'{TRANG[0]-w} {y} L{TRANG[0]+w} {y}', 'eef0e4', 3)
    F('-10 600 Q960 620 1930 600 L1930 700 -10 700', '9cb08a')
    lieu(300, 640, .9, seed=4)
    thong(1700, 660, .8, seed=6)
    for x in (560, 900, 1500):
        bui(x, 640, .6, '8aa47e')


def lan_can():
    R(-10, HIEN - 100, 1940, 18, '7a3a26', INK, 4)
    R(-10, HIEN - 10, 1940, 24, '6f3020', INK, 4)
    for x in range(-10, 1940, 60):
        R(x, HIEN - 84, 12, 76, '8a4a2e', INK, 3)
    for x in (240, 720, 1200, 1680):
        R(x - 16, HIEN - 130, 32, 140, '7a3a26', INK, 4)
        O(x, HIEN - 134, 22, 10, '9e5034', INK, 3)


def an_co():
    with T(960, 860):
        O(0, 70, 260, 26, '3e2a22', None)
        P('-220 -30 L220 -30 250 10 -250 10', '7a4a2e', INK, 5)
        R(-250, 10, 500, 26, '6f3e26', INK, 4)
        for s in (-1, 1):
            with T(s * 220, 36, s, 0, 1):
                P('-14 0 L14 0 L18 56 Q0 64 -10 56', '5a3526', INK, 4)
        # Bàn cờ tướng với quân cờ tròn
        with T(-30, -34):
            P('-110 -6 L110 -6 L120 14 L-120 14', 'd9b06a', INK, 4)
            P('-110 -6 L110 -6 L96 -34 L-96 -34', 'e3c27a', INK, 4)
            for k in range(1, 5):
                y = -34 + 28 * k / 5
                f = k / 5
                L(f'{-96-14*f} {y} L{96+14*f} {y}', '9a7a3a', 2)
            for k in range(1, 8):
                t = k / 8
                L(f'{-96+192*t} -34 L{-110+220*t} -6', '9a7a3a', 2)
            for x, y, c in [(-70, -26, 'b4322a'), (-30, -14, 'b4322a'), (40, -28, '3a3a3a'), (70, -12, '3a3a3a'),
                            (10, -22, 'b4322a'), (90, -26, '3a3a3a')]:
                O(x, y, 11, 6, 'efe6cf', INK, 2)
                O(x, y - 1, 5, 2.5, c, None)
        binh_ruou(170, -30, .7)
        chen(110, -24, .8)
        chen(-180, -24, .8)
    for x in (650, 1270):
        with T(x, 900):
            O(0, 0, 110, 24, '9e3021', INK, 4)
            O(0, -6, 92, 14, 'b8493a', None)


def chau_hoa(x, y, k=1):
    with T(x, y, k):
        O(0, 10, 90, 16, '3e2a22', None)
        P('-70 -90 L70 -90 L54 0 L-54 0', '5a7a8a', INK, 5)
        R(-76, -102, 152, 16, '4a6878', INK, 4)
        L('-40 -60 Q0 -40 40 -60', 'e8e2c8', 3)
        for d in ['-20 -100 Q-40 -180 -80 -220', '0 -100 Q10 -200 -10 -280', '20 -100 Q50 -170 90 -200']:
            L(d, '4f6a3a', 6)
        for x_, y_ in [(-80, -220), (-10, -280), (90, -200), (-50, -170), (40, -150)]:
            with T(x_, y_):
                for g in range(0, 360, 72):
                    with T(0, 0, 1, g):
                        P('0 0 Q-10 -14 0 -26 Q10 -14 0 0', 'f0d0d8', INK, 2.5)
                O(0, 0, 7, 7, 'e3c27a', INK, 2)
        for x_, y_, g in [(-40, -150, -40), (30, -190, 30), (-10, -220, -10)]:
            with T(x_, y_, 1, g):
                P('0 0 Q-14 -20 0 -40 Q14 -20 0 0', '6a8a4a', INK, 2.5)


def ve():
    moi('b8d0d8')
    vuon()
    # Sàn hiên
    san_van(HIEN, 'a07a54', buoc=.36, seed=8)
    lan_can()
    an_co()
    chau_hoa(1560, 860, 1.0)
    chau_hoa(330, 880, .8)
    # Diềm mái hiên và cột
    F('-10 -10 L1930 -10 L1930 70 Q960 110 -10 70', '3e2a22')
    L('-10 70 Q960 110 1930 70', INK, 8)
    for x in range(40, 1940, 80):
        L(f'{x} -10 L{x} {70+40*(1-((x-960)/960)**2)}', '5a3526', 6)
    for x in range(-60, 1960, 120):
        y = 72 + 40 * (1 - ((x + 60 - 960) / 960) ** 2)
        P(f'{x} {y} Q{x+60} {y+34} {x+120} {y}', '7a3a26', INK, 3)
    cot(90, 1070, 1080, 1.1, '9f452f')
    cot(1830, 1070, 1080, 1.1, '9f452f')
    den_long(250, 130, .7, True, day=0)
    den = [(250, 150, 300, .7), (960, 800, 300, .25)]
    p = dem(xuat(), den, trang=TRANG, he=(.42, .5, .8))
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'ban-co-duoi-trang_dem.png', compress_level=4)
    so_do(im)
