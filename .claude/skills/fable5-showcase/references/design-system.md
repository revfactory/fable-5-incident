# 디자인 시스템 — 다크 테크 / 터미널 미학

> web-builder가 사이트를 구현할 때 따르는 시각 언어. "AI 모델이 정부에 의해 셧다운된 사건"의
> 긴장감·기술적 무게를 터미널/콘솔 모티프로 표현한다. 제네릭 AI 사이트 느낌(둥근 카드 + 보라 그라데이션)을
> 피하고, **의도적이고 절제된 콘솔 미학**을 만든다.

## 컨셉 키워드
부팅 시퀀스 · 모노스페이스 · 스캔라인 · 상태 인디케이터 · 데이터 터미널 · 절제된 네온 액센트

## 컬러 토큰 (CSS custom properties)
```css
:root {
  /* 배경: 순흑 아님, 약간의 청록 끼 도는 다크 */
  --bg-0: #0a0e12;        /* 페이지 베이스 */
  --bg-1: #11161c;        /* 카드/패널 */
  --bg-2: #1a212a;        /* 호버/상승 표면 */
  --border: #232c36;      /* 미세 경계선 */
  --border-bright: #2f3a47;

  /* 텍스트 */
  --fg-0: #e6edf3;        /* 본문 */
  --fg-1: #9aa7b4;        /* 보조 */
  --fg-2: #5c6b7a;        /* 흐린 메타 */

  /* 액센트: 터미널 그린 주축 + 앰버/시안 보조 */
  --accent: #3ad07a;      /* primary — 터미널 그린 */
  --accent-dim: #1f8a4c;
  --cyan: #38bdf8;        /* 링크·데이터 */
  --amber: #f0b429;       /* 경고·강조 */

  /* 신뢰도 등급 색 (factcheck 뱃지 — 사이트 전역 일관) */
  --grade-high: #3ad07a;     /* 🟢 */
  --grade-medium: #f0b429;   /* 🟡 */
  --grade-low: #e8833a;      /* 🟠 */
  --grade-false: #ef4444;    /* 🔴 */
  --grade-unverified: #6b7785; /* ❓ */
  --grade-caution: #d4546a;  /* ⚠️ */

  /* 감성 색 (sentiment 차트) */
  --sent-strongpos: #2fa968;
  --sent-pos: #6bd49a;
  --sent-neutral: #6b7785;
  --sent-neg: #e8833a;
  --sent-strongneg: #ef4444;
  --sent-mixed: #b07ae8;
}
```

## 타이포그래피
- **모노스페이스 주축:** `'JetBrains Mono', 'SF Mono', 'Consolas', ui-monospace, monospace` — 헤딩·데이터·라벨·뱃지 전부
- **본문 산문:** 가독 위해 `'Inter', system-ui, sans-serif` 허용(긴 인용·설명). 단 사이트 톤은 모노 우세.
- 웹폰트는 시스템 폴백 우선(오프라인 동작). 외부 폰트 CDN을 쓰더라도 폴백 체인 필수.
- 스케일: hero 클램프 `clamp(2.2rem, 6vw, 4.5rem)`, 섹션 타이틀 `1.6rem`, 본문 `0.95rem`, 메타/라벨 `0.78rem`.

## 모티프 & 디테일
- **부팅 시퀀스 hero:** 타이핑되는 콘솔 로그 라인(`> initializing fable5-incident-archive...`, `> loading 37 research artifacts...`, `> 12 agents · 4 phases · QA 13/13`) 후 타이틀 reveal. `prefers-reduced-motion` 존중.
- **섹션 헤더:** `## section_name` 또는 `$ cat sentiment.json` 형태의 프롬프트 프리픽스. 좌측에 그린 점멸 커서.
- **카드:** 둥근모서리 최소(`border-radius: 4px`), 1px `--border` 라인, 호버 시 `--accent` 좌측 보더 + `--bg-2` 상승.
- **스캔라인/그리드:** body에 아주 미세한 반복 그리드 배경(`background-image: linear-gradient(...)` 1~2% 투명도). 과하지 않게.
- **상태 인디케이터:** 신뢰도 뱃지는 `● high` `● caution` 형태(컬러 점 + 모노 라벨).
- **모션:** 스크롤 진입 시 페이드+8px 상승, 120~160ms ease-out. 차트 바/도넛은 1회 그려지는 애니메이션. 절제.

## 차트 구현 (외부 의존 없이)
- **인라인 SVG**로 직접 그린다(차트 라이브러리 금지 — 오프라인·자체완결 보장).
- 감성 분포: 도넛(SVG `stroke-dasharray`) 또는 가로 누적 바.
- 집단별: 가로 바 그룹. 국내외 대비: 2컬럼 텍스트 테이블(축별 글로벌 vs 국내).
- 모든 차트에 텍스트 수치 병기(접근성·터미널 톤).

## 레이아웃 & 접근성
- 단일 페이지 스크롤 + 상단 고정 nav(섹션 앵커, 모노 라벨). 스무스 스크롤.
- 최대 폭 `1080px` 중앙 정렬, 좌우 패딩 모바일 16px.
- 반응형: 카드 그리드 `repeat(auto-fit, minmax(260px, 1fr))`. 모바일에서 차트 세로 적층.
- 명도 대비 WCAG AA 목표(다크 배경 + 밝은 텍스트). 포커스 링 `--cyan`.
- 시맨틱 HTML(`<header><nav><main><section><footer>`), 차트 SVG에 `role="img"` + `aria-label`.

## 금지
- 보라/핑크 그라데이션 히어로, 글래스모피즘 남용, 과도한 글로우, 스톡 AI 일러스트, 둥근 pill 버튼 떼.
- 무거운 프레임워크(React 등) — 순수 HTML/CSS/vanilla JS. 빌드 스텝 없음.
