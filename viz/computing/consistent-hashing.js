/* Consistent hashing ring vs naive hash mod N: how many keys move when servers join or leave. */
(function () {
  'use strict';
  function fnv(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0; }
    // murmur3 finaliser so short, similar strings spread evenly round the ring
    h ^= h >>> 16; h = mul(h, 0x85ebca6b); h ^= h >>> 13; h = mul(h, 0xc2b2ae35); h ^= h >>> 16;
    return h >>> 0;
  }
  function mul(a, b) { return ((a & 0xffff) * b + ((((a >>> 16) * b) & 0xffff) << 16)) >>> 0; } // 32-bit multiply without Math.imul
  var NKEYS = 30, VN = 8, TWO32 = 4294967296;
  var KEYS = []; for (var i = 1; i <= NKEYS; i++) KEYS.push('user:' + i);

  VIZ['consistent-hashing'] = {
    title: 'Consistent hashing ring',
    caption: 'Add or remove a server and count the keys that move: on the ring only about 1/N of keys move, while "hash mod N" reshuffles most of them.',
    mount: function (el) {
      var U = window.VIZU;
      var servers = [1, 2, 3], vnodes = false, moved = {}, msg = '';
      var svg = U.svgRoot(el, 400, 300, 'Hash ring with servers and keys');
      var ctl = U.controls(el);
      var out = U.out(el);
      var bAdd = U.button(ctl, 'Add server', function () {
        if (servers.length >= 6) return;
        var id = 1; while (servers.indexOf(id) >= 0) id++;
        change(servers.concat([id]), 'Added S' + id);
      }, true);
      var sel = U.select(ctl, 'Server', ['S1'], function () {});
      var bRem = U.button(ctl, 'Remove', function () {
        var id = +String(sel.value).slice(1);
        if (servers.length <= 1 || servers.indexOf(id) < 0) return;
        change(servers.filter(function (s) { return s !== id; }), 'Removed S' + id);
      });
      U.checkbox(ctl, 'Virtual nodes (' + VN + ' per server)', false, function (v) { vnodes = v; moved = {}; msg = v ? 'Each server now owns ' + VN + ' small arcs, which evens out the load.' : 'One point per server: arcs (and load) can be very uneven.'; draw(); });

      function points(list) {
        var p = [];
        list.forEach(function (s) { for (var v = 0; v < (vnodes ? VN : 1); v++) p.push({ s: s, h: fnv('10.0.0.' + s + (v ? '#' + v : '')) }); });
        return p.sort(function (a, b) { return a.h - b.h; });
      }
      function ringOwner(pts, h) { for (var i = 0; i < pts.length; i++) if (pts[i].h >= h) return pts[i].s; return pts[0].s; }
      function owners(list) {
        var pts = points(list), o = {};
        KEYS.forEach(function (k) { o[k] = ringOwner(pts, fnv(k)); });
        return o;
      }
      function modOwners(list) { var o = {}; KEYS.forEach(function (k) { o[k] = list[fnv(k) % list.length]; }); return o; }
      function change(next, what) {
        var a = owners(servers), b = owners(next), ma = modOwners(servers), mb = modOwners(next), n1 = 0, n2 = 0;
        moved = {};
        KEYS.forEach(function (k) { if (a[k] !== b[k]) { moved[k] = true; n1++; } if (ma[k] !== mb[k]) n2++; });
        msg = what + ' (' + servers.length + ' → ' + next.length + ' servers).\nKeys moved — consistent hashing: ' + n1 + ' of ' + NKEYS +
          ' · naive hash mod N: ' + n2 + ' of ' + NKEYS + '\n(Ideal is about ' + Math.round(NKEYS / Math.max(servers.length, next.length)) + ': only the keys of the changed server.)';
        servers = next.slice().sort(function (x, y) { return x - y; });
        draw();
      }
      function col(s) { return U.color('c' + (((s - 1) % 6) + 1)); }

      function draw() {
        U.clear(svg);
        var cx = 200, cy = 135, R = 105, fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), bg = U.color('bg2');
        U.svg('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: line, 'stroke-width': 6 }, svg);
        U.text(svg, cx, cy - 4, 'hash ring', { 'font-size': 12, 'text-anchor': 'middle', fill: muted });
        U.text(svg, cx, cy + 12, '0 … 2³²−1', { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
        function at(h, r) { var a = h / TWO32 * 2 * Math.PI - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
        var pts = points(servers), own = owners(servers), cnt = {};
        // arcs owned by each server point (from previous point to this one)
        pts.forEach(function (p, i) {
          var prev = pts[(i - 1 + pts.length) % pts.length].h, a0 = prev / TWO32 * 2 * Math.PI - Math.PI / 2, a1 = p.h / TWO32 * 2 * Math.PI - Math.PI / 2;
          if (a1 <= a0) a1 += 2 * Math.PI;
          if (pts.length === 1) { a0 = 0; a1 = 2 * Math.PI - 0.001; }
          var large = a1 - a0 > Math.PI ? 1 : 0;
          U.svg('path', { d: 'M' + (cx + R * Math.cos(a0)) + ' ' + (cy + R * Math.sin(a0)) + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + (cx + R * Math.cos(a1)) + ' ' + (cy + R * Math.sin(a1)), fill: 'none', stroke: col(p.s), 'stroke-width': 6, opacity: 0.55 }, svg);
        });
        KEYS.forEach(function (k) {
          var p = at(fnv(k), R - 16), s = own[k];
          cnt[s] = (cnt[s] || 0) + 1;
          U.svg('circle', { cx: p[0], cy: p[1], r: moved[k] ? 6 : 4.5, fill: col(s), stroke: moved[k] ? U.color('bad') : bg, 'stroke-width': moved[k] ? 2.5 : 1 }, svg);
        });
        pts.forEach(function (p) {
          var q = at(p.h, R), lq = at(p.h, R + 17);
          U.svg('rect', { x: q[0] - 6, y: q[1] - 6, width: 12, height: 12, fill: col(p.s), stroke: fg, 'stroke-width': 1, transform: 'rotate(45 ' + q[0] + ' ' + q[1] + ')' }, svg);
          if (!vnodes) U.text(svg, lq[0], lq[1] + 4, 'S' + p.s, { 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle', fill: col(p.s) });
        });
        servers.forEach(function (s, i) {
          var x = 8 + (i % 3) * 132, y = 266 + Math.floor(i / 3) * 18;
          U.svg('rect', { x: x, y: y - 10, width: 12, height: 12, fill: col(s), rx: 2 }, svg);
          U.text(svg, x + 17, y, 'S' + s + ': ' + (cnt[s] || 0) + ' keys', { 'font-size': 12 });
        });
        U.text(svg, 392, 16, '◆ server  ● key', { 'font-size': 11, 'text-anchor': 'end', fill: muted });
        U.text(svg, 392, 32, 'red ring = moved', { 'font-size': 11, 'text-anchor': 'end', fill: U.color('bad') });
        U.clear(sel);
        servers.forEach(function (s) { var o = document.createElement('option'); o.value = o.textContent = 'S' + s; sel.appendChild(o); });
        bAdd.disabled = servers.length >= 6; bRem.disabled = servers.length <= 1;
        out.textContent = msg || ('Each key belongs to the first server clockwise from its hash. ' + servers.length + ' servers, ' + NKEYS + ' keys.');
      }
      var offTheme = U.onTheme(draw);
      draw();
      return function () { offTheme(); };
    }
  };
})();
