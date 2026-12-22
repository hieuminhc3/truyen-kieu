"""Gom toàn bộ đồ vật trong storyboard. Hình vẽ nằm ở các file dv_*.py, chất liệu dùng chung ở chat_lieu.py.
Bản vẽ trước (kiểu phẳng) nằm ở do-vat/_ban-claude/."""
from chung import DS
import dv_mau, dv_giay_sach, dv_tra_ruou_lua, dv_ky_vat, dv_tien_le_vat, dv_nha_thuyen, dv_tran_mac

# thứ tự trên bảng tổng hợp và trong ti-le.json
THU_TU = '''
but-long nghien-muc giay-viet to-the la-thu sach-truyen-kieu sach-kim-van-kieu-truyen sach-doan-truong-tan-thanh kinh
binh-ruou chen-ruou chen-tra am-tra den-dau nen-do duoc nen-huong
thoa khan quat dao-cua-kieu dao-vang mon-toc dan-cua-kieu dan-cam-sat ban-co
bac-nen dong-tien an-trieu-dinh an-trieu-dinh-dau gam-voc-vang-bac le-vat do-tho-vang-bac can-hai-dia
day-troi day-troi-quan-nguoi goi rem-tre chau-hoa bai-vi mo luoi-danh-ca thuyen thuyen-buom thuyen-chai kieu
mui-ten mui-ten-tren-nguoi binh-khi giap trong chieng ban-do khuc-go-buc-tuong
'''.split()
for ma in THU_TU: DS[ma] = DS.pop(ma)
