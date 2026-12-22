# STORYBOARD: TÓM TẮT TRUYỆN KIỀU
### Kênh Coder Kể Chuyện · dựng từ `kich-ban-loi-doc.md`

**Tổng:** 139 cảnh, ước tính **44:23** (lời kể 235 âm tiết/phút, thơ 150 âm tiết/phút + 1 giây ngắt nhịp mỗi đoạn thơ, cộng 12 điểm lặng). Mốc thời gian chỉ để canh nhịp; khi có file thu giọng thật thì căn lại theo sóng âm.

**Cách đọc mỗi cảnh**
- **Nền:** mã bối cảnh (xem danh sách bên dưới), sau dấu `:` là biến thể ánh sáng. Nhiều nền ngăn bởi `|` nghĩa là đổi nền trong cùng cảnh, theo thứ tự.
- **Nhân vật:** tên(biểu cảm). Biểu cảm theo bộ 7 của kênh: `bt` bình thường, `vui`, `buon`, `gian` gian xảo, `ngac-nhien`, `so`, `khoc`. Dấu `→` là đổi biểu cảm giữa cảnh.
- Mọi nhân vật đứng góc 3/4, quay trái hay phải tuỳ cảnh (hai người đối thoại thì quay vào nhau), không có tay; "bàn tay nổi" chỉ hiện khi ghi rõ.
- **Chữ trên hình:** câu thơ hiện bằng chữ thư pháp đúng lúc đọc. Ở điểm lặng thì chỉ còn nhạc và chữ. Kiểu chữ đã duyệt: phông Playball trên vệt cọ màu giấy dó ở phía trên khung, mỗi lần tối đa hai dòng; chữ đang đọc màu đỏ son, đọc xong ngả màu mực. Cảnh có trăng thì đặt trăng tránh vệt chữ.

---

## Tổng quan

| Phần | Cảnh | Bắt đầu | Thời lượng |
|---|---|---|---|
| MỞ ĐẦU: HOOK | MD-01 → MD-04 (4) | 00:00 | 00:46 |
| PHẦN 1: LỜI CHÀO VÀ NGƯỜI VIẾT | P1-01 → P1-08 (8) | 00:46 | 02:57 |
| HỒI 1: HAI CHỊ EM VÀ NẤM MỒ KHÔNG NGƯỜI HƯƠNG KHÓI | H1-01 → H1-12 (12) | 03:43 | 04:06 |
| HỒI 2: LỜI THỀ DƯỚI TRĂNG | H2-01 → H2-08 (8) | 07:49 | 02:10 |
| HỒI 3: BÁN MÌNH | H3-01 → H3-14 (14) | 09:59 | 04:11 |
| HỒI 4: LẦU XANH | H4-01 → H4-17 (17) | 14:09 | 05:14 |
| HỒI 5: THÚC SINH VÀ HOẠN THƯ | H5-01 → H5-14 (14) | 19:23 | 04:06 |
| HỒI 6: TỪ HẢI | H6-01 → H6-16 (16) | 23:29 | 05:54 |
| HỒI 7: TỪ HẢI CHẾT ĐỨNG | H7-01 → H7-11 (11) | 29:23 | 04:00 |
| HỒI 8: NGƯỜI ĐỢI BÊN SÔNG | H8-01 → H8-08 (8) | 33:23 | 02:37 |
| HỒI 9: NGƯỜI TRỞ VỀ | H9-01 → H9-09 (9) | 36:00 | 02:22 |
| HỒI 10: ĐOÀN TỤ | H10-01 → H10-11 (11) | 38:22 | 04:04 |
| LỜI BÌNH | LB-01 → LB-05 (5) | 42:25 | 01:27 |
| KẾT VÀ KÊU GỌI | KT-01 → KT-02 (2) | 43:52 | 00:31 |

## Bối cảnh cần vẽ

33 bối cảnh (tính cả hai trang đồ hoạ riêng là sổ đoạn trường và bốn khung Buồn trông), cộng các trang đồ hoạ chung. Đặt tên thư mục theo mã ở cột đầu (`boi-canh/<mã>/`, biến thể `<mã>_<biến-thể>.png`).

| Mã | Mô tả | Biến thể | Số cảnh | Dùng ở |
|---|---|---|---|---|
| `do-hoa` | Trang đồ hoạ (giấy dó, chữ, biểu tượng), không phải tranh nền | — | 19 | MD-04, P1-01, P1-02, P1-04, P1-05, P1-06, P1-07, H4-13, H5-05, H5-14, H6-07, H6-15, H7-06, H9-07, H10-04, LB-01, LB-04, KT-01, KT-02 |
| `song-dem` | Mặt sông rộng ban đêm, sương mỏng, trăng mờ | — | 6 | MD-01, MD-04, H4-04, H7-11, H8-03, H8-05 |
| `thu-phong-nguyen-du` | Thư phòng nho sĩ: án thư, đèn dầu, giá sách, cửa sổ tròn | dem | 7 | P1-02, P1-06, P1-07, P1-08, H9-06, LB-03, LB-05 |
| `duong-hoang-hon` | Con đường đất giữa đồi, hoàng hôn (dùng chung cho cảnh lên đường) | — | 7 | MD-03, P1-02, P1-03, H2-07, H4-01, H6-02, H9-01 |
| `gian-chinh-nha-vuong` | Gian chính nhà họ Vương: ghế trên, bàn thờ, cửa bức bàn | ngay, u-am | 13 | H1-01, H3-01, H3-02, H3-03, H3-04, H3-05, H3-06, H3-07, H3-08, H3-09, H4-08, H7-03, LB-02 |
| `vuon-nha-vuong` | Vườn nhà họ Vương: cây đào, bức tường thấp ngăn với nhà bên | ngay, dem-trang, hoang-tan | 14 | MD-01, H1-02, H1-03, H2-03, H2-04, H2-05, H2-06, H2-07, H2-08, H4-07, H9-02, H9-03, H10-08 |
| `phong-khue` | Phòng khuê của Kiều: giường, cây đàn, cửa sổ nhìn ra vườn | ngay, dem | 10 | H1-04, H2-01, H2-02, H3-10, H3-11, H3-12, H3-13, H3-14, H9-05, LB-02 |
| `dong-co-thanh-minh` | Đồng cỏ non xanh tới chân trời, vài cành lê hoa trắng | ngay | 1 | H1-05 |
| `mo-dam-tien` | Nấm mồ hoang cỏ mọc bên khúc sông nhỏ | chieu, suong-mu | 12 | H1-06, H1-07, H1-08, H1-09, H1-10, H1-11, H1-12, H2-02, H4-04, H4-16, H8-05, LB-02 |
| `so-doan-truong` | Trang sổ đoạn trường (đồ hoạ: cuốn sổ cũ, tên viết bút lông) | — | 2 | H2-02, H8-06 |
| `quan-tro` | Quán trọ nơi Mã Giám Sinh ở, buồng nhỏ, ánh đèn | dem | 1 | H4-01 |
| `lau-xanh` | Lầu xanh: cột đỏ, rèm đỏ, đèn lồng (dùng cho Lâm Tri và châu Thai) | dem, ngay | 13 | MD-02, H4-02, H4-03, H4-05, H4-13, H4-14, H4-15, H4-16, H4-17, H5-01, H6-03, H6-04, H6-05 |
| `lau-ngung-bich` | Lầu Ngưng Bích: lan can gỗ trên cao nhìn ra cửa bể, núi xa | chieu, dem-trang | 6 | H4-06, H4-07, H4-08, H4-10, H4-11, H4-12 |
| `canh-buon-trong` | Bốn khung cảnh nhìn từ lầu: buồm xa / hoa trôi / nội cỏ / sóng quanh ghế | — | 2 | H4-09, H4-10 |
| `duong-dem` | Đường đất giữa rừng tre ban đêm | — | 2 | MD-02, H4-12 |
| `nha-thuc-kieu` | Nhà riêng của Thúc Sinh và Kiều, vườn hoa trà | ngay, chay | 3 | H5-02, H5-04, H5-08 |
| `cong-duong` | Công đường: án quan, bảng chữ, lính hầu hai bên | ngay | 1 | H5-03 |
| `rung-phong` | Rừng phong mùa thu, con đường đi xa | — | 1 | H5-04 |
| `dinh-hoan` | Dinh nhà họ Hoạn: sảnh tiệc vách đỏ, bàn thấp | ngay | 7 | MD-02, H5-06, H5-07, H5-09, H5-10, H5-11, H5-13 |
| `gac-quan-am` | Gác Quan Âm trong vườn nhà Hoạn: tượng Phật, án chép kinh | dem | 1 | H5-12 |
| `chua-chieu-an` | Chùa Chiêu Ẩn: sân chùa, mái cong, cây bồ đề | ngay | 3 | H6-01, H6-02, H8-01 |
| `nha-tu-hai` | Nhà Từ Hải sau khi chuộc Kiều: sảnh gỗ đơn giản, giá binh khí | ngay | 3 | H6-06, H6-07, H6-08 |
| `doanh-trai` | Doanh trại Từ Hải: lều vải, cờ xí, quân lính | ngay | 4 | H6-09, H7-01, H7-02, H7-03 |
| `truong-bao-an` | Sảnh lớn trong doanh trại: ghế cao, cờ, hàng lính (phiên báo ân báo oán) | ngay | 8 | MD-02, H6-10, H6-11, H6-12, H6-13, H6-14, H6-16, LB-02 |
| `chien-truong` | Chiến trường: khói, cờ đổ, mũi tên cắm đất | — | 3 | MD-02, H7-04, H7-05 |
| `tiec-ho-ton-hien` | Trướng tiệc của Hồ Tôn Hiến ban đêm, đèn lồng | dem | 2 | H7-07, H7-08 |
| `thuyen-song` | Khoang thuyền trên sông Tiền Đường ban đêm, rèm tre | dem | 2 | H7-09, H7-10 |
| `duong-van-du` | Con đường núi có sương, cây thông (Giác Duyên gặp Tam Hợp) | — | 2 | H8-02, H8-03 |
| `am-tranh` | Mái am tranh bên sông Tiền Đường, lưới phơi, thuyền chài | ngay, binh-minh | 5 | H8-04, H8-07, H8-08, H10-01, H10-02 |
| `nha-tranh-vuong` | Căn nhà tồi tàn của nhà họ Vương sau khi sa sút | ngay | 2 | H9-04, H9-05 |
| `bo-song-dan-te` | Bờ sông Tiền Đường có đàn tế: bàn thờ, bài vị, phướn trắng | ngay | 2 | H9-08, H9-09 |
| `tiec-doan-vien` | Sảnh tiệc đoàn viên nhà Kim Trọng, đèn lồng đỏ | dem | 5 | H10-03, H10-04, H10-05, H10-06, H10-09 |
| `phong-tan-hon` | Phòng tân hôn: nến đỏ, màn the | dem | 1 | H10-07 |
| `ban-co-duoi-trang` | Hiên nhà, bàn cờ, chén rượu, chậu hoa, trăng lên | dem | 2 | H10-10, H10-11 |

## Nhân vật và biểu cảm cần có

Quy tắc kênh yêu cầu đủ 7 biểu cảm cho mọi nhân vật người. Bảng này cho biết biểu cảm nào **thật sự xuất hiện** trong storyboard, để anh ưu tiên vẽ trước.

| Nhân vật | Số cảnh | bt | vui | buon | gian | ngac-nhien | so | khoc |
|---|---|---|---|---|---|---|---|---|
| Thúy Kiều | 78 | ● | ● | ● |  | ● | ● | ● |
| Kim Trọng | 23 | ● | ● | ● |  | ● |  | ● |
| Thúc Sinh | 15 | ● | ● | ● |  | ● | ● | ● |
| Thúy Vân | 15 | ● | ● | ● |  | ● |  | ● |
| Hoạn Thư | 12 | ● | ● | ● | ● | ● | ● |  |
| Từ Hải | 12 | ● | ● | ● |  |  |  |  |
| Mã Giám Sinh | 11 | ● | ● |  | ● |  | ● |  |
| Giác Duyên | 11 | ● | ● | ● |  | ● | ● |  |
| Sở Khanh | 8 | ● |  |  | ● |  | ● |  |
| Vương ông | 7 | ● |  | ● |  | ● | ● | ● |
| Vương Quan | 7 | ● | ● |  |  |  | ● | ● |
| Tú Bà | 7 | ● | ● |  | ● |  | ● |  |
| Vương bà | 5 | ● |  | ● |  |  |  | ● |
| Đạm Tiên | 5 |  | ● | ● |  |  |  |  |
| Hồ Tôn Hiến | 5 |  | ● |  | ● |  |  |  |
| Nguyễn Du | 4 | ● |  | ● |  |  |  |  |
| Bạc Hạnh | 3 |  |  |  | ● |  | ● |  |
| Bà mối | 2 |  | ● |  |  |  |  |  |
| Khuyển | 2 |  |  |  | ● |  | ● |  |
| Ưng | 2 |  |  |  | ● |  | ● |  |
| Bạc Bà | 2 |  | ● |  |  |  | ● |  |
| Tam Hợp | 2 | ● |  |  |  |  |  |  |
| Sai nha | 1 |  |  |  | ● |  |  |  |
| Thúc ông | 1 |  |  |  | ● |  |  |  |
| Quan xử án | 1 | ● |  |  |  |  |  |  |
| Sứ giả | 1 |  | ● |  |  |  |  |  |
| Lái đò | 1 | ● |  |  |  |  |  |  |
| Ngư phủ | 1 | ● |  |  |  |  |  |  |

## Con vật và đồ vật cần vẽ

Chỉ liệt kê thứ vẽ thành lớp riêng (nhân vật cầm, dùng, hoặc được quay cận); đồ đã có sẵn trong tranh nền thì không ghi. Đồ vật cũng vẽ cùng nét viền và bảng màu với nền. Mấy con ngựa có thể dùng chung một dáng vẽ, chỉ đổi màu lông và yên cương.

**Con vật** (6)

| Con vật | Số cảnh | Dùng ở |
|---|---|---|
| Ngựa trắng của Kim Trọng | 3 | H1-10, H2-07, H9-01 |
| Ngựa của Sở Khanh | 2 | MD-02, H4-12 |
| Ngựa của Từ Hải | 2 | H6-07, H6-09 |
| Chim én | 1 | H1-05 |
| Ngựa (đoàn sứ bộ) | 1 | P1-02 |
| Ngựa của Thúc Sinh | 1 | H5-04 |

**Đồ vật** (48)

| Đồ vật | Số cảnh | Dùng ở |
|---|---|---|
| Bút lông | 6 | P1-02, P1-06, H5-03, H5-12, H7-10, LB-03 |
| Chén rượu | 6 | H4-14, H5-09, H5-10, H7-07, H10-03, H10-10 |
| Giấy viết | 5 | P1-02, P1-06, H5-03, H7-10, LB-03 |
| Đèn dầu | 5 | H3-14, H4-01, H4-15, H7-10, H9-06 |
| Bình rượu | 3 | MD-02, H4-14, H5-09 |
| Thoa cài tóc | 3 | H2-04, H3-12, H3-14 |
| Tờ thề | 3 | H2-06, H3-12, H10-08 |
| Đàn của Kiều | 3 | H1-04, H5-10, H7-07 |
| Bàn cờ | 2 | H10-04, H10-10 |
| Dao của Kiều | 2 | MD-02, H4-03 |
| Kinh | 2 | H5-12, H8-07 |
| Lưới đánh cá | 2 | H8-04, H8-05 |
| Món tóc | 2 | H2-06, H10-08 |
| Mũi tên | 2 | H7-04, H7-05 |
| Rèm tre | 2 | H7-10, H7-11 |
| Sách Truyện Kiều | 2 | P1-01, KT-01 |
| Thuyền | 2 | MD-04, H6-02 |
| Đuốc | 2 | H4-12, H5-08 |
| Đồ thờ vàng bạc | 2 | H5-12, H6-02 |
| Đồng tiền | 2 | H6-15, LB-01 |
| Ấn triều đình | 2 | H7-06, LB-01 |
| Binh khí | 1 | H7-04 |
| Bài vị | 1 | H9-09 |
| Bạc nén | 1 | H3-08 |
| Bản đồ (đồ hoạ) | 1 | H9-07 |
| Chiêng trống | 1 | H6-09 |
| Chén trà | 1 | H5-06 |
| Chậu hoa | 1 | H10-10 |
| Cân hai đĩa (đồ hoạ) | 1 | H3-04 |
| Dao vàng | 1 | H2-06 |
| Dây trói | 1 | H3-01 |
| Giáp | 1 | H7-04 |
| Gấm vóc, vàng bạc (quà đền ơn) | 1 | H6-10 |
| Gối | 1 | H5-05 |
| Khúc gỗ / bức tượng (hoạt hoạ) | 1 | P1-05 |
| Khăn | 1 | H2-04 |
| Kiệu | 1 | H4-01 |
| Lá thư | 1 | H4-12 |
| Lễ vật: rương vàng bạc, gấm vóc | 1 | H7-01 |
| Mõ | 1 | H8-07 |
| Nén hương | 1 | H9-06 |
| Nến đỏ | 1 | H10-07 |
| Quạt | 1 | H2-04 |
| Sách Kim Vân Kiều truyện | 1 | P1-04 |
| Sách Đoạn trường tân thanh | 1 | P1-06 |
| Thuyền chài | 1 | H8-04 |
| Đàn cầm sắt | 1 | H10-04 |
| Ấm trà | 1 | H5-06 |

---

## MỞ ĐẦU: HOOK

### MD-01 · 00:00–00:11 (11s)

- **Nền:** `song-dem` → `vuon-nha-vuong:ngay` → `vuon-nha-vuong:dem-trang`
- **Nhân vật:** Thúy Kiều(vui); Kim Trọng(vui)
- **Hình:** Màn đen 2 giây, chỉ có tiếng sông. Mở dần ra vườn ngày, Kiều đứng giữa hoa đào, máy đẩy chậm vào mặt.
- **Ghi chú:** Tới "thề nguyền trăm năm… dưới trăng" thì hoà sang vườn đêm trăng, Kiều và Kim đứng hai bên vầng trăng.
- **Kịch bản ghi:** HÌNH: màn đen, tiếng sông chảy. Chưa có logo kênh.
- **Lời đọc:**

  > Năm mười lăm tuổi, cô là người con gái đẹp nhất vùng. Đẹp đến mức, theo lời người viết, hoa phải ghen, liễu phải hờn. Cô đàn hay, thơ giỏi, và vừa thề nguyền trăm năm với một chàng thư sinh dưới trăng.


### MD-02 · 00:11–00:33 (22s)

- **Nền:** `lau-xanh:dem` → `duong-dem` → `dinh-hoan:ngay` → `truong-bao-an:ngay` → `chien-truong`
- **Nhân vật:** Thúy Kiều(buon/so/khoc/bt); Sở Khanh(gian); Hoạn Thư(vui); Thúc Sinh(so); Từ Hải(bt)
- **Con vật:** Ngựa của Sở Khanh
- **Đồ vật:** Dao của Kiều; Bình rượu
- **Hình:** Dồn cảnh nhanh, mỗi câu một hình ~3 giây, cắt thẳng không hoà.
- **Ghi chú:** Theo thứ tự câu: Kiều ở lầu xanh → Sở Khanh dắt ngựa trong đêm → Kiều rót rượu, Thúc Sinh sững người → Kiều ngồi ghế cao cạnh Từ Hải → bóng Từ Hải đứng giữa khói.
- **Lời đọc:**

  > Rồi trong mười lăm năm sau đó, cô bị bán vào lầu xanh hai lần. Hai lần tìm đến cái chết. Bị lừa bởi một gã hứa đưa cô trốn thoát. Bị người vợ cả bắt cóc về làm con hầu, phải đứng rót rượu cho chính người mình thương. Có lúc cô ngồi ở ghế phu nhân của một tay anh hùng, xử tội từng kẻ đã hại mình. Rồi cũng chính cô khuyên chồng ra hàng, để tận mắt nhìn chồng chết đứng giữa trận.


### MD-03 · 00:33–00:37 (4s)

- **Nền:** `duong-hoang-hon`
- **Nhân vật:** Kim Trọng(buon)
- **Hình:** Toàn cảnh: Kim Trọng nhỏ bé đi một mình trên con đường dài.
- **Ghi chú:** Nhạc lắng xuống.
- **Lời đọc:**

  > Còn chàng thư sinh năm ấy, suốt mười lăm năm, vẫn chưa thôi đi tìm cô.


### MD-04 · 00:37–00:46 (9s)

- **Nền:** `song-dem` → `do-hoa`
- **Nhân vật:** Thúy Kiều(bt)
- **Đồ vật:** Thuyền
- **Hình:** Kiều đứng bên mạn thuyền nhìn ra sông, hình bóng mờ dần.
- **Ghi chú:** Thẻ tiêu đề 4 giây: TÓM TẮT TRUYỆN KIỀU · 15 NĂM LƯU LẠC. Logo kênh nhỏ ở góc.
- **Kịch bản ghi:** HÌNH: thẻ tiêu đề 4 giây: TÓM TẮT TRUYỆN KIỀU · 15 NĂM LƯU LẠC
- **Lời đọc:**

  > Cô gái đó tên là Vương Thúy Kiều. Và đây là câu chuyện của nàng, từ đầu đến cuối.


---

## PHẦN 1: LỜI CHÀO VÀ NGƯỜI VIẾT

### P1-01 · 00:46–01:07 (21s)

- **Nền:** `do-hoa`
- **Đồ vật:** Sách Truyện Kiều
- **Hình:** Bìa sách Truyện Kiều trên giấy dó, lật mở chậm.
- **Ghi chú:** Không hiện bảng mục lục hay số hồi.
- **Lời đọc:**

  > Xin chào các bạn, chào mừng các bạn đến với kênh Coder Kể Chuyện. Hôm nay tôi muốn kể câu chuyện mà người Việt nào cũng biết tên, nhưng không phải ai cũng đã đọc hết: Truyện Kiều.

  > Video sẽ hơi dài, nên tôi chia thành mười hồi, đi đúng theo trình tự truyện, mỗi hồi khép lại bằng một câu thơ. Các bạn cứ coi như đang nghe một người bạn kể chuyện, vừa nghe vừa làm việc khác cũng được.


### P1-02 · 01:07–01:52 (45s)

- **Nền:** `thu-phong-nguyen-du:dem` → `duong-hoang-hon` → `do-hoa`
- **Nhân vật:** Nguyễn Du(bt/buon)
- **Con vật:** Ngựa (đoàn sứ bộ)
- **Đồ vật:** Bút lông; Giấy viết
- **Hình:** Nguyễn Du ngồi bên án thư. Đoạn dài, đổi hình theo ý.
- **Ghi chú:** Chữ nhỏ hiện kèm: "1765–1820", "Tiên Điền · Nghi Xuân · Hà Tĩnh". Tới "mười năm gió bụi": Nguyễn Du(buon) đi trên đường hoàng hôn. Tới "chánh sứ sang nhà Thanh": đoàn sứ bộ nhỏ đi xa.
- **Lời đọc:**

  > Trước khi mở truyện, phải nói đôi chút về người viết.

  > Nguyễn Du sinh năm Ất Dậu, tức năm 1765, mất năm 1820. Quê ông ở làng Tiên Điền, huyện Nghi Xuân, Hà Tĩnh. Ông sinh ra trong một gia đình quyền quý bậc nhất thời Lê Trịnh: cha ông là Nguyễn Nghiễm, từng làm đến chức tể tướng. Nhưng tuổi thơ ông không êm đềm như gia thế ấy hứa hẹn. Năm lên mười, ông mất cha. Năm mười hai tuổi, ông mất mẹ. Lớn lên thì đúng lúc đất nước rối ren nhất: triều Lê sụp đổ, nhà Tây Sơn nổi lên rồi lại tàn, nhà Nguyễn lên thay. Có khoảng mười năm ông sống lay lắt, nghèo túng, lang bạt khắp nơi, quãng đời mà người ta vẫn gọi là "mười năm gió bụi". Về sau ông ra làm quan cho nhà Nguyễn, năm 1813 được cử làm chánh sứ sang nhà Thanh. Năm 1820, khi đang chuẩn bị đi sứ thêm một lần nữa, ông mắc bệnh dịch và qua đời.


### P1-03 · 01:52–02:05 (13s)

- **Nền:** `duong-hoang-hon`
- **Nhân vật:** Nguyễn Du(buon)
- **Hình:** Cận Nguyễn Du nhìn về xa, máy lùi chậm.
- **Lời đọc:**

  > Nói cách khác, cụ Nguyễn Du đã tận mắt chứng kiến một thời thế mà con người có thể mất hết tất cả chỉ sau một đêm. Các bạn giữ giùm tôi chi tiết này, vì nó giải thích vì sao cuốn truyện ông viết lại đau đến thế.


### P1-04 · 02:05–02:21 (17s)

- **Nền:** `do-hoa`
- **Đồ vật:** Sách Kim Vân Kiều truyện
- **Hình:** Hai cuốn sách đặt cạnh nhau: bên trái bản văn xuôi chữ Hán "Kim Vân Kiều truyện", bên phải để trống.
- **Ghi chú:** Chữ: "Kim Vân Kiều truyện · Thanh Tâm Tài Nhân".
- **Lời đọc:**

  > Giờ đến câu hỏi mà rất nhiều người hay tranh cãi: Truyện Kiều là của Trung Quốc hay của Việt Nam?

  > Câu trả lời thật thà là: cốt truyện không do Nguyễn Du nghĩ ra. Ông lấy nó từ một cuốn tiểu thuyết văn xuôi của Trung Quốc tên là Kim Vân Kiều truyện, người viết ký một bút danh là Thanh Tâm Tài Nhân.


### P1-05 · 02:21–02:52 (31s)

- **Nền:** `do-hoa`
- **Đồ vật:** Khúc gỗ / bức tượng (hoạt hoạ)
- **Hình:** Hoạt hoạ: khúc gỗ thô được chạm dần thành bức tượng thiếu nữ.
- **Ghi chú:** Chữ: "lục bát · 3.254 câu". Câu "Cốt truyện là đi mượn…" hiện thành ba dòng chữ.
- **Lời đọc:**

  > Chuyện này giống như một người thợ giỏi nhận về một khúc gỗ bình thường, rồi chạm nó thành một bức tượng. Gỗ là của rừng người khác, nhưng bức tượng là của người thợ. Nguyễn Du đã nhận về một cuốn tiểu thuyết bình thường, chuyển toàn bộ sang thơ lục bát, ba nghìn hai trăm năm mươi tư câu, và đổ vào đó cái nhìn, cái thương, cái giọng của người Việt. Kết quả là, nếu không có Truyện Kiều thì rất ít người còn nhắc đến cuốn sách gốc kia. Còn bản của Nguyễn Du thì thành kiệt tác.

  > Cốt truyện là đi mượn. Nhưng thơ là của Nguyễn Du, và linh hồn là của người Việt.


### P1-06 · 02:52–03:16 (24s)

- **Nền:** `do-hoa` → `thu-phong-nguyen-du:dem`
- **Đồ vật:** Sách Đoạn trường tân thanh; Bút lông; Giấy viết
- **Hình:** Bìa "Đoạn trường tân thanh" rồi chuyển sang án thư có trang giấy đang viết dở.
- **Ghi chú:** Bốn câu thơ hiện bằng chữ thư pháp theo lời đọc.
- **Chữ trên hình:** Trăm năm trong cõi người ta, / Chữ tài chữ mệnh khéo là ghét nhau. / Trải qua một cuộc bể dâu, / Những điều trông thấy mà đau đớn lòng.
- **Lời đọc:**

  > Tác phẩm có tên chữ là Đoạn trường tân thanh, nghĩa là tiếng kêu mới về nỗi đau đứt ruột. Người đời gọi gọn là Truyện Kiều. Và cụ mở đầu bằng bốn câu mà ai từng đi học cũng đã chép ít nhất một lần:

  > *Trăm năm trong cõi người ta,*  
  > *Chữ tài chữ mệnh khéo là ghét nhau.*  
  > *Trải qua một cuộc bể dâu,*  
  > *Những điều trông thấy mà đau đớn lòng.*  


### P1-07 · 03:16–03:33 (17s)

- **Nền:** `do-hoa` → `thu-phong-nguyen-du:dem`
- **Nhân vật:** Nguyễn Du(buon)
- **Hình:** Hoạt hoạ biển dâng rồi rút, hoá thành ruộng dâu. Câu cuối quay lại Nguyễn Du bên đèn.
- **Lời đọc:**

  > Một kiếp người trăm năm, tài năng và số phận cứ như hai kẻ thù, có cái này thì thôi đừng mong cái kia. Đi qua một cuộc đổi đời như biển hóa thành ruộng dâu, những gì tận mắt nhìn thấy đều khiến lòng đau đớn.

  > Cuộc bể dâu ấy là của Kiều. Nhưng các bạn nhớ không, nó cũng là của chính người cầm bút.


### P1-08 · 03:33–03:43 (10s)

- **Nền:** `thu-phong-nguyen-du:dem`
- **Hình:** Điểm lặng: án thư trống, ngọn đèn lay nhẹ.
- **Điểm lặng:** ĐIỂM LẶNG 10s · chữ thư pháp: "Trải qua một cuộc bể dâu / Những điều trông thấy mà đau đớn lòng"

---

## HỒI 1: HAI CHỊ EM VÀ NẤM MỒ KHÔNG NGƯỜI HƯƠNG KHÓI

### H1-01 · 03:43–04:14 (32s)

- **Nền:** `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Vương ông(bt); Vương bà(bt); Vương Quan(vui); Thúy Kiều(bt); Thúy Vân(vui)
- **Hình:** Mở hồi: thẻ tên hồi 3 giây đè lên nền. Cả nhà đứng hàng ngang, máy lia từ trái sang phải.
- **Chữ trên hình:** Đầu lòng hai ả tố nga, / Thúy Kiều là chị, em là Thúy Vân. / Mai cốt cách, tuyết tinh thần, / Mỗi người một vẻ mười phân vẹn mười.
- **Lời đọc:**

  > Câu chuyện bắt đầu vào khoảng năm Gia Tĩnh triều Minh, bên Trung Quốc. Có một gia đình viên ngoại họ Vương, gia tư thường thường bậc trung, sống nền nếp. Nhà có ba người con: một con trai út là Vương Quan, và hai cô con gái mà cả vùng đều biết tiếng.

  > *Đầu lòng hai ả tố nga,*  
  > *Thúy Kiều là chị, em là Thúy Vân.*  
  > *Mai cốt cách, tuyết tinh thần,*  
  > *Mỗi người một vẻ mười phân vẹn mười.*  

  > Dáng thanh như cành mai, tâm hồn trong như tuyết. Mỗi người đẹp một kiểu, kiểu nào cũng trọn vẹn mười phần.


### H1-02 · 04:14–04:32 (17s)

- **Nền:** `vuon-nha-vuong:ngay`
- **Nhân vật:** Thúy Vân(vui)
- **Hình:** Trung cảnh Thúy Vân, nền mây trôi chậm phía sau.
- **Ghi chú:** Tới "Mây thua mái tóc" mây lùi ra sau lưng Vân.
- **Chữ trên hình:** Hoa cười ngọc thốt đoan trang, / Mây thua nước tóc tuyết nhường màu da.
- **Lời đọc:**

  > Nhưng các bạn để ý cách cụ Nguyễn Du tả hai chị em. Tả Thúy Vân thì thế này:

  > *Hoa cười ngọc thốt đoan trang,*  
  > *Mây thua nước tóc tuyết nhường màu da.*  

  > Mây thua mái tóc. Tuyết nhường làn da. Thiên nhiên đứng sang một bên, nhường nhịn, vui vẻ. Còn đến lượt Thúy Kiều:


### H1-03 · 04:32–04:56 (24s)

- **Nền:** `vuon-nha-vuong:ngay`
- **Nhân vật:** Thúy Kiều(bt); Thúy Vân(vui)
- **Hình:** Trung cảnh Kiều; cành hoa và liễu cạnh nàng rung khẽ. Câu "Thấy khác chưa?" chia đôi khung Vân | Kiều.
- **Ghi chú:** Chữ dưới từng người: "nhường" dưới Vân, "ghen · hờn" dưới Kiều.
- **Chữ trên hình:** Làn thu thủy nét xuân sơn, / Hoa ghen thua thắm liễu hờn kém xanh.
- **Lời đọc:**

  > *Làn thu thủy nét xuân sơn,*  
  > *Hoa ghen thua thắm liễu hờn kém xanh.*  

  > Đôi mắt trong như nước hồ mùa thu, đôi lông mày thanh như dáng núi mùa xuân. Hoa phải ghen vì thua sắc thắm, liễu phải hờn vì kém màu xanh.

  > Thấy khác chưa? Với Vân, thiên nhiên nhường. Với Kiều, thiên nhiên ghen và hờn. Chỉ bằng hai chữ ấy, cụ Nguyễn Du đã báo trước: cô gái này đẹp đến mức trời đất cũng không để yên.


### H1-04 · 04:56–05:12 (16s)

- **Nền:** `phong-khue:ngay`
- **Nhân vật:** Thúy Kiều(buon)
- **Đồ vật:** Đàn của Kiều
- **Hình:** Kiều gảy đàn (bàn tay nổi trên dây đàn).
- **Ghi chú:** Chữ thư pháp nhỏ: "Bạc mệnh".
- **Lời đọc:**

  > Mà Kiều đâu chỉ có sắc. Cầm, kỳ, thi, họa, nàng giỏi cả. Ngón đàn thì không ai sánh bằng, nàng còn tự soạn một khúc nhạc riêng, đặt tên là Bạc mệnh, nghĩa là mệnh mỏng. Một cô gái mười lăm tuổi, chưa từng biết khổ là gì, lại tự viết cho mình một khúc đàn tên là mệnh mỏng.


### H1-05 · 05:12–05:40 (29s)

- **Nền:** `dong-co-thanh-minh:ngay`
- **Con vật:** Chim én
- **Hình:** Toàn cảnh không người, lia chậm qua đồng cỏ tới cành lê, én bay ngang.
- **Ghi chú:** Không có nhân vật để câu thơ được đọc trọn.
- **Chữ trên hình:** Ngày xuân con én đưa thoi, / Thiều quang chín chục đã ngoài sáu mươi. / Cỏ non xanh tận chân trời, / Cành lê trắng điểm một vài bông hoa.
- **Lời đọc:**

  > Rồi tiết Thanh minh đến.

  > *Ngày xuân con én đưa thoi,*  
  > *Thiều quang chín chục đã ngoài sáu mươi.*  
  > *Cỏ non xanh tận chân trời,*  
  > *Cành lê trắng điểm một vài bông hoa.*  

  > Mùa xuân trôi nhanh như con thoi dệt cửi, chín mươi ngày xuân đã qua hơn sáu mươi. Cỏ non xanh đến tận chân trời, trên cành lê điểm vài bông hoa trắng. Bốn câu thơ này đẹp đến mức người ta hay quên mất, nó là bức tranh cuối cùng trong đời Kiều còn yên bình như vậy.


### H1-06 · 05:40–06:04 (23s)

- **Nền:** `mo-dam-tien:chieu`
- **Nhân vật:** Thúy Kiều(bt); Thúy Vân(bt); Vương Quan(bt); Đạm Tiên(vui)
- **Hình:** Ba chị em dừng lại bên nấm mồ. Khi Vương Quan kể, hiện khung hồi tưởng tông xám: Đạm Tiên lúc còn sống giữa khách khứa.
- **Lời đọc:**

  > Ba chị em đi tảo mộ, đi chơi xuân. Trên đường về, bên một khúc sông nhỏ, Kiều nhìn thấy một nấm mồ hoang. Cỏ mọc um tùm, không ai hương khói.

  > Vương Quan kể lại: đây là mộ của Đạm Tiên, một ca nhi nổi danh một thời, tài sắc vẹn toàn, khách tìm đến nườm nượp. Vậy mà nàng chết trẻ, giữa lúc đang xuân. Có người khách phương xa nghe tiếng tìm đến thì đã muộn. Từ đó đến nay, chẳng có ai đến thắp cho nàng một nén nhang.


### H1-07 · 06:04–06:22 (18s)

- **Nền:** `mo-dam-tien:chieu`
- **Nhân vật:** Thúy Kiều(khoc); Thúy Vân(bt); Vương Quan(bt)
- **Hình:** Cận Kiều khóc, hai người kia ở hậu cảnh.
- **Chữ trên hình:** Đau đớn thay phận đàn bà, / Lời rằng bạc mệnh cũng là lời chung.
- **Lời đọc:**

  > Vân và Vương Quan nghe xong thì thôi. Còn Kiều thì khóc. Khóc như chính mình là người nằm dưới mộ.

  > *Đau đớn thay phận đàn bà,*  
  > *Lời rằng bạc mệnh cũng là lời chung.*  

  > Thân phận người phụ nữ thật đau đớn. Cái chữ bạc mệnh ấy không phải của riêng ai, mà là của chung tất cả.


### H1-08 · 06:22–06:36 (14s)

- **Nền:** `mo-dam-tien:chieu`
- **Nhân vật:** Thúy Vân(vui); Thúy Kiều(khoc)
- **Hình:** Hai chị em đứng cạnh nhau, Vân nghiêng đầu trêu.
- **Ghi chú:** Giọng kể nhẹ đi ở câu "Nói theo kiểu bây giờ".
- **Chữ trên hình:** Vân rằng: Chị cũng nực cười, / Khéo dư nước mắt khóc người đời xưa.
- **Lời đọc:**

  > Thúy Vân thấy chị như vậy thì trêu:

  > *Vân rằng: Chị cũng nực cười,*  
  > *Khéo dư nước mắt khóc người đời xưa.*  

  > Nói theo kiểu bây giờ: chị ơi, chị dư nước mắt quá à, đi khóc cho người chết từ đời nào rồi.


### H1-09 · 06:36–06:52 (16s)

- **Nền:** `mo-dam-tien:chieu`
- **Nhân vật:** Thúy Kiều(buon)
- **Hình:** Vân và Vương Quan đi trước ra khỏi khung; Kiều đứng lại một mình. Máy đẩy chậm vào nấm mồ.
- **Lời đọc:**

  > Nấm mồ Đạm Tiên giống như một lời báo trước mà cụ Nguyễn Du đặt ngay ở đầu câu chuyện. Một người con gái tài sắc, sống làm ca nhi, chết không người thăm viếng. Ai đi qua cũng thấy, nhưng chỉ có Kiều dừng lại đọc. Và chỉ có Kiều mơ hồ cảm thấy: lời báo trước ấy là dành cho mình.


### H1-10 · 06:52–07:14 (22s)

- **Nền:** `mo-dam-tien:chieu`
- **Nhân vật:** Kim Trọng(vui)
- **Con vật:** Ngựa trắng của Kim Trọng
- **Hình:** Kim Trọng cưỡi ngựa trắng vào khung từ bên trái.
- **Ghi chú:** Tiếng nhạc ngựa.
- **Chữ trên hình:** Tuyết in sắc ngựa câu giòn, / Cỏ pha màu áo nhuộm non da trời.
- **Lời đọc:**

  > Đúng lúc ba chị em định về, có tiếng nhạc ngựa. Một chàng thư sinh phong nhã từ xa đi tới.

  > *Tuyết in sắc ngựa câu giòn,*  
  > *Cỏ pha màu áo nhuộm non da trời.*  

  > Con ngựa trắng như tuyết, tà áo xanh như pha màu cỏ, nhuộm màu da trời. Đó là Kim Trọng, bạn học của Vương Quan, con nhà khá giả, văn hay chữ tốt, và từ lâu đã nghe tiếng Thúy Kiều.


### H1-11 · 07:14–07:39 (24s)

- **Nền:** `mo-dam-tien:chieu`
- **Nhân vật:** Thúy Kiều(ngac-nhien→vui); Kim Trọng(vui)
- **Hình:** Hai người đứng hai bên khung, cắt qua lại giữa hai gương mặt.
- **Chữ trên hình:** Người quốc sắc, kẻ thiên tài, / Tình trong như đã mặt ngoài còn e.
- **Lời đọc:**

  > Hai người gặp nhau lần đầu. Không ai nói với ai câu nào quan trọng. Chỉ có ánh mắt.

  > *Người quốc sắc, kẻ thiên tài,*  
  > *Tình trong như đã mặt ngoài còn e.*  

  > Một bên là sắc đẹp nghiêng nước, một bên là tài hoa trời cho. Trong lòng thì như đã thương nhau rồi, ngoài mặt vẫn còn e ngại.

  > Tôi đã đọc không biết bao nhiêu câu tả tình yêu sét đánh. Chưa thấy câu nào gọn mà trúng như câu này.


### H1-12 · 07:39–07:49 (10s)

- **Nền:** `mo-dam-tien:chieu`
- **Hình:** Điểm lặng: cánh hoa rơi trên nấm mồ.
- **Điểm lặng:** ĐIỂM LẶNG 10s · chữ thư pháp: "Tình trong như đã mặt ngoài còn e"

---

## HỒI 2: LỜI THỀ DƯỚI TRĂNG

### H2-01 · 07:49–07:56 (7s)

- **Nền:** `phong-khue:dem`
- **Nhân vật:** Thúy Kiều(buon)
- **Hình:** Mở hồi: thẻ tên hồi. Kiều ngồi bên cửa sổ, đèn dầu.
- **Lời đọc:**

  > Đêm hôm ấy về nhà, Kiều không ngủ được. Nàng ngồi một mình nghĩ về nấm mồ, nghĩ về người thư sinh. Rồi chập chờn thiếp đi.


### H2-02 · 07:56–08:13 (17s)

- **Nền:** `mo-dam-tien:suong-mu` → `so-doan-truong` → `phong-khue:dem`
- **Nhân vật:** Đạm Tiên(buon); Thúy Kiều(so)
- **Hình:** Giấc mơ tông sương: Đạm Tiên hiện mờ. Chèn trang sổ đoạn trường. Cắt về Kiều giật mình tỉnh dậy.
- **Ghi chú:** Viền khung mờ cho cảnh mơ.
- **Lời đọc:**

  > Trong mơ, Đạm Tiên hiện về. Nàng ca nhi bảo Kiều rằng: tên của Kiều đã có trong sổ đoạn trường, cuốn sổ của những người phải chịu đau khổ đứt ruột. Hai người là cùng một hội.

  > Kiều giật mình tỉnh dậy, nước mắt ướt gối. Cuốn sổ đoạn trường ấy, các bạn nhớ giúp tôi. Nó sẽ còn quay lại ở gần cuối truyện.


### H2-03 · 08:13–08:27 (14s)

- **Nền:** `vuon-nha-vuong:ngay`
- **Nhân vật:** Kim Trọng(buon)
- **Hình:** Kim Trọng nhón nhìn qua bức tường.
- **Lời đọc:**

  > Còn Kim Trọng, từ hôm gặp Kiều thì mất ăn mất ngủ, tương tư đến gầy rộc. Chàng làm một việc mà bây giờ chắc người ta gọi là theo đuổi hơi quyết liệt: thuê ngay một căn nhà trọ sát vách nhà họ Vương, chỉ cách một bức tường, ngày nào cũng ngóng sang.


### H2-04 · 08:27–08:43 (16s)

- **Nền:** `vuon-nha-vuong:ngay`
- **Nhân vật:** Kim Trọng(vui); Thúy Kiều(ngac-nhien)
- **Đồ vật:** Thoa cài tóc; Khăn; Quạt
- **Hình:** Cận chiếc thoa vướng cành đào. Kim nhặt (bàn tay nổi cầm thoa). Hai người hai bên tường. Kim trao thoa và khăn, Kiều trao lại quạt.
- **Lời đọc:**

  > Ngóng mãi, ngóng mãi, rồi một hôm may mắn đến. Kiều ra vườn, sơ ý làm rơi một chiếc thoa cài tóc, mắc trên cành đào. Kim Trọng nhặt được. Hôm sau Kiều đi tìm, hai người lần đầu nói chuyện với nhau qua bức tường. Kim trả lại chiếc thoa, kèm thêm một chiếc khăn làm tin. Kiều nhận, rồi tặng lại chàng một chiếc quạt.


### H2-05 · 08:43–08:58 (15s)

- **Nền:** `vuon-nha-vuong:dem-trang`
- **Nhân vật:** Thúy Kiều(bt)
- **Hình:** Kiều đi qua cổng vườn trong đêm.
- **Lời đọc:**

  > Rồi một ngày, cả nhà họ Vương đi dự sinh nhật bên ngoại, chỉ còn Kiều ở nhà. Nàng sang tìm Kim Trọng.

  > Đêm ấy, giữa sân, dưới một vầng trăng sáng, hai người làm một việc mà vào thời đó là cực kỳ táo bạo: tự mình thề nguyền trăm năm, không cần cha mẹ, không cần mai mối.


### H2-06 · 08:58–09:28 (30s)

- **Nền:** `vuon-nha-vuong:dem-trang`
- **Nhân vật:** Thúy Kiều(vui); Kim Trọng(vui)
- **Đồ vật:** Tờ thề; Dao vàng; Món tóc
- **Hình:** Hai người đối mặt, vầng trăng lớn giữa khung. Cận tờ thề và dao vàng cắt món tóc (bàn tay nổi).
- **Chữ trên hình:** Tiên thề cùng thảo một chương, / Tóc mây một món dao vàng chia đôi. / Vầng trăng vằng vặc giữa trời, / Đinh ninh hai mặt một lời song song.
- **Lời đọc:**

  > *Tiên thề cùng thảo một chương,*  
  > *Tóc mây một món dao vàng chia đôi.*  
  > *Vầng trăng vằng vặc giữa trời,*  
  > *Đinh ninh hai mặt một lời song song.*  

  > Cùng nhau viết một tờ thề. Lấy dao vàng cắt một món tóc, chia làm đôi, mỗi người giữ một nửa. Giữa trời là vầng trăng sáng vằng vặc. Hai người mặt đối mặt, cùng nói một lời, hứa chắc như đinh đóng cột.

  > Không cha mẹ, không mai mối, không nhân chứng nào khác ngoài vầng trăng. Một lời thề đẹp như vậy, mà cũng mong manh như vậy.


### H2-07 · 09:28–09:47 (18s)

- **Nền:** `vuon-nha-vuong:dem-trang` → `duong-hoang-hon`
- **Nhân vật:** Kim Trọng(buon); Thúy Kiều(buon)
- **Con vật:** Ngựa trắng của Kim Trọng
- **Hình:** Kim báo tin, rồi lên ngựa đi khuất trên đường.
- **Ghi chú:** Câu "phải mất mười lăm năm" đọc chậm, nhạc dừng hẳn.
- **Lời đọc:**

  > Bởi vì mực trên tờ thề còn chưa khô, thì tin dữ đã đến. Chú của Kim Trọng mất ở Liêu Dương, xa tít mãi tận phương bắc. Theo lễ, chàng phải lập tức lên đường chịu tang, đi ít nhất nửa năm. Kim vội vàng sang từ biệt Kiều. Hai người hẹn ngày gặp lại.

  > Không ai trong hai người biết rằng, cái hẹn ấy phải mất mười lăm năm.


### H2-08 · 09:47–09:59 (12s)

- **Nền:** `vuon-nha-vuong:dem-trang`
- **Hình:** Điểm lặng: vầng trăng trên khu vườn trống.
- **Điểm lặng:** ĐIỂM LẶNG 12s · chữ thư pháp: "Vầng trăng vằng vặc giữa trời / Đinh ninh hai mặt một lời song song"

---

## HỒI 3: BÁN MÌNH

### H3-01 · 09:59–10:11 (13s)

- **Nền:** `gian-chinh-nha-vuong:u-am`
- **Nhân vật:** Sai nha(gian); Vương ông(so); Vương Quan(so)
- **Đồ vật:** Dây trói
- **Hình:** Mở hồi: thẻ tên hồi. Sai nha xô vào, trói hai cha con.
- **Ghi chú:** Đồ đạc đổ vỡ. Không hiện cảnh đánh trực diện.
- **Lời đọc:**

  > Kim Trọng vừa đi khỏi, thì tai họa ập xuống nhà họ Vương.

  > Một gã bán tơ vu oan cho cha Kiều. Nha lại kéo đến, trói Vương ông và Vương Quan lại, đánh đập, lục soát, vơ vét sạch sành sanh. Nhà cửa tan hoang chỉ trong một buổi.


### H3-02 · 10:11–10:28 (17s)

- **Nền:** `gian-chinh-nha-vuong:u-am`
- **Hình:** Gian nhà trống tan hoang sau khi bị vét sạch.
- **Ghi chú:** Chữ "vì tiền" hiện nhỏ ở câu kết luận.
- **Chữ trên hình:** Một ngày lạ thói sai nha, / Làm cho khốc hại chẳng qua vì tiền.
- **Lời đọc:**

  > *Một ngày lạ thói sai nha,*  
  > *Làm cho khốc hại chẳng qua vì tiền.*  

  > Cụ Nguyễn Du chỉ dùng đúng một câu để kết luận cả vụ án: làm cho người ta tan nhà nát cửa, chẳng qua cũng chỉ vì tiền. Không phải vì công lý, không phải vì luật pháp. Vì tiền.


### H3-03 · 10:28–10:42 (14s)

- **Nền:** `gian-chinh-nha-vuong:u-am`
- **Nhân vật:** Thúy Kiều(buon)
- **Hình:** Kiều đứng giữa gian nhà. Chia đôi khung: vầng trăng | cha bị trói.
- **Lời đọc:**

  > Muốn cứu cha, phải có ba trăm lạng bạc lo lót. Nhà đã bị vét sạch. Và Kiều, mười lăm tuổi, đứng trước một lựa chọn mà không ai nên phải chọn.

  > Một bên là lời thề dưới trăng với Kim Trọng. Một bên là cha già và em trai đang bị treo lên đánh.


### H3-04 · 10:42–11:13 (31s)

- **Nền:** `gian-chinh-nha-vuong:u-am`
- **Nhân vật:** Thúy Kiều(khoc)
- **Đồ vật:** Cân hai đĩa (đồ hoạ)
- **Hình:** Cận Kiều; hình cân hai đĩa mờ phía sau, đĩa "hiếu" chìm xuống.
- **Chữ trên hình:** Duyên hội ngộ, đức cù lao, / Bên tình bên hiếu bên nào nặng hơn? / Để lời thệ hải minh sơn, / Làm con trước phải đền ơn sinh thành.
- **Lời đọc:**

  > *Duyên hội ngộ, đức cù lao,*  
  > *Bên tình bên hiếu bên nào nặng hơn?*  
  > *Để lời thệ hải minh sơn,*  
  > *Làm con trước phải đền ơn sinh thành.*  

  > Một bên là duyên gặp gỡ, một bên là công ơn cha mẹ sinh thành dưỡng dục. Bên tình bên hiếu, bên nào nặng hơn? Lời thề non hẹn biển đành gác lại. Làm con, trước hết phải trả ơn sinh thành.

  > Các bạn thấy không? Lời thề dưới trăng còn chưa kịp nguội, đã bị đặt lên bàn cân. Và Kiều chọn chữ hiếu. Nàng quyết định bán mình chuộc cha.


### H3-05 · 11:13–11:29 (16s)

- **Nền:** `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Bà mối(vui); Mã Giám Sinh(bt)
- **Hình:** Bà mối dẫn Mã Giám Sinh vào cửa.
- **Ghi chú:** Hỏi đáp cộc lốc: chữ thơ hiện từng câu.
- **Chữ trên hình:** Hỏi tên, rằng: Mã Giám Sinh. / Hỏi quê, rằng: Huyện Lâm Thanh cũng gần.
- **Lời đọc:**

  > Bà mối dẫn đến một người khách từ xa. Cụ Nguyễn Du giới thiệu hắn bằng một màn hỏi đáp cộc lốc:

  > *Hỏi tên, rằng: Mã Giám Sinh.*  
  > *Hỏi quê, rằng: Huyện Lâm Thanh cũng gần.*  

  > Hỏi gì đáp nấy, cụt lủn, không một chữ thưa gửi. Rồi đến vẻ ngoài:


### H3-06 · 11:29–11:44 (16s)

- **Nền:** `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Mã Giám Sinh(bt)
- **Hình:** Đẩy vào từ chân lên đầu: áo quần bảnh bao, mặt nhẵn nhụi.
- **Chữ trên hình:** Quá niên trạc ngoại tứ tuần, / Mày râu nhẵn nhụi áo quần bảnh bao.
- **Lời đọc:**

  > *Quá niên trạc ngoại tứ tuần,*  
  > *Mày râu nhẵn nhụi áo quần bảnh bao.*  

  > Tuổi đã ngoài bốn mươi, nhưng mày râu cạo nhẵn nhụi, quần áo chải chuốt như trai mới lớn. Và hắn bước vào nhà người ta, một nhà đang gặp nạn, bằng cách:


### H3-07 · 11:44–11:57 (12s)

- **Nền:** `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Mã Giám Sinh(gian)
- **Hình:** Mã Giám Sinh nhảy lên ghế trên, ngồi chễm chệ.
- **Ghi chú:** Chữ "tót" lớn hiện rồi tắt.
- **Chữ trên hình:** Ghế trên ngồi tót sỗ sàng.
- **Lời đọc:**

  > *Ghế trên ngồi tót sỗ sàng.*  

  > Một chữ tót thôi. Nhảy tót lên ghế trên, ngồi chễm chệ, sỗ sàng. Cụ Nguyễn Du không chê hắn một câu nào, chỉ cần một chữ tót là đủ lột hết sự vô học.


### H3-08 · 11:57–12:16 (19s)

- **Nền:** `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Mã Giám Sinh(gian); Bà mối(vui); Thúy Kiều(buon)
- **Đồ vật:** Bạc nén
- **Hình:** Kiều cúi đầu đứng giữa, Mã Giám Sinh ngắm.
- **Ghi chú:** Con số lạng bạc nhảy lên xuống góc khung, dừng ở "hơn 400 lạng".
- **Chữ trên hình:** Cò kè bớt một thêm hai, / Giờ lâu ngã giá vàng ngoài bốn trăm.
- **Lời đọc:**

  > Rồi đến màn mặc cả. Kiều được đưa ra cho hắn ngắm, như người ta ngắm một món hàng. Hắn thử tài, thử sắc, rồi bắt đầu trả giá.

  > *Cò kè bớt một thêm hai,*  
  > *Giờ lâu ngã giá vàng ngoài bốn trăm.*  

  > Cò kè từng lạng. Bớt một chút, thêm một chút. Mất cả buổi mới chốt được giá: hơn bốn trăm lạng.


### H3-09 · 12:16–12:31 (15s)

- **Nền:** `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Thúy Kiều(buon); Mã Giám Sinh(vui)
- **Hình:** Cận Kiều im lặng, hậu cảnh mờ có Mã Giám Sinh cười.
- **Lời đọc:**

  > Và các bạn ơi, Kiều ngồi ngay đó. Ngồi nghe giá của chính mình được người ta bớt đi từng lạng.

  > Mã Giám Sinh nói với gia đình rằng hắn hỏi Kiều về làm vợ, cưới hỏi đàng hoàng, có lễ có nghi.

  > Tôi nghĩ các bạn đã đoán được lời hứa ấy sẽ đi về đâu.


### H3-10 · 12:31–12:40 (9s)

- **Nền:** `phong-khue:dem`
- **Nhân vật:** Thúy Kiều(khoc)
- **Hình:** Kiều ngồi một mình bên đèn, bóng Kim Trọng mờ bên cửa sổ.
- **Lời đọc:**

  > Tiền đã trao, cha đã được tha. Đêm cuối cùng ở nhà, Kiều thức trắng. Nàng nghĩ đến Kim Trọng. Chàng sẽ về, sẽ tìm, và sẽ thấy gì? Một lời thề bị bỏ lại.


### H3-11 · 12:40–13:06 (27s)

- **Nền:** `phong-khue:dem`
- **Nhân vật:** Thúy Vân(ngac-nhien); Thúy Kiều(khoc)
- **Hình:** Vân tỉnh giấc; Kiều quỳ xuống trước em.
- **Ghi chú:** Chữ "nhờ" gạch đi, thay bằng "cậy".
- **Chữ trên hình:** Cậy em em có chịu lời, / Ngồi lên cho chị lạy rồi sẽ thưa.
- **Lời đọc:**

  > Thúy Vân tỉnh giấc, thấy chị ngồi khóc. Và Kiều làm một việc khiến người đọc suốt hai trăm năm nay vẫn còn nghẹn: nàng quỳ xuống trước em gái mình.

  > *Cậy em em có chịu lời,*  
  > *Ngồi lên cho chị lạy rồi sẽ thưa.*  

  > Không phải nhờ mà là cậy. Nhờ thì người ta có thể từ chối. Cậy là gửi gắm, là đặt cả niềm tin, là không còn ai khác để trông vào. Rồi chị gái, người đáng lẽ được em lạy, lại xin em ngồi lên để mình lạy.


### H3-12 · 13:06–13:34 (28s)

- **Nền:** `phong-khue:dem`
- **Nhân vật:** Thúy Kiều(khoc); Thúy Vân(buon)
- **Đồ vật:** Thoa cài tóc; Tờ thề
- **Hình:** Cận chiếc thoa và tờ thề được trao (bàn tay nổi).
- **Ghi chú:** Chữ "của chung" hiện nhỏ.
- **Chữ trên hình:** Chiếc thoa với bức tờ mây, / Duyên này thì giữ vật này của chung.
- **Lời đọc:**

  > Kiều xin Vân thay mình kết duyên với Kim Trọng, giữ trọn lời thề mà mình không giữ được nữa. Nàng trao lại cho em những kỷ vật của hai người.

  > *Chiếc thoa với bức tờ mây,*  
  > *Duyên này thì giữ vật này của chung.*  

  > Chiếc thoa, tờ giấy thề. Duyên thì chị trao cho em. Nhưng kỷ vật thì vẫn là của chung.

  > Các bạn nghe kỹ hai chữ "của chung" này. Miệng thì trao hết, nhưng lòng thì không buông được. Cả nỗi giằng xé của một trái tim nằm gọn trong hai chữ ấy.


### H3-13 · 13:34–13:55 (21s)

- **Nền:** `phong-khue:dem`
- **Nhân vật:** Thúy Vân(buon); Thúy Kiều(khoc)
- **Hình:** Vân gật đầu. Kiều quay về phía cửa sổ hướng bắc, gọi tên; khung tối dần khi nàng ngất.
- **Chữ trên hình:** Ôi Kim lang! Hỡi Kim lang! / Thôi thôi thiếp đã phụ chàng từ đây!
- **Lời đọc:**

  > Thúy Vân nhận lời.

  > Rồi Kiều quay về phía phương bắc, nơi Kim Trọng đang chịu tang, và gọi tên chàng.

  > *Ôi Kim lang! Hỡi Kim lang!*  
  > *Thôi thôi thiếp đã phụ chàng từ đây!*  

  > Nói xong câu ấy, nàng ngất đi.

  > Phụ chàng. Chính Kiều tự kết tội mình là kẻ phụ bạc. Nhưng lời thề dưới trăng rồi sẽ ra sao, câu chuyện còn dài lắm mới trả lời.


### H3-14 · 13:55–14:09 (14s)

- **Nền:** `phong-khue:dem`
- **Đồ vật:** Thoa cài tóc; Đèn dầu
- **Hình:** Điểm lặng: chiếc thoa trên bàn, ánh đèn tắt dần.
- **Điểm lặng:** ĐIỂM LẶNG 14s · chữ thư pháp: "Ôi Kim lang! Hỡi Kim lang! / Thôi thôi thiếp đã phụ chàng từ đây!"

---

## HỒI 4: LẦU XANH

### H4-01 · 14:09–14:35 (26s)

- **Nền:** `duong-hoang-hon` → `quan-tro:dem`
- **Nhân vật:** Thúy Kiều(so); Mã Giám Sinh(gian)
- **Đồ vật:** Kiệu; Đèn dầu
- **Hình:** Mở hồi: thẻ tên hồi. Kiều ngồi kiệu rời nhà. Cắt sang quán trọ: bóng Mã Giám Sinh đổ lên vách, đèn phụt tắt.
- **Ghi chú:** Chỉ gợi bằng bóng và ánh đèn, không hiện cảnh cưỡng đoạt.
- **Lời đọc:**

  > Kiều theo Mã Giám Sinh rời nhà. Và ngay đêm đầu tiên, tại nơi hắn trọ, cái lớp áo bảnh bao kia đã rơi xuống.

  > Mã Giám Sinh chẳng phải người đi cưới vợ nào cả. Hắn là kẻ chuyên đi mua con gái nhà lành, đem về cho một lầu xanh ở Lâm Tri. Chủ lầu xanh ấy là Tú Bà. Mà trước khi giao hàng, hắn còn làm một việc đê tiện hơn nữa: chiếm đoạt Kiều ngay trong đêm ở quán trọ.

  > Lời hứa cưới xin đàng hoàng, chưa qua nổi một đêm đã lộ nguyên hình.


### H4-02 · 14:35–14:56 (21s)

- **Nền:** `lau-xanh:ngay`
- **Nhân vật:** Tú Bà(bt)
- **Hình:** Đẩy vào Tú Bà từ xa tới gần.
- **Chữ trên hình:** Thoắt trông nhờn nhợt màu da, / Ăn gì cao lớn đẫy đà làm sao!
- **Lời đọc:**

  > Đến Lâm Tri, Kiều gặp Tú Bà. Cụ Nguyễn Du tả mụ chỉ bằng hai câu, mà câu nào cũng như một nhát cọ:

  > *Thoắt trông nhờn nhợt màu da,*  
  > *Ăn gì cao lớn đẫy đà làm sao!*  

  > Da dẻ nhờn nhợt, người to béo phục phịch. Câu sau còn mang giọng hỏi, như người kể cũng phải giật mình: mụ này ăn cái gì mà to lớn đến thế?


### H4-03 · 14:56–15:13 (17s)

- **Nền:** `lau-xanh:ngay`
- **Nhân vật:** Tú Bà(gian); Thúy Kiều(so→bt)
- **Đồ vật:** Dao của Kiều
- **Hình:** Tú Bà chửi, chỉ tay. Kiều rút dao (bàn tay nổi cầm dao).
- **Ghi chú:** Cắt sang màn đen đúng khoảnh khắc đâm, không hiện máu.
- **Lời đọc:**

  > Đến lúc này Kiều mới biết sự thật. Mình không phải là vợ của ai cả. Mình bị bán vào lầu xanh. Còn Tú Bà, khi biết Mã Giám Sinh đã "ăn" trước món hàng của mình, thì nổi trận lôi đình, chửi bới, đòi đánh Kiều.

  > Kiều không khóc. Nàng rút con dao đã giấu sẵn trong người ra, và tự đâm vào mình.


### H4-04 · 15:13–15:37 (24s)

- **Nền:** `mo-dam-tien:suong-mu` → `song-dem`
- **Nhân vật:** Đạm Tiên(buon); Thúy Kiều(so)
- **Hình:** Cảnh mơ lần hai. Ở câu thơ, hình dòng sông lạ hiện mờ.
- **Ghi chú:** Chữ "Sông Tiền Đường" lưu lại trên màn hình lâu hơn bình thường.
- **Chữ trên hình:** Sông Tiền Đường sẽ hẹn hò về sau.
- **Lời đọc:**

  > Đang lúc mê man giữa sống và chết, Kiều lại mơ thấy Đạm Tiên. Lần này, nàng ca nhi bảo Kiều rằng nợ đoạn trường của nàng chưa trả xong, muốn chết cũng chưa được. Rồi để lại một câu hẹn:

  > *Sông Tiền Đường sẽ hẹn hò về sau.*  

  > Một cái hẹn ở một con sông mà Kiều chưa từng đến. Không ai giải thích nó là gì. Các bạn nhớ giùm tôi câu này, vì nó sẽ quay lại vào lúc không ai ngờ nhất.


### H4-05 · 15:37–15:52 (15s)

- **Nền:** `lau-xanh:ngay`
- **Nhân vật:** Tú Bà(vui); Thúy Kiều(buon)
- **Hình:** Kiều nằm dưỡng thương; Tú Bà ngọt nhạt bên cạnh.
- **Lời đọc:**

  > Kiều được cứu sống. Tú Bà thấy Kiều cứng cỏi như vậy thì sợ mất vốn, lập tức đổi giọng. Mụ ngọt nhạt dỗ dành: thôi con cứ yên tâm dưỡng bệnh, đợi lúc khỏe, ta sẽ tìm cho con một tấm chồng tử tế, gả đi đàng hoàng.

  > Rồi mụ đưa Kiều ra ở tạm trên lầu Ngưng Bích.


### H4-06 · 15:52–16:09 (17s)

- **Nền:** `lau-ngung-bich:chieu`
- **Nhân vật:** Thúy Kiều(buon)
- **Hình:** Toàn cảnh lầu cao, Kiều nhỏ bé bên lan can, núi xa và trăng.
- **Chữ trên hình:** Trước lầu Ngưng Bích khóa xuân, / Vẻ non xa tấm trăng gần ở chung.
- **Lời đọc:**

  > *Trước lầu Ngưng Bích khóa xuân,*  
  > *Vẻ non xa tấm trăng gần ở chung.*  

  > Khóa xuân, tức là khóa cả tuổi xuân lại. Trước mặt chỉ có dãy núi ở xa và vầng trăng ở gần làm bạn.

  > Một mình trên lầu cao, chỉ có trăng làm bạn. Và nhìn trăng, Kiều nhớ ai đầu tiên?


### H4-07 · 16:09–16:24 (15s)

- **Nền:** `lau-ngung-bich:dem-trang` → `vuon-nha-vuong:dem-trang`
- **Nhân vật:** Thúy Kiều(buon); Kim Trọng(vui)
- **Hình:** Kiều nhìn trăng; khung tròn hồi tưởng tông xám đêm thề nguyền.
- **Chữ trên hình:** Tưởng người dưới nguyệt chén đồng, / Tin sương luống những rày trông mai chờ.
- **Lời đọc:**

  > *Tưởng người dưới nguyệt chén đồng,*  
  > *Tin sương luống những rày trông mai chờ.*  

  > Nhớ người đã cùng mình nâng chén thề dưới trăng. Chính là đêm thề nguyền hôm nào. Giờ này chắc chàng vẫn đang ngày ngày trông tin, sớm sớm chờ đợi.


### H4-08 · 16:24–16:36 (12s)

- **Nền:** `lau-ngung-bich:dem-trang` → `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Thúy Kiều(buon); Vương ông(bt); Vương bà(bt)
- **Hình:** Khung tròn hồi tưởng cha mẹ già.
- **Lời đọc:**

  > Rồi Kiều nhớ đến cha mẹ, không biết ai đang quạt cho cha lúc trời nóng, ủ ấm cho mẹ lúc trời lạnh. Và đây là đoạn mà tôi tin là mỗi bạn học sinh Việt Nam đều từng phải phân tích ít nhất một lần:


### H4-09 · 16:36–16:59 (23s)

- **Nền:** `canh-buon-trong`
- **Hình:** Bốn khung nối nhau theo từng cặp câu, mỗi khung gần hơn khung trước: buồm xa → hoa trôi → nội cỏ → sóng quanh chân ghế.
- **Ghi chú:** Đoạn thơ dài nhất truyện, để thơ dẫn hình, không chen nhân vật.
- **Chữ trên hình:** Buồn trông cửa bể chiều hôm, / Thuyền ai thấp thoáng cánh buồm xa xa? / Buồn trông ngọn nước mới sa, / Hoa trôi man mác biết là về đâu? / Buồn trông nội cỏ dàu dàu, / Chân mây mặt đất một màu xanh xanh. / Buồn trông gió cuốn mặt duềnh, / Ầm ầm tiếng sóng kêu quanh ghế ngồi.
- **Lời đọc:**

  > *Buồn trông cửa bể chiều hôm,*  
  > *Thuyền ai thấp thoáng cánh buồm xa xa?*  
  > *Buồn trông ngọn nước mới sa,*  
  > *Hoa trôi man mác biết là về đâu?*  
  > *Buồn trông nội cỏ dàu dàu,*  
  > *Chân mây mặt đất một màu xanh xanh.*  
  > *Buồn trông gió cuốn mặt duềnh,*  
  > *Ầm ầm tiếng sóng kêu quanh ghế ngồi.*  


### H4-10 · 16:59–17:28 (29s)

- **Nền:** `canh-buon-trong` → `lau-ngung-bich:chieu`
- **Nhân vật:** Thúy Kiều(so)
- **Hình:** Lặp lại nhanh bốn khung khi lời kể nhắc từng lần nhìn. Câu cuối: Kiều ngồi, sóng sát chân.
- **Lời đọc:**

  > Hai chữ "Buồn trông" lặp lại bốn lần, như bốn lần Kiều ngẩng lên nhìn ra xa. Nhưng có một điều kỳ lạ: mỗi lần nhìn, cảnh vật lại tiến gần Kiều hơn. Lần thứ nhất là cánh buồm ngoài cửa biển xa tít. Lần thứ hai là cánh hoa trôi trên dòng nước. Lần thứ ba là nội cỏ trải đến chân trời. Và lần cuối, tiếng sóng đã ầm ầm vây quanh ngay chiếc ghế nàng ngồi.

  > Nỗi sợ hãi được kéo lại gần từng chút một, cho đến khi nó vỗ sát vào chân nàng. Viết được như vậy mà không cần một chữ "sợ" nào. Đó là Nguyễn Du.


### H4-11 · 17:28–17:34 (6s)

- **Nền:** `lau-ngung-bich:chieu`
- **Nhân vật:** Sở Khanh(bt)
- **Hình:** Nhìn từ trên lầu xuống: Sở Khanh dạo bước dưới chân lầu.
- **Lời đọc:**

  > Đúng lúc ấy, dưới chân lầu có một chàng trai đi qua. Dáng dấp nho nhã, phong lưu. Hắn tên là Sở Khanh.


### H4-12 · 17:34–17:49 (16s)

- **Nền:** `lau-ngung-bich:dem-trang` → `duong-dem`
- **Nhân vật:** Thúy Kiều(so); Sở Khanh(bt)
- **Con vật:** Ngựa của Sở Khanh
- **Đồ vật:** Lá thư; Đuốc
- **Hình:** Thư được thả xuống. Đêm: Sở Khanh dắt ngựa, hai người chạy vào rừng tre. Ở "biến mất" Sở Khanh mờ đi khỏi khung.
- **Ghi chú:** Đuốc người Tú Bà ở phía xa.
- **Lời đọc:**

  > Kiều gửi thư cầu cứu. Sở Khanh hồi âm, hứa sẽ đưa nàng trốn đi. Đêm hôm ấy, hắn đến thật, dắt theo ngựa, thề thốt đủ điều. Kiều tin. Nàng theo hắn trốn khỏi lầu Ngưng Bích, chạy trong đêm.

  > Chạy được nửa đường thì người của Tú Bà đuổi tới. Còn Sở Khanh? Biến mất không một dấu vết.


### H4-13 · 17:49–18:19 (30s)

- **Nền:** `lau-xanh:ngay` → `do-hoa`
- **Nhân vật:** Tú Bà(gian); Sở Khanh(gian)
- **Hình:** Tú Bà và Sở Khanh đứng cạnh nhau cười.
- **Ghi chú:** Cuối cảnh: trang từ điển "sở khanh (danh từ)".
- **Lời đọc:**

  > Hóa ra, tất cả là một màn kịch do chính Tú Bà dàn dựng. Sở Khanh là người của mụ, chuyên đóng vai chàng hiệp sĩ để dụ những cô gái cứng đầu bỏ trốn. Bắt được tại trận rồi, thì có cớ mà đánh, mà ép.

  > Kiểu lừa này đến bây giờ vẫn y nguyên: tạo niềm tin, giục giã cho thật gấp, để nạn nhân tự mình bước ra, rồi biến mất. Hơn hai trăm năm trước, Sở Khanh đã làm đủ cả bốn bước. Và tên của hắn về sau trở thành một danh từ chung trong tiếng Việt: sở khanh, chỉ những gã chuyên lừa tình rồi bỏ của chạy lấy người.


### H4-14 · 18:19–18:36 (17s)

- **Nền:** `lau-xanh:dem`
- **Nhân vật:** Thúy Kiều(buon)
- **Đồ vật:** Bình rượu; Chén rượu
- **Hình:** Kiều hầu rượu, khách chỉ là những bóng mờ.
- **Lời đọc:**

  > Kiều bị đánh đập tàn nhẫn. Đến nước này, nàng không còn đường lui. Lời hứa gả chồng tử tế của Tú Bà, tất nhiên, cũng chỉ là một miếng mồi.

  > Kiều phải ra tiếp khách. Cô gái từng tự soạn khúc đàn Bạc mệnh giờ sống đúng như khúc đàn ấy. Đêm đêm ca hát, chuốc rượu, cười nói. Rồi khi khách đã về:


### H4-15 · 18:36–19:06 (30s)

- **Nền:** `lau-xanh:dem`
- **Nhân vật:** Thúy Kiều(khoc)
- **Đồ vật:** Đèn dầu
- **Hình:** Kiều ngồi một mình lúc gần sáng, đèn lồng tàn.
- **Chữ trên hình:** Khi tỉnh rượu lúc tàn canh, / Giật mình mình lại thương mình xót xa. // Vui là vui gượng kẻo là, / Ai tri âm đó mặn mà với ai?
- **Lời đọc:**

  > *Khi tỉnh rượu lúc tàn canh,*  
  > *Giật mình mình lại thương mình xót xa.*  

  > Lúc men rượu đã tan, đêm đã gần sáng, nàng giật mình nhìn lại mình, rồi thương cho chính mình đến xót xa. Một câu thơ có ba chữ "mình". Không còn ai thương, nên phải tự mình thương lấy mình.

  > *Vui là vui gượng kẻo là,*  
  > *Ai tri âm đó mặn mà với ai?*  

  > Có vui thì cũng là vui gượng. Giữa chốn đông người ấy, ai là người thật sự hiểu nàng, để nàng mặn mà cho đáng?


### H4-16 · 19:06–19:11 (5s)

- **Nền:** `lau-xanh:dem` → `mo-dam-tien:suong-mu`
- **Nhân vật:** Thúy Kiều(buon); Đạm Tiên(buon)
- **Hình:** Hình Kiều và Đạm Tiên chồng mờ lên nhau.
- **Lời đọc:**

  > Cô gái mười lăm tuổi từng khóc trước nấm mồ Đạm Tiên, giờ đang sống đúng cuộc đời của Đạm Tiên.


### H4-17 · 19:11–19:23 (12s)

- **Nền:** `lau-xanh:dem`
- **Hình:** Điểm lặng: đèn lồng đỏ đung đưa trong gió.
- **Điểm lặng:** ĐIỂM LẶNG 12s · chữ thư pháp: "Vui là vui gượng kẻo là / Ai tri âm đó mặn mà với ai?"

---

## HỒI 5: THÚC SINH VÀ HOẠN THƯ

### H5-01 · 19:23–19:51 (28s)

- **Nền:** `lau-xanh:ngay`
- **Nhân vật:** Thúc Sinh(vui); Thúy Kiều(bt)
- **Hình:** Mở hồi: thẻ tên hồi. Thúc Sinh ngồi đối diện Kiều.
- **Lời đọc:**

  > Giữa chốn lầu xanh, có một người khách khác hẳn những người khác. Tên chàng là Thúc Sinh, con một nhà buôn giàu có, tính tình hào hoa, mềm mỏng. Thúc Sinh say mê Kiều, và lần đầu tiên sau bao nhiêu ngày, có người muốn chuộc nàng ra để lấy làm vợ.

  > Nhưng Kiều không còn là cô gái mười lăm tuổi ngây thơ nữa. Nàng hỏi thẳng: chàng đã có vợ cả. Vợ chàng là con gái nhà quan lớn. Thiếp vào nhà chàng rồi, liệu có bị vùi dập không?

  > Thúc Sinh thề thốt, hứa sẽ che chở cho nàng, mọi chuyện chàng sẽ lo liệu êm đẹp.


### H5-02 · 19:51–20:01 (10s)

- **Nền:** `nha-thuc-kieu:ngay`
- **Nhân vật:** Thúc Sinh(vui); Thúy Kiều(vui); Thúc ông(gian)
- **Hình:** Hai người trong vườn hoa trà; cuối cảnh Thúc ông xuất hiện ở cổng.
- **Lời đọc:**

  > Thúc Sinh chuộc Kiều ra thật. Hai người sống với nhau những ngày êm ấm. Nhưng cha của Thúc Sinh thì không chịu nổi chuyện con trai rước một cô gái lầu xanh về nhà, bèn kiện lên quan.


### H5-03 · 20:01–20:17 (16s)

- **Nền:** `cong-duong:ngay`
- **Nhân vật:** Quan xử án(bt); Thúy Kiều(so); Thúc Sinh(khoc)
- **Đồ vật:** Bút lông; Giấy viết
- **Hình:** Kiều quỳ giữa công đường; Thúc Sinh khóc; Kiều viết thơ (bàn tay nổi cầm bút).
- **Lời đọc:**

  > Quan xử Kiều phải trở lại lầu xanh, nếu không thì phải chịu đòn. Kiều chọn chịu đòn. Thà bị đánh, chứ không quay về chốn cũ. Thúc Sinh khóc lóc thảm thiết. Viên quan động lòng, bắt Kiều làm một bài thơ ngay tại công đường. Đọc xong, thấy tài như vậy, ông xử cho hai người được ở với nhau.


### H5-04 · 20:17–20:38 (21s)

- **Nền:** `nha-thuc-kieu:ngay` → `rung-phong`
- **Nhân vật:** Thúc Sinh(buon); Thúy Kiều(buon)
- **Con vật:** Ngựa của Thúc Sinh
- **Hình:** Kiều khuyên; rồi chia tay ở rừng phong.
- **Chữ trên hình:** Người lên ngựa, kẻ chia bào, / Rừng phong thu đã nhuốm màu quan san.
- **Lời đọc:**

  > Rồi Kiều khuyên Thúc Sinh: chàng hãy về quê, thưa thật mọi chuyện với vợ cả, cho đúng lễ, để sau này khỏi sinh chuyện. Thúc Sinh nghe lời, lên đường.

  > *Người lên ngựa, kẻ chia bào,*  
  > *Rừng phong thu đã nhuốm màu quan san.*  

  > Người lên ngựa ra đi, người ở lại nắm vạt áo chia tay. Rừng phong mùa thu đã nhuốm màu xa cách. Và rồi:


### H5-05 · 20:38–21:00 (22s)

- **Nền:** `do-hoa`
- **Nhân vật:** Thúy Kiều(buon); Thúc Sinh(buon)
- **Đồ vật:** Gối
- **Hình:** Vầng trăng tách làm hai: nửa trái soi chiếc gối lẻ cạnh Kiều, nửa phải soi con đường Thúc Sinh đi.
- **Chữ trên hình:** Vầng trăng ai xẻ làm đôi, / Nửa in gối chiếc nửa soi dặm trường.
- **Lời đọc:**

  > *Vầng trăng ai xẻ làm đôi,*  
  > *Nửa in gối chiếc nửa soi dặm trường.*  

  > Ai đã xẻ vầng trăng ra làm hai nửa? Một nửa in trên chiếc gối lẻ của người ở lại, một nửa soi đường dài cho người ra đi.

  > Một vầng trăng mà hai người chia nhau, mỗi người giữ một nửa. Nếu phải chọn một câu thơ chia tay buồn nhất trong Truyện Kiều, tôi sẽ chọn câu này.


### H5-06 · 21:00–21:19 (19s)

- **Nền:** `dinh-hoan:ngay`
- **Nhân vật:** Hoạn Thư(vui); Thúc Sinh(bt)
- **Đồ vật:** Ấm trà; Chén trà
- **Hình:** Hoạn Thư tươi cười rót trà cho chồng.
- **Lời đọc:**

  > Vợ cả của Thúc Sinh là Hoạn Thư, con gái một vị quan lớn trong triều. Mà Hoạn Thư thì đã biết hết từ trước. Lời đồn đến tai nàng từ lâu, trước cả khi chồng về.

  > Nhưng Hoạn Thư không làm ầm ĩ. Không chửi, không khóc, không hỏi. Nàng chỉ im lặng, tươi cười, đối xử với chồng như chưa từng có chuyện gì. Và chờ.

  > Chờ xem chồng có tự khai không.


### H5-07 · 21:19–21:39 (20s)

- **Nền:** `dinh-hoan:ngay`
- **Nhân vật:** Thúc Sinh(so); Hoạn Thư(gian)
- **Hình:** Thúc Sinh ngập ngừng định nói. Cận Hoạn Thư.
- **Chữ trên hình:** Làm cho trông thấy nhãn tiền, / Cho người thăm ván bán thuyền biết tay.
- **Lời đọc:**

  > Thúc Sinh ở nhà gần một năm. Đã bao lần định nói, rồi lại thôi. Chàng không dám. Mà Hoạn Thư thì đâu cần chàng nói. Trong lòng nàng đã có sẵn kế hoạch:

  > *Làm cho trông thấy nhãn tiền,*  
  > *Cho người thăm ván bán thuyền biết tay.*  

  > Phải cho tận mắt nhìn thấy. Phải cho cái kẻ có mới nới cũ kia biết tay.


### H5-08 · 21:39–21:53 (14s)

- **Nền:** `nha-thuc-kieu:chay`
- **Nhân vật:** Khuyển(gian); Ưng(gian); Thúy Kiều(so)
- **Đồ vật:** Đuốc
- **Hình:** Bóng hai gia nô trong đêm; ngôi nhà bốc cháy. Thúc Sinh chưa có mặt ở đây.
- **Lời đọc:**

  > Thúc Sinh vừa lên đường quay lại với Kiều, chưa kịp về đến nơi, thì một đêm, hai gia nô của Hoạn Thư là Khuyển và Ưng lẻn vào, đánh thuốc mê, bắt cóc Kiều. Chúng còn phóng hỏa đốt nhà, ném vào đó một cái xác vô danh. Khi chàng về đến, ai cũng tưởng Kiều đã chết cháy.


### H5-09 · 21:53–22:11 (19s)

- **Nền:** `dinh-hoan:ngay`
- **Nhân vật:** Thúy Kiều(buon); Thúc Sinh(ngac-nhien)
- **Đồ vật:** Bình rượu; Chén rượu
- **Hình:** Kiều mặc áo hầu, bưng bình rượu (bàn tay nổi). Cận Thúc Sinh sững sờ.
- **Ghi chú:** Chữ nhỏ dưới Kiều: "Hoa nô".
- **Chữ trên hình:** Sinh đà phách lạc hồn xiêu, / Thương ôi! Chẳng phải nàng Kiều ở đây?
- **Lời đọc:**

  > Kiều tỉnh dậy ở nhà mẹ Hoạn Thư, bị đánh đòn, bị đổi tên thành Hoa nô, rồi bị đưa sang làm con hầu cho Hoạn Thư. Rồi một ngày, Thúc Sinh về nhà vợ, và người đứng ra hầu rượu chàng là ai?

  > *Sinh đà phách lạc hồn xiêu,*  
  > *Thương ôi! Chẳng phải nàng Kiều ở đây?*  

  > Hồn vía Thúc Sinh như bay mất. Trời ơi, chẳng phải Kiều đây sao?


### H5-10 · 22:11–22:33 (22s)

- **Nền:** `dinh-hoan:ngay`
- **Nhân vật:** Hoạn Thư(vui); Thúy Kiều(so); Thúc Sinh(buon)
- **Đồ vật:** Đàn của Kiều; Chén rượu
- **Hình:** Hoạn Thư ngồi giữa, hai người kia hai bên.
- **Chữ trên hình:** Bề ngoài thơn thớt nói cười, / Mà trong nham hiểm giết người không dao.
- **Lời đọc:**

  > Chàng không dám nhận. Kiều cũng không dám nhận. Còn Hoạn Thư thì ngồi đó, vẫn tươi cười, bắt Kiều rót rượu, bắt Kiều đánh đàn cho vợ chồng nghe. Kiều nhìn thấu người đàn bà ấy:

  > *Bề ngoài thơn thớt nói cười,*  
  > *Mà trong nham hiểm giết người không dao.*  

  > Ngoài mặt thì ngọt ngào, nói nói cười cười. Bên trong lại hiểm độc đến mức giết người mà không cần đến dao.


### H5-11 · 22:33–22:46 (13s)

- **Nền:** `dinh-hoan:ngay`
- **Nhân vật:** Hoạn Thư(vui); Thúy Kiều(buon); Thúc Sinh(buon)
- **Hình:** Máy lùi chậm, ba người ngồi im.
- **Lời đọc:**

  > Đánh ghen kiểu Hoạn Thư là đánh ghen không cần ra tay. Không cần cào cấu, không cần một lời xúc phạm. Nàng chỉ để chồng và người tình đứng đối diện nhau, mà không ai dám nói một câu nào. Cái đau ấy còn hơn trăm trận đòn.


### H5-12 · 22:46–23:03 (17s)

- **Nền:** `gac-quan-am:dem`
- **Nhân vật:** Thúy Kiều(buon); Thúc Sinh(khoc); Hoạn Thư(gian)
- **Đồ vật:** Kinh; Bút lông; Đồ thờ vàng bạc
- **Hình:** Kiều chép kinh; Thúc Sinh tới; bóng Hoạn Thư sau bình phong. Cuối cảnh Kiều ôm gói đồ đi trong đêm.
- **Lời đọc:**

  > Kiều xin ra gác Quan Âm trong vườn nhà Hoạn Thư, ngày ngày chép kinh. Thúc Sinh lén ra gặp nàng, hai người khóc lóc kể lể. Hoạn Thư đứng sau nghe hết, nhưng vẫn không nói gì. Chính sự im lặng ấy làm Kiều sợ hơn mọi trận đòn. Một đêm, nàng mang theo mấy món đồ thờ bằng vàng bạc trong gác, lặng lẽ trốn đi.


### H5-13 · 23:03–23:17 (14s)

- **Nền:** `dinh-hoan:ngay`
- **Nhân vật:** Thúc Sinh(buon)
- **Hình:** Thúc Sinh ngồi một mình.
- **Lời đọc:**

  > Thúc Sinh đã không giữ được lời hứa che chở cho Kiều. Nhưng tôi muốn các bạn để ý: Thúc Sinh không lừa Kiều như Mã Giám Sinh hay Sở Khanh. Anh ấy thương Kiều thật. Anh chỉ không đủ can đảm. Có những người làm khổ người khác không phải vì ác, mà vì yếu.


### H5-14 · 23:17–23:29 (12s)

- **Nền:** `do-hoa`
- **Hình:** Điểm lặng: vầng trăng xẻ đôi.
- **Điểm lặng:** ĐIỂM LẶNG 12s · chữ thư pháp: "Vầng trăng ai xẻ làm đôi / Nửa in gối chiếc nửa soi dặm trường"

---

## HỒI 6: TỪ HẢI

### H6-01 · 23:29–23:46 (17s)

- **Nền:** `chua-chieu-an:ngay`
- **Nhân vật:** Giác Duyên(bt); Thúy Kiều(bt)
- **Hình:** Mở hồi: thẻ tên hồi. Giác Duyên đón Kiều ở sân chùa.
- **Lời đọc:**

  > Kiều trốn đến chùa Chiêu Ẩn. Sư trụ trì ở đó là một vị ni cô hiền hậu tên là Giác Duyên. Giác Duyên thương tình, cho Kiều ở lại tu hành.

  > Các bạn ghi nhớ cái tên Giác Duyên. Người phụ nữ này chỉ xuất hiện vài lần, nhưng đến cuối truyện, bà sẽ là người làm một việc mà không ai khác làm được.


### H6-02 · 23:46–24:09 (23s)

- **Nền:** `chua-chieu-an:ngay` → `duong-hoang-hon`
- **Nhân vật:** Giác Duyên(so); Bạc Bà(vui); Bạc Hạnh(gian)
- **Đồ vật:** Đồ thờ vàng bạc; Thuyền
- **Hình:** Khách nhận ra đồ thờ. Bạc Bà vồn vã. Bạc Hạnh chở Kiều đi.
- **Lời đọc:**

  > Yên ổn chưa được bao lâu, có khách thập phương đến chùa, nhận ra những món đồ thờ Kiều mang theo là của nhà họ Hoạn. Giác Duyên sợ liên lụy, đành gửi Kiều sang nương nhờ nhà một người đàn bà quen tên là Bạc Bà.

  > Bạc Bà vồn vã, hứa gả Kiều cho cháu mình là Bạc Hạnh, nói là để có người nương tựa. Bạc Hạnh cưới Kiều thật, cũng có lễ có nghi. Rồi chở nàng đến châu Thai, và bán thẳng vào lầu xanh.


### H6-03 · 24:09–24:17 (8s)

- **Nền:** `lau-xanh:dem`
- **Nhân vật:** Thúy Kiều(buon)
- **Hình:** Kiều lại ngồi trong lầu xanh.
- **Ghi chú:** Chữ "Bạc" hiện ở câu "Họ Bạc".
- **Lời đọc:**

  > Họ Bạc. Bạc Bà, Bạc Hạnh. Cái tên đã nói hết rồi.

  > Lần thứ hai, Kiều rơi vào lầu xanh. Lần này, chắc nàng cũng không còn sức để mong chờ ai nữa.


### H6-04 · 24:17–24:44 (27s)

- **Nền:** `lau-xanh:dem`
- **Nhân vật:** Từ Hải(bt)
- **Hình:** Lầu tối; cửa mở, Từ Hải bước vào, ánh sáng tràn theo. Đẩy từ chân lên mặt.
- **Ghi chú:** Đổi nhạc ở "Nhưng không".
- **Chữ trên hình:** Râu hùm, hàm én, mày ngài, / Vai năm tấc rộng, thân mười thước cao. // Đội trời đạp đất ở đời.
- **Lời đọc:**

  > Nhưng không.

  > *Râu hùm, hàm én, mày ngài,*  
  > *Vai năm tấc rộng, thân mười thước cao.*  

  > Râu như râu hổ, cằm vuông như cằm chim én, lông mày rậm như con ngài. Vai rộng năm tấc, người cao mười thước. Từ Hải bước vào câu chuyện, và mọi thứ đổi màu.

  > *Đội trời đạp đất ở đời.*  

  > Một con người đầu đội trời, chân đạp đất, không chịu cúi đầu trước ai. Từ Hải là một tay anh hùng giang hồ, ngang dọc khắp bốn phương.


### H6-05 · 24:44–25:10 (26s)

- **Nền:** `lau-xanh:ngay`
- **Nhân vật:** Từ Hải(vui); Thúy Kiều(vui)
- **Hình:** Hai người ngồi đối diện trò chuyện ngang hàng.
- **Chữ trên hình:** Một lời đã biết đến ta, / Muôn chung nghìn tứ cũng là có nhau.
- **Lời đọc:**

  > Từ Hải nghe danh Kiều mà tìm đến. Hai người trò chuyện. Không như những gã đàn ông trước, Từ Hải không ngắm Kiều như ngắm một món hàng. Chàng hỏi Kiều nghĩ gì, và Kiều nói thẳng. Chỉ sau vài câu, Từ Hải nhận ra người con gái này hiểu mình.

  > *Một lời đã biết đến ta,*  
  > *Muôn chung nghìn tứ cũng là có nhau.*  

  > Chỉ một lời mà đã hiểu được ta, thì bao nhiêu giàu sang phú quý trên đời này, ta cũng cùng nàng chia sẻ.


### H6-06 · 25:10–25:35 (24s)

- **Nền:** `nha-tu-hai:ngay`
- **Nhân vật:** Từ Hải(bt); Thúy Kiều(buon)
- **Hình:** Từ Hải đứng bên cửa nhìn ra xa.
- **Chữ trên hình:** Nửa năm hương lửa đương nồng, / Trượng phu thoắt đã động lòng bốn phương.
- **Lời đọc:**

  > Từ Hải chuộc Kiều ra, cưới làm vợ. Nửa năm sống bên nhau, có lẽ là nửa năm Kiều được tôn trọng nhất trong cả cuộc đời mình. Rồi:

  > *Nửa năm hương lửa đương nồng,*  
  > *Trượng phu thoắt đã động lòng bốn phương.*  

  > Tình vợ chồng đang mặn nồng, thì người trượng phu bỗng nghe lòng mình gọi về bốn phương trời. Từ Hải muốn đi lập nghiệp lớn. Kiều xin đi theo, Từ Hải không cho. Và chàng để lại một lời hứa:


### H6-07 · 25:35–26:01 (27s)

- **Nền:** `nha-tu-hai:ngay` → `do-hoa`
- **Nhân vật:** Từ Hải(vui); Thúy Kiều(buon)
- **Con vật:** Ngựa của Từ Hải
- **Hình:** Từ Hải lên ngựa đi. Phía sau hiện hình ảo: cờ xí, quân lính.
- **Chữ trên hình:** Bao giờ mười vạn tinh binh, / Tiếng chiêng dậy đất, bóng tinh rợp đường. / Làm cho rõ mặt phi thường, / Bấy giờ ta sẽ rước nàng nghi gia.
- **Lời đọc:**

  > *Bao giờ mười vạn tinh binh,*  
  > *Tiếng chiêng dậy đất, bóng tinh rợp đường.*  
  > *Làm cho rõ mặt phi thường,*  
  > *Bấy giờ ta sẽ rước nàng nghi gia.*  

  > Đến khi nào có mười vạn quân tinh nhuệ, tiếng chiêng trống rung chuyển mặt đất, cờ xí rợp cả đường đi. Khi đã làm cho thiên hạ thấy rõ mặt một người phi thường, lúc ấy ta sẽ về rước nàng một cách đường hoàng.

  > Và chàng hẹn một cái hạn: chậm lắm là một năm.


### H6-08 · 26:01–26:11 (9s)

- **Nền:** `nha-tu-hai:ngay`
- **Nhân vật:** Thúy Kiều(bt)
- **Hình:** Kiều ngồi đợi, bóng nắng chạy qua sàn để chỉ thời gian trôi.
- **Ghi chú:** Giọng kể vui hơn.
- **Lời đọc:**

  > Tôi đọc đoạn này mà phì cười. Một người đàn ông hứa với vợ một năm sau sẽ có mười vạn quân. Nghe chẳng khác gì mấy lời hứa đầu năm, hứa cho vui rồi để đó.


### H6-09 · 26:11–26:34 (23s)

- **Nền:** `doanh-trai:ngay`
- **Nhân vật:** Từ Hải(vui); Thúy Kiều(ngac-nhien→vui)
- **Con vật:** Ngựa của Từ Hải
- **Đồ vật:** Chiêng trống
- **Hình:** Quân lính hàng lối, cờ rợp trời, Từ Hải về rước Kiều.
- **Lời đọc:**

  > Nhưng không. Đúng hẹn, Từ Hải trở về. Chiêng trống dậy đất, cờ xí rợp trời, quân lính hàng hàng lớp lớp. Từ Hải đã chiếm được cả một vùng đất rộng lớn, và chàng rước Kiều về đúng như đã hứa.

  > Các bạn có thấy không, sau bao nhiêu kẻ hứa hươu hứa vượn, đây là lần đầu tiên Kiều gặp một người nói một lời và làm đúng một lời. Hứa một năm, về đúng một năm. Chỉ riêng điều đó đã đủ biến Từ Hải thành huyền thoại.


### H6-10 · 26:34–26:59 (25s)

- **Nền:** `truong-bao-an:ngay`
- **Nhân vật:** Thúy Kiều(bt); Thúc Sinh(ngac-nhien); Giác Duyên(vui); Mã Giám Sinh(so); Tú Bà(so); Sở Khanh(so); Bạc Bà(so); Bạc Hạnh(so); Khuyển(so); Ưng(so)
- **Đồ vật:** Gấm vóc, vàng bạc (quà đền ơn)
- **Hình:** Kiều ngồi ghế cao. Người có ơn bước vào trước, rồi kẻ có tội bị dẫn vào quỳ thành hàng.
- **Ghi chú:** Không hiện hình phạt.
- **Lời đọc:**

  > Có quyền lực trong tay, Kiều làm một việc mà người đọc chờ đợi suốt bao nhiêu trang: mở phiên tòa báo ân báo oán.

  > Người có ơn được đền đáp. Thúc Sinh được mời đến, được tặng gấm vóc, vàng bạc. Sư Giác Duyên cũng được đền ơn cưu mang.

  > Còn kẻ có tội thì bị lôi ra từng người một: Mã Giám Sinh, Tú Bà, Sở Khanh, Bạc Bà, Bạc Hạnh, cả hai tên gia nô Khuyển và Ưng. Tất cả đều bị xử tội đích đáng, có người bị xử rất nặng tay.


### H6-11 · 26:59–27:14 (16s)

- **Nền:** `truong-bao-an:ngay`
- **Nhân vật:** Thúy Kiều(bt); Hoạn Thư(so)
- **Hình:** Lùi lại lúc mở đầu phần báo oán: Hoạn Thư bị dẫn vào đầu tiên, trước cả hàng người kia.
- **Lời đọc:**

  > Các bạn để ý: Kiều báo ân trước rồi mới báo oán. Người có ơn được gọi tên trước, kẻ có tội gọi sau. Ngay cả lúc trả thù, nàng vẫn đặt chữ ơn lên trước.

  > Nhưng người bị gọi tên đầu tiên, trước tất cả những kẻ ấy, là Hoạn Thư.

  > Kiều nhìn người đàn bà từng hành hạ mình, nói một câu vừa mỉa mai vừa thán phục:


### H6-12 · 27:14–28:04 (50s)

- **Nền:** `truong-bao-an:ngay`
- **Nhân vật:** Thúy Kiều(bt); Hoạn Thư(buon)
- **Hình:** Cắt qua lại giữa Kiều và Hoạn Thư khi hai người đối đáp.
- **Chữ trên hình:** Đàn bà dễ có mấy tay, / Đời xưa mấy mặt, đời này mấy gan! // Rằng: Tôi chút dạ đàn bà, / Ghen tuông thì cũng người ta thường tình. / Nghĩ cho khi gác viết kinh, / Với khi khỏi cửa dứt tình chẳng theo. // Lòng riêng riêng những kính yêu, / Chồng chung chưa dễ ai chiều cho ai.
- **Lời đọc:**

  > *Đàn bà dễ có mấy tay,*  
  > *Đời xưa mấy mặt, đời này mấy gan!*  

  > Đàn bà mà được như cô thì hiếm lắm. Xưa nay mấy ai có cái bản lĩnh, cái gan như cô!

  > Hoạn Thư biết mình khó thoát. Nhưng nàng không van xin. Nàng cãi.

  > *Rằng: Tôi chút dạ đàn bà,*  
  > *Ghen tuông thì cũng người ta thường tình.*  
  > *Nghĩ cho khi gác viết kinh,*  
  > *Với khi khỏi cửa dứt tình chẳng theo.*  

  > Tôi cũng chỉ là đàn bà, lòng dạ đàn bà. Ghen tuông là chuyện thường tình của con người. Hãy nghĩ đến lúc tôi cho cô ra gác chép kinh, và cả lúc cô bỏ trốn, tôi cũng dứt tình mà không đuổi theo.

  > *Lòng riêng riêng những kính yêu,*  
  > *Chồng chung chưa dễ ai chiều cho ai.*  

  > Trong lòng tôi vẫn kính yêu cô. Nhưng chồng chung, thì có ai dễ dàng nhường nhịn ai.


### H6-13 · 28:04–28:17 (13s)

- **Nền:** `truong-bao-an:ngay`
- **Nhân vật:** Thúy Kiều(bt); Hoạn Thư(ngac-nhien)
- **Hình:** Kiều phẩy tay (bàn tay nổi); Hoạn Thư ngẩng lên.
- **Chữ trên hình:** Tha ra thì cũng may đời, / Làm ra thì cũng ra người nhỏ nhen.
- **Lời đọc:**

  > Và Kiều tha cho Hoạn Thư.

  > *Tha ra thì cũng may đời,*  
  > *Làm ra thì cũng ra người nhỏ nhen.*  

  > Tha thì cũng là một điều phúc. Còn nếu trừng phạt, thì mình lại thành người nhỏ nhen.


### H6-14 · 28:17–28:31 (15s)

- **Nền:** `truong-bao-an:ngay`
- **Nhân vật:** Hoạn Thư(bt)
- **Hình:** Hoạn Thư quay đi khỏi sảnh.
- **Lời đọc:**

  > Đây là một trong những đoạn bị tranh cãi nhiều nhất cả truyện. Rất nhiều người hỏi: tại sao lại tha? Kẻ hành hạ Kiều tàn độc nhất, sao lại được về nhà bình an?

  > Theo nguyên tác, Kiều tha vì Hoạn Thư đã biết nhận lỗi, và vì tha thứ thì mới ra người cao thượng.


### H6-15 · 28:31–29:11 (40s)

- **Nền:** `do-hoa`
- **Nhân vật:** Thúc Sinh(so); Hoạn Thư(buon); Thúy Kiều(buon); Mã Giám Sinh(gian); Tú Bà(gian); Sở Khanh(gian); Bạc Hạnh(gian)
- **Đồ vật:** Đồng tiền
- **Hình:** Ba người Thúc Sinh, Hoạn Thư, Kiều đứng thành hình tam giác. Sau đó tách thành hai nhóm: Hoạn Thư một bên, bốn kẻ buôn người một bên với đồng tiền.
- **Lời đọc:**

  > Nhưng tôi có một góc nhìn khác. Các bạn nghe lại câu của Hoạn Thư: chồng chung chưa dễ ai chiều cho ai. Trong chuyện này, Hoạn Thư cũng là một người vợ bị chồng giấu giếm. Người không dám nói thật, để cả hai người đàn bà cùng khổ, là Thúc Sinh. Kiều hiểu điều đó hơn ai hết, vì chính Kiều từng khuyên Thúc Sinh về thưa thật với vợ.

  > Còn những kẻ Kiều không tha, như Mã Giám Sinh, Tú Bà, Sở Khanh, Bạc Hạnh, đều hại nàng vì tiền, đem nàng ra mua bán như một món hàng. Hoạn Thư hành hạ Kiều vì ghen. Ghen thì độc ác thật, nhưng vẫn là chuyện của con người. Còn đem người ra mua bán thì không.

  > Theo tôi, Kiều tha Hoạn Thư không phải vì yếu lòng. Mà vì nàng phân biệt được một người đàn bà ghen với một kẻ buôn người.


### H6-16 · 29:11–29:23 (12s)

- **Nền:** `truong-bao-an:ngay`
- **Hình:** Điểm lặng: chiếc ghế cao trống.
- **Điểm lặng:** ĐIỂM LẶNG 12s · chữ thư pháp: "Tha ra thì cũng may đời / Làm ra thì cũng ra người nhỏ nhen"

---

## HỒI 7: TỪ HẢI CHẾT ĐỨNG

### H7-01 · 29:23–29:47 (24s)

- **Nền:** `doanh-trai:ngay`
- **Nhân vật:** Hồ Tôn Hiến(gian); Sứ giả(vui)
- **Đồ vật:** Lễ vật: rương vàng bạc, gấm vóc
- **Hình:** Mở hồi: thẻ tên hồi. Hồ Tôn Hiến trong trướng quan; sứ giả mang lễ vật tới doanh trại.
- **Lời đọc:**

  > Từ Hải xưng hùng một cõi. Mấy năm liền, quân triều đình đánh không nổi. Triều đình bèn cử một viên quan lớn là Hồ Tôn Hiến đi dẹp loạn.

  > Hồ Tôn Hiến biết đánh thì khó thắng, nên chọn cách khác: dụ hàng. Hắn sai sứ giả mang vàng bạc, gấm vóc đến doanh trại Từ Hải, kèm theo những lời hứa rất hậu: chỉ cần quy thuận, Từ Hải sẽ được tha tội, được phong quan tước, được vinh hiển một đời. Riêng phần Kiều, hắn cũng gửi lễ vật hậu hĩnh.


### H7-02 · 29:47–30:04 (17s)

- **Nền:** `doanh-trai:ngay`
- **Nhân vật:** Từ Hải(bt)
- **Hình:** Từ Hải khoát tay từ chối.
- **Chữ trên hình:** Bó thân về với triều đình, / Hàng thần lơ láo phận mình ra đâu?
- **Lời đọc:**

  > Từ Hải ban đầu không muốn. Chàng nói một câu rất đúng tính cách của mình:

  > *Bó thân về với triều đình,*  
  > *Hàng thần lơ láo phận mình ra đâu?*  

  > Bó tay về đầu hàng triều đình, làm một viên quan hàng lơ ngơ láo ngáo, thì thân phận mình rồi sẽ ra cái gì?


### H7-03 · 30:04–30:24 (20s)

- **Nền:** `doanh-trai:ngay` → `gian-chinh-nha-vuong:ngay`
- **Nhân vật:** Thúy Kiều(buon); Từ Hải(buon)
- **Hình:** Kiều khuyên; khung tròn hồi tưởng cha mẹ. Từ Hải cúi đầu gật.
- **Lời đọc:**

  > Nhưng Kiều thì nghĩ khác. Sau bao nhiêu năm trôi dạt, nàng khao khát được trở về quê, được gặp lại cha mẹ. Nàng muốn chồng mình có một danh phận đàng hoàng, muốn mình được đứng thẳng giữa thiên hạ, không còn là vợ của một kẻ bị gọi là giặc. Lễ vật thì hậu, lời lẽ thì ngọt. Và Kiều khuyên chồng ra hàng.

  > Từ Hải, người chưa từng cúi đầu trước ai, nghe lời Kiều.


### H7-04 · 30:24–30:34 (10s)

- **Nền:** `chien-truong`
- **Nhân vật:** Từ Hải(bt)
- **Đồ vật:** Giáp; Binh khí; Mũi tên
- **Hình:** Từ Hải bỏ giáp bước ra; quân phục kích hiện bốn phía.
- **Ghi chú:** Mũi tên vẽ dạng nét, không hiện máu.
- **Lời đọc:**

  > Ngày Từ Hải ra hàng, chàng bỏ giáp, bỏ binh khí, đến gặp Hồ Tôn Hiến. Và quân phục kích ập ra bốn phía. Từ Hải bị vây giữa trận, trúng tên đầy mình. Nhưng chàng không ngã.


### H7-05 · 30:34–30:51 (18s)

- **Nền:** `chien-truong`
- **Nhân vật:** Từ Hải(bt); Thúy Kiều(khoc)
- **Đồ vật:** Mũi tên
- **Hình:** Bóng Từ Hải đứng sừng sững giữa khói. Kiều chạy đến ôm, bóng đổ xuống.
- **Ghi chú:** Nhạc tắt ở "Lúc ấy, Từ Hải mới đổ xuống."
- **Chữ trên hình:** Trơ như đá, vững như đồng, / Ai lay chẳng chuyển, ai rung chẳng rời.
- **Lời đọc:**

  > *Trơ như đá, vững như đồng,*  
  > *Ai lay chẳng chuyển, ai rung chẳng rời.*  

  > Chết rồi mà thân vẫn đứng sừng sững, trơ như đá, vững như đồng. Ai lay cũng không chuyển, ai rung cũng không rời.

  > Cho đến khi Kiều chạy đến, ôm lấy xác chồng mà khóc. Lúc ấy, Từ Hải mới đổ xuống.


### H7-06 · 30:51–31:14 (22s)

- **Nền:** `do-hoa`
- **Nhân vật:** Mã Giám Sinh(gian); Tú Bà(gian); Sở Khanh(gian)
- **Đồ vật:** Ấn triều đình
- **Hình:** Ba lời hứa của ba kẻ lừa xếp chồng nhỏ; chiếc ấn triều đình lớn đè lên trên.
- **Lời đọc:**

  > Lời hứa của triều đình, hóa ra cũng chỉ là một cái bẫy.

  > Các bạn nghĩ mà xem. Mã Giám Sinh là một gã buôn người. Tú Bà là chủ lầu xanh. Sở Khanh là kẻ lừa tình. Lời hứa của họ, ai tinh ý một chút cũng có thể nghi ngờ. Nhưng lời hứa lần này đến từ triều đình, có ấn quan, có lễ vật, có danh nghĩa nhà vua. Lời hứa đến từ nơi đáng tin nhất, lại là lời hứa chết người nhất.


### H7-07 · 31:14–31:29 (15s)

- **Nền:** `tiec-ho-ton-hien:dem`
- **Nhân vật:** Hồ Tôn Hiến(vui); Thúy Kiều(khoc)
- **Đồ vật:** Đàn của Kiều; Chén rượu
- **Hình:** Hồ Tôn Hiến say; Kiều đánh đàn (bàn tay nổi trên dây).
- **Lời đọc:**

  > Mà chuyện đâu đã hết. Đêm đó, Hồ Tôn Hiến mở tiệc mừng công, bắt Kiều hầu rượu, bắt Kiều đánh đàn. Tiếng đàn của Kiều đêm ấy, nguyên tác tả là như rỉ máu ra từ năm đầu ngón tay. Hôm sau, tỉnh rượu, Hồ Tôn Hiến đem Kiều gả cho một viên thổ quan ở địa phương.


### H7-08 · 31:29–32:10 (41s)

- **Nền:** `tiec-ho-ton-hien:dem`
- **Nhân vật:** Thúy Kiều(buon); Hồ Tôn Hiến(gian); Từ Hải(bt)
- **Hình:** Cận Kiều; Hồ Tôn Hiến mờ phía sau. Câu cuối: bóng Từ Hải mờ.
- **Lời đọc:**

  > Có rất nhiều bạn cho rằng Từ Hải chết vì nghe lời đàn bà. Nguyên tác cũng để chính Kiều nhận hết lỗi về mình.

  > Nhưng tôi muốn nhìn lại một chút. Hồ Tôn Hiến không lừa Từ Hải. Hắn lừa Kiều, người đã bị lừa nhiều nhất trong truyện này. Và hắn lừa nàng bằng đúng thứ nàng khao khát nhất: được về nhà, được làm một người đàng hoàng.

  > Một người đã bị lừa bao nhiêu lần như thế, vẫn còn dám tin thêm một lần nữa. Tôi không nghĩ đó là sự ngây thơ. Tôi nghĩ đó là hy vọng. Và cái ác của Hồ Tôn Hiến là đã đem hy vọng của một người ra làm vũ khí.

  > Còn có một điều trớ trêu hơn. Từ Hải là người duy nhất từ đầu truyện đến giờ đã giữ trọn lời hứa với Kiều. Và chàng chết, vì Kiều tin vào lời hứa của một người khác.


### H7-09 · 32:10–32:25 (15s)

- **Nền:** `thuyen-song:dem`
- **Nhân vật:** Thúy Kiều(ngac-nhien); Lái đò(bt)
- **Hình:** Lái đò đáp tên sông; Kiều sững lại.
- **Ghi chú:** Chữ "Sông Tiền Đường" như ở hồi 4.
- **Lời đọc:**

  > Con thuyền chở Kiều đi ngang một con sông lớn. Kiều hỏi tên sông. Người lái đò đáp: đây là sông Tiền Đường.

  > Kiều chợt nhớ đến giấc mơ năm nào ở nhà Tú Bà. Sông Tiền Đường sẽ hẹn hò về sau. Thì ra là ở đây. Thì ra cái hẹn năm xưa là hẹn ở chỗ này.


### H7-10 · 32:25–33:06 (41s)

- **Nền:** `thuyen-song:dem`
- **Nhân vật:** Thúy Kiều(khoc)
- **Đồ vật:** Đèn dầu; Bút lông; Giấy viết; Rèm tre
- **Hình:** Kiều thắp đèn viết thơ (bàn tay nổi), vén rèm nhìn ra sông.
- **Chữ trên hình:** Rằng: Từ công hậu đãi ta, / Chút vì việc nước mà ra phụ lòng. / Giết chồng mà lại lấy chồng, / Mặt nào còn đứng ở trong cõi đời? // Thôi thì một thác cho rồi, / Tấm lòng phó mặc trên trời dưới sông.
- **Lời đọc:**

  > Nàng thắp đèn, viết một bài thơ tuyệt mệnh, rồi vén rèm nhìn ra dòng sông mênh mông. Nàng nghĩ đến Từ Hải, và tự kết tội mình:

  > *Rằng: Từ công hậu đãi ta,*  
  > *Chút vì việc nước mà ra phụ lòng.*  
  > *Giết chồng mà lại lấy chồng,*  
  > *Mặt nào còn đứng ở trong cõi đời?*  

  > Từ Hải đối đãi với ta hết lòng, vậy mà chỉ vì việc nước, ta đã phụ lòng chàng. Gây ra cái chết của chồng, giờ lại đi lấy chồng khác. Còn mặt mũi nào mà đứng giữa cõi đời này nữa?

  > *Thôi thì một thác cho rồi,*  
  > *Tấm lòng phó mặc trên trời dưới sông.*  

  > Thôi thì chết quách cho xong. Tấm lòng này, phó mặc cho trời cao và dòng sông.


### H7-11 · 33:06–33:23 (17s)

- **Nền:** `song-dem`
- **Đồ vật:** Rèm tre
- **Hình:** Không hiện cú gieo mình: chỉ mặt sông gợn sóng, tấm rèm bay. Rồi điểm lặng trên mặt sông đêm.
- **Điểm lặng:** ĐIỂM LẶNG 15s · chữ thư pháp: "Thôi thì một thác cho rồi / Tấm lòng phó mặc trên trời dưới sông" · hình mặt sông đêm
- **Lời đọc:**

  > Và Kiều gieo mình xuống dòng Tiền Đường.


---

## HỒI 8: NGƯỜI ĐỢI BÊN SÔNG

### H8-01 · 33:23–33:35 (13s)

- **Nền:** `chua-chieu-an:ngay`
- **Nhân vật:** Giác Duyên(buon)
- **Hình:** Mở hồi: thẻ tên hồi. Hiệu ứng tua ngược ngắn, về sân chùa.
- **Lời đọc:**

  > Bây giờ, tôi xin tua ngược lại một chút.

  > Các bạn còn nhớ sư Giác Duyên chứ? Người đã cưu mang Kiều ở chùa Chiêu Ẩn, rồi vì sợ liên lụy mà gửi nàng sang nhà Bạc Bà. Sau buổi báo ân, bà từ biệt Kiều, nhưng vẫn day dứt mãi về số phận của nàng.


### H8-02 · 33:35–34:11 (35s)

- **Nền:** `duong-van-du`
- **Nhân vật:** Giác Duyên(bt); Tam Hợp(bt)
- **Hình:** Hai người gặp nhau trên đường núi.
- **Chữ trên hình:** Có trời mà cũng tại ta, / Tu là cõi phúc, tình là dây oan.
- **Lời đọc:**

  > Trên đường vân du, Giác Duyên gặp một đạo cô tên là Tam Hợp, người có tài đoán biết chuyện trước sau. Giác Duyên hỏi về số phận của Kiều. Tam Hợp kể vanh vách cuộc đời Kiều: hết nạn này đến nạn khác, hai lần vào lầu xanh, hai lần làm thân tôi tớ. Rồi bà giải thích vì sao lại khổ đến thế:

  > *Có trời mà cũng tại ta,*  
  > *Tu là cõi phúc, tình là dây oan.*  

  > Số phận có phần do trời, nhưng cũng có phần do chính mình. Tu hành là cõi phúc, còn chữ tình là sợi dây oan trái trói buộc con người.

  > Nhưng Tam Hợp nói tiếp: Kiều tuy khổ, mà cái tâm của nàng thì trời đất đều thấy.


### H8-03 · 34:11–34:32 (21s)

- **Nền:** `duong-van-du` → `song-dem`
- **Nhân vật:** Tam Hợp(bt); Giác Duyên(ngac-nhien)
- **Hình:** Cận Tam Hợp dặn; hình sông Tiền Đường hiện mờ.
- **Chữ trên hình:** Lấy tình thâm trả nghĩa thâm, / Bán mình đã động hiếu tâm đến trời.
- **Lời đọc:**

  > *Lấy tình thâm trả nghĩa thâm,*  
  > *Bán mình đã động hiếu tâm đến trời.*  

  > Lấy tình sâu đáp nghĩa nặng. Việc bán mình chuộc cha đã làm tấm lòng hiếu thảo của nàng động đến trời xanh.

  > Rồi Tam Hợp dặn: đến ngày ấy, tháng ấy, Kiều sẽ gieo mình xuống sông Tiền Đường. Nếu Giác Duyên muốn trả cái duyên dang dở năm xưa, thì hãy đến đó mà đợi.


### H8-04 · 34:32–34:48 (16s)

- **Nền:** `am-tranh:ngay`
- **Nhân vật:** Giác Duyên(bt); Ngư phủ(bt)
- **Đồ vật:** Lưới đánh cá; Thuyền chài
- **Hình:** Giác Duyên đứng trước am tranh; hai ngư phủ giăng lưới.
- **Ghi chú:** Bóng nắng chạy qua nhiều ngày.
- **Lời đọc:**

  > Giác Duyên tin. Bà xuống tận bờ sông Tiền Đường, dựng một mái am tranh nhỏ, thuê hai người đánh cá ngày ngày giăng lưới trên sông. Và bà đợi.

  > Không ai bắt bà phải làm vậy. Kiều không phải người thân của bà. Kiều cũng không biết bà đang đợi. Bà đợi một người mà có khi cả đời cũng không gặp lại.


### H8-05 · 34:48–35:01 (13s)

- **Nền:** `song-dem` → `mo-dam-tien:suong-mu`
- **Nhân vật:** Thúy Kiều(bt); Đạm Tiên(vui)
- **Đồ vật:** Lưới đánh cá
- **Hình:** Tấm lưới kéo lên. Cảnh mơ lần ba: Đạm Tiên lần này tươi.
- **Lời đọc:**

  > Và ngày Kiều gieo mình xuống sông, tấm lưới của Giác Duyên đã đợi sẵn ở đó.

  > Kiều được vớt lên, mê man bất tỉnh. Trong cơn mê, nàng lại thấy Đạm Tiên. Lần thứ ba, cũng là lần cuối cùng. Nhưng lần này, Đạm Tiên không mang tin dữ.


### H8-06 · 35:01–35:19 (18s)

- **Nền:** `so-doan-truong`
- **Hình:** Cái tên Vương Thúy Kiều mờ dần khỏi trang, rồi cuốn sổ khép lại.
- **Chữ trên hình:** Đoạn trường sổ rút tên ra.
- **Lời đọc:**

  > *Đoạn trường sổ rút tên ra.*  

  > Tên của Kiều đã được rút ra khỏi sổ đoạn trường. Nợ đã trả xong. Mười lăm năm đã đủ.

  > Cuốn sổ đoạn trường mà Đạm Tiên nhắc đến từ hồi hai, giờ đã khép lại. Và cái hẹn ở sông Tiền Đường, hóa ra không phải hẹn để chết. Mà là hẹn để được sống lại.


### H8-07 · 35:19–35:48 (29s)

- **Nền:** `am-tranh:binh-minh`
- **Nhân vật:** Thúy Kiều(bt); Giác Duyên(vui)
- **Đồ vật:** Mõ; Kinh
- **Hình:** Hai người ngồi tụng kinh trước am; sông yên.
- **Lời đọc:**

  > Kiều tỉnh lại trong mái am bên sông. Từ đó, nàng ở lại với Giác Duyên, sớm hôm kinh kệ, sống những ngày lặng lẽ.

  > Tôi rất thích đoạn này, dù nó ngắn và ít ai nhắc đến. Vì nếu các bạn để ý, đây là lần đầu tiên sau mười lăm năm, không còn ai muốn lấy gì từ Kiều. Không ai muốn mua nàng, không ai muốn chiếm đoạt nàng, không ai muốn lợi dụng nàng. Chỉ có một bà sư già, một mái am tranh, và tiếng sông chảy.

  > Sau bao nhiêu người hứa hẹn với Kiều, người cứu nàng lại là một người chưa từng hứa với nàng điều gì.


### H8-08 · 35:48–36:00 (12s)

- **Nền:** `am-tranh:binh-minh`
- **Hình:** Điểm lặng: am tranh bên sông lúc bình minh.
- **Điểm lặng:** ĐIỂM LẶNG 12s · chữ thư pháp: "Đoạn trường sổ rút tên ra" · hình am tranh bên sông lúc bình minh

---

## HỒI 9: NGƯỜI TRỞ VỀ

### H9-01 · 36:00–36:14 (14s)

- **Nền:** `duong-hoang-hon`
- **Nhân vật:** Kim Trọng(vui)
- **Con vật:** Ngựa trắng của Kim Trọng
- **Hình:** Mở hồi: thẻ tên hồi. Tua ngược dài hơn. Kim cưỡi ngựa về.
- **Lời đọc:**

  > Giờ, tôi xin tua lại thêm một lần nữa. Lần này, tua lại mười lăm năm.

  > Hồi ấy, Kim Trọng đi chịu tang chú ở Liêu Dương. Hết tang, chàng vội vã trở về, lòng nôn nao chỉ mong gặp lại người đã thề nguyền dưới trăng. Chàng chạy thẳng đến khu vườn cũ.


### H9-02 · 36:14–36:48 (34s)

- **Nền:** `vuon-nha-vuong:hoang-tan`
- **Nhân vật:** Kim Trọng(buon)
- **Hình:** Kim đứng giữa vườn hoang; cây đào vẫn nở.
- **Chữ trên hình:** Đầy vườn cỏ mọc lau thưa, / Song trăng quạnh quẽ, vách mưa rã rời. / Trước sau nào thấy bóng người, / Hoa đào năm ngoái còn cười gió đông.
- **Lời đọc:**

  > *Đầy vườn cỏ mọc lau thưa,*  
  > *Song trăng quạnh quẽ, vách mưa rã rời.*  
  > *Trước sau nào thấy bóng người,*  
  > *Hoa đào năm ngoái còn cười gió đông.*  

  > Cỏ dại mọc đầy vườn, lau sậy lơ thơ. Khung cửa sổ ngày xưa ngắm trăng giờ vắng tanh, bức vách dầm mưa đã rã rời. Đi trước đi sau không thấy bóng người. Chỉ có cây hoa đào năm ngoái vẫn đứng đó, vẫn cười với gió xuân.

  > Câu cuối này, cụ Nguyễn Du mượn ý thơ của Thôi Hộ, một nhà thơ đời Đường: người xưa giờ không biết đã đi đâu, chỉ còn hoa đào vẫn cười trong gió đông như cũ. Gió đông ở đây là gió xuân, không phải gió mùa đông.


### H9-03 · 36:48–36:58 (10s)

- **Nền:** `vuon-nha-vuong:hoang-tan`
- **Hình:** Điểm lặng: cây đào trong gió.
- **Điểm lặng:** ĐIỂM LẶNG 10s · chữ thư pháp: "Trước sau nào thấy bóng người / Hoa đào năm ngoái còn cười gió đông"

### H9-04 · 36:58–37:19 (21s)

- **Nền:** `nha-tranh-vuong:ngay`
- **Nhân vật:** Kim Trọng(khoc); Vương ông(buon); Vương bà(buon)
- **Hình:** Kim nghe kể rồi ngã xuống.
- **Lời đọc:**

  > Kim Trọng dò hỏi khắp nơi, cuối cùng tìm được nhà họ Vương, giờ đã dọn về một căn nhà tồi tàn. Nghe kể lại mọi chuyện, Kim đau đớn đến mức ngã lăn ra, khóc đến ngất đi.

  > Vương ông thuật lại lời dặn của Kiều: xin Kim Trọng nhận Thúy Vân thay chị. Kim không muốn. Nhưng đó là tâm nguyện của Kiều, và Vân cũng đã nhận lời với chị từ đêm hôm ấy. Thế là Kim Trọng cưới Thúy Vân.


### H9-05 · 37:19–37:35 (16s)

- **Nền:** `nha-tranh-vuong:ngay` → `phong-khue:dem`
- **Nhân vật:** Thúy Vân(buon); Kim Trọng(buon)
- **Hình:** Vân đứng bên Kim. Khung tròn hồi tưởng: đêm Kiều quỳ trước Vân.
- **Lời đọc:**

  > Thúy Vân giữ lời. Một lời hứa được nói ra trong nước mắt, giữa đêm khuya, khi người chị quỳ lạy trước mặt mình. Vân không nói nhiều. Nhưng người con gái được tả là "hoa cười ngọc thốt đoan trang" ấy, đã sống trọn một đời để giữ lời hứa thay cho chị.


### H9-06 · 37:35–37:49 (14s)

- **Nền:** `thu-phong-nguyen-du:dem`
- **Nhân vật:** Kim Trọng(buon); Vương Quan(vui)
- **Đồ vật:** Nén hương; Đèn dầu
- **Hình:** Kim thắp hương bên đèn. Rồi Kim và Vương Quan mặc áo quan.
- **Ghi chú:** Dùng lại nền thư phòng, đổi đồ bày.
- **Lời đọc:**

  > Có vợ hiền rồi, nhưng Kim Trọng chưa bao giờ thôi nhớ Kiều. Đêm đêm chàng vẫn thắp hương, vẫn dò la tin tức. Sau đó, Kim Trọng và Vương Quan cùng đi thi, cùng đỗ đạt, cùng ra làm quan. Có chức quyền trong tay, Kim càng ra sức tìm kiếm khắp nơi.


### H9-07 · 37:49–38:00 (11s)

- **Nền:** `do-hoa`
- **Đồ vật:** Bản đồ (đồ hoạ)
- **Hình:** Bản đồ giấy cũ, từng chấm hiện theo lời: Lâm Tri → nhà họ Thúc → doanh trại Từ Hải → sông Tiền Đường.
- **Lời đọc:**

  > Tin tức đến chậm và đứt quãng. Kiều từng ở Lâm Tri. Kiều từng lấy một người họ Thúc. Kiều từng là vợ của Từ Hải. Rồi cuối cùng, một tin như sét đánh: Kiều đã gieo mình tự vẫn ở sông Tiền Đường.


### H9-08 · 38:00–38:08 (7s)

- **Nền:** `bo-song-dan-te:ngay`
- **Nhân vật:** Vương ông(khoc); Vương bà(khoc); Thúy Vân(khoc); Vương Quan(khoc); Kim Trọng(khoc)
- **Hình:** Cả nhà khóc trước đàn tế.
- **Lời đọc:**

  > Cả nhà khăn gói đến bên bờ sông, lập một đàn tế giải oan cho người đã khuất. Họ khóc, họ khấn, họ gọi tên Kiều giữa dòng nước.


### H9-09 · 38:08–38:22 (14s)

- **Nền:** `bo-song-dan-te:ngay`
- **Nhân vật:** Giác Duyên(bt); Kim Trọng(ngac-nhien); Vương ông(ngac-nhien)
- **Đồ vật:** Bài vị
- **Hình:** Bà sư đi ngang, dừng trước bài vị. Câu "vẫn còn sống" cắt cận cả nhà sững sờ.
- **Ghi chú:** Không điểm lặng, chuyển thẳng sang hồi 10.
- **Lời đọc:**

  > Đúng lúc ấy, có một bà sư già đi ngang qua. Bà nhìn thấy cái tên trên bài vị: Vương Thúy Kiều. Bà dừng lại, hỏi han. Rồi bà nói một câu khiến cả gia đình chết lặng:

  > Người mà quý vị đang khóc đây, vẫn còn sống.

  > Bà sư ấy là Giác Duyên.


---

## HỒI 10: ĐOÀN TỤ

### H10-01 · 38:22–38:33 (11s)

- **Nền:** `am-tranh:ngay`
- **Nhân vật:** Giác Duyên(vui); Thúy Kiều(ngac-nhien→khoc)
- **Hình:** Mở hồi: thẻ tên hồi, nhạc sáng hơn. Cửa am mở, Kiều đứng trong ánh sáng.
- **Kịch bản ghi:** HÌNH: nhạc chuyển sáng hơn, không điểm lặng giữa hồi 9 và hồi 10
- **Lời đọc:**

  > Giác Duyên dẫn cả nhà đến mái am bên sông. Cửa am mở ra. Và sau mười lăm năm, Thúy Kiều gặp lại cha mẹ, gặp lại em gái, em trai. Và gặp lại người con trai đã cùng mình thề nguyền dưới trăng.


### H10-02 · 38:33–38:43 (10s)

- **Nền:** `am-tranh:ngay`
- **Nhân vật:** Thúy Kiều(khoc); Vương ông(khoc); Vương bà(khoc); Thúy Vân(khoc); Vương Quan(khoc); Kim Trọng(khoc)
- **Hình:** Cả nhà quây lại bên Kiều.
- **Lời đọc:**

  > Mười lăm năm. Cô gái mười lăm tuổi giờ đã ba mươi. Bao nhiêu lần bị bán, bị đánh, bị lừa, bao nhiêu lần đứng giữa sống và chết. Người ta không nói được câu nào, chỉ ôm nhau mà khóc.


### H10-03 · 38:43–39:03 (20s)

- **Nền:** `tiec-doan-vien:dem`
- **Nhân vật:** Thúy Vân(vui); Thúy Kiều(buon)
- **Đồ vật:** Chén rượu
- **Hình:** Vân đứng lên nói. Kiều lắc đầu.
- **Chữ trên hình:** Còn duyên may lại còn người, / Còn vầng trăng bạc còn lời nguyền xưa.
- **Lời đọc:**

  > Cả nhà rước Kiều về. Trong bữa tiệc đoàn viên, Thúy Vân đứng lên, xin trả lại mối duyên năm xưa cho chị. Vân nói một câu rất đẹp:

  > *Còn duyên may lại còn người,*  
  > *Còn vầng trăng bạc còn lời nguyền xưa.*  

  > Người năm ấy vẫn còn đây. Vầng trăng năm ấy vẫn còn, và lời thề năm ấy cũng vẫn còn.

  > Nhưng Kiều gạt đi.


### H10-04 · 39:03–39:32 (28s)

- **Nền:** `tiec-doan-vien:dem` → `do-hoa`
- **Nhân vật:** Thúy Kiều(buon)
- **Đồ vật:** Đàn cầm sắt; Bàn cờ
- **Hình:** Kiều nói. Hình đôi đàn cầm sắt chuyển thành đàn và bàn cờ.
- **Chữ trên hình:** Đem tình cầm sắt đổi ra cầm cờ.
- **Lời đọc:**

  > Nàng nói, thân này đã dãi gió dầu mưa, đã qua tay bao nhiêu người, không còn xứng đáng để làm vợ chàng nữa. Lời thề dưới trăng là của một cô gái mười lăm tuổi trong trắng, chứ không phải của người đàn bà trước mặt chàng bây giờ. Nếu chàng còn nghĩ đến tình xưa, thì xin:

  > *Đem tình cầm sắt đổi ra cầm cờ.*  

  > Cầm sắt là hai cây đàn hòa âm, ý chỉ tình vợ chồng. Cầm cờ là đánh đàn, chơi cờ, là tình bạn tri âm. Hãy để tình vợ chồng chuyển thành tình tri kỷ.


### H10-05 · 39:32–40:07 (36s)

- **Nền:** `tiec-doan-vien:dem`
- **Nhân vật:** Kim Trọng(bt); Thúy Kiều(ngac-nhien)
- **Hình:** Kim nói; Kiều ngẩng lên.
- **Chữ trên hình:** Xưa nay trong đạo đàn bà, / Chữ trinh kia cũng có ba bảy đường. / Có khi biến, có khi thường, / Có quyền nào phải một đường chấp kinh. / Như nàng lấy hiếu làm trinh, / Bụi nào cho đục được mình ấy vay?
- **Lời đọc:**

  > Và Kim Trọng trả lời bằng những câu thơ mà theo tôi là tiến bộ nhất của cả tác phẩm:

  > *Xưa nay trong đạo đàn bà,*  
  > *Chữ trinh kia cũng có ba bảy đường.*  
  > *Có khi biến, có khi thường,*  
  > *Có quyền nào phải một đường chấp kinh.*  
  > *Như nàng lấy hiếu làm trinh,*  
  > *Bụi nào cho đục được mình ấy vay?*  

  > Xưa nay, chữ trinh của người phụ nữ không phải chỉ có một cách hiểu. Có lúc thường, có lúc biến, đâu phải lúc nào cũng cứng nhắc một đường. Như nàng, nàng đã lấy chữ hiếu làm chữ trinh. Thì bụi bặm nào làm đục được con người nàng?


### H10-06 · 40:07–40:25 (18s)

- **Nền:** `tiec-doan-vien:dem`
- **Nhân vật:** Kim Trọng(bt)
- **Hình:** Máy đẩy chậm vào Kim.
- **Lời đọc:**

  > Các bạn nghĩ xem. Hơn hai trăm năm trước, trong một xã hội đặt chữ trinh lên trên cả mạng sống của người phụ nữ, Nguyễn Du để một nhân vật nam, một nhà nho đỗ đạt, nói rằng: trinh tiết không nằm ở thân thể, mà nằm ở tấm lòng. Tôi nghĩ, nếu viết câu này vào thời bây giờ, chắc cũng vẫn còn có người tranh cãi.


### H10-07 · 40:25–40:55 (30s)

- **Nền:** `phong-tan-hon:dem`
- **Nhân vật:** Thúy Kiều(buon); Kim Trọng(vui)
- **Đồ vật:** Nến đỏ
- **Hình:** Nến đỏ; hai người ngồi cách nhau một khoảng, rồi Kim gật đầu.
- **Chữ trên hình:** Ai ngờ lại họp một nhà, / Lọ là chăn gối mới ra sắt cầm!
- **Lời đọc:**

  > Nghe Kim nói hết lời, Kiều không còn lý do để chối. Lễ thành hôn được cử hành ngay trong tiệc đoàn viên. Nhưng đêm tân hôn, Kiều lại thưa với chàng: thân thiếp đã tàn, chỉ còn giữ được một chút trong sạch này, xin chàng đừng để nó tan nốt. Và lần này, Kim Trọng hiểu, và đồng ý:

  > *Ai ngờ lại họp một nhà,*  
  > *Lọ là chăn gối mới ra sắt cầm!*  

  > Ai ngờ còn được sum họp một nhà. Cần gì phải chung chăn gối mới là tình vợ chồng.

  > Từ đó, hai người sống bên nhau như một đôi bạn tri kỷ.


### H10-08 · 40:55–41:33 (38s)

- **Nền:** `vuon-nha-vuong:dem-trang`
- **Đồ vật:** Tờ thề; Món tóc
- **Hình:** Hồi tưởng tông xám: tờ thề dưới trăng; chữ "trăm năm" sáng lên.
- **Lời đọc:**

  > Vậy lời thề dưới trăng năm xưa, rốt cuộc là bị phá hay được giữ?

  > Nếu lời thề ấy là "chúng ta sẽ thành vợ chồng", thì có lẽ nó đã bị phá từ cái đêm Kiều quỳ lạy em gái. Nhưng các bạn đọc lại tờ thề dưới trăng xem: điều hai người thề là trăm năm. Là ở bên nhau, không bỏ nhau. Và Kim Trọng đã giữ đúng điều đó. Mười lăm năm tìm kiếm không ngừng, lấy vợ rồi vẫn tìm, làm quan rồi vẫn tìm. Đến khi gặp lại một người đã qua bao nhiêu tay đàn ông, chàng vẫn mở rộng vòng tay đón lấy.

  > Có những lời hứa, khi được giữ, không còn giống hệt như hình dung ban đầu. Nhưng điều đó không có nghĩa là lời hứa thất bại. Nó chỉ được giữ theo một hình hài khác.


### H10-09 · 41:33–41:53 (20s)

- **Nền:** `tiec-doan-vien:dem`
- **Nhân vật:** Kim Trọng(bt); Thúy Vân(vui); Thúy Kiều(vui)
- **Hình:** Ba người ngồi cùng bàn.
- **Lời đọc:**

  > Nhiều người hay nói đùa rằng Kim Trọng là người hưởng lợi nhất truyện, cuối cùng được cả hai chị em. Nhưng tôi không nghĩ đó là cái kết có hậu cho Kim Trọng. Tôi nghĩ đó là cái kết có hậu cho một lời thề. Cái kết của Truyện Kiều không nói về tình yêu được đền đáp. Nó nói về sự chung thủy, mà chung thủy không phải lúc nào cũng có dáng hình của tình yêu.


### H10-10 · 41:53–42:11 (18s)

- **Nền:** `ban-co-duoi-trang:dem`
- **Nhân vật:** Thúy Kiều(vui); Kim Trọng(vui)
- **Đồ vật:** Bàn cờ; Chén rượu; Chậu hoa
- **Hình:** Hai người bên bàn cờ, chén rượu, hoa nở, trăng lên.
- **Chữ trên hình:** Khi chén rượu, khi cuộc cờ, / Khi xem hoa nở, khi chờ trăng lên.
- **Lời đọc:**

  > Cụ Nguyễn Du tả những ngày tháng sau đó bằng hai câu thơ thật nhẹ:

  > *Khi chén rượu, khi cuộc cờ,*  
  > *Khi xem hoa nở, khi chờ trăng lên.*  

  > Khi cùng nâng chén rượu, khi đánh một ván cờ. Khi ngắm hoa nở, khi ngồi chờ trăng lên. Sau mười lăm năm giông bão, đó là hạnh phúc của Kiều.


### H10-11 · 42:11–42:25 (14s)

- **Nền:** `ban-co-duoi-trang:dem`
- **Nhân vật:** Thúy Kiều(vui); Kim Trọng(vui)
- **Hình:** Điểm lặng: máy lùi chậm, trăng lên cao.
- **Điểm lặng:** ĐIỂM LẶNG 14s · chữ thư pháp: "Khi chén rượu khi cuộc cờ / Khi xem hoa nở khi chờ trăng lên" · hình hai người bên bàn cờ dưới trăng

---

## LỜI BÌNH

### LB-01 · 42:25–42:48 (23s)

- **Nền:** `do-hoa`
- **Nhân vật:** Mã Giám Sinh(gian); Hoạn Thư(gian); Hồ Tôn Hiến(gian); Thúy Vân(buon); Giác Duyên(bt); Từ Hải(bt)
- **Đồ vật:** Đồng tiền; Ấn triều đình
- **Hình:** Hàng trên: ba kẻ có tiền, gia thế, quyền. Hàng dưới: em gái, bà sư, kẻ bị gọi là giặc.
- **Lời đọc:**

  > Vậy là chúng ta đã đi hết mười lăm năm lưu lạc của Thúy Kiều.

  > Nhìn lại cả câu chuyện, tôi để ý một điều. Những kẻ làm Kiều khổ nhất, hầu như ai cũng có thứ mà xã hội coi trọng: Mã Giám Sinh có tiền, Hoạn Thư có gia thế, Hồ Tôn Hiến có quyền. Còn những người cưu mang Kiều, cứu Kiều, lại thường là những người chẳng có gì nhiều: một người em gái, một bà sư già, một kẻ bị triều đình gọi là giặc.


### LB-02 · 42:48–43:08 (19s)

- **Nền:** `mo-dam-tien:chieu` → `gian-chinh-nha-vuong:u-am` → `phong-khue:dem` → `truong-bao-an:ngay`
- **Nhân vật:** Thúy Kiều(khoc/buon/bt)
- **Hình:** Dồn lại bốn khoảnh khắc theo lời: khóc ở mồ Đạm Tiên → bán mình → quỳ trước Vân → tha Hoạn Thư.
- **Lời đọc:**

  > Và còn chính Kiều. Mười lăm năm bị người ta đối xử như một món hàng, nhưng nàng chưa bao giờ thôi đối xử với người khác như một con người. Nàng khóc cho một nấm mồ không quen biết. Nàng bán mình vì cha. Nàng nhường người mình yêu cho em. Khi có quyền trong tay, nàng nhớ đến ơn trước rồi mới tính đến oán, và tha cho cả người từng hành hạ mình.


### LB-03 · 43:08–43:22 (14s)

- **Nền:** `thu-phong-nguyen-du:dem`
- **Nhân vật:** Nguyễn Du(bt)
- **Đồ vật:** Bút lông; Giấy viết
- **Hình:** Nguyễn Du đặt bút. Hai câu thơ hiện thư pháp.
- **Chữ trên hình:** Thiện căn ở tại lòng ta, / Chữ tâm kia mới bằng ba chữ tài.
- **Lời đọc:**

  > Cụ Nguyễn Du khép lại tác phẩm bằng hai câu:

  > *Thiện căn ở tại lòng ta,*  
  > *Chữ tâm kia mới bằng ba chữ tài.*  

  > Cái gốc của điều thiện nằm ở trong lòng mỗi người. Một chữ tâm, đáng giá bằng ba chữ tài.


### LB-04 · 43:22–43:40 (18s)

- **Nền:** `do-hoa`
- **Nhân vật:** Mã Giám Sinh(gian); Sở Khanh(gian); Hồ Tôn Hiến(gian); Thúy Kiều(bt)
- **Hình:** Ba kẻ có tài, rồi Kiều đứng một mình.
- **Lời đọc:**

  > Tôi nghĩ câu này đúng theo một cách rất cụ thể. Mã Giám Sinh có tài diễn kịch. Sở Khanh có tài ăn nói. Hồ Tôn Hiến có tài mưu lược. Họ không thiếu tài. Họ chỉ thiếu đúng một chữ tâm. Còn Kiều, tài sắc của nàng không cứu được nàng. Thứ giữ cho nàng vẫn là một con người tử tế suốt mười lăm năm ấy, chính là chữ tâm.


### LB-05 · 43:40–43:52 (12s)

- **Nền:** `thu-phong-nguyen-du:dem`
- **Hình:** Điểm lặng: trang giấy đã viết xong.
- **Điểm lặng:** ĐIỂM LẶNG 12s · chữ thư pháp: "Thiện căn ở tại lòng ta / Chữ tâm kia mới bằng ba chữ tài"

---

## KẾT VÀ KÊU GỌI

### KT-01 · 43:52–44:18 (26s)

- **Nền:** `do-hoa`
- **Đồ vật:** Sách Truyện Kiều
- **Hình:** Bìa sách khép lại. Khung gợi ý bình luận với ba câu hỏi; nút đăng ký.
- **Lời đọc:**

  > Đó là toàn bộ câu chuyện về mười lăm năm lưu lạc của Thúy Kiều.

  > Tôi rất muốn nghe ý kiến của các bạn. Trong cả câu chuyện, đoạn nào làm bạn nhớ nhất? Kiều tha cho Hoạn Thư là đúng hay sai? Và cái kết Kiều với Kim Trọng chỉ làm bạn tri kỷ, theo bạn là có hậu, hay là buồn? Hãy để lại ở phần bình luận, tôi sẽ đọc hết.

  > Nếu thấy video này đáng xem, hãy bấm đăng ký kênh Coder Kể Chuyện để nghe tiếp những câu chuyện khác.

  > Hẹn gặp lại các bạn.


### KT-02 · 44:18–44:23 (5s)

- **Nền:** `do-hoa`
- **Hình:** Logo kênh, nhạc kết 5 giây.
- **Kịch bản ghi:** HÌNH: logo kênh, nhạc kết 5 giây

---
