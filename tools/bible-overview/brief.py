#!/usr/bin/env python3
# 권별 공부 페이지에서 서론 요약 + 장별 '본문 구조와 핵심 내용'만 짧게 뽑기
import re, sys, os, unicodedata
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'content', 'bible-by-book', 'old-testament')
def get(want):
    for f in os.listdir(D):
        if unicodedata.normalize('NFC', f) == want + '.html':
            return open(os.path.join(D, f), encoding='utf-8').read()
for want in sys.argv[1:]:
    t = get(want)
    b = t[t.find('<body'):]
    b = re.sub(r'<script.*?</script>|<style.*?</style>', '', b, flags=re.S)
    x = re.sub(r'<[^>]+>', ' ', b); x = re.sub(r'\s+', ' ', x)
    print('#####', want)
    i = x.find('저자와 기록'); j = x.find('함께 읽으면')
    print(x[i:j][:1500] if i >= 0 else '')
    seen = set()
    for m in re.finditer(r'(\d+)장 · ([^0-9]{2,60}?) [가-힣]{1,3} \d+:\d+(?:-\d+)?(.*?)(?:02 신학적|\Z)', x):
        if m.group(1) in seen: continue
        seen.add(m.group(1))
        body = m.group(3)
        k = body.find('01 본문 구조와 핵심 내용')
        print(f'[{m.group(1)}장] {m.group(2)} ::', body[k+16:k+16+int(sys.argv[0] and 900)].strip())
