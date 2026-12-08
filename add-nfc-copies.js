// 맥에서 올린 파일은 한글 이름이 "풀어쓴 방식(NFD)"으로 저장되어,
// 일반적으로 쓰는 한글 주소(NFC)로 링크하면 열리지 않습니다.
// 배포할 때 NFD 이름의 파일마다 NFC 이름의 사본을 함께 만들어
// 어느 방식으로 링크해도 열리게 합니다. (저장소 파일은 그대로 둠)
const fs = require('fs');
const path = require('path');

const SKIP = new Set(['.git', '.github', 'node_modules']);
let made = 0;

(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) { walk(full); continue; }
    const nfc = full.normalize('NFC');
    if (nfc === full || fs.existsSync(nfc)) continue;
    fs.mkdirSync(path.dirname(nfc), { recursive: true });
    fs.copyFileSync(full, nfc);
    made++;
  }
})('.');

console.log('NFC 사본 ' + made + '개 생성');
