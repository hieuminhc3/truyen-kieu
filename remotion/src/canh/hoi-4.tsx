import {Canh, ChuTo, D, DenDan, Giay, GonSong, Hat, HoiTuong, LapLanh, LoiHua, N, Ngua, QuangDen, SongVo, Suong, Tieng, TuDien, VienToi, type Hoi} from './chung';

const LX = <><QuangDen x={450} y={270} /><QuangDen x={1475} y={270} /></>;
const DEN_QT = <QuangDen x={1562} y={390} r={360} />;
const DAN = {dang: 'gay-dan', vat: 'dan-cua-kieu', vx: -40, vy: 30, vxoay: 18, dx: -130, dy: 0, vco: 0.8, dong: 'gay'} as const;

export const HOI_4: Hoi = {
  ma: 'H4', so: 'Hồi 4', ten: 'Lầu xanh', giong: ['06_hoi-4_lau-xanh'], dau: 3, the: true,
  canh: [
    {id: 'H4-01a', tu: 'Kiều theo Mã Giám Sinh', hinh: (
      <Canh nen="duong-hoang-hon" may={[[900, 640, 1.25], [980, 580, 1.12]]}><N ai="ma-giam-sinh" bc="gian-xao" x={1190} y={930} co={0.9} doi={[[2.4, {x: 1120, y: 740, co: 0.56, giay: 5}]]} />
        <D ten="kieu" x={740} y={940} co={0.94} di={{luc: 2.4, x: 860, y: 735, co: 0.6, giay: 5}} /><N ai="thuy-kieu" bc="so" x={738} y={880} co={0.44} khongBong dung doi={[[2.4, {x: 859, y: 699, co: 0.264, giay: 5}]]} /><Hat loai="la-phong" so={22} gio={1.6} /></Canh>)},
    {id: 'H4-01b', tu: 'Và ngay đêm đầu', am: ['de-dem'], hinh: (
      <Canh nen="quan-tro_dem" may={[[960, 580, 1.12], [960, 590, 1.24]]}><N ai="ma-giam-sinh" bongDen mo={0.42} x={1020} y={860} co={1.5} khongBong huong="trai" doi={[['đã rơi xuống', {bc: 'gian-xao', x: 940, giay: 1.4}]]} /><N ai="thuy-kieu" bc="so" x={680} y={930} co={0.96} />{DEN_QT}</Canh>)},
    {id: 'H4-01c', tu: 'Mã Giám Sinh chẳng phải', am: ['de-dem'], hinh: (
      <Canh nen="quan-tro_dem" may={[[1040, 600, 1.45], [1050, 600, 1.6]]}><N ai="ma-giam-sinh" x={1080} y={930} co={1.04} huong="trai" doi={[['đi cưới vợ', {bc: 'gian-xao'}]]} />{DEN_QT}</Canh>)},
    {id: 'H4-01d', tu: 'Hắn là kẻ chuyên', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 590, 1.12], [960, 590, 1.22]]}><N ai="ma-giam-sinh" bc="gian-xao" x={700} y={930} co={1} tay={{dang: 'ngua', dy: -40, luc: 'Chủ lầu xanh'}} /><N ai="tu-ba" bc="vui" x={1190} y={930} co={1.08} huong="trai" the="Tú Bà" theLuc="Chủ lầu xanh" /><D ten="bac-nen" x={940} y={940} co={1.5} luc="Chủ lầu xanh" kieu="nay" /></Canh>)},
    {id: 'H4-01e', tu: 'Mà trước khi giao', am: ['de-dem'], hinh: (
      <><Canh nen="quan-tro_dem" may={[[960, 570, 1.2], [1020, 560, 1.4]]}><N ai="ma-giam-sinh" bongDen mo={0.5} x={1150} y={900} co={1.35} khongBong huong="trai" doi={[[0.6, {x: 960, co: 1.95, y: 1050, giay: 5}]]} /><QuangDen x={1562} y={390} r={360} tat="ngay trong đêm" /></Canh><DenDan luc="ngay trong đêm" giay={0.15} toi={0.9} /></>)},
    {id: 'H4-01f', tu: 'Lời hứa cưới xin', am: ['de-dem'], hinh: (
      <Canh nen="quan-tro_dem" loc="toi" may={[[760, 600, 1.4], [720, 620, 1.6]]}><N ai="thuy-kieu" bc="khoc" x={700} y={930} co={0.98} huong="trai" /><VienToi manh={0.6} /></Canh>)},

    {id: 'H4-02a', tu: 'Đến Lâm Tri', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[900, 560, 1.05], [960, 570, 1.18]]}><N ai="thuy-kieu" bc="buon" x={600} y={930} co={0.94} vao="trai" luc={0} /><N ai="tu-ba" x={1130} y={915} co={1.05} huong="trai" /></Canh>)},
    {id: 'H4-02b', tu: 'Thoắt trông nhờn nhợt', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[1040, 545, 1.18], [1080, 535, 1.32]]}><N ai="tu-ba" x={1130} y={925} co={1.05} huong="trai" /></Canh>)},
    {id: 'H4-02c', tu: 'Da dẻ nhờn nhợt', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[1120, 580, 2.0], [1100, 600, 1.35, 'mụ này ăn'], [1090, 600, 1.3]]}><N ai="tu-ba" x={1130} y={925} co={1.05} huong="trai" doi={[['Câu sau còn', {bc: 'gian-xao'}]]} /></Canh>)},

    {id: 'H4-03a', tu: 'Đến lúc này Kiều', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[820, 590, 1.25], [780, 620, 1.55]]}><N ai="tu-ba" bc="gian-xao" x={1250} y={920} co={1.05} huong="trai" /><N ai="thuy-kieu" bc="buon" x={740} y={930} co={0.98} doi={[['Mình bị bán', {bc: 'so'}]]} /></Canh>)},
    {id: 'H4-03b', tu: 'Còn Tú Bà khi', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 590, 1.2], [1000, 610, 1.4]]}><N ai="tu-ba" bc="bt" x={1180} y={930} co={1.08} huong="trai" doi={[['thì nổi trận', {bc: 'gian', x: 1090, giay: 0.5}]]} tay={{dang: 'chi', dy: -90, luc: 'thì nổi trận', dong: 'phay'}} /><N ai="thuy-kieu" bc="so" x={700} y={930} co={0.98} /></Canh>)},
    {id: 'H4-03c', tu: 'Kiều không khóc', vao: 'cat', hinh: (
      <><Canh nen="lau-xanh_ngay" may={[[760, 600, 1.5], [760, 610, 1.75]]}><N ai="thuy-kieu" x={740} y={930} co={1} tay={{dang: 'cam', vat: 'dao-cua-kieu', vy: -110, vx: 20, vco: 1.6, dy: -90, dx: -30, luc: 'Nàng rút con dao'}} /><VienToi manh={0.5} /></Canh><DenDan luc="và tự đâm" giay={0.12} /></>)},

    {id: 'H4-04a', tu: 'Đang lúc mê man', vao: 'den', hinh: (
      <Canh nen="mo-dam-tien_suong-mu" loc="mo" may={[[960, 580, 1.08], [980, 600, 1.26]]}><N ai="dam-tien-hon-ma" bc="buon" x={1200} y={905} co={1} huong="trai" vao="hien" luc="Kiều lại mơ" mo={0.88} /><N ai="thuy-kieu" bc="so" x={740} y={935} co={0.98} /><Suong manh={0.75} /></Canh>)},
    {id: 'H4-04b', tu: 'Sông Tiền Đường', tho: {x: 760}, hinh: (
      <Canh nen="song-dem" loc="mo" may={[[930, 540, 1.04], [960, 540, 1.1]]}><LapLanh x={1540} y={330} w={300} h={600} /><Suong manh={0.6} /></Canh>)},
    {id: 'H4-04c', tu: 'Một cái hẹn ở', hinh: (
      <Canh nen="song-dem" may={[[960, 540, 1.1], [1060, 520, 1.3]]}><LapLanh x={1540} y={330} w={300} h={600} /><GonSong x={820} y={800} /><Suong manh={0.4} /><ChuTo chu="Sông Tiền Đường" x={880} y={410} co={104} luc={0.3} mau="#F1E4C6" vienDay={0} /></Canh>)},

    {id: 'H4-05a', tu: 'Kiều được cứu sống', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[900, 610, 1.3], [940, 600, 1.2]]}><D ten="goi" x={640} y={950} co={1.3} /><N ai="thuy-kieu" bc="buon" x={700} y={945} co={0.92} nghieng={-7} /><N ai="tu-ba" bc="so" x={1150} y={925} co={1.06} huong="trai" doi={[['lập tức đổi giọng', {bc: 'vui', x: 1060, giay: 0.7}]]} /></Canh>)},
    {id: 'H4-05b', tu: 'thôi con cứ yên tâm', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 600, 1.4], [980, 600, 1.5]]}><D ten="goi" x={640} y={950} co={1.3} /><N ai="thuy-kieu" bc="buon" x={700} y={945} co={0.92} nghieng={-7} /><N ai="tu-ba" bc="vui" x={1060} y={925} co={1.06} huong="trai" tay={{dang: 'mo', dy: -70, dong: 'phay'}} /><LoiHua chu="một tấm chồng tử tế" x={1450} y={370} luc="một tấm chồng" xoay={3} rong={290} /></Canh>)},
    {id: 'H4-05c', tu: 'Rồi mụ đưa Kiều', hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[1150, 460, 1.4], [960, 540, 1.02]]}><Hat loai="bui" so={12} /></Canh>)},

    {id: 'H4-06a', tu: 'Trước lầu Ngưng Bích', tho: {x: 640}, hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[930, 540, 1.03], [960, 545, 1.1]]}><N ai="thuy-kieu" bc="buon" x={860} y={870} co={0.72} /></Canh>)},
    {id: 'H4-06b', tu: 'Khóa xuân tức là', hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[900, 640, 1.5], [1060, 470, 1.35]]}><N ai="thuy-kieu" bc="buon" x={860} y={880} co={0.8} /></Canh>)},
    {id: 'H4-06c', tu: 'Một mình trên lầu', am: ['de-dem'], hinh: (
      <Canh nen="lau-ngung-bich_dem-trang" may={[[960, 560, 1.1], [1000, 580, 1.25]]}><N ai="thuy-kieu" bc="buon" x={900} y={900} co={0.95} /><QuangDen x={1308} y={190} r={280} mau="240,238,205" manh={0.4} /></Canh>)},

    {id: 'H4-07a', tu: 'Tưởng người dưới nguyệt', tho: {x: 600}, am: ['de-dem'], hinh: (
      <Canh nen="lau-ngung-bich_dem-trang" may={[[950, 540, 1.04], [960, 545, 1.1]]}><N ai="thuy-kieu" bc="buon" x={1120} y={910} co={0.95} huong="trai" /><QuangDen x={1308} y={190} r={280} mau="240,238,205" manh={0.4} />
        <HoiTuong x={600} y={590} r={250} luc={0.6}><Canh rong={500} cao={500} nen="vuon-nha-vuong_dem-trang" may={[[960, 560, 0.8], [960, 570, 0.86]]}><N ai="thuy-kieu" bc="vui" x={790} y={920} co={0.98} /><N ai="kim-trong" bc="vui" x={1130} y={920} co={0.98} huong="trai" /></Canh></HoiTuong></Canh>)},
    {id: 'H4-07b', tu: 'Nhớ người đã cùng', am: ['de-dem'], hinh: (
      <Canh nen="lau-ngung-bich_dem-trang" may={[[900, 580, 1.2], [860, 570, 1.32]]}><N ai="thuy-kieu" bc="buon" x={1120} y={910} co={0.95} huong="trai" doi={[['Giờ này chắc', {bc: 'khoc'}]]} />
        <HoiTuong x={600} y={520} r={270} luc={-99} ra={-0.9}><Canh rong={540} cao={540} nen="vuon-nha-vuong_dem-trang" may={[[960, 560, 0.86], [1000, 570, 0.92]]}><N ai="thuy-kieu" bc="vui" x={790} y={920} co={0.98} ra={['mo', 'Giờ này chắc']} /><N ai="kim-trong" bc="vui" x={1130} y={920} co={0.98} huong="trai" doi={[['Giờ này chắc', {bc: 'buon', x: 980, giay: 1.4}]]} /></Canh></HoiTuong></Canh>)},

    {id: 'H4-08a', tu: 'Rồi Kiều nhớ đến', am: ['de-dem'], hinh: (
      <Canh nen="lau-ngung-bich_dem-trang" may={[[900, 570, 1.12], [900, 570, 1.2]]}><N ai="thuy-kieu" bc="khoc" x={1130} y={910} co={0.95} huong="trai" />
        <HoiTuong x={610} y={500} r={270} luc={0.1}><Canh rong={540} cao={540} nen="gian-chinh-nha-vuong_ngay" may={[[960, 620, 0.88], [960, 630, 0.95]]}><N ai="vuong-ong" x={800} y={925} co={0.95} /><N ai="vuong-ba" x={1100} y={925} co={0.92} huong="trai" /></Canh></HoiTuong></Canh>)},
    {id: 'H4-08b', tu: 'Và đây là đoạn', hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[1000, 580, 1.3], [780, 470, 1.55]]}><N ai="thuy-kieu" bc="buon" x={1120} y={900} co={0.9} huong="trai" /></Canh>)},

    {id: 'H4-09a', tu: 'Buồn trông cửa bể', hinh: (
      <Canh nen="canh-buon-trong_buom-xa" may={[[960, 540, 1.0], [960, 530, 1.07]]}><LapLanh x={715} y={430} w={420} h={230} /></Canh>)},
    {id: 'H4-09b', tu: 'Buồn trông ngọn nước', hinh: (
      <Canh nen="canh-buon-trong_hoa-troi" may={[[940, 530, 1.14], [1010, 530, 1.22]]}><Hat loai="hoa-dao" so={12} gio={1.2} /></Canh>)},
    {id: 'H4-09c', tu: 'Buồn trông nội cỏ', hinh: (
      <Canh nen="canh-buon-trong_noi-co" may={[[900, 540, 1.28], [1000, 540, 1.36]]}><Suong manh={0.35} y={560} cao={240} nhanh={2} /></Canh>)},
    {id: 'H4-09d', tu: 'Buồn trông gió cuốn', hinh: (
      <><Canh nen="canh-buon-trong_song-quanh-ghe" may={[[960, 580, 1.3], [960, 610, 1.6]]}><SongVo y={965} mau="#4F8296" /></Canh></>)},

    {id: 'H4-10a', tu: 'Hai chữ Buồn trông', hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[960, 580, 1.2], [900, 560, 1.32]]}><N ai="thuy-kieu" bc="buon" x={1040} y={905} co={0.95} huong="trai" /><ChuTo chu="Buồn trông ×4" x={640} y={330} co={96} luc="lặp lại bốn lần" ra="Nhưng có một" /></Canh>)},
    {id: 'H4-10b', tu: 'Lần thứ nhất', vao: 'cat', hinh: <Canh nen="canh-buon-trong_buom-xa" may={[[1100, 440, 1.15], [1120, 430, 1.25]]} />},
    {id: 'H4-10c', tu: 'Lần thứ hai', vao: 'cat', hinh: <Canh nen="canh-buon-trong_hoa-troi" may={[[1080, 540, 1.35], [1120, 560, 1.5]]} />},
    {id: 'H4-10d', tu: 'Lần thứ ba', vao: 'cat', hinh: <Canh nen="canh-buon-trong_noi-co" may={[[900, 640, 1.5], [960, 660, 1.65]]} />},
    {id: 'H4-10e', tu: 'Và lần cuối', vao: 'cat', hinh: <Canh nen="canh-buon-trong_song-quanh-ghe" may={[[960, 620, 1.5], [960, 660, 1.9]]}><SongVo y={955} mau="#4F8296" /></Canh>},
    {id: 'H4-10f', tu: 'Nỗi sợ hãi', hinh: (
      <Canh nen="canh-buon-trong_song-quanh-ghe" may={[[960, 560, 1.15], [960, 620, 1.6]]}><N ai="thuy-kieu" bc="buon" x={956} y={765} co={0.82} khongBong doi={[['cho đến khi', {bc: 'so'}]]} /><SongVo y={945} mau="#4F8296" /></Canh>)},
    {id: 'H4-10g', tu: 'Viết được như vậy', hinh: (
      <Canh nen="canh-buon-trong_song-quanh-ghe" may={[[960, 600, 1.55], [960, 540, 1.05]]}><N ai="thuy-kieu" bc="so" x={956} y={765} co={0.82} khongBong /><SongVo y={935} mau="#4F8296" /><VienToi manh={0.55} /></Canh>)},

    {id: 'H4-11', tu: 'Đúng lúc ấy dưới', hinh: (
      <Canh nen="lau-ngung-bich_chieu" may={[[960, 560, 1.15], [880, 520, 1.38]]}><N ai="so-khanh" x={1240} y={655} co={0.62} catY={524} khongBong huong="trai" doi={[[0.3, {x: 800, giay: 4.6}], ['Hắn tên là', {bc: 'gian-xao'}]]} the="Sở Khanh" theLuc="Hắn tên là" /><N ai="thuy-kieu" bc="ngac-nhien" x={540} y={905} co={0.92} /></Canh>)},

    {id: 'H4-12a', tu: 'Kiều gửi thư', am: ['de-dem'], hinh: (
      <Canh nen="lau-ngung-bich_dem-trang" may={[[900, 580, 1.2], [880, 560, 1.32]]}><N ai="so-khanh" x={1010} y={650} co={0.66} catY={524} khongBong huong="trai" doi={[['Sở Khanh hồi âm', {bc: 'vui'}]]} /><N ai="thuy-kieu" bc="buon" x={640} y={905} co={0.95} doi={[['Sở Khanh hồi âm', {bc: 'ngac-nhien'}]]} /><D ten="la-thu" x={830} y={470} rong={150} giua xoay={-12} noi={5} luc={0.2} kieu="nay" di={{luc: 0.7, x: 950, y: 560, xoay: 16, giay: 1.2}} ra="Sở Khanh hồi âm" /></Canh>)},
    {id: 'H4-12b', tu: 'Đêm hôm ấy hắn', am: ['de-dem'], hinh: (
      <Canh nen="duong-dem" may={[[960, 590, 1.12], [980, 590, 1.2]]}><Ngua ngua="ngua-so-khanh" x={1330} y={925} co={0.84} huong="trai" /><N ai="so-khanh" bc="vui" x={1010} y={940} co={1} huong="trai" tay={{dang: 'nam', dy: -120, luc: 'thề thốt đủ điều'}} doi={[['Kiều tin', {bc: 'gian-xao'}]]} /><N ai="thuy-kieu" bc="so" x={660} y={940} co={0.96} doi={[['Kiều tin', {bc: 'bt'}]]} /><Suong manh={0.25} /></Canh>)},
    {id: 'H4-12c', tu: 'Nàng theo hắn trốn', am: ['de-dem'], hinh: (
      <><Canh nen="duong-dem" may={[[800, 620, 1.3], [1120, 620, 1.3]]}><Ngua ngua="ngua-so-khanh" x={1140} y={915} co={0.8} di={{luc: 0, toi: 1760, giay: 3.4}} /><N ai="so-khanh" x={820} y={945} co={0.98} doi={[[0.1, {x: 1400, giay: 3.2}]]} /><N ai="thuy-kieu" bc="so" x={540} y={945} co={0.94} doi={[[0.1, {x: 1130, giay: 3.2}]]} /><Suong manh={0.3} nhanh={3} /></Canh><Tieng ten="vut" to={0.25} /></>)},
    {id: 'H4-12d', tu: 'Chạy được nửa đường', vao: 'cat', am: ['de-dem'], hinh: (
      <Canh nen="duong-dem" may={[[960, 560, 1.15], [960, 600, 1.38]]}>
        {[[840, 560, 0.3], [905, 540, 0.24], [1000, 545, 0.26], [1075, 565, 0.32]].map(([x, y, c], i) => <N key={'n' + i} ai={i % 2 ? 'sai-nha' : 'ung'} bongDen mo={0.7} khongBong x={x - 14} y={y + 60} co={c * 0.9} doi={[[0, {y: y + 120, co: c * 1.2, giay: 6}]]} />)}{[[840, 560, 0.3], [905, 540, 0.24], [1000, 545, 0.26], [1075, 565, 0.32]].map(([x, y, c], i) => <D key={i} ten="duoc" x={x + 26} y={y + 20} co={c * 1.5} noi={2} di={{luc: 0, y: y + 80, co: 1.35, giay: 6}} />)}<QuangDen x={955} y={520} r={330} manh={0.55} />
        <N ai="so-khanh" bc="gian-xao" x={1220} y={940} co={1} ra={['mo', 'Biến mất không']} doi={[['Còn Sở Khanh', {x: 1320, giay: 0.8}]]} /><N ai="thuy-kieu" bc="so" x={800} y={940} co={0.98} doi={[['Biến mất không', {huong: 'phai', bc: 'ngac-nhien'}]]} huong="phai" /><Suong manh={0.35} /></Canh>)},

    {id: 'H4-13a', tu: 'Hóa ra tất cả', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[960, 590, 1.12], [960, 600, 1.28]]}><N ai="tu-ba" bc="gian-xao" x={1140} y={930} co={1.08} huong="trai" /><N ai="so-khanh" bc="gian-xao" x={780} y={935} co={1.02} vao="trai" luc={0} /></Canh>)},
    {id: 'H4-13b', tu: 'Sở Khanh là người', hinh: (
      <Canh nen="lau-xanh_ngay" may={[[800, 600, 1.6], [810, 600, 1.75]]}><N ai="tu-ba" bc="vui" x={1140} y={930} co={1.08} huong="trai" /><N ai="so-khanh" bc="gian-xao" x={780} y={935} co={1.02} doi={[['đóng vai chàng', {bc: 'vui'}], ['bỏ trốn', {bc: 'gian-xao'}]]} /></Canh>)},
    {id: 'H4-13c', tu: 'Bắt được tại trận', vao: 'cat', hinh: (
      <Canh nen="lau-xanh_ngay" loc="toi" may={[[930, 600, 1.25], [900, 620, 1.42]]}><N ai="tu-ba" bc="gian" x={1140} y={930} co={1.1} huong="trai" tay={{dang: 'chi', dy: -90, dong: 'phay'}} /><N ai="thuy-kieu" bc="khoc" x={720} y={950} co={0.88} /></Canh>)},
    {id: 'H4-13d', tu: 'Kiểu lừa này đến', hinh: (
      <Giay><N ai="so-khanh" bc="vui" x={960} y={980} co={1.02} doi={[['rồi biến mất', {bc: 'gian-xao'}]]} ra={['mo', 'Hơn hai trăm']} />
        <LoiHua chu="1 · Tạo niềm tin" x={420} y={350} luc="tạo niềm tin" xoay={-3} co={58} rong={560} /><LoiHua chu="2 · Giục thật gấp" x={420} y={630} luc="giục giã" xoay={2} co={58} rong={560} /><LoiHua chu="3 · Nạn nhân tự bước ra" x={1495} y={350} luc="để nạn nhân" xoay={3} co={54} rong={600} /><LoiHua chu="4 · Biến mất" x={1495} y={630} luc="rồi biến mất" xoay={-2} co={58} rong={560} />
        <ChuTo chu="kiểu lừa hơn 200 năm tuổi" x={960} y={190} co={84} luc={0.3} vienDay={0} /></Giay>)},
    {id: 'H4-13e', tu: 'Và tên của hắn', hinh: <TuDien />},

    {id: 'H4-14a', tu: 'Kiều bị đánh đập', hinh: (
      <Canh nen="lau-xanh_dem" loc="toi" may={[[900, 640, 1.45], [900, 660, 1.65]]}><N ai="thuy-kieu" bc="khoc" x={860} y={945} co={0.9} huong="trai" nghieng={-5} /><LoiHua chu="một tấm chồng tử tế" x={1190} y={560} luc="Lời hứa gả" xoay={6} rong={360} /><VienToi manh={0.55} /></Canh>)},
    {id: 'H4-14b', tu: 'Kiều phải ra tiếp', hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 590, 1.14], [960, 600, 1.24]]}><N ai="thuc-ong" bongDen mo={0.55} x={560} y={910} co={0.98} /><N ai="lai-do" bongDen mo={0.55} x={1370} y={910} co={0.98} huong="trai" /><N ai="thuy-kieu" bc="buon" x={960} y={935} co={1} />{LX}</Canh>)},
    {id: 'H4-14c', tu: 'Cô gái từng tự', hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 610, 1.45], [960, 610, 1.6]]}><N ai="thuy-kieu" bc="buon" x={940} y={925} co={1.02} tay={DAN} />{LX}</Canh>)},
    {id: 'H4-14d', tu: 'Đêm đêm ca hát', hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 600, 1.2], [960, 590, 1.12]]}><N ai="thuc-ong" bongDen mo={0.55} x={600} y={915} co={0.98} ra={['mo', 'Rồi khi khách']} /><N ai="lai-do" bongDen mo={0.55} x={1330} y={915} co={0.98} huong="trai" ra={['mo', 'Rồi khi khách']} /><N ai="thuy-kieu" bc="vui" x={960} y={935} co={1} tay={{dang: 'cam', vat: 'binh-ruou', vy: -110, vx: 10, vco: 1.8, dy: -60}} doi={[['Rồi khi khách', {bc: 'buon'}]]} />{LX}</Canh>)},

    {id: 'H4-15a', tu: 'Khi tỉnh rượu', am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 545, 1.1], [960, 540, 1.26]]}><D ten="binh-ruou" x={1190} y={950} co={1.7} xoay={78} giua /><D ten="chen-ruou_can" x={760} y={950} co={2.2} /><N ai="thuy-kieu" bc="buon" x={960} y={930} co={0.98} doi={[['Giật mình mình', {bc: 'ngac-nhien'}], ['xót xa', {bc: 'khoc'}]]} />{LX}</Canh>)},
    {id: 'H4-15b', tu: 'Lúc men rượu', am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 610, 1.4], [950, 600, 1.6]]}><N ai="thuy-kieu" bc="khoc" x={960} y={930} co={0.98} huong="trai" />{LX}</Canh>)},
    {id: 'H4-15c', tu: 'Một câu thơ có', am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 570, 1.12], [960, 580, 1.2]]}><N ai="thuy-kieu" bc="khoc" x={960} y={930} co={0.98} />{LX}<ChuTo chu="mình" x={560} y={480} co={120} luc="ba chữ mình" /><ChuTo chu="mình" x={960} y={270} co={120} luc={2.6} /><ChuTo chu="mình" x={1360} y={480} co={120} luc={3.1} /></Canh>)},
    {id: 'H4-15d', tu: 'Vui là vui gượng', am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 545, 1.2], [960, 540, 1.3]]}><N ai="thuy-kieu" bc="vui" x={960} y={930} co={0.98} doi={[['vui gượng', {bc: 'buon'}]]} />{LX}</Canh>)},
    {id: 'H4-15e', tu: 'Có vui thì cũng', am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 600, 1.3], [960, 560, 1.06]]}>{[[430, 890], [660, 875], [1280, 875], [1500, 890]].map(([x, y], i) => <N key={i} ai={(['thuc-ong', 'so-khanh', 'lai-do', 'su-gia'] as const)[i]} bongDen mo={0.4} x={x} y={y} co={0.9} huong={i % 2 ? 'trai' : 'phai'} nhoe={3} ra={['mo', 'ai là người']} />)}<N ai="thuy-kieu" bc="khoc" x={960} y={930} co={0.98} />{LX}</Canh>)},

    {id: 'H4-16', tu: 'Cô gái mười lăm tuổi từng', hinh: (
      <Canh nen="mo-dam-tien_suong-mu" loc="mo" may={[[960, 600, 1.3], [960, 600, 1.45]]}><N ai="thuy-kieu" bc="buon" x={960} y={930} co={1} doi={[['giờ đang sống', {mo: 0.35, giay: 1.4}]]} /><N ai="dam-tien-hon-ma" bc="buon" x={960} y={930} co={1} mo={0} doi={[['giờ đang sống', {mo: 0.8, giay: 1.4}]]} /><Suong manh={0.25} /></Canh>)},
    {id: 'H4-17', lang: 12, langTho: ['Vui là vui gượng kẻo là', 'Ai tri âm đó mặn mà với ai?'], tho: {x: 960, y: 420}, am: ['de-dem'], hinh: (
      <Canh nen="lau-xanh_dem" may={[[960, 500, 1.06], [960, 440, 1.14]]}>{LX}<QuangDen x={450} y={270} r={420} manh={0.25} /><QuangDen x={1475} y={270} r={420} manh={0.25} /><Suong manh={0.22} /></Canh>)},
  ],
};
