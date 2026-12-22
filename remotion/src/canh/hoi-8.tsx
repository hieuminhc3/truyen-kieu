import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {doiMoc, useCanh, type Moc} from '../lib/gio';
import {CHU} from '../lib/phong';
import {Canh, ChuTo, D, GonSong, Hat, HoiTuong, LapLanh, N, NangTroi, QuangDen, SoDoanTruong, Suong, Tieng, TuaNguoc, VienToi, type Hoi} from './chung';

const XAM = 'thuy-kieu-ao-xam';

/** Bìa sổ đoạn trường lật từ gáy sang phải, khép trang lại. */
const KhepSo = ({luc}: {luc: Moc}) => {
  const k = useCurrentFrame(), a = doiMoc(useCanh(), luc), q = interpolate(k, [a, a + 54], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  if (k < a) return null;
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 3200, perspectiveOrigin: '50% 40%'}}>
      <div style={{position: 'absolute', left: 250, top: 92, width: 1470, height: 850, transformOrigin: '0 50%', transform: `rotate(1.5deg) rotateY(${-104 * (1 - q)}deg)`, background: 'linear-gradient(100deg, #24504C, #2F6660 40%, #28574F)', border: '6px solid #1C1210', borderRadius: '10px 22px 22px 10px', boxShadow: '0 26px 50px rgba(20,10,8,.5)', boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 92, top: 0, bottom: 0, width: 5, background: '#1C1210', opacity: 0.55}} />
        <div style={{position: 'absolute', inset: '34px 34px 34px 126px', border: '4px solid #C9A24B', borderRadius: 8, opacity: 0.85}} />
        <div style={{position: 'absolute', left: 520, top: 230, width: 560, height: 380, background: '#F1E4C6', border: '5px solid #1C1210', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: CHU, fontWeight: 600, fontSize: 92, lineHeight: 1.2, color: '#2B1B14'}}>Sổ<br />Đoạn Trường</div>
      </div>
    </div>
  );
};
const HAI = <><N ai="giac-duyen" x={700} y={935} co={0.98} /><N ai="tam-hop" x={1200} y={935} co={1} huong="trai" /></>;

export const HOI_8: Hoi = {
  ma: 'H8', so: 'Hồi 8', ten: 'Người đợi bên sông', giong: ['10_hoi-8_nguoi-doi-ben-song'], dau: 3, the: true,
  canh: [
    {id: 'H8-01a', tu: 'Bây giờ tôi xin', hinh: (
      <><Canh nen="song-dem" may={[[960, 540, 1.06], [960, 540, 1.12]]}><LapLanh x={1540} y={330} w={300} h={600} /><GonSong x={960} y={820} r={420} so={3} /></Canh><TuaNguoc giay={9} /></>)},
    {id: 'H8-01b', tu: 'Các bạn còn nhớ', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[960, 580, 1.1], [900, 600, 1.35]]}><N ai="giac-duyen" x={860} y={930} co={1} the="Giác Duyên" theLuc="sư Giác Duyên" doi={[['rồi vì sợ', {bc: 'buon'}]]} /><Hat loai="la-tre" so={10} /></Canh>)},
    {id: 'H8-01c', tu: 'Sau buổi báo ân', hinh: (
      <Canh nen="chua-chieu-an_ngay" may={[[900, 580, 1.15], [920, 590, 1.3]]}><N ai="giac-duyen" bc="buon" x={1120} y={930} co={0.98} huong="trai" /><HoiTuong x={640} y={500} r={250} luc={0.3}><Canh rong={500} cao={500} nen="truong-bao-an_ngay" may={[[960, 590, 0.86], [960, 600, 0.94]]}><N ai="thuy-kieu-phu-nhan" bc="buon" x={810} y={935} co={0.92} /><N ai="giac-duyen" bc="buon" x={1110} y={935} co={0.92} huong="trai" /></Canh></HoiTuong><Hat loai="la-tre" so={8} /></Canh>)},

    {id: 'H8-02a', tu: 'Trên đường vân du', hinh: (
      <Canh nen="duong-van-du" may={[[960, 570, 1.06], [960, 590, 1.2]]}><N ai="giac-duyen" x={700} y={935} co={0.98} vao="trai" luc={0} /><N ai="tam-hop" x={1200} y={935} co={1} huong="trai" vao="phai" luc={0.2} the="Tam Hợp" theLuc="tên là Tam" /><Suong manh={0.35} y={420} cao={260} /></Canh>)},
    {id: 'H8-02b', tu: 'Tam Hợp kể vanh', hinh: (
      <Canh nen="duong-van-du" may={[[960, 580, 1.1], [960, 580, 1.18]]}><N ai="giac-duyen" bc="buon" x={480} y={940} co={0.94} /><N ai="tam-hop" x={1440} y={940} co={0.96} huong="trai" />
        <HoiTuong x={960} y={530} r={260} luc={0.8} ra={-0.7}><Canh rong={520} cao={520} nen="lau-xanh_dem" may={[[960, 610, 0.9], [960, 620, 1.0]]}><N ai="thuy-kieu" bc="buon" x={960} y={935} co={0.98} ra={['mo', 'hai lần làm thân']} /><N ai="thuy-kieu-hoa-no" bc="buon" x={960} y={935} co={0.98} vao="hien" luc="hai lần làm thân" /></Canh></HoiTuong><Suong manh={0.3} y={420} cao={260} /></Canh>)},
    {id: 'H8-02c', tu: 'Rồi bà giải thích', hinh: (
      <Canh nen="duong-van-du" may={[[1120, 600, 1.4], [1140, 600, 1.55]]}><N ai="tam-hop" x={1160} y={935} co={1} huong="trai" /><Suong manh={0.3} y={420} cao={260} /></Canh>)},
    {id: 'H8-02d', tu: 'Có trời mà cũng', hinh: (
      <Canh nen="duong-van-du" may={[[980, 545, 1.08], [1000, 540, 1.2]]}>{HAI}<Suong manh={0.35} y={420} cao={260} /></Canh>)},
    {id: 'H8-02e', tu: 'Số phận có phần', hinh: (
      <Canh nen="duong-van-du" may={[[960, 590, 1.2], [960, 600, 1.35]]}>{HAI}<Suong manh={0.3} y={420} cao={260} /></Canh>)},
    {id: 'H8-02f', tu: 'Nhưng Tam Hợp nói', hinh: (
      <Canh nen="duong-van-du" may={[[1120, 600, 1.45], [1140, 600, 1.65]]}><N ai="tam-hop" x={1160} y={935} co={1} huong="trai" doi={[['thì trời đất', {bc: 'vui'}]]} /><NangTroi vong={1} /></Canh>)},

    {id: 'H8-03a', tu: 'Lấy tình thâm trả', hinh: (
      <Canh nen="duong-van-du" may={[[980, 545, 1.1], [960, 540, 1.22]]}><N ai="giac-duyen" x={740} y={935} co={0.94} doi={[['Bán mình đã động', {bc: 'ngac-nhien'}]]} /><N ai="tam-hop" x={1180} y={935} co={0.96} huong="trai" /><Suong manh={0.3} y={420} cao={260} /></Canh>)},
    {id: 'H8-03b', tu: 'Lấy tình sâu đáp', hinh: (
      <Canh nen="duong-van-du" may={[[960, 580, 1.12], [960, 580, 1.2]]}><N ai="giac-duyen" x={480} y={940} co={0.94} /><N ai="tam-hop" x={1440} y={940} co={0.96} huong="trai" />
        <HoiTuong x={960} y={530} r={260} luc={0.2} ra={-0.6}><Canh rong={520} cao={520} nen="gian-chinh-nha-vuong_u-am" may={[[960, 610, 0.9], [960, 620, 1.0]]}><N ai="thuy-kieu" bc="khoc" x={960} y={935} co={0.98} /></Canh></HoiTuong></Canh>)},
    {id: 'H8-03c', tu: 'Rồi Tam Hợp dặn', hinh: (
      <Canh nen="duong-van-du" may={[[1080, 590, 1.25], [980, 580, 1.15]]}><N ai="giac-duyen" bc="ngac-nhien" x={480} y={940} co={0.94} doi={[['thì hãy đến', {bc: 'bt'}]]} /><N ai="tam-hop" x={1440} y={940} co={0.96} huong="trai" tay={{dang: 'chi', dy: -80, luc: 'đến ngày ấy'}} />
        <HoiTuong x={960} y={530} r={260} luc="Kiều sẽ gieo"><Canh rong={520} cao={520} nen="song-dem" may={[[1500, 330, 0.8], [1520, 330, 0.86]]}><LapLanh x={1540} y={330} w={300} h={600} /></Canh></HoiTuong></Canh>)},

    {id: 'H8-04a', tu: 'Giác Duyên tin', hinh: (
      <Canh nen="am-tranh_ngay" may={[[900, 560, 1.06], [980, 580, 1.18]]}><D ten="luoi-danh-ca_phoi" x={1130} y={900} co={0.52} luc="thuê hai người" kieu="nay" /><N ai="ngu-phu" x={1010} y={920} co={0.86} vao="phai" luc="thuê hai người" huong="trai" doi={[['ngày ngày giăng', {huong: 'phai'}]]} /><N ai="ngu-phu-2" x={1330} y={930} co={0.86} vao="phai" luc="thuê hai người" huong="trai" /><N ai="giac-duyen" x={650} y={925} co={0.94} vao="trai" luc={0} doi={[['Và bà đợi', {bc: 'bt'}]]} /></Canh>)},
    {id: 'H8-04b', tu: 'Không ai bắt bà', hinh: (
      <Canh nen="am-tranh_ngay" may={[[960, 560, 1.08], [900, 590, 1.4]]}><N ai="giac-duyen" x={860} y={925} co={0.96} /><NangTroi vong={4} /></Canh>)},

    {id: 'H8-05a', tu: 'Và ngày Kiều gieo', hinh: (
      <Canh nen="song-dem" may={[[960, 620, 1.3], [960, 560, 1.12]]}><LapLanh x={1540} y={330} w={300} h={600} /><GonSong x={900} y={900} r={420} so={4} /><D ten="luoi-danh-ca_keo-len" x={900} y={1010} co={1.05} luc="tấm lưới của" di={{luc: 'tấm lưới của', y: 850, giay: 2.4}} /></Canh>)},
    {id: 'H8-05b', tu: 'Kiều được vớt lên', vao: 'den', hinh: (
      <Canh nen="mo-dam-tien_suong-mu" loc="mo" may={[[960, 580, 1.08], [980, 600, 1.35]]}><N ai={XAM} bc="ngac-nhien" x={760} y={935} co={0.96} doi={[['Nhưng lần này Đạm', {bc: 'bt'}]]} /><N ai="dam-tien-hon-ma" bc="buon" x={1180} y={915} co={1} huong="trai" vao="hien" luc="nàng lại thấy" doi={[['Nhưng lần này Đạm', {bc: 'vui'}]]} /><Hat loai="hoa-dao" so={12} /><Suong manh={0.45} /></Canh>)},

    {id: 'H8-06a', tu: 'Đoạn trường sổ rút', hinh: <><SoDoanTruong mat="rút tên ra" giayMat={1.5} may={[[960, 400, 1.35], [960, 400, 1.42]]} /><VienToi manh={0.35} /></>},
    {id: 'H8-06b', tu: 'Tên của Kiều đã', hinh: <><Canh nen="so-doan-truong_trong" may={[[960, 400, 1.42], [960, 530, 1.02]]} /><Hat loai="hoa-dao" so={12} /></>},
    {id: 'H8-06c', tu: 'Cuốn sổ đoạn trường', hinh: (
      <Canh nen="so-doan-truong_trong" may={[[960, 530, 1.02], [960, 535, 1.08]]}><KhepSo luc="nhắc đến từ" /><Hat loai="hoa-dao" so={12} /></Canh>)},
    {id: 'H8-06d', tu: 'Và cái hẹn ở', hinh: (
      <Canh nen="am-tranh_binh-minh" may={[[1040, 420, 1.5], [1040, 480, 1.15]]}><LapLanh x={1050} y={520} w={260} h={170} /><ChuTo chu="hẹn để được sống lại" x={1040} y={760} co={92} luc="Mà là hẹn" /></Canh>)},

    {id: 'H8-07a', tu: 'Kiều tỉnh lại trong', hinh: (
      <><Canh nen="am-tranh_binh-minh" may={[[860, 560, 1.06], [940, 590, 1.22]]}><LapLanh x={1050} y={520} w={260} h={170} /><N ai={XAM} x={1140} y={930} co={0.94} huong="trai" /><N ai="giac-duyen" bc="vui" x={740} y={930} co={0.96} /><D ten="mo" x={900} y={950} co={1.5} luc="sớm hôm kinh" kieu="nay" /><D ten="kinh" x={1000} y={960} co={1} luc="sớm hôm kinh" kieu="nay" /></Canh><Tieng ten="go-mo" luc="sớm hôm kinh" to={0.35} giay={4} /></>)},
    {id: 'H8-07b', tu: 'Tôi rất thích đoạn', hinh: (
      <Canh nen="am-tranh_binh-minh" may={[[980, 600, 1.35], [1040, 560, 1.15]]}><LapLanh x={1050} y={520} w={260} h={170} /><N ai="giac-duyen" x={740} y={930} co={0.96} /><N ai={XAM} x={1140} y={930} co={0.94} huong="trai" /><D ten="mo" x={900} y={950} co={1.5} /><D ten="kinh" x={1000} y={960} co={1} /></Canh>)},
    {id: 'H8-07c', tu: 'Vì nếu các bạn', hinh: (
      <Canh nen="am-tranh_binh-minh" may={[[1100, 600, 1.4], [1120, 600, 1.7]]}><LapLanh x={1050} y={520} w={260} h={170} /><N ai={XAM} x={1140} y={930} co={0.96} huong="trai" doi={[['không còn ai muốn', {bc: 'vui'}]]} /></Canh>)},
    {id: 'H8-07d', tu: 'Chỉ có một bà', hinh: (
      <Canh nen="am-tranh_binh-minh" may={[[760, 590, 1.35], [500, 500, 1.35, 'một mái am'], [1060, 480, 1.35, 'và tiếng sông'], [1080, 480, 1.35]]}><LapLanh x={1050} y={520} w={260} h={170} /><N ai="giac-duyen" bc="vui" x={760} y={930} co={0.96} /><N ai={XAM} bc="vui" x={1140} y={930} co={0.94} huong="trai" /></Canh>)},
    {id: 'H8-07e', tu: 'Sau bao nhiêu người', hinh: (
      <Canh nen="am-tranh_binh-minh" may={[[960, 590, 1.3], [760, 590, 1.65]]}><LapLanh x={1050} y={520} w={260} h={170} /><N ai={XAM} bc="vui" x={1140} y={930} co={0.94} huong="trai" /><N ai="giac-duyen" x={760} y={930} co={0.96} doi={[['một người chưa', {bc: 'vui'}]]} /></Canh>)},
    {id: 'H8-08', lang: 12, langTho: ['Đoạn trường sổ rút tên ra'], tho: {x: 1080, y: 760}, hinh: (
      <Canh nen="am-tranh_binh-minh" may={[[1000, 520, 1.12], [960, 540, 1.02]]}><LapLanh x={1050} y={520} w={260} h={170} /></Canh>)},
  ],
};
