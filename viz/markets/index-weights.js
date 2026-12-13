/* Toy free-float market-cap weighted index of five companies. */
(function () {
  'use strict';
  var BASE = [
    { n: 'Alpha Bank', p: 1600, sh: 760, f: 0.75 },
    { n: 'Beta Tech', p: 1500, sh: 415, f: 0.85 },
    { n: 'Gamma Energy', p: 2800, sh: 676, f: 0.5 },
    { n: 'Delta Foods', p: 2400, sh: 235, f: 0.38 },
    { n: 'Epsilon Auto', p: 900, sh: 330, f: 0.55 }
  ]; // sh = shares in crore
  VIZ['index-weights'] = {
    title: 'How a free-float index is weighted',
    caption: 'Pick a company and change its price or free-float factor: price moves shift the index, while float changes only reshuffle weights.',
    mount: function (el) {
      var U = window.VIZU;
      var co, divisor, sel = 0, lastMsg = '';
      function reset() {
        co = BASE.map(function (b) { return { n: b.n, p0: b.p, chg: 0, sh: b.sh, f: b.f }; });
        divisor = ffm() / 1000;
      }
      function price(c) { return c.p0 * (1 + c.chg / 100); }
      function ffm() { var s = 0; co.forEach(function (c) { s += price(c) * c.sh * c.f; }); return s; }
      reset();
      var W = 360, H = 200;
      var svg = U.svgRoot(el, W, H, 'Index weights of five companies and the index value');
      svg.style.maxWidth = '600px'; svg.style.margin = '0 auto';
      var c1 = U.controls(el), c2 = U.controls(el);
      U.select(c1, 'Company', BASE.map(function (b, i) { return { value: String(i), label: b.n }; }), function (v) { sel = +v; sync(); lastMsg = ''; draw(); }, '0');
      U.button(c1, 'Reset', function () { reset(); sync(); lastMsg = 'Reset to base: index = 1,000.'; draw(); });
      var sP = U.slider(c2, { label: 'Price change', min: -50, max: 100, step: 1, value: 0, format: function (v) { return (v > 0 ? '+' : '') + v + '%'; },
        oninput: function (v) { var before = idx(); co[sel].chg = v; lastMsg = co[sel].n + ' price now ₹' + U.fmt(price(co[sel]), 0) + ': index moved ' + pct(idx() / before - 1) + ' on this change.'; draw(); } });
      var sF = U.slider(c2, { label: 'Free-float factor', min: 0.05, max: 1, step: 0.05, value: BASE[0].f, format: function (v) { return v.toFixed(2); },
        oninput: function (v) { var before = idx(); co[sel].f = v; divisor = ffm() / before; lastMsg = 'Float changed: the index provider adjusts the divisor, so the index level stays ' + U.fmt(before, 2) + ' and only the weights change.'; draw(); } });
      var out = U.out(el);
      function idx() { return ffm() / divisor; }
      function pct(x) { var v = Math.round(x * 1e4) / 100; return (v > 0 ? '+' : v < 0 ? '−' : '±') + U.fmt(Math.abs(v), 2) + '%'; }
      function sync() {
        sP.value = co[sel].chg; sP.nextSibling.textContent = (co[sel].chg > 0 ? '+' : '') + co[sel].chg + '%';
        sF.value = co[sel].f; sF.nextSibling.textContent = co[sel].f.toFixed(2);
      }
      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted'), pal = U.palette();
        var tot = ffm(), I = idx(), L = 92, BW = W - L - 64;
        U.text(svg, 4, 18, 'Index: ' + U.fmt(I, 2), { 'font-size': 15, 'font-weight': 700, fill: fg });
        U.text(svg, W - 4, 18, pct(I / 1000 - 1) + ' vs base 1,000', { 'text-anchor': 'end', 'font-size': 10.5, fill: I >= 999.995 ? U.color('ok') : U.color('bad'), 'font-weight': 600 });
        var mxw = 0; co.forEach(function (c) { mxw = Math.max(mxw, price(c) * c.sh * c.f / tot); });
        co.forEach(function (c, i) {
          var w = price(c) * c.sh * c.f / tot, y = 34 + i * 32, on = i === sel;
          if (on) U.svg('rect', { x: 0, y: y - 4, width: W, height: 30, rx: 5, fill: U.color('bg3') }, svg);
          U.text(svg, L - 6, y + 9, c.n, { 'text-anchor': 'end', 'font-size': 10, fill: fg, 'font-weight': on ? 700 : 400 });
          U.text(svg, L - 6, y + 21, '₹' + U.fmt(price(c), 0) + ' · FF ' + c.f.toFixed(2), { 'text-anchor': 'end', 'font-size': 9, fill: mu });
          var bw = Math.max(1, BW * w / (mxw || 1));
          U.svg('rect', { x: L, y: y + 2, width: bw, height: 18, rx: 3, fill: pal[i % pal.length], opacity: on ? 0.95 : 0.7 }, svg);
          U.text(svg, L + bw + 4, y + 15, U.fmt(w * 100, 1) + '%', { 'font-size': 10, fill: fg, 'font-weight': 600 });
        });
        var c = co[sel], w = price(c) * c.sh * c.f / tot;
        out.textContent = (lastMsg ? lastMsg + '\n' : '') +
          c.n + ': free-float market cap ₹' + U.fmt(price(c) * c.sh * c.f, 0) + ' crore = ' + U.fmt(w * 100, 1) + '% of the index.\n' +
          'A further 10% move in ' + c.n + ' alone would move the index by about ' + U.fmt(w * 10, 2) + '%.\n' +
          'Weight = price × shares × free-float factor ÷ total. Index = total free-float cap ÷ divisor.';
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
