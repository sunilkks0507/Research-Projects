/* Margin, leverage and how a price move turns into a gain or loss on your capital. */
(function () {
  'use strict';
  VIZ['margin-leverage'] = {
    title: 'Margin and leverage',
    caption: 'Lower the margin to raise leverage, then drag the price move and see how quickly a small move becomes a margin call or a wipe-out.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { m: 20, mv: -3, dir: 1 }, CAP = 100000;
      var W = 360, H = 230, L = 46, R = 18, T = 14, B = 28;
      var uid = 'ml' + Math.floor(Math.random() * 1e9);
      var svg = U.svgRoot(el, W, H, 'Profit or loss as a percent of capital versus price move');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.select(c, 'Position', [{ value: '1', label: 'Long (bought)' }, { value: '-1', label: 'Short (sold)' }], function (v) { st.dir = +v; draw(); }, '1');
      U.slider(c, { label: 'Margin', min: 5, max: 100, step: 1, value: st.m, format: function (v) { return v + '% → ' + U.fmt(100 / v, 1) + '×'; }, oninput: function (v) { st.m = v; draw(); } });
      U.slider(c, { label: 'Price move', min: -30, max: 30, step: 0.5, value: st.mv, format: function (v) { return (v > 0 ? '+' : '') + U.fmt(v, 1) + '%'; }, oninput: function (v) { st.mv = v; draw(); } });
      var out = U.out(el);

      function draw() {
        U.clear(svg);
        var lev = 100 / st.m, fg = U.color('fg'), mu = U.color('muted'), ln = U.color('line');
        var need = Math.min(300, lev * 30), ymax = [30, 50, 100, 150, 200, 300].filter(function (v) { return v >= need; })[0] || 300, ymin = -ymax;
        var X = U.scale(-30, 30, L, W - R), Y = U.scale(ymin, ymax, H - B, T);
        // zones on the losing side (in price-move terms)
        var mc = st.m / 2, wo = st.m; // margin call when half the margin is lost; wipe-out when all is lost
        function zone(a, b, col, op) { // a..b in move %, clipped to view
          var x0 = Math.max(-30, Math.min(a, b)), x1 = Math.min(30, Math.max(a, b));
          if (x1 > x0) U.svg('rect', { x: X(x0), y: T, width: X(x1) - X(x0), height: H - B - T, fill: U.color(col), opacity: op }, svg);
        }
        if (st.dir > 0) { zone(-mc, -wo, 'warn', 0.14); zone(-wo, -30, 'bad', 0.16); }
        else { zone(mc, wo, 'warn', 0.14); zone(wo, 30, 'bad', 0.16); }
        var i;
        for (i = 0; i <= 4; i++) {
          var yv = ymin + (ymax - ymin) * i / 4;
          if (Math.abs(yv) < 1e-9) yv = 0;
          U.svg('line', { x1: L, x2: W - R, y1: Y(yv), y2: Y(yv), stroke: ln, 'stroke-width': 0.5 }, svg);
          U.text(svg, L - 3, Y(yv) + 3, (yv > 0 ? '+' : '') + U.fmt(yv, 0) + '%', { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        }
        [-30, -15, 0, 15, 30].forEach(function (v) { U.text(svg, X(v), H - B + 12, (v > 0 ? '+' : '') + v + '%', { 'text-anchor': 'middle', 'font-size': 9, fill: mu }); });
        U.text(svg, (L + W - R) / 2, H - 4, 'Price move of the underlying', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        U.svg('line', { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: mu, 'stroke-width': 0.8 }, svg);
        if (ymin <= -100) U.svg('line', { x1: L, x2: W - R, y1: Y(-100), y2: Y(-100), stroke: U.color('bad'), 'stroke-dasharray': '4 3' }, svg);
        if (ymin <= -100) U.text(svg, W - R - 2, Y(-100) - 3, 'capital gone (−100%)', { 'text-anchor': 'end', 'font-size': 9, fill: U.color('bad') });
        var defs = U.svg('defs', null, svg), cp = U.svg('clipPath', { id: uid }, defs);
        U.svg('rect', { x: L, y: T, width: W - R - L, height: H - B - T }, cp);
        U.svg('line', { x1: X(-30), y1: Y(st.dir * -30 * lev), x2: X(30), y2: Y(st.dir * 30 * lev), stroke: U.color('accent'), 'stroke-width': 2.2, 'clip-path': 'url(#' + uid + ')' }, svg);
        U.svg('line', { x1: X(0), x2: X(0), y1: T, y2: H - B, stroke: ln }, svg);
        var pnl = st.dir * st.mv * lev, yc = Math.max(ymin, Math.min(ymax, pnl));
        U.svg('line', { x1: X(st.mv), x2: X(st.mv), y1: T, y2: H - B, stroke: U.color('c3'), 'stroke-width': 1 }, svg);
        U.svg('circle', { cx: X(st.mv), cy: Y(yc), r: 5, fill: U.color('c3'), stroke: U.color('bg2'), 'stroke-width': 1.5 }, svg);
        var lossOfMargin = -pnl; // as % of capital (capital = margin posted)
        var status = lossOfMargin >= 100 ? 'WIPED OUT: the loss is ' + U.fmt(lossOfMargin, 0) + '% of your capital' + (lossOfMargin > 100 ? ' — you owe the broker the extra' : '') + '.'
          : lossOfMargin >= 50 ? 'MARGIN CALL: you must add money or the broker may close the position.'
          : pnl >= 0 ? 'In profit.' : 'Losing, but above the margin-call level.';
        out.textContent = 'Capital (margin posted) ₹1 lakh × ' + U.fmt(lev, 1) + '× leverage = position ₹' + U.fmt(CAP * lev, 0) + '\n' +
          'Move ' + (st.mv > 0 ? '+' : '') + U.fmt(st.mv, 1) + '% → P&L ' + (pnl >= 0 ? '+' : '−') + '₹' + U.fmt(Math.abs(CAP * pnl / 100), 0) + ' = ' + (pnl >= 0 ? '+' : '') + U.fmt(pnl, 1) + '% of capital\n' +
          'Margin call at a ' + U.fmt(mc, 1) + '% move against you; wipe-out at ' + U.fmt(wo, 1) + '%.\n' + status +
          '\n(Illustration: assumes a margin call once half the margin is lost; real rules differ by broker and product.)';
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
