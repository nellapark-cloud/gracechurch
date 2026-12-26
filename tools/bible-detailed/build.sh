#!/bin/bash
# 사용법: tools/bible-detailed/build.sh <키> [장...]  — 만들기만 하고 커밋은 따로 (main에 푸시하지 않음)
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; R="$(cd "$HERE/../.." && pwd)"
BOOK=$1; shift
OUT_DIR=$(python3 -c "import json;print(json.load(open('$HERE/data/$BOOK/book.json',encoding='utf-8'))['out_dir'])")
UNIT=$(python3 -c "import json;print(json.load(open('$HERE/data/$BOOK/book.json',encoding='utf-8')).get('unit','장'))")
mkdir -p "$R/$OUT_DIR"
CHS="$@"; [ -z "$CHS" ] && CHS=$(ls "$HERE/data/$BOOK" | sed -n 's/^ch\([0-9]*\)\.py$/\1/p' | sort -n)
for N in $CHS; do
  SRC="$HERE/data/$BOOK/ch$N.py"
  if grep -q "세례" "$SRC"; then echo "⚠ $BOOK $N: '세례' 표기"; grep -n -o ".\{15\}세례.\{15\}" "$SRC"; fi
  python3 "$HERE/render.py" "$SRC" "$R/$OUT_DIR/${N}${UNIT}.html"
done
