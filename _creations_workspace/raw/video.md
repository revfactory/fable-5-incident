# 영상 창작물 수집 — Fable 5/Mythos 5로 만든 결과물 데모 영상

> **수집기:** creation-src-video | **공개 창:** 2026-06-09 ~ 06-15 | **수집일:** 2026-06-16

## 접근성 메모 (정직성 우선 — 필독)

**확정 수집 영상: 0건.** 검증 가능한 "Fable 5로 만든 결과물 데모 영상"을 1건도 확인하지 못했다. 이유:

- **YouTube 검색 차단/노이즈:** YouTube 검색 결과 페이지(`youtube.com/results`)는 WebFetch에서 내용이 truncate되어 사용 불가. 이전 리서치(`_workspace/03_social_20260615.md` L120)에서도 "Fable 5 YouTube" 검색은 **게임 Fable 프랜차이즈 + 모델 출시 영상 노이즈**만 반환했고, 차단 관련 반응 영상도 미확인으로 기록됨. 이번 수집에서도 동일 패턴 재확인.
- **검색엔진 게이트:** DuckDuckGo HTML(`html.duckduckgo.com`)은 **CAPTCHA 페이지**만 반환(2회). Bing 일반/비디오 검색은 결과 본문 대신 내비게이션·번역링크·무관 항목(Fable 게임 2027 리부트, Fable.co 독서앱, "Ethan" 어원, Claude François 가수 등)만 노출 — **실제 영상 리스트 미도달.**
- **Anthropic 공식 YouTube 채널(`@anthropic-ai/videos`):** WebFetch가 페이지 푸터만 반환, 영상 목록 렌더 안 됨(JS 동적 로딩 추정).
- **교차링크 영상 부재:** 타 소스(media/social/community) raw에서 **결과물 데모 영상 직접 링크는 0건.** 유일한 "데모성" 산출물은 텍스트 기사가 가리키는 **플레이 가능한 웹 데모**(영상이 아님 → web/app 소스 관할).

**결론:** 영상 매체에서의 결과물 데모 수확은 0. 검색·접근 차단이 구조적이며, 영상보다 텍스트 기사·플레이 가능한 웹 데모가 1차 매체로 보인다. 다른 소스(web/HN/blog)가 실제 창작물을 채울 것으로 판단.

---

## 확정 수집 영상 (날조 금지 — 검증된 것만)

| 영상제목 | 채널 | 무엇 | tool_context | url | 게시일 |
|---------|------|------|--------------|-----|--------|
| *(없음 — 검증 가능한 결과물 데모 영상 0건)* | — | — | — | — | — |

---

## 미검증 단서 (확정 아님 — 후속 수집/교차검증 필요)

> 아래는 검색 스니펫에서 **제목·존재만 시사**되었을 뿐, URL·채널·게시일·내용을 1차 확인하지 못한 항목. **창작물 데모로 확정 불가.** 다수가 "결과물 데모"가 아니라 **해설/리액션** 영상일 가능성이 높아(에이전트 원칙상 제외 대상), 참고용으로만 분리 기록.

- **"People are Creating INSANE Things With Claude Fable 5"** (YouTube 추정) — 검색 스니펫상 "가장 충격적인 사용 사례 10개를 짚어준다"는 **해설/큐레이션(commentary) 영상**으로 보임. 원작자 데모가 아닌 제3자 리액션 → **결과물 데모 정의에 부합하지 않음.** URL·채널·게시일 1차 미확인.
- 텍스트 기사(geekhaus.club, techregard.com, techbuzz.ai)가 "단일 프롬프트로 플레이 가능한 3D 게임 생성"을 서술하나, **이들은 영상이 아니라 기사**이며 가리키는 산출물은 **플레이 가능한 웹 데모**(Snake/Strata/Duino/Isochronic Map 등, Ethan Mollick 테스트). → **video 소스가 아니라 web/app 소스 관할.** creation-curator가 작품명으로 web 소스와 연결할 것.

---

## 시도한 경로 (재현성 기록)

| 경로 | 결과 |
|------|------|
| `youtube.com/results?search_query=...` (직접) | 내용 truncate, 사용 불가 |
| `youtube.com/@anthropic-ai/videos` | 푸터만 렌더, 영상목록 미도달 |
| `html.duckduckgo.com/html/?q=...` (×3) | CAPTCHA 페이지만 반환 |
| `bing.com/search`, `bing.com/videos/search` (×3) | 내비/번역링크/무관항목만, 실제 영상리스트 미도달 |
| 타 소스 raw 교차링크 스캔 | 결과물 데모 영상 직접 링크 0건 |

## creation-curator 전달용 메모
- **영상 수확 0.** 빈 결과를 성공으로 위장하지 않음(에이전트 에러핸들링 원칙 준수).
- "People are Creating INSANE Things..." 영상은 발견 시 **해설/리액션**으로 분류 가능성 높음 → 결과물 갤러리에는 부적합, 보강 매체로만 검토.
- 플레이 가능 웹 데모(Snake/Strata/Duino/Isochronic Map)는 **web/app 소스**가 1차 보유. 영상이 그 작품의 플레이 캡처로 추후 발견되면 작품명으로 연결.
