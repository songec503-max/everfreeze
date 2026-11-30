/* 퍼즐 힌트 · 증거의 실제 문장과 해금 조건을 정리한 docs/PUZZLES_EVIDENCE.md 를 만든다. 사용: node tools/build_puzzle_evidence_doc.js */
const fs = require('fs'), path = require('path'); const ROOT = path.join(__dirname, '..');
global.window = global; window.EF = {};
for (const f of ['texts','npcs','evidence','deductions','puzzles','views','scenes']) eval(fs.readFileSync(path.join(ROOT, 'src/data', f + '.js'), 'utf8'));
const EF = window.EF, o = [], w = s => o.push(s);
const cond = c => !c ? '' : [].concat(c).map(x => { const k = Object.keys(x)[0], v = x[k];
  if (k === 'not') return '「' + cond(v) + '」이 아닐 때'; if (k === 'any') return '(' + v.map(cond).join(' 또는 ') + ')'; if (k === 'all') return cond(v);
  return ({ stageMin: `${v}단계 이상`, stageMax: `${v}단계 이하`, has: `증거 ${v}(${(EF.EVIDENCE[v] || {}).name || ''}) 있음`, solved: `퍼즐 「${(EF.PUZZLES[v] || {}).title || v}」 풂`, flag: v === 'ariaConfronted' ? '아리아와 대면함' : v, deduced: `추리 ${v} 완료`, ended: '엔딩 뒤', notEnded: '엔딩 전', talked: `${v}와 대화함` }[k]) || JSON.stringify(x); }).join(' + ');
// 장소에 들어가는 조건 (그 장소로 가는 문의 규칙 · 보이는 조건)
const access = {};
for (const sc of Object.values(EF.SCENES)) for (const hp of sc.hotspots || []) for (const r of hp.rules || []) for (const a of [].concat(r.do || [])) if (a.go) {
  const c = [r.if ? cond(r.if) : '', hp.showIf ? cond(hp.showIf) : ''].filter(Boolean).join(' + ');
  if (c && !access[a.go]) access[a.go] = c;
}
const chain = id => { const out = []; let s = EF.SCENES[id]; while (s) { if (access[s.id]) out.unshift(`${s.name}: ${access[s.id]}`); s = EF.SCENES[s.parent]; } return out.join(' → '); };
// 장면 규칙에서: 퍼즐을 여는 곳 · 증거를 주는 곳 찾기
const puzzleAt = {}, grantAt = {};
for (const sc of Object.values(EF.SCENES)) for (const hp of sc.hotspots || []) {
  let lockedBefore = [];
  for (const r of hp.rules || []) {
    const acts = [].concat(r.do || []);
    if (acts.some(a => a.shake)) { lockedBefore.push(r.if ? '열림 조건: ' + cond(r.if).replace(/「(.*)」이 아닐 때/, '$1') : '잠김'); continue; }
    for (const a of acts) {
      if (a.puzzle) (puzzleAt[a.puzzle] = puzzleAt[a.puzzle] || []).push({ where: `${sc.name} › ${hp.label}`, when: [chain(sc.id) && '들어가기 — ' + chain(sc.id), r.if ? cond(r.if) : '', ...lockedBefore].filter(Boolean).join(' · ') });
      if (a.grant) (grantAt[a.grant] = grantAt[a.grant] || []).push({ where: `${sc.name} › ${hp.label}`, how: acts.some(x => x.view) ? '눌러서 살펴보면' : acts.some(x => x.say) ? '말을 걸면' : '누르면', when: [chain(sc.id) && '들어가기 — ' + chain(sc.id), r.if ? cond(r.if) : '', ...lockedBefore].filter(Boolean).join(' · ') });
    }
  }
}
for (const [id, p] of Object.entries(EF.PUZZLES)) for (const a of p.onSolve || []) if (a.grant) (grantAt[a.grant] = grantAt[a.grant] || []).push({ where: `퍼즐 「${p.title}」`, how: '풀면', when: '' });
const ans = p => p.answer === undefined ? (p.type === 'slide' ? '줄마다 ' + p.rows.map(r => r.name).join(' · ') : p.type === 'glass' ? '시계 방향 ' + p.pieces.map(x => x.name).join(' → ') + ` (▲ 방향 ${(p.target || []).map(t => ['위', '오른쪽', '아래', '왼쪽'][t]).join(' · ')})` : '')
  : typeof p.answer === 'object' && !Array.isArray(p.answer) ? `${p.answer.h}시 ${String(p.answer.m).padStart(2, '0')}분`
  : Array.isArray(p.answer) ? p.answer.map(k => ((p.levers || p.signals || []).find(x => x.key === k) || {}).name || k).join(' → ')
  : p.type === 'pick' ? p.options[p.answer] : String(p.answer);
const stageOf = id => { const R = ['R-01','R-02','R-03'], R2 = ['R-04','R-05','R-06'], R3 = ['R-07','R-08','R-09','R-10'], R4 = ['R-11','R-12','R-13'];
  return R.includes(id) ? '1단계 구간 → 다 모으면 2단계' : R2.includes(id) ? '2단계 구간 → 다 모으면 3단계' : R3.includes(id) ? '3단계 구간 → 다 모으면 4단계' : R4.includes(id) ? '4단계 구간 → 다 모으면 5단계(엔딩)' : ''; };

w('# EVERFREEZE 퍼즐 힌트 · 증거 정리\n');
w('사이트에 실제로 들어가 있는 문장과 해금 조건을 그대로 옮겼어요. **(임시)** 가 붙은 문장은 고쳐야 할 초안이에요.');
w(`> 자동 생성: \`node tools/build_puzzle_evidence_doc.js\` · 힌트는 오답 **${EF.HINT_AFTER}번**부터 퍼즐 창에 떠요.\n`);
w('## 1. 퍼즐\n');
for (const [id, p] of Object.entries(EF.PUZZLES)) {
  w(`### ${p.title} \`${id}\` · ${p.level || ''}`);
  const at = puzzleAt[id] || [];
  w(`- **위치:** ${at.map(x => x.where).join(' / ') || '—'}`);
  w(`- **해금 조건:** ${at.map(x => x.when).filter(Boolean).join(' / ') || '처음부터 열림'}`);
  w(`- **정답:** ${ans(p)}`);
  w(`- **퍼즐 창 안내문:** "${p.prompt}"`);
  [].concat(p.hint).forEach((t, i, a) => w(`- **힌트${a.length > 1 ? " " + (i + 1) + "차" : ""} (오답 ${EF.HINT_AFTER}번부터${i ? ", [다음 힌트]" : ""}):** "${t}"`));
  w(`- **틀렸을 때:** "${p.fail}"`);
  w(`- **풀면:** ${p.view ? `클로즈업 \`${p.view}\`` : ''}${(p.onSolve || []).map(a => a.grant ? ` · 증거 ${a.grant}(${EF.EVIDENCE[a.grant].name}) 얻음` : '').join('')}`);
  w(`- **성공 문장(기획 메모, 화면에는 안 나옴):** "${p.success}"`);
  w(`- **단서 위치:** ${p.clueAt}\n`);
}
w('## 2. 증거\n');
w('| ID | 종류 | 이름 | 장소 | 설명 문장 | 얻는 방법 · 조건 | 단계 |\n|---|---|---|---|---|---|---|');
const kind = { trace: '흔적(단계 올림)', clue: '추리 단서', opt: '선택 단서' };
for (const e of Object.values(EF.EVIDENCE)) {
  const g = (grantAt[e.id] || []).map(x => `${x.where}${x.how ? ' — ' + x.how : ''}${x.when ? ` (${x.when})` : ''}`).join('<br>');
  w(`| \`${e.id}\` | ${kind[e.type] || e.type} | ${e.name} | ${e.place} | ${e.desc} | ${g || '—'} | ${stageOf(e.id)} |`);
}
w('\n## 3. 추리 (자동 완료, 화면에는 안 보임)\n');
w('| ID | 이름 | 필요한 증거 | 해석 문장 |\n|---|---|---|---|');
for (const d of EF.DEDUCTIONS) w(`| \`${d.id}\` | ${d.title} | ${d.requires.length ? d.requires.map(r => `${r}(${EF.EVIDENCE[r].name})`).join(' · ') : 'MAIN-01 · MAIN-02 · MAIN-03 + 4단계'} | ${d.hypo || d.result || ''} |`);
w('\n## 4. 화면에 뜨는 안내 쪽지 (상황 힌트)\n');
for (const sc of Object.values(EF.SCENES)) for (const hp of sc.hotspots || []) for (const r of hp.rules || []) for (const a of [].concat(r.do || [])) if (a.hint) w(`- **${sc.name} › ${hp.label}** — 조건: ${cond(r.if)}\n  - "${a.hint}"`);
fs.writeFileSync(path.join(ROOT, 'docs/PUZZLES_EVIDENCE.md'), o.join('\n') + '\n');
console.log('ok', o.length);
