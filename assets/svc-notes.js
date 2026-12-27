// 홈 '예배 시간' 칸 아래 작은 안내 (휴강·특별 주일 등)
// 규칙: 날짜와 문구만 여기 적으면 됩니다. 날짜가 지나면 저절로 사라집니다(한국 시간 기준).
//   svc  : sun(주일예배) · tue(화요말씀코이노니아) · thu(목요말씀코이노니아) · fri(금요기도)
//   date : 그날(YYYY-MM-DD)
//   from : (선택) 미리 보여 주기 시작할 날. 없으면 그날 하루만 보입니다.
//   text : 칸 아래 작게 보일 문구
// 화요·목요 코이노니아는 교육 페이지 일정의 휴강(data-off) 날짜도 그날 저절로 '오늘 휴강'으로 보입니다.
window.SVC_NOTES = [
  { svc: 'tue', date: '2026-12-15', text: '오늘 휴강' },
  { svc: 'sun', date: '2026-12-20', from: '2026-12-14', text: '연합예배(익산)' },
  { svc: 'tue', date: '2027-01-04', from: '2026-12-16', text: '방학 12.22 ~ 1.4' },
  { svc: 'thu', date: '2027-01-06', from: '2026-12-11', text: '방학 12.17 ~ 1.6' },
  { svc: 'fri', date: '2027-01-01', from: '2026-12-27', text: '1.1 송구영신예배로 쉼' }
];
(function () {
  var today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
  var shown = {};
  function add(svc, text) {
    var key = svc + '|' + text;
    if (shown[key] || shown[svc + '|off']) return;
    var b = document.querySelector('.svc-item[data-svc="' + svc + '"] b');
    if (!b) return;
    var s = document.createElement('small');
    s.className = 'svc-note';
    s.textContent = text;
    b.appendChild(s);
    shown[key] = 1;
    if (/휴강/.test(text)) shown[svc + '|off'] = 1;
  }
  (window.SVC_NOTES || []).forEach(function (n) {
    if (n.date && today <= n.date && today >= (n.from || n.date)) add(n.svc, n.text);
  });
  var dow = new Date(today + 'T00:00:00Z').getUTCDay();
  var svc = dow === 2 ? 'tue' : dow === 4 ? 'thu' : null;
  if (svc && !shown[svc + '|off'] && window.fetch) {
    fetch('education.html', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (h) { if (h && h.indexOf('data-date="' + today + '" data-off') >= 0) add(svc, '오늘 휴강'); })
      .catch(function () {});
  }
})();
