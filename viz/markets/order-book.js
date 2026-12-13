/* Toy limit order book with price-time matching, partial fills and a trades tape. */
(function () {
  'use strict';
  function init() {
    return {
      asks: [[100.05, 120], [100.10, 250], [100.15, 180], [100.20, 400], [100.25, 300], [100.30, 500]],
      bids: [[99.95, 150], [99.90, 220], [99.85, 300], [99.80, 260], [99.75, 450], [99.70, 500]]
    };
  }
  VIZ['order-book'] = {
    title: 'Order book and order matching',
    caption: 'Place a market or limit order and see which resting orders it trades against, what is left over, and how the spread changes.',
    mount: function (el) {
      var U = window.VIZU;
      var book = init(), tape = [], last = { msg: 'Book ready. Choose side, type, price and quantity, then place an order.', hit: {} };
      var st = { side: 'buy', type: 'limit', p: 100.1, q: 300 }, seed = 11;
      var W = 360, H = 232, RH = 15, MID = 128;
      var svg = U.svgRoot(el, W, H, 'Order book ladder with bids and asks');
      svg.style.maxWidth = '560px'; svg.style.margin = '0 auto';
      var c1 = U.controls(el), c2 = U.controls(el);
      U.select(c1, 'Side', [{ value: 'buy', label: 'Buy' }, { value: 'sell', label: 'Sell' }], function (v) { st.side = v; }, 'buy');
      var sPrice;
      U.select(c1, 'Type', [{ value: 'limit', label: 'Limit' }, { value: 'market', label: 'Market' }], function (v) { st.type = v; sPrice.disabled = v === 'market'; }, 'limit');
      sPrice = U.slider(c1, { label: 'Limit price', min: 99.5, max: 100.5, step: 0.05, value: st.p, format: function (v) { return '₹' + v.toFixed(2); }, oninput: function (v) { st.p = Math.round(v * 20) / 20; } });
      U.slider(c2, { label: 'Quantity', min: 10, max: 1500, step: 10, value: st.q, format: function (v) { return U.fmt(v, 0); }, oninput: function (v) { st.q = v; } });
      U.button(c2, 'Place order', place, true);
      U.button(c2, 'Add random orders', addRandom);
      U.button(c2, 'Reset', function () { book = init(); tape = []; last = { msg: 'Book reset.', hit: {} }; draw(); });
      var out = U.out(el);

      function key(p) { return p.toFixed(2); }
      function addLevel(levels, p, q, desc) {
        for (var i = 0; i < levels.length; i++) {
          if (Math.abs(levels[i][0] - p) < 1e-6) { levels[i][1] += q; return; }
          if (desc ? p > levels[i][0] : p < levels[i][0]) { levels.splice(i, 0, [p, q]); return; }
        }
        levels.push([p, q]);
      }
      function place() {
        var buy = st.side === 'buy', opp = buy ? book.asks : book.bids, left = st.q, filled = 0, cost = 0, hit = {};
        var lim = st.type === 'market' ? null : st.p;
        while (left > 0 && opp.length && (lim === null || (buy ? opp[0][0] <= lim + 1e-9 : opp[0][0] >= lim - 1e-9))) {
          var lv = opp[0], q = Math.min(left, lv[1]);
          lv[1] -= q; left -= q; filled += q; cost += q * lv[0]; hit[key(lv[0])] = 1;
          tape.unshift((buy ? 'BUY  ' : 'SELL ') + U.fmt(q, 0) + ' @ ₹' + lv[0].toFixed(2));
          if (lv[1] <= 0) opp.shift();
        }
        tape = tape.slice(0, 6);
        var name = (buy ? 'Buy ' : 'Sell ') + U.fmt(st.q, 0) + (lim === null ? ' at market' : ' limit ₹' + lim.toFixed(2));
        var msg = name + ': ';
        if (filled) msg += 'filled ' + U.fmt(filled, 0) + ' at avg ₹' + (cost / filled).toFixed(2) + (left ? ' (partial fill)' : ' (fully filled)');
        else msg += 'no match';
        if (left > 0) {
          if (lim === null) msg += '. ' + U.fmt(left, 0) + ' unfilled: no more opposite orders, so the rest is cancelled.';
          else { addLevel(buy ? book.bids : book.asks, lim, left, buy); hit[key(lim)] = 2; msg += '. ' + U.fmt(left, 0) + ' now rests on the book at ₹' + lim.toFixed(2) + '.'; }
        }
        last = { msg: msg, hit: hit };
        draw();
      }
      function addRandom() {
        var r = U.rng(seed = (seed * 31 + 7) % 1000003), bb = book.bids.length ? book.bids[0][0] : 99.95, ba = book.asks.length ? book.asks[0][0] : 100.05;
        for (var i = 0; i < 4; i++) {
          var q = 50 + Math.round(r() * 30) * 10, off = (1 + Math.floor(r() * 5)) * 0.05;
          if (i % 2) addLevel(book.asks, Math.round((Math.max(ba, bb + 0.05) + off - 0.05) * 20) / 20, q, false);
          else addLevel(book.bids, Math.round((Math.min(bb, ba - 0.05) - off + 0.05) * 20) / 20, q, true);
        }
        last = { msg: 'Four new limit orders joined the book (no trades: they do not cross the spread).', hit: {} };
        draw();
      }
      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted'), ok = U.color('ok'), bad = U.color('bad'), ln = U.color('line');
        var asks = book.asks.slice(0, 6), bids = book.bids.slice(0, 6), mx = 1, i;
        asks.concat(bids).forEach(function (l) { mx = Math.max(mx, l[1]); });
        var cx = W / 2, half = cx - 40;
        U.text(svg, cx - 34, 12, 'Bids (buyers)', { 'text-anchor': 'end', 'font-size': 10, fill: ok, 'font-weight': 600 });
        U.text(svg, cx, 12, 'Price', { 'text-anchor': 'middle', 'font-size': 10, fill: mu });
        U.text(svg, cx + 34, 12, 'Asks (sellers)', { 'font-size': 10, fill: bad, 'font-weight': 600 });
        function row(y, l, isAsk) {
          var h = last.hit[key(l[0])];
          if (h) U.svg('rect', { x: 2, y: y - 11, width: W - 4, height: RH - 1, rx: 3, fill: U.color('warn'), opacity: 0.18 }, svg);
          var w = half * l[1] / mx;
          U.svg('rect', { x: isAsk ? cx + 30 : cx - 30 - w, y: y - 10, width: w, height: RH - 4, rx: 2, fill: isAsk ? bad : ok, opacity: 0.35 }, svg);
          U.text(svg, cx, y, '₹' + l[0].toFixed(2), { 'text-anchor': 'middle', 'font-size': 10, fill: fg, 'font-variant-numeric': 'tabular-nums' });
          U.text(svg, isAsk ? cx + 34 : cx - 34, y, U.fmt(l[1], 0), { 'text-anchor': isAsk ? 'start' : 'end', 'font-size': 10, fill: fg });
        }
        for (i = 0; i < asks.length; i++) row(MID - 8 - i * RH, asks[i], true);
        for (i = 0; i < bids.length; i++) row(MID + 16 + i * RH, bids[i], false);
        var bb = bids.length ? bids[0][0] : null, ba = asks.length ? asks[0][0] : null;
        U.svg('line', { x1: 6, x2: W - 6, y1: MID, y2: MID, stroke: ln }, svg);
        var sp = bb !== null && ba !== null ? 'spread ₹' + (ba - bb).toFixed(2) : 'one side empty';
        var lab = U.text(svg, cx, MID + 4, sp, { 'text-anchor': 'middle', 'font-size': 9.5, fill: U.color('accent'), 'font-weight': 700 });
        var bg = U.svg('rect', { x: cx - 46, y: MID - 6, width: 92, height: 12, rx: 6, fill: U.color('bg2') }, null);
        svg.insertBefore(bg, lab);
        out.textContent = last.msg + '\n' +
          'Best bid ' + (bb !== null ? '₹' + bb.toFixed(2) : '—') + ' · best ask ' + (ba !== null ? '₹' + ba.toFixed(2) : '—') + ' · ' + sp + '\n' +
          'Trades tape (latest first):\n' + (tape.length ? tape.join('\n') : '(no trades yet)');
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
