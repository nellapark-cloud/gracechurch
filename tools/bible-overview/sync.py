#!/usr/bin/env python3
"""만든 구약 개괄 강해를 사이트 곳곳에 이어 줍니다 (여러 번 돌려도 같은 결과).

- build-list.js : 자료실 목록 categories 에 책 폴더 추가
- archive.html  : 자료실 '개괄 강해' 안의 '구약 개괄 강해' 묶음에 책 추가 (성경 순서)
- 권별 공부 페이지 : '함께 읽으면 좋은 자료'에 '개괄 강해 · 책이름' 링크 추가

사용법: python3 tools/bible-overview/sync.py
"""
import os, re, sys, unicodedata, importlib.util
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OTDIR = os.path.join(ROOT, 'content', 'bible-by-book', 'old-testament')

# (책 이름, 데이터 키, 장 수)
ORDER = [
    ('창세기', 'genesis', 50), ('출애굽기', 'exodus', 40), ('레위기', 'leviticus', 27), ('민수기', 'numbers', 36),
    ('신명기', 'deuteronomy', 34), ('여호수아', 'joshua', 24), ('사사기', 'judges', 21), ('룻기', 'ruth', 4),
    ('사무엘상', '1samuel', 31), ('사무엘하', '2samuel', 24), ('열왕기상', '1kings', 22), ('열왕기하', '2kings', 25),
    ('역대상', '1chronicles', 29), ('역대하', '2chronicles', 36), ('에스라', 'ezra', 10), ('느헤미야', 'nehemiah', 13),
    ('에스더', 'esther', 10), ('욥기', 'job', 42), ('시편', 'psalms', 150), ('잠언', 'proverbs', 31),
    ('전도서', 'ecclesiastes', 12), ('아가', 'songofsongs', 8), ('이사야', 'isaiah', 66), ('예레미야', 'jeremiah', 52),
    ('예레미야애가', 'lamentations', 5), ('에스겔', 'ezekiel', 48), ('다니엘', 'daniel', 12), ('호세아', 'hosea', 14),
    ('요엘', 'joel', 3), ('아모스', 'amos', 9), ('오바댜', 'obadiah', 1), ('요나', 'jonah', 4),
    ('미가', 'micah', 7), ('나훔', 'nahum', 3), ('하박국', 'habakkuk', 3), ('스바냐', 'zephaniah', 3),
    ('학개', 'haggai', 2), ('스가랴', 'zechariah', 14), ('말라기', 'malachi', 4),
]


def nfc(s):
    return unicodedata.normalize('NFC', s)


def load(key):
    spec = importlib.util.spec_from_file_location('d_' + key, os.path.join(HERE, 'data', key + '.py'))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m.BOOK


def listkey(key):
    return 'ot_' + key + '_chapters'


def done_books():
    out = []
    for name, key, n in ORDER:
        if os.path.exists(os.path.join(HERE, 'data', key + '.py')):
            b = load(key)
            if os.path.exists(os.path.join(OTDIR, b['dir'], 'index.html')):
                out.append((name, key, b))
    return out


def sync_buildlist(books):
    p = os.path.join(ROOT, 'build-list.js')
    s = open(p, encoding='utf-8').read()
    anchor = "  { key: 'judges_detailed'"
    for name, key, b in books:
        k = listkey(key)
        if f"key: '{k}'" in s:
            continue
        line = f"  {{ key: '{k}', dir: 'content/bible-by-book/old-testament/{b['dir']}' }}, // {name} 개괄 강해\n"
        s = s.replace(anchor, line + anchor, 1)
    open(p, 'w', encoding='utf-8').write(s)


def block(name, k, indent='        '):
    return (f'{indent}<details class="doc-group doc-group--nested doc-group--accent">\n'
            f'{indent}  <summary>{name} 개괄 강해<span class="count" id="count-{k}"></span></summary>\n'
            f'{indent}  <ul class="doclist" id="list-{k}"><li class="doclist__empty">불러오는 중...</li></ul>\n'
            f'{indent}</details>\n')


def sync_archive(books):
    p = os.path.join(ROOT, 'archive.html')
    s = open(p, encoding='utf-8').read()
    start = s.index('<details class="doc-group" data-sum id="grp-overview">')
    end = s.index('<details class="doc-group" data-sum id="grp-detailed">')
    grp = s[start:end]
    if 'id="grp-overview-old"' not in grp:
        # 처음 한 번: 기존 신약 묶음을 '신약 개괄 강해' 안으로 넣고, 그 앞에 '구약 개괄 강해' 묶음을 만듦
        head = '<details class="doc-group" data-sum id="grp-overview">\n      <summary>개괄 강해<span class="count"></span></summary>\n'
        assert grp.startswith(head), grp[:200]
        body = grp[len(head):].rstrip()
        assert body.endswith('</details>')
        body = body[:-len('</details>')]  # 바깥 묶음 닫는 태그
        nt = '\n'.join(('  ' + l if l.strip() else l) for l in body.strip('\n').split('\n'))
        grp = (head +
               '      <details class="doc-group doc-group--nested" id="grp-overview-old">\n'
               '        <summary>구약 개괄 강해<span class="count"></span></summary>\n'
               '      </details>\n'
               '      <details class="doc-group doc-group--nested" id="grp-overview-new">\n'
               '        <summary>신약 개괄 강해<span class="count"></span></summary>\n'
               + nt + '\n'
               '      </details>\n'
               '    </details>\n    ')
    # 구약 묶음 다시 채우기 (성경 순서)
    o1 = grp.index('<details class="doc-group doc-group--nested" id="grp-overview-old">')
    o2 = grp.index('      <details class="doc-group doc-group--nested" id="grp-overview-new">')
    old = ('<details class="doc-group doc-group--nested" id="grp-overview-old">\n'
           '        <summary>구약 개괄 강해<span class="count"></span></summary>\n'
           + ''.join(block(name, listkey(key)) for name, key, b in books) +
           '      </details>\n')
    grp = grp[:o1] + old + grp[o2:]
    s = s[:start] + grp + s[end:]
    open(p, 'w', encoding='utf-8').write(s)


def sync_study(books):
    files = {nfc(f): f for f in os.listdir(OTDIR) if f.endswith('.html')}
    for name, key, b in books:
      studies = [x[2] for x in b['study_parts']] if b.get('study_parts') else [b.get('study')]
      for study in studies:
        if not study or nfc(study) not in files:
            print('  권별 공부 페이지 없음:', name, file=sys.stderr)
            continue
        p = os.path.join(OTDIR, files[nfc(study)])
        s = open(p, encoding='utf-8').read()
        href = f'{b["dir"]}/index.html'
        if href in s:
            continue
        link = f'<a href="{href}">개괄 강해 · {name} ›</a>'
        if '<div class="read-more">' in s:
            s = s.replace('<div class="read-more">', '<div class="read-more">' + link, 1)
        else:
            m = re.search(r'<div class="intro-block">\s*<h3>이 책의 사용법</h3>', s)
            if not m:
                print('  링크 넣을 자리 없음, 수동 확인 필요:', name, file=sys.stderr)
                continue
            sty = ('display:inline-flex;align-items:center;padding:9px 14px;border-radius:999px;background:#fff;'
                   'border:1px solid rgba(0,0,0,.14);font-weight:600;font-size:14px;color:inherit;text-decoration:none')
            box = ('<div class="intro-block">\n    <h3>함께 읽으면 좋은 자료</h3>\n'
                   f'    <div class="read-more" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px"><a style="{sty}" href="{href}">개괄 강해 · {name} ›</a></div>\n'
                   '  </div>\n\n  ')
            s = s[:m.start()] + box + s[m.start():]
        open(p, 'w', encoding='utf-8').write(s)


if __name__ == '__main__':
    books = done_books()
    sync_buildlist(books)
    sync_archive(books)
    sync_study(books)
    print('연결한 책:', ', '.join(n for n, k, b in books))
