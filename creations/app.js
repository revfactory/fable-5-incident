/* =====================================================================
   Built With Fable — app.js
   window.CREATIONS(= creations.json 그대로)를 갤러리월로 렌더.
   vanilla JS, 외부 의존 0. 모든 표시값은 데이터에서 그대로 사용.
   ===================================================================== */
(function () {
  'use strict';

  var DATA = window.CREATIONS || {};
  var PIECES = DATA.pieces || [];
  var FORMS = DATA.forms || [];
  var HERO = DATA.hero || {};
  var META = DATA._meta || {};

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s);
  }

  /* form 메타: 글리프 + 라벨 (데이터의 forms 라벨을 우선 사용) */
  var FORM_GLYPH = {
    code: '</>',
    oneshot: '⚡',   // ⚡
    agent: '$_',
    genart: '✦',    // ✦
    port: '⇄',      // ⇄
    meta: '※',      // ※
    video: '▶'
  };
  var FORM_COLORVAR = {
    code: 'var(--form-code)',
    oneshot: 'var(--form-oneshot)',
    agent: 'var(--form-agent)',
    genart: 'var(--form-genart)',
    port: 'var(--form-port)',
    meta: 'var(--form-meta)'
  };

  function formLabel(form) {
    for (var i = 0; i < FORMS.length; i++) {
      if (FORMS[i].form === form) return FORMS[i].label;
    }
    return form;
  }

  /* 작동상태 뱃지 정의 (정직 표기) */
  var STATUS = {
    live:          { cls: 'status-live',    label: 'LIVE' },
    down:          { cls: 'status-down',    label: '데모 다운' },
    archived_only: { cls: 'status-archive', label: '아카이브' },
    unknown:       { cls: 'status-unknown', label: '미확인' }
  };

  /* =================================================================
     HERO — boot log typing + title + stats
     ================================================================= */
  function renderHero() {
    var title = $('#hero-title');
    // title: "BUILT WITH FABLE" — 마지막 단어 강조
    var t = HERO.title || '';
    var parts = t.split(' ');
    if (parts.length > 1) {
      var last = parts.pop();
      title.appendChild(document.createTextNode(parts.join(' ') + ' '));
      var span = el('span', 'accent', last);
      title.appendChild(span);
    } else {
      title.textContent = t;
    }

    $('#hero-sub').textContent = HERO.subtitle || '';

    // stats
    var ul = $('#hero-stats');
    (HERO.stats || []).forEach(function (s) {
      var li = el('li');
      li.appendChild(el('span', 'stat-value', s.value));
      li.appendChild(el('span', 'stat-label', s.label));
      if (s.source) li.appendChild(el('span', 'stat-source', s.source));
      ul.appendChild(li);
    });

    // boot log
    var pre = $('#boot-log');
    var lines = HERO.boot_log || [];
    if (prefersReduced) {
      pre.textContent = lines.join('\n');
      return;
    }
    typeBootLog(pre, lines);
  }

  function typeBootLog(pre, lines) {
    var li = 0, ci = 0;
    var cursor = el('span', 'bl-cursor');
    var lineNodes = [];

    function ensureLine(i) {
      if (!lineNodes[i]) {
        var span = el('span', 'bl-line');
        lineNodes[i] = span;
        pre.insertBefore(span, cursor);
      }
      return lineNodes[i];
    }
    pre.appendChild(cursor);

    function step() {
      if (li >= lines.length) { return; }
      var full = lines[li];
      var node = ensureLine(li);
      if (ci <= full.length) {
        node.textContent = full.slice(0, ci) + (ci < full.length ? '' : '\n');
        ci++;
        setTimeout(step, 9 + Math.random() * 14);
      } else {
        node.textContent = full + '\n';
        li++; ci = 0;
        setTimeout(step, 130);
      }
    }
    setTimeout(step, 220);
  }

  /* =================================================================
     FORM FILTERS — chips with count + aria-pressed
     ================================================================= */
  var activeForm = 'all';

  function renderFilters() {
    var wrap = $('#form-filters');

    // "전체" chip
    wrap.appendChild(makeChip('all', '전체', PIECES.length, 'var(--accent)'));

    FORMS.forEach(function (f) {
      // 0건 form (video) 칩 숨김
      if (!f.count || f.count <= 0) return;
      var color = FORM_COLORVAR[f.form] || 'var(--fg-2)';
      wrap.appendChild(makeChip(f.form, f.label, f.count, color, f.desc));
    });

    updateFilterStatus();
  }

  function makeChip(form, label, count, color, desc) {
    var btn = el('button', 'form-chip');
    btn.type = 'button';
    btn.setAttribute('data-form', form);
    btn.setAttribute('aria-pressed', form === activeForm ? 'true' : 'false');
    btn.style.setProperty('--chip-color', color);
    if (desc) btn.title = desc;

    var dot = el('span', 'chip-dot');
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);
    btn.appendChild(el('span', 'chip-label', label));
    var cnt = el('span', 'chip-count', String(count));
    cnt.setAttribute('aria-label', count + '건');
    btn.appendChild(cnt);

    btn.addEventListener('click', function () { setForm(form); });
    return btn;
  }

  function setForm(form) {
    activeForm = form;
    var chips = document.querySelectorAll('.form-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = chips[i].getAttribute('data-form') === form;
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    applyFilter();
    updateFilterStatus();
  }

  function applyFilter() {
    var cards = document.querySelectorAll('.card');
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var match = activeForm === 'all' || cards[i].getAttribute('data-form') === activeForm;
      cards[i].style.display = match ? '' : 'none';
      if (match) shown++;
    }
    $('#wall-empty').hidden = shown > 0;
  }

  function updateFilterStatus() {
    var status = $('#filter-status');
    if (activeForm === 'all') {
      status.textContent = '전체 ' + PIECES.length + '개 작품을 표시 중.';
    } else {
      var c = PIECES.filter(function (p) { return p.form === activeForm; }).length;
      status.textContent = formLabel(activeForm) + ' — ' + c + '개 작품을 표시 중.';
    }
  }

  /* =================================================================
     THE WALL — cards
     ================================================================= */
  function renderWall() {
    var wall = $('#wall');
    PIECES.forEach(function (p) {
      wall.appendChild(buildCard(p));
    });
    observeCards();
  }

  function buildCard(p) {
    var card = el('article', 'card');
    card.setAttribute('data-form', p.form);
    card.setAttribute('data-id', p.id);

    /* ---- top: form tag + status badge ---- */
    var top = el('div', 'card-top');
    var ftag = el('span', 'form-tag');
    var glyph = el('span', 'form-glyph', FORM_GLYPH[p.form] || '');
    glyph.setAttribute('aria-hidden', 'true');
    ftag.appendChild(glyph);
    ftag.appendChild(el('span', null, formLabel(p.form)));
    top.appendChild(ftag);
    top.appendChild(buildStatusBadge(p));
    card.appendChild(top);

    /* ---- screenshot (if any) ---- */
    if (p.screenshot) {
      var img = el('img', 'card-shot');
      img.src = p.screenshot;
      img.alt = p.title + ' 스크린샷';
      img.loading = 'lazy';
      card.appendChild(img);
    }

    /* ---- title ---- */
    card.appendChild(el('h3', 'card-title', p.title));

    /* ---- creator ---- */
    var cr = el('p', 'card-creator');
    if (p.creator) {
      var mark = el('span', 'cr-mark', '◇'); // ◇
      mark.setAttribute('aria-hidden', 'true');
      cr.appendChild(mark);
      cr.appendChild(el('span', null, p.creator));
    } else {
      cr.className = 'card-creator unknown-creator';
      cr.textContent = '제작자 미상';
    }
    card.appendChild(cr);

    /* ---- tool_context (강조: 무엇으로 어떻게) ---- */
    if (p.tool_context) {
      var tc = el('div', 'tool-context');
      tc.appendChild(el('span', 'tc-label', '무엇으로 / 어떻게'));
      tc.appendChild(document.createTextNode(p.tool_context));
      card.appendChild(tc);
    }

    /* ---- body: ko (primary) + en (subtle) ---- */
    // body_ko가 있으면 한국어 본문; en도 작게 병기. body_ko=null이면 body가 곧 한국어(lang 기준).
    if (p.body_ko) {
      card.appendChild(el('p', 'card-body ko', p.body_ko));
      if (p.body) card.appendChild(el('p', 'card-body en', p.body));
    } else if (p.body) {
      card.appendChild(el('p', 'card-body ko', p.body));
    }

    /* ---- links (priority: live_url[if live] > repo_url > archive_url) ---- */
    card.appendChild(buildLinks(p));

    /* ---- repo note for down-with-repo ---- */
    if (p.live_status === 'down' && p.repo_url) {
      var rn = el('p', 'repo-note');
      rn.appendChild(document.createTextNode('데모는 다운이지만 '));
      rn.appendChild(el('strong', null, 'repo는 라이브'));
      rn.appendChild(document.createTextNode(' — 코드로 검증 가능.'));
      card.appendChild(rn);
    }

    /* ---- meta row ---- */
    card.appendChild(buildMeta(p));

    /* ---- evidence fallback when no usable links at all ---- */
    if (!hasAnyLink(p) && p.evidence) {
      var ev = el('p', 'evidence-note');
      ev.appendChild(el('span', 'ev-k', '근거: '));
      ev.appendChild(document.createTextNode(p.evidence));
      card.appendChild(ev);
    }

    return card;
  }

  function buildStatusBadge(p) {
    var def = STATUS[p.live_status] || STATUS.unknown;
    var b = el('span', 'status-badge ' + def.cls);
    b.setAttribute('title', '작동 상태: ' + p.live_status);
    var dot = el('span', 'st-dot');
    dot.setAttribute('aria-hidden', 'true');
    b.appendChild(dot);
    b.appendChild(el('span', null, def.label));
    return b;
  }

  function hasAnyLink(p) {
    return !!(p.live_url || p.repo_url || p.archive_url);
  }

  /* 링크 빌드: down이어도 repo_url 살아있으면 1차 링크(빈 링크 방지) */
  function buildLinks(p) {
    var box = el('div', 'card-links');
    var live = p.live_url;
    var repo = p.repo_url;
    var arch = p.archive_url;
    var status = p.live_status;
    var isTwitter = function (u) { return /(^|\/\/)([^\/]*\.)?(twitter\.com|x\.com)\//.test(u || ''); };

    // 1) live_url: live 상태일 때만 1차(cyan). down/unknown이면 비활성/보조.
    if (live && status === 'live') {
      box.appendChild(linkBtn(live, '▸', '라이브 보기', 'lnk lnk-primary'));
    }

    // repo: live면 repo는 보조 / down·unknown이면 repo가 1차
    if (repo) {
      var repoPrimary = (status === 'down' || status === 'unknown') && live !== repo;
      box.appendChild(linkBtn(repo, '⎇', 'GitHub repo',
        repoPrimary ? 'lnk lnk-primary' : 'lnk lnk-repo'));
    }

    // archive: down/archived_only에서 강조
    if (arch) {
      var archEmph = (status === 'down' || status === 'archived_only');
      box.appendChild(linkBtn(arch, '⧉', 'Wayback 아카이브',
        archEmph ? 'lnk lnk-archive' : 'lnk'));
    }

    // live_url이 있으나 down/unknown이고 repo도 archive도 1차가 못 된 경우:
    //  - twitter류 unknown은 "원본(미검증)" 보조 링크로 노출
    //  - 그 외 down 데모는 비활성 표기(정직)
    if (live && status !== 'live') {
      if (isTwitter(live) || (!repo && !arch)) {
        // 그래도 빈 링크 방지 위해 원본을 보조로
        box.appendChild(linkBtn(live, '⧉', isTwitter(live) ? '원본 (미검증)' : '원본 링크', 'lnk'));
      } else if (status === 'down') {
        // 데모 비활성 표시
        var dead = el('span', 'lnk disabled');
        dead.setAttribute('aria-disabled', 'true');
        dead.title = '데모 다운 (' + live + ')';
        dead.appendChild(el('span', 'lnk-ic', '▸'));
        dead.appendChild(el('span', null, '데모 다운'));
        box.appendChild(dead);
      }
    }

    return box;
  }

  function linkBtn(href, ic, label, cls) {
    var a = el('a', cls);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    var icon = el('span', 'lnk-ic', ic);
    icon.setAttribute('aria-hidden', 'true');
    a.appendChild(icon);
    a.appendChild(el('span', null, label));
    return a;
  }

  function buildMeta(p) {
    var meta = el('div', 'card-meta');

    if (p.metric) {
      var m = el('span', 'meta-pill metric');
      m.appendChild(document.createTextNode(p.metric));
      meta.appendChild(m);
    }
    if (p.cost) {
      var c = el('span', 'meta-pill cost');
      c.appendChild(el('span', 'mp-k', '비용 '));
      c.appendChild(document.createTextNode(p.cost));
      meta.appendChild(c);
    }
    if (p.source) {
      var s = el('span', 'meta-pill');
      s.appendChild(el('span', 'mp-k', 'src '));
      s.appendChild(document.createTextNode(p.source));
      meta.appendChild(s);
    }
    // verify_status dot
    var vcls = p.verify_status === 'high' ? 'verify-high'
      : p.verify_status === 'medium' ? 'verify-medium' : 'verify-medium';
    var v = el('span', 'verify-dot ' + vcls);
    v.title = '검증 신뢰도: ' + (p.verify_status || 'unknown');
    var vd = el('span', 'vd');
    vd.setAttribute('aria-hidden', 'true');
    v.appendChild(vd);
    v.appendChild(el('span', null, 'verify:' + (p.verify_status || '?')));
    meta.appendChild(v);

    return meta;
  }

  /* scroll-in reveal */
  function observeCards() {
    var cards = document.querySelectorAll('.card');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      for (var i = 0; i < cards.length; i++) cards[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    for (var j = 0; j < cards.length; j++) io.observe(cards[j]);
  }

  /* =================================================================
     METHOD — collection notes (정직성)
     ================================================================= */
  function renderMethod() {
    var win = $('#method-window');
    if (META.collection_window) {
      win.appendChild(document.createTextNode('수집 창: '));
      win.appendChild(makeCode(META.collection_window));
      if (META.verified_at) {
        win.appendChild(document.createTextNode(' · 검증일 '));
        win.appendChild(makeCode(META.verified_at));
      }
    }

    var tbody = $('#access-tbody');
    var ACC = {
      ok: { cls: 'acc-ok', label: 'ok' },
      partial: { cls: 'acc-partial', label: 'partial' },
      blocked: { cls: 'acc-blocked', label: 'blocked' }
    };
    (META.source_access || []).forEach(function (row) {
      var tr = el('tr');
      tr.appendChild(el('td', null, row.source));

      var stTd = el('td');
      var def = ACC[row.status] || { cls: 'acc-partial', label: row.status };
      var st = el('span', 'acc-status ' + def.cls);
      var dot = el('span', 'acc-dot');
      dot.setAttribute('aria-hidden', 'true');
      st.appendChild(dot);
      st.appendChild(el('span', null, def.label));
      stTd.appendChild(st);
      tr.appendChild(stTd);

      tr.appendChild(el('td', 'access-note', row.note));
      tbody.appendChild(tr);
    });

    $('#extracted-note').textContent = META.extracted_note || '';
    $('#fabrication-policy').textContent = META.fabrication_policy || '';
  }

  function makeCode(txt) {
    var c = el('code', null, txt);
    return c;
  }

  /* =================================================================
     FOOTER
     ================================================================= */
  function renderFooter() {
    var live = PIECES.filter(function (p) { return p.live_status === 'live'; }).length;
    var down = PIECES.filter(function (p) { return p.live_status === 'down'; }).length;
    var unknown = PIECES.filter(function (p) { return p.live_status === 'unknown'; }).length;
    var archived = PIECES.filter(function (p) { return p.live_status === 'archived_only'; }).length;
    var parts = [
      'Built With Fable',
      PIECES.length + ' creations',
      'live ' + live + ' / down ' + down + (archived ? ' / archived ' + archived : '') + ' / unknown ' + unknown,
      'verified @ ' + (META.verified_at || '')
    ];
    $('#footer-meta').textContent = parts.join('  ·  ');
  }

  /* =================================================================
     INIT
     ================================================================= */
  function init() {
    renderHero();
    renderFilters();
    renderWall();
    renderMethod();
    renderFooter();
    applyFilter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
