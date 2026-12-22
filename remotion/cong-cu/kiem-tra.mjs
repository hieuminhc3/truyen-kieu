// Soát cả video trong khoảng một phút, không xuất phim: mỗi cảnh trong storyboard đã dựng chưa,
// và vẽ thử khung giữa của từng cảnh (cỡ rất nhỏ) để bắt mốc lời đọc sai hoặc thiếu ảnh.
import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderStill} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const RM = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), CH = process.env.CHROME || undefined;
const chung = {browserExecutable: CH, logLevel: 'error'};
const serveUrl = await bundle({entryPoint: path.join(RM, 'src/index.ts'), publicDir: path.join(RM, 'public'), symlinkPublicDir: true});
const br = await Promise.all([0, 1, 2, 3].map(() => openBrowser('chrome', chung)));
const comps = await getCompositions(serveUrl, {puppeteerInstance: br[0], ...chung});
const ca = comps.find((c) => c.id === 'TruyenKieu'), tt = ca.props.thongTin, loi = [];

const sb = fs.readFileSync(path.join(RM, '../kich-ban/storyboard.md'), 'utf8');
const can = [...sb.matchAll(/^### ([A-Z0-9]+-\d+)/gm)].map((m) => m[1]), co = new Set(tt.flatMap((h) => h.canh.map((c) => c.id.replace(/[a-z]+$/, ''))));
for (const c of can) if (!co.has(c)) loi.push(`Storyboard có ${c} nhưng chưa dựng`);
for (const c of co) if (!can.includes(c)) loi.push(`Cảnh ${c} không có trong storyboard`);

const viec = tt.flatMap((h) => h.canh.map((c) => ({id: c.id, h: h.ma, k: c.tu + Math.floor(c.dai / 2)})));
let i = 0;
await Promise.all(br.map(async (b) => { while (i < viec.length) { const v = viec[i++];
  try { await renderStill({serveUrl, composition: comps.find((c) => c.id === v.h), frame: v.k, scale: 0.1, puppeteerInstance: b, ...chung, timeoutInMilliseconds: 40000}); }
  catch (e) { loi.push(`${v.id}: ${String(e.message).split('\n')[0]}`); } } }));
await Promise.all(br.map((b) => b.close({silent: true})));
const g = ca.durationInFrames / ca.fps;
console.log(`${can.length} cảnh storyboard, dựng thành ${viec.length} khuôn hình, dài ${Math.floor(g / 60)} phút ${Math.round(g % 60)} giây. ${loi.length} lỗi.`);
loi.forEach((l) => console.log('  LỖI', l)); process.exit(loi.length ? 1 : 0);
