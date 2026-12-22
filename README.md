# Truyện Kiều – video kênh Coder Kể Chuyện

```
truyen-kieu/
├─ kich-ban/
│  ├─ kich-ban-loi-doc.md          bản lời đọc ĐANG DÙNG (kể theo trình tự truyện, 10 hồi, ≈43 phút)
│  ├─ loi-doc-tron.txt             lời đọc trơn, không ký hiệu
│  ├─ loi-doc-tach/                15 file để tạo giọng (ElevenLabs v4), đã thêm dấu ngắt nhịp và chỉ dẫn giọng; 00_ là file nghe thử
│  ├─ nhip-tho.md                  bảng nhịp đọc của toàn bộ thơ
│  └─ _ban-cu/                     bản đã bỏ, chỉ để tra lại (bản "10 lời hứa")
├─ nhan-vat/                       nhân vật của kênh (37 bản vẽ + bàn tay, xem nhan-vat/README.md)
│  └─ quy-tac-ve/                  QUY-TAC-VE-NHAN-VAT.md + spec.json + sơ đồ 01–06
├─ con-vat/                        5 con ngựa, chim én (xem con-vat/README.md)
├─ do-vat/                         đồ vật trong storyboard + công cụ vẽ (xem do-vat/README.md)
├─ giong-doc/                      file giọng đọc, cùng tên với file lời trong kich-ban/loi-doc-tach/
├─ remotion/                       dự án dựng video; xem thử: `npm run xem` (xem remotion/README.md)
├─ boi-canh/                       ảnh nền của kênh (đang làm mới từ đầu, tạo khi có bối cảnh đầu tiên)
└─ tham-khao/                      tư liệu từ video của kênh khác, chỉ để tham khảo
   ├─ video-goc_3BNohmGRH34.mp4    video gốc (53:40)
   ├─ phan-tich-loi-doc.md         phân tích lời đọc: nhịp, điểm lặng, kỹ thuật kể
   ├─ phan-tich-chu-hien-thi.md    chữ trên hình: câu thơ, thẻ tên, phông, nhịp hiện (+ ảnh minh hoạ)
   ├─ quy-tac-ve-video-goc.md      phong cách vẽ của video gốc (+ ảnh minh hoạ)
   ├─ boi-canh/                    30 bối cảnh, 48 khung hình + danh-sach-boi-canh.md
   └─ nhan-vat/                    28 nhân vật, biến thể Kiều, khung gốc
```

Quy ước đặt tên: chữ thường không dấu, nối bằng gạch ngang; biến thể đặt sau dấu gạch dưới
(`ten-boi-canh_dem.png`, `ten-nhan-vat_vui.svg`).
Bối cảnh mới: tạo `boi-canh/<ten-boi-canh>/`; công cụ dùng chung (nếu có) đặt ở `boi-canh/cong-cu/`.
Nhân vật mới: tạo `nhan-vat/<ten-nhan-vat>/`, vẽ theo `nhan-vat/quy-tac-ve/`.
# truyen-kieu
