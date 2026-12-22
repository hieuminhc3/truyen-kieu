"""Phòng tân hôn ban đêm (H10-07). Chạy python -B ve.py.
Giường có màn the đỏ nhạt buông ở hậu cảnh phải, án nhỏ giữa vách đặt đôi nến đỏ to,
cửa sổ tròn bên trái có trăng mờ. Hai ghế đôn đặt cách nhau giữa khung cho Kiều và Kim ngồi.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do

CHAN = 610
VACH = 'c9a57a'


def giuong():
    with T(1480, 700):
        O(0, 40, 360, 30, '5a3526', None)
        # Khung giường
        P('-320 0 L320 0 L320 40 L-320 40', '7a3a26', INK, 5)
        R(-330, 40, 660, 30, '6f3020', INK, 4)
        for x in (-310, 310):
            R(x - 14, -470, 28, 520, '7a3a26', INK, 4)
        R(-330, -490, 660, 40, '7a3a26', INK, 5)
        L('-320 -470 L320 -470', 'd9a54a', 3)
        # Chăn gối đỏ
        P('-290 0 L290 0 L280 -60 Q0 -80 -280 -60', '9e3021', INK, 4)
        P('-260 -60 Q-260 -100 -200 -100 L-110 -100 Q-80 -100 -80 -60', 'c8553e', INK, 4)
        # Màn the: lớp mờ bán trong
        F('-300 -450 Q-150 -430 0 -450 Q150 -430 300 -450 L300 -10 L-300 -10', None)
    with T(1480, 700):
        for s_ in (-1, 1):
            with T(0, 0, s_, 0, 1):
                # Rèm the vén buộc về cột
                P('-300 -452 L-120 -452 Q-170 -300 -250 -250 Q-240 -120 -296 -16 L-300 -16', 'f0c9c0', 'c88a80', 3)
                for x in (-270, -230, -190):
                    L(f'{x} -448 Q{x-10} -320 {-260} -260', 'e0aaa0', 2.5)
                L('-286 -250 Q-262 -240 -240 -256', 'd9a54a', 6)
                O(-246, -236, 10, 14, 'd9a54a', INK, 2.5)
        P('-300 -452 Q0 -420 300 -452 L300 -470 L-300 -470', 'f0c9c0', 'c88a80', 3)


def an_nen():
    with T(780, 660):
        O(0, 50, 220, 20, '5a3526', None)
        P('-200 -30 L200 -30 220 0 -220 0', '7a3a26', INK, 5)
        R(-220, 0, 440, 22, '6f3020', INK, 4)
        for s in (-1, 1):
            with T(s * 190, 22, s, 0, 1):
                P('-12 0 L12 0 L16 60 Q0 70 -8 60', '6f3020', INK, 4)
        for x in (-110, 110):
            with T(x, -30, 1.3):
                P('-26 0 L26 0 L14 -10 L8 -40 L-8 -40 L-14 -10', 'c99b45', INK, 3)
                O(0, -42, 26, 7, 'c99b45', INK, 3)
                R(-14, -130, 28, 86, 'b32a1e', INK, 3)
                F('-14 -130 L-6 -130 L-6 -46 L-14 -46', 'd64a36')
                P('0 -134 Q-12 -150 0 -176 Q12 -150 0 -134', 'ffd36e', 'e07a2e', 2.5)
                F('0 -140 Q-5 -152 0 -164 Q5 -152 0 -140', 'fff4c8')
        # Mâm trầu cau nhỏ
        with T(0, -30):
            O(0, 0, 50, 12, 'c99b45', INK, 3)
            O(-14, -12, 12, 12, '6a8a3a', INK, 2.5)
            O(14, -12, 12, 12, '6a8a3a', INK, 2.5)


def don(x, y, k=1):
    with T(x, y, k):
        O(0, 70, 70, 14, '5a3526', None)
        P('-50 0 Q-60 40 -40 70 L40 70 Q60 40 50 0', '9e6a40', INK, 4)
        O(0, 0, 54, 14, 'b48a4a', INK, 4)
        O(0, 36, 20, 16, '7a4a2e', INK, 3)


def ve():
    moi(VACH)
    san_van(CHAN, 'a07a54', buoc=.4, seed=33)
    R(-10, 0, 1940, CHAN, VACH, None)
    for x in range(-10, 1940, 240):
        L(f'{x} 70 L{x} {CHAN}', mau(VACH, .82, .8, .8), 3)
    R(-10, 0, 1940, 70, '6f4630', INK, 5)
    R(-10, CHAN - 22, 1940, 22, '6f4630', INK, 4)
    # Cửa sổ tròn có trăng mờ
    with T(300, 300):
        O(0, 0, 150, 150, '6f4630', INK, 6)
        O(0, 0, 126, 126, '4f5a78', None)
        O(40, -40, 36, 36, 'e8e2c8', None)
        for a in range(-120, 130, 40):
            h = (126 ** 2 - a ** 2) ** .5
            L(f'{a} -{h} L{a} {h}', '6f4630', 5)
            L(f'-{h} {a} L{h} {a}', '6f4630', 5)
        O(0, 0, 126, 126, None, INK, 5)
    # Đôi câu đối và chữ phúc cách điệu trên vách sau án
    for x in (560, 1000):
        P(f'{x-26} 130 L{x+26} 130 L{x+26} 470 L{x-26} 470', '9e3021', 'd9a54a', 3)
        net_chu = [('-10 0 L10 -2', '0 -6 Q4 8 -6 18'), ('-8 -4 Q0 4 10 -2', '-2 6 L2 22'),
                   ('-10 2 L10 0', '-6 10 Q0 4 8 16'), ('0 -8 L0 20', '-10 6 Q0 0 10 8')]
        for i, y in enumerate(range(165, 460, 50)):
            with T(x, y):
                for d in net_chu[(i + x // 100) % 4]:
                    L(d, 'e3c27a', 3)
    with T(780, 300, 1, 45):
        P('-90 -90 L90 -90 L90 90 L-90 90', '9e3021', 'd9a54a', 4)
    with T(780, 300):
        O(0, 0, 50, 50, None, 'e3c27a', 5)
        for g in range(0, 360, 60):
            with T(0, 0, 1, g):
                P('0 -10 Q-12 -30 0 -44 Q12 -30 0 -10', 'e3c27a', None)
    an_nen()
    giuong()
    don(620, 880, 1.15)
    don(1180, 880, 1.15)
    # Dây hoa giấy đỏ trên xà
    for x in range(-60, 1960, 220):
        P(f'{x} 66 Q{x+110} 140 {x+220} 66', None, '9e3021', 6)
    den = [(670, 500, 360, .62), (890, 500, 360, .62)]
    p = dem(xuat(), den, trang=(340, 260, 40), he=(.36, .38, .62))
    return chot(p)


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'phong-tan-hon_dem.png', compress_level=4)
    so_do(im)
