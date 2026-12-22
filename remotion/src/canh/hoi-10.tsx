import {Canh, ChuTo, D, Giay, Hat, Hien, HoiTuong, LapLanh, MatBan, N, NangTroi, QuangDen, type Hoi} from './chung';

const XAM = 'thuy-kieu-ao-xam', KIEU = 'thuy-kieu', KIM = 'kim-trong', VAN = 'thuy-van';
const LONG = <><QuangDen x={445} y={245} /><QuangDen x={1475} y={245} /><QuangDen x={480} y={480} r={160} /><QuangDen x={1440} y={480} r={160} /></>;
const NEN_TH = <QuangDen x={945} y={350} r={380} manh={0.45} />;
const DEN_BC = <QuangDen x={265} y={240} />;
/** Khuôn hình có thơ ở tiệc đoàn viên: neo lên trên để vầng trăng trong khung cửa nằm dưới, lệch phải vệt chữ. */
const MAY_THO: [number, number, number][] = [[800, 450, 1.2], [790, 440, 1.24]];
const THO_X = {x: 640};
const BAN = <LapLanh x={1310} y={510} w={170} h={110} />;

export const HOI_10: Hoi = {
  ma: 'H10', so: 'Hồi 10', ten: 'Đoàn tụ', giong: ['12_hoi-10_doan-tu'], dau: 3, the: true,
  canh: [
    {id: 'H10-01a', tu: 'Giác Duyên dẫn cả', hinh: (
      <Canh nen="am-tranh_ngay" may={[[960, 560, 1.04], [860, 570, 1.14]]}><N ai="vuong-ong" x={1010} y={930} co={0.82} huong="trai" vao="phai" luc={0} /><N ai="vuong-ba" x={1240} y={935} co={0.8} huong="trai" vao="phai" luc={0.15} /><N ai={KIM} x={1470} y={930} co={0.82} huong="trai" vao="phai" luc={0.3} /><N ai="giac-duyen" bc="vui" x={760} y={935} co={0.86} huong="trai" vao="phai" luc={0} /></Canh>)},
    {id: 'H10-01b', tu: 'Cửa am mở ra', hinh: (
      <Canh nen="am-tranh_ngay" may={[[480, 520, 1.6], [500, 540, 1.5]]}><QuangDen x={345} y={540} r={330} mau="255,232,170" manh={0.75} /><N ai={XAM} bc="ngac-nhien" x={350} y={735} co={0.6} vao="hien" luc={0.3} doi={[['Thúy Kiều gặp lại', {x: 560, y: 900, co: 0.86, giay: 1.8}]]} /></Canh>)},
    {id: 'H10-01c', tu: 'gặp lại em gái', hinh: (
      <Canh nen="am-tranh_ngay" may={[[960, 580, 1.12], [960, 590, 1.25]]}><N ai={XAM} bc="ngac-nhien" x={660} y={935} co={0.94} doi={[['Và gặp lại', {bc: 'khoc'}]]} /><N ai={VAN} bc="khoc" x={1080} y={940} co={0.92} huong="trai" ra={['mo', 'Và gặp lại']} /><N ai="vuong-quan" bc="khoc" x={1380} y={940} co={0.92} huong="trai" ra={['mo', 'Và gặp lại']} /><N ai={KIM} bc="khoc" x={1130} y={940} co={0.96} huong="trai" vao="hien" luc="Và gặp lại" /></Canh>)},

    {id: 'H10-02a', tu: 'Mười lăm năm Cô', hinh: (
      <Canh nen="am-tranh_ngay" may={[[960, 590, 1.25], [960, 600, 1.5]]}><N ai={KIEU} x={760} y={935} co={0.86} mo={0.55} khongBong /><N ai={XAM} bc="khoc" x={1120} y={940} co={0.98} huong="trai" /><ChuTo chu="15 tuổi" x={760} y={330} co={64} luc="Cô gái mười lăm" mau="#2B1B14" /><ChuTo chu="30 tuổi" x={1120} y={330} co={64} luc="giờ đã ba mươi" /></Canh>)},
    {id: 'H10-02b', tu: 'Người ta không nói', hinh: (
      <Canh nen="am-tranh_ngay" may={[[1040, 560, 1.12], [1040, 570, 1.2]]}><N ai={VAN} bc="khoc" x={610} y={920} co={0.76} /><N ai="vuong-quan" bc="khoc" x={1340} y={920} co={0.76} huong="trai" /><N ai={KIM} bc="khoc" x={1570} y={945} co={0.8} huong="trai" /><N ai={XAM} bc="khoc" x={985} y={950} co={0.8} /><N ai="vuong-ong" bc="khoc" x={785} y={960} co={0.8} /><N ai="vuong-ba" bc="khoc" x={1180} y={965} co={0.78} huong="trai" /></Canh>)},

    {id: 'H10-03a', tu: 'Cả nhà rước Kiều', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 560, 1.06], [960, 580, 1.16]]}><N ai={VAN} bc="vui" x={960} y={955} co={0.92} huong="phai" tay={{dang: 'cam', vat: 'chen-ruou_day', vy: -70, vco: 2, dy: -70, dx: -30, luc: 'Thúy Vân đứng lên'}} /><N ai={KIEU} x={1320} y={955} co={0.92} huong="trai" /><N ai={KIM} x={590} y={955} co={0.94} />{LONG}</Canh>)},
    {id: 'H10-03b', tu: 'Còn duyên may lại', tho: THO_X, hinh: (
      <Canh nen="tiec-doan-vien_dem" may={MAY_THO}><N ai={VAN} bc="vui" x={620} y={870} co={0.86} /><N ai={KIEU} bc="buon" x={980} y={870} co={0.86} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-03c', tu: 'Người năm ấy vẫn', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 560, 1.08], [990, 320, 1.7, 'Vầng trăng năm ấy'], [990, 320, 1.8]]}><N ai={VAN} bc="vui" x={760} y={955} co={0.94} ra={['mo', 'Vầng trăng năm ấy']} /><N ai={KIEU} bc="buon" x={1140} y={955} co={0.94} huong="trai" ra={['mo', 'Vầng trăng năm ấy']} />{LONG}</Canh>)},
    {id: 'H10-03d', tu: 'Nhưng Kiều gạt đi', vao: 'cat', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[1100, 610, 1.5], [1120, 610, 1.6]]}><N ai={KIEU} bc="buon" x={1140} y={955} co={0.98} huong="trai" tay={{dang: 'mo', dy: -80, luc: 0.2, dong: 'phay'}} />{LONG}</Canh>)},

    {id: 'H10-04a', tu: 'Nàng nói thân này', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 590, 1.2], [1040, 600, 1.4]]}><N ai={KIM} bc="buon" x={740} y={955} co={0.96} /><N ai={KIEU} bc="buon" x={1140} y={955} co={0.96} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-04b', tu: 'Lời thề dưới trăng', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 580, 1.12], [1000, 580, 1.22]]}><N ai={KIEU} bc="buon" x={1200} y={955} co={0.98} huong="trai" /><HoiTuong x={680} y={490} r={250} luc={0.2} ra="chứ không phải"><Canh rong={500} cao={500} nen="vuon-nha-vuong_dem-trang" may={[[960, 560, 0.84], [960, 570, 0.92]]}><N ai={KIEU} bc="vui" x={820} y={905} co={0.86} /><N ai={KIM} bc="vui" x={1110} y={905} co={0.88} huong="trai" /></Canh></HoiTuong>{LONG}</Canh>)},
    {id: 'H10-04c', tu: 'Nếu chàng còn nghĩ', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 590, 1.25], [960, 600, 1.4]]}><N ai={KIM} bc="buon" x={760} y={955} co={0.96} /><N ai={KIEU} bc="bt" x={1150} y={955} co={0.96} huong="trai" tay={{dang: 'mo', dy: -50}} />{LONG}</Canh>)},
    {id: 'H10-04d', tu: 'Đem tình cầm sắt', hinh: (
      <Giay><D ten="dan-cam-sat" x={960} y={620} rong={1000} giua bong ra="đổi ra cầm cờ" /><D ten="dan-cua-kieu" x={620} y={640} rong={330} giua xoay={-24} luc="đổi ra cầm cờ" kieu="nay" bong /><D ten="ban-co" x={1240} y={660} rong={720} giua luc="đổi ra cầm cờ" kieu="nay" bong /></Giay>)},
    {id: 'H10-04e', tu: 'Cầm sắt là hai', hinh: (
      <Giay><D ten="dan-cam-sat" x={960} y={430} rong={1000} giua bong /><ChuTo chu="cầm sắt: tình vợ chồng" x={960} y={840} co={92} luc="ý chỉ tình" vienDay={0} /></Giay>)},
    {id: 'H10-04f', tu: 'Cầm cờ là đánh', hinh: (
      <Giay><D ten="dan-cua-kieu" x={620} y={440} rong={330} giua xoay={-24} luc={0.1} kieu="nay" bong /><D ten="ban-co" x={1240} y={470} rong={720} giua luc="chơi cờ" kieu="nay" bong /><ChuTo chu="cầm cờ: tình tri kỷ" x={960} y={870} co={92} luc="là tình bạn" vienDay={0} /></Giay>)},

    {id: 'H10-05a', tu: 'Và Kim Trọng trả', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[920, 590, 1.2], [860, 600, 1.4]]}><N ai={KIM} x={760} y={955} co={0.98} /><N ai={KIEU} bc="buon" x={1150} y={955} co={0.96} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-05b', tu: 'Xưa nay trong đạo', tho: THO_X, hinh: (
      <Canh nen="tiec-doan-vien_dem" may={MAY_THO}><N ai={KIM} x={620} y={870} co={0.88} /><N ai={KIEU} bc="buon" x={980} y={870} co={0.86} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-05c', tu: 'Có khi biến có', tho: THO_X, hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[790, 440, 1.24], [775, 435, 1.26]]}><N ai={KIM} x={620} y={870} co={0.88} /><N ai={KIEU} bc="ngac-nhien" x={980} y={870} co={0.86} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-05d', tu: 'Như nàng lấy hiếu', tho: THO_X, hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[775, 435, 1.26], [765, 430, 1.28]]}><N ai={KIM} x={620} y={870} co={0.88} tay={{dang: 'mo', dy: -50}} /><N ai={KIEU} bc="ngac-nhien" x={980} y={870} co={0.86} huong="trai" doi={[['Bụi nào cho', {bc: 'khoc'}]]} />{LONG}</Canh>)},
    {id: 'H10-05e', tu: 'Xưa nay chữ trinh', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[900, 590, 1.25], [820, 600, 1.45]]}><N ai={KIM} x={760} y={955} co={0.98} /><N ai={KIEU} bc="ngac-nhien" x={1150} y={955} co={0.96} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-05f', tu: 'Như nàng nàng đã', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[1000, 590, 1.3], [1100, 600, 1.55]]}><N ai={KIM} x={760} y={955} co={0.98} /><N ai={KIEU} bc="buon" x={1150} y={955} co={0.98} huong="trai" doi={[['Thì bụi bặm', {bc: 'khoc'}]]} />{LONG}</Canh>)},

    {id: 'H10-06a', tu: 'Các bạn nghĩ xem', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 580, 1.12], [960, 610, 1.6]]}><N ai={KIM} x={960} y={955} co={1} />{LONG}</Canh>)},
    {id: 'H10-06b', tu: 'nói rằng trinh tiết', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[880, 600, 1.45], [900, 600, 1.6]]}><N ai={KIM} x={760} y={955} co={1} />{LONG}<ChuTo chu="ở tấm lòng" x={1130} y={560} co={110} luc="nằm ở tấm lòng" /></Canh>)},
    {id: 'H10-06c', tu: 'Tôi nghĩ nếu viết', hinh: (
      <Giay may={[[960, 540, 1.02], [960, 540, 1.1]]}><D ten="sach-truyen-kieu_mo" x={960} y={560} rong={1120} giua bong noi={3} /><Hat loai="hoa-dao" so={14} /></Giay>)},

    {id: 'H10-07a', tu: 'Nghe Kim nói hết', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 570, 1.08], [960, 590, 1.25]]}><N ai={KIM} bc="vui" x={780} y={955} co={0.96} /><N ai={KIEU} bc="bt" x={1140} y={955} co={0.94} huong="trai" /><D ten="nen-do" x={480} y={960} co={1.6} luc="Lễ thành hôn" kieu="nay" /><D ten="nen-do" x={1440} y={960} co={1.6} luc="Lễ thành hôn" kieu="nay" />{LONG}</Canh>)},
    {id: 'H10-07b', tu: 'Nhưng đêm tân hôn', hinh: (
      <Canh nen="phong-tan-hon_dem" may={[[960, 560, 1.06], [1040, 580, 1.25]]}><N ai={KIM} x={715} y={880} co={0.9} /><N ai={KIEU} bc="buon" x={1205} y={880} co={0.9} huong="trai" />{NEN_TH}</Canh>)},
    {id: 'H10-07c', tu: 'Và lần này Kim', hinh: (
      <Canh nen="phong-tan-hon_dem" may={[[820, 560, 1.4], [780, 570, 1.5]]}><N ai={KIM} x={715} y={880} co={0.9} doi={[['Kim Trọng hiểu', {bc: 'vui', nghieng: 5, giay: 0.5}], ['và đồng ý', {nghieng: 0, giay: 0.4}]]} /><N ai={KIEU} bc="buon" x={1205} y={880} co={0.9} huong="trai" />{NEN_TH}</Canh>)},
    {id: 'H10-07d', tu: 'Ai ngờ lại họp', tho: {x: 1120}, hinh: (
      <Canh nen="phong-tan-hon_dem" may={[[960, 540, 1.02], [960, 540, 1.1]]}><N ai={KIM} bc="vui" x={715} y={880} co={0.88} /><N ai={KIEU} bc="bt" x={1205} y={880} co={0.88} huong="trai" />{NEN_TH}</Canh>)},
    {id: 'H10-07e', tu: 'Ai ngờ còn được', hinh: (
      <Canh nen="phong-tan-hon_dem" may={[[960, 560, 1.12], [960, 570, 1.22]]}><N ai={KIM} bc="vui" x={715} y={880} co={0.9} /><N ai={KIEU} bc="vui" x={1205} y={880} co={0.9} huong="trai" />{NEN_TH}</Canh>)},
    {id: 'H10-07f', tu: 'Từ đó hai người', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[960, 560, 1.06], [960, 580, 1.2]]}><N ai={KIEU} bc="vui" x={840} y={920} co={0.94} /><N ai={KIM} bc="vui" x={1200} y={920} co={0.96} huong="trai" /><Hat loai="hoa-dao" so={14} /><NangTroi vong={1} /></Canh>)},

    {id: 'H10-08a', tu: 'Vậy lời thề dưới', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" loc="xam" may={[[960, 540, 1.04], [960, 560, 1.16]]}><N ai={KIEU} x={780} y={910} co={0.9} /><N ai={KIM} x={1140} y={910} co={0.92} huong="trai" /></Canh>)},
    {id: 'H10-08b', tu: 'Nếu lời thề ấy', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" loc="xam" may={[[930, 590, 1.15], [930, 600, 1.3]]}><N ai={VAN} bc="khoc" x={740} y={905} co={0.96} /><N ai={KIEU} bc="khoc" x={1110} y={955} co={0.84} huong="trai" nghieng={-14} /></Canh>)},
    {id: 'H10-08c', tu: 'Nhưng các bạn đọc', am: ['de-dem'], hinh: (
      <><Canh nen="vuon-nha-vuong_dem-trang" loc="xam" may={[[960, 560, 1.3], [960, 560, 1.4]]} phu={<MatBan toi y={400}><D ten="to-the" x={700} y={990} rong={560} xoay={-4} bong /><D ten="mon-toc_nguyen" x={1330} y={960} rong={300} bong ra="là trăm năm" /></MatBan>} /><Hien luc="là trăm năm"><QuangDen x={1330} y={640} r={460} mau="255,206,120" manh={0.7} /></Hien><ChuTo chu="trăm năm" x={1330} y={640} co={160} luc="là trăm năm" /></>)},
    {id: 'H10-08d', tu: 'Và Kim Trọng đã', hinh: (
      <Canh nen="duong-hoang-hon" loc="xam" may={[[960, 570, 1.08], [1000, 580, 1.2]]}><N ai={KIM} bc="buon" x={640} y={920} co={0.94} doi={[[0.5, {x: 1000, giay: 5}], ['làm quan rồi', {mo: 0, giay: 0.4}]]} /><N ai="kim-trong-ao-quan" bc="buon" x={1000} y={920} co={0.96} vao="hien" luc="làm quan rồi" /><Hat loai="la-phong" so={18} gio={2} /></Canh>)},
    {id: 'H10-08e', tu: 'Đến khi gặp lại', hinh: (
      <Canh nen="am-tranh_ngay" may={[[980, 580, 1.15], [980, 590, 1.35]]}><N ai={XAM} bc="khoc" x={810} y={940} co={0.94} /><N ai={KIM} bc="khoc" x={1190} y={940} co={0.96} huong="trai" tay={{dang: 'mo', dy: -50, luc: 'chàng vẫn mở'}} doi={[['chàng vẫn mở', {bc: 'vui', x: 1130, giay: 1.2}]]} /></Canh>)},
    {id: 'H10-08f', tu: 'Có những lời hứa', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 420, 1.35], [960, 540, 1.06]]}><N ai={KIEU} bc="bt" x={790} y={910} co={0.88} /><N ai={KIM} bc="bt" x={1130} y={910} co={0.9} huong="trai" /><Hat loai="dom-dom" so={16} /></Canh>)},

    {id: 'H10-09a', tu: 'Nhiều người hay nói', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 560, 1.05], [960, 580, 1.2]]}><N ai={VAN} bc="vui" x={600} y={955} co={0.94} /><N ai={KIM} x={960} y={960} co={0.96} /><N ai={KIEU} bc="vui" x={1320} y={955} co={0.94} huong="trai" />{LONG}</Canh>)},
    {id: 'H10-09b', tu: 'Nhưng tôi không nghĩ', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 600, 1.35], [960, 600, 1.55]]}><N ai={KIM} x={960} y={960} co={0.98} />{LONG}</Canh>)},
    {id: 'H10-09c', tu: 'Tôi nghĩ đó là', hinh: (
      <Giay><D ten="to-the" x={960} y={430} rong={560} giua xoay={-3} noi={3} bong /><ChuTo chu="kết có hậu cho một lời thề" x={960} y={925} co={88} luc="cái kết có hậu" vienDay={0} /></Giay>)},
    {id: 'H10-09d', tu: 'Cái kết của Truyện', hinh: (
      <Canh nen="tiec-doan-vien_dem" may={[[960, 590, 1.2], [960, 560, 1.05]]}><N ai={VAN} bc="vui" x={600} y={955} co={0.94} /><N ai={KIM} bc="vui" x={960} y={960} co={0.96} /><N ai={KIEU} bc="vui" x={1320} y={955} co={0.94} huong="trai" />{LONG}</Canh>)},

    {id: 'H10-10a', tu: 'Cụ Nguyễn Du tả', am: ['de-dem'], hinh: (
      <Canh nen="ban-co-duoi-trang_dem" may={[[960, 560, 1.18], [960, 550, 1.08]]}>{BAN}<N ai={KIEU} bc="vui" x={600} y={935} co={0.92} /><N ai={KIM} bc="vui" x={1320} y={935} co={0.94} huong="trai" />{DEN_BC}</Canh>)},
    {id: 'H10-10b', tu: 'Khi chén rượu khi', tho: {x: 620}, am: ['de-dem'], hinh: (
      <Canh nen="ban-co-duoi-trang_dem" may={[[960, 540, 1.03], [960, 540, 1.08]]}>{BAN}<N ai={KIEU} bc="vui" x={600} y={935} co={0.92} /><N ai={KIM} bc="vui" x={1320} y={935} co={0.94} huong="trai" />{DEN_BC}</Canh>)},
    {id: 'H10-10c', tu: 'Khi cùng nâng chén', am: ['de-dem'], hinh: (
      <Canh nen="ban-co-duoi-trang_dem" may={[[960, 640, 1.35], [960, 740, 1.7, 'khi đánh một'], [1500, 560, 1.6, 'Khi ngắm hoa'], [1240, 340, 1.5, 'khi ngồi chờ'], [1240, 330, 1.5]]}>{BAN}<N ai={KIEU} bc="vui" x={600} y={935} co={0.92} tay={{dang: 'cam', vat: 'chen-ruou_day', vy: -70, vco: 2, dy: -60, dx: -30, ra: 'khi đánh một'}} /><N ai={KIM} bc="vui" x={1320} y={935} co={0.94} huong="trai" tay={{dang: 'cam', vat: 'chen-ruou_day', vy: -70, vco: 2, dy: -60, dx: -30, ra: 'khi đánh một'}} />{DEN_BC}</Canh>)},
    {id: 'H10-10d', tu: 'Sau mười lăm năm', am: ['de-dem'], hinh: (
      <Canh nen="ban-co-duoi-trang_dem" may={[[720, 600, 1.4], [760, 590, 1.25]]}>{BAN}<N ai={KIEU} bc="vui" x={600} y={935} co={0.94} /><N ai={KIM} bc="vui" x={1320} y={935} co={0.94} huong="trai" />{DEN_BC}</Canh>)},
    {id: 'H10-11', lang: 14, langTho: ['Khi chén rượu khi cuộc cờ', 'Khi xem hoa nở khi chờ trăng lên'], tho: {x: 620}, am: ['de-dem'], hinh: (
      <Canh nen="ban-co-duoi-trang_dem" may={[[960, 550, 1.12], [960, 540, 1]]}>{BAN}<N ai={KIEU} bc="vui" x={600} y={935} co={0.92} /><N ai={KIM} bc="vui" x={1320} y={935} co={0.94} huong="trai" />{DEN_BC}<Hat loai="dom-dom" so={16} /></Canh>)},
  ],
};
