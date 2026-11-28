#!/usr/bin/env python3
"""
Convert curated pages from the 24 Trip Info PDFs (downloaded to /tmp/trip_pdfs)
into optimized WebP full-res maps and 480px thumbnails in assets/maps/,
and emit a JSON dimension manifest for data/maps-data.js.
"""
import json
import os
import pypdfium2 as pdfium
from PIL import Image

PDF_DIR = '/tmp/trip_pdfs'
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'maps')
os.makedirs(OUT_DIR, exist_ok=True)

# Curated conversion spec: (id, pdf_filename, target_width, quality, [(page_1based, label), ...])
SPECS = [
    # Day 1 & 10: 成田 T1 & 京成上野
    ('narita-keisei', 'D1-10_成田T1_京成車站構內圖_202106.pdf', 2200, 82, [
        (1, 'B1F 改札・B2F 橘色月台'),
    ]),
    ('keisei-ueno', 'D1-10_京成上野站_構內圖_202003.pdf', 2200, 82, [
        (1, 'B1F/B2F 構內與出口分流'),
    ]),
    ('narita-t1', 'D1-10_成田T1_航廈樓層指南繁中_202407.pdf', 2200, 80, [
        (2, 'B1F 鐵道・1F 國際抵達'),
        (4, '4F 國際出發・商店街'),
        (3, '安檢後免稅・登機口'),
    ]),

    # Day 2: 鎌倉 & 江之島
    ('kamakura-map', 'D2_鎌倉_觀光地圖繁中_202601.pdf', 2200, 80, [
        (1, '鎌倉・長谷・江之島全圖'),
    ]),
    ('enoshima-map', 'D2_江之島_手繪景點導覽圖_202302.pdf', 2200, 80, [
        (1, '江之島手繪景點導覽圖'),
    ]),
    ('shonan-jewel', 'D2_江之島_湘南寶石點燈手冊與地圖_202611.pdf', 2000, 80, [
        (2, '湘南寶石點燈園區地圖'),
        (1, '點燈時間・套票資訊'),
    ]),

    # Day 3-5: 輕井澤
    ('hoshino-map', 'D3_輕井澤_星野區域導覽地圖_202505.pdf', 2200, 80, [
        (2, '星野區域導覽地圖'),
        (1, '榆樹街小鎮店家名單'),
    ]),
    ('karuizawa-outlet', 'D3-4_輕井澤_王子Outlet樓層圖_202610.pdf', 2200, 80, [
        (1, '王子購物廣場全區樓層圖'),
    ]),
    ('karuizawa-prince-resort', 'D3-5_輕井澤_王子渡假村全區地圖_202601.pdf', 2200, 80, [
        (1, '王子渡假村與滑雪場全圖'),
    ]),
    ('karuizawa-sightseeing', 'D4_輕井澤_觀光地圖繁中_202503.pdf', 2200, 80, [
        (1, '舊輕井澤・中輕井澤觀光圖'),
    ]),
    ('karuizawa-prince-shuttle', 'D3-5_輕井澤_王子接駁車時刻表_2026冬季.pdf', 2200, 82, [
        (1, '2026 冬季接駁車時刻表（棕／綠線）'),
    ]),
    ('karuizawa-seibu-bus', 'D3-4_輕井澤_西武觀光巴士冬季時刻表_20261201.pdf', 2200, 82, [
        (2, '星野・中輕井澤線時刻表'),
        (3, '鹽澤湖線時刻表'),
    ]),
    ('karuizawa-town-bus', 'D3-4_輕井澤_町內循環巴士時刻表_202604.pdf', 2200, 82, [
        (1, '町內循環巴士時刻表'),
    ]),
    ('karuizawa-kusakaru-bus', 'D4_輕井澤_草輕交通巴士時刻表_202611.pdf', 2200, 82, [
        (1, '草輕交通巴士時刻表'),
    ]),

    # Day 5-8: 東京站 & 河口湖・富士五湖
    ('tokyo-station', 'D5-8_東京站_1F與B1F構內圖_202608.pdf', 2200, 80, [
        (1, '1F 構內圖（新幹線南口・八重洲南口）'),
        (2, 'B1F 構內圖（大丸東京 B1・一番街）'),
    ]),
    ('tokyo-bus-terminal', 'D5_東京站_高速巴士乘車處圖_202610.pdf', 2000, 82, [
        (1, '八重洲南口高速巴士 8 番站牌'),
    ]),
    ('tokyo-station-area', 'D5-8_東京站_周邊案內圖_202606.pdf', 2000, 80, [
        (1, '東京站周邊案內圖'),
    ]),
    ('fuji-five-lakes', 'D5-8_河口湖西湖_富士五湖區域全圖_202610.pdf', 2400, 80, [
        (1, '河口湖・西湖區域全圖'),
    ]),
    ('arakurayama-map', 'D7_新倉山淺間公園_忠靈塔地圖與停車場_202609.pdf', 2000, 80, [
        (2, '忠靈塔步道・停車場地圖'),
    ]),
    ('oshino-hakkai-map', 'D7_忍野八海_周邊與停車場地圖.pdf', 2000, 82, [
        (1, '忍野八海周邊與停車場'),
    ]),

    # Day 8: 晴空塔 Solamachi
    ('solamachi-floor', 'D8_晴空塔Solamachi_樓層指南繁中_202611.pdf', 2400, 80, [
        (2, '1F–4F（吉伊卡哇・寶可夢・入口）'),
        (3, '5F–7F・30F–31F・B3F（美食・敘敘苑・押上站）'),
    ]),

    # Day 9: 川越
    ('kawagoe-map', 'D9_川越_小江戶觀光地圖繁中.pdf', 2200, 80, [
        (1, '川越小江戶觀光地圖'),
    ]),
    ('kawagoe-tobu-route', 'D9_川越_東武小江戶巴士路線圖_202404.pdf', 2000, 82, [
        (1, '東武小江戶巴士路線圖'),
    ]),
    ('kawagoe-tobu-timetable', 'D9_川越_東武小江戶巴士手冊與時刻表_202610.pdf', 2200, 82, [
        (1, '東武名勝巡迴巴士時刻表'),
        (2, '停靠站與景點路線'),
    ]),
]

manifest = {}
total_bytes = 0
total_pages = 0

for mid, fname, target_w, quality, pages in SPECS:
    pdf_path = os.path.join(PDF_DIR, fname)
    doc = pdfium.PdfDocument(pdf_path)
    out_pages = []
    thumb_path_rel = None

    for idx, (pnum, label) in enumerate(pages, start=1):
        page = doc[pnum - 1]
        pw = page.get_width()
        scale = target_w / max(pw, 1)
        # Cap scale to avoid extreme memory usage on tiny PDFs
        scale = min(scale, 5.0)
        pil_im = page.render(scale=scale).to_pil().convert('RGB')

        out_name = f'{mid}-p{idx}.webp'
        out_abs = os.path.join(OUT_DIR, out_name)
        pil_im.save(out_abs, 'WEBP', quality=quality, method=6)
        sz = os.path.getsize(out_abs)
        total_bytes += sz
        total_pages += 1

        out_pages.append({
            'label': label,
            'src': f'assets/maps/{out_name}',
            'w': pil_im.width,
            'h': pil_im.height,
            'bytes': sz,
        })

        # Create 480px wide thumbnail from the first curated page
        if idx == 1:
            tw = 480
            th = max(1, int(pil_im.height * (tw / pil_im.width)))
            thumb_im = pil_im.resize((tw, th), Image.Resampling.LANCZOS)
            thumb_name = f'{mid}-thumb.webp'
            thumb_abs = os.path.join(OUT_DIR, thumb_name)
            thumb_im.save(thumb_abs, 'WEBP', quality=74, method=6)
            tsz = os.path.getsize(thumb_abs)
            total_bytes += tsz
            thumb_path_rel = f'assets/maps/{thumb_name}'

    doc.close()
    manifest[mid] = {
        'thumb': thumb_path_rel,
        'pages': out_pages,
    }
    p_kb = sum(p['bytes'] for p in out_pages) / 1024
    print(f'{mid:26s} | {len(out_pages)}p | {p_kb:6.1f} KB | {out_pages[0]["w"]}x{out_pages[0]["h"]}')

with open('/tmp/trip_pdfs/converted_manifest.json', 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f'---')
print(f'Total curated full-res pages: {total_pages} (+ 24 thumbnails)')
print(f'Total assets/maps size: {total_bytes / (1024 * 1024):.2f} MB')
