---
name: prose-polish
description: 이 프로젝트의 정적 사이트(site/·gallery/·creations/)에 들어간 한국어 문장을 codex-cli(OpenAI)로 전수 검수하고 자연스럽게 다듬는다. codex를 두 번째 모델로 써서 번역투·어색한 조사·중복을 잡고, 고유명사·수치·URL은 보존한다. '사이트 문장 어색해', '한국어 자연스럽게 검수', 'codex로 문장 다듬어', '표현 개선', '카피 교정', '문장 전수 검수', 재검수·재실행 요청 시 이 스킬을 사용. 단, 사이트 구조·데이터 자체를 바꾸는 것은 fable5-showcase/gallery/creations가 담당한다(이 스킬은 문장 표현만).
---

Base directory: `.claude/skills/prose-polish`

# 사이트 한국어 문장 검수 오케스트레이터 (Prose Polish)

Claude가 생성한 사이트의 한국어 문장을 **OpenAI codex의 독립 시각**으로 검수해 자연스럽게 다듬는다. 빌드 하네스(showcase/gallery/creations)의 후행 게이트로도, 단독으로도 동작한다.

## 왜 codex인가
같은 모델이 자기 글을 검수하면 어색함을 놓치기 쉽다(echo chamber). 다른 계열 모델(OpenAI)에 한 번 더 돌리면 번역투·조사 오류·중복을 더 잘 잡는다. codex는 **제안만** 만들고(파일 수정 금지), 실제 반영은 메인이 검토 후 적용해 — codex의 의미 왜곡·날조 위험을 차단한다.

## 실행 모드: 서브에이전트 + 파일기반
| 단계 | 주체 | 출력 |
|------|------|------|
| 검수 | prose-reviewer (codex 호출) | `_creations_workspace/prose_review_{site}.md` |
| 적용 | 오케스트레이터(메인) | 대상 `data.js`·`index.html` 수정 |
| 재검증 | 해당 사이트 QA 에이전트 | parsed-equal·렌더 재확인 |

## 워크플로우

### Phase 0: 대상 확정
- 인자로 대상 사이트를 받는다: `site`(showcase) · `gallery`(반응) · `creations`(창작물) · `all`(전부).
- 대상 디렉토리(`{target}/`)와 `{target}/data.js` 존재 확인. 없으면 해당 빌드 스킬 선행 안내.
- codex 가용성 확인: `codex --version` + `codex login status`. 미인증이면 사용자에게 `codex login` 안내(이 스킬의 전제).

### Phase 1: 검수 (prose-reviewer)
각 대상 사이트마다 prose-reviewer를 호출한다:
- `data.js`·`index.html`에서 사용자에게 보이는 **한국어 문자열만** 추출(URL·키·코드 제외).
- codex `exec --sandbox read-only`로 "원문→제안→사유" 표 생성. 고유명사·수치·URL 불변, 의미 변경 금지를 프롬프트에 명시.
- 결과 → `_creations_workspace/prose_review_{site}.md`.

### Phase 2: 적용 (메인 검토)
- 메인이 제안 표를 검토한다. **채택 기준:** 자연스러움이 개선되고 + 고유명사·수치·URL·의미가 보존된 제안만 채택.
- 채택 제안을 해당 `data.js`(한국어 문자열)·`index.html`(정적 카피)에 Edit으로 반영.
- 인용문(실제 발언)은 의미 보존이 최우선 — 매끄럽게 다듬되 발언 취지를 바꾸지 않는다.

### Phase 3: 재검증
- 데이터 파일을 고쳤으면 해당 사이트 QA(showcase-qa/gallery-qa/creation-qa)로 parsed-equal·렌더를 재확인.
- `data.js` 수정 시 원본 JSON(consolidated/gallery.json/creations.json)과의 일관성도 함께 갱신(3단 일치 유지).

### Phase 4: 완료 보고
검수한 사이트, codex 제안 건수, 채택/기각 건수, 기각 사유(고유명사 훼손 등), 재검증 결과 보고.

## 데이터 전달
- 파일 기반: `_creations_workspace/prose_review_{site}.md`에 codex 리뷰 보존(감사 추적).
- 반환값: prose-reviewer가 요약을 메인에 반환.

## 에러 핸들링
| 상황 | 대응 |
|------|------|
| codex 미인증 | `codex login` 안내, 검수 보류(임의 수정 금지) |
| codex 제안이 고유명사·수치 훼손 | 해당 제안 기각, 보고에 명시 |
| data.js 수정 후 parsed-equal 깨짐 | 원본 JSON도 동기화하거나 변경 롤백 |
| 대상 사이트 미존재 | 해당 빌드 스킬 선행 안내 |

## 테스트 시나리오
**정상:** "creations 사이트 문장 codex로 다듬어줘" → prose-reviewer가 한국어 추출·codex 검수 → 메인이 채택분 적용 → creation-qa 재확인 → 보고.
**에러:** codex 로그인 만료 → "codex login 필요" 안내 후 보류, 임의 수정하지 않음.
**전체:** "세 사이트 문장 전수 검수" → site·gallery·creations 순차 검수·적용·재검증.
