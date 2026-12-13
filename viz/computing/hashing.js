/* Hash table with separate chaining: hash → bucket, collisions, load factor, resize and rehash. */
(function () {
  'use strict';
  var WORDS = ['cat', 'dog', 'act', 'tac', 'apple', 'mango', 'kiwi', 'lemon', 'pear', 'plum', 'fig', 'lime', 'date', 'grape', 'peach', 'melon', 'berry', 'olive', 'guava', 'papaya'];
  function sumHash(s) { var h = 0; for (var i = 0; i < s.length; i++) h += s.charCodeAt(i); return h; }
  function fnv(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0; // h * 16777619 mod 2^32
    }
    return h >>> 0;
  }

  VIZ['hashing'] = {
    title: 'Hash table with chaining',
    caption: 'Add keys and see which bucket each lands in; try "cat", "act" and "tac" with the simple sum hash, watch the load factor, then double the buckets.',
    mount: function (el) {
      var U = window.VIZU;
      var m = 8, keys = [], fn = 'sum', hl = null, hlFound = false, msg = '', wi = 0;
      var svg = U.svgRoot(el, 400, 200, 'Hash table buckets with chained keys');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      var lab = document.createElement('label'); lab.textContent = 'Key ';
      var inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 16; inp.value = 'cat'; inp.className = 'input'; inp.style.width = '7em';
      lab.appendChild(inp); ctl.appendChild(lab);
      U.button(ctl, 'Insert', function () { insert(inp.value); }, true);
      U.button(ctl, 'Look up', function () { lookup(inp.value); });
      U.button(ctl, 'Insert next word', function () { insert(WORDS[wi++ % WORDS.length]); });
      U.select(ctl2, 'Hash', [{ value: 'sum', label: 'Sum of char codes' }, { value: 'fnv', label: 'FNV-1a (32-bit)' }], function (v) { fn = v; hl = null; msg = 'Switched hash function; keys re-bucketed.'; draw(); }, 'sum');
      var bRes = U.button(ctl2, 'Resize ×2 (rehash)', function () {
        if (m >= 32) { msg = 'Max 32 buckets in this demo.'; draw(); return; }
        m *= 2; hl = null; msg = 'Doubled to ' + m + ' buckets. Every key was rehashed: index = hash mod ' + m + ', so many keys moved.'; draw();
      });
      U.button(ctl2, 'Clear', function () { keys = []; m = 8; hl = null; msg = 'Cleared, back to 8 buckets.'; draw(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') insert(inp.value); });

      function h(s) { return fn === 'sum' ? sumHash(s) : fnv(s); }
      function explain(s) {
        var v = h(s);
        if (fn === 'sum') {
          var parts = []; for (var i = 0; i < s.length && i < 6; i++) parts.push(s.charCodeAt(i));
          return 'h("' + s + '") = ' + parts.join('+') + (s.length > 6 ? '+…' : '') + ' = ' + v + '; ' + v + ' mod ' + m + ' = ' + (v % m);
        }
        return 'FNV-1a("' + s + '") = ' + v + '; ' + v + ' mod ' + m + ' = ' + (v % m);
      }
      function clean(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, '').slice(0, 16); }
      function insert(s) {
        s = clean(s);
        if (!s) { msg = 'Type a key first.'; draw(); return; }
        hl = s; hlFound = true;
        if (keys.indexOf(s) >= 0) { msg = '"' + s + '" is already in the table. ' + explain(s); draw(); return; }
        if (keys.length >= 40) { msg = 'Table holds at most 40 keys in this demo.'; draw(); return; }
        var b = h(s) % m, before = keys.filter(function (k) { return h(k) % m === b; }).length;
        keys.push(s);
        msg = explain(s) + (before ? '\nCollision: bucket ' + b + ' already had ' + before + ' key(s); "' + s + '" is appended to its chain.' : '\nBucket ' + b + ' was empty.');
        draw();
      }
      function lookup(s) {
        s = clean(s);
        if (!s) { msg = 'Type a key first.'; draw(); return; }
        var b = h(s) % m, chain = keys.filter(function (k) { return h(k) % m === b; }), i = chain.indexOf(s);
        hl = s; hlFound = i >= 0;
        msg = explain(s) + '\nWalked bucket ' + b + '\'s chain: ' + (i >= 0 ? 'found after ' + (i + 1) + ' comparison(s).' : 'not found after ' + chain.length + ' comparison(s).');
        draw();
      }

      function draw() {
        var RH = m > 16 ? 16 : (m > 8 ? 21 : 27), H = 8 + m * RH + 4, fs = m > 16 ? 11 : (m > 8 ? 12 : 14);
        svg.setAttribute('viewBox', '0 0 400 ' + H);
        U.clear(svg);
        var fg = U.color('fg'), line = U.color('line'), muted = U.color('muted'), acc = U.color('accent');
        var buckets = []; for (var b = 0; b < m; b++) buckets.push([]);
        keys.forEach(function (k) { buckets[h(k) % m].push(k); });
        var hb = hl != null ? h(hl) % m : -1;
        var longest = 0;
        buckets.forEach(function (ch, i) {
          longest = Math.max(longest, ch.length);
          var y = 6 + i * RH;
          U.svg('rect', { x: 2, y: y, width: 32, height: RH - 3, rx: 3, fill: i === hb ? U.color('accent-soft') : U.color('bg3'), stroke: i === hb ? acc : line }, svg);
          U.text(svg, 18, y + RH / 2 + 3, String(i), { 'font-size': fs - 1, 'text-anchor': 'middle', fill: muted });
          var x = 42;
          ch.forEach(function (k, j) {
            if (x > 352) return;
            if (j && x > 330 && ch.length - j > 0) { U.text(svg, x, y + RH / 2 + 2, '+' + (ch.length - j), { 'font-size': fs, fill: muted }); x = 999; return; }
            var lbl = k.length > 7 ? k.slice(0, 6) + '…' : k, w = Math.max(30, lbl.length * (fs * 0.62) + 10);
            if (j) U.svg('line', { x1: x - 8, y1: y + RH / 2 - 1, x2: x, y2: y + RH / 2 - 1, stroke: muted }, svg);
            var me = k === hl;
            U.svg('rect', { x: x, y: y, width: w, height: RH - 3, rx: 4, fill: me ? (hlFound ? acc : U.color('bad')) : U.color('bg2'), stroke: ch.length > 1 ? U.color('warn') : line, 'stroke-width': ch.length > 1 ? 1.5 : 1 }, svg);
            U.text(svg, x + w / 2, y + RH / 2 + 3, lbl, { 'font-size': fs, 'text-anchor': 'middle', fill: me ? U.color('bg') : fg });
            x += w + 10;
          });
        });
        var used = buckets.filter(function (c) { return c.length; }).length;
        out.textContent = (msg ? msg + '\n' : '') + 'Keys ' + keys.length + ' · buckets ' + m + ' · load factor ' + U.fmt(keys.length / m, 2) +
          ' · empty buckets ' + (m - used) + ' · longest chain ' + longest + (keys.length / m > 0.75 ? '\nLoad factor above 0.75 — many tables resize here.' : '');
        bRes.disabled = m >= 32;
      }
      var offTheme = U.onTheme(draw);
      ['cat', 'dog', 'act', 'apple', 'kiwi'].forEach(function (k) { keys.push(k); });
      msg = 'Five keys loaded. Note "cat" and "act" share a bucket with the sum hash.';
      draw();
      return function () { offTheme(); };
    }
  };
})();
