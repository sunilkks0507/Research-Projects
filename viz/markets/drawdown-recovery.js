/* Required gain to recover from a drawdown: gain = 1/(1 − loss) − 1. */
(function () {
  'use strict';
  VIZ['drawdown-recovery'] = {
    title: 'Drawdowns: the maths of getting back',
    caption: 'Drag the loss slider and compare the loss with the much larger gain needed just to get back to where you started.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { l: 30 };
      var W = 360, H = 320, L = 44, R = 14, T = 12;
      var svg = U.svgRoot(el, W, H, 'Curve of required gain to recover from a loss, and an example equity path');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.slider(c, { label: 'Loss', min: 0, max: 90, step: 1, value: st.l, format: function (v) { return v + '%'; }, oninput: function (v) { st.l = v; draw(); } });
      var out = U.out(el);
      function gain(l) { return l >= 100 ? Infinity : (1 / (1 - l / 100) - 1) * 100; }
      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted'), ln = U.color('line'), ac = U.color('accent'), bad = U.color('bad');
        var b1 = 176, X = U.scale(0, 90, L, W - R), Y = U.scale(0, 900, b1, T), i;
        [0, 100, 300, 500, 700, 900].forEach(function (v) {
          U.svg('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: ln, 'stroke-width': 0.5 }, svg);
          U.text(svg, L - 3, Y(v) + 3, v + '%', { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        });
        [0, 15, 30, 45, 60, 75, 90].forEach(function (v) { U.text(svg, X(v), b1 + 12, v + '%', { 'text-anchor': 'middle', 'font-size': 9, fill: mu }); });
        U.text(svg, (L + W - R) / 2, b1 + 24, 'Loss from peak', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        U.text(svg, L + 4, T + 10, 'Gain needed to recover', { 'font-size': 10, fill: fg, 'font-weight': 600 });
        var pts = [];
        for (i = 0; i <= 90; i += 1) pts.push(X(i).toFixed(1) + ',' + Y(gain(i)).toFixed(1));
        U.svg('polyline', { points: pts.join(' '), fill: 'none', stroke: ac, 'stroke-width': 2.2 }, svg);
        U.svg('line', { x1: X(0), y1: Y(0), x2: X(90), y2: Y(90), stroke: mu, 'stroke-dasharray': '4 3' }, svg);
        U.text(svg, X(90), Y(90) - 4, 'gain = loss', { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        var g = gain(st.l);
        U.svg('line', { x1: X(st.l), x2: X(st.l), y1: Y(0), y2: Y(g), stroke: U.color('c3'), 'stroke-dasharray': '3 3' }, svg);
        U.svg('line', { x1: L, x2: X(st.l), y1: Y(g), y2: Y(g), stroke: U.color('c3'), 'stroke-dasharray': '3 3' }, svg);
        U.svg('circle', { cx: X(st.l), cy: Y(g), r: 5, fill: U.color('c3'), stroke: U.color('bg2'), 'stroke-width': 1.5 }, svg);
        var right = X(st.l) > L + 85;
        U.text(svg, X(st.l) + (right ? -8 : 8), Y(g) + (Y(g) < T + 24 ? 14 : right ? -8 : -12), '−' + st.l + '% → +' + U.fmt(g, 1) + '%', { 'text-anchor': right ? 'end' : 'start', 'font-size': 10, 'font-weight': 700, fill: fg });
        // example equity path
        var t2 = 246, b2 = 306, start = 100000, low = start * (1 - st.l / 100);
        var EY = U.scale(0, start * 1.05, b2, t2), x0 = L, xm = L + (W - R - L) * 0.4, x1 = W - R - 4;
        U.text(svg, L, t2 - 20, 'Example: ₹1,00,000 portfolio', { 'font-size': 10, fill: fg, 'font-weight': 600 });
        U.svg('line', { x1: L, x2: W - R, y1: EY(start), y2: EY(start), stroke: mu, 'stroke-dasharray': '2 3' }, svg);
        U.svg('polyline', { points: [x0, EY(start), xm, EY(low)].join(','), fill: 'none', stroke: bad, 'stroke-width': 2 }, svg);
        U.svg('polyline', { points: [xm, EY(low), x1, EY(start)].join(','), fill: 'none', stroke: U.color('ok'), 'stroke-width': 2 }, svg);
        [[x0, start, 'start'], [xm, low, 'after −' + st.l + '%'], [x1, start, 'back after +' + U.fmt(g, 0) + '%']].forEach(function (p, j) {
          U.svg('circle', { cx: p[0], cy: EY(p[1]), r: 3.5, fill: fg }, svg);
          var below = j === 1 && EY(p[1]) < b2 - 12;
          U.text(svg, p[0] + (j === 2 ? -4 : j === 0 ? 2 : 0), below ? EY(p[1]) + 13 : EY(p[1]) - 6, '₹' + U.fmt(p[1], 0) + ' ' + p[2],
            { 'text-anchor': j === 2 ? 'end' : j === 1 ? 'middle' : 'start', 'font-size': 9, fill: mu });
        });
        var yrs = st.l > 0 ? Math.log(1 / (1 - st.l / 100)) / Math.log(1.12) : 0;
        out.textContent = 'A ' + st.l + '% loss needs a +' + U.fmt(g, 1) + '% gain to break even.\n' +
          '₹1,00,000 → ₹' + U.fmt(low, 0) + '; you need ₹' + U.fmt(start - low, 0) + ' of gains on a smaller base.\n' +
          'At a steady 12% a year that takes about ' + U.fmt(yrs, 1) + ' years.' +
          (st.l > 0 ? '\nAnd a +' + st.l + '% gain after the loss only gets you to ₹' + U.fmt(low * (1 + st.l / 100), 0) + '.' : '');
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
