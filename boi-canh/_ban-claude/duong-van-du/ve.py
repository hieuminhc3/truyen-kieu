"""Đường núi có sương và cây thông, nơi Giác Duyên gặp Tam Hợp (H8-02, H8-03).
Chạy python -B ve.py. Điểm tụ (960,435). Đường đất uốn từ dưới khung lên đèo, hai bên thông.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do


def suong(y, cao, m='e6e6dc'):
    F(f'-20 {y} Q300 {y-cao} 640 {y-cao*.4} Q960 {y-cao*1.1} 1300 {y-cao*.5} Q1620 {y-cao} 1940 {y} '
      f'L1940 {y+cao*.6} Q960 {y+cao*.2} -20 {y+cao*.6}', m)


def vach_da(x, y, k=1, lat=False, m='8e8a7c'):
    """Mỏm đá núi lớn ở mép khung."""
    with T(x, y, -k if lat else k, 0, k):
        P('0 0 L0 -420 Q40 -470 110 -440 Q170 -500 240 -430 Q300 -380 320 -260 Q360 -200 380 -60 L400 0',
          m, INK, 5)
        F('230 -430 Q300 -380 320 -260 Q360 -200 380 -60 L400 0 L250 0 Q300 -150 260 -260 Q250 -360 230 -430',
          mau(m, .8, .8, .84))
        for d in ['60 -380 Q90 -300 70 -200', '150 -400 Q180 -330 160 -250', '120 -160 Q150 -100 130 -40',
                  '300 -230 L330 -150']:
            L(d, mau(m, .62, .6, .64), 3)
        L('20 -400 Q60 -440 100 -420', sang(m, 1.2), 3)
        for px, py in [(80, -440), (200, -450), (300, -300)]:
            co(px, py, .5, '7f8f55', '505c36')


def ve():
    moi('c7d6d2')
    may(200, 120, .6)
    may(1400, 90, -.7)
    nui([(260, 150, 110), (430, 100, 120), (700, 210, 100), (1260, 140, 130), (1530, 90, 120),
         (1760, 180, 100)], 380, 'b9c6c0', d=2.5)
    suong(360, 55, 'dfe4de')
    nui([(120, 260, 160), (560, 250, 150), (900, 300, 130), (1180, 270, 150), (1820, 260, 170)], 450, 'a3b3a7')
    suong(440, 45, 'e3e6de')
    # Sườn núi gần, lõm giữa thành đèo
    R(-10, 480, 1940, 610, '939670', None)
    F('-10 470 Q400 520 760 590 Q960 610 1160 590 Q1520 520 1930 470 L1930 1090 -10 1090', '8a8c68')
    F('-10 640 Q420 640 780 760 Q600 900 640 1090 L-10 1090', '9a9a74')
    F('1930 620 Q1500 640 1140 760 Q1320 900 1280 1090 L1930 1090', '9a9a74')
    hang_cay(560, 600, 640, 860, ['7d9070', '8a9b71'], seed=3, buoc=40, k=(.3, .45))
    hang_cay(560, 600, 1070, 1290, ['7d9070', '8a9b71'], seed=4, buoc=40, k=(.3, .45))
    # Đường đất leo lên đèo
    F('930 600 Q950 640 900 680 Q780 760 840 850 Q900 950 720 1090 L1260 1090 Q1100 950 1060 850 '
      'Q1020 770 1040 690 Q1010 640 990 600', 'c8b48e')
    L('930 600 Q950 640 900 680 Q780 760 840 850 Q900 950 720 1090', 'a08c6a', 3)
    L('990 600 Q1010 640 1040 690 Q1020 770 1060 850 Q1100 950 1260 1090', 'a08c6a', 3)
    for x, y in [(880, 760), (1010, 900), (950, 1010), (900, 700)]:
        O(x, y, 18, 4, 'b29e7a', None)
    rng = Random(9)
    for i in range(30):
        x, y = rng.randrange(0, 1920), rng.randrange(640, 1060)
        if 500 < x < 1420:
            continue
        co(x, y, .4 + (y - 560) / 900, '8b9654', '57603c')
    for x, y, k in [(600, 1000, 1.0), (1360, 980, .9), (700, 760, .5), (1230, 750, .45)]:
        da(x, y, k, '9f988a')
    vach_da(-20, 1090, 1.15)
    vach_da(1940, 1090, 1.1, lat=True)
    thong(1720, 700, 1.0, seed=5)
    thong(210, 720, .95, seed=7)
    thong(720, 610, .35, seed=2)
    thong(1210, 600, .32, seed=8)
    p = chinh_ngay(xuat(), .9)
    # Sương phủ nhẹ phần chân núi xa
    y, x = np.ogrid[:1080, :1920]
    s = np.exp(-((y - 590) / 60.0) ** 2) * .3
    p = p * (1 - s[:, :, None]) + 236 * s[:, :, None]
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'duong-van-du.png', compress_level=4)
    so_do(im)
