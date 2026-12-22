"""Căn nhà tồi tàn của nhà họ Vương sau khi sa sút (H9-04, H9-05). Chạy python -B ve.py.
Trong nhà vách đất trát rơm đã nứt, mái tranh thủng lộ xà, cửa sổ chấn song gãy.
Phản tre cũ bên phải, bàn nước sơ sài bên trái, nền đất. Giữa khung trống cho Kim Trọng và ông bà Vương.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

CHAN = 640
VACH = 'b49a72'


def vach():
    R(-10, 0, 1940, CHAN, VACH, None)
    rng = Random(3)
    # Mảng trát bong, lộ phên tre
    for x, y, w, h in [(140, 120, 170, 110), (1240, 330, 140, 90), (660, 470, 120, 70)]:
        P(f'{x} {y} Q{x+w*.5} {y-16} {x+w} {y+8} Q{x+w+14} {y+h*.6} {x+w-10} {y+h} Q{x+w*.4} {y+h+14} {x-6} {y+h-10} '
          f'Q{x-16} {y+h*.4} {x} {y}', 'a68d5e', mau(VACH, .7, .68, .7), 3)
        for xx in range(x + 12, x + w, 18):
            L(f'{xx} {y+4} L{xx} {y+h-6}', '8f7650', 2.5)
    # Vết nứt
    for d in ['420 40 L440 120 L428 180 L450 260', '1560 120 L1540 200 L1566 260 L1550 330',
              '980 560 L1000 600 L990 636', '300 420 L330 470 L318 520']:
        L(d, mau(VACH, .6, .56, .58), 3)
    # Vệt ố nước
    for x, y in [(860, 40), (1700, 60)]:
        F(f'{x-40} 0 L{x+40} 0 Q{x+30} {y+80} {x} {y+140} Q{x-30} {y+80} {x-40} 0', mau(VACH, .9, .88, .86))
    R(-10, CHAN - 26, 1940, 26, '8a7050', INK, 4)
    # Mái tranh nhìn từ trong: dải tranh, rui tre, xà ngang
    F('-10 -10 L1930 -10 L1930 120 L-10 120', 'b59c5c')
    rng = Random(11)
    for i in range(140):
        x = rng.randrange(-10, 1930)
        y = rng.randrange(0, 110)
        L(f'{x} {y} L{x+rng.randint(-10,10)} {y+rng.randint(14,30)}', rng.choice(['9c844a', 'cdb472']), 2.5)
    for x in range(40, 1930, 150):
        L(f'{x} -10 L{x} 118', INK, 10)
        L(f'{x} -10 L{x} 118', '8a7048', 5)
    # Lỗ thủng mái
    P('1040 20 Q1070 4 1110 18 Q1150 6 1170 30 Q1150 58 1110 52 Q1070 66 1040 46 Q1026 32 1040 20',
      'f2ead0', INK, 4)
    L('1060 30 L1090 46', '9c844a', 3)
    R(-10, 112, 1940, 40, '6e5636', INK, 5)
    L('-10 124 L1930 124', '8a7048', 3)
    # Cột gỗ thô hai bên
    for x in (150, 1780):
        P(f'{x-30} 100 L{x+30} 100 L{x+34} {CHAN+40} L{x-34} {CHAN+40}', '7a5c3a', INK, 5)
        F(f'{x+4} 100 L{x+30} 100 L{x+34} {CHAN+40} L{x+6} {CHAN+40}', '5e4630')
        for y in (260, 430):
            L(f'{x-22} {y} Q{x-10} {y+20} {x-20} {y+50}', '5e4630', 3)
        P(f'{x-44} {CHAN+40} L{x+44} {CHAN+40} L{x+40} {CHAN+14} L{x-40} {CHAN+14}', '8a7f6a', INK, 4)


def cua_so():
    with T(760, 300):
        P('-170 -150 L170 -150 L170 130 L-170 130', '6e5636', INK, 6)
        R(-150, -130, 300, 240, 'b8cdb0', None)
        # Ngoài cửa: bụi tre lờ mờ
        O(-60, 80, 120, 60, '8ea27a', None)
        O(90, 60, 90, 70, '98ab83', None)
        for i, x in enumerate(range(-120, 150, 40)):
            if i == 3:
                L(f'{x} -130 L{x} -40', '6e5636', 10)
                L(f'{x} -40 L{x+16} -10', '6e5636', 8)
                L(f'{x} 70 L{x-8} 110', '6e5636', 8)
            else:
                L(f'{x} -130 L{x} 110', INK, 12)
                L(f'{x} -130 L{x} 110', '7d6240', 7)
        R(-182, 120, 364, 22, '7d6240', INK, 4)


def ban_nuoc():
    with T(260, 860):
        O(0, 70, 210, 22, '6e5a40', None)
        P('-170 -20 L170 -20 190 10 -190 10', '8a6a46', INK, 5)
        R(-190, 10, 380, 22, '6e5236', INK, 4)
        for x in (-160, 150):
            P(f'{x-10} 32 L{x+10} 32 L{x+14} 110 L{x-6} 110', '6e5236', INK, 4)
        L('150 40 L130 108', INK, 3)          # chân bàn nứt
        # Ấm đất, chén mẻ
        with T(-50, -20):
            P('-40 0 Q-50 -50 0 -56 Q50 -50 40 0', '8f5a3a', INK, 4)
            P('36 -34 Q70 -40 78 -64', None, INK, 7)
            L('36 -34 Q70 -40 78 -64', '8f5a3a', 4)
            P('-40 -40 Q-70 -50 -60 -20', None, INK, 4)
            O(0, -60, 20, 6, '6f4430', INK, 3)
        chen(60, -16, .9)
        chen(120, -16, .9)
        F('132 -26 L140 -20 L130 -18', 'b49a72')


def phan():
    with T(1520, 860):
        O(0, 90, 330, 24, '6e5a40', None)
        P('-300 -40 L300 -40 340 20 -340 20', 'c2a670', INK, 5)
        for x in range(-320, 340, 24):
            L(f'{x*.9} -38 L{x} 18', 'a08a58', 2.5)
        R(-340, 20, 680, 26, '8a6a46', INK, 4)
        for x in (-310, -10, 300):
            P(f'{x-14} 46 L{x+14} 46 L{x+14} 120 L{x-14} 120', '6e5236', INK, 4)
        # Chiếu rách, gối cũ
        P('-240 -30 L180 -30 220 10 -260 10', 'd4bd86', INK, 3)
        F('120 -30 L180 -30 220 10 150 10 Q170 -10 120 -30', 'c2a670')
        with T(-200, -40):
            P('-50 0 Q-56 -30 -30 -34 L40 -34 Q60 -30 54 0 Z', '8a8a7a', INK, 4)


def ve():
    moi(VACH)
    # Nền đất
    R(-10, CHAN, 1940, 460, '937656', None)
    rng = Random(7)
    for i in range(60):
        x, y = rng.randrange(0, 1920), rng.randrange(CHAN + 20, 1070)
        w = 8 + (y - CHAN) / 30
        O(x, y, w, w * .3, rng.choice(['84694c', 'a3876a']), None)
    vach()
    cua_so()
    # Bàn thờ nhỏ đơn sơ trên vách
    with T(1300, 290):
        R(-110, 0, 220, 20, '7d6240', INK, 4)
        for x in (-90, 90):
            L(f'{x} 20 L{x-30} 60', '6e5236', 6)
        P('-24 0 L24 0 L20 -60 L-20 -60', '9e3021', INK, 3)
        O(60, -8, 22, 10, '8a7a5a', INK, 3)
        for dx in (54, 60, 66):
            L(f'{dx} -16 L{dx} -50', 'b48a4a', 2)
    ban_nuoc()
    phan()
    # Chum nước sứt miệng ở góc
    with T(1840, 690):
        P('-60 0 Q-80 -80 -40 -120 L40 -120 Q80 -80 60 0', '7d5a3e', INK, 5)
        O(0, -120, 44, 12, '5c4230', INK, 4)
        F('20 -126 L36 -112 L44 -124', VACH)
    p = chinh_ngay(xuat(), .78)
    # Nắng rọi xiên qua lỗ mái
    yy, xx = np.ogrid[:1080, :1920]
    t = (yy / 1080.0)
    cx = 1105 - 300 * t
    w = 40 + 140 * t
    tia = np.clip(1 - np.abs(xx - cx) / w, 0, 1) * (yy > 40) * np.clip((1060 - yy) / 400.0, 0, 1) * .3
    p = p + tia[:, :, None] * np.array([255, 236, 190]) * .5
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'nha-tranh-vuong_ngay.png', compress_level=4)
    so_do(im)
