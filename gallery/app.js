/* =========================================================================
   REACTIONS TO A SHUTDOWN — app.js
   data.js의 window.GALLERY를 읽어 갤러리월을 렌더한다.
   외부 의존 0. file://에서 바로 동작.
   ========================================================================= */
(function () {
  'use strict';

  var DATA = window.GALLERY;
  if (!DATA) {
    console.error('[gallery] window.GALLERY not found. data.js 로드 실패.');
    return;
  }

  var PREFERS_REDUCED = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- DOM helpers ---- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') { node.textContent = attrs[k]; }
        else if (k === 'html') { node.innerHTML = attrs[k]; }
        else if (k === 'class') { node.className = attrs[k]; }
        else if (k.indexOf('data-') === 0 || k === 'role' || k.indexOf('aria-') === 0) {
          node.setAttribute(k, attrs[k]);
        } else { node[k] = attrs[k]; }
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  /* form 라벨/순서 — gallery.json forms[] 순서를 그대로 신뢰 */
  var FORMS = DATA.forms || [];
  var PIECES = DATA.pieces || [];

  /* =====================================================================
     1. HERO / BOOT SEQUENCE
     ===================================================================== */
  function renderHero() {
    var hero = DATA.hero || {};
    $('#hero-title').textContent = hero.title || '';
    $('#hero-sub').textContent = hero.subtitle || '';
    $('#hero-bridge').textContent =
      '> ' + PIECES.length + '개의 반응을 메모리에 적재했습니다. 단 한 줄도 지어내지 않았습니다.';

    // stats
    var statsUl = $('#hero-stats');
    statsUl.innerHTML = '';
    (hero.stats || []).forEach(function (s) {
      var isAnchor = String(s.value) === '0'; // 날조 0 앵커 강조
      var li = el('li', { 'class': isAnchor ? 'stat-anchor' : '' }, [
        el('span', { 'class': 'stat-value', text: String(s.value) }),
        el('span', { 'class': 'stat-label', text: s.label || '' }),
        el('span', { 'class': 'stat-source', text: s.source || '' })
      ]);
      statsUl.appendChild(li);
    });

    // boot log — 타이핑 (reduced-motion이면 즉시 출력)
    var log = $('#boot-log');
    var lines = hero.boot_log || [];
    log.innerHTML = '';

    function styledLine(textLine) {
      var span = el('span', { 'class': 'boot-line' });
      // 'fabrication: 0' / '[OK]' 강조
      if (/\[OK\]/i.test(textLine)) {
        span.innerHTML = escapeHtml(textLine).replace(/\[OK\]/i, '<span class="boot-ok">[OK]</span>');
      } else if (/fabrication:\s*0/i.test(textLine)) {
        span.innerHTML = escapeHtml(textLine).replace(/(fabrication:\s*0)/i, '<span class="boot-zero">$1</span>');
      } else {
        span.textContent = textLine;
      }
      return span;
    }

    if (PREFERS_REDUCED) {
      lines.forEach(function (l) { log.appendChild(styledLine(l + '\n')); });
      return;
    }

    var caret = el('span', { 'class': 'boot-caret', text: '▌' });
    var li = 0;
    function typeLine() {
      if (li >= lines.length) {
        log.appendChild(caret);
        return;
      }
      var line = lines[li];
      var i = 0;
      var lineSpan = el('span', { 'class': 'boot-line' });
      log.appendChild(lineSpan);
      log.appendChild(caret);
      function typeChar() {
        if (i <= line.length) {
          // 마지막에 스타일 적용된 전체 라인으로 교체
          lineSpan.textContent = line.slice(0, i);
          i++;
          setTimeout(typeChar, 12);
        } else {
          lineSpan.replaceWith(styledLine(line + '\n'));
          li++;
          setTimeout(typeLine, 130);
        }
      }
      typeChar();
    }
    typeLine();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* =====================================================================
     2. FILTER STATE  (form AND channel)
     ===================================================================== */
  var state = { form: 'all', channel: 'all' };

  function pieceMatches(p) {
    if (state.form !== 'all' && p.form !== state.form) return false;
    if (state.channel !== 'all' && p.channel !== state.channel) return false;
    return true;
  }

  /* ---- channel 메타 (라벨/순서) ---- */
  function channelCounts() {
    var counts = {};
    PIECES.forEach(function (p) { counts[p.channel] = (counts[p.channel] || 0) + 1; });
    return counts;
  }
  var CHAN_ORDER = ['HN', 'social', 'korean'];
  var CHAN_LABEL = { HN: 'Hacker News', social: 'X (social)', korean: '국내 (korean)' };

  /* =====================================================================
     3. FORM FILTER CHIPS
     ===================================================================== */
  function renderFormFilters() {
    var wrap = $('#form-filters');
    wrap.innerHTML = '';

    // ALL chip
    wrap.appendChild(makeFormChip('all', '전체', PIECES.length));

    FORMS.forEach(function (f) {
      // count 0인 form은 비활성/숨김 (현재는 전부 >0)
      if (!f.count || f.count <= 0) {
        var dead = makeFormChip(f.form, f.label, 0);
        dead.disabled = true;
        dead.setAttribute('aria-disabled', 'true');
        wrap.appendChild(dead);
        return;
      }
      wrap.appendChild(makeFormChip(f.form, f.label, f.count));
    });
  }

  function makeFormChip(formVal, label, count) {
    var pressed = state.form === formVal;
    var chip = el('button', {
      'class': 'chip chip-form',
      'type': 'button',
      'data-form': formVal,
      'aria-pressed': pressed ? 'true' : 'false'
    }, [
      el('span', { text: label }),
      el('span', { 'class': 'chip-count', text: String(count) })
    ]);
    chip.addEventListener('click', function () {
      state.form = (state.form === formVal && formVal !== 'all') ? 'all' : formVal;
      syncChips();
      applyFilter();
    });
    return chip;
  }

  /* =====================================================================
     4. CHANNEL LENS CHIPS
     ===================================================================== */
  function renderChannelFilters() {
    var wrap = $('#channel-filters');
    wrap.innerHTML = '';
    var counts = channelCounts();

    wrap.appendChild(makeChannelChip('all', '전체 채널', PIECES.length, false));

    CHAN_ORDER.forEach(function (ch) {
      var c = counts[ch] || 0;
      if (c <= 0) return;
      var unverified = (ch === 'social'); // X 인게이지먼트 미확인 표시
      wrap.appendChild(makeChannelChip(ch, CHAN_LABEL[ch], c, unverified));
    });
  }

  function makeChannelChip(chanVal, label, count, unverified) {
    var pressed = state.channel === chanVal;
    var kids = [];
    if (chanVal !== 'all') {
      kids.push(el('span', { 'class': 'chan-dot', 'aria-hidden': 'true' }));
    }
    kids.push(el('span', { text: label + (unverified ? ' ❓' : '') }));
    kids.push(el('span', { 'class': 'chip-count', text: String(count) }));

    var chip = el('button', {
      'class': 'chip chip-channel',
      'type': 'button',
      'data-channel': chanVal,
      'aria-pressed': pressed ? 'true' : 'false'
    }, kids);
    if (unverified) chip.title = 'X 발언은 매체 임베드 교차확인분 — 개별 인게이지먼트(좋아요/RT) 수치는 미확인';
    chip.addEventListener('click', function () {
      state.channel = (state.channel === chanVal && chanVal !== 'all') ? 'all' : chanVal;
      syncChips();
      applyFilter();
    });
    return chip;
  }

  function syncChips() {
    document.querySelectorAll('.chip-form').forEach(function (c) {
      c.setAttribute('aria-pressed', c.getAttribute('data-form') === state.form ? 'true' : 'false');
    });
    document.querySelectorAll('.chip-channel').forEach(function (c) {
      c.setAttribute('aria-pressed', c.getAttribute('data-channel') === state.channel ? 'true' : 'false');
    });
  }

  /* =====================================================================
     5. GALLERY WALL — 카드 렌더
     ===================================================================== */
  var SENT_LABEL = { positive: '긍정', neutral: '중립', negative: '부정', mixed: '혼합' };
  var CONF_LABEL = { high: 'high', medium: 'medium', low: 'low' };

  function renderWall() {
    var wall = $('#gallery-wall');
    wall.innerHTML = '';
    PIECES.forEach(function (p) {
      wall.appendChild(makeCard(p));
    });
  }

  function makeCard(p) {
    var channel = p.channel;
    var card = el('article', {
      'class': 'card form-' + p.form,
      'data-id': p.id,
      'data-form': p.form,
      'data-channel': channel,
      'data-sent': p.sentiment || 'neutral'
    });

    /* head: form 배지 + channel 배지 */
    var formLabel = (FORMS.filter(function (f) { return f.form === p.form; })[0] || {}).label || p.form;
    var chanBadgeKids = [
      el('span', { 'class': 'chan-dot', 'aria-hidden': 'true' }),
      el('span', { text: p.channel_label || channel })
    ];
    if (channel === 'social') {
      chanBadgeKids.push(el('span', { 'class': 'chan-unverified', text: '❓', 'aria-label': '인게이지먼트 미확인' }));
    }
    var head = el('div', { 'class': 'card-head' }, [
      el('span', { 'class': 'badge badge-form', text: formLabel }),
      el('span', { 'class': 'badge badge-channel', 'data-channel': channel, 'aria-label': '채널: ' + (p.channel_label || channel) }, chanBadgeKids)
    ]);
    card.appendChild(head);

    /* title */
    card.appendChild(el('h3', { 'class': 'card-title', text: p.title || '' }));

    /* body (원문) */
    card.appendChild(el('p', { 'class': 'card-body', text: p.body || '' }));

    /* body_ko 토글 (lang en + body_ko 존재 시) */
    if (p.lang === 'en' && p.body_ko) {
      var koPara = el('p', { 'class': 'card-body-ko', text: p.body_ko, hidden: true });
      var toggle = el('button', {
        'class': 'ko-toggle', 'type': 'button',
        'aria-expanded': 'false', text: '[ko] 번역 보기'
      });
      toggle.addEventListener('click', function () {
        var nowHidden = !koPara.hidden;
        koPara.hidden = nowHidden;
        toggle.setAttribute('aria-expanded', nowHidden ? 'false' : 'true');
        toggle.textContent = nowHidden ? '[ko] 번역 보기' : '[ko] 번역 숨기기';
      });
      card.appendChild(toggle);
      card.appendChild(koPara);
    }

    /* foot: meta (author + confidence + sentiment) + context */
    var foot = el('div', { 'class': 'card-foot' });
    var meta = el('div', { 'class': 'card-meta' }, [
      el('span', { 'class': 'card-author', text: p.author || 'unknown' }),
      el('span', {
        'class': 'conf', 'data-conf': p.confidence || 'medium',
        'aria-label': '신뢰도 ' + (CONF_LABEL[p.confidence] || p.confidence || 'medium')
      }, [
        el('span', { 'class': 'conf-dot', 'aria-hidden': 'true', text: '●' }),
        el('span', { text: CONF_LABEL[p.confidence] || p.confidence || 'medium' })
      ]),
      el('span', {
        'class': 'sent', 'data-sent': p.sentiment || 'neutral',
        'aria-label': '감성 ' + (SENT_LABEL[p.sentiment] || p.sentiment || '중립')
      }, [
        el('span', { 'class': 'sent-dot', 'aria-hidden': 'true' }),
        el('span', { text: SENT_LABEL[p.sentiment] || p.sentiment || '중립' })
      ])
    ]);
    foot.appendChild(meta);
    if (p.context) {
      foot.appendChild(el('p', { 'class': 'card-context', text: p.context }));
    }
    card.appendChild(foot);

    return card;
  }

  /* =====================================================================
     6. APPLY FILTER (AND) + status
     ===================================================================== */
  function applyFilter() {
    var shown = 0;
    var cards = document.querySelectorAll('#gallery-wall .card');
    cards.forEach(function (c) {
      var id = c.getAttribute('data-id');
      var p = PIECES.filter(function (x) { return x.id === id; })[0];
      if (p && pieceMatches(p)) {
        c.classList.remove('is-hidden');
        shown++;
      } else {
        c.classList.add('is-hidden');
      }
    });

    var emptyBox = $('#wall-empty');
    emptyBox.hidden = shown !== 0;

    var status = $('#wall-status');
    var parts = [];
    parts.push(shown + ' / ' + PIECES.length + ' pieces');
    if (state.form !== 'all') {
      var fl = (FORMS.filter(function (f) { return f.form === state.form; })[0] || {}).label || state.form;
      parts.push('form=' + fl);
    }
    if (state.channel !== 'all') {
      parts.push('channel=' + (CHAN_LABEL[state.channel] || state.channel));
    }
    status.textContent = '> ' + parts.join(' · ');
  }

  /* =====================================================================
     7. METHOD panel + channel breakdown + footer
     ===================================================================== */
  function renderMethod() {
    var meta = DATA._meta || {};
    $('#method-note').textContent = meta.extracted_note || '';
    $('#method-policy').textContent = meta.fabrication_policy || '';
  }

  function renderChannelBreakdown() {
    var wrap = $('#channel-breakdown');
    wrap.innerHTML = '';
    var counts = channelCounts();
    var total = PIECES.length || 1;
    wrap.setAttribute('aria-label',
      '채널별 반응 분포 — ' + CHAN_ORDER.map(function (ch) {
        return (CHAN_LABEL[ch] || ch) + ' ' + (counts[ch] || 0) + '건';
      }).join(', '));

    CHAN_ORDER.forEach(function (ch) {
      var c = counts[ch] || 0;
      if (c <= 0) return;
      var pct = Math.round((c / total) * 100);
      var fill = el('div', { 'class': 'chan-bar-fill' });
      var row = el('div', { 'class': 'chan-row', 'data-channel': ch }, [
        el('span', { 'class': 'chan-name' }, [
          el('span', { 'class': 'chan-dot', 'aria-hidden': 'true' }),
          el('span', { text: CHAN_LABEL[ch] || ch })
        ]),
        el('div', { 'class': 'chan-bar-track' }, [fill]),
        el('span', { 'class': 'chan-num', text: c + '건 · ' + pct + '%' })
      ]);
      wrap.appendChild(row);
      // 애니메이션: 다음 프레임에 width 적용
      var w = pct + '%';
      if (PREFERS_REDUCED) { fill.style.width = w; }
      else { requestAnimationFrame(function () { requestAnimationFrame(function () { fill.style.width = w; }); }); }
    });
  }

  function renderFooter() {
    var meta = DATA._meta || {};
    $('#footer-line').textContent =
      'archived 2026-06-15 · HN · X · 국내 커뮤니티 · 큐레이션은 표현, 발언은 사실';
    var sources = (meta.source_files || []);
    $('#footer-sources').textContent = sources.length
      ? 'sources: ' + sources.join('  ·  ')
      : '';
  }

  /* =====================================================================
     8. KEYBOARD (선택 보조) — 1~7 form 점프, ESC 리셋
     ===================================================================== */
  function bindKeyboard() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        state.form = 'all'; state.channel = 'all';
        syncChips(); applyFilter();
      } else if (/^[1-7]$/.test(e.key)) {
        var idx = parseInt(e.key, 10) - 1;
        if (FORMS[idx] && FORMS[idx].count > 0) {
          state.form = FORMS[idx].form;
          syncChips(); applyFilter();
          var sec = document.getElementById('wall');
          if (sec) sec.scrollIntoView({ behavior: PREFERS_REDUCED ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
  }

  /* =====================================================================
     INIT
     ===================================================================== */
  function init() {
    renderHero();
    renderFormFilters();
    renderChannelFilters();
    renderWall();
    renderMethod();
    renderChannelBreakdown();
    renderFooter();
    applyFilter();
    bindKeyboard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
