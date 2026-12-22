# Quy tắc vẽ: phong cách "Toàn bộ Truyện Kiều (bản làm lại)"

Ảnh minh hoạ kèm theo: [quy-tac-ve-video-goc_minh-hoa.jpg](quy-tac-ve-video-goc_minh-hoa.jpg). Ảnh nền gốc nằm trong [boi-canh/](boi-canh/), nhân vật trong [nhan-vat/](nhan-vat/).

Mọi số đo đều tính trên khung **1920×1080**. Muốn đổi sang độ phân giải khác thì dùng cột % (theo chiều cao hoặc chiều rộng khung).

---

## 0. Thông số chung

| Mục | Giá trị |
|---|---|
| Khung hình | 1920×1080, 16:9, 30 fps |
| Kiểu vẽ | 2D phẳng, có viền: tô mảng màu phẳng, bóng 2 tông cạnh cứng, viền nâu đen |
| Nền | Tranh tĩnh, không chuyển động camera phức tạp; 1 bản vẽ dùng lại nhiều lần với nhiều tông ánh sáng |
| Số bối cảnh trong video | 29 bối cảnh (không tính trang đồ hoạ "Sổ đoạn trường"), 47 ảnh nền tính cả biến thể ánh sáng, cho 53 phút video |
| Tần suất dùng lại | Trung bình mỗi bối cảnh xuất hiện **~4 lần** (tính mọi biến thể); nhiều nhất là lầu rèm đỏ với 15 lần |

---

## 1. Nét vẽ

| Thành phần | Độ dày (1080p) | Màu | Ghi chú |
|---|---|---|---|
| Viền ngoài vật thể trong nền | **4–6 px** (phổ biến nhất 4 px) | **#332922** (khoảng #1E1A14 đến #473D32) | Nâu đen ấm, **không dùng đen tuyền #000** |
| Nét chi tiết bên trong (vân gỗ, cánh hoa, hoa văn) | **2–3 px** | Nét màu = màu mảng đó tối đi (vd cánh đào hồng vẽ bằng nét hồng đậm) | Không dùng nâu đen cho chi tiết nhỏ |
| Viền nhân vật | **4–6 px** | **#1E1414** | Đậm hơn viền nền để nhân vật tách khỏi nền |
| Đầu nét | Tròn, độ dày gần như đều | | Không có nét thanh nét đậm kiểu bút lông |

- Mật độ nét: khoảng **12–13% diện tích** nền là nét viền (cảnh ngày). Cảnh đêm chỉ còn ~7% vì tương phản bị giảm, không phải vì vẽ ít nét hơn.
- Vật ở xa (núi, nhà xa) vẫn có viền nhưng nhạt dần và hoà vào sương. Vật ở gần dùng viền đủ 4–6 px.

## 2. Tô màu, đổ bóng, chất liệu

| Mục | Số liệu |
|---|---|
| Kiểu đổ bóng | **2 tông, ranh giới cứng** (không chuyển màu mềm) |
| Tông bóng so với tông sáng | Độ sáng **~70%**, hơi ngả lạnh. Ví dụ cột đỏ: sáng #9E3021 → bóng #6F201C (R×0,70 G×0,68 B×0,85) |
| Diện tích bóng trên vật hình trụ (cột) | ~45–50% bề rộng, nằm về một phía |
| Độ bão hoà trung bình (cảnh ngày) | **31%**: màu trầm, ngả đất |
| Độ sáng trung bình (cảnh ngày) | 133/255; 5% tối nhất ≈ 46, 5% sáng nhất ≈ 207 → gần như không có mảng trắng tinh hay đen tuyền lớn |
| Hạt giấy / nhiễu | Rất nhẹ, biên độ ~±3/255 trên mảng phẳng (đo trên video đã nén, chỉ để tham khảo) |
| Tối góc | Góc khung tối hơn vùng giữa **~8–12%** |
| Hiệu ứng phủ thêm | Sương mù (mảng trắng mờ ở 1/3 dưới), tia nắng chéo (gian thờ), quầng trăng, mưa xiên, cánh hoa rơi, tro / tàn lửa |

## 3. Bảng màu nền

Trích bằng k-means trên 47 ảnh nền, sau khi bỏ vùng nhân vật đứng và vùng phụ đề. % là phần diện tích nền.

**Ngày** (độ sáng TB 133, bão hoà TB 31%)
`#7E6F56` 18% · `#614838` 16% · `#A1997E` 15% · `#C9AF8E` 13% · `#342A1E` 13% · `#D5CCB4` 11% · `#C07D5C` 8% · `#EEEDE1` 7%

**Hoàng hôn / ánh cam** (độ sáng TB 108, bão hoà TB 56%)
`#E3AB70` 17% · `#D6864D` 17% · `#593925` 16% · `#382415` 13% · `#8D5032` 11% · `#B76339` 10% · `#927B5C` 9% · `#5E5342` 7%

**Đêm** (độ sáng TB 68, bão hoà TB 34%)
`#34323D` 29% · `#1A171B` 24% · `#464E65` 18% · `#676E80` 14% · `#6A5747` 8% · `#808FAE` 4% · `#E0D8CC` 1% (trăng, giấy) · `#CC9D66` 1% (ánh nến)

**Xám / u ám / hồi tưởng** (độ sáng TB 104, bão hoà TB 16%)
`#78746E` 17% · `#524E4A` 14% · `#64605E` 14% · `#91877D` 13% · `#7D8F92` 11% · `#232424` 11% · `#ABA89D` 11% · `#393A38` 10%

**Màu nhấn hay gặp:** đỏ cột/rèm #9E3021 (sáng) / #6F201C (bóng), hồng hoa đào #E36C58–#F4725C, xanh ngọc bình sứ, vàng đèn lồng.

## 4. Ánh sáng: một bản vẽ, nhiều giờ trong ngày

Các biến thể ngày/đêm/hoàng hôn của cùng một bối cảnh có **nét giống hệt nhau**, chỉ khác phần chỉnh màu. Hệ số dưới đây là màu trung bình của bản biến thể chia cho bản ngày, đo trên 6 bối cảnh có đủ biến thể:

| Biến thể | Nhân kênh R / G / B | Độ sáng | Tương phản | Layer Multiply gần đúng |
|---|---|---|---|---|
| Ngày (gốc) | 1,00 / 1,00 / 1,00 | ×1,00 | ×1,00 | — |
| Ánh cam / hoàng hôn | 1,00–1,35 / 0,82–0,91 / 0,53–0,64 | ×0,86–0,99 | ×0,92–0,98 | Multiply #FFDE99, gợi ý thêm Overlay cam #E07A3A ~25% để đẩy kênh đỏ lên trên 1 |
| Chiều vàng | 0,90 / 0,71 / 0,60 | ×0,75 | ×0,96 | Multiply #E6B599 |
| Tối (trong nhà, không trăng) | 0,69 / 0,64 / 0,57 | ×0,65 | ×0,66 | Multiply #B0A391 |
| Đêm (xanh trăng) / mưa | 0,36–0,47 / 0,49–0,55 / 0,76–0,85 | ×0,48–0,55 | ×0,50–0,67 | Multiply #6985CC |
| Xám / hồi tưởng | 0,76 / 0,89 / 0,97 | ×0,86 | ×0,85 | Giảm bão hoà còn 15–20%, sáng ×0,86 (hệ số chỉ đo trên 1 bối cảnh) |

Quy tắc đi kèm:
1. Vẽ bản **ngày** trước, các bản khác chỉ chỉnh màu, không vẽ lại.
2. Cảnh đêm thêm nguồn sáng ấm riêng (nến #CC9D66, trăng #E0D8CC có quầng) để tránh bị xanh đều cả khung.
3. **Nhân vật giữ nguyên màu**, không chỉnh theo cảnh. Đã kiểm tra: áo vàng của Kiều là #AC8945 ở cảnh ngày và #AB8844 ở cảnh đêm. Nhờ vậy nhân vật luôn nổi lên trên nền tối.

## 5. Bố cục và phối cảnh

| Mục | Số liệu (% chiều cao / chiều rộng) |
|---|---|
| Đường chân tường (nội thất) | **50–65%** chiều cao (ngoại lệ: phòng khuê ~83% vì đồ đạc che chân tường) |
| Đường chân trời (ngoại cảnh) | **30–45%** chiều cao |
| Sàn / mặt đất | Chiếm **35–50%** phần dưới khung |
| Điểm tụ | Phối cảnh một điểm tụ ở **x≈50%, y≈38–45%**: ngang tầm đầu nhân vật, cao hơn đường chân tường 10–20% chiều cao. Ván sàn, gạch lát, hai hàng cây đều hội tụ về đó. Nếu đặt điểm tụ sát chân tường, ván sàn hai bên sẽ xòe gần như nằm ngang |
| Đối xứng | ~40% bối cảnh dựng gần đối xứng qua trục giữa (sảnh tròn, phòng khuê, lầu rèm đỏ, đường hoa đào, sảnh tiệc, chiến trường); số còn lại cân bằng lệch (vườn hồ sen, gian thờ, nhà tranh, thư phòng) |
| Khung hai mép | Vật lớn (cột, rèm, cây, vách) chiếm mỗi bên **10–20%** bề rộng |
| Vùng nhân vật đứng | **22–78% ngang × 45–88% dọc**: giữ ít chi tiết, tương phản thấp |
| Vùng chữ thơ / phụ đề | **25–75% ngang × 5–22% dọc**; chữ thư pháp trắng có viền sáng nên nền chỗ này không cần để trống, chỉ cần tránh chi tiết tương phản gắt |

## 6. Nhân vật chibi và cách đặt vào nền

Số đo lấy trên khung 1080p (Kiều trong sảnh tròn, đối chiếu thêm với 3 khung khác).

| Mục | Số liệu |
|---|---|
| Chiều cao (đỉnh đầu → gấu áo) | **410–475 px = 38–44%** chiều cao khung; búi tóc thêm ~55 px (~5%) |
| Tỉ lệ | **2 đầu**: đầu 50%, thân 50% (đầu 207 px, thân 205 px) |
| Bề rộng | Đầu ≈ 55% chiều cao; gấu áo ≈ 45% chiều cao; **đầu rộng ≈ 1,25 × gấu áo** |
| Dáng thân | Hình chuông, không vẽ chân, tay áp sát hai bên, thắt lưng ngang ở ~30% chiều cao thân (tính từ cằm) |
| Mắt | Tâm mắt ở 55% chiều cao đầu; hai mắt cách nhau ≈ 35% bề rộng đầu; mỗi mắt cao ≈ 17% chiều cao đầu |
| Miệng | Ở 77% chiều cao đầu, nhỏ (≈ 5% bề rộng đầu) |
| Má hồng | Hai vòng mờ ngay dưới, hơi lệch ra ngoài mắt |
| Viền | 4–6 px, #1E1414 |
| Da | #E5BFAC (khoảng #D6AA9D–#F0C0A9) |
| Tóc | #3C373D: xám đen ngả tím, không đen tuyền |
| Trang phục | Màu trầm, bão hoà 20–45%. Kiều: xanh #B6CFB2 / nâu #7C5C47 / xám #928984 / vàng #AB8846; Thuý Vân #F0CA8B; Kim Trọng #465A7A; Hoạn Thư #3E4A78; Tú Bà #E4A14F; Sở Khanh #E7E7E7; Hồ Tôn Hiến #3C584A; lính #393F4F |

**Đặt nhân vật vào nền**

| Mục | Số liệu |
|---|---|
| Gấu áo (chân) | **84–87%** chiều cao khung, nằm trên sàn chứ không chạm mép dưới |
| Đỉnh đầu | **45–55%** chiều cao khung, nghĩa là đầu nhân vật ngang đường chân tường |
| Bóng đổ | Elip rộng ≈ **1,2 × gấu áo**, cao ~25 px, làm tối nền còn **~72%**, mép mềm (đây là chỗ mềm duy nhất trong cả phong cách) |
| 1 nhân vật | Tâm ở x = **50%** |
| 2 nhân vật | Tâm ở x ≈ **35–40%** và **60–65%**, cách nhau 22–27% bề rộng (420–520 px) |
| Nhóm đông (5–7 người) | Chia đều, tâm cách nhau ~**13%** bề rộng, trải từ ~8% đến ~92% |
| Cỡ khung | Khung trung (nhân vật cao 38%) là mặc định; khung gần (44%) dùng cho đoạn độc thoại |

## 7. Checklist khi vẽ một nền mới

1. Khung 1920×1080. Kẻ đường chân tường ở 50–65% (nội thất) hoặc chân trời ở 30–45% (ngoại cảnh), điểm tụ ở x=50%, y=38–45%.
2. Đóng khung hai mép bằng cột, rèm hoặc cây (10–20% mỗi bên). Để trống vùng 22–78% × 45–88%.
3. Viền ngoài 4–6 px màu #332922, chi tiết bên trong 2–3 px bằng nét màu.
4. Tô phẳng, bóng 2 tông cạnh cứng, tông bóng ≈ 70% độ sáng. Bão hoà trung bình ~30%.
5. Thêm hạt giấy rất nhẹ (~±3/255) và tối góc ~10%.
6. Xuất bản ngày, rồi tạo các bản ánh cam / tối / đêm bằng bảng hệ số ở mục 4.
7. Đặt thử nhân vật cao 38–44% khung, gấu áo ở 84–87%, kèm bóng elip. Nhân vật phải nổi rõ hơn nền, nếu không thì giảm tương phản của nền.

---

### Cách đo và độ tin cậy

- Bảng màu, độ sáng, bão hoà, tối góc, độ đối xứng, hạt nhiễu và mật độ nét được tính tự động trên 47 ảnh nền. Vùng nhân vật đứng (22–78% × 42–97%) và vùng phụ đề đã được loại trước khi tính.
- Độ dày nét được đo bằng độ dài các đoạn pixel tối liên tiếp theo hàng và cột, sau đó kiểm tra bằng mắt trên ảnh phóng to 8 lần.
- Hệ số chỉnh màu được đo trên 6 bối cảnh có đủ biến thể ánh sáng, so màu trung bình vùng nền giữa các bản.
- Tỉ lệ nhân vật được đo tay trên 4 khung 1080p. Vị trí đường chân tường và vị trí nhân vật được đọc trên lưới 10% của cả 47 ảnh. Sai số khoảng ±2–3%.
- Video là bản nén VP9 nên màu có thể lệch vài đơn vị so với file vẽ gốc của tác giả.
