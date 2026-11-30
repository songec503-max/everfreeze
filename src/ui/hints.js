/* 힌트 버튼 (그림 창 위 오른쪽)
   지금 무엇을 안 해서 막혔는지 → 다음에 갈 곳(위치)과 할 일(행동)을 알려 준다.
   STEPS 는 해답지(docs/WALKTHROUGH.md) 순서. done: 끝났는지 · stage: 몇 단계부터 할 수 있는지.
   문장은 아래 STEPS 의 where / what 에서 고친다. */
(function () {
  const EF = window.EF, UI = EF.UI, h = EF.h;
  const S = () => EF.state;
  const ev = id => () => !!S().evidence[id];
  const seen = (v, or) => () => !!(S().seen && S().seen[v]) || (or ? or() : false);
  const STEPS = [
    { stage: 1, done: seen('v-sign', () => !!S().solved['P-DRAWER']), where: '루미나리아 › 항구 › 표지판', what: '표지판을 가까이 들여다보세요. 배가 들어오는 시각이 적혀 있어요.' },
    { stage: 1, done: ev('R-02'), where: '로즈메리 › 클로버의 집 › 서랍', what: '서랍의 다이얼 자물쇠를 열어 보세요. 항구 표지판의 시각이 열쇠예요.' },
    { stage: 1, done: ev('R-01'), where: '로즈메리 › 광장 › 시계탑', what: '시계탑의 시계를 가까이 들여다보세요.' },
    { stage: 1, done: ev('R-03'), where: '로즈메리 › 벨라의 잡화점 › 장부', what: '계산대 위 장부를 살펴보세요.' },
    { stage: 1, done: ev('LIB-BLOCK'), where: '로즈메리 › 도서관 앞', what: '출입 제한 안내문을 읽거나 도서관 문을 눌러 보세요.' },
    { stage: 2, done: ev('R-04'), where: '로즈메리 › 광장 › 게시판', what: '게시판에 붙은 공지를 살펴보세요.' },
    { stage: 2, done: seen('v-registry', () => !!S().solved['P-LEDGER']), where: '글렌위버 › 마을 주택 › 주민 명부', what: '벽에 걸린 주민 명부의 이름들을 확인하세요.' },
    { stage: 2, done: ev('R-05'), where: '로즈메리 › 도서관 › 열람실 › 대출 장부', what: '장부에서 주민 명부에 없는 이름을 골라 보세요.' },
    { stage: 2, done: seen('v-book', () => !!S().evidence['R-07']), where: '로즈메리 › 도서관 › 열람실 › 책장', what: '책장의 「나이테 읽는 법」을 읽어 보세요.' },
    { stage: 2, done: ev('C-02'), where: '루미나리아 › 루루의 카페 › 해파리 조명', what: '천장의 해파리 조명이 켜지는 순서를 지켜보세요.' },
    { stage: 2, done: ev('C-01'), where: '글렌위버 › 새집 탑 › 교대 기록', what: '받침대 위 교대 기록을 살펴보세요.' },
    { stage: 2, done: ev('R-06'), where: '글렌위버 › 새집 탑 › 새집 장치', what: '레버 네 개를 당겨 보세요. 카페 해파리 조명이 켜지는 순서예요.' },
    { stage: 3, done: ev('R-07'), where: '글렌위버 › 만물상 › 회전 선반', what: '나이테 링을 돌려 보세요. 광장 시계의 시각과 「나이테 읽는 법」이 열쇠예요.' },
    { stage: 3, done: seen('v-cloak', () => !!S().evidence['R-10']), where: '글렌위버 › 망토 공방 › 벽의 망토 도안', what: '벽에 걸린 망토 도안의 무늬를 기억해 두세요.' },
    { stage: 3, done: ev('R-08'), where: '글렌위버 › 망토 공방 › 작업대', what: '작업대의 바느질을 가까이 들여다보세요.' },
    { stage: 3, done: ev('R-09'), where: '루미나리아 › 우체국 등대 › 우편함', what: '우편함 시계를 맞춰 보세요. 벨라 장부의 마지막 줄이 열쇠예요.' },
    { stage: 3, done: ev('R-10'), where: '로즈메리 › 도서관 › 열람실 › 자료 보관실 › 기록 조각', what: '찢어진 기록 조각을 밀어 맞춰 보세요. 망토 도안의 무늬대로예요.' },
    { stage: 3, done: ev('C-03'), where: '자료 보관실 › 비밀 기록실 › 관찰일지', what: '기록 조각을 맞춘 뒤 나타난 문으로 들어가 관찰일지를 읽어 보세요.' },
    { stage: 4, done: ev('R-11'), where: '로즈메리 › 비밀 기록실 › 오래된 기록', what: '지워진 쪽수를 풀어 보세요. ▲ 게시판 · ★ 공방 작업대 · ● 우편함에서 본 숫자예요.' },
    { stage: 4, done: ev('R-12'), where: '루미나리아 › 우체국 등대 › 편지', what: '등대 신호를 보내 보세요. 복원된 기록을 오른쪽부터 거꾸로 읽어요.' },
    { stage: 4, done: () => !!S().flags.ariaConfronted, where: '로즈메리 › 도서관 앞 › 아리아', what: '아리아에게 말을 걸어 보세요.' },
    { stage: 4, done: ev('R-13'), where: '루미나리아 › 아틀리에 › 작업대', what: '유리 조각을 맞춰 보세요. 새집 탑 교대 기록의 순서와 새가 날아가는 쪽이 열쇠예요.' }
  ];
  EF.HINT_STEPS = STEPS;
  EF.nextHint = function () {
    if (EF.isEnded && EF.isEnded()) return null;
    const stg = EF.getStage();
    return STEPS.find(s => s.stage <= stg && !s.done()) || null;
  };

  // 클로즈업을 본 적이 있는지 기록 (힌트 판단용)
  const sv = UI.showView;
  UI.showView = function (it) { const st = S(); st.seen = st.seen || {}; if (typeof it.view === 'string') st.seen[it.view] = true; return sv.apply(this, arguments); };

  function openHint() {
    if (UI.busy || UI.dismiss) return;
    UI.busy = true;
    const step = EF.nextHint();
    const sc = h('div', 'scrim dim guide-scrim'), card = h('div', 'guide hint-card');
    card.append(h('h3', '', '힌트'));
    if (step) {
      card.append(h('div', 'hint-where', '📍 ' + step.where), h('div', 'g-body', step.what));
    } else card.append(h('div', 'g-body', '지금은 더 찾을 것이 없어요.'));
    const ok = h('button', 'btn primary', '알겠어요'), nav = h('div', 'g-nav'); nav.append(h('span'), ok); card.append(nav);
    sc.append(card); UI.stage.append(sc);
    const close = () => { sc.remove(); UI.dismiss = null; UI.busy = false; };
    ok.onclick = close; UI.dismiss = close;
  }
  EF.Guide && (EF.Guide.hint = openHint);

  // 버튼: 처음부터 · 도움말 · 월드맵 줄의 반대편(오른쪽 위)
  const init = UI.initGuide;
  UI.initGuide = function () {
    init.apply(this, arguments);
    const bar = UI.guideBar && UI.guideBar.bar; if (!bar) return;
    const b = h('button', 'stag hint', '힌트'); b.title = '지금 무엇을 해야 할지 알려 줘요';
    b.onclick = e => { e.stopPropagation(); openHint(); };
    bar.append(b);
  };
})();
