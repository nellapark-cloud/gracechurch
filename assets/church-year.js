// 홈 화면 '예배 시간' 상자의 작은 교회력 표시입니다.
// 오늘(한국 시간)이 교회력으로 어떤 절기인지 계산해서 보여 주고,
// 누르면 자료실의 교회력 페이지에서 해당 절기 부분으로 바로 이동합니다.
// 계산 규칙은 content/history-philosophy/교회의 절기.html 안의 스크립트와 같아요.
(function(){
var D=864e5;
  var ORD=['첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째','여덟째','아홉째','열째'];
  function ord(n){return n<=10?ORD[n-1]+' 주':'제'+n+'주';}
  function U(y,m,d){return Date.UTC(y,m,d);}
  function wd(t){return new Date(t).getUTCDay();}
  function easter(Y){var a=Y%19,b=Math.floor(Y/100),c=Y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return U(Y,mo-1,da);}
  function advent1(Y){var x=U(Y,11,24);return x-wd(x)*D-21*D;}
  function nthSunday(Y,M,n){var x=U(Y,M,1);x+=((7-wd(x))%7)*D;return x+(n-1)*7*D;}
  function lastSunday(Y,M){var x=U(Y,M+1,0);return x-wd(x)*D;}
  function today(){var k=new Date(Date.now()+9*36e5);return U(k.getUTCFullYear(),k.getUTCMonth(),k.getUTCDate());}

  function season(t){
    var y=new Date(t).getUTCFullYear(),E=easter(y),ash=E-46*D,palm=E-7*D,pent=E+49*D,a1=advent1(y),sun=wd(t)===0;
    if(t>=a1&&t<=U(y,11,24)){var n=Math.floor((t-a1)/(7*D))+1;return {key:'advent',name:'대림절',label:'대림절 '+ord(n),sub:t===U(y,11,24)?'성탄 전야':'오실 주님을 기다리는 시간',color:'#6A4C9C'};}
    if(t>=U(y,11,25)||t<=U(y,0,5)){return {key:'christmas',name:'성탄절',label:(t===U(y,11,25)?'성탄절':'성탄절기'),sub:'말씀이 육신이 되어 오신 기쁨',color:'#C49A3A'};}
    if(t<ash){
      if(t===U(y,0,6))return {key:'epiphany',name:'주현절',label:'주현일',sub:'온 세상의 빛으로 나타나신 주님',color:'#B8902F'};
      var s1=U(y,0,7);s1+=((7-wd(s1))%7)*D;
      if(t<s1)return {key:'epiphany',name:'주현절',label:'주현절',sub:'온 세상의 빛으로 나타나신 주님',color:'#B8902F'};
      var n2=Math.floor((t-s1)/(7*D))+1,sp='';
      if(t===s1)sp='주님의 침례 주일';else if(t===ash-3*D)sp='산상변모 주일';
      return {key:'epiphany',name:'주현절',label:sp||'주현절 후 '+ord(n2),sub:sp?'주현절 후 '+ord(n2):'예수님이 누구신지 드러나는 시간',color:'#B8902F'};
    }
    if(t<palm){
      if(t<ash+4*D)return {key:'lent',name:'사순절',label:t===ash?'재의 수요일':'사순절 첫 주간',sub:'십자가를 향해 걷는 40일',color:'#5A3D85'};
      var n3=Math.floor((t-(ash+4*D))/(7*D))+1;return {key:'lent',name:'사순절',label:'사순절 '+ord(n3),sub:'십자가를 향해 걷는 40일',color:'#5A3D85'};
    }
    if(t<E){var hw={0:'종려주일',4:'성목요일',5:'성금요일',6:'성토요일'}[Math.round((t-palm)/D)===0?0:wd(t)];
      return {key:'holyweek',name:'고난주간',label:hw||'고난주간',sub:hw?'고난주간':'주님의 마지막 한 주를 따라',color:'#8E2436'};}
    if(t<pent){var n4=Math.floor((t-E)/(7*D))+1,sp2=t===E?'부활주일':(t===E+39*D?'승천일':'');
      return {key:'easter',name:'부활절',label:sp2||'부활절기 '+ord(n4),sub:sp2?'부활절기 '+ord(n4):'사망을 이기신 주님의 50일 잔치',color:'#C9A13B'};}
    if(t<pent+7*D)return {key:'pentecost',name:'성령강림절',label:t===pent?'성령강림주일':'성령강림절',sub:'성령이 임하신 교회의 생일',color:'#C2362F'};
    var n5=Math.floor((t-pent)/(7*D)),sp3='';
    if(sun){if(t===pent+7*D)sp3='삼위일체 주일';else if(t===nthSunday(y,6,1))sp3='맥추감사주일';else if(t===lastSunday(y,9))sp3='종교개혁주일';else if(t===nthSunday(y,10,3))sp3='추수감사주일';else if(t===a1-7*D)sp3='왕국주일';}
    return {key:'after-pentecost',name:'성령강림 후 절기',label:sp3||'성령강림 후 '+ord(n5),sub:sp3?'성령강림 후 '+ord(n5):'성령과 함께 자라 가는 일상',color:'#5F8A6E'};
  }
  
  var PAGE='content/history-philosophy/%EA%B5%90%ED%9A%8C%EC%9D%98%20%EC%A0%88%EA%B8%B0.html';
  function fill(){
    var el=document.getElementById('cyChip');if(!el)return;
    var s=season(today());
    el.href=PAGE+'#'+s.key;
    el.querySelector('i').style.background=s.color;
    el.querySelector('span').textContent=s.label;
    el.setAttribute('aria-label','교회력: 지금은 '+s.label+' — 교회력 페이지에서 '+s.name+' 보기');
    el.title=s.sub;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fill);else fill();
})();
