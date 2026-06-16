# 언론 창작물 수집 — Fable 5 / Mythos 5로 *만든 결과물* 보도

- **수집 에이전트:** creation-src-news
- **수집 시각:** 2026-06-16 (KST)
- **공개 창:** 2026-06-09 ~ 2026-06-15
- **수집 범위:** 국내외 언론에서 "누가 Fable 5/Mythos 5로 무엇을 만들었다"가 *기사 소재*가 된 사례만. 셧다운·수출통제·가격·환불·안전 논란 등 **사건 보도는 제외**(사건 리서치 영역).

> ⚠️ **접근성 메모(도구 제약):**
> - 본 실행 환경에서 **WebSearch 비활성** → WebFetch로 Bing News / Bing Web / DuckDuckGo(HTML) 검색엔진과 원문에 적용.
> - **DuckDuckGo는 후반부 CAPTCHA로 차단**, 차단 후 Bing으로 전환.
> - **Financial Express 원문 직접 fetch 차단**(host 차단 + `/about/` 경로 402). 본문은 텍스트 추출 프록시(r.jina.ai)로 확보 → 본 항목은 **(프록시 경유 본문 확보)** 표시.
> - **X(트위터) 포스트 직접 fetch 차단**(402 Payment Required, 인증 필요). 기사가 인용·링크한 X URL은 **기사가 surfacing한 그대로** 기록하되, 본 에이전트가 라이브 포스트를 독립 검증하진 못함 → **(라이브 X 미검증, 기사 인용 기반)** 표시. HN·소셜 수집 에이전트가 도달 가능하므로 작품명/핸들로 교차 dedup 권장.
> - 기존 `_workspace/03_media_*`·`03_korean_*`·`03_industry_*` 수집물을 먼저 통독 → 그 안의 보도는 **거의 전부 사건(셧다운/규제/가격/안전) 보도**였고, 유일하게 "만든 것"에 근접한 TechCrunch 제목("Fable 5 can make weirdly fun video games...")은 **제품 능력 소개일 뿐 특정 창작물 명시 없음** + 원문 URL이 현재 404. 따라서 창작 사례 보도는 아래 신규 발굴 1건이 핵심.

---

## 창작 사례 보도 (Creations covered by media)

> 표 컬럼: 작품명 | 제작자 | 무엇 | tool_context | url | 보도매체 | 보도일

### A. 매체 큐레이션 기사 (1건 — 복수 창작물 묶음 보도)

**기사:** "What coders built with Claude Fable 5 in 24 hours: from Minecraft clones to a Lovable rival"
- **보도매체:** The Financial Express (인도, 영문)
- **보도일:** 2026-06-10
- **기사 URL:** https://www.financialexpress.com/life/technology-what-coders-built-with-claude-fable-5-in-24-hours-from-minecraft-clones-to-a-lovable-rival-4264001/
- **성격:** Fable 5 출시 첫 24시간 내 개발자들이 만든 결과물을 X 포스트 중심으로 묶어 소개한 **창작 큐레이션 기사**. 사건 보도가 아니라 "사람들이 무엇을 만들었나"가 소재. **(프록시 경유 본문 확보)**

기사가 소개한 개별 창작물(라이브/소셜 URL은 기사가 인용한 그대로):

| 작품명 | 제작자 | 무엇 | tool_context | url | 보도매체 | 보도일 |
|--------|--------|------|--------------|-----|----------|--------|
| Minecraft 클론 | Chris (@ChrissGPT) | 다중 바이옴·낮/밤 사이클·여러 광석·동굴을 갖춘 풀 게임. 기사 인용: "Multiple Biomes, day time/night time, different ores, Caves & more!" 약 20분 만에 생성 주장 | Claude Fable 5로 생성(원샷/바이브코딩) | https://x.com/ChrissGPT/status/2064441716908703780 *(라이브 X 미검증, 기사 인용 기반)* | The Financial Express | 2026-06-10 |
| Pokémon Gen-1 클론 | Chris (@ChrissGPT) | 151마리 1세대 포켓몬, 실제 앞/뒤 스프라이트·파티 아이콘·울음소리·기본 스탯·타입·기술셋·진화 포함. 기사 인용: "All 151 Gen-1 Pokémon real sprites (front/back), party icons, actual cries" | Claude Fable 5(추론 약 1시간) | https://x.com/ChrissGPT/status/2064460197423153379 *(라이브 X 미검증, 기사 인용 기반)* | The Financial Express | 2026-06-10 |
| HermesWorld MMO 개선 | Eric (@outsource_) | 인간+AI 에이전트가 함께하는 라이브 MMO에서 버그 수정. 기사 인용: "Fable 5 just found and fixed 6 bugs in one afternoon" | Claude Fable 5로 디버깅/패치 | https://x.com/outsource_/status/2064445062302605679 *(라이브 X 미검증, 기사 인용 기반)* | The Financial Express | 2026-06-10 |
| 3D 델리(Delhi) 지도 | Pankaj Kumar (@pankajkumar_dev) | 약 150만 토큰을 사용해 만든 델리 3D 시각화 | Claude Fable 5(~1.5M 토큰) | https://x.com/pankajkumar_dev/status/2064581926841987289 *(라이브 X 미검증, 기사 인용 기반)* | The Financial Express | 2026-06-10 |
| Lovable/Replit 류 바이브코딩 앱 클론 | (YouTube 크리에이터, 미상) | 원본 플랫폼보다 낫다고 주장한 "Lovable rival" — 바이브코딩 앱 클론 | Claude Fable 5로 클론 빌드 | (기사 내 개별 링크 미명시) | The Financial Express | 2026-06-10 |
| 비주얼라이저 동반 오리지널 멜로디 | (커뮤니티 예시, 미상) | 동기화된 시각화가 붙은 음악 작곡 데모 | Claude Fable 5로 음악+시각화 생성 | (기사 내 개별 링크 미명시) | The Financial Express | 2026-06-10 |

---

## 미검증/제외 처리 항목 (정직 기록)

- **Warframe 빌드 계산기 앱** (MSN "Hot take: ChatGPT beats Claude for vibe coding right now", https://www.msn.com/en-us/news/technology/hot-take-chatgpt-beats-claude-for-vibe-coding-right-now/ar-AA23dJr8) — 검색에 잡혔으나 **보도일 "1 month ago"(공개 창 이전)** 이고 Fable 5 이전 Claude 버전에 대한 글로 보여 **공개 창 밖·작품 도구맥락 불일치 → 제외**.
- **TechCrunch "Anthropic's Fable 5 can make weirdly fun video games with the click of a button"** (2026-06-10경) — 기존 `03_media`에 헤드라인 색인. **특정 창작물·제작자·라이브 URL 없는 제품 능력 소개**이며 원문 URL 현재 404 → 창작 사례로 기록하지 않음(맥락 참고만).
- **AI타임스 "아티피셜 애널리시스, '딥SWE' 벤치마크 도입…'페이블 5' 코딩 1위 등극"** (idxno=211706, 2026-06-14) — 본문 확인 결과 **벤치마크 순위 결과** 기사이지 누가 무엇을 만든 사례 아님 → 제외.
- **Ladybird 브라우저 WASM 포팅** (과업 예시로 제시된 사례) — **언론 보도로는 확인 불가.** 검색 중 Ladybird의 LibJS 엔진이 "Claude Code and Codex" 도움으로 개발됐다는 정황만 단편적으로 노출됐을 뿐, *Fable 5로 Ladybird를 WASM 포팅했다*는 **매체화된 보도는 발견되지 않음** → 본 파일에 기록하지 않음(HN/GitHub 수집 에이전트 영역일 가능성).

---

## 검색 시도 기록 (재현성)

- **사용 도구:** WebFetch (WebSearch 비활성 대체) — Bing News/Web, DuckDuckGo HTML, r.jina.ai 텍스트 프록시
- **시도 키워드:**
  1. `"Fable 5" OR "Mythos 5" built OR ported OR "made with" OR demo OR Ladybird WASM`
  2. `Anthropic Fable 5 Ladybird browser WASM port`
  3. `Anthropic Fable 5 vibe coding app game built`
  4. `"Fable 5" Anthropic "built with" OR "one-shot" OR "ported" OR demo game`
  5. `"Claude Fable 5" coders built OR "vibe coded" OR clone OR "build in"`
  6. `Financial Express "what coders built with Claude Fable 5" Minecraft Lovable`
  7. (한국어) `페이블 5 만들었다 OR 게임 OR 앱 바이브코딩`
- **0건/미확인:** 국내 매체(AI타임스·ZDNet Korea·전자신문·블로터 등) — **창작 사례 보도 미발견**. 한국 매체 보도는 전량 사건(출시/숨겨진 가드레일/셧다운/소버린AI/아마존 제보) 보도였음.

---

## 협업 통보 (→ creation-curator)
- **dedup 키:** 작품명/제작자 핸들(@ChrissGPT Minecraft·Pokémon, @outsource_ HermesWorld, @pankajkumar_dev 3D Delhi)은 HN·소셜 수집물과 겹칠 가능성 높음. 본 기사는 X 포스트들을 *매체가 묶어 소개*한 2차 보도이므로, 소셜 1차 포스트가 별도 수집되면 **"보도매체 = Financial Express(매체화)" 메타만 병합**하고 중복 카드 생성 금지.
- **라이브 검증 위임:** X URL 4건은 인증 차단으로 본 에이전트 미검증 → 소셜 수집 에이전트가 라이브 여부·핸들 정확성 확인 권장.

---

## 완료 보고 요지
- **창작 사례 보도 수집 건수:** 매체 큐레이션 기사 **1건**(Financial Express), 그 안에 묶인 개별 창작물 **6건**(이름 있는 작품 4 + 미상 제작자 2).
- **핵심 사례:** @ChrissGPT의 Minecraft·Pokémon Gen-1 클론(20분~1시간 원샷 생성)이 가장 구체적·검증 가능. @pankajkumar_dev의 3D 델리 지도(~1.5M 토큰)도 도구맥락 명확.
- **사건 보도 vs 창작 보도 비율 소감:** 압도적으로 **사건 보도 우세**. 기존 3개 미디어/한국/산업 수집물(40여 항목)은 사실상 100% 셧다운·수출통제·가격·안전·소버린AI 사건 보도였고, "Fable 5로 무엇을 만들었나"를 소재로 삼은 매체 기사는 **Financial Express 단 1건**이 확인됨. 즉 출시(6/9~10) 직후 짧은 창작 붐(첫 24시간 데모)이 있었으나, 6/12 셧다운 이후 언론의 관심이 전적으로 규제·사건으로 쏠리면서 창작물 보도는 거의 묻힌 양상.
