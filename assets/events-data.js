/* 은혜교회 일정 — 여기에만 추가하면 홈(다가오는 일정)과 일정 페이지에 함께 반영됩니다.
   date: 시작일(YYYY-MM-DD), end: 끝나는 날(여러 날 일정일 때), time: 시간·장소 문구, desc: 한 줄 설명, href: 눌렀을 때 갈 곳(선택), tag:"youth"를 넣으면 교육 페이지 청청부 일정에도 보입니다
   지난 일정은 끝나는 날 다음 날부터 자동으로 숨겨집니다. */
window.GRACE_EVENTS = [
  {date:"2026-11-03", title:"화요말씀코이노니아", time:"오후 7:30", desc:"빌립보서 시작 · 매주 한 장씩 함께 읽고 나눠요", href:"education.html#koinonia"},
  {date:"2026-11-12", title:"목요말씀코이노니아", time:"밤 10시 · 구글 미트(온라인)", desc:"로마서 12장부터 · 16장까지 매주 한 장씩", href:"education.html#koinonia-thu"},
  {date:"2026-11-15", title:"추수감사주일", time:"오전 11시", desc:"한 해 동안 베푸신 은혜에 감사하는 예배"},
  {date:"2026-11-29", title:"김지성 전도사 송별회", time:"", desc:"함께 감사하며 새 걸음을 축복해요"},
  {date:"2026-12-08", title:"골로새서 오리엔테이션", time:"오후 8시 · 교제실", desc:"화요말씀코이노니아 · 이날만 8시 시작 (15일은 쉬어요)", href:"education.html#koinonia"},
  {date:"2026-12-13", title:"임도형 전도사 임명식", time:"오전 11시 · 주일예배", desc:"새롭게 세워지는 사역을 함께 축복해요"},
  {date:"2026-12-20", title:"푸른나무교회 연합예배", time:"", desc:"익산 푸른나무교회와 한 몸으로 드리는 예배"},
  {date:"2026-12-22", title:"골로새서 시작", time:"오후 7:30 · 교제실", desc:"화요말씀코이노니아 · 매주 한 장씩", href:"education.html#koinonia"},
  {date:"2026-12-26", title:"청년부 모임 · 머더미스터리 & 보드게임", time:"", desc:"함께 추리하고 웃으며 한 해를 마무리해요", tag:"youth", href:"education.html#youth"},
  {date:"2027-01-15", end:"2027-01-16", title:"청청부 엠티 & 바비큐", time:"1박 2일", desc:"함께 떠나 고기 굽고 마음 나눠요", tag:"youth", href:"education.html#youth"},
  {date:"2027-01-19", title:"화요말씀코이노니아 책걸이", time:"오후 7:30", desc:"빌립보서·골로새서를 마치며 함께 감사해요", href:"education.html#koinonia"},
  {date:"2027-01-29", end:"2027-01-30", title:"세종옹달샘 청년·청소년 연합 캠프", time:"금 저녁 ~ 토 저녁 · 세종생명샘교회", desc:"강사 김관성 목사 · 콘서트 히노디버 · 세종 9개 교회 연합", tag:"youth", href:"education.html#youth"},
  {date:"2027-02-20", end:"2027-02-21", title:"청청부 수련회", time:"1박 2일", desc:"말씀과 찬양으로 새해를 단단히 세워요", tag:"youth", href:"education.html#youth"},
  {date:"2028-01-14", end:"2028-01-17", title:"일본 가고시마 선교 & 비전트립", time:"3박 4일", desc:"청청부가 함께 땅끝을 향한 꿈을 품고 떠나요", tag:"youth", href:"education.html#youth"}
];

(function(){
  var MON=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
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
    var a=d(e.date),day=("0"+a.getDate()).slice(-2);
    if(e.end){var b=d(e.end);if(b.getMonth()===a.getMonth())day=a.getDate()+"–"+b.getDate();}
    var y=a.getFullYear()!==today().getFullYear()?'<i style="display:block;font-style:normal;font-family:Montserrat,sans-serif;font-size:10px;font-weight:700;letter-spacing:.04em;color:#FFFFFF;background:#0360C2;border-radius:5px;padding:1px 5px;margin:0 auto 2px;width:max-content">'+a.getFullYear()+'</i>':'';
    return '<span class="evd">'+y+'<small>'+MON[a.getMonth()]+'</small><b>'+day+'</b></span>';
  }
  function soon(e){
    var t=today(),a=d(e.date),b=d(e.end||e.date);
    if(a.getFullYear()-t.getFullYear()>=2)return '<span class="ev-dday" style="background:#E8A33D">'+a.getFullYear()+'년 일정</span>';
    if(t>=a&&t<=b)return '<span class="ev-now">진행 중</span>';
    var n=Math.round((a-t)/864e5);
    if(n===0)return '<span class="ev-now">오늘</span>';
    if(n<=7)return '<span class="ev-dday">D-'+n+'</span>';
    return "";
  }
  function upcoming(){
    var t=today();
    return window.GRACE_EVENTS.filter(function(e){return d(e.end||e.date)>=t;})
      .sort(function(x,y){return d(x.date)-d(y.date);});
  }
  function item(e){
    var tag=e.href?'a href="'+esc(e.href)+'"':'div';
    return '<'+tag+' class="ev-item">'+badge(e)+
      '<span class="ev-b"><span class="ev-t">'+esc(e.title)+soon(e)+'</span>'+
      '<span class="ev-w">'+label(e)+(e.time?' · '+esc(e.time):'')+'</span>'+
      (e.desc?'<span class="ev-d">'+esc(e.desc)+'</span>':'')+
      '</span></'+(e.href?'a':'div')+'>';
  }
  window.renderGraceEvents=function(el,limit,tag){
    if(!el)return;
    var list=upcoming();if(tag)list=list.filter(function(e){return e.tag===tag;});if(limit)list=list.slice(0,limit);
    el.innerHTML=list.length?list.map(item).join(""):'<p class="ev-empty">예정된 일정이 아직 없어요.</p>';
  };
  document.querySelectorAll("[data-events]").forEach(function(el){
    renderGraceEvents(el,+el.getAttribute("data-events")||0,el.getAttribute("data-events-tag"));
  });
})();
