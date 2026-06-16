---
name: fable5-research
description: "Anthropic Fable 5 공개 제한 관련 공식 자료, 언론 보도, 커뮤니티 반응, 학계·산업계 반응을 다중 에이전트로 수집하고 종합 보고서를 생성한다. 'Fable 5 조사해줘', 'Fable 5 관련 자료 모아줘', 'Anthropic 발표 내용 정리', 'Claude 새 모델 반응 분석', 'Fable 5 보고서', 'Fable 5 업데이트', 재조사, 최신 정보로 다시 수집 요청 시 반드시 이 스킬을 사용할 것. 후속 작업(수정, 보완, 재실행, 특정 섹션만 업데이트)도 이 스킬로 처리."
---

# Fable 5 리서치 오케스트레이터

Anthropic Fable 5 공개 제한 사건에 관한 다층 정보를 12개 전문 에이전트가 협력하여 수집·검증·분석·합성하는 통합 오케스트레이터.

## 실행 모드: 하이브리드

| Phase | 모드 | 에이전트 | 역할 |
|-------|------|---------|------|
| Phase 3 | 서브 에이전트 (병렬) | 7개 수집 에이전트 | 독립적 정보 수집 |
| Phase 4-5 | 에이전트 팀 | 5개 분석·합성 에이전트 | 교차 검증, 종합 보고서 |

## 에이전트 구성

| 에이전트 | 타입 | 역할 | Phase | 출력 파일 |
|---------|------|------|-------|---------|
| official-collector | general-purpose | Anthropic 공식 채널 수집 | 3 (서브) | 03_official_*.md |
| media-scout | general-purpose | 영미 언론 보도 수집 | 3 (서브) | 03_media_*.md |
| community-explorer | general-purpose | Reddit/HN 커뮤니티 수집 | 3 (서브) | 03_community_*.md |
| korean-community | general-purpose | 국내 커뮤니티·뉴스 수집 | 3 (서브) | 03_korean_*.md |
| academic-tracker | general-purpose | 학술·연구자 반응 수집 | 3 (서브) | 03_academic_*.md |
| social-media-specialist | general-purpose | 소셜미디어 바이럴 수집 | 3 (서브) | 03_social_*.md |
| industry-analyst | general-purpose | 산업계·경쟁사 반응 수집 | 3 (서브) | 03_industry_*.md |
| fact-checker | general-purpose | 교차 검증 | 4 (팀) | 04_factcheck_*.md |
| timeline-builder | general-purpose | 타임라인 구성 | 4 (팀) | 04_timeline_*.md |
| sentiment-analyst | general-purpose | 감성 분석 | 4 (팀) | 04_sentiment_*.md |
| report-synthesizer | general-purpose | 종합 보고서 작성 | 5 (팀) | 05_report_*.md |
| qa-validator | general-purpose | 최종 품질 검증 | 5 (팀) | 05_qa_*.md |

---

## 워크플로우

### Phase 0: 컨텍스트 확인 (후속 작업 지원)

_workspace/ 디렉토리 존재 여부 확인:

- _workspace/ 미존재 → 초기 실행, Phase 1로 진행
- _workspace/ 존재 + 부분 수정 요청 → 해당 수집 에이전트만 재실행 후 분석 팀 재호출
- _workspace/ 존재 + 새 실행 요청 → 기존 _workspace/를 _workspace_backup_[날짜]/로 이동 후 Phase 1 진행

### Phase 1: 준비

1. _workspace/ 디렉토리 생성
2. _workspace/00_config.md 생성 (수집 기간, 대상, 언어, 실행 시각 기록)
3. 에이전트 파일 존재 확인: .claude/agents/*.md 12개 체크

### Phase 2: 에이전트 파일 로드

각 에이전트 정의 파일을 Read하여 역할·프로토콜 파악 후 Phase 3 진행.

### Phase 3: 병렬 수집 (서브 에이전트, run_in_background: true)

실행 모드: 서브 에이전트 7개 동시 병렬 실행

각 에이전트 프롬프트 공통 컨텍스트:
- 수집 기간: 2026-06-12 ~ 2026-06-15
- 작업 디렉토리: [프로젝트 루트]/_workspace/
- 에이전트 정의 파일을 먼저 Read하고 Policy에 따라 실행
- 완료 시 _workspace/03_[agent-name]_[시각].md 에 저장

모든 7개 에이전트 완료 확인 후 Phase 4 진행.

### Phase 4: 분석 팀 구성 (에이전트 팀)

실행 모드: 에이전트 팀

TeamCreate(team_name: "fable5-analysis-team") 로 3개 팀원 구성:
- fact-checker: _workspace/03_*.md 전체 팩트체크 → 완료 시 timeline-builder에 SendMessage
- timeline-builder: 검증된 이벤트 시간순 정렬 (fact-checker 완료 후)
- sentiment-analyst: 수집 데이터 감성 분석 (팩트체크 완료 기다리지 않음)

TaskCreate로 의존성 관리:
- 팩트체크 → 타임라인 구성 (depends_on)
- 감성 분석 (독립)

3개 작업 완료 후 Phase 5 진행.

### Phase 5: 합성 및 QA

report-synthesizer: _workspace/04_*.md 3개 파일 통합 → 5개 섹션 보고서 → _workspace/05_report_*.md
qa-validator: 보고서 13개 체크포인트 검증 → _workspace/05_qa_*.md

반복 루프 (최대 3회):
- QA 재작업 필요 → report-synthesizer 수정 → QA 재검증
- QA 최종 승인 → fable5_report_2026-06-15.md (작업 루트)로 저장

### Phase 6: 완료 보고

사용자에게 최종 보고서 경로, 수집 건수, QA 결과, 주요 발견 사항 3줄 요약 제공.

---

## 에러 핸들링

| 상황 | 대응 |
|------|------|
| 수집 에이전트 실패 | 1회 재시도, 재실패 시 보고서에 (해당 소스 수집 실패) 명시 |
| 팩트체크 검증 불가 | 미확인 처리, 사유 기록 |
| 보고서 QA 3회 실패 | 미통과 항목과 함께 사용자 수동 검토 요청 |
| 웹 접근 차단 | 대체 검색 전략 시도, 모두 실패 시 공백 처리 |

---

## 데이터 흐름

Phase 3 (서브 에이전트, 병렬):
7개 수집 에이전트 → _workspace/03_*.md

Phase 4 (팀):
03_*.md → fact-checker → 04_factcheck_*.md
03_*.md → sentiment-analyst → 04_sentiment_*.md
04_factcheck_*.md → timeline-builder → 04_timeline_*.md

Phase 5 (팀):
04_*.md → report-synthesizer → 05_report_*.md → qa-validator → 최종 보고서

---

## 테스트 시나리오

정상 흐름:
- 입력: "Fable 5 관련 최근 3일 자료 모두 수집해서 보고서 만들어줘"
- 기대: 7개 병렬 수집 → 팩트체크+감성 → 보고서 → QA → fable5_report_*.md 생성

에러 흐름:
- 시나리오: media-scout 웹 접근 실패
- 기대: 1회 재시도 후 언론 섹션에 (수집 실패) 명시, 나머지 섹션 정상 완성

후속 작업:
- 입력: "국내 반응 섹션만 다시 최신화해줘"
- 기대: _workspace/ 감지 → korean-community만 재실행 → 보고서 해당 섹션만 수정
