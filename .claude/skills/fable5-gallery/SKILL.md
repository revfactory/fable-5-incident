---
name: fable5-gallery
description: Fable 5/Mythos 5 공개 제한·셧다운 사건에 대해 사람들이 만든 '창작적 반응'(밈·패러디·바이럴 카피·위트·비유·풍자·실사용 체험담·소신)을 다크테크/터미널 미학의 인터랙티브 갤러리 사이트로 전시한다. 리서치 .md에서 창작 반응을 추출·분류(gallery-curator)하고, 갤러리월 사이트를 빌드(gallery-builder)하고, 날조 0를 검증(gallery-qa)한다. '창작 반응 갤러리 만들어줘', '사람들이 만든 밈·반응 모아줘', '반응 갤러리', '밈 갤러리', '커뮤니티 창작 전시' 요청 시 이 스킬을 사용. 후속 작업('갤러리 다시', '밈만 추가', '특정 form만', '디자인만 바꿔', '재실행', '업데이트', '보완', '이전 갤러리 개선')도 이 스킬로 처리. 단, 자료 '조사·수집·보고서'는 fable5-research, 타임라인·감성·팩트체크 중심의 '사건 아카이브 전시'는 fable5-showcase가 담당하므로 트리거하지 않는다.
---

Base directory: `.claude/skills/fable5-gallery`

# Fable 5 창작 반응 갤러리 빌더 오케스트레이터

리서치 하네스(`fable5-research`)가 수집한 커뮤니티·소셜·국내 반응 중 **사람들이 만든 창작적 반응**(밈·위트·비유 등)을 발굴해, 다크테크/터미널 미학의 갤러리 사이트로 전시한다.

## 전제 (중요 — 정체성)
- 전시 대상은 "Fable 5가 *생성한* 창작물"이 아니다. Fable 5는 공개 제한·셧다운되어 일반 사용자의 창작물이 존재하지 않는다.
- 전시 대상은 **"셧다운 사건에 대해 사람들이 만든 *창작적 반응* 그 자체"** — 밈·바이럴 카피·위트·비유·풍자·체험담·소신.
- 사이트 정체성 = **"Fable 5 Reactions Gallery — 셧다운에 답한 사람들의 목소리"**.
- **fable5-showcase와의 차이:** showcase는 8섹션 사건 아카이브(타임라인·감성·팩트체크 중심, 인용은 1개 섹션). 본 갤러리는 **창작 반응 자체가 주인공**인 갤러리월 + form(형식) 분류. 데이터 소스 일부(quotes)는 겹치나 큐레이션·레이아웃·목적이 다르다.

## 실행 모드: 하이브리드 (서브에이전트 + 파일기반)

> showcase에서 검증된 모드를 승계. 팀 mailbox가 본 환경에서 미동작한 이력이 있어, **백그라운드 서브에이전트(`run_in_background: true`) + 파일기반 전달**로 구동한다. 모든 Agent 호출은 `model: "opus"`.

| Phase | 에이전트 | 출력 |
|-------|---------|------|
| A 큐레이션 | gallery-curator | `_gallery_workspace/{gallery.json, gallery_ia.md}` |
| B 빌드 | gallery-builder | `gallery/{index.html, style.css, app.js, data.js}` |
| C 검증 | gallery-qa | `_gallery_workspace/qa_gallery.md` (≤3회 루프) |

## 에이전트 구성 (3개)

| 에이전트 | 타입 | 역할 |
|---------|------|------|
| gallery-curator | general-purpose | 03_* + quotes.json → form 분류 → gallery.json + IA |
| gallery-builder | general-purpose | gallery.json → 갤러리월 사이트 |
| gallery-qa | general-purpose | 3단 경계면 + 날조 0 검증 |

---

## 워크플로우

### Phase 0: 컨텍스트 확인 (후속 작업 지원)

`_gallery_workspace/` 존재 여부로 분기:
- **미존재** → 초기 빌드. Phase 1로.
- **존재 + 부분 수정 요청**(예: "밈만 추가", "특정 form만 다시") → gallery-curator 재호출(개선점만) → gallery-builder → gallery-qa.
- **존재 + 디자인/레이아웃만 변경** → gallery-builder만 재호출(gallery.json 재사용) → gallery-qa.
- **존재 + 새 리서치 입력/전면 재빌드** → 기존 `_gallery_workspace/`를 `_gallery_workspace_{YYYYMMDD_HHMMSS}/`로 이동, `gallery/`도 백업 후 Phase 1로.

또한 **입력 전제 확인:** `_workspace/`에 03_community/social/korean .md가 있는지 확인. 없으면 "먼저 `fable5-research`로 리서치를 생성해야 한다"고 안내.

### Phase 1: 준비
1. `_gallery_workspace/`, `gallery/` 디렉토리 생성.
2. 에이전트 정의 3개(`.claude/agents/gallery-*.md`)와 레퍼런스(`references/gallery-schema.md`, fable5-showcase의 `references/design-system.md`·`assets/base-template.html`) 존재 확인.

### Phase A: 큐레이션 (gallery-curator)
- raw `03_community/social/korean .md` + `_site_workspace/exhibits/quotes.json`을 읽어 창작 반응을 form 택소노미로 분류.
- `references/gallery-schema.md` 스키마를 정확히 준수하는 `gallery.json` + `gallery_ia.md` 생성.
- **날조 절대 금지** — 원본에 실재하는 발언만. 영문은 body + body_ko 병기.
gallery.json 완료 확인 후 Phase B.

### Phase B: 빌드 (gallery-builder)
- `gallery.json` + `gallery_ia.md` + showcase의 `design-system.md`·`base-template.html` → `gallery/`의 4파일.
- 갤러리월(메이슨리) 레이아웃, form별 카드 차별화, form 필터 칩, 인라인 SVG, 자체완결.
- `data.js`는 `window.GALLERY = {...}`로 gallery.json을 임베드(parsed-equal 보장).

### Phase C: 검증 (gallery-qa)
- 3단 일치(data.js ↔ gallery.json ↔ 원본 .md) + **날조 0 전수 대조** + form count 일치 + 렌더/필터 동작 → `qa_gallery.md`.
- ❌ → 해당 에이전트 수정 → 재검증 (최대 3회).
- 승인 → 완료.

### Phase 2: 완료 보고
사용자에게 갤러리 경로(`gallery/index.html`), 수집된 창작 반응 수·form 분포, QA 결과(날조 0 확인), 여는 방법 보고.

---

## 데이터 흐름

```
_workspace/03_{community,social,korean}.md + _site_workspace/exhibits/quotes.json
  │ Phase A: gallery-curator
  ▼
_gallery_workspace/{gallery.json, gallery_ia.md}
  │ Phase B: gallery-builder
  ▼
gallery/{index.html, style.css, app.js, data.js}
  │ Phase C: gallery-qa (3단 + 날조0, ≤3회)
  ▼
검증 통과 → 최종 갤러리
```

## 데이터 전달 프로토콜
- **파일 기반**(주): `_gallery_workspace/` 하위. curator→builder→qa가 약속된 경로로 읽고 쓴다.
- **반환값 기반**(보조): 각 서브에이전트가 완료 시 요약을 메인에 반환.
- 최종 산출물만 `gallery/`, 중간물(`_gallery_workspace/`)은 감사 추적용 보존.

## 에러 핸들링

| 상황 | 대응 |
|------|------|
| 특정 form 사례 빈약 | 있는 만큼만 담고 `_meta.extracted_note`에 기록(허위 보충 금지) |
| gallery.json 스키마 위반 | gallery-builder가 감지 → gallery-curator 재호출 |
| 입력 .md 부재 | fable5-research 선행 필요 안내 |
| 날조 의심 발견(qa) | 해당 piece를 curator가 원본 대조 후 제거/수정 |
| gallery-qa 3회 미통과 | 미통과 항목과 함께 사용자 수동 검토 요청 |

---

## 테스트 시나리오

**정상 흐름:**
- 입력: "Fable 5 셧다운에 사람들이 만든 반응 갤러리로 만들어줘"
- 기대: gallery-curator가 16+건을 7 form으로 분류 → gallery.json → gallery-builder가 갤러리월 사이트 → gallery-qa 날조 0 승인 → `gallery/index.html` 브라우저로 열림, form 필터 동작.

**에러 흐름:**
- 시나리오: 특정 form(예: satire)에 해당하는 발언이 1건뿐
- 기대: 해당 form 칩에 count=1 정상 표기, 빈 form은 칩 숨김. 허위로 채우지 않고 `_meta.extracted_note`에 분포 한계 명시.

**후속 작업:**
- 입력: "밈 카드 디자인만 더 강조해줘"
- 기대: `_gallery_workspace/` 감지 → gallery-builder만 재호출(gallery.json 재사용) → gallery-qa 재검증 → gallery/ 갱신.
