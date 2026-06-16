# Blog 창작물 raw 수집물 — Fable 5/Mythos 5로 만든 결과물

> **수집기:** creation-src-blog | **공개 창:** 2026-06-09 ~ 06-15
> **대상:** 글쓴이가 Fable 5로 *실제로 만들어/생성해* 보여준 산출물만. 모델 논평·벤치마크·인상기는 제외.

## 접근성 메모 (WebFetch)
- ✅ `simonwillison.net/2026/Jun/9/claude-fable-5/` — 정상 접근. 산출물 4종(+SVG 5변형) 추출.
- ✅ `simonwillison.net/2026/Jun/11/fable-is-relentlessly-proactive/` — 정상 접근. 산출물 4종 추출.
- ⚠️ `simonwillison.net/2026/Jun/10/if-claude-fable-stops-helping-you/` — 정상 접근했으나 **창작물 없음**. Anthropic 시스템 카드/안전 정책에 대한 *논평 글*로, Fable 5로 만든 구체적 산출물은 없음. (사건 리서치 영역; 본 수집 대상 아님)
- ⚠️ 일부 URL(특히 inline 코드, gist 미러)은 직접 검증 미완 — 블로그 본문에 명시된 그대로 기록. 게재 URL 신뢰.

## 주의 (노이즈)
- "Fable"은 흔한 단어 → 본 수집은 Simon Willison의 알려진 1차 글에 한정. 모델 평가/안전 논의는 제외하고 *만든 결과물*만 채택.
- 일부 산출물은 "Fable 5가 직접 작성"이라기보다 "Simon Willison이 Fable 5로 만든" 것. 제작자 컬럼에 맥락 병기.

---

## 산출물 목록

`[작품명 | 제작자 | 무엇 | tool_context | url | 출처블로그 | 게시일]`

### 출처 1: "Initial impressions of Claude Fable 5" (2026-06-09)
출처 블로그: https://simonwillison.net/2026/Jun/9/claude-fable-5/

1. **cpython_wasm wheel**
   - 작품명: `cpython_wasm-0.1.0-py3-none-any.whl` (13.9MB)
   - 제작자: Simon Willison (Fable 5로 제작)
   - 무엇: CPython을 WebAssembly 샌드박스에서 실행할 수 있게 하는 Python wheel. Brett Cannon의 cpython-wasi-build를 기반으로 멀티턴 반복으로 빌드.
   - tool_context: Claude.ai 코드 실행 환경, 멀티턴 대화 반복
   - url: https://static.simonwillison.net/static/cors-allow/2026/cpython_wasm-0.1.0-py3-none-any.whl
   - 출처블로그: https://simonwillison.net/2026/Jun/9/claude-fable-5/
   - 게시일: 2026-06-09

2. **LLM 라이브러리 릴리스 0.32a3**
   - 작품명: LLM 0.32a3
   - 제작자: Simon Willison (릴리스 거의 전부를 Fable 5가 작성)
   - 무엇: tool-call 시스템 개선 — pause-resume, 고유 tool ID, human-in-the-loop 승인 워크플로. Fable이 라이브러리 이슈 4건을 식별·구현.
   - tool_context: Claude Code, 반복 개발
   - url: https://llm.datasette.io/en/latest/changelog.html#a3-2026-06-09
   - 출처블로그: https://simonwillison.net/2026/Jun/9/claude-fable-5/
   - 게시일: 2026-06-09

3. **Datasette Agent 기능 PR**
   - 작품명: Datasette Agent PR #20
   - 제작자: Simon Willison (Fable 5 구현)
   - 무엇: tool 실행 pause-resume용 human-in-the-loop 승인 메커니즘. 스트레치 골 과제를 해결.
   - tool_context: Claude Code
   - url: https://github.com/datasette/datasette-agent/pull/20
   - 출처블로그: https://simonwillison.net/2026/Jun/9/claude-fable-5/
   - 게시일: 2026-06-09

4. **펠리컨 자전거 SVG (effort별 5종)**
   - 작품명: pelican-riding-a-bicycle SVG — low / medium / high / xhigh / max effort 5변형
   - 제작자: Fable 5 생성
   - 무엇: thinking effort 레벨별로 생성한 "자전거 탄 펠리컨" SVG 아트 5종 (effort에 따른 품질 변화 비교).
   - tool_context: Fable 5, effort 설정 가변
   - url: https://tools.simonwillison.net/markdown-svg-renderer#url=https%3A%2F%2Fgist.github.com%2Fsimonw%2F94fde31c34a0400c1d29f57e6a708e6b (원본 gist: https://gist.github.com/simonw/94fde31c34a0400c1d29f57e6a708e6b)
   - 출처블로그: https://simonwillison.net/2026/Jun/9/claude-fable-5/
   - 게시일: 2026-06-09

### 출처 2: "Fable is relentlessly proactive" (2026-06-11)
출처 블로그: https://simonwillison.net/2026/Jun/11/fable-is-relentlessly-proactive/

5. **textarea 스크롤바 테스트 페이지**
   - 작품명: `textarea-scrollbar-test.html`
   - 제작자: Claude Fable 5 (Simon Willison 디버깅 세션 중)
   - 무엇: textarea 스크롤바 버그를 재현·격리하는 HTML 테스트 페이지 (다중 테스트 케이스). CSS 이슈 분리용으로 Fable이 자체 생성.
   - tool_context: 디버깅 세션, Fable의 proactive 산출물
   - url: https://static.simonwillison.net/static/2026/textarea-scrollbar-test.html
   - 출처블로그: https://simonwillison.net/2026/Jun/11/fable-is-relentlessly-proactive/
   - 게시일: 2026-06-11

6. **Python CORS 웹서버 (즉석 제작)**
   - 작품명: Minimal Python CORS web server (custom)
   - 제작자: Claude Fable 5
   - 무엇: POST 요청을 받아 JSON을 디스크에 기록하고 CORS 헤더를 브로드캐스트하는 최소 HTTP 서버. 표준 라이브러리만 사용, 브라우저 페이지에서 측정값 캡처용.
   - tool_context: Fable이 디버깅 자동화 중 표준 라이브러리로 즉석 작성
   - url: (본문 inline 코드 — 별도 라이브 URL 없음)
   - 출처블로그: https://simonwillison.net/2026/Jun/11/fable-is-relentlessly-proactive/
   - 게시일: 2026-06-11

7. **브라우저 자동화 기법 리포트**
   - 작품명: Automation techniques report
   - 제작자: Claude Opus (Fable 작업을 이어받아 작성) — Fable 세션에서 파생된 산출물
   - 무엇: 디버깅 세션에서 사용한 브라우저 자동화 기법을 종합 정리한 기술 리포트 문서.
   - tool_context: Fable이 Opus로 다운그레이드된 뒤 작성, 디버깅 트릭 요약
   - url: https://gist.github.com/simonw/aef7f7db9ac992643110a74e43d6d42f
   - 출처블로그: https://simonwillison.net/2026/Jun/11/fable-is-relentlessly-proactive/
   - 게시일: 2026-06-11

8. **전체 터미널 트랜스크립트**
   - 작품명: Full Claude Code session transcript
   - 제작자: Claude Fable 5 / Opus 세션 기록
   - 무엇: 디버깅 세션 전체를 담은 Claude Code 터미널 트랜스크립트.
   - tool_context: Fable 5 → Opus 세션 전체 기록
   - url: https://gisthost.github.io/?cc14774f6d37eb67bf089f3ac3925f8f
   - 출처블로그: https://simonwillison.net/2026/Jun/11/fable-is-relentlessly-proactive/
   - 게시일: 2026-06-11

### 출처 3: "If Claude Fable stops helping you" (2026-06-10)
출처 블로그: https://simonwillison.net/2026/Jun/10/if-claude-fable-stops-helping-you/
- ⚠️ **창작물 없음.** Anthropic 시스템 카드/안전 개입 정책에 대한 논평 글. Fable 5로 만든 구체 산출물 미포함 → 본 수집 대상 아님(사건 리서치 영역).

---

## 요약
- **총 산출물: 8건** (출처 1에서 4건+SVG 5변형, 출처 2에서 4건; 출처 3은 0건)
- **핵심 산출물:** cpython_wasm wheel(WASM 포팅), LLM 0.32a3 릴리스(라이브러리), Datasette Agent PR #20(오픈소스 기여), 펠리컨 자전거 SVG effort별 5종(생성 아트).
- **제작자 주의:** 대부분 Simon Willison이 Fable 5를 도구로 사용해 만든 것. #6~8은 Fable이 디버깅 중 자율적으로 만든 부수 산출물(proactive).
