"""세부 강해 목록·연결 맞추기 (여러 번 돌려도 같은 결과).
python3 tools/bible-detailed/sync.py

1) build-list.js — 세부 강해 폴더마다 목록 항목
2) archive.html — '세부 강해' 묶음을 구약/신약으로 나누어 성경 순서로 다시 채움
3) 권별 공부 페이지 read-more — '세부 강해 · 책' 단추
4) 개괄 강해 목차(index.html) .more — '세부 강해 · 책' 단추 (구약 개괄 강해 데이터에도 detailed 기록)
"""
import os, re, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from books import BOOKS

# 성경 순서 66권 (세부 강해 v2 목록에 없는 기존 책 포함)
ORDER = ['genesis','exodus','leviticus','numbers','deuteronomy','joshua','judges','ruth','1samuel','2samuel','1kings','2kings',
         '1chronicles','2chronicles','ezra','nehemiah','esther','job','psalms','proverbs','ecclesiastes','songofsongs','isaiah',
         'jeremiah','lamentations','ezekiel','daniel','hosea','joel','amos','obadiah','jonah','micah','nahum','habakkuk',
         'zephaniah','haggai','zechariah','malachi',
         'matthew','mark','luke','john','acts','romans','1corinthians','2corinthians','galatians','ephesians','philippians',
         'colossians','1thessalonians','2thessalonians','1timothy','2timothy','titus','philemon','hebrews','james','1peter',
         '2peter','1john','2john','3john','jude','revelation']
INFO = {b[0]: dict(name=b[1], t=b[4], study=b[5]) for b in BOOKS}
INFO['judges'] = dict(name='사사기', t='ot', study='사사기.html')
INFO['haggai'] = dict(name='학개', t='ot', study='학개.html')
INFO['romans'] = dict(name='로마서', t='nt', study='로마서.html')
INFO['ephesians'] = dict(name='에베소서', t='nt', study='에베소서.html')
INFO['philippians'] = dict(name='빌립보서', t='nt', study='빌립보서.html')
INFO['revelation'] = dict(name='요한계시록', t='nt', study='요한계시록.html')
FIRST = '1%EC%9E%A5.html'  # 1장.html


def first(k):
    return '1%ED%8E%B8.html' if k == 'psalms' else FIRST  # 시편은 1편.html


def tdir(k):
    return 'old-testament' if INFO[k]['t'] == 'ot' else 'new-testament'


def listkey(k):
    m = re.match(r'^(\d)(.*)$', k)
    return (m.group(2) + m.group(1) if m else k) + '_detailed'


def present():
    out = []
    for k in ORDER:
        d = os.path.join(R, 'content/bible-by-book', tdir(k), f'{k}-detailed')
        if os.path.isdir(d) and any(f.endswith('.html') for f in os.listdir(d)):
            out.append(k)
    return out


def find(folder, name):
    for f in os.listdir(folder):
        if unicodedata.normalize('NFC', f) == unicodedata.normalize('NFC', name):
            return os.path.join(folder, f)
    return None


def sync_buildlist(ks):
    p = os.path.join(R, 'build-list.js')
    s = open(p, encoding='utf-8').read()
    anchor = "  { key: 'bible_by_person'"
    for k in ks:
        lk = listkey(k)
        if f"key: '{lk}'" in s:
            continue
        line = f"  {{ key: '{lk}', dir: 'content/bible-by-book/{tdir(k)}/{k}-detailed' }}, // {INFO[k]['name']} 세부 강해\n"
        s = s.replace(anchor, line + anchor, 1)
    open(p, 'w', encoding='utf-8').write(s)


def block(k, ind):
    lk = listkey(k)
    return (f'{ind}<details class="doc-group doc-group--nested doc-group--accent">\n'
            f'{ind}  <summary>{INFO[k]["name"]} 세부 강해<span class="count" id="count-{lk}"></span></summary>\n'
            f'{ind}  <ul class="doclist" id="list-{lk}"><li class="doclist__empty">불러오는 중...</li></ul>\n'
            f'{ind}</details>\n')


def sync_archive(ks):
    p = os.path.join(R, 'archive.html')
    s = open(p, encoding='utf-8').read()
    head = '<details class="doc-group" data-sum id="grp-detailed">'
    start = s.index(head)
    end = s.index('<details class="doc-group">\n      <summary>인물별 성경공부', start)
    ot = [k for k in ks if INFO[k]['t'] == 'ot']
    nt = [k for k in ks if INFO[k]['t'] == 'nt']
    g = (head + '\n      <summary>세부 강해<span class="count"></span></summary>\n'
         '      <details class="doc-group doc-group--nested" id="grp-detailed-old">\n'
         '        <summary>구약 세부 강해<span class="count"></span></summary>\n'
         + ''.join(block(k, '        ') for k in ot) +
         '      </details>\n'
         '      <details class="doc-group doc-group--nested" id="grp-detailed-new">\n'
         '        <summary>신약 세부 강해<span class="count"></span></summary>\n'
         + ''.join(block(k, '        ') for k in nt) +
         '      </details>\n'
         '    </details>\n    ')
    s = s[:start] + g + s[end:]
    open(p, 'w', encoding='utf-8').write(s)


def add_link(s, href, label, cls):
    """<div class="{cls}" ...> 안 맨 끝에 단추 하나 추가 (첫 단추의 모양을 그대로 따름)."""
    m = re.search(r'<div class="' + cls + r'"[^>]*>(.*?)</div>', s, re.S)
    if not m or '-detailed/' in m.group(1):
        return s, False
    a = re.search(r'<a([^>]*?)href="[^"]*"([^>]*)>', m.group(1))
    attrs = (a.group(1) + a.group(2)).strip() if a else ''
    attrs = (' ' + attrs) if attrs else ''
    new = f'<a{attrs} href="{href}">{label}</a>'
    i = m.end(1)
    return s[:i] + new + s[i:], True


def sync_links(ks):
    n = 0
    for k in ks:
        name, folder = INFO[k]['name'], os.path.join(R, 'content/bible-by-book', tdir(k))
        studies = [INFO[k]['study']]
        if k == 'genesis':
            studies = ['창세기 1부(원역사).html', '창세기 2부(아브라함).html', '창세기 3부(이삭과 야곱).html', '창세기 4부(요셉).html']
        for st in studies:
            p = find(folder, st)
            if not p:
                continue
            s = open(p, encoding='utf-8').read()
            s, ch = add_link(s, f'{k}-detailed/{first(k)}', f'세부 강해 · {name} ›', 'read-more')
            if ch:
                open(p, 'w', encoding='utf-8').write(s); n += 1
        idx = os.path.join(folder, f'{k}-chapters', 'index.html')
        if os.path.exists(idx):
            s = open(idx, encoding='utf-8').read()
            s, ch = add_link(s, f'../{k}-detailed/{first(k)}', f'세부 강해 · {name}', 'more')
            if ch:
                open(idx, 'w', encoding='utf-8').write(s); n += 1
        od = os.path.join(R, 'tools/bible-overview/data', f'{k}.py')
        if INFO[k]['t'] == 'ot' and os.path.exists(od):
            s = open(od, encoding='utf-8').read()
            if 'detailed=' not in s.split('CH = [')[0]:
                s = s.replace("BOOK = dict(\n", f"BOOK = dict(\n    detailed='{k}-detailed',\n", 1)
                open(od, 'w', encoding='utf-8').write(s)
    return n


if __name__ == '__main__':
    ks = present()
    sync_buildlist(ks)
    sync_archive(ks)
    n = sync_links(ks)
    print(f'세부 강해 {len(ks)}권:', ' '.join(INFO[k]['name'] for k in ks), f'/ 연결 단추 {n}개 추가')
