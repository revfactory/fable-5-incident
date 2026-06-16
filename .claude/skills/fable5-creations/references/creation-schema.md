# Creation JSON 스키마 표준

> creation-curator의 출력 계약(contract). creation-builder의 `data.js`와 creation-qa의 경계면 검증이
> 이 스키마를 기준으로 동작한다. 키 이름·타입을 임의로 바꾸면 사이트가 깨진다.

## 공통 규칙

- 출력 위치: `_creations_workspace/creations.json`
- 인코딩: UTF-8, 한글 그대로
- **실재·작동 검증이 최우선:** 모든 piece는 실제로 존재하고 검증된 창작물이어야 한다. 존재하지 않는 작품을 지어내지 않는다. 데모가 다운됐으면 정직하게 표기한다(숨기지 않는다).
- **수집 창:** 2026-06-09 ~ 2026-06-15 (Fable 5 공개 3.5일 + 셧다운 직후 회고). 이 밖의 항목은 제외.
- enum (showtase/gallery 승계):
  - `verify_status`: `"high"`(🟢) `"medium"`(🟡) `"low"`(🟠) `"false"`(🔴) `"unverified"`(❓) `"caution"`(⚠️) — 여기서는 "실재·작동 확인 강도"
  - `live_status`(신규): `"live"`(작동) `"down"`(다운/503/404) `"archived_only"`(아카이브만 존재) `"unknown"`(미확인)
  - `form`(신규 택소노미): `"code"` `"port"` `"oneshot"` `"agent"` `"genart"` `"video"` `"meta"`
  - `source`: `"hn"` `"blog"` `"social"` `"video"` `"news"` `"repo"`
- 비어있는 배열은 `[]`, 누락 값은 `null`. 키 생략 금지.

---

## form 택소노미 정의

| form | 라벨(예시) | 의미 | 실증 예 |
|------|-----------|------|---------|
| `code` | 코드 프로젝트 | 바이브코딩한 앱·게임·오픈소스 | World of ClaudeCraft (MMORPG) |
| `port` | 포팅·변환 | 기존 SW를 다른 타깃으로 원샷 변환 | Ladybird → WASM ($552), cpython_wasm wheel |
| `oneshot` | 원샷 생성 | 단일 프롬프트로 만든 데모·그래픽 | Three.js 3D, Pacman AI |
| `agent` | 에이전트·기여 | 자율 코딩·오픈소스 기여·통합 | zot 통합, Datasette Agent PR, LLM 릴리스 |
| `genart` | 생성 아트 | 생성된 비주얼·아트 | effort별 펠리컨 SVG 5종 |
| `video` | 영상 데모 | 만든 결과물을 보여주는 영상 | (수집 시) |
| `meta` | 메타·위트 | 셧다운 자체를 소재로 한 창작 | isfable5available.com |

(데이터 없는 form은 비운다. 억지로 채우지 않는다.)

---

## creations.json 전체 구조

```json
{
  "_meta": {
    "source_files": ["_creations_workspace/raw/hn.md", "...blog.md", "...social.md", "...video.md", "...news.md", "...repo.md"],
    "collection_window": "2026-06-09 ~ 2026-06-15",
    "source_access": [
      { "source": "hn", "status": "ok", "note": "HN Algolia API 정상" },
      { "source": "social", "status": "partial", "note": "X 직접 차단, 매체 임베드 경유" }
    ],
    "extracted_note": "Fable 5 공개 3.5일 한정이라 표본 적음. 일부 소스 봇 차단으로 미수집분 존재(source_access 참조).",
    "fabrication_policy": "실재·작동 검증된 작품만. 다운된 데모는 live_status로 정직 표기하고 아카이브 제공. 미확인 수치 금지. 존재하지 않는 작품 날조 금지."
  },
  "hero": {
    "title": "갤러리 타이틀",
    "subtitle": "한 줄 설명",
    "boot_log": ["> scanning 6 sources for fable5-creations...", "> window: 2026-06-09 → 06-15 (3.5 days)"],
    "stats": [ { "value": "N", "label": "검증된 창작물", "source": "pieces 총수" } ]
  },
  "forms": [ { "form": "code", "label": "코드 프로젝트", "desc": "...", "count": 2 } ],
  "pieces": [
    {
      "id": "c01",
      "form": "code",
      "title": "World of ClaudeCraft",
      "creator": "(HN 작성자/제작자 핸들 또는 null)",
      "body": "Fable 5로 바이브코딩한 오픈소스 MMORPG",
      "body_ko": null,
      "tool_context": "Fable 5로 게임 전체를 바이브코딩",
      "live_url": "https://worldofclaudecraft.com/",
      "live_status": "down",
      "archive_url": "https://web.archive.org/web/20260614074906/https://worldofclaudecraft.com/",
      "repo_url": null,
      "screenshot": null,
      "cost": null,
      "metric": "HN 94pt / 105 comments",
      "evidence": "HN objectID 48509143 (2026-06-12)",
      "source": "hn",
      "lang": "ko",
      "verify_status": "high"
    }
  ]
}
```

## 필드 규칙

- `pieces[].id`: `c01`, `c02`...
- `pieces[].body`: 영문 원문이면 `lang:"en"` + `body_ko`(번역). 한국어면 `lang:"ko"` + `body_ko:null`.
- `pieces[].tool_context`: **Fable 5/Mythos 5를 어떻게 썼는지**(이 갤러리의 핵심 — "무엇으로 만들었나"). 비우지 말 것.
- `pieces[].live_url` / `archive_url` / `repo_url`: 없으면 `null`. **live_status가 down/archived_only면 archive_url 또는 screenshot 중 하나는 반드시 채운다**(빈 링크 전시 방지).
- `pieces[].metric`: 검증된 정량치만(HN points, 비용 등). 미확인 인게이지먼트 금지.
- `pieces[].evidence`: 실재 검증 근거(HN objectID·기사 URL·repo·블로그). creation-qa가 이걸로 전수 대조.
- `forms[].count`: 해당 form의 실제 pieces 수와 정확히 일치(creation-qa 검증 항목).
