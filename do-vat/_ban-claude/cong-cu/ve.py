"""Xuất con vật và đồ vật ra SVG + PNG nền trong suốt.
   python ve.py                       vẽ hết rồi ghép bảng tổng
   python ve.py ngua-tu-hai thoa      chỉ vẽ vài món
   python ve.py bang                  ghép lại bảng tổng và ti-le.json
Cần Google Chrome (chạy ẩn) và Pillow."""
import json
from concurrent.futures import ProcessPoolExecutor
from chung import *
import con_vat, do_vat
from PIL import Image
import importlib.util
_s = importlib.util.spec_from_file_location('ve_nv', Path(__file__).resolve().parents[2]/'nhan-vat'/'cong-cu'/'ve.py')
ve_nv = importlib.util.module_from_spec(_s); _s.loader.exec_module(ve_nv)
GOC = Path(__file__).resolve().parents[2]
DAI = 1400                       # cạnh dài của ảnh xuất ra, tính bằng điểm ảnh
def co(m):
    x, y, w, h = m['khung']; k = DAI/max(w, h); return round(w*k), round(h*k)
def thu_muc(ma): return GOC/DS[ma]['loai']/ma
def tep(ma, b): return thu_muc(ma)/(f'{ma}_{b}' if b else ma)
def svg(m, s):
    W, H = co(m); x, y, w, h = m['khung']
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{W}" height="{H}"><g stroke-linecap="round" stroke-linejoin="round">{s}</g></svg>'
def ve_mot(ma):
    m = DS[ma]; thu_muc(ma).mkdir(parents=True, exist_ok=True)
    ds = [svg(m, s) for s in m['bt'].values()]
    for b, s, a in zip(m['bt'], ds, ve_nv.chup(ds, *co(m))):
        p = tep(ma, b); p.with_name(p.name+'.svg').write_text(s, 'utf-8'); a.save(p.with_name(p.name+'.png'), compress_level=4)
        x = a.getbbox()
        if not x or x[0] <= 0 or x[1] <= 0 or x[2] >= a.width or x[3] >= a.height: print('CHẠM MÉP', ma, b, x, a.size, flush=True)
def bang():
    for loai, ten in (('con-vat', 'Con vật'), ('do-vat', 'Đồ vật')):
        o, tl = [], {}
        for ma, m in DS.items():
            if m['loai'] != loai: continue
            for b in m['bt']:
                p = tep(ma, b); p = p.with_name(p.name+'.png')
                a = Image.open(p); o.append((a.crop(a.getbbox()), m['ten']+(f' · {b}' if b else '')))
                tl[p.name] = round(m['ti_le']*6*max(m['khung'][2:])/DAI, 3)
        ve_nv.bang(o, 8 if loai == 'do-vat' else 4, 270 if loai == 'do-vat' else 420, 230 if loai == 'do-vat' else 360, f'Truyện Kiều – {ten.lower()}', GOC/loai/'_bang-tong-hop.png')
        (GOC/loai/'ti-le.json').write_text(json.dumps(tl, ensure_ascii=False, indent=1), 'utf-8')
if __name__ == '__main__':
    chon = sys.argv[1:]
    if chon != ['bang']:
        with ProcessPoolExecutor(4) as ex: list(ex.map(ve_mot, chon or DS))
    if not chon or chon == ['bang']: bang()
