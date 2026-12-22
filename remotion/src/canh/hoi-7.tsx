import {Canh, ChuTo, D, DenDan, Giay, GonSong, Hat, Hien, HoiTuong, LapLanh, LoiHua, LopPhu, MatBan, N, QuangDen, Suong, TayViet, Tieng, VienToi, type Hoi} from './chung';
import {Quan} from './quan';

const PN = 'thuy-kieu-phu-nhan';
const DAN = {dang: 'gay-dan', vat: 'dan-cua-kieu', vx: -40, vy: 30, vxoay: 18, dx: -130, dy: 0, vco: 0.8, dong: 'gay'} as const;
const CHEN = {dang: 'cam', vat: 'chen-ruou_day', vy: -70, vco: 2, dy: -70, dx: -30} as const;
/** Đèn lồng, nến trong tiệc của Hồ Tôn Hiến. */
const LH = <><QuangDen x={360} y={225} /><QuangDen x={1530} y={225} /></>;
const DEN_TS = <QuangDen x={115} y={620} r={360} />;
const TEN = <LopPhu ten="mui-ten-tren-nguoi" />;

export const HOI_7: Hoi = {
  ma: 'H7', so: 'Hồi 7', ten: 'Từ Hải chết đứng', giong: ['09_hoi-7_tu-hai-chet-dung'], dau: 3, the: true,
  canh: [
    {id: 'H7-01a', tu: 'Từ Hải xưng hùng', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 560, 1.06], [960, 590, 1.2]]}><Quan /><N ai="tu-hai" x={960} y={945} co={1.04} /></Canh>)},
    {id: 'H7-01b', tu: 'Triều đình bèn cử', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" may={[[960, 580, 1.12], [980, 600, 1.4]]}><N ai="ho-ton-hien" x={960} y={935} co={1.02} huong="trai" the="Hồ Tôn Hiến" theLuc="là Hồ Tôn Hiến" doi={[['nên chọn cách khác', {bc: 'gian-xao'}]]} /><N ai="quan-linh-trieu-dinh" x={600} y={900} co={0.86} /><N ai="quan-linh-trieu-dinh" x={1350} y={900} co={0.86} huong="trai" />{LH}</Canh>)},
    {id: 'H7-01c', tu: 'Hắn sai sứ giả', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[860, 590, 1.12], [960, 600, 1.26]]}><Quan /><N ai="su-gia" bc="vui" x={620} y={945} co={0.98} vao="trai" luc={0} tay={{dang: 'mo', dy: -60, luc: 'kèm theo những lời'}} /><D ten="le-vat" x={975} y={985} co={0.74} luc="vàng bạc gấm vóc" kieu="nay" /><N ai="tu-hai" x={1360} y={940} co={1} huong="trai" /></Canh>)},
    {id: 'H7-01d', tu: 'sẽ được tha tội', hinh: (
      <><Canh nen="doanh-trai_ngay" may={[[760, 600, 1.35], [760, 600, 1.5]]}><N ai="su-gia" bc="vui" x={700} y={945} co={0.98} tay={{dang: 'mo', dy: -60}} /></Canh>
        <LoiHua chu="tha tội" x={1330} y={250} luc={0.1} xoay={-3} rong={400} co={62} /><LoiHua chu="phong quan tước" x={1400} y={450} luc="được phong quan" xoay={2} rong={520} co={62} /><LoiHua chu="vinh hiển một đời" x={1420} y={650} luc="được vinh hiển" xoay={-2} rong={520} co={62} /></>)},
    {id: 'H7-01e', tu: 'Riêng phần Kiều hắn', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[900, 600, 1.35], [940, 610, 1.45]]}><N ai={PN} bc="ngac-nhien" x={780} y={945} co={0.96} /><D ten="gam-voc-vang-bac" x={1130} y={950} co={1.35} luc={0.3} kieu="nay" /></Canh>)},

    {id: 'H7-02a', tu: 'Từ Hải ban đầu', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 590, 1.2], [960, 600, 1.35]]}><N ai={PN} x={700} y={945} co={0.94} /><N ai="tu-hai" x={1160} y={945} co={1.02} huong="trai" tay={{dang: 'mo', dy: -110, luc: 0.3, dong: 'phay'}} /></Canh>)},
    {id: 'H7-02b', tu: 'Bó thân về với', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 545, 1.08], [960, 540, 1.24]]}><N ai="tu-hai" x={960} y={930} co={0.98} huong="trai" /></Canh>)},
    {id: 'H7-02c', tu: 'Bó tay về đầu hàng', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 600, 1.5], [960, 600, 1.7]]}><N ai="tu-hai" x={960} y={930} co={0.98} huong="trai" doi={[['thì thân phận', {bc: 'gian'}]]} /></Canh>)},

    {id: 'H7-03a', tu: 'Nhưng Kiều thì nghĩ', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[960, 580, 1.12], [900, 580, 1.24]]}><N ai={PN} bc="buon" x={1140} y={940} co={0.96} huong="trai" />
        <HoiTuong x={620} y={510} r={265} luc="được trở về quê"><Canh rong={530} cao={530} nen="gian-chinh-nha-vuong_ngay" may={[[960, 620, 0.88], [960, 630, 0.95]]}><N ai="vuong-ong" x={800} y={925} co={0.95} /><N ai="vuong-ba" x={1100} y={925} co={0.92} huong="trai" /></Canh></HoiTuong></Canh>)},
    {id: 'H7-03b', tu: 'Nàng muốn chồng mình', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[1000, 600, 1.4], [900, 600, 1.4]]}><N ai="tu-hai" x={1180} y={945} co={1.02} huong="trai" /><N ai={PN} bc="buon" x={740} y={945} co={0.94} doi={[['Và Kiều khuyên', {bc: 'bt'}]]} tay={{dang: 'mo', dy: -60, luc: 'Và Kiều khuyên'}} /></Canh>)},
    {id: 'H7-03c', tu: 'Từ Hải người chưa', vao: 'cat', hinh: (
      <Canh nen="doanh-trai_ngay" may={[[1160, 590, 1.6], [1160, 610, 1.8]]}><N ai="tu-hai" x={1180} y={945} co={1.02} huong="trai" doi={[['nghe lời Kiều', {bc: 'buon', nghieng: 5, giay: 0.9}]]} /></Canh>)},

    {id: 'H7-04a', tu: 'Ngày Từ Hải ra hàng', hinh: (
      <Canh nen="chien-truong" may={[[900, 600, 1.2], [980, 580, 1.1]]}><D ten="binh-khi_dai-dao" x={420} y={950} co={0.6} luc="bỏ binh khí" kieu="roi" /><D ten="giap" x={640} y={945} co={0.7} luc="chàng bỏ giáp" kieu="roi" /><N ai="tu-hai" x={760} y={935} co={1} doi={[['đến gặp Hồ', {x: 980, giay: 1.6}]]} /></Canh>)},
    {id: 'H7-04b', tu: 'Và quân phục kích', vao: 'cat', hinh: (
      <><Canh nen="chien-truong" may={[[960, 580, 1.08], [960, 600, 1.3]]}>
        <Hien luc="bị vây giữa"><Hat loai="mua-ten" so={26} /></Hien>
        {([[560, 780, 0.56, 'trai', 0], [1360, 780, 0.56, 'phai', 0.1], [420, 930, 0.84, 'trai', 0.25], [1500, 930, 0.84, 'phai', 0.35], [250, 880, 0.7, 'trai', 0.15], [1670, 880, 0.7, 'phai', 0.2]] as [number, number, number, 'trai' | 'phai', number][]).map(([x, y, c, v, l], i) => <N key={i} ai="quan-linh-trieu-dinh" bc="gian" x={x} y={y} co={c} vao={v} luc={l} huong={v === 'trai' ? 'phai' : 'trai'} />)}
        <N ai="tu-hai" x={960} y={940} co={1.02} doi={[[0.3, {bc: 'ngac-nhien'}], ['trúng tên đầy', {bc: 'gian'}]]} phu={<LopPhu ten="mui-ten-tren-nguoi" luc="trúng tên đầy" />} />
      </Canh><Tieng ten="chieng-trong" to={0.45} giay={3} /><Tieng ten="vut" luc="trúng tên đầy" to={0.5} /></>)},
    {id: 'H7-04c', tu: 'Nhưng chàng không ngã', vao: 'cat', hinh: (
      <Canh nen="chien-truong" may={[[960, 640, 1.6], [960, 600, 1.7]]}><N ai="tu-hai" x={960} y={940} co={1.02} dung phu={TEN} /><Suong mau="120,105,95" manh={0.4} /></Canh>)},

    {id: 'H7-05a', tu: 'Trơ như đá', hinh: (
      <Canh nen="chien-truong" loc="xam" may={[[960, 545, 1.03], [960, 540, 1.22]]}><N ai="tu-hai" bongDen x={960} y={930} co={0.98} dung phu={TEN} /><Suong mau="120,105,95" manh={0.55} y={700} /></Canh>)},
    {id: 'H7-05b', tu: 'Chết rồi mà thân', hinh: (
      <Canh nen="chien-truong" loc="xam" may={[[960, 640, 1.62], [960, 600, 1.45]]}><N ai="tu-hai" x={960} y={930} co={0.98} dung phu={TEN} /><Suong mau="120,105,95" manh={0.5} y={700} /></Canh>)},
    {id: 'H7-05c', tu: 'Cho đến khi Kiều', hinh: (
      <><Canh nen="chien-truong" loc="xam" may={[[900, 590, 1.12], [900, 600, 1.3]]}><N ai="tu-hai" x={1010} y={930} co={0.98} dung phu={TEN} doi={[['mới đổ xuống', {nghieng: 84, y: 905, giay: 1.1}]]} /><N ai={PN} bc="khoc" x={760} y={945} co={0.94} vao="trai" luc={0} /><Suong mau="120,105,95" manh={0.5} y={700} /></Canh><DenDan luc={-0.7} giay={0.8} /></>)},

    {id: 'H7-06a', tu: 'Lời hứa của triều', hinh: (
      <Giay><D ten="an-trieu-dinh" x={960} y={760} rong={430} luc={0.1} kieu="nay" bong /><ChuTo chu="một cái bẫy" x={960} y={890} co={96} luc="là một cái bẫy" vienDay={0} /></Giay>)},
    {id: 'H7-06b', tu: 'Các bạn nghĩ mà', hinh: (
      <Giay>{([['ma-giam-sinh', 'Mã Giám Sinh', 'một đám cưới', 400], ['tu-ba', 'Tú Bà', 'một tấm chồng tử tế', 960], ['so-khanh', 'Sở Khanh', 'cứu nàng ra', 1520]] as const).map(([ai, m, c, x], i) => <span key={ai}><N ai={ai} bongDen mo={0.22} khongBong x={x} y={955} co={0.9} huong={i === 2 ? 'trai' : 'phai'} ra={['mo', m]} /><Hien luc={m} truot={40}><N ai={ai} bc="gian-xao" x={x} y={955} co={0.9} huong={i === 2 ? 'trai' : 'phai'} /><LoiHua chu={c} x={x} y={210} luc={m} xoay={[-3, 2, -2][i]} rong={430} co={46} /></Hien></span>)}</Giay>)},
    {id: 'H7-06c', tu: 'Nhưng lời hứa lần này', vao: 'cat', hinh: (
      <><Giay><LoiHua chu="một đám cưới" x={700} y={850} luc={-99} xoay={-7} rong={400} /><LoiHua chu="một tấm chồng tử tế" x={1180} y={860} luc={-99} xoay={5} rong={430} /><LoiHua chu="cứu nàng ra" x={940} y={905} luc={-99} xoay={-2} rong={400} />
        <D ten="an-trieu-dinh" x={960} y={890} rong={620} luc={0.5} kieu="roi" bong /><ChuTo chu="ấn quan" x={400} y={330} co={92} luc="có ấn quan" vienDay={0} /><ChuTo chu="lễ vật" x={400} y={520} co={92} luc="có lễ vật" vienDay={0} /><ChuTo chu="danh nghĩa nhà vua" x={1530} y={420} co={76} luc="có danh nghĩa" vienDay={0} /></Giay><Tieng ten="chieng-trong" luc={0.6} to={0.35} giay={2} /></>)},

    {id: 'H7-07a', tu: 'Mà chuyện đâu đã hết', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" may={[[960, 580, 1.1], [960, 600, 1.25]]}><N ai="ho-ton-hien" bc="vui" x={1180} y={935} co={1.02} huong="trai" tay={CHEN} /><N ai={PN} bc="buon" x={690} y={940} co={0.96} tay={{...DAN, luc: 'bắt Kiều đánh'}} doi={[['bắt Kiều đánh', {bc: 'khoc'}]]} />{LH}</Canh>)},
    {id: 'H7-07b', tu: 'Tiếng đàn của Kiều', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" may={[[780, 640, 1.55], [760, 700, 1.9]]}><N ai={PN} bc="khoc" x={720} y={940} co={0.98} tay={DAN} />{LH}<VienToi manh={0.6} /></Canh>)},
    {id: 'H7-07c', tu: 'Hôm sau tỉnh rượu', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" may={[[960, 590, 1.15], [960, 590, 1.25]]}><N ai="ho-ton-hien" bc="gian-xao" x={960} y={920} co={1} huong="trai" tay={{dang: 'chi', dy: -80, luc: 'đem Kiều gả'}} /><N ai={PN} bc="buon" x={590} y={945} co={0.94} /><N ai="quan-xu-an" bongDen x={1330} y={910} co={0.96} huong="trai" vao="phai" luc="cho một viên" />{LH}</Canh>)},

    {id: 'H7-08a', tu: 'Có rất nhiều bạn', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" loc="toi" may={[[900, 600, 1.35], [880, 610, 1.55]]}><N ai={PN} bc="buon" x={860} y={940} co={1} />{LH}<VienToi manh={0.5} /></Canh>)},
    {id: 'H7-08b', tu: 'Nhưng tôi muốn nhìn', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" may={[[960, 590, 1.2], [920, 600, 1.4]]}><N ai="ho-ton-hien" bc="gian-xao" x={1240} y={905} co={0.98} huong="trai" nhoe={5} /><N ai={PN} bc="buon" x={800} y={945} co={1.02} />{LH}
        </Canh>)},
    {id: 'H7-08c', tu: 'Và hắn lừa nàng', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" loc="toi" may={[[960, 580, 1.15], [940, 580, 1.26]]}><N ai={PN} bc="buon" x={1130} y={940} co={0.98} huong="trai" /><HoiTuong x={620} y={510} r={260} luc="được về nhà"><Canh rong={520} cao={520} nen="vuon-nha-vuong_ngay" may={[[960, 600, 0.86], [960, 610, 0.94]]}><N ai="vuong-ong" bc="vui" x={810} y={925} co={0.95} /><N ai="vuong-ba" bc="vui" x={1110} y={925} co={0.92} huong="trai" /></Canh></HoiTuong></Canh>)},
    {id: 'H7-08d', tu: 'Một người đã bị lừa', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" may={[[900, 600, 1.5], [880, 600, 1.85, 'Tôi nghĩ đó là hy'], [880, 600, 1.9]]}><N ai={PN} bc="buon" x={860} y={940} co={1} doi={[['Tôi nghĩ đó là hy', {bc: 'bt'}]]} /><QuangDen x={860} y={600} r={520} mau="255,214,140" manh={0.3} />{LH}</Canh>)},
    {id: 'H7-08e', tu: 'Và cái ác của', vao: 'cat', hinh: (
      <Canh nen="tiec-ho-ton-hien_dem" loc="toi" may={[[1180, 600, 1.4], [1180, 600, 1.65]]}><N ai="ho-ton-hien" bc="gian-xao" x={1180} y={940} co={1.02} huong="trai" />{LH}<VienToi manh={0.6} /></Canh>)},
    {id: 'H7-08f', tu: 'Còn có một điều', hinh: (
      <Canh nen="doanh-trai_ngay" loc="mo" may={[[960, 590, 1.12], [960, 600, 1.28]]}><N ai="tu-hai" x={1170} y={940} co={1.02} huong="trai" mo={0.75} doi={[['Và chàng chết', {mo: 0.22, giay: 2.4}]]} khongBong /><N ai={PN} bc="buon" x={740} y={945} co={0.96} doi={[['Và chàng chết', {bc: 'khoc'}]]} /></Canh>)},

    {id: 'H7-09a', tu: 'Con thuyền chở Kiều', am: ['de-dem'], hinh: (
      <Canh nen="thuyen-song_dem" may={[[960, 560, 1.08], [960, 590, 1.22]]}><LapLanh x={1330} y={400} w={200} h={130} /><N ai={PN} x={740} y={930} co={0.96} /><N ai="lai-do" x={1200} y={930} co={0.98} huong="trai" doi={[['Người lái đò', {bc: 'bt'}]]} />{DEN_TS}<ChuTo chu="Sông Tiền Đường" x={960} y={330} co={84} luc="đây là sông" mau="#F1E4C6" vienDay={0} /></Canh>)},
    {id: 'H7-09b', tu: 'Kiều chợt nhớ', am: ['de-dem'], hinh: (
      <Canh nen="thuyen-song_dem" may={[[1000, 580, 1.18], [980, 580, 1.3]]}><N ai={PN} bc="ngac-nhien" x={760} y={935} co={0.98} doi={[['Thì ra cái hẹn', {bc: 'buon'}]]} /><HoiTuong x={1230} y={510} r={250} luc={0.5} ra="Thì ra cái hẹn"><Canh rong={500} cao={500} nen="mo-dam-tien_suong-mu" may={[[980, 580, 0.95], [1000, 590, 1.05]]}><N ai="thuy-kieu" bc="so" x={800} y={930} co={0.94} /><N ai="dam-tien-hon-ma" bc="buon" x={1140} y={910} co={0.96} huong="trai" /></Canh></HoiTuong>{DEN_TS}</Canh>)},

    {id: 'H7-10a', tu: 'Nàng thắp đèn', am: ['de-dem'], hinh: (
      <Canh nen="thuyen-song_dem" may={[[1100, 420, 1.3], [1140, 420, 1.4]]} phu={<MatBan toi y={600}><D ten="den-dau_tat" x={1450} y={890} rong={300} ra={0.6} /><D ten="den-dau_sang" x={1450} y={890} rong={300} luc={0.6} /><D ten="giay-viet_viet-do" x={820} y={1070} rong={700} xoay={-2} bong /><TayViet x={900} y={810} co={0.92} da="nu" luc="viết một bài" /><QuangDen x={1455} y={660} r={600} manh={0.4} /></MatBan>} />)},
    {id: 'H7-10b', tu: 'rồi vén rèm nhìn', hinh: (
      <Canh nen="thuyen-song_dem" may={[[900, 580, 1.15], [1040, 540, 1.28]]}><LapLanh x={1330} y={400} w={200} h={130} /><D ten="rem-tre_bay" x={560} y={610} co={0.86} /><N ai={PN} bc="buon" x={860} y={930} co={0.94} />{DEN_TS}</Canh>)},
    {id: 'H7-10c', tu: 'Rằng Từ công hậu', tho: {x: 640}, hinh: (
      <Canh nen="thuyen-song_dem" may={[[960, 540, 1.02], [960, 540, 1.08]]}><LapLanh x={1330} y={400} w={200} h={130} /><N ai={PN} bc="buon" x={960} y={930} co={0.94} />{DEN_TS}</Canh>)},
    {id: 'H7-10d', tu: 'Giết chồng mà lại', tho: {x: 640}, hinh: (
      <Canh nen="thuyen-song_dem" may={[[960, 540, 1.08], [990, 540, 1.16]]}><LapLanh x={1330} y={400} w={200} h={130} /><N ai={PN} bc="khoc" x={960} y={930} co={0.94} />{DEN_TS}</Canh>)},
    {id: 'H7-10e', tu: 'Từ Hải đối đãi', hinh: (
      <Canh nen="thuyen-song_dem" may={[[1000, 580, 1.25], [980, 600, 1.55]]}><N ai="tu-hai" x={1240} y={880} co={0.9} huong="trai" mo={0} khongBong doi={[[0.4, {mo: 0.42, giay: 1.4}], ['Còn mặt mũi', {mo: 0, giay: 1.4}]]} /><N ai={PN} bc="khoc" x={860} y={930} co={0.96} />{DEN_TS}</Canh>)},
    {id: 'H7-10f', tu: 'Thôi thì một thác', tho: {x: 640}, hinh: (
      <Canh nen="thuyen-song_dem" may={[[960, 540, 1.04], [980, 540, 1.14]]}><LapLanh x={1330} y={400} w={200} h={130} /><N ai={PN} bc="buon" x={1000} y={925} co={0.92} />{DEN_TS}</Canh>)},
    {id: 'H7-10g', tu: 'Thôi thì chết quách', hinh: (
      <Canh nen="song-dem" may={[[1100, 480, 1.25], [1040, 520, 1.1]]}><LapLanh x={1540} y={330} w={300} h={600} /><Suong manh={0.3} /></Canh>)},
    {id: 'H7-11a', tu: 'Và Kiều gieo mình', hinh: (
      <Canh nen="song-dem" may={[[960, 560, 1.12], [900, 600, 1.22]]}><LapLanh x={1540} y={330} w={300} h={600} /><D ten="rem-tre_bay" x={420} y={640} co={1.1} noi={9} mo={0.95} /><GonSong x={960} y={820} r={420} luc={0.6} so={5} /></Canh>)},
    {id: 'H7-11b', lang: 15, langTho: ['Thôi thì một thác cho rồi', 'Tấm lòng phó mặc trên trời dưới sông'], tho: {x: 760, y: 470}, hinh: (
      <Canh nen="song-dem" may={[[900, 600, 1.22], [960, 540, 1.04]]}><LapLanh x={1540} y={330} w={300} h={600} /><GonSong x={960} y={820} r={420} so={3} /><Suong manh={0.3} /></Canh>)},
  ],
};
