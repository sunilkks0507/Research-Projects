/* Stylised Wyckoff accumulation / distribution schematics with stepped events. */
(function () {
  'use strict';
  var PATH = [[0, 92], [5, 80], [10, 66], [13, 58], [16, 64], [21, 24], [28, 58], [36, 30], [42, 46], [47, 34], [53, 52], [59, 36],
    [64, 16], [69, 30], [73, 40], [77, 64], [82, 50], [87, 66], [91, 60], [96, 80], [100, 88]];
  var PHASES = [['A', 9, 38], ['B', 38, 61], ['C', 61, 71], ['D', 71, 86], ['E', 86, 100]];
  var PH_TXT = {
    A: 'Phase A: the previous trend is stopped.', B: 'Phase B: a sideways range "builds the cause" while large players build or unload positions.',
    C: 'Phase C: a test of the range edge (spring or upthrust) checks who is left.', D: 'Phase D: price trends inside the range toward the breakout side.',
    E: 'Phase E: price leaves the range and the new trend runs.'
  };
  var SCH = {
    acc: { name: 'Accumulation', ev: [
      [3, 'PS', 'Preliminary support: the first real buying after a long fall. The decline begins to slow.'],
      [5, 'SC', 'Selling climax: panic selling on heavy volume, absorbed by large buyers. Often marks the range low.'],
      [6, 'AR', 'Automatic rally: selling dries up and price bounces sharply. Its high sets the top of the range.'],
      [7, 'ST', 'Secondary test: price revisits the climax area on lower volume to check that selling has eased.'],
      [12, 'Spring', 'Spring: a brief dip below support that quickly reverses, shaking out weak holders. Not every range has one.'],
      [13, 'Test', 'Test: price retests the spring area on low volume. Holding above it suggests supply is exhausted.'],
      [15, 'SOS', 'Sign of strength: a strong rally on rising volume up to or through the top of the range.'],
      [16, 'LPS', 'Last point of support: a shallow pullback on light volume after the SOS, before markup begins.']
    ] },
    dist: { name: 'Distribution', ev: [
      [3, 'PSY', 'Preliminary supply: the first heavy selling after a long rise. The advance begins to slow.'],
      [5, 'BC', 'Buying climax: euphoric buying on heavy volume while large holders sell into it. Often marks the range high.'],
      [6, 'AR', 'Automatic reaction: buying dries up and price drops sharply. Its low sets the bottom of the range.'],
      [7, 'ST', 'Secondary test: price revisits the climax area on lower volume and fails to push higher.'],
      [12, 'UTAD', 'Upthrust after distribution: a brief push above resistance that fails and falls back, trapping late buyers.'],
      [15, 'SOW', 'Sign of weakness: a sharp fall on rising volume down to or through the bottom of the range.'],
      [16, 'LPSY', 'Last point of supply: a weak, low-volume rally after the SOW that fails below resistance, before markdown.']
    ] }
  };
  VIZ['wyckoff-schematic'] = {
    title: 'Wyckoff accumulation and distribution',
    caption: 'Switch between accumulation and distribution, then step through each labelled event and phase.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { k: 'acc', i: -1 };
      var W = 360, H = 240, L = 8, R = 8, T = 30, B = 14;
      var svg = U.svgRoot(el, W, H, 'Stylised Wyckoff schematic with phases A to E and labelled events');
      svg.style.maxWidth = '680px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.select(c, 'Schematic', [{ value: 'acc', label: 'Accumulation' }, { value: 'dist', label: 'Distribution' }], function (v) { st.k = v; st.i = -1; draw(); }, 'acc');
      U.button(c, '◀ Prev', function () { st.i = Math.max(-1, st.i - 1); draw(); });
      U.button(c, 'Next event ▶', function () { var n = SCH[st.k].ev.length; st.i = st.i + 1 >= n ? -1 : st.i + 1; draw(); }, true);
      var out = U.out(el);

      function draw() {
        U.clear(svg);
        var s = SCH[st.k], inv = st.k === 'dist';
        var X = U.scale(0, 100, L, W - R), Y = U.scale(0, 100, H - B, T);
        var py = function (p) { return Y(inv ? 100 - p[1] : p[1]); };
        var fg = U.color('fg'), mu = U.color('muted'), ac = U.color('accent');
        var cur = st.i >= 0 ? s.ev[st.i] : null, curX = cur ? PATH[cur[0]][0] : -1;
        PHASES.forEach(function (p, j) {
          var on = cur && curX >= p[1] && curX < p[2] + (p[0] === 'E' ? 1 : 0);
          U.svg('rect', { x: X(p[1]), y: T - 14, width: X(p[2]) - X(p[1]), height: H - B - T + 14,
            fill: on ? ac : j % 2 ? U.color('bg3') : U.color('bg2'), opacity: on ? 0.16 : 1 }, svg);
          U.text(svg, (X(p[1]) + X(p[2])) / 2, T - 4, 'Phase ' + p[0], { 'text-anchor': 'middle', 'font-size': 9, fill: on ? fg : mu, 'font-weight': on ? 700 : 400 });
        });
        var sup = inv ? 100 - 58 : 24, res = inv ? 100 - 24 : 58;
        [sup, res].forEach(function (r) {
          U.svg('line', { x1: X(20), x2: X(86), y1: Y(r), y2: Y(r), stroke: mu, 'stroke-dasharray': '4 3', 'stroke-width': 0.8 }, svg);
        });
        U.text(svg, X(44), Y(res) - 3, 'resistance', { 'font-size': 8.5, fill: mu, 'text-anchor': 'middle' });
        U.text(svg, X(44), Y(sup) + 9, 'support', { 'font-size': 8.5, fill: mu, 'text-anchor': 'middle' });
        U.svg('polyline', { points: PATH.map(function (p) { return X(p[0]).toFixed(1) + ',' + py(p).toFixed(1); }).join(' '),
          fill: 'none', stroke: fg, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, svg);
        s.ev.forEach(function (e, j) {
          var p = PATH[e[0]], x = X(p[0]), y = py(p), on = j === st.i;
          var prev = py(PATH[e[0] - 1]), next = py(PATH[e[0] + 1]);
          var low = y > prev && y > next; // a trough on screen
          U.svg('circle', { cx: x, cy: y, r: on ? 6 : 3.2, fill: on ? ac : U.color('bg2'), stroke: on ? fg : ac, 'stroke-width': 1.5 }, svg);
          U.text(svg, x, low ? y + 15 : y - 8, e[1], { 'text-anchor': 'middle', 'font-size': on ? 11 : 9, 'font-weight': on ? 700 : 600, fill: on ? fg : ac });
        });
        U.text(svg, X(2), inv ? Y(4) : Y(96), inv ? 'uptrend in' : 'downtrend in', { 'font-size': 8.5, fill: mu });
        U.text(svg, X(98), inv ? Y(10) : Y(92), inv ? 'markdown →' : 'markup →', { 'font-size': 8.5, fill: mu, 'text-anchor': 'end' });
        if (!cur) {
          out.textContent = s.name + ' schematic (stylised; real charts are messier).\nPress "Next event" to walk through ' +
            s.ev.map(function (e) { return e[1]; }).join(', ') + '.';
        } else {
          var ph = PHASES.filter(function (p) { return curX >= p[1] && curX <= p[2]; })[0];
          out.textContent = (st.i + 1) + '/' + s.ev.length + ' · ' + cur[2] + '\n' + (ph ? PH_TXT[ph[0]] : '');
        }
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
