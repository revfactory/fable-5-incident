---
name: fable5-creations
description: 사람들이 Fable 5/Mythos 5를 *써서 실제로 만든 결과물*(바이브코딩한 앱·게임, 원샷 생성 데모, WASM 포팅, 생성 아트, 오픈소스 기여, 데모 영상)을 다중 소스(HN·블로그·SNS·YouTube·뉴스·GitHub)에서 수집·검증해 다크테크/터미널 미학의 갤러리 사이트로 전시한다. 'Fable 5로 만든 작품/프로젝트 모아줘', '사람들이 Fable로 만든 거 갤러리', 'vibe-coded 창작물 전시', 'Fable 5 실사용 사례 모아줘' 요청 시 이 스킬을 사용. 후속 작업('창작물 더 수집', '특정 소스만 다시', '디자인만', '재실행', '업데이트', '보완')도 이 스킬로 처리. 구분: 자료 조사·보고서는 fable5-research, 셧다운 *사건 아카이브* 전시는 fable5-showcase, 사건에 대한 *반응*(밈·위트) 갤러리는 fable5-gallery, **Fable로 *만든 결과물*** 갤러리만 이 스킬.
---

Base directory: `.claude/skills/fable5-creations`

# Fable 5 창작물 갤러리 빌더 오케스트레이터

사람들이 **Fable 5/Mythos 5를 사용해서 실제로 만든 결과물**을 다중 소스에서 수집·검증해 갤러리로 전시한다.

## 전제 (정체성 — 다른 3스킬과의 구분)
- 전시 대상은 **"Fable 5로 *만든* 결과물"** — 코드 프로젝트·앱·게임·원샷 데모·포팅·생성 아트·오픈소스 기여·데모 영상.
- **fable5-gallery(반응)와 혼동 금지:** gallery는 "사건에 대해 사람들이 만든 *반응*(밈·위트·비유)"이고, 본 스킬은 "Fable로 *만든 결과물*"이다. 둘은 별개 디렉토리(gallery/ vs creations/).
- 출력: `creations/`. 워크스페이스: `_creations_workspace/`.

## 핵심 제약 — 공개 창과 정직성
- Fable 5 공개 창 = **2026-06-09 ~ 06-12 (약 3.5일)** + 셧다운 직후 회고(~6/15). 이 밖의 창작물은 없다.
- **수확량은 환경 접근성에 좌우된다:** HN Algolia·WebFetch·Wayback은 작동하나, X/Reddit 직접 수집·검색엔진은 차단 이력이 있다. **접근 가능한 만큼만 수집하고, 차단·미수집은 정직히 명시한다(날조·과대약속 금지).**
- "Fable"은 흔한 단어 → 무관 제품(게임 Fable, FablePool 등) 노이즈를 걷어내고 "Fable 5/Mythos 5" 명시 맥락만 채택.

## 실행 모드: 하이브리드 (서브에이전트 + 파일기반)
모든 Agent 호출 `model: "opus"`. 팬아웃(병렬 수집) → 생성-검증(빌드) → 검수(codex).

| Phase | 에이전트 | 출력 |
|-------|---------|------|
| A 수집(병렬 6) | creation-src-{hn,blog,social,video,news,repo} | `_creations_workspace/raw/{source}.md` |
| B 통합·검증 | creation-curator | `_creations_workspace/{creations.json, creations_ia.md}` |
| C 빌드 | creation-builder | `creations/{index.html,style.css,app.js,data.js}` |
| D QA | creation-qa | `_creations_workspace/qa_creations.md` (≤3회) |
| E 문장검수 | prose-polish 스킬(prose-reviewer+codex) | 한국어 다듬기 → 재QA |

## 워크플로우

### Phase 0: 컨텍스트 확인 (후속 작업 지원)
`_creations_workspace/` 존재 여부로 분기:
- **미존재** → 초기 빌드. Phase 1로.
- **존재 + 부분 수정**("특정 소스만 다시", "창작물 더") → 해당 creation-src-* 재호출 → curator → builder → qa.
- **존재 + 디자인만** → creation-builder만(creations.json 재사용) → qa.
- **존재 + 전면 재빌드** → 기존 `_creations_workspace/`·`creations/`를 타임스탬프 백업 후 Phase 1.

### Phase 1: 준비
1. `_creations_workspace/raw/`, `creations/` 디렉토리 생성.
2. 에이전트 정의(creation-src-* 6, creation-curator/builder/qa) + `references/creation-schema.md` + showcase의 design-system·base-template 존재 확인.
3. 환경 점검: HN Algolia 응답·codex login status.

### Phase A: 병렬 수집 (서브에이전트 6, run_in_background)
6개 소스 수집기를 공통 컨텍스트로 동시 실행:
- 공개 창 6/9~6/15 한정, "Fable 5로 만든 결과물"만, 노이즈 필터, 접근 차단 정직 명시.
- 각자 `_creations_workspace/raw/{source}.md`에 저장.
6개 완료(또는 차단 보고) 확인 후 Phase B.

### Phase B: 통합·검증 (creation-curator)
6개 raw 통합 → 중복 제거 → 실재·작동·아카이브 검증(HTTP 상태·Wayback) → form 분류 → `creations.json`(스키마 준수) + `creations_ia.md`. 다운된 데모는 live_status 정직 표기 + 아카이브 보강.

### Phase C: 빌드 (creation-builder)
`creations.json` + design-system → `creations/` 4파일. 작품 카드(작품명·제작자·tool_context·라이브/아카이브/repo 링크·작동상태 뱃지·스크린샷), form 필터, 자체완결. `data.js = window.CREATIONS`(parsed-equal).

### Phase D: 검증 (creation-qa)
3단 일치 + evidence 실재 전수대조 + live_status 정직성 + 날조0 + 렌더/필터 → `qa_creations.md`. ❌ → 수정 → 재검증(≤3회). 승인 후 Phase E.

### Phase E: 한국어 문장 검수 (prose-polish)
creations 사이트(필요 시 site/·gallery/도)를 prose-polish로 codex 검수 → 채택 제안 적용 → creation-qa 재확인. codex 미인증이면 안내 후 보류(임의 수정 금지).

### Phase 2: 완료 보고
갤러리 경로(`creations/index.html`), 검증된 창작물 수·form 분포·소스별 수집 현황(차단 포함), live/down 비율, QA·codex 검수 결과, 여는 방법 보고.

## 데이터 흐름
```
6 소스(HN/blog/social/video/news/repo) → _creations_workspace/raw/*.md
  → creation-curator → _creations_workspace/{creations.json, creations_ia.md}
  → creation-builder → creations/{index.html,style.css,app.js,data.js}
  → creation-qa (실재/작동+날조0, ≤3회)
  → prose-polish (codex 한국어 검수) → 재QA → 완료
```

## 에러 핸들링
| 상황 | 대응 |
|------|------|
| 소스 수집기 차단/실패 | 1회 재시도, 재실패 시 source_access에 "(차단·미수집)" 명시하고 진행 |
| 수확량 0~소량 | 검증된 것만 전시 + extracted_note에 한계 명시(허위 보충 금지) |
| 데모 다운(503/404) | live_status=down/archived_only + Wayback/스크린샷 보강 |
| creations.json 스키마 위반 | builder가 감지 → curator 재호출 |
| QA 3회 미통과 | 미통과 항목과 함께 사용자 수동 검토 |
| codex 미인증 | prose-polish가 보류 안내, 문장 검수만 스킵하고 사이트는 완성 |

## 테스트 시나리오
**정상:** "사람들이 Fable 5로 만든 거 갤러리로" → 6 소스 병렬 수집 → curator 검증 → builder → creation-qa 통과 → prose-polish codex 검수 → `creations/index.html`.
**에러:** social·video 소스 차단 → source_access에 명시, HN·blog·repo·news로만 갤러리 완성, 보고에 "(SNS·영상 일부 누락)".
**후속:** "GitHub 쪽만 더 찾아줘" → `_creations_workspace/` 감지 → creation-src-repo만 재호출 → curator → builder → qa.
