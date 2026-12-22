import {Canh, ChiaDoi, ChuTo, D, DenDan, GhiChu, Hat, LopPhu, MatBan, N, QuangDen, Suong, TayCan, Tieng, useTien, VienToi, type Hoi} from './chung';
import {interpolate, useCurrentFrame} from 'remotion';
import {doiMoc, useCanh, type Moc} from '../lib/gio';
import {CHU, MAU} from '../lib/phong';

const DEN_PK = <QuangDen x={1562} y={400} r={330} />;

/** Con số lạng bạc nhảy lên xuống rồi dừng. */
const SoLang = ({diem, chot, x = 300, y = 440}: {diem: [Moc, number][]; chot?: Moc; x?: number; y?: number}) => {
  const k = useCurrentFrame(), c = useCanh(), q = useTien(0.1, 0.4), m = diem.map(([t]) => doiMoc(c, t));
  const v = Math.round(interpolate(k, m, diem.map(([, n]) => n), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) / 5) * 5, xong = chot !== undefined && k >= doiMoc(c, chot);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: q, background: '#FBF4E0', border: `4px solid ${xong ? MAU.son : '#1C1210'}`, padding: '10px 34px 18px', textAlign: 'center', fontFamily: CHU, fontWeight: 600, color: xong ? MAU.son : MAU.muc, boxShadow: '0 12px 18px rgba(43,27,20,.35)', whiteSpace: 'nowrap', minWidth: 300, boxSizing: 'border-box'}}>
      <div style={{fontSize: 96, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{xong ? 'hơn 400' : v}</div><div style={{fontSize: 40, lineHeight: 1}}>lạng</div>
    </div>
  );
};

export const HOI_3: Hoi = {
  ma: 'H3', so: 'Hồi 3', ten: 'Bán mình', giong: ['05_hoi-3_ban-minh'], dau: 3, the: true,
  canh: [
    {id: 'H3-01a', tu: 'Kim Trọng vừa đi', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[960, 590, 1.12], [900, 590, 1.2]]}><N ai="vuong-ong" x={760} y={925} co={0.96} /><N ai="vuong-ba" x={1130} y={925} co={0.92} huong="trai" /><N ai="vuong-quan" bc="vui" x={1380} y={925} co={0.9} huong="trai" doi={[['thì tai họa ập', {bc: 'ngac-nhien'}]]} /></Canh>)},
    {id: 'H3-01b', tu: 'Một gã bán tơ', vao: 'cat', hinh: (
      <><Canh nen="gian-chinh-nha-vuong_u-am" may={[[860, 600, 1.25], [920, 600, 1.15]]}><N ai="sai-nha" bc="gian-xao" x={600} y={935} co={1.02} vao="trai" luc={0} tay={{dang: 'chi', dy: -90, luc: 1}} /><N ai="vuong-quan" bc="so" x={1290} y={925} co={0.92} huong="trai" /><N ai="vuong-ong" bc="so" x={1010} y={930} co={0.98} huong="trai" /></Canh><Tieng ten="vut" to={0.35} /></>)},
    {id: 'H3-01c', tu: 'trói Vương ông', vao: 'cat', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[960, 640, 1.35], [980, 620, 1.22]]}><N ai="vuong-ong" bc="so" x={840} y={930} co={0.98} phu={<LopPhu ten="day-troi-quan-nguoi" />} /><N ai="vuong-quan" bc="so" x={1110} y={930} co={0.94} huong="trai" phu={<LopPhu ten="day-troi-quan-nguoi" luc={0.3} />} /><N ai="sai-nha" bc="gian-xao" x={530} y={935} co={1.02} /><N ai="sai-nha" bc="gian" x={1400} y={935} co={1.02} huong="trai" vao="phai" luc={0.2} /></Canh>)},
    {id: 'H3-01d', tu: 'Nhà cửa tan hoang', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[600, 720, 1.6], [960, 560, 1.1]]}><Hat loai="bui" so={26} /></Canh>)},

    {id: 'H3-02a', tu: 'Một ngày lạ thói', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[1000, 545, 1.06], [1120, 600, 1.3]]}><Hat loai="bui" so={24} /></Canh>)},
    {id: 'H3-02b', tu: 'Cụ Nguyễn Du chỉ dùng', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[1500, 780, 1.8], [1000, 760, 1.6], [560, 800, 1.7]]}><Hat loai="bui" so={24} /><ChuTo chu="vì tiền" x={760} y={690} co={104} luc={-1.5} /></Canh>)},

    {id: 'H3-03a', tu: 'Muốn cứu cha', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[960, 570, 1.12], [960, 620, 1.42]]}><N ai="thuy-kieu" bc="buon" x={960} y={930} co={1} /><GhiChu chu="300 lạng bạc" x={960} y={325} co={44} luc="ba trăm lạng" ra="Và Kiều mười lăm" /><Hat loai="bui" so={14} /></Canh>)},
    {id: 'H3-03b', tu: 'Một bên là lời thề', vao: 'cat', hinh: (
      <ChiaDoi trai={<Canh rong={960} nen="vuon-nha-vuong_dem-trang" may={[[960, 520, 1.05], [960, 500, 1.15]]}><N ai="thuy-kieu" bc="vui" x={810} y={915} co={0.9} /><N ai="kim-trong" bc="vui" x={1110} y={915} co={0.9} huong="trai" /><QuangDen x={960} y={150} r={330} mau="240,238,205" manh={0.42} /></Canh>}
        phai={<Canh rong={960} nen="gian-chinh-nha-vuong_u-am" may={[[960, 600, 1.12], [960, 610, 1.22]]}><N ai="vuong-ong" bc="so" x={820} y={930} co={0.95} phu={<LopPhu ten="day-troi-quan-nguoi" />} /><N ai="vuong-quan" bc="khoc" x={1110} y={930} co={0.92} huong="trai" phu={<LopPhu ten="day-troi-quan-nguoi" />} /></Canh>} />)},

    {id: 'H3-04a', tu: 'Duyên hội ngộ', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[960, 545, 1.08], [980, 540, 1.2]]}><D ten="can-hai-dia_thang-bang" x={1170} y={920} co={1.1} mo={0.92} /><N ai="thuy-kieu" bc="buon" x={640} y={930} co={0.98} doi={[['bên nào nặng hơn', {bc: 'khoc'}]]} /></Canh>)},
    {id: 'H3-04b', tu: 'Để lời thệ hải', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[980, 540, 1.2], [1000, 540, 1.24]]}><D ten="can-hai-dia_thang-bang" x={1170} y={920} co={1.1} ra="Làm con trước" /><D ten="can-hai-dia_hieu-nang" x={1170} y={920} co={1.1} luc="Làm con trước" /><N ai="thuy-kieu" bc="khoc" x={640} y={930} co={0.98} /></Canh>)},
    {id: 'H3-04c', tu: 'Một bên là duyên', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[1170, 640, 1.6], [1000, 640, 1.45, 'Lời thề non'], [700, 640, 1.6]]}><D ten="can-hai-dia_hieu-nang" x={1170} y={920} co={1.1} /><N ai="thuy-kieu" bc="khoc" x={640} y={930} co={0.98} /></Canh>)},
    {id: 'H3-04d', tu: 'Các bạn thấy không', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[900, 600, 1.2], [900, 610, 1.32]]}><D ten="can-hai-dia_hieu-nang" x={1180} y={920} co={1.05} mo={0.6} nhoe={3} /><N ai="thuy-kieu" bc="khoc" x={760} y={930} co={1.02} doi={[['Và Kiều chọn', {bc: 'buon'}]]} /><VienToi manh={0.45} /></Canh>)},
    {id: 'H3-04e', tu: 'Nàng quyết định bán', hinh: (
      <Canh nen="gian-chinh-nha-vuong_u-am" may={[[780, 600, 1.75], [780, 600, 1.9]]}><N ai="thuy-kieu" bc="buon" x={760} y={930} co={1.02} /><VienToi manh={0.55} /></Canh>)},

    {id: 'H3-05a', tu: 'Bà mối dẫn đến', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[760, 600, 1.3], [900, 590, 1.15]]}><N ai="ma-giam-sinh" x={720} y={930} co={1.02} vao="trai" luc={0.3} /><N ai="ba-moi" bc="vui" x={1040} y={930} co={0.98} vao="trai" luc={0} the="Bà mối" theLuc={0.9} doi={[['giới thiệu hắn', {huong: 'trai'}]]} /></Canh>)},
    {id: 'H3-05b', tu: 'Hỏi tên rằng', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[860, 545, 1.18], [840, 540, 1.3]]}><N ai="ma-giam-sinh" x={760} y={930} co={1.02} /><N ai="ba-moi" bc="vui" x={1080} y={930} co={0.98} huong="trai" /></Canh>)},
    {id: 'H3-05c', tu: 'Hỏi gì đáp nấy', vao: 'cat', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[780, 600, 1.75], [780, 600, 1.85]]}><N ai="ma-giam-sinh" x={760} y={930} co={1.02} the="Mã Giám Sinh" theLuc={0.1} doi={[['Rồi đến vẻ', {bc: 'gian-xao'}]]} /></Canh>)},

    {id: 'H3-06a', tu: 'Quá niên trạc ngoại', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[820, 860, 1.7], [820, 545, 1.3, 'Mày râu nhẵn'], [820, 540, 1.32]]}><N ai="ma-giam-sinh" x={820} y={930} co={1.04} /></Canh>)},
    {id: 'H3-06b', tu: 'Tuổi đã ngoài bốn', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[820, 600, 1.9], [980, 590, 1.2, 'Và hắn bước vào'], [1060, 590, 1.2]]}><N ai="ma-giam-sinh" x={820} y={930} co={1.04} doi={[['quần áo chải chuốt', {bc: 'vui'}], ['Và hắn bước vào', {bc: 'gian-xao', x: 1120, giay: 2}]]} /></Canh>)},

    {id: 'H3-07a', tu: 'Ghế trên ngồi tót', tho: {x: 700}, hinh: (
      <><Canh nen="gian-chinh-nha-vuong_ngay" may={[[1200, 540, 1.2], [1300, 540, 1.3]]}><N ai="ma-giam-sinh" bc="gian-xao" x={1130} y={930} co={0.92} khongBong doi={[['ngồi tót sỗ', {x: 1300, y: 430, giay: 0.22}], ['tót sỗ sàng', {x: 1486, y: 620, co: 0.82, huong: 'trai', giay: 0.2}]]} /></Canh><Tieng ten="vut" luc="ngồi tót sỗ" to={0.4} /></>)},
    {id: 'H3-07b', tu: 'Một chữ tót', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[1250, 520, 1.3], [1340, 480, 1.55]]}><N ai="ma-giam-sinh" bc="gian-xao" x={1486} y={620} co={0.82} huong="trai" khongBong /><ChuTo chu="tót" x={1010} y={420} co={250} luc="tót thôi" ra="Cụ Nguyễn Du không" xoay={-6} /></Canh>)},

    {id: 'H3-08a', tu: 'Rồi đến màn mặc cả', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[1050, 580, 1.12], [1080, 580, 1.2]]}><N ai="ba-moi" bc="vui" x={640} y={930} co={0.94} tay={{dang: 'mo', dy: -70}} /><N ai="thuy-kieu" bc="buon" x={960} y={935} co={0.98} doi={[['như người ta ngắm', {huong: 'trai'}]]} /><N ai="ma-giam-sinh" bc="gian-xao" x={1486} y={620} co={0.82} huong="trai" khongBong /></Canh>)},
    {id: 'H3-08b', tu: 'Cò kè bớt một', tho: {x: 780}, hinh: (
      <><Canh nen="gian-chinh-nha-vuong_ngay" may={[[1080, 545, 1.14], [1080, 540, 1.18]]}><N ai="ba-moi" bc="vui" x={760} y={930} co={0.9} /><N ai="thuy-kieu" bc="buon" x={1080} y={935} co={0.94} huong="trai" /><N ai="ma-giam-sinh" bc="gian-xao" x={1486} y={620} co={0.82} huong="trai" khongBong /></Canh>
        <SoLang diem={[[0.2, 300], [1, 450], [1.8, 340], [2.6, 480], [3.5, 380], [4.4, 460], [5.4, 395], [6.4, 430]]} x={190} y={470} /></>)},
    {id: 'H3-08c', tu: 'Cò kè từng lạng', hinh: (
      <><Canh nen="gian-chinh-nha-vuong_ngay" may={[[1080, 600, 1.25], [1080, 640, 1.4]]}><N ai="ba-moi" bc="vui" x={740} y={930} co={0.9} /><N ai="thuy-kieu" bc="buon" x={1080} y={935} co={0.94} huong="trai" /><N ai="ma-giam-sinh" bc="gian-xao" x={1486} y={620} co={0.82} huong="trai" khongBong /><D ten="bac-nen" x={1330} y={955} co={2.1} luc="Mất cả buổi" kieu="nay" /></Canh>
        <SoLang diem={[[0, 430], [1, 415], ['Bớt một chút', 445], ['thêm một chút', 405], [-2, 420]]} chot="hơn bốn trăm" x={250} y={220} /></>)},

    {id: 'H3-09a', tu: 'Và các bạn ơi', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[1000, 620, 1.5], [980, 610, 1.75]]}><N ai="ma-giam-sinh" bc="vui" x={1330} y={890} co={0.86} huong="trai" nhoe={5} /><N ai="thuy-kieu" bc="buon" x={900} y={940} co={1.05} huong="trai" /></Canh>)},
    {id: 'H3-09b', tu: 'Mã Giám Sinh nói', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[960, 590, 1.18], [960, 590, 1.26]]}><N ai="vuong-ong" bc="buon" x={590} y={925} co={0.92} /><N ai="vuong-ba" bc="buon" x={830} y={925} co={0.88} /><N ai="ma-giam-sinh" bc="vui" x={1230} y={930} co={1} huong="trai" tay={{dang: 'mo', dy: -80, dong: 'phay'}} /></Canh>)},
    {id: 'H3-09c', tu: 'Tôi nghĩ các bạn', vao: 'cat', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" loc="toi" may={[[1180, 600, 1.7], [1200, 600, 1.9]]}><N ai="ma-giam-sinh" bc="vui" x={1230} y={930} co={1} doi={[[0.9, {bc: 'gian-xao'}]]} /><VienToi manh={0.6} /></Canh>)},

    {id: 'H3-10a', tu: 'Tiền đã trao', vao: 'den', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[1060, 590, 1.18], [1140, 610, 1.3]]}><N ai="thuy-kieu" bc="buon" x={1160} y={925} co={1.02} />{DEN_PK}</Canh>)},
    {id: 'H3-10b', tu: 'Nàng nghĩ đến Kim', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[1000, 560, 1.2], [960, 560, 1.32]]}><N ai="kim-trong" bc="vui" x={860} y={650} co={0.8} catY={455} khongBong mo={0.5} vao="hien" luc={0.2} ra={['mo', 'Một lời thề']} /><N ai="thuy-kieu" bc="khoc" x={1130} y={925} co={1.02} huong="trai" />{DEN_PK}</Canh>)},

    {id: 'H3-11a', tu: 'Thúy Vân tỉnh giấc', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[900, 590, 1.16], [940, 600, 1.22]]}><N ai="thuy-van" bc="ngac-nhien" x={680} y={920} co={0.98} vao="trai" luc={0} doi={[[1.4, {bc: 'buon'}]]} /><N ai="thuy-kieu" bc="khoc" x={1140} y={925} co={1.02} />{DEN_PK}</Canh>)},
    {id: 'H3-11b', tu: 'Và Kiều làm một việc', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[930, 600, 1.25], [930, 640, 1.42]]}><N ai="thuy-van" bc="buon" x={730} y={915} co={0.98} doi={[['nàng quỳ xuống', {bc: 'ngac-nhien'}]]} /><N ai="thuy-kieu" bc="khoc" x={1130} y={925} co={1.02} huong="trai" doi={[['nàng quỳ xuống', {y: 965, co: 0.84, nghieng: -9, giay: 0.9}]]} />{DEN_PK}</Canh>)},
    {id: 'H3-11c', tu: 'Cậy em em có', tho: {x: 620}, am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[768, 470, 1.24], [772, 480, 1.27]]}><N ai="thuy-van" bc="ngac-nhien" x={690} y={870} co={0.92} /><N ai="thuy-kieu" bc="khoc" x={1040} y={885} co={0.8} huong="trai" nghieng={-9} />{DEN_PK}</Canh>)},
    {id: 'H3-11d', tu: 'Không phải nhờ', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[1000, 600, 1.35], [980, 610, 1.45]]}><N ai="thuy-kieu" bc="khoc" x={1130} y={940} co={0.92} huong="trai" nghieng={-6} />{DEN_PK}<ChuTo chu="nhờ" x={740} y={470} co={130} mau="#2B1B14" luc={0.2} gach="mà là cậy" /><ChuTo chu="cậy" x={740} y={655} co={190} luc="mà là cậy" /></Canh>)},
    {id: 'H3-11e', tu: 'Rồi chị gái', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[930, 650, 1.55], [930, 590, 1.18]]}><N ai="thuy-van" bc="khoc" x={740} y={905} co={0.98} /><N ai="thuy-kieu" bc="khoc" x={1110} y={960} co={0.84} huong="trai" nghieng={-9} doi={[['để mình lạy', {nghieng: -17, giay: 0.8}]]} />{DEN_PK}<VienToi manh={0.45} /></Canh>)},

    {id: 'H3-12a', tu: 'Kiều xin Vân', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[930, 590, 1.2], [930, 600, 1.32]]}><N ai="thuy-van" bc="buon" x={740} y={920} co={0.98} /><N ai="thuy-kieu" bc="khoc" x={1120} y={925} co={0.98} huong="trai" tay={{dang: 'ngua', vat: 'to-the', vy: -120, vco: 1.2, dy: -50, luc: 'Nàng trao lại', giuChieu: true}} />{DEN_PK}</Canh>)},
    {id: 'H3-12b', tu: 'Chiếc thoa với bức', tho: {x: 780}, am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[900, 640, 1.4], [900, 640, 1.5]]} phu={<><MatBan toi y={600}><QuangDen x={1560} y={560} r={560} manh={0.32} /></MatBan>
        <D ten="to-the" x={1130} y={620} rong={340} giua xoay={5} noi={3} luc="với bức tờ mây" kieu="nay" bong /><D ten="thoa" x={700} y={600} rong={260} giua noi={3} luc={0.3} kieu="nay" bong /><TayCan dang="ngua" da="nu" x={690} y={870} co={1.35} luc={0.2} tu={[-300, 40]} /><TayCan dang="ngua" da="nu" x={1170} y={890} co={1.35} lat luc="với bức tờ mây" tu={[300, 40]} /></>} />)},
    {id: 'H3-12c', tu: 'Chiếc thoa tờ giấy', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[930, 600, 1.3], [930, 610, 1.4]]}><N ai="thuy-van" bc="buon" x={740} y={920} co={0.98} tay={{dang: 'cam', vat: 'thoa', vy: -90, vco: 1.7, dy: -50}} /><N ai="thuy-kieu" bc="khoc" x={1130} y={925} co={0.98} huong="trai" tay={{dang: 'mo', dy: -40, luc: 'Nhưng kỷ vật'}} />{DEN_PK}</Canh>)},
    {id: 'H3-12d', tu: 'Các bạn nghe kỹ', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[960, 590, 1.35], [1000, 590, 1.6]]}><N ai="thuy-kieu" bc="khoc" x={1130} y={925} co={1.02} huong="trai" tay={{dang: 'nam', dy: -110, dx: -70}} />{DEN_PK}<ChuTo chu="của chung" x={760} y={530} co={112} luc="của chung này" ra="Cả nỗi giằng" /><VienToi manh={0.45} /></Canh>)},

    {id: 'H3-13a', tu: 'Thúy Vân nhận lời', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[800, 600, 1.55], [810, 600, 1.6]]}><N ai="thuy-van" bc="buon" x={760} y={925} co={0.98} doi={[[0.4, {nghieng: 7, giay: 0.35}], [0.9, {nghieng: 0, giay: 0.35}]]} /></Canh>)},
    {id: 'H3-13b', tu: 'Rồi Kiều quay về', am: ['de-dem'], hinh: (
      <Canh nen="phong-khue_dem" may={[[1000, 580, 1.2], [960, 540, 1.3]]}><N ai="thuy-kieu" bc="khoc" x={1130} y={925} co={1} doi={[[0.5, {huong: 'trai', x: 1000, giay: 1.2}]]} />{DEN_PK}</Canh>)},
    {id: 'H3-13c', tu: 'Ôi Kim lang', tho: {x: 620}, am: ['de-dem'], hinh: (
      <><Canh nen="phong-khue_dem" may={[[768, 470, 1.24], [772, 480, 1.27]]}><N ai="thuy-kieu" bc="khoc" x={880} y={885} co={0.95} huong="phai" doi={[['Nói xong câu ấy', {bc: 'buon', nghieng: 16, y: 915, giay: 1.2}]]} />{DEN_PK}</Canh><DenDan luc="nàng ngất đi" giay={0.8} toi={0.92} /></>)},
    {id: 'H3-13d', tu: 'Phụ chàng chính Kiều', vao: 'den', am: ['de-dem'], hinh: (
      <Canh nen="vuon-nha-vuong_dem-trang" may={[[960, 560, 1.12], [960, 400, 1.4]]}><QuangDen x={960} y={150} r={330} mau="240,238,205" manh={0.42} /><Hat loai="hoa-dao" so={18} gio={1.6} /><Suong manh={0.3} /></Canh>)},

    {id: 'H3-14', lang: 14, langTho: ['Ôi Kim lang! Hỡi Kim lang!', 'Thôi thôi thiếp đã phụ chàng từ đây!'], am: ['de-dem'], hinh: (
      <><Canh nen="phong-khue_dem" may={[[740, 640, 1.5], [740, 640, 1.56]]} phu={<MatBan toi y={640}><D ten="thoa" x={830} y={850} rong={230} giua xoay={62} bong /><D ten="den-dau_sang" x={1330} y={900} rong={330} ra={9.5} /><D ten="den-dau_tat" x={1330} y={900} rong={330} luc={9.5} /><QuangDen x={1335} y={640} r={620} manh={0.5} tat={9.5} /></MatBan>} /><DenDan luc={9.5} giay={1.6} toi={0.55} /></>)},
  ],
};
