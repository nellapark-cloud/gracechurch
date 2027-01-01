(function(){
  var q=document.querySelector('.quiz'),a=q.querySelector('.ans');
  q.querySelectorAll('.opts button').forEach(function(b){b.onclick=function(){
    if(!a.hidden)return;
    q.querySelectorAll('.opts button').forEach(function(x){x.classList.add(x.dataset.ok==='1'?'ok':'no');});
    a.querySelector('b').textContent=b.dataset.ok==='1'?'맞혔습니다!':'뜻밖이지요?';a.hidden=false;};});
  var k='qt2027-'+document.body.dataset.day,c=[].slice.call(document.querySelectorAll('.finds input')),s=[];
  try{s=JSON.parse(localStorage.getItem(k))||[];}catch(e){}
  function show(){document.querySelector('.done').hidden=!c.every(function(x){return x.checked;});}
  c.forEach(function(x,i){x.checked=!!s[i];x.onchange=function(){show();try{localStorage.setItem(k,JSON.stringify(c.map(function(y){return y.checked;})));}catch(e){}};});show();
  document.querySelectorAll('.pair button').forEach(function(b){b.onclick=function(){b.classList.add('on');b.setAttribute('aria-expanded','true');};});
})();
