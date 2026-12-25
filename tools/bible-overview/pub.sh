#!/bin/bash
# 사용법: tools/bible-overview/pub.sh <키> [<키> ...]  — 생성 → 점검 → 사이트 연결 → 커밋 → 브랜치 푸시
set -e
R="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$R"
python3 tools/bible-overview/render.py "$@"
python3 - "$@" <<'PY'
import sys, os, re, importlib.util, html.parser
R=os.getcwd()
for k in sys.argv[1:]:
    spec=importlib.util.spec_from_file_location('d',f'tools/bible-overview/data/{k}.py'); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    d=f"content/bible-by-book/old-testament/{m.BOOK['dir']}"
    for f in os.listdir(d):
        t=open(os.path.join(d,f),encoding='utf-8').read()
        o=len(re.findall(r'<div\b',t)); c=len(re.findall(r'</div>',t))
        assert o==c, (f,o,c)
        assert t.count('<mark')==t.count('</mark>'), f
        assert '[[' not in t and '**' not in t, f
        if '세례' in t: print('⚠ 세례:', f)
print('점검 통과')
PY
python3 tools/bible-overview/sync.py
git add -A tools/bible-overview content/bible-by-book/old-testament archive.html build-list.js
git commit -q -m "구약 개괄 강해: $*

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin HEAD 2>&1 | grep -v "^remote:" || true
git log --oneline -1
