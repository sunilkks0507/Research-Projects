/* LRU cache: hits, misses, evictions and hit rate for an access sequence. */
(function () {
  'use strict';
  var ITEMS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  VIZ['lru-cache'] = {
    title: 'LRU cache',
    caption: 'Click items to access them (or run a sequence): hits move to the front, misses load the item and evict the least recently used one.',
    mount: function (el) {
      var U = window.VIZU;
      var cap = 3, cache = [], hist = [], hits = 0, miss = 0, last = null, stopRun = null;
      var svg = U.svgRoot(el, 400, 170, 'Cache slots ordered from most to least recently used, and access history');
      var ctl = U.controls(el), ctl2 = U.controls(el), ctl3 = U.controls(el);
      var out = U.out(el);
      U.slider(ctl, { label: 'Capacity', min: 1, max: 8, value: cap, oninput: function (v) {
        cap = v; var ev = [];
        while (cache.length > cap) ev.push(cache.pop());
        last = ev.length ? { msg: 'Capacity cut to ' + cap + ': evicted ' + ev.join(', ') + ' (least recently used first).' } : null;
        draw();
      } });
      U.button(ctl, 'Reset', function () { halt(); reset(); draw(); });
      var lab = document.createElement('span'); lab.textContent = 'Access:'; ctl2.appendChild(lab);
      ITEMS.forEach(function (k) { U.button(ctl2, k, function () { halt(); access(k); draw(); }); });
      var l2 = document.createElement('label'); l2.textContent = 'Sequence ';
      var inp = document.createElement('input'); inp.type = 'text'; inp.className = 'input'; inp.style.width = '12em'; inp.value = 'A B C A D B E A F C';
      l2.appendChild(inp); ctl3.appendChild(l2);
      var bRun = U.button(ctl3, 'Run sequence', function () { if (stopRun) halt(); else run(); }, true);

      function reset() { cache = []; hist = []; hits = 0; miss = 0; last = null; }
      function access(k) {
        var i = cache.indexOf(k), ev = null;
        if (i >= 0) { cache.splice(i, 1); cache.unshift(k); hits++; }
        else { cache.unshift(k); miss++; if (cache.length > cap) ev = cache.pop(); }
        hist.push({ k: k, hit: i >= 0 }); if (hist.length > 40) hist.shift();
        last = { k: k, hit: i >= 0, ev: ev, pos: i };
      }
      function run() {
        var seq = String(inp.value).toUpperCase().split(/[^A-H]*/).filter(function (s) { return s && ITEMS.indexOf(s) >= 0; });
        if (!seq.length) { last = { msg: 'Type letters A–H, e.g. "A B C A D".' }; draw(); return; }
        reset(); var i = 0;
        if (U.reducedMotion()) { seq.forEach(access); draw(); return; }
        bRun.textContent = 'Stop';
        stopRun = U.every(650, function () { if (i >= seq.length) { halt(); return; } access(seq[i++]); draw(); });
      }
      function halt() { if (stopRun) stopRun(); stopRun = null; bRun.textContent = 'Run sequence'; }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), ok = U.color('ok'), bad = U.color('bad');
        var bw = Math.min(44, (392 - (cap - 1) * 6) / cap), x0 = (400 - (cap * bw + (cap - 1) * 6)) / 2;
        U.text(svg, 4, 16, 'most recent', { 'font-size': 11, fill: muted });
        U.text(svg, 396, 16, 'least recent → evicted next', { 'font-size': 11, fill: muted, 'text-anchor': 'end' });
        for (var i = 0; i < cap; i++) {
          var k = cache[i], x = x0 + i * (bw + 6), isLast = last && last.k === k && k;
          U.svg('rect', { x: x, y: 26, width: bw, height: 44, rx: 6, fill: k ? U.color('bg3') : 'none', stroke: isLast ? (last.hit ? ok : bad) : line, 'stroke-width': isLast ? 3 : 1.2, 'stroke-dasharray': k ? null : '4 3' }, svg);
          if (k) U.text(svg, x + bw / 2, 55, k, { 'font-size': 18, 'font-weight': 700, 'text-anchor': 'middle', fill: fg });
        }
        var msg = '';
        if (last && last.msg) msg = last.msg;
        else if (last) msg = 'Access ' + last.k + ': ' + (last.hit ? 'HIT — moved to the front.' : 'MISS — loaded from slow storage' + (last.ev ? ', evicted ' + last.ev + '.' : ', no eviction needed.'));
        U.text(svg, 200, 90, msg ? msg.replace(/ \(least.*$/, '') : 'Click A–H or run the sequence.', { 'font-size': 12, 'text-anchor': 'middle', fill: last && !last.msg ? (last.hit ? ok : bad) : muted, 'font-weight': 700 });
        U.text(svg, 4, 116, 'History (newest right):', { 'font-size': 11, fill: muted });
        var hs = hist.slice(-20), cw = 19;
        hs.forEach(function (h, j) {
          var x = 4 + j * cw;
          U.svg('rect', { x: x, y: 124, width: cw - 2, height: 22, rx: 3, fill: h.hit ? ok : bad, opacity: 0.85 }, svg);
          U.text(svg, x + (cw - 2) / 2, 140, h.k, { 'font-size': 12, 'text-anchor': 'middle', fill: U.color('bg'), 'font-weight': 700 });
        });
        U.text(svg, 4, 164, '■ hit', { 'font-size': 11, fill: ok });
        U.text(svg, 50, 164, '■ miss', { 'font-size': 11, fill: bad });
        var tot = hits + miss;
        out.textContent = (msg ? msg + '\n' : '') + 'Hits ' + hits + ' · misses ' + miss + ' · hit rate ' + (tot ? U.fmt(100 * hits / tot, 1) + '%' : '—') +
          ' · capacity ' + cap + '\nCache order: ' + (cache.length ? cache.join(' ') : '(empty)');
      }
      var offTheme = U.onTheme(draw);
      draw();
      return function () { halt(); offTheme(); };
    }
  };
})();
