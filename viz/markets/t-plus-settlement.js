/* Stepped walk-through of a T+1 equity trade from order to demat credit. */
(function () {
  'use strict';
  var ACT = [['You', '(buyer)'], ['Your', 'broker'], ['Stock', 'exchange'], ['Clearing', 'corporation'], ['Depository', '/ demat']];
  // [day, title, explanation, highlighted actors, arrows [from, to, label]]
  var STEPS = [
    ['T', 'Order placed', 'During market hours you place a buy order through your broker. The broker checks you have the money (or margin) and sends the order to the exchange.', [0, 1], [[0, 1, 'order'], [1, 2, 'order']]],
    ['T', 'Exchange match', 'The exchange matches your buy order with someone\'s sell order on price and then time priority. The trade is now done at a fixed price.', [2], [[2, 1, 'trade confirmed']]],
    ['T', 'Contract note', 'Your broker sends you a contract note: the record of what you bought, at what price, and the charges and taxes.', [1, 0], [[1, 0, 'contract note']]],
    ['T', 'Obligations worked out', 'The clearing corporation steps in between buyer and seller and nets all trades to work out who owes money and who owes shares. Neither side has to trust the other.', [3], [[2, 3, 'trades']]],
    ['T+1', 'Pay-in', 'Next working day: brokers pay in the money owed by buyers, and the shares owed by sellers move from their demat accounts, to the clearing corporation.', [1, 3, 4], [[1, 3, '₹ funds'], [4, 3, 'seller\'s shares']]],
    ['T+1', 'Pay-out', 'The clearing corporation pays out: shares go towards the buyers\' side through the depository, and money goes to the sellers\' brokers.', [3, 4], [[3, 4, 'shares']]],
    ['T+1', 'Shares in your demat', 'The shares are credited to your demat account, normally by the end of T+1. You now hold them. India moved to T+1 in phases and completed it in January 2023.', [4, 0], [[4, 0, 'credited to you']]]
  ];
  VIZ['t-plus-settlement'] = {
    title: 'T+1 settlement, step by step',
    caption: 'Press Next (or Play) to follow a share purchase from your order on trade day T to your demat account on T+1.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { i: 0 }, stopPlay = null;
      var W = 360, H = 240;
      var uid = 'tp' + Math.floor(Math.random() * 1e9);
      var svg = U.svgRoot(el, W, H, 'Timeline of a T+1 trade settlement');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.button(c, '◀ Prev', function () { stop(); go(st.i - 1); });
      U.button(c, 'Next ▶', function () { stop(); go(st.i + 1); }, true);
      var bPlay = U.button(c, 'Play', function () { if (stopPlay) stop(); else play(); });
      U.button(c, 'Restart', function () { stop(); go(0); });
      var out = U.out(el);

      function go(i) { st.i = Math.max(0, Math.min(STEPS.length - 1, i)); draw(); }
      function play() {
        if (st.i >= STEPS.length - 1) go(0);
        bPlay.textContent = 'Pause';
        stopPlay = U.every(U.reducedMotion() ? 3500 : 2600, function () { if (st.i >= STEPS.length - 1) stop(); else go(st.i + 1); });
      }
      function stop() { if (stopPlay) { stopPlay(); stopPlay = null; } bPlay.textContent = 'Play'; }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted'), ac = U.color('accent'), ln = U.color('line'), s = STEPS[st.i];
        var defs = U.svg('defs', null, svg);
        var mk = U.svg('marker', { id: uid + 'm', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
        U.svg('path', { d: 'M0,0 L10,5 L0,10 z', fill: ac }, mk);
        // timeline
        var tx = function (i) { return 24 + i * 52; };
        U.svg('rect', { x: 4, y: 4, width: tx(3) + 22, height: 46, rx: 6, fill: U.color('bg3') }, svg);
        U.svg('rect', { x: tx(4) - 24, y: 4, width: W - tx(4) + 20, height: 46, rx: 6, fill: U.color('bg3') }, svg);
        U.text(svg, 10, 16, 'T = trade day', { 'font-size': 9, fill: mu });
        U.text(svg, tx(4) - 18, 16, 'T+1 = next working day', { 'font-size': 9, fill: mu });
        U.svg('line', { x1: tx(0), x2: tx(6), y1: 32, y2: 32, stroke: ln, 'stroke-width': 2 }, svg);
        STEPS.forEach(function (p, i) {
          var done = i <= st.i;
          U.svg('circle', { cx: tx(i), cy: 32, r: i === st.i ? 8 : 5.5, fill: done ? ac : U.color('bg2'), stroke: ac, 'stroke-width': 1.5 }, svg);
          U.text(svg, tx(i), 35.5, String(i + 1), { 'text-anchor': 'middle', 'font-size': i === st.i ? 9.5 : 7.5, fill: done ? U.color('bg2') : ac, 'font-weight': 700 });
        });
        U.text(svg, W / 2, 70, 'Step ' + (st.i + 1) + ' (' + s[0] + '): ' + s[1], { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: fg });
        // actors
        var bw = 64, gap = (W - 8 - bw * 5) / 4, by = 140, bh = 34;
        var bx = function (i) { return 4 + i * (bw + gap); };
        ACT.forEach(function (a, i) {
          var on = s[3].indexOf(i) >= 0;
          U.svg('rect', { x: bx(i), y: by, width: bw, height: bh, rx: 7, fill: on ? ac : U.color('bg2'), 'fill-opacity': on ? 0.18 : 1, stroke: on ? ac : ln, 'stroke-width': on ? 2 : 1 }, svg);
          U.text(svg, bx(i) + bw / 2, by + 14, a[0], { 'text-anchor': 'middle', 'font-size': 10.5, fill: fg, 'font-weight': on ? 700 : 400 });
          U.text(svg, bx(i) + bw / 2, by + 26, a[1], { 'text-anchor': 'middle', 'font-size': 9.5, fill: on ? fg : mu });
        });
        // arrows: left→right above the boxes, right→left below
        s[4].forEach(function (a, k) {
          var x1 = bx(a[0]) + bw / 2, x2 = bx(a[1]) + bw / 2, fwd = x2 > x1, span = Math.abs(a[1] - a[0]);
          var y = fwd ? by - 2 : by + bh + 2, hgt = (14 + span * 8) * (fwd ? -1 : 1);
          var shift = s[4].length > 1 ? (k ? 8 : -8) : 0;
          x1 += shift; x2 += shift;
          var d = 'M' + x1 + ',' + y + ' Q' + (x1 + x2) / 2 + ',' + (y + hgt * 2) + ' ' + x2 + ',' + y;
          U.svg('path', { d: d, fill: 'none', stroke: ac, 'stroke-width': 2, 'marker-end': 'url(#' + uid + 'm)' }, svg);
          var lx = (x1 + x2) / 2, ly = y + hgt + (fwd ? -4 : 12);
          U.text(svg, lx, ly, a[2], { 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 600, fill: fg });
          if (!U.reducedMotion()) {
            var dot = U.svg('circle', { r: 4, fill: U.color('c2') }, svg);
            var am = U.svg('animateMotion', { dur: '1.4s', begin: 'indefinite', fill: 'freeze', path: d }, dot);
            if (am.beginElement) am.beginElement();
          }
        });
        out.textContent = s[2];
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { stop(); off(); };
    }
  };
})();
