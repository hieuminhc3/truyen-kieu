"""Danh sách nhân vật theo kich-ban/storyboard.md. mã thư mục -> (tên hiển thị, thiết kế).
Trang phục đời Minh (Nguyễn Du mặc đồ Việt): xem trang_phuc.py và mục D trong quy-tac-ve/QUY-TAC-VE-NHAN-VAT.md."""
from khung import *
from toc_mu import *
from trang_phuc import *
from trang_phuc import _tua

NU, NU2, NAM, SAM, GIA, PHAN = '#E8C2AB', '#EFC3AC', '#E5BEAF', '#CFAF99', '#D8A89F', '#F2E5DC'
DEN, NAU, DAM, BAC = '#3B3238', '#5A3E3B', '#332D30', '#88787B'
NV = {}
def them(ma_nv, ten, **k): NV[ma_nv] = (ten, k)
khuyen_tai = lambda m: L('M9.5 74V77.5', 1.2)+E(9.5, 80, 2.4, 2.8, m, 1)

nam = dict(than='tru', da=NAM)
nu = dict(than='chu-a', mi=True, gan=(58, 47))

# ===== Thuý Kiều =====
tram_ngoc = hoa(24, 14, 6.5, '#F6E3E8')+hoa(36, 5, 5, '#F2B8C4')
them('thuy-kieu', 'Thúy Kiều', **nu, da=NU, ao='#B49CCB', vien='#F1E8F6', trong='#F6D9D6', vay='#E9A6A0', ngoc='#A9D6BE', toc=song_hoan(DEN, tram_ngoc), **{'kieu-ao': 'doi-kham', 'vien-hoa': '#8E6FB0', 'vay-vien': '#F6E3C0', 'hoa-tai': khuyen_tai('#A9D6BE')})
them('thuy-kieu-hoa-no', 'Kiều – áo hầu (Hoa nô)', **nu, da=NU, ao='#56657F', that='#8A7A60', vay=True, toc=khan_vuong('#7A6650', DEN), va=P('M88 128L98 126L99 137L89 138Z', '#7A86A0', 1.2)+L('M87 131l3 0M88 135l3 0M97 129l3 0M97 134l3 0', 1), **{'kieu-ao': 'ao-canh', 'quan-mau': '#3A3540'})
them('thuy-kieu-ao-xam', 'Kiều – áo lam cửa Phật', **nu, da=NU, ao='#97A5AE', vien='#B4C0C7', toc=(duoi_toc(DEN)+P('M-8 56L4 50L8 60L-6 66Z', '#8FA0AA', 1.6), re_ngoi(DEN)[1]), **{'kieu-ao': 'ao-trang', 'tren-than': chuoi_hat('#8A5A34')})
them('thuy-kieu-phu-nhan', 'Kiều – phu nhân Từ Hải', **nu, da=NU, ao='#B2302F', vien='#E2B95C', toc=phuong_quan(DEN), **{'kieu-ao': 'doan-linh', 'ha-bi': ('#25506E', '#E8C261'), 'chan': '#2F6E5C', 'hoa-tai': khuyen_tai('#BFE0CC')})

# ===== Nhà họ Vương, Kim Trọng =====
them('thuy-van', 'Thúy Vân', **nu, da=NU2, ao='#F6B9BD', co='#FFF6EC', vay='#F7E3B4', toc=toc_may('#4F3633', hoa(22, 12, 9, '#FBF3EC')+hoa(37, 2, 6, '#F4C95E', '#C8703F')+hoa(97, 8, 6, '#FBF3EC')), giap='#E98A94',
     **{'kieu-ao': 'vay-ao', 'giap-vien': '#FCE9DC', 'vay-vien': '#E98A94', 'mat-trang': False, 'ma-dam': 1.5})
them('vuong-quan', 'Vương Quan', **nam, ao='#A9C79A', vien='#3F5A48', may=1.4, toc=nho_can('#3A4A42'), **{'kieu-ao': 'lan-sam'})
them('vuong-ong', 'Vương ông', than='tru', da=GIA, ao='#4F5D78', vien='#A9B4C8', trong='#D9D3C6', may=1.4, nep=nep_nhan(GIA, tran=False, ma=False), rau=rau_ba_chom('#6E6468', 22), toc=mu_vuong('#2E3548', 14), van=('tho', '#64738F', '#8391AC'), day='#D9C9A0', **{'kieu-ao': 'doi-kham', 'mieng-y': 4, 'ma-dam': .6, 'mau-may': '#51494D'})
them('vuong-ba', 'Vương bà', than='thon', mi=True, gan=(58, 47), da='#DDB3A5', ao='#9A6B4C', vien='#E3CDA8', vay='#6A7A6A', nep=nep_nhan('#DDB3A5', tran=False), toc=doa_ma('#6A5F64', mi_lac('#4C2F3C', VG), lon=False), **{'kieu-ao': 'doi-kham', 'vay-vien': '#C9B48A', 'hoa-tai': khuyen_tai(VG)})
them('kim-trong', 'Kim Trọng', **nam, ao='#6FBFC2', vien='#24506A', may=1.5, van=('may', '#B5E2E0'), toc=quan_ngoc(DAM), **{'kieu-ao': 'lan-sam', 'day': '#F3E3B8'})
def quan(ao, tu, **k): return {**dict(than='tru', ao=ao, toc=mu_o_sa(), **{'kieu-ao': 'doan-linh', 'bo-tu': bo_tu_lon(tu)}), **k}
them('kim-trong-ao-quan', 'Kim Trọng – áo quan', **quan('#2F6F9A', '#7C2C30', da=NAM, may=1.5))
them('vuong-quan-ao-quan', 'Vương Quan – áo quan', **quan('#4F8A5A', '#2F4166', da=NAM, may=1.4))

# ===== Đạm Tiên =====
sen = lambda x, y, k: G(P('M0 4C-10 2 -13 -5 -12 -9C-7 -9 -4 -6 -3 -4C-4 -10 -1 -14 0 -16C1 -14 4 -10 3 -4C4 -6 7 -9 12 -9C13 -5 10 2 0 4Z', '#F3B6C2', 1.6)+L('M-3 -4Q-2 1 0 4M3 -4Q2 1 0 4', 1), f'translate({x} {y}) scale({k})')
dt = dict(**nu, da='#EFCDBD', toc=doa_ma('#3F3542', sen(20, 22, 1)), **{'kieu-ao': 'doi-kham'})
them('dam-tien', 'Đạm Tiên – lúc còn sống', **dt, ao='#A9D3C6', vien='#F6EFE0', trong='#E98A80', vay='#C8463E', moi='#BF513B', **{'vien-hoa': '#5FA08E'})
them('dam-tien-hon-ma', 'Đạm Tiên – hồn ma', **dt, ao='#E6E6EA', vien='#FFFFFF', vay='#A8A4B4', **{'hon-ma': True})

# ===== Hồi 3 =====
them('sai-nha', 'Sai nha', than='tru', da='#D3AE98', ao='#3A3A46', vien='#24242C', gau=False, may=2.2, rau=ria(DAM, .5), toc=mu_tao_le(), **{'kieu-ao': 'lan-sam', 'that-lung': '#C23A2E', 'mieng-y': 3.5, 'may-gat': True, 'gian-xao': True, 'gan': (30, 45)})
them('ba-moi', 'Bà mối', than='thon', da=GIA, ao='#5E9A5A', co='#F6E6C8', vay='#C8463E', nep=nep_nhan(GIA, tran=False), ma='#E58B78', moi='#BF3B2B', gan=(58, 47), toc=bao_dau('#3A3044', BAC, hoa(20, 14, 11, '#E8463A')+hoa(36, 1, 6, '#F4C95E', '#C8402F')), rau=E(56, 88, 1.7, 1.7, INK), van=('hoa', '#A9D08E', '#F4C95E'),
     **{'kieu-ao': 'vay-ao', 'mat-vui': 'hip', 'cuoi-to': True, 'ma-dam': 1.5})
ngoc_mu = lambda x, y: E(x, y, 6.4, 6.8, VG, 1.7)+E(x, y, 3.8, 4.2, '#7FC0A4', 1.2)
them('ma-giam-sinh', 'Mã Giám Sinh', than='tru', da='#E8C6B6', ao='#7C3F72', vien='#E0B95A', trong='#D8C0DC', may=1.7, van=('tho', '#C99A4A', '#5A2A52'), toc=mu_vuong('#4A2348', 28, ngoc_mu(74, 16)), **{'kieu-ao': 'doi-kham', 'vien-hoa': '#8E4A2E', 'mi-sup': True, 'bong-mat': True, 'may-gat': True, 'gian-xao': True, 'cuoi-to': True})
# ===== Hồi 4 =====
them('tu-ba', 'Tú Bà', than='chuong', da=PHAN, mi=True, gan=(58, 47), ao='#A8306A', vien='#F4C95E', trong='#F6C6CE', vay='#3E9A8A', may=1.6, moi='#C22F2B', ma='#E8707A', van=('hoa', '#E889A8', '#F6C64E'),
     toc=mau_don(DEN, hoa(24, -2, 14, '#E8465A', '#F6C64E', 7)+hoa(44, -14, 7, '#F6C64E', '#B5362C')+G(L('M0 0H26', 4.4)+L('M0 0H26', 2, VG)+hoa(28, 0, 5.5, VG, '#C8402F')+_tua(28, 5, '#C8402F', 3), 'translate(96 -8) rotate(-18)')),
     **{'kieu-ao': 'doi-kham', 'vien-hoa': '#B5482F', 'van-kien': ('#2F8A80', '#F4C95E'), 'ma-dam': 2, 'may-gat': True, 'gian-xao': True, 'mat-vui': 'hip', 'hoa-tai': L('M9.5 74V77', 1.2)+E(9.5, 82, 4, 4.6, VG, 1.4)+E(9.5, 82, 1.6, 2, PHAN, 1)})
them('so-khanh', 'Sở Khanh', than='tru', da='#EBC8B9', ao='#E3B3BE', vien='#8A5A78', trong='#FBF3EC', may=1.5, rau=lun_phun(), van=('hoa', '#F7E2E4', '#C98A9C'), day='#C98A9C', toc=mu_dong_pha('#8A5A78', hoa(97, 14, 7.5, '#FBF3EC')), **{'kieu-ao': 'doi-kham', 'may-gat': True, 'gian-xao': True, 'mi-sup': True, 'tren-than': quat_xoe(32, 156)})
# ===== Hồi 5 =====
them('thuc-sinh', 'Thúc Sinh', than='tru', da='#E6BBA6', ao='#C9D6E4', giap='#3F6CA0', may=2.3, ma='#E89A86', van=('tho', '#5C86B6', '#A9C4E0'), toc=mu_luc_hop('#2F4668', vien='#C98A3E'), rau=lun_phun('#5A3E3B'), **{'kieu-ao': 'chieu-giap', 'giap-vien': '#E3B35A'})
them('thuc-ong', 'Thúc ông', than='tru', da='#DBA898', ao='#8E4632', vien='#3A2A28', trong='#E3CDA8', may=2.6, nep=nep_nhan('#DBA898', ma=False), rau=ria('#8C8286', 1.8)+rau_de('#8C8286', 14), van=('tho', '#A65E44', '#D79A6E'), toc=mu_luc_hop('#2E2A2C', VG, '#8C8286'), **{'kieu-ao': 'doi-kham', 'mui-do': True, 'mieng-y': 5, 'may-gat': True, 'mau-may': '#6A6064'})
them('quan-xu-an', 'Quan xử án', **quan('#3A4F8A', '#7C2C30', da='#DDB5A4', may=2.2, rau=ria(DAM, 1.4)+rau_de(DAM, 13)), **{'mieng-y': 4.5, 'may-gat': True, 'dai': '#1F2438'})
them('hoan-thu', 'Hoạn Thư', **nu, da='#EFC9B6', ao='#5B2E5E', co='#F3E3C0', vay='#2F6A6E', moi='#B8443A', may=1.2, van=('hoa', '#C98BB4', '#E0BE62'), toc=dich_ke(DAM, '#2A2630'), **{'kieu-ao': 'vay-ao', 'van-kien': ('#C9A04A', '#7A2F4E'), 'may-gat': True, 'gian-xao': True, 'hoa-tai': khuyen_tai(VG)})
them('khuyen', 'Khuyển (gia nô nhà Hoạn)', than='to', ao='#4A3A32', that='#B5392E', da='#C99F86', may=2.8, rau=rau_quai_non('#3A3130', '#C99F86', 4), toc=khan_dau_riu('#8E3A30'), **{'kieu-ao': 'ao-canh', 'quan-mau': '#2C282C', 'mieng-y': 3.2, 'may-gat': True, 'gian-xao': True, 'gan': (30, 45), 'ma': None})
them('ung', 'Ưng (gia nô nhà Hoạn)', than='tru', ao='#2F3E48', that='#B5392E', da='#D2AC92', may=2, rau=ria(DAM, 1.1), toc=khan_dau_riu('#24303A'), nep=L('M33 71L43 81M35 78.4l3.4 -3.6M39 82l3 -3.4', 1.4, '#94584A'),
     **{'kieu-ao': 'ao-canh', 'quan-mau': '#24242A', 'ho-nguc': True, 'mieng-y': 4, 'may-gat': True, 'gian-xao': True, 'gan': (30, 45), 'ma': None, 'mi-sup': True})
# ===== Hồi 6 =====
mu_ni = lambda m: (P('M10 70C-6 76 -12 96 -10 116Q10 124 34 118L90 112C104 104 110 88 110 66Z', dam(m, .1)),
                   (P('M8 96C-10 74 -14 22 22 2C44 -11 84 -11 98 6C114 22 119 50 111 78C110 58 104 44 92 37C74 30 46 32 33 44C24 56 23 78 28 101C20 102 12 100 8 96Z', m)+L('M28 99C24 78 25 57 34 45C47 33 74 31 92 38', 1.4, dam(m, .4))+L('M16 24Q32 6 54 0M2 60Q4 38 14 28', 1.3, dam(m, .4)), ''))
them('giac-duyen', 'Giác Duyên', than='thon', ao='#A9774A', vien='#C49463', da='#DDB0A4', mi=True, nep=nep_nhan('#DDB0A4', tran=False), toc=mu_ni('#B98552'), **{'kieu-ao': 'ao-trang', 'ca-sa': '#D9982F', 'kin-tai': True, 'gan': (40, 47)})
them('bac-ba', 'Bạc Bà', than='thon', da='#D3A294', ao='#C9A06A', vay='#6A3038', giap='#3F5A48', may=2, nep=nep_nhan('#D3A294', tran=False), rau=E(84, 88, 1.6, 1.6, INK), gan=(58, 47), toc=doa_ma('#8E8286', mi_lac('#8A3A2E', VG, '#E0B95A')+hoa(16, 10, 7, '#C8463E'), lon=False), **{'kieu-ao': 'vay-ao', 'giap-vien': '#C08A3E', 'gian-xao': True, 'may-gat': True, 'mat-vui': 'hip', 'cuoi-to': True, 'hoa-tai': khuyen_tai(VG)})
them('bac-hanh', 'Bạc Hạnh', than='tru', da='#E2BBA8', ao='#5A5034', giap='#8C8A46', may=1.7, rau=lun_phun(), toc=mu_vuong('#5A4430', 12), **{'kieu-ao': 'chieu-giap', 'giap-vien': '#4A3A28', 'gian-xao': True, 'may-gat': True, 'mi-sup': True, 'gan': (30, 54), 'mo-hoi': (100, 53)})
them('tu-hai', 'Từ Hải', than='to', ao='#7E6A4E', vien='#8E2F2A', da=SAM, may=3, rau=rau_hum(DAM, SAM), toc=bom_su_tu(DAM), **{'kieu-ao': 'ao-giap', 'sau-lung': ao_choang('#9A2F2C'), 'mieng-y': 3.4, 'ma': None, 'gan': (36, 50), 'mo-hoi': (101, 50)})
them('quan-linh-tu-hai', 'Quân lính Từ Hải', than='tru', da='#D6B09C', ao='#7A5A3C', vien='#B5392E', that='#3A3230', may=2, toc=khan_dau_riu('#B5392E'), **{'kieu-ao': 'bo-giap', 'dinh': '#C9C2B0', 'gan': (30, 47)})
# ===== Hồi 7 =====
them('ho-ton-hien', 'Hồ Tôn Hiến', **quan('#A82E34', '#2B3E63', than='to', da='#E3B9A8', may=1.8, nep=nep_nhan('#E3B9A8', tran=False, ma=False), rau=ria(DAM, 1.2)+rau_de(DAM, 13)), **{'mieng-y': 4.5, 'gian-xao': True, 'mi-sup': True, 'mat-vui': 'hip', 'the': '#EFE9DC'})
them('su-gia', 'Sứ giả triều đình', **quan('#C98A34', '#2F6A6E', da='#E6BFAE', may=1.4, rau=ria(DAM, .3), toc=mu_o_sa(canh=False)), **{'mieng-y': 3.5, 'mat-vui': 'hip', 'dai': '#7C2C30'})
them('quan-linh-trieu-dinh', 'Quân lính triều đình', than='tru', da='#D9B5A2', ao='#34507A', vien='#E0B04A', may=1.8, rau=ria(DAM, .3), toc=mu_dai('#4A4E58', '#C8372E'), **{'kieu-ao': 'bo-giap', 'mieng-y': 3.5, 'gan': (30, 54), 'mo-hoi': (100, 53)})
them('lai-do', 'Lái đò', than='tru', ao='#B08A4E', da='#C99F86', may=1.8, nep=nep_nhan('#C99F86', tran=False, ma=False), rau=rau_dai('#D3CDC6', 26)+ria('#D3CDC6', 1), toc=non_la(), **{'kieu-ao': 'ao-toi', 'mieng-y': 4.5, 'mau-may': '#8C8480', 'gan': (32, 52), 'mo-hoi': (99, 52)})
# ===== Hồi 8 =====
bat_quai = E(38, 146, 10, 10.5, '#F4EFE0', NN)+P('M38 135.5A10 10.5 0 0 1 38 156.5A5 5.2 0 0 1 38 146A5 5.2 0 0 0 38 135.5Z', '#2F3A48', 0)+E(38, 140.8, 1.5, 1.5, '#2F3A48')+E(38, 151.2, 1.5, 1.5, '#F4EFE0')
trang = '#DAD6D4'
_t = re_ngoi(trang)
them('tam-hop', 'Tam Hợp đạo cô', than='thon', ao='#E9E4D2', vien='#3E6A78', da='#E3BDAE', mi=True, nep=nep_nhan('#E3BDAE', tran=False), gan=(58, 47),
     toc=(P('M2 30C-14 60 -20 110 -14 166Q4 174 24 166L96 130C108 108 110 84 112 56Z', trang)+L('M-4 80C-12 110 -8 140 -8 160M6 90C0 116 4 140 4 162', 1.3, dam(trang, .35)), (_t[1][0]+L('M1 42C24 12 88 6 113 36', 6.4)+L('M1 42C24 12 88 6 113 36', 3.4, '#3E6A78')+E(71, 17, 4, 4.4, '#7FC0A4', 1.5), '')),
     **{'kieu-ao': 'ao-trang', 'hoa-ao': bat_quai, 'mau-may': '#8C8486'})
them('ngu-phu', 'Ngư phủ (người thứ nhất)', than='tru', ao='#7A4E34', that='#C9B48A', da='#C2957A', may=2.2, rau=rau_quai_non('#4A4042', '#C2957A', 2), toc=non_la('#CDAF76', DAM), **{'kieu-ao': 'ao-canh', 'mieng-y': 3.2, 'ma': None, 'gan': (32, 52), 'mo-hoi': (99, 52)})
them('ngu-phu-2', 'Ngư phủ (người thứ hai)', than='tru', ao='#A89468', that='#5F7A80', da='#CFA58B', may=2, toc=khan_dau_riu('#5F7A80'), va=P('M84 126L96 124L97 137L85 138Z', '#8A7650', 1.2), **{'kieu-ao': 'ao-canh', 'ho-nguc': True, 'quan-mau': '#54483C', 'gan': (32, 47)})
# ===== Nguyễn Du: người Việt, giữ khăn xếp và áo ngũ thân =====
them('nguyen-du', 'Nguyễn Du', than='tru', ao='#2F3440', co='#22262F', da='#DDB8A6', may=1.6, nep=nep_nhan('#DDB8A6', tran=False, ma=False), van=('tho', '#434A5A', '#6A7284'), rau=ria('#4C4448', .9)+rau_de('#4C4448', 24), toc=khan_xep('#1F2028', '#4C4448'), **{'kieu-ao': 'ngu-than', 'mieng-y': 4, 'bong-den': True, 'gan': (32, 45)})
