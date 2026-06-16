/* ============================================================
   Fable 5 Incident Archive — app.js
   window.EXHIBITS(data.js)를 읽어 8섹션 DOM 렌더 + 인터랙션.
   외부 의존 0. 차트는 인라인 SVG로 직접 그린다.
   ============================================================ */
(function () {
  "use strict";

  var E = window.EXHIBITS || {};
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 유틸 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s);
  }
  // 텍스트 안전 삽입: textContent만 사용(XSS·깨짐 방지)
  function setText(node, s) { node.textContent = s == null ? "" : String(s); }

  var GRADE_CLASS = {
    high: "g-high", medium: "g-medium", low: "g-low",
    "false": "g-false", unverified: "g-unverified", caution: "g-caution"
  };
  var GRADE_DOT_COLOR = {
    high: "var(--grade-high)", medium: "var(--grade-medium)", low: "var(--grade-low)",
    "false": "var(--grade-false)", unverified: "var(--grade-unverified)", caution: "var(--grade-caution)"
  };
  var GRADE_LABEL = {
    high: "high", medium: "medium", low: "low",
    "false": "false", unverified: "unverified", caution: "caution"
  };

  function gradeDot(grade) {
    var g = el("span", "grade-dot " + (GRADE_CLASS[grade] || "g-unverified"));
    g.textContent = GRADE_LABEL[grade] || grade || "n/a";
    return g;
  }

  function placeholder(node, msg) {
    if (!node) return;
    node.innerHTML = "";
    node.appendChild(el("div", "placeholder", msg || "데이터 없음"));
  }

  /* ============================================================
     1. HERO — 부팅 시퀀스 타이핑 + 통계
     ============================================================ */
  function renderHero() {
    var h = E.hero || {};
    var bootEl = $("#boot-log");
    var revealEl = $("#hero-reveal");
    var titleEl = $("#hero-title");
    var subEl = $(".hero-sub");
    var statsEl = $("#hero-stats");
    var handoffEl = $("#hero-handoff");

    setText(titleEl, h.title || "Fable 5");
    setText(subEl, h.subtitle || "");
    setText(handoffEl, "// 무슨 일이 있었나 — 다섯 개의 확인된 사실 ↓");

    // 통계 카드
    if (statsEl) {
      statsEl.innerHTML = "";
      (h.stats || []).forEach(function (s) {
        var item = el("div", "hero-stat");
        var dt = el("dt"); setText(dt, s.value); item.appendChild(dt);
        var dd = el("dd");
        var lab = el("span", "stat-label"); setText(lab, s.label); dd.appendChild(lab);
        var sub = el("span", "stat-sub"); setText(sub, s.sublabel || ""); dd.appendChild(sub);
        item.appendChild(dd);
        item.title = "source: " + (s.source || "");
        statsEl.appendChild(item);
      });
    }

    var lines = h.boot_log || [];
    if (REDUCED || !bootEl) {
      // 모션 비활성: 즉시 전체 표시
      if (bootEl) bootEl.textContent = lines.join("\n");
      if (revealEl) revealEl.classList.add("show");
      return;
    }

    // 타이핑 시퀀스
    bootEl.textContent = "";
    var caret = el("span", "boot-caret"); caret.textContent = " ";
    var li = 0, ci = 0;
    var buffer = "";

    function typeStep() {
      if (li >= lines.length) {
        // 완료
        bootEl.textContent = buffer;
        if (revealEl) revealEl.classList.add("show");
        return;
      }
      var line = lines[li];
      if (ci < line.length) {
        // rebuild displayed text from completed lines + current partial line
        var shown = lines.slice(0, li).join("\n");
        if (li > 0) shown += "\n";
        shown += line.slice(0, ci + 1);
        bootEl.textContent = shown;
        bootEl.appendChild(caret);
        ci++;
        setTimeout(typeStep, 12);
      } else {
        li++; ci = 0;
        buffer = lines.slice(0, li).join("\n");
        setTimeout(typeStep, 220);
      }
    }
    typeStep();
  }

  /* ============================================================
     2. FACTS
     ============================================================ */
  function renderFacts() {
    var kf = E.keyfacts || {};
    var grid = $("#facts-grid");
    var lead = $("#facts-lead");
    var foot = $("#facts-foot");
    setText(lead, "공식·언론·커뮤니티 교차로 검증된 5개 핵심 사실. 모두 신뢰도 high.");
    if (!grid) return;
    var facts = kf.facts || [];
    if (!facts.length) { placeholder(grid, "핵심 사실 데이터 없음"); return; }
    grid.innerHTML = "";
    facts.forEach(function (f) {
      var card = el("div", "card fact-card reveal");
      var head = el("div", "fact-head");
      head.appendChild(el("span", "fact-num", "FACT " + f.num));
      head.appendChild(gradeDot(f.confidence));
      card.appendChild(head);
      var p = el("p", "fact-text"); setText(p, f.text); card.appendChild(p);
      var ft = el("div", "fact-foot");
      var cr = el("span", "cross-ref"); setText(cr, "⤷ " + (f.cross_ref || "")); ft.appendChild(cr);
      card.appendChild(ft);
      grid.appendChild(card);
    });
    if (foot) {
      setText(foot, "허위(false) 0건. 다섯 사실 모두 원문 등급 high — 미확인 항목을 정직하게 분리·표기한 결과.");
    }
    observeReveals(grid);
  }

  /* ============================================================
     3. TIMELINE — A/B/C 필터
     ============================================================ */
  var CAT_META = {
    A: { label: "공식", cls: "cat-A" },
    B: { label: "미디어", cls: "cat-B" },
    C: { label: "커뮤니티", cls: "cat-C" }
  };

  function renderTimeline() {
    var tl = E.timeline || {};
    var filtersEl = $("#timeline-filters");
    var listEl = $("#timeline-list");
    var rsEl = $("#reaction-speed");
    var events = tl.events || [];

    if (!listEl) return;
    if (!events.length) { placeholder(listEl, "타임라인 데이터 없음"); return; }

    // 필터 버튼: 전체 + A/B/C
    var cats = ["all", "A", "B", "C"];
    var labels = { all: "all", A: "● 공식", B: "● 미디어", C: "● 커뮤니티" };
    if (filtersEl) {
      filtersEl.innerHTML = "";
      cats.forEach(function (c) {
        var btn = el("button", "filter-btn" + (c !== "all" ? " " + CAT_META[c].cls : ""));
        btn.type = "button";
        btn.setAttribute("aria-pressed", c === "all" ? "true" : "false");
        btn.dataset.cat = c;
        if (c === "all") {
          setText(btn, "all (" + events.length + ")");
        } else {
          var dot = el("span", "fdot"); dot.textContent = "●"; btn.appendChild(dot);
          var cnt = events.filter(function (e) { return e.category === c; }).length;
          btn.appendChild(document.createTextNode(" " + CAT_META[c].label + " (" + cnt + ")"));
        }
        btn.addEventListener("click", function () { applyTimelineFilter(c); });
        filtersEl.appendChild(btn);
      });
    }

    // 이벤트 렌더
    listEl.innerHTML = "";
    events.forEach(function (ev) {
      var cm = CAT_META[ev.category] || { label: ev.category_label || "", cls: "" };
      var li = el("li", "tl-event tcat-" + ev.category + (ev.is_peak ? " is-peak" : "") + " reveal");
      li.dataset.cat = ev.category;

      var meta = el("div", "tl-meta");
      var dateStr = ev.date_kst + (ev.time_kst ? " " + ev.time_kst : "") + " KST";
      meta.appendChild(el("span", "tl-date", dateStr));
      meta.appendChild(el("span", "tl-cat", (cm.label || "").toUpperCase()));
      if (ev.orig_time) meta.appendChild(el("span", null, "· " + ev.orig_time));
      if (ev.is_peak) meta.appendChild(el("span", "tl-peak-badge", "★ PEAK"));
      li.appendChild(meta);

      var title = el("h3", "tl-title"); setText(title, ev.title); li.appendChild(title);
      if (ev.detail) { var d = el("p", "tl-detail"); setText(d, ev.detail); li.appendChild(d); }

      var src = el("div", "tl-source");
      src.appendChild(gradeDot(ev.confidence));
      var sname = el("span"); setText(sname, "src: " + (ev.source || "")); src.appendChild(sname);
      li.appendChild(src);

      listEl.appendChild(li);
    });

    // 반응 속도
    if (rsEl) {
      rsEl.innerHTML = "";
      (tl.reaction_speed || []).forEach(function (r) {
        var row = el("div", "rs-row");
        var path = el("div", "rs-path");
        path.appendChild(document.createTextNode(r.from));
        var arr = el("span", "rs-arrow"); arr.textContent = "→"; path.appendChild(arr);
        path.appendChild(document.createTextNode(r.to));
        row.appendChild(path);
        row.appendChild(el("div", "rs-dur", r.duration));
        row.appendChild(el("div", "rs-note", r.note || ""));
        rsEl.appendChild(row);
      });
    }

    observeReveals(listEl);
  }

  function applyTimelineFilter(cat) {
    var btns = document.querySelectorAll("#timeline-filters .filter-btn");
    btns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.cat === cat ? "true" : "false"); });
    var items = document.querySelectorAll("#timeline-list .tl-event");
    items.forEach(function (it) {
      var show = cat === "all" || it.dataset.cat === cat;
      it.classList.toggle("hidden", !show);
    });
  }

  /* ============================================================
     4. SENTIMENT — 도넛 SVG + 집단 바 + 국내외 + 트렌드
     ============================================================ */
  var SENT_COLOR = {
    "강한 긍정": "var(--sent-strongpos)",
    "긍정": "var(--sent-pos)",
    "중립": "var(--sent-neutral)",
    "부정": "var(--sent-neg)",
    "강한 부정": "var(--sent-strongneg)",
    "복합": "var(--sent-mixed)"
  };

  function svgNS(tag) { return document.createElementNS("http://www.w3.org/2000/svg", tag); }

  function renderSentiment() {
    var s = E.sentiment || {};
    var lead = $("#sentiment-lead");
    setText(lead, "같은 사건, 갈라진 해석. 영미권은 검열·연구자 권리·과도규제 렌즈로 냉소·분노했고, 국내는 소버린 AI와 HBM 슈퍼사이클이라는 산업 전략 렌즈로 기회와 리스크를 동시에 읽었다.");

    renderDonut(s);
    renderGroups(s);
    renderDomesticGlobal(s);
    renderTrend(s);

    var cap = $("#sentiment-caption");
    setText(cap, "* 모든 비율은 수집된 제한적 샘플의 정성 추정 — 모집단 대표 통계 아님(영미 커뮤니티 사실상 HN 단일 플랫폼·비판 성향 편향, 학계 N=1, Reddit/Lemmy/Discord 미수집). 정량 해석 금지.");
  }

  function renderDonut(s) {
    var fig = $("#sentiment-donut");
    if (!fig) return;
    fig.innerHTML = "";
    var overall = s.overall || [];
    if (!overall.length) { placeholder(fig, "감성 분포 데이터 없음"); return; }

    var size = 220, stroke = 30, r = (size - stroke) / 2, cx = size / 2, cy = size / 2;
    var circ = 2 * Math.PI * r;
    var negTotal = (s.summary && s.summary.negative_total != null) ? s.summary.negative_total : null;

    var svg = svgNS("svg");
    svg.setAttribute("viewBox", "0 0 " + size + " " + size);
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    svg.setAttribute("role", "img");
    var alabel = "전체 감성 분포 도넛 차트: " + overall.map(function (o) { return o.label + " " + o.pct + "%"; }).join(", ") + (negTotal != null ? "; 부정 계열 합 " + negTotal + "%" : "");
    svg.setAttribute("aria-label", alabel);

    // 트랙
    var track = svgNS("circle");
    track.setAttribute("cx", cx); track.setAttribute("cy", cy); track.setAttribute("r", r);
    track.setAttribute("fill", "none");
    track.setAttribute("stroke", "var(--bg-2)");
    track.setAttribute("stroke-width", stroke);
    svg.appendChild(track);

    var offset = 0;
    overall.forEach(function (o) {
      var frac = (o.pct || 0) / 100;
      var seg = svgNS("circle");
      seg.setAttribute("cx", cx); seg.setAttribute("cy", cy); seg.setAttribute("r", r);
      seg.setAttribute("fill", "none");
      seg.setAttribute("stroke", SENT_COLOR[o.label] || "var(--fg-2)");
      seg.setAttribute("stroke-width", stroke);
      var len = circ * frac;
      seg.setAttribute("stroke-dasharray", len + " " + (circ - len));
      seg.setAttribute("stroke-dashoffset", -circ * offset);
      seg.setAttribute("transform", "rotate(-90 " + cx + " " + cy + ")");
      if (!REDUCED) {
        seg.style.transition = "stroke-dasharray 0.8s ease-out";
        seg.style.strokeDasharray = "0 " + circ;
        // 애니메이션 적용
        (function (s2, target) {
          requestAnimationFrame(function () {
            requestAnimationFrame(function () { s2.setAttribute("stroke-dasharray", target); });
          });
        })(seg, len + " " + (circ - len));
      }
      svg.appendChild(seg);
      offset += frac;
    });

    // 중앙 라벨
    var t1 = svgNS("text");
    t1.setAttribute("x", cx); t1.setAttribute("y", cy - 4);
    t1.setAttribute("text-anchor", "middle");
    t1.setAttribute("fill", "var(--sent-neg)");
    t1.setAttribute("font-size", "30");
    t1.setAttribute("font-weight", "700");
    t1.setAttribute("font-family", "var(--mono)");
    t1.textContent = (negTotal != null ? negTotal : "—") + "%";
    svg.appendChild(t1);
    var t2 = svgNS("text");
    t2.setAttribute("x", cx); t2.setAttribute("y", cy + 18);
    t2.setAttribute("text-anchor", "middle");
    t2.setAttribute("fill", "var(--fg-1)");
    t2.setAttribute("font-size", "12");
    t2.setAttribute("font-family", "var(--mono)");
    t2.textContent = "부정 계열";
    svg.appendChild(t2);

    fig.appendChild(svg);

    // 범례 (수치 텍스트 병기)
    var legend = el("div", "donut-legend");
    overall.forEach(function (o) {
      var row = el("div", "lg-row");
      var sw = el("span", "lg-sw"); sw.style.background = SENT_COLOR[o.label] || "var(--fg-2)"; row.appendChild(sw);
      row.appendChild(document.createTextNode((o.emoji ? o.emoji + " " : "") + o.label));
      var pct = el("span", "lg-pct"); pct.textContent = o.pct + "%"; row.appendChild(pct);
      legend.appendChild(row);
    });
    fig.appendChild(legend);

    var fc = el("figcaption");
    fc.style.cssText = "font-size:0.72rem;color:var(--fg-2);text-align:center;";
    var sum = s.summary || {};
    fc.textContent = "요약: 부정 " + (sum.negative_total != null ? sum.negative_total : "?") + "% · 중립 " + (sum.neutral != null ? sum.neutral : "?") + "% · 복합 " + (sum.mixed != null ? sum.mixed : "?") + "% · 긍정 " + (sum.positive_total != null ? sum.positive_total : "?") + "%";
    fig.appendChild(fc);
  }

  function renderGroups(s) {
    var wrap = $("#sentiment-groups");
    if (!wrap) return;
    wrap.innerHTML = "";
    var head = el("h3"); head.style.cssText = "font-size:0.84rem;color:var(--fg-1);margin:0 0 0.5rem;";
    head.textContent = "by_group — 집단별 감성 (부정 / 중립 / 긍정)";
    wrap.appendChild(head);

    var groups = s.by_group || [];
    if (!groups.length) { placeholder(wrap, "집단 데이터 없음"); return; }

    groups.forEach(function (g) {
      var box = el("div", "grp");
      var gh = el("div", "grp-head");
      gh.appendChild(el("span", "grp-name", g.group));
      box.appendChild(gh);

      var isNA = g.negative == null && g.positive == null && g.neutral == null;
      if (isNA) {
        var na = el("span", "grp-na", "N/A — 미수집");
        gh.appendChild(na);
        var note = el("p", "grp-note"); setText(note, g.note || ""); box.appendChild(note);
        wrap.appendChild(box);
        return;
      }

      var neg = g.negative || 0, neu = g.neutral || 0, pos = g.positive || 0;
      var total = neg + neu + pos || 1;
      var bar = el("div", "grp-bar");
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", g.group + " 감성: 부정 " + neg + ", 중립 " + neu + ", 긍정 " + pos);
      var segN = el("span", "grp-seg seg-neg"); segN.style.width = (neg / total * 100) + "%"; bar.appendChild(segN);
      var segU = el("span", "grp-seg seg-neu"); segU.style.width = (neu / total * 100) + "%"; bar.appendChild(segU);
      var segP = el("span", "grp-seg seg-pos"); segP.style.width = (pos / total * 100) + "%"; bar.appendChild(segP);
      box.appendChild(bar);

      var nums = el("div", "grp-nums");
      nums.appendChild(el("span", "n-neg", "부정 " + neg));
      nums.appendChild(el("span", "n-neu", "중립 " + neu));
      nums.appendChild(el("span", "n-pos", "긍정 " + pos));
      box.appendChild(nums);

      var note2 = el("p", "grp-note"); setText(note2, g.note || ""); box.appendChild(note2);
      wrap.appendChild(box);
    });
  }

  function renderDomesticGlobal(s) {
    var wrap = $("#domestic-global");
    if (!wrap) return;
    wrap.innerHTML = "";
    var rows = s.domestic_vs_global || [];
    if (!rows.length) { placeholder(wrap, "국내외 대비 데이터 없음"); return; }

    var gh = el("div", "dvg-col-head global"); gh.textContent = "GLOBAL ▸ 검열 · 연구자 권리 · 과도규제 · 표현 자유"; wrap.appendChild(gh);
    var dh = el("div", "dvg-col-head domestic"); dh.textContent = "DOMESTIC ▸ 소버린 AI · 반도체(HBM) 수혜"; wrap.appendChild(dh);

    rows.forEach(function (r) {
      var axis = el("div", "dvg-axis"); axis.textContent = "// " + r.axis; wrap.appendChild(axis);
      var gc = el("div", "dvg-cell global"); setText(gc, r.global); wrap.appendChild(gc);
      var dc = el("div", "dvg-cell domestic"); setText(dc, r.domestic); wrap.appendChild(dc);
    });
  }

  function renderTrend(s) {
    var wrap = $("#sentiment-trend");
    if (!wrap) return;
    wrap.innerHTML = "";
    var trend = s.trend || [];
    if (!trend.length) { placeholder(wrap, "트렌드 데이터 없음"); return; }
    trend.forEach(function (t, i) {
      var li = el("li", "trend-step");
      li.appendChild(el("span", "trend-idx", String(i + 1)));
      var body = el("div");
      body.appendChild(el("p", "trend-phase", t.phase));
      body.appendChild(el("p", "trend-desc", t.desc));
      li.appendChild(body);
      wrap.appendChild(li);
    });
  }

  /* ============================================================
     5. NARRATIVES
     ============================================================ */
  function renderNarratives() {
    var n = E.narratives || {};
    var grid = $("#narratives-grid");
    if (!grid) return;
    var narrs = n.narratives || [];
    if (!narrs.length) { placeholder(grid, "내러티브 데이터 없음"); return; }
    grid.innerHTML = "";
    narrs.forEach(function (nr) {
      var card = el("div", "card narr-card reveal" + (nr.is_primary ? "" : " secondary"));
      var head = el("div", "narr-head");
      head.appendChild(el("span", "narr-rank", "#" + nr.rank));
      head.appendChild(el("h3", "narr-title", nr.title));
      card.appendChild(head);
      if (!nr.is_primary) {
        card.appendChild(el("span", "secondary-tag", "◇ 보조 서사"));
      }
      card.appendChild(el("p", "narr-desc", nr.desc));
      card.appendChild(el("p", "narr-scope", nr.scope || ""));
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  /* ============================================================
     6. QUOTES — 채널 탭
     ============================================================ */
  var CHAN_LABEL = { all: "all", HN: "Hacker News", social: "X (소셜)", korean: "국내" };

  function renderQuotes() {
    var q = E.quotes || {};
    var tabsEl = $("#quote-tabs");
    var wallEl = $("#quote-wall");
    var quotes = q.quotes || [];
    if (!wallEl) return;
    if (!quotes.length) { placeholder(wallEl, "인용 데이터 없음"); return; }

    var channels = ["all"];
    quotes.forEach(function (qt) { if (channels.indexOf(qt.channel) < 0) channels.push(qt.channel); });

    if (tabsEl) {
      tabsEl.innerHTML = "";
      channels.forEach(function (c) {
        var cnt = c === "all" ? quotes.length : quotes.filter(function (x) { return x.channel === c; }).length;
        var btn = el("button", "filter-btn");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-pressed", c === "all" ? "true" : "false");
        btn.dataset.chan = c;
        setText(btn, (CHAN_LABEL[c] || c) + " (" + cnt + ")");
        btn.addEventListener("click", function () { applyQuoteFilter(c); });
        tabsEl.appendChild(btn);
      });
    }

    wallEl.innerHTML = "";
    quotes.forEach(function (qt) {
      var card = el("div", "card quote-card");
      card.dataset.chan = qt.channel;
      card.appendChild(el("span", "q-chan", qt.channel_label || qt.channel));
      card.appendChild(el("p", "q-text", qt.text));
      if (qt.text_ko) card.appendChild(el("p", "q-text-ko", "→ " + qt.text_ko));
      if (qt.context) card.appendChild(el("p", "q-context", qt.context));
      var foot = el("div", "q-foot");
      foot.appendChild(el("span", "q-author", qt.author || ""));
      var sd = el("span", "sent-dot s-" + (qt.sentiment || "neutral"));
      sd.appendChild(document.createTextNode(qt.sentiment || "neutral"));
      foot.appendChild(sd);
      card.appendChild(foot);
      wallEl.appendChild(card);
    });
  }

  function applyQuoteFilter(chan) {
    var btns = document.querySelectorAll("#quote-tabs .filter-btn");
    btns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.chan === chan ? "true" : "false"); });
    var cards = document.querySelectorAll("#quote-wall .quote-card");
    cards.forEach(function (c) {
      c.classList.toggle("hidden", !(chan === "all" || c.dataset.chan === chan));
    });
  }

  /* ============================================================
     7. FACTCHECK — 등급 바(SVG 불필요, flex 바) + 경고
     ============================================================ */
  function renderFactcheck() {
    var fc = E.factcheck || {};
    var lead = $("#factcheck-lead");
    setText(lead, "WebSearch 비활성 환경에서 7개 수집 파일 간 교차로만 등급 부여. 허위(false) 0건 — 미확인 항목을 정직하게 분리·표기한 투명성의 증거.");

    var sumEl = $("#grade-summary");
    var grades = fc.grades || [];
    if (sumEl) {
      sumEl.innerHTML = "";
      if (!grades.length) { placeholder(sumEl, "등급 데이터 없음"); }
      else {
        var total = grades.reduce(function (a, g) { return a + (g.count || 0); }, 0) || 1;

        // 누적 바
        var bar = el("div", "grade-bar");
        bar.setAttribute("role", "img");
        bar.setAttribute("aria-label", "신뢰도 등급 분포: " + grades.map(function (g) { return g.label + " " + g.count + "건"; }).join(", ") + " (총 " + total + "건)");
        grades.forEach(function (g) {
          if (!g.count) return;
          var seg = el("span", "grade-seg");
          seg.style.background = GRADE_DOT_COLOR[g.grade] || "var(--fg-2)";
          seg.style.width = (g.count / total * 100) + "%";
          seg.title = g.label + ": " + g.count + "건";
          bar.appendChild(seg);
        });
        sumEl.appendChild(bar);

        // 등급별 행
        var rows = el("div", "grade-rows");
        grades.forEach(function (g) {
          var row = el("div", "grade-row");
          row.style.setProperty("--dot", GRADE_DOT_COLOR[g.grade] || "var(--fg-2)");
          row.appendChild(el("span", "gr-count", String(g.count)));
          var lab = el("span", "gr-label"); lab.textContent = (g.emoji ? g.emoji + " " : "") + g.label; row.appendChild(lab);
          row.appendChild(el("span", "gr-mean", g.meaning || ""));
          rows.appendChild(row);
        });
        sumEl.appendChild(rows);

        var cap = el("figcaption");
        cap.style.cssText = "font-size:0.74rem;color:var(--fg-2);";
        cap.textContent = "교차검증 총 " + total + "건 — 🟢" + cnt(grades, "high") + " · 🟡" + cnt(grades, "medium") + " · 🟠" + cnt(grades, "low") + " · 🔴" + cnt(grades, "false") + " · ⚠️" + cnt(grades, "caution");
        sumEl.appendChild(cap);
      }
    }

    var warnEl = $("#warnings");
    var warnings = fc.warnings || [];
    if (warnEl) {
      warnEl.innerHTML = "";
      if (!warnings.length) { placeholder(warnEl, "주의 항목 없음"); }
      else {
        warnings.forEach(function (w) {
          var card = el("div", "card warn-card reveal");
          var head = el("div", "warn-head");
          head.appendChild(el("span", "warn-id", w.id));
          head.appendChild(el("h4", "warn-title", w.title));
          head.appendChild(gradeDot(w.grade));
          card.appendChild(head);
          card.appendChild(el("p", "warn-note", w.note || ""));
          warnEl.appendChild(card);
        });
        observeReveals(warnEl);
      }
    }
  }
  function cnt(grades, g) { var f = grades.filter(function (x) { return x.grade === g; })[0]; return f ? f.count : 0; }

  /* ============================================================
     8. SOURCES — 신뢰도 필터
     ============================================================ */
  function renderSources() {
    var src = E.sources || {};
    var filtersEl = $("#source-filters");
    var listEl = $("#source-list");
    var cats = src.categories || [];
    if (!listEl) return;
    if (!cats.length) { placeholder(listEl, "출처 데이터 없음"); return; }

    // 전 항목의 등급 수집
    var allItems = [];
    cats.forEach(function (c) { (c.items || []).forEach(function (it) { allItems.push(it); }); });
    var grades = ["all"];
    ["high", "medium", "low", "caution", "unverified", "false"].forEach(function (g) {
      if (allItems.some(function (it) { return it.confidence === g; })) grades.push(g);
    });

    if (filtersEl) {
      filtersEl.innerHTML = "";
      grades.forEach(function (g) {
        var c = g === "all" ? allItems.length : allItems.filter(function (it) { return it.confidence === g; }).length;
        var btn = el("button", "filter-btn" + (g !== "all" ? " " + GRADE_CLASS[g] : ""));
        btn.type = "button";
        btn.setAttribute("aria-pressed", g === "all" ? "true" : "false");
        btn.dataset.grade = g;
        if (g === "all") { setText(btn, "all (" + c + ")"); }
        else {
          var dot = el("span", "fdot"); dot.textContent = "●"; dot.style.color = GRADE_DOT_COLOR[g];
          btn.appendChild(dot);
          btn.appendChild(document.createTextNode(" " + (GRADE_LABEL[g] || g) + " (" + c + ")"));
        }
        btn.addEventListener("click", function () { applySourceFilter(g); });
        filtersEl.appendChild(btn);
      });
    }

    listEl.innerHTML = "";
    cats.forEach(function (c) {
      var block = el("div", "src-cat");
      var name = el("h3", "src-cat-name");
      name.appendChild(document.createTextNode(c.category));
      var cc = el("span", "src-cat-count"); cc.textContent = "(" + (c.items || []).length + ")"; name.appendChild(cc);
      block.appendChild(name);

      var items = el("div", "src-items");
      (c.items || []).forEach(function (it) {
        var card = el("div", "src-item");
        card.dataset.grade = it.confidence || "unverified";
        card.style.setProperty("--dot", GRADE_DOT_COLOR[it.confidence] || "var(--fg-2)");

        var top = el("div", "src-top");
        top.appendChild(el("span", "src-title", it.title));
        if (it.url) {
          var a = el("a", "src-link");
          a.href = it.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = shortUrl(it.url);
          a.title = it.url;
          top.appendChild(a);
        } else {
          top.appendChild(el("span", "src-link no-url", "URL 미기재"));
        }
        card.appendChild(top);

        var meta = el("div", "src-meta");
        meta.appendChild(gradeDot(it.confidence));
        if (it.date) meta.appendChild(el("span", null, "📅 " + it.date));
        card.appendChild(meta);

        if (it.note) card.appendChild(el("p", "src-note", "⤷ " + it.note));
        items.appendChild(card);
      });
      block.appendChild(items);
      listEl.appendChild(block);
    });
  }

  function shortUrl(u) {
    try {
      var s = String(u).replace(/^https?:\/\//, "");
      if (s.length > 52) return s.slice(0, 52) + "…";
      return s;
    } catch (e) { return u; }
  }

  function applySourceFilter(grade) {
    var btns = document.querySelectorAll("#source-filters .filter-btn");
    btns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.grade === grade ? "true" : "false"); });
    var items = document.querySelectorAll("#source-list .src-item");
    items.forEach(function (it) {
      it.classList.toggle("hidden", !(grade === "all" || it.dataset.grade === grade));
    });
    // 빈 카테고리 숨김
    document.querySelectorAll("#source-list .src-cat").forEach(function (block) {
      var visible = block.querySelectorAll(".src-item:not(.hidden)").length;
      block.style.display = visible ? "" : "none";
    });
  }

  /* ============================================================
     공통 — 스크롤 진입 reveal + nav 하이라이트
     ============================================================ */
  var io = null;
  function observeReveals(root) {
    if (REDUCED) {
      (root || document).querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      (root || document).querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    }
    (root || document).querySelectorAll(".reveal:not(.in)").forEach(function (n) { io.observe(n); });
  }

  function setupNavHighlight() {
    var sections = ["hero", "facts", "timeline", "sentiment", "narratives", "quotes", "factcheck", "sources"];
    var navLinks = {};
    document.querySelectorAll(".site-nav nav a").forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      navLinks[id] = a;
    });
    if (!("IntersectionObserver" in window)) return;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          // factcheck nav 라벨은 verify
          Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.remove("active"); });
          if (navLinks[id]) navLinks[id].classList.add("active");
        }
      });
    }, { threshold: 0.4, rootMargin: "-20% 0px -50% 0px" });
    sections.forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ============================================================
     init
     ============================================================ */
  function init() {
    if (!window.EXHIBITS) {
      document.querySelectorAll(".section [id]").forEach(function (n) {});
      var main = document.querySelector("main");
      if (main) {
        var warn = el("div", "placeholder");
        warn.textContent = "데이터(data.js)를 불러오지 못했습니다.";
        main.prepend(warn);
      }
      return;
    }
    try { renderHero(); } catch (e) { console.error("hero", e); }
    try { renderFacts(); } catch (e) { console.error("facts", e); }
    try { renderTimeline(); } catch (e) { console.error("timeline", e); }
    try { renderSentiment(); } catch (e) { console.error("sentiment", e); }
    try { renderNarratives(); } catch (e) { console.error("narratives", e); }
    try { renderQuotes(); } catch (e) { console.error("quotes", e); }
    try { renderFactcheck(); } catch (e) { console.error("factcheck", e); }
    try { renderSources(); } catch (e) { console.error("sources", e); }
    try { setupNavHighlight(); } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
