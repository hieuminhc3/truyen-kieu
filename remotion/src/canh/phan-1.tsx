import {BeDau, Canh, ChuTo, D, DenDan, GhiChu, Giay, Hat, HoiTuong, MatBan, N, Ngua, NguoiKe, PhongKe, QuangDen, Suong, TayViet, type Hoi} from './chung';

const Den = ({tat}: {tat?: string | number}) => <QuangDen x={1600} y={420} r={420} manh={0.42} tat={tat} />;

export const PHAN_1: Hoi = {
  ma: 'P1', ten: 'Lời chào và người viết', giong: ['02_loi-chao-va-nguyen-du'], dau: 0.8,
  canh: [
    // người kể chào, giới thiệu kênh rồi đưa cuốn Truyện Kiều ra
    {id: 'P1-01a', tu: 'Xin chào các bạn', hinh: (
      <PhongKe bien="kênh Coder" doiNhin={[['Hôm nay tôi muốn', 0, 0], ['Truyện Kiều', -1, -0.2]]} tay={{dang: 'vay', luc: 0.1, ra: 'kênh Coder'}}>
        <D ten="sach-truyen-kieu_dong" x={330} y={420} rong={800} giua bong luc="Truyện Kiều" kieu="nay" />
      </PhongKe>)},
    {id: 'P1-01b', tu: 'Video sẽ hơi dài', hinh: (
      <PhongKe may={[[960, 540, 1], [960, 520, 1.05]]} bien tay={[{dang: 'chi', luc: 'nên tôi chia', ra: 'mỗi hồi khép'}, {dang: 'moi', luc: 'cứ coi như'}]}>
        <D ten="sach-truyen-kieu_dong" x={330} y={420} rong={800} giua bong ra="Các bạn cứ coi" /><D ten="chen-tra" x={1240} y={905} rong={150} bong luc="Các bạn cứ coi" />
      </PhongKe>)},

    {id: 'P1-02a', tu: 'Trước khi mở truyện', hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1050, 560, 1.12], [1120, 580, 1.24]]}>
        <N ai="nguyen-du" bc="bt" x={1290} y={945} co={1.1} the="Nguyễn Du" theLuc="phải nói đôi chút" tay={{dang: 'cam', vat: 'but-long', vy: -60, vx: 10, dong: 'viet', dy: -60}} /><Den />
        <GhiChu chu="1765 – 1820" x={1150} y={235} co={46} luc="Nguyễn Du sinh năm" /><GhiChu chu="Tiên Điền · Nghi Xuân · Hà Tĩnh" x={1150} y={325} co={36} luc="Quê ông ở làng" />
      </Canh>)},
    {id: 'P1-02b', tu: 'Nhưng tuổi thơ ông', hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1250, 640, 1.5], [1180, 600, 1.3]]}><N ai="nguyen-du" bc="buon" x={1180} y={945} co={1.1} huong="trai" /><Den /></Canh>)},
    {id: 'P1-02c', tu: 'Lớn lên thì đúng lúc', hinh: (
      <Canh nen="chien-truong" loc="xam" may={[[700, 540, 1.15], [1220, 540, 1.15]]}><Suong mau="130,118,108" manh={0.55} /></Canh>)},
    {id: 'P1-02d', tu: 'Có khoảng mười năm', hinh: (
      <Canh nen="duong-hoang-hon" may={[[860, 600, 1.15], [1000, 600, 1.15]]}>
        <N ai="nguyen-du" bc="buon" x={520} y={905} co={0.95} doi={[[0.2, {x: 1330, giay: 9.5}]]} /><Hat loai="la-phong" so={26} gio={3} /><Suong mau="225,190,140" manh={0.3} y={860} cao={320} nhanh={2.4} />
        <ChuTo chu="mười năm gió bụi" x={960} y={215} co={92} luc="mười năm gió bụi" />
      </Canh>)},
    {id: 'P1-02e', tu: 'Về sau ông ra làm quan', hinh: (
      <Canh nen="duong-hoang-hon" may={[[960, 660, 1.35], [960, 600, 1.15]]}>
        <Ngua ngua="ngua-su-bo" ai="su-gia" bc="bt" x={1060} y={700} co={0.4} di={{toi: 1010, toiY: 580, toiCo: 0.22, giay: 9}} />
        <Ngua ngua="ngua-su-bo" ai="nguyen-du" bc="bt" x={840} y={790} co={0.56} di={{toi: 930, toiY: 625, toiCo: 0.3, giay: 9}} />
        <Ngua ngua="ngua-su-bo" ai="su-gia" bc="vui" x={560} y={900} co={0.72} di={{toi: 850, toiY: 690, toiCo: 0.38, giay: 9}} />
        <GhiChu chu="1813 · chánh sứ sang nhà Thanh" x={960} y={235} co={44} luc="được cử làm chánh sứ" />
      </Canh>)},
    {id: 'P1-02f', tu: 'Năm một nghìn tám trăm hai mươi khi đang', hinh: (
      <><Canh nen="thu-phong-nguyen-du_dem" may={[[1300, 560, 1.35], [1440, 580, 1.55]]}><Den tat="qua đời" /></Canh><DenDan luc="và qua đời" giay={0.9} toi={0.6} /></>)},

    {id: 'P1-03a', tu: 'Nói cách khác', hinh: (
      <Canh nen="duong-hoang-hon" may={[[900, 700, 1.95], [960, 580, 1.12]]}><N ai="nguyen-du" bc="buon" x={840} y={915} co={1.05} /><Hat loai="la-phong" so={16} gio={2} /></Canh>)},
    // dặn người xem nhớ chi tiết này
    {id: 'P1-03b', tu: 'Các bạn giữ giùm', hinh: (
      <PhongKe may={[[960, 540, 1], [940, 520, 1.05]]} tay={{dang: 'chi', luc: 0.1}} doiNhin={[['chi tiết này', -1, -0.4], ['vì sao cuốn truyện', 0, 0]]}>
        <HoiTuong x={400} y={330} r={235} luc="chi tiết này"><Canh rong={470} cao={470} nen="duong-hoang-hon" may={[[960, 620, 0.8], [960, 620, 0.86]]}><N ai="nguyen-du" bc="buon" x={960} y={1000} co={1.2} /></Canh></HoiTuong>
      </PhongKe>)},

    {id: 'P1-04a', tu: 'Giờ đến câu hỏi', hinh: (
      <Giay may={[[960, 540, 1]]}><ChuTo chu="Truyện Kiều" x={960} y={190} co={150} luc="Truyện Kiều" vienDay={0} />
        <ChuTo chu="của Trung Quốc" x={500} y={365} co={92} mau="#2B1B14" luc="Trung Quốc" vienDay={0} /><ChuTo chu="hay" x={940} y={365} co={78} mau="#7A5A3A" luc="hay của Việt Nam" vienDay={0} /><ChuTo chu="của Việt Nam?" x={1370} y={365} co={92} mau="#2B1B14" luc="Việt Nam" vienDay={0} />
        <NguoiKe x={960} y={925} co={0.9} doiNhin={[['Trung Quốc', -1, -0.3], ['Việt Nam', 1, -0.3]]} />
      </Giay>)},
    {id: 'P1-04b', tu: 'Câu trả lời thật thà', hinh: (
      <Giay><D ten="sach-kim-van-kieu-truyen" x={640} y={500} rong={500} giua bong luc={0.3} kieu="nay" />
        <div style={{position: 'absolute', left: 1050, top: 210, width: 440, height: 570, border: '4px dashed rgba(110,28,23,.5)', borderRadius: 8}} />
        <ChuTo chu="?" x={1270} y={495} co={220} mau="rgba(110,28,23,.55)" vienDay={0} />
        <GhiChu chu="Kim Vân Kiều truyện" x={640} y={868} co={46} luc="tên là Kim Vân Kiều" /><GhiChu chu="Thanh Tâm Tài Nhân" x={640} y={950} co={36} luc="Thanh Tâm Tài Nhân" />
      </Giay>)},

    {id: 'P1-05a', tu: 'Chuyện này giống như', hinh: (
      <Giay may={[[960, 540, 1.0], [960, 560, 1.12]]}>
        <D ten="khuc-go-buc-tuong_1-khuc-go" x={960} y={1000} rong={620} bong ra="rồi chạm nó" /><D ten="khuc-go-buc-tuong_2-pha-thao" x={960} y={1000} rong={620} bong luc="rồi chạm nó" ra="Gỗ là của rừng" />
        <D ten="khuc-go-buc-tuong_3-thanh-hinh" x={960} y={1000} rong={620} bong luc="Gỗ là của rừng" ra="nhưng bức tượng là" /><D ten="khuc-go-buc-tuong_4-hoan-thien" x={960} y={1000} rong={620} bong luc="nhưng bức tượng là" />
      </Giay>)},
    {id: 'P1-05b', tu: 'Nguyễn Du đã nhận về', hinh: (
      <Giay><D ten="sach-kim-van-kieu-truyen" x={520} y={500} rong={400} giua bong /><MuiTen /><D ten="sach-truyen-kieu_dong" x={1380} y={500} rong={700} giua bong luc="chuyển toàn bộ" kieu="nay" />
        <GhiChu chu="lục bát · 3.254 câu" x={1380} y={860} co={52} luc="ba nghìn hai trăm" /><GhiChu chu="văn xuôi" x={520} y={860} co={42} luc={0.6} />
      </Giay>)},
    {id: 'P1-05c', tu: 'Kết quả là', hinh: (
      <Giay may={[[960, 540, 1.02], [1100, 540, 1.16]]}><D ten="sach-kim-van-kieu-truyen" x={520} y={540} rong={340} giua bong mo={0.45} /><D ten="sach-truyen-kieu_dong" x={1240} y={520} rong={880} giua bong /><Hat loai="hoa-dao" so={14} luc="kiệt tác" /></Giay>)},
    {id: 'P1-05d', tu: 'Cốt truyện là đi mượn', them: 0.5, hinh: (
      <Giay may={[[960, 540, 1]]}><NguoiKe x={1570} y={850} co={1.0} doiNhin={[[0.3, -0.9, -0.2], ['linh hồn', 0, 0]]} /><ChuTo chu="Cốt truyện là đi mượn." x={680} y={330} co={92} mau="#2B1B14" vienDay={0} /><ChuTo chu="Thơ là của Nguyễn Du." x={680} y={520} co={100} mau="#6E1C17" vienDay={0} luc="Nhưng thơ" /><ChuTo chu="Linh hồn là của người Việt." x={680} y={715} co={106} vienDay={0} luc="và linh hồn" /></Giay>)},

    {id: 'P1-06a', tu: 'Tác phẩm có tên chữ', hinh: (
      <Giay may={[[960, 540, 1.02], [960, 520, 1.12]]}><D ten="sach-doan-truong-tan-thanh" x={960} y={480} rong={540} giua bong /><GhiChu chu="Đoạn trường tân thanh" x={960} y={868} co={54} luc="Đoạn trường tân thanh" /><GhiChu chu="tiếng kêu mới về nỗi đau đứt ruột" x={960} y={955} co={36} luc="nghĩa là tiếng kêu" /></Giay>)},
    {id: 'P1-06b', tu: 'Và cụ mở đầu', tho: {x: 930}, hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1300, 430, 1.4], [1360, 440, 1.5]]} phu={<MatBan toi y={690}><D ten="nghien-muc" x={1500} y={900} rong={330} /><D ten="giay-viet_viet-do" x={900} y={1090} rong={760} xoay={-2} /><TayViet x={990} y={830} co={0.85} da="nam" /></MatBan>}><Den /></Canh>)},

    {id: 'P1-07a', tu: 'Một kiếp người trăm năm', hinh: <Giay vien={false}><BeDau dang="Đi qua một cuộc" rut="biển hóa thành" /></Giay>},
    {id: 'P1-07b', tu: 'Cuộc bể dâu ấy', hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1200, 600, 1.3], [1240, 660, 1.6]]}><N ai="nguyen-du" bc="buon" x={1270} y={945} co={1.1} /><Den /></Canh>)},
    {id: 'P1-08', lang: 10, tho: {x: 1120}, langTho: ['Trải qua một cuộc bể dâu', 'Những điều trông thấy mà đau đớn lòng'], nhac: 'nhac-lang-2', hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1182, 640, 1.3], [1200, 600, 1.25]]}><Den /></Canh>)},
  ],
};

function MuiTen() {
  return <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><path d="M770 505C830 485 880 520 950 500M950 500L918 474M950 500L922 530" stroke="#6E1C17" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
