# 저장소 창작물 수집 — Fable 5 / Mythos 5로 만들거나 통합한 오픈소스

## 접근성 메모
- 수집일: 2026-06-16. 수집원: GitHub 검색 API + WebFetch(repo README/릴리스).
- **GitHub 접근성:** 대부분 공개 repo로 익명 접근 가능. 단, 검색 페이지 WebFetch는 간헐적 HTTP 429(rate limit) 발생 → GitHub REST API(`api.github.com/search/repositories`)로 우회 수집함. live_url(데모)은 vercel/github.io/cloudfront 등 공개 호스팅이라 접근 가능하나, 본 수집 단계에서 데모 화면 직접 렌더 확인은 하지 않음(URL은 repo homepage 필드/README 기준).
- **채택 기준:** README 또는 repo About에 "built by/with Fable 5(claude-fable-5) / Mythos 5"가 **명시된** repo만. 단순 언급·큐레이션 목록·시스템프롬프트 leak·판매 키트는 제외.
- **날짜:** GitHub API `created_at`(repo 생성) 또는 릴리스 날짜. 모두 공개 창(6/9~6/15) 내 확인. star 등 미확인/유동 수치는 기록하지 않음.
- **미확인 1건(curator 참고):** `levy-street/world-of-claudecraft`(micro-MMO, 2026-06-10 생성)는 HN에서 "World of ClaudeCraft 오픈소스"로 언급되나, **repo README에 Fable 5/Mythos 5 언급이 전혀 없음** → 본 목록 본문에서 제외. HN raw 항목과의 교차연결은 curator가 판단(추측 금지 원칙).

---

## 채택 항목

[LAAS (fable5-world-demo) | Braffolk | WebGPU+three.js로 만든 4×4km 절차적 오픈월드 3D 환경(사전 에셋 0, 코드로만 생성) | "built roughly 99% by the model"—Fable 5가 아키텍처·엔진·월드·디버깅·README까지 자율 세션으로 작성 | https://github.com/Braffolk/fable5-world-demo | https://dc5fzrbo8ssfx.cloudfront.net/laas/ | 생성 2026-06-12]

[open-cowork | coasty-ai | 화면(데스크톱/클라우드VM/브라우저)을 제어해 컴퓨터 작업을 자동화하는 오픈소스 에이전트 앱(Claude Co-Work 대안), BYOK | About 명시: "Open-source alternative to Claude Co-Work built by Claude Mythos 5. with BYOK" | https://github.com/coasty-ai/open-cowork | (로컬 `pnpm desktop` 데모, 별도 라이브 URL 없음) | 생성 2026-06-11]

[claude-directory | pulkitxm | Fable 5로 생성한 60+ 실험적 랜딩페이지·히어로 섹션·인터랙티브 프로토타입(각 프로젝트에 prompt.md 동봉) | README: "The code in this repository was generated on my side with Claude Fable 5" / About: "...generated with Claude Fable 5" | https://github.com/pulkitxm/claude-directory | (없음) | 생성 2026-06-10]

[claude-citizen | huiung | 브라우저 우주 시뮬레이션 게임(우주비행·채굴·교역·전투·절차적 행성·멀티플레이) — "Star Citizen보다 먼저 끝내자"는 농담형 챌린지 | README: "Every line of this project is written with Claude Fable 5 (Anthropic's frontier model) driving Claude Code" | https://github.com/huiung/claude-citizen | https://star-citizen-caliber.vercel.app (README상 claudecitizen.com) | 생성 2026-06-12]

[FLUX | trusch | 단일 자체완결 HTML 1개에 담은 GPU 유체역학 + 제너러티브 음악 "living canvas" | About: "Built by Claude (claude-fable-5) from a single prompt" — 단일 프롬프트 원샷 생성 | https://github.com/trusch/flux | https://trusch.github.io/flux/ | 생성 2026-06-10]

[ECHO | trusch | 카메라 영상을 10만 GPU 파티클로 변환, optical-flow 바람 효과, 단일 자체완결 HTML | About: "Built by Claude (claude-fable-5)" | https://github.com/trusch/echo | https://trusch.github.io/echo/ | 생성 2026-06-10]

[sunset-flap | 5kahoisaac | 웹 기반 3D Flappy Bird 게임(플레이 가능) | About: "built by Claude Fable 5" | https://github.com/5kahoisaac/sunset-flap | https://5kahoisaac.github.io/sunset-flap/ | 생성 2026-06-12]

[experiment-fable-julia-wasm | KenoAIStaging | Julia→WasmGC 컴파일러 실험: JuliaSyntax 렉서를 브라우저에서 구동 | About: "(built by Claude Fable 5)" | https://github.com/KenoAIStaging/experiment-fable-julia-wasm | (live URL 없음) | 생성 2026-06-10]

[red-cliffs-3d | yazelin | 적벽대전(208) 전장 3D 재현 — 단일 HTML + Three.js, 9막 타임라인·영화 운び·화공 특효(번체중문) | About: "demo 由 Claude Fable 5 產生"(데모를 Fable 5가 생성) | https://github.com/yazelin/red-cliffs-3d | https://yazelin.github.io/red-cliffs-3d/ | 생성 2026-06-11]

[zenith-journal (ZENITH) | Ross1337 | 프리미엄 트레이딩 저널 웹앱(100% 오리지널 디자인) | About: "100% original design, built by Claude Fable 5" | https://github.com/Ross1337/zenith-journal | (live URL 없음) | 생성 2026-06-10]

[cowork-context-meter | a-data3 | Claude Cowork·Claude Code 세션의 컨텍스트 윈도우 사용량(세션별 실시간 토큰 수)을 보여주는 단독 Windows 앱 | About: "Built by Claude (Fable 5)" | https://github.com/a-data3/cowork-context-meter | (없음) | 생성 2026-06-11]

[launch-options-manager | kapuchai | Linux Steam용 Millennium 플러그인: 실행 인자 토글·프리셋·ProtonDB 커뮤니티 옵션·프로필·일괄 적용 | About: "Built by Claude Fable 5" | https://github.com/kapuchai/launch-options-manager | (없음) | 생성 2026-06-12]

[mastodon-operator | tonyandrewmeyer | Mastodon용 실험적 Juju 머신 charm(알파) | About: "built by Claude Fable 5 (alpha; do not rely on it)" | https://github.com/tonyandrewmeyer/mastodon-operator | (없음) | 생성 2026-06-11]

[etsy-ai-growth-agent | invf | Etsy 셀러용 AI 그로스 플랫폼(경쟁사 분석·리스팅 최적화·트렌드 발굴·콘텐츠 생성), Next.js14·FastAPI·pgvector 스택 | About: "all driven by Claude Fable 5" | https://github.com/invf/etsy-ai-growth-agent | https://etsy-ai-growth-agent.vercel.app | 생성 2026-06-11]

[claude-seo-geo | Thibaultbm | Claude Code용 SEO·GEO 스킬 모음(기술 감사·백링크·AI 최적화 콘텐츠·로컬 SEO) | About: "built with Claude Mythos 5" | https://github.com/Thibaultbm/claude-seo-geo | (없음) | 생성 2026-06-10]

[Fable5-artifacts | woocintosh | Fable 5 가용 기간(6/9~6/13) 동안 사람들이 실제로 만든 결과물을 모으는 아카이브 repo. 현재 작성자 본인이 Fable 5로 만든 Civilization V 세이브 파일 에디터(세이브 포맷 리버스엔지니어링) 1건 수록 | README: "an archive of things people actually built with Fable 5 during that brief, chaotic window — before the plug was pulled" | https://github.com/woocintosh/Fable5-artifacts | (없음) | 생성 2026-06-15]

[fable_watch | jimmc414 | Anthropic의 정부 명령 중단 이후 Fable 5가 다시 온라인되는 즉시 알려주는 감시 도구(터미널·데스크톱·이메일·전화ntfy 알림). Claude Max 구독으로 폴링, stdlib만 사용, 크로스플랫폼 | repo가 Fable 5 셧다운에 반응해 만든 도구(설명에 정부 명령 중단·재가동 감시 명시) | https://github.com/jimmc414/fable_watch | (없음) | 생성 2026-06-15]

[zot | patriceckhart | Go로 작성된 경량 코딩 에이전트 하네스(단일 정적 바이너리, 다수 LLM 프로바이더 빌트인) — **Fable 5를 통합한 도구** | 릴리스 명시: v0.2.25(06-09) "temporarily add claude-fable-5 to the builtin catalog", v0.2.27(06-10) "...to the Bedrock catalog" | https://github.com/patriceckhart/zot | (CLI 도구, live URL 없음) | 릴리스 2026-06-09(v0.2.25), 2026-06-10(v0.2.27)]

---

## 제외 항목 (참고; 채택 안 함)
- **levy-street/world-of-claudecraft** — micro-MMO(2026-06-10 생성). README에 Fable 5/Mythos 5 언급 없음 → 추측 금지로 제외. (HN의 "World of ClaudeCraft" 언급과의 연결은 curator 판단)
- **Anil-matcha/awesome-claude-fable-5**, **EugeneinTW/fable5-cases** — Fable 5 *사용 사례 큐레이션 목록*(만든 결과물 아님).
- **asgeirtj/system_prompts_leaks**, **angelospillos/claude-fable-5-system-prompt**, **12georgiadis/system-prompt-anatomy** — 시스템 프롬프트 leak/분석(창작물 아님).
- **Millijethwani18/fable-opus-desktop-kit**, **demostest16-cmyk/Rainmaker**, **NeobotV2/Claude-Fable-5-Version-AHAD-** — 판매 키트성/스팸성/설명 부재로 Fable 5 제작 근거 불충분 → 제외.
