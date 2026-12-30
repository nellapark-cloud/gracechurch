/* 은혜교회 일정 — 여기에만 추가하면 홈(다가오는 일정)과 일정 페이지에 함께 반영됩니다.
   date: 시작일(YYYY-MM-DD), end: 끝나는 날(여러 날 일정일 때), time: 시간·장소 문구, group: 어느 모임의 일정인지(제목만으로 알기 어려울 때, 카드 맨 밑에 표시), desc: 메모(화면에 표시 안 됨), href: 눌렀을 때 갈 곳(선택), tag:"youth"를 넣으면 부서 페이지 청청부 일정에도 보입니다
   지난 일정은 끝나는 날 다음 날부터 자동으로 숨겨집니다. */
window.GRACE_EVENTS = [
  {date:"2026-11-03", title:"화요말씀코이노니아", time:"오후 7:30", desc:"빌립보서 시작 · 매주 한 장씩 함께 읽고 나눠요", href:"education.html#koinonia"},
  {date:"2026-11-12", title:"목요말씀코이노니아", time:"밤 10시 · 구글 미트(온라인)", desc:"로마서 12장부터 · 16장까지 매주 한 장씩", href:"education.html#koinonia-thu"},
  {date:"2026-11-15", title:"추수감사주일", time:"오전 11시", desc:"한 해 동안 베푸신 은혜에 감사하는 예배"},
  {date:"2026-11-29", title:"김지성 전도사 송별회", time:"", desc:"함께 감사하며 새 걸음을 축복해요"},
  {date:"2026-12-08", title:"골로새서 오리엔테이션", group:"화요말씀코이노니아", time:"오후 8시 · 교제실", desc:"화요말씀코이노니아 · 이날만 8시 시작", href:"education.html#koinonia"},
  {date:"2026-12-10", title:"로마서 마침", group:"목요말씀코이노니아", time:"밤 10시 · 구글 미트(온라인)", desc:"목요말씀코이노니아 · 로마서 16장으로 마무리하고 연말 동안 쉬어요", href:"education.html#koinonia-thu"},
  {date:"2026-12-15", title:"화요말씀코이노니아 휴강", time:"", desc:"이번 주는 쉬어 가요 · 12월은 방학, 1월 5일에 이어서 나눠요", href:"education.html#koinonia"},
  {date:"2026-12-22", title:"화요말씀코이노니아 12월 방학", time:"", desc:"12월 22일, 29일은 쉬어요 · 1월 5일 골로새서 1장으로 다시 만나요", href:"education.html#koinonia"},
  {date:"2026-12-24", title:"목요말씀코이노니아 12월 방학", time:"", desc:"12월은 쉬어요 · 1월 7일 사도행전으로 다시 만나요", href:"education.html#koinonia-thu"},
  {date:"2027-01-05", title:"골로새서 1장", group:"화요말씀코이노니아", time:"오후 7:30 · 교제실", desc:"화요말씀코이노니아 · 방학 마치고 다시 시작 · 매주 한 장씩", href:"education.html#koinonia"},
  {date:"2026-12-20", title:"연합예배(익산)", time:"주일 · 익산 푸른나무교회", desc:"이번 주일은 익산 푸른나무교회에서 함께 예배드려요"},
  {date:"2026-12-25", title:"성탄감사예배", time:"오전 11시", desc:"말씀 「목자로 오신 왕」(누가복음 2:1–14) · 아기 예수님 오심을 감사하며 드리는 예배"},
  {date:"2026-12-26", title:"청년부 모임 · 머더미스터리 & 보드게임", time:"", desc:"함께 추리하고 웃으며 한 해를 마무리해요", tag:"youth", href:"dept.html#youth"},
  {date:"2026-12-31", title:"송구영신예배", time:"밤 11시 · 저녁 9시 30분부터 간식과 교제", desc:"말씀 「너는 작지 아니하다」(미가 5:2, 마태복음 2:6) · 한 해를 감사로 닫고 새해를 기도로 여는 예배"},
  {date:"2027-01-01", title:"금요기도회 쉼", time:"송구영신예배로 쉬어요", desc:"1월 8일 금요일 오후 9시에 다시 모여요"},
  {date:"2027-01-07", title:"사도행전 시작", group:"목요말씀코이노니아", time:"밤 10시 · 구글 미트(온라인)", desc:"목요말씀코이노니아 · 사도행전 매주 한 장씩", href:"education.html#koinonia-thu"},
  {date:"2027-02-02", title:"화요말씀코이노니아 책걸이", time:"오후 7:30", desc:"빌립보서·골로새서를 마치며 함께 감사해요", href:"education.html#koinonia"},
  {date:"2027-01-15", end:"2027-01-16", title:"청청부 엠티 & 바비큐", time:"1박 2일", desc:"함께 떠나 고기 굽고 마음 나눠요", tag:"youth", href:"dept.html#youth"},
  {date:"2027-01-29", end:"2027-01-30", title:"세종옹달샘 청년·청소년 연합 캠프", time:"금 저녁 ~ 토 저녁 · 세종생명샘교회", desc:"강사 유임근·김관성 목사 · 콘서트 히노디버 · 세종 10개 교회 연합", tag:"youth", href:"dept.html#youth"},
  {date:"2027-02-20", end:"2027-02-21", title:"청청부 수련회", time:"1박 2일", desc:"말씀과 찬양으로 새해를 단단히 세워요", tag:"youth", href:"dept.html#youth"},
  {date:"2028-01-14", end:"2028-01-17", title:"일본 가고시마 선교 & 비전트립", time:"3박 4일", desc:"청청부가 함께 땅끝을 향한 꿈을 품고 떠나요", tag:"youth", href:"dept.html#youth"}
];

(function(){
  var MON=["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
  var WD=["일","월","화","수","목","금","토"];
  function d(s){var p=s.split("-");return new Date(+p[0],+p[1]-1,+p[2]);}
  function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate());}
  function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function label(e){
    var a=d(e.date),s=(a.getFullYear()!==today().getFullYear()?a.getFullYear()+"년 ":"")+(a.getMonth()+1)+"월 "+a.getDate()+"일("+WD[a.getDay()]+")";
    if(e.end){var b=d(e.end);s+=" ~ "+(b.getMonth()!==a.getMonth()?(b.getMonth()+1)+"월 ":"")+b.getDate()+"일("+WD[b.getDay()]+")";}
    return s;
  }
  function badge(e){
    var a=d(e.date),day=String(a.getDate()),wd=WD[a.getDay()];
    var cl="evd";
    if(e.end){var b=d(e.end);if(+b!==+a){cl="evd rng";wd=WD[a.getDay()]+"–"+WD[b.getDay()];day=b.getMonth()===a.getMonth()?a.getDate()+"–"+b.getDate():(a.getMonth()+1)+"."+a.getDate()+"–"+(b.getMonth()+1)+"."+b.getDate();}}
    if(a.getFullYear()-today().getFullYear()>=2)cl+=" far";
    return '<span class="'+cl+'"><b>'+day+'</b><small>'+wd+'</small></span>';
  }
  function soon(e){
    var t=today(),a=d(e.date),b=d(e.end||e.date);
    if(a.getFullYear()-t.getFullYear()>=2)return '<span class="ev-dday" style="background:#E8A33D">'+a.getFullYear()+'년 일정</span>';
    if(t>=a&&t<=b)return '<span class="ev-now">진행 중</span>';
    var n=Math.round((a-t)/864e5);
    if(n===0)return '<span class="ev-now">오늘</span>';
    if(n>0&&n<=7)return '<span class="ev-dday">D-'+n+'</span>';
    return "";
  }
  function upcoming(){
    var t=today();
    return window.GRACE_EVENTS.filter(function(e){return d(e.end||e.date)>=t;})
      .sort(function(x,y){return d(x.date)-d(y.date);});
  }
  /* 홈(data-events-classic)은 예전 모양: 두 단, 상자에 월·일, 아래 줄에 날짜 */
  function badgeOld(e){
    var a=d(e.date),day=("0"+a.getDate()).slice(-2);
    var cl="evd";
    if(e.end){var b=d(e.end);if(b.getMonth()===a.getMonth()&&+b!==+a){day=a.getDate()+"–"+b.getDate();cl="evd rng";}}
    if(a.getFullYear()-today().getFullYear()>=2)return '<span class="'+cl+'" style="background:#FCEBD0"><small style="color:#B8741A">'+MON[a.getMonth()]+'</small><b style="color:#8A5410">'+day+'</b></span>';
    return '<span class="'+cl+'"><small>'+MON[a.getMonth()]+'</small><b>'+day+'</b></span>';
  }
  function itemOld(e){
    var tag=e.href?'a href="'+esc(e.href)+'"':'div';
    return '<'+tag+' class="ev-item">'+badgeOld(e)+
      '<span class="ev-b"><span class="ev-t">'+esc(e.title)+soon(e)+'</span>'+
      '<span class="ev-w">'+label(e)+(e.time?' · '+esc(e.time):'')+'</span>'+
      (e.group?'<span class="ev-d">'+esc(e.group)+'</span>':'')+
      '</span></'+(e.href?'a':'div')+'>';
  }
  function item(e){
    var tag=e.href?'a href="'+esc(e.href)+'"':'div';
    return '<'+tag+' class="ev-item">'+badge(e)+
      '<span class="ev-b"><span class="ev-t">'+esc(e.title)+soon(e)+'</span>'+
      (e.time?'<span class="ev-w">'+esc(e.time)+'</span>':'')+
      (e.group?'<span class="ev-d">'+esc(e.group)+'</span>':'')+
      '</span></'+(e.href?'a':'div')+'>';
  }
  /* 달마다 묶어 위에서 아래로 읽히게 */
  function grouped(list,from,fn){
    var h="",k="",ty=today().getFullYear();
    list.forEach(function(e){
      var m=new Date(Math.max(d(e.date),from)),key=m.getFullYear()+"-"+m.getMonth();
      if(key!==k){k=key;h+='<div class="ev-mh">'+(m.getFullYear()!==ty?m.getFullYear()+"년 ":"")+(m.getMonth()+1)+'월</div>';}
      h+=fn(e);
    });
    return h;
  }
  window.renderGraceEvents=function(el,limit,tag){
    if(!el)return;
    var list=upcoming();if(tag)list=list.filter(function(e){return e.tag===tag;});if(limit)list=list.slice(0,limit);
    var old=el.hasAttribute("data-events-classic");
    el.innerHTML=list.length?(old?list.map(itemOld).join(""):grouped(list,today(),item)):'<p class="ev-empty">예정된 일정이 아직 없어요.</p>';
  };
  /* 주별·월별·연별 보기 — data-events-views 가 있는 목록에만 붙음 */
  function css(){
    if(document.getElementById("ev-view-css"))return;
    var st=document.createElement("style");st.id="ev-view-css";
    st.textContent=".ev-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;margin-bottom:12px}"+
    ".ev-tabs{display:inline-flex;padding:3px;border-radius:999px;background:#E7F0F9}"+
    ".ev-tabs button{border:0;background:transparent;padding:6px 14px;border-radius:999px;font:inherit;font-size:13px;font-weight:500;color:#5B6478;cursor:pointer;transition:background .2s,color .2s}"+
    ".ev-tabs button:hover{color:#023265}"+
    ".ev-tabs button.on{background:#FFFFFF;color:#023265;font-weight:700;box-shadow:0 2px 8px rgba(2,50,101,.12)}"+
    ".ev-nav{display:inline-flex;align-items:center;gap:6px}"+
    ".ev-nav[hidden]{display:none}"+
    ".ev-nav button{width:30px;height:30px;border:1px solid #D3E1F1;border-radius:50%;background:#FFFFFF;color:#023265;font-size:16px;line-height:1;cursor:pointer}"+
    ".ev-nav button:hover{border-color:#519CEC}"+
    ".ev-nav button:disabled{opacity:.35;cursor:default;border-color:#D3E1F1}"+
    ".ev-nav b{min-width:128px;text-align:center;font-size:14.5px;font-weight:700;color:#023265}"+
    ".ev-nav .ev-today{width:auto;padding:0 11px;border-radius:999px;font-size:12px;font-weight:600;color:#0360C2}"+
    ".ev-past{opacity:.5}"+
    "@media (max-width:560px){.ev-bar{flex-direction:column;align-items:stretch}.ev-tabs{justify-content:space-between}.ev-tabs button{flex:1;padding:7px 6px}.ev-nav{justify-content:center}}";
    document.head.appendChild(st);
  }
  function overlaps(e,a,b){return d(e.date)<=b&&d(e.end||e.date)>=a;}
  function inRange(a,b,tag){
    return window.GRACE_EVENTS.filter(function(e){return (!tag||e.tag===tag)&&overlaps(e,a,b);})
      .sort(function(x,y){return d(x.date)-d(y.date);});
  }
  function past(h,e){return d(e.end||e.date)<today()?h.replace('class="ev-item"','class="ev-item ev-past"'):h;}
  function pItem(e){return past(item(e),e);}
  function pItemOld(e){return past(itemOld(e),e);}
  function attachViews(el,limit,tag){
    css();
    var bar=document.createElement("div");bar.className="ev-bar";
    bar.innerHTML='<div class="ev-tabs" role="tablist" aria-label="일정 보기 방식">'+
      '<button type="button" data-v="up" class="on">다가오는</button><button type="button" data-v="week">주별</button>'+
      '<button type="button" data-v="month">월별</button><button type="button" data-v="year">연별</button></div>'+
      '<div class="ev-nav" hidden><button type="button" data-m="-1" aria-label="이전">‹</button><b aria-live="polite"></b>'+
      '<button type="button" data-m="1" aria-label="다음">›</button><button type="button" class="ev-today" data-m="0">오늘</button></div>';
    el.parentNode.insertBefore(bar,el);
    var view="up",off=0,nav=bar.querySelector(".ev-nav"),cap=nav.querySelector("b");
    var cols=el.hasAttribute("data-events-cols"),track=null,months=[];
    /* 일정 페이지 '다가오는': 달마다 한 열, 두 달씩 보이고 옆으로 넘겨 봄 */
    function mName(m){return (m.getFullYear()!==today().getFullYear()?m.getFullYear()+"년 ":"")+(m.getMonth()+1)+"월";}
    function drawCols(){
      var list=upcoming(),t=today(),by={};months=[];
      if(tag)list=list.filter(function(e){return e.tag===tag;});
      if(limit)list=list.slice(0,limit);
      if(!list.length){el.innerHTML='<p class="ev-empty">예정된 일정이 아직 없어요.</p>';cap.textContent="";return;}
      list.forEach(function(e){var m=new Date(Math.max(d(e.date),t)),k=m.getFullYear()*12+m.getMonth();
        if(!by[k]){by[k]=[];months.push(new Date(m.getFullYear(),m.getMonth(),1));}by[k].push(e);});
      el.innerHTML='<div class="ev-track">'+months.map(function(m){
        var k=m.getFullYear()*12+m.getMonth(),y=m.getFullYear()!==t.getFullYear();
        return '<section class="ev-col"><h3 class="ev-col-h">'+(y?'<small>'+m.getFullYear()+'년</small>':'')+(m.getMonth()+1)+'월</h3>'+by[k].map(item).join("")+'</section>';
      }).join("")+'</div>';
      track=el.querySelector(".ev-track");
      track.addEventListener("scroll",function(){clearTimeout(track._t);track._t=setTimeout(capCols,60);},{passive:true});
      capCols();
    }
    function step(){var c=track&&track.querySelector(".ev-col");return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0):0;}
    function capCols(){
      if(!track)return;var w=step(),i=w?Math.round(track.scrollLeft/w):0;
      var per=w?Math.max(1,Math.round(track.clientWidth/w)):1,j=Math.min(months.length-1,i+per-1);
      cap.textContent=mName(months[i]||months[0])+(j>i?" · "+mName(months[j]):"");
      nav.querySelector('[data-m="-1"]').disabled=i<=0;
      nav.querySelector('[data-m="1"]').disabled=j>=months.length-1;
    }
    function draw(){
      [].forEach.call(bar.querySelectorAll(".ev-tabs button"),function(b){var on=b.getAttribute("data-v")===view;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false");});
      var wide=cols&&view==="up";el.classList.toggle("is-cols",wide);bar.classList.toggle("is-wide",wide);
      [].forEach.call(nav.querySelectorAll("button"),function(b){b.disabled=false;});
      if(wide){nav.hidden=false;drawCols();return;}
      track=null;
      if(view==="up"){nav.hidden=true;renderGraceEvents(el,limit,tag);return;}
      nav.hidden=false;
      var t=today(),a,b,txt,list;
      if(view==="week"){a=new Date(t.getFullYear(),t.getMonth(),t.getDate()-t.getDay()+off*7);b=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6);
        txt=(a.getFullYear()!==t.getFullYear()?a.getFullYear()+"년 ":"")+(a.getMonth()+1)+"월 "+a.getDate()+"일 ~ "+(b.getMonth()!==a.getMonth()?(b.getMonth()+1)+"월 ":"")+b.getDate()+"일";}
      else if(view==="month"){a=new Date(t.getFullYear(),t.getMonth()+off,1);b=new Date(a.getFullYear(),a.getMonth()+1,0);txt=a.getFullYear()+"년 "+(a.getMonth()+1)+"월";}
      else{a=new Date(t.getFullYear()+off,0,1);b=new Date(a.getFullYear(),11,31);txt=a.getFullYear()+"년";}
      cap.textContent=txt;list=inRange(a,b,tag);
      if(!list.length){el.innerHTML='<p class="ev-empty">이 기간에는 일정이 없어요.</p>';return;}
      if(el.hasAttribute("data-events-classic")){
        if(view==="year"){var h="",m=-1;list.forEach(function(e){var mm=new Date(Math.max(d(e.date),a)).getMonth();if(mm!==m){m=mm;h+='<div class="ev-mh ev-mh-old">'+(m+1)+'월</div>';}h+=pItemOld(e);});el.innerHTML=h;}
        else el.innerHTML=list.map(pItemOld).join("");
        return;
      }
      el.innerHTML=view==="month"?list.map(pItem).join(""):grouped(list,a,pItem);
    }
    bar.addEventListener("click",function(ev){
      var x=ev.target.closest("button");if(!x)return;
      if(x.hasAttribute("data-v")){view=x.getAttribute("data-v");off=0;}
      else if(view==="up"&&track){var mv=+x.getAttribute("data-m");track.scrollTo({left:mv?track.scrollLeft+mv*step():0,behavior:"smooth"});return;}
      else{var m=+x.getAttribute("data-m");off=m?off+m:0;}
      draw();
    });
    draw();
  }
  document.querySelectorAll("[data-events]").forEach(function(el){
    var lim=+el.getAttribute("data-events")||0,tg=el.getAttribute("data-events-tag");
    if(el.hasAttribute("data-events-views"))attachViews(el,lim,tg);
    else renderGraceEvents(el,lim,tg);
  });
})();
