"""Sảnh nhà Từ Hải sau khi chuộc Kiều (H6-06 đến H6-08). Chạy python -B ve.py.
Điểm tụ (960,435), chân vách 640. Cửa lớn giữa nhìn ra đồng xa để Từ Hải đứng trông.
Vệt nắng từ cửa đổ chéo trên sàn (cảnh H6-08 cho bóng nắng chạy qua sàn).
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


def ngoai():
    R(700, 120, 640, 530, 'b9d3d0', None)
    may(760, 230, .55)
    may(1120, 180, -.5)
    nui([(820, 330, 190), (1010, 300, 230), (1230, 345, 170)], 470, 'a9b8a6', x0=700, x1=1340)
    nui([(900, 400, 160), (1150, 385, 200)], 500, '93a58f', x0=700, x1=1340)
    R(700, 495, 640, 160, 'b8b98a', None)
    F('700 520 Q900 505 1340 515 L1340 650 700 650', 'a8a97a')
    hang_cay(470, 500, 700, 1340, ['8a9b71', '97a67a', 'a4ad78'], seed=11, buoc=60, k=(.45, .7))
    F('1010 650 Q1000 590 1040 540 Q1060 515 1090 505 L1100 507 Q1080 530 1070 560 Q1060 600 1100 650', 'd8c59b')
    for x, y in [(1210, 560), (760, 575), (880, 600)]:
        co(x, y, .5, '8b9654', '57603c')


def vach():
    R(-10, 60, 1940, CHAN - 60, 'b48f68', None)
    for x in range(0, 1930, 62):
        L([(x, 100), (x, CHAN - 60)], '8f6c4c', 3)
        L([(x + 5, 104), (x + 5, CHAN - 64)], 'c7a47a', 2)
    R(-10, CHAN - 64, 1940, 64, '7d5a40', INK, 4)
    L(f'0 {CHAN-52} L1920 {CHAN-52}', 'a77a54', 3)
    ngoai()
    # Khung cửa lớn và hai cánh mở áp vách
    for x in (700, 1340):
        R(x - 22, 112, 44, CHAN - 112, '7a4a32', INK, 5)
        R(x + 2, 116, 18, CHAN - 120, '5a3526', None)
    R(670, 96, 700, 34, '7a4a32', INK, 5)
    L('680 106 L1360 106', 'b07a4e', 3)
    R(670, CHAN - 14, 700, 18, '6b4330', INK, 4)
    for s, x0 in ((1, 470), (-1, 1570)):
        with T(x0, 0, s, 0, 1):
            R(0, 150, 200, 470, '8c5a3c', INK, 5)
            R(14, 164, 172, 250, '5e3a2a', INK, 3)
            for xx in range(24, 186, 22):
                R(xx, 168, 8, 242, 'a8754c', None)
            for yy in (220, 300, 380):
                L([(16, yy), (184, yy)], 'a8754c', 6)
            R(14, 430, 172, 176, '7a4a32', INK, 3)
            L('26 600 L26 444 172 444', 'b07a4e', 3)
            O(160, 420, 10, 10, 'c79052', INK, 3)
    # Xà ngang trên cùng
    R(-10, -10, 1940, 78, '6f4630', INK, 5)
    R(-10, 50, 1940, 22, '8c5a3c', INK, 4)
    for x in range(30, 1920, 110):
        R(x, 6, 60, 36, '5a3526', INK, 3)
        L([(x + 8, 14), (x + 52, 14)], 'a8754c', 2.5)


def gia_binh_khi():
    with T(250, CHAN + 40):
        O(0, 8, 190, 18, '6d5440', None)
        for dx, loai, h in [(-120, 'giao', 520), (-60, 'kich', 560), (0, 'giao', 500),
                            (60, 'dao', 470), (120, 'giao', 540)]:
            L(f'{dx} -20 L{dx} -{h}', INK, 11)
            L(f'{dx} -20 L{dx} -{h}', '7b4f34', 6)
            with T(dx, -h):
                if loai == 'giao':
                    P('-12 0 L12 0 L0 -70', 'c3c3b8', INK, 3)
                    F('0 -66 L10 0 L1 0', '8f938e')
                    P('-14 6 L14 6 L18 40 L0 30 L-18 40', '9e3021', INK, 3)
                elif loai == 'kich':
                    P('-10 0 L10 0 L0 -60', 'c3c3b8', INK, 3)
                    P('6 10 Q60 0 66 40 Q40 22 6 30', 'c3c3b8', INK, 3)
                    F('10 26 Q40 18 60 36 Q40 30 10 30', '8f938e')
                else:
                    P('-4 0 L10 0 Q30 -80 4 -150 Q-14 -80 -4 0', 'c3c3b8', INK, 3)
                    F('6 -4 Q24 -80 4 -146 Q14 -80 2 -4', '8f938e')
                    R(-16, 0, 32, 10, 'd9a54a', INK, 3)
        for yy in (-330, -150):
            R(-160, yy, 320, 22, '8c5a3c', INK, 4)
            for dx in (-120, -60, 0, 60, 120):
                O(dx, yy + 11, 12, 9, '5a3526', INK, 2.5)
        R(-170, -40, 340, 40, '7a4a32', INK, 4)
        L('-160 -30 L160 -30', 'b07a4e', 3)
        for s in (-1, 1):
            R(s * 170 - 14, -360, 28, 360, '6f4630', INK, 4)


def ban_tra():
    with T(1530, CHAN + 150, .9):
        O(0, 30, 250, 24, '6d5440', None)
        P('-210 -40 L210 -40 230 -4 -230 -4', 'a8754c', INK, 5)
        R(-230, -4, 460, 26, '7a4a32', INK, 4)
        for s in (-1, 1):
            with T(s * 190, 20, s, 0, 1):
                P('-14 0 L14 0 L18 80 Q0 92 -10 80', '6f4630', INK, 4)
        with T(-60, -40):
            P('-40 -10 Q-44 -60 0 -64 Q44 -60 40 -10 Q0 4 -40 -10', '6f8f86', INK, 4)
            F('10 -62 Q40 -56 38 -12 Q20 -4 6 -4 Q24 -30 10 -62', '4f6c66')
            L('38 -36 Q66 -40 72 -64', INK, 9)
            L('38 -36 Q66 -40 72 -64', '6f8f86', 4)
            O(0, -66, 16, 6, '4f6c66', INK, 3)
            L('-30 -64 Q0 -100 30 -64', '7a5a43', 4)
        for dx in (40, 90, 140):
            chen(dx, -40, .9)
    # Nệm ngồi
    with T(1290, CHAN + 232):
        O(0, 0, 120, 30, '9e3021', INK, 4)
        O(0, -6, 100, 18, 'b8493a', None)
        L('-80 -4 Q0 10 80 -4', '6f201c', 3)


def cung():
    # Cây cung và ống tên treo trên vách phải
    with T(1690, 330):
        L('0 -170 Q-80 0 0 170', INK, 12)
        L('0 -170 Q-80 0 0 170', '7b4f34', 7)
        L('0 -170 L0 170', 'e6dcc4', 2.5)
        R(-46, -20, 22, 40, '9e3021', INK, 3)
    with T(1770, 300, 1, 12):
        R(-22, -10, 44, 190, '8c5a3c', INK, 4)
        R(4, -6, 16, 182, '6f4630', None)
        for dx in (-12, 0, 12):
            L(f'{dx} -10 L{dx} -60', '6b4a34', 4)
            P(f'{dx-6} -60 L{dx+6} -60 L{dx} -80', 'e6dcc4', INK, 2.5)
        R(-24, 60, 48, 12, 'd9a54a', INK, 2.5)


def ve():
    moi('b48f68')
    san_van(CHAN, 'b9946a', buoc=.36, seed=8)
    vach()
    gia_binh_khi()
    cung()
    ban_tra()
    cot(70, 1000, 1010, 1.05, '8c4a32')
    cot(1850, 1000, 1010, 1.05, '8c4a32')
    p = chinh_ngay(xuat(), .93)
    # Nắng chiếu xiên qua cửa lớn, in vệt sáng trên sàn
    y, x = np.ogrid[:1080, :1920]
    xa = 700 + (y - CHAN) * .9
    xb = 1340 + (y - CHAN) * 1.3
    vet = (y > CHAN) & (x > xa) & (x < xb)
    mo = np.clip((1080 - y) / 440, 0, 1)
    p += (vet * mo * .16)[:, :, None] * (255 - p) * np.array([1, .96, .82])
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'nha-tu-hai_ngay.png', compress_level=4)
    so_do(im)
