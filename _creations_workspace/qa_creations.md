# QA 보고서 — Built With Fable 창작물 갤러리

- **대상:** `creations/{index.html, style.css, app.js, data.js}`
- **대조 원본:** `_creations_workspace/creations.json` + `_creations_workspace/raw/*.md` (6개 소스) + 인터넷 실측
- **검증일:** 2026-06-16 (QA 독립 재검증)
- **검증자:** creation-qa (독립 게이트)

---

## 종합 판정: ✅ PASS (게이트 통과)

- 통과 체크포인트: **12 / 12**
- 실패(❌): **0건**
- **날조 발견: 0건** — 표본 HN objectID 5건 전부 Algolia API 재조회 성공, 제목·날짜·URL이 JSON과 정확히 일치.
- **parsed-equal: TRUE** — `data.js`의 `window.CREATIONS`와 `creations.json`이 `JSON.stringify` 바이트 단위 동일.
- **live_status 정직성: 표본 9건 전부 일치** — live=200, down=503, down-repo=200.
- prose-polish(codex 한국어 검수) 단계로 넘길 수 있음.

---

## 체크포인트 테이블

| # | 체크포인트 | 결과 | 근거 |
|---|-----------|------|------|
| 1 | data.js `window.CREATIONS` ↔ creations.json parsed-equal | ✅ | vm 샌드박스 실측, stringify 동일. 30 pieces 양쪽 일치 |
| 2 | 모든 piece evidence 실재 (날조 0) | ✅ | HN objectID 표본 5건 Algolia 재조회 성공·메타 일치. JSON의 모든 objectID(14개)가 hn.md에 존재. repo 10건 생성일자 repo.md에 문서화 |
| 3 | live_status 정직성 + down/archived는 archive/repo 보유 (빈 링크 0) | ✅ | live 4건=200, down 3건=503, down-repo 2건=200(표본). down 5건 전부 archive_url 또는 repo_url 보유 |
| 4 | 모든 piece 공개 창(6/9~6/15) 내 | ✅ | HN piece는 created_at(재조회)·repo piece는 repo.md 생성일자 전부 6/9~6/15. (evidence의 `@2026-06-16`은 HTTP 검증일이지 생성일 아님) |
| 5 | form enum 7종 + forms[].count == 실제 pieces 수 | ✅ | code11·oneshot7·agent6·genart3·port2·meta1·video0, 합계 30 = pieces 30, 모두 일치 |
| 6 | tool_context 모든 piece 채워짐 | ✅ | 30/30 모두 비어있지 않음 |
| 7 | en→body+body_ko / ko→body_ko null, enum 유효 | ✅ | 전 piece lang=en, body·body_ko 모두 존재. verify/source/live_status enum 전부 유효 |
| 8 | 미확인 수치(star/조회수/RT) 카드 본문 미노출 | ✅ | body/body_ko/tool_context에 star·views·RT·likes 0건. metric 필드는 HN pt/comments만 |
| 9 | 갤러리월 + 전 카드 렌더(빈 카드 0) + form 필터 동작 | ✅ | DOM-shim 실행: 30 카드 렌더, 빈 카드 0, 누락 title/tool-context/badge 0. 필터 code→11·meta→1, aria-pressed 토글 정상 |
| 10 | 작동상태·신뢰도 점 색이 design-system 토큰 매핑 | ✅ | status-live/down/archive/unknown·verify-high/medium·form 6색 전부 `:root` var() 토큰 매핑 |
| 11 | `node --check app.js data.js` 통과 | ✅ | 양쪽 OK |
| 12 | file:// 동작(외부 의존 0) + 접근성 | ✅ | 외부 리소스 로드 0(로컬 css/js만). aria-pressed·aria-live·aria-hidden·role·prefers-reduced-motion(CSS+JS) 모두 구비 |

---

## 실재 검증 결과 요약 (날조 0)

### HN objectID 재조회 (Algolia API 실측 — 표본 5건)
| objectID | API 재조회 제목 | created | piece | 일치 |
|----------|----------------|---------|-------|------|
| 48509143 | Mmorpg World of ClaudeCraft, vibe coded with Fable 5 | 2026-06-12 | c01 | ✅ |
| 48522555 | Show HN: I built 80 mini-games using Fable before it was shut down | 2026-06-13 | c02 | ✅ |
| 48492875 | Fable 5 Ported the Ladybird Browser to WebAssembly in One Shot and It Cost $552 | 2026-06-11 | c22 | ✅ |
| 48484627 | Show HN: Pacman AI – Generated with Claude Fable 5 | 2026-06-11 | c12 | ✅ |
| 48533616 | Show HN: Is Fable 5 available? (it is not) | 2026-06-14 | c30 | ✅ |

→ 표본 전부 실재·제목·날짜·URL 일치. 근거 없는 작품 0.

### 문서 레벨 교차확인
- JSON이 인용한 HN objectID 14개(c01·c02·c03·c04·c05·c06·c07·c12·c16×2·c22·c26·c27·c30) **전부 hn.md에 존재**.
- repo 소스 10건(c08~c15·c20·c21·c28)의 생성일자가 repo.md에 명시(2026-06-10~12, 전부 공개 창 내).

---

## 작동(live_status) 정직성 표본 결과

| piece | 선언 | 실측 HTTP | 판정 |
|-------|------|-----------|------|
| c02 minigames.world/en | live | 200 | ✅ |
| c03 koenvangilst shepherd's dog | live | 200 | ✅ |
| c13 trusch.github.io/flux | live | 200 | ✅ |
| c20 cloudfront LAAS | live | 200 | ✅ |
| c08 star-citizen vercel 데모 | down | 503 | ✅ (정직) |
| c12 pacmanai.com | down | 503 | ✅ (정직) |
| c30 isfable5available.com | down | 503 | ✅ (정직) |
| c08 repo huiung/claude-citizen | (1차 링크) | 200 | ✅ |
| c11 repo invf/etsy-ai-growth-agent | (1차 링크) | 200 | ✅ |

→ 503/000을 live로 위장한 사례 0건. 다운 데모는 전부 `down`으로 정직 표기.

### 빈 링크 방지 (down/unknown piece 링크 노출 — DOM-shim 실측)
- **c08 (down):** 1차 링크 = repo `github.com/huiung/claude-citizen`(200) + "데모 다운" 비활성 span. **빈 링크 아님** ✅
- **c11 (down):** 1차 링크 = repo `github.com/invf/etsy-ai-growth-agent`(200) + 비활성 span. **빈 링크 아님** ✅
- c01 (down): repo(1차) + Wayback archive + 비활성 데모 span.
- c12·c30 (down, repo 없음): Wayback archive를 1차 링크로 노출.
- c16·c22 (unknown, X 차단): "원본 (미검증)" 보조 링크 — 정직 표기.
- c10·c21·c26·c27 (unknown): repo를 1차 링크로 노출.

→ 모든 카드가 최소 1개의 유효 링크 또는 비활성 표기를 가지며, 빈(href 없는) 1차 링크 0건.

---

## 렌더링·필터 실측 (DOM-shim)

- 카드 30개 렌더, **빈 카드 0**, title/tool-context/status-badge 누락 0.
- form 칩 7개(전체 + 6개 비-0 form). video(0건) 칩은 정상적으로 숨김.
- 필터 클릭: code→11개, meta→1개 표시. aria-pressed 단일 활성 토글 정상.
- hero: 타이틀 "BUILT WITH FABLE", stats 4개, boot-log 노드 생성.
- footer-meta: `Built With Fable · 30 creations · live 15 / down 5 / unknown 10 · verified @ 2026-06-16` — 데이터 분포와 일치(live 15 = hero stat).
- method: source_access 6행 렌더, extracted_note·fabrication_policy 주입.

---

## 정직성·메타 검증
- `_meta.source_access`에 차단 소스 정직 기록: social=partial(X 차단), video=blocked(0건). 6 소스 모두 status·note 명시.
- `extracted_note`/`fabrication_policy`가 표본 한계·검증 방법·날조 금지 정책을 명시.
- 미확인 수치 금지 정책 준수: metric 필드는 HN 점수/댓글만, 본문에 star/조회수/RT 0건.
- verify_status: high 24 / medium 6 (low 0). README에 Fable 미명시인 c01은 verify_status=medium으로 정직히 낮춤.
- screenshot 전부 null → 깨진 이미지 위험 0.

---

## 경미 관찰 (게이트 비차단, 참고용)
1. `app.js`의 verify_status 색 매핑이 `low`를 medium 색으로 폴백하나, 현재 데이터에 `low` piece가 0건이라 실질 영향 없음. 향후 low 추가 시 별도 색 분기 권장.
2. `style.css`가 `color-mix(in srgb, ...)`(구형 브라우저 미지원)을 사용하나 `var(--form-color)` 폴백으로 우아하게 강등됨 — file:// 모던 브라우저에서 정상.
3. evidence 문자열의 `@2026-06-16`은 HTTP 검증일(생성일 아님)이므로, 자동 날짜 파서가 오인할 수 있음. 데이터 정합성에는 문제 없음(생성일은 repo.md/HN API로 별도 확인 완료).

---

## ❌ 수정 지시
없음. 빌더/큐레이터 재작업 불필요. **prose-polish(codex 한국어 검수) 단계로 진행 가능.**
