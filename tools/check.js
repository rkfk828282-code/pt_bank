#!/usr/bin/env node
/* 피티뱅크 데이터 검사 (머지 안전장치)
   사용법: node tools/check.js            -> 검사만
           node tools/check.js --save     -> 검사 통과 시 현재 문제 id 스냅샷 저장
   검사 내용:
   - 보기 5개, 정답 인덱스 범위, OX 정답 0/1, 빈 문제/해설
   - src 가 SOURCES 목록에 있는지, subj 가 SUBJ 목록에 있는지
   - id 중복
   - 스냅샷(tools/ids-snapshot.json)에 있던 기존 문제 id 가 사라졌거나
     다른 문제로 바뀌었는지 (= 오답노트·북마크 어긋남 방지)
*/
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.dirname(__dirname), SRC = path.join(ROOT, 'src');
const SNAP = path.join(__dirname, 'ids-snapshot.json');

const build = fs.readFileSync(path.join(__dirname, 'build.py'), 'utf8');
const files = JSON.parse(build.match(/DATA_FILES\s*=\s*(\[[^\]]*\])/)[1].replace(/'/g, '"'));
const html = fs.readFileSync(path.join(SRC, 'pt-quiz.src.html'), 'utf8');
const grab = name => {
  const m = html.match(new RegExp('const ' + name + '=(\\[[\\s\\S]*?\\n\\]);'));
  if (!m) throw new Error(name + ' 를 pt-quiz.src.html 에서 찾지 못함');
  return vm.runInNewContext(m[1]);
};
const SUBJ = grab('SUBJ'), SOURCES = grab('SOURCES');

const ctx = { QUESTIONS: [], OX: [], KEYWORDS: [], LESSONS: [] };
vm.createContext(ctx);
const errs = [], warns = [];
const ownDataFiles = fs.readdirSync(SRC).filter(f => /^data-.*\.js$/.test(f));
for (const f of ownDataFiles) if (!files.includes(f)) errs.push(`${f} 가 build.py DATA_FILES 에 없음 (빌드에 안 들어감)`);
if (files[files.length - 1] !== 'data-zshuffle.js') errs.push('data-zshuffle.js 가 DATA_FILES 마지막이 아님');
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { errs.push(`${f}: 문법/실행 오류 — ${e.message}`); }
}
const { QUESTIONS, OX, KEYWORDS, LESSONS } = ctx;
const srcIds = new Set(SOURCES.map(s => s.id)), subjs = new Set(SUBJ.map(s => s.full));
const seen = new Map(), missingImg = new Set();
const tag = it => `[${it.id}] ${String(it.q || it.term || it.title || '').slice(0, 40)}`;

for (const [kind, list] of [['문제', QUESTIONS], ['OX', OX], ['카드', KEYWORDS], ['레슨', LESSONS]]) {
  for (const it of list) {
    if (!it.id) { errs.push(`${kind}: id 없음 ${tag(it)}`); continue; }
    if (seen.has(it.id)) errs.push(`id 중복: ${it.id}`); seen.set(it.id, it);
    if (!subjs.has(it.subj)) errs.push(`과목 이름이 SUBJ 에 없음 "${it.subj}" ${tag(it)}`);
    if (it.src && !srcIds.has(it.src)) errs.push(`src "${it.src}" 가 SOURCES 에 없음 ${tag(it)}`);
    if (kind === '문제') {
      if (!it.q) errs.push(`문제 내용 비어있음 ${tag(it)}`);
      if (it.type === 'essay' || it.type === 'short') continue;
      if (!Array.isArray(it.opts) || it.opts.length < 2) errs.push(`보기가 없음 ${tag(it)}`);
      else {
        if (it.opts.length !== 5) warns.push(`보기 ${it.opts.length}개 (보통 5개) ${tag(it)}`);
        if (!(Number.isInteger(it.ans) && it.ans >= 0 && it.ans < it.opts.length)) errs.push(`정답 인덱스 ${it.ans} 범위 밖 ${tag(it)}`);
        if (new Set(it.opts).size !== it.opts.length) warns.push(`보기 중복 ${tag(it)}`);
      }
      if (!it.exp) warns.push(`해설 없음 ${tag(it)}`);
      if (it.img && !fs.existsSync(path.join(ROOT, 'pwa', it.img))) missingImg.add(it.img);
    }
    if (kind === 'OX' && !(it.ans === 0 || it.ans === 1)) errs.push(`OX 정답은 0(O)/1(X) 이어야 함 ${tag(it)}`);
  }
}

/* 기존 id 보존 검사 */
const sig = it => String(it.q || it.term || it.title || '').replace(/\s+/g, '').slice(0, 30);
let snap = null, added = 0;
if (fs.existsSync(SNAP)) {
  snap = JSON.parse(fs.readFileSync(SNAP, 'utf8'));
  for (const [id, s] of Object.entries(snap)) {
    const it = seen.get(id);
    if (!it) errs.push(`기존 id 사라짐: ${id} (${s}) — 문제를 지우거나 순서를 바꾸면 사용자 기록이 어긋남`);
    else if (sig(it) !== s) errs.push(`기존 id ${id} 의 문제가 바뀜: "${s}" → "${sig(it)}" — 새 문제는 섹션 끝에 추가해야 함`);
  }
  added = [...seen.keys()].filter(id => !(id in snap)).length;
}

/* 보고 */
const bySubj = {};
for (const q of QUESTIONS) { const b = bySubj[q.subj] = bySubj[q.subj] || { q: 0, ox: 0, k: 0 }; b.q++; }
for (const q of OX) { const b = bySubj[q.subj] = bySubj[q.subj] || { q: 0, ox: 0, k: 0 }; b.ox++; }
for (const q of KEYWORDS) { const b = bySubj[q.subj] = bySubj[q.subj] || { q: 0, ox: 0, k: 0 }; b.k++; }
console.log(`객관식 등 ${QUESTIONS.length} · OX ${OX.length} · 카드 ${KEYWORDS.length} · 레슨 ${LESSONS.length}`);
for (const [s, b] of Object.entries(bySubj)) console.log(`  ${s}: 문제 ${b.q} / OX ${b.ox} / 카드 ${b.k}`);
if (snap) console.log(`스냅샷 대비 새로 추가된 항목: ${added}개`);
if (missingImg.size) warns.unshift(`pwa/ 에 없는 문제 이미지 ${missingImg.size}개 (예: ${[...missingImg].slice(0,3).join(', ')}) — 사진 문제에서 그림이 안 보임`);
if (warns.length) { console.log(`\n경고 ${warns.length}건:`); warns.slice(0, 30).forEach(w => console.log('  - ' + w)); if (warns.length > 30) console.log(`  ... 외 ${warns.length - 30}건`); }
if (errs.length) { console.log(`\n❌ 오류 ${errs.length}건:`); errs.forEach(e => console.log('  - ' + e)); process.exit(1); }
console.log('\n✅ 검사 통과');
if (process.argv.includes('--save')) {
  const out = {}; for (const [id, it] of seen) out[id] = sig(it);
  fs.writeFileSync(SNAP, JSON.stringify(out, null, 0) + '\n');
  console.log(`스냅샷 저장: ${Object.keys(out).length}개 id`);
}
