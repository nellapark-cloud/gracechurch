#!/usr/bin/env python3
# 권별 공부 페이지에서 장별 '본문 구조와 핵심 내용'을 뽑아 보여 줌 (개괄 강해 작성 참고용)
import re, sys, os, unicodedata
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'content', 'bible-by-book', 'old-testament')
want = sys.argv[1]
for f in os.listdir(D):
    if unicodedata.normalize('NFC', f) == want + '.html':
        t = open(os.path.join(D, f), encoding='utf-8').read()
b = t[t.find('<body'):]
b = re.sub(r'<script.*?</script>|<style.*?</style>', '', b, flags=re.S)
x = re.sub(r'<[^>]+>', ' ', b); x = re.sub(r'\s+', ' ', x)
x = re.sub(r'(\d+장 · )', r'\n\n\1', x)
x = x.replace('02 신학적·목회적 교훈', '\n  [교훈]').replace('03 깊이 생각해볼 문제', '\n  [문제]')
lim = int(sys.argv[2]) if len(sys.argv) > 2 else 99999
print(x[:lim])
