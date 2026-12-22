"""Doanh trại Từ Hải: bãi đất giữa hai dãy lều, cờ xí, đại trướng ở cuối (H6-09, H7-01 đến H7-03).
Chạy python -B ve.py. Điểm tụ (960,435), chân trời 430. Quân lính và ngựa ghép riêng.
"""
from pathlib import Path
import sys
from random import Random
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'cong-cu'))
from do_vat import *
from anh_sang import so_do


def leu(x, y, k=1, m='e3d6b8', vien='9e3021', cua=True):
    """Lều vải chóp nhọn nhìn thẳng. (x,y) là giữa chân lều."""
    with T(x, y, k):
        O(0, 6, 150, 16, '9b8463', None)
        P('-140 0 Q-120 -70 -70 -120 L0 -200 L70 -120 Q120 -70 140 0', m, INK, 5)
        F('0 -196 L70 -120 Q120 -70 140 0 L40 0 Q30 -100 0 -196', mau(m, .84, .82, .8))
        for dx in (-70, 70):
            L(f'0 -196 Q{dx*.5} -110 {dx*1.3} 0', mau(m, .8, .78, .8), 3)
        P('-142 0 Q-126 -44 -100 -70 L100 -70 Q126 -44 142 0', None, None, 0)
        L('-118 -48 Q0 -60 118 -48', vien, 9)
        L('-118 -48 Q0 -60 118 -48', INK, 2)
        if cua:
            P('-36 0 L0 -120 L36 0', '4a3a30', INK, 4)
            P('-36 0 L0 -120 L-12 0', mau(m, .9, .88, .9), INK, 3)
        L('0 -200 L0 -236', INK, 6)
        P('0 -236 L40 -226 L0 -214', vien, INK, 3)


def dai_truong():
    with T(960, 520, .95):
        O(0, 8, 300, 26, '9b8463', None)
        P('-280 0 L-260 -120 Q-150 -170 0 -260 Q150 -170 260 -120 L280 0', 'efe3c4', INK, 5)
        F('0 -256 Q150 -170 260 -120 L280 0 L80 0 Q60 -140 0 -256', 'cfc1a2')
        R(-280, -126, 560, 30, '9e3021', INK, 4)
        for x in range(-250, 260, 50):
            P(f'{x} -96 L{x+25} -70 L{x+50} -96', '9e3021', INK, 3)
        P('-80 0 L-80 -100 L80 -100 L80 0', '4a3a30', INK, 4)
        for s in (-1, 1):
            with T(0, 0, s, 0, 1):
                P('80 -100 L30 -100 Q46 -60 80 -40', 'b8493a', INK, 3)
                O(70, -44, 8, 8, 'd9a54a', INK, 2)
        L('0 -260 L0 -310', INK, 7)
        O(0, -316, 9, 9, 'd9a54a', INK, 3)
    for x in (760, 1160):
        co_hieu(x, 520, 300, .8, '9e3021', song_=.2, trai=x < 900)


def hang_rao(y, x0, x1, k=1):
    for x in range(x0, x1, int(26 * k)):
        h = 70 * k
        P(f'{x-10*k} {y} L{x-10*k} {y-h} L{x} {y-h-18*k} L{x+10*k} {y-h} L{x+10*k} {y}', '9a7552', INK, 3)
    L(f'{x0-12} {y-26*k} L{x1} {y-26*k}', INK, 7 * k)
    L(f'{x0-12} {y-26*k} L{x1} {y-26*k}', '7b5a3e', 3.5 * k)


def trong(x, y, k=1):
    """Trống trận trên giá."""
    with T(x, y, k):
        O(0, 10, 170, 22, '8b725a', None)
        for s in (-1, 1):
            L(f'{s*40} 0 L{s*120} -230', INK, 16)
            L(f'{s*40} 0 L{s*120} -230', '7a4a32', 10)
        L('-130 -150 L130 -150', INK, 14)
        L('-130 -150 L130 -150', '7a4a32', 8)
        P('-110 -330 Q-140 -240 -110 -150 L110 -150 Q140 -240 110 -330', 'a8462f', INK, 5)
        F('40 -330 L110 -330 Q140 -240 110 -150 L40 -150 Q70 -240 40 -330', '7a2e22')
        O(0, -330, 110, 30, 'e0cfa6', INK, 5)
        O(0, -330, 80, 20, 'ebdfbf', None)
        for t in (-.8, -.4, 0, .4, .8):
            O(t * 125, -240 + abs(t) * 6, 6, 6, 'd9a54a', INK, 2)
        L('-112 -316 Q0 -290 112 -316', 'd9a54a', 4)
        L('-112 -166 Q0 -140 112 -166', 'd9a54a', 4)
        for s in (-1, 1):
            with T(s * 70, -356, 1, s * 30):
                L('0 0 L0 -80', INK, 10)
                L('0 0 L0 -80', '7a4a32', 6)
                O(0, -84, 12, 12, '9e3021', INK, 3)


def ve():
    moi('b2cfd3')
    may(150, 160, .8)
    may(1320, 120, -.75)
    may(820, 80, .5)
    nui([(260, 250, 260), (620, 300, 230), (1380, 240, 280), (1720, 300, 240)], 430, 'a7b6a8')
    nui([(120, 330, 200), (480, 360, 170), (1500, 340, 220), (1860, 360, 160)], 440, '8fa18e')
    R(-10, 430, 1940, 660, 'b89f7c', None)
    F('0 440 L1920 440 1920 470 0 470', 'a68f6f')
    hang_cay(410, 440, -20, 1940, ['8a9b71', '97a67a', '7f915f'], seed=23, buoc=55, k=(.45, .65))
    hang_rao(480, 0, 1930, .9)
    dai_truong()
    # Hai dãy lều lùi về điểm tụ
    for i, (k, x) in enumerate([(.5, 560), (.62, 440), (.78, 290), (.98, 100)]):
        y = 435 + (k - .26) * 380
        leu(x, y, k, 'e3d6b8' if i % 2 else 'd8c9a8')
        leu(1920 - x, y, k, 'd8c9a8' if i % 2 else 'e3d6b8')
    # Cờ hiệu hai bên bãi
    for x, h, k, m in [(640, 320, .55, '9e3021'), (520, 360, .65, 'c9a03a'),
                       (1280, 320, .55, '9e3021'), (1400, 360, .65, 'c9a03a')]:
        co_hieu(x, 540 + (k - .5) * 300, h, k, m, song_=.3, trai=x < 960)
    # Mặt đất: vệt bánh xe, đá, cỏ úa
    rng = Random(31)
    F('905 535 L1015 535 1240 1085 680 1085', 'c7af89')
    L('905 535 L680 1085', 'a68f6f', 3)
    L('1015 535 L1240 1085', 'a68f6f', 3)
    for i in range(36):
        x, y = rng.randrange(0, 1920), rng.randrange(560, 1060)
        if 420 < x < 1500 and y < 980:
            continue
        O(x, y, rng.randrange(6, 18), rng.uniform(2, 4), '9c8567', None)
    for x, y, k in [(470, 990, .8), (1450, 1010, .7), (90, 1020, .9)]:
        co(x, y, k, 'a5a065', '6b6a40')
    da(1560, 1040, .9)
    # Khung hai mép: cờ lớn bên trái, trống trận bên phải
    co_hieu(120, 1060, 840, 1.15, '9e3021', song_=.35)
    trong(1720, 1040, 1.25)
    return chot(chinh_ngay(xuat(), .95))


if __name__ == '__main__':
    im = ve()
    im.save(HERE / 'doanh-trai_ngay.png', compress_level=4)
    so_do(im)
