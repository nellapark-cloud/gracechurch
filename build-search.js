// 자료실 본문 검색용 색인(data/search.json)을 만듭니다.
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
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/search.json', JSON.stringify(docs));
console.log('search index:', docs.length, 'docs,', Math.round(fs.statSync('data/search.json').size / 1024), 'KB');
