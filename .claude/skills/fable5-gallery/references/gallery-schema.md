# Gallery JSON 스키마 표준

> gallery-curator의 출력 계약(contract). gallery-builder의 `data.js`와 gallery-qa의 경계면 검증이
> 이 스키마를 기준으로 동작하므로, 키 이름·타입을 임의로 바꾸면 사이트가 깨진다.
> 추가 정보는 스키마에 정의된 필드 안에서만 담는다.

## 공통 규칙

- 출력 위치: `_gallery_workspace/gallery.json`
- 인코딩: UTF-8, 한글 그대로(이스케이프 불필요)
- **출처 추적성(최우선):** 모든 piece의 body·author·title은 원본 .md(또는 quotes.json)에 실재하는 발언에서만 가져온다. 문구·작성자·수치를 지어내지 않는다.
- **신뢰도 등급 값** enum(fable5-showcase와 동일): `"high"`(🟢) `"medium"`(🟡) `"low"`(🟠) `"false"`(🔴) `"unverified"`(❓) `"caution"`(⚠️)
- **감성 값** enum: `"negative"` `"neutral"` `"positive"` `"mixed"`
- **창작 형식(form) 값** enum: `"meme"` `"viral"` `"wit"` `"metaphor"` `"satire"` `"experience"` `"advocacy"`
- **채널 값**: `"HN"` `"social"` `"korean"` (탭/메타 분류용)
- 비어있는 배열은 `[]`로, 누락 값은 `null`로. 키 자체를 생략하지 않는다.
- 최상위에 `"_meta"` 객체 포함.

---

## 형식(form) 택소노미 정의

| form | 라벨(예시) | 의미 |
|------|-----------|------|
| `meme` | 밈 · 레퍼런스 | XKCD·South Park 등 기존 밈/관용구를 사건에 빗댄 반응 |
| `viral` | 바이럴 카피 | 짧고 자극적인 확산형 문구("It's over" 류) |
| `wit` | 위트 · 냉소 | 재치 있는 비꼼·아이러니 |
| `metaphor` | 비유 | 사건을 다른 사물/상황에 빗댄 설명("재블린 미사일", "맥 재부팅") |
| `satire` | 풍자 | 모순·부조리를 꼬집는 풍자(시민권 기준 모순 등) |
| `experience` | 실사용 체험담 | 직접 써보고 느낀 점(토큰 소진·능력 격차 등) |
| `advocacy` | 소신 · 경고 | 진지한 주장·경고·옹호 |

---

## gallery.json 전체 구조

```json
{
  "_meta": {
    "source_files": [
      "_workspace/03_community_20260615.md",
      "_workspace/03_social_20260615.md",
      "_workspace/03_korean_20260615.md",
      "_site_workspace/exhibits/quotes.json"
    ],
    "extracted_note": "추출 시 주의사항/한계(플랫폼 편향·절삭 인용 등)",
    "fabrication_policy": "원본 .md에 실재하는 발언만 사용. 문구·작성자·수치 날조 금지. form 분류와 카드화는 큐레이션(표현)이며 발언 내용 변경 아님."
  },
  "hero": {
    "title": "갤러리 타이틀",
    "subtitle": "한 줄 설명",
    "boot_log": ["> loading creative-reactions...", "> N pieces · 7 forms · 3 channels"],
    "stats": [
      { "value": "N", "label": "수집된 창작 반응", "source": "pieces 총수" }
    ]
  },
  "forms": [
    { "form": "meme", "label": "밈 · 레퍼런스", "desc": "기존 밈/관용구를 사건에 빗댄 반응", "count": 3 }
  ],
  "pieces": [
    {
      "id": "g01",
      "form": "meme",
      "title": "lucky 10,000",
      "body": "XKCD #1053 'lucky 10,000'을 인용 — 정부 개입을 오늘 처음 접하는 이들에 대한 코멘트",
      "body_ko": null,
      "author": "u/recursivedoubts",
      "channel": "HN",
      "channel_label": "Hacker News",
      "lang": "ko",
      "context": "메인 중단 스레드(3,126pts)의 유머 댓글",
      "sentiment": "neutral",
      "source_md": "03_community",
      "confidence": "medium"
    }
  ]
}
```

## 필드 규칙

- `pieces[].id`: `g01`, `g02`... 고유 식별자.
- `pieces[].form`: 위 enum 1개. 한 발언이 여러 형식에 걸치면 가장 지배적인 form 선택.
- `pieces[].title`: 카드 헤드라인(밈 이름·핵심 키워드). 원문에서 유래.
- `pieces[].body`: 카드 본문. 영문 발언이면 **원문(en)**, 한국어 발언이면 한국어 원문.
- `pieces[].body_ko`: 영문 발언의 한국어 번역. 한국어 발언이면 `null`.
- `pieces[].lang`: 본문 작성 언어 기준 `"en"` 또는 `"ko"`.
- `pieces[].source_md`: 출처 파일 식별(`03_community` / `03_social` / `03_korean`).
- `forms[].count`: 해당 form에 속한 pieces 수와 정확히 일치해야 한다(gallery-qa 검증 항목).
- 미확인 인게이지먼트(좋아요/RT) 수치는 body에 넣지 말 것. 미확인 항목은 confidence를 낮춘다.
