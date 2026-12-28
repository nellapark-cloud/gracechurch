// 콘텐츠 폴더(content/*)에 있는 실제 파일들을 그대로 읽어서
// data/manifest.json 으로 만들어주는 스크립트입니다.
// 폴더에 파일을 넣기만 하면 자동으로 자료실 목록에 나타나요.
// Netlify가 아니라 GitHub Actions가 배포할 때마다 자동으로 실행합니다.

const fs = require('fs');
const path = require('path');

const categories = [
  { key: 'faith_philosophy', dir: 'content/faith-philosophy' },
  { key: 'history_philosophy', dir: 'content/history-philosophy' },
  { key: 'common_questions', dir: 'content/common-questions' },
  { key: 'meeting_blessing', dir: 'content/meeting-blessing' },
  { key: 'bible_by_book-old', dir: 'content/bible-by-book/old-testament', pin: [
    // 구약 성경 순서대로 보이게 함
    '창세기 1부(원역사)', '창세기 2부(아브라함)', '창세기 3부(이삭과 야곱)', '창세기 4부(요셉)', '출애굽기', '레위기', '민수기', '신명기', '여호수아', '사사기', '룻기', '사무엘상', '사무엘하', '열왕기상', '열왕기하', '역대상', '역대하', '에스라', '느헤미야', '에스더', '욥기', '시편', '잠언', '전도서', '아가', '이사야', '예레미야', '예레미야애가', '에스겔', '다니엘', '호세아', '요엘', '아모스', '오바댜', '요나', '미가', '나훔', '하박국', '스바냐', '학개', '스가랴', '말라기',
  ] },
  { key: 'ot_obadiah_chapters', dir: 'content/bible-by-book/old-testament/obadiah-chapters' }, // 오바댜 개괄 강해
  { key: 'ot_haggai_chapters', dir: 'content/bible-by-book/old-testament/haggai-chapters' }, // 학개 개괄 강해
  { key: 'ot_joel_chapters', dir: 'content/bible-by-book/old-testament/joel-chapters' }, // 요엘 개괄 강해
  { key: 'ot_nahum_chapters', dir: 'content/bible-by-book/old-testament/nahum-chapters' }, // 나훔 개괄 강해
  { key: 'ot_habakkuk_chapters', dir: 'content/bible-by-book/old-testament/habakkuk-chapters' }, // 하박국 개괄 강해
  { key: 'ot_zephaniah_chapters', dir: 'content/bible-by-book/old-testament/zephaniah-chapters' }, // 스바냐 개괄 강해
  { key: 'ot_ruth_chapters', dir: 'content/bible-by-book/old-testament/ruth-chapters' }, // 룻기 개괄 강해
  { key: 'ot_jonah_chapters', dir: 'content/bible-by-book/old-testament/jonah-chapters' }, // 요나 개괄 강해
  { key: 'ot_malachi_chapters', dir: 'content/bible-by-book/old-testament/malachi-chapters' }, // 말라기 개괄 강해
  { key: 'ot_lamentations_chapters', dir: 'content/bible-by-book/old-testament/lamentations-chapters' }, // 예레미야애가 개괄 강해
  { key: 'ot_micah_chapters', dir: 'content/bible-by-book/old-testament/micah-chapters' }, // 미가 개괄 강해
  { key: 'ot_songofsongs_chapters', dir: 'content/bible-by-book/old-testament/songofsongs-chapters' }, // 아가 개괄 강해
  { key: 'ot_amos_chapters', dir: 'content/bible-by-book/old-testament/amos-chapters' }, // 아모스 개괄 강해
  { key: 'ot_esther_chapters', dir: 'content/bible-by-book/old-testament/esther-chapters' }, // 에스더 개괄 강해
  { key: 'ot_ezra_chapters', dir: 'content/bible-by-book/old-testament/ezra-chapters' }, // 에스라 개괄 강해
  { key: 'ot_nehemiah_chapters', dir: 'content/bible-by-book/old-testament/nehemiah-chapters' }, // 느헤미야 개괄 강해
  { key: 'ot_daniel_chapters', dir: 'content/bible-by-book/old-testament/daniel-chapters' }, // 다니엘 개괄 강해
  { key: 'ot_ecclesiastes_chapters', dir: 'content/bible-by-book/old-testament/ecclesiastes-chapters' }, // 전도서 개괄 강해
  { key: 'ot_hosea_chapters', dir: 'content/bible-by-book/old-testament/hosea-chapters' }, // 호세아 개괄 강해
  { key: 'ot_zechariah_chapters', dir: 'content/bible-by-book/old-testament/zechariah-chapters' }, // 스가랴 개괄 강해
  { key: 'ot_joshua_chapters', dir: 'content/bible-by-book/old-testament/joshua-chapters' }, // 여호수아 개괄 강해
  { key: 'ot_judges_chapters', dir: 'content/bible-by-book/old-testament/judges-chapters' }, // 사사기 개괄 강해
  { key: 'ot_1samuel_chapters', dir: 'content/bible-by-book/old-testament/1samuel-chapters' }, // 사무엘상 개괄 강해
  { key: 'ot_2samuel_chapters', dir: 'content/bible-by-book/old-testament/2samuel-chapters' }, // 사무엘하 개괄 강해
  { key: 'ot_1kings_chapters', dir: 'content/bible-by-book/old-testament/1kings-chapters' }, // 열왕기상 개괄 강해
  { key: 'ot_2kings_chapters', dir: 'content/bible-by-book/old-testament/2kings-chapters' }, // 열왕기하 개괄 강해
  { key: 'ot_1chronicles_chapters', dir: 'content/bible-by-book/old-testament/1chronicles-chapters' }, // 역대상 개괄 강해
  { key: 'ot_2chronicles_chapters', dir: 'content/bible-by-book/old-testament/2chronicles-chapters' }, // 역대하 개괄 강해
  { key: 'ot_leviticus_chapters', dir: 'content/bible-by-book/old-testament/leviticus-chapters' }, // 레위기 개괄 강해
  { key: 'ot_numbers_chapters', dir: 'content/bible-by-book/old-testament/numbers-chapters' }, // 민수기 개괄 강해
  { key: 'ot_deuteronomy_chapters', dir: 'content/bible-by-book/old-testament/deuteronomy-chapters' }, // 신명기 개괄 강해
  { key: 'ot_exodus_chapters', dir: 'content/bible-by-book/old-testament/exodus-chapters' }, // 출애굽기 개괄 강해
  { key: 'ot_genesis_chapters', dir: 'content/bible-by-book/old-testament/genesis-chapters' }, // 창세기 개괄 강해
  { key: 'ot_proverbs_chapters', dir: 'content/bible-by-book/old-testament/proverbs-chapters' }, // 잠언 개괄 강해
  { key: 'ot_job_chapters', dir: 'content/bible-by-book/old-testament/job-chapters' }, // 욥기 개괄 강해
  { key: 'ot_jeremiah_chapters', dir: 'content/bible-by-book/old-testament/jeremiah-chapters' }, // 예레미야 개괄 강해
  { key: 'ot_ezekiel_chapters', dir: 'content/bible-by-book/old-testament/ezekiel-chapters' }, // 에스겔 개괄 강해
  { key: 'ot_isaiah_chapters', dir: 'content/bible-by-book/old-testament/isaiah-chapters' }, // 이사야 개괄 강해
  { key: 'ot_psalms_chapters', dir: 'content/bible-by-book/old-testament/psalms-chapters' }, // 시편 개괄 강해
  { key: 'judges_detailed', dir: 'content/bible-by-book/old-testament/judges-detailed' },
  { key: 'haggai_detailed', dir: 'content/bible-by-book/old-testament/haggai-detailed' },
  { key: 'bible_by_book-new', dir: 'content/bible-by-book/new-testament', pin: ['마태복음','마가복음','누가복음','요한복음','사도행전','로마서','고린도전서','고린도후서','갈라디아서','에베소서','빌립보서','골로새서','데살로니가전서','데살로니가후서','디모데전서','디모데후서','디도서','빌레몬서','히브리서','야고보서','베드로전서','베드로후서','요한1서','요한2서','요한3서','유다서','요한계시록'] }, // 신약 성경 순서대로
  { key: 'romans_chapters', dir: 'content/bible-by-book/new-testament/romans-chapters' },
  { key: 'corinthians1_chapters', dir: 'content/bible-by-book/new-testament/1corinthians-chapters' },
  { key: 'corinthians2_chapters', dir: 'content/bible-by-book/new-testament/2corinthians-chapters' },
  { key: 'galatians_chapters', dir: 'content/bible-by-book/new-testament/galatians-chapters' },
  { key: 'romans_detailed', dir: 'content/bible-by-book/new-testament/romans-detailed' },
  { key: 'revelation_detailed', dir: 'content/bible-by-book/new-testament/revelation-detailed' },
  { key: 'ephesians_chapters', dir: 'content/bible-by-book/new-testament/ephesians-chapters' },
  { key: 'philippians_chapters', dir: 'content/bible-by-book/new-testament/philippians-chapters' },
  { key: 'colossians_chapters', dir: 'content/bible-by-book/new-testament/colossians-chapters' },
  { key: 'thessalonians1_chapters', dir: 'content/bible-by-book/new-testament/1thessalonians-chapters' },
  { key: 'thessalonians2_chapters', dir: 'content/bible-by-book/new-testament/2thessalonians-chapters' },
  { key: 'timothy1_chapters', dir: 'content/bible-by-book/new-testament/1timothy-chapters' },
  { key: 'timothy2_chapters', dir: 'content/bible-by-book/new-testament/2timothy-chapters' },
  { key: 'titus_chapters', dir: 'content/bible-by-book/new-testament/titus-chapters' },
  { key: 'philemon_chapters', dir: 'content/bible-by-book/new-testament/philemon-chapters' },
  { key: 'hebrews_chapters', dir: 'content/bible-by-book/new-testament/hebrews-chapters' },
  { key: 'james_chapters', dir: 'content/bible-by-book/new-testament/james-chapters' },
  { key: 'peter1_chapters', dir: 'content/bible-by-book/new-testament/1peter-chapters' },
  { key: 'peter2_chapters', dir: 'content/bible-by-book/new-testament/2peter-chapters' },
  { key: 'john1_chapters', dir: 'content/bible-by-book/new-testament/1john-chapters' },
  { key: 'john2_chapters', dir: 'content/bible-by-book/new-testament/2john-chapters' },
  { key: 'john3_chapters', dir: 'content/bible-by-book/new-testament/3john-chapters' },
  { key: 'jude_chapters', dir: 'content/bible-by-book/new-testament/jude-chapters' },
  { key: 'revelation_chapters', dir: 'content/bible-by-book/new-testament/revelation-chapters' },
  { key: 'mark_chapters', dir: 'content/bible-by-book/new-testament/mark-chapters' },
  { key: 'john_chapters', dir: 'content/bible-by-book/new-testament/john-chapters' },
  { key: 'ephesians_detailed', dir: 'content/bible-by-book/new-testament/ephesians-detailed' },
  { key: 'philippians_detailed', dir: 'content/bible-by-book/new-testament/philippians-detailed' },
  { key: 'obadiah_detailed', dir: 'content/bible-by-book/old-testament/obadiah-detailed' }, // 오바댜 세부 강해
  { key: 'philemon_detailed', dir: 'content/bible-by-book/new-testament/philemon-detailed' }, // 빌레몬서 세부 강해
  { key: 'john2_detailed', dir: 'content/bible-by-book/new-testament/2john-detailed' }, // 요한2서 세부 강해
  { key: 'john3_detailed', dir: 'content/bible-by-book/new-testament/3john-detailed' }, // 요한3서 세부 강해
  { key: 'jude_detailed', dir: 'content/bible-by-book/new-testament/jude-detailed' }, // 유다서 세부 강해
  { key: 'titus_detailed', dir: 'content/bible-by-book/new-testament/titus-detailed' }, // 디도서 세부 강해
  { key: 'thessalonians2_detailed', dir: 'content/bible-by-book/new-testament/2thessalonians-detailed' }, // 데살로니가후서 세부 강해
  { key: 'peter2_detailed', dir: 'content/bible-by-book/new-testament/2peter-detailed' }, // 베드로후서 세부 강해
  { key: 'joel_detailed', dir: 'content/bible-by-book/old-testament/joel-detailed' }, // 요엘 세부 강해
  { key: 'nahum_detailed', dir: 'content/bible-by-book/old-testament/nahum-detailed' }, // 나훔 세부 강해
  { key: 'habakkuk_detailed', dir: 'content/bible-by-book/old-testament/habakkuk-detailed' }, // 하박국 세부 강해
  { key: 'zephaniah_detailed', dir: 'content/bible-by-book/old-testament/zephaniah-detailed' }, // 스바냐 세부 강해
  { key: 'ruth_detailed', dir: 'content/bible-by-book/old-testament/ruth-detailed' }, // 룻기 세부 강해
  { key: 'jonah_detailed', dir: 'content/bible-by-book/old-testament/jonah-detailed' }, // 요나 세부 강해
  { key: 'malachi_detailed', dir: 'content/bible-by-book/old-testament/malachi-detailed' }, // 말라기 세부 강해
  { key: 'colossians_detailed', dir: 'content/bible-by-book/new-testament/colossians-detailed' }, // 골로새서 세부 강해
  { key: 'timothy2_detailed', dir: 'content/bible-by-book/new-testament/2timothy-detailed' }, // 디모데후서 세부 강해
  { key: 'lamentations_detailed', dir: 'content/bible-by-book/old-testament/lamentations-detailed' }, // 예레미야애가 세부 강해
  { key: 'thessalonians1_detailed', dir: 'content/bible-by-book/new-testament/1thessalonians-detailed' }, // 데살로니가전서 세부 강해
  { key: 'james_detailed', dir: 'content/bible-by-book/new-testament/james-detailed' }, // 야고보서 세부 강해
  { key: 'peter1_detailed', dir: 'content/bible-by-book/new-testament/1peter-detailed' }, // 베드로전서 세부 강해
  { key: 'john1_detailed', dir: 'content/bible-by-book/new-testament/1john-detailed' }, // 요한1서 세부 강해
  { key: 'galatians_detailed', dir: 'content/bible-by-book/new-testament/galatians-detailed' }, // 갈라디아서 세부 강해
  { key: 'timothy1_detailed', dir: 'content/bible-by-book/new-testament/1timothy-detailed' }, // 디모데전서 세부 강해
  { key: 'micah_detailed', dir: 'content/bible-by-book/old-testament/micah-detailed' }, // 미가 세부 강해
  { key: 'songofsongs_detailed', dir: 'content/bible-by-book/old-testament/songofsongs-detailed' }, // 아가 세부 강해
  { key: 'amos_detailed', dir: 'content/bible-by-book/old-testament/amos-detailed' }, // 아모스 세부 강해
  { key: 'esther_detailed', dir: 'content/bible-by-book/old-testament/esther-detailed' }, // 에스더 세부 강해
  { key: 'ezra_detailed', dir: 'content/bible-by-book/old-testament/ezra-detailed' }, // 에스라 세부 강해
  { key: 'daniel_detailed', dir: 'content/bible-by-book/old-testament/daniel-detailed' }, // 다니엘 세부 강해
  { key: 'ecclesiastes_detailed', dir: 'content/bible-by-book/old-testament/ecclesiastes-detailed' }, // 전도서 세부 강해
  { key: 'nehemiah_detailed', dir: 'content/bible-by-book/old-testament/nehemiah-detailed' }, // 느헤미야 세부 강해
  { key: 'corinthians2_detailed', dir: 'content/bible-by-book/new-testament/2corinthians-detailed' }, // 고린도후서 세부 강해
  { key: 'hosea_detailed', dir: 'content/bible-by-book/old-testament/hosea-detailed' }, // 호세아 세부 강해
  { key: 'zechariah_detailed', dir: 'content/bible-by-book/old-testament/zechariah-detailed' }, // 스가랴 세부 강해
  { key: 'hebrews_detailed', dir: 'content/bible-by-book/new-testament/hebrews-detailed' }, // 히브리서 세부 강해
  { key: 'corinthians1_detailed', dir: 'content/bible-by-book/new-testament/1corinthians-detailed' }, // 고린도전서 세부 강해
  { key: 'mark_detailed', dir: 'content/bible-by-book/new-testament/mark-detailed' }, // 마가복음 세부 강해
  { key: 'john_detailed', dir: 'content/bible-by-book/new-testament/john-detailed' }, // 요한복음 세부 강해
  { key: 'matthew_detailed', dir: 'content/bible-by-book/new-testament/matthew-detailed' }, // 마태복음 세부 강해
  { key: 'luke_detailed', dir: 'content/bible-by-book/new-testament/luke-detailed' }, // 누가복음 세부 강해
  { key: 'acts_detailed', dir: 'content/bible-by-book/new-testament/acts-detailed' }, // 사도행전 세부 강해
  { key: 'joshua_detailed', dir: 'content/bible-by-book/old-testament/joshua-detailed' }, // 여호수아 세부 강해
  { key: 'samuel2_detailed', dir: 'content/bible-by-book/old-testament/2samuel-detailed' }, // 사무엘하 세부 강해
  { key: 'kings1_detailed', dir: 'content/bible-by-book/old-testament/1kings-detailed' }, // 열왕기상 세부 강해
  { key: 'kings2_detailed', dir: 'content/bible-by-book/old-testament/2kings-detailed' }, // 열왕기하 세부 강해
  { key: 'leviticus_detailed', dir: 'content/bible-by-book/old-testament/leviticus-detailed' }, // 레위기 세부 강해
  { key: 'chronicles1_detailed', dir: 'content/bible-by-book/old-testament/1chronicles-detailed' }, // 역대상 세부 강해
  { key: 'samuel1_detailed', dir: 'content/bible-by-book/old-testament/1samuel-detailed' }, // 사무엘상 세부 강해
  { key: 'proverbs_detailed', dir: 'content/bible-by-book/old-testament/proverbs-detailed' }, // 잠언 세부 강해
  { key: 'deuteronomy_detailed', dir: 'content/bible-by-book/old-testament/deuteronomy-detailed' }, // 신명기 세부 강해
  { key: 'numbers_detailed', dir: 'content/bible-by-book/old-testament/numbers-detailed' }, // 민수기 세부 강해
  { key: 'chronicles2_detailed', dir: 'content/bible-by-book/old-testament/2chronicles-detailed' }, // 역대하 세부 강해
  { key: 'exodus_detailed', dir: 'content/bible-by-book/old-testament/exodus-detailed' }, // 출애굽기 세부 강해
  { key: 'job_detailed', dir: 'content/bible-by-book/old-testament/job-detailed' }, // 욥기 세부 강해
  { key: 'ezekiel_detailed', dir: 'content/bible-by-book/old-testament/ezekiel-detailed' }, // 에스겔 세부 강해
  { key: 'genesis_detailed', dir: 'content/bible-by-book/old-testament/genesis-detailed' }, // 창세기 세부 강해
  { key: 'jeremiah_detailed', dir: 'content/bible-by-book/old-testament/jeremiah-detailed' }, // 예레미야 세부 강해
  { key: 'isaiah_detailed', dir: 'content/bible-by-book/old-testament/isaiah-detailed' }, // 이사야 세부 강해
  { key: 'psalms_detailed', dir: 'content/bible-by-book/old-testament/psalms-detailed' }, // 시편 세부 강해
  { key: 'people_places', dir: 'content/bible-by-book/people-places', pin: ['성경에서 꼭 알아야 할 인물과 지명, 함께 읽기'] }, // 꼭 알아야 할 인물 100 · 지명 100
  { key: 'bible_by_person', dir: 'content/bible-by-book/bible-by-person' },
  { key: 'bible_hidden_stories', dir: 'content/bible-by-book/hidden-stories', bookLabel: true },
  { key: 'backstreet_stories', dir: 'content/bible-by-book/backstreet-stories' }, // 성경의 뒷골목 이야기 1000선
  { key: 'bible_qt', dir: 'content/bible-by-book/qt' },
  { key: 'bible_history', dir: 'content/bible-by-book/bible-history' },
  { key: 'newcomers', dir: 'content/newcomers', pin: ['함께 걷는 믿음의 첫걸음'], hide: ['새가족 양육 교재(english)', '新しい家族 養育教材(JA)'] },
  { key: 'baptism_training', dir: 'content/baptism-training' },
  { key: 'mokjang', dir: 'content/mokjang' },
  { key: 'baptist_history', dir: 'content/baptist-history', pin: ['침례교회사 입문 20강', '침례교 약사', '침례교 약사 관련 영상', '개신교의 역사와 교단', '한국 독립교회 연합체'],
    hide: ['침례교회사chapter01', '침례교회사chapter02', '침례교회사chapter03', '침례교회사chapter04', '침례교회사chapter05', '침례교회사chapter06', '침례교회사chapter07', '침례교회사chapter08', '침례교회사chapter09', '침례교회사chapter10', '침례교회사chapter11', '침례교회사chapter12', '침례교회사chapter13', '침례교회사chapter14', '침례교회사chapter15', '침례교회사chapter16', '침례교회사chapter17', '침례교회사chapter18', '침례교회사chapter19', '침례교회사chapter20'] }, // 20강은 한 페이지로 묶음(옛 주소는 그 강으로 이어짐)
  { key: 'worship_training', dir: 'content/worship-training' },
  { key: 'events', dir: 'content/events', desc: true },
  { key: 'admin_forms', dir: 'content/admin-forms' },
  { key: 'admin_minutes', dir: 'content/admin-minutes' },
  { key: 'officer_training', dir: 'content/servant-leaders' },
  { key: 'bible_study', dir: 'content/bible-study' },
  { key: 'bible_study_meditation', dir: 'content/bible-study/극동방송 칼럼' },
];

function langPriority(rawName) {
  const name = rawName.normalize('NFC');
  // 한국어 -> 영어 -> 스페인어 -> 일본어 -> 중국어 순서로 정렬하기 위한 우선순위
  if (/[\uac00-\ud7a3]/.test(name)) return 0;                                    // 한국어
  if (/[ñÑ¿¡áéíóúÁÉÍÓÚü]/.test(name)) return 2;                                 // 스페인어(특수문자)
  if (/\b(del|bendici[oó]n|encuentro)\b/i.test(name)) return 2;                  // 스페인어(단어)
  if (/[\u3040-\u30ff]/.test(name)) return 3;                                    // 일본어
  if (/[\u4e00-\u9fff]/.test(name)) return 4;                                    // 중국어
  if (/[A-Za-z]/.test(name)) return 1;                                           // 영어
  return 5;
}

function naturalCompare(a, b) {
  // 제목 맨 앞의 번호를 기준으로 정렬 (1, 2, 3 ... 10, 11, 12 순서가 되도록)
  // "49-1"처럼 붙임 번호가 있으면 49 바로 다음에 오도록 처리
  const ma = a.match(/^(\d+)(?:-(\d+))?/);
  const mb = b.match(/^(\d+)(?:-(\d+))?/);
  if (ma && mb) {
    const numA = parseInt(ma[1], 10);
    const numB = parseInt(mb[1], 10);
    if (numA !== numB) return numA - numB;
    const subA = ma[2] ? parseInt(ma[2], 10) : 0;
    const subB = mb[2] ? parseInt(mb[2], 10) : 0;
    if (subA !== subB) return subA - subB;
  }
  return a.localeCompare(b, 'ko');
}

function listDocs(dir, withFlags, pin, desc) {
  const full = path.join(__dirname, dir);
  let files = [];
  try {
    files = fs.readdirSync(full).filter((f) => {
      if (f.startsWith('.')) return false;
      if (f.toLowerCase().startsWith('example')) return false;
      if (/^readme(\.[a-z0-9]+)?$/i.test(f)) return false; // README 파일은 항상 목록에서 제외
      if (/^og([-_.]|$)/i.test(f)) return false; // 링크 미리보기(OG) 이미지 파일은 목록에서 제외
      const stat = fs.statSync(path.join(full, f));
      return stat.isFile();
    });
  } catch (e) {
    files = [];
  }
  const items = files.map((f) => {
    const ext = path.extname(f).replace('.', '').toUpperCase();
    const name = path.basename(f, path.extname(f));
    let file = dir + '/' + f;
    let tag = ext;
    if (ext === 'TXT' || ext === 'MD') {
      try {
        const content = fs.readFileSync(path.join(full, f), 'utf8').trim();
        if (/^https?:\/\//i.test(content)) {
          file = content;
          tag = /youtube\.com|youtu\.be/i.test(content) ? '유튜브' : '링크';
        }
      } catch (e) {
        // 파일을 못 읽으면 그냥 파일 자체를 링크로 둠
      }
    }
    return {
      title: name,
      tag,
      meta: '',
      file,
      _priority: withFlags ? langPriority(name) : null,
    };
  });

  if (withFlags) {
    items.sort((a, b) => a._priority - b._priority);
  } else if (desc) {
    items.sort((a, b) => naturalCompare(b.title, a.title));
  } else {
    items.sort((a, b) => naturalCompare(a.title, b.title));
  }
  items.forEach((it) => { delete it._priority; });

  if (pin && pin.length) {
    // 지정한 제목의 자료를 목록 맨 앞으로 고정 노출 (macOS는 파일명을 NFD로
    // 저장하므로 비교 전에 NFC로 정규화)
    const normalizedPin = pin.map((p) => p.normalize('NFC'));
    items.sort((a, b) => {
      const pa = normalizedPin.indexOf(a.title.normalize('NFC'));
      const pb = normalizedPin.indexOf(b.title.normalize('NFC'));
      if (pa === -1 && pb === -1) return 0;
      if (pa === -1) return 1;
      if (pb === -1) return -1;
      return pa - pb;
    });
  }

  return items;
}

const manifest = {};
// "1. 창세기 동산에서..." → "1. 창세기 | 동산에서..." 처럼 책 이름 뒤에 구분선을 넣어
// 목록에서 어느 책의 이야기인지 한눈에 보이게 함 (파일 이름은 그대로 둠)
function addBookLabel(title) {
  const t = title.normalize('NFC');
  if (t.includes('|')) return t;
  return t.replace(/^(\d+(?:-\d+)?\.\s*)(\S+)\s+/, '$1$2 | ');
}

categories.forEach(({ key, dir, pin, desc, bookLabel, hide }) => {
  manifest[key] = listDocs(dir, key === 'meeting_blessing', pin, desc);
  if (hide && hide.length) {
    // 다른 언어판처럼 본문 안에서 언어를 골라 들어가는 자료는 목록에서 빼고 한 장만 보여 줌
    const h = hide.map((t) => t.normalize('NFC'));
    manifest[key] = manifest[key].filter((it) => h.indexOf(it.title.normalize('NFC')) === -1);
  }
  if (bookLabel) {
    manifest[key].forEach((it) => { it.title = addBookLabel(it.title); });
  }
});

fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(__dirname, 'data', 'manifest.json'),
  JSON.stringify(manifest, null, 2)
);

console.log('manifest.json 생성 완료:', manifest);
