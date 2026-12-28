#!/usr/bin/env python3
# 인물 100 · 지명 100 페이지 만들기: python3 build.py
# people.txt / places.txt 를 고치고 다시 돌리면 두 페이지가 함께 바뀝니다.
import re,json,html,hashlib,math,os
from urllib.parse import quote
H=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(H,'../../content/bible-by-book/people-places')
os.makedirs(OUT,exist_ok=True)
SF='성경에서 꼭 알아야 할 인물과 지명, 함께 읽기.html';PF='성경에서 꼭 알아야 할 인물 100.html';LF='성경에서 꼭 알아야 할 지명 100.html'
e=html.escape
def load(p):
    r=[];g=[]
    for l in open(os.path.join(H,p),encoding='utf8').read().split('\n'):
        if not l: continue
        if l[0]=='#': g.append(l[1:].split('|')[1])
        elif l[0]=='@': r.append(dict(f=l[1:].split('|'),g=len(g),t=[],x='',L=[]))
        elif l[0]=='^': r[-1]['x']=l[1:]
        elif l[0]=='>': r[-1]['L'].append(l[1:].split(':',1))
        else: r[-1]['t'].append(l)
    return g,r
PG,P=load('people.txt');LG,Q=load('places.txt')
for p in P:
    f=p['f'];p.update(id=f[0],name=f[1],role=f[2],era=f[3],img=f[4],cap=f[5],ref=f[6])
for q in Q:
    f=q['f'];lat,lon=map(float,f[3].split(','));q.update(id=f[0],name=f[1],now=f[2],lat=lat,lon=lon,sure=f[4],img=f[5],cap=f[6],ref=f[7],B=[])
P.sort(key=lambda p:p['g']);[p.update(n=i+1) for i,p in enumerate(P)];[q.update(n=i+1) for i,q in enumerate(Q)]
qi={q['id']:q for q in Q};pi={p['id']:p for p in P}
for p in P:
    for a,s in p['L']: qi[a]['B'].append((p,s))
EV={'noah':('British_Museum_Flood_Tablet.jpg','홍수 이야기가 적힌 길가메시 서사시 토판'),'joseph':('Exterior_view_of_tombs_of_Khety_and_Barquet_III.JPG','벽화가 남은 베니하산 무덤들'),'jacob':('Merneptah_Steli_(cropped).jpg','‘이스라엘’이 새겨진 메르넵타 비석'),'balaam':("Deir_'Alla_Inscription.png",'발람의 이름이 나온 데이르 알라 벽 글씨'),'david':('JRSLM_300116_Tel_Dan_Stele_01.jpg','‘다윗의 집’이 새겨진 텔 단 비석'),'ahab':('Karkar.jpg','아합의 이름이 나온 쿠르크 비문'),'hezekiah':('Siloam_Inscription_2.jpg','히스기야 터널에서 나온 실로암 비문'),'sennacherib':('Lachish_inscription.jpeg','니느웨 궁의 라기스 함락 부조'),'jeremiah':('Steen_met_inscriptie_in_het_Lahish_schrift,_Bestanddeelnr_255-6141.jpg','라기스에서 나온 편지 토기 조각'),'nebuchadnezzar':('Jehoiachin_Ration_Tablet.JPG','유다 왕 여호야긴의 배급이 적힌 토판'),'daniel':('Cylinder_of_Nabonidus_from_the_temple_of_Shamash_at_Larsa,_Mesopotamia..JPG','벨사살의 아버지 나보니두스의 원통 비문'),'cyrus':('Cyrus_Cylinder_front.jpg','고레스의 원통 비문'),'ezekiel':('Al-Yahudu_Tablets3_(cropped).jpg','포로 마을 알 야후두에서 나온 토판'),'herod':('Herodium_from_above_2.jpg','하늘에서 본 헤로디온'),'pilate':('Pontius_Pilate_Inscription.JPG','가이사랴에서 나온 빌라도 비문'),'stephen':('8V2A3067_(47715698331).jpg','예루살렘 헬라어 회당의 테오도토스 비문'),'paul':('Delphes_Gallion.jpg','갈리오 총독의 이름이 나온 델포이 비문'),'peter':('JesusBoat.jpg','갈릴리에서 나온 1세기 고깃배'),'priscilla':('Temple_of_Apollo_in_Corinth.jpg','두 사람이 바울을 만난 고린도의 유적')}
def url(n,w):
    n=n.replace(' ','_');m=hashlib.md5(n.encode()).hexdigest();u=quote(n,safe="()!,'")
    u=u.replace("'",'%27')
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{m[0]}/{m[:2]}/{u}/{w}px-{u}'
def img(n,w,alt):
    if not n: return ''
    fb='https://commons.wikimedia.org/wiki/Special:FilePath/'+quote(n)
    return f'<img src="{url(n,w)}" data-fb="{fb}" alt="{e(alt)}" loading="lazy" onerror="gcImg(this)">'
def fig(n,cap,c=''):
    if not n: return ''
    return f'<figure class="{c}">{img(n,960,cap)}<figcaption>{e(cap)} <a href="https://commons.wikimedia.org/wiki/File:{quote(n)}" target="_blank" rel="noopener">사진 정보</a></figcaption></figure>'
def josa(w,a,b):
    c=ord(w[-1])-0xAC00
    return w+(a if 0<=c<11172 and c%28 else b)
bare=lambda s:re.sub(r'\s*\(.*?\)','',s)
COL=['#B5512F','#C07A1C','#7E7A1E','#3C7F4E','#157A78','#2B6CB0','#4F56B3','#8A4B9E','#B8436A','#8E2F47']
# ---------- 지도
geo=json.load(open(os.path.join(H,'geo.json')))
def proj(b,W):
    k=math.cos(math.radians((b[1]+b[3])/2));s=W/((b[2]-b[0])*k)
    return (lambda lo,la:((lo-b[0])*k*s,(b[3]-la)*s)),(b[3]-b[1])*s
GAL=[(35.53,32.87),(35.58,32.89),(35.63,32.89),(35.65,32.83),(35.64,32.76),(35.60,32.71),(35.57,32.71),(35.54,32.78),(35.52,32.83)]
DEAD=[(35.47,31.75),(35.55,31.77),(35.58,31.6),(35.57,31.4),(35.53,31.32),(35.52,31.25),(35.47,31.24),(35.40,31.2),(35.39,31.07),(35.46,31.05),(35.38,31.35),(35.41,31.55)]
JOR=[(35.65,33.25),(35.62,33.1),(35.63,32.95),(35.62,32.89)];JOR2=[(35.57,32.71),(35.56,32.55),(35.57,32.4),(35.54,32.2),(35.55,32.05),(35.53,31.9),(35.55,31.77)]
NILE=[(32.9,24),(32.7,25.5),(31.7,27),(30.8,28.3),(31.2,29.5),(31.2,30.1),(31.6,31.4)]
EUP=[(39.0,38.9),(38.3,37.2),(38.0,36.6),(39.1,35.9),(40.4,34.9),(42.4,34.1),(43.8,33.2),(44.4,32.5),(45.6,31.3),(47.4,31.0),(48.4,30.0)]
TIG=[(40.0,38.3),(41.8,37.2),(43.1,36.3),(43.6,35.2),(44.3,33.6),(45.6,32.6),(47.0,31.6),(47.4,31.0)]
jset=['temple','bethesda','jerusalem','siloam','hinnom','golgotha','gethsemane','olives','bethany']
def svgmap(key,W,b,items,fs,label):
    pr,Hh=proj(b,W);pth=lambda pts,z='Z':'M'+'L'.join('%.1f %.1f'%pr(*p) for p in pts)+z
    o=[f'<svg viewBox="0 0 {W} {Hh:.0f}" class="map" data-m="{key}" role="group" aria-label="{label}"><rect width="{W}" height="{Hh:.0f}" fill="#CFE6F0"/>']
    if key!='jeru':
        o.append('<path d="'+''.join(pth(r) for r in geo[key]['r'])+'" fill="#F6EBD6" stroke="#D9C29A" stroke-width="1"/>')
    if key=='near':
        o.append(f'<path d="{pth(GAL)}{pth(DEAD)}" fill="#A9D3E6"/><path d="{pth(JOR,"")}{pth(JOR2,"")}" fill="none" stroke="#7FBAD3" stroke-width="2.4"/>')
    if key=='wide':
        o.append(f'<path d="{pth(NILE,"")}{pth(EUP,"")}{pth(TIG,"")}" fill="none" stroke="#8CC3DA" stroke-width="2"/>')
        for t,lo,la in(('지중해',19,34.6),('홍해',37.0,21.2),('흑해',34,42.9),('이집트',28.5,26.5),('아라비아',44,23.5),('페르시아',50,30.6)): x,y=pr(lo,la);o.append(f'<text x="{x:.0f}" y="{y:.0f}" class="sea" text-anchor="{"end" if lo>=50 else "middle"}">{t}</text>')
        x,y=pr(34.0,33.75);x2,y2=pr(36.9,30.95);o.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{x2-x:.1f}" height="{y2-y:.1f}" fill="none" stroke="#8E2F47" stroke-dasharray="4 3"/>')
    if key=='jeru':
        o.append(f'<rect width="{W}" height="{Hh:.0f}" fill="#F6EBD6"/><path d="{pth([(35.2277,31.7768),(35.2275,31.7815),(35.2305,31.7825),(35.2372,31.7826),(35.2375,31.7760),(35.2335,31.7755),(35.2290,31.7718)])}" fill="#EBD3A6" stroke="#B98B4A" stroke-width="2"/>')
        x,y=pr(35.2322,31.7788);o.append(f'<text x="{x:.0f}" y="{y:.0f}" class="sea" style="fill:#94672A" text-anchor="middle">구시가</text>')
        o.append(f'<path d="{pth([(35.2385,31.785),(35.2392,31.779),(35.2382,31.774),(35.2368,31.7685)],"")}" fill="none" stroke="#7FBAD3" stroke-width="3"/>')
    pts=[(q,)+pr(q['lon'],q['lat']) for q in items];used=[(x-5,y-5,x+5,y+5) for _,x,y in pts]
    def hit(r): return r[0]<2 or r[2]>W-2 or r[1]<2 or r[3]>Hh-2 or any(r[0]<u[2] and r[2]>u[0] and r[1]<u[3] and r[3]>u[1] for u in used)
    for q,x,y in pts:
        t=bare(q['name']);w=sum(fs*(.95 if ord(c)>255 else .35) for c in t);lab=''
        for ax,ay in((x+8,y+fs*.36),(x-8-w,y+fs*.36),(x-w/2,y-9),(x-w/2,y+fs+7),(x+7,y-7),(x+7,y+fs+4),(x-w-6,y-7),(x-w-6,y+fs+4)):
            r=(ax-1,ay-fs*.85,ax+w+1,ay+fs*.18)
            if not hit(r): used.append(r);lab=f'<text x="{ax:.1f}" y="{ay:.1f}" font-size="{fs}">{t}</text>';break
        extra='' if lab else f'<text class="hov" x="{x if x<W*.7 else x-w:.1f}" y="{y-10:.1f}" font-size="{fs}">{t}</text>'
        o.append(f'<a href="#{q["id"]}" class="pt" data-id="{q["id"]}" style="--c:{COL[q["g"]-1]}"><circle cx="{x:.1f}" cy="{y:.1f}" r="13" fill="transparent"/><circle class="d" cx="{x:.1f}" cy="{y:.1f}" r="5"/>{lab}{extra}<title>{e(q["name"])}</title></a>')
    return ''.join(o)+'</svg>'
nb=geo['near']['b'];near=[q for q in Q if nb[0]<q['lon']<nb[2] and nb[1]<q['lat']<nb[3] and (q['id'] not in jset or q['id']=='jerusalem')]
seen={q['id'] for q in near}|set(jset);wide=[q for q in Q if q['id'] not in seen]
assert len(near)+len(wide)+len(jset)-1==100
M1=svgmap('near',620,nb,near,14,'이스라엘과 그 둘레 지도');M2=svgmap('wide',760,geo['wide']['b'],wide,14.5,'성경의 넓은 세계 지도');M3=svgmap('jeru',760,[35.2215,31.7665,35.2685,31.7845],[qi[i] for i in jset],16,'예루살렘 지도')
# ---------- 공통
CSS=open(os.path.join(H,'style.css'),encoding='utf8').read();JS=open(os.path.join(H,'page.js'),encoding='utf8').read()
def page(title,desc,cls,hero,body,store,extra=''):
    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="gc-search-full" content="1">
<title>{title} | 은혜교회</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
<style>{CSS}</style>
<script>function gcImg(i){{if(i.dataset.fb){{i.src=i.dataset.fb;i.removeAttribute('data-fb')}}else{{var f=i.closest('figure');if(f)f.remove();else i.remove()}}}}</script>
</head><body class="{cls}">
{hero}
<main class="wrap">{body}
<p class="none" id="none">찾는 이름이 없어요. 다른 낱말로 찾아보세요.</p>
<p class="src">성경 인용은 개역개정을 따랐습니다. 고대의 연대와 유적의 위치는 학자마다 견해가 달라, 갈리는 곳은 갈린다고 적었어요. 그림은 후대 화가들의 상상입니다.</p></main>
<dialog id="dlg" aria-label="자세히 보기"><div class="bar"><button id="prev" type="button" aria-label="이전">‹</button><button id="next" type="button" aria-label="다음">›</button><button id="cls" type="button" aria-label="닫기">✕</button></div><div id="view" tabindex="-1" autofocus></div></dialog>
<div id="store" hidden>{store}</div>
<footer>기독교한국침례회 은혜교회 · 담임목사 박동준</footer>
{extra}<script>{JS}</script></body></html>'''
def tile(o,sub):
    ini=bare(o['name'])[:1]
    return f'<a class="tile" href="#{o["id"]}" data-id="{o["id"]}"><span class="ph"><i>{ini}</i>{img(o["img"],330,"")}</span><b>{e(bare(o["name"]))}</b><small>{e(sub)}</small></a>'
def secs(G,R,sub):
    s=''
    for i,g in enumerate(G,1):
        s+=f'<section class="grp" id="g{i}" style="--c:{COL[i-1]}"><h2>{g}</h2><div class="tiles">'+''.join(tile(o,sub(o)) for o in R if o['g']==i)+'</div></section>'
    return s
def nav(G): return '<nav class="chips" data-gc-keep>'+''.join(f'<a href="#g{i}" style="--c:{COL[i-1]}">{g}</a>' for i,g in enumerate(G,1))+'</nav>'
SW=lambda k:f'<div class="sw" data-gc-keep><a {"aria-current=page" if k=="s" else ""} href="{quote(SF)}">함께 읽기</a><a {"aria-current=page" if k=="p" else ""} href="{quote(PF)}">인물 100</a><a {"aria-current=page" if k=="l" else ""} href="{quote(LF)}">지명 100</a></div>'
FIND='<div class="tools" data-gc-keep><input id="q" type="search" placeholder="이름, 장소, 낱말로 찾기" aria-label="찾기"></div>'
def hero(h,p,k,art): return f'<header class="hero">{art}<div class="hin"><h1>{h}</h1><p>{p}</p>{SW(k)}</div></header>'
HILL='<svg class="hill" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120Q200 40 420 110T860 80T1200 110V200H0Z" fill="var(--h1)"/><path d="M0 160Q260 90 560 150T1200 140V200H0Z" fill="var(--h2)"/><path d="M-10 190C240 120 380 200 600 160S960 120 1210 170" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 16" stroke-linecap="round"/></svg>'
# ---------- 함께 읽기(story.txt)
DISP={'jesus':'예수님','temple':'성전','goshen':'고센','gerasa':'거라사'}
nm=lambda i:DISP.get(i) or bare((pi.get(i) or qi.get(i))['name'])
JO={'은':('은','는'),'는':('은','는'),'이':('이','가'),'가':('이','가'),'을':('을','를'),'를':('을','를'),'과':('과','와'),'와':('과','와'),'으로':('으로','로'),'로':('으로','로'),'이에요':('이에요','예요'),'예요':('이에요','예요'),'이었습니다':('이었습니다','였습니다'),'였습니다':('이었습니다','였습니다'),'였어요':('이었어요','였어요'),'이었어요':('이었어요','였어요')}
def rich(t):
    def f(m):
        i,w,j=m[1],m[2] or nm(m[1]),m[3] or ''
        if j in JO:
            k=(ord(w[-1])-0xAC00)%28;j=JO[j][0 if k and not(j in('으로','로') and k==8) else 1]
        return (f'<a class="p" href="{quote(PF)}#{i}">{w}</a>' if i in pi else f'<a class="l" href="{quote(LF)}#{i}">{w}</a>')+j
    return re.sub(r'\[(\w+)(?:\|([^\]]+))?\]((?:이에요|예요|이었습니다|였습니다|이었어요|였어요|으로|은|는|이|가|을|를|과|와|로)(?![가-힣]))?',f,e(t))
S=[]
for l in open(os.path.join(H,'story.txt'),encoding='utf8').read().split('\n'):
    if not l: continue
    if l[0]=='@':
        a=l[1:].split('|');S.append(dict(t=a[0],ref=a[1],L=a[2].split(','),P=a[3].split(','),g=a[4],b=[],x=''))
    elif l[0]=='=': S[-1]['x']=l[1:]
    else: S[-1]['b'].append(l)
IN={}
for i,s in enumerate(S,1):
    for k in s['P']+s['L']: IN.setdefault(k,i)
    for k in re.findall(r'\[(\w+)',' '.join(s['b']+[s['x']])): IN.setdefault(k,i)
assert all(i in IN for i in list(pi)+list(qi)),'이야기에 빠진 이름이 있어요'
rd=lambda i:f'<a class="go alt" href="{quote(SF)}#s{IN[i]}">이야기로 이어 읽기</a>'
# 인물
st=''
for p in P:
    lk=''.join(f'<a class="ln" href="{quote(LF)}#{a}">{("<span class=th>"+img(qi[a]["img"],330,"")+"</span>") if qi[a]["img"] else "<span class=th></span>"}<span><b>{e(qi[a]["name"])}</b>{e(s)}</span></a>' for a,s in p['L'])
    ev=fig(EV[p['id']][0],EV[p['id']][1],'ev') if p['id'] in EV else ''
    st+=f'<article id="a-{p["id"]}" style="--c:{COL[p["g"]-1]}"><div class="top">{fig(p["img"],p["cap"],"main")}<div class="hd"><h3>{e(p["name"])}</h3><p class="role">{e(p["role"])}</p><p class="meta">{e(p["era"])}<br>{e(p["ref"])}</p></div></div><div class="tx">'+''.join(f'<p>{e(t)}</p>' for t in p['t'])+f'</div><div class="bx"><b>고증</b><p>{e(p["x"])}</p>{ev}</div><h4>{e(josa(bare(p["name"]),"이","가"))} 걸은 땅</h4><div class="lns">{lk}</div><a class="go" href="{quote(LF)}?p={p["id"]}#map">지도에서 발자취 보기</a>{rd(p["id"])}</article>'
open(os.path.join(OUT,PF),'w',encoding='utf8').write(page('성경에서 꼭 알아야 할 인물 100','아담부터 오네시모까지 백 사람의 이야기와 고증, 그리고 그들이 걸은 땅','ppl',hero('성경에서 꼭 알아야 할<br><em>인물 100</em>','백 사람의 삶을 따라가면 성경이 한 이야기로 이어집니다. 얼굴을 누르면 그가 걸은 땅까지 만날 수 있어요.','p',HILL),FIND+nav(PG)+secs(PG,P,lambda p:p['role']),st))
# 지명
st=''
for q in Q:
    lk=''.join(f'<a class="ln" href="{quote(PF)}#{p["id"]}"><span class="th r">{img(p["img"],330,"")}</span><span><b>{e(p["name"])}</b>{e(s)}</span></a>' for p,s in q['B'])
    sure={'확실':'위치 확실','유력':'위치 유력','논란':'위치에 여러 견해'}[q['sure']]
    st+=f'<article id="a-{q["id"]}" style="--c:{COL[q["g"]-1]}">{fig(q["img"],q["cap"],"wide")}<div class="hd"><h3>{e(q["name"])}</h3><p class="role">{e(q["now"])}</p><p class="meta"><span class="sure s{["확실","유력","논란"].index(q["sure"])}">{sure}</span> {e(q["ref"])}</p></div><div class="tx">'+''.join(f'<p>{e(t)}</p>' for t in q['t'])+f'</div><div class="bx"><b>고증</b><p>{e(q["x"])}</p></div><h4>이 땅을 지나간 사람들</h4><div class="lns">{lk}</div><button class="go" type="button" data-map="{q["id"]}">지도에서 자리 보기</button>{rd(q["id"])}</article>'
maps=f'<section id="map" class="maps"><div id="trail" hidden></div><div class="mg"><div><h2>이스라엘과 그 둘레</h2><div class="ms">{M1}</div></div><div><h2>성경의 넓은 세계</h2><div class="ms">{M2}</div><h2>예루살렘</h2><div class="ms">{M3}</div></div></div></section>'
data={p['id']:dict(n=bare(p['name']),L=[[a,bare(qi[a]['name']),s] for a,s in p['L']]) for p in P}
open(os.path.join(OUT,LF),'w',encoding='utf8').write(page('성경에서 꼭 알아야 할 지명 100','에덴부터 라오디게아까지 백 곳의 이야기와 고증, 사진과 지도, 그리고 그곳을 지나간 사람들','plc',hero('성경에서 꼭 알아야 할<br><em>지명 100</em>','성경의 이야기는 모두 어느 땅 위에서 일어났습니다. 지도의 점을 누르면 그곳을 지나간 사람들을 만날 수 있어요.','l',HILL),maps+FIND+nav(LG)+secs(LG,Q,lambda q:q['now']),st,'<script>var TR='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+'</script>'))
# 함께 읽기 본편
def mini(ids,c):
    q=[qi[i] for i in ids];nr=all(34.05<o['lon']<36.85 and 31<o['lat']<33.7 for o in q);k='near' if nr else 'wide'
    lo=[o['lon'] for o in q];la=[o['lat'] for o in q];cx,cy=(min(lo)+max(lo))/2,(min(la)+max(la))/2
    d=max(max(lo)-min(lo),(max(la)-min(la))*1.45)*.5*1.36;d=max(d,.16 if nr else 1.6);B=[cx-d,cy-d/1.45,cx+d,cy+d/1.45]
    if not nr:
        w=geo['wide']['b'];d=min(d,(w[2]-w[0])/2,(w[3]-w[1])/2*1.45);cx=min(max(cx,w[0]+d),w[2]-d);cy=min(max(cy,w[1]+d/1.45),w[3]-d/1.45);B=[cx-d,cy-d/1.45,cx+d,cy+d/1.45]
    pr,h=proj(B,400);pth=lambda pts,z='Z':'M'+'L'.join('%.1f %.1f'%pr(*p) for p in pts)+z
    if nr: g=geo['near']['r'];bb=geo['near']['b'];g=[[(x if abs(x-bb[2])>.01 else 40,(y if abs(y-bb[1])>.01 else 28) if abs(y-bb[3])>.01 else 36) for x,y in r] for r in g]
    else: g=geo['wide']['r']
    def land(r):
        if max(x for x,_ in r)<B[0] or min(x for x,_ in r)>B[2] or max(y for _,y in r)<B[1] or min(y for _,y in r)>B[3]: return ''
        n=[];cl=lambda v,m:min(max(v,-40),m+40)
        for p in r:
            x,y=pr(*p);v=(round(cl(x,400)),round(cl(y,h)))
            if not n or n[-1]!=v: n.append(v)
        return 'M'+'L'.join('%d %d'%v for v in n)+'Z'
    o=[f'<svg viewBox="0 0 400 {h:.0f}" class="mini" role="img" aria-label="{" → ".join(bare(x["name"]) for x in q)}"><rect width="400" height="{h:.0f}" fill="#CFE6F0"/><path d="{"".join(land(r) for r in g)}" fill="#F6EBD6" stroke="#D9C29A"/>']
    if nr: o.append(f'<path d="{pth(GAL)}{pth(DEAD)}" fill="#A9D3E6"/><path d="{pth(JOR,"")}{pth(JOR2,"")}" fill="none" stroke="#7FBAD3" stroke-width="3"/>')
    else: o.append(f'<path d="{pth(NILE,"")}{pth(EUP,"")}{pth(TIG,"")}" fill="none" stroke="#8CC3DA" stroke-width="2.4"/>')
    P2=[pr(x['lon'],x['lat']) for x in q]
    if len(q)>1: o.append(f'<path d="M{"L".join("%.1f %.1f"%p for p in P2)}" fill="none" stroke="{c}" stroke-width="2.6" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/>')
    used=[(x-6,y-6,x+6,y+6) for x,y in P2];fs=15.5
    for z,(x,y) in zip(q,P2):
        t=nm(z['id']) if z['id']!='temple' else '성전';w=sum(fs*(.95 if ord(ch)>255 else .35) for ch in t);best=None
        for ax,ay in((x+9,y+5),(x-9-w,y+5),(x-w/2,y-11),(x-w/2,y+22),(x+7,y-9),(x+7,y+19),(x-w-6,y-9),(x-w-6,y+19),(x+9,y-22),(x-w-8,y-22),(x+9,y+32),(x-w-8,y+32)):
            q4=(ax-1,ay-fs*.85,ax+w+1,ay+3)
            if q4[0]>2 and q4[2]<398 and q4[1]>2 and q4[3]<h-2 and not any(q4[0]<u[2] and q4[2]>u[0] and q4[1]<u[3] and q4[3]>u[1] for u in used): best=(ax,ay);used.append(q4);break
        o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.5" fill="{c}" stroke="#fff" stroke-width="2"/>'+(f'<text x="{best[0]:.1f}" y="{best[1]:.1f}" font-size="{fs}">{t}</text>' if best else ''))
        if not best: MISS.append(z['id'])
    return ''.join(o)+'</svg>'
MISS=[];SEEN=set()
GR=['시작','족장','광야','사사','왕국','선지자','포로','예수님','땅끝'];GT=['시작의 땅','약속을 따라간 길','광야를 지나는 길','왕이 없던 땅','왕과 선지자의 땅','무너지는 성, 남은 말씀','포로의 강가에서','예수님이 걸으신 땅','땅끝으로 가는 길'];GC=dict(zip(GR,['#B5512F','#C07A1C','#7E7A1E','#3C7F4E','#157A78','#2B6CB0','#4F56B3','#B8436A','#8E2F47']))
toc='';bd='';last=''
for i,s in enumerate(S,1):
    c=GC[s['g']]
    if s['g']!=last:
        toc+=('</ol></div>' if last else '')+f'<div style="--c:{c}"><b>{GT[GR.index(s["g"])]}</b><ol start="{i}">';bd+=f'<h2 class="pt2" style="--c:{c}">{GT[GR.index(s["g"])]}</h2>';last=s['g']
    toc+=f'<li><a href="#s{i}">{e(s["t"])}</a></li>'
    fc=''.join(f'<a href="{quote(PF)}#{k}">{img(pi[k]["img"],330,"")}<span>{e(nm(k))}</span></a>' for k in s['P'])
    im=[k for k in s['L'] if qi[k]['img']];use=next((k for k in im if k not in SEEN),im[0]);SEEN.add(use)
    bd+=f'<section class="ch" id="s{i}" style="--c:{c}"><div class="side">{fig(qi[use]["img"],qi[use]["cap"])}{mini(s["L"],c)}</div><div class="main2"><h3><i>{i}</i>{e(s["t"])}</h3><p class="meta">{e(s["ref"])}</p><div class="fc">{fc}</div>'+''.join(f'<p>{rich(t)}</p>' for t in s['b'])+f'<div class="join"><b>이어지는 땅, 이어지는 사람</b><p>{rich(s["x"])}</p></div></div></section>'
toc+='</ol></div>'
key='<p class="key"><a class="p" href="'+quote(PF)+'">사람</a>과 <a class="l" href="'+quote(LF)+'">땅</a>의 이름을 누르면 자세한 이야기와 고증, 사진이 열립니다. 지도의 점선은 이야기가 흘러가는 순서예요.</p>'
h=page('성경에서 꼭 알아야 할 인물과 지명, 함께 읽기','에덴에서 새 예루살렘까지, 인물 100명과 지명 100곳을 한 이야기로 엮어 읽는 성경','sto',hero('성경에서 꼭 알아야 할<br><em>인물과 지명</em>','사람은 땅 위를 걸었고, 땅은 사람을 기억합니다. 백 사람과 백 곳을 한 길로 엮어 에덴에서 새 예루살렘까지 걸어 봅니다.','s',HILL),key+f'<nav class="toc">{toc}</nav>'+bd,'')
h=re.sub(r'<p class="none".*?</p>\n|<dialog.*?</dialog>\n|<div id="store" hidden></div>\n','',h,flags=re.S);h=h[:h.rindex('<script>')]+'</body></html>'
open(os.path.join(OUT,SF),'w',encoding='utf8').write(h);print('지도 글씨 빠짐',MISS,len(S),'편')
for f in(SF,PF,LF): print(f,os.path.getsize(os.path.join(OUT,f)))
