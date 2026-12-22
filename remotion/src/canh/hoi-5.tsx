import type {ReactNode} from 'react';
import {Canh, D, DenDan, GhiChu, Giay, Hat, Hien, LoiHua, MatBan, N, Ngua, QuangDen, Suong, TayViet, Tieng, TrangDoi, useTien, VienToi, type Hoi} from './chung';

const HOA_NO = 'thuy-kieu-hoa-no', XAM = 'thuy-kieu-ao-xam';
const DAN = {dang: 'gay-dan', vat: 'dan-cua-kieu', vx: -40, vy: 30, vxoay: 18, dx: -130, dy: 0, vco: 0.8, dong: 'gay'} as const;
const BINH = {dang: 'cam', vat: 'binh-ruou', vy: -110, vx: 10, vco: 1.8, dy: -60} as const;
const CHEN = {dang: 'cam', vat: 'chen-ruou_day', vy: -70, vco: 2, dy: -70, dx: -30} as const;
/** Nhuộm cảnh ban ngày thành đêm. */
const Dem = ({manh = 0.8}: {manh?: number}) => <div style={{position: 'absolute', inset: 0, background: '#3B4A86', mixBlendMode: 'multiply', opacity: manh}} />;

/** Vầng trăng xẻ đôi: nửa trái soi gối chiếc, nửa phải soi dặm trường. */
const HaiNua = ({tach = 0.4, children}: {tach?: number; children?: ReactNode}) => {
  const q = useTien(tach, 2.2);
  return (
    <Giay dem vien={false} may={[[960, 545, 1.02], [960, 550, 1.08]]}>
      <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: 1920, height: 1080}}>
        <defs><linearGradient id="tia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6EDCF" stopOpacity={0.5} /><stop offset="1" stopColor="#F6EDCF" stopOpacity={0.05} /></linearGradient></defs>
        <path d="M960 760Q1200 690 1460 720T1940 700V1100H960Z" fill="#2C3A63" stroke="#141A30" strokeWidth={5} />
        <path d="M1130 1090C1250 960 1560 930 1500 850C1460 800 1560 760 1640 722L1668 722C1610 770 1580 800 1630 850C1700 930 1530 990 1580 1090Z" fill="#8C8A86" stroke="#141A30" strokeWidth={5} />
        <path d="M-20 872H960V1100H-20Z" fill="#3A2F47" stroke="#141A30" strokeWidth={5} /><path d="M150 900H830L870 990H110Z" fill="#6B6A86" stroke="#141A30" strokeWidth={5} />
        <g opacity={q}><path d="M395 440H490L790 990H170Z" fill="url(#tia)" /><path d="M1428 440H1528L1780 1000H1140Z" fill="url(#tia)" /></g>
        <path d="M960 280V1090" stroke="#141A30" strokeWidth={6 * q} />
      </svg>
      {children}
      <TrangDoi x={960} y={418} r={108} tach={465} lucTach={tach} />
    </Giay>
  );
};

export const HOI_5: Hoi = {
  ma: 'H5', so: 'Hồi 5', ten: 'Thúc Sinh và Hoạn Thư', giong: ['07_hoi-5_thuc-sinh-hoan-thu'], dau: 3, the: true,
  canh: [
    {id: 'H5-01a', tu: 'Giữa chốn lầu xanh', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 580, 1.1], [960, 590, 1.25]]}><N ai="thuc-sinh" bc="vui" x={1180} y={930} co={1} huong="trai" vao="phai" luc="có một người khách" the="Thúc Sinh" theLuc="Tên chàng là" /><N ai="thuy-kieu" x={740} y={930} co={0.98} /></Canh>)},
    {id: 'H5-01b', tu: 'Thúc Sinh say mê Kiều', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[980, 600, 1.35], [980, 600, 1.5]]}><N ai="thuc-sinh" bc="vui" x={1150} y={930} co={1} huong="trai" tay={{dang: 'mo', dy: -70, luc: 'muốn chuộc nàng'}} /><N ai="thuy-kieu" x={770} y={930} co={0.98} doi={[['muốn chuộc nàng', {bc: 'ngac-nhien'}]]} /></Canh>)},
    {id: 'H5-01c', tu: 'Nhưng Kiều không còn', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[800, 600, 1.6], [820, 600, 1.75]]}><N ai="thuc-sinh" x={1150} y={930} co={1} huong="trai" /><N ai="thuy-kieu" x={770} y={930} co={0.98} doi={[['liệu có bị vùi', {bc: 'buon'}]]} /></Canh>)},
    {id: 'H5-01d', tu: 'Thúc Sinh thề thốt', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[1080, 600, 1.45], [1060, 600, 1.35]]}><N ai="thuc-sinh" bc="vui" x={1130} y={930} co={1} huong="trai" tay={{dang: 'nam', dy: -110}} /><N ai="thuy-kieu" x={770} y={930} co={0.98} doi={[['mọi chuyện chàng', {bc: 'vui'}]]} /><LoiHua chu="chàng sẽ che chở" x={1420} y={330} luc="hứa sẽ che chở" xoay={4} rong={330} /></Canh>)},

    {id: 'H5-02', tu: 'Thúc Sinh chuộc Kiều ra', hinh: (
      <Canh nen="nha-thuc-kieu_ngay" may={[[1050, 590, 1.25], [1000, 580, 1.2, 'Nhưng cha của'], [820, 590, 1.18]]}><N ai="thuc-ong" bc="gian" x={420} y={850} co={0.88} vao="trai" luc="Nhưng cha của" tay={{dang: 'chi', dy: -90, luc: 'thì không chịu nổi', dong: 'phay'}} /><N ai="thuy-kieu" bc="vui" x={860} y={930} co={0.98} doi={[['thì không chịu nổi', {bc: 'so', huong: 'trai'}]]} /><N ai="thuc-sinh" bc="vui" x={1210} y={930} co={1} huong="trai" doi={[['thì không chịu nổi', {bc: 'so'}]]} /><Hat loai="hoa-dao" so={14} /></Canh>)},

    {id: 'H5-03a', tu: 'Quan xử Kiều phải', hinh: (
      <Canh nen="cong-duong_ngay" may={[[960, 480, 1.25], [960, 560, 1.12]]}><N ai="quan-xu-an" x={960} y={528} co={0.62} catY={430} khongBong /><N ai="thuy-kieu" bc="so" x={860} y={930} co={0.86} /><N ai="thuc-sinh" bc="buon" x={1220} y={930} co={0.94} huong="trai" /></Canh>)},
    {id: 'H5-03b', tu: 'Kiều chọn chịu đòn', vao: 'cat', hinh: (
      <Canh nen="cong-duong_ngay" may={[[900, 640, 1.5], [940, 640, 1.4]]}><N ai="thuy-kieu" bc="so" x={860} y={930} co={0.9} doi={[['chứ không quay về', {bc: 'bt'}]]} /><N ai="thuc-sinh" bc="khoc" x={1190} y={930} co={0.94} huong="trai" /></Canh>)},
    {id: 'H5-03c', tu: 'Viên quan động lòng', vao: 'cat', hinh: (
      <Canh nen="cong-duong_ngay" may={[[960, 640, 1.35], [960, 640, 1.45]]} phu={<MatBan y={560}><D ten="nghien-muc" x={1470} y={860} rong={320} /><D ten="giay-viet_viet-do" x={920} y={1060} rong={720} xoay={-2} bong /><TayViet x={1000} y={800} co={0.95} da="nu" /></MatBan>}><N ai="quan-xu-an" x={960} y={528} co={0.62} catY={430} khongBong /></Canh>)},
    {id: 'H5-03d', tu: 'Đọc xong thấy tài', hinh: (
      <Canh nen="cong-duong_ngay" may={[[960, 440, 1.5], [960, 560, 1.15]]}><N ai="quan-xu-an" bc="vui" x={960} y={528} co={0.62} catY={430} khongBong /><N ai="thuy-kieu" bc="ngac-nhien" x={780} y={930} co={0.9} doi={[['ông xử cho', {bc: 'vui'}]]} /><N ai="thuc-sinh" bc="ngac-nhien" x={1140} y={930} co={0.94} huong="trai" doi={[['ông xử cho', {bc: 'vui'}]]} /></Canh>)},

    {id: 'H5-04a', tu: 'Rồi Kiều khuyên', hinh: (
      <Canh nen="nha-thuc-kieu_ngay" may={[[1010, 590, 1.25], [1010, 600, 1.4]]}><N ai="thuy-kieu" bc="buon" x={840} y={930} co={0.98} tay={{dang: 'mo', dy: -60, luc: 'thưa thật mọi chuyện'}} /><N ai="thuc-sinh" x={1200} y={930} co={1} huong="trai" doi={[['để sau này', {bc: 'buon'}]]} /><Hat loai="hoa-dao" so={10} /></Canh>)},
    {id: 'H5-04b', tu: 'Người lên ngựa kẻ chia bào', hinh: (
      <Canh nen="rung-phong" may={[[960, 545, 1.02], [960, 550, 1.1]]}><Ngua ngua="ngua-thuc-sinh" ai="thuc-sinh" bc="buon" x={1220} y={950} co={0.74} huong="trai" /><N ai="thuy-kieu" bc="buon" x={740} y={950} co={0.86} /><Hat loai="la-phong" so={30} gio={1.4} /></Canh>)},
    {id: 'H5-04c', tu: 'Người lên ngựa ra đi', hinh: (
      <><Canh nen="rung-phong" may={[[860, 620, 1.3], [960, 540, 1.05]]}><Ngua ngua="ngua-thuc-sinh" ai="thuc-sinh" bc="buon" x={1220} y={950} co={0.74} di={{luc: 1.2, toi: 1010, toiY: 690, toiCo: 0.26, giay: 7}} /><N ai="thuy-kieu" bc="buon" x={740} y={950} co={0.86} doi={[['Rừng phong mùa thu', {bc: 'khoc'}]]} /><Hat loai="la-phong" so={34} gio={1.6} /></Canh><Tieng ten="nhac-ngua" luc={1.2} to={0.3} giay={5} /></>)},

    {id: 'H5-05a', tu: 'Vầng trăng ai xẻ', am: ['de-dem'], hinh: (
      <HaiNua><D ten="goi" x={690} y={965} co={1.5} /><N ai="thuy-kieu" bc="buon" x={360} y={960} co={0.78} /><Ngua ngua="ngua-thuc-sinh" ai="thuc-sinh" bc="buon" x={1420} y={985} co={0.5} di={{luc: 0.5, toi: 1580, toiY: 940, toiCo: 0.44, giay: 9}} /></HaiNua>)},
    {id: 'H5-05b', tu: 'Ai đã xẻ vầng trăng', am: ['de-dem'], hinh: (
      <Canh nen="giay-do" may={[[960, 540, 1.0], [560, 700, 1.55, 'Một nửa in trên'], [620, 700, 1.55, 'một nửa soi đường'], [1360, 700, 1.55, 'cho người ra đi']]}><HaiNua tach={-99}><D ten="goi" x={690} y={965} co={1.5} /><N ai="thuy-kieu" bc="buon" x={360} y={960} co={0.78} /><Ngua ngua="ngua-thuc-sinh" ai="thuc-sinh" bc="buon" x={1440} y={975} co={0.48} di={{luc: 0, toi: 1580, toiY: 930, toiCo: 0.42, giay: 9}} /></HaiNua></Canh>)},
    {id: 'H5-05c', tu: 'Một vầng trăng mà hai', am: ['de-dem'], hinh: (
      <HaiNua tach={-99}><D ten="goi" x={690} y={965} co={1.5} /><N ai="thuy-kieu" bc="khoc" x={360} y={960} co={0.78} /><Ngua ngua="ngua-thuc-sinh" ai="thuc-sinh" bc="buon" x={1580} y={930} co={0.42} di={{luc: 0, toi: 1600, toiY: 850, toiCo: 0.24, giay: 12}} /></HaiNua>)},

    {id: 'H5-06a', tu: 'Vợ cả của Thúc Sinh', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[860, 580, 1.15], [840, 600, 1.4]]}><N ai="hoan-thu" bc="vui" x={820} y={930} co={1} the="Hoạn Thư" theLuc="là Hoạn Thư" doi={[['thì đã biết hết', {bc: 'gian-xao'}]]} /></Canh>)},
    {id: 'H5-06b', tu: 'Nhưng Hoạn Thư không làm ầm', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[960, 590, 1.2], [960, 600, 1.35]]}><N ai="hoan-thu" bc="vui" x={710} y={930} co={1} tay={{dang: 'cam', vat: 'am-tra', vy: -60, vx: 110, vco: 1.5, dy: -100, vxoay: 14, luc: 'tươi cười đối xử'}} /><N ai="thuc-sinh" x={1230} y={930} co={1} huong="trai" tay={{dang: 'cam', vat: 'chen-tra', vy: -60, vco: 1.9, dy: -40, dx: -20}} /></Canh>)},
    {id: 'H5-06c', tu: 'Chờ xem chồng', vao: 'cat', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[800, 590, 1.85], [800, 590, 1.95]]}><N ai="hoan-thu" bc="vui" x={780} y={930} co={1} doi={[[0.9, {bc: 'gian-xao'}]]} /></Canh>)},

    {id: 'H5-07a', tu: 'Thúc Sinh ở nhà gần', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[1040, 590, 1.25], [1060, 600, 1.4]]}><N ai="hoan-thu" x={740} y={930} co={0.98} /><N ai="thuc-sinh" bc="so" x={1140} y={930} co={1} huong="trai" doi={[['Đã bao lần', {x: 1040, giay: 0.6}], ['rồi lại thôi', {x: 1160, huong: 'phai', giay: 0.6}]]} /></Canh>)},
    {id: 'H5-07b', tu: 'Mà Hoạn Thư thì đâu', vao: 'cat', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[800, 600, 1.45], [800, 600, 1.6]]}><N ai="hoan-thu" bc="vui" x={780} y={930} co={1} doi={[['đã có sẵn kế hoạch', {bc: 'gian-xao'}]]} /></Canh>)},
    {id: 'H5-07c', tu: 'Làm cho trông thấy', hinh: (
      <Canh nen="dinh-hoan_ngay" loc="toi" may={[[900, 545, 1.2], [880, 540, 1.32]]}><N ai="hoan-thu" bc="gian-xao" x={880} y={930} co={0.96} /><VienToi manh={0.55} /></Canh>)},
    {id: 'H5-07d', tu: 'Phải cho tận mắt', hinh: (
      <Canh nen="dinh-hoan_ngay" loc="toi" may={[[880, 600, 1.7], [880, 600, 1.85]]}><N ai="hoan-thu" bc="gian-xao" x={880} y={930} co={0.96} /><VienToi manh={0.6} /></Canh>)},

    {id: 'H5-08a', tu: 'Thúc Sinh vừa lên đường', hinh: (
      <Canh nen="duong-hoang-hon" may={[[800, 600, 1.15], [1000, 600, 1.15]]}><Ngua ngua="ngua-thuc-sinh" ai="thuc-sinh" x={420} y={950} co={0.72} di={{luc: 0, toi: 1500, giay: 7}} /><Hat loai="la-phong" so={14} gio={1.4} /></Canh>)},
    {id: 'H5-08b', tu: 'thì một đêm hai gia nô', vao: 'cat', am: ['de-dem'], hinh: (
      <Canh nen="nha-thuc-kieu_ngay" may={[[820, 590, 1.2], [1040, 600, 1.35]]} phu={<Dem manh={0.92} />}><N ai="khuyen" bc="gian-xao" x={440} y={900} co={0.96} vao="trai" luc={0} doi={[['lẻn vào', {x: 830, y: 930, giay: 1.8}]]} the="Khuyển" theLuc="là Khuyển" /><N ai="ung" bc="gian-xao" x={180} y={910} co={0.96} vao="trai" luc={0.3} doi={[['lẻn vào', {x: 530, y: 940, giay: 1.8}]]} the="Ưng" theLuc="và Ưng" /><N ai="thuy-kieu" bc="ngac-nhien" x={1230} y={925} co={0.92} huong="trai" vao="hien" luc="lẻn vào" doi={[['bắt cóc Kiều', {bc: 'so'}]]} /></Canh>)},
    {id: 'H5-08c', tu: 'Chúng còn phóng hỏa', vao: 'cat', am: ['lua-chay'], hinh: (
      <Canh nen="nha-thuc-kieu_chay" may={[[1200, 480, 1.4], [960, 545, 1.05]]}><N ai="khuyen" bongDen x={760} y={930} co={0.96} ra={['trai', 'ném vào đó']} /><N ai="ung" bongDen x={1050} y={940} co={0.96} ra={['trai', 'ném vào đó']} /><D ten="duoc" x={1215} y={890} co={1.5} noi={3} ra="ném vào đó" /><Hat loai="tan-lua" so={44} /></Canh>)},
    {id: 'H5-08d', tu: 'Khi chàng về đến', am: ['lua-chay'], hinh: (
      <Canh nen="nha-thuc-kieu_chay" may={[[900, 600, 1.2], [860, 600, 1.45]]}><N ai="thuc-sinh" bc="ngac-nhien" x={820} y={935} co={0.98} vao="trai" luc={0} doi={[['ai cũng tưởng', {bc: 'khoc'}]]} /><Hat loai="tan-lua" so={34} /></Canh>)},

    {id: 'H5-09a', tu: 'Kiều tỉnh dậy ở nhà', hinh: (
      <Canh nen="dinh-hoan_ngay" loc="toi" may={[[960, 640, 1.22], [960, 655, 1.32]]}><N ai={HOA_NO} bc="so" x={920} y={940} co={0.9} doi={[['bị đánh đòn', {bc: 'khoc'}], ['rồi bị đưa sang', {bc: 'buon'}]]} /><GhiChu chu="Hoa nô" x={920} y={1000} co={46} luc="đổi tên thành" /></Canh>)},
    {id: 'H5-09b', tu: 'Rồi một ngày Thúc Sinh', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[1080, 590, 1.2], [900, 600, 1.3]]}><N ai="thuc-sinh" x={1180} y={930} co={1} huong="trai" vao="phai" luc={0} /><N ai={HOA_NO} bc="buon" x={740} y={935} co={0.94} vao="trai" luc="và người đứng ra" tay={{...BINH, luc: 'hầu rượu chàng'}} /></Canh>)},
    {id: 'H5-09c', tu: 'Sinh đà phách lạc', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[1000, 545, 1.2], [1020, 540, 1.32]]}><N ai="thuc-sinh" bc="ngac-nhien" x={1200} y={930} co={0.98} huong="trai" /><N ai={HOA_NO} bc="buon" x={800} y={935} co={0.94} tay={BINH} /></Canh>)},
    {id: 'H5-09d', tu: 'Hồn vía Thúc Sinh', vao: 'cat', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[1180, 600, 1.8], [1180, 600, 1.95]]}><N ai="thuc-sinh" bc="ngac-nhien" x={1200} y={930} co={0.98} huong="trai" /></Canh>)},

    {id: 'H5-10a', tu: 'Chàng không dám nhận', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[960, 585, 1.12], [960, 590, 1.24]]}><N ai="hoan-thu" bc="vui" x={960} y={915} co={0.98} doi={[['bắt Kiều rót rượu', {huong: 'trai'}]]} /><N ai={HOA_NO} bc="so" x={590} y={940} co={0.94} tay={[{...BINH, luc: 'bắt Kiều rót', ra: 'bắt Kiều đánh'}, {...DAN, luc: 'bắt Kiều đánh'}]} doi={[['bắt Kiều đánh', {bc: 'buon'}]]} /><N ai="thuc-sinh" bc="buon" x={1330} y={940} co={0.98} huong="trai" tay={CHEN} /></Canh>)},
    {id: 'H5-10b', tu: 'Kiều nhìn thấu', vao: 'cat', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[640, 600, 1.6], [680, 600, 1.7]]}><N ai={HOA_NO} bc="buon" x={620} y={940} co={0.94} tay={DAN} /></Canh>)},
    {id: 'H5-10c', tu: 'Bề ngoài thơn thớt', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[960, 545, 1.18], [960, 540, 1.32]]}><N ai="hoan-thu" bc="vui" x={960} y={930} co={0.96} doi={[['Mà trong nham hiểm', {bc: 'gian-xao'}]]} /></Canh>)},
    {id: 'H5-10d', tu: 'Ngoài mặt thì ngọt', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[960, 600, 1.55], [960, 600, 1.75]]}><N ai="hoan-thu" bc="vui" x={960} y={930} co={0.96} doi={[['Bên trong lại', {bc: 'gian-xao'}]]} /><Hien luc="Bên trong lại" nhanh={24}><VienToi manh={0.7} /></Hien></Canh>)},

    {id: 'H5-11', tu: 'Đánh ghen kiểu', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[960, 620, 1.45], [960, 545, 1.03]]}><N ai="hoan-thu" bc="vui" x={960} y={915} co={0.98} /><N ai={HOA_NO} bc="buon" x={590} y={940} co={0.94} /><N ai="thuc-sinh" bc="buon" x={1330} y={940} co={0.98} huong="trai" /></Canh>)},

    {id: 'H5-12a', tu: 'Kiều xin ra gác', am: ['de-dem'], hinh: (
      <Canh nen="gac-quan-am_dem" may={[[720, 560, 1.15], [640, 620, 1.35]]}><N ai={XAM} bc="buon" x={690} y={930} co={0.92} huong="trai" tay={{dang: 'cam', vat: 'but-long', vy: -40, vx: -30, vco: 1.3, dy: -60, dong: 'viet'}} /><QuangDen x={175} y={560} r={330} /></Canh>)},
    {id: 'H5-12b', tu: 'Thúc Sinh lén ra', am: ['de-dem'], hinh: (
      <Canh nen="gac-quan-am_dem" may={[[900, 590, 1.2], [1040, 590, 1.2]]}><N ai="hoan-thu" bongDen mo={0.42} x={1610} y={860} co={0.96} huong="trai" khongBong vao="hien" luc="Hoạn Thư đứng sau" /><N ai={XAM} bc="khoc" x={760} y={930} co={0.94} /><N ai="thuc-sinh" bc="khoc" x={1110} y={930} co={0.98} huong="trai" vao="phai" luc={0} /><QuangDen x={175} y={560} r={330} /></Canh>)},
    {id: 'H5-12c', tu: 'nhưng vẫn không nói gì', vao: 'cat', am: ['de-dem'], hinh: (
      <Canh nen="gac-quan-am_dem" may={[[1500, 560, 1.5], [1520, 560, 1.65]]}><N ai="hoan-thu" bc="gian-xao" mo={0.55} x={1610} y={860} co={0.96} huong="trai" khongBong /><N ai={XAM} bc="so" x={1200} y={930} co={0.92} doi={[['làm Kiều sợ hơn', {huong: 'trai'}]]} /></Canh>)},
    {id: 'H5-12d', tu: 'Một đêm nàng mang', am: ['de-dem'], hinh: (
      <><Canh nen="duong-dem" may={[[820, 600, 1.2], [980, 590, 1.12]]}><N ai={XAM} bc="so" x={620} y={940} co={0.94} tay={{dang: 'cam', vat: 'do-tho-vang-bac_goi-khan', vy: -20, vco: 1.2, dy: 0, dx: -40}} doi={[[0.4, {x: 1240, giay: 6}]]} /><Suong manh={0.35} /></Canh><DenDan luc={-0.7} giay={0.7} toi={0.8} /></>)},

    {id: 'H5-13', tu: 'Thúc Sinh đã không giữ', hinh: (
      <Canh nen="dinh-hoan_ngay" may={[[960, 560, 1.06], [960, 600, 1.5]]}><N ai="thuc-sinh" bc="buon" x={960} y={930} co={0.98} huong="trai" /><LoiHua chu="chàng sẽ che chở" x={1290} y={430} luc={0.3} xoay={6} rong={330} /></Canh>)},
    {id: 'H5-14', lang: 12, langTho: ['Vầng trăng ai xẻ làm đôi', 'Nửa in gối chiếc nửa soi dặm trường'], tho: {x: 960, y: 800}, am: ['de-dem'], hinh: (
      <Giay dem vien={false}><TrangDoi x={960} y={370} r={210} tach={64} lucTach={1.4} /><Suong mau="150,170,210" manh={0.25} y={760} /></Giay>)},
  ],
};
