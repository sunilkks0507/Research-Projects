/* Build a candlestick from OHLC sliders; show classic multi-candle patterns. */
(function () {
  'use strict';
  var PATTERNS = {
    'Doji': { c: [[40, 52, 38, 50], [50, 62, 48, 60], [60, 69, 51, 60.3]], hi: [2],
      t: 'Doji: open and close are almost equal. Buyers and sellers ended level, which signals indecision, especially after a strong run.' },
    'Hammer': { c: [[72, 74, 58, 60], [60, 62, 47, 49], [46, 49, 20, 48]], hi: [2],
      t: 'Hammer: after a fall, a small body near the top with a long lower wick. Sellers pushed price down but buyers pulled it back.' },
    'Shooting star': { c: [[30, 42, 28, 40], [40, 52, 38, 50], [53, 80, 50, 51]], hi: [2],
      t: 'Shooting star: after a rise, a small body near the low with a long upper wick. Buyers pushed up but sellers rejected the higher prices.' },
    'Bullish engulfing': { c: [[72, 74, 58, 60], [58, 60, 48, 50], [47, 67, 45, 65]], hi: [1, 2],
      t: 'Bullish engulfing: a green body completely covers the previous red body after a decline. Buyers have taken control for now.' },
    'Bearish engulfing': { c: [[30, 42, 28, 40], [42, 52, 40, 50], [53, 55, 33, 35]], hi: [1, 2],
      t: 'Bearish engulfing: a red body completely covers the previous green body after a rise. Sellers have taken control for now.' },
    'Morning star': { c: [[74, 76, 50, 52], [45, 48, 40, 43], [47, 69, 46, 67]], hi: [0, 1, 2],
      t: 'Morning star: a big red candle, then a small "star" that gaps lower, then a big green candle closing well into the first one. A possible bottom.' }
  };
  VIZ['candlestick-anatomy'] = {
    title: 'Anatomy of a candlestick',
    caption: 'Move open, high, low and close to build a candle, then tap a pattern button to see a classic example.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { o: 100, h: 108, l: 94, c: 105, pat: 'Hammer' };
      var W = 360, H = 240;
      var svg = U.svgRoot(el, W, H, 'Candlestick with labelled body and wicks, and a pattern example');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c1 = U.controls(el), c2 = U.controls(el);
      ['o', 'h', 'l', 'c'].forEach(function (k) {
        U.slider(c1, { label: { o: 'Open', h: 'High', l: 'Low', c: 'Close' }[k], min: 88, max: 112, step: 0.5, value: st[k],
          format: function (v) { return '₹' + U.fmt(v, 1); }, oninput: function (v) { st[k] = v; draw(); } });
      });
      var btns = [];
      Object.keys(PATTERNS).forEach(function (name) {
        var b = U.button(c2, name, function () { st.pat = name; draw(); });
        b.setAttribute('aria-pressed', 'false'); btns.push(b);
      });
      var out = U.out(el);

      function candle(g, x, w, o, h, l, c, Y, strong) {
        var up = c >= o, col = U.color(up ? 'ok' : 'bad');
        U.svg('line', { x1: x, x2: x, y1: Y(h), y2: Y(l), stroke: col, 'stroke-width': strong ? 2 : 1.5 }, g);
        var top = Y(Math.max(o, c)), bh = Math.max(1.5, Math.abs(Y(o) - Y(c)));
        U.svg('rect', { x: x - w / 2, y: top, width: w, height: bh, fill: col, stroke: col, rx: 1 }, g);
      }
      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted'), ln = U.color('line');
        var o = st.o, c = st.c, h = Math.max(st.h, o, c), l = Math.min(st.l, o, c);
        var Y = U.scale(88, 112, 222, 22), cx = 60;
        U.text(svg, 6, 12, 'Your candle', { 'font-size': 10.5, 'font-weight': 600, fill: fg });
        candle(svg, cx, 30, o, h, l, c, Y, true);
        // labels on the right, nudged apart
        var bt = Math.max(o, c), bb = Math.min(o, c), up = c >= o;
        var labs = [
          { y: Y(h), s: 'High ₹' + U.fmt(h, 1) },
          { y: (Y(h) + Y(bt)) / 2, s: 'Upper wick', m: 1 },
          { y: Y(bt), s: (up ? 'Close' : 'Open') + ' ₹' + U.fmt(bt, 1) },
          { y: (Y(bt) + Y(bb)) / 2, s: 'Body (' + (up ? 'green: close > open' : 'red: close < open') + ')', m: 1 },
          { y: Y(bb), s: (up ? 'Open' : 'Close') + ' ₹' + U.fmt(bb, 1) },
          { y: (Y(bb) + Y(l)) / 2, s: 'Lower wick', m: 1 },
          { y: Y(l), s: 'Low ₹' + U.fmt(l, 1) }
        ];
        var ly = labs.map(function (a) { return a.y; }), i;
        for (i = 1; i < ly.length; i++) if (ly[i] < ly[i - 1] + 12) ly[i] = ly[i - 1] + 12;
        var over = ly[ly.length - 1] - 230;
        if (over > 0) for (i = 0; i < ly.length; i++) ly[i] -= over;
        for (i = ly.length - 2; i >= 0; i--) if (ly[i] > ly[i + 1] - 12) ly[i] = ly[i + 1] - 12;
        labs.forEach(function (a, j) {
          U.svg('line', { x1: cx + 17, x2: cx + 30, y1: a.y, y2: ly[j], stroke: ln, 'stroke-width': 0.8 }, svg);
          U.text(svg, cx + 32, ly[j] + 3.5, a.s, { 'font-size': 9.5, fill: a.m ? mu : fg, 'font-style': a.m ? 'italic' : null });
        });
        // pattern panel
        var px = 236, pw = W - px - 4, p = PATTERNS[st.pat];
        U.svg('rect', { x: px - 6, y: 2, width: pw + 8, height: H - 6, rx: 8, fill: U.color('bg3'), stroke: ln }, svg);
        U.text(svg, px + pw / 2, 16, st.pat, { 'font-size': 10.5, 'font-weight': 600, fill: fg, 'text-anchor': 'middle' });
        var PY = U.scale(15, 85, 220, 30), step = pw / (p.c.length + 0.4);
        p.c.forEach(function (k, j) {
          var x = px + step * (j + 0.7);
          if (p.hi.indexOf(j) >= 0) U.svg('rect', { x: x - step / 2 + 2, y: 26, width: step - 4, height: 198, rx: 5, fill: U.color('accent'), opacity: 0.1 }, svg);
          candle(svg, x, Math.min(18, step * 0.5), k[0], k[1], k[2], k[3], PY, false);
        });
        btns.forEach(function (b) { b.setAttribute('aria-pressed', b.textContent === st.pat ? 'true' : 'false'); b.className = 'btn' + (b.textContent === st.pat ? ' primary' : ''); });
        var adj = (st.h < Math.max(o, c) || st.l > Math.min(o, c)) ? '\n(High/low adjusted: the high can never be below the open or close, and the low never above them.)' : '';
        out.textContent = 'Range ₹' + U.fmt(h - l, 1) + ' · body ₹' + U.fmt(Math.abs(c - o), 1) + ' · ' +
          (Math.abs(c - o) <= (h - l) * 0.1 ? 'doji-like (tiny body)' : up ? 'bullish candle' : 'bearish candle') + adj + '\n\n' + p.t;
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
