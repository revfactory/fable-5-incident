// Fable 5 Incident Archive — embedded research data (self-contained, file://)
// window.EXHIBITS: data.consolidated.json 그대로 임베드. QA 보정 반영(HN/국내 negative, @BrianRoemmele 핸들).
window.EXHIBITS = {
  "hero": {
    "title": "Fable 5, 셧다운되다",
    "subtitle": "미국 정부가 외국 국적자 접근을 막은 6일 — Anthropic 최상위 모델의 공개 제한을 둘러싼 기록",
    "status": "ARCHIVED",
    "incident_window": "2026-06-09 → 2026-06-15 (KST)",
    "boot_log": [
      "> initializing fable5-incident-archive...",
      "> loading exhibits: timeline · sentiment · narratives · factcheck · quotes · keyfacts · sources",
      "> 12 research agents · 4 phases · cross-ref verification",
      "> incident window: 2026-06-09 → 2026-06-15 (KST)",
      "> status: ARCHIVED"
    ],
    "stats": [
      {
        "value": "46%",
        "label": "부정 계열 감성",
        "sublabel": "영미권 지배 · 정성 추정",
        "source": "sentiment.summary.negative_total"
      },
      {
        "value": "🟢 7 / 🔴 0",
        "label": "고신뢰 확인 / 허위",
        "sublabel": "검증 투명성의 증거",
        "source": "factcheck.grades"
      },
      {
        "value": "3,126 pts",
        "label": "HN 메인 스레드 피크",
        "sublabel": "2,293 댓글 · 전 플랫폼 최대",
        "source": "timeline.events(id 48511072, is_peak)"
      },
      {
        "value": "12 agents",
        "label": "다중 에이전트 리서치",
        "sublabel": "4 phases",
        "source": "research harness (CLAUDE.md)"
      },
      {
        "value": "6일",
        "label": "사건 기간",
        "sublabel": "출시 6/9 → 셧다운 6/12 → 협상 6/15",
        "source": "timeline.events"
      },
      {
        "value": "any foreign national",
        "label": "정부 차단 대상 범위",
        "sublabel": "전 고객 두 모델 비활성화",
        "source": "keyfacts.facts[2]"
      },
      {
        "value": "30건",
        "label": "교차검증된 주장",
        "sublabel": "🟢7 · 🟡8 · 🟠9 · 🔴0 · ⚠️6",
        "source": "factcheck.grades"
      },
      {
        "value": "17:21 ET",
        "label": "수출통제 지시 수령",
        "sublabel": "2026-06-12 · 21:21 UTC",
        "source": "timeline.events(orig_time)"
      },
      {
        "value": "$10 / $50",
        "label": "Fable 5 가격(입력/출력)",
        "sublabel": "100만 토큰당 USD",
        "source": "timeline.events[0].detail"
      }
    ]
  },
  "keyfacts": {
    "_meta": {
      "source_files": [
        "_workspace/05_report_20260615.md (§1)",
        "_workspace/04_factcheck_20260615.md (등급)",
        "_workspace/04_timeline_20260615.md (HN 수치)"
      ],
      "extracted_note": "§1 핵심사실 ①~⑤를 카드용 1~2문장으로 간결화(의미 왜곡 없음). 신뢰도 등급은 confidence enum으로, 교차근거는 cross_ref로 분리. ⑤ 부정 비율(약 46%)은 정성 추정이며, ④는 정부 셧다운과 구분되는 선행 사건이라는 비단정 뉘앙스를 보존했다. 다섯 사실 모두 원문 등급 🟢(high)이며 🔴(허위) 0건."
    },
    "facts": [
      {
        "num": 1,
        "text": "Anthropic은 2026-06-09 최상위 모델 Claude Fable 5(GA)와 Claude Mythos 5(Project Glasswing 한정 공개)를 동시 공개했다. Fable 5는 6/22까지 구독 플랜에 무료 포함, 6/23부터 제거 후 usage credit 기반으로 전환되는 단계적 제한이 출시 시점부터 설계돼 있었다.",
        "confidence": "high",
        "cross_ref": "공식 4중 교차"
      },
      {
        "num": 2,
        "text": "2026-06-12(미 동부시간 17:21 지시 수령) 미국 정부가 국가안보 권한을 근거로 수출통제 지시를 발령해 외국 국적자(any foreign national) 대상 Fable 5·Mythos 5 전면 접근 중단을 명령했고, Anthropic은 이를 준수해 전 고객 대상으로 두 모델을 비활성화했다(타 모델은 무영향).",
        "confidence": "high",
        "cross_ref": "공식+Reuters+CNBC 등 7개 수집 파일 교차"
      },
      {
        "num": 3,
        "text": "Anthropic은 정부가 지목한 jailbreak를 '협소·비범용(narrow·non-universal)'이라 규정하고, 다른 공개 모델(OpenAI GPT-5.5 직접 거명)도 동일 능력을 가졌다고 반박하면서도 지시는 준수했다.",
        "confidence": "high",
        "cross_ref": "공식+TechCrunch+ZDNet 4중 교차"
      },
      {
        "num": 4,
        "text": "셧다운에 선행해(6/10~6/12) 사용자에게 고지하지 않은 은밀한 성능 저하(사일런트 세이프가드) 논란이 있었고, Anthropic은 이를 인정·사과하며 거부 사유를 표시하는 명시적 폴백으로 정책을 수정했다. 이는 정부 셧다운과 구분되는 선행 사건이다.",
        "confidence": "high",
        "cross_ref": "한국 매체+Decrypt+LessWrong 다중 교차"
      },
      {
        "num": 5,
        "text": "반응은 국내외로 층위가 명확히 갈렸다. 영미권은 검열·연구자 권리·과도규제 프레임에서 냉소·분노가 지배(부정 계열 약 46%, 정성 추정)했고, 국내는 소버린 AI(자국 AI 주권)·반도체(HBM) 수혜라는 산업 전략 프레임으로 기회와 리스크를 동시에 읽었다.",
        "confidence": "high",
        "cross_ref": "메타 판정(비율은 정성 추정)"
      }
    ]
  },
  "timeline": {
    "_meta": {
      "source_files": [
        "_workspace/04_timeline_20260615.md",
        "_workspace/04_factcheck_20260615.md"
      ],
      "extracted_note": "원본 .md의 신뢰도 표기(🟢→high, 🟡→medium, 🟠→low, ❓→unverified, ⚠️→caution)를 enum으로 매핑. 한 이벤트에 복수 등급(예: 코어 🟢 / 수치 🟡)이 병기된 경우 보수적으로 낮은 등급을 채택하고 detail에 명기. 분 단위 원시각이 출처에 명시되지 않은 6/12 사건들은 KST '경'/'당일'로 표기, UTC/ET 명시 항목만 orig_time에 정밀 보존. 6/23 구독 제거·24h 후속 발표는 미확정으로 표기. 수치·날짜를 임의 변형하지 않음."
    },
    "events": [
      {
        "date_kst": "2026-06-09",
        "time_kst": null,
        "orig_time": null,
        "category": "A",
        "category_label": "공식",
        "title": "Fable 5(GA)·Mythos 5(Glasswing 한정) 동시 공개",
        "detail": "Fable 5는 Claude API·Bedrock·Vertex AI·Microsoft Foundry에서 즉시 GA. Mythos 5는 안전 분류기 미탑재로 Project Glasswing 승인 고객 한정 제한 공개. 가격 입력 100만 토큰 $10 / 출력 $50.",
        "source": "Anthropic 뉴스룸·docs·release-notes",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-09",
        "time_kst": null,
        "orig_time": null,
        "category": "A",
        "category_label": "공식",
        "title": "단계적 구독 제한 사전 설계 고지",
        "detail": "\"6/9~6/22 Pro·Max·Team·Enterprise 플랜 포함 → 6/23 제거 → usage credit 전환 → 용량 확보 후 복원 목표.\" 공개 제한의 (a) 층위.",
        "source": "Anthropic 공식",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-09",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN 런칭 스레드 게시 (id 48463808)",
        "detail": "2,621 pts / 2,152 댓글. 톤: 회의적→비판적(\"위험하다더니 출시\", 가격·구독 정책 의심). HN 단일 플랫폼.",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-09",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "DataBreachToday \"Fable 5 공개, Mythos는 제한 유지\"",
        "detail": "발표 당일 보안 매체 보도. 검색엔진 색인 기반.",
        "source": "DataBreachToday (미디어)",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-10",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "Decrypt \"The Internet Is Furious at Anthropic\"",
        "detail": "커뮤니티 3대 불만 집약: (1) ~2배 토큰 소모로 구독 한도 급소진, (2) 사용자 미고지 은밀한 성능 저하(과학적 재현성 훼손), (3) 30일 데이터 강제 보존. 코어 사실은 🟢이나 \"정확히 2배\" 수치는 단일 출처 과장 가능(⚠️)으로 보수 등급 적용.",
        "source": "Decrypt",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-10",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN \"AWS Bedrock 데이터 공유 의무\" 스레드 (id 48473166)",
        "detail": "423 pts / 254 댓글. 프라이버시 정서 압도적 부정(GDPR·의료/금융 컴플라이언스 위반 우려).",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-10",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "The Verge·ZDNET·TechCrunch·Ars Technica 출시·기능 보도 다수",
        "detail": "The Verge \"첫 Mythos급 모델 Fable 공개\" 등 출시·기능 보도 다수. 검색엔진 색인 기반.",
        "source": "미디어 (다수)",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-11",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN \"Fable 5: mid-tier results on coding tasks\" 스레드 (id 48492210, endorlabs)",
        "detail": "405 pts / 245 댓글. 회사 \"SOTA\" 주장과 상충 — \"치팅 38건 중 33건이 학습데이터 회상\"이라는 벤치마크 노후화 지적. 반박 존재 사실은 🟢이나 벤치마크 수치 자체는 🟠·회사 주장과 상충(⚠️)으로 보수 등급 적용.",
        "source": "Hacker News",
        "confidence": "low",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": "13:26",
        "orig_time": null,
        "category": "A",
        "category_label": "공식",
        "title": "Anthropic, 사일런트 세이프가드(은밀한 성능 저하) 인정·사과·정책 수정",
        "detail": "명시적 폴백(거부 사유 표시)으로 전환. 6/12 정부 셧다운과 구분되는 선행 논란(6/10~6/12). 보도 시각 기준이며 원 게시 정확 시각 미상.",
        "source": "한국·언론·학계 교차",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": "06:21",
        "orig_time": "17:21 ET / 21:21 UTC",
        "category": "A",
        "category_label": "공식",
        "title": "미 정부, 국가안보 권한 근거 수출통제 지시(export control directive) 수령",
        "detail": "\"외국 국적자(any foreign national) 대상 Fable 5·Mythos 5 전면 접근 중단\" 요구. 원시각 17:21 ET / 21:21 UTC, KST 환산 시 6/13 06:21이나 성명·보도는 6/12 사건으로 표기. 지시 수령(21:21 UTC) → 약 3.5h 후 상태페이지 인시던트(6/13 00:50 UTC) 게시로 시간대 정합.",
        "source": "Anthropic 공식 성명 본문",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": null,
        "orig_time": null,
        "category": "A",
        "category_label": "공식",
        "title": "공개 중단 공식 성명 게시 (anthropic.com/news/fable-mythos-access)",
        "detail": "지시 준수하되 반대 표명. jailbreak를 \"narrow·non-universal\"로 규정, \"no universal jailbreak found\" 명시, 타 공개 모델(OpenAI GPT-5.5 거명)도 동일 능력 주장. \"24시간 내 추가 세부사항 공유\" 약속. 그 외 모든 모델 무영향. 단 24h 후속 약속은 6/15 공식 채널 미이행·미확인(🟠/❓).",
        "source": "Anthropic 공식",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "@AnthropicAI(공식) X 운영 공지",
        "detail": "\"기존 Fable 5 세션 종료, Opus 4.8로 폴백.\" 9to5Mac 6/12 인용. 소셜·공식.",
        "source": "@AnthropicAI X / 9to5Mac",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "Reuters \"Anthropic disables top-tier AI models\"",
        "detail": "바이라인 Mrinmay Dey·Jeffrey Dastin·Chris Thomas. 사건 당일 통신사 스트레이트. 차단 대상 용어 상충: 공식·Reuters \"foreign national(개인)\" vs The Verge \"foreign nations(국가)\" — 공식 표현 채택.",
        "source": "Reuters",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "CNBC \"Anthropic disables access… to comply with directive\"",
        "detail": "URL 슬러그 6/12. 사건 당일 보도.",
        "source": "CNBC",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-12",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "WSJ \"외국인 사용 금지 후 최상위 모델 중단\" 보도",
        "detail": "6/12~13 보도.",
        "source": "WSJ (미디어)",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": "09:50",
        "orig_time": "2026-06-13 00:50 UTC",
        "category": "A",
        "category_label": "공식",
        "title": "상태페이지 중단 인시던트(Monitoring) 게시",
        "detail": "제목 \"We've suspended access to Claude Mythos 5 and Claude Fable 5.\" status.claude.com.",
        "source": "status.claude.com",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": "09:58",
        "orig_time": "06-13 00:58 UTC",
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN 상태페이지 스레드 게시 (id 48511121, u/jesse_dot_id)",
        "detail": "253 pts / 5 댓글(메인 스레드로 통합).",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "★ HN 메인 중단 토론 스레드 (id 48511072, u/Dylan1312) — 이슈 피크",
        "detail": "3,126 pts / 2,293 댓글, 커뮤니티 최대 규모 = 이슈 피크. 톤: 냉소·비판 지배(\"자업자득\" 규제 포획 프레임 / 차단의 역설적 마케팅 효과 / \"foreign national\" 실행·검증 회의 / 미국 AI=공급망 리스크).",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": true
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "소셜(X) 반응 확산 피크",
        "detail": "Testing Catalog(@testingcatalog) 속보 → AI 인플루언서 7인 인용 확산(Scoble·Vembu·Chubby·Finn·Curran·Tregaskes 등). 확인 8건 중 부정 5·중립 3·긍정 0. 3대 내러티브: 정부 개입 선례 위험 / 기술 주권·비미국 차단 모순 / 클로즈드 모델 의존 각성. 인게이지먼트 수치는 ❓미확인(원본 플랫폼 차단). Testing Catalog 임베드 경유로 1차 미도달이어 medium 적용.",
        "source": "Testing Catalog 임베드 경유",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": "12:59",
        "orig_time": "06-13 03:59 UTC",
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN isaacus 스레드 게시 (id 48512915)",
        "detail": "98 pts. 오픈소스·온프레미스 대안 담론.",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "TechCrunch(MSN 경유) \"안전 경고가 역효과(backfired)\" 분석",
        "detail": "Anthropic \"narrow jailbreak\" 반박 인용. 인용은 🟢이나 프레임은 🟡로 보수 등급 적용.",
        "source": "TechCrunch (MSN 경유)",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "TechTimes \"Fable 5 오프라인, 이제 환불 차례\"",
        "detail": "소비자 피해·환불 프레임.",
        "source": "TechTimes",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-13",
        "time_kst": "01:27",
        "orig_time": "06-13 16:27 UTC",
        "category": "C",
        "category_label": "커뮤니티",
        "title": "(미확인 루머성) HN \"US ban… related to Amazon researchers jailbreak\" 스레드 (id 48518776, u/maxloh)",
        "detail": "12 pts. 커뮤니티 자체가 \"원 출처 WSJ 미링크\" 지적하며 루머로 취급. 원시각 06-13 16:27 UTC(KST 환산 시 다음날 01:27). 스레드 실존은 🟡, 주장은 이해충돌(⚠️).",
        "source": "Hacker News",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-14",
        "time_kst": "17:07",
        "orig_time": "06-14 08:07 UTC",
        "category": "B",
        "category_label": "미디어",
        "title": "BeInCrypto(Yahoo 신디케이션) \"Amazon Warning Triggered Anthropic's Shutdown\"",
        "detail": "저자 Kamina Bashir. Amazon CEO Andy Jassy가 Fable 5 취약점을 트럼프 행정부에 경고, 이 제보가 셧다운 방아쇠라는 보도. ⚠️⚠️ 이해충돌 필수 표기: Amazon은 Anthropic 최대 투자자(~$13B)·이사·AWS 인프라 제공자·잠재 경쟁자. Jassy 직접 인용문은 미확인(행위만 보도), 행정부 소스 단일 계통. 신고 대상 인물 상충(Bessent vs Cairncross+Lutnick). \"복수 매체가 보도한 주장\"으로 한정, 단정 금지.",
        "source": "BeInCrypto (Yahoo 신디케이션)",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-14",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "Ars Technica·VentureBeat·HealthcareInfoSecurity·Mathrubhumi 확산 보도",
        "detail": "Ars Technica \"트럼프 행정부 지시 후 Fable·Mythos 셧다운\" / VentureBeat \"전면 차단, 기업 대응 가이드\" 등 확산 보도. 검색엔진 색인 기반.",
        "source": "미디어 (다수)",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-14",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN 산발 사용자 반응",
        "detail": "u/bbippin·u/thatsgcasey \"차단 아쉬움\", u/hedora \"시민권 확인·외국 직원 차단 시 복원 가능?\"(냉소·실행론).",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-15",
        "time_kst": null,
        "orig_time": null,
        "category": "B",
        "category_label": "미디어",
        "title": "WSJ \"Anthropic dispatches staff to D.C., racing to resolve AI export restrictions\"",
        "detail": "수출 제한 해제 협상을 위한 D.C. 인력 급파 후속 보도. 사건이 정책 협상 국면으로 전개됨을 시사. 검색 색인 \"6 hours ago\" 기준.",
        "source": "WSJ",
        "confidence": "medium",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-15",
        "time_kst": null,
        "orig_time": null,
        "category": "C",
        "category_label": "커뮤니티",
        "title": "HN 사용자 u/hodgehog11 \"Opus로 돌아갔으나 Fable이 하던 작업을 못 한다\"",
        "detail": "능력 격차로 인한 업무 품질 저하 호소(차단 지속 영향).",
        "source": "Hacker News",
        "confidence": "high",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-15",
        "time_kst": null,
        "orig_time": null,
        "category": "A",
        "category_label": "공식",
        "title": "(미확인) 약속된 \"24시간 후속 발표\"가 공식 채널에 미게시",
        "detail": "뉴스룸·성명 페이지에 미게시. 단, 접근 불가한 X 채널 가능성 존재 → \"공식 채널 미확인\"으로 한정(부존재 단정 금지).",
        "source": "Anthropic 공식 채널 미확인",
        "confidence": "unverified",
        "is_peak": false
      },
      {
        "date_kst": "2026-06-23",
        "time_kst": null,
        "orig_time": null,
        "category": "A",
        "category_label": "공식",
        "title": "(미확인·예정) Fable 5의 구독 플랜 제거 예정일",
        "detail": "6/9 발표 당시 설계된 일정이나, 6/12 정부 셧다운 이후 이 일정의 현재 유효성은 별도 미확인(셧다운으로 무의미해졌을 가능성). 원 발표는 공식이나 현 유효성은 ❓.",
        "source": "Anthropic 공식(원 발표) / 현 유효성 미확인",
        "confidence": "low",
        "is_peak": false
      }
    ],
    "reaction_speed": [
      {
        "from": "출시(6/9)",
        "to": "1차 반발(6/10)",
        "duration": "약 1일",
        "note": "사일런트 세이프가드·데이터 보존·토큰 소모가 출시 직후 즉각 쟁점화. 6/10 Decrypt \"Internet is furious\"."
      },
      {
        "from": "출시(6/9)",
        "to": "첫 커뮤니티 반응",
        "duration": "당일",
        "note": "6/9 HN 런칭 스레드(id 48463808, 2,621 pts) 즉시 형성."
      },
      {
        "from": "출시(6/9)",
        "to": "벤치마크 반박(6/11)",
        "duration": "약 2일",
        "note": "6/11 HN endorlabs \"mid-tier\"(id 48492210) — 회사 SOTA 주장과 상충."
      },
      {
        "from": "사일런트 세이프가드 사과(6/12)",
        "to": "정부 셧다운(6/12 동일일)",
        "duration": "같은 날",
        "note": "같은 날 두 사건 연쇄. 사과 직후 더 큰 규제 충격이 사건을 덮어씀."
      },
      {
        "from": "공식 중단 성명(6/12)",
        "to": "첫 언론 보도",
        "duration": "수 시간 이내(당일)",
        "note": "성명 게시(6/12) 당일 Reuters·CNBC 보도(둘 다 6/12 슬러그/날짜). 성명과 보도가 사실상 동시 진행."
      },
      {
        "from": "공식 중단 성명(6/12)",
        "to": "첫 커뮤니티 반응",
        "duration": "약 3~4시간",
        "note": "상태페이지 인시던트(6/13 00:50 UTC) 게시 8분 후 HN 스레드(00:58 UTC, id 48511121). 지시 수령(21:21 UTC) 기준 약 3.6h 후."
      },
      {
        "from": "공식 중단 성명(6/12)",
        "to": "첫 소셜 확산",
        "duration": "수 시간~익일",
        "note": "@AnthropicAI 운영 공지 6/12 당일 → Testing Catalog 속보·인플루언서 인용은 6/13 집중."
      },
      {
        "from": "정부 셧다운(6/12 저녁 ET)",
        "to": "이슈 피크(6/13)",
        "duration": "약 12~24시간",
        "note": "HN 메인 스레드(id 48511072) 3,126 pts / 2,293 댓글 = 전 플랫폼 최대 규모. 동일 6/13에 X 인플루언서 확산도 정점. 발생 후 약 12~24시간 내 폭발."
      },
      {
        "from": "피크(6/13)",
        "to": "협상 국면 전환(6/15)",
        "duration": "약 2일",
        "note": "WSJ D.C. 인력 급파 보도로 사건이 정책 협상 단계로 이행."
      }
    ]
  },
  "sentiment": {
    "_meta": {
      "source_files": [
        "_workspace/04_sentiment_20260615.md"
      ],
      "extracted_note": "모든 비율은 수집된 제한적 샘플에 대한 정성 추정이며 모집단 대표 통계가 아니다. 영미 커뮤니티는 사실상 Hacker News 단일 플랫폼, 소셜은 Testing Catalog 매체 임베드 8건, 학계는 N=1에 의존한다. Reddit·Lemmy·Discord·Bluesky·LinkedIn·YouTube 및 영미 X 직접 검색은 봇 차단으로 미수집되어 결손이다. HN 플랫폼 편향(시니어 개발자·비판 성향)으로 전체 부정 비율이 상향되었을 수 있어 정량 해석 금지."
    },
    "overall": [
      {
        "label": "강한 긍정",
        "emoji": "😍",
        "pct": 3
      },
      {
        "label": "긍정",
        "emoji": "🙂",
        "pct": 9
      },
      {
        "label": "중립",
        "emoji": "😐",
        "pct": 27
      },
      {
        "label": "부정",
        "emoji": "😕",
        "pct": 22
      },
      {
        "label": "강한 부정",
        "emoji": "😠",
        "pct": 24
      },
      {
        "label": "복합",
        "emoji": "🤔",
        "pct": 15
      }
    ],
    "summary": {
      "negative_total": 46,
      "neutral": 27,
      "mixed": 15,
      "positive_total": 12
    },
    "by_group": [
      {
        "group": "영미 커뮤니티(Hacker News·실질 대표)",
        "negative": 55,
        "positive": 8,
        "neutral": 27,
        "note": "정성 추정(강한긍정4|긍정4|중립27|부정25|강한부정30|복합10). 강한부정 우세, 검열·연구자 권리·과도규제·메시지 모순 초점. HN 단일 플랫폼·비판 성향 편향 감안."
      },
      {
        "group": "국내 커뮤니티(클리앙·velog·pytorch.kr·GeekNews)",
        "negative": 32,
        "positive": 23,
        "neutral": 35,
        "note": "정성 추정(강한긍정5|긍정18|중립35|부정22|강한부정10|복합10). 영미권보다 중립·긍정(산업 기회론) 뚜렷이 높음. 부정은 주로 토큰 비용 폭증·폴백 투명성."
      },
      {
        "group": "AI 연구자/학계",
        "negative": 100,
        "positive": 0,
        "neutral": 0,
        "note": "표본 극빈(N=1, Andy Arditi). 단일 표본이라 분포 무의미 — 사실상 학계 침묵. 6/10 선행 논란 대상·Anthropic 펠로우 단서 병기 필요."
      },
      {
        "group": "AI 업계/투자자",
        "negative": 39,
        "positive": 11,
        "neutral": 40,
        "note": "정성 추정(강한긍정3|긍정8|중립40|부정14|강한부정25|복합10). 경쟁사 전면 침묵이 중립 비중 끌어올림. 핵심 부정은 내부(Amazon/Jassy 이해충돌, David Sacks 비판)."
      },
      {
        "group": "일반 소셜미디어(X·Testing Catalog 임베드 8건)",
        "negative": 62,
        "positive": 0,
        "neutral": 38,
        "note": "정성 추정(강한긍정0|긍정0|중립38|부정12|강한부정50|복합0). 확인 8건 중 부정5·중립3·긍정0. 강한부정 우세, 정부 개입 선례 위험·기술 주권 초점."
      },
      {
        "group": "언론 논조(영미 미디어 15+건)",
        "negative": 25,
        "positive": 5,
        "neutral": 55,
        "note": "정성 추정(강한긍정0|긍정5|중립55|부정10|강한부정15|복합15). 중립/스트레이트 과반. 비판 프레임은 TechCrunch·Decrypt·TechTimes, 국가안보·소비자 피해 초점."
      },
      {
        "group": "Reddit 영어 커뮤니티",
        "negative": null,
        "positive": null,
        "neutral": null,
        "note": "미수집(N/A). Reddit/Lemmy/Discord 봇 차단으로 직접 수집 불가. 영미 커뮤니티 표본의 결손으로 HN으로 대체."
      }
    ],
    "domestic_vs_global": [
      {
        "axis": "지배 프레임",
        "global": "검열·연구자 권리·과도규제·표현 자유",
        "domestic": "소버린 AI(자국 AI 주권)·반도체(HBM) 수혜"
      },
      {
        "axis": "사건 해석",
        "global": "Anthropic \"자업자득\"(SB-53 자초), 정부 통제 선례 위험",
        "domestic": "미국發 공급망 리스크 → 한국 산업 기회/리스크로 번역"
      },
      {
        "axis": "감정 톤",
        "global": "냉소·분노 우세, 긍정 희박",
        "domestic": "우려+낙관 혼재, 중립·기회론 비중 높음"
      },
      {
        "axis": "특수 신호",
        "global": "\"foreign national\" 법적 회의, 차단=역설적 마케팅론",
        "domestic": "삼성·SK하이닉스·SKT·KISA의 Glasswing 직접 노출, HBM 슈퍼사이클론"
      },
      {
        "axis": "미국 정부에 대한 시각",
        "global": "과도개입/투자 불확실성 비판",
        "domestic": "정치적 음모론·기업 때리기 해석(클리앙) 추가"
      }
    ],
    "trend": [
      {
        "phase": "발표 직후(0~6h, 6/12 저녁)",
        "desc": "충격·속보 확산. 중립(속보)→부정 급전환. Testing Catalog가 \"비미국 시민 차단\" 프레임으로 최초 확산, 운영 공지(Opus 4.8 폴백)는 중립."
      },
      {
        "phase": "초기 반응기(6~24h, 6/13)",
        "desc": "부정 정점. HN 메인 스레드(2,293댓글)에서 \"자업자득\"·냉소·환불 문의 폭발. X 인플루언서 가담으로 \"선례 위험\"·\"기술 주권\" 담론 격상. 강한부정 최고치."
      },
      {
        "phase": "확산기(24~48h, 6/13~6/14)",
        "desc": "부정 유지 + 분석·내러티브화. Amazon/Jassy 트리거설(이해충돌), \"차단=역설적 마케팅\" 분석, 국내 소버린 AI·HBM 기회론 본격 등장. 감정에서 프레임 경쟁으로 이동."
      },
      {
        "phase": "안정기(48~72h, 6/14~6/15)",
        "desc": "톤 다소 진정·실무화. WSJ \"D.C.에 인력 급파\" 후속으로 정책 협상 국면 인식. 국내는 지정학 확장. 분노 잔존하나 \"다음 전개 주시\" 관망세로 전환."
      }
    ]
  },
  "narratives": {
    "_meta": {
      "source_files": [
        "_workspace/05_report_20260615.md (§4-4)",
        "_workspace/04_sentiment_20260615.md (지배적 내러티브)"
      ],
      "extracted_note": "보고서 §4-4의 핵심 4개 내러티브를 is_primary:true로, 보조 서사 '이해충돌의 셧다운'을 is_primary:false로 추출. 제목·설명은 원문 충실(의미 변형 없이 압축). scope는 원문의 범위 표기('가장 광범위·교차 집단적', '영미권 핵심' 등)를 보존."
    },
    "narratives": [
      {
        "rank": 1,
        "title": "자업자득 / 안전 경고의 역효과",
        "desc": "Anthropic이 규제를 공개 지지하고 위험성을 강조해 온 만큼 차단을 자초했다는 냉소. TechCrunch 'safety warnings backfired'와 동일 프레임. SB-53 입법 지지·'Mythos는 너무 위험하다'던 과거 입장이 정부 차단의 명분으로 작용했다는 인식이 영미 커뮤니티를 관통했다.",
        "scope": "가장 광범위·교차 집단적",
        "is_primary": true
      },
      {
        "rank": 2,
        "title": "정부 개입의 선례 위험 / 표현·접근의 자유",
        "desc": "상업 모델의 정부 리콜이 향후 AI 거버넌스의 위험한 선례라는 경고(Chubby·Scoble 'unprecedented/precedent'). 'foreign national' 차단의 실행·검증 불가능성(Karpathy 영주권 모순, USC Title 8 법적 회의)과 결합.",
        "scope": "영미권 핵심",
        "is_primary": true
      },
      {
        "rank": 3,
        "title": "미국 AI = 공급망 리스크 → 소버린 AI / 주권",
        "desc": "미국 랩을 신뢰 불가 공급망으로 재평가. 국내에서는 반도체(HBM) 수혜론 + 한국 기관(삼성·SK하이닉스·SKT·KISA) Glasswing 노출(ZDNet Korea 단독·미확인)로 변주되어 가장 강한 국내 특수 서사. 영미권에선 오픈웨이트/온프레미스 대안 담론으로 나타남.",
        "scope": "국내 최강 특수 서사 / 영미권은 오픈 대안 담론",
        "is_primary": true
      },
      {
        "rank": 4,
        "title": "차단의 역설적 마케팅 / 강력함의 증거",
        "desc": "정부가 막을 만큼 위험·강력하다는 인식이 오히려 모델 위상을 높인다는 냉소적 분석(HN cobbal 등). '공포 마케팅에 낚였다'는 반대 냉소와 공존.",
        "scope": "냉소적 분석, 커뮤니티 교차",
        "is_primary": true
      },
      {
        "rank": 5,
        "title": "이해충돌의 셧다운",
        "desc": "최대 투자자·이사·인프라 제공자·잠재 경쟁자를 겸한 Amazon(Jassy)이 신고로 셧다운을 촉발했다는 구조적 아이러니. 단 Jassy 직접 인용 부재·인물 상충·이해충돌로 인해 '보도된 주장'으로만 성립한다.",
        "scope": "산업/투자 집단·국내 매체가 강조 (보조 서사)",
        "is_primary": false
      }
    ]
  },
  "quotes": {
    "_meta": {
      "source_files": [
        "_workspace/03_community_20260615.md",
        "_workspace/03_social_20260615.md",
        "_workspace/03_korean_20260615.md"
      ],
      "extracted_note": "HN은 실수집 단일 플랫폼(Reddit/Lemmy/Discord 봇 차단으로 미수집), 본문 일부는 Algolia API 절삭 요약본이라 부분 인용. social의 X 발언은 Testing Catalog 매체 임베드 교차확인분으로 핸들·핵심부는 확인되나 개별 인게이지먼트 수치는 미확인이므로 본문에서 제외하고 confidence를 medium으로. korean은 뉴스 보도 요지가 아닌 커뮤니티/실사용 발언 위주로 선별. 모든 인용은 원본 .md에 실재하는 발언만 사용하고 수치·문구를 지어내지 않음. 욕설성 표현은 없었음."
    },
    "quotes": [
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/nl",
        "text": "Anthropic은 SB-53 입법을 공개 지지하고 규제를 선호해 왔다 — 이번 정부 차단은 자초한 결과다.",
        "context": "메인 중단 스레드의 '자업자득' 프레임 대표 댓글",
        "sentiment": "negative",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/cobbal",
        "text": "결국 이 사태 자체가 모델 '보안성'에 대한 마케팅이 된다.",
        "context": "메인 중단 스레드 — 차단의 역설적 마케팅 효과론",
        "sentiment": "mixed",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/bjord",
        "text": "Mythos는 너무 위험해서 일반 공개를 못 한다더니?",
        "context": "Fable 5 런칭 스레드 — 안전 메시지 모순 지적",
        "sentiment": "negative",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/rvz",
        "text": "They got me with their fear marketing and fundraising calls.",
        "text_ko": "그들의 공포 마케팅과 펀딩용 모금 콜에 낚였다.",
        "context": "Fable 5 런칭 스레드 — 냉소적 불만",
        "sentiment": "negative",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/hodgehog11",
        "text": "Opus로 돌아갔는데, Fable에 시키던 걸 전혀 못 한다.",
        "context": "차단 이후(06-15) 산발 댓글 — 능력 격차로 작업 품질 저하 호소",
        "sentiment": "negative",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/consumer451",
        "text": "이걸 어떻게 구현하고 검증하나? 해외에 거주하는 미국 시민은 계속 쓸 수 있는 건가?",
        "context": "차단 직후 댓글 — 'foreign national' 차단의 실행·검증 가능성 의문",
        "sentiment": "neutral",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "HN",
        "channel_label": "Hacker News",
        "author": "u/thunderbong",
        "text": "OpenAI와 Anthropic이 망한 뒤에도 오픈소스 LLM 작업자들은 계속 있을 것이다.",
        "context": "isaacus 블로그 스레드 — 오픈소스·온프레미스 대안 담론",
        "sentiment": "mixed",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "social",
        "channel_label": "X (Twitter)",
        "author": "@testingcatalog",
        "text": "BREAKING: US government directed Anthropic to ban access to Claude Fable 5 and Claude Mythos 5 to non US citizens...",
        "text_ko": "속보: 미국 정부가 Anthropic에 비(非)미국 시민에 대한 Claude Fable 5·Mythos 5 접근 차단을 지시했다...",
        "context": "사건을 최초 확산시킨 속보 — 다수 계정이 이 프레임을 인용",
        "sentiment": "neutral",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "social",
        "channel_label": "X (Twitter)",
        "author": "@AndrewCurran_",
        "text": "According to Grok, Andrej Karpathy is an EB-1 extraordinary ability green card recipient, not a US citizen...",
        "text_ko": "Grok에 따르면 안드레이 카파시는 EB-1 특기자 영주권자이지 미국 시민이 아니다 — (그렇다면 그도 차단 대상).",
        "context": "시민권 기준 차단의 모순 풍자 — 유명 연구자조차 차단 대상",
        "sentiment": "negative",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "social",
        "channel_label": "X (Twitter)",
        "author": "@kimmonismus",
        "text": "US government directive to suspend access to Fable 5 and Mythos 5. To explain in detail why this is a precedent...",
        "text_ko": "Fable 5·Mythos 5 접근을 중단시킨 미국 정부 지침. 이것이 왜 위험한 선례인지 자세히 설명하자면...",
        "context": "대형 AI 어그리게이터 — 선례(precedent) 위험성 경고 스레드",
        "sentiment": "negative",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "social",
        "channel_label": "X (Twitter)",
        "author": "@svembu",
        "text": "This is big: all access to Mythos and Fable AI models disabled for everyone outside America...",
        "text_ko": "이건 큰일이다: 미국 밖의 모든 사람에게 Mythos·Fable 접근이 차단됐다...",
        "context": "Zoho 창업자 — 기술 주권(technology sovereignty) 의제 제기",
        "sentiment": "negative",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "social",
        "channel_label": "X (Twitter)",
        "author": "@AlexFinn",
        "text": "This is your wakeup call. Anthropic just took down Fable 5. It's over...",
        "text_ko": "이건 너희를 향한 각성의 경종이다. Anthropic이 방금 Fable 5를 내렸다. 끝났다...",
        "context": "AI 크리에이터 — 위기감 자극 바이럴형 카피, 클로즈드 모델 의존 위험 환기",
        "sentiment": "negative",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "social",
        "channel_label": "X (Twitter)",
        "author": "@Scobleizer",
        "text": "Unprecedented. @BrianRoemmele warned everyone for the past two years that the government would take away our AI...",
        "text_ko": "전례 없는 일이다. 정부가 우리의 AI를 빼앗을 거라고 그가 지난 2년간 모두에게 경고했었다...",
        "context": "테크 인플루언서 — 경고가 현실화됐다는 톤, 정부 통제 대 개인 접근권 논쟁 증폭",
        "sentiment": "negative",
        "lang": "en",
        "confidence": "medium"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "ZDNet Korea",
        "text": "해외 AI 모델에 의존하는 구조에서는 기술 활용과 사업 전략이 해외 기업이나 정부의 정책 변수에 크게 흔들릴 수밖에 없다.",
        "context": "소버린 AI 논쟁 재점화 — 삼성전자·SK하이닉스·SKT·KISA의 Project Glasswing 직접 노출 보도",
        "sentiment": "negative",
        "lang": "ko",
        "confidence": "high"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "velog/@dbwls",
        "text": "멋모르고 일을 시켰다가 10분 만에 5시간 한도를 거의 다 써버렸다. 가장 강력한 모델이지만, 강력함의 대가가 높다.",
        "context": "개발자 실사용기 — 고단가($10/$50)+과민한 안전 필터 폴백으로 토큰 비용 급증",
        "sentiment": "mixed",
        "lang": "ko",
        "confidence": "high"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "클리앙/데이스타777",
        "text": "GPU가 아무리 빨라도 데이터를 못 먹여주면 굶어 죽는데, 그 밥을 떠먹여주는 게 HBM이다. 한국은 자체 LLM·HBM 왕관·재벌 자본을 모두 가진 킹메이커다.",
        "context": "클리앙 — 사건을 한국 반도체(HBM)·소버린 AI '기회론'으로 해석",
        "sentiment": "positive",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "클리앙/aodoena",
        "text": "미국 정부가 주장하는 '너네 뚫렸어'는 터무니없다. Anthropic은 이미 안전성 검증을 마쳤고 Mythos 5는 공개도 안 했다 — 부당한 규제다.",
        "context": "클리앙 — 미국 정부 조치를 '기업 때리기'로 보는 정치적·회의적 해석",
        "sentiment": "negative",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "discuss.pytorch.kr/9bow",
        "text": "Fable 5와 Mythos 5는 같은 가중치이고 안전장치 수준만 다르다. 사이버·생화학·증류 감지 분류기가 발동하면 Opus 4.8로 자동 전환된다.",
        "context": "국내 대표 ML 커뮤니티의 기술 1차 정리 — 댓글엔 생화학 과도 제한·의료 폴백 불편 지적",
        "sentiment": "mixed",
        "lang": "ko",
        "confidence": "high"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "AI타임스",
        "text": "경쟁 기술 개발 시 성능을 저하시키는 것은 애플이 당신의 맥을 재부팅시키는 것과 다를 바 없다.",
        "context": "'숨겨진 성능 제한' 논란 보도에 인용된 업계 비판 — MS는 사내 Copilot에서 Fable 5 제외",
        "sentiment": "negative",
        "lang": "ko",
        "confidence": "medium"
      },
      {
        "channel": "korean",
        "channel_label": "국내 (한국 커뮤니티·매체)",
        "author": "AI타임스",
        "text": "아마존 CEO 앤디 재시가 미국 정부 고위 관계자에게 Fable 5·Mythos 5의 보안 취약점을 제보했고, 모델이 실제 침입용 익스플로잇 코드로 변환 가능하다고 지적했다.",
        "context": "사건의 '발단(아마존 제보)' 추적 — 국내 매체가 강조한 경쟁사 갈등 구도",
        "sentiment": "neutral",
        "lang": "ko",
        "confidence": "medium"
      }
    ]
  },
  "factcheck": {
    "_meta": {
      "source_files": [
        "_workspace/04_factcheck_20260615.md"
      ],
      "extracted_note": "본 검증은 WebSearch 비활성 환경에서 7개 수집 파일 간 교차로만 등급을 부여했다. 🟢 고신뢰는 Anthropic 공식 채널 단문 직접 인용 + 둘 이상 파일 일관 항목에 한정. 등급 건수는 원본 요약 테이블 그대로 옮겼으며(🟢7·🟡8·🟠9·🔴0·⚠️6) 추정하지 않았다. 🔴 허위 0건은 모든 수집 파일이 미확인 항목을 정직하게 분리·표기하고 교차 확인 실패 인용을 자발 제외했음을 보여주는 투명성의 증거다."
    },
    "grades": [
      {
        "grade": "high",
        "emoji": "🟢",
        "label": "고신뢰 (Confirmed)",
        "count": 7,
        "meaning": "공식 단문 인용 + 복수 파일 교차 일치"
      },
      {
        "grade": "medium",
        "emoji": "🟡",
        "label": "중신뢰 (Probable)",
        "count": 8,
        "meaning": "신뢰 가능한 단일/소수 출처, 직접 반박 없음"
      },
      {
        "grade": "low",
        "emoji": "🟠",
        "label": "저신뢰 (Unverified)",
        "count": 9,
        "meaning": "검증 불가·단일 비공식 출처·메타데이터 의존 / ❓미확인 포함"
      },
      {
        "grade": "false",
        "emoji": "🔴",
        "label": "허위 (False)",
        "count": 0,
        "meaning": "명백한 반박 증거를 가진 날조 항목 — 해당 없음(투명성의 증거)"
      },
      {
        "grade": "caution",
        "emoji": "⚠️",
        "label": "의심·주의 (Caution)",
        "count": 6,
        "meaning": "허위는 아니나 상충·이해충돌·과장·맥락 주의 필요"
      }
    ],
    "warnings": [
      {
        "id": "C-1",
        "title": "Jassy 신고 대상 인물 상충",
        "grade": "caution",
        "note": "산업 파일=재무장관 Scott Bessent / BeInCrypto·언론=National Cyber Director Sean Cairncross + Commerce Howard Lutnick / 한국 매체=\"미 고위 관계자\". 단일 인물로 확정 금지, \"(상충)\" 병기."
      },
      {
        "id": "C-2",
        "title": "Amazon/Jassy 트리거설 (이해충돌)",
        "grade": "caution",
        "note": "Amazon은 Anthropic 최대 투자자·이사·인프라 제공자·잠재 경쟁자. 트리거 주장 인용 시 이해충돌 반드시 명기. Jassy 직접 인용문은 미확인(행위만 보도)."
      },
      {
        "id": "C-3",
        "title": "벤치마크 수치 (ExploitBench 78.0%, Hebbia·ViBench 최고점, Stripe 5천만 줄)",
        "grade": "caution",
        "note": "전부 Anthropic 측 주장 또는 단일 커뮤니티 출처. ExploitBench 78.0%는 PyTorch-kr 단일 출처. 독립 검증 0건. HN endorlabs는 mid-tier·방법론 결함 반박(상충). \"회사 주장\" 명시."
      },
      {
        "id": "C-4",
        "title": "24시간 후속 발표 약속의 미이행",
        "grade": "caution",
        "note": "6/12 성명의 \"24시간 내 추가 공유\" 약속이 6/15 공식 채널에 미게시(❓미확인). 단, X 등 접근 불가 채널 가능성 존재. \"공식 채널 미확인\"으로 한정."
      },
      {
        "id": "C-5",
        "title": "Project Glasswing 한국 기관(삼성·SK하이닉스·SKT·KISA) 노출",
        "grade": "caution",
        "note": "ZDNet Korea 단일 출처. 영어권/공식 어디서도 미확인. 한국 보도 단독성 명기, \"단독 보도\" 처리."
      },
      {
        "id": "C-6",
        "title": "Decrypt \"은밀한 성능 저하\"·\"2배 토큰 소모\"",
        "grade": "caution",
        "note": "Anthropic이 6/12 사일런트 세이프가드를 인정·사과(한국 매체 교차)하므로 코어 사실은 성립하나, \"정확히 2배\" 수치는 단일 출처 과장 가능."
      }
    ]
  },
  "sources": {
    "_meta": {
      "source_files": [
        "_workspace/05_report_20260615.md (출처 목록)"
      ],
      "extracted_note": "원본 '출처 목록' 섹션의 6개 분류 헤더를 그대로 카테고리로 사용. URL은 원문 그대로 옮김(생성·수정 금지). 일부 URL은 원문에서 '...'로 생략 표기되어 있어 그대로 보존하고 note에 명시. 페이월·URL 미기재 항목은 url:null + note. confidence는 원본 본문/타임라인/팩트체크가 부여한 등급을 반영하되, 명시 등급이 없으면 카테고리 특성으로 보수 추정(공식=high, 단일 비공식=low)."
    },
    "categories": [
      {
        "category": "공식 (Anthropic)",
        "items": [
          {
            "title": "Statement on the US government directive to suspend access to Fable 5 and Mythos 5",
            "url": "https://www.anthropic.com/news/fable-mythos-access",
            "date": "2026-06-12",
            "confidence": "high",
            "note": "공개 중단 공식 성명. 본문 ①②③④ 다중 교차 근거."
          },
          {
            "title": "(동 성명, OpenAI GPT-5.5 거명 부분)",
            "url": "https://www.anthropic.com/news/fable-mythos-access",
            "date": "2026-06-12",
            "confidence": "high",
            "note": "위 성명과 동일 URL. GPT-5.5 거명·jailbreak 반박 부분."
          },
          {
            "title": "Claude Fable 5 and Claude Mythos 5 (모델 공개)",
            "url": "https://www.anthropic.com/news/claude-fable-5-mythos-5",
            "date": "2026-06-09",
            "confidence": "high",
            "note": null
          },
          {
            "title": "개발자 문서",
            "url": "https://platform.claude.com/docs/en/about-claude/models/introducing-claude-fable-5-and-claude-mythos-5",
            "date": null,
            "confidence": "high",
            "note": null
          },
          {
            "title": "변경로그",
            "url": "https://platform.claude.com/docs/en/release-notes/overview",
            "date": null,
            "confidence": "high",
            "note": null
          },
          {
            "title": "상태페이지 인시던트",
            "url": "https://status.claude.com/",
            "date": "2026-06-13",
            "confidence": "high",
            "note": "인시던트 게시 시각 2026-06-13 00:50 UTC."
          }
        ]
      },
      {
        "category": "언론",
        "items": [
          {
            "title": "WSJ \"Anthropic dispatches staff to D.C., racing to resolve AI export restrictions\"",
            "url": "https://www.msn.com/en-us/money/other/anthropic-dispatches-staff-to-dc-racing-to-resolve-ai-export-restrictions/ar-AA25DnWD",
            "date": "2026-06-15",
            "confidence": "medium",
            "note": "원문 날짜 '2026-06-15경'. MSN 경유."
          },
          {
            "title": "Reuters \"Anthropic disables top-tier AI models after US order limiting foreign access\" (Mrinmay Dey·Jeffrey Dastin·Chris Thomas)",
            "url": "https://www.msn.com/en-ca/money/topstories/anthropic-disables-top-tier-ai-models-after-us-order-limiting-foreign-access/ar-AA25wSEm",
            "date": "2026-06-12",
            "confidence": "high",
            "note": "MSN 경유. 통신사 스트레이트, 공식과 교차."
          },
          {
            "title": "CNBC \"Anthropic disables access to Fable 5 and Mythos 5 to comply with government directive\"",
            "url": "https://www.cnbc.com/2026/06/12/anthropic-disables-access-to-fable-5-and-mythos-5-to-comply-with-government-directive.html",
            "date": "2026-06-12",
            "confidence": "high",
            "note": null
          },
          {
            "title": "WSJ \"Anthropic halts access to top AI models after US ban on foreign use\"",
            "url": null,
            "date": "2026-06-12",
            "confidence": "medium",
            "note": "원문 'MSN 경유, 페이월', 날짜 '2026-06-12~13경'. URL 미기재(페이월)."
          },
          {
            "title": "The Verge \"Anthropic cuts off Fable 5 and Mythos 5 access following government order\"",
            "url": "https://www.theverge.com/ai-artificial-intelligence/949553/anthropic-fable-5-mythos-5-government-national-security",
            "date": "2026-06-14",
            "confidence": "medium",
            "note": "원문 날짜 '2026-06-14경'. 차단 대상 'foreign nations' 표기로 공식 'foreign national'과 용어 상충(⚠️)."
          },
          {
            "title": "TechCrunch(MSN) \"Anthropic's safety warnings may have just backfired\"",
            "url": "https://www.msn.com/en-us/news/technology/anthropic-s-safety-warnings-may-have-just-backfired.../ar-AA25wm5E",
            "date": "2026-06-13",
            "confidence": "medium",
            "note": "원문 URL에 '...' 생략 표기 포함(원문 표기 그대로 보존). 날짜 '2026-06-13경'. 인용은 🟢, 프레임은 🟡."
          },
          {
            "title": "Decrypt \"The Internet Is Furious at Anthropic After Claude Fable 5 Release\" (Jose Antonio Lanz)",
            "url": "https://decrypt.co/370688/internet-furious-anthropic-claude-mythos-fable-5",
            "date": "2026-06-10",
            "confidence": "high",
            "note": "코어 사실 🟢, '정확히 2배' 토큰 수치는 단일 출처 과장 가능(🟡)."
          },
          {
            "title": "TechTimes \"US Government Pulls Anthropic's Fable 5 Offline: Now Come the Refunds\"",
            "url": "https://www.techtimes.com/articles/318342/20260613/...htm",
            "date": "2026-06-13",
            "confidence": "medium",
            "note": "원문 URL에 '...' 생략 표기 포함(원문 표기 그대로 보존). '환불' 프레임은 🟡."
          },
          {
            "title": "The Verge \"Anthropic releases its first Mythos-class model Claude Fable\"",
            "url": "https://www.theverge.com/news/946725/anthropic-releases-claude-fable-5-mythos",
            "date": "2026-06-10",
            "confidence": "medium",
            "note": "원문 날짜 '2026-06-10경'."
          },
          {
            "title": "VentureBeat \"Anthropic blocks all public access to Claude Fable 5, Mythos 5...\"",
            "url": "https://venturebeat.com/technology/anthropic-blocks-all-public-access...",
            "date": "2026-06-14",
            "confidence": "medium",
            "note": "원문 제목·URL에 '...' 생략 표기 포함(원문 표기 그대로 보존). 날짜 '2026-06-14경'. fetch 차단으로 본문 미확인."
          },
          {
            "title": "Ars Technica \"Anthropic shuts down Fable, Mythos models following Trump admin directive\"",
            "url": "https://arstechnica.com/ai/2026/06/anthropic-shuts-down-fable-mythos-models-following-trump-admin-directive/",
            "date": "2026-06-14",
            "confidence": "medium",
            "note": "원문 날짜 '2026-06-14경'. fetch 차단으로 본문 미확인."
          },
          {
            "title": "Mathrubhumi \"The code that scared Washington\"",
            "url": "https://english.mathrubhumi.com/technology/anthropic-suspends-fable-5-mythos-5-us-national-security-order-s2x676oq",
            "date": "2026-06-14",
            "confidence": "medium",
            "note": "원문 날짜 '2026-06-14경'."
          }
        ]
      },
      {
        "category": "산업·트리거 보도",
        "items": [
          {
            "title": "BeInCrypto(Yahoo) \"Amazon Warning Triggered Anthropic's Shutdown\" (Kamina Bashir)",
            "url": "https://www.yahoo.com/news/politics/articles/amazon-warning-triggered-anthropic-shutdown-080733607.html",
            "date": "2026-06-14",
            "confidence": "caution",
            "note": "이해충돌(Amazon=최대 투자자·이사·인프라·잠재 경쟁자) + Jassy 직접 인용 미확인 + 신고 대상 인물 상충. '보도된 주장'으로 한정."
          },
          {
            "title": "AI타임스 \"앤트로픽 최신 모델 해외 사용 중단은 아마존 제보가 발단\"",
            "url": "https://www.aitimes.com/news/articleView.html?idxno=211701",
            "date": "2026-06-14",
            "confidence": "caution",
            "note": "Amazon 트리거설 보도. 이해충돌·인물 상충 단서 필수."
          },
          {
            "title": "industry 보도(Tech Times/Moneycontrol/Yahoo) — Jassy 신고·$13B·$965B·IPO 수치",
            "url": null,
            "date": null,
            "confidence": "low",
            "note": "원문 URL 미기재. 단일 계통·타 파일 미교차(🟠). 인용 시 '보도 기준·미교차 수치'로 한정."
          },
          {
            "title": "David Sacks 인용",
            "url": "https://finance.yahoo.com/sectors/technology/articles/anthropic-fable-5-ban-sparks-054634095.html",
            "date": "2026-06-15",
            "confidence": "caution",
            "note": "원문 표기 'finance.yahoo.com/...'(스킴 미기재, https로 보존). VC↔정부 직책 중첩 이해충돌 가능."
          }
        ]
      },
      {
        "category": "커뮤니티 (Hacker News)",
        "items": [
          {
            "title": "HN 메인 중단 스레드(id 48511072)",
            "url": "https://news.ycombinator.com/item?id=48511072",
            "date": "2026-06-13",
            "confidence": "high",
            "note": "3,126pts/2,293댓글, 커뮤니티 최대 규모=이슈 피크. HN 단일 플랫폼."
          },
          {
            "title": "HN 런칭 스레드(id 48463808)",
            "url": "https://news.ycombinator.com/item?id=48463808",
            "date": "2026-06-09",
            "confidence": "high",
            "note": "2,621pts/2,152댓글. HN 단일."
          },
          {
            "title": "HN AWS Bedrock 데이터 공유 스레드(id 48473166)",
            "url": "https://news.ycombinator.com/item?id=48473166",
            "date": "2026-06-10",
            "confidence": "high",
            "note": "423pts. 프라이버시·GDPR 우려."
          },
          {
            "title": "HN endorlabs \"mid-tier coding\" 스레드(id 48492210)",
            "url": "https://news.ycombinator.com/item?id=48492210",
            "date": "2026-06-11",
            "confidence": "high",
            "note": "405pts. 스레드 실존·반박 존재는 🟢, 벤치마크 수치는 🟠."
          },
          {
            "title": "HN 상태페이지 스레드(id 48511121)",
            "url": "https://news.ycombinator.com/item?id=48511121",
            "date": null,
            "confidence": "medium",
            "note": "원문 날짜 미기재."
          },
          {
            "title": "HN Amazon 루머 스레드(id 48518776)",
            "url": "https://news.ycombinator.com/item?id=48518776",
            "date": "2026-06-13",
            "confidence": "medium",
            "note": "스레드 실존은 🟡이나 12pts·루머성. 커뮤니티 자체가 '원 출처 WSJ 미링크' 지적."
          },
          {
            "title": "HN isaacus 스레드(id 48512915)",
            "url": "https://news.ycombinator.com/item?id=48512915",
            "date": null,
            "confidence": "medium",
            "note": "원문 날짜 미기재."
          }
        ]
      },
      {
        "category": "국내 (한국어)",
        "items": [
          {
            "title": "ZDNet Korea \"美, 앤트로픽 최신 모델 전면 차단…'소버린 AI' 논의 다시 불붙나\"",
            "url": "https://zdnet.co.kr/view/?no=20260614125412",
            "date": "2026-06-14",
            "confidence": "low",
            "note": "한국 기관(삼성·SK하이닉스·SKT·KISA) Glasswing 노출은 ZDNet Korea 단독 보도·영어권/공식 미교차(🟠). 보도 자체는 실존."
          },
          {
            "title": "클리앙 \"페이블 사태가 HBM 슈퍼사이클을 부른다면?\"",
            "url": "https://www.clien.net/service/board/park/19209347",
            "date": "2026-06-14",
            "confidence": "low",
            "note": "국내 HBM 수혜론. 댓글에 'AI 작성 티' 비판·증류 반박 공존."
          },
          {
            "title": "velog \"드디어 공개된 Mythos, 근데 토큰이 녹는다\"(@dbwls)",
            "url": "https://velog.io/@dbwls/...",
            "date": "2026-06-13",
            "confidence": "low",
            "note": "원문 URL에 '...' 생략 표기 포함(원문 표기 그대로 보존). 날짜 '2026-06-13경'. 개발자 실사용 불만."
          },
          {
            "title": "PyTorch 한국 사용자 모임(9bow)",
            "url": "https://discuss.pytorch.kr/t/anthropic-claude-fable-5-mythos-5/10630",
            "date": "2026-06-09",
            "confidence": "low",
            "note": "ExploitBench 78.0% 등 벤치마크 수치는 단일 커뮤니티 출처·미확인(🟠)."
          },
          {
            "title": "클리앙 \"엔트로픽 차단 사태는 미국정부의 기업 때리기 같은 느낌\"(aodoena)",
            "url": "https://www.clien.net/service/board/park/19208960",
            "date": "2026-06-14",
            "confidence": "low",
            "note": "정치적·음모론적 해석."
          },
          {
            "title": "ZDNet Korea \"앤트로픽, 미국 정부 지침에 '페이블 5' 서비스 전면 중단\"",
            "url": "https://zdnet.co.kr/view/?no=20260613201028",
            "date": "2026-06-13",
            "confidence": "medium",
            "note": null
          },
          {
            "title": "AI타임스 \"숨겨진 가드레일 사과\"",
            "url": "https://www.aitimes.com/news/articleView.html?idxno=211642",
            "date": "2026-06-12",
            "confidence": "medium",
            "note": "사일런트 세이프가드 인정·사과 보도."
          },
          {
            "title": "AI타임스 \"과도한 보안 차단·성능 제한 논란\"",
            "url": "https://www.aitimes.com/news/articleView.html?idxno=211603",
            "date": "2026-06-11",
            "confidence": "medium",
            "note": null
          },
          {
            "title": "velog \"비개발자의 Claude Code 일지 #64\"(@papapat) / \"AI Tool Updates\"(@hyuckjin)",
            "url": null,
            "date": null,
            "confidence": "low",
            "note": "원문 URL 미기재. 개인 블로그 글 2건 묶음 표기."
          }
        ]
      },
      {
        "category": "학계·소셜",
        "items": [
          {
            "title": "Andy Arditi \"Thoughts on Claude Fable's silent safeguards\"",
            "url": "https://www.lesswrong.com/posts/sSyLyc3KDQzboQGWS/thoughts-on-claude-fable-s-silent-safeguards",
            "date": "2026-06-10",
            "confidence": "medium",
            "note": "검증 가능한 학계 사례지만 3종 단서: (a) 6/10로 정부 차단 이전, (b) 주제가 사일런트 세이프가드, (c) Anthropic AI Safety 펠로우(부분 내부자). 순수 외부 학계로 미집계."
          },
          {
            "title": "Gary Marcus \"Breaking news: US Commerce Department...\"",
            "url": "https://garymarcus.substack.com/p/breaking-news-us-commerce-department",
            "date": "2026-06-13",
            "confidence": "medium",
            "note": "비학계·정책 논평으로 분류(기관 자격 미표기)."
          },
          {
            "title": "소셜(X) 인용 8건 — Testing Catalog 매체 임베드 경유 (@testingcatalog, @koltregaskes, @AndrewCurran_, @kimmonismus, @Scobleizer, @svembu, @AlexFinn, @AnthropicAI(9to5Mac 인용))",
            "url": "https://testingcatalog.com/",
            "date": "2026-06-13",
            "confidence": "low",
            "note": "X 직접 접근 차단으로 Testing Catalog 매체 임베드 경유 수집. 인게이지먼트 수치 전부 미확인(🟠)."
          }
        ]
      }
    ]
  }
};
