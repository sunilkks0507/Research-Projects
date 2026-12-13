/* Black–Scholes option price and Greeks plotted against spot. */
(function () {
  'use strict';
  VIZ['greeks-curves'] = {
    title: 'Option Greeks vs spot',
    caption: 'Choose a Greek, then shrink days to expiry or change volatility and watch the curve sharpen or flatten.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { g: 'price', S: 22000, K: 22000, v: 15, d: 30, r: 6.5 };
      var X0 = 18000, X1 = 26000, W = 360, H = 220, L = 44, R = 18, T = 22, B = 26;
      var svg = U.svgRoot(el, W, H, 'Black–Scholes option value or Greek versus spot price');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c1 = U.controls(el), c2 = U.controls(el);
      U.select(c1, 'Show', [
        { value: 'price', label: 'Price (premium)' }, { value: 'delta', label: 'Delta' },
        { value: 'gamma', label: 'Gamma' }, { value: 'theta', label: 'Theta (per day)' }, { value: 'vega', label: 'Vega (per 1% vol)' }
      ], function (v) { st.g = v; draw(); }, st.g);
      function sl(par, key, label, min, max, step, f) {
        U.slider(par, { label: label, min: min, max: max, step: step, value: st[key], format: f, oninput: function (v) { st[key] = v; draw(); } });
      }
      var rup = function (v) { return '₹' + U.fmt(v, 0); };
      sl(c1, 'S', 'Spot', X0, X1, 50, rup);
      sl(c1, 'K', 'Strike', 20000, 24000, 100, rup);
      sl(c2, 'v', 'Volatility', 5, 80, 1, function (v) { return v + '%'; });
      sl(c2, 'd', 'Days to expiry', 0, 90, 1, function (v) { return v + ' d'; });
      sl(c2, 'r', 'Interest rate', 0, 12, 0.25, function (v) { return v + '%'; });
      var out = U.out(el);

      function bs(S, K, sig, days, r) {
        var t = Math.max(days, 0) / 365, N = U.normCdf, n = U.normPdf;
        S = Math.max(S, 1e-9);
        if (t < 1e-6 || sig <= 0) {
          var itmC = S > K ? 1 : 0;
          return { c: Math.max(S - K, 0), p: Math.max(K - S, 0), dc: itmC, dp: itmC - 1, g: 0, tc: 0, tp: 0, vg: 0 };
        }
        var sq = Math.sqrt(t), d1 = (Math.log(S / K) + (r + sig * sig / 2) * t) / (sig * sq), d2 = d1 - sig * sq;
        var disc = K * Math.exp(-r * t), pd = n(d1);
        return {
          c: S * N(d1) - disc * N(d2), p: disc * N(-d2) - S * N(-d1),
          dc: N(d1), dp: N(d1) - 1, g: pd / (S * sig * sq),
          tc: (-S * pd * sig / (2 * sq) - r * disc * N(d2)) / 365,
          tp: (-S * pd * sig / (2 * sq) + r * disc * N(-d2)) / 365,
          vg: S * pd * sq / 100
        };
      }
      function pick(o) {
        switch (st.g) {
          case 'delta': return [o.dc, o.dp];
          case 'gamma': return [o.g];
          case 'theta': return [o.tc, o.tp];
          case 'vega': return [o.vg];
          default: return [o.c, o.p];
        }
      }
      function nice(lo, hi, n) {
        var raw = (hi - lo) / (n || 4) || 1, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
        var step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
        for (var v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
        return out;
      }
      function rs(v) { return (v < 0 ? '−₹' : '₹') + U.fmt(Math.abs(v), 2); }
      function sg(v) { return (v < 0 ? '−' : '') + U.fmt(Math.abs(v), 3); }
      function draw() {
        U.clear(svg);
        var N = 200, series = [[], []], i, ymin = Infinity, ymax = -Infinity;
        for (i = 0; i <= N; i++) {
          var S = X0 + (X1 - X0) * i / N, vals = pick(bs(S, st.K, st.v / 100, st.d, st.r / 100));
          vals.forEach(function (v, j) { if (isFinite(v)) { series[j].push([S, v]); ymin = Math.min(ymin, v); ymax = Math.max(ymax, v); } });
        }
        if (!isFinite(ymin)) { ymin = 0; ymax = 1; }
        if (st.g === 'delta') { ymin = -1; ymax = 1; }
        if (ymin > 0) ymin = 0; if (ymax < 0) ymax = 0;
        if (ymax - ymin < 1e-9) ymax = ymin + 1;
        var pad = (ymax - ymin) * 0.06; ymax += pad; if (ymin < 0) ymin -= pad;
        var X = U.scale(X0, X1, L, W - R), Y = U.scale(ymin, ymax, H - B, T);
        var mu = U.color('muted'), ln = U.color('line'), cols = [U.color('c1'), U.color('c2')];
        nice(ymin, ymax, 4).forEach(function (yv) {
          U.svg('line', { x1: L, x2: W - R, y1: Y(yv), y2: Y(yv), stroke: ln, 'stroke-width': 0.5 }, svg);
          var lab = st.g === 'gamma' ? (yv === 0 ? '0' : yv.toFixed(5)) : U.fmt(yv, st.g === 'delta' ? 1 : Math.abs(ymax) < 10 ? 2 : 0);
          U.text(svg, L - 3, Y(yv) + 3, lab, { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        });
        for (i = 0; i <= 4; i++) {
          var xv = X0 + (X1 - X0) * i / 4;
          U.text(svg, X(xv), H - B + 12, U.fmt(xv, 0), { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        }
        U.text(svg, (L + W - R) / 2, H - 3, 'Spot price', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        if (ymin < 0) U.svg('line', { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: mu, 'stroke-width': 0.8 }, svg);
        U.svg('line', { x1: X(st.K), x2: X(st.K), y1: T, y2: H - B, stroke: mu, 'stroke-dasharray': '3 3' }, svg);
        U.text(svg, X(st.K), T - 3, 'strike', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        var now = pick(bs(st.S, st.K, st.v / 100, st.d, st.r / 100));
        series.forEach(function (s, j) {
          if (!s.length) return;
          U.svg('polyline', { points: s.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' '),
            fill: 'none', stroke: cols[j], 'stroke-width': 2, 'stroke-dasharray': j ? '6 3' : null }, svg);
          if (isFinite(now[j])) U.svg('circle', { cx: X(st.S), cy: Y(Math.max(ymin, Math.min(ymax, now[j]))), r: 4, fill: cols[j], stroke: U.color('bg2'), 'stroke-width': 1.5 }, svg);
        });
        U.svg('line', { x1: X(st.S), x2: X(st.S), y1: T, y2: H - B, stroke: U.color('c3'), 'stroke-width': 0.8 }, svg);
        var one = series[1].length === 0;
        U.svg('line', { x1: L + 4, x2: L + 20, y1: 8, y2: 8, stroke: cols[0], 'stroke-width': 2 }, svg);
        U.text(svg, L + 24, 11, one ? 'Call and put (same)' : 'Call', { 'font-size': 9.5, fill: U.color('fg') });
        if (!one) {
          U.svg('line', { x1: L + 60, x2: L + 76, y1: 8, y2: 8, stroke: cols[1], 'stroke-width': 2, 'stroke-dasharray': '6 3' }, svg);
          U.text(svg, L + 80, 11, 'Put', { 'font-size': 9.5, fill: U.color('fg') });
        }
        var o = bs(st.S, st.K, st.v / 100, st.d, st.r / 100);
        out.textContent = 'Spot ₹' + U.fmt(st.S, 0) + ' · strike ₹' + U.fmt(st.K, 0) + ' · ' + st.d + ' days\n' +
          'Price: call ' + rs(o.c) + ' · put ' + rs(o.p) + '\n' +
          'Delta: call ' + sg(o.dc) + ' · put ' + sg(o.dp) + '\n' +
          'Theta/day: call ' + rs(o.tc) + ' · put ' + rs(o.tp) + '\n' +
          'Gamma ' + o.g.toFixed(5) + ' · vega ' + rs(o.vg) + ' per 1% vol (same for both)' +
          (st.d === 0 ? '\nAt expiry an option is worth only its intrinsic value.' : '');
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
