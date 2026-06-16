# HN 창작물 수집 — Fable 5 / Mythos 5 로 만든 결과물

## 접근성 메모 (HN Algolia API)

- **HN Algolia API 정상 작동.** `https://hn.algolia.com/api/v1/search` 및 `/items/{objectID}` 모두 응답.
- **주의:** `numericFilters`의 비교 연산자 `>` / `<` 는 URL 인코딩 필수(`%3E` / `%3C`). 인코딩 안 하면 `400 Bad Request` (셸 리다이렉트 아님, Google 프런트 400). 공개 창 필터: `created_at_i%3E1780963200,created_at_i%3C1781568000` (6/9 16:00 UTC ~ 6/16 00:00 UTC).
- 쿼리: `query=Fable&tags=story` (239건), `tags=show_hn` (35건), `query=Mythos&tags=story` (64건), 그리고 `vibe coded Fable`, `built with Fable`, `ClaudeCraft`, `one shot Fable`, `ported Fable`, `Fabel`(오타), `Fable game/generated/three.js` 등 변형. 회고 스레드 댓글은 `items/{objectID}` 트리 워크로 수집.
- **수집 포화 확인:** 변형 쿼리 반복 시 동일 후보가 재출현 → 창작물 목록은 사실상 전수에 가까움.
- **노이즈 제외:** "Fable" 단독 무관 제품(게임 Fable 등)은 미발견. `zerodecimal` Go lib(48507241)은 "vibe coded"지만 제목/맥락에 Fable·Mythos 명시 없음 → **제외**. FablePool(브랜드명에 Fable 포함하나 Fable이 *빌드 주체*인 플랫폼) → 경계 사례로 별도 표기.

---

## A. 검증된 핵심 창작물 (Fable 5/Mythos 5로 직접 제작 — 명시 맥락)

### 1. World of ClaudeCraft (vibe-coded MMORPG) — 핵심
- **작품명:** World of ClaudeCraft
- **제작자:** ls-sadboy (HN 댓글 "Creator here"), repo owner `levy-street` / 제출자 beatthatflight
- **무엇:** 브라우저 바닐라-WoW 풍 마이크로 MMORPG. 9개 클래식 직업, 3개 존, 5인 인스턴스 던전, 파티/듀얼/거래, 영속 캐릭터. 무료 플레이.
- **tool_context:** "I built this with Fable over a couple of days, on the side." MIT 오픈소스. CREDITS.md에 모델 링크 명시. (회의론 댓글 다수: 버그/잰크 있으나 3D+2D UI 일관성은 인상적이라는 평)
- **live_url:** https://worldofclaudecraft.com/ | repo: https://github.com/levy-street/world-of-claudecraft (CREDITS.md 존재)
- **objectID/points:** 48509143 / 94pt / 105 comments (중복 제출 48503208 / 2pt)
- **created_at:** 2026-06-12T20:34:42Z

### 2. minigames.world — 80개 미니게임 (Show HN) — 핵심
- **작품명:** 80 mini-games ("minigames.world")
- **제작자:** legocoder
- **무엇:** 셧다운 전에 Fable로 생성한 80개 브라우저 미니게임 모음(다수 클론 — Tetris류 등; Cipher Lock 등 코드브레이커 게임 호평 댓글). 잘 다듬어지고 테마 일관성 있음.
- **tool_context:** "I built 80 mini-games using Fable before it was shut down." 제작자 해명: "Elixir로 에이전트·코드 오케스트레이션을 설계하고 claude code를 가드했다 — 내가 만든 것이 맞다." (AI 저작권/클론 논쟁 댓글 다수)
- **live_url:** https://minigames.world/en (예: https://minigames.world/en/feed/cipher-lock)
- **objectID/points:** 48522555 / 53pt / 74 comments
- **created_at:** 2026-06-13T23:35:40Z

### 3. Pacman AI (Show HN) — 핵심
- **작품명:** Pacman AI
- **제작자:** javierluraschi
- **무엇:** Claude Fable 5로 생성한 팩맨 게임.
- **tool_context:** "Generated with Claude Fable 5"
- **live_url:** https://pacmanai.com/
- **objectID/points:** 48484627 / 8pt / 8 comments
- **created_at:** 2026-06-11T00:15:48Z

### 4. Ladybird 브라우저 → WASM 원샷 포팅 ($552) — 핵심
- **작품명:** Ladybird Browser → WebAssembly 원샷 포팅
- **제작자:** HeyPuter (HN 제출 ent101)
- **무엇:** Fable 5가 Ladybird 브라우저를 단일 프롬프트("one shot")로 WebAssembly에 포팅, 비용 $552.
- **tool_context:** "Fable 5 Ported the Ladybird Browser to WebAssembly in One Shot and It Cost $552" (1차 출처 트위터 — creation-curator가 실제 산출물 검증 필요)
- **live_url:** https://twitter.com/HeyPuter/status/2065114471589089729 (외부 트윗, 응답 확인 필요)
- **objectID/points:** 48492875 / 26pt / 10 comments
- **created_at:** 2026-06-11T16:53:11Z

### 5. Shepherd's Dog — A Game by Fable
- **작품명:** Shepherd's Dog
- **제작자:** vnglst (Koen van Gilst, koenvangilst.nl/lab)
- **무엇:** Fable이 만든 양치기 개 게임 + 제작 과정 글(lab 포스트).
- **tool_context:** "A Game by Fable"
- **live_url:** https://koenvangilst.nl/lab/claude-fable-shepherds-dog
- **objectID/points:** 48513728 / 185pt / 132 comments
- **created_at:** 2026-06-13T05:44:46Z

### 6. Squishy & Friends (게임, Show HN)
- **작품명:** Squishy & Friends
- **제작자:** franze (franzai.com)
- **무엇:** "Claude Fabel 5"(오타)가 코딩한 게임 — "and it is good".
- **tool_context:** "Claude Fabel 5 coded a game"
- **live_url:** https://squishy.franzai.com/
- **objectID/points:** 48506364 / 5pt
- **created_at:** 2026-06-12T16:43:59Z

### 7. Soldat → Arena Combat AI Trainer (Show HN)
- **작품명:** Soldat TS port + Arena Combat AI Trainer (soldat.bobbby.online)
- **제작자:** rhgraysonii
- **무엇:** Soldat 게임을 TypeScript로 포팅하려 시작 → 게임뿐 아니라 봇 학습용 신경망/AI 트레이닝 시스템으로 발전.
- **tool_context:** "I had Fable clone a game, it turned it into an arena combat AI trainer." "port the game Soldat to Typescript ... ended up with a full system to train AI bots ... building a neural net"
- **live_url:** https://soldat.bobbby.online/
- **objectID/points:** 48504995 / 5pt
- **created_at:** 2026-06-12T14:55:15Z

### 8. Checkpoint! — 공항 보안 시뮬 게임 (Show HN)
- **작품명:** Checkpoint!
- **제작자:** yaodub
- **무엇:** 공항 보안 시뮬레이션 게임 — 승객 관리, 로프 배리어 배치, 레인 개방. Fable 능력 테스트용으로 제작.
- **tool_context:** "built with Claude Fable" / "Fable just came out and I wanted to see what it was actually capable of."
- **live_url:** https://yaodub.com/games/checkpoint/
- **objectID/points:** 48493384 / 2pt
- **created_at:** 2026-06-11T17:24:31Z

### 9. bluhe.ai — TikTok 스타일 영상 검색엔진 (Show HN)
- **작품명:** bluhe.ai (Google 클론, 영상 결과)
- **제작자:** dhavd (self-described vibe-coder)
- **무엇:** Fable로 2시간 만에 Google을 클론하되 텍스트 대신 TikTok 스타일 영상 결과를 반환하는 검색.
- **tool_context:** "Fable clone Google in 2hr" / "I'm a vibe-coder ... make search fun again"
- **live_url:** https://www.bluhe.ai
- **objectID/points:** 48530421 / 4pt
- **created_at:** 2026-06-14T17:57:29Z

### 10. brandlm.ai — 하루 만에 만든 스타트업 (Show HN, Mythos)
- **작품명:** BrandLM (brandlm.ai)
- **제작자:** trungnx2605
- **무엇:** Claude Mythos로 전체 사이트를 하루 만에 구축. 모델 셧다운 후 Opus로 회귀.
- **tool_context:** "I used Claude Mythos to build the full site in 1 day. Then Anthropic removed the model, so I had to go back to Opus."
- **live_url:** https://www.brandlm.ai/
- **objectID/points:** 48537239 / 9pt
- **created_at:** 2026-06-15T06:13:48Z

### 11. tiforia.live — 셧다운 직전 만든 게임
- **작품명:** Tiforia (게임)
- **제작자:** zcapps
- **무엇:** "Fable로 셧다운 직전에 만든 게임."
- **tool_context:** "Built this game with Fable just before it went down"
- **live_url:** https://tiforia.live
- **objectID/points:** 48521415 / 4pt
- **created_at:** 2026-06-13T21:00:50Z

### 12. RequiemGPT — 단일 프롬프트로 만든 모델 (오픈소스)
- **작품명:** RequiemGPT
- **제작자:** zuda (princezuda)
- **무엇:** "Claude Fable Five가 단일 프롬프트로 모델을 만들었다, 완전 오픈소스."
- **tool_context:** "Built a model with one prompt. It's fully open sourced"
- **live_url:** https://github.com/princezuda/-RequiemGPT-/tree/main (repo 유효성/실체 검증 필요)
- **objectID/points:** 48468978 / 4pt
- **created_at:** 2026-06-09T22:56:56Z

---

## B. 생성 아트 / 3D / CAD (1차 출처 외부, 산출물 검증 필요)

### 13. cad.fun — Mythos가 만든 펠리컨-자전거 3D 모델
- **작품명:** Pelican on a bicycle (3D, implicit)
- **제작자:** softservo (cad.fun)
- **무엇:** "Mythos, make me a pelican on a bicycle (in 3D)" — Simon Willison식 펠리컨 벤치마크의 3D 버전. cad.fun implicit 파일로 결과 공유.
- **tool_context:** Mythos 생성 3D CAD
- **live_url:** https://www.cad.fun/?file=implicits%2Fpelican-bicycle.implicit.js
- **objectID/points:** 48512031 / 2pt
- **created_at:** 2026-06-13T02:27:05Z

### 14. Fable Three.js 원샷 3D 그래픽
- **작품명:** (제목 없음) Three.js 3D 그래픽 원샷 생성
- **제작자:** 제출 binyu / 원작 트위터 @ChrissGPT
- **무엇:** "Fable 5 one-shots pristine 3D graphics with Three.js" — 단일 프롬프트로 정교한 Three.js 3D.
- **tool_context:** Fable 5 원샷 Three.js
- **live_url:** https://twitter.com/ChrissGPT/status/2065193150222663959 (외부 트윗, 응답 확인 필요)
- **objectID/points:** 48503999 / 1pt
- **created_at:** 2026-06-12T13:46:10Z

### 15. 시계 무브먼트 CAD 원샷 (논란 — 기하 오류 주장)
- **작품명:** Watch movement CAD model (원샷 주장)
- **제작자:** 제출 carodgers / 원작 트위터 @quanghuynt14
- **무엇:** "Fable이 시계 무브먼트 CAD를 원샷했다"는 주장 + "geometry invalid"라는 반박. **산출물 실재하나 품질 논란** — creation-curator가 검증 시 양면 표기 권장.
- **tool_context:** Fable 원샷 CAD (검증 실패 주장 병기)
- **live_url:** https://twitter.com/quanghuynt14/status/2064509430650065278 (외부 트윗, 응답 확인 필요)
- **objectID/points:** 48496329 / 3pt
- **created_at:** 2026-06-11T21:00:10Z

---

## C. 도구·통합·에이전트 (Fable을 *통합/운용*한 결과물 — 경계 사례)

> 주: "Fable로 만든 작품"보다는 "Fable을 돌리는 도구/통합". 큐레이션 시 별도 섹션 권장.

### 16. zot 코딩 에이전트 — Fable 5 빌트인 카탈로그 통합
- **작품명:** zot (코딩 에이전트)
- **제작자:** patriceckhart
- **무엇:** zot 코딩 에이전트가 Claude Fable 5를 빌트인 모델 카탈로그에 일시 추가.
- **tool_context:** Fable 5 통합(운용 도구)
- **live_url:** https://github.com/patriceckhart/zot
- **objectID/points:** 48465356 / 9pt
- **created_at:** 2026-06-09T18:27:00Z

### 17. /architect (architect-loop) — Fable 오케스트레이션 워크플로
- **작품명:** /architect (architect-loop)
- **제작자:** DanMcInerney
- **무엇:** Fable이 오케스트레이션/리뷰, Codex가 빌드 → Fable 토큰 80% 절감하는 에이전트 루프.
- **tool_context:** Fable orchestrates/reviews, Codex builds
- **live_url:** https://github.com/DanMcInerney/architect-loop
- **objectID/points:** 48509133 / 104pt / 41 comments
- **created_at:** 2026-06-12T20:33:22Z

### 18. Lanes — 병렬 에이전트 세션에서 Fable 5 실행
- **작품명:** Lanes (lanes.sh)
- **제작자:** s-xyz
- **무엇:** Lanes가 병렬 에이전트 세션 전반에서 Claude Fable 5를 실행하도록 지원.
- **tool_context:** Fable 5 병렬 에이전트 실행 도구
- **live_url:** https://lanes.sh/blog/claude-fable-5
- **objectID/points:** 48475266 / 4pt
- **created_at:** 2026-06-10T12:25:56Z

### 19. Visa Vulnerability Agentic Harness (Mythos로 빌드)
- **작품명:** Visa Vulnerability Agentic Harness
- **제작자:** 제출 binyu (repo: visa org)
- **무엇:** Mythos로 만든 취약점 분석 에이전트 하네스. (repo가 실제 visa org 소속인지 검증 필요 — 신뢰도 주의)
- **tool_context:** "built with Mythos"
- **live_url:** https://github.com/visa/visa-vulnerability-agentic-harness
- **objectID/points:** 48521784 / 2pt
- **created_at:** 2026-06-13T21:43:18Z

### 20. pxpipe — Fable 사용량 폭주 방지 도구 (댓글 발굴)
- **작품명:** pxpipe
- **제작자:** teamchong (스레드 48485950 "Tell HN: Fable too expensive" 댓글)
- **무엇:** "Fable이 사용량 한도를 폭파시키는 걸 막으려고 만든 것."
- **tool_context:** "built this to stop fable blowing up my usage limit"
- **live_url:** https://github.com/teamchong/pxpipe
- **objectID/points:** 48485950 (부모 스레드) / 부모 17pt — 댓글 항목
- **created_at:** 2026-06-11T04:01:36Z (댓글)

---

## D. 메타/위트 사이트 (창작물이나 "작품"보다는 사건 코멘트 — 큐레이션 재량)

### 21. isfable5available.com — "Is Fable 5 available? (it is not)" (Show HN)
- **작품명:** Is Fable 5 available?
- **제작자:** (제출자 미상, Show HN)
- **무엇:** Fable 5 가용 여부를 알려주는 단일 목적 위트 사이트("it is not"). 셧다운 사건에 대한 메타 코멘트성 미니 창작물.
- **tool_context:** Fable 셧다운 풍자 사이트 (Fable로 만든 것인지 불명 — meta)
- **live_url:** https://isfable5available.com
- **objectID/points:** 48533616 / 8pt
- **created_at:** 2026-06-14T22:33:17Z

### 22. FablePool (Show HN, 경계 사례)
- **작품명:** FablePool
- **제작자:** matthewbarras
- **무엇:** 프롬프트 뒤에 돈을 모으면 Fable이 공개적으로(in public) 빌드해주는 플랫폼. Fable이 *빌드 주체*인 서비스(개별 결과물 아님).
- **tool_context:** "pool money behind a prompt, and Fable builds it in public"
- **live_url:** https://fablepool.com
- **objectID/points:** 48496539 / 524pt / 275 comments (HN 상위 노출)
- **created_at:** 2026-06-11T21:17:30Z

---

## 큐레이터 인계 메모
- **명확한 게임/앱 창작물(A):** World of ClaudeCraft, minigames.world(80개), Pacman AI, Shepherd's Dog, Squishy & Friends, Soldat AI Trainer, Checkpoint!, bluhe.ai, BrandLM, Tiforia, RequiemGPT.
- **외부 트위터 1차 출처(B + Ladybird):** Ladybird WASM 포팅, Three.js 3D, 펠리컨 3D, 시계 CAD(논란) — live_url 응답 확인 + Wayback 보강 권장.
- **도구/통합(C):** zot, /architect, Lanes, Visa harness, pxpipe — "작품"보다 "운용". 별도 섹션 권장.
- **메타(D):** isfable5available, FablePool — "작품" 분류 재량.
- **중복:** World of ClaudeCraft 2회 제출(48509143 주, 48503208 부). 타 소스(Reddit/Twitter)와 dedup 시 worldofclaudecraft.com / levy-street repo 키로 매칭.
- **공개 창 준수:** 전 항목 created_at 6/9~6/15 검증 완료(B의 외부 트윗 날짜는 HN 제출 기준).
