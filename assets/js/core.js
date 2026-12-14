/* Engine shared by the hub and every sub-site: loader, hash router, renderers, search, badges, theme, PWA.
 * Vanilla ES5-ish JavaScript, no dependencies. */
(function () {
  'use strict';
  var E = window.ENGINE = { views: {}, details: {}, routes: {}, extraNav: [], homeExtras: [], cleanups: [] };
  window.VIZ = window.VIZ || {};

  /* ---------- small utils ---------- */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  E.esc = esc;
  E.$ = function (sel, root) { return (root || document).querySelector(sel); };
  E.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function safeUrl(u) {
    u = String(u || '').trim();
    if (/^https?:\/\//i.test(u) || /^#\//.test(u) || /^\.\.?\//.test(u) || /^mailto:/i.test(u)) return u;
    return '#';
  }
  E.safeUrl = safeUrl;
  function extLink(u, label, cls) {
    u = safeUrl(u);
    var ext = /^https?:/i.test(u);
    return '<a href="' + esc(u) + '"' + (cls ? ' class="' + cls + '"' : '') + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + label + '</a>';
  }
  E.extLink = extLink;

  /* ---------- mini-markdown ---------- */
  function inline(s) {
    var out = esc(s);
    var codes = [];
    out = out.replace(/`([^`]+)`/g, function (m, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, url) {
      return extLink(url.replace(/&amp;/g, '&'), label);
    });
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
    out = out.replace(/\u0000(\d+)\u0000/g, function (m, i) { return '<code>' + codes[+i] + '</code>'; });
    return out;
  }
  E.inline = inline;
  function paras(v) {
    if (v == null) return [];
    if (Array.isArray(v)) return v;
    return String(v).split(/\n\s*\n/);
  }
  function md(v) {
    return paras(v).map(function (p) {
      p = String(p).trim();
      if (!p) return '';
      if (/^##\s/.test(p)) return '<h3>' + inline(p.replace(/^##\s*/, '')) + '</h3>';
      var lines = p.split('\n');
      if (lines.every(function (l) { return /^\s*[-•]\s+/.test(l); }))
        return '<ul>' + lines.map(function (l) { return '<li>' + inline(l.replace(/^\s*[-•]\s+/, '')) + '</li>'; }).join('') + '</ul>';
      if (lines.every(function (l) { return /^\s*\d+[.)]\s+/.test(l); }))
        return '<ol>' + lines.map(function (l) { return '<li>' + inline(l.replace(/^\s*\d+[.)]\s+/, '')) + '</li>'; }).join('') + '</ol>';
      return '<p>' + lines.map(inline).join('<br>') + '</p>';
    }).join('');
  }
  E.md = md;
  /* fuller markdown for fact-check logs */
  E.mdDoc = function (src) {
    var lines = String(src || '').replace(/\r/g, '').split('\n');
    var html = [], i = 0;
    while (i < lines.length) {
      var l = lines[i];
      if (/^```/.test(l)) {
        var buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++; html.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>'); continue;
      }
      var h = /^(#{1,4})\s+(.*)$/.exec(l);
      if (h) { var lv = Math.min(4, h[1].length + 1); html.push('<h' + lv + '>' + inline(h[2]) + '</h' + lv + '>'); i++; continue; }
      if (/^\s*\|/.test(l)) {
        var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
        var cells = function (r) { return r.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); };
        var t = '<div class="table-wrap"><table>';
        rows.forEach(function (r, ri) {
          if (/^\s*\|?\s*:?-{2,}/.test(r)) return;
          var tag = ri === 0 ? 'th' : 'td';
          t += '<tr>' + cells(r).map(function (c) { return '<' + tag + '>' + inline(c) + '</' + tag + '>'; }).join('') + '</tr>';
        });
        html.push(t + '</table></div>'); continue;
      }
      if (/^\s*[-*]\s+/.test(l)) {
        var items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ''));
        html.push('<ul>' + items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>'); continue;
      }
      if (/^\s*\d+\.\s+/.test(l)) {
        var oi = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) oi.push(lines[i++].replace(/^\s*\d+\.\s+/, ''));
        html.push('<ol>' + oi.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol>'); continue;
      }
      if (!l.trim()) { i++; continue; }
      var pb = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|\s*\||\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) pb.push(lines[i++]);
      if (!pb.length) { pb.push(lines[i++]); }
      html.push('<p>' + pb.map(inline).join(' ') + '</p>');
    }
    return '<div class="md">' + html.join('\n') + '</div>';
  };

  /* ---------- theme ---------- */
  var THEME_KEY = 'kh-theme';
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = document.getElementById('theme-btn');
    if (b) { b.textContent = t === 'dark' ? '☀' : '☾'; b.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#111413' : '#0b6e4f');
  }
  E.theme = function () {
    var t = null;
    try { t = localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }
    if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return t;
  };
  E.toggleTheme = function () {
    var t = E.theme() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* ignore */ }
    applyTheme(t);
    E.emit('theme');
  };
  applyTheme(E.theme());

  /* ---------- tiny event bus ---------- */
  var listeners = {};
  E.on = function (n, f) { (listeners[n] = listeners[n] || []).push(f); };
  E.emit = function (n, a) { (listeners[n] || []).forEach(function (f) { try { f(a); } catch (e) { console.error(e); } }); };

  /* ---------- storage ---------- */
  E.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* quota/private */ } }
  };

  /* ---------- PWA ---------- */
  E.registerSW = function (base) {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    if (/[?&]nosw\b/.test(location.search)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function (e) { console.warn('SW registration failed', e && e.message); });
    });
  };

  /* ---------- script loader ---------- */
  E.loadScripts = function (list, done) {
    var left = list.length;
    if (!left) return done();
    list.forEach(function (src) {
      var s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = s.onerror = function (ev) {
        if (ev.type === 'error') console.warn('Could not load ' + src);
        if (--left === 0) done();
      };
      document.head.appendChild(s);
    });
  };
  E.loadCss = function (href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
  };

  /* ---------- badges & sources ---------- */
  E.status = function (e) { return e.confidence === 'medium' ? 'medium' : e.checked ? 'checked' : 'pending'; };
  var UNVERIFIED = ' <span class="badge bad" title="This link could not be confirmed during fact-checking">unverified link</span>';
  E.badge = function (e, col) {
    if (col && col.factcheck === false && !e.checked) return '';
    return badgeOf(e) + (e.unverified && e.url ? UNVERIFIED : '');
  };
  function badgeOf(e) {
    var s = E.status(e);
    if (s === 'medium') return '<span class="badge medium" title="Fact-checked: some specifics could not be confirmed and were softened">~ partly verified' + (e.checked ? ' ' + esc(e.checked) : '') + '</span>';
    if (s === 'checked') return '<span class="badge ok" title="Main claims and at least one source confirmed">✓ fact-checked ' + esc(e.checked) + '</span>';
    return '<span class="badge pending" title="Not yet through the fact-check process">○ not yet checked</span>';
  }
  E.sourceList = function (list, heading) {
    if (!list || !list.length) return '';
    return '<section class="sources" aria-label="' + esc(heading || 'Sources') + '"><h2 class="small">' + esc(heading || 'Sources') + '</h2><ol>' +
      list.map(function (s) {
        return '<li>' + extLink(s.u, esc(s.t)) + ' <span class="k">' + esc(s.k || '') + '</span>' +
          (s.unverified ? UNVERIFIED : '') +
          (s.note ? ' <span class="small muted">— ' + esc(s.note) + '</span>' : '') + '</li>';
      }).join('') + '</ol></section>';
  };

  /* ---------- formatting ---------- */
  var LABELS = { role: 'Role', born: 'Born', died: 'Died', type: 'Type', founded: 'Founded', hq: 'Headquarters', website: 'Website',
    year: 'Year', date: 'Date', amount: 'Amount', category: 'Category', area: 'Area', topic: 'Topic', level: 'Level', group: 'Group',
    era: 'Era', kind: 'Kind', url: 'Link', updated: 'Updated' };
  E.ERA = {
    early: 'Early markets (to 1946)', postindep: 'Post-independence (1947–1990)', liberal: 'Liberalisation (1991–1999)',
    electronic: 'Electronic era (2000–2014)', digital: 'Digital & retail boom (2015–)',
    foundations: 'Foundations (to 1961)', arpanet: 'ARPANET era (1962–1982)', internet: 'The Internet (1983–1994)',
    web: 'The Web (1995–2005)', cloud: 'Mobile & cloud (2006–2019)', ai: 'AI era (2020–)'
  };
  function cap(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' '); }
  E.cap = cap;
  E.kv = function (e, keys) {
    var rows = keys.filter(function (k) { return e[k] != null && e[k] !== ''; }).map(function (k) {
      var v = e[k];
      if (k === 'website' || k === 'url') v = extLink(v, esc(String(v).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')));
      else if (k === 'era') v = esc(E.ERA[v] || v);
      else if (k === 'category' || k === 'type' || k === 'area' || k === 'topic' || k === 'level' || k === 'group' || k === 'kind') v = esc(cap(v));
      else v = esc(v);
      return '<dt>' + esc(LABELS[k] || cap(k)) + '</dt><dd>' + v + '</dd>';
    });
    return rows.length ? '<dl class="kv">' + rows.join('') + '</dl>' : '';
  };

  /* ---------- site state ---------- */
  E.base = '../';
  E.byId = {};
  E.colOf = {};
  E.href = function (col, id) { return '#/' + col + (id ? '/' + encodeURIComponent(id) : ''); };
  E.linkTo = function (id) {
    var e = E.byId[id];
    if (!e) return esc(id);
    return '<a href="' + E.href(E.colOf[id], id) + '">' + esc(e.title) + '</a>';
  };

  /* ---------- shell ---------- */
  function shell(siteId, conf) {
    var cols = conf.collections;
    var nav = ['<a href="#/">Home</a>'];
    Object.keys(cols).forEach(function (c) {
      nav.push('<a href="#/' + c + '">' + esc(cols[c].label) + '</a>');
      E.extraNav.filter(function (x) { return x.after === c; }).forEach(function (x) { nav.push('<a href="' + x.href + '">' + esc(x.label) + '</a>'); });
    });
    if (Object.keys(window.VIZ).length) nav.push('<a href="#/viz">Visuals</a>');
    nav.push('<a href="#/search">Search</a>');
    nav.push('<a href="#/factcheck">Fact-check</a>');
    document.body.innerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top" role="banner"><div class="top-in">' +
      '<a class="icon-btn" href="' + E.base + '" aria-label="Back to the Knowledge Hub" title="Knowledge Hub">⌂</a>' +
      '<a class="brand" href="#/"><span class="ico" aria-hidden="true">' + conf.icon + '</span><span class="nm">' + esc(conf.title) + ' <small>· ' + esc(conf.long) + '</small></span></a>' +
      '<span class="sp"></span>' +
      '<a class="icon-btn" href="#/search" aria-label="Search this site">⌕</a>' +
      '<button class="icon-btn" id="theme-btn" type="button"></button>' +
      '</div><nav class="nav" aria-label="Sections">' + nav.join('') + '</nav></header>' +
      (conf.notice ? '<div class="wrap-notice"><p class="notice" role="note"><strong>Note:</strong> ' + esc(conf.notice) + '</p></div>' : '') +
      '<main id="main" tabindex="-1"></main>' +
      '<footer class="foot"><div class="in"><span>' + esc(conf.long) + '</span><a href="' + E.base + '">Knowledge Hub</a>' +
      '<a href="#/factcheck">How we fact-check</a><span>Content: sourced summaries; verify before relying on it.</span></div></footer>';
    E.$('#theme-btn').addEventListener('click', E.toggleTheme);
    applyTheme(E.theme());
  }

  function setCurrentNav(path) {
    var first = '#/' + (path.split('/')[1] || '');
    E.$$('.nav a').forEach(function (a) {
      var h = a.getAttribute('href');
      if (h === first || (first === '#/' && h === '#/')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ---------- boot ---------- */
  E.boot = function (siteId) {
    var conf = window.SCHEMA.sites[siteId];
    E.siteId = siteId; E.conf = conf;
    window.SITE = {};
    Object.keys(conf.collections).forEach(function (c) { window.SITE[c] = []; });
    document.title = conf.long + ' · Knowledge Hub';
    E.registerSW(E.base);
    var files = window.SITE_FILES || { data: [], viz: [] };
    var list = [E.base + 'assets/js/viz-common.js']
      .concat(files.data.map(function (f) { return E.base + f; }))
      .concat(files.viz.map(function (f) { return E.base + f; }))
      .concat([E.base + 'generated/' + siteId + '-factcheck.js']);
    document.body.innerHTML = '<main id="main"><p class="empty">Loading…</p></main>';
    E.loadScripts(list, function () {
      Object.keys(window.SITE).forEach(function (c) {
        window.SITE[c].forEach(function (e) { if (e && e.id) { E.byId[e.id] = e; E.colOf[e.id] = c; } });
      });
      shell(siteId, conf);
      window.addEventListener('hashchange', route);
      route();
      E.emit('ready');
    });
  };

  /* ---------- router ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var q = '';
    var qi = h.indexOf('?');
    if (qi >= 0) { q = h.slice(qi + 1); h = h.slice(0, qi); }
    var params = {};
    q.split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); params[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || '').replace(/\+/g, ' ')); });
    var parts = h.split('/').filter(Boolean).map(decodeURIComponent);
    return { path: h, parts: parts, params: params };
  }
  E.parseHash = parseHash;
  var lastPath = null;
  function route() {
    E.cleanups.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    E.cleanups = [];
    var r = parseHash();
    var main = E.$('#main');
    var cols = E.conf.collections;
    var p = r.parts;
    var html = null;
    try {
      if (!p.length) html = E.home();
      else if (E.routes[p[0]]) html = E.routes[p[0]](p.slice(1), r.params, main);
      else if (p[0] === 'search') html = E.searchPage(r.params.q || '');
      else if (p[0] === 'factcheck') html = E.factcheckPage();
      else if (p[0] === 'viz') html = p[1] ? E.vizPage(p[1]) : E.vizGallery();
      else if (cols[p[0]]) html = p[1] ? E.detail(p[0], p[1]) : E.list(p[0], r.params);
      else html = notFound();
    } catch (err) {
      console.error(err);
      html = '<h1>Something went wrong</h1><p>' + esc(err.message) + '</p>';
    }
    if (typeof html === 'string') main.innerHTML = html;
    E.emit('render', { route: r, main: main });
    setCurrentNav(r.path);
    if (r.path !== lastPath) {
      window.scrollTo(0, 0);
      var h1 = main.querySelector('h1');
      if (lastPath !== null && h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      lastPath = r.path;
    }
    var t = main.querySelector('h1');
    document.title = (t && p.length ? t.textContent + ' · ' : '') + E.conf.long;
  }
  E.route = route;
  function notFound() { return '<h1>Not found</h1><p>That page does not exist. <a href="#/">Go home</a>.</p>'; }

  /* ---------- home ---------- */
  E.home = function () {
    var conf = E.conf, cols = conf.collections;
    var st = (window.SITE_STATS || {})[E.siteId];
    var cards = Object.keys(cols).map(function (c) {
      return '<div class="card"><h3><a href="#/' + c + '">' + esc(cols[c].label) + '</a></h3><p>' + window.SITE[c].length + ' entries</p></div>';
    });
    E.extraNav.forEach(function (x) { cards.push('<div class="card"><h3><a href="' + x.href + '">' + esc(x.label) + '</a></h3><p>' + esc(x.desc || '') + '</p></div>'); });
    var nviz = Object.keys(window.VIZ).length;
    if (nviz) cards.push('<div class="card"><h3><a href="#/viz">Interactive visuals</a></h3><p>' + nviz + ' hands-on explainers</p></div>');
    var fc = progressBlock(liveStats());
    var extras = E.homeExtras.map(function (f) { return f(); }).join('');
    return '<section class="hero"><h1>' + esc(conf.long) + '</h1><p class="lead">' + esc(conf.blurb) + '</p>' +
      '<form class="search" role="search" onsubmit="location.hash=\'#/search?q=\'+encodeURIComponent(this.q.value);return false">' +
      '<label class="sr-only" for="home-q">Search ' + esc(conf.title) + '</label><input id="home-q" name="q" type="search" placeholder="Search ' + esc(conf.title.toLowerCase()) + '…"><button class="btn primary">Search</button></form></section>' +
      extras + '<h2>Sections</h2><div class="grid">' + cards.join('') + '</div>' +
      '<h2>Fact-check progress</h2>' + fc + (st ? '' : '');
  };
  function liveStats() {
    var s = { scored: 0, checked: 0, medium: 0, pending: 0 };
    Object.keys(E.conf.collections).forEach(function (c) {
      if (!E.conf.collections[c].factcheck) return;
      window.SITE[c].forEach(function (e) { s.scored++; s[E.status(e)]++; });
    });
    return s;
  }
  function progressBlock(s) {
    var pc = s.scored ? Math.round(100 * s.checked / s.scored) : 0, pm = s.scored ? Math.round(100 * s.medium / s.scored) : 0;
    return '<div class="box"><div class="bar stack" role="img" aria-label="' + pc + '% fact-checked, ' + pm + '% partly verified"><span class="c" style="width:' + pc + '%"></span><span class="m" style="width:' + pm + '%"></span></div>' +
      '<p class="meta"><span class="badge ok">✓ ' + s.checked + ' fact-checked</span><span class="badge medium">~ ' + s.medium + ' partly verified</span><span class="badge pending">○ ' + s.pending + ' pending</span><a href="#/factcheck">Fact-check log →</a></p></div>';
  }
  E.progressBlock = progressBlock;

  /* ---------- lists ---------- */
  E.card = function (e, c, extra) {
    var col = E.conf.collections[c];
    var meta = [];
    if (e.year) meta.push('<span class="pill">' + esc(e.date || e.year) + '</span>');
    if (e.category) meta.push('<span class="pill">' + esc(cap(e.category)) + '</span>');
    if (e.type) meta.push('<span class="pill">' + esc(cap(e.type)) + '</span>');
    if (e.area) meta.push('<span class="pill">' + esc(cap(e.area)) + '</span>');
    if (e.viz) meta.push('<span class="pill" title="Has an interactive visual">◎ visual</span>');
    meta.push(E.badge(e, col));
    return '<div class="card">' + (extra || '') + '<h3><a href="' + E.href(c, e.id) + '">' + esc(e.title) + '</a></h3>' +
      (e.role ? '<p class="small">' + esc(e.role) + '</p>' : '') +
      '<p>' + inline(e.summary || e.def || '') + '</p><div class="meta">' + meta.join('') + '</div></div>';
  };
  function filterBox(c, ph) {
    return '<div class="search"><label class="sr-only" for="flt">Filter ' + esc(ph) + '</label><input id="flt" type="search" placeholder="Filter ' + esc(ph) + '…" data-filter="' + c + '"></div>';
  }
  E.filterBox = filterBox;
  // generic live filter: elements with data-text inside #fl
  E.on('render', function (o) {
    var inp = o.main.querySelector('input[data-filter]');
    if (!inp) return;
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase();
      E.$$('[data-text]', o.main).forEach(function (n) { n.hidden = q && n.getAttribute('data-text').indexOf(q) < 0; });
    });
  });
  function textOf(e) { return [e.title, e.summary, e.def, e.role, e.category, e.type, (e.tags || []).join(' ')].join(' ').toLowerCase(); }
  E.textOf = textOf;

  E.list = function (c, params) {
    var col = E.conf.collections[c];
    var items = window.SITE[c].slice();
    var view = E.views[col.view] || E.views.cards;
    return '<p class="crumbs"><a href="#/">' + esc(E.conf.title) + '</a> › ' + esc(col.label) + '</p>' +
      '<div class="section-head"><h1>' + esc(col.label) + '</h1><span class="muted">' + items.length + ' entries</span></div>' +
      view(items, c, col, params || {});
  };

  E.views.cards = function (items, c) {
    items.sort(function (a, b) { return String(a.title).localeCompare(String(b.title)); });
    return filterBox(c, 'by name or keyword') + '<div class="grid">' + items.map(function (e) {
      return '<div data-text="' + esc(textOf(e)) + '">' + E.card(e, c) + '</div>';
    }).join('') + '</div>';
  };
  E.views.articles = E.views.cards;

  E.views.timeline = function (items, c) {
    items.sort(function (a, b) { return (a.year - b.year) || String(a.date || '').localeCompare(String(b.date || '')); });
    var html = filterBox(c, 'events'), era = null, open = false;
    items.forEach(function (e) {
      var er = e.era || '';
      if (er !== era) {
        if (open) html += '</ol>';
        html += '<h2 class="era-h">' + esc(E.ERA[er] || 'Other') + '</h2><ol class="tl">'; open = true; era = er;
      }
      html += '<li data-text="' + esc(textOf(e) + ' ' + e.year) + '"><span class="yr">' + esc(e.date || e.year) + '</span> ' + E.badge(e) +
        '<h3><a href="' + E.href(c, e.id) + '">' + esc(e.title) + '</a></h3><p>' + inline(e.summary) + '</p></li>';
    });
    if (open) html += '</ol>';
    return html;
  };

  E.views.concepts = function (items, c, col) {
    var cats = {};
    items.forEach(function (e) { (cats[e.category || 'other'] = cats[e.category || 'other'] || []).push(e); });
    var order = ((col.allFields.category || '').split(':')[1] || '').split('|');
    var keys = Object.keys(cats).sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
    return filterBox(c, 'concepts') + keys.map(function (k) {
      return '<h2>' + esc(cap(k)) + '</h2><div class="grid">' + cats[k].map(function (e) {
        return '<div data-text="' + esc(textOf(e)) + '">' + E.card(e, c) + '</div>';
      }).join('') + '</div>';
    }).join('');
  };

  E.views.glossary = function (items, c) {
    items.sort(function (a, b) { return String(a.title).toLowerCase().localeCompare(String(b.title).toLowerCase()); });
    var letters = {};
    items.forEach(function (e) { var L = String(e.title).charAt(0).toUpperCase(); if (!/[A-Z]/.test(L)) L = '#'; (letters[L] = letters[L] || []).push(e); });
    var keys = Object.keys(letters).sort();
    return filterBox(c, 'terms') + '<nav class="az" aria-label="Jump to letter">' + keys.map(function (L) { return '<a href="#/' + c + '?l=' + L + '" data-jump="g-' + L + '">' + L + '</a>'; }).join('') + '</nav>' +
      keys.map(function (L) {
        return '<h2 id="g-' + L + '">' + L + '</h2><dl class="gloss">' + letters[L].map(function (e) {
          return '<div data-text="' + esc(textOf(e)) + '" id="t-' + esc(e.id) + '"><dt><a href="' + E.href(c, e.id) + '">' + esc(e.title) + '</a></dt><dd>' + inline(e.def) + '</dd></div>';
        }).join('') + '</dl>';
      }).join('');
  };
  E.on('render', function (o) {
    E.$$('[data-jump]', o.main).forEach(function (a) {
      a.addEventListener('click', function (ev) { ev.preventDefault(); var t = document.getElementById(a.getAttribute('data-jump')); if (t) t.scrollIntoView(); });
    });
  });

  E.views.links = function (items, c) {
    var kinds = {};
    items.forEach(function (e) { (kinds[e.kind] = kinds[e.kind] || []).push(e); });
    return filterBox(c, 'resources') + Object.keys(kinds).sort().map(function (k) {
      return '<h2>' + esc(cap(k)) + 's</h2><ul class="clean">' + kinds[k].map(function (e) {
        return '<li class="box" data-text="' + esc(textOf(e)) + '"><strong>' + extLink(e.url, esc(e.title)) + '</strong> ' + E.badge(e) +
          '<p class="muted small">' + inline(e.summary) + '</p></li>';
      }).join('') + '</ul>';
    }).join('');
  };

  /* ---------- detail ---------- */
  var KV_KEYS = ['role', 'born', 'died', 'type', 'founded', 'hq', 'website', 'date', 'year', 'era', 'amount', 'category', 'area', 'topic', 'level', 'group', 'kind', 'url', 'updated'];
  E.detail = function (c, id) {
    var e = E.byId[id];
    var col = E.conf.collections[c];
    if (!e || E.colOf[id] !== c) return notFound();
    var custom = E.details[col.view];
    var body = custom ? custom(e, c, col) : E.detailBody(e, c, col);
    return '<p class="crumbs"><a href="#/">' + esc(E.conf.title) + '</a> › <a href="#/' + c + '">' + esc(col.label) + '</a></p>' +
      '<article class="entry"><h1>' + esc(e.title) + '</h1><div class="meta">' + E.badge(e, col) +
      (e.tags || []).map(function (t) { return '<span class="pill">' + esc(t) + '</span>'; }).join('') + '</div>' +
      body + E.relatedBlock(e) + E.sourceList(e.sources) +
      (e.note ? '<p class="small muted">Note: ' + inline(e.note) + '</p>' : '') + E.entryFooter(e, col) + '</article>';
  };
  E.detailBody = function (e, c, col) {
    var h = '';
    if (e.summary) h += '<p class="lead">' + inline(e.summary) + '</p>';
    if (e.def) h += '<p class="lead">' + inline(e.def) + '</p>';
    h += E.kv(e, KV_KEYS.filter(function (k) { return !(k === 'year' && e.date); }));
    if (e.body) h += '<div class="body">' + md(e.body) + '</div>';
    if (e.formula) h += '<h2>Formula</h2><div class="box formula">' + inline(e.formula) + '</div>';
    if (e.example) h += '<h2>Worked example</h2><div class="box">' + md(e.example) + '</div>';
    if (e.outcome) h += '<h2>Outcome</h2><p>' + inline(e.outcome) + '</p>';
    if (e.lessons) h += '<h2>Lessons</h2><ul>' + e.lessons.map(function (l) { return '<li>' + inline(l) + '</li>'; }).join('') + '</ul>';
    if (e.viz) h += '<h2>Try it</h2><div data-viz="' + esc(e.viz) + '"></div>';
    return h;
  };
  E.relatedBlock = function (e) {
    var ids = (e.related || []).filter(function (r) { return E.byId[r]; });
    // backlinks
    Object.keys(E.byId).forEach(function (k) {
      var o = E.byId[k];
      if (o !== e && o.related && o.related.indexOf(e.id) >= 0 && ids.indexOf(k) < 0) ids.push(k);
    });
    if (!ids.length) return '';
    return '<section><h2 class="small">Related</h2><ul class="row clean">' + ids.slice(0, 16).map(function (r) {
      return '<li class="pill">' + E.linkTo(r) + '</li>';
    }).join('') + '</ul></section>';
  };
  E.entryFooter = function (e, col) {
    if (col.factcheck === false && !e.checked) return '';
    var s = E.status(e);
    var txt = s === 'checked' ? 'Main claims and at least one source were confirmed in ' + esc(e.checked) + '.' :
      s === 'medium' ? 'Some specifics could not be independently confirmed; treat precise figures with care.' :
      'This entry has not yet been through the fact-check process.';
    return '<p class="small muted">' + txt + ' <a href="#/factcheck">How we fact-check</a>.</p>';
  };

  /* mount any visuals placed via data-viz after render */
  E.mountViz = function (host, key) {
    var v = window.VIZ[key];
    if (!v) { host.innerHTML = '<p class="muted">Visual "' + esc(key) + '" is not available.</p>'; return; }
    host.innerHTML = '<figure class="viz" aria-label="' + esc(v.title) + '"><h3>' + esc(v.title) + '</h3>' +
      (v.caption ? '<p class="cap">' + inline(v.caption) + '</p>' : '') + '<div class="viz-stage"></div></figure>';
    var stage = host.querySelector('.viz-stage');
    try {
      var c = v.mount(stage);
      if (typeof c === 'function') E.cleanups.push(c);
    } catch (err) {
      console.error('Visual ' + key + ' failed:', err);
      stage.innerHTML = '<p class="muted">This visual failed to load.</p>';
    }
  };
  E.on('render', function (o) {
    E.$$('[data-viz]', o.main).forEach(function (n) { E.mountViz(n, n.getAttribute('data-viz')); });
  });

  /* ---------- visuals gallery ---------- */
  function conceptsUsing(key) {
    var out = [];
    Object.keys(E.byId).forEach(function (id) { if (E.byId[id].viz === key) out.push(id); });
    return out;
  }
  E.vizGallery = function () {
    var keys = Object.keys(window.VIZ).sort(function (a, b) { return window.VIZ[a].title.localeCompare(window.VIZ[b].title); });
    return '<h1>Interactive visuals</h1><p class="lead">Hands-on models. Each one has a plain-language explainer on its concept page.</p><div class="grid">' +
      keys.map(function (k) {
        var v = window.VIZ[k];
        return '<div class="card"><h3><a href="#/viz/' + esc(k) + '">' + esc(v.title) + '</a></h3><p>' + inline(v.caption || '') + '</p></div>';
      }).join('') + '</div>';
  };
  E.vizPage = function (key) {
    var v = window.VIZ[key];
    if (!v) return notFound();
    var uses = conceptsUsing(key);
    return '<p class="crumbs"><a href="#/">' + esc(E.conf.title) + '</a> › <a href="#/viz">Visuals</a></p><h1>' + esc(v.title) + '</h1>' +
      (uses.length ? '<p>Read the explainer first: ' + uses.map(E.linkTo).join(', ') + '.</p>' : '') +
      '<div data-viz="' + esc(key) + '"></div>';
  };

  /* ---------- search ---------- */
  function tokenize(q) { return String(q).toLowerCase().split(/[^a-z0-9₹%+#.]+/).filter(function (t) { return t.length > 1 || /\d/.test(t); }); }
  E.tokenize = tokenize;
  var blobCache = null;
  function blobs() {
    if (blobCache) return blobCache;
    blobCache = [];
    Object.keys(window.SITE).forEach(function (c) {
      window.SITE[c].forEach(function (e) {
        var rest = JSON.stringify(e).toLowerCase();
        blobCache.push({ e: e, c: c, t: String(e.title).toLowerCase(), s: String(e.summary || e.def || '').toLowerCase(), r: rest });
      });
    });
    return blobCache;
  }
  E.scoreText = function (toks, title, summary, rest) {
    var score = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], hit = false;
      if (title.indexOf(t) >= 0) { score += title === t ? 12 : 6; hit = true; }
      if (summary.indexOf(t) >= 0) { score += 2; hit = true; }
      if (!hit && rest.indexOf(t) >= 0) { score += 1; hit = true; }
      if (!hit) return 0;
    }
    return score;
  };
  E.highlight = function (text, toks) {
    var h = esc(text);
    toks.forEach(function (t) {
      if (t.length < 2) return;
      h = h.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
    });
    return h;
  };
  E.searchPage = function (q) {
    var toks = tokenize(q);
    var res = [];
    if (toks.length) blobs().forEach(function (b) { var s = E.scoreText(toks, b.t, b.s, b.r); if (s) res.push({ b: b, s: s }); });
    res.sort(function (a, b) { return b.s - a.s; });
    var html = '<h1>Search ' + esc(E.conf.title) + '</h1>' +
      '<form class="search" role="search" onsubmit="location.hash=\'#/search?q=\'+encodeURIComponent(this.q.value);return false">' +
      '<label class="sr-only" for="sq">Search</label><input id="sq" name="q" type="search" value="' + esc(q) + '" placeholder="Try: ' + esc(E.searchHint || 'a name, year or term') + '" autofocus><button class="btn primary">Search</button></form>';
    if (!toks.length) return html + '<p class="muted">Type a word, name or year. Tip: press <kbd>/</kbd> anywhere to search.</p>';
    html += '<p class="muted" aria-live="polite">' + res.length + ' result' + (res.length === 1 ? '' : 's') + '</p><ul class="clean results">';
    res.slice(0, 80).forEach(function (x) {
      var e = x.b.e, col = E.conf.collections[x.b.c];
      html += '<li><a href="' + E.href(x.b.c, e.id) + '"><strong>' + E.highlight(e.title, toks) + '</strong></a> <span class="pill">' + esc(col.label) + '</span> ' + E.badge(e, col) +
        '<div class="small muted">' + E.highlight(String(e.summary || e.def || e.role || '').slice(0, 200), toks) + '</div></li>';
    });
    return html + '</ul>';
  };
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== '/' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    ev.preventDefault();
    var inp = document.querySelector('main input[type=search]');
    if (inp) inp.focus(); else if (E.siteId) location.hash = '#/search';
  });

  /* ---------- fact-check page ---------- */
  E.factcheckPage = function () {
    var cols = E.conf.collections;
    var rows = Object.keys(cols).map(function (c) {
      var s = { n: 0, checked: 0, medium: 0, pending: 0 };
      window.SITE[c].forEach(function (e) { s.n++; s[E.status(e)]++; });
      return '<tr><td><a href="#/' + c + '">' + esc(cols[c].label) + '</a>' + (cols[c].factcheck ? '' : ' <span class="small muted">(not scored)</span>') + '</td><td>' + s.n + '</td><td>' + s.checked + '</td><td>' + s.medium + '</td><td>' + s.pending + '</td></tr>';
    }).join('');
    var logs = (window.FACTCHECK_LOGS || []).slice().reverse();
    var pending = [];
    Object.keys(cols).forEach(function (c) {
      if (!cols[c].factcheck) return;
      window.SITE[c].forEach(function (e) { if (E.status(e) === 'pending') pending.push('<li>' + E.linkTo(e.id) + ' <span class="small muted">' + esc(cols[c].label) + '</span></li>'); });
    });
    return '<h1>Fact-check</h1><p class="lead">Every factual entry lists its sources. Entries are checked in 25-entry slices against live web-search results; each slice writes a log below.</p>' +
      progressBlock(liveStats()) +
      '<h2>How the badges work</h2><ul>' +
      '<li><span class="badge ok">✓ fact-checked</span> — the main claims and at least one source link were confirmed in web-search results.</li>' +
      '<li><span class="badge medium">~ partly verified</span> — checked, but some specifics could not be confirmed; they were removed or softened.</li>' +
      '<li><span class="badge pending">○ not yet checked</span> — written from references, not yet through a fact-check round.</li>' +
      '<li><span class="badge bad">unverified link</span> — that particular source link could not be confirmed.</li></ul>' +
      '<details class="log"><summary>Fact-check protocol</summary>' + E.mdDoc(window.FACTCHECK_PROTOCOL || 'See factcheck/PROTOCOL.md in the repository.') + '</details>' +
      '<h2>Coverage by section</h2><div class="table-wrap"><table><thead><tr><th>Section</th><th>Entries</th><th>Checked</th><th>Partly</th><th>Pending</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<h2>Slice logs (' + logs.length + ')</h2>' + (logs.length ? logs.map(function (l) {
        var title = (/^#\s+(.*)$/m.exec(l.md) || [])[1] || l.file;
        return '<details class="log"><summary>' + esc(title) + ' <span class="small muted">' + esc(l.file) + '</span></summary>' + E.mdDoc(l.md) + '</details>';
      }).join('') : '<p class="muted">No slices checked yet.</p>') +
      (pending.length ? '<details class="log"><summary>' + pending.length + ' entries waiting for a check</summary><ul>' + pending.join('') + '</ul></details>' : '');
  };

  /* ---------- hub ---------- */
  E.hub = function () {
    E.base = './';
    E.registerSW('./');
    var S = window.SCHEMA, stats = window.SITE_STATS || {};
    var tot = { entries: 0, scored: 0, checked: 0, medium: 0, pending: 0 };
    var cards = S.siteOrder.map(function (s) {
      var c = S.sites[s], st = stats[s] || { entries: 0, scored: 0, checked: 0, medium: 0, pending: 0, pct: 0 };
      ['entries', 'scored', 'checked', 'medium', 'pending'].forEach(function (k) { tot[k] += st[k] || 0; });
      var pc = st.scored ? 100 * st.checked / st.scored : 0, pm = st.scored ? 100 * st.medium / st.scored : 0;
      return '<div class="card hub-card"><span class="ico" aria-hidden="true">' + c.icon + '</span><h3><a href="' + s + '/">' + esc(c.long) + '</a></h3>' +
        '<p>' + esc(c.blurb) + '</p><div class="bar stack" role="img" aria-label="' + Math.round(pc) + '% fact-checked, ' + Math.round(pm) + '% partly verified"><span class="c" style="width:' + pc.toFixed(1) + '%"></span><span class="m" style="width:' + pm.toFixed(1) + '%"></span></div>' +
        '<p class="stats">' + st.entries + ' entries · ' + st.checked + ' fact-checked · ' + st.medium + ' partly verified · ' + st.pending + ' pending (' + (st.pct || 0) + '% covered)</p></div>';
    }).join('');
    document.body.innerHTML = '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top"><div class="top-in"><a class="brand" href="./"><span class="ico" aria-hidden="true">◈</span><span class="nm">Knowledge Hub</span></a><span class="sp"></span>' +
      '<button class="icon-btn" id="theme-btn" type="button"></button></div></header>' +
      '<main id="main" tabindex="-1"><section class="hero"><h1>Knowledge Hub</h1><p class="lead">Five sourced, fact-checked learning sites that work offline. Install it as an app from your browser menu.</p>' +
      '<form class="search" role="search" id="hub-search"><label class="sr-only" for="hq">Search all five sites</label><input id="hq" type="search" placeholder="Search all sites — e.g. Harshad Mehta, Skandagiri, TCP, CAP theorem" autocomplete="off"><button class="btn primary">Search</button></form>' +
      '<div id="hub-results" aria-live="polite"></div></section>' +
      '<h2>Sites</h2><div class="grid wide">' + cards + '</div>' +
      '<h2>Overall fact-check progress</h2><div class="box"><p>' + tot.entries + ' entries in total; ' + tot.scored + ' are scored (glossaries excluded). ' +
      '<span class="badge ok">✓ ' + tot.checked + '</span> <span class="badge medium">~ ' + tot.medium + '</span> <span class="badge pending">○ ' + tot.pending + '</span></p>' +
      '<div class="bar stack"><span class="c" style="width:' + (tot.scored ? 100 * tot.checked / tot.scored : 0).toFixed(1) + '%"></span><span class="m" style="width:' + (tot.scored ? 100 * tot.medium / tot.scored : 0).toFixed(1) + '%"></span></div>' +
      '<p class="small muted">✓ fact-checked: main claims and a source confirmed in web-search results. ~ partly verified: some specifics softened. ○ pending: not yet checked.</p></div>' +
      '</main><footer class="foot"><div class="in"><span>Knowledge Hub — static PWA, no tracking, no backend.</span><span>Educational content; verify before relying on it.</span></div></footer>';
    E.$('#theme-btn').addEventListener('click', E.toggleTheme);
    applyTheme(E.theme());
    var inp = E.$('#hq'), out = E.$('#hub-results');
    function run() {
      var q = inp.value, toks = tokenize(q);
      if (location.hash !== '#/search?q=' + encodeURIComponent(q)) history.replaceState(null, '', q ? '#/search?q=' + encodeURIComponent(q) : '#/');
      if (!toks.length) { out.innerHTML = ''; return; }
      var res = [];
      (window.SEARCH_INDEX || []).forEach(function (r) {
        var s = E.scoreText(toks, r[3].toLowerCase(), r[4].toLowerCase(), (r[5] + ' ' + r[1]).toLowerCase());
        if (s) res.push({ r: r, s: s });
      });
      res.sort(function (a, b) { return b.s - a.s; });
      out.innerHTML = '<p class="muted">' + res.length + ' result' + (res.length === 1 ? '' : 's') + '</p><ul class="clean results">' + res.slice(0, 60).map(function (x) {
        var r = x.r, site = S.sites[r[0]], col = site.collections[r[1]];
        return '<li><a href="' + r[0] + '/#/' + r[1] + '/' + encodeURIComponent(r[2]) + '"><strong>' + E.highlight(r[3], toks) + '</strong></a> ' +
          '<span class="pill site-tag">' + site.icon + ' ' + esc(site.title) + ' · ' + esc(col ? col.label : r[1]) + '</span><div class="small muted">' + E.highlight(r[4], toks) + '</div></li>';
      }).join('') + '</ul>';
    }
    inp.addEventListener('input', run);
    E.$('#hub-search').addEventListener('submit', function (ev) { ev.preventDefault(); run(); });
    var m = /^#\/search\?q=(.*)$/.exec(location.hash);
    if (m) { inp.value = decodeURIComponent(m[1]); run(); }
  };
})();
