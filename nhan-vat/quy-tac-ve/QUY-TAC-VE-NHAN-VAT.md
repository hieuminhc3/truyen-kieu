# Quy tắc vẽ nhân vật – Truyện Kiều (bản làm lại)

Toàn bộ số liệu được đo trực tiếp trên khung gốc 1920×1080 của video tham khảo, bằng lưới toạ độ phóng to 1.5–2 lần. Sai số khoảng ±3 px.

**Đơn vị chuẩn: `H` là chiều cao đầu**, tính từ đỉnh sọ (đỉnh tóc hoặc đỉnh mũ, không tính búi và trâm) xuống đến cằm. Mọi kích thước khác đều quy về H, nên áp dụng được ở mọi độ phân giải.

| File | Nội dung |
|---|---|
| [01_ti-le-chuan.png](01_ti-le-chuan.png) | Sơ đồ tỉ lệ đo trên Thúy Kiều |
| [02_dang-than.png](02_dang-than.png) | 5 kiểu dáng thân |
| [03_bieu-cam.png](03_bieu-cam.png) | 8 biểu cảm mẫu |
| [04_bang-mau.png](04_bang-mau.png) | Bảng màu kèm mã hex |
| [05_goc-3-4-va-ban-tay.png](05_goc-3-4-va-ban-tay.png) | Góc 3/4 (bản vẽ hướng phải) và bàn tay lơ lửng |
| [06_7-bieu-cam.png](06_7-bieu-cam.png) | 7 biểu cảm bắt buộc |
| [spec.json](spec.json) | Cùng các số liệu này, ở dạng máy đọc được |

---

## Quy tắc bắt buộc của kênh (ưu tiên cao nhất)

Bốn quy tắc A–D dưới đây do kênh tự đặt và **ghi đè lên phong cách của video gốc**. Phần nào bên dưới mâu thuẫn với bốn quy tắc này thì theo bốn quy tắc này.

### A. Mọi nhân vật đứng nghiêng góc 3/4; hướng mặt theo từng cảnh

**Hướng phải chỉ là chuẩn của file vẽ, không phải của cảnh.** File gốc luôn vẽ mặt hướng phải để dùng chung một khung. Khi dựng cảnh thì chọn hướng cho hợp, cần hướng trái thì lật ngang cả nhân vật (kèm bàn tay và đồ đang cầm):

- Hai người nói chuyện, thề nguyền, đối mặt: quay vào nhau.
- Nhóm đông: quay về phía người đang nói hoặc việc đang xảy ra.
- Đi đường, cưỡi ngựa: quay về hướng đang đi. Ra đi và trở về thì ngược hướng nhau.
- Quay lưng lại nhau chỉ khi cảnh cần: chia tay, giận, giấu giếm.
- Đứng một mình: quay về phía có khoảng trống hoặc vật đang nhìn.
- Đồ vật có chữ thì không lật cùng nhân vật, vì chữ sẽ bị ngược.

Các số liệu dưới đây tính cho bản vẽ hướng phải.


Số liệu đo trên hai mẫu 3/4 của phim gốc là Mã Giám Sinh (14:43) và Kim Trọng (53:19). Cả hai đều quay sang trái, nên em lật ngang để ra số liệu cho hướng phải. Xem [05_goc-3-4-va-ban-tay.png](05_goc-3-4-va-ban-tay.png).

**Cách đo:** `W` là chiều rộng khối đầu. "Mép trước" là mép phía mặt hướng tới, tức mép **phải**.

| Mốc | Tính từ mép trước (phải) | Tính từ mép trái | Ghi chú |
|---|---|---|---|
| Mắt xa | 0.16 – 0.21 W | 0.79 – 0.84 W | Rộng khoảng 90 % mắt gần |
| Mũi | 0.30 – 0.33 W | 0.67 – 0.70 W | Nét móc nhỏ, nằm sát phía trước |
| Miệng (tâm) | 0.39 W | 0.61 W | |
| Mắt gần | 0.56 W | 0.44 W | |
| Tai (chỉ thấy 1 tai) | 0.86 – 0.92 W | 0.08 – 0.14 W | Nằm phía sau đầu, ngang tâm mắt |

- **Khoảng cách hai tâm mắt là 0.35 – 0.40 W** (dùng 0.37 W, tức khoảng 0.41 H). Con số này gần bằng góc thẳng (0.34 W). Tính theo W chứ không theo H, vì cả hai mẫu đo đều đội mũ nên H bị dài ra. Cả cụm mắt, mũi, miệng chỉ dời về phía phải chứ không bị bóp hẹp.
- **Lông mày xa** dài khoảng 90 % lông mày gần.
- **Vị trí theo chiều dọc** của mày, mắt, mũi, miệng và cằm giữ nguyên như mục 4.
- **Hình khối đầu** vẫn rộng 1.10 H và gần tròn. Phía trái (sau gáy) có thêm khối tóc. Riêng tỉ lệ này chưa đo được trên mẫu 3/4 để đầu trần.
- **Má hồng** (quy ước): chỉ vẽ 1 bên, bên má gần, dưới mắt gần. Má xa bị khuất.
- **Thân:** hình dáng ngoài giữ nguyên như mục 3. Đường chéo vạt áo giao lĩnh đi từ cổ **xuống phía sau**, tức sang trái. Đai áo nằm ngang.
- **Tóc, búi, trâm, mũ** (quy ước): dời theo hướng đầu. Búi tóc lệch về phía sau đỉnh đầu khoảng 0.1 W.
- **Tóc búi chải ngược** (đo trên Bạc Bà 29:07 và Hoạn bà, phần áp sang góc 3/4 là quy ước):
  - Chân tóc là một vòm cong, không cắt ngang. Đỉnh vòm ở 0.36 H tính từ đỉnh sọ, nằm khoảng 0.46 W từ mép trước. Vòm chạm mép trước của mặt ở 0.47 H, xuống thái dương ở 0.50 H rồi thành tóc mai ngay trước tai.
  - Khối tóc phồng ra ngoài viền sọ khoảng 0.02 H, nhiều hơn ở phía sau.
  - Vẽ 4–6 sợi tóc bằng nét trong 1.1 % H. Các sợi cong theo đầu, chải ngược và trải đều dưới chân búi, không bắt chéo nhau.
  - Có 1 vệt sáng cong trên đỉnh tóc, cùng tông màu nhưng sáng hơn, độ mờ khoảng 55 %.
  - Tai vẽ đè lên tóc.
- **Ngoại lệ:** Nguyễn Du chỉ là bóng đen nên không bắt buộc theo quy tắc này.

### B. Không vẽ cánh tay; bàn tay lơ lửng cạnh thân, chỉ hiện khi cần thao tác

Mẫu tham chiếu là Kiều ở 28:37, đang nắm tay lơ lửng cạnh thân.

| Hạng mục | Giá trị | Nguồn |
|---|---|---|
| Cánh tay, ống tay, cổ tay | **Không vẽ.** Thân là một khối liền, không có tay áo | Quy tắc kênh |
| Bàn tay nắm | **0.40 H rộng × 0.35 H cao** | Đo trên Kiều 28:37 |
| Bàn tay mở | 0.25 – 0.30 H | Đo trên Kiều 53:19 (tay đánh đàn) |
| Khoảng cách tới viền thân | **0.03 – 0.05 H**, không chạm thân | Đo trên Kiều 28:37 |
| Độ cao | Tâm bàn tay ngang đai áo, lệch tối đa ±0.15 H. Khi cầm đồ vật thì được đưa cao đến ngang cằm | Đo trên Kiều 28:37, phần sau là quy ước |
| Bên mặc định | **Tay trước ở bên phải** (phía mặt hướng tới). Thao tác hai tay thì thêm tay sau ở bên trái | Quy ước |
| Viền | 2 % H, mảnh hơn viền thân (2.5 % H). Đốt ngón vẽ bằng nét trong 1.5 % H | Đo trên Kiều 28:37 |
| Hình dạng | Mập, tròn, 4 ngón và 1 ngón cái. Các dáng tay: nắm, mở, chỉ, cầm đồ vật | Quan sát |
| Màu | Cùng màu da mặt của nhân vật | Đo được `#E5BE9E` trên Kiều |
| Khi nào hiện | **Chỉ khi thao tác** (cầm, chỉ, đánh đàn, giơ nắm tay…). Đứng yên thì không có tay | Quy tắc kênh |
| Đồ vật đang cầm | Vẽ phía trước thân. Bàn tay nằm trên đồ vật | Quy ước |
| Nắm tay (chi tiết) | Vẽ đúng theo đường dựng lại từ mẫu (trong `tao_tam_hop.py`, biến `FIST_SIL` và `FIST_LINES`): mép trên có 1 bậc vai và 2 khớp gồ; 3 nét ngón dọc, đầu ngón thành chữ U ở hàng dưới; dưới cùng là thuỳ đốt ngón gập; ngón cái phồng ra bên phải và vắt ngang. Nét trong 1.7 % H. Tô chuyển sắc nhẹ: trên sáng hơn da, dưới tối hơn khoảng 8 % | Đo trên Kiều 28:37 |
| Cầm cán, gậy, phất trần | **Giữ nguyên hướng nắm tay mẫu**, không xoay. Cán vẽ sau bàn tay, xuyên chéo khoảng 60° so với phương ngang: đầu cán thò ra ở vòng ngón cái – ngón trỏ (trên, bên phải), chuôi lòi ra dưới đáy nắm tay 0.12 H | Quy ước, theo mẫu nắm tay |

### C. Mọi nhân vật dáng người đều có đủ 7 biểu cảm

Các biểu cảm bắt buộc là **bình thường, vui, buồn, giận, ngạc nhiên, sợ hãi, khóc**. Ảnh mẫu từng biểu cảm ở [06_7-bieu-cam.png](06_7-bieu-cam.png); bảng thông số chi tiết ở mục 7.

- Mỗi nhân vật có 7 file, đặt tên theo mẫu `<tên-nhân-vật>_<mã>.svg/png`. Bảy mã là `bt`, `vui`, `buon`, `gian`, `ngac-nhien`, `so`, `khoc`.
- Chỉ thay lớp mặt (mắt, mày, miệng, má) và lớp hiệu ứng. Thân, tóc và đạo cụ giữ nguyên để ghép chuyển động không bị giật.
- Hồn ma vẫn có đủ 7 biểu cảm. Bóng đen Nguyễn Du thì không cần.

### D. Tóc và trang phục đời Minh, không theo mẫu video gốc

Áp dụng từ 22/12/2026. Truyện lấy bối cảnh Trung Quốc, năm Gia Tĩnh triều Minh, nên nhân vật mặc đồ đời Minh. Quy tắc này ghi đè đường vạt áo chéo (mục A và mục 10), màu áo (mục 6) và đặc điểm tóc, áo, đạo cụ (mục 9).

- **Tránh các nét của video gốc:** áo giao lĩnh vạt chéo, búi tóc tròn trên đỉnh đầu của nữ, mũ nho hai tầng, mũ trụ, đầu trọc của Giác Duyên, má cam viền cứng của Tú Bà.
- **Tóc gọn cho cả bộ:** tóc là một khối liền với đầu, vén sau tai và búi hết lên. Không thả tóc sau lưng, không có lọn buông, lọn mai nhọn hay viền ngăn giữa tóc và đầu. Dải băng quấn đầu cắt khít theo viền tóc. Mỗi mái tóc có một vệt sáng và 2–3 nét sợi. Khung tóc chung là `re_ngoi` (nữ) và `chai_nguoc` (nam) trong `cong-cu/toc_mu.py`.
- **Ngoại lệ:** Nguyễn Du là người Việt, đội khăn xếp và mặc áo ngũ thân.

| Nhóm | Tóc, mũ | Áo |
|---|---|---|
| Kiều, Đạm Tiên | Song hoàn kế, lược vàng (Kiều); búi tròn lệch sau, hoa sen (Đạm Tiên); búi thấp sát gáy khi Kiều mặc áo hầu, áo lam | Áo đối khâm hai vạt song song, cài ngọc, váy mã diện xếp ly |
| Thúy Vân | Búi mây ba múi, cài hoa | Áo cổ đứng cài khuy, bỉ giáp không tay, váy mã diện |
| Hoạn Thư | Địch kế (chụp tóc hình chóp), bộ trâm vàng | Áo cổ đứng, vân kiên thêu, váy mã diện |
| Kiều phu nhân | Phượng quan lam thuý, tua ngọc | Áo đoàn lĩnh đỏ, hà bí |
| Tú Bà | Mẫu đơn đầu độn phồng, hoa lớn | Đối khâm hoa, vân kiên |
| Phụ nữ lớn tuổi | Búi lệch, dải mi lặc (Vương bà, Bạc Bà); khăn bao đầu cài hoa (bà mối) | Đối khâm, bỉ giáp hoặc áo ngắn với váy |
| Nho sinh | Búi chụp quan ngọc (Kim Trọng); nho cân có dải (Vương Quan) | Lan sam cổ tròn viền sẫm, dây tơ thắt lưng |
| Ông chủ, công tử | Mũ vuông tứ phương bình định cân (Vương ông, Mã Giám Sinh, Bạc Hạnh); Đông Pha cân (Sở Khanh); mũ quả dưa lục hợp (Thúc Sinh, Thúc ông) | Đạo bào đối khâm hoặc chiếu giáp |
| Quan | Mũ ô sa hai cánh dài; sứ giả không cánh | Đoàn lĩnh, bổ tử, đai thẻ |
| Lính, sai nha | Mũ sắt vành rộng tua đỏ; quân Từ Hải chít khăn đỏ; sai nha mũ chụp giắt lông công | Giáp vải đinh tán; sai nha áo đen, thắt lưng đỏ |
| Gia nô, ngư phủ, lái đò | Khăn đầu rìu, nón lá | Áo cánh, áo tơi |
| Từ Hải | Búi cao buộc khăn đỏ, râu hùm | Giáp vảy, hộ tâm kính, áo choàng đỏ |
| Nhà tu | Mũ ni (Giác Duyên); tóc bạc búi, mũ hoa sen, dải băng (Tam Hợp) | Áo tràng, ca-sa hoặc thái cực |

Mã màu chính xác nằm trong `nhan-vat/cong-cu/danh_sach.py`, kiểu áo, mũ và tóc trong `trang_phuc.py`.

---

## 1. Tổng quan phong cách

- **Chibi kiểu "con lật đật / búp bê gỗ"**: đầu to, ngồi thẳng lên thân hình chuông hoặc hình trụ. **Không có cổ, không thấy chân.** Đáy thân phẳng và bo góc.
- **Không có cánh tay.** Bàn tay chỉ hiện ra, lơ lửng cạnh thân, khi nhân vật thao tác (xem quy tắc B). Phim gốc vẽ tay ngắn dính hai bên thân như ống tay áo; kênh không dùng kiểu đó.
- **Nét viền đen ấm, dày đều**, không thay đổi độ dày theo lực tay.
- **Tô màu phẳng**, phủ một lớp nhiễu giấy rất nhẹ. Gần như không có bóng đổ trên quần áo; tóc chỉ có vài đường nét sợi tối màu hơn.
- **Bóng dưới chân**: một hình elip mờ màu tối, giúp nhân vật "đứng" trên nền.
- **Luôn đứng góc 3/4.** File vẽ hướng phải, vào cảnh thì quay trái hoặc phải tuỳ cảnh (xem quy tắc A). Phim gốc chủ yếu vẽ mặt thẳng, nên các số đo ở mục 2 và 4 là số đo góc thẳng; khi vẽ thì quy đổi sang góc 3/4 theo quy tắc A.

## 2. Tỉ lệ cơ thể (chuẩn H = 100)

Bảng dưới lấy Thúy Kiều làm chuẩn (H = 195 px ở khung 53:19). Cột "Khoảng dao động" là kết quả đo trên 8 nhân vật.

| Hạng mục | Chuẩn (Kiều) | Khoảng dao động | Ghi chú |
|---|---|---|---|
| **Tổng chiều cao** | **1.92 H** | 1.80 – 2.13 H | Tức là khoảng **2 đầu** |
| Đầu chiếm bao nhiêu phần tổng cao | 52 % | 47 – 55 % | |
| Thân (từ cằm xuống đất) | 0.92 H | 0.80 – 1.00 H | Thân luôn **thấp hơn hoặc bằng** đầu |
| **Chiều rộng đầu** | **1.10 H** | 0.99 – 1.10 H | Đầu hơi bè ngang, gần tròn |
| Búi tóc nhô lên trên đỉnh sọ | +0.10 H | 0.08 – 0.17 H | Từ Hải có búi cao 0.17 H |
| Vai (chỗ thân nối với cằm) | ≈ 0.50 rộng đầu | | Phần vai bị đầu che khuất |
| Đáy thân | 0.85 H (= 0.77 rộng đầu) | Xem mục 3 | |
| Đai áo (đo từ cằm xuống) | 37 % chiều cao thân | Nữ trẻ: 35–40 %. Nam/người lớn tuổi: 50–57 % | |
| Độ dày đai | 0.06 H | | |

## 3. Năm kiểu dáng thân

Tỉ lệ "đáy thân" bên dưới tính theo **chiều rộng đầu**.

| Kiểu | Đáy thân | Hình dạng | Nhân vật |
|---|---|---|---|
| Nữ trẻ: chữ A | 0.77 – 0.81 | Hình thang loe dần xuống, eo cao | Kiều, Vân, Hoạn Thư, Đạm Tiên |
| Nam văn / thường dân: trụ bo góc | 0.82 – 1.05 | Gần như thẳng đứng, loe nhẹ ở dưới | Kim Trọng, Thúc Sinh, Mã Giám Sinh, Bạc Hạnh, Vương Ông |
| Người già / tu hành: trụ thon | ≈ 0.77 | Hẹp, thẳng | Giác Duyên, Hoạn bà, Bạc Bà, mụ mối |
| Võ tướng: thân to | ≈ 1.20 | Vai rộng, thân dày; đầu chiếm 55 % tổng cao | Từ Hải |
| Bà chủ: dáng chuông | ≈ 1.37 | Mái vòm tròn phủ kín, không thấy đai | Tú Bà |

## 4. Khuôn mặt

Mọi số đo dưới đây tính theo H, **đo từ đỉnh sọ xuống**.

| Bộ phận | Vị trí theo chiều dọc | Kích thước | Mô tả |
|---|---|---|---|
| Đường chân tóc (mái) | 0.45 – 0.50 H | | Mái chia giữa (nữ), hoặc vành mũ (nam) |
| Lông mày | **0.55 H** | Dài 0.11 H, nét 3 px | Cung mảnh; nhân vật nam/võ tướng có mày dày hơn |
| **Tâm mắt** | **0.65 H** (0.58 – 0.67) | Tròng đen hình oval **0.08 H rộng × 0.10 H cao** | Mắt nằm **dưới** đường giữa của đầu |
| Khoảng cách hai tâm mắt | **0.37 H** (0.30 – 0.37) | | |
| Lòng trắng | | Toàn bộ mắt rộng 0.13 H | Lòng trắng nằm phía ngoài tròng đen (Kiều, Kim Trọng, Từ Hải). Vân không có lòng trắng nhưng có mi cong |
| Mũi | 0.74 H | Khoảng 0.03 H | Chỉ là một nét móc nhỏ hình chữ "c", không tô |
| Miệng | 0.83 H | Rộng 0.13 H | Một nét cung đơn giản; chỉ tô màu khi mở miệng |
| Cằm | 1.00 H | | Đường cong rộng, đáy hơi phẳng |
| Tai | Ngang tâm mắt | Cao 0.15 H | Hình bán nguyệt. Ở góc 3/4 chỉ thấy 1 tai, phía sau đầu (quy tắc A) |
| Má hồng (thường) | Thấp hơn tâm mắt 0.12 H | Đường kính 0.16 H | Gradient mềm `#EBB29F`, đặt dưới mép ngoài của mắt |
| Má hồng (Tú Bà) | Như trên | Đường kính 0.19 H | Hình tròn **viền cứng**, màu cam `#E67A53` |

**Các khoảng cách tính từ tâm mắt:**
- Lên lông mày: 0.10 H
- Xuống mũi: 0.09 H
- Xuống miệng: 0.18 H
- Xuống cằm: 0.35 H

## 5. Nét vẽ

| Loại nét | Tỉ lệ theo H | Ở H = 195 px | Màu |
|---|---|---|---|
| Viền ngoài (đầu, thân, tóc) | 2.5 % | **5 px** (đo được 4–6 px) | `#1C1210` |
| Nét trong (cổ áo, đai, nếp áo, nét sợi tóc) | 1.5 – 2 % | 3 – 4 px | `#1C1210` |
| Nét mặt (lông mày, mũi, miệng) | 1.5 % | 3 px | `#1C1210` |

- Đầu nét luôn bo tròn, các góc đều bo; không có góc nhọn.
- Mắt là khối tô đặc màu `#241619`, có thêm 1 chấm sáng trắng nhỏ.

## 6. Bảng màu

Các mã màu dưới đây là trung vị của vùng 9×9 px. Xem bảng màu đầy đủ ở [04_bang-mau.png](04_bang-mau.png).

**Màu chung**

| Vai trò | Mã màu |
|---|---|
| Viền | `#1C1210` |
| Tròng mắt | `#241619` |
| Da nữ | `#E5BFA8`, `#EFBFA8` |
| Da nam | `#E5BEAF` |
| Da sạm (võ tướng) | `#CFAF99` |
| Da người già | `#D8A89F` |
| Mặt trát phấn | `#F2E5DC` |
| Tóc đen ấm | `#443A40` |
| Tóc nâu | `#5A3E3B` |
| Tóc đen đậm | `#363032` |
| Tóc bạc | `#88787B` |
| Má hồng | `#EBB29F` |
| Môi đỏ | `#BF513B` |

> Bảng màu áo dưới đây là số đo của video gốc, chỉ để tham khảo. Màu áo của kênh theo quy tắc D.

**Màu áo theo nhân vật.** Quy ước: dùng màu nhạt cho nhân vật lương thiện, màu tối/xỉn cho phản diện và người già.

| Nhân vật | Màu áo | Mã màu |
|---|---|---|
| Thúy Kiều | Xanh ngọc nhạt | `#B9CDB2` |
| Kiều (đổi trang phục) | Vàng nghệ / xám / nâu | `#AE8744` / `#918682` / `#755946` |
| Thúy Vân | Vàng kem | `#F1C98B` |
| Kim Trọng | Lam | `#475A78` |
| Hoạn Thư | Lam đậm | `#414E7B` |
| Vương Ông | Nâu đỏ | `#7A544B` |
| Vương bà | Tím than | `#525777` |
| Từ Hải | Xám, đai nâu | `#65696C`, `#604939` |
| Tú Bà | Cam | `#DA9945` |
| Mã Giám Sinh | Xanh rêu | `#38505A` |
| Sở Khanh | Trắng | `#E8E8E8` |
| Bạc Bà | Nâu đen | `#513935` |
| Bạc Hạnh | Xám nhạt | `#7B8084` |
| Giác Duyên | Nâu xám | `#7A6F6D` |
| Hồ Tôn Hiến | Lục quan (có bổ tử hình hạc trước ngực) | `#3B5749` |
| Lính | Áo xanh đen, mũ trụ xám có chóp đỏ | `#3A4050`, `#7C7F7E` |

## 7. Biểu cảm

### 7.1. Bảy biểu cảm bắt buộc (quy tắc C)

Ảnh mẫu ở [06_7-bieu-cam.png](06_7-bieu-cam.png). Mọi kích thước tính theo H. Trong bảng, "mày" là lông mày và "mắt" là tròng đen, trừ khi ghi rõ có lòng trắng.

| Mã | Biểu cảm | Lông mày | Mắt | Miệng | Hiệu ứng |
|---|---|---|---|---|---|
| `bt` | Bình thường | Cung nhẹ, nằm ngang ở 0.55 H | Oval 0.08 × 0.10 H | Gạch ngắn hoặc cung rất nhẹ, rộng 0.08 H | Má hồng nhạt |
| `vui` | Vui | Cung, nâng 0.01 H | Oval, hoặc híp thành nét cung ^ rộng 0.10 H | Cung cong lên, rộng 0.13 H, sâu 0.03 H. Cười lớn thì há miệng thấy lưỡi | Má hồng đậm hơn |
| `buon` | Buồn | Đầu trong nhướn lên 15–20° | Oval, mí trên sụp che 30 % | Cung cong xuống, rộng 0.10 H | |
| `gian` | Giận | Chữ V nghiêng 25–30°, dày gấp 1.5 lần | Hạ chiều cao còn 0.07 H, mí trên phẳng | Nghiến răng: khối 0.14 × 0.05 H, răng trắng có vạch dọc | Gân trán 0.08 H, màu `#77AED4`, ở góc trán phía sau |
| `ngac-nhien` | Ngạc nhiên | Nâng lên 0.04 H | Lòng trắng tròn 0.12 H, tròng đen 0.06 H | Chữ O, đường kính 0.05 H | |
| `so` | Sợ hãi | Nhướn lên, đầu trong cao hơn | Lòng trắng tròn 0.11 H, chấm đen 0.04 H | Méo, há nhỏ 0.08 × 0.04 H | Giọt mồ hôi 0.08 H, màu `#B8E3F1`, trên trán phía trước |
| `khoc` | Khóc | Nhướn lên 20° | Nhắm thành nét cung cong xuống | Há to 0.14 × 0.08 H, thấy lưỡi | 2 dòng lệ rộng 0.06 H, màu `#8FCADF`, từ mắt xuống tới cằm |

- **Số liệu đo được:** kích thước mắt, miệng và vị trí lấy từ phim gốc. Ba mã màu hiệu ứng là màu đo trực tiếp.
- **Số liệu quy ước:** góc lông mày và độ sụp mí là quy ước đặt ra để vẽ cho đồng nhất, ước lượng từ ảnh mẫu.
- **Ở góc 3/4:** mắt xa dùng cùng biểu cảm nhưng rộng bằng 90 % mắt gần. Dòng lệ bên mắt xa ngắn hơn và nằm sát mép trước.

### 7.2. Biểu cảm phụ (không bắt buộc)

Hình mẫu ở [03_bieu-cam.png](03_bieu-cam.png).

| Biểu cảm | Lông mày | Mắt | Miệng |
|---|---|---|---|
| Nhếch mép / gian | Một bên nhướn | Mí sụp nửa mắt | Lệch về một bên |
| Lạnh nhạt | Thẳng | Mí sụp nửa mắt | Một gạch ngang thẳng |

**Hồn ma** (Đạm Tiên, hồn người đã khuất): giữ nguyên tạo hình nhân vật, giảm độ đục còn khoảng 50–60 %, phủ tông xanh lạnh và thêm viền sáng mờ.

## 8. Cách đặt nhân vật trong khung hình (1080p)

| Cỡ cảnh | Chiều cao nhân vật | H | Đường mặt đất (tính từ mép trên khung) |
|---|---|---|---|
| Toàn cảnh nhóm (53:19) | 375 px (35 % chiều cao khung) | 195 px | y = 880 (81 %) |
| Trung cảnh (34:31) | 445 – 460 px (42 %) | 236 px | y = 940 (87 %) |

- Khi xếp hàng ngang, các nhân vật cách nhau (tính từ tâm) khoảng **1.2 – 1.3 H**; thân người này cách thân người kia chỉ 0.15 – 0.3 H.
- Mọi nhân vật trong cùng một cảnh **đứng chung một đường mặt đất**.
- Bóng dưới chân là hình elip rộng khoảng 1.2 lần đáy thân, cao khoảng 0.08 H, độ mờ khoảng 30 %.

## 9. Đặc điểm nhận dạng từng nhân vật

> Bảng này mô tả nhân vật của video gốc, dùng để **tránh vẽ giống**. Thiết kế của kênh theo quy tắc D.

| # | Nhân vật | Tóc / mũ | Trang phục | Đạo cụ, nét riêng |
|---|---|---|---|---|
| 1 | Thúy Kiều | 1 búi trên đỉnh đầu, mái chia giữa ôm lấy mặt | Áo giao lĩnh xanh ngọc, đai xám | Ngọc bội tròn trắng treo ở đai, đàn tỳ bà |
| 2 | Thúy Vân | 2 búi hai bên, trâm hoa trên đỉnh | Áo vàng kem | Má hồng rõ, mắt có mi, không có lòng trắng |
| 3 | Vương Quan | Búi nhỏ | Áo trắng xám nhạt | Cuộn sách giắt ở đai |
| 4 | Vương Ông | Khăn đen | Áo nâu đỏ | Râu dê nhọn và ria mép |
| 5 | Vương bà | Búi thấp sau gáy, có trâm | Áo tím than | Nét mặt hiền |
| 6 | Kim Trọng | Mũ khăn đen có dải buông phía sau | Áo lam | Quạt giắt ở đai |
| 7 | Đạm Tiên | Có hoa cài tóc | Áo trắng | Dạng hồn ma (xem mục 7) |
| 8 | Chung công | Tóc bạc chải ngược | Áo nâu | Râu dê, nếp nhăn |
| 9 | Lính sai nha / quân lính | Mũ trụ xám có chóp đỏ | Áo xanh đen | |
| 10 | Mụ mối | Tóc bạc búi | Áo nâu | Cầm muôi tím (dùng chung mẫu với Bạc Bà) |
| 11 | Mã Giám Sinh | Mũ đen cao | Áo xanh rêu | Lược giắt ở đai, mắt lim dim |
| 12 | Tú Bà | Trâm vàng xoè hình quạt | Áo cam, dáng chuông | Mặt phấn, má cam viền cứng, môi đỏ |
| 13 | Sở Khanh | Khăn trắng quấn đầu, búi tóc | Áo trắng | Quạt giấy, ria lún phún |
| 14 | Tay sai Tú Bà | Mũ trụ | Áo xanh đen | Râu quai nón |
| 15 | Thúc Sinh | Búi tóc nâu | Áo nâu nhạt | Mày rậm, mặt tròn |
| 16 | Thúc Ông | Tóc ngắn | Áo nâu đen | Ria mép rậm, mũi đỏ |
| 17 | Quan phủ | Mũ ô sa đen | Áo xám | Mày chữ V, ria mép |
| 18 | Hoạn Thư | Búi cao, trâm bạc hình hoa | Áo lam đậm | Cười nhếch mép |
| 19 | Hoạn bà | Tóc bạc trắng, trâm vàng | Áo xám | Nhiều nếp nhăn |
| 20 | Giác Duyên | Đầu trọc | Áo nâu xám | Chuỗi hạt, nếp nhăn ở khoé mắt |
| 21 | Bạc Bà | Tóc bạc búi | Áo nâu đen | Muôi tím |
| 22 | Bạc Hạnh | Tóc đen vuốt nhọn | Áo xám nhạt | Cười nhếch mép |
| 23 | Từ Hải | Búi tóc cao | Áo xám, đai nâu | Râu quai nón rậm, kiếm đeo sau lưng, thân to |
| 24 | Hồ Tôn Hiến | Mũ ô sa có cánh chuồn | Áo lục quan | Bổ tử hình hạc, râu dê |
| 25 | Thổ quan | Mũ trụ | Áo xanh đen | Ria mép |
| 26 | Ông lão hàng xóm | Tóc bạc | Áo nâu | Râu bạc dài |
| 27 | Nguyễn Du | | | Chỉ vẽ bóng đen, không có mặt |

## 10. Cách dựng một nhân vật mới (theo 8 bước)

1. **Chọn H.** Ví dụ H = 195 px cho cảnh toàn ở 1080p.
2. **Vẽ đầu** là một hình gần tròn rộng 1.10 H, cao 1 H.
3. **Đặt các đường mốc ngang trên mặt:** lông mày ở 0.55 H, mắt ở 0.65 H, mũi ở 0.74 H, miệng ở 0.83 H.
4. **Xoay mặt sang góc 3/4 hướng phải** (quy tắc A). Tính từ mép phải của đầu:
   - mắt xa ở 0.19 W, mũi ở 0.31 W, miệng ở 0.39 W, mắt gần ở 0.56 W
   - 1 tai ở 0.88 W, tức phía sau đầu
   - má hồng chỉ vẽ ở bên má gần
5. **Vẽ thân** cao 0.92 H, đáy rộng theo kiểu dáng đã chọn ở mục 3.
   - Không vẽ tay áo.
   - Kẻ đai ở 37 % (nữ) hoặc 53 % (nam) chiều cao thân.
   - Vạt áo chéo từ cổ xuống phía sau (sang trái).
6. **Viền ngoài** dày 2.5 % H, nét trong 1.5–2 % H, dùng màu `#1C1210`.
7. **Tô phẳng** theo bảng màu, thêm bóng elip dưới chân.
8. **Làm đủ 7 biểu cảm** theo mục 7.1 (quy tắc C). Nếu nhân vật có thao tác thì thêm **lớp bàn tay lơ lửng** riêng theo quy tắc B.

---

**Giới hạn của số liệu**
- Chỉ đo trực tiếp trên 8 nhân vật: Kiều, Vân, Kim Trọng, Từ Hải, Tú Bà, Giác Duyên, Mã Giám Sinh, Bạc Hạnh. Các nhân vật còn lại chỉ được đối chiếu bằng mắt.
- Với nhân vật đội mũ (Kim Trọng, Mã Giám Sinh), H được tính đến đỉnh mũ, nên tỉ lệ mắt của họ lệch khỏi khoảng chuẩn.
- Mã màu bị ảnh hưởng bởi ánh sáng của từng cảnh. Các màu trong bảng lấy ở cảnh ban ngày, chưa có lớp phủ màu.
- Số liệu góc 3/4 chỉ có 2 mẫu, cả hai đều đội mũ. Bàn tay lơ lửng chỉ có 1 mẫu (nắm tay của Kiều ở 28:37).
