/* Implied volatility → option premium and the 1-standard-deviation expected move. */
(function () {
  'use strict';
  VIZ['iv-price'] = {
    title: 'Implied volatility, premium and expected move',
    caption: 'Raise IV or add days and watch the ±1σ band widen and the at-the-money premium grow with it.',
    mount: function (el) {
      var U = window.VIZU;
      var S = 22000, st = { iv: 14, d: 7 };
      var W = 360, H = 300, L = 40, R = 18;
      var svg = U.svgRoot(el, W, H, 'Bell curve of possible prices at expiry with a one standard deviation band, and premium versus implied volatility');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.slider(c, { label: 'Implied volatility', min: 5, max: 80, step: 1, value: st.iv, format: function (v) { return v + '%'; }, oninput: function (v) { st.iv = v; draw(); } });
      U.slider(c, { label: 'Days to expiry', min: 0, max: 90, step: 1, value: st.d, format: function (v) { return v + ' d'; }, oninput: function (v) { st.d = v; draw(); } });
      var out = U.out(el);

      function atm(iv, days) { // ATM call (= put) with zero interest: S·(2N(σ√t/2) − 1)
        var t = Math.max(days, 0) / 365, s = iv / 100 * Math.sqrt(t);
        return s <= 0 ? 0 : S * (2 * U.normCdf(s / 2) - 1);
      }
      function nice(lo, hi, n) {
        var raw = (hi - lo) / (n || 4) || 1, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
        var step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
        for (var v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
        return out;
      }
      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted'), ln = U.color('line'), ac = U.color('accent');
        var sig = S * st.iv / 100 * Math.sqrt(Math.max(st.d, 0) / 365);
        // --- top: distribution of price at expiry ---
        var x0 = S * 0.75, x1 = S * 1.25, top = 18, base = 140;
        var X = U.scale(x0, x1, L, W - R);
        U.text(svg, L, 11, 'Where the price might be at expiry (normal approx.)', { 'font-size': 10, fill: fg, 'font-weight': 600 });
        U.svg('line', { x1: L, x2: W - R, y1: base, y2: base, stroke: mu, 'stroke-width': 0.8 }, svg);
        [0.75, 0.875, 1, 1.125, 1.25].forEach(function (k) {
          U.text(svg, X(S * k), base + 12, U.fmt(S * k, 0), { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        });
        if (sig > 1e-6) {
          var lo = Math.max(x0, S - sig), hi = Math.min(x1, S + sig);
          if (hi > lo) U.svg('rect', { x: X(lo), y: top, width: X(hi) - X(lo), height: base - top, fill: ac, opacity: 0.12 }, svg);
          var pts = [], area = [X(x0) + ',' + base], i, N = 200;
          for (i = 0; i <= N; i++) {
            var x = x0 + (x1 - x0) * i / N, y = base - (base - top - 8) * Math.exp(-0.5 * Math.pow((x - S) / sig, 2));
            pts.push(X(x).toFixed(1) + ',' + y.toFixed(1));
          }
          area = area.concat(pts); area.push(X(x1) + ',' + base);
          U.svg('polygon', { points: area.join(' '), fill: ac, opacity: 0.18 }, svg);
          U.svg('polyline', { points: pts.join(' '), fill: 'none', stroke: ac, 'stroke-width': 2 }, svg);
          [[S - sig, '−1σ ', 'end', -3], [S + sig, ' +1σ', 'start', 3]].forEach(function (p) {
            if (p[0] < x0 || p[0] > x1) return;
            U.svg('line', { x1: X(p[0]), x2: X(p[0]), y1: top + 10, y2: base, stroke: U.color('c2'), 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, svg);
            var t = p[2] === 'end' ? p[1] + U.fmt(p[0], 0) : U.fmt(p[0], 0) + p[1];
            U.text(svg, X(p[0]) + p[3], top + 8, t, { 'text-anchor': p[2], 'font-size': 9, fill: U.color('c2'), 'font-weight': 600 });
          });
        } else {
          U.svg('line', { x1: X(S), x2: X(S), y1: top + 8, y2: base, stroke: ac, 'stroke-width': 2 }, svg);
        }
        U.svg('line', { x1: X(S), x2: X(S), y1: base - 4, y2: base + 3, stroke: fg, 'stroke-width': 1.5 }, svg);
        // --- bottom: ATM premium vs IV ---
        var t2 = 182, b2 = 272, P = U.scale(5, 80, L, W - R);
        var pmax = Math.max(atm(80, st.d), 1);
        var Y = U.scale(0, pmax * 1.08, b2, t2);
        U.text(svg, L, t2 - 12, 'At-the-money premium vs IV (' + st.d + ' days left)', { 'font-size': 10, fill: fg, 'font-weight': 600 });
        nice(0, pmax * 1.08, 3).forEach(function (v) {
          U.svg('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: ln, 'stroke-width': 0.5 }, svg);
          U.text(svg, L - 3, Y(v) + 3, U.fmt(v, 0), { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        });
        [5, 20, 40, 60, 80].forEach(function (v) { U.text(svg, P(v), b2 + 12, v + '%', { 'text-anchor': 'middle', 'font-size': 9, fill: mu }); });
        U.text(svg, (L + W - R) / 2, H - 3, 'Implied volatility', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        var line = [];
        for (var v = 5; v <= 80; v += 1) line.push(P(v).toFixed(1) + ',' + Y(atm(v, st.d)).toFixed(1));
        U.svg('polyline', { points: line.join(' '), fill: 'none', stroke: U.color('c3'), 'stroke-width': 2 }, svg);
        var prem = atm(st.iv, st.d);
        U.svg('circle', { cx: P(st.iv), cy: Y(prem), r: 4.5, fill: U.color('c3'), stroke: U.color('bg2'), 'stroke-width': 1.5 }, svg);
        out.textContent = 'Spot ₹' + U.fmt(S, 0) + ' · IV ' + st.iv + '% · ' + st.d + ' days\n' +
          '1σ move = S × IV × √(days/365) = ₹' + U.fmt(sig, 0) + ' (' + U.fmt(sig / S * 100, 2) + '%)\n' +
          '±1σ range: ₹' + U.fmt(S - sig, 0) + ' to ₹' + U.fmt(S + sig, 0) + ' (about 68% of outcomes, if returns were normal)\n' +
          'ATM call ≈ ATM put ≈ ₹' + U.fmt(prem, 1) + ' (Black–Scholes, interest ignored)';
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
