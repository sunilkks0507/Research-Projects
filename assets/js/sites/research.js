/* Research: long-form topic pages. */
(function () {
  'use strict';
  var E = window.ENGINE, esc = E.esc;
  E.searchHint = 'UPI, semaglutide, CRISPR';
  var AREA = { tech: 'Technology', finance: 'Finance & economics', science: 'Science & health', policy: 'India policy' };

  E.views.topics = function (items, c) {
    var by = {};
    items.forEach(function (t) { (by[t.area] = by[t.area] || []).push(t); });
    return E.filterBox(c, 'topics') + ['tech', 'finance', 'science', 'policy'].filter(function (a) { return by[a]; }).map(function (a) {
      return '<h2>' + AREA[a] + '</h2><div class="grid wide">' + by[a].map(function (t) {
        return '<div data-text="' + esc(E.textOf(t)) + '">' + E.card(t, c) + '</div>';
      }).join('') + '</div>';
    }).join('');
  };
  function slug(s, i) { return 's' + i + '-' + String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40); }
  E.details.topics = function (t) {
    var toc = t.sections.map(function (s, i) { return '<li><a href="#/topics/' + esc(t.id) + '" data-jump="' + slug(s.h, i) + '">' + esc(s.h) + '</a></li>'; }).join('');
    return '<p class="lead">' + E.inline(t.summary) + '</p>' +
      '<p class="meta"><span class="pill">' + esc(AREA[t.area] || t.area) + '</span>' + (t.updated ? '<span class="pill">Updated ' + esc(t.updated) + '</span>' : '') + '</p>' +
      '<div class="box"><h2>Key facts</h2><ul>' + t.keyFacts.map(function (f) { return '<li>' + E.inline(f) + '</li>'; }).join('') + '</ul></div>' +
      '<nav class="box" aria-label="Contents"><h2 class="small">Contents</h2><ol>' + toc + '<li><a href="#/topics/' + esc(t.id) + '" data-jump="tl">Timeline</a></li><li><a href="#/topics/' + esc(t.id) + '" data-jump="oq">Open questions</a></li><li><a href="#/topics/' + esc(t.id) + '" data-jump="fr">Further reading</a></li></ol></nav>' +
      t.sections.map(function (s, i) { return '<section><h2 id="' + slug(s.h, i) + '">' + esc(s.h) + '</h2><div class="body">' + E.md(s.p) + '</div></section>'; }).join('') +
      '<h2 id="tl">Timeline</h2><ol class="tl">' + t.timeline.map(function (x) { return '<li><span class="yr">' + esc(x.d) + '</span><p style="color:var(--fg)">' + E.inline(x.e) + '</p></li>'; }).join('') + '</ol>' +
      '<h2 id="oq">Open questions</h2><ul>' + t.openQuestions.map(function (q) { return '<li>' + E.inline(q) + '</li>'; }).join('') + '</ul>' +
      '<h2 id="fr">Further reading</h2><ul>' + t.furtherReading.map(function (s) { return '<li>' + E.extLink(s.u, esc(s.t)) + ' <span class="small muted">' + esc(s.k) + '</span>' + (s.unverified ? ' <span class="badge bad">unverified link</span>' : '') + '</li>'; }).join('') + '</ul>';
  };
})();
