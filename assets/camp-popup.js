// 홈 첫 화면 팝업: 2027 세종옹달샘캠프
// 2027-01-30(캠프 마지막 날)까지만 뜨고, 다음 날부터 저절로 사라집니다(한국 시간 기준).
// 주소 끝에 #camp 를 붙이면(sejonggrace.com/#camp) '오늘 그만 보기'를 눌렀어도 바로 열립니다.
(function () {
  var UNTIL = '2027-01-30', KEY = 'camp2027-hide', APPLY = 'https://is.gd/ongdal2027';
  function kst() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); }
  var today = kst(), pop, last;
  if (today > UNTIL) return;
  var second = today > '2027-01-10';

  var css = document.createElement('style');
  css.textContent =
    '.cp{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,27,55,.5);opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s linear .25s;font-family:"Pretendard Variable",Pretendard,"Noto Sans KR",sans-serif;color:#14264A}' +
    '.cp.on{opacity:1;visibility:visible;transition:opacity .25s}' +
    '.cp-box{position:relative;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);width:min(980px,100%);max-height:calc(100vh - 48px);max-height:calc(100dvh - 48px);background:#FAF7EC;border-radius:18px;overflow:hidden;box-shadow:0 30px 80px rgba(0,20,45,.4);transform:translateY(16px);transition:transform .35s cubic-bezier(.2,.8,.2,1)}' +
    '.cp.on .cp-box{transform:none}' +
    '.cp-art{display:block;width:100%;height:100%;min-height:0;object-fit:contain;object-position:50% 50%}' +
    '.cp-side{display:flex;flex-direction:column;min-height:0}' +
    '.cp-info{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:54px 32px 14px 12px}' +
    '.cp-info dl{margin:0}.cp-info dl>div{display:grid;grid-template-columns:62px minmax(0,1fr);gap:10px;padding:12px 0;border-top:1px solid #DDD8C8}.cp-info dl>div:first-child{border-top:0;padding-top:0}' +
    '.cp-info dt{font-size:14px;font-weight:700;color:#1D4FB0;line-height:1.6}.cp-info dd{margin:0;font-size:15px;line-height:1.6}.cp-info dd b{font-weight:700}.cp-info dd small{display:block;font-size:13px;color:#565F70}.cp-info .past{color:#6E7480;text-decoration:line-through}' +
    '.cp-act{flex:none;padding:12px 32px 18px 12px}' +
    '.cp-go{display:flex;align-items:center;justify-content:center;height:50px;border-radius:12px;background:#1D4FB0;color:#fff;font-size:16.5px;font-weight:700}.cp-go:hover{background:#14264A}' +
    '.cp-row{display:flex;justify-content:space-between;margin-top:6px}.cp-row button{min-height:44px;padding:0 6px;border:0;background:none;color:#565F70;font-size:14px;cursor:pointer}.cp-row button:hover{color:#14264A}' +
    '.cp-x{position:absolute;z-index:2;top:10px;right:10px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:50%;background:rgba(250,247,236,.92);color:#14264A;cursor:pointer}' +
    // 휴대폰: 아래에서 올라오는 창. 그림은 위에, 글씨는 휴대폰에서 읽기 좋은 크기로, 버튼은 늘 엄지 자리에
    '@media (max-width:760px){.cp{align-items:flex-end;padding:0}.cp-box{display:flex;flex-direction:column;width:100%;max-width:520px;max-height:92vh;max-height:92dvh;border-radius:20px 20px 0 0;transform:translateY(100%)}' +
    '.cp-art{flex:none;height:auto;max-height:44vh;max-height:44dvh;object-fit:cover;object-position:50% 0}.cp-side{flex:1}.cp-info{padding:14px 20px 6px}.cp-info dl>div{padding:9px 0}.cp-act{padding:10px 20px calc(6px + env(safe-area-inset-bottom));border-top:1px solid #DDD8C8}}' +
    // 가로로 눕힌 휴대폰
    '@media (min-width:761px) and (max-height:560px){.cp{padding:12px}.cp-box{max-height:calc(100dvh - 24px)}.cp-info{padding-top:20px;padding-right:56px}.cp-act{padding-top:8px;padding-bottom:4px}.cp-go{height:44px}.cp-row{margin-top:0}}' +
    '@media (max-width:760px) and (max-height:700px){.cp-art{max-height:36vh;max-height:36dvh}}' +
    '@media (prefers-reduced-motion:reduce){.cp,.cp-box{transition:none!important}}';
  document.head.appendChild(css);

  function build() {
    pop = document.createElement('div');
    pop.className = 'cp'; pop.id = 'campPop';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', '2027 세종옹달샘캠프 안내');
    pop.innerHTML =
      '<div class="cp-box" tabindex="-1" style="outline:none"><button type="button" class="cp-x" aria-label="닫기"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>' +
      '<img class="cp-art" src="/assets/home/camp-2027.jpg?v=2" width="864" height="826" alt="2027 세종옹달샘캠프, 주께 가까이. 야고보서 4장 8절">' +
      '<div class="cp-side"><div class="cp-info" tabindex="0"><dl>' +
      '<div><dt>일시</dt><dd><b>2027년 1월 29일(금) – 30일(토)</b></dd></div>' +
      '<div><dt>장소</dt><dd><b>세종생명샘교회</b><small>세종특별자치시 금남면 황용1길 54-62</small></dd></div>' +
      '<div><dt>강사</dt><dd>유임근 목사, 김관성 목사<br>CCM 그룹 히노디버, 비트박서 이진영</dd></div>' +
      '<div><dt>선택 강의</dt><dd>김석현, 김명승, 문기숙, 허윤기</dd></div>' +
      '<div><dt>회비</dt><dd><span' + (second ? ' class="past"' : '') + '>1차 <b>30,000원</b> (1월 10일까지)</span><br>2차 <b>40,000원</b> (1월 11일부터 현장 등록까지)</dd></div>' +
      '</dl></div><div class="cp-act"><a class="cp-go" href="' + APPLY + '" target="_blank" rel="noopener">캠프 신청하기</a>' +
      '<div class="cp-row"><button type="button" class="cp-today">오늘 그만 보기</button><button type="button" class="cp-close">닫기</button></div></div></div></div>';
    document.body.appendChild(pop);
    pop.addEventListener('click', function (e) { if (e.target === pop) close(); });
    pop.querySelector('.cp-x').addEventListener('click', close);
    pop.querySelector('.cp-close').addEventListener('click', close);
    pop.querySelector('.cp-today').addEventListener('click', function () { try { localStorage.setItem(KEY, kst()); } catch (e) {} close(); });
    document.addEventListener('keydown', function (e) {
      if (!pop.classList.contains('on')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var f = pop.querySelectorAll('button,a,[tabindex="0"]'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === a.parentNode)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }
  function open() {
    if (!pop) build();
    last = document.activeElement;
    pop.offsetWidth;
    pop.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    pop.querySelector('.cp-box').focus({ preventScroll: true });
  }
  function close() {
    pop.classList.remove('on');
    document.documentElement.style.overflow = '';
    if (location.hash === '#camp') history.replaceState(null, '', location.pathname + location.search);
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  var hidden = null;
  try { hidden = localStorage.getItem(KEY); } catch (e) {}
  if (location.hash === '#camp') open();
  // 다른 곳(#upcoming 등)을 찾아 들어온 분은 가로막지 않음
  else if (hidden !== today && !location.hash) setTimeout(function () { if (!document.querySelector('#bsFull.open')) open(); }, 700);
  window.addEventListener('hashchange', function () { if (location.hash === '#camp') open(); });
})();
