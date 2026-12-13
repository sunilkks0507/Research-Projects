/* Packet routing: shortest paths (Dijkstra) over a small router network, with link failures and rerouting. */
(function () {
  'use strict';
  var NODES = {
    A: [40, 70], B: [135, 30], C: [120, 150], D: [235, 80],
    E: [215, 205], F: [335, 35], G: [330, 150], H: [365, 240]
  };
  var LINKS = [
    ['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10],
    ['D', 'E', 2], ['D', 'F', 6], ['D', 'G', 9], ['E', 'G', 3], ['F', 'G', 1], ['G', 'H', 2], ['E', 'H', 7], ['F', 'H', 9]
  ];
  function lid(l) { return l[0] + '-' + l[1]; }

  function dijkstra(src, dst, failed) {
    var dist = {}, prev = {}, done = {}, names = Object.keys(NODES);
    names.forEach(function (n) { dist[n] = Infinity; });
    dist[src] = 0;
    for (;;) {
      var u = null;
      names.forEach(function (n) { if (!done[n] && dist[n] < Infinity && (u === null || dist[n] < dist[u])) u = n; });
      if (u === null || u === dst) break;
      done[u] = true;
      LINKS.forEach(function (l) {
        if (failed[lid(l)]) return;
        var v = l[0] === u ? l[1] : (l[1] === u ? l[0] : null);
        if (v && !done[v] && dist[u] + l[2] < dist[v]) { dist[v] = dist[u] + l[2]; prev[v] = u; }
      });
    }
    if (dist[dst] === Infinity) return null;
    var path = [dst];
    while (path[0] !== src) path.unshift(prev[path[0]]);
    return { path: path, cost: dist[dst] };
  }

  VIZ['packet-routing'] = {
    title: 'Packet routing and rerouting',
    caption: 'Send a packet from A to H, then fail a link on its path (pick it or tap the line) and watch the routers find a new shortest path.',
    mount: function (el) {
      var U = window.VIZU;
      var svg = U.svgRoot(el, 400, 270, 'Network of eight routers with link costs and the current shortest path');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      var names = Object.keys(NODES);
      var src = 'A', dst = 'H', failed = {}, route = null, pkt = null, stopAnim = null, msg = '';
      var reduce = U.reducedMotion();

      var sSrc = U.select(ctl, 'From', names, function (v) { src = v; stop(); recompute(); }, src);
      var sDst = U.select(ctl, 'To', names, function (v) { dst = v; stop(); recompute(); }, dst);
      U.button(ctl, 'Send packet', send, true);
      var sLink = U.select(ctl2, 'Link', LINKS.map(function (l) { return { value: lid(l), label: l[0] + '–' + l[1] + ' (cost ' + l[2] + ')' }; }), function () {}, 'D-E');
      U.button(ctl2, 'Fail / restore link', function () { toggle(sLink.value); });
      U.button(ctl2, 'Fail a link on the path', function () {
        if (!route || route.path.length < 2) return;
        var i = Math.floor(route.path.length / 2) - (route.path.length % 2 ? 0 : 1);
        if (pkt) i = 0; // the link the packet is on right now
        var a = route.path[i], b = route.path[i + 1];
        LINKS.forEach(function (l) { if ((l[0] === a && l[1] === b) || (l[0] === b && l[1] === a)) toggle(lid(l)); });
      });
      U.button(ctl2, 'Restore all', function () { failed = {}; msg = 'All links restored.'; recompute(); });

      function toggle(id) {
        failed[id] = !failed[id];
        msg = 'Link ' + id.replace('-', '–') + (failed[id] ? ' failed. Routers recompute their tables.' : ' restored.');
        recompute();
      }
      function recompute() {
        var from = pkt ? pkt.at : src;
        route = from === dst ? { path: [dst], cost: 0 } : dijkstra(from, dst, failed);
        if (pkt) {
          if (!route) { msg += ' No route left — packet dropped at ' + from + '.'; stop(); }
          else { pkt.path = pkt.hist.concat(route.path.slice(1)); pkt.i = pkt.hist.length - 1; pkt.t = 0; }
        }
        draw();
      }
      function stop() { if (stopAnim) stopAnim(); stopAnim = null; pkt = null; }
      function send() {
        stop(); msg = '';
        route = dijkstra(src, dst, failed);
        if (!route) { msg = 'No route from ' + src + ' to ' + dst + '. Restore a link.'; draw(); return; }
        if (src === dst) { msg = 'Source and destination are the same router.'; draw(); return; }
        pkt = { at: src, hist: [src], path: route.path.slice(), i: 0, t: 0 };
        var dt = reduce ? 1 : 0.08;
        stopAnim = U.every(reduce ? 700 : 40, function () {
          if (!pkt) return;
          pkt.t += dt;
          if (pkt.t >= 1) {
            pkt.i++; pkt.t = 0; pkt.at = pkt.path[pkt.i]; pkt.hist.push(pkt.at);
            if (pkt.at === dst) { msg = 'Delivered to ' + dst + ' in ' + (pkt.hist.length - 1) + ' hops: ' + pkt.hist.join(' → ') + '.'; var r = route; stop(); route = r; draw(); return; }
            route = dijkstra(pkt.at, dst, failed);
            if (route) pkt.path = pkt.hist.concat(route.path.slice(1));
          }
          draw();
        });
        draw();
      }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), line = U.color('line'), acc = U.color('accent'), bad = U.color('bad'), muted = U.color('muted'), bg = U.color('bg2');
        var onPath = {};
        if (route) for (var i = 0; i < route.path.length - 1; i++) { onPath[route.path[i] + route.path[i + 1]] = onPath[route.path[i + 1] + route.path[i]] = true; }
        LINKS.forEach(function (l) {
          var a = NODES[l[0]], b = NODES[l[1]], id = lid(l), f = failed[id], p = onPath[l[0] + l[1]];
          var g = U.svg('g', { style: 'cursor:pointer' }, svg);
          U.svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: f ? bad : (p ? acc : muted), 'stroke-width': p ? 4 : 2, 'stroke-dasharray': f ? '5 4' : null, opacity: f ? 0.8 : 1 }, g);
          U.svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'transparent', 'stroke-width': 14 }, g);
          var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
          U.svg('circle', { cx: mx, cy: my, r: 9, fill: bg, stroke: line }, g);
          U.text(g, mx, my + 4, f ? '✕' : String(l[2]), { 'font-size': 11, 'text-anchor': 'middle', fill: f ? bad : fg });
          g.addEventListener('click', function () { toggle(id); });
        });
        names.forEach(function (n) {
          var p = NODES[n], hl = n === src || n === dst;
          U.svg('circle', { cx: p[0], cy: p[1], r: 15, fill: hl ? acc : U.color('bg3'), stroke: hl ? acc : fg, 'stroke-width': 1.5 }, svg);
          U.text(svg, p[0], p[1] + 5, n, { 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle', fill: hl ? U.color('bg') : fg });
        });
        if (pkt && pkt.i < pkt.path.length - 1) {
          var a = NODES[pkt.path[pkt.i]], b = NODES[pkt.path[pkt.i + 1]];
          U.svg('circle', { cx: a[0] + (b[0] - a[0]) * pkt.t, cy: a[1] + (b[1] - a[1]) * pkt.t, r: 7, fill: U.color('c2'), stroke: bg, 'stroke-width': 2 }, svg);
        }
        U.text(svg, 4, 264, 'Tap a link to fail it. Numbers are link costs.', { 'font-size': 11, fill: muted });
        var info = route ? 'Shortest path ' + route.path.join(' → ') + ' · hops ' + (route.path.length - 1) + ' · cost ' + route.cost
          : 'No route to ' + dst + '.';
        if (pkt) info = 'Packet at ' + pkt.at + ' (travelled ' + pkt.hist.join(' → ') + ')\nRemaining: ' + info;
        out.textContent = info + (msg ? '\n' + msg : '');
      }
      var offTheme = U.onTheme(draw);
      recompute();
      return function () { stop(); offTheme(); sSrc = sDst = null; };
    }
  };
})();
