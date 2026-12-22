import {Canh, D, GhiChu, Hat, MatBan, N, Ngua, QuangDen, SoDoanTruong, Suong, TayCan, TayViet, Tieng, VienToi, type Hoi} from './chung';

const Trang = ({x = 960, y = 150, r = 330}: {x?: number; y?: number; r?: number}) => <QuangDen x={x} y={y} r={r} mau="240,238,205" manh={0.42} />;
const DEN_PK = <QuangDen x={1562} y={400} r={330} />;

export const HOI_2: Hoi = {
  ma: 'H2', so: 'Hồi 2', ten: 'Lời thề dưới trăng', giong: ['04_hoi-2_loi-the-duoi-trang'], dau: 3, the: true,
  canh: [
    {id: 'H2-01', tu: 'Đêm hôm ấy về nhà', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[1100, 580, 1.15], [1140, 620, 1.42]]}><N ai="thuy-kieu" bc="buon" x={1170} y={925} co={1.05} huong="trai" />{DEN_PK}</Canh>)},

    {id: 'H2-02a', tu: 'Trong mơ', hinh: (
      <Canh nen="mo-dam-tien_suong-mu" loc="mo" may={[[960, 590, 1.1], [1000, 600, 1.22]]}><N ai="dam-tien-hon-ma" bc="buon" x={1230} y={905} co={1} huong="trai" vao="hien" luc={0.5} mo={0.88} /><N ai="thuy-kieu" bc="so" x={720} y={935} co={1} /><Suong manh={0.7} /></Canh>)},
    {id: 'H2-02b', tu: 'tên của Kiều đã có', hinh: <><SoDoanTruong hien={0.3} /><VienToi manh={0.55} /></>},
    {id: 'H2-02c', tu: 'Hai người là cùng', hinh: (
      <Canh nen="mo-dam-tien_suong-mu" loc="mo" may={[[1000, 600, 1.3], [980, 600, 1.38]]}><N ai="dam-tien-hon-ma" bc="buon" x={1150} y={920} co={1} huong="trai" mo={0.88} ra={['mo', -0.9]} /><N ai="thuy-kieu" bc="so" x={810} y={935} co={1} /><Suong manh={0.8} /></Canh>)},
    {id: 'H2-02d', tu: 'Kiều giật mình tỉnh dậy', vao: 'cat', am: ['de-dem'], hinh: (
      <><Canh nen="phong-khue_dem" may={[[800, 640, 1.7], [820, 620, 1.45]]}><N ai="thuy-kieu" bc="so" x={800} y={925} co={1.05} doi={[['nước mắt ướt gối', {bc: 'khoc'}]]} />{DEN_PK}</Canh><Tieng ten="vut" to={0.25} /></>)},
    {id: 'H2-02e', tu: 'Cuốn sổ đoạn trường ấy', hinh: <><SoDoanTruong may={[[950, 480, 1.35], [960, 540, 1.02]]} /><VienToi manh={0.6} /></>},

    {id: 'H2-03a', tu: 'Còn Kim Trọng', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[1010, 620, 1.35], [980, 600, 1.2]]}><N ai="kim-trong" bc="buon" x={860} y={925} co={1.02} doi={[['tương tư đến gầy', {x: 1130, giay: 2.4}]]} /></Canh>)},
    {id: 'H2-03b', tu: 'thuê ngay một căn', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[1000, 560, 1.15], [1000, 450, 1.7]]}><N ai="kim-trong" bc="buon" x={1000} y={860} co={0.86} catY={424} khongBong doi={[[0.8, {y: 655, giay: 0.6}], ['chỉ cách một bức tường', {huong: 'trai'}], ['ngày nào cũng ngóng', {y: 720, giay: 0.4}], [-1.3, {y: 645, huong: 'phai', giay: 0.4}]]} /></Canh>)},

    {id: 'H2-04a', tu: 'Ngóng mãi ngóng mãi', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[900, 580, 1.1], [820, 580, 1.2]]}><N ai="kim-trong" bc="bt" x={1130} y={622} co={0.78} catY={424} khongBong huong="trai" doi={[['Kiều ra vườn', {bc: 'ngac-nhien'}]]} /><N ai="thuy-kieu" bc="vui" x={760} y={930} co={1} vao="phai" luc="rồi một hôm may mắn" huong="trai" /><Hat loai="hoa-dao" so={14} /></Canh>)},
    {id: 'H2-04b', tu: 'làm rơi một chiếc thoa', vao: 'cat', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[640, 460, 2.0], [650, 450, 2.3]]}><D ten="thoa" x={660} y={500} rong={110} giua xoay={14} luc={0.2} kieu="roi" noi={2} di={{luc: 'nhặt được', x: 770, y: 380, giay: 0.8}} /><TayCan dang="cam" da="nam" x={780} y={440} co={0.5} luc="Kim Trọng nhặt được" tu={[160, 120]} /><Hat loai="hoa-dao" so={14} co={0.7} /></Canh>)},
    {id: 'H2-04c', tu: 'Hôm sau Kiều đi tìm', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[960, 580, 1.15], [980, 570, 1.3]]}><N ai="kim-trong" bc="vui" x={1120} y={618} co={0.82} catY={424} khongBong huong="trai" /><N ai="thuy-kieu" bc="ngac-nhien" x={800} y={930} co={1} doi={[['nói chuyện với nhau', {bc: 'vui'}]]} vao="trai" luc={0} /></Canh>)},
    {id: 'H2-04d', tu: 'Kim trả lại chiếc thoa', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[1020, 560, 1.5], [980, 560, 1.6]]} phu={<>
        <TayCan dang="ngua" da="nam" x={1300} y={720} co={1.5} lat tu={[500, 60]} luc={0.1} ra="Kiều nhận" /><D ten="thoa" x={1220} y={520} rong={290} giua xoay={8} noi={5} luc={0.4} kieu="nay" ra="Kiều nhận" bong /><D ten="khan" x={890} y={560} rong={330} giua noi={6} luc="một chiếc khăn" kieu="nay" ra="Kiều nhận" bong />
        <TayCan dang="ngua" da="nu" x={690} y={740} co={1.5} tu={[-500, 60]} luc="tặng lại chàng" /><D ten="quat" x={830} y={500} rong={560} giua noi={6} luc="tặng lại chàng" kieu="nay" bong /></>}><Hat loai="hoa-dao" so={14} /></Canh>)},

    {id: 'H2-05a', tu: 'Rồi một ngày cả nhà', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 600, 1.15], [1140, 600, 1.35]]}><N ai="thuy-kieu" x={680} y={920} co={0.98} doi={[['cả nhà họ Vương', {x: 1330, y: 830, co: 0.8, giay: 3.6}]]} ra={['mo', -0.4]} /><Trang /><Hat loai="dom-dom" so={14} /></Canh>)},
    {id: 'H2-05b', tu: 'Đêm ấy giữa sân', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 540, 1.0], [960, 540, 1.16]]}><N ai="kim-trong" bc="vui" x={1240} y={925} co={1} huong="trai" vao="phai" luc={0} /><N ai="thuy-kieu" bc="vui" x={720} y={925} co={1} vao="trai" luc={0} /><Trang /><Hat loai="dom-dom" so={16} /></Canh>)},

    {id: 'H2-06a', tu: 'Tiên thề cùng thảo', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[900, 640, 1.3], [900, 640, 1.38]]} phu={<MatBan toi y={500}><D ten="to-the" x={700} y={1010} rong={420} xoay={-6} bong /><D ten="mon-toc_nguyen" x={1290} y={960} rong={330} luc="Tóc mây một món" kieu="nay" ra="chia đôi" bong /><D ten="mon-toc_chia-doi" x={1290} y={960} rong={330} luc="chia đôi" bong /><D ten="dao-vang" x={1010} y={940} rong={250} luc="dao vàng" kieu="nay" bong /><QuangDen x={960} y={760} r={640} manh={0.2} /></MatBan>} />)},
    {id: 'H2-06b', tu: 'Vầng trăng vằng vặc giữa', tho: {x: 585}, am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[706, 397, 1.37], [712, 400, 1.35]]}><N ai="thuy-kieu" bc="vui" x={570} y={768} co={0.84} /><N ai="kim-trong" bc="vui" x={960} y={768} co={0.84} huong="trai" /><Trang /><Hat loai="hoa-dao" so={10} /></Canh>)},
    {id: 'H2-06c', tu: 'Cùng nhau viết một tờ', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 640, 1.4], [960, 640, 1.5]]} phu={<MatBan toi y={420}><D ten="nghien-muc" x={1480} y={860} rong={320} /><D ten="to-the" x={960} y={1050} rong={560} xoay={-3} bong /><TayViet x={1010} y={760} co={1} da="nu" /><QuangDen x={960} y={760} r={700} manh={0.2} /></MatBan>} />)},
    {id: 'H2-06d', tu: 'Lấy dao vàng cắt', vao: 'cat', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 640, 1.5], [960, 640, 1.6]]} phu={<>
        <D ten="mon-toc_nguyen" x={960} y={560} rong={620} giua noi={3} ra="chia làm đôi" bong /><D ten="dao-vang" x={1330} y={470} rong={370} giua xoay={-86} di={{luc: 'cắt một món tóc', x: 1110, y: 520, giay: 0.6}} ra="chia làm đôi" bong /><TayCan dang="cam" da="nam" x={1440} y={640} co={1.2} ra="chia làm đôi" />
        <D ten="mon-toc_chia-doi" x={960} y={540} rong={680} giua noi={4} luc="chia làm đôi" kieu="nay" bong /><TayCan dang="ngua" da="nu" x={640} y={900} co={1.2} luc="mỗi người giữ" tu={[-300, 40]} /><TayCan dang="ngua" da="nam" x={1280} y={900} co={1.2} lat luc="mỗi người giữ" tu={[300, 40]} /></>} />)},
    {id: 'H2-06e', tu: 'Giữa trời là vầng trăng', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 340, 1.5], [960, 560, 1.15, 'Hai người mặt đối'], [960, 600, 1.35]]}><N ai="thuy-kieu" bc="vui" x={760} y={920} co={1} /><N ai="kim-trong" bc="vui" x={1180} y={920} co={1} huong="trai" /><Trang r={380} /></Canh>)},
    {id: 'H2-06f', tu: 'Không cha mẹ', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 600, 1.3], [960, 540, 1.0]]}><N ai="thuy-kieu" bc="vui" x={830} y={905} co={0.8} /><N ai="kim-trong" bc="vui" x={1110} y={905} co={0.8} huong="trai" /><Trang /><Hat loai="hoa-dao" so={18} gio={1.4} /><VienToi manh={0.5} /></Canh>)},

    {id: 'H2-07a', tu: 'Bởi vì mực trên', hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[1040, 600, 1.2], [1060, 620, 1.4]]}><N ai="kim-trong" bc="buon" x={1080} y={925} co={1.04} huong="trai" tay={{dang: 'cam', vat: 'la-thu', vy: -70, vco: 1.5, vxoay: -8, dy: -40, luc: 'thì tin dữ'}} /></Canh>)},
    {id: 'H2-07b', tu: 'Chú của Kim Trọng', hinh: (
      <Canh nen="duong-hoang-hon" may={[[960, 640, 1.3], [1040, 470, 1.5]]}><GhiChu chu="Liêu Dương · phương bắc" x={760} y={255} co={42} luc="Liêu Dương" /><Hat loai="la-phong" so={18} gio={2} /></Canh>)},
    {id: 'H2-07c', tu: 'Theo lễ chàng phải', hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 600, 1.2], [960, 620, 1.38]]}><N ai="kim-trong" bc="buon" x={1170} y={925} co={1} huong="trai" vao="phai" luc={0} /><N ai="thuy-kieu" bc="bt" x={760} y={925} co={1} doi={[['chịu tang', {bc: 'buon'}], ['Hai người hẹn ngày', {x: 830, giay: 0.8}]]} /></Canh>)},
    {id: 'H2-07d', tu: 'Không ai trong hai', vao: 'den', hinh: (
      <><Canh nen="duong-hoang-hon" may={[[900, 620, 1.3], [960, 540, 1.02]]}><Ngua ngua="ngua-kim-trong" ai="kim-trong" bc="buon" x={760} y={900} co={0.66} di={{toi: 1000, toiY: 600, toiCo: 0.2, giay: 8}} /><Hat loai="la-phong" so={22} gio={1.6} /><VienToi manh={0.5} /></Canh><Tieng ten="nhac-ngua" to={0.14} giay={5} /></>)},

    {id: 'H2-08', lang: 12, langTho: ['Vầng trăng vằng vặc giữa trời', 'Đinh ninh hai mặt một lời song song'], tho: {x: 585}, am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[712, 400, 1.35], [700, 393, 1.39]]}><Trang /><Hat loai="dom-dom" so={16} /><Hat loai="hoa-dao" so={10} /><Suong manh={0.2} /></Canh>)},
  ],
};
