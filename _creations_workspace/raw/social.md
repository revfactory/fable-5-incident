# 소셜/X 창작물 수집 — Fable 5 / Mythos 5로 *만든 결과물*

- **수집 에이전트:** creation-src-social
- **수집 시각:** 2026-06-16 KST
- **공개 창:** 2026-06-09 ~ 06-15
- **수집 대상:** "내가 Fable 5로 X를 원샷 생성/포팅했다" 류 **창작물만** (정부 차단 등 *반응*은 제외)

---

## ⚠️ 플랫폼별 접근성 (차단 현황 — 빈 데이터로 숨기지 않음)

| 플랫폼/경로 | 직접 접근 | 결과 | 비고 |
|------------|----------|------|------|
| X (twitter.com) | ❌ 차단 | HTTP 301 → x.com 리다이렉트 | 모든 트윗 URL이 x.com 으로 강제 이동 |
| X (x.com) | ❌ 차단 | **HTTP 402 Payment Required** (로그인/인증 벽) | 트윗 본문 직접 추출 불가 |
| Nitter (nitter.net) | ❌ 차단 | 빈 응답 (콘텐츠 없음) | 인스턴스 무응답 |
| xcancel (xcancel.com) | ❌ 차단 | **HTTP 503 Service Unavailable** | 미러 다운 |
| r.jina.ai 프록시 → x.com | ❌ 차단 | **HTTP 451 Unavailable For Legal Reasons** | 프록시 경유도 차단 |
| Bluesky | (미시도) | — | 이전 리서치에서 API 403 차단 확인됨 |
| **HN Algolia API (hn.algolia.com)** | ✅ **가능** | 정상 | **X 창작물의 제목·URL·게시일·HN 토론을 교차확인하는 유일한 경로** |
| Testing Catalog | ✅ 가능 | 창작물 기사 **없음** | 차단 *반응* 기사만 존재(03_social 승계). 창작물 임베드 0건 |

**요지:** X 본문은 어떤 경로로도 직접 추출 불가(402/451/503/빈응답). 따라서 아래 X 창작물은 **HN에 제출된 트윗 링크 + HN 토론 임베드**로 교차확인했다. 트윗 *본문 전체*는 미확인이며, **제목(=무엇을 만들었는지)·URL·게시일·HN 토론 내용**만 확인된 사실로 기록한다. 인게이지먼트(좋아요/RT) 수치는 전부 미확인 → 미기록.

---

## 창작물 목록 (X / 소셜에서 공유된 것)

형식: [작품명 | 핸들 | 무엇 | tool_context | url | 확인경로 | 게시일]

### 1. Ladybird 브라우저 → WebAssembly 원샷 포팅 ($552)
- **핸들:** @HeyPuter (Puter 개발사 계정)
- **무엇:** Ladybird 브라우저를 **단 한 번의 시도(one shot)** 로 WebAssembly 로 포팅. 토큰 비용 약 **$552**.
- **tool_context:** Claude Fable 5 (원샷 코드 생성/포팅)
- **url:** https://twitter.com/HeyPuter/status/2065114471589089729 (→ x.com 리다이렉트, 402 차단)
- **확인경로:** **임베드/HN** — HN 스토리 objectID 48492875 ("Fable 5 Ported the Ladybird Browser to WebAssembly in One Shot and It Cost $552", 26 points, 10 comments)에 트윗 링크 제출됨. HN 토론에서 비용 논쟁("$550 for a port of ladybird isn't bad" vs "way too cheep"), 포팅 완성도·검증 방법("How was the port verified as complete?") 언급 확인.
- **게시일:** 2026-06-11 (HN 제출 16:53 UTC 기준)
- **신뢰도:** 🟡 제목·URL·게시일·HN토론 확인 / 트윗 본문·실제 산출물 데모 미검증. ($552 수치는 HN 제목·토론 인용으로 확인, 원본 트윗 직접 확인 불가)

### 2. 풀 스위스 레버 시계 무브먼트 — Three.js
- **핸들:** @quanghuynt14
- **무엇:** **완전한 스위스 레버 이스케이프먼트 시계 무브먼트**(기계식 시계 핵심 메커니즘)를 Three.js 3D로 생성.
- **tool_context:** Claude Fable 5 (3D/Three.js 코드 원샷 생성)
- **url:** https://twitter.com/quanghuynt14/status/2064509430650065278 (→ x.com 리다이렉트, 402 차단)
- **확인경로:** **임베드/HN** — HN 스토리 objectID 48482542 ("Fable 5 creates full Swiss lever watch movement in Three.js", 제출자 mhb, 4 points, 댓글 0)에 트윗 링크 제출됨.
- **게시일:** 2026-06-10 (HN 제출 20:52 UTC 기준)
- **신뢰도:** 🟡 제목(=무엇)·URL·게시일 확인 / 트윗 본문·데모 영상 미검증. HN 댓글 없음 → 추가 교차근거 약함.

---

## 시도했으나 검증 불가로 제외한 항목 (정직성 기록 — 억지 보충 금지)

| 후보 | 출처 단서 | 제외 사유 |
|------|----------|----------|
| @ChrissGPT "Three.js 3D 원샷 생성" (임무 브리프 제공) | 트윗 URL `x.com/ChrissGPT/status/206519315022266395` | 직접 접근 402 차단. **HN·매체·미러 어디에서도 교차확인 불가.** 게다가 status ID(15자리)가 정상 트윗 ID(19자리, 예: 2064509430650065278)보다 짧아 형식이 의심스러움. 독립 근거 0 → 창작물로 기록하지 않음. |

---

## 참고: X가 아닌 경로로 공유된 창작물 (creation-curator 교차참조용 — 본 에이전트 1차 기록 대상 아님)

> 아래는 X/소셜 1차 출처가 아니라 **웹/HN(Show HN)·GitHub** 출처라 본 social 수집의 핵심 대상은 아니다. 단, creation-curator가 dedup·통합 시 URL로 매칭하도록 단서만 남긴다. (HN/웹 수집 에이전트 담당 영역)

| 작품 | 제작자 | 무엇 | url | 1차 출처 | 게시일 |
|------|--------|------|-----|---------|--------|
| World of ClaudeCraft (MMORPG) | ls-sadboy (HN 댓글 "Creator here") / repo: levy-street | 9개 클래스·3개 존·5인 인스턴스 던전·파티/결투/거래·영속 캐릭터. "이틀 만에", Max 플랜 예산 ~93% 소모(~$200) | https://worldofclaudecraft.com/ , https://github.com/levy-street/world-of-claudecraft (MIT) | HN 48509143 (94pt/105c) | 2026-06-12 |
| Pacman AI | javierluraschi (Show HN 제출) | Fable 5로 생성한 팩맨 게임(모바일 터치 지원). 1년 전 Grok/ChatGPT 대비 향상 강조 | https://pacmanai.com/ | HN Show HN 48484627 (8pt/8c) | 2026-06-11 |
| Remotion 비디오 벤치마크/예시 | mesmertech (MesmerTools) | Fable 5로 Remotion 동영상 4종(YouTube 인트로·SaaS 런치·IG 스토리·앱 워크스루) + 뮤직비디오 오프닝 재현 | https://mesmer.tools/benchmarks/ai-video-generation | HN 48468095 (9pt/1c) | 2026-06-09 |
| Clang Fable 5 ("컴파일러가 자신을 빌드") | Lambda0x90 | 컴파일러 self-build 데모(추정) | https://github.com/Lambda0x90/clang-fable-5 | HN 48489680 (4pt/0c) | 2026-06-11 |

> ⚠️ Clang Fable 5 repo는 현재 **HTTP 404**(삭제/비공개)로 내용 검증 불가. URL·HN 제목 단서만 남김.

---

## 수집 요약

- **소셜/X 1차 창작물(확인):** 2건 — Ladybird WASM 포팅(@HeyPuter), Three.js 시계 무브먼트(@quanghuynt14). 모두 HN 임베드 경유 교차확인, 트윗 본문은 차단으로 미검증.
- **검증 불가 제외:** 1건 — @ChrissGPT Three.js(독립 근거 0, ID 형식 의심).
- **차단된 플랫폼:** X(twitter/x.com 402, Nitter 빈응답, xcancel 503, jina 프록시 451), Bluesky(이전 403). 검증 가능 경로는 **HN Algolia API + (창작물엔 비어있던) Testing Catalog** 뿐.
- **인게이지먼트 수치:** 전 항목 미확인 → 미기록(정직성 원칙).
