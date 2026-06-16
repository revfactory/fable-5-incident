# Fable 5 Incident Archive — 사이트 정보구조(IA)

> content-curator 산출물. web-builder는 이 IA와 `data.consolidated.json`을 계약으로 삼는다.
> 톤: 다크테크/터미널. 섹션 헤더는 콘솔 프롬프트 프리픽스(`$ cat …`) + 좌측 점멸 커서.
> 서사 흐름: **사실(무엇) → 시간(언제) → 감정(어떻게) → 프레임(왜) → 목소리(누가) → 신뢰도(얼마나) → 출처(어디서)**

---

## 섹션 순서 개요

| # | 앵커 | 데이터 키 | 콘솔 프롬프트 제목 | 역할 |
|---|------|-----------|----------------------|------|
| 1 | `#hero` | `hero` | `> initializing fable5-incident-archive...` | 부팅 시퀀스 + 대표 통계 |
| 2 | `#facts` | `keyfacts` | `$ cat keyfacts.json` | 핵심 사실 ①~⑤ |
| 3 | `#timeline` | `timeline` | `$ tail -f timeline.log` | 6/9~6/15 사건 연쇄 |
| 4 | `#sentiment` | `sentiment` | `$ cat sentiment.json \| grep --domestic-vs-global` | 감성 분포 + 국내외 대비 |
| 5 | `#narratives` | `narratives` | `$ cat narratives.json` | 5대 지배 서사(프레임) |
| 6 | `#quotes` | `quotes` | `$ grep -r "voices" ./channels` | 원문 인용(채널별) |
| 7 | `#factcheck` | `factcheck` | `$ ./verify --cross-ref` | 신뢰도 등급 + 주의 항목 |
| 8 | `#sources` | `sources` | `$ ls -R ./sources` | 출처 목록(6분류) |

상단 고정 nav 모노 라벨: `facts · timeline · sentiment · narratives · quotes · verify · sources`

---

## 1. HERO — `> initializing fable5-incident-archive...`

**부팅 로그(타이핑 애니메이션, `prefers-reduced-motion` 존중):**
```
> initializing fable5-incident-archive...
> loading exhibits: timeline · sentiment · narratives · factcheck · quotes · keyfacts · sources
> 12 research agents · 4 phases · cross-ref verification
> incident window: 2026-06-09 → 2026-06-15 (KST)
> status: ARCHIVED
```

**타이틀:** `Fable 5, 셧다운되다`
**서브:** 미국 정부가 외국 국적자 접근을 막은 6일 — Anthropic 최상위 모델의 공개 제한을 둘러싼 기록

**대표 통계(hero.stats, keyfacts+factcheck+timeline+sentiment 합성):** 9개
1. `46%` — 부정 계열 감성 비율 (영미권 지배, 정성 추정)
2. `🟢 7 / 🔴 0` — 고신뢰 확인 7건 vs 허위 0건 (검증 투명성)
3. `3,126 pts` — HN 메인 중단 스레드 피크 (2,293 댓글, 전 플랫폼 최대)
4. `12 agents` — 다중 에이전트 리서치 규모 (4 phases)
5. `6일` — 사건 기간 (출시 6/9 → 셧다운 6/12 → 협상 6/15)
6. `any foreign national` — 정부 차단 대상 범위 (전 고객 비활성화)
7. `30건` — 교차검증된 주장 수 (🟢7·🟡8·🟠9·🔴0·⚠️6)
8. `17:21 ET` — 수출통제 지시 수령 시각 (6/12, 21:21 UTC)
9. `$10 / $50` — Fable 5 가격(입력/출력, 100만 토큰당 USD)

**전환 카피 → facts:** `// 무슨 일이 있었나 — 다섯 개의 확인된 사실`

---

## 2. FACTS — `$ cat keyfacts.json`

5개 사실 카드(`keyfacts.facts`). 각 카드: 번호 뱃지 + 본문 + 신뢰도 점(`● high`) + 교차근거 라벨(`cross_ref`).
모두 `confidence: high`(🟢), 허위 0건임을 섹션 푸터에 명시.

- ① 동시 공개 + 단계적 구독 제한 사전 설계
- ② 6/12 정부 수출통제 지시 → 외국 국적자 전면 차단
- ③ Anthropic의 'narrow·non-universal' 반박 + GPT-5.5 거명
- ④ 선행한 사일런트 세이프가드 논란(셧다운과 구분)
- ⑤ 국내외 반응 층위 분기(부정 ~46% vs 소버린 AI/HBM)

**전환 카피 → timeline:** `// 언제, 어떤 순서로 — 6일의 타임라인`

---

## 3. TIMELINE — `$ tail -f timeline.log`

`timeline.events` 30개를 날짜순 세로 타임라인. 카테고리 색 점(A 공식 / B 미디어 / C 커뮤니티).
`is_peak:true` 이벤트(HN 메인 스레드 3,126pts)는 앰버 강조 + `★ PEAK` 뱃지.
각 이벤트: 날짜(KST) · 카테고리 라벨 · 제목 · detail · 신뢰도 점 · source.
하단 보조 패널: `reaction_speed`(반응 속도 9건) — "출시→1차 반발 약 1일", "셧다운→피크 12~24h" 등.

**전환 카피 → sentiment:** `// 사람들은 어떻게 받아들였나 — 감성 분포`

---

## 4. SENTIMENT — `$ cat sentiment.json | grep --domestic-vs-global`

> **본 리서치 최대 인사이트 섹션.** 국내외 프레임 대비를 시각적으로 부각.

**4-1. 전체 분포 도넛(SVG):** `sentiment.overall` 6분류 + 중앙에 `부정 46%`.
캡션(메타 톤): `* 수집된 제한적 샘플의 정성 추정 — 모집단 대표 통계 아님(HN 단일 플랫폼 편향)`

**4-2. 집단별 가로 바 그룹:** `sentiment.by_group` 7개(Reddit는 N/A 표기).
각 바: 부정/긍정/중립 + note. 학계 N=1(사실상 침묵) 단서 병기.

**4-3. 국내외 대비 2컬럼 테이블(핵심):** `sentiment.domestic_vs_global` 5축.
좌측 `GLOBAL(영미권)` / 우측 `DOMESTIC(국내)`. 두 컬럼 헤더 카피:
- `GLOBAL ▸ 검열 · 연구자 권리 · 과도규제 · 표현 자유`
- `DOMESTIC ▸ 소버린 AI(자국 AI 주권) · 반도체(HBM) 수혜`

대비 리드 카피(섹션 인트로):
> 같은 사건, 갈라진 해석. 영미권은 **검열과 연구자 권리, 과도규제**의 렌즈로 냉소·분노했고,
> 국내는 **소버린 AI와 HBM 슈퍼사이클**이라는 산업 전략 렌즈로 기회와 리스크를 동시에 읽었다.

**4-4. 트렌드 타임라인:** `sentiment.trend` 4단계(발표직후→초기반응→확산→안정).

**전환 카피 → narratives:** `// 왜 그렇게 봤나 — 사건을 지배한 프레임`

---

## 5. NARRATIVES — `$ cat narratives.json`

`narratives.narratives` 5개. `is_primary:true` 4개를 rank 순 카드, `is_primary:false`(이해충돌의 셧다운)는 '보조 서사'로 시각적 구분.
각 카드: rank 뱃지 + title + desc + `scope` 라벨(범위 표기).

1. 자업자득 / 안전 경고의 역효과 (가장 광범위)
2. 정부 개입의 선례 위험 / 표현·접근의 자유 (영미권 핵심)
3. 미국 AI = 공급망 리스크 → 소버린 AI (국내 최강 특수 서사)
4. 차단의 역설적 마케팅 / 강력함의 증거
5. (보조) 이해충돌의 셧다운 — Amazon/Jassy

**전환 카피 → quotes:** `// 누가 말했나 — 채널별 원문 목소리`

---

## 6. QUOTES — `$ grep -r "voices" ./channels`

`quotes.quotes` 20건. 채널 필터(HN · X · 국내). 각 인용 카드:
채널 라벨 + author(모노) + 본문(영문은 `text` + `text_ko` 병기) + context + 감성 점.
국내 인용(HBM 킹메이커·토큰 녹는다·소버린 AI)을 영미 인용(자업자득·선례 위험·각성의 경종)과 나란히 배치해 4번 섹션의 대비를 인물 목소리로 재확인.

**전환 카피 → factcheck:** `// 얼마나 믿을 만한가 — 교차검증 결과`

---

## 7. FACTCHECK — `$ ./verify --cross-ref`

**7-1. 등급 분포:** `factcheck.grades` 5등급 바/뱃지(🟢7·🟡8·🟠9·🔴0·⚠️6).
🔴 0건을 강조 카피로: `허위 0건 — 미확인 항목을 정직하게 분리한 투명성의 증거`.

**7-2. 주의 항목:** `factcheck.warnings` 6건(C-1~C-6) 아코디언/카드.
신고 인물 상충 · Amazon 이해충돌 · 벤치마크 미검증 · 24h 약속 미이행 · Glasswing 한국기관 단독보도 · 2배 토큰 과장.

**전환 카피 → sources:** `// 어디서 왔나 — 전체 출처`

---

## 8. SOURCES — `$ ls -R ./sources`

`sources.categories` 6분류 트리. 각 항목: title + 외부링크(있으면 cyan) + date + 신뢰도 점 + note.
분류: 공식(Anthropic) · 언론 · 산업·트리거 보도 · 커뮤니티(HN) · 국내(한국어) · 학계·소셜.
URL `null`/`...` 생략 항목은 note 그대로 표기(원문 보존). 페이지 푸터에 리서치 메타(12 agents · cross-ref only · WebSearch 비활성 환경) 명시.

---

## 데이터 무손실 원칙

- 추출기 JSON의 수치·인용·등급은 변형 없이 `data.consolidated.json`에 그대로 병합.
- `_meta`(extracted_note 포함)는 각 섹션 객체 내부에 보존 — web-builder는 캡션/주석으로 활용.
- hero.stats만 신규 합성이며, 각 stat의 `source` 필드에 출처 섹션을 명기(추적 가능).
