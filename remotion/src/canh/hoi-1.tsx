import {Canh, ChiaDoi, ChimEn, ChuTo, D, GhiChu, Hat, HoiTuong, May, N, Ngua, Tieng, VienToi, type Hoi} from './chung';

const DAN = {dang: 'gay-dan', vat: 'dan-cua-kieu', vx: -40, vy: 30, vxoay: 18, dx: -130, dy: 0, vco: 0.8, dong: 'gay'} as const;

export const HOI_1: Hoi = {
  ma: 'H1', so: 'Hồi 1', ten: 'Hai chị em và nấm mồ không người hương khói', giong: ['03_hoi-1_hai-chi-em'], dau: 3.2, the: true,
  canh: [
    {id: 'H1-01a', tu: 'Câu chuyện bắt đầu', hinh: (
      <Canh nen="gian-chinh-nha-vuong_ngay" may={[[760, 600, 1.3], [760, 600, 1.3, 3], [960, 600, 1.12, 'Nhà có ba người con'], [1240, 640, 1.45, 'và hai cô con gái']]}>
        <N ai="vuong-ong" x={520} y={905} co={0.84} the="Vương ông" theLuc="gia đình viên ngoại" /><N ai="vuong-ba" x={745} y={905} co={0.82} huong="trai" the="Vương bà" theLuc="gia đình viên ngoại" />
        <N ai="vuong-quan" bc="vui" x={960} y={925} co={0.8} the="Vương Quan" theLuc="một con trai út" />
        <N ai="thuy-kieu" x={1170} y={925} co={0.84} doi={[['và hai cô con gái', {bc: 'vui'}]]} /><N ai="thuy-van" bc="vui" x={1385} y={925} co={0.84} huong="trai" />
        <Hat loai="bui" so={18} />
      </Canh>)},
    {id: 'H1-01b', tu: 'Đầu lòng hai ả', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[980, 545, 1.1], [1000, 540, 1.2]]}>
        <N ai="thuy-kieu" x={820} y={925} co={0.98} the="Thúy Kiều" theLuc="Thúy Kiều là chị" doi={[['Mai cốt cách', {bc: 'vui'}]]} /><N ai="thuy-van" bc="vui" x={1165} y={925} co={0.98} huong="trai" the="Thúy Vân" theLuc="em là Thúy Vân" />
        <Hat loai="hoa-dao" so={20} />
      </Canh>)},
    {id: 'H1-01c', tu: 'Dáng thanh như cành mai', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[820, 640, 1.6], [1165, 640, 1.6]]}><N ai="thuy-kieu" bc="vui" x={820} y={925} co={0.98} /><N ai="thuy-van" bc="vui" x={1165} y={925} co={0.98} huong="trai" /><Hat loai="hoa-dao" so={14} /></Canh>)},

    {id: 'H1-02a', tu: 'Nhưng các bạn để ý', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[1000, 545, 1.18], [1040, 535, 1.32]]}>
        <May x={800} y={470} co={0.9} troi={0.35} /><May x={1330} y={390} co={0.7} troi={0.25} /><N ai="thuy-van" bc="vui" x={1050} y={925} co={1.05} huong="trai" doi={[['Tả Thúy Vân thì', {huong: 'phai'}]]} />
      </Canh>)},
    {id: 'H1-02b', tu: 'Mây thua mái tóc', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[1050, 580, 1.4], [1010, 560, 1.18]]}>
        <May x={905} y={490} co={0.95} troi={0.2} lui={0.5} huong={-1} /><May x={1240} y={430} co={0.8} troi={0.2} lui={0.5} /><N ai="thuy-van" bc="vui" x={1050} y={925} co={1.05} /><Hat loai="hoa-le" so={26} luc="Tuyết nhường làn da" gio={0.4} />
        <GhiChu chu="thiên nhiên nhường" x={1050} y={320} co={44} luc="nhường nhịn" />
      </Canh>)},
    {id: 'H1-03a', tu: 'Làn thu thủy', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[860, 545, 1.18], [840, 535, 1.32]]}><N ai="thuy-kieu" x={860} y={925} co={1.05} /><Hat loai="hoa-dao" so={18} gio={1.6} /></Canh>)},
    {id: 'H1-03b', tu: 'Đôi mắt trong', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[880, 600, 2.05], [840, 600, 1.75, 'Hoa phải ghen'], [780, 580, 1.35, 'liễu phải hờn']]}><N ai="thuy-kieu" x={860} y={925} co={1.05} doi={[['Hoa phải ghen', {huong: 'trai'}]]} /><Hat loai="hoa-dao" so={34} luc="Hoa phải ghen" gio={2.2} /></Canh>)},
    {id: 'H1-03c', tu: 'Thấy khác chưa', vao: 'cat', hinh: (
      <><ChiaDoi trai={<Canh rong={960} nen="vuon-nha-vuong_ngay" may={[[1100, 600, 1.2], [1100, 610, 1.28]]}><May x={940} y={380} co={0.6} troi={0.3} /><N ai="thuy-van" bc="vui" x={1100} y={890} /></Canh>}
        phai={<Canh rong={960} nen="vuon-nha-vuong_ngay" may={[[780, 600, 1.2], [780, 610, 1.28]]}><N ai="thuy-kieu" x={780} y={890} huong="trai" /><Hat loai="hoa-dao" so={36} gio={2.4} /></Canh>} />
        <GhiChu chu="nhường" x={480} y={985} co={64} luc="Với Vân" /><GhiChu chu="ghen · hờn" x={1440} y={985} co={64} luc="Với Kiều" /></>)},
    {id: 'H1-03d', tu: 'Chỉ bằng hai chữ ấy', hinh: (
      <Canh nen="vuon-nha-vuong_ngay" may={[[860, 640, 1.55], [900, 560, 1.12]]}><N ai="thuy-kieu" x={860} y={925} co={1.05} doi={[['cô gái này đẹp', {bc: 'buon'}]]} /><Hat loai="hoa-dao" so={30} gio={2.4} /><VienToi manh={0.45} /></Canh>)},

    {id: 'H1-04a', tu: 'Mà Kiều đâu chỉ', hinh: (
      <Canh nen="phong-khue_ngay" may={[[900, 580, 1.16], [930, 610, 1.36]]}><N ai="thuy-kieu" x={910} y={920} co={1.08} tay={DAN} doi={[['đặt tên là Bạc mệnh', {bc: 'buon'}]]} /><Hat loai="bui" so={18} />
        <ChuTo chu="Bạc mệnh" x={1290} y={360} co={78} luc="Bạc mệnh nghĩa là" /></Canh>)},
    {id: 'H1-04b', tu: 'Một cô gái mười lăm tuổi', hinh: (
      <Canh nen="phong-khue_ngay" may={[[930, 680, 1.85], [920, 640, 1.6]]}><N ai="thuy-kieu" bc="buon" x={910} y={920} co={1.08} tay={DAN} /><VienToi manh={0.4} /></Canh>)},

    {id: 'H1-05a', tu: 'Rồi tiết Thanh minh', tho: {x: 900}, hinh: (
      <Canh nen="dong-co-thanh-minh_ngay" may={[[760, 520, 1.26], [980, 540, 1.22]]}><ChimEn tu={[60, 420]} den={[1800, 330]} giay={6} luc={1} co={1.2} /><ChimEn tu={[0, 520]} den={[1850, 420]} giay={7} luc={2.2} /><ChimEn tu={[1900, 500]} den={[100, 380]} giay={7} luc={6} co={0.9} /></Canh>)},
    {id: 'H1-05b', tu: 'Cỏ non xanh tận', tho: {x: 800}, hinh: (
      <Canh nen="dong-co-thanh-minh_ngay" may={[[960, 640, 1.25], [1440, 480, 1.4]]}><Hat loai="hoa-le" so={12} gio={-0.4} /></Canh>)},
    {id: 'H1-05c', tu: 'Mùa xuân trôi nhanh', hinh: (
      <Canh nen="dong-co-thanh-minh_ngay" may={[[700, 600, 1.35], [1300, 480, 1.3]]}><ChimEn tu={[300, 560]} den={[1950, 300]} giay={3.6} luc={0.4} co={1.4} /><ChimEn tu={[200, 640]} den={[1900, 420]} giay={4.4} luc={1} /><Hat loai="hoa-le" so={14} luc="trên cành lê" gio={-0.4} /></Canh>)},
    {id: 'H1-05d', tu: 'Bốn câu thơ này', hinh: (
      <Canh nen="dong-co-thanh-minh_ngay" may={[[1100, 520, 1.35], [960, 540, 1.0]]}><Hat loai="hoa-le" so={20} gio={-0.5} /><ChimEn tu={[1500, 420]} den={[300, 330]} giay={7} luc={0.5} co={0.8} /><VienToi manh={0.35} /></Canh>)},

    {id: 'H1-06a', tu: 'Ba chị em đi tảo mộ', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[760, 600, 1.15], [860, 600, 1.12, 'Trên đường về'], [1140, 610, 1.24, 'một nấm mồ hoang']]}>
        <N ai="vuong-quan" x={650} y={915} co={0.9} vao="trai" luc={0.2} /><N ai="thuy-van" bc="vui" x={870} y={925} co={0.94} vao="trai" luc={0} doi={[['một nấm mồ hoang', {bc: 'bt'}]]} /><N ai="thuy-kieu" x={1090} y={920} co={0.95} vao="trai" luc={0} doi={[['Kiều nhìn thấy', {bc: 'ngac-nhien', x: 1200, giay: 1}], ['Cỏ mọc um tùm', {bc: 'buon'}]]} />
        <Hat loai="hoa-dao" so={10} />
      </Canh>)},
    {id: 'H1-06b', tu: 'Vương Quan kể lại', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[960, 600, 1.12], [980, 590, 1.2]]}>
        <N ai="vuong-quan" x={560} y={925} co={1} tay={{dang: 'mo', dy: -80}} /><N ai="thuy-kieu" bc="buon" x={1330} y={925} co={0.95} huong="trai" />
        <HoiTuong x={945} y={455} r={262} luc="Đạm Tiên"><Canh rong={524} cao={524} nen="lau-xanh_dem" may={[[960, 640, 0.86], [960, 650, 0.92]]}><N ai="thuc-sinh" bc="vui" x={690} y={880} co={0.8} /><N ai="so-khanh" bc="vui" x={1230} y={880} co={0.8} huong="trai" /><N ai="dam-tien" bc="vui" x={960} y={930} co={0.98} /></Canh></HoiTuong>
      </Canh>)},
    {id: 'H1-06c', tu: 'Vậy mà nàng chết trẻ', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1300, 600, 1.35], [1460, 630, 1.65]]}><Hat loai="hoa-dao" so={16} gio={1.4} /><VienToi manh={0.5} /></Canh>)},
    {id: 'H1-06d', tu: 'Có người khách phương xa', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1200, 610, 1.4], [1340, 610, 1.45, 'Từ đó đến nay'], [1440, 630, 1.7]]}><N ai="thuc-sinh" bongDen x={1190} y={920} co={0.95} vao="trai" luc={0} ra={['mo', 'Từ đó đến nay']} /><Hat loai="hoa-dao" so={16} gio={1.4} /><VienToi manh={0.55} /></Canh>)},

    {id: 'H1-07a', tu: 'Vân và Vương Quan nghe xong', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[840, 600, 1.15], [1000, 640, 1.4, 'Còn Kiều thì khóc']]}><N ai="vuong-quan" x={530} y={890} co={0.86} /><N ai="thuy-van" x={740} y={890} co={0.88} /><N ai="thuy-kieu" bc="buon" x={1090} y={930} co={1.02} doi={[['Còn Kiều thì khóc', {bc: 'khoc'}]]} /></Canh>)},
    {id: 'H1-07b', tu: 'Đau đớn thay', tho: {x: 900}, hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1040, 555, 1.22], [1060, 545, 1.32]]}><N ai="vuong-quan" x={600} y={860} co={0.78} nhoe={3} /><N ai="thuy-van" x={790} y={860} co={0.8} nhoe={3} /><N ai="thuy-kieu" bc="khoc" x={1080} y={950} co={1.02} /><Hat loai="hoa-dao" so={12} /></Canh>)},
    {id: 'H1-07c', tu: 'Thân phận người phụ nữ', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1180, 640, 1.6], [1140, 590, 1.2]]}><N ai="thuy-kieu" bc="khoc" x={1130} y={930} co={1.02} /><Hat loai="hoa-dao" so={18} gio={1.4} /><VienToi manh={0.45} /></Canh>)},

    {id: 'H1-08a', tu: 'Thúy Vân thấy chị', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[930, 550, 1.18], [950, 540, 1.3]]}><N ai="thuy-van" bc="bt" x={760} y={930} co={1.02} doi={[[0.5, {bc: 'vui', x: 800, giay: 0.8}], ['Chị cũng nực cười', {nghieng: 5}]]} /><N ai="thuy-kieu" bc="khoc" x={1130} y={930} co={1.02} huong="trai" /></Canh>)},
    {id: 'H1-08b', tu: 'Nói theo kiểu bây giờ', vao: 'cat', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[880, 640, 1.55], [900, 640, 1.65]]}><N ai="thuy-van" bc="vui" x={800} y={930} co={1.02} nghieng={5} doi={[['đi khóc cho người', {nghieng: -4}]]} tay={{dang: 'mo', dy: -110, dong: 'phay'}} /><N ai="thuy-kieu" bc="khoc" x={1130} y={930} co={1.02} huong="trai" doi={[['đi khóc cho người', {bc: 'buon', huong: 'phai'}]]} /></Canh>)},

    {id: 'H1-09a', tu: 'Nấm mồ Đạm Tiên', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[930, 590, 1.12], [1060, 600, 1.2]]}><N ai="vuong-quan" x={560} y={915} co={0.92} huong="trai" ra={['trai', 0.6]} /><N ai="thuy-van" x={800} y={925} co={0.96} huong="trai" ra={['trai', 1.1]} /><N ai="thuy-kieu" bc="buon" x={1130} y={930} co={0.98} /><Hat loai="hoa-dao" so={12} /></Canh>)},
    {id: 'H1-09b', tu: 'Ai đi qua cũng thấy', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1230, 600, 1.3], [1380, 620, 1.62]]}><N ai="thuy-kieu" bc="buon" x={1200} y={930} co={0.98} /><Hat loai="hoa-dao" so={14} gio={1.4} /><VienToi manh={0.5} /></Canh>)},

    {id: 'H1-10a', tu: 'Đúng lúc ba chị em', hinh: (
      <><Canh nen="mo-dam-tien_chieu" may={[[1050, 600, 1.2], [760, 560, 1.12, 'Một chàng thư sinh']]}>
        <Ngua ngua="ngua-kim-trong" ai="kim-trong" bc="vui" x={-330} y={950} co={0.72} di={{luc: 'có tiếng nhạc ngựa', toi: 620, giay: 9}} />
        <N ai="vuong-quan" x={960} y={910} co={0.8} huong="trai" /><N ai="thuy-van" x={1155} y={920} co={0.82} huong="trai" /><N ai="thuy-kieu" bc="buon" x={1350} y={930} co={0.86} doi={[['có tiếng nhạc ngựa', {bc: 'ngac-nhien', huong: 'trai'}]]} />
      </Canh><Tieng ten="nhac-ngua" luc="có tiếng nhạc ngựa" to={0.4} giay={9} /></>)},
    {id: 'H1-10b', tu: 'Con ngựa trắng như tuyết', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[560, 700, 1.6], [640, 560, 1.4]]}><Ngua ngua="ngua-kim-trong" ai="kim-trong" bc="vui" x={620} y={950} co={0.72} /><Hat loai="hoa-dao" so={12} /></Canh>)},
    {id: 'H1-10c', tu: 'Đó là Kim Trọng', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[820, 600, 1.2], [860, 610, 1.3]]}><Ngua ngua="ngua-kim-trong" x={480} y={905} co={0.72} /><N ai="kim-trong" bc="vui" x={820} y={930} co={1} the="Kim Trọng" theLuc={0.3} /><N ai="vuong-quan" bc="vui" x={1140} y={930} co={0.94} huong="trai" vao="phai" luc="bạn học của Vương Quan" /></Canh>)},

    {id: 'H1-11a', tu: 'Hai người gặp nhau', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[960, 580, 1.05], [960, 590, 1.14]]}><N ai="kim-trong" bc="vui" x={560} y={930} co={1} /><N ai="thuy-kieu" bc="ngac-nhien" x={1280} y={930} co={1} huong="trai" /><Hat loai="hoa-dao" so={18} /></Canh>)},
    {id: 'H1-11b', tu: 'Người quốc sắc', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1180, 540, 1.3], [1100, 540, 1.32]]}><N ai="kim-trong" bc="vui" x={760} y={940} co={1} /><N ai="thuy-kieu" bc="ngac-nhien" x={1280} y={940} co={1} huong="trai" doi={[['Tình trong như đã', {bc: 'vui'}]]} /><Hat loai="hoa-dao" so={14} /></Canh>)},
    {id: 'H1-11c', tu: 'Một bên là sắc đẹp', vao: 'cat', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1230, 610, 1.85], [1220, 610, 1.95]]}><N ai="thuy-kieu" bc="vui" x={1280} y={930} co={1} huong="trai" /></Canh>)},
    {id: 'H1-11d', tu: 'một bên là tài hoa', vao: 'cat', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[620, 610, 1.85], [630, 610, 1.95]]}><N ai="kim-trong" bc="vui" x={560} y={930} co={1} /></Canh>)},
    {id: 'H1-11e', tu: 'Trong lòng thì như', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[960, 600, 1.2], [960, 590, 1.12]]}><N ai="kim-trong" bc="vui" x={660} y={930} co={1} /><N ai="thuy-kieu" bc="vui" x={1210} y={930} co={1} huong="trai" doi={[['ngoài mặt vẫn còn', {huong: 'phai'}]]} /><Hat loai="hoa-dao" so={20} /></Canh>)},
    {id: 'H1-11f', tu: 'Tôi đã đọc không biết', hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[960, 560, 1.12], [960, 540, 1.0]]}><N ai="kim-trong" bc="vui" x={560} y={920} co={0.86} /><N ai="thuy-kieu" bc="vui" x={1290} y={920} co={0.86} huong="phai" doi={[['Chưa thấy câu nào', {huong: 'trai'}]]} /><Hat loai="hoa-dao" so={26} /></Canh>)},

    {id: 'H1-12', lang: 10, langTho: ['Tình trong như đã mặt ngoài còn e'], hinh: (
      <Canh nen="mo-dam-tien_chieu" may={[[1200, 640, 1.35], [1330, 640, 1.5]]}><Hat loai="hoa-dao" so={30} /></Canh>)},
  ],
};
