/* Career: question bank, roadmaps, checklists with a localStorage progress tracker. */
(function () {
  'use strict';
  var E = window.ENGINE, esc = E.esc;
  var KEY = 'career-progress-v1';
  E.searchHint = 'HashMap, CAP theorem, notice period';
  E.extraNav.push({ after: 'guides', href: '#/tracker', label: 'Tracker', desc: 'Your progress, saved in this browser' });

  function load() { var p = E.store.get(KEY, null) || {}; p.r = p.r || {}; p.q = p.q || {}; p.c = p.c || {}; return p; }
  function save(p) { E.store.set(KEY, p); }
  function toggle(kind, key, on) { var p = load(); if (on) p[kind][key] = 1; else delete p[kind][key]; save(p); E.emit('progress'); }

  function checkbox(kind, key, label, extra) {
    var on = !!load()[kind][key];
    var id = 'cb-' + kind + '-' + key.replace(/[^a-z0-9]/gi, '-');
    return '<div class="check"><input type="checkbox" id="' + id + '" data-prog="' + kind + '" data-key="' + esc(key) + '"' + (on ? ' checked' : '') + '>' +
      '<label for="' + id + '">' + label + (extra || '') + '</label></div>';
  }
  E.on('render', function (o) {
    E.$$('input[data-prog]', o.main).forEach(function (c) {
      c.addEventListener('change', function () { toggle(c.getAttribute('data-prog'), c.getAttribute('data-key'), c.checked); refreshBars(o.main); });
    });
    refreshBars(o.main);
  });
  function bar(done, total) {
    var pc = total ? Math.round(100 * done / total) : 0;
    return '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '" aria-label="' + done + ' of ' + total + ' done"><span style="width:' + pc + '%"></span></div><p class="small muted">' + done + ' / ' + total + ' done (' + pc + '%)</p>';
  }
  function roadmapProgress(r) {
    var p = load(), total = 0, done = 0;
    r.stages.forEach(function (s) { s.items.forEach(function (it) { total++; if (p.r[r.id + '/' + it.id]) done++; }); });
    return { done: done, total: total };
  }
  function checklistProgress(c) {
    var p = load(), done = 0;
    c.items.forEach(function (it, i) { if (p.c[c.id + '/' + i]) done++; });
    return { done: done, total: c.items.length };
  }
  function refreshBars(main) {
    E.$$('[data-bar-roadmap]', main).forEach(function (n) { var r = E.byId[n.getAttribute('data-bar-roadmap')]; var x = roadmapProgress(r); n.innerHTML = bar(x.done, x.total); });
    E.$$('[data-bar-checklist]', main).forEach(function (n) { var c = E.byId[n.getAttribute('data-bar-checklist')]; var x = checklistProgress(c); n.innerHTML = bar(x.done, x.total); });
  }

  /* ---------- roadmaps ---------- */
  E.views.roadmaps = function (items, c) {
    return '<p class="lead">Tick items as you learn them — progress is saved only in this browser. See the <a href="#/tracker">tracker</a>.</p><div class="grid">' +
      items.map(function (r) {
        return '<div class="card"><h3><a href="' + E.href(c, r.id) + '">' + esc(r.title) + '</a></h3><p class="small">' + esc(r.role) + '</p><p>' + E.inline(r.summary) + '</p>' +
          '<div data-bar-roadmap="' + esc(r.id) + '"></div><div class="meta">' + E.badge(r) + '</div></div>';
      }).join('') + '</div>';
  };
  E.details.roadmaps = function (r) {
    return '<p class="lead">' + E.inline(r.summary) + '</p><p class="small muted">Role: ' + esc(r.role) + '</p><div data-bar-roadmap="' + esc(r.id) + '"></div>' +
      r.stages.map(function (s, i) {
        return '<section class="stage"><h2>' + (i + 1) + '. ' + esc(s.t) + '</h2>' + (s.d ? '<p class="muted">' + E.inline(s.d) + '</p>' : '') +
          s.items.map(function (it) {
            var extra = (it.d ? '<br><span class="small muted">' + E.inline(it.d) + '</span>' : '') +
              (it.r && it.r.length ? '<br><span class="small">' + it.r.map(function (x) { return E.extLink(x.u, esc(x.t)) + (x.unverified ? ' <span class="badge bad">unverified link</span>' : ''); }).join(' · ') + '</span>' : '');
            return checkbox('r', r.id + '/' + it.id, '<strong>' + esc(it.t) + '</strong>', extra);
          }).join('') + '</section>';
      }).join('');
  };

  /* ---------- questions ---------- */
  var qs = { topic: '', level: '', q: '', only: '' };
  E.views.questions = function (items) {
    var topics = {};
    items.forEach(function (q) { topics[q.topic] = (topics[q.topic] || 0) + 1; });
    return '<p class="lead">Model answers are concise starting points — say them in your own words. Mark questions as practised to track them.</p>' +
      '<div class="filters"><label>Search<input class="input" type="search" data-q="q" value="' + esc(qs.q) + '" placeholder="Keyword…"></label>' +
      '<label>Topic<select class="input" data-q="topic"><option value="">All topics</option>' + Object.keys(topics).sort().map(function (t) {
        return '<option value="' + t + '"' + (qs.topic === t ? ' selected' : '') + '>' + E.cap(t) + ' (' + topics[t] + ')</option>'; }).join('') + '</select></label>' +
      '<label>Level<select class="input" data-q="level"><option value="">Any level</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>' +
      '<label>Show<select class="input" data-q="only"><option value="">All</option><option value="todo">Not practised</option><option value="done">Practised</option></select></label></div>' +
      '<p class="muted" id="qcount" aria-live="polite"></p><div id="qlist"></div>';
  };
  function qItem(q) {
    return '<details class="q"><summary><span>' + esc(q.title) + ' <span class="pill">' + esc(E.cap(q.topic)) + '</span> <span class="pill">' + esc(q.level) + '</span></span></summary>' +
      '<div class="ans">' + E.md(q.answer) + (q.followups ? '<p class="small"><strong>Follow-ups:</strong> ' + q.followups.map(esc).join(' · ') + '</p>' : '') +
      checkbox('q', q.id, 'Practised') + '<p class="small"><a href="#/questions/' + esc(q.id) + '">Permalink & sources</a> ' + E.badge(q) + '</p></div></details>';
  }
  E.on('render', function (o) {
    var list = E.$('#qlist', o.main);
    if (!list) return;
    E.$$('[data-q]', o.main).forEach(function (n) {
      if (n.getAttribute('data-q') !== 'q' && qs[n.getAttribute('data-q')]) n.value = qs[n.getAttribute('data-q')];
      n.addEventListener(n.tagName === 'SELECT' ? 'change' : 'input', function () { qs[n.getAttribute('data-q')] = n.value; draw(); });
    });
    function draw() {
      var p = load();
      var arr = window.SITE.questions.filter(function (q) {
        if (qs.topic && q.topic !== qs.topic) return false;
        if (qs.level && q.level !== qs.level) return false;
        if (qs.only === 'todo' && p.q[q.id]) return false;
        if (qs.only === 'done' && !p.q[q.id]) return false;
        if (qs.q && (q.title + ' ' + JSON.stringify(q.answer)).toLowerCase().indexOf(qs.q.toLowerCase()) < 0) return false;
        return true;
      });
      E.$('#qcount', o.main).textContent = arr.length + ' questions';
      list.innerHTML = arr.map(qItem).join('') || '<p class="empty">No questions match.</p>';
      E.$$('input[data-prog]', list).forEach(function (c) { c.addEventListener('change', function () { toggle('q', c.getAttribute('data-key'), c.checked); }); });
    }
    draw();
  });
  E.details.questions = function (q) {
    return '<p class="meta"><span class="pill">' + esc(E.cap(q.topic)) + '</span><span class="pill">' + esc(q.level) + '</span></p>' +
      '<h2>Model answer</h2><div class="body">' + E.md(q.answer) + '</div>' +
      (q.followups ? '<h2>Likely follow-ups</h2><ul>' + q.followups.map(function (f) { return '<li>' + E.inline(f) + '</li>'; }).join('') + '</ul>' : '') +
      checkbox('q', q.id, 'Practised');
  };

  /* ---------- checklists ---------- */
  E.views.checklists = function (items, c) {
    return '<div class="grid">' + items.map(function (cl) {
      return '<div class="card"><h3><a href="' + E.href(c, cl.id) + '">' + esc(cl.title) + '</a></h3><p class="small">' + esc(E.cap(cl.group)) + '</p><p>' + E.inline(cl.summary) + '</p><div data-bar-checklist="' + esc(cl.id) + '"></div><div class="meta">' + E.badge(cl) + '</div></div>';
    }).join('') + '</div>';
  };
  E.details.checklists = function (cl) {
    return '<p class="lead">' + E.inline(cl.summary) + '</p><div data-bar-checklist="' + esc(cl.id) + '"></div>' +
      cl.items.map(function (it, i) { return checkbox('c', cl.id + '/' + i, esc(it.t), it.why ? '<br><span class="small muted">' + E.inline(it.why) + '</span>' : ''); }).join('');
  };

  /* ---------- tracker ---------- */
  E.routes.tracker = function () {
    var p = load();
    var topics = {};
    window.SITE.questions.forEach(function (q) { var t = topics[q.topic] = topics[q.topic] || { done: 0, total: 0 }; t.total++; if (p.q[q.id]) t.done++; });
    return '<p class="crumbs"><a href="#/">Career</a> › Tracker</p><h1>Progress tracker</h1>' +
      '<p class="lead">Everything here is stored only in this browser (localStorage). Export a backup to move it to another device.</p>' +
      '<h2>Roadmaps</h2><div class="grid">' + window.SITE.roadmaps.map(function (r) { return '<div class="card"><h3><a href="#/roadmaps/' + esc(r.id) + '">' + esc(r.title) + '</a></h3><div data-bar-roadmap="' + esc(r.id) + '"></div></div>'; }).join('') + '</div>' +
      '<h2>Question bank</h2><div class="table-wrap"><table><thead><tr><th>Topic</th><th>Practised</th><th style="width:45%">Progress</th></tr></thead><tbody>' +
      Object.keys(topics).sort().map(function (t) { var x = topics[t]; return '<tr><td>' + esc(E.cap(t)) + '</td><td>' + x.done + ' / ' + x.total + '</td><td>' + bar(x.done, x.total) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h2>Checklists</h2><div class="grid">' + window.SITE.checklists.map(function (c) { return '<div class="card"><h3><a href="#/checklists/' + esc(c.id) + '">' + esc(c.title) + '</a></h3><div data-bar-checklist="' + esc(c.id) + '"></div></div>'; }).join('') + '</div>' +
      '<h2>Backup</h2><div class="row"><button class="btn" type="button" id="tr-export">Export progress (JSON)</button>' +
      '<label class="btn" for="tr-import">Import…</label><input id="tr-import" type="file" accept="application/json" class="sr-only">' +
      '<button class="btn" type="button" id="tr-reset">Reset all progress</button></div><p class="small muted" id="tr-msg" aria-live="polite"></p>';
  };
  E.on('render', function (o) {
    var ex = E.$('#tr-export', o.main);
    if (!ex) return;
    var msg = E.$('#tr-msg', o.main);
    ex.addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(load(), null, 1)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'career-progress.json'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      msg.textContent = 'Exported.';
    });
    E.$('#tr-import', o.main).addEventListener('change', function (ev) {
      var f = ev.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { var d = JSON.parse(rd.result); if (!d || typeof d !== 'object') throw new Error('bad file'); save({ r: d.r || {}, q: d.q || {}, c: d.c || {} }); msg.textContent = 'Imported.'; E.route(); }
        catch (e) { msg.textContent = 'That file is not a valid progress export.'; }
      };
      rd.readAsText(f);
    });
    E.$('#tr-reset', o.main).addEventListener('click', function () {
      if (window.confirm('Reset all saved progress in this browser?')) { save({ r: {}, q: {}, c: {} }); E.route(); }
    });
  });

  E.homeExtras.push(function () {
    var p = load();
    var nq = Object.keys(p.q).length, nr = Object.keys(p.r).length, nc = Object.keys(p.c).length;
    return '<div class="box"><strong>Your progress:</strong> ' + nr + ' roadmap items, ' + nq + ' questions practised, ' + nc + ' checklist items done. <a href="#/tracker">Open tracker →</a></div>';
  });
})();
