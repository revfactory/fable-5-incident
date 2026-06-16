# Fable 5 Incident — Archive · Reactions · Creations

Anthropic **Fable 5 / Mythos 5**가 2026-06-09 공개되었다가 6-12 미국 정부 수출통제 지시로 약 3.5일 만에 전면 셧다운된 사건을, 다중 에이전트 리서치 하네스로 수집·검증·전시한 기록.

🔗 **사이트:** [GitHub Pages](https://revfactory.github.io/fable-5-incident/) *(배포 후 활성화)*

## 전시물

| # | 사이트 | 내용 | 규모 |
|---|--------|------|------|
| 1 | [`/site`](./site/) — **사건 아카이브** | 타임라인·감성·내러티브·팩트체크·출처 | 8 섹션 |
| 2 | [`/gallery`](./gallery/) — **창작 반응 갤러리** | 셧다운에 대한 밈·위트·비유·체험담 | 20 pieces / 7 forms |
| 3 | [`/creations`](./creations/) — **창작물 갤러리** | 사람들이 Fable 5로 *만든* 결과물 | 30 creations / 6 sources |

📄 [종합 리서치 보고서](./fable5_report_2026-06-15.md)

## 어떻게 만들어졌나

이 저장소는 **다중 에이전트 하네스**(`.claude/`)로 생성되었다. 각 하네스는 오케스트레이터 스킬 + 전문 에이전트로 구성된다:

- **`fable5-research`** — 12개 에이전트가 공식·언론·커뮤니티·학계·산업 반응을 수집·교차검증·분석 → 보고서
- **`fable5-showcase`** — 리서치 산출물을 8섹션 사건 아카이브 사이트로 전시
- **`fable5-gallery`** — 사건에 대한 *반응*(밈·위트)을 갤러리로 전시
- **`fable5-creations`** — 6개 소스(HN·블로그·SNS·YouTube·뉴스·GitHub)에서 Fable 5로 *만든 결과물*을 병렬 수집·검증·전시
- **`prose-polish`** — codex-cli(OpenAI)로 한국어 문장을 독립 검수

## 원칙

- **출처 추적성** — 모든 수치·인용·URL은 원본 출처로 추적 가능.
- **날조 0** — 존재하지 않는 항목을 만들지 않는다. 검증된 것만 전시.
- **정직한 한계** — 봇 차단으로 수집 못 한 소스(X·Reddit·YouTube 등)는 숨기지 않고 각 전시의 메서드 섹션에 명시. 다운된 데모는 작동 상태를 표기하고 가능하면 아카이브를 함께 제공.

## 구조

```
index.html                      허브 페이지
site/ gallery/ creations/        세 전시 사이트 (자체완결 정적, 외부 의존 0)
_workspace/                      리서치 원본 수집·분석물 (.md)
_site_workspace/ _gallery_workspace/ _creations_workspace/   각 전시의 중간 산출물·QA·스크린샷
.claude/                         하네스 (에이전트 정의 + 스킬)
```

> 모든 사이트는 빌드 스텝·프레임워크 없이 순수 HTML/CSS/vanilla JS로 작성되어 `file://`로도 바로 열린다.
