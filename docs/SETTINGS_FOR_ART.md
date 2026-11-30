# EVERFREEZE 설정 모음 — 남은 그림을 만들기 위한 정리

지금 사이트에 들어간 설정을 한곳에 모았어요. 새 그림은 이 문서의 스타일 · 크기 · 이름 규칙에 맞춰 만들면 바로 넣을 수 있어요.
> 자동 생성: `node tools/build_settings_doc.js` (설정을 바꾸면 다시 만들 수 있어요)

## 1. 세계관 한눈에

- **배경:** 세 마을 — **로즈메리**(장미 · 시계탑 · 도서관, 분홍), **글렌위버**(숲 · 새집 탑 · 공방, 초록), **루미나리아**(바닷가 · 등대 · 유리 아틀리에, 청록).
- **이야기:** 세계는 늘 **봄 3일** 하루에 멈춰 같은 날을 되풀이한다. 주인공 **클로버**(플레이어 시점, 그림에 그리지 않음)가 어긋남(흔적)을 모으면 오류 단계가 1 → 5로 오르고, 5단계에서 세계가 완전히 멈춘다(엔딩). 세계를 만든 이는 **아리아**.
- **사이트 모습:** 옛날 홈페이지 같은 종이 사이트 안에 종이 무대(커튼 + 그림 창)가 있고, 단계가 오를수록 사이트 전체가 깨진다(노이즈 · 글자 깨짐 · 균열 · 마우스 포인터 변화).

### 오류 단계별 분위기 (그림을 단계별로 만들 때 참고)
| 단계 | 분위기 | 사이트 머리말 문구 |
|---|---|---|
| 1 | 평범한 일상, 깨끗한 종이 | 세 마을 안내 사이트에 오신 것을 환영합니다! |
| 2 | 아주 미세한 어긋남 | 세 마을 안내 사이트에 오신 것을 환영합니다! |
| 3 | 뚜렷한 오류 — 반복이 눈에 띔 | 세 마을 안내 사이트에 오신 것을 환영합니다. 환영합니다. |
| 4 | 심한 오류 — 노이즈 · 균열 · 요소가 제자리에서 어긋남 | 세 마을 안내 사이트에 오… 것을 환영…니다. |
| 5 | 완전한 오류 — 회색으로 빛바래고 모든 움직임이 멈춤 | 환영합니다. |

## 2. 등장인물

| 인물 | 마을 · 장소 | 설정 (화면에는 쓰지 않는 메모 포함) | 그림 묘사 (프롬프트) |
|---|---|---|---|
| **벨라** | 로즈메리 · 잡화점 | 로즈메리의 선택받은 주민. 세계가 되풀이된다는 것을 알면서 클로버의 의심을 지우려 함. 아리아를 "그분"이라 부름. 상징: 낡은 오르골. 2.5등신 | Bella: chibi girl about 2.5 heads tall, short wavy auburn bob with a pink ribbon bow, green-gray eyes, cream puff-sleeve blouse with peter pan collar and pink ribbon tie, dusty pink bloomer shorts, white frilly socks, brown mary jane shoes, holding a small cream wooden box with pink trim |
| **아리아** | 로즈메리 · 도서관 앞 | 도서관 관리자. 지나치게 친절하고 모든 것을 미리 아는 듯. 세계를 만든 이. 상징: 회중시계 | Aria: chibi girl, very long straight silver-white hair, lavender eyes, gentle calm smile, cream ankle-length dress with puff sleeves, lavender ribbon bow, lace hem, white flat shoes, holding a round brass pendant with lavender glass on a chain |
| **오크스** | 글렌위버 · 만물상 | 글렌위버의 선택받은 주민. 되풀이를 알고 있음. 팔지 않는 낡은 물건을 간직 | Oaks: chibi elderly man, fluffy white curly hair and big white beard, round brass glasses, small oak leaf in his hair, brown quilted vest with a wooden tree-ring badge, cream shirt with rolled sleeves, moss green trousers, acorn pouch and leather satchel, brown shoes |
| **시에나** | 글렌위버 · 망토 공방 | 계절 망토 공방. 망토는 늘 7번째 땀에서 멈춤. 봄 말고 다른 계절을 모름 | Sienna: chibi girl, long wavy olive-brown hair with small peach flowers, green eyes, olive green layered tunic dress with wide sleeves and sailor collar, mustard yellow neckerchief, mint sheer sash with a small glass vial and a thread spool, beige ankle boots with green ribbons |
| **노아** | 루미나리아 · 우체국 등대 | 루미나리아의 선택받은 주민. 되풀이를 알고 있음. 매일 같은 시각, 같은 자리에서 배를 기다림 | Noa: chibi boy, curly auburn-brown hair, small scar on the forehead, navy wool jacket with a brass sea-turtle brooch, cream cable-knit sweater, beige trousers rolled at the hem, brown boots, holding a brass lantern, coiled rope and a postal stamp |
| **루루** | 루미나리아 · 카페 | 해파리 디저트 카페. 해파리 조명이 손님보다 먼저 움직임 | Lulu: chibi girl, long wavy lavender hair with a mint jellyfish hair clip, layered sheer lavender and white frilly dress with a star brooch, mint ribbon, lavender flat shoes, holding a glass jar of pastel star candies |
| **주민1** | 로즈메리 · 광장 | 이름 없는 엑스트라(로즈메리 광장) | a Rosemary villager: chibi townsperson in a rose-pink apron and straw hat, gentle smile, holding a flower basket |
| **주민2** | 글렌위버 · 마을 주택 | 이름 없는 엑스트라(글렌위버 마을 주택) | a Glenweaver villager: chibi townsperson in a sage green knitted cardigan and leaf-patterned scarf |

- 클로버(주인공)는 플레이어 시점이라 어떤 그림에도 그리지 않아요.
- 대사 원칙: 모두 지나치게 친절하고 같은 말을 되풀이해요. 단계가 오를수록 말끝이 어긋나요.

## 3. 그림 스타일

**공통 스타일 (모든 그림 앞에):**
```
layered cut-paper theater diorama, paper puppet stage, handmade paper craft, visible cut paper edges, stacked paper layers with thin soft contact shadows between layers, watercolor and gouache texture printed on textured cream paper, subtle paper grain and speckles, warm soft diffused daylight at 1 pm, clear sunny weather, soft pastel palette of cream and ivory base with dusty rose, sage and moss green, powder blue, mint and lavender, warm brown hand-drawn outlines with lighter inner lines, storybook fairy-tale European village, cozy and symmetrical, front-facing stage composition at third-person eye level, theater proscenium framing, 16:9
```
**인물이 들어갈 때:**
```
cute chibi SD characters about 3 heads tall, round faces, big heads, short limbs, soft clothing silhouettes, watercolor on paper, same paper texture as the set
```
**넣지 않을 것:**
```
text, letters, words, numbers, digits, signature, watermark, logo, caption, label, photorealistic, 3D render, CGI, plastic, glossy, vinyl, PBR, mirror reflections, harsh cast shadows, dramatic rim light, volumetric light, neon colors, black vector outlines, cel shading, realistic adult proportions, wide-angle distortion, fisheye, extreme low or high angle, missing frame, frameless, modern buildings, cars
```
- 글자 · 숫자는 넣지 않아요. 단, **퍼즐 단서 그림**은 정해진 글자 · 숫자를 정확히 넣어요(7번 참고).

### 마을별 커튼 틀
| 마을 | 커튼 설명 | 파일 |
|---|---|---|
| 로즈메리 | stage frame of dusty rose and crimson velvet-look paper curtains drawn to both sides, top valance of layered cut-paper scrolls with rose medallions, small gold flowers and leaves, foreground row of layered paper rose bushes and round shrubs along the bottom edge, rose-colored roofs | `curtain-rosemary.png` |
| 글렌위버 | stage frame of layered cut-paper oak leaves and twisting branches forming curtains on both sides and an arch on top, small cream and pink paper blossoms, large paper tree trunks at the side wings, foreground row of layered paper leaf bushes along the bottom edge, green roofs, distant row of arches on the hills | `curtain-glenweaver.png` |
| 루미나리아 | stage frame of teal and powder blue paper drapes on both sides, top valance of cut-paper wave scrolls with scallop shells, seaweed garlands and small pearls, foreground cut-paper wave clouds and shells along the bottom edge, blue roofs | `curtain-luminaria.png` |
| 월드맵 | grand cream and gold paper proscenium arch, curtains on the left in dusty rose with roses, top valance mixing rose, oak leaf and seashell paper ornaments, curtains on the right in teal with shells, foreground paper clouds along the bottom edge | `curtain-world.png` |
| 시작 화면 (큰 커튼) | 분홍 커튼 4장: 닫힘 → 반쯤 → 묶임 → 위로 걷힘. 그림 창보다 크게 덮음 | `opening/open-0~3` |

## 4. 화면 구성 (그림이 놓이는 방식)

- **그림 창:** 1280 × 720 (16:9). 화면에서는 가로 약 1240px로 보여요.
- **겹치는 순서 (아래 → 위):** ① 배경(빈 무대) → ② 장식 → ③ 클릭 요소 → ④ 마을 커튼 → ⑤ 오류 노이즈 → ⑥ 대화 · 클로즈업 · 퍼즐 창
- **배경:** 클릭 요소를 뺀 빈 장소 그림. 가장자리는 커튼에 가려지므로 중요한 것은 가운데 쪽에.
- **클릭 요소:** 투명 배경 PNG로 따로. 그림의 **그려진 부분만** 눌려요(투명한 곳을 누르면 뒤의 요소가 눌림). 마우스를 올리면 테두리가 은은하게 빛나요.
- **커튼:** 그림 창 안에서 테두리까지 꽉 채움(가운데는 투명). 마을 커튼은 조금 크게 놓여 위쪽 하늘이 잘려요. 월드맵 커튼은 더 크게(기둥이 창 밖으로 나감).
- **이름표:** 월드맵의 마을 · 마을 지도의 건물에 마우스를 올리면 이름이 떠요(새집 탑 · 시계탑 · 등대 · 글렌위버는 아래쪽에).
- **아래쪽 ▼ 단추:** 맨 아래 가운데. 클릭 요소를 맨 아래 가장자리에 두지 않아요.
- **인물 대화:** 흐린 장면 배경 위 왼쪽에 인물 그림이 크게(얼굴은 위쪽 절반). 아래 1/4은 대화창.
- **클로즈업:** 물건을 누르면 그림 창 전체에 크게. 일부는 빈 종이 그림 위에 사이트가 기호 · 글을 얹어요.

## 5. 그림 크기 · 파일 규칙

| 종류 | 크기 | 배경 | 파일 이름 |
|---|---|---|---|
| 장면 배경 · 클로즈업 · 커튼 · 사이트 배경 | 16:9 (1920×1080 정도면 충분) | 불투명 (커튼은 가운데 투명) | `장면ID.png` · `v-이름.png` · `curtain-마을.png` · `page-stage1~5.png` |
| 클릭 요소 · 장식 | 요소만 크게 (긴 변 1000px 이상) | **투명** | `장면ID-요소ID.png` |
| 인물 그림(대화용) | 세로로 긴 전신 · 상반신 | 투명 | `bella.png` … |
| 퍼즐 부품 | 정사각형, 정면 · 원근 없음, 기준 방향(바늘 · 표시 · ▲는 위) | 투명 | `drawer-wheel.png` … |
| 마우스 포인터 | 정사각형(크게 그리면 32×32로 줄임), 화살표 끝은 왼쪽 위 | 투명 | `cursor-stage1~5.png` |

- 원본은 크게 보내도 돼요. 사이트에 넣을 때 화면 크기에 맞춰 줄이고 **75dpi**로 맞춰요(webp).
- 이름이 헷갈리면 한글로 대충 붙여도 돼요. 25MB가 넘으면 깃허브 **릴리스**에 올려 주세요.

## 6. 장소별 구성 (지금 사이트 기준)

### 월드맵 `WORLD_MAP`
- 소개 문구: 1단계: 로즈메리, 글렌위버, 루미나리아. 세 마을이 모여 있는 지도. / 3단계: 세 마을은 지도 위 같은 자리에 있다. 바다의 윤곽만 조금 어긋나 있다. / 5단계: 세 마을은 제자리에 있다. 마을 사이의 풍경이 종이처럼 찢겨 있다.
- 누를 수 있는 것: 글렌위버(`go-gw`) · 루미나리아(`go-lm`) · 로즈메리(`go-rm`)
- 배경 그림: ✅ 있음

### 로즈메리 `MAP_ROSEMARY` · 로즈메리
- 소개 문구: 1단계: 장밋빛 지붕이 가지런한 로즈메리. 광장 한가운데 시계탑이 서 있다. / 3단계: 시계탑 종이 울린다. 바늘은 아직 그 시각에 닿지 않았다. / 5단계: 시계탑의 문자판이 옆으로 밀려 있다. 종소리는 한참 뒤에 들린다.
- 누를 수 있는 것: 클로버의 집(`m-home`) · 광장 · 시계탑(`m-plaza`) · 도서관(`m-lib`) · 벨라의 잡화점(`m-shop`)
- 배경 그림: ✅ 있음

### 글렌위버 `MAP_GLENWEAVER` · 글렌위버
- 소개 문구: 1단계: 오래된 나무에 둘러싸인 글렌위버. 낮과 밤이 바뀌면 숲에서 들려오는 소리도 달라진다. / 3단계: 숲의 노래가 매번 같은 마디에서 끊긴다. / 5단계: 숲에서는 낮의 지저귐과 밤의 울음소리가 한꺼번에 들린다.
- 누를 수 있는 것: 주야 교대 새집 탑(`m-tower`) · 나이테 회전형 만물상(`m-oaks`) · 시에나의 계절 망토 공방(`m-sienna`) · 마을 주택(`m-house`)
- 배경 그림: ✅ 있음

### 루미나리아 `MAP_LUMINARIA` · 루미나리아
- 소개 문구: 1단계: 바다거북이 편지를 싣고 오가는 항구 마을. 밤이면 바다가 진주빛으로 물든다. / 3단계: 파도가 같은 모양으로 밀려왔다가 같은 모양으로 돌아간다. / 5단계: 바다에는 파도가 두 겹으로 겹쳐 있다. 두 파도가 서로 다른 방향으로 밀려온다.
- 누를 수 있는 것: 바다거북 우체국 등대(`m-light`) · 펄 루미너스 아틀리에(`m-atelier`) · 루루의 카페(`m-cafe`) · 항구(`m-harbor`)
- 배경 그림: ✅ 있음

### 클로버의 집 `RM_HOME` · 로즈메리
- 소개 문구: 1단계: 클로버가 사는 아늑한 집. 모든 것이 제자리에 있다. / 3단계: 분명 옮겨 둔 물건까지 원래 자리에 돌아와 있다. / 5단계: 옮겨 둔 물건이 원래 자리에도 있다.
- 누를 수 있는 것: 책상(`desk`) · 서랍(`drawer`) · 거울(`mirror`)
- 배경 그림: ✅ 있음

### 광장 · 시계탑 `RM_PLAZA` · 로즈메리
- 소개 문구: 1단계: 시계탑이 서 있는 마을 광장. 어느 골목에서 돌아와도 탑이 보인다. / 3단계: 시계판의 테두리가 한쪽으로 밀려 있다. 눈을 떼었다 봐도 그대로다. / 5단계: 시계판이 두 겹으로 어긋나 있다. 탑 아래 광장 바닥에는 틈이 벌어져 있다.
- 누를 수 있는 것: 시계(`clock`) · 게시판(`board`) · 주민1(`plaza-npc`)
- 배경 그림: ✅ 있음

### 도서관 `RM_LIBRARY_EXT` · 로즈메리
- 소개 문구: 1단계: 마을의 기록이 모인 도서관. / 2단계: 마을의 책과 자료가 모여 있는 조용한 곳. 도서관 입구에 다가서면, 문 너머의 소리까지 잦아드는 듯하다. / 3단계: 도서관의 문과 문틀이 조금 어긋나 있다. / 5단계: 도서관 문이 두 겹으로 보인다. 한쪽 문만 문틀에서 비껴나 있다.
- 누를 수 있는 것: 출입 제한 안내문(`lib-notice`) · 도서관 문(`lib-door`) · 아리아(`aria`)
- 배경 그림: ✅ 있음

### 도서관 열람실 `RM_LIBRARY_READING` · 로즈메리
- 소개 문구: 1단계: 책이 빼곡한 열람실. 책을 펼치면 종이 냄새가 난다. / 3단계: 방금 덮은 책을 다시 펼쳤다. 같은 쪽이 나온다. / 5단계: 다른 책을 펼쳐도 같은 문장이 나온다.
- 누를 수 있는 것: 대출 장부(`ledger`) · 책장(`shelf`) · 자료 보관실 문(`to-archive`)
- 배경 그림: ✅ 있음

### 자료 보관실 `RM_LIBRARY_ARCHIVE` · 로즈메리
- 소개 문구: 1단계: 오래된 자료를 모아 둔 보관실. 서류가 선반마다 정리되어 있다. / 3단계: 서류 사이에 빈자리가 있다. 그 자리만 먼지가 묻어 있지 않다. / 5단계: 선반의 서류가 서로 다른 자리에 겹쳐 보인다. 빈자리만 그대로다.
- 누를 수 있는 것: 기록 조각(`fragments`) · 보관함(`archive-box`) · 비밀 기록실 출입구(`to-secret`)
- 배경 그림: ✅ 있음

### 비밀 기록실 `RM_LIBRARY_SECRET` · 로즈메리
- 소개 문구: 1단계: 숨겨진 기록이 남아 있는 방. 문 바깥에서는 보이지 않던 자리다. / 3단계: 오래 비어 있었던 방처럼 보인다. 의자에는 아직 온기가 남아 있다. / 5단계: 기록의 마지막 줄이 옅어졌다가 돌아온다. 그 아래는 비어 있다.
- 누를 수 있는 것: 관찰일지(`journal`) · 오래된 기록(`old-record`)
- 배경 그림: ✅ 있음

### 벨라의 잡화점 `RM_BELLA_SHOP` · 로즈메리
- 소개 문구: 1단계: 벨라가 가게를 지키는 작은 잡화점. 선반마다 생활용품이 놓여 있다. / 3단계: 비어 있던 선반 자리에 같은 물건이 다시 놓여 있다. / 5단계: 낡은 오르골에서 한 음이 난다. 곡은 이어지지 않고 그 음만 되풀이된다.
- 누를 수 있는 것: 벨라(`bella`) · 진열대(`display`) · 장부(`ledger-shop`)
- 배경 그림: ✅ 있음

### 주야 교대 새집 탑 `GW_TOWER` · 글렌위버
- 소개 문구: 1단계: 낮에는 작은 동물과 곤충이, 밤에는 야행성 동물들이 새집 탑의 방을 드나든다. / 3단계: 새가 방을 떠났다. 지저귐은 빈방에서 계속 들린다. / 5단계: 같은 방에 낮의 새와 밤의 동물이 번갈아 나타난다. 방을 드나드는 소리는 한꺼번에 들린다.
- 누를 수 있는 것: 새집 장치(`birdhouse`) · 교대 기록(`shift-log`)
- 배경 그림: ✅ 있음

### 나이테 회전형 만물상 `GW_OAKS` · 글렌위버
- 소개 문구: 1단계: 오래된 빈 고목 속 만물상. 나이테를 따라 놓인 선반이 천천히 돈다. / 3단계: 선반이 돌 때마다 같은 도토리 그릇이 눈앞을 지나간다. 그다음 물건은 나오지 않는다. / 5단계: 선반은 한쪽으로 도는데, 위에 놓인 물건들은 반대쪽으로 밀린다.
- 누를 수 있는 것: 오크스(`oaks`) · 회전 선반(`shelf-spin`) · 오래된 물건(`old-thing`)
- 배경 그림: ✅ 있음

### 시에나의 계절 망토 공방 `GW_SIENNA` · 글렌위버
- 소개 문구: 1단계: 시에나가 사계절의 바람을 거미줄 실과 함께 엮어 망토를 만드는 공방. / 3단계: 작업대 위 망토 자락이 흔들린다. 옆에 늘어진 실은 움직이지 않는다. / 5단계: 바늘은 다음 땀으로 넘어가는데, 방금 꿰맨 자리가 다시 풀린다.
- 누를 수 있는 것: 시에나(`sienna`) · 망토 옷걸이(`rack`) · 망토 도안(`cloak`) · 작업대(`workbench-gw`)
- 배경 그림: ✅ 있음

### 마을 주택 `GW_HOUSE` · 글렌위버
- 소개 문구: 1단계: 숲속의 작은 집. 안에서 찻물 끓는 소리가 들린다. / 3단계: 찻물이 끓어오르는 소리가 들린다. 잠시 뒤, 똑같은 소리가 처음부터 다시 난다. / 5단계: 찻물 끓는 소리가 끊겼다가 한꺼번에 두 번 들린다.
- 누를 수 있는 것: 주민2(`gw-resident`) · 주민 명부(`registry`)
- 배경 그림: ✅ 있음

### 바다거북 우체국 등대 `LM_LIGHTHOUSE` · 루미나리아
- 소개 문구: 1단계: 등대지기가 거북이 우체부들의 길을 살피는 곳. 이곳에서 출발한 편지에는 바다의 온기가 밴다. / 3단계: 편지를 꺼냈는데 우편함 안에 같은 편지가 또 들어 있다. / 5단계: 등대 불빛이 같은 구간을 두 번 비춘다. 정작 그다음 바닷길은 밝아지지 않는다.
- 누를 수 있는 것: 노아(`noa`) · 우편함(`mailbox`) · 편지(`letter`)
- 배경 그림: ✅ 있음

### 펄 루미너스 아틀리에 `LM_ATELIER` · 루미나리아
- 소개 문구: 1단계: 투명한 유리 외벽 너머로 작업장과 해파리 수조가 보이는 펄 루미너스 아틀리에. / 3단계: 수조의 해파리는 움직이는데, 유리벽에 비친 빛은 한 박자 늦게 따라온다. / 4단계: 수조의 빛이 꺼졌다. 유리벽 안에서는 아직 해파리가 빛나고 있다.
- 누를 수 있는 것: 유리 작품(`glass`) · 작업대(`workbench-lm`)
- 배경 그림: ✅ 있음

### 루루의 카페 `LM_CAFE` · 루미나리아
- 소개 문구: 1단계: 해초 디저트와 젤리를 내는 카페. 수조의 해파리빛이 테이블에 은은하게 번진다. / 3단계: 수조의 해파리는 빛나고 있는데 테이블 위 조명만 잠깐 꺼졌다. / 5단계: 테이블 위의 빛이 꺼졌다 켜진다. 빈자리부터 매번 같은 순서로 밝아진다.
- 누를 수 있는 것: 루루(`lulu`) · 메뉴판(`menu`) · 해파리 조명(`jelly`)
- 배경 그림: ✅ 있음

### 항구 `LM_HARBOR` · 루미나리아
- 소개 문구: 1단계: 바닷바람이 드는 작은 항구. 물가에 서면 파도 소리가 가까이 들린다. / 3단계: 파도가 부두 가장자리에 닿는다. 물결은 움직이는데 소리가 들리지 않는다. / 5단계: 파도는 이미 부서졌다. 잠시 뒤에야 부두에 부딪치는 소리가 들린다.
- 누를 수 있는 것: 선착장(`pier`) · 표지판(`sign`)
- 배경 그림: ✅ 있음

## 7. 퍼즐 단서 그림에 꼭 들어가야 하는 것

| 그림 | 들어갈 글 · 숫자 · 기호 | 쓰이는 퍼즐 |
|---|---|---|
| `v-sign` ✅ | 루미나리아 항구 / ⛴️ 4:17 | 서랍 자물쇠 417 |
| `v-clock` ✅ | 로마 숫자 시계 11:59, 시계 방향 화살표 | 회전 선반 5911 · 유리 조각(시계 방향) |
| `v-book` ✅ | 「나이테 읽는 법」, 링 번호 1~4(바깥→안), 긴 바늘 1 · 짧은 바늘 2 | 회전 선반 |
| `v-shopledger` ✅ | 날짜 모두 봄 3일, 마지막 줄 🐴✉️ 6:20 | 우편함 시계 6:20 |
| `v-registry` ✅ | 🌹 클로버 벨라 아리아 토비 / 🍂 오크스 시에나 마렌 페넬 / 🐚 노아 루루 로완 (하나 없음) | 대출 장부(하나) |
| `v-ledger` ✅ | 5줄 모두 봄 3일 · 하나 · 첫 번째 하루 | 대출 장부를 푼 뒤 |
| `v-cloak` ✅ | 위 해 · 가운데 시계탑 · 아래 물결 | 기록 조각 |
| `v-jelly` ✅ | 왼→오 노랑 · 파랑 · 초록 · 분홍 (켜지는 순서 파랑→분홍→노랑→초록) | 새집 레버 |
| `v-shiftlog` ✅ | 머리 🌅🐦↑ ☀️🐦← 🌇🐦↓ 🌙🐦↑ ✓, 7줄 모두 봄 3일 · 05:12:00 · 11:59:00 · 17:44:00 · 23:59:00 | 유리 조각(순서 · ▲ 방향) |
| `v-record` ✅ | 왼쪽부터 ☀️ ← 🌙 ← 🌅 ← 🌙 ← 🌇 ● (오른쪽 ●부터 읽음) | 등대 신호 |
| `v-board` ✅ | 같은 공지 2장, 각각 빨간 ▲ | 지워진 쪽수 ▲=2 |
| `v-mailbox` ✅ | 봉인 편지 3통, 각각 ● | 지워진 쪽수 ●=3 |
| `v-workbench` ✅ | ★ 표 + 땀 정확히 7개(번호 없음), 7번째에 바늘 | 지워진 쪽수 ★=7 |

## 8. 그림 현황 — 남은 것

### 꼭 필요한 것
- ✅ 장면 · 클릭 요소 · 인물 · 클로즈업 · 퍼즐 부품 · 커튼 · 로고는 **모두 들어와 있어요.**

### 지금 임시로 들어가 있는 것 (바꾸면 좋은 것)
- ⬜ **마우스 포인터 5장** `cursor-stage1~5.png` — 지금은 제가 만든 임시 화살표. 크림색 종이 화살표 + 진한 테두리, 단계가 오를수록 노이즈 · 색 어긋남 · 깨짐 · 5단계는 회색.

### 있으면 좋은 것 (선택)
- ⬜ **오작동 배경** `장면ID_err.png` (4단계부터 바뀌는 판, 장면마다). 배경 프롬프트 끝에 아래 문장을 붙여 같은 구도로:
```
malfunction state: same composition and buildings, dark blue-violet and indigo palette, restrained red horizontal glitch noise lines, red glowing windows and lamps, slight color misregistration, paper sky torn open in cracks, cracked and split paper floor, structure still readable
```
- ⬜ **단계별 균열 한 장 그림** `crack-stage4.png` · `crack-stage5.png` (지금은 찢김 조각 10장을 흩어 붙임)
- ⬜ **무대 뒤 작업물** — 그래픽노블 · 아트북(캐릭터 · 환경 · 랜드마크 · 키 비주얼) · 영상
