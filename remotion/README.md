# Video Truyện Kiều (Remotion)

1920×1080, 30 khung/giây, khoảng 46 phút: 139 cảnh trong `kich-ban/storyboard.md`, dựng thành 446 khuôn hình.

## Xem thử

```bash
npm install
npm run xem
```

Mở http://localhost:3000. `TruyenKieu` là cả video; `MD`, `P1`, `H1` … `H10`, `LB`, `KT` là từng phần, tua nhẹ hơn.

## Các lệnh

| Lệnh | Việc |
| --- | --- |
| `npm run xem` | gom hình và tiếng mới nhất vào `public/`, rồi mở Studio |
| `npm run can-gio` | khớp lại lời đọc với file giọng; chạy khi đổi file trong `giong-doc/` hoặc sửa `kich-ban/loi-doc-tach/` |
| `npm run kiem-tra` | soát mã, soát đủ 139 cảnh, vẽ thử khung giữa của mọi cảnh (khoảng một phút, không xuất video) |
| `npm run anh-thu -- H5 H6-02b` | chụp ảnh tĩnh ghép thành bảng trong `out/anh-thu/`; `H6-02b@0.5` là một ảnh cỡ lớn ở giữa cảnh |
| `npm run am-thanh` | tạo nhạc và tiếng động tạm (không đè file đã có) |

`kiem-tra` và `anh-thu` cần trình duyệt chạy ẩn: đặt biến `CHROME` trỏ tới nó, không thì Remotion tự tải về.

## Cấu trúc

- `src/canh/`: nội dung từng cảnh, mỗi hồi một file. Muốn sửa cảnh nào thì tìm mã cảnh (ví dụ `H6-02b`).
- `src/thanh-phan/`: máy quay (`Canh`), nhân vật, đồ vật, chữ thơ, hiệu ứng, sơ đồ.
- `src/thanh-phan/NguoiKe.tsx`: người kể chuyện (P1 và KT). `PhongKe` là cả căn phòng, `NguoiKe` là riêng nhân vật trên giấy dó. Miệng tự nhép theo lời đọc; `tay` để vẫy, giơ ngón, mời; `doiNhin` để đổi hướng mắt.
- `src/du-lieu/`: file do lệnh sinh ra, không sửa tay.
- `am-thanh/`: nhạc và tiếng động tạm. Có bản thật thì thay file cùng tên; riêng `md-2-don-dap` nên dài ít nhất 22 giây.

## Cách viết một cảnh

- `tu`: mấy tiếng đầu của câu đọc; cảnh bắt đầu đúng lúc giọng đọc tới đó. `luc`, `ra`, `doi` cũng nhận chữ trong lời đọc,
  nên đổi giọng chỉ cần chạy lại `can-gio`. Số dương là giây tính từ đầu cảnh, số âm tính từ cuối cảnh.
- `may`: những khung mà cảnh cần thấy, `[x, y, độ phóng, mốc]`. Máy không đi hết đường này: `emMay` trong `Canh.tsx` chọn một khung chứa đủ các điểm rồi chỉ nhích nhẹ (phóng tối đa 4%, lia tối đa 40 px mỗi cảnh). Muốn cả phim động hơn hay tĩnh hơn thì sửa hằng số `MAY` ở đó.
- Nhân vật: `bc` là nét mặt, `huong` là hướng nhìn, `co` là cỡ, `x` và `y` là chỗ đặt chân.
- `nhac` (khai ở đầu mỗi hồi): nhạc, tiếng nhấn chạy qua nhiều cảnh, `tu` và `den` là `[mã cảnh, mốc]`. Hiện chỉ phần mở đầu dùng (`md-1`, `md-2`, `md-3`, `nhan-nhe`, `nhan-manh`).
- `tho: {x}`: dời vệt chữ thơ sang ngang, để tránh mặt trăng hoặc nhân vật.
