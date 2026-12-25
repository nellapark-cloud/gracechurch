"""데이터 파일을 짧게 쓰기 위한 도우미 (v2 책들).
from h import *
V(1, '제목', '본문 [[단어|theo|풀이]]', ['해설 문단', ...], notes=[...], x=[('장절','본문',True)], key=True, lit='직역', ins=('키','버튼'))
P('nav', '1:1–3', '단락 이름', ['단락 소개'], [V(...), ...], ('메시지 제목', ['문단']))
"""
def V(n, title, text, gloss, notes=None, x=None, key=False, lit=None, ins=None):
    if isinstance(gloss, str):
        gloss = [gloss]
    d = {'n': n, 'title': title, 'text': text, 'gloss': gloss}
    if key: d['key'] = True
    if lit: d['lit'] = lit
    if notes: d['notes'] = notes
    if x: d['xrefs'] = x
    if ins: d['insight'] = ins
    return d

def P(nav, rng, name, intro, verses, msg=None):
    if isinstance(intro, str):
        intro = [intro]
    d = {'nav': nav, 'range': rng, 'name': name, 'intro': intro, 'verses': verses}
    if msg:
        t, ps = msg
        d['message'] = (t, [ps] if isinstance(ps, str) else ps)
    return d
