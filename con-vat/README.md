# Con vật

Mỗi món một thư mục, có PNG nền trong suốt (cạnh dài 1400 px) và SVG. Tên file: `<mã>.png` hoặc `<mã>_<biến-thể>.png`.
Xem nhanh cả bộ ở [_bang-tong-hop.png](_bang-tong-hop.png).

## Ghép đúng cỡ với nhân vật

Các ảnh phóng to hết khung để quay cận. Muốn đặt cạnh nhân vật thì thu nhỏ theo hệ số trong [ti-le.json](ti-le.json):
**tỉ lệ của hình = tỉ lệ đang đặt cho nhân vật × hệ số**.

| Con vật | Mã | Cảnh |
|---|---|---|
| Ngựa trắng của Kim Trọng | `ngua-kim-trong` | H1-10, H2-07, H9-01 |
| Ngựa của Sở Khanh | `ngua-so-khanh` | MD-02, H4-12 |
| Ngựa của Từ Hải | `ngua-tu-hai` | H6-07, H6-09 |
| Ngựa đoàn sứ bộ | `ngua-su-bo` | P1-02 |
| Ngựa của Thúc Sinh | `ngua-thuc-sinh` | H5-04 |
| Chim én | `chim-en` | H1-05 |

- Ngựa có 4 dáng: `dung`, `buoc-1`, `buoc-2`, `phi`. Đổi qua lại `buoc-1` và `buoc-2` thì ngựa bước đi.
- Chim én có 3 nhịp: `canh-len`, `canh-xuong`, `luon`.
- **Cho người cưỡi ngựa:** đặt nhân vật ở lớp **sau** con ngựa. Lưng ngựa sẽ che đáy thân. Tính theo cỡ gốc của ảnh nhân vật: đáy khung nhân vật cao hơn đáy khung ngựa khoảng 390 px, tâm nhân vật lệch trái so với tâm khung ngựa khoảng 95 px.

Công cụ vẽ nằm ở `../do-vat/cong-cu/`.
