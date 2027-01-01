#!/usr/bin/env python3
"""공유 미리보기(OG) 그림 생성: python3 qt-maker/og.py [일차 ...]
준비: mkdir -p /tmp/f && cd /tmp/f && npm i @fontsource/do-hyeon pretendard  (playwright 필요)"""
import glob, os, runpy, sys
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../content/bible-by-book/images/qt-og')
F = 'file:///tmp/f/node_modules/'
os.makedirs(OUT, exist_ok=True)
days = [int(x) for x in sys.argv[1:]] or sorted(int(os.path.basename(f)[:-3]) for f in glob.glob(H + '/days/*.py'))
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630})
    for n in days:
        d = runpy.run_path(f'{H}/days/{n}.py')['DAY']
        h = f'''<meta charset=utf-8><link rel=stylesheet href="{F}@fontsource/do-hyeon/index.css"><link rel=stylesheet href="{F}pretendard/dist/web/static/pretendard.css">
<style>*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:{d['t']};display:grid;grid-template-columns:1fr 440px;gap:20px;align-items:center;padding:0 52px 0 64px;color:#23262f;word-break:keep-all}}
.n{{font:104px/1 'Do Hyeon';color:{d['d']}}}h1{{font:400 82px/1.18 'Do Hyeon';margin:16px 0 30px;white-space:nowrap}}p{{font:600 36px Pretendard;color:{d['d']}}}svg{{width:100%;height:auto;display:block}}</style>
<div><div class=n>{n}일차</div><h1>{d['title']}</h1><p>{d['read']} · {d['psalm']['ref']}</p></div><div>{d['art']}</div>'''
        t = '/tmp/f/og.html'; open(t, 'w', encoding='utf-8').write(h)
        g.goto('file://' + t); g.evaluate('document.fonts.ready'); g.wait_for_timeout(300)
        r = g.evaluate("(()=>{const r=document.createRange();r.selectNodeContents(document.querySelector('h1'));return r.getBoundingClientRect().right})()")
        print(n, '제목 오른쪽 끝', round(r), '(690 이하 권장)')
        g.screenshot(path=f'{OUT}/{n}.png')
