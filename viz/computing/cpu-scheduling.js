/* CPU scheduling: FCFS, SJF, SRTF and Round Robin on editable processes → Gantt chart + waiting/turnaround times. */
(function () {
  'use strict';
  var PRESETS = {
    textbook: [[0, 8], [1, 4], [2, 9], [3, 5]],
    convoy: [[0, 20], [1, 2], [2, 2], [3, 2]],
    zero: [[0, 6], [0, 8], [0, 7], [0, 3]],
    gap: [[0, 3], [6, 4], [7, 2], [8, 5]]
  };
  var NAMES = { fcfs: 'FCFS', sjf: 'SJF', srtf: 'SRTF', rr: 'Round Robin' };

  function simulate(ps, algo, q) {
    var n = ps.length, rem = ps.map(function (p) { return p[1]; }), fin = [], segs = [], t = 0, done = 0;
    function seg(p, s, e) { var l = segs[segs.length - 1]; if (l && l.p === p && l.e === s && algo !== 'rr') l.e = e; else segs.push({ p: p, s: s, e: e }); }
    function arrived(i) { return fin[i] == null && ps[i][0] <= t; }
    function nextArrival() { var m = Infinity; for (var i = 0; i < n; i++) if (fin[i] == null) m = Math.min(m, ps[i][0]); return m; }
    var idx = []; for (var i = 0; i < n; i++) idx.push(i);
    var byArr = idx.slice().sort(function (a, b) { return ps[a][0] - ps[b][0] || a - b; });
    if (algo === 'rr') {
      var queue = [], ai = 0;
      var admit = function () { while (ai < n && ps[byArr[ai]][0] <= t) queue.push(byArr[ai++]); };
      admit();
      while (done < n) {
        if (!queue.length) { var na = ps[byArr[ai]][0]; seg(-1, t, na); t = na; admit(); continue; }
        var p = queue.shift(), run = Math.min(q, rem[p]);
        seg(p, t, t + run); t += run; rem[p] -= run;
        admit();
        if (rem[p] > 0) queue.push(p); else { fin[p] = t; done++; }
      }
      return { segs: segs, fin: fin };
    }
    while (done < n) {
      var ready = idx.filter(arrived);
      if (!ready.length) { var nx = nextArrival(); seg(-1, t, nx); t = nx; continue; }
      var key = algo === 'fcfs' ? function (i) { return ps[i][0]; } : function (i) { return rem[i]; };
      ready.sort(function (a, b) { return key(a) - key(b) || ps[a][0] - ps[b][0] || a - b; });
      var c = ready[0], dur = algo === 'srtf' ? 1 : rem[c];
      if (algo === 'srtf') { var nxt = Infinity; for (var j = 0; j < n; j++) if (fin[j] == null && ps[j][0] > t) nxt = Math.min(nxt, ps[j][0]); dur = Math.min(rem[c], nxt - t); }
      seg(c, t, t + dur); t += dur; rem[c] -= dur;
      if (!rem[c]) { fin[c] = t; done++; }
    }
    return { segs: segs, fin: fin };
  }
  function stats(ps, fin) {
    var tw = 0, tt = 0;
    ps.forEach(function (p, i) { var ta = fin[i] - p[0]; tt += ta; tw += ta - p[1]; });
    return { w: tw / ps.length, t: tt / ps.length };
  }

  VIZ['cpu-scheduling'] = {
    title: 'CPU scheduling algorithms',
    caption: 'Pick a preset or edit arrival and burst times, then switch algorithm (and the Round Robin quantum) and compare average waiting time.',
    mount: function (el) {
      var U = window.VIZU;
      var algo = 'fcfs', q = 2, ps = PRESETS.textbook.map(function (p) { return p.slice(); });
      var svg = U.svgRoot(el, 400, 220, 'Gantt chart of CPU schedule and per-process times');
      var ctl = U.controls(el), ctl2 = U.controls(el), rows = U.controls(el);
      var out = U.out(el);
      U.select(ctl, 'Algorithm', [
        { value: 'fcfs', label: 'FCFS' }, { value: 'sjf', label: 'SJF (non-preemptive)' },
        { value: 'srtf', label: 'SRTF (preemptive SJF)' }, { value: 'rr', label: 'Round Robin' }
      ], function (v) { algo = v; draw(); }, algo);
      U.slider(ctl, { label: 'Quantum', min: 1, max: 6, value: q, oninput: function (v) { q = v; draw(); } });
      U.select(ctl2, 'Preset', [
        { value: 'textbook', label: 'Textbook (4 jobs)' }, { value: 'convoy', label: 'Convoy: long job first' },
        { value: 'zero', label: 'All arrive at 0' }, { value: 'gap', label: 'With idle gap' }
      ], function (v) { ps = PRESETS[v].map(function (p) { return p.slice(); }); buildRows(); draw(); }, 'textbook');
      U.button(ctl2, 'Add process', function () { if (ps.length < 6) { ps.push([ps.length * 2, 3]); buildRows(); draw(); } });
      U.button(ctl2, 'Remove last', function () { if (ps.length > 1) { ps.pop(); buildRows(); draw(); } });

      function num(parent, label, val, min, max, onv) {
        var l = document.createElement('label'); l.textContent = label;
        var i = document.createElement('input'); i.type = 'number'; i.min = min; i.max = max; i.value = val; i.className = 'input'; i.style.width = '4.2em'; i.style.padding = '4px 6px';
        i.addEventListener('input', function () { var v = Math.round(+i.value); if (!isFinite(v) || i.value === '') return; onv(Math.max(min, Math.min(max, v))); draw(); });
        l.appendChild(i); parent.appendChild(l);
      }
      function buildRows() {
        U.clear(rows);
        ps.forEach(function (p, i) {
          var g = document.createElement('span'); g.style.display = 'inline-flex'; g.style.gap = '6px'; g.style.alignItems = 'center';
          num(g, 'P' + (i + 1) + ' arrives', p[0], 0, 60, function (v) { p[0] = v; });
          num(g, 'burst', p[1], 1, 30, function (v) { p[1] = v; });
          rows.appendChild(g);
        });
      }

      function draw() {
        var r = simulate(ps, algo, q), segs = r.segs, T = segs.length ? segs[segs.length - 1].e : 1;
        var X0 = 8, X1 = 392, sx = (X1 - X0) / T, GY = 26, GH = 30, TY = GY + GH + 40, RH = 17;
        var H = TY + 20 + ps.length * RH + 6;
        svg.setAttribute('viewBox', '0 0 400 ' + H);
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), pal = U.palette();
        U.text(svg, X0, 16, NAMES[algo] + (algo === 'rr' ? ' (quantum ' + q + ')' : '') + ' — Gantt chart', { 'font-size': 12, 'font-weight': 700 });
        var lastLbl = -99;
        segs.forEach(function (s, i) {
          var x = X0 + s.s * sx, w = (s.e - s.s) * sx;
          U.svg('rect', { x: x, y: GY, width: Math.max(w, 0.5), height: GH, fill: s.p < 0 ? U.color('bg3') : pal[s.p % 6], stroke: U.color('bg2'), 'stroke-width': 1, opacity: s.p < 0 ? 1 : 0.9 }, svg);
          if (w >= 15) U.text(svg, x + w / 2, GY + GH / 2 + 4, s.p < 0 ? 'idle' : 'P' + (s.p + 1), { 'font-size': w >= 22 ? 12 : 11, 'text-anchor': 'middle', fill: s.p < 0 ? muted : U.color('bg'), 'font-weight': 700 });
          if (x - lastLbl >= 16 || i === 0) { U.text(svg, x, GY + GH + 14, String(s.s), { 'font-size': 11, 'text-anchor': i ? 'middle' : 'start', fill: muted }); lastLbl = x; }
        });
        if (X1 - lastLbl >= 12) U.text(svg, X1, GY + GH + 14, String(T), { 'font-size': 11, 'text-anchor': 'end', fill: muted });
        var cols = [['Proc', 8], ['Arrive', 70], ['Burst', 128], ['Finish', 186], ['Turnaround', 252], ['Wait', 352]];
        cols.forEach(function (c) { U.text(svg, c[1], TY, c[0], { 'font-size': 11, fill: muted, 'font-weight': 700 }); });
        U.svg('line', { x1: 4, y1: TY + 5, x2: 396, y2: TY + 5, stroke: line }, svg);
        ps.forEach(function (p, i) {
          var y = TY + 20 + i * RH, f = r.fin[i], ta = f - p[0];
          U.svg('rect', { x: 8, y: y - 10, width: 10, height: 10, fill: pal[i % 6], rx: 2 }, svg);
          [['P' + (i + 1), 22], [p[0], 70], [p[1], 128], [f, 186], [ta, 252], [ta - p[1], 352]].forEach(function (c) { U.text(svg, c[1], y, String(c[0]), { 'font-size': 12, fill: fg }); });
        });
        var st = stats(ps, r.fin), cmp = ['fcfs', 'sjf', 'srtf', 'rr'].map(function (a) { return NAMES[a].replace('Round Robin', 'RR') + ' ' + U.fmt(stats(ps, simulate(ps, a, q).fin).w, 2); });
        out.textContent = 'Average waiting ' + U.fmt(st.w, 2) + ' · average turnaround ' + U.fmt(st.t, 2) + ' (time units)\n' +
          'Waiting = turnaround − burst; turnaround = finish − arrival.\nAvg waiting by algorithm: ' + cmp.join(' · ');
      }
      var offTheme = U.onTheme(draw);
      buildRows(); draw();
      return function () { offTheme(); };
    }
  };
})();
