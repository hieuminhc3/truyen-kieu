import {Canh, CanhDao, CanhLieu, ChuTo, D, RotRuou, Hat, Hien, LapLanh, LopPhu, ManDen, N, Ngua, QuangDen, Suong, VienToi, type Hoi} from './chung';

export const MO_DAU: Hoi = {
  ma: 'MD', ten: 'Mở đầu', giong: ['01_mo-dau'], dau: 0.9,
  nhac: [
    {ten: 'md-1-em-dem', tu: ['MD-01a'], den: ['MD-02a'], to: 0.07, vao: 0.4, ra: 0.5},
    // dồn dần, rồi tắt hẳn trước "chết đứng giữa trận": chỉ còn giọng đọc
    {ten: 'md-2-don-dap', tu: ['MD-02a'], den: ['MD-02h', 'chết đứng giữa trận'], to: 0.06, ra: 0.15},
    {ten: 'md-3-di-tim', tu: ['MD-03', 0.3], den: ['MD-04', -0.05], to: 0.08, vao: 0.5, ra: 1.2},
    // tiếng nhấn duy nhất của cả đoạn
    {ten: 'nhan-manh', tu: ['MD-02h'], to: 0.14, giay: 4},
  ],
  canh: [
    // lia từ cành đào sang Kiều
    {id: 'MD-01a', tu: 'Năm mười lăm tuổi', hinh: (
      <><Canh nen="vuon-nha-vuong_ngay" may={[[640, 420, 1.45, 0], [960, 640, 1.5, 'người con gái đẹp'], [960, 640, 1.56, -0.01]]}>
        <N ai="thuy-kieu" bc="vui" x={960} y={915} co={1.05} /><Hat loai="hoa-dao" so={26} />
      </Canh><ManDen tu={1} den={0} tre={0.2} giay={0.6} /></>)},
    // hoa vươn tới rồi rũ xuống, liễu nghiêng sang rồi quay đi
    {id: 'MD-01b', tu: 'Đẹp đến mức', vao: 'cat', hinh: (
      <><div style={{position: 'absolute', inset: 0, filter: 'blur(5px)', transform: 'scale(1.03)'}}><Canh nen="vuon-nha-vuong_ngay" may={[[1000, 560, 1.5], [1000, 560, 1.36]]} /></div>
        <Canh mau="transparent" may={[[960, 540, 1.1], [960, 540, 1]]}>
          <N ai="thuy-kieu" bc="vui" x={960} y={1060} co={1.54} doi={[['theo lời người', {huong: 'trai'}], ['ghen liễu phải', {huong: 'phai'}]]} />
          <CanhDao x={-60} y={430} ghen="phải ghen" /><CanhLieu x={1600} hon="phải hờn" /><Hat loai="hoa-dao" so={12} /><Hat loai="hoa-dao" so={34} luc="phải ghen" co={1.5} />
        </Canh></>)},
    {id: 'MD-01c', tu: 'Cô đàn hay', hinh: (
      <Canh nen="phong-khue_ngay" may={[[760, 590, 1.4], [1010, 590, 1.4]]}>
        <N ai="thuy-kieu" bc="vui" x={920} y={920} co={1.1} tay={{dang: 'gay-dan', vat: 'dan-cua-kieu', vx: -40, vy: 60, vxoay: 18, dx: -120, dy: 40, vco: 0.8, dong: 'gay'}} />
        <Hat loai="bui" so={16} />
      </Canh>)},
    {id: 'MD-01d', tu: 'và vừa thề nguyền', hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 640, 1.42], [960, 500, 1.04]]}>
        <N ai="thuy-kieu" bc="vui" x={690} y={915} co={1.1} /><N ai="kim-trong" bc="vui" x={1230} y={915} co={1.1} huong="trai" />
        <QuangDen x={960} y={150} r={330} mau="240,238,205" manh={0.45} /><Hat loai="hoa-dao" so={16} />
      </Canh>)},

    // hai lần bán, hai chồng tiền rơi xuống
    {id: 'MD-02a', tu: 'Rồi trong mười lăm năm', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_dem" may={[[820, 600, 1.3], [1060, 620, 1.3]]}>
        <N ai="tu-ba" bc="gian-xao" x={1330} y={925} co={0.98} huong="trai" vao="phai" luc="sau đó cô" /><N ai="thuy-kieu" bc="buon" x={800} y={930} co={1.05} />
        <D ten="dong-tien_chong" x={1010} y={955} co={2.1} luc="bán vào lầu" kieu="roi" /><D ten="dong-tien_chong" x={1090} y={1000} co={2.1} luc="hai lần hai" kieu="roi" />
        <QuangDen x={450} y={270} /><QuangDen x={1475} y={270} />
      </Canh>)},
    {id: 'MD-02b', tu: 'Hai lần tìm đến', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_dem" loc="toi" may={[[960, 640, 1.3, 0], [930, 700, 1.75, 0.35], [930, 705, 1.85, -0.01]]}>
        <N ai="thuy-kieu" bc="khoc" x={900} y={930} co={1.05} /><D ten="dao-cua-kieu" x={1160} y={950} co={1.1} xoay={38} />
      </Canh>)},
    // Kiều còn mừng, chỉ người xem thấy Sở Khanh lộ mặt
    {id: 'MD-02c', tu: 'Bị lừa bởi', vao: 'cat', hinh: (
      <Canh nen="duong-dem" may={[[800, 610, 1.22], [1040, 620, 1.3]]}>
        <Ngua ngua="ngua-so-khanh" x={1350} y={950} co={0.95} />
        <N ai="thuy-kieu" bc="vui" x={620} y={945} /><N ai="so-khanh" bc="vui" x={960} y={945} co={1.05} huong="trai" doi={[['cô trốn thoát', {huong: 'phai', bc: 'gian-xao'}]]} /><Suong manh={0.3} />
      </Canh>)},
    {id: 'MD-02d', tu: 'Bị người vợ cả', vao: 'cat', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[1120, 600, 1.25], [860, 610, 1.3]]}>
        <N ai="hoan-thu" bc="gian-xao" x={1200} y={925} co={1.08} huong="trai" tay={{dang: 'chi', dy: -60, dx: -10}} />
        <N ai="thuy-kieu" bc="so" x={720} y={930} co={1.02} doi={[[0, {x: 760, giay: 1.2}]]} phu={<LopPhu ten="day-troi-quan-nguoi" />} ra={['mo', 'làm con hầu']} />
        <N ai="thuy-kieu-hoa-no" bc="buon" x={760} y={930} co={1.02} vao="hien" luc="làm con hầu" />
      </Canh>)},
    {id: 'MD-02e', tu: 'phải đứng rót rượu', vao: 'cat', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[1000, 620, 1.22], [1000, 640, 1.36]]}>
        <N ai="hoan-thu" bc="gian-xao" x={1500} y={890} co={0.92} huong="trai" />
        <N ai="thuc-sinh" bc="so" x={1160} y={940} co={1.08} huong="trai" /><N ai="thuy-kieu-hoa-no" bc="buon" x={530} y={940} co={1.08} />
        <RotRuou x={925} y={815} />
      </Canh>)},
    // cận mặt phu nhân, lùi ra thấy ghế cao và Từ Hải
    {id: 'MD-02f', tu: 'Có lúc cô ngồi', vao: 'cat', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[810, 330, 2.15, 0], [1040, 420, 1.3, 'tay anh hùng'], [1040, 430, 1.24, -0.01]]}>
        <N ai="thuy-kieu-phu-nhan" bc="bt" x={960} y={478} co={0.62} khongBong /><N ai="tu-hai" bc="bt" x={1420} y={705} co={0.8} huong="trai" />
      </Canh>)},
    {id: 'MD-02g', tu: 'xử tội từng kẻ', vao: 'cat', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 560, 1.02, 0], [960, 580, 1.14, 0.3], [960, 585, 1.18, -0.01]]}>
        <N ai="thuy-kieu-phu-nhan" bc="gian" x={960} y={478} co={0.62} khongBong />
        <N ai="tu-ba" bc="so" x={560} y={985} co={0.86} vao="roi" luc={0.12} /><N ai="ma-giam-sinh" bc="so" x={1360} y={985} co={0.86} huong="trai" vao="roi" luc="tội từng kẻ" /><N ai="so-khanh" bc="so" x={960} y={1010} co={0.86} vao="roi" luc="từng kẻ đã" />
      </Canh>)},
    // Từ Hải còn nhận ra được trong bóng tối; lùi máy tới lúc thấy Kiều
    {id: 'MD-02h', tu: 'Rồi cũng chính cô', vao: 'cat', hinh: (
      <Canh nen="chien-truong" may={[[1010, 640, 1.55, 0], [1010, 640, 1.5, 'chồng ra hàng'], [900, 570, 1.08, 'chồng chết đứng'], [900, 565, 1.04, -0.01]]}>
        <Suong mau="112,100,92" manh={0.7} y={700} />
        <QuangDen x={1040} y={420} r={520} mau="255,196,120" manh={0.55} />
        <div style={{position: 'absolute', inset: 0, filter: 'brightness(.34) saturate(.7)'}}><N ai="tu-hai" bc="gian" dung x={1040} y={910} co={1.05} phu={<LopPhu ten="mui-ten-tren-nguoi" luc="hàng để tận" />} /></div>
        <Hien luc="khuyên chồng ra" ra="tận mắt nhìn"><Hat loai="mua-ten" so={22} /></Hien>
        <Suong mau="150,136,122" manh={0.5} y={900} cao={380} nhanh={1.6} />
        <N ai="thuy-kieu-phu-nhan" bc="khoc" x={440} y={1010} co={0.92} vao="trai" luc="để tận mắt" /><VienToi manh={0.7} />
      </Canh>)},

    {id: 'MD-03', tu: 'Còn chàng thư sinh', hinh: (
      <Canh nen="duong-hoang-hon" may={[[900, 620, 1.3], [960, 550, 1.02]]}>
        <N ai="kim-trong" bc="buon" x={800} y={740} co={0.5} doi={[[0.1, {x: 960, y: 680, co: 0.42, giay: 5}]]} /><Hat loai="la-phong" so={14} co={1.2} />
      </Canh>)},
    {id: 'MD-04', tu: 'Cô gái đó', them: 1.2, hinh: (
      <Canh nen="song-dem" may={[[1060, 560, 1.12], [960, 540, 1.04]]}>
        <LapLanh x={1500} y={560} /><N ai="thuy-kieu" bc="bt" x={1360} y={822} co={0.85} khongBong huong="trai" /><D ten="thuyen" x={1140} y={960} co={0.95} noi={3} /><Suong manh={0.3} y={760} />
        <ChuTo chu="Vương Thúy Kiều" x={655} y={300} co={160} mau="#F8EBCB" vienDay={0} luc="Vương Thúy Kiều" />
      </Canh>)},
  ],
};
