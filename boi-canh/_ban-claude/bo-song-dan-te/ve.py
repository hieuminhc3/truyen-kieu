"""Bờ sông Tiền Đường có đàn tế giải oan (H9-08, H9-09). Chạy python -B ve.py.
Đàn tế bên phải: bàn thờ phủ vải trắng, bài vị, lư hương, mâm lễ, phướn trắng trên sào tre.
Sông rộng phía sau, trời hơi xám. Bãi trống bên trái và giữa cho cả nhà quỳ khóc hướng về đàn.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do


def song():
    R(-10, 380, 1940, 300, 'a3b9b9', None)
    nui([(260, 300, 260), (720, 320, 220), (1300, 290, 280), (1760, 315, 230)], 385, 'aab6ad', d=2.5)
    hang_cay(345, 372, -20, 1940, ['98a68f', '8e9d86'], seed=5, buoc=45, k=(.3, .42))
    F('-10 388 L1930 388 1930 404 -10 404', '96adae')
    for i, y in enumerate(range(420, 660, 26)):
        for x in range(-20 + (i % 3) * 70, 1940, 210):
            L(f'{x} {y} L{x+70+i*6} {y}', 'c9d8d5', 2.5)


def phuon(x, day, cao, k=1, song_=0):
    with T(x, day, k):
        L(f'0 0 L0 -{cao}', INK, 10)
        L(f'0 0 L0 -{cao}', 'a89a62', 6)
        for y in range(-cao + 60, -20, 70):
            L(f'-6 {y} L6 {y}', '7d7048', 3)
        L(f'0 -{cao-10} L{-70} -{cao-10}', INK, 6)
        L(f'0 -{cao-10} L{-70} -{cao-10}', 'a89a62', 3)
        h = cao * .55
        P(f'-66 -{cao-12} L-6 -{cao-12} Q{-4+song_} -{cao-12-h*.5} {-8} -{cao-12-h} L-36 -{cao-12-h-40} '
          f'L-64 -{cao-12-h} Q{-70+song_} -{cao-12-h*.5} -66 -{cao-12}'.replace('-{', '-{'), 'f1ede0', INK, 4)
        for y0 in (.25, .5, .75):
            yy = cao - 12 - h * y0
            L(f'-56 -{yy} L-16 -{yy}', 'cfc8b4', 2.5)


def dan_te():
    with T(1440, 820):
        O(0, 110, 330, 30, '8a7a5c', None)
        # Bàn thờ phủ vải trắng
        P('-260 -40 L260 -40 L280 0 L-280 0', 'e9e4d4', INK, 5)
        P('-280 0 L280 0 L290 140 L-290 140', 'f1ede0', INK, 5)
        for x in (-200, -100, 0, 100, 200):
            L(f'{x} 6 Q{x+8} 70 {x+4} 136', 'd2cbb8', 3)
        F('-290 110 L290 110 290 140 -290 140', 'd2cbb8')
        # Bài vị
        with T(0, -40):
            P('-44 0 L44 0 L40 -24 L-40 -24', '5a3526', INK, 4)
            P('-30 -24 L30 -24 L30 -220 Q0 -250 -30 -220', '7a2e22', INK, 5)
            R(-20, -206, 40, 170, 'e3c27a', None)
            # Nét chữ nho cách điệu, không đọc được
            for d in ['-10 -190 L10 -192', '-6 -182 Q0 -176 -8 -168', '4 -184 Q10 -174 6 -166',
                      '-12 -150 L12 -152', '0 -158 L0 -134', '-10 -128 Q0 -122 10 -130',
                      '-8 -110 L8 -112', '-4 -104 Q-10 -94 -12 -86', '4 -104 Q8 -94 12 -88',
                      '-10 -74 L10 -76', '-2 -82 Q2 -68 -4 -58']:
                L(d, '7a2e22', 3.5)
        # Lư hương và hương
        with T(-140, -44):
            P('-40 0 Q-50 -50 0 -54 Q50 -50 40 0', '9a8a5a', INK, 4)
            O(0, -54, 44, 10, '7d6e48', INK, 3)
            for dx in (-14, 0, 14):
                L(f'{dx} -56 L{dx*1.3} -140', 'b4533a', 3)
                O(dx * 1.3, -142, 3, 3, 'f0a050', None)
        # Mâm lễ, nến trắng
        bat_dia(150, -44, 1.1, mon='d9b46a')
        bat_dia(220, -46, .8, mon='c8743e')
        for x in (-230, 230):
            with T(x, -40):
                R(-10, -70, 20, 70, 'f1ede0', INK, 3)
                P('0 -74 Q-8 -86 0 -100 Q8 -86 0 -74', 'ffd36e', 'e07a2e', 2)


def ve():
    moi('cfd6d2')
    may(400, 140, .6, 'e4e6de', 'd9dcd4')
    may(1250, 100, -.6, 'e4e6de', 'd9dcd4')
    song()
    # Bờ cát
    F('-10 640 Q500 600 1000 650 Q1400 690 1930 640 L1930 1090 -10 1090', 'bba67f')
    F('-10 680 Q500 640 1000 690 Q1400 730 1930 680 L1930 720 Q1400 770 1000 730 Q500 680 -10 720', 'aa9470')
    # Chiếu trải trước đàn
    P('560 860 L1140 860 1220 1020 480 1020', 'd4bd86', INK, 4)
    for x in range(0, 13):
        t = x / 12
        L([(560 + 580 * t, 862), (480 + 740 * t, 1018)], 'b89f68', 2)
    phuon(1150, 830, 520, 1.0, 10)
    phuon(1760, 820, 560, 1.05, -8)
    dan_te()
    rng = Random(4)
    for i in range(22):
        x, y = rng.randrange(0, 1920), rng.randrange(700, 1060)
        if 420 < x < 1800:
            continue
        co(x, y, .5 + (y - 640) / 900, '8b9654', '57603c')
    lau(60, 1080, 1.2, 8)
    lau(220, 1080, .9, -4)
    da(320, 960, .8)
    p = chinh_ngay(xuat(), .78) * .84
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'bo-song-dan-te_ngay.png', compress_level=4)
    so_do(im)
