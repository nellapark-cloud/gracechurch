document.querySelectorAll('.insight-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const data = INSIGHTS[btn.dataset.insight];
    if(!data) return;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalBody').innerHTML = data.body;
    document.getElementById('modalOverlay').classList.add('open');
  });
});
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e=>{
  if(e.target.id === 'modalOverlay') closeModal();
});
function closeModal(){ document.getElementById('modalOverlay').classList.remove('open'); }

const legendBtns = document.querySelectorAll('.legend-btn');
legendBtns.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const cat = btn.dataset.cat;
    const alreadyActive = btn.classList.contains('active');
    legendBtns.forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('mark').forEach(m=>m.classList.remove('filter-on'));
    if(alreadyActive){
      document.body.classList.remove('filter-active');
      return;
    }
    btn.classList.add('active');
    document.body.classList.add('filter-active');
    document.querySelectorAll('mark.hl-'+cat).forEach(m=>m.classList.add('filter-on'));
  });
});
document.getElementById('resetFilter').addEventListener('click', ()=>{
  legendBtns.forEach(b=>b.classList.remove('active'));
  document.body.classList.remove('filter-active');
  document.querySelectorAll('mark').forEach(m=>m.classList.remove('filter-on'));
});

// ---- 원어/용어 툴팁 ----
const tipBubble = document.getElementById('tipBubble');
let tipOwner = null;

function positionTip(el){
  const rect = el.getBoundingClientRect();
  tipBubble.style.left = '0px';
  tipBubble.style.top = '0px';
  tipBubble.classList.add('show');
  const bw = tipBubble.offsetWidth;
  const bh = tipBubble.offsetHeight;
  const margin = 10;
  let left = rect.left + rect.width/2 - bw/2;
  left = Math.max(margin, Math.min(left, window.innerWidth - bw - margin));
  let top = rect.top - bh - 10;
  if(top < margin){ top = rect.bottom + 10; }
  tipBubble.style.left = left + 'px';
  tipBubble.style.top = top + 'px';
}

function showTip(el){
  const text = el.getAttribute('data-tip');
  if(!text) return;
  tipBubble.textContent = text;
  tipOwner = el;
  requestAnimationFrame(()=>positionTip(el));
}
function hideTip(){
  tipBubble.classList.remove('show');
  tipOwner = null;
}

document.querySelectorAll('mark[data-tip]').forEach(el=>{
  el.addEventListener('mouseenter', ()=>showTip(el));
  el.addEventListener('mouseleave', hideTip);
  el.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(tipOwner === el){ hideTip(); } else { showTip(el); }
  });
});
document.addEventListener('click', ()=>{ if(tipOwner) hideTip(); });
document.addEventListener('scroll', ()=>{ if(tipOwner) hideTip(); }, true);
window.addEventListener('resize', ()=>{ if(tipOwner) hideTip(); });
