import {AbsoluteFill, Composition, Folder, Sequence} from 'remotion';
import {TAT_CA} from './canh';
import {FPS, xep} from './lib/gio';
import {HoiPhim} from './thanh-phan/Hoi';

const HOI = TAT_CA.map(xep);
const PHIM = HOI.map((h) => { const P = () => <HoiPhim h={h} />; return {h, P}; });
const TONG = HOI.reduce((s, h) => s + h.dai, 0);

const CaPhim = () => {
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#0F0A08'}}>
      {HOI.map((h) => { const tu = t; t += h.dai; return <Sequence key={h.ma} name={`${h.so ?? ''} ${h.ten}`.trim()} from={tu} durationInFrames={h.dai}><HoiPhim h={h} /></Sequence>; })}
    </AbsoluteFill>
  );
};

/** Bảng mốc cho công cụ kiểm tra. */
const thongTin = HOI.map((h) => ({ma: h.ma, dai: h.dai, canh: h.canhXep.map((c) => ({id: c.id, tu: c.tuKhung, dai: c.dai})), tho: h.capTho.map((p) => ({tu: p.tuKhung, dai: p.dai, chu: p.dong[0].chu}))}));

export const Goc = () => (
  <>
    <Composition id="TruyenKieu" component={CaPhim} durationInFrames={TONG} fps={FPS} width={1920} height={1080} defaultProps={{}} calculateMetadata={() => ({props: {thongTin} as Record<string, unknown>})} />
    <Folder name="tung-hoi">
      {PHIM.map(({h, P}) => <Composition key={h.ma} id={h.ma} component={P} durationInFrames={h.dai} fps={FPS} width={1920} height={1080} />)}
    </Folder>
  </>
);
