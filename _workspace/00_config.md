# Fable 5 리서치 실행 설정 (재실행)

- **실행 시각:** 2026-06-15 (KST) — 수집단계부터 재실행
- **수집 기간:** 2026-06-12 00:00 ~ 2026-06-15 현재
- **대상 주제:** Anthropic Fable 5 공개 제한 (access restriction / limited release)
- **언어:** 영어 + 한국어
- **실행 모드:** 하이브리드 (Phase 3 병렬 서브에이전트 7개 → Phase 4-5 분석·합성 팀)
- **이전 실행:** `_workspace_backup_20260615_1612/`로 백업됨

## 수집 에이전트 (Phase 3)
| 에이전트 | 출력 파일 |
|---------|----------|
| official-collector | 03_official_*.md |
| media-scout | 03_media_*.md |
| community-explorer | 03_community_*.md |
| korean-community | 03_korean_*.md |
| academic-tracker | 03_academic_*.md |
| social-media-specialist | 03_social_*.md |
| industry-analyst | 03_industry_*.md |

## 분석·합성 에이전트 (Phase 4-5)
| 에이전트 | 출력 파일 |
|---------|----------|
| fact-checker | 04_factcheck_*.md |
| timeline-builder | 04_timeline_*.md |
| sentiment-analyst | 04_sentiment_*.md |
| report-synthesizer | 05_report_*.md |
| qa-validator | 05_qa_*.md |

## 최종 산출물
- `fable5_report_2026-06-15.md` (프로젝트 루트)
