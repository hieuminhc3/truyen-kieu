import {AbsoluteFill} from 'remotion';
import type {TenNV} from '../lib/tai-nguyen';
import {Canh, ChuTo, D, DenDan, GhiChu, Giay, Hat, Hien, LapLanh, LoiHua, N, NangTroi, Ngua, QuangDen, Suong, Tieng, VienToi, type Hoi} from './chung';
import {Quan} from './quan';

const XAM = 'thuy-kieu-ao-xam', PN = 'thuy-kieu-phu-nhan';
const LX = <><QuangDen x={450} y={270} /><QuangDen x={1475} y={270} /></>;
const GHE = {x: 960, y: 478, co: 0.62, khongBong: true} as const;

export const HOI_6: Hoi = {
  ma: 'H6', so: 'Hồi 6', ten: 'Từ Hải', giong: ['08_hoi-6_tu-hai'], dau: 3, the: true,
  canh: [
    {id: 'H6-01a', tu: 'Kiều trốn đến chùa', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[960, 580, 1.08], [940, 590, 1.25]]}><N ai="giac-duyen" x={680} y={930} co={0.98} the="Giác Duyên" theLuc="tên là Giác Duyên" doi={[['thương tình', {bc: 'vui'}]]} /><N ai={XAM} bc="buon" x={1120} y={930} co={0.95} huong="trai" vao="phai" luc={0.2} doi={[['cho Kiều ở lại', {bc: 'bt'}]]} /><Hat loai="la-tre" so={8} /></Canh>)},
    {id: 'H6-01b', tu: 'Các bạn ghi nhớ', vao: 'cat', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[740, 600, 1.5], [720, 600, 1.75]]}><N ai="giac-duyen" x={700} y={930} co={0.98} /><Hat loai="la-tre" so={8} /></Canh>)},

    {id: 'H6-02a', tu: 'Yên ổn chưa được', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[960, 590, 1.2], [960, 610, 1.35]]}><N ai="su-gia" bongDen mo={0.8} x={1330} y={925} co={0.94} huong="trai" vao="phai" luc="có khách thập phương" /><D ten="do-tho-vang-bac_chuong-khanh" x={1040} y={940} co={1.3} luc="những món đồ thờ" kieu="nay" /><N ai="giac-duyen" bc="bt" x={720} y={930} co={0.98} doi={[['nhận ra những', {bc: 'ngac-nhien'}], ['của nhà họ', {bc: 'so'}]]} /></Canh>)},
    {id: 'H6-02b', tu: 'Giác Duyên sợ liên', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[860, 590, 1.25], [980, 590, 1.2]]}><N ai="giac-duyen" bc="so" x={640} y={930} co={0.98} /><N ai={XAM} bc="buon" x={960} y={935} co={0.95} doi={[['đành gửi Kiều', {huong: 'phai'}]]} /><N ai="bac-ba" x={1310} y={930} co={0.96} huong="trai" vao="phai" luc="nhà một người" the="Bạc Bà" theLuc="tên là Bạc" /></Canh>)},
    {id: 'H6-02c', tu: 'Bạc Bà vồn vã', vao: 'cat', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[1040, 600, 1.35], [1080, 590, 1.2]]}><N ai={XAM} bc="buon" x={760} y={935} co={0.95} /><N ai="bac-ba" bc="vui" x={1060} y={930} co={0.96} huong="trai" tay={{dang: 'mo', dy: -70, dong: 'phay'}} /><N ai="bac-hanh" bc="vui" x={1370} y={930} co={0.98} huong="trai" vao="phai" luc="cháu mình" the="Bạc Hạnh" theLuc="là Bạc Hạnh" /></Canh>)},
    {id: 'H6-02d', tu: 'Bạc Hạnh cưới Kiều', hinh: (
      <Canh nen="song-dem" may={[[900, 600, 1.12], [1020, 590, 1.2]]}><LapLanh x={1540} y={330} w={300} h={600} /><N ai="bac-hanh" x={478} y={770} co={0.58} khongBong dung doi={[[0, {x: 578, giay: 8}], ['và bán thẳng', {bc: 'gian-xao'}]]} /><N ai={XAM} bc="buon" x={1275} y={770} co={0.58} khongBong dung doi={[[0, {x: 1375, giay: 8}]]} /><D ten="thuyen" x={920} y={905} co={1.15} noi={3} di={{luc: 0, x: 1020, giay: 8}} /><Suong manh={0.25} y={760} /></Canh>)},

    {id: 'H6-03a', tu: 'Họ Bạc Bạc Bà', vao: 'cat', hinh: (
      <><Canh nen="lau-xanh_dem" loc="toi" may={[[960, 590, 1.12], [960, 600, 1.2]]}><N ai="bac-ba" bc="gian-xao" x={490} y={930} co={0.98} /><N ai="bac-hanh" bc="gian-xao" x={1430} y={930} co={1} huong="trai" tay={{dang: 'cam', vat: 'dong-tien_chong', vy: -70, vco: 1.3, dy: -40}} /></Canh><ChuTo chu="Bạc" x={960} y={480} co={290} luc={0.2} xoay={-4} /></>)},
    {id: 'H6-03b', tu: 'Lần thứ hai Kiều', am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" loc="toi" may={[[960, 560, 1.05], [960, 610, 1.4]]}><N ai="thuy-kieu" bc="buon" x={960} y={940} co={0.94} huong="trai" />{LX}<VienToi manh={0.55} /></Canh>)},

    {id: 'H6-04a', tu: 'Nhưng không Râu', vao: 'cat', hinh: (
      <><Canh nen="lau-xanh_dem" loc="den" may={[[960, 700, 1.5], [960, 680, 1.7]]}><N ai="tu-hai" bongDen x={960} y={850} co={0.7} khongBong /></Canh><Hien luc={0.35} nhanh={26}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, rgba(255,214,140,.75), rgba(255,190,100,.25) 34%, transparent 62%)'}} /></Hien><Tieng ten="chieng-trong" to={0.5} giay={3} /></>)},
    {id: 'H6-04b', tu: 'Râu hùm hàm én', hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 545, 1.06], [960, 540, 1.24]]}><QuangDen x={960} y={560} r={620} mau="255,214,140" manh={0.42} /><N ai="tu-hai" x={960} y={930} co={0.98} />{LX}</Canh>)},
    {id: 'H6-04c', tu: 'Râu như râu hổ', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 610, 2.3], [960, 560, 2.1, 'lông mày rậm'], [960, 600, 1.4, 'Vai rộng năm'], [960, 590, 1.2]]}><QuangDen x={960} y={560} r={620} mau="255,214,140" manh={0.42} /><N ai="tu-hai" x={960} y={930} co={0.98} doi={[['người cao mười', {co: 1.1, giay: 1.2}]]} />{LX}</Canh>)},
    {id: 'H6-04d', tu: 'Từ Hải bước vào', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 600, 1.35], [960, 590, 1.15]]}><N ai="tu-hai" x={960} y={880} co={0.8} doi={[[0, {y: 935, co: 1.06, giay: 2.6}]]} the="Từ Hải" theLuc={0.2} /><Hat loai="bui" so={20} /></Canh>)},
    {id: 'H6-04e', tu: 'Đội trời đạp đất', hinh: (
      <Canh nen="duong-van-du" may={[[960, 545, 1.02], [960, 540, 1.22]]}><N ai="tu-hai" x={960} y={930} co={0.98} /></Canh>)},
    {id: 'H6-04f', tu: 'Một con người đầu', hinh: (
      <><Canh nen="duong-van-du" may={[[800, 590, 1.12], [1000, 590, 1.12]]}><Ngua ngua="ngua-tu-hai" ai="tu-hai" bc="vui" x={460} y={960} co={0.84} di={{luc: 0, toi: 1420, giay: 9}} phi /><Hat loai="bui" so={22} gio={2} /></Canh><Tieng ten="nhac-ngua" to={0.35} giay={8} /></>)},

    {id: 'H6-05a', tu: 'Từ Hải nghe danh Kiều', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 580, 1.1], [960, 590, 1.22]]}><N ai="tu-hai" x={700} y={930} co={1.02} vao="trai" luc={0} /><N ai="thuy-kieu" x={1220} y={930} co={0.98} huong="trai" doi={[['Hai người trò chuyện', {bc: 'vui'}]]} /></Canh>)},
    {id: 'H6-05b', tu: 'Không như những gã', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 600, 1.35], [980, 600, 1.45]]}><N ai="tu-hai" x={740} y={930} co={1.02} doi={[['nhận ra người con', {bc: 'vui'}]]} /><N ai="thuy-kieu" x={1180} y={930} co={0.98} huong="trai" tay={{dang: 'mo', dy: -60, luc: 'và Kiều nói thẳng', ra: 'Chỉ sau vài'}} doi={[['nhận ra người con', {bc: 'vui'}]]} /></Canh>)},
    {id: 'H6-05c', tu: 'Một lời đã biết', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 545, 1.12], [960, 540, 1.24]]}><N ai="tu-hai" bc="vui" x={760} y={930} co={0.98} /><N ai="thuy-kieu" bc="vui" x={1160} y={930} co={0.96} huong="trai" /></Canh>)},
    {id: 'H6-05d', tu: 'Chỉ một lời mà', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 600, 1.4], [960, 600, 1.55]]}><N ai="tu-hai" bc="vui" x={770} y={930} co={0.98} /><N ai="thuy-kieu" bc="vui" x={1150} y={930} co={0.96} huong="trai" /><Hat loai="hoa-dao" so={14} /></Canh>)},

    {id: 'H6-06a', tu: 'Từ Hải chuộc Kiều ra', hinh: (
      <Canh nen="nha-tu-hai_ngay" may={[[960, 590, 1.12], [960, 600, 1.28]]}><N ai="tu-hai" bc="vui" x={760} y={930} co={1} /><N ai="thuy-kieu" bc="vui" x={1160} y={930} co={0.96} huong="trai" /></Canh>)},
    {id: 'H6-06b', tu: 'Nửa năm hương lửa', hinh: (
      <Canh nen="nha-tu-hai_ngay" may={[[960, 545, 1.08], [980, 540, 1.24]]}><N ai="tu-hai" x={1160} y={910} co={0.94} doi={[['Trượng phu thoắt', {x: 1200, giay: 1}]]} /><N ai="thuy-kieu" bc="vui" x={760} y={930} co={0.94} doi={[['đã động lòng', {bc: 'buon'}]]} /></Canh>)},
    {id: 'H6-06c', tu: 'Tình vợ chồng đang', hinh: (
      <Canh nen="nha-tu-hai_ngay" may={[[1060, 600, 1.4], [1000, 600, 1.35]]}><N ai="tu-hai" x={1200} y={910} co={0.94} doi={[['Từ Hải không cho', {huong: 'trai'}]]} /><N ai="thuy-kieu" bc="buon" x={800} y={930} co={0.94} tay={{dang: 'mo', dy: -50, luc: 'Kiều xin đi', ra: 'Và chàng để'}} /></Canh>)},

    {id: 'H6-07a', tu: 'Bao giờ mười vạn', hinh: (
      <Canh nen="nha-tu-hai_ngay" may={[[960, 545, 1.1], [980, 540, 1.24]]}><N ai="tu-hai" bc="vui" x={1160} y={925} co={0.96} huong="trai" tay={{dang: 'nam', dy: -110, luc: 0.4}} /><N ai="thuy-kieu" bc="buon" x={760} y={930} co={0.94} /></Canh>)},
    {id: 'H6-07b', tu: 'Làm cho rõ mặt', hinh: (
      <><Canh nen="doanh-trai_ngay" loc="mo" may={[[960, 545, 1.02], [960, 545, 1.12]]}><Quan /><Ngua ngua="ngua-tu-hai" ai="tu-hai" x={980} y={960} co={0.74} /></Canh><Tieng ten="chieng-trong" to={0.25} giay={7} /></>)},
    {id: 'H6-07c', tu: 'Đến khi nào có', hinh: (
      <Canh nen="doanh-trai_ngay" loc="mo" may={[[330, 640, 1.7], [960, 420, 1.5, 'cờ xí rợp'], [960, 580, 1.12]]}><Quan /><N ai="tu-hai" bc="vui" x={960} y={935} co={1} vao="hien" luc="cho thiên hạ thấy" /></Canh>)},
    {id: 'H6-07d', tu: 'lúc ấy ta sẽ về', hinh: (
      <><Canh nen="duong-van-du" may={[[900, 600, 1.22], [960, 560, 1.06]]}><Ngua ngua="ngua-tu-hai" ai="tu-hai" x={1100} y={950} co={0.76} di={{luc: 0.6, toi: 985, toiY: 610, toiCo: 0.2, giay: 7}} /><N ai="thuy-kieu" bc="buon" x={640} y={940} co={0.94} /><LoiHua chu="hẹn: một năm" x={420} y={330} luc="chậm lắm là" xoay={-4} rong={340} co={52} /></Canh><Tieng ten="nhac-ngua" luc={0.6} to={0.3} giay={6} /></>)},

    {id: 'H6-08', tu: 'Tôi đọc đoạn này', hinh: (
      <Canh nen="nha-tu-hai_ngay" may={[[960, 580, 1.12], [960, 590, 1.22]]}><N ai="thuy-kieu" x={780} y={935} co={0.94} /><NangTroi vong={3} /><LoiHua chu="1 năm nữa: 10 vạn quân" x={1200} y={370} luc="một năm sau sẽ" xoay={3} rong={560} co={50} /></Canh>)},

    {id: 'H6-09a', tu: 'Nhưng không Đúng hẹn', vao: 'cat', hinh: (
      <><Canh nen="doanh-trai_ngay" may={[[960, 420, 1.45], [960, 560, 1.06]]}><Quan /><Ngua ngua="ngua-tu-hai" ai="tu-hai" bc="vui" x={960} y={720} co={0.3} di={{luc: 0, toi: 960, toiY: 965, toiCo: 0.76, giay: 4.5}} /><Hat loai="bui" so={24} /></Canh><Tieng ten="chieng-trong" to={0.5} giay={8} /></>)},
    {id: 'H6-09b', tu: 'Từ Hải đã chiếm', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 590, 1.12], [960, 600, 1.3]]}><Quan /><N ai="tu-hai" bc="vui" x={1160} y={940} co={1.02} huong="trai" /><N ai={PN} bc="ngac-nhien" x={740} y={940} co={0.96} vao="trai" luc={0.2} doi={[['đúng như đã hứa', {bc: 'vui'}]]} /></Canh>)},
    {id: 'H6-09c', tu: 'Các bạn có thấy không', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 600, 1.4], [960, 600, 1.6]]}><Quan /><N ai="tu-hai" bc="vui" x={1150} y={940} co={1.02} huong="trai" /><N ai={PN} bc="vui" x={780} y={940} co={0.96} /><LoiHua chu="hẹn: một năm" x={960} y={300} luc="Hứa một năm" xoay={-3} rong={330} co={52} /><ChuTo chu="✓" x={1205} y={335} co={120} luc="về đúng một" /></Canh>)},

    {id: 'H6-10a', tu: 'Có quyền lực trong', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 340, 1.6], [960, 545, 1.03]]}><N ai={PN} {...GHE} /><N ai="quan-linh-tu-hai" x={430} y={900} co={0.8} /><N ai="quan-linh-tu-hai" x={1490} y={900} co={0.8} huong="trai" /></Canh>)},
    {id: 'H6-10b', tu: 'Người có ơn được', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 580, 1.14], [960, 600, 1.24]]}><N ai={PN} {...GHE} bc="vui" /><N ai="thuc-sinh" bc="ngac-nhien" x={650} y={935} co={0.96} vao="trai" luc="Thúc Sinh được mời" /><D ten="gam-voc-vang-bac" x={960} y={940} co={1.3} luc="được tặng gấm" kieu="nay" /><N ai="giac-duyen" bc="vui" x={1270} y={935} co={0.94} huong="trai" vao="phai" luc="Sư Giác Duyên" /></Canh>)},
    {id: 'H6-10c', tu: 'Còn kẻ có tội', hinh: (
      <><Canh nen="truong-bao-an_ngay" may={[[960, 560, 1.06], [960, 580, 1.1]]}><N ai={PN} {...GHE} />
        {([['ma-giam-sinh', 'Mã Giám Sinh'], ['tu-ba', 'Tú Bà'], ['so-khanh', 'Sở Khanh'], ['bac-ba', 'Bạc Bà'], ['bac-hanh', 'Bạc Hạnh'], ['khuyen', 'cả hai tên gia'], ['ung', 'và Ưng']] as [TenNV, string][]).map(([ai, m], i) => <N key={ai} ai={ai} bc="so" x={300 + i * 220} y={i % 2 ? 965 : 925} co={0.66} vao="roi" luc={m} huong={i > 3 ? 'trai' : 'phai'} />)}</Canh></>)},

    {id: 'H6-11a', tu: 'Các bạn để ý Kiều', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 400, 1.35], [960, 370, 1.55]]}><N ai={PN} {...GHE} /><ChuTo chu="ơn" x={600} y={330} co={170} luc="báo ân trước" ra={-0.6} /><ChuTo chu="oán" x={1320} y={350} co={110} mau="#2B1B14" luc="rồi mới báo" ra={-0.6} /></Canh>)},
    {id: 'H6-11b', tu: 'Nhưng người bị gọi', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 560, 1.06], [960, 600, 1.24]]}><N ai={PN} {...GHE} /><N ai="hoan-thu" bc="so" x={680} y={945} co={0.94} vao="trai" luc={0.4} the="Hoạn Thư" theLuc="là Hoạn Thư" /></Canh>)},
    {id: 'H6-11c', tu: 'Kiều nhìn người đàn', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 580, 1.15], [960, 600, 1.3]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" /><N ai="hoan-thu" bc="so" x={740} y={945} co={0.94} /></Canh>)},

    {id: 'H6-12a', tu: 'Đàn bà dễ có', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[1040, 545, 1.16], [1060, 540, 1.26]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" /><N ai="hoan-thu" bc="so" x={740} y={945} co={0.94} /></Canh>)},
    {id: 'H6-12b', tu: 'Đàn bà mà được', vao: 'cat', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[1160, 600, 1.6], [1160, 600, 1.75]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" /></Canh>)},
    {id: 'H6-12c', tu: 'Hoạn Thư biết mình', vao: 'cat', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[860, 700, 1.5], [860, 690, 1.65]]}><N ai="hoan-thu" bc="so" x={840} y={985} co={0.88} doi={[['không van xin', {bc: 'buon'}], ['Nàng cãi', {bc: 'bt'}]]} /></Canh>)},
    {id: 'H6-12d', tu: 'Rằng tôi chút dạ', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[900, 660, 1.28], [900, 660, 1.36]]}><N ai="hoan-thu" bc="buon" x={900} y={1010} co={0.88} /></Canh>)},
    {id: 'H6-12e', tu: 'Nghĩ cho khi gác', tho: {x: 500}, am: ['de-dem'], hinh: (
      <Canh nen="gac-quan-am_dem" loc="mo" may={[[960, 545, 1.08], [980, 545, 1.18]]}><N ai={XAM} bc="buon" x={720} y={930} co={0.9} huong="trai" tay={{dang: 'cam', vat: 'but-long', vy: -40, vx: -30, vco: 1.3, dy: -60, dong: 'viet', ra: 'Với khi khỏi'}} doi={[['Với khi khỏi', {x: 1180, huong: 'phai', giay: 2}]]} /><N ai="hoan-thu" bongDen mo={0.42} x={1610} y={860} co={0.96} huong="trai" khongBong /><QuangDen x={175} y={560} r={330} /></Canh>)},
    {id: 'H6-12f', tu: 'Tôi cũng chỉ là', vao: 'cat', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 590, 1.2], [860, 610, 1.4]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" /><N ai="hoan-thu" bc="buon" x={740} y={945} co={0.94} tay={{dang: 'mo', dy: -60, luc: 'Hãy nghĩ đến'}} /></Canh>)},
    {id: 'H6-12g', tu: 'Lòng riêng riêng', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[900, 660, 1.28], [900, 660, 1.38]]}><N ai="hoan-thu" bc="buon" x={900} y={1010} co={0.88} /></Canh>)},
    {id: 'H6-12h', tu: 'Trong lòng tôi vẫn', vao: 'cat', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[1160, 600, 1.55], [1160, 600, 1.7]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" doi={[['Nhưng chồng chung', {bc: 'buon'}]]} /></Canh>)},

    {id: 'H6-13a', tu: 'Và Kiều tha cho', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 590, 1.2], [960, 590, 1.28]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" tay={{dang: 'mo', dy: -70, luc: 0.2, dong: 'phay'}} /><N ai="hoan-thu" bc="so" x={740} y={945} co={0.94} doi={[['cho Hoạn Thư', {bc: 'ngac-nhien'}]]} /></Canh>)},
    {id: 'H6-13b', tu: 'Tha ra thì cũng', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[900, 660, 1.28], [900, 660, 1.36]]}><N ai="hoan-thu" bc="ngac-nhien" x={900} y={1010} co={0.88} /></Canh>)},
    {id: 'H6-13c', tu: 'Tha thì cũng là', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[1120, 600, 1.45], [1140, 600, 1.6]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" doi={[['người nhỏ nhen', {bc: 'vui'}]]} /></Canh>)},

    {id: 'H6-14a', tu: 'Đây là một trong', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 580, 1.15], [860, 580, 1.15]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" /><N ai="hoan-thu" x={740} y={945} co={0.94} doi={[['Rất nhiều người hỏi', {huong: 'trai', x: 560, giay: 2}]]} ra={['trai', 'về nhà bình an']} /></Canh>)},
    {id: 'H6-14b', tu: 'Theo nguyên tác Kiều', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[1060, 590, 1.25], [1120, 600, 1.5]]}><N ai={PN} x={1190} y={940} co={0.92} huong="trai" /></Canh>)},

    {id: 'H6-15a', tu: 'Nhưng tôi có một góc', hinh: (
      <Giay><svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}} fill="none" stroke="#A5532F" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" opacity={0.75}><path d="M960 520L520 850M960 520L1400 850M620 960H1300" /></svg>
        <N ai="thuc-sinh" bc="bt" x={960} y={560} co={0.72} doi={[['Người không dám nói', {bc: 'so'}]]} the="Thúc Sinh" theLuc="là Thúc Sinh" /><N ai="hoan-thu" bc="buon" x={470} y={990} co={0.8} the="Hoạn Thư" theLuc="Hoạn Thư cũng là" /><N ai="thuy-kieu" bc="buon" x={1450} y={990} co={0.8} huong="trai" the="Thúy Kiều" theLuc="Kiều hiểu điều đó" /></Giay>)},
    {id: 'H6-15b', tu: 'Còn những kẻ Kiều', hinh: (
      <Giay><D ten="dong-tien_chong" x={960} y={1000} co={1.7} luc={0.2} kieu="roi" />
        {([['ma-giam-sinh', 'Mã Giám Sinh', 330], ['tu-ba', 'Tú Bà', 660], ['so-khanh', 'Sở Khanh', 1250], ['bac-hanh', 'Bạc Hạnh', 1570]] as [TenNV, string, number][]).map(([ai, m, x], i) => <span key={ai}><N ai={ai} bongDen mo={0.22} khongBong x={x} y={930} co={0.92} huong={i > 1 ? 'trai' : 'phai'} ra={['mo', m]} /><N ai={ai} bc="gian-xao" x={x} y={930} co={0.92} vao="hien" luc={m} huong={i > 1 ? 'trai' : 'phai'} /></span>)}
        <ChuTo chu="vì tiền" x={960} y={400} co={120} luc="hại nàng vì tiền" vienDay={0} /></Giay>)},
    {id: 'H6-15c', tu: 'Hoạn Thư hành hạ Kiều', vao: 'cat', hinh: (
      <Giay><N ai="hoan-thu" bc="buon" x={520} y={930} co={1} /><ChuTo chu="vì ghen" x={520} y={250} co={104} luc="vì ghen" vienDay={0} />
        <Hien luc="Còn đem người ra"><svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><path d="M960 200V960" stroke="#A5532F" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" /></svg>
          <N ai="tu-ba" bc="gian-xao" x={1250} y={930} co={0.86} huong="trai" /><N ai="ma-giam-sinh" bc="gian-xao" x={1600} y={930} co={0.86} huong="trai" /><D ten="dong-tien_chong" x={1425} y={1000} co={1.2} /></Hien><ChuTo chu="mua bán người" x={1420} y={250} co={104} luc="Còn đem người ra" mau="#2B1B14" vienDay={0} /></Giay>)},
    {id: 'H6-15d', tu: 'Theo tôi Kiều tha', hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 545, 1.05], [960, 380, 1.5]]}><N ai={PN} {...GHE} doi={[['phân biệt được', {bc: 'vui'}]]} /></Canh>)},
    {id: 'H6-16', lang: 12, langTho: ['Tha ra thì cũng may đời', 'Làm ra thì cũng ra người nhỏ nhen'], tho: {x: 960, y: 760}, hinh: (
      <Canh nen="truong-bao-an_ngay" may={[[960, 500, 1.02], [960, 430, 1.16]]}><Hat loai="bui" so={16} /></Canh>)},
  ],
};
