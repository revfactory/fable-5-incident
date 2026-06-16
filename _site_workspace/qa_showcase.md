# 쇼케이스 QA 검증 보고서 — Fable 5 Incident Archive

- **검증자:** showcase-qa (독립 경계면 교차 검증)
- **검증 일시:** 2026-06-15
- **검증 대상:** `site/index.html`, `site/style.css`, `site/app.js`, `site/data.js`
- **대조 기준(3단 경계면):** `data.js`(window.EXHIBITS) ↔ `_site_workspace/data.consolidated.json` ↔ `_site_workspace/exhibits/*.json`(7개) ↔ 원본 `_workspace/*.md`
- **검증 방법:** 산출 파일 직접 Read + `node` 기반 페이로드 바이트 대조 + 원본 .md grep 대조 + DOM 셰임으로 app.js 실제 렌더 함수 실행(8섹션 노드 카운트·이벤트 리스너 부착 확인). webapp-testing(Playwright)/jsdom 미가용 → 코드 정적 검토 + 실행 시뮬레이션으로 대체.

---

## 종합 판정: ✅ **승인 (조건부 권고 1건)**

3단 경계면 정합성은 **완벽**하다. `data.js`의 EXHIBITS 페이로드는 `data.consolidated.json`과 **바이트 단위 동일(verbatim, 37,410자)**, consolidated의 7개 섹션은 7개 exhibit JSON과 **전부 MATCH**, 모든 수치·인용·날짜·등급이 원본 .md에 **실재**한다. **🔴 날조 0건.** 8개 섹션 전부 정상 렌더(노드 카운트 일치), 인터랙션 핸들러 전부 부착, file:// 자체완결, 접근성·반응형 충족.

**조건부 권고 1건(차단 아님):** `sentiment.by_group`의 `negative` 필드가 추출기 단계에서 집단별로 일관되지 않게 산정됨(아래 CP4 / ⚠️-1 참조). 보고서 본문·내러티브와 상충하는 시각적 과소표현이 HN·국내 두 집단에 발생. **데이터 경계면 무결성 문제가 아니라 추출기(sentiment exhibit) 로직 결함**이며, 사이트는 원본을 충실히 옮긴 것이므로 사이트 재작업 대상이 아니다. 다만 정확성 향상을 위해 추출기 보정 권고.

### 집계
- ✅ 통과: **12**
- ⚠️ 주의(승인 가능): **1** (CP4)
- ❌ 재작업: **0**

---

## 13 체크포인트 결과

| # | 체크포인트 | 판정 | 근거 |
|---|-----------|------|------|
| 1 | hero 통계가 factcheck/timeline 원본과 일치 | ✅ | 9개 stat 전부 일치. `46%`=summary.negative_total, `🟢7/🔴0`·`🟢7·🟡8·🟠9·🔴0·⚠️6`=04_factcheck 요약표, `3,126 pts`(id 48511072 peak)·`17:21 ET/21:21 UTC`·`$10/$50`=04_timeline, `30건`=7+8+9+0+6 산술 일치, `any foreign national`=keyfacts[2]. |
| 2 | keyfacts 텍스트·등급이 05_report §1과 일치 | ✅ | 5개 사실 ①~⑤ 모두 §1 원문 충실 압축(의미 왜곡 0). 전부 confidence=high(원문 🟢), cross_ref 문구 일치. ⑤ 부정 ≈46% 정성 추정 뉘앙스, ④ 선행 사건 구분 뉘앙스 보존. |
| 3 | timeline 이벤트 수(30)·날짜·피크가 04_timeline과 일치 | ✅ | events 30건, is_peak 1건(id 48511072, 3,126pts/2,293댓글). HN 수치 전수 일치(48463808=2,621/2,152, 48473166=423, 48492210=405, 48511121=253, 48512915=98, 48518776=12). 원시각 17:21 ET/21:21 UTC, 00:50 UTC 정합. |
| 4 | sentiment 비율 합 ~100, 국내외 대비가 04_sentiment와 일치 | ⚠️ | overall 합=100, summary 합=100(neg46/neu27/mix15/pos12). domestic_vs_global 5축 전부 일치, trend 4단계 일치, note의 6버킷 분해 전부 원문 일치. **단 by_group `negative` 산정이 비일관**(⚠️-1 상세). |
| 5 | narratives 제목·순위가 05_report §4-4와 일치 | ✅ | rank1~4 is_primary=true(자업자득/선례위험/소버린AI/역설마케팅), #5 is_primary=false(이해충돌의 셧다운=보조). 제목·scope·설명 §4-4 충실. |
| 6 | quotes 인용문이 03_community/social/korean에 실재(날조 0) | ✅ | 20건(HN7·social6·korean7) 전수 원본 대조 실재 확인. **날조 0.** HN: u/nl·cobbal·bjord·rvz·hodgehog11·consumer451·thunderbong / social: @testingcatalog·AndrewCurran_·kimmonismus·svembu·AlexFinn·Scobleizer / korean: ZDNet·velog@dbwls·클리앙 데이스타777·클리앙 aodoena·pytorch.kr 9bow·AI타임스×2. (경미 paraphrase 1건은 ⚠️-2.) |
| 7 | factcheck 등급 건수(🟢7·🟡8·🟠9·🔴0·⚠️6) 정확히 일치 | ✅ | data.js grades count = [🟢7, 🟡8, 🟠9, 🔴0, ⚠️6], 04_factcheck 요약표 16~20행과 **정확 일치**. warnings 6건(C-1~C-6) 제목·등급·note 전부 일치. 🔴0 포함 정확. |
| 8 | sources URL이 출처목록과 일치, null 처리 정확 | ✅ | 6분류 41항목. http(s) 정상 38, 원문 `...` 생략 보존 4, url=null 3(WSJ 페이월/industry 미기재/velog 묶음). 형식 오류 0. app.js가 null→"URL 미기재" 정상 분기. |
| 9 | 8섹션 모두 DOM 렌더(정적+실행 검토) | ✅ | DOM 셰임 실행 결과 8섹션 전부 기대 노드 수로 채워짐: hero-stats9·facts5·timeline30·reaction9·donut3·groups8·domestic17·trend4·narratives5·quote-tabs4·quote-wall20·grade-summary3·warnings6·source-list6. 빈 섹션 0. |
| 10 | 인터랙션(타임라인·인용·출처 필터) JS 오류 없이 동작 | ✅ | `node --check` app.js·data.js OK. 실행 시 런타임 에러 0. 필터 버튼 리스너 부착: 타임라인 4/4, 인용 탭 4/4, 출처 필터 5/5. applyTimelineFilter/applyQuoteFilter/applySourceFilter aria-pressed 토글·hidden 클래스·빈 카테고리 숨김 로직 정상. |
| 11 | 신뢰도 뱃지 색이 design-system grade 토큰과 매핑 | ✅ | app.js GRADE_DOT_COLOR 6키(high/medium/low/false/unverified/caution) ↔ style.css `--grade-*` 6토큰 전부 정의·일치. 감성 색 토큰도 SENT_COLOR ↔ `--sent-*` 매핑. |
| 12 | file://로 열림(외부 의존·로딩 실패 없음) | ✅ | index.html 외부 http(s)/CDN 참조 0. 로컬 상대 참조만(style.css·data.js·app.js·in-page anchor). JS 내 fetch/XHR/import/network 0. 폰트 시스템 폴백. noscript 폴백 제공. 완전 자체완결. |
| 13 | 반응형·접근성(시맨틱·aria·reduced-motion) | ✅ | 시맨틱(header/main/section/footer/nav/ol/dl/figure). skip-link, aria-labelledby/aria-label/role(group·img·tab·tablist), aria-pressed 동적. SVG·바 차트 aria-label 수치 동봉. `@media(prefers-reduced-motion:reduce)` 애니메이션·타이핑 무력화. `@media(max-width:760px)` 반응형. `:focus-visible` 아웃라인. |

---

## ⚠️ 주의 항목 (승인 가능, 차단 아님)

### ⚠️-1 (CP4) — sentiment.by_group `negative` 산정 비일관 [추출기 단계 결함]

원본 04_sentiment는 집단별 감성을 **6버킷**(강한긍정|긍정|중립|부정|강한부정|복합)으로 제시한다. exhibit `sentiment.json`이 이를 3버킷(negative/positive/neutral)으로 축약할 때 `negative` 산정 기준이 집단마다 다르다:

| 집단 | 원본(부정+강한부정) | data.js `negative` | 산정 방식 | 판정 |
|------|--------------------|--------------------|-----------|------|
| AI 업계/투자자 | 14+25 = **39** | 39 | 부정+강한부정 합산 | ✅ 일관 |
| 일반 소셜(X) | 12+50 = **62** | 62 | 합산 | ✅ |
| 언론 논조 | 10+15 = **25** | 25 | 합산 | ✅ |
| AI 연구자/학계 | 0+100 = **100** | 100 | 합산 | ✅ |
| **영미 커뮤니티(HN)** | 25+30 = **55** | **25** | 부정 버킷만(강한부정 30 누락) | ✗ 비일관 |
| **국내 커뮤니티** | 22+10 = **32** | **22** | 부정 버킷만(강한부정 10 누락) | ✗ 비일관 |

- **영향:** 막대그래프(grp-bar)·수치(grp-nums)에서 HN·국내의 부정 비중이 **과소 표현**된다. 특히 HN은 원본·내러티브가 "강한부정 우세"라고 명시(04_sentiment 36행, note 필드)함에도 막대상으로는 부정 25로 보여 **서사와 상충**. (note 필드에는 6버킷 정확값이 보존되어 있어 본문 텍스트로는 진실 접근 가능 — 완화 요인.)
- **경계면 무결성:** 이 불일치는 exhibit `sentiment.json` → consolidated → data.js로 **변형 없이 그대로** 전달됨(3단 모두 동일값). 즉 **빌더(web-builder)·큐레이터 책임이 아니라 sentiment 추출기 로직 결함**이며 날조도 아니다.
- **권고(사이트 재작업 불요):** sentiment 추출기에서 모든 집단 `negative = 부정 + 강한부정`으로 통일 재산정 후 exhibit→consolidated→data.js 재생성. 통일 시 HN 55·국내 32로 보정되어 "영미 강한부정 우세" 서사와 시각이 정합.

### ⚠️-2 (CP6) — @Scobleizer 인용 경미 paraphrase [날조 아님]

- data.js: `"Unprecedented. He warned everyone for the past two years..."`
- 원본 03_social 72행: `"Unprecedented. @BrianRoemmele warned everyone for the past two years..."`
- 큐레이터가 인용 주체 핸들 `@BrianRoemmele`를 대명사 `He`로 치환. **의미 보존·날조 아님**(맥락 동일)이나, "원문 충실" 원칙상 핸들 유지가 더 정확. 경미하므로 승인 가능. 정밀 보정 시 원 핸들 복원 권고.

---

## 날조 의심 점검 결과: 해당 없음

- 사이트의 **모든 수치·인용·URL·등급이 원본 `_workspace/*.md`에 실재**함을 전수 대조로 확인.
- 새로 생성된(원본 부재) 값 **0건**. 🔴 허위 등급도 데이터·원본 공히 0건으로 일치.
- 유일한 변형은 ⚠️-1(추출기 축약 비일관, 값은 원본 버킷에서 유래)과 ⚠️-2(핸들→대명사 치환)이며, 둘 다 **날조가 아님**.

---

## 검증 산출 요약(독립 실측)

- `data.js` EXHIBITS ≡ `data.consolidated.json` : **바이트 동일(37,410자)** ✔
- 7개 exhibit JSON ≡ consolidated 7개 섹션 : **전부 MATCH** ✔
- `node --check` app.js / data.js : **OK** ✔
- app.js 실제 렌더 함수 실행(DOM 셰임) : **런타임 에러 0, 8섹션 전부 기대 노드 수 충족, 필터 리스너 전부 부착** ✔
- 외부 의존 : **0**(file:// 안전) ✔

---

## QA 후속 조치 (team-lead 해소 기록 · 2026-06-15)

QA가 지적한 ⚠️ 2건을 모두 해소함 (3단 일관 수정: exhibit → consolidated → data.js):

- **⚠️-1 해소 (sentiment by_group negative 비일관):** HN `25→55`(부정25+강한부정30), 국내 `22→32`(부정22+강한부정10)로 재산정해 6개 집단 전체를 `negative=부정+강한부정`으로 통일. 원본 04_sentiment note의 6버킷 값 근거. → 브라우저 재확인 결과 막대그래프에서 "영미권 강한부정 우세" 서사가 올바르게 표현됨.
- **⚠️-2 해소 (핸들 복원):** @Scobleizer 인용의 대명사 "He"를 원문 핸들 "@BrianRoemmele"로 복원.

**재검증:** `data.js ↔ data.consolidated.json` parsed-equal **true** 유지. 브라우저(Playwright, file://) 렌더링 — 8섹션 전부 렌더, 콘솔 에러 0, 타임라인/인용/출처 필터 동작, 감성 도넛+집단별 바 표시, body bg rgb(10,14,18) 다크테마 확인. 스크린샷: `_shot_full.png`·`_shot_hero.png`·`_shot_sentiment.png`.

**최종 판정: ✅ 승인 (재작업 0, 날조 0)**
