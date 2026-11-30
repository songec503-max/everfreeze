/* 힌트 버튼 (그림 창 위 오른쪽)
   지금 무엇을 안 해서 막혔는지 → 다음에 갈 곳(위치)과 할 일(행동)을 알려 준다.
   STEPS 는 해답지(docs/WALKTHROUGH.md) 순서. done: 끝났는지 · stage: 몇 단계부터 할 수 있는지.
   문장은 아래 STEPS 의 where / what 에서 고친다. */
(function () {
  const EF = window.EF, UI = EF.UI, h = EF.h;
  const S = () => EF.state;
  const ev = id => () => !!S().evidence[id];
  const seen = (v, or) => () => !!(S().seen && S().seen[v]) || (or ? or() : false);
  // where = 1차 힌트(위치) · what = 2차 힌트(행동)
  const STEPS = [
    { stage: 1, done: seen('v-sign', () => !!S().solved['P-DRAWER']), where: '루미나리아의 항구에서 단서를 찾아보자.', what: '항구 표지판에 적힌 배의 입항 시각을 확인하자. 클로버의 집 서랍을 여는 열쇠가 된다.' },
    { stage: 1, done: ev('R-02'), where: '클로버의 집에서 잠긴 곳을 살펴보자.', what: '서랍을 열려면 루미나리아 항구 표지판의 입항 시각이 필요하다.' },
    { stage: 1, done: ev('R-01'), where: '로즈메리 광장으로 가 보자.', what: '시계탑의 시계를 눌러 바늘을 살펴보자.' },
    { stage: 1, done: ev('R-03'), where: '로즈메리의 벨라 잡화점으로 가 보자.', what: '가게의 장부를 눌러 날짜를 확인하자.' },
    { stage: 1, done: ev('LIB-BLOCK'), where: '로즈메리 도서관 앞으로 가 보자.', what: '출입 안내문을 읽거나 도서관 문을 눌러 보자.' },
    { stage: 2, done: ev('R-04'), where: '로즈메리 광장으로 가 보자.', what: '게시판에 붙은 공지를 살펴보자.' },
    { stage: 2, done: ev('R-05'), where: '로즈메리 도서관 열람실로 가 보자.', what: '대출 장부와 글렌위버 마을 주택의 주민 명부를 비교하자.' },
    { stage: 2, done: seen('v-book', () => !!S().evidence['R-07']), where: '로즈메리 도서관 열람실로 가 보자.', what: '책장의 「나이테 읽는 법」을 읽어 두자. 나중에 만물상에서 쓰인다.' },
    { stage: 2, done: ev('C-02'), where: '루미나리아의 루루 카페로 가 보자.', what: '천장의 해파리 조명이 켜지는 순서를 지켜보자.' },
    { stage: 2, done: ev('C-01'), where: '글렌위버의 새집 탑으로 가 보자.', what: '받침대 위 교대 기록을 살펴보자.' },
    { stage: 2, done: ev('R-06'), where: '글렌위버의 새집 탑으로 가 보자.', what: '루루의 카페에서 해파리 조명이 켜지는 순서를 확인하고 레버를 당기자.' },
    { stage: 3, done: ev('R-07'), where: '글렌위버의 만물상으로 가 보자.', what: '광장 시계와 도서관 책장의 나이테 해설을 확인하자.' },
    { stage: 3, done: seen('v-cloak', () => !!S().evidence['R-10']), where: '시에나의 공방으로 가 보자.', what: '벽에 걸린 망토 도안을 살펴보자. 자료 보관실의 기록 조각과 이어진다.' },
    { stage: 3, done: ev('R-08'), where: '시에나의 공방으로 가 보자.', what: '작업대 위 망토의 바느질 자국과 바늘을 살펴보자.' },
    { stage: 3, done: ev('R-09'), where: '루미나리아 우체국 등대로 가 보자.', what: '벨라의 잡화점 장부에서 우편 마차 도착 시각을 확인하자.' },
    { stage: 3, done: ev('R-10'), where: '도서관 자료 보관실로 가 보자.', what: '시에나 공방의 망토 도안을 보고 기록 조각을 맞추자.' },
    { stage: 3, done: ev('C-03'), where: '도서관 비밀 기록실로 가 보자.', what: '기록 조각을 맞춘 뒤 나타난 문으로 들어가 관찰일지를 읽어 보자.' },
    { stage: 4, done: ev('R-11'), where: '도서관 비밀 기록실로 가 보자.', what: '광장 게시판, 공방 작업대, 우편함에서 기호와 개수를 확인하자.' },
    { stage: 4, done: ev('R-12'), where: '루미나리아 우체국 등대에서 확인할 것이 남아 있다.', what: '자료 보관실의 복원된 기록을 오른쪽부터 읽고 등대 신호를 보내자.' },
    { stage: 4, done: () => !!S().flags.ariaConfronted, where: '로즈메리 도서관 앞으로 가 보자.', what: '아리아에게 말을 걸어 보자.' },
    { stage: 4, done: ev('R-13'), where: '루미나리아 아틀리에로 가 보자.', what: '새집 탑 교대 기록을 참고해 유리 조각을 맞추자. 새벽은 왼쪽 위 칸, 거기서부터 시계 방향으로 한낮 · 노을 · 밤. ▲ 는 새의 머리 방향으로.' }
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
    const ok = h('button', 'btn primary', '알겠어요'), nav = h('div', 'g-nav');
    if (step) {
      // 1차: 위치만 · [더 자세히]를 누르면 2차: 행동
      const body = h('div', 'g-body hint-what', step.what); body.style.display = 'none';
      const more = h('button', 'btn', '더 자세히');
      more.onclick = () => { body.style.display = ''; more.remove(); };
      card.append(h('div', 'hint-where', '📍 ' + step.where), body);
      nav.append(more, ok);
    } else { card.append(h('div', 'g-body', '지금은 더 찾을 것이 없어요.')); nav.append(h('span'), ok); }
    card.append(nav);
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
