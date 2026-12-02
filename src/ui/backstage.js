/* 오페라 커튼 · 무대 뒤
   1) 시작: 그림 창에 커튼이 닫혀 있고 천장에서 줄로 로고가 매달려 있다.
      누르면 로고가 줄에 끌려 천장 위로 사라지고 커튼이 오페라 막처럼 양옆 위로 걷힌다.
   2) 페이지를 아래로 스크롤하면: 그림 창 커튼이 애니메이션으로 닫힌다. 맨 위로 돌아오면 다시 열린다.
   3) 장소 설명 칸 아래 '무대 뒤' 구역: 처음엔 닫힌 문(표)만 있고, 누르면 그래픽노블 · 아트북 · 영상 책자가 펼쳐진다.
      책자는 탭이나 접힌 책장 모서리로 넘긴다(화살표 없음).
   작업물이 오면 PAGES 의 body 만 바꾸면 된다. */
(function () {
  const EF = window.EF, UI = EF.UI, h = EF.h;

  // 무대 뒤 작품 3개 (작업물이 오면 body 만 바꾸면 된다)
  const PAGES = [
    { id: 'artbook', tab: '아트북', desc: 'EVERFREEZE 아트, 설정 모음 - 제작: 세미', inPage: 'assets/artbook/index.html' },
    { id: 'novel', tab: '그래픽노블', desc: 'EVERFREEZE 스토리 설명 - 제작: min',
      inPage: 'assets/novel/index.html' },
    { id: 'trailer', tab: '트레일러', desc: 'EVERFREEZE 소개 영상 - 제작: 빈',
      body: '<div class="bd-video"><iframe src="https://www.youtube-nocookie.com/embed/f6LTjlu6CyI?rel=0" title="EVERFREEZE 트레일러" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' }
  ];

  const T = { open: 1000, close: 1600, rise: 750 }; // open: 클릭 후 완전히 열릴 때까지 1초 // 애니메이션 시간(ms)
  const wait = ms => new Promise(r => setTimeout(r, ms));

  UI.initStageCurtain = function () {
    const stage = UI.stage;
    // ---- 그림 창 커튼 ----
    const op = h('div', 'opera closed');
    const L = h('div', 'drape left'), R = h('div', 'drape right'), val = h('div', 'opera-valance');
    const hang = h('div', 'hang'), ropes = h('div', 'ropes'), sign = h('div', 'sign logo');
    sign.innerHTML = '<span class="logo-txt">EVERFREEZE</span>';
    hang.append(ropes, sign);
    op.append(L, R, hang, val);
    // 커튼 그림(assets/opening/open-0~3: 닫힘 → 반쯤 → 묶임 → 다 걷힘)이 있으면 그림 장면으로 열고 닫는다
    const FR = []; for (let i = 0; EF.artHas('opening/open-' + i); i++) FR.push('opening/open-' + i); // 있는 만큼 (c1 → c8)
    const frames = FR.length >= 2 ? FR.map(k => EF.artSrc(k)) : null;
    // 큰 커튼: 시작 화면 · 월드맵에서 그림 창 바깥까지 덮는다 (그림 창 위에 따로 놓음)
    let frameImg = null, big = null, bigLogo = null;
    if (frames) {
      op.classList.add('has-frames', 'shut');
      big = h('div', 'big-curtain'); frameImg = h('img', 'bc-frame'); frameImg.src = frames[0]; frameImg.alt = '';
      big.append(frameImg);
      if (EF.artHas('brand/logo')) { bigLogo = h('img', 'bc-logo'); bigLogo.src = EF.artSrc('brand/logo'); bigLogo.alt = 'EVERFREEZE'; big.append(bigLogo); }
      const sw = document.getElementById('stagewrap'); sw.parentNode.insertBefore(big, sw.nextSibling); UI.fit();
      frames.forEach(u => { const pre = new Image(); pre.src = u; }); // 미리 불러 둔다
      // 월드맵이면 묶인 커튼(open-2)이 큰 틀로 남고, 마을에서는 사라진다
      UI.bigCurtainRest = () => {
        if (!big || C.state !== 'play' || C.busy) return;
        big.classList.add('hide'); document.body.classList.remove('big-world'); // 열린 뒤에는 큰 커튼을 걷는다(지도 · 마을은 각자의 커튼)
      };
      // 그림 창 안에 대화 · 퍼즐 · 안내 창이 열리면 큰 커튼을 그림 창 뒤로 (창이 가려지지 않게)
      new MutationObserver(() => document.body.classList.toggle('ovl', !!stage.querySelector('.scrim, .closeup')))
        .observe(stage, { childList: true });
    }
    stage.append(op); document.body.classList.add('stage-closed');

    // 상태: 'title'(닫힘+로고) → 'play'(열림) ⇄ 'down'(스크롤로 닫힘)
    const C = UI.curtain = { state: 'title', busy: false, el: op };
    async function run(fn, next) {
      if (C.busy) return; C.busy = true; UI.busy = true; document.body.classList.add('stage-closed');
      await fn(); C.state = next; C.busy = false; UI.busy = next !== 'play';
      document.body.classList.toggle('stage-closed', next !== 'play');
      onScroll(); // 애니메이션 중에 스크롤이 바뀌었으면 이어서 맞춘다
    }
    const step = frames ? T.open / frames.length : T.open / 5; // 몇 장이든 T.open(1초) 안에 다 연다
    const openDrapes = async () => {
      op.classList.remove('closed'); op.classList.add('opening');
      if (frames) {
        big.classList.remove('hide'); if (bigLogo) bigLogo.classList.add('gone');
        const world = false, last = frames.length - 1;
        for (let i = 1; i <= last; i++) { await wait(step); frameImg.src = frames[i]; op.classList.remove('shut'); }
        await wait(step); if (!world) big.classList.add('hide'); document.body.classList.toggle('big-world', world);
      }
      else await wait(T.open);
      op.classList.remove('opening'); op.classList.add('open');
    };
    const closeDrapes = async () => {
      op.classList.remove('open'); op.classList.add('closed');
      if (frames) { const n = frames.length; frameImg.src = frames[n - 1]; big.classList.remove('hide'); for (let i = n - 2; i >= 0; i--) { await wait(T.close / n); frameImg.src = frames[i]; } op.classList.add('shut'); }
      else await wait(T.close);
    };

    // 시작: 로고가 줄에 끌려 올라가고 → 커튼이 걷힌다
    const start = () => { if (C.state === 'title' && !C.busy) run(async () => { hang.classList.add('up'); if (!frames) await wait(T.rise); await openDrapes(); }, 'play').then(() => UI.onCurtainOpen && UI.onCurtainOpen()); }; // 처음 막이 열리면 안내 쪽지
    sign.onclick = e => { e.stopPropagation(); start(); };
    op.onclick = start; if (big) big.onclick = start;
    addEventListener('keydown', e => { if (C.state === 'title' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); start(); } });

    // ---- 스크롤: 내리면 막이 내리고, 맨 위로 오면 막이 오른다 ----
    const wrap = document.getElementById('stagewrap');
    function onScroll() {
      if (C.busy || C.state === 'title') return;
      const r = wrap.getBoundingClientRect();
      const down = r.top < -r.height * 0.25;   // 그림 창이 4분의 1 넘게 위로 지나가면 닫는다
      const up = r.top > -r.height * 0.1;      // 거의 다 다시 보이면 연다
      if (down && C.state === 'play' && !UI.dismiss) run(closeDrapes, 'down');
      else if (up && C.state === 'down') run(openDrapes, 'play');
    }
    addEventListener('scroll', onScroll, { passive: true });

    // ---- 무대 뒤 구역 (장소 설명 칸 아래) ----
    // 처음엔 '무대 뒤로 들어가기' 버튼만 → 누르면 커튼이 걷히며 무대 뒤 배경과 작품 버튼 3개
    // → 작품 버튼을 누르면 상세 보기 창(닫기 버튼으로 돌아옴)
    // 그림: assets/backstage/enter · bg · card · detail · close (없으면 종이 느낌 CSS 로 대신 그린다)
    const site = document.getElementById('site'), foot = document.getElementById('foot');
    const art = k => (EF.artHas('backstage/' + k) ? `url(${EF.artSrc('backstage/' + k)})` : '');
    const sec = h('section', 'backstage bs2'); sec.id = 'backstage';
    const gate = h('button', 'bs-enter'); gate.setAttribute('aria-label', '무대 뒤로 들어가기');
    if (art('enter')) { gate.style.backgroundImage = art('enter'); gate.classList.add('img'); }
    else gate.textContent = '무대 뒤로 들어가기';
    const room = h('div', 'bs-room'); if (art('bg')) { room.style.backgroundImage = art('bg'); room.classList.add('img'); }
    const cards = h('div', 'bs-cards');
    const detail = h('div', 'bs-detail'), dPanel = h('div', 'bd-panel'), dMain = h('div', 'bd-main'), dCap = h('div', 'bd-cap');
    const close = h('button', 'bd-close'); close.setAttribute('aria-label', '닫기');
    if (art('close')) { close.style.backgroundImage = art('close'); close.classList.add('img'); } else close.textContent = '✕';
    if (art('detail')) { dPanel.style.backgroundImage = art('detail'); dPanel.classList.add('img'); }
    dPanel.append(dMain, dCap, close); detail.append(dPanel);
    PAGES.forEach(p => {
      const c = h('button', 'bs-card'); c.dataset.id = p.id;
      if (art('card')) { c.style.backgroundImage = art('card'); c.classList.add('img'); }
      c.append(h('span', 'bc-tab', p.tab), h('span', 'bc-in', p.desc));
      c.onclick = () => {
        if (p.inPage) return openBook(p); // 그래픽노블: 사이트 안에서 크게 펼쳐 보는 창
        dMain.innerHTML = p.body; detail.dataset.kind = p.id; dCap.innerHTML = `<b>${p.tab}</b><span>${p.desc}</span>`;
        room.classList.add('detail-on');
      };
      cards.append(c);
    });
    const shutDetail = () => { room.classList.remove('detail-on'); dMain.innerHTML = ''; }; // 닫으면 영상도 멈춘다
    close.onclick = shutDetail;
    // 그래픽노블 보기 창: 새 탭이 아니라 이 페이지 안에 화면 가득 펼친다 (닫기 ✕ · Esc · 바깥 클릭)
    let book = null;
    function openBook(p) {
      book = h('div', 'novel-ovl');
      const box = h('div', 'nv-box'), bar = h('div', 'nv-bar'), x = h('button', 'nv-close');
      bar.innerHTML = `<b>${p.tab}</b><span>${p.desc}</span>`;
      x.setAttribute('aria-label', '닫기');
      if (art('close')) { x.style.backgroundImage = art('close'); x.classList.add('img'); } else x.textContent = '✕';
      const fr = h('iframe'); fr.src = p.inPage; fr.title = 'EVERFREEZE ' + p.tab; fr.allow = 'fullscreen';
      box.append(bar, fr, x); book.append(box); document.body.append(book);
      document.body.classList.add('novel-open');
      x.onclick = closeBook; book.onclick = e => { if (e.target === book) closeBook(); };
      fr.onload = () => { try { fr.contentWindow.focus(); fr.contentWindow.addEventListener('keydown', e => { if (e.key === 'Escape') closeBook(); }); } catch (e) {} };
    }
    // 상단 [이야기] → 그래픽노블 보기 창
    UI.openWork = id => { const p = PAGES.find(x => x.id === id); if (p) openBook(p); };
    const ns = document.getElementById('navStory'); if (ns) ns.onclick = e => { e.preventDefault(); UI.openWork('novel'); };
    function closeBook() { if (!book) return; book.remove(); book = null; document.body.classList.remove('novel-open'); }
    detail.onclick = e => { if (e.target === detail) shutDetail(); };
    room.append(cards, detail);
    sec.append(gate, room);
    site.insertBefore(sec, foot);

    // 무대 뒤로 들어갈 때 커튼이 걷히며 배경이 드러난다 (시작 커튼 그림 open-0~3 을 그대로 쓴다)
    gate.onclick = async () => {
      if (sec.classList.contains('open')) return;
      sec.classList.add('open');
      const fr = FR;
      setTimeout(() => room.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
      if (fr.length >= 2) {
        const cv = h('div', 'bs-curtain'), im = h('img'); im.src = EF.artSrc(fr[0]); im.alt = ''; cv.append(im); room.append(cv);
        await wait(800);
        for (let i = 1; i < fr.length; i++) { im.src = EF.artSrc(fr[i]); cv.style.background = 'none'; await wait(T.open / fr.length); }
        cv.classList.add('gone'); await wait(400); cv.remove();
      }
    };
    addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (book) closeBook(); else if (room.classList.contains('detail-on')) shutDetail(); });
  };
})();
