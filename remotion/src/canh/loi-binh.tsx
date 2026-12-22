import {Canh, ChuTo, D, Giay, Hat, MatBan, N, QuangDen, type Hoi} from './chung';

const DEN = <QuangDen x={1600} y={420} r={420} manh={0.42} />;

export const LOI_BINH: Hoi = {
  ma: 'LB', ten: 'Lời bình', giong: ['13_loi-binh'], dau: 0.8,
  canh: [
    {id: 'LB-01a', tu: 'Vậy là chúng ta', hinh: (
      <Giay may={[[960, 540, 1.12], [960, 540, 1.02]]}><D ten="sach-truyen-kieu_mo" x={960} y={560} rong={1120} giua bong noi={3} /><Hat loai="hoa-dao" so={14} /></Giay>)},
    {id: 'LB-01b', tu: 'Nhìn lại cả câu', hinh: (
      <Giay>{([['ma-giam-sinh', 'tiền', 'Mã Giám Sinh có', 'có tiền', 440], ['hoan-thu', 'gia thế', 'Hoạn Thư có', 'có gia thế', 960], ['ho-ton-hien', 'quyền', 'Hồ Tôn Hiến có', 'có quyền', 1480]] as const).map(([ai, c, a, b, x], i) => <span key={ai}><N ai={ai} bongDen mo={0.22} khongBong x={x} y={820} co={0.96} huong={i === 2 ? 'trai' : 'phai'} ra={['mo', a]} /><N ai={ai} bc="gian-xao" x={x} y={820} co={0.96} huong={i === 2 ? 'trai' : 'phai'} vao="hien" luc={a} /><ChuTo chu={c} x={x} y={920} co={88} luc={b} vienDay={0} /></span>)}</Giay>)},
    {id: 'LB-01c', tu: 'Còn những người cưu', hinh: (
      <Giay>
        {([['ma-giam-sinh', 440], ['hoan-thu', 960], ['ho-ton-hien', 1480]] as const).map(([ai, x], i) => <N key={ai} ai={ai} bc="gian-xao" x={x} y={450} co={0.62} huong={i === 2 ? 'trai' : 'phai'} mo={0.55} khongBong />)}
        {([['thuy-van', 'một người em', 440], ['giac-duyen', 'một bà sư', 960], ['tu-hai', 'một kẻ bị', 1480]] as const).map(([ai, a, x], i) => <N key={ai} ai={ai} x={x} y={1000} co={0.86} huong={i === 2 ? 'trai' : 'phai'} vao="hien" luc={a} />)}
      </Giay>)},

    {id: 'LB-02a', tu: 'Và còn chính Kiều', hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[960, 570, 1.08], [960, 600, 1.35]]}><N ai="thuy-kieu" bc="buon" x={960} y={930} co={0.98} doi={[['nhưng nàng chưa', {bc: 'bt'}]]} /></Canh>)},
    {id: 'LB-02b', tu: 'Nàng khóc cho', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1100, 580, 1.2], [1140, 590, 1.3]]}><N ai="thuy-kieu" bc="khoc" x={1080} y={925} co={0.98} /><Hat loai="hoa-dao" so={12} /></Canh>)},
    {id: 'LB-02c', tu: 'Nàng bán mình vì', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[960, 590, 1.2], [960, 600, 1.32]]}><N ai="thuy-kieu" bc="buon" x={960} y={930} co={0.98} huong="trai" /></Canh>)},
    {id: 'LB-02d', tu: 'Nàng nhường người', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[930, 590, 1.18], [930, 600, 1.3]]}><N ai="thuy-van" bc="khoc" x={740} y={905} co={0.96} /><N ai="thuy-kieu" bc="khoc" x={1110} y={955} co={0.84} huong="trai" nghieng={-12} /><QuangDen x={1560} y={560} manh={0.4} /></Canh>)},
    {id: 'LB-02e', tu: 'Khi có quyền trong', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 580, 1.12], [1000, 590, 1.28]]}><N ai="thuy-kieu-phu-nhan" x={1190} y={940} co={0.94} huong="trai" tay={{dang: 'mo', dy: -70, luc: 'và tha cho'}} /><N ai="hoan-thu" bc="so" x={740} y={945} co={0.94} doi={[['từng hành hạ', {bc: 'ngac-nhien'}]]} /></Canh>)},

    {id: 'LB-03a', tu: 'Cụ Nguyễn Du khép', am: ['de-dem'], hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1100, 570, 1.12], [1180, 590, 1.28]]}><N ai="nguyen-du" x={1270} y={945} co={1.04} tay={{dang: 'cam', vat: 'but-long', vy: -60, vx: 10, dong: 'viet', dy: -60}} />{DEN}</Canh>)},
    {id: 'LB-03b', tu: 'Thiện căn ở tại', tho: {x: 1270}, am: ['de-dem'], hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[960, 540, 1.02], [980, 540, 1.1]]}><N ai="nguyen-du" x={1200} y={930} co={0.98} />{DEN}</Canh>)},
    {id: 'LB-03c', tu: 'Cái gốc của điều', am: ['de-dem'], hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1040, 590, 1.25], [1080, 600, 1.4]]}><N ai="nguyen-du" bc="vui" x={1350} y={945} co={1} huong="trai" />{DEN}<ChuTo chu="1 tâm = 3 tài" x={810} y={560} co={112} luc="Một chữ tâm" mau="#F1E4C6" vienDay={0} /></Canh>)},

    {id: 'LB-04a', tu: 'Tôi nghĩ câu này', hinh: (
      <Giay>{([['ma-giam-sinh', 'tài diễn kịch', 'Mã Giám Sinh có', 'tài diễn kịch', 440], ['so-khanh', 'tài ăn nói', 'Sở Khanh có', 'tài ăn nói', 960], ['ho-ton-hien', 'tài mưu lược', 'Hồ Tôn Hiến có', 'tài mưu lược', 1480]] as const).map(([ai, c, a, b, x], i) => <span key={ai}><N ai={ai} bongDen mo={0.22} khongBong x={x} y={820} co={0.96} huong={i === 2 ? 'trai' : 'phai'} ra={['mo', a]} /><N ai={ai} bc="gian-xao" x={x} y={820} co={0.96} huong={i === 2 ? 'trai' : 'phai'} vao="hien" luc={a} /><ChuTo chu={c} x={x} y={920} co={72} mau="#2B1B14" luc={b} vienDay={0} /></span>)}</Giay>)},
    {id: 'LB-04b', tu: 'Họ không thiếu tài', hinh: (
      <Giay>{([['ma-giam-sinh', 440], ['so-khanh', 960], ['ho-ton-hien', 1480]] as const).map(([ai, x], i) => <N key={ai} ai={ai} bc="gian-xao" x={x} y={1010} co={0.86} huong={i === 2 ? 'trai' : 'phai'} mo={0.5} khongBong />)}<ChuTo chu="tâm" x={960} y={280} co={280} luc="một chữ tâm" vienDay={0} /></Giay>)},
    {id: 'LB-04c', tu: 'Còn Kiều tài sắc', hinh: (
      <Giay may={[[960, 540, 1.02], [900, 560, 1.12]]}><N ai="thuy-kieu" bc="buon" x={720} y={960} co={1.2} doi={[['Thứ giữ cho nàng', {bc: 'bt'}], ['chính là chữ', {bc: 'vui'}]]} /><ChuTo chu="tâm" x={1310} y={540} co={330} luc="chữ tâm" vienDay={0} /><Hat loai="hoa-dao" so={14} /></Giay>)},
    {id: 'LB-05', lang: 12, langTho: ['Thiện căn ở tại lòng ta', 'Chữ tâm kia mới bằng ba chữ tài'], tho: {x: 1260}, am: ['de-dem'], hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1000, 430, 1.2], [960, 440, 1.1]]} phu={<MatBan toi y={640}><D ten="giay-viet_viet-do" x={820} y={1080} rong={640} xoay={-2} bong /><D ten="but-long" x={1240} y={1010} rong={210} bong /><QuangDen x={1560} y={520} r={560} manh={0.35} /></MatBan>} />)},
  ],
};
