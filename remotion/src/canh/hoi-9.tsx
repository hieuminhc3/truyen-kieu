import {BanDo, Canh, ChuTo, D, Giay, Hat, HoiTuong, MatBan, N, Ngua, QuangDen, Suong, Tieng, TuaNguoc, type Hoi} from './chung';

const DEN = <QuangDen x={1600} y={420} r={420} manh={0.42} />;
const KIM = 'kim-trong';
/** Cả nhà bên đàn tế: hàng sau hai người trẻ, hàng trước cha mẹ và Kim Trọng. */
const Nha = ({bc}: {bc: 'khoc' | 'ngac-nhien'}) => <>{([['thuy-van', 430, 875, 0.74], ['vuong-quan', 800, 875, 0.74], ['vuong-ong', 250, 985, 0.84], ['vuong-ba', 615, 990, 0.82], [KIM, 990, 985, 0.84]] as const).map(([ai, x, y, co]) => <N key={ai} ai={ai} bc={bc} x={x} y={y} co={co} />)}</>;

export const HOI_9: Hoi = {
  ma: 'H9', so: 'Hồi 9', ten: 'Người trở về', giong: ['11a_hoi-9_vuon-cu', '11b_hoi-9_nguoi-tro-ve'], dau: 3, the: true,
  canh: [
    {id: 'H9-01a', tu: 'Giờ tôi xin tua', hinh: (
      <><Canh nen="am-tranh_binh-minh" may={[[960, 540, 1.04], [960, 540, 1.12]]} /><TuaNguoc giay={9} /></>)},
    {id: 'H9-01b', tu: 'Lần này tua lại', hinh: (
      <><Canh nen="vuon-nha-vuong_ngay" loc="xam" may={[[960, 540, 1.12], [960, 540, 1.02]]} /><TuaNguoc giay={5} /><ChuTo chu="15 năm trước" x={960} y={540} co={150} luc="mười lăm năm" /></>)},
    {id: 'H9-01c', tu: 'Hồi ấy Kim Trọng', vao: 'den', hinh: (
      <><Canh nen="duong-hoang-hon" may={[[900, 570, 1.08], [980, 580, 1.2]]}><Ngua ngua="ngua-kim-trong" ai={KIM} x={-260} y={930} co={0.8} di={{luc: 0, toi: 900, giay: 6}} /><Hat loai="la-phong" so={18} /></Canh><Tieng ten="nhac-ngua" to={0.35} giay={6} /></>)},
    {id: 'H9-01d', tu: 'lòng nôn nao', hinh: (
      <><Canh nen="duong-hoang-hon" may={[[1000, 580, 1.35], [1040, 580, 1.35]]}><Ngua ngua="ngua-kim-trong" ai={KIM} bc="vui" x={560} y={935} co={0.86} di={{luc: 0, toi: 1330, giay: 7}} phi /><Hat loai="la-phong" so={18} gio={-2} /></Canh><Tieng ten="nhac-ngua" to={0.4} giay={5} /></>)},

    {id: 'H9-02a', tu: 'Đầy vườn cỏ mọc', tho: {x: 1040}, hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[960, 540, 1.02], [960, 540, 1.14]]}><N ai={KIM} bc="buon" x={960} y={905} co={0.92} huong="trai" /><Hat loai="hoa-dao" so={14} /></Canh>)},
    {id: 'H9-02b', tu: 'Trước sau nào thấy', tho: {x: 1040}, hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[960, 540, 1.16], [860, 530, 1.18]]}><N ai={KIM} bc="buon" x={980} y={905} co={0.92} doi={[['Hoa đào năm ngoái', {huong: 'trai'}]]} /><Hat loai="hoa-dao" so={26} /></Canh>)},
    {id: 'H9-02c', tu: 'Cỏ dại mọc đầy', hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[960, 700, 1.4], [1450, 420, 1.5, 'Khung cửa sổ'], [1480, 420, 1.55]]}><Hat loai="hoa-dao" so={12} /></Canh>)},
    {id: 'H9-02d', tu: 'Đi trước đi sau', hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[1100, 580, 1.2], [760, 520, 1.25, 'Chỉ có cây hoa'], [740, 510, 1.28]]}><N ai={KIM} bc="buon" x={860} y={905} co={0.94} doi={[[1.4, {huong: 'phai', x: 1100, giay: 1.6}], ['Chỉ có cây hoa', {huong: 'trai'}]]} /><Hat loai="hoa-dao" so={26} /></Canh>)},
    {id: 'H9-02e', tu: 'Câu cuối này cụ', hinh: (
      <Giay may={[[960, 540, 1.02], [960, 540, 1.1]]}><N ai="nguyen-du" x={480} y={950} co={1} /><ChuTo chu="Thôi Hộ" x={1200} y={400} co={150} luc="của Thôi Hộ" vienDay={0} /><ChuTo chu="nhà thơ đời Đường" x={1200} y={560} co={72} mau="#2B1B14" luc="một nhà thơ" vienDay={0} /><Hat loai="hoa-dao" so={18} /></Giay>)},
    {id: 'H9-02f', tu: 'người xưa giờ không', hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[640, 545, 1.3], [600, 540, 1.36]]}><N ai="thuy-kieu" bc="vui" x={690} y={890} co={0.72} huong="trai" mo={0.5} khongBong doi={[[1.6, {mo: 0, giay: 1.8}]]} /><Hat loai="hoa-dao" so={30} gio={1.6} /></Canh>)},
    {id: 'H9-02g', tu: 'Gió đông ở đây', hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[760, 480, 1.25], [820, 500, 1.15]]}><Hat loai="hoa-dao" so={34} gio={2.4} /><ChuTo chu="gió đông = gió xuân" x={1060} y={560} co={104} luc="là gió xuân" /></Canh>)},
    {id: 'H9-03', lang: 10, langTho: ['Trước sau nào thấy bóng người', 'Hoa đào năm ngoái còn cười gió đông'], tho: {x: 1080, y: 470}, hinh: (
      <Canh nen="vuon-nha-vuong_hoang-tan" may={[[840, 500, 1.14], [960, 540, 1.02]]}><Hat loai="hoa-dao" so={34} gio={1.8} /></Canh>)},

    {id: 'H9-04a', tu: 'Kim Trọng dò hỏi', hinh: (
      <Canh nen="nha-tranh-vuong_ngay" may={[[960, 560, 1.06], [960, 580, 1.18]]}><N ai={KIM} x={660} y={930} co={0.96} vao="trai" luc="cuối cùng tìm được" /><N ai="vuong-ong" bc="buon" x={1060} y={930} co={0.96} huong="trai" /><N ai="vuong-ba" bc="buon" x={1370} y={935} co={0.92} huong="trai" /></Canh>)},
    {id: 'H9-04b', tu: 'Nghe kể lại mọi', hinh: (
      <Canh nen="nha-tranh-vuong_ngay" may={[[880, 590, 1.2], [860, 620, 1.32]]}><N ai="vuong-ong" bc="buon" x={1130} y={930} co={0.96} huong="trai" doi={[['ngã lăn ra', {bc: 'ngac-nhien'}]]} /><N ai="vuong-ba" bc="buon" x={1410} y={935} co={0.92} huong="trai" doi={[['ngã lăn ra', {bc: 'so'}]]} /><N ai={KIM} bc="ngac-nhien" x={720} y={930} co={0.96} doi={[['Kim đau đớn', {bc: 'khoc'}], ['ngã lăn ra', {nghieng: -78, x: 900, y: 950, giay: 0.7}]]} /></Canh>)},
    {id: 'H9-04c', tu: 'Vương ông thuật lại', hinh: (
      <Canh nen="nha-tranh-vuong_ngay" may={[[960, 580, 1.1], [960, 580, 1.2]]}><N ai={KIM} bc="buon" x={560} y={940} co={0.94} doi={[['Kim không muốn', {huong: 'trai'}]]} /><N ai="vuong-ong" bc="buon" x={1370} y={940} co={0.94} huong="trai" />
        <HoiTuong x={965} y={500} r={240} luc="xin Kim Trọng"><Canh rong={480} cao={480} nen="phong-khue_dem" may={[[960, 610, 0.86], [960, 620, 0.94]]}><N ai="thuy-van" bc="buon" x={820} y={920} co={0.9} /><N ai="thuy-kieu" bc="khoc" x={1110} y={925} co={0.88} huong="trai" /></Canh></HoiTuong></Canh>)},
    {id: 'H9-04d', tu: 'Nhưng đó là tâm', hinh: (
      <Canh nen="nha-tranh-vuong_ngay" may={[[960, 580, 1.15], [960, 590, 1.32]]}><N ai={KIM} bc="buon" x={780} y={935} co={0.96} huong="trai" doi={[['Thế là Kim', {huong: 'phai', bc: 'bt'}]]} /><N ai="thuy-van" bc="buon" x={1140} y={935} co={0.95} huong="trai" vao="phai" luc="và Vân cũng" /></Canh>)},

    {id: 'H9-05a', tu: 'Thúy Vân giữ lời', hinh: (
      <Canh nen="nha-tranh-vuong_ngay" may={[[960, 580, 1.1], [980, 580, 1.2]]}><N ai={KIM} bc="buon" x={1420} y={935} co={0.94} huong="trai" /><N ai="thuy-van" bc="buon" x={1120} y={940} co={0.96} huong="trai" />
        <HoiTuong x={690} y={510} r={250} luc="Một lời hứa"><Canh rong={500} cao={500} nen="phong-khue_dem" may={[[960, 620, 0.86], [960, 630, 0.96]]}><N ai="thuy-van" bc="khoc" x={810} y={915} co={0.92} /><N ai="thuy-kieu" bc="khoc" x={1110} y={945} co={0.8} huong="trai" nghieng={-9} doi={[['quỳ lạy trước', {nghieng: -17, giay: 0.8}]]} /></Canh></HoiTuong></Canh>)},
    {id: 'H9-05b', tu: 'Vân không nói nhiều', hinh: (
      <Canh nen="nha-tranh-vuong_ngay" may={[[960, 600, 1.35], [940, 600, 1.65]]}><N ai={KIM} bc="buon" x={1260} y={920} co={0.94} huong="trai" nhoe={4} /><N ai="thuy-van" bc="buon" x={900} y={940} co={1} doi={[['đã sống trọn', {bc: 'bt'}]]} /></Canh>)},

    {id: 'H9-06a', tu: 'Có vợ hiền rồi', am: ['de-dem'], hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1100, 570, 1.15], [1300, 580, 1.4]]}><N ai={KIM} bc="buon" x={1210} y={940} co={1} /><D ten="nen-huong" x={1690} y={655} rong={150} luc="Đêm đêm chàng" kieu="hien" />{DEN}</Canh>)},
    {id: 'H9-06b', tu: 'Sau đó Kim Trọng', hinh: (
      <Canh nen="thu-phong-nguyen-du_dem" may={[[1040, 570, 1.12], [1060, 590, 1.28]]}><N ai={KIM} x={900} y={940} co={0.98} ra={['mo', 'cùng đỗ đạt']} /><N ai="vuong-quan" bc="vui" x={1260} y={940} co={0.96} huong="trai" ra={['mo', 'cùng đỗ đạt']} /><N ai="kim-trong-ao-quan" x={900} y={940} co={0.98} vao="hien" luc="cùng đỗ đạt" doi={[['Kim càng ra', {bc: 'buon'}]]} /><N ai="vuong-quan-ao-quan" bc="vui" x={1260} y={940} co={0.96} huong="trai" vao="hien" luc="cùng đỗ đạt" />{DEN}</Canh>)},

    {id: 'H9-07a', tu: 'Tin tức đến chậm', hinh: (
      <><Giay vien={false} may={[[960, 540, 1], [960, 560, 1.1]]}><BanDo moc={['ở Lâm Tri', 'một người họ', 'của Từ Hải', 'ở sông Tiền']} /></Giay><Tieng ten="chieng-trong" luc="một tin như" to={0.4} giay={3} /></>)},

    {id: 'H9-08a', tu: 'Cả nhà khăn gói', hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[960, 540, 1.02], [900, 570, 1.12]]}><Nha bc="khoc" /><Suong manh={0.25} y={560} cao={300} /></Canh>)},
    {id: 'H9-08b', tu: 'Họ khóc họ khấn', hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[1300, 560, 1.3], [1000, 520, 1.25]]}><N ai="vuong-ba" bc="khoc" x={900} y={945} co={0.92} /><N ai="vuong-ong" bc="khoc" x={600} y={940} co={0.94} /><Suong manh={0.25} y={560} cao={300} /></Canh>)},

    {id: 'H9-09a', tu: 'Đúng lúc ấy có', hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[900, 560, 1.08], [1060, 570, 1.2]]}><N ai="giac-duyen" x={1130} y={955} co={0.96} vao="trai" luc={0.3} /></Canh>)},
    {id: 'H9-09b', tu: 'Bà nhìn thấy cái', hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[800, 420, 1.3], [800, 420, 1.4]]} phu={<MatBan y={760}><D ten="bai-vi" x={960} y={930} rong={440} bong /><D ten="nen-huong" x={1380} y={920} rong={190} /><D ten="nen-huong" x={540} y={920} rong={190} lat /></MatBan>} />)},
    {id: 'H9-09c', tu: 'Bà dừng lại hỏi', hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[960, 580, 1.15], [980, 590, 1.3]]}><N ai="vuong-ong" bc="buon" x={480} y={950} co={0.92} /><N ai={KIM} bc="buon" x={790} y={950} co={0.94} /><N ai="giac-duyen" x={1180} y={955} co={0.96} huong="trai" /></Canh>)},
    {id: 'H9-09d', tu: 'Người mà quý vị', vao: 'cat', hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[1120, 600, 1.55], [1140, 600, 1.75]]}><N ai="giac-duyen" x={1160} y={955} co={1} huong="trai" /></Canh>)},
    {id: 'H9-09e', tu: 'vẫn còn sống', vao: 'cat', hinh: (
      <><Canh nen="bo-song-dan-te_ngay" may={[[700, 640, 1.35], [700, 640, 1.5]]}><Nha bc="ngac-nhien" /></Canh><Tieng ten="mo-hoi" to={0.4} giay={2} /></>)},
    {id: 'H9-09f', tu: 'Bà sư ấy là', them: 1, hinh: (
      <Canh nen="bo-song-dan-te_ngay" may={[[1000, 580, 1.2], [1080, 590, 1.4]]}><N ai="giac-duyen" bc="vui" x={1130} y={955} co={0.98} huong="trai" the="Giác Duyên" theLuc="Giác Duyên" /></Canh>)},
  ],
};
