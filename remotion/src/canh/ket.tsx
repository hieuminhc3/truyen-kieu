import {BienKenh, D, Giay, Hat, KhungBinhLuan, N, NguoiKe, NutDangKy, PhongKe, type Hoi} from './chung';

// Kiều và Kim Trọng nhỏ xíu đứng trên bàn, chào cùng người kể
const HaiNguoi = () => <><N ai="thuy-kieu" bc="vui" x={672} y={905} co={0.42} tay={{dang: 'mo', dy: -90, dong: 'phay'}} /><N ai="kim-trong" bc="vui" x={1250} y={905} co={0.43} huong="trai" tay={{dang: 'mo', dy: -90, dong: 'phay'}} /></>;

export const KET: Hoi = {
  ma: 'KT', ten: 'Kết', giong: ['14_ket'], dau: 0.8,
  canh: [
    // sách đang mở trên bàn, đọc hết thì gấp lại
    {id: 'KT-01a', tu: 'Đó là toàn bộ', hinh: (
      <PhongKe sachKieu sachTu="mười lăm năm" bien doiNhin={[[0, 0, 0.8], ['câu chuyện về', 0, 0]]}>
        <div style={{position: 'absolute', inset: 0, transform: 'scale(1, .5)', transformOrigin: '950px 905px'}}><D ten="sach-truyen-kieu_mo" x={950} y={925} rong={620} bong ra="mười lăm năm" /></div>
      </PhongKe>)},
    {id: 'KT-01b', tu: 'Tôi rất muốn nghe', hinh: (
      <Giay may={[[960, 540, 1]]}><NguoiKe x={450} y={830} co={1.06} tay={[{dang: 'moi', luc: 'Trong cả câu chuyện', ra: 'Và cái kết'}, {dang: 'chi', luc: 'Hãy để lại'}]} doiNhin={[['Trong cả câu chuyện', 1, -0.5], ['Kiều tha cho', 1, -0.2], ['Và cái kết', 1, 0.1], ['Hãy để lại', 0, 0]]} />
        <KhungBinhLuan cau={[['Trong cả câu chuyện', 'Đoạn nào làm bạn nhớ nhất?'], ['Kiều tha cho', 'Kiều tha Hoạn Thư: đúng hay sai?'], ['Và cái kết', 'Cái kết tri kỷ: có hậu, hay là buồn?']]} /></Giay>)},
    {id: 'KT-01c', tu: 'Nếu thấy video này', hinh: (
      <Giay may={[[960, 540, 1]]}><Hat loai="hoa-dao" so={14} /><NguoiKe x={520} y={830} co={1.06} tay={{dang: 'moi', luc: 'hãy bấm đăng'}} doiNhin={[['hãy bấm đăng', 1, -0.3], ['để nghe tiếp', 0, 0]]} /><BienKenh x={1290} y={430} co={1.25} luc={0.3} /><NutDangKy luc="hãy bấm đăng" x={1290} y={650} /></Giay>)},
    {id: 'KT-01d', tu: 'Hẹn gặp lại các', them: 0.8, hinh: <PhongKe sachKieu bien tay={{dang: 'vay', luc: 0.1}}><HaiNguoi /></PhongKe>},
    {id: 'KT-02', lang: 5, nhac: 'nhac-ket', hinh: <PhongKe im sachKieu bien may={[[960, 540, 1], [960, 540, 1.04]]} tay={{dang: 'vay', ra: 2.2}}><HaiNguoi /></PhongKe>},
  ],
};
