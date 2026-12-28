#!/usr/bin/env python3
# 성경의 뒷골목 이야기 2권부터 만들기: vol2.txt, vol3.txt … 를 쓰고 python3 build.py
# '#골목이름|문패|색' / '@제목|구절' / 본문 / '?추정' / '+성경 밖 자료' / '=마무리 한 줄'
# 1권(1~100)의 HTML을 틀로 쓰고, 모든 권의 권 이동 줄과 끝맺음을 함께 고칩니다.
import re,os,glob,html
from urllib.parse import quote
H=os.path.dirname(os.path.abspath(__file__));D=os.path.join(H,'../../content/bible-by-book/backstreet-stories')
e=html.escape;B='성경의 뒷골목 이야기 1000선'
fn=lambda v:f'{B}.html' if v==1 else f'{B} {v} ({(v-1)*100+1}-{v*100}).html'
VS=[1]+sorted(int(re.search(r'vol(\d+)',f)[1]) for f in glob.glob(H+'/vol*.txt'))
NAV_CSS='.vols{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:20px}.vols a{padding:7px 17px;border-radius:99px;background:#fff;color:var(--wine);font:400 17px/1.3 var(--sign);text-decoration:none;box-shadow:0 3px 12px rgba(90,50,30,.12)}.vols a[aria-current]{background:var(--wine);color:#fff}.end a{color:var(--wine);font-weight:700}'
def nav(v): return '<nav class="vols" data-gc-keep aria-label="권 고르기">'+''.join(f'<a {"aria-current=page " if x==v else ""}href="{quote(fn(x))}">{(x-1)*100+1}–{x*100}</a>' for x in VS)+'</nav>'
def end(v):
    if v+1 in VS: return f'<div class="end"><b>골목은 계속 이어집니다</b><p><a href="{quote(fn(v+1))}">{v*100+1}번째 이야기로 가기</a></p></div>'
    return f'<div class="end"><b>골목은 계속 이어집니다</b><p>{v*100+1}번째 이야기부터 차례로 문을 열어 갈게요.</p></div>'
def common(s,v):
    s=re.sub(r'<nav class="vols".*?</nav>\n?','',s,flags=re.S)
    s=s.replace('<nav class="street"',nav(v)+'\n<nav class="street"',1)
    s=re.sub(r'<div class="end">.*?</div>',lambda m:end(v),s,count=1,flags=re.S)
    if '.vols{' not in s: s=s.replace('</style>',NAV_CSS+'\n</style>',1)
    return re.sub(r'(마음에 드는 문을 두드려 보세요\.).*?</p>',lambda m:m[1]+f' {len(VS)*100}편이 열려 있습니다.</p>',s,count=1)
p1=os.path.join(D,fn(1));T=common(open(p1,encoding='utf8').read(),1);open(p1,'w',encoding='utf8').write(T)
def body(l): return re.sub(r'“(.+?)”',r'<b>“\1”</b>',e(l,quote=False))
for v in VS[1:]:
    G=[]
    for l in open(f'{H}/vol{v}.txt',encoding='utf8').read().split('\n'):
        if not l: continue
        if l[0]=='#': G.append((l[1:].split('|'),[]))
        elif l[0]=='@': G[-1][1].append((l[1:].split('|'),[]))
        else: G[-1][1][-1][1].append(l)
    assert len(G)==10 and all(len(g[1])==10 for g in G),v
    n=(v-1)*100;doors='';out=''
    for i,((name,short,c),S) in enumerate(G,(v-1)*10+1):
        doors+=f'<a class="door" href="#g{i}" style="--c:{c}"><span class="lintel">{i}</span><span class="hole"><span class="leaf"><i></i></span></span><span class="dn">{short.replace("의 골목","")}</span></a>'
        out+=f'<section class="alley" id="g{i}" style="--c:{c}"><h2><span class="plate">{i}</span>{name}</h2>\n<div class="list">'
        for (t,r),L in S:
            n+=1;x=''
            for l in L:
                k=l[0]
                if k=='?': x+=f'<div class="bx gs"><b class="tg">추정</b><p>{body(l[1:])}</p></div>'
                elif k=='+': x+=f'<div class="bx ex"><b class="tg">성경 밖 자료</b><p>{body(l[1:])}</p></div>'
                elif k=='=': x+=f'<p class="key">{e(l[1:],quote=False)}</p>'
                else: x+=f'<p>{body(l)}</p>'
            nx=f'<a class="nx" href="#s{n+1}">다음 이야기 ›</a>' if n<v*100 else '<a class="nx" href="#street">골목 처음으로 ›</a>'
            out+=f'<details class="st" id="s{n}"><summary><span class="no">{n}</span><span class="tt">{e(t)}</span><span class="rf">{r}</span></summary><div class="in">{x}{nx}</div></details>\n'
        out+='</div></section>\n'
    s=common(T,v)
    s=re.sub(r'(<nav class="street".*?>).*?</nav>',lambda m:m[1]+doors+'</nav>',s,count=1,flags=re.S)
    a=s.index('<section class="alley"');b=s.rindex('</section>')+10;s=s[:a]+out+s[b:]
    s=s.replace(f'<title>{B}',f'<title>{B} {n-99}–{n}',1)
    open(os.path.join(D,fn(v)),'w',encoding='utf8').write(s);print(fn(v),len(s),n)
