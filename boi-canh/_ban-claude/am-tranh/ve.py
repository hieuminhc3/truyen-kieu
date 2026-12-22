"""Am tranh của Giác Duyên bên sông Tiền Đường (H8-04, H8-07, H8-08, H10-01, H10-02).
Chạy python -B ve.py. Am mái tranh bên trái có cửa mở, sông rộng ở giữa, lưới phơi và thuyền chài bên phải.
Bãi đất trước am đủ rộng cho cả nhà sáu người quây lại.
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
    R(-10, 400, 1940, 260, 'a6c3c4', None)
    nui([(300, 330, 240), (760, 350, 200), (1250, 320, 260), (1700, 345, 220)], 405, 'a9b9ac', d=2.5)
    hang_cay(352, 372, -20, 1940, ['93a58a', '8a9b80'], seed=2, buoc=45, k=(.3, .42))
    F('-10 412 L1930 412 1930 430 -10 430', '9bb6b7')
    for i, y in enumerate(range(440, 640, 26)):
        for x in range(-20 + (i % 3) * 70, 1940, 210):
            L(f'{x} {y} L{x+70+i*6} {y}', 'cfe0dd', 2.5)


def thuyen(x, y, k=1):
    with T(x, y, k):
        O(0, 14, 220, 14, '89a7a8', None)
        P('-230 -30 Q-120 30 0 32 Q120 30 230 -30 L200 -10 Q0 10 -200 -10', '7b5a3e', INK, 5)
        F('-200 -10 Q0 10 200 -10 L190 4 Q0 26 -190 4', '5c4230')
        P('-110 -14 Q-110 -90 0 -96 Q110 -90 110 -14', 'b49a6a', INK, 4)
        for dx in range(-90, 100, 30):
            L(f'{dx} -14 Q{dx*1.02} -60 {dx*.9} -90', '8f7650', 2.5)
        L('150 -20 L200 -170', INK, 7)
        L('150 -20 L200 -170', '8a6a46', 4)


def luoi(x0, x1, y_top, day):
    """Lưới phơi trên sào tre."""
    for x in (x0, x1, (x0 + x1) / 2):
        L(f'{x} {day} L{x} {y_top-20}', INK, 10)
        L(f'{x} {day} L{x} {y_top-20}', 'a89a62', 6)
    L(f'{x0-20} {y_top} L{x1+20} {y_top}', INK, 9)
    L(f'{x0-20} {y_top} L{x1+20} {y_top}', 'a89a62', 5)
    P(f'{x0} {y_top} Q{(x0+x1)/2} {y_top+30} {x1} {y_top} L{x1-30} {day-80} Q{(x0+x1)/2} {day-40} {x0+30} {day-80}',
      None, '6e6a58', 3)
    for i in range(1, 12):
        t = i / 12
        xa = x0 + (x1 - x0) * t
        L(f'{xa} {y_top+8} L{x0+30+(x1-x0-60)*t} {day-70}', '6e6a58', 2)
    for j in range(1, 8):
        t = j / 8
        yy = y_top + (day - 80 - y_top) * t
        L(f'{x0+30*t} {yy} Q{(x0+x1)/2} {yy+30} {x1-30*t} {yy}', '6e6a58', 2)
    for i in range(6):
        O(x0 + 40 + i * (x1 - x0 - 80) / 5, day - 76, 7, 7, 'c9a03a', INK, 2)


def am():
    with T(300, 800, 1.4):
        O(40, 30, 340, 30, '857055', None)
        # Vách phên tre
        P('-260 0 L-260 -270 L260 -270 L260 0', 'c2a774', INK, 5)
        for x in range(-250, 260, 22):
            L(f'{x} -268 L{x} -4', 'a68d5e', 2.5)
        for y in (-220, -120, -30):
            L(f'-258 {y} L258 {y}', '8f7650', 5)
        F('120 -270 L260 -270 L260 0 L120 0', 'a68d5e')
        # Cửa mở, trong tối ấm
        P('-70 0 L-70 -210 L70 -210 L70 0', '4a3a2c', INK, 5)
        F('-60 -6 L-60 -200 L0 -200 L-30 -6', '6a5038')
        P('70 0 L70 -210 L130 -196 L130 8', 'a68d5e', INK, 4)
        for x in (82, 100, 118):
            L(f'{x} -200 L{x} 2', '8f7650', 2)
        # Cửa sổ tròn
        O(-170, -150, 48, 48, '4a3a2c', INK, 5)
        for d in ('-218 -150 L-122 -150', '-170 -198 L-170 -102'):
            L(d, 'a68d5e', 5)
        # Cột góc
        for x in (-262, 262):
            R(x - 12, -300, 24, 300, '8a6a46', INK, 4)
        # Mái tranh
        P('-340 -250 Q-200 -430 0 -470 Q200 -430 340 -250 Q300 -236 280 -246 Q0 -280 -280 -246 Q-300 -236 -340 -250',
          'c9ad6a', INK, 6)
        F('0 -466 Q200 -430 340 -250 Q300 -236 280 -246 Q140 -262 60 -266 Q120 -360 0 -466', 'a88d50')
        rng = Random(4)
        for i in range(40):
            x = rng.randint(-310, 310)
            yb = -258 - (1 - (abs(x) / 340) ** 1.6) * 30
            yt = yb - rng.randint(40, 120)
            L(f'{x} {yb} L{x*.9} {yt}', rng.choice(['a88d50', 'dcc283', '8f7845']), 2.5)
        L('-340 -250 Q0 -290 340 -250', '8f7845', 6)
        L('-70 -446 Q0 -480 70 -446', '7b6b3a', 9)
        # Phướn nhỏ treo hiên
        with T(170, -236):
            L('0 0 L0 30', INK, 3)
            P('-14 30 L14 30 L14 120 L0 106 L-14 120', 'efe8d4', INK, 3)


def ve(sang_som=False):
    moi('c3d9da')
    may(700, 150, .6)
    may(1500, 110, -.6)
    song()
    thuyen(1060, 560, .55)
    thuyen(1260, 470, .3)
    # Bờ đất
    F('-10 600 Q400 560 900 620 Q1300 660 1930 610 L1930 1090 -10 1090', 'b8a27c')
    F('-10 640 Q400 600 900 660 Q1300 700 1930 650 L1930 690 Q1300 740 900 700 Q400 640 -10 680', 'a68f6a')
    am()
    luoi(1420, 1760, 520, 860)
    rng = Random(6)
    for i in range(24):
        x, y = rng.randrange(0, 1920), rng.randrange(680, 1060)
        if (480 < x < 1420 and y < 980) or (1380 < x < 1800 and y < 880):
            continue
        co(x, y, .5 + (y - 640) / 900, '8b9654', '57603c')
    lau(1870, 1080, 1.2, -6)
    lau(70, 1080, 1.0, 8)
    da(1300, 1020, .9)
    da(560, 1040, .7)
    p = chinh_ngay(xuat(), .92)
    if sang_som:
        p = binh_minh(p.clip(0, 255).astype('uint8') if False else xuat_tam(p), chan=420)
    return chot(p)


def xuat_tam(p):
    from PIL import Image
    return Image.fromarray(np.clip(p.round(), 0, 255).astype('uint8'))


if __name__ == '__main__':
    for ten, s in (('ngay', False), ('binh-minh', True)):
        im = ve(s)
        im.save(HERE / f'am-tranh_{ten}.png', compress_level=4)
        print(ten)
        so_do(im)
