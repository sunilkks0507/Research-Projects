/* Big-O growth: how O(1) … O(2^n) grow with n, on a linear or log y-axis, plus an operation-count table. */
(function () {
  'use strict';
  var CLASSES = [
    { key: 'o1', label: 'O(1)', f: function () { return 1; } },
    { key: 'ologn', label: 'O(log n)', f: function (n) { return Math.max(1, Math.log2(n)); } },
    { key: 'on', label: 'O(n)', f: function (n) { return n; } },
    { key: 'onlogn', label: 'O(n log n)', f: function (n) { return n * Math.max(1, Math.log2(n)); } },
    { key: 'on2', label: 'O(n²)', f: function (n) { return n * n; } },
    { key: 'o2n', label: 'O(2ⁿ)', f: function (n) { return Math.pow(2, n); } }
  ];

  function fmtBig(v) {
    if (!isFinite(v)) return '∞';
    if (v < 1e6) return window.VIZU.fmt(Math.round(v), 0);
    var e = Math.floor(Math.log10(v));
    return (v / Math.pow(10, e)).toFixed(2) + '×10^' + e;
  }
  function fmtTime(ops) {
    var s = ops / 1e8; // assume ~10^8 simple operations per second
    if (s < 1e-6) return '< 1 µs';
    if (s < 1e-3) return Math.round(s * 1e6) + ' µs';
    if (s < 1) return Math.round(s * 1e3) + ' ms';
    if (s < 60) return s.toFixed(1) + ' s';
    if (s < 3600) return (s / 60).toFixed(1) + ' min';
    if (s < 86400) return (s / 3600).toFixed(1) + ' hours';
    if (s < 3.15e7) return (s / 86400).toFixed(1) + ' days';
    var y = s / 3.15e7;
    return y < 1e6 ? window.VIZU.fmt(y, 0) + ' years' : fmtBig(y) + ' years';
  }

  VIZ['big-o-growth'] = {
    title: 'Big-O growth curves',
    caption: 'Drag *n* to grow the input and switch the y-axis between linear and log scale: on a linear axis O(2ⁿ) and O(n²) shoot off the chart while O(log n) stays almost flat.',
    mount: function (el) {
      var U = window.VIZU;
      var W = 420, H = 260, L = 52, R = 12, T = 14, B = 34;
      var n = 20, logY = false;
      var on = {}; CLASSES.forEach(function (c) { on[c.key] = true; });

      var svg = U.svgRoot(el, W, H, 'Line chart of operation counts against input size n for six complexity classes');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      U.slider(ctl, { label: 'Input size n', min: 2, max: 100, value: n, oninput: function (v) { n = v; draw(); } });
      U.select(ctl, 'Y-axis', [{ value: 'lin', label: 'Linear' }, { value: 'log', label: 'Log (base 10)' }], function (v) { logY = v === 'log'; draw(); }, 'lin');
      var span = document.createElement('span'); span.textContent = 'Show:'; ctl2.appendChild(span);
      CLASSES.forEach(function (c) { U.checkbox(ctl2, c.label, true, function (v) { on[c.key] = v; draw(); }); });

      var wrap = document.createElement('div'); wrap.className = 'table-wrap'; el.appendChild(wrap);
      var table = document.createElement('table');
      table.innerHTML = '<caption class="small muted" style="text-align:left">Operations at the chosen n, and rough time at about 100 million simple operations per second</caption>' +
        '<thead><tr><th scope="col">Class</th><th scope="col">Operations</th><th scope="col">Approx. time</th></tr></thead><tbody></tbody>';
      wrap.appendChild(table);
      var tbody = table.querySelector('tbody');
      var out = U.out(el);

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), pal = U.palette();
        var pw = W - L - R, ph = H - T - B;
        var shown = CLASSES.filter(function (c) { return on[c.key]; });
        // y range
        var yMax;
        if (logY) {
          yMax = 1;
          shown.forEach(function (c) { yMax = Math.max(yMax, c.f(n)); });
          yMax = Math.pow(10, Math.max(1, Math.ceil(Math.log10(yMax))));
        } else {
          // linear: scale to the largest polynomial curve shown so exponential growth visibly escapes the chart
          yMax = 1;
          shown.forEach(function (c) { if (c.key !== 'o2n') yMax = Math.max(yMax, c.f(n)); });
          if (shown.length === 1 && shown[0].key === 'o2n') yMax = Math.pow(2, n);
          yMax = Math.max(yMax, 2);
        }
        var sx = U.scale(1, n, L, L + pw);
        function sy(v) {
          if (logY) { var lv = Math.log10(Math.max(1, v)) / Math.log10(yMax); return T + ph - lv * ph; }
          return T + ph - (v / yMax) * ph;
        }
        // grid + axes
        var ticks = [];
        if (logY) { var top = Math.round(Math.log10(yMax)), step = Math.max(1, Math.ceil(top / 6)); for (var e = 0; e <= top; e += step) ticks.push(Math.pow(10, e)); }
        else { for (var i = 0; i <= 4; i++) ticks.push(yMax * i / 4); }
        ticks.forEach(function (t) {
          var y = sy(t);
          U.svg('line', { x1: L, x2: L + pw, y1: y, y2: y, stroke: line, 'stroke-width': 0.6 }, svg);
          U.text(svg, L - 4, y + 4, logY ? '10^' + Math.round(Math.log10(t)) : fmtBig(t), { 'font-size': 10, fill: muted, 'text-anchor': 'end' });
        });
        var xt = [1, Math.round(n / 4), Math.round(n / 2), Math.round(3 * n / 4), n].filter(function (v, k, a) { return v >= 1 && a.indexOf(v) === k; });
        xt.forEach(function (t) { U.text(svg, sx(t), H - B + 14, String(t), { 'font-size': 10, fill: muted, 'text-anchor': 'middle' }); });
        U.svg('line', { x1: L, x2: L + pw, y1: T + ph, y2: T + ph, stroke: fg, 'stroke-width': 1 }, svg);
        U.svg('line', { x1: L, x2: L, y1: T, y2: T + ph, stroke: fg, 'stroke-width': 1 }, svg);
        U.text(svg, L + pw / 2, H - 4, 'input size n', { 'font-size': 11, fill: muted, 'text-anchor': 'middle' });
        U.text(svg, 12, T + ph / 2, 'operations', { 'font-size': 11, fill: muted, 'text-anchor': 'middle', transform: 'rotate(-90 12 ' + (T + ph / 2) + ')' });

        // clip region
        var defs = U.svg('defs', null, svg);
        var cp = U.svg('clipPath', { id: 'bigo-clip-' + uidStr }, defs);
        U.svg('rect', { x: L, y: T - 1, width: pw, height: ph + 2 }, cp);
        var g = U.svg('g', { 'clip-path': 'url(#bigo-clip-' + uidStr + ')' }, svg);

        var labels = [];
        CLASSES.forEach(function (c, ci) {
          if (!on[c.key]) return;
          var pts = [], steps = Math.min(200, Math.max(n * 2, 20));
          for (var k = 0; k <= steps; k++) {
            var x = 1 + (n - 1) * k / steps;
            var v = c.f(x), y = sy(v);
            if (y < T - 50) y = T - 50; // keep path sane when far off chart
            pts.push((k ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + y.toFixed(1));
          }
          U.svg('path', { d: pts.join(' '), fill: 'none', stroke: pal[ci], 'stroke-width': 2.2 }, g);
          var endV = c.f(n), endY = sy(endV);
          labels.push({ c: c, ci: ci, y: endY < T ? T + 6 : Math.min(T + ph - 2, endY), off: endY < T });
        });
        // end labels, de-overlapped
        labels.sort(function (a, b) { return a.y - b.y; });
        for (var j = 1; j < labels.length; j++) if (labels[j].y - labels[j - 1].y < 12) labels[j].y = labels[j - 1].y + 12;
        labels.forEach(function (lb) {
          U.text(svg, L + pw - 4, lb.y, lb.c.label + (lb.off ? ' ↑ off chart' : ''), { 'font-size': 11, fill: pal[lb.ci], 'text-anchor': 'end', 'font-weight': 700 });
        });

        // table
        tbody.innerHTML = CLASSES.map(function (c, ci) {
          var v = c.f(n);
          return '<tr><td><span style="color:' + pal[ci] + ';font-weight:700">■</span> ' + c.label + '</td><td>' + fmtBig(v) + '</td><td>' + fmtTime(v) + '</td></tr>';
        }).join('');
        var r = CLASSES[5].f(n) / CLASSES[4].f(n);
        out.textContent = 'n = ' + n + ' · log₂ n ≈ ' + U.fmt(Math.log2(n), 1) + ' · n² = ' + fmtBig(n * n) + ' · 2ⁿ is ' + (r >= 1 ? fmtBig(r) + '× larger than n²' : 'still smaller than n² (only for tiny n)') + (logY ? ' · log scale: each grid line is 10× the one below.' : ' · linear scale.');
      }
      var uidStr = String(Math.floor(Math.random() * 1e9));
      var off = U.onTheme(draw);
      draw();
      return function () { off(); };
    }
  };
})();
