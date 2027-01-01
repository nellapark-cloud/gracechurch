#!/usr/bin/env python3
"""2027년 새 통독 페이지 생성기.  사용: python3 qt-maker/make.py  (days/*.py 를 모두 만듦)
days/N.py 의 DAY 내용만 고치면 content/bible-by-book/qt/N.html 이 다시 만들어집니다."""
import glob, os, runpy
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../content/bible-by-book/qt')
W = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
CSS = open(os.path.join(H, 'style.css'), encoding='utf-8').read()
JS = open(os.path.join(H, 'page.js'), encoding='utf-8').read()
MARK = ['가', '나', '다', '라']

def page(n, d):
    opts = ''.join(f'<button type="button" data-ok="{int(i==d["quiz"]["a"])}"><i>{MARK[i]}</i>{o}</button>' for i, o in enumerate(d['quiz']['o']))
    finds = ''.join(f'<label><input type="checkbox"><span>{t}<small>{r}</small></span></label>' for t, r in d['find'])
    story = ''.join(f'<li><b>{c}</b><span>{t}</span></li>' for c, t in d['story'])
    cards = ''.join(f'<details><summary>{q}</summary><div>{a}</div></details>' for q, a in d['cards'])
    ask = ''.join(f'<li>{q}</li>' for q in d['ask'])
    prev = f'<a href="{n-1}.html">← {n-1}일차</a>' if n > 1 else '<span></span>'
    nxt = f'<a href="{n+1}.html">{n+1}일차 →</a>' if n < 365 else '<span></span>'
    p = d['psalm']
    return f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{n}일차 · {d['read']}, {p['ref']}</title>
<meta name="description" content="{d['desc']}">
<meta property="og:title" content="{n}일차 · {d['read']}, {p['ref']}">
<meta property="og:description" content="{d['desc']}">
<meta property="og:image" content="https://sejonggrace.com/content/bible-by-book/images/qt-og/{n}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Gowun+Dodum&display=swap">
<style>
:root{{--c:{d['c']};--d:{d['d']};--t:{d['t']};--y:{d['y']};}}
{CSS}</style>
</head>
<body data-day="{n}">
<nav class="nav"><a href="#video">영상</a><a href="#quiz">퀴즈</a><a href="#find">찾아 읽기</a><a href="#story">줄거리</a><a href="#psalm">시편</a><a href="#step">오늘 한 걸음</a></nav>

<header class="top"><div class="in">
  <div><p class="day"><b>{n}</b>일차<span>{d['read']} · {p['ref']}</span></p>
  <h1>{d['title']}</h1><p class="lead">{d['lead']}</p></div>
  <div class="art">{d['art']}</div>
</div></header>

<main>
<section id="video" class="vid"><div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/{d['yt']}?rel=0" title="{n}일차 통독 영상" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
<p>공동체성경읽기(PRS) 365일 읽기 플랜 · 개역개정</p></section>

<section id="quiz" class="quiz"><h2>읽기 전에, 맞혀 보세요</h2>
<p class="q">{d['quiz']['q']}</p><div class="opts">{opts}</div>
<div class="ans" hidden><b></b><p>{d['quiz']['e']}</p></div></section>

<section id="find"><h2>읽으면서 찾아보세요</h2><p class="sub">찾으면 눌러서 표시해 두세요.</p>
<div class="finds">{finds}</div><p class="done" hidden>모두 찾으셨네요! 오늘 본문을 아주 꼼꼼히 읽으셨습니다.</p></section>

<section id="scene" class="scene"><figure><img src="{W}{d['img'][0]}?width=1100" alt="{d['img'][1]}" loading="lazy"><figcaption>{d['img'][1]}</figcaption></figure>
<div><h2>{d['scene'][0]}</h2>{d['scene'][1]}</div></section>

<section id="play" class="play"><h2>{d['play'][0]}</h2>{d['play'][1]}</section>

<section id="story"><h2>줄거리 한눈에</h2><ol class="story">{story}</ol></section>

<section id="cards"><h2>알고 읽으면 달라지는 이야기</h2><div class="cards">{cards}</div></section>

<section id="psalm" class="psalm"><h2>{p['ref']}, {p['title']}</h2>{p['body']}</section>

<section id="jesus" class="jesus"><h2>예수님께로 이어지는 길</h2>{d['jesus']}</section>

<section id="step" class="step"><h2>오늘 한 걸음</h2><p class="do">{d['do']}</p>
<h3>함께 나눠요</h3><ul>{ask}</ul><h3>한 줄 기도</h3><p class="pray">{d['pray']}</p></section>

<div class="pn">{prev}{nxt}</div>
</main>
<footer>기독교한국침례회 은혜교회</footer>
<script>
{JS}</script>
</body>
</html>
'''

if __name__ == '__main__':
    for f in sorted(glob.glob(os.path.join(H, 'days/*.py'))):
        n = int(os.path.basename(f)[:-3])
        open(os.path.join(OUT, f'{n}.html'), 'w', encoding='utf-8').write(page(n, runpy.run_path(f)['DAY'])); print(n)
