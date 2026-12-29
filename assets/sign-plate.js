// 홈 첫 화면 문패(간판)
// 한국 시간 기준으로 계산합니다(방문자 기기 시간대와 상관없음).
// 1) 모임 시간에는 "진행 중" 안내를 보여 줍니다(LIVE).
//    휴강하는 날(off)에는 그 시간에 휴강 안내를 보여 줍니다.
// 2) 그 밖의 시간에는 주일 말씀(날짜 · 제목 · 본문 · 절기)을 보여 줍니다.
//    월~수: 지난 주일 말씀 / 목·금·토(설교 3일 전부터): 다가오는 주일 말씀 / 주일: 그날 말씀
//    다가오는 주일 말씀이 아직 없으면 지난 주일 말씀을 그대로 보여 줍니다.
// 말씀 목록은 주보 페이지(bulletin.html)와 assets/sermons-data.js에서 가져옵니다.
(function (root) {
  var D = 864e5;
  // day: 0=주일 1=월 2=화 3=수 4=목 5=금 6=토
  var LIVE = [
    { day: 2, start: '19:30', end: '21:00', lines: ['화요말씀코이노니아가', '진행 중입니다'],
      off: { '2026-12-15': { lines: ['오늘 화요말씀코이노니아는', '쉬어 갑니다'], sub: '1월 5일에 이어서 나눠요' },
             '2026-12-22': { lines: ['화요말씀코이노니아는', '12월 방학입니다'], sub: '1월 5일에 다시 만나요' },
             '2026-12-29': { lines: ['화요말씀코이노니아는', '12월 방학입니다'], sub: '1월 5일에 다시 만나요' } } },
    { day: 4, start: '22:00', end: '23:00', lines: ['구글 미트로', '목요말씀코이노니아가', '진행 중입니다'],
      off: { '2026-12-17': { lines: ['목요말씀코이노니아는', '12월 방학입니다'], sub: '1월 7일에 다시 만나요' },
             '2026-12-24': { lines: ['목요말씀코이노니아는', '12월 방학입니다'], sub: '1월 7일에 다시 만나요' },
             '2026-12-31': { lines: ['오늘 밤 11시', '송구영신예배가 있습니다'], sub: '너는 작지 아니하다 · 미가 5:2' } } },
    { day: 5, start: '21:00', end: '22:00', lines: ['금요기도회가', '진행 중입니다'],
      off: { '2027-01-01': { lines: ['오늘 금요기도회는', '쉬어 갑니다'], sub: '송구영신예배로 함께 모였어요' } } }
  ];
  function toMin(hm) { var p = hm.split(':'); return +p[0] * 60 + +p[1]; }
  function korea(ms) {
    var k = new Date(ms + 9 * 36e5);
    return { day: k.getUTCDay(), min: k.getUTCHours() * 60 + k.getUTCMinutes(),
      date: Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()) };
  }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function md(isoDate) { var p = isoDate.split('-'); return p[1] + '.' + p[2]; }

  function pick(ms, list) {
    var n = korea(ms);
    for (var i = 0; i < LIVE.length; i++) {
      var s = LIVE[i];
      if (s.day === n.day && n.min >= toMin(s.start) && n.min < toMin(s.end)) {
        var o = s.off && s.off[iso(n.date)];
        if (o) return { live: true, off: true, date: md(iso(n.date)), lines: o.lines, sub: o.sub || '' };
        return { live: true, date: md(iso(n.date)), lines: s.lines, sub: s.sub || '' };
      }
    }
    var last = iso(n.date - n.day * D);              // 지난(또는 오늘) 주일
    var target = n.day >= 4 ? iso(n.date + (7 - n.day) * D) : last;
    var by = {};
    list.forEach(function (e) { if (e && e.date && e.title && !by[e.date]) by[e.date] = e; });
    var today = iso(n.date), e = null;
    list.forEach(function (x) { if (!e && x && x.from && x.title && x.from <= today && today <= x.date) e = x; });
    e = e || by[target] || by[last];
    if (!e) { // 가장 가까운 지난 말씀
      var past = Object.keys(by).filter(function (d) { return d <= target; }).sort();
      e = past.length ? by[past[past.length - 1]] : null;
    }
    return e ? { live: false, date: md(e.date), title: e.title, ref: e.ref || '', season: e.season || '' } : null;
  }

  function parseBulletin(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html'), out = [];
    doc.querySelectorAll('a.jb-row').forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/(\d{4})(\d{2})(\d{2})\.html/);
      var t = a.querySelector('.jb-title');
      if (!m || !t) return;
      var c = t.cloneNode(true); c.querySelectorAll('.jb-new').forEach(function (x) { x.remove(); });
      var note = a.querySelector('.jb-note2'), ref = a.querySelector('.jb-ref');
      out.push({ date: m[1] + '-' + m[2] + '-' + m[3], title: c.textContent.trim(),
        ref: ref ? ref.textContent.trim() : '', season: note ? note.textContent.trim() : '' });
    });
    return out;
  }

  function el(tag, cls, text) { var x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; }

  function render(p) {
    var wrap = document.querySelector('.signwrap'), plate = wrap && wrap.querySelector('.plate');
    if (!plate || !p) return;
    plate.querySelectorAll('small,strong,span,em,br').forEach(function (x) { x.remove(); });
    plate.classList.toggle('is-live', !!p.live && !p.off);
    var sm = el('small', null, p.date);
    if (p.live && !p.off) sm.insertBefore(el('b', 'live-dot'), sm.firstChild);
    plate.appendChild(sm);
    if (p.live) {
      var st = el('strong');
      p.lines.forEach(function (l, i) { if (i) st.appendChild(document.createElement('br')); st.appendChild(document.createTextNode(l)); });
      plate.appendChild(st);
      if (p.sub) plate.appendChild(el('span', null, p.sub));
      wrap.setAttribute('aria-label', p.lines.join(' '));
    } else {
      plate.appendChild(el('strong', null, p.title));
      if (p.ref) plate.appendChild(el('span', null, p.ref));
      if (p.season) plate.appendChild(el('em', null, p.season));
      wrap.setAttribute('aria-label', p.date + ' 말씀: ' + p.title + (p.ref ? ', ' + p.ref : ''));
    }
  }

  var api = { pick: pick, LIVE: LIVE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var list = (root.GRACE_SERMONS || []).slice();
  function update() { render(pick(Date.now(), list)); }
  update();
  if (root.fetch && root.DOMParser) {
    fetch('bulletin.html', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (h) { if (h) { list = list.concat(parseBulletin(h)); update(); } })
      .catch(function () {});
  }
  setInterval(update, 60 * 1000);
})(typeof window !== 'undefined' ? window : this);
