# Built With Fable — 창작물 갤러리 정보구조(IA)

> creation-curator 산출물(보완). creation-builder는 이 IA와 `creations.json`을 계약으로 삼는다.
> 톤: 다크테크/터미널 미학(showcase의 design-system.md 재사용). 섹션 헤더는 콘솔 프롬프트 프리픽스.
> 정체성: **"Fable 5가 *생성한* 창작물"이 아니라, 사람들이 Fable 5 / Mythos 5를 *써서* 만든 결과물.**

---

## 섹션 순서

| # | 앵커 | 데이터 키 | 콘솔 프롬프트 제목 | 역할 |
|---|------|-----------|----------------------|------|
| 1 | `#hero` | `hero` | `> scanning fable5-creations...` | 부팅 시퀀스 + 대표 통계 4 |
| 2 | `#controls` | `forms` | `$ filter --by-form` | form 필터 칩 (count 뱃지) |
| 3 | `#wall` | `pieces` | `$ ls -R ./creations` | 작품 갤러리월(메이슨리) |
| 4 | `#method` | `_meta` | `$ cat collection-notes` | 수집 정직성(소스별 접근·한계) |
| 5 | `#footer` | — | — | 소스·날조정책 고지 |

상단 고정 nav 모노 라벨: `wall · forms · method`

---

## 1. HERO — `> scanning fable5-creations...`

**부팅 로그(hero.boot_log 타이핑, prefers-reduced-motion 존중):** creations.json의 boot_log 7줄 그대로.

**타이틀:** `hero.title` = "BUILT WITH FABLE"
**서브:** `hero.subtitle` = "3.5일의 공개 창에서 사람들이 Fable 5 / Mythos 5로 실제로 만든 결과물"

**대표 통계(hero.stats 4개):**
1. `30` — 검증된 창작물
2. `6` — form 분류 (video는 0건)
3. `15` — 라이브 작동 (2026-06-16 확인)
4. `$552` — Ladybird 1샷 WASM 포팅 비용

**전환 카피 → wall:** `// 무엇을 만들었나 — 30개의 결과물`

---

## 2. CONTROLS — `$ filter --by-form`

`forms` 7종 필터 칩(count 뱃지·aria-pressed). 순서: 전체 · 코드 프로젝트(11) · 원샷 생성(7) · 에이전트·기여·도구(6) · 생성 아트(3) · 포팅·변환(2) · 메타·위트(1). **video(0)는 칩 숨김.**

채널/소스 보조 필터(선택): hn · repo · blog · news · social.

---

## 3. WALL — `$ ls -R ./creations`

`pieces` 30개를 메이슨리 갤러리월. 각 작품 카드:
- **헤드라인:** `title` (작품명)
- **제작자:** `creator` (모노, `◇` 마커). null이면 "제작자 미상".
- **무엇:** `body` (영문) + `body_ko`(번역 병기). 한국어는 body_ko=null.
- **도구맥락(강조):** `tool_context` — "무엇으로 어떻게 만들었나"가 이 갤러리의 핵심. 인용부호 강조.
- **작동상태 뱃지:** `live_status` → `live`(● 녹색 "LIVE") · `down`(● 회색 "데모 다운") · `archived_only`(● 앰버 "아카이브") · `unknown`(● 흐림 "미확인").
- **링크 버튼:** 우선순위 — live_url(live면 cyan 활성) → repo_url(GitHub) → archive_url(Wayback). **down이어도 repo_url이 있으면 그것을 1차 링크로(빈 링크 방지).**
- **메타:** `metric`(있으면, 예 HN 94pt·$552)·`source`·`verify_status` 점.

form별 카드 시각 차별화(design-system 토큰 내): code=프로젝트 프레임, oneshot=⚡ 강조, agent=터미널 프롬프트, genart=비주얼 보더, port=변환 화살표, meta=위트 톤.

**전환 카피 → method:** `// 어떻게 모았나 — 6개 소스, 정직한 한계`

---

## 4. METHOD — `$ cat collection-notes`

`_meta` 노출(정직성):
- `source_access`: 소스별 접근 결과 표 — hn(ok)·repo(ok)·blog(ok)·news(partial)·social(X차단,임베드경유)·video(차단,0건).
- `collection_window`: 2026-06-09 ~ 06-15.
- `extracted_note`: 공개 3.5일 한정·일부 소스 차단·노이즈 필터 설명.
- `fabrication_policy`: 실재·작동 검증된 작품만, 다운 데모 정직 표기, 미확인 수치 금지.

캡션 강조: `* 데모가 죽은 작품은 숨기지 않고 down/archived_only로 표기 — 정직성이 이 아카이브의 근거`

---

## 5. FOOTER

소스 6종 + "Fable 5 공개 창 3.5일(2026-06-09~12) + 셧다운 직후 회고" 고지. 날조 0 정책 한 줄.

---

## 빌더 인계 메모

- `data.js`는 `window.CREATIONS = {...}`로 creations.json 그대로 임베드(parsed-equal 필수).
- 수확이 30건으로 충분하니 갤러리월은 카드 그리드. 카드 적은 form 필터링 시에도 레이아웃 유지.
- **c08·c11:** 데모(vercel) 다운이나 repo_url 라이브(200). 카드에서 repo_url을 1차 링크로 노출하면 빈 링크가 아니다. live_status=down 뱃지 + "repo는 라이브" 보조 표기.
- live 15 / down 5 / unknown 10 — unknown은 "미확인" 뱃지로 정직히(작동 주장 금지).
