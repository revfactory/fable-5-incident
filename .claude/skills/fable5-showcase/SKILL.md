---
name: fable5-showcase
description: Fable 5 공개 제한 사건 리서치 산출물을 다크테크/터미널 미학의 인터랙티브 쇼케이스 웹사이트로 변환한다. 7개 추출 에이전트가 타임라인·감성·내러티브·팩트체크·인용·핵심사실·출처를 구조화하고, 빌드팀이 자체완결 정적 사이트를 만든다. '쇼케이스 만들어줘', '갤러리 사이트', '리서치 사이트로', 'Fable 5 결과물 사이트', '시각화해줘', '웹사이트로 만들어', '사이트 빌드' 요청 시 반드시 이 스킬을 사용. 후속 작업(사이트 재실행, 업데이트, 수정, 보완, 특정 섹션·디자인만 다시, 이전 결과 개선)도 이 스킬로 처리. 단 자료 '조사·수집·보고서 작성'은 fable5-research 스킬이 담당하므로, 사이트·갤러리·시각화·전시 요청일 때만 이 스킬을 트리거한다.
---

# Fable 5 쇼케이스 사이트 빌더 오케스트레이터

리서치 하네스(`fable5-research`)가 생산한 산출물을, 다크테크/터미널 미학의 인터랙티브 사이트로 전시한다.
**리서치가 데이터를 만들고, 쇼케이스가 전시물로 변환하는 2단 파이프라인의 후단.**

## 전제
- 전시 대상은 "Fable 5가 *생성한* 창작물"이 아니라 "Fable 5 *공개 제한 사건에 관한* 리서치 산출물"이다(이 프로젝트엔 모델 창작물이 없음). 사이트 정체성 = **"Fable 5 Incident Archive — 공개 제한 사건 리서치 쇼케이스"**.
- 입력 데이터는 `_workspace/`의 리서치 .md(03 수집 7 · 04 분석 3 · 05 보고서 · 루트 `fable5_report_*.md`).

## 실행 모드: 하이브리드 (전 Phase 서브에이전트 + 파일기반)

> **설계 결정(중요):** harness 기본값은 에이전트 팀(mailbox)이지만, 본 환경에서 팀 mailbox 모드가
> 동작하지 않았다(팀원이 SendMessage 지시 수신 후 작업 없이 idle 회귀, shutdown 미처리). 검증된 대안인
> **백그라운드 서브에이전트(`run_in_background: true`) + 파일기반 전달**로 전 Phase를 구동한다. 모든 Agent
> 호출은 `model: "opus"`. 향후 팀 mailbox가 복구되면 Phase A를 TeamCreate로 전환 가능(데이터 흐름 동일).

| Phase | 모드 | 에이전트 | 출력 |
|-------|------|---------|------|
| A 추출 | 서브(병렬 7) | timeline/sentiment/narrative/factcheck/quote/keyfact/source -extractor | `_site_workspace/exhibits/*.json` |
| B-1 큐레이션 | 서브(1) | content-curator | `site_ia.md` + `data.consolidated.json` |
| B-2 빌드 | 서브(1) | web-builder | `site/index.html·style.css·app.js·data.js` |
| C 검증 | 서브(1) | showcase-qa | `qa_showcase.md` (최대 3회 루프) |

## 에이전트 구성 (10개)

| 에이전트 | 타입 | 역할 |
|---------|------|------|
| timeline-extractor | general-purpose | 04_timeline → timeline.json |
| sentiment-extractor | general-purpose | 04_sentiment → sentiment.json |
| narrative-extractor | general-purpose | 05_report §4-4 → narratives.json |
| factcheck-extractor | general-purpose | 04_factcheck → factcheck.json |
| quote-extractor | general-purpose | 03_community/social/korean → quotes.json |
| keyfact-extractor | general-purpose | 05_report §1 → keyfacts.json |
| source-extractor | general-purpose | 05_report 출처목록 → sources.json |
| content-curator | general-purpose | 7 JSON → IA + consolidated |
| web-builder | general-purpose | consolidated → site/ |
| showcase-qa | general-purpose | 3단 경계면 검증 |

---

## 워크플로우

### Phase 0: 컨텍스트 확인 (후속 작업 지원)

`_site_workspace/` 존재 여부로 분기:
- **미존재** → 초기 빌드. Phase 1로.
- **존재 + 부분 수정 요청**(예: "감성 섹션만 다시", "디자인만 바꿔") → 해당 단계만 재실행:
  - 특정 exhibit만 → 해당 추출기 1개 재호출 → content-curator → web-builder → showcase-qa
  - 디자인/레이아웃만 → web-builder만 재호출(consolidated 재사용) → showcase-qa
- **존재 + 새 리서치 입력/전면 재빌드** → 기존 `_site_workspace/`를 `_site_workspace_{YYYYMMDD_HHMMSS}/`로 이동, `site/`도 백업 후 Phase 1로.

또한 **입력 전제 확인:** `_workspace/`에 04·05 산출물이 있는지 확인. 없으면 사용자에게 "먼저 `fable5-research`로 리서치를 생성해야 한다"고 안내.

### Phase 1: 준비
1. `_site_workspace/exhibits/`, `site/` 디렉토리 생성.
2. 10개 에이전트 정의 파일(`.claude/agents/`)과 레퍼런스(`references/exhibit-schema.md`, `design-system.md`, `assets/base-template.html`) 존재 확인.

### Phase 2: 에이전트 정의 로드
각 에이전트 정의를 Read하여 역할·프로토콜·스키마 계약 파악.

### Phase A: 병렬 추출 (서브에이전트 7개, run_in_background)
공통 컨텍스트로 7개 추출기를 동시 실행:
- 각자 정의 파일을 Read하고, 지정 입력 .md를 읽어 `references/exhibit-schema.md` 스키마를 **정확히** 준수하는 JSON을 `_site_workspace/exhibits/{name}.json`에 저장.
- 수치·인용·날짜·등급을 원본에서 추출하며 절대 날조하지 않는다.
7개 JSON 완료 확인 후 Phase B.

### Phase B-1: 큐레이션 (content-curator)
7개 exhibit JSON → 8섹션 IA(`site_ia.md`) + 병합 데이터(`data.consolidated.json`). 히어로 통계 합성, 국내외 대비 강조.

### Phase B-2: 빌드 (web-builder)
`data.consolidated.json` + `design-system.md` + `base-template.html` → `site/`의 4개 파일. 다크테크/터미널 미학, 인라인 SVG 차트, 자체완결.

### Phase C: 검증 (showcase-qa)
3단 일치(data.js↔consolidated↔exhibit↔원본 .md) + 13체크포인트 검증 → `qa_showcase.md`.
- 재작업 필요 → 해당 에이전트(web-builder 또는 추출기) 수정 → 재검증 (최대 3회).
- 승인 → 완료.

### Phase 3: 완료 보고
사용자에게 사이트 경로(`site/index.html`), 8개 섹션 구성, QA 결과, 여는 방법(브라우저로 열기) 보고.

---

## 데이터 흐름

```
_workspace/*.md (리서치 산출물)
  │ Phase A: 7 추출기 병렬
  ▼
_site_workspace/exhibits/{timeline,sentiment,narratives,factcheck,quotes,keyfacts,sources}.json
  │ Phase B-1: content-curator
  ▼
_site_workspace/{site_ia.md, data.consolidated.json}
  │ Phase B-2: web-builder
  ▼
site/{index.html, style.css, app.js, data.js}
  │ Phase C: showcase-qa (3단 경계면 검증, ≤3회)
  ▼
검증 통과 → 최종 사이트
```

## 데이터 전달 프로토콜
- **파일 기반**(주): `_site_workspace/` 하위. 추출기→curator→builder→qa가 약속된 경로로 읽고 쓴다.
- **반환값 기반**(보조): 각 서브에이전트가 완료 시 요약을 메인에 반환.
- 최종 산출물만 `site/`, 중간물(`_site_workspace/`)은 감사 추적용 보존.

## 에러 핸들링

| 상황 | 대응 |
|------|------|
| 추출기 1개 실패 | 1회 재시도, 재실패 시 해당 섹션 "(데이터 없음)"으로 사이트 완성, 보고서 명시 |
| exhibit JSON 스키마 위반 | content-curator가 감지 → 해당 추출기 재호출 |
| 입력 .md 부재 | fable5-research 선행 필요 안내 |
| showcase-qa 3회 미통과 | 미통과 항목과 함께 사용자 수동 검토 요청 |
| 팀 mailbox 미동작(환경) | 서브에이전트 폴백(본 스킬 기본값) |

---

## 테스트 시나리오

**정상 흐름:**
- 입력: "Fable 5 리서치 결과로 쇼케이스 사이트 만들어줘"
- 기대: 7 추출기 병렬 → exhibits/*.json 7개 → curator → web-builder → site/ 4파일 → showcase-qa 승인 → `site/index.html` 브라우저로 열림, 8섹션 렌더.

**에러 흐름:**
- 시나리오: quote-extractor가 03_social 접근 실패
- 기대: 1회 재시도 후 quotes의 social 탭만 축소, 나머지 채널·섹션 정상, 보고서에 "(social 인용 일부 누락)" 명시.

**후속 작업:**
- 입력: "감성 차트 색이 안 예뻐, 디자인만 다시"
- 기대: `_site_workspace/` 감지 → web-builder만 재호출(consolidated 재사용) → showcase-qa 재검증 → site/ 갱신.
