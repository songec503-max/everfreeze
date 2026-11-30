/* 클릭했을 때 뜨는 창(글 상자 · 클로즈업 · 대화 · 안내 · 알림)을 장소별로 모두 뽑아 docs/INTERACTIONS.md 로 쓴다.
   사용: node tools/list_interactions.js */
const fs = require('fs'), path = require('path');
global.window = global; window.EF = {};
const R = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
['src/data/texts.js','src/data/npcs.js','src/data/evidence.js','src/data/deductions.js','src/data/puzzles.js','src/data/views.js','src/data/scenes.js','src/data/art-sizes.js'].forEach(f => eval(R(f)));
const EF = window.EF, out = [];
const w = s => out.push(s);
const condTxt = c => {
  if (!c) return '';
  const one = x => { const k = Object.keys(x)[0], v = x[k];
    return ({ stageMin: `${v}단계 이상`, stageMax: `${v}단계 이하`, has: `증거 ${v} 있음`, solved: `퍼즐 ${v} 풂`, flag: `${v}`, deduced: `추리 ${v} 완료`, ended: '엔딩 뒤', notEnded: '엔딩 전', talked: `${v}와 대화함`, scene: `장면 ${v}` }[k])
      || (k === 'not' ? '아님(' + condTxt([].concat(v)) + ')' : k === 'any' ? '(' + v.map(y => condTxt([].concat(y))).join(' 또는 ') + ')' : k === 'all' ? condTxt(v) : JSON.stringify(x)); };
  return [].concat(c).map(one).join(' + ');
};
const viewTxt = id => {
  if (typeof id !== 'string') return '엔딩 뒤 빛바랜 그림';
  const v = EF.VIEWS[id]; if (!v) return id;
  const hasImg = !!(EF.ART_FILES || {})['view/' + id] || (id === 'v-jelly' && !!(EF.ART_FILES || {})['el/jelly-blue']); // 해파리 조명은 조명 그림 4개로 보여 준다
  let t = `클로즈업 \`${id}\`` + (hasImg ? ' (그림 있음)' : ' (⚠️ 그림 없음 · 임시 모양)');
  if (v.overlay || !hasImg) { // 그림 위에 사이트가 얹는 글 · 기호 (임시로 넣은 것 · 고칠 수 있음)
    const bits = [];
    if (v.head) bits.push('머리: ' + v.head);
    if (v.cols) bits.push('칸: ' + v.cols.join(' '));
    if (v.rows) bits.push('줄: ' + v.rows.map(r => Array.isArray(r) ? r.join(' ') : r).filter(Boolean).slice(0, 4).join(' / ') + (v.rows.length > 4 ? ` … (${v.rows.length}줄)` : ''));
    if (v.items) bits.push('붙은 것: ' + v.items.slice(0, 2).map(x => [x.icon, x.text, x.mark].filter(Boolean).join(' ')).join(' / ') + ` (${v.items.length}개)`);
    if (v.foot) bits.push('아래: ' + v.foot);
    if (bits.length) t += ' — ✏️ 얹는 글: ' + bits.join(' · ');
  }
  return t; };
const actTxt = a => {
  if (a.go) return `→ ${EF.SCENES[a.go] ? EF.SCENES[a.go].name : a.go}(으)로 이동`;
  if (a.view) return '🔍 ' + viewTxt(a.view);
  if (a.text) return `💬 글 상자: "${a.text}"` + (a.note ? ` (메모: ${a.note})` : '');
  if (a.say) return `🗨️ ${EF.NPCS[a.say].name} 대화${a.ctx ? ` [${a.ctx}]` : ''}`;
  if (a.toast) return `🔔 알림: "${a.toast}"`;
  if (a.hint) return `💡 안내 쪽지: "${a.hint}"`;
  if (a.puzzle) return `🧩 퍼즐 ${EF.PUZZLES[a.puzzle].title}`;
  if (a.grant) { const e = (EF.EVIDENCE || {})[a.grant]; return `📌 단서 ${a.grant}` + (e ? ` 「${e.name || e.title || ''}」` : ''); }
  if (a.flag) return `🚩 표시 ${a.flag}`;
  if (a.shake) return '〰️ 흔들림(아직 안 됨)';
  return JSON.stringify(a);
};
w('# EVERFREEZE 상호작용 목록 (클릭하면 뜨는 창)\n');
w('장소마다 누를 수 있는 것과, 누르면 무엇이 뜨는지 조건별로 적었어요. 위에서부터 **처음으로 맞는 조건 하나만** 실행돼요.');
w('- 🔍 클로즈업 · 💬 글 상자 · 🗨️ 대화 · 💡 안내 쪽지 · 🔔 알림 · 🧩 퍼즐 · 📌 단서 얻음 · 〰️ 흔들림\n');
w('> 자동 생성: `node tools/list_interactions.js` — 내용(대사 · 글)을 바꾸면 다시 만들면 됩니다.\n');
for (const sc of Object.values(EF.SCENES)) {
  w(`## ${sc.name} \`${sc.id}\``);
  for (const hp of sc.hotspots || []) {
    w(`- **${hp.label}** \`${hp.id}\`` + (hp.showIf ? ` — 보이는 조건: ${condTxt(hp.showIf)}` : ''));
    for (const r of hp.rules || []) {
      const acts = [].concat(r.do || []).map(actTxt).filter(x => !x.startsWith('🚩')).join(' · ');
      w(`  - ${r.if ? condTxt(r.if) + ' →' : (hp.rules.length > 1 ? '그 밖에 →' : '')} ${acts}`);
    }
  }
  w('');
}
w('## 퍼즐을 풀었을 때\n');
for (const [id, p] of Object.entries(EF.PUZZLES)) w(`- **${p.title}** \`${id}\`: 풀면 ${p.view ? '🔍 ' + viewTxt(p.view) : '💬 ' + p.success}` + (p.onSolve ? ' · ' + p.onSolve.map(actTxt).join(' · ') : '') + `\n  - 틀렸을 때: "${p.fail}"`);
w('\n## 사이트 전체에서 뜨는 것\n');
w('- 💡 처음 한 번만 뜨는 짧은 안내 (src/ui/guide.js `TIPS`): 흔들림 · 퍼즐 · 단계가 오를 때');
w('- 📖 안내 쪽지 4장 (src/ui/guide.js `PAGES`) · [도움말] 버튼으로 다시 보기 · [처음부터] 확인 창');
w('- 📍 [힌트] 버튼(오른쪽 위): 지금 해야 할 다음 일의 위치 · 행동 (src/ui/hints.js `STEPS`, 22단계)');
w(`- 🔔 단계가 오를 때 문구: "${EF.TEXT.site.stageNotice}"`);
w('- 🪟 엔딩: 창문 · 아리아 · 강제 초기화 (src/ui/glitch.js `G.finale`)');
w('\n## 단서 이름 · 설명 (수첩용, 지금 화면에는 안 보임 · "(임시)" 표시가 붙어 있음)\n');
for (const e of Object.values(EF.EVIDENCE || {})) w(`- \`${e.id}\` **${e.name}** (${e.place}) — ${e.desc}`);
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'INTERACTIONS.md'), out.join('\n') + '\n');
console.log('lines', out.length);
