/* Option payoff-at-expiry builder for common single- and multi-leg strategies. */
(function () {
  'use strict';
  var STRATS = [
    { value: 'lc', d: { k1: 22000, p1: 180 }, label: 'Long call', legs: [['C', 1, 1]] },
    { value: 'lp', d: { k1: 22000, p1: 170 }, label: 'Long put', legs: [['P', 1, 1]] },
    { value: 'sc', d: { k1: 22000, p1: 180 }, label: 'Short call', legs: [['C', -1, 1]] },
    { value: 'sp', d: { k1: 22000, p1: 170 }, label: 'Short put', legs: [['P', -1, 1]] },
    { value: 'cc', d: { k1: 22400, p1: 70 }, label: 'Covered call', legs: [['S', 1], ['C', -1, 1]] },
    { value: 'pp', d: { k1: 21600, p1: 60 }, label: 'Protective put', legs: [['S', 1], ['P', 1, 1]] },
    { value: 'st', d: { k1: 22000, p1: 180, p2: 170 }, label: 'Long straddle', legs: [['C', 1, 1], ['P', 1, 1, 2]] },
    { value: 'sg', d: { k1: 21600, p1: 60, k2: 22400, p2: 70 }, label: 'Long strangle', legs: [['P', 1, 1], ['C', 1, 2]] },
    { value: 'bc', d: { k1: 22000, p1: 180, k2: 22400, p2: 70 }, label: 'Bull call spread', legs: [['C', 1, 1], ['C', -1, 2]] },
    { value: 'bp', d: { k1: 21600, p1: 60, k2: 22000, p2: 170 }, label: 'Bear put spread', legs: [['P', -1, 1], ['P', 1, 2]] },
    { value: 'ic', d: { k1: 21600, p1: 60, k2: 22400, p2: 70, w: 200, pw: 25 }, label: 'Iron condor', legs: [['P', 1, 'w1'], ['P', -1, 1], ['C', -1, 2], ['C', 1, 'w2']] }
  ];
  // leg: [type, +1 buy / -1 sell, strike slot (1, 2, 'w1' = K1 - wing, 'w2' = K2 + wing), premium slot override]

  VIZ['option-payoff'] = {
    title: 'Option payoff builder',
    caption: 'Pick a strategy, then move the strikes and premiums to see where it makes or loses money at expiry.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { s: 'lc', spot: 22000, k1: 22000, k2: 22400, p1: 150, p2: 80, w: 300, pw: 30, lot: 75 };
      var W = 360, H = 230, L = 46, R = 18, T = 12, B = 30;
      var svg = U.svgRoot(el, W, H, 'Profit and loss at expiry versus underlying price');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var uid = 'op' + Math.floor(Math.random() * 1e9);
      var c1 = U.controls(el), c2 = U.controls(el);
      U.select(c1, 'Strategy', STRATS.map(function (s) { return { value: s.value, label: s.label }; }), function (v) { st.s = v; defaults(); vis(); draw(); }, st.s);
      function sl(par, key, label, min, max, step, rupee) {
        return U.slider(par, { label: label, min: min, max: max, step: step, value: st[key],
          format: function (v) { return (rupee ? '₹' : '') + U.fmt(v, 0); }, oninput: function (v) { st[key] = v; draw(); } });
      }
      var sSpot = sl(c1, 'spot', 'Spot / stock entry', 20000, 24000, 50, true);
      var sLot = sl(c1, 'lot', 'Lot size', 1, 150, 1, false);
      var sK1 = sl(c2, 'k1', 'Strike 1', 20000, 24000, 50, true);
      var sP1 = sl(c2, 'p1', 'Premium 1', 0, 800, 5, true);
      var sK2 = sl(c2, 'k2', 'Strike 2', 20000, 24000, 50, true);
      var sP2 = sl(c2, 'p2', 'Premium 2', 0, 800, 5, true);
      var sW = sl(c2, 'w', 'Wing width', 50, 1000, 50, true);
      var sPw = sl(c2, 'pw', 'Wing premium (each)', 0, 400, 5, true);
      var out = U.out(el);
      void sSpot; void sLot;
      var inputs = { k1: sK1, p1: sP1, k2: sK2, p2: sP2, w: sW, pw: sPw };
      function defaults() {
        var d = strat().d || {};
        Object.keys(d).forEach(function (k) {
          st[k] = d[k]; var inp = inputs[k]; inp.value = d[k];
          inp.nextSibling.textContent = '₹' + U.fmt(d[k], 0);
        });
      }

      function strat() { for (var i = 0; i < STRATS.length; i++) if (STRATS[i].value === st.s) return STRATS[i]; return STRATS[0]; }
      function legs() {
        return strat().legs.map(function (l) {
          if (l[0] === 'S') return { t: 'S', side: l[1], k: st.spot, p: 0 };
          var k = l[2] === 1 ? st.k1 : l[2] === 2 ? st.k2 : l[2] === 'w1' ? st.k1 - st.w : st.k2 + st.w;
          var pslot = l[3] || l[2];
          var p = pslot === 1 ? st.p1 : pslot === 2 ? st.p2 : st.pw;
          return { t: l[0], side: l[1], k: Math.max(0, k), p: p };
        });
      }
      function pay(lg, S) {
        var v = 0;
        lg.forEach(function (l) {
          var intr = l.t === 'C' ? Math.max(S - l.k, 0) : l.t === 'P' ? Math.max(l.k - S, 0) : S - l.k;
          v += l.side * (intr - l.p);
        });
        return v;
      }
      function vis() {
        var used = {};
        strat().legs.forEach(function (l) { used[l[2]] = 1; if (l[3]) used[l[3]] = 1; });
        var two = used[2] || used.w2, ic = st.s === 'ic';
        sK2.parentNode.style.display = two ? '' : 'none';
        sP2.parentNode.style.display = two ? '' : 'none';
        sW.parentNode.style.display = ic ? '' : 'none';
        sPw.parentNode.style.display = ic ? '' : 'none';
        sK1.previousSibling.textContent = st.s === 'cc' ? 'Call strike' : st.s === 'pp' ? 'Put strike' : two ? (ic ? 'Short put strike' : 'Strike 1 (lower)') : 'Strike';
        sP1.previousSibling.textContent = two ? 'Premium @ strike 1' : 'Premium';
        sK2.previousSibling.textContent = ic ? 'Short call strike' : st.s === 'st' ? 'Strike 2 (unused)' : 'Strike 2 (higher)';
        if (st.s === 'st') sK2.parentNode.style.display = 'none';
        sP2.previousSibling.textContent = st.s === 'st' ? 'Put premium' : 'Premium @ strike 2';
        if (st.s === 'st') sP1.previousSibling.textContent = 'Call premium';
      }
      function rs(n) { return (n < 0 ? '−₹' : '₹') + U.fmt(Math.abs(n), 0); }

      function draw() {
        U.clear(svg);
        var lg = legs(), ks = [st.spot];
        lg.forEach(function (l) { ks.push(l.k); });
        var lo = Math.min.apply(null, ks), hi = Math.max.apply(null, ks);
        var pad = Math.max(600, (hi - lo) * 0.35);
        var x0 = Math.max(0, lo - pad), x1 = hi + pad, N = 240, pts = [], i;
        for (i = 0; i <= N; i++) { var S = x0 + (x1 - x0) * i / N; pts.push([S, pay(lg, S) * st.lot]); }
        var ymin = 0, ymax = 0;
        pts.forEach(function (p) { ymin = Math.min(ymin, p[1]); ymax = Math.max(ymax, p[1]); });
        if (ymax - ymin < 1) { ymax += 1; ymin -= 1; }
        var yp = (ymax - ymin) * 0.08; ymin -= yp; ymax += yp;
        var X = U.scale(x0, x1, L, W - R), Y = U.scale(ymin, ymax, H - B, T);
        var fg = U.color('fg'), mu = U.color('muted'), ln = U.color('line');
        // grid + axes
        var g = U.svg('g', { 'font-size': 9, fill: mu }, svg);
        nice(ymin, ymax, 4).forEach(function (yv) {
          U.svg('line', { x1: L, x2: W - R, y1: Y(yv), y2: Y(yv), stroke: ln, 'stroke-width': 0.5 }, g);
          U.text(g, L - 3, Y(yv) + 3, shortR(yv), { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        });
        for (i = 0; i <= 4; i++) {
          var xv = x0 + (x1 - x0) * i / 4;
          U.text(g, X(xv), H - B + 12, U.fmt(Math.round(xv / 50) * 50, 0), { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        }
        U.text(svg, (L + W - R) / 2, H - 4, 'Underlying price at expiry', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        // profit / loss areas
        var defs = U.svg('defs', null, svg);
        var cpA = U.svg('clipPath', { id: uid + 'a' }, defs), cpB = U.svg('clipPath', { id: uid + 'b' }, defs);
        U.svg('rect', { x: L, y: T, width: W - R - L, height: Math.max(0, Y(0) - T) }, cpA);
        U.svg('rect', { x: L, y: Y(0), width: W - R - L, height: Math.max(0, H - B - Y(0)) }, cpB);
        var poly = pts.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ');
        var area = X(x0) + ',' + Y(0) + ' ' + poly + ' ' + X(x1) + ',' + Y(0);
        U.svg('polygon', { points: area, fill: U.color('ok'), opacity: 0.22, 'clip-path': 'url(#' + uid + 'a)' }, svg);
        U.svg('polygon', { points: area, fill: U.color('bad'), opacity: 0.22, 'clip-path': 'url(#' + uid + 'b)' }, svg);
        U.svg('line', { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: fg, 'stroke-width': 0.8 }, svg);
        // strikes and spot
        lg.forEach(function (l) {
          if (l.t === 'S') return;
          U.svg('line', { x1: X(l.k), x2: X(l.k), y1: T, y2: H - B, stroke: mu, 'stroke-dasharray': '2 3', 'stroke-width': 0.7 }, svg);
        });
        U.svg('line', { x1: X(st.spot), x2: X(st.spot), y1: T, y2: H - B, stroke: U.color('c3'), 'stroke-width': 1 }, svg);
        U.text(svg, X(st.spot) + 2, T + 9, 'spot', { 'font-size': 9, fill: U.color('c3') });
        U.svg('polyline', { points: poly, fill: 'none', stroke: U.color('accent'), 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
        // breakevens
        var be = [];
        for (i = 1; i < pts.length; i++) {
          var a = pts[i - 1], b = pts[i];
          if ((a[1] < 0 && b[1] >= 0) || (a[1] > 0 && b[1] <= 0)) {
            var bx = a[0] + (b[0] - a[0]) * (0 - a[1]) / ((b[1] - a[1]) || 1);
            if (!be.length || Math.abs(be[be.length - 1] - bx) > 1) be.push(bx);
          }
        }
        be.forEach(function (x) {
          U.svg('circle', { cx: X(x), cy: Y(0), r: 3.5, fill: U.color('warn') }, svg);
          U.text(svg, X(x), Y(0) - 6, U.fmt(x, 0), { 'text-anchor': 'middle', 'font-size': 9, fill: U.color('warn'), 'font-weight': 600 });
        });
        // max profit / loss using kinks, ends and slope at the far right
        var cand = [0, x1 * 3];
        lg.forEach(function (l) { cand.push(l.k); });
        var vals = cand.map(function (s) { return pay(lg, s); });
        var slope = pay(lg, x1 * 3 + 1) - pay(lg, x1 * 3);
        var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
        var net = 0; lg.forEach(function (l) { if (l.t !== 'S') net -= l.side * l.p; });
        out.textContent = strat().label + ' · lot ' + st.lot + '\n' +
          'Max profit: ' + (slope > 1e-9 ? 'unlimited (rises as price rises)' : rs(mx * st.lot)) + '\n' +
          'Max loss:   ' + (slope < -1e-9 ? 'unlimited (grows as price rises)' : rs(mn * st.lot)) + '\n' +
          'Breakeven:  ' + (be.length ? be.map(function (x) { return '₹' + U.fmt(x, 0); }).join(' and ') : 'none in view') + '\n' +
          'Net premium: ' + (net >= 0 ? 'received ' : 'paid ') + rs(Math.abs(net) * st.lot) + ' · P&L at current spot: ' + rs(pay(lg, st.spot) * st.lot);
      }
      function nice(lo, hi, n) {
        var raw = (hi - lo) / (n || 4) || 1, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
        var step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
        for (var v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
        return out;
      }
      function shortR(v) {
        var a = Math.abs(v), s = v < 0 ? '−' : '';
        if (a >= 1e5) return s + U.fmt(a / 1e5, 1) + 'L';
        if (a >= 1e3) return s + U.fmt(a / 1e3, 1) + 'k';
        return s + U.fmt(a, 0);
      }
      defaults(); vis(); draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
