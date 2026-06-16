# 갤러리 QA 보고서 — REACTIONS TO A SHUTDOWN

- **검증자:** gallery-qa (독립 검증)
- **검증일:** 2026-06-16
- **검증 방식:** 산출 파일 직접 읽기 + node/vm 실측(parsed-equal·node --check) + 원본 .md 전수 grep 대조 + DOM 셰임(mock document)으로 app.js 렌더·필터 실행
- **대상:** `gallery/{index.html, style.css, app.js, data.js}`
- **대조 원본:** `_gallery_workspace/gallery.json`, `_workspace/03_{community,social,korean}_20260615.md`, `_site_workspace/exhibits/quotes.json`

---

## 종합 판정: ✅ 승인 (APPROVE)

12개 체크포인트 전부 통과. **날조 발견 0건.** data.js ↔ gallery.json **parsed-equal 확인(키 순서 무관 포함)**. 모든 piece의 body·body_ko·author·title이 원본 .md 또는 quotes.json에 실재하는 발언에서 유래함을 전수 대조로 확인. 빌더의 자기 보고에 의존하지 않고 산출 파일을 직접 실행·대조하여 검증함.

---

## 체크포인트 결과 테이블

| # | 항목 | 결과 | 근거(실측) |
|---|------|------|-----------|
| 1 | data.js window.GALLERY ↔ gallery.json **parsed-equal** | ✅ | node/vm 실측: `JSON.stringify` 동일 + 키-순서 무관 정규화 비교 모두 `true`. pieces 20==20 |
| 2 | **모든 piece body/body_ko/author/title 원본 실재 (날조 0)** | ✅ | 전수 grep 대조. author 핸들 전원 원본 존재, body 핵심부 전원 documented. 상세 아래 §날조 점검 |
| 3 | form enum 7종 범위 내 | ✅ | 전 piece·forms[] 모두 {meme,viral,wit,metaphor,satire,experience,advocacy} 내 |
| 4 | forms[].count == 실제 piece 수 | ✅ | 실측 {meme:2,viral:2,wit:3,metaphor:3,satire:2,experience:4,advocacy:4}, 선언값과 100% 일치. 합 20==pieces 20 |
| 5 | en→body+body_ko 병기 / ko→body_ko null | ✅ | en(g01,02,03,08,11,17,18) 전원 body_ko 보유, ko 13건 전원 body_ko===null |
| 6 | confidence/sentiment enum 유효 | ✅ | confidence∈{high,medium,low}, sentiment∈{positive,neutral,negative,mixed} 전원 유효 |
| 7 | 갤러리월 + 전 piece 카드 렌더 (빈 카드 없음) | ✅ | DOM 셰임 실행: 카드 20개 렌더, 빈 카드 0, title/body 누락 0 |
| 8 | form 필터 칩 JS 오류 없이 동작 / 빈 form 처리 | ✅ | 칩 8개(all+7), 각 클릭 시 노출수 = forms[].count 정확 일치. 빈 form은 disabled+aria-disabled 경로 존재(현재 전 form>0). 채널 칩 all/HN/social/korean 정상 |
| 9 | 신뢰도 점 색 ↔ design-system 등급 토큰 매핑 | ✅ | `.conf[data-conf=high/medium/low]` → `--grade-high(#3ad07a)/--grade-medium(#f0b429)/--grade-low(#e8833a)`. 데이터 분포 {medium:16,low:3,high:1} 전부 매핑됨 |
| 10 | 미확인 인게이지먼트 수치 본문 미노출 | ✅ | DOM 실행 후 카드 body 텍스트에 좋아요/RT/views/likes 등 0건. social 카드는 ❓ 배지로 '미확인' 표기만 |
| 11 | `node --check app.js data.js` 통과 | ✅ | APP_OK / DATA_OK |
| 12 | file:// 동작(외부 의존 0)·다크테마·접근성 | ✅ | 외부 URL/CDN/폰트 0 (참조는 style.css·data.js·app.js 로컬 3개뿐, 나머지 href는 내부 앵커). aria-pressed 4곳, prefers-reduced-motion CSS+JS 양쪽 처리 |

**통과 12 / 실패 0.**

---

## 날조 의심 점검 결과 (전수 대조 요약)

**결론: 날조 0건.** 20개 piece 전원 원본 발언에 추적 가능.

### author 핸들 (20/20 원본 실재)
- 모든 핸들(`u/...`, `@...`, `velog/@dbwls`, `클리앙/데이스타777`, `클리앙/aodoena`, `AI타임스`, `@Scobleizer`/`@BrianRoemmele` 등)이 원본 .md 또는 quotes.json에 verbatim 존재.
- 유일한 비-verbatim 토큰은 g09의 `AI타임스(업계 인용)` 중 괄호 주석 "업계 인용" — 이는 큐레이터가 단 출처 성격 라벨이며, 핵심 출처명 "AI타임스"는 원본에 실재(03_korean L29, quotes.json L201). **날조 아님.**

### body 본문 (20/20 documented)
- **한국어 13건**: g05,g06,g10,g12,g13,g14,g19,g20은 원본과 **verbatim** 일치. g07/g15/g16은 원본 인용에 대한 무해한 어미·접속 다듬기(예: "있다"→"있겠네", "상상만"→"상상만 하게 된다", "·"→"랑")로 **의미 동일·충실 인용**. g09는 quotes.json 본문("성능을 저하시키는 것은 애플이…")을 충실 승계(쉼표 1개 차이).
- **영어 7건**: g03,g04,g11,g17,g18은 원본/quotes.json에 인용된 발언과 일치(절삭 `...` 포함). g01(XKCD lucky 10,000), g02(interesting times), g08(Javelin missiles)은 원본 .md가 **직접 인용이 아닌 요약·기술**해 둔 항목으로(03_community L32,33,117), 카드가 이를 영어로 충실히 렌더하고 `_meta`·card `context`에 "부분 인용/documented 기술"임을 명시 + confidence를 `low`로 하향. **날조가 아니라 투명하게 표기된 documented 요약.**

### 날조 방지 정책 준수 확인
- 귀속 작성자/본문이 없던 South Park 'Cartmanland' 비유는 `_meta` 기록대로 **제외**됨(03_community L160에 비유만 언급, 작성자 없음) — 올바른 판단.
- 미확인 인게이지먼트 수치는 본문 전면 배제, ❓ 배지로만 표기(03_social의 "참여 미확인" 정책 승계).

---

## ⚠️/❌ 항목별 수정 지시

**없음.** 재작업·조건부 항목 없음. 그대로 게시 가능.

### (비차단) 참고 메모 — 차후 개선 시 고려, 게시 차단 아님
- g01/g02/g08은 영어 documented-요약이라 body가 원본 직접 인용이 아니다. 현재 `context`와 `_meta`에 충분히 고지되어 있어 날조 기준상 문제 없음. 더 엄격을 원하면 향후 원문 직접 인용 재수집 시 교체 권장(현 상태로 승인).
- CP8의 빈-form 비활성 경로(app.js renderFormFilters의 `f.count<=0` 분기)는 현재 전 form count>0이라 런타임 미발동 — 코드 경로 정적 검토로만 확인(정상 구현됨).

---

## 검증 메모 (방법 투명성)
- parsed-equal·enum·count·날조 대조는 **node/vm 실측**(원본 파일 직접 로드).
- 렌더·필터·인게이지먼트 노출은 **자체 mock document(DOM 셰임)** 으로 app.js의 `init()`을 실제 실행해 카드 수·필터별 노출수·body 텍스트를 측정(jsdom 미사용, 경량 셰임으로 갈음).
- 실제 브라우저 file:// 픽셀 렌더링은 본 환경에서 미실행 — 단, 외부 의존 0·node --check 통과·DOM 로직 실행 성공으로 file:// 동작에 위험 신호 없음.
