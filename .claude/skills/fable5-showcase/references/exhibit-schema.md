# Exhibit JSON 스키마 표준

> 7개 추출 에이전트의 출력 계약(contract). 모든 추출기는 이 스키마를 **정확히** 준수해야 한다.
> web-builder의 `data.js`와 showcase-qa의 경계면 검증이 이 스키마를 기준으로 동작하므로,
> 키 이름·타입을 임의로 바꾸면 사이트가 깨진다. 추가 정보는 스키마에 정의된 필드 안에서만 담는다.

## 공통 규칙

- 출력 위치: `_site_workspace/exhibits/{name}.json`
- 인코딩: UTF-8, 한글 그대로(이스케이프 불필요)
- **출처 추적성:** 모든 추출 항목은 원본 .md의 사실과 일치해야 한다. 수치·인용·날짜를 지어내지 않는다.
- **신뢰도 등급 값**은 다음 enum만 사용: `"high"`(🟢) `"medium"`(🟡) `"low"`(🟠) `"false"`(🔴) `"unverified"`(❓) `"caution"`(⚠️)
- 비어있는 배열은 `[]`로, 누락 값은 `null`로. 키 자체를 생략하지 않는다.
- 각 파일 최상위에 `"_meta"` 객체 포함: `{ "source_files": [...], "extracted_note": "추출 시 주의사항/한계" }`

---

## 1. timeline.json (timeline-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/04_timeline_20260615.md"], "extracted_note": "" },
  "events": [
    {
      "date_kst": "2026-06-09",
      "time_kst": null,
      "orig_time": "17:21 ET / 21:21 UTC",
      "category": "A",
      "category_label": "공식",
      "title": "Fable 5(GA)·Mythos 5 동시 공개",
      "detail": "단계적 구독 제한 사전 고지(6/22 마감→6/23 제거→credit)",
      "source": "공식·docs·release-notes",
      "confidence": "high",
      "is_peak": false
    }
  ],
  "reaction_speed": [
    { "from": "출시(6/9)", "to": "1차 반발(6/10)", "duration": "약 1일", "note": "사일런트 세이프가드·토큰 소모 즉각 쟁점화" }
  ]
}
```
- `category`: `"A"`(공식) `"B"`(미디어) `"C"`(커뮤니티) `"D"`(산업) 중 하나
- `is_peak`: 이슈 피크 이벤트(HN 3,126pts)에 true

## 2. sentiment.json (sentiment-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/04_sentiment_20260615.md"], "extracted_note": "비율은 정성 추정" },
  "overall": [
    { "label": "강한 긍정", "emoji": "😍", "pct": 3 },
    { "label": "긍정", "emoji": "🙂", "pct": 9 },
    { "label": "중립", "emoji": "😐", "pct": 27 },
    { "label": "부정", "emoji": "😕", "pct": 22 },
    { "label": "강한 부정", "emoji": "😠", "pct": 24 },
    { "label": "복합", "emoji": "🤔", "pct": 15 }
  ],
  "summary": { "negative_total": 46, "neutral": 27, "mixed": 15, "positive_total": 12 },
  "by_group": [
    { "group": "영미 커뮤니티(HN)", "negative": 0, "positive": 0, "neutral": 0, "note": "강한부정 우세" }
  ],
  "domestic_vs_global": [
    { "axis": "지배 프레임", "global": "검열·연구자 권리·과도규제", "domestic": "소버린 AI·반도체(HBM) 수혜" }
  ],
  "trend": [
    { "phase": "발표 직후(0~6h)", "desc": "충격·속보, 중립→부정 급전환" }
  ]
}
```
- `overall[].pct`는 정수(합 ~100). `by_group`의 수치는 추정이며 정성 데이터임을 `note`에 반영.

## 3. narratives.json (narrative-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/05_report_20260615.md (§4-4)"], "extracted_note": "" },
  "narratives": [
    { "rank": 1, "title": "자업자득 / 안전 경고의 역효과", "desc": "...", "scope": "가장 광범위·교차 집단적", "is_primary": true }
  ]
}
```
- 보조 내러티브는 `is_primary: false`.

## 4. factcheck.json (factcheck-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/04_factcheck_20260615.md"], "extracted_note": "" },
  "grades": [
    { "grade": "high", "emoji": "🟢", "label": "고신뢰", "count": 7, "meaning": "공식 단문 인용 + 복수 파일 교차" },
    { "grade": "medium", "emoji": "🟡", "label": "중신뢰", "count": 8, "meaning": "..." },
    { "grade": "low", "emoji": "🟠", "label": "저신뢰", "count": 9, "meaning": "..." },
    { "grade": "false", "emoji": "🔴", "label": "허위", "count": 0, "meaning": "해당 없음" },
    { "grade": "caution", "emoji": "⚠️", "label": "주의", "count": 6, "meaning": "상충·이해충돌·과장" }
  ],
  "warnings": [
    { "id": "C-1", "title": "Jassy 신고 대상 인물 상충", "grade": "caution", "note": "Bessent vs Cairncross+Lutnick vs 미 고위 관계자" }
  ]
}
```

## 5. quotes.json (quote-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/03_community_20260615.md", "_workspace/03_social_20260615.md", "_workspace/03_korean_20260615.md"], "extracted_note": "" },
  "quotes": [
    {
      "channel": "HN",
      "channel_label": "Hacker News",
      "author": "u/Dylan1312",
      "text": "인용 원문(요약 가능, 욕설은 순화)",
      "context": "메인 중단 스레드 3,126pts",
      "sentiment": "negative",
      "lang": "en",
      "confidence": "high"
    }
  ]
}
```
- `channel`: `"HN"` `"social"` `"korean"` 중 하나(탭 분류용)
- `sentiment`: `"negative"` `"neutral"` `"positive"` `"mixed"`
- `lang`: `"en"` 또는 `"ko"`. 영어 인용은 `text_ko`(번역) 선택 필드 추가 가능.
- 인게이지먼트 수치가 미확인이면 본문에 넣지 말 것(원본이 미확인 처리한 수치는 confidence를 낮춤).

## 6. keyfacts.json (keyfact-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/05_report_20260615.md (§1)"], "extracted_note": "" },
  "facts": [
    { "num": 1, "text": "Anthropic은 2026-06-09 Fable 5(GA)·Mythos 5를 공개...", "confidence": "high", "cross_ref": "공식 4중 교차" }
  ]
}
```

## 7. sources.json (source-extractor)
```json
{
  "_meta": { "source_files": ["_workspace/05_report_20260615.md (출처 목록)"], "extracted_note": "" },
  "categories": [
    {
      "category": "공식 (Anthropic)",
      "items": [
        { "title": "Statement on the US government directive...", "url": "https://www.anthropic.com/news/fable-mythos-access", "date": "2026-06-12", "confidence": "high", "note": null }
      ]
    }
  ]
}
```
- `category`: 공식 / 언론 / 산업·트리거 / 커뮤니티 / 국내 / 학계·소셜
- URL이 없는 항목(페이월 등)은 `url: null`, `note`에 사유.
