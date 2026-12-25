#!/usr/bin/env python3
"""구약 개괄 강해 페이지 생성기

사용법:  python3 tools/bible-overview/render.py <책 키> [<책 키> ...]
         python3 tools/bible-overview/render.py --all

data/<키>.py 의 BOOK, CH 를 읽어
content/bible-by-book/old-testament/<BOOK['dir']>/ 에
장별 페이지(1.html ...)와 목차(index.html)를 만듭니다.
디자인은 신약 개괄 강해(빌레몬서 1장)와 같습니다.

DATA 형식 (data/obadiah.py 가 예시)
  BOOK = dict(key, name, dir, desc, study(권별 공부 파일 이름), detailed(세부 강해 폴더, 선택))
  CH = [ dict(
      n, title(<br> 가능), sub(목차 카드에 보일 한 줄), theme=(주제 구절, 장절),
      isub(들어가며 부제), intro=[문단],
      peri=[ dict(r='1–9', name, intro, v=[절 카드], msg=(제목, 본문)) ],
      ins={키: (제목, HTML)}  # 선택: '더 깊이' 창
      apply=[나눔 질문] ) ]
  절 카드 = (절 번호, 본문, 해설)  — 해설은 문자열 하나 또는 문단 목록
           번호 앞에 '*'를 붙이면 핵심 절, 네 번째 칸에 ('키', '버튼 문구')를 두면 '더 깊이' 버튼
  본문 강조: [[낱말|분류|풀이]] 또는 [[낱말|분류]] — 분류 theo / heb / person / dark
  해설 안의 **굵게** 는 <b>로 바뀜
"""
import html, importlib.util, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OT = os.path.join(ROOT, 'content', 'bible-by-book', 'old-testament')
SITE = 'https://sejonggrace.com/content/bible-by-book/old-testament/'
STYLES = open(os.path.join(HERE, 'head-styles.html'), encoding='utf-8').read()
SCRIPT = open(os.path.join(HERE, 'script.js'), encoding='utf-8').read()
ATTR = '기독교한국침례회 은혜교회 · 담임목사 박동준'

EXTRA_CSS = """<style id="ot-overview">
.verse-num{width:auto; min-width:30px; padding:0 10px; border-radius:999px; white-space:nowrap;}
.cover .verse-ref{margin-bottom:22px;}
.ch-nav{max-width:880px; margin:0 auto; padding:10px 22px 0;}
.ch-nav .box{background:#fff; border:1px solid var(--cream-2); border-radius:14px; padding:20px 20px 16px;}
.ch-nav h4{margin:0 0 12px; font-size:15px; color:var(--navy);}
.ch-nav .nums{display:flex; flex-wrap:wrap; gap:7px;}
.ch-nav .nums a{min-width:38px; height:38px; padding:0 8px; display:inline-flex; align-items:center; justify-content:center;
  border-radius:10px; border:1px solid #e4ddcd; background:#fdfbf6; color:#2f3a2a; text-decoration:none; font-weight:700; font-size:14px;
  font-family:Pretendard,'Pretendard Variable','Noto Sans KR',sans-serif;}
.ch-nav .nums a:hover{border-color:#a4553a; color:#a4553a;}
.ch-nav .nums a.now{background:#2f3a2a; color:#fff; border-color:#2f3a2a;}
.ch-nav .more{display:flex; flex-wrap:wrap; gap:8px; margin-top:14px;}
.ch-nav .more a{font-size:13px; color:#a4553a; text-decoration:none; border:1px solid rgba(164,85,58,.35); border-radius:999px; padding:6px 13px; font-weight:600;}
.ch-nav .more a:hover{background:#a4553a; color:#fff;}
.ch-step{display:flex; justify-content:space-between; gap:10px; margin-top:14px;}
.ch-step a{flex:1 1 0; text-align:center; font-size:13.5px; text-decoration:none; color:#2f3a2a; background:#efe9dc; border-radius:10px; padding:10px 12px; font-weight:600;}
.ch-step a:hover{background:#2f3a2a; color:#fff;}
.ch-step span{flex:1 1 0;}
</style>"""

INDEX_CSS = """<style>
:root{--cream:#f6f1e6; --cream-2:#efe7d4; --ink:#2b2a26; --sub:#6b6558;}
*{box-sizing:border-box;}
body{margin:0; background:var(--cream); color:var(--ink); font-family:'Noto Sans KR',sans-serif; line-height:1.8;}
.cover{background:radial-gradient(80% 120% at 50% -20%, rgba(255,255,255,.55), transparent 60%), linear-gradient(180deg, #f1ebdf 0%, #ebe4d5 100%);
  color:#2f3a2a; padding:76px 24px 56px; text-align:center; position:relative; overflow:hidden; border-bottom:1px solid rgba(74,90,63,.22);}
.cover h1{font-family:Pretendard,'Pretendard Variable','Noto Sans KR',sans-serif; font-size:clamp(30px,6vw,48px); font-weight:800; margin:0 0 12px; letter-spacing:-.01em; line-height:1.3;}
.cover p.desc{font-family:Pretendard,'Noto Sans KR',sans-serif; font-size:14.5px; color:#5c6455; max-width:560px; margin:0 auto;}
.cover .attribution{margin-top:24px; font-size:12px; color:#8a8b7c; letter-spacing:.12em;}
.wrap{max-width:760px; margin:0 auto; padding:44px 22px 30px;}
.chapter-grid{display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:14px;}
.chapter-card{display:flex; align-items:center; gap:14px; background:#fff; border:1px solid #e4ddcd; border-left:4px solid #4a5a3f;
  border-radius:10px; padding:18px; text-decoration:none; color:var(--ink); transition:transform .15s ease, box-shadow .15s ease;}
.chapter-card:hover{transform:translateY(-2px); box-shadow:0 8px 22px rgba(47,58,42,.12); border-left-color:#a4553a;}
.chapter-num{font-family:Pretendard,'Pretendard Variable','Noto Sans KR',sans-serif; font-weight:900; font-size:21px; color:#a4553a;
  background:#efe9dc; min-width:44px; height:44px; padding:0 6px; border-radius:999px; display:flex; align-items:center; justify-content:center; flex:0 0 auto;}
.chapter-info{display:flex; flex-direction:column;}
.chapter-info .title{font-weight:700; font-size:15px; color:#2f3a2a; margin-bottom:2px;}
.chapter-info .sub{font-size:12.5px; color:var(--sub); line-height:1.55;}
.more{display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-top:30px;}
.more a{font-size:13px; color:#a4553a; text-decoration:none; border:1px solid rgba(164,85,58,.35); border-radius:999px; padding:7px 14px; font-weight:600;}
.more a:hover{background:#a4553a; color:#fff;}
footer{text-align:center; padding:30px 20px 50px; color:var(--sub); font-size:12.5px;}
footer .fline{margin-bottom:4px;}
@media(max-width:600px){.cover{padding:52px 18px 40px;} .wrap{padding:34px 16px 24px;}}
</style>"""

FONTS = """<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css">"""

CAT = {'theo': 'hl-theo', 'heb': 'hl-greek', 'greek': 'hl-greek', 'person': 'hl-person', 'dark': 'hl-dark'}


def esc(s):
    return html.escape(s, quote=True)


def marks(text):
    def rep(m):
        parts = m.group(1).split('|')
        word, cat = parts[0], (parts[1] if len(parts) > 1 else 'theo')
        tip = '|'.join(parts[2:]) if len(parts) > 2 else ''
        cls = CAT.get(cat, 'hl-theo')
        t = f' data-tip="{esc(tip)}"' if tip else ''
        return f'<mark class="{cls}"{t}>{word}</mark>'
    return re.sub(r'\[\[(.+?)\]\]', rep, text)


def rich(s):
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)


def paras(x):
    if isinstance(x, str):
        x = [x]
    return ''.join(f'<p>{rich(p)}</p>' for p in x)


def check(text, where):
    if '세례' in text:
        print(f'  ⚠ {where}: "세례" 표기가 있습니다', file=sys.stderr)


def load(key):
    path = os.path.join(HERE, 'data', key + '.py')
    spec = importlib.util.spec_from_file_location('d_' + key, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m.BOOK, m.CH


def quote_url(name):
    from urllib.parse import quote
    return quote(name)


def head(title, ogt, ogd, url):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{esc(title)}</title>
<meta name="description" content="{esc(ogd)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="은혜교회 — 말씀 코이노니아">
<meta property="og:title" content="{esc(ogt)}">
<meta property="og:description" content="{esc(ogd)}">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(ogt)}">
<meta name="twitter:description" content="{esc(ogd)}">
{FONTS}
"""


def links_more(book, prefix, n=None):
    out = [f'<a href="{prefix}index.html">{esc(book["name"])} 개괄 강해 목차</a>' if prefix is not None else '']
    if book.get('study_parts'):
        for a, b, f, label in book['study_parts']:
            if n is None or a <= n <= b:
                out.append(f'<a href="../{quote_url(f)}">권별 공부 · {esc(label)}</a>')
    elif book.get('study'):
        out.append(f'<a href="../{quote_url(book["study"])}">권별 공부 · {esc(book["name"])}</a>')
    if book.get('detailed'):
        out.append(f'<a href="../{book["detailed"]}/1%EC%9E%A5.html">세부 강해 · {esc(book["name"])}</a>')
    return ''.join(o for o in out if o)


def render_chapter(book, ch, total):
    name, n = book['name'], ch['n']
    plain_title = re.sub(r'<br\s*/?>', ' ', ch['title'])
    url = SITE + book['dir'] + f'/{n}.html'
    unit = book.get('unit', '장')
    label = f'{name} {n}{unit}'
    out = [head(f'{name} 강해 | {n}{unit} — {plain_title}', f'말씀 코이노니아 — {label}', f'{plain_title} · 기독교한국침례회 은혜교회', url)]
    out.append(STYLES + '\n' + EXTRA_CSS + '\n</head>\n<body>\n')
    tv, tref = ch['theme']
    out.append(f"""
<div class="cover">
  <h1>{ch['title']}</h1>
  <div class="verse-ref">{label} 개괄 강해</div>
  <div class="theme-verse">
    "{tv}" — {tref}
  </div>
  <div class="attribution">{ATTR}</div>
</div>
""")
    nav = [f'<a href="#intro">{n}{unit} 들어가며</a>', '<a href="#legend">하이라이트 안내</a>']
    for i, p in enumerate(ch['peri'], 1):
        nav.append(f'<a href="#p{i}">{esc(p["r"])} {esc(p["name"])}</a>')
    nav.append('<a href="#apply">나눔</a>')
    out.append('<div class="stickynav">\n  ' + '\n  '.join(nav) + '\n</div>\n')
    out.append(f"""
<div class="wrap" id="intro">
  <h2 class="title">{n}{unit} 들어가며</h2>
  <div class="sub">{ch.get('isub', '')}</div>
  <div class="prose">{paras(ch['intro'])}</div>
</div>

<div class="wrap" id="legend" style="padding-top:0;">
  <div class="legend-box">
    <div class="lt">본문 안의 색상 하이라이트 — 버튼을 누르면 해당 범주만 강조되고, 나머지는 흐려집니다. 단어를 탭하면(데스크톱은 마우스를 올리면) 간단한 뜻이 화면 안에 뜹니다.</div>
    <div class="legend-row">
      <button class="legend-btn" data-cat="theo"><span class="legend-dot" style="background:var(--hl-theo)"></span>신학 핵심 개념</button>
      <button class="legend-btn" data-cat="greek"><span class="legend-dot" style="background:var(--hl-greek)"></span>히브리어 원어</button>
      <button class="legend-btn" data-cat="person"><span class="legend-dot" style="background:var(--hl-person)"></span>하나님 · 인물 · 지명</button>
      <button class="legend-btn" data-cat="dark"><span class="legend-dot" style="background:var(--hl-dark)"></span>죄 · 심판 · 대조</button>
      <button class="legend-reset" id="resetFilter">전체 보기로 초기화</button>
    </div>
  </div>
</div>
""")
    for i, p in enumerate(ch['peri'], 1):
        cards = []
        for v in p['v']:
            num, text, gloss = v[0], v[1], v[2]
            key = num.startswith('*')
            num = num.lstrip('*')
            ins = ''
            if len(v) > 3 and v[3]:
                ins = f'\n    <button class="insight-btn" data-insight="{v[3][0]}">💡 더 깊이 — {esc(v[3][1])}</button>'
            ref = num if ':' in num else f'{n}:{num}' if unit == '장' else num
            cards.append(f"""
  <div class="verse-card{' key' if key else ''}">
    <div class="verse-head"><span class="verse-num">{ref}</span></div>
    <div class="verse-text">{marks(text)}</div>
    <div class="verse-gloss">{paras(gloss)}</div>{ins}
  </div>""")
        mt, mb = p['msg']
        out.append(f"""
<div class="wrap pericope" id="p{i}">
  <div class="pericope-head"><span class="range">{esc(p['r'])}</span><span class="name">{esc(p['name'])}</span></div>
  <p class="pericope-intro">{rich(p.get('intro', ''))}</p>
{''.join(cards)}

  <div class="message-box">
    <h4>{esc(mt)}</h4>
    {paras(mb)}
  </div>
</div>
""")
    qs = ''.join(f'<p>{k}. {rich(q)}</p>' for k, q in enumerate(ch['apply'], 1))
    out.append(f"""
<div class="wrap" id="apply">
  <div class="message-box">
    <h4>{label}을 마치며 — 이번 주 나눔</h4>
    {qs}
  </div>
</div>
""")
    nums = ''.join(f'<a href="{k}.html"{" class=\"now\" aria-current=\"page\"" if k == n else ""}>{k}</a>' for k in range(1, total + 1))
    prev = f'<a href="{n-1}.html">← {n-1}{unit}</a>' if n > 1 else '<span></span>'
    nxt = f'<a href="{n+1}.html">{n+1}{unit} →</a>' if n < total else '<span></span>'
    step = f'<div class="ch-step">{prev}{nxt}</div>' if total > 1 else ''
    out.append(f"""
<div class="ch-nav">
  <div class="box">
    <h4>{esc(name)} 다른 {unit} 읽기</h4>
    <div class="nums">{nums}</div>
    {step}
    <div class="more">{links_more(book, '', n)}</div>
  </div>
</div>

<footer>
  <div class="fline">{label} 개괄 강해 · 색상 하이라이트 / 원어 풀이 / 단락별 메시지 포함</div>
  <div class="fline">{ATTR}</div>
</footer>

<div class="tip-bubble" id="tipBubble"></div>

<div class="modal-overlay" id="modalOverlay">
  <div class="modal-box">
    <div class="mtag" id="modalTag">더 깊이</div>
    <h3 id="modalTitle"></h3>
    <div class="mbody" id="modalBody"></div>
    <button class="modal-close" id="modalClose">닫기</button>
  </div>
</div>
""")
    ins = {k: {'title': t, 'body': b} for k, (t, b) in ch.get('ins', {}).items()}
    out.append('<script>\nconst INSIGHTS = ' + json.dumps(ins, ensure_ascii=False, indent=1) + ';\n\n' + SCRIPT + '\n</script>\n\n</body>\n</html>\n')
    page = ''.join(out)
    check(page, f'{name} {n}{unit}')
    used = set(re.findall(r'data-insight="([^"]+)"', page))
    missing = used - set(ins)
    if missing:
        raise SystemExit(f'{name} {n}: 더 깊이 내용 없음 {missing}')
    return page


def render_index(book, chs):
    name = book['name']
    unit = book.get('unit', '장')
    url = SITE + book['dir'] + '/index.html'
    out = [head(f'{name} 개괄 강해 | 은혜교회', f'말씀 코이노니아 — {name} 개괄 강해', book['desc'] + ' · 기독교한국침례회 은혜교회', url)]
    out.append(INDEX_CSS + '\n</head>\n<body>\n')
    out.append(f"""
<div class="cover">
  <h1>{esc(name)} 개괄 강해</h1>
  <p class="desc">{esc(book['desc'])}</p>
  <div class="attribution">{ATTR}</div>
</div>

<div class="wrap">
  <div class="chapter-grid">""")
    for ch in chs:
        out.append(f"""
    <a class="chapter-card" href="{ch['n']}.html">
      <span class="chapter-num">{ch['n']}</span>
      <span class="chapter-info">
        <span class="title">{ch['n']}{unit}</span>
        <span class="sub">{esc(ch['sub'])}</span>
      </span>
    </a>""")
    out.append(f"""
  </div>
  <div class="more">{links_more(book, None)}</div>
</div>

<footer>
  <div class="fline">{esc(name)} 개괄 강해 · 장마다 단락별 해설과 메시지, 나눔 질문</div>
  <div class="fline">{ATTR}</div>
</footer>

</body>
</html>
""")
    return ''.join(out)


def build(key):
    book, chs = load(key)
    d = os.path.join(OT, book['dir'])
    os.makedirs(d, exist_ok=True)
    total = book.get('total', len(chs))
    for i, ch in enumerate(chs, 1):
        assert ch['n'] == i, f'{key}: {i}번째 장 번호가 {ch["n"]}'
    assert len(chs) == total, f'{key}: {len(chs)}/{total}장'
    for ch in chs:
        open(os.path.join(d, f"{ch['n']}.html"), 'w', encoding='utf-8').write(render_chapter(book, ch, total))
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(render_index(book, chs))
    print(f'{book["name"]}: {len(chs)}{book.get("unit", "장")} → {os.path.relpath(d, ROOT)}')


if __name__ == '__main__':
    keys = sys.argv[1:]
    if keys == ['--all']:
        keys = sorted(f[:-3] for f in os.listdir(os.path.join(HERE, 'data')) if f.endswith('.py'))
    for k in keys:
        build(k)
