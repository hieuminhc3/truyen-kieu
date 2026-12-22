# Đồ vật

Mỗi món một thư mục, có PNG nền trong suốt (cạnh dài 1400 px) và SVG. Tên file: `<mã>.png` hoặc `<mã>_<biến-thể>.png`.
Xem nhanh cả bộ ở [_bang-tong-hop.png](_bang-tong-hop.png).

## Ghép đúng cỡ với nhân vật

Các ảnh phóng to hết khung để quay cận. Muốn đặt cạnh nhân vật thì thu nhỏ theo hệ số trong [ti-le.json](ti-le.json):
**tỉ lệ của hình = tỉ lệ đang đặt cho nhân vật × hệ số**.

Hai lớp phủ `day-troi-quan-nguoi` và `mui-ten-tren-nguoi` đặt trùng tâm ngang và trùng đáy khung với ảnh nhân vật, sau khi nhân hệ số. Dây trói vừa với Vương ông, Vương Quan; mũi tên vừa với Từ Hải.

| Trong storyboard | Mã (biến thể) | Cảnh |
|---|---|---|
| Bút lông | `but-long` | P1-02, P1-06, H5-03, H5-12, H7-10, LB-03 |
| Chén rượu | `chen-ruou` (day, can) | H4-14, H5-09, H5-10, H7-07, H10-03, H10-10 |
| Giấy viết | `giay-viet` (trang, viet-do) | P1-02, P1-06, H5-03, H7-10, LB-03 |
| Đèn dầu | `den-dau` (sang, tat) | H3-14, H4-01, H4-15, H7-10, H9-06 |
| Bình rượu | `binh-ruou` | MD-02, H4-14, H5-09 |
| Thoa cài tóc | `thoa` | H2-04, H3-12, H3-14 |
| Tờ thề | `to-the` | H2-06, H3-12, H10-08 |
| Đàn của Kiều | `dan-cua-kieu` | H1-04, H5-10, H7-07 |
| Bàn cờ | `ban-co` | H10-04, H10-10 |
| Dao của Kiều | `dao-cua-kieu` | MD-02, H4-03 |
| Kinh | `kinh` | H5-12, H8-07 |
| Lưới đánh cá | `luoi-danh-ca` (phoi, keo-len) | H8-04, H8-05 |
| Món tóc | `mon-toc` (nguyen, chia-doi) | H2-06, H10-08 |
| Mũi tên | `mui-ten` (bay, cam-dat); `mui-ten-tren-nguoi` | H7-04, H7-05 |
| Rèm tre | `rem-tre` (buong, bay, cuon) | H7-10, H7-11 |
| Sách Truyện Kiều | `sach-truyen-kieu` (dong, mo) | P1-01, KT-01 |
| Thuyền | `thuyen`; `thuyen-buom` | MD-04, H6-02 |
| Đuốc | `duoc` | H4-12, H5-08 |
| Đồ thờ vàng bạc | `do-tho-vang-bac` (chuong-khanh, goi-khan) | H5-12, H6-02 |
| Đồng tiền | `dong-tien` (mot-dong, chong) | H6-15, LB-01 |
| Ấn triều đình | `an-trieu-dinh`; `an-trieu-dinh-dau` | H7-06, LB-01 |
| Binh khí | `binh-khi` (dai-dao, giao, kiem, bo-lai) | H7-04 |
| Bài vị | `bai-vi` | H9-09 |
| Bạc nén | `bac-nen` | H3-08 |
| Bản đồ (đồ hoạ) | `ban-do` (0-diem, 1-diem, 2-diem, 3-diem, 4-diem) | H9-07 |
| Chiêng trống | `chieng`; `trong` | H6-09 |
| Chén trà | `chen-tra` | H5-06 |
| Chậu hoa | `chau-hoa` | H10-10 |
| Cân hai đĩa (đồ hoạ) | `can-hai-dia` (thang-bang, hieu-nang) | H3-04 |
| Dao vàng | `dao-vang` | H2-06 |
| Dây trói | `day-troi`; `day-troi-quan-nguoi` | H3-01 |
| Giáp | `giap` | H7-04 |
| Gấm vóc, vàng bạc (quà đền ơn) | `gam-voc-vang-bac` | H6-10 |
| Gối | `goi` | H5-05 |
| Khúc gỗ / bức tượng (hoạt hoạ) | `khuc-go-buc-tuong` (1-khuc-go, 2-pha-thao, 3-thanh-hinh, 4-hoan-thien) | P1-05 |
| Khăn | `khan` | H2-04 |
| Kiệu | `kieu` | H4-01 |
| Lá thư | `la-thu` | H4-12 |
| Lễ vật: rương vàng bạc, gấm vóc | `le-vat` | H7-01 |
| Mõ | `mo` | H8-07 |
| Nén hương | `nen-huong` | H9-06 |
| Nến đỏ | `nen-do` | H10-07 |
| Quạt | `quat` | H2-04 |
| Sách Kim Vân Kiều truyện | `sach-kim-van-kieu-truyen` | P1-04 |
| Sách Đoạn trường tân thanh | `sach-doan-truong-tan-thanh` | P1-06 |
| Thuyền chài | `thuyen-chai` | H8-04 |
| Đàn cầm sắt | `dan-cam-sat` | H10-04 |
| Ấm trà | `am-tra` | H5-06 |

Vẽ thêm ngoài danh sách: `nghien-muc` (nghiên mực, thỏi mực).

## Vẽ lại

`python cong-cu/ve.py <mã…>` vẽ vài món, `python cong-cu/ve.py bang` ghép lại bảng tổng, không tham số thì vẽ hết (cả con vật).
Hình đồ vật ở `cong-cu/do_vat.py`, con vật ở `cong-cu/con_vat.py`. Chữ trên SVG dùng font MingLiU và Palatino Linotype; máy không có hai font này thì dùng PNG.
