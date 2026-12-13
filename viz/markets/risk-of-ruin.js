/* Monte-Carlo equity curves for a fixed-fractional trading system. */
(function () {
  'use strict';
  VIZ['risk-of-ruin'] = {
    title: 'Risk of ruin: simulated equity curves',
    caption: 'Set win rate, reward:risk and risk per trade, then press Re-run to see how luck alone spreads 20 traders apart.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { p: 45, rr: 2, risk: 2, seed: 7 };
      var NP = 20, NT = 200, START = 100000;
      var W = 360, H = 230, L = 44, R = 8, T = 10, B = 26;
      var svg = U.svgRoot(el, W, H, '20 simulated equity curves over 200 trades on a log scale');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.slider(c, { label: 'Win rate', min: 20, max: 80, step: 1, value: st.p, format: function (v) { return v + '%'; }, oninput: function (v) { st.p = v; sim(); } });
      U.slider(c, { label: 'Reward:risk', min: 0.5, max: 4, step: 0.1, value: st.rr, format: function (v) { return U.fmt(v, 1) + ' : 1'; }, oninput: function (v) { st.rr = v; sim(); } });
      U.slider(c, { label: 'Risk per trade', min: 0.5, max: 10, step: 0.5, value: st.risk, format: function (v) { return U.fmt(v, 1) + '%'; }, oninput: function (v) { st.risk = v; sim(); } });
      U.button(c, 'Re-run', function () { st.seed = (st.seed * 7919 + 13) % 1000003; sim(); }, true);
      var out = U.out(el);
      var paths = [], stats = {};

      function sim() {
        var rnd = U.rng(st.seed), p = st.p / 100, f = st.risk / 100;
        paths = []; var ends = [], dd50 = 0, worstStreak = 0;
        for (var i = 0; i < NP; i++) {
          var eq = START, peak = START, mdd = 0, path = [eq], streak = 0;
          for (var t = 0; t < NT; t++) {
            var win = rnd() < p, risk = eq * f;
            eq = win ? eq + risk * st.rr : eq - risk;
            streak = win ? 0 : streak + 1; worstStreak = Math.max(worstStreak, streak);
            peak = Math.max(peak, eq); mdd = Math.max(mdd, 1 - eq / peak);
            path.push(eq);
          }
          if (mdd >= 0.5) dd50++;
          ends.push(eq); paths.push(path);
        }
        ends.sort(function (a, b) { return a - b; });
        stats = { med: (ends[NP / 2 - 1] + ends[NP / 2]) / 2, dd50: dd50, worst: ends[0], best: ends[NP - 1], streak: worstStreak };
        draw();
      }
      function draw() {
        U.clear(svg);
        var mu = U.color('muted'), ln = U.color('line'), fg = U.color('fg');
        var lo = START, hi = START;
        paths.forEach(function (pa) { pa.forEach(function (v) { if (v < lo) lo = v; if (v > hi) hi = v; }); });
        var l0 = Math.log10(Math.max(lo, 1e-3)) - 0.05, l1 = Math.log10(hi) + 0.05;
        if (l1 - l0 < 0.3) { l0 -= 0.15; l1 += 0.15; }
        var X = U.scale(0, NT, L, W - R), Y = U.scale(l0, l1, H - B, T);
        var ticks = [], e;
        for (e = Math.floor(l0); e <= Math.ceil(l1); e++) [1, 2, 5].forEach(function (m) { var v = Math.log10(m) + e; if (v >= l0 && v <= l1) ticks.push(v); });
        if (ticks.length > 6) ticks = ticks.filter(function (v) { return Math.abs(v - Math.round(v)) < 1e-9; });
        if (ticks.length > 6) { var k = Math.ceil(ticks.length / 5); ticks = ticks.filter(function (v, j) { return j % k === 0; }); }
        ticks.forEach(function (v) {
          U.svg('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: ln, 'stroke-width': 0.5 }, svg);
          U.text(svg, L - 3, Y(v) + 3, short(Math.pow(10, v)), { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        });
        [0, 50, 100, 150, 200].forEach(function (t) { U.text(svg, X(t), H - B + 12, String(t), { 'text-anchor': 'middle', 'font-size': 9, fill: mu }); });
        U.text(svg, (L + W - R) / 2, H - 3, 'Trade number (equity on a log scale)', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        var ok = U.color('ok'), bad = U.color('bad');
        paths.forEach(function (pa) {
          var pts = [];
          for (var t = 0; t < pa.length; t += 2) pts.push(X(t).toFixed(1) + ',' + Y(Math.log10(Math.max(pa[t], 1e-3))).toFixed(1));
          pts.push(X(NT).toFixed(1) + ',' + Y(Math.log10(Math.max(pa[NT], 1e-3))).toFixed(1));
          U.svg('polyline', { points: pts.join(' '), fill: 'none', stroke: pa[NT] >= START ? ok : bad, 'stroke-width': 1, opacity: 0.6 }, svg);
        });
        U.svg('line', { x1: L, x2: W - R, y1: Y(Math.log10(START)), y2: Y(Math.log10(START)), stroke: fg, 'stroke-width': 1, 'stroke-dasharray': '4 3' }, svg);
        U.text(svg, W - R - 2, Y(Math.log10(START)) - 3, 'start ₹1 lakh', { 'text-anchor': 'end', 'font-size': 9, fill: fg });
        var exR = st.p / 100 * st.rr - (1 - st.p / 100);
        out.textContent = 'Expectancy: ' + (exR >= 0 ? '+' : '') + U.fmt(exR, 2) + 'R per trade (≈ ' + (exR >= 0 ? '+' : '−') + U.fmt(Math.abs(exR) * st.risk, 2) + '% of equity)\n' +
          'Median ending equity: ' + money(stats.med) + '  (range ' + money(stats.worst) + ' to ' + money(stats.best) + ')\n' +
          'Paths with a ≥50% drawdown at some point: ' + Math.round(stats.dd50 / NP * 100) + '% (' + stats.dd50 + ' of ' + NP + ')\n' +
          'Longest losing streak seen: ' + stats.streak + ' trades in a row';
      }
      function short(v) {
        if (v >= 1e7) return U.fmt(v / 1e7, 1) + 'Cr';
        if (v >= 1e5) return U.fmt(v / 1e5, 1) + 'L';
        if (v >= 1e3) return U.fmt(v / 1e3, 0) + 'k';
        return U.fmt(v, 0);
      }
      function money(v) {
        if (v >= 1e7) return '₹' + U.fmt(v / 1e7, 2) + ' crore';
        if (v >= 1e5) return '₹' + U.fmt(v / 1e5, 2) + ' lakh';
        return '₹' + U.fmt(v, 0);
      }
      sim();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
