"""Sảnh lớn trong doanh trại, phiên báo ân báo oán (H6-10 đến H6-16, MD-02, LB-02).
Chạy python -B ve.py. Điểm tụ (960,435), chân vách 600. Ghế cao giữa bục để Kiều ngồi,
và để trống cho điểm lặng H6-16. Hàng lính, người quỳ ghép riêng.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

CHAN = 600


def vach():
    R(-10, 0, 1940, CHAN, 'a4804f', None)
    # Phông đỏ viền vàng sau bục
    P('560 60 L1360 60 1360 560 560 560', '8f2c20', INK, 5)
    F('960 60 L1360 60 1360 560 960 560', '7a251c')
    R(580, 80, 760, 460, None, 'd9a54a', 4)
    for x in range(600, 1340, 46):
        L(f'{x} 82 L{x} 538', '6f201c', 2.5)
    # Hoa văn mây vàng ở bốn góc phông
    for x, y, sx, sy in [(620, 120, 1, 1), (1300, 120, -1, 1), (620, 500, 1, -1), (1300, 500, -1, -1)]:
        with T(x, y, sx * 1.3, 0, sy * 1.3):
            L('0 0 C-7 15 -26 4 -16 -9 Q-8 -19 9 -11 C30 0 39 -13 42 -22', 'd9a54a', 4)
            L('0 30 L0 0 L40 0', 'd9a54a', 4)
    # Hai vách gỗ hai bên phông
    for x0, x1 in ((-10, 560), (1360, 1930)):
        for x in range(x0, x1, 58):
            L([(x, 90), (x, CHAN - 60)], '86663f', 3)
            L([(x + 5, 94), (x + 5, CHAN - 64)], 'b8935e', 2)
    R(-10, CHAN - 60, 1940, 60, '6e5034', INK, 4)
    L(f'0 {CHAN-48} L1920 {CHAN-48}', '9e7a4f', 3)
    # Xà ngang và rèm diềm
    R(-10, -10, 1940, 66, '6f4630', INK, 5)
    for x in range(-10, 1940, 96):
        P(f'{x} 50 L{x+96} 50 Q{x+48} 100 {x} 50', '9e3021', INK, 3)
        O(x + 48, 82, 6, 6, 'd9a54a', INK, 2)


def bang_co(x, day, k, m):
    with T(x, day, k):
        L('0 0 L0 -500', INK, 10)
        L('0 0 L0 -500', '6b4a34', 6)
        P('-8 -500 L8 -500 L0 -540', 'b7b4a8', INK, 3)
        P('-70 -480 L70 -480 L70 -200 L0 -160 L-70 -200', m, INK, 4)
        F('0 -480 L70 -480 L70 -200 L0 -160', bong(m))
        R(-70, -488, 140, 16, 'd9a54a', INK, 3)
        O(0, -340, 36, 36, 'd9a54a', mau('d9a54a', .7, .6, .5), 3)
        O(0, -340, 22, 22, bong(m), None)
        for dx in (-50, 0, 50):
            L(f'{dx} -160 L{dx} -130', 'd9a54a', 4)


def gia_vu_khi(x, day, k=1, lat=False):
    with T(x, day, -k if lat else k, 0, k):
        O(0, 8, 130, 14, '7c6650', None)
        for dx, h in [(-80, 380), (-30, 420), (20, 360), (70, 400)]:
            L(f'{dx} -10 L{dx} -{h}', INK, 10)
            L(f'{dx} -10 L{dx} -{h}', '7b4f34', 5)
            with T(dx, -h):
                P('-10 0 L10 0 L0 -60', 'c3c3b8', INK, 3)
                P('-12 6 L12 6 L16 34 L0 26 L-16 34', '9e3021', INK, 3)
        for yy in (-260, -100):
            R(-110, yy, 220, 18, '8c5a3c', INK, 3)
        R(-120, -30, 240, 30, '7a4a32', INK, 4)


def buc_ghe():
    # Bục ba bậc
    for i, (w, y, h) in enumerate([(820, 690, 40), (700, 650, 40), (580, 610, 40)]):
        P(f'{960-w/2} {y} L{960+w/2} {y} L{960+w/2+14} {y+h} L{960-w/2-14} {y+h}', 'b59a76', INK, 4)
        F(f'{960-w/2-14} {y+h-12} L{960+w/2+14} {y+h-12} L{960+w/2+14} {y+h} L{960-w/2-14} {y+h}', '8f7656')
    P('680 610 L1240 610 1260 616 660 616', '9e3021', INK, 3)
    # Ghế cao
    with T(960, 612):
        O(0, 0, 170, 14, '7a5f47', None)
        P('-120 -440 Q-140 -470 -100 -478 Q-50 -470 0 -500 Q50 -470 100 -478 Q140 -470 120 -440 '
          'L110 -160 -110 -160', '7a3a26', INK, 5)
        P('-92 -430 Q-60 -446 0 -462 Q60 -446 92 -430 L84 -180 -84 -180', '9e4a2c', INK, 4)
        F('0 -462 Q60 -446 92 -430 L84 -180 0 -180', '853c24')
        O(0, -330, 54, 54, 'd9a54a', INK, 4)
        O(0, -330, 40, 40, '8f2c20', 'f0d08a', 3)
        with T(0, -330, .8):
            for g in range(0, 360, 45):
                with T(0, 0, 1, g):
                    P('0 -6 Q-8 -20 0 -34 Q8 -20 0 -6', 'f0d08a', None, 0)
        for s in (-1, 1):
            with T(s * 140, -240, s, 0, 1):
                P('0 0 Q-10 -30 20 -36 L40 -36 Q50 -20 30 -10 L20 80 L-4 80', '7a3a26', INK, 4)
                O(24, -30, 10, 10, 'd9a54a', INK, 2.5)
        P('-150 -170 L150 -170 L160 -120 -160 -120', '6f3020', INK, 5)
        P('-136 -176 Q-130 -196 -90 -190 L90 -190 Q130 -196 136 -176 L140 -150 -140 -150', 'b8493a', INK, 4)
        F('-140 -160 L140 -160 L140 -150 -140 -150', '8a3026')
        R(-160, -120, 320, 24, '7a3a26', INK, 4)
        for s in (-1, 1):
            with T(s * 140, -96, s, 0, 1):
                P('-14 0 L14 0 L16 96 L-18 96', '6f3020', INK, 4)
                O(0, 96, 18, 6, 'd9a54a', INK, 2.5)
        L('-150 -112 L150 -112', 'd9a54a', 3)
    # Án thư và lệnh tiễn trước ghế (để thấp, không che ghế)
    with T(1180, 640, .8):
        R(-40, -90, 80, 90, '9e3021', INK, 4)
        for dx in (-22, -6, 10, 24):
            L(f'{dx} -90 L{dx+4} -170', INK, 7)
            L(f'{dx} -90 L{dx+4} -170', 'd9a54a', 3)


def ve():
    moi('a4804f')
    san_gach(CHAN, 'c6ad88', buoc=.6)
    vach()
    for x, k, m in [(470, .9, '9e3021'), (1450, .9, '9e3021'), (340, 1.0, 'c9a03a'), (1580, 1.0, 'c9a03a')]:
        bang_co(x, CHAN + (k - .85) * 600 + 40, k, m)
    gia_vu_khi(300, 760, .95)
    gia_vu_khi(1620, 760, .95, lat=True)
    buc_ghe()
    # Thảm đỏ từ bục ra cửa
    P('840 730 L1080 730 1260 1085 660 1085', '9e3021', INK, 4)
    F('960 730 L1080 730 1260 1085 960 1085', '8a2a1f')
    L('860 740 L700 1085', 'd9a54a', 4)
    L('1060 740 L1220 1085', 'd9a54a', 4)
    for x in (60, 1860):
        cot(x, 1010, 1020, 1.1)
    den_long(200, 200, .8, True)
    den_long(1720, 200, .8, True)
    return chot(chinh_ngay(xuat(), .86))


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'truong-bao-an_ngay.png', compress_level=4)
    so_do(im)
