# Nhân vật của kênh

Vẽ theo [quy-tac-ve/QUY-TAC-VE-NHAN-VAT.md](quy-tac-ve/QUY-TAC-VE-NHAN-VAT.md) và danh sách trong `kich-ban/storyboard.md`.
Xem nhanh: [_bang-tong-hop.png](_bang-tong-hop.png) (tất cả), `<mã>/_<mã>_bang.png` (đủ biểu cảm từng người).

- File: `<mã>/<mã>_<biểu cảm>.png` (1260×1560, nền trong suốt) và `.svg` (phóng to không vỡ).
- Mọi ảnh chung một khung: H = 600 px, chân đứng ở y = 1482, tâm thân ở x = 630. Đổi biểu cảm hoặc đổi người không bị lệch.
- Đặt vào khung 1080p: toàn cảnh nhóm thu còn 32,5 %, trung cảnh 39 %.
- Ảnh vẽ mặt hướng phải. Cảnh cần hướng trái thì lật ngang; chọn hướng theo quy tắc A.
- PNG có sẵn bóng dưới chân. Cần bỏ bóng (ngồi, cưỡi ngựa) thì xoá phần tử `id="bong"` trong SVG.

Tóc, mũ và trang phục theo đời Minh (quy tắc D), không theo mẫu của video tham khảo. Riêng Nguyễn Du mặc đồ Việt.

## Biểu cảm

`bt` `vui` `buon` `gian` `ngac-nhien` `so` `khoc`, thêm `gian-xao` cho 10 nhân vật phản diện.

Trong storyboard mã `gian` ghi là "gian xảo", còn trong quy tắc vẽ `gian` là "giận". Ở đây `_gian` = **giận**, `_gian-xao` = **gian xảo**.
Khi storyboard ghi `gian`: Tú Bà chửi (H4-03) và Thúc ông (H5-02) dùng `_gian`; các cảnh còn lại dùng `_gian-xao`.

## Bản nào dùng ở cảnh nào

| Mã | Dùng ở |
|---|---|
| `thuy-kieu` | Mặc định |
| `thuy-kieu-hoa-no` | Nhà Hoạn Thư: H5-09 → H5-11, cảnh rót rượu trong MD-02 |
| `thuy-kieu-ao-xam` (áo lam nhà chùa) | Gác Quan Âm, chùa, am tranh: H5-12, H6-01, H8-05, H8-07, H10-01, H10-02 |
| `thuy-kieu-phu-nhan` | Với Từ Hải: H6-09 → H7-10, cảnh ngồi ghế cao trong MD-02 |
| `kim-trong-ao-quan`, `vuong-quan-ao-quan` | Nửa sau H9-06 |
| `dam-tien` | Hồi tưởng lúc còn sống: H1-06 |
| `dam-tien-hon-ma` | Các cảnh mơ: H2-02, H4-04, H4-16, H8-05 |
| `ngu-phu`, `ngu-phu-2` | Hai người giăng lưới: H8-04 |
| `quan-linh-tu-hai`, `quan-linh-trieu-dinh` | Quân lính nền: H6-07, H6-09 / phục kích H7-04 |
| `nguyen-du` | Có mặt, vì storyboard cần `bt` và `buon`; bản bóng đen là `nguyen-du_bong` |

## Bàn tay

`ban-tay/ban-tay_<dáng>_<da>.png` (384×384, cùng tỉ lệ với nhân vật). Dáng: `nam` `mo` `chi` `cam` `ngua` `gay-dan`. Da: `nu` `nam` `gia` `sam` `phan` (Tú Bà).
Đặt bên phải thân, ngang đai áo, cách viền thân khoảng 20 px ở cỡ gốc.

## Vẽ lại

`python cong-cu/ve.py` vẽ hết (khoảng 2 phút), `python cong-cu/ve.py thuy-kieu ung` chỉ vẽ vài người. Vẽ vài người xong thì chạy `python cong-cu/ve.py bang` để cập nhật bảng tổng.
Màu và phụ kiện từng người sửa trong `cong-cu/danh_sach.py`; kiểu áo, mũ, tóc trong `cong-cu/trang_phuc.py`.
