// 자료실 본문 검색용 색인(data/s)을 만듭니다.
// content 폴더의 모든 HTML 자료에서 글자만 뽑아, 제목뿐 아니라 본문 속 낱말로도 찾을 수 있게 합니다.
// GitHub Actions가 배포할 때마다 자동으로 실행합니다. (주보·목장 나눔지는 공개하지 않으므로 빼고 만듭니다)
const fs = require('fs');
const path = require('path');

const SKIP = ['content/bulletin', 'content/mokjang-sharing'];
const MAX = 40000; // 자료 한 편에서 색인에 넣는 최대 글자 수

function walk(dir, out) {
  let list = [];
  try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return out; }
  for (const d of list) {
    const p = dir + '/' + d.name;
    if (SKIP.some((s) => p.normalize('NFC').startsWith(s))) continue;
    if (d.isDirectory()) walk(p, out);
    else if (/\.html?$/i.test(d.name)) out.push(p);
  }
  return out;
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };
function toText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr|section|article|blockquote)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => (ENT[n.toLowerCase()] !== undefined ? ENT[n.toLowerCase()] : ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

const docs = [];
for (const f of walk('content', [])) {
  let html = '';
  try { html = fs.readFileSync(f, 'utf8'); } catch (e) { continue; }
  // 옮겨 간 옛 주소(이어 주는 페이지)는 색인에서 빼고, 여러 편을 한데 묶은 페이지는 끝까지 색인
  if (/<meta[^>]+name="gc-moved"/i.test(html)) continue;
  const full = /<meta[^>]+name="gc-search-full"/i.test(html);
  let text = toText(html);
  if (text.length > (full ? MAX * 6 : MAX)) text = text.slice(0, full ? MAX * 6 : MAX);
  docs.push({ p: f.normalize('NFC'), t: text.normalize('NFC') });
}
// ── 검색 조각 만들기 ──
// 한 덩어리(수십 MB)로 만들면 받느라 검색이 멈추므로, 두 글자씩 쪼갠 목록을 여러 작은 파일로 나눕니다.
//   data/s/docs.json : 자료 주소 목록과 판 번호(v)
//   data/s/g/N.json  : 두 글자 → 그 글자가 든 자료 번호(앞 번호와의 차이, 36진수)와 나온 횟수
//   data/s/t/N.txt   : 자료 한 편의 글 (미리보기 문장용)
// 글자 다듬기(norm)와 조각 번호(bucket)는 archive.html의 검색 코드와 똑같아야 합니다.
const BUCKETS = 4096;
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}:]+/gu, '');
const bucket = (g) => ((g.charCodeAt(0) * 31 + g.charCodeAt(1)) * 2654435761 >>> 0) % BUCKETS;
fs.rmSync('data/s', { recursive: true, force: true });
fs.mkdirSync('data/s/g', { recursive: true });
fs.mkdirSync('data/s/t', { recursive: true });
const shards = Array.from({ length: BUCKETS }, () => new Map());
docs.forEach((d, id) => {
  const n = norm(d.t), cnt = new Map();
  for (let i = 0; i + 1 < n.length; i++) { const g = n[i] + n[i + 1]; cnt.set(g, (cnt.get(g) || 0) + 1); }
  for (const [g, c] of cnt) {
    const m = shards[bucket(g)], e = m.get(g) || { last: 0, out: [] };
    e.out.push((id - e.last).toString(36) + (c > 1 ? '.' + Math.min(c, 999).toString(36) : ''));
    e.last = id; m.set(g, e);
  }
  fs.writeFileSync('data/s/t/' + id + '.txt', d.t);
});
let size = 0;
shards.forEach((m, i) => {
  const o = {}; for (const [g, e] of m) o[g] = e.out.join(',');
  const j = JSON.stringify(o); size += j.length; fs.writeFileSync('data/s/g/' + i + '.json', j);
});
fs.writeFileSync('data/s/docs.json', JSON.stringify({ v: Date.now().toString(36), d: docs.map((d) => d.p) }));
console.log('search index:', docs.length, 'docs,', BUCKETS, 'shards,', Math.round(size / 1024 / BUCKETS), 'KB avg');
