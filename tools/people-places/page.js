(function(){
var $=function(i){return document.getElementById(i)},T=[].slice.call(document.querySelectorAll('.tile')),D=$('dlg'),V=$('view'),O=T.map(function(t){return t.dataset.id}),cur=null,opened=false;
function show(id){var a=$('a-'+id);if(!a)return false;cur=id;var c=a.cloneNode(true);c.removeAttribute('id');V.innerHTML='';V.appendChild(c);if(!D.open)D.showModal();D.scrollTop=0;document.body.style.overflow='hidden';return true}
function id(){try{return decodeURIComponent(location.hash.slice(1))}catch(e){return ''}}
function route(){var h=id();if(h&&$('a-'+h))show(h);else if(D.open)D.close()}
function shut(){if(opened){opened=false;history.back()}else{history.replaceState(null,'',location.pathname+location.search);D.close()}}
function step(n){var i=(O.indexOf(cur)+n+O.length)%O.length;history.replaceState(null,'','#'+O[i]);show(O[i])}
$('cls').onclick=shut;$('prev').onclick=function(){step(-1)};$('next').onclick=function(){step(1)};
D.addEventListener('cancel',function(e){e.preventDefault();shut()});D.addEventListener('close',function(){document.body.style.overflow=''});
D.addEventListener('click',function(e){if(e.target===D){shut();return}var b=e.target.closest('[data-map]');if(b){var k=b.dataset.map;opened=false;history.replaceState(null,'',location.pathname+location.search);D.close();mark([k]);var p=document.querySelector('.pt[data-id="'+k+'"]');p.closest('svg').scrollIntoView({block:'center'})}});
document.addEventListener('click',function(e){var a=e.target.closest('.tile,.pt,#trail a[href^="#"]');if(a)opened=true});
window.addEventListener('hashchange',route);
function mark(L){document.querySelectorAll('.pt').forEach(function(p){p.classList.toggle('on',L.indexOf(p.dataset.id)>=0)});document.querySelectorAll('.map').forEach(function(m){m.classList.toggle('tr',L.length>0)})}
var q=$('q'),X={};O.forEach(function(i){X[i]=$('a-'+i).textContent.replace(/\s+/g,'').toLowerCase()});
q.addEventListener('input',function(){var v=q.value.replace(/\s+/g,'').toLowerCase(),n=0;T.forEach(function(t){var ok=!v||X[t.dataset.id].indexOf(v)>=0;t.hidden=!ok;if(ok)n++});document.querySelectorAll('.grp').forEach(function(g){g.hidden=!g.querySelector('.tile:not([hidden])')});$('none').style.display=n?'none':'block'});
var who=new URLSearchParams(location.search).get('p');
if(who&&window.TR&&TR[who]){var w=TR[who],t=$('trail'),h=document.createElement('h2');h.textContent=w.n+'의 발자취';t.appendChild(h);var ol=document.createElement('ol');w.L.forEach(function(l){var li=document.createElement('li'),a=document.createElement('a');a.href='#'+l[0];a.textContent=l[1];li.appendChild(a);li.appendChild(document.createTextNode(' '+l[2]));ol.appendChild(li)});t.appendChild(ol);var x=document.createElement('a');x.className='x';x.href=location.pathname+'#map';x.textContent='지도 전체 보기';t.appendChild(x);t.hidden=false;mark(w.L.map(function(l){return l[0]}));if(location.hash==='#map')setTimeout(function(){$('map').scrollIntoView()},60)}
route();
})();
