"""python3 mkbook.py <키> : data/<키>/book.json 을 만든다 (v2)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(HERE))
from books import BOOKS
key = sys.argv[1]
b = [x for x in BOOKS if x[0] == key][0]
k, name, en, last, t, study = b
tdir = 'old-testament' if t == 'ot' else 'new-testament'
out = f'content/bible-by-book/{tdir}/{k}-detailed'
d = dict(name=name, en=en, last=last, orig='히브리어' if t == 'ot' else '헬라어', out_dir=out,
         base=f'https://sejonggrace.com/{out}/',
         og='https://sejonggrace.com/content/bible-by-book/new-testament/romans-chapters/og-romans-1200.jpg',
         overview_href=f'../{study}', overview_label=f'{name} 권별 공부', v2=True)
links = []
od = os.path.join(R, 'content/bible-by-book', tdir, f'{k}-chapters')
if os.path.isdir(od):
    first = 'index.html' if os.path.exists(os.path.join(od, 'index.html')) else '1.html'
    links.append((f'../{k}-chapters/{first}', f'{name} 개괄 강해'))
d['links'] = links
os.makedirs(os.path.join(HERE, 'data', k), exist_ok=True)
json.dump(d, open(os.path.join(HERE, 'data', k, 'book.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print(json.dumps(d, ensure_ascii=False))
