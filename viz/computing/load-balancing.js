/* Load balancing: requests to 4 servers of different speeds under round-robin, random, least-connections, weighted. */
(function () {
  'use strict';
  var RATES = [4, 3, 2, 1]; // requests per second each server can finish on average
  var INFO = {
    rr: 'Round-robin: next server in turn. Ignores speed, so the slowest server gets 1/4 of traffic and falls behind.',
    random: 'Random: each request picks any server. Like round-robin on average, with extra bunching.',
    least: 'Least connections: send to the server with the fewest requests in flight. Adapts to speed automatically.',
    weighted: 'Weighted round-robin (4:3:2:1, matching speeds): faster servers get proportionally more requests.'
  };

  VIZ['load-balancing'] = {
    title: 'Load balancing strategies',
    caption: 'Press Start, then switch strategy: watch the slow server\'s queue explode under round-robin and settle under least-connections or weighted.',
    mount: function (el) {
      var U = window.VIZU;
      var algo = 'rr', lambda = 7, rnd, t, servers, rrI, cw, done, stop = null;
      var svg = U.svgRoot(el, 400, 230, 'Queues and response times of four servers');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      U.select(ctl, 'Strategy', [
        { value: 'rr', label: 'Round-robin' }, { value: 'random', label: 'Random' },
        { value: 'least', label: 'Least connections' }, { value: 'weighted', label: 'Weighted round-robin' }
      ], function (v) { algo = v; draw(); }, algo);
      U.slider(ctl, { label: 'Arrivals', min: 1, max: 10, value: lambda, format: function (v) { return v + '/s'; }, oninput: function (v) { lambda = v; draw(); } });
      var bRun = U.button(ctl2, 'Start', function () { if (stop) halt(); else start(); }, true);
      U.button(ctl2, 'Step 1 s', function () { for (var i = 0; i < 10; i++) tick(); draw(); });
      U.button(ctl2, 'Reset', function () { reset(); draw(); });

      function reset() {
        rnd = U.rng(11); t = 0; rrI = -1; cw = [0, 0, 0, 0]; done = [];
        servers = RATES.map(function (r) { return { rate: r, q: [], left: 0, served: 0, resp: [] }; });
      }
      function poisson(mean) { var L = Math.exp(-mean), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
      function expo(rate) { return -Math.log(1 - rnd()) / rate; }
      function pick() {
        var i, best;
        if (algo === 'rr') { rrI = (rrI + 1) % 4; return rrI; }
        if (algo === 'random') return Math.floor(rnd() * 4);
        if (algo === 'least') {
          best = []; var min = Infinity;
          servers.forEach(function (s, j) { var c = s.q.length; if (c < min) { min = c; best = [j]; } else if (c === min) best.push(j); });
          return best[Math.floor(rnd() * best.length)];
        }
        var tot = 0; best = 0;
        for (i = 0; i < 4; i++) { cw[i] += RATES[i]; tot += RATES[i]; if (cw[i] > cw[best]) best = i; }
        cw[best] -= tot; return best;
      }
      function tick() { // advances 0.1 s of simulated time
        var dt = 0.1, n = poisson(lambda * dt);
        for (var k = 0; k < n; k++) {
          var s = servers[pick()];
          if (s.q.length < 500) { s.q.push(t + rnd() * dt); if (s.q.length === 1) s.left = expo(s.rate); }
        }
        t += dt;
        servers.forEach(function (s) {
          var budget = dt;
          while (s.q.length && budget > 0) {
            if (s.left > budget) { s.left -= budget; break; }
            budget -= s.left;
            var r = Math.max(0.01, t - budget - s.q.shift());
            s.served++; s.resp.push(r); if (s.resp.length > 40) s.resp.shift();
            done.push(r); if (done.length > 200) done.shift();
            s.left = s.q.length ? expo(s.rate) : 0;
          }
        });
      }
      function avg(a) { if (!a.length) return 0; var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; }
      function start() {
        bRun.textContent = 'Stop';
        stop = U.every(U.reducedMotion() ? 1000 : 100, function () { var reps = U.reducedMotion() ? 10 : 1; for (var i = 0; i < reps; i++) tick(); draw(); });
      }
      function halt() { if (stop) stop(); stop = null; bRun.textContent = 'Start'; }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), maxQ = 30, X0 = 92, BW = 300;
        U.text(svg, 4, 14, 'Load balancer → ' + lambda + ' requests/s in, capacity ' + RATES.reduce(function (a, b) { return a + b; }) + '/s total', { 'font-size': 11, fill: muted });
        servers.forEach(function (s, i) {
          var y = 26 + i * 48, ql = s.q.length, a = avg(s.resp);
          var col = ql > 15 ? U.color('bad') : (ql > 6 ? U.color('warn') : U.color('ok'));
          U.text(svg, 4, y + 15, 'S' + (i + 1), { 'font-size': 13, 'font-weight': 700 });
          U.text(svg, 28, y + 15, s.rate + '/s', { 'font-size': 11, fill: muted });
          U.svg('rect', { x: X0, y: y + 2, width: BW, height: 18, rx: 3, fill: U.color('bg3'), stroke: line }, svg);
          for (var j = 0; j < Math.min(ql, maxQ); j++) U.svg('rect', { x: X0 + 2 + j * (BW - 4) / maxQ, y: y + 4, width: (BW - 4) / maxQ - 1.5, height: 14, rx: 1.5, fill: col, opacity: j === 0 ? 1 : 0.75 }, svg);
          if (ql > maxQ) U.text(svg, X0 + BW - 4, y + 16, '+' + (ql - maxQ), { 'font-size': 11, 'text-anchor': 'end', fill: U.color('bg'), 'font-weight': 700 });
          U.text(svg, X0, y + 36, 'queue ' + ql + ' · served ' + s.served + ' · avg response ' + (s.resp.length ? U.fmt(a, 2) + ' s' : '—'), { 'font-size': 11, fill: fg });
        });
        var tot = 0; servers.forEach(function (s) { tot += s.served; });
        out.textContent = INFO[algo] + '\nTime ' + U.fmt(t, 1) + ' s · served ' + tot + ' · avg response (last 200) ' + (done.length ? U.fmt(avg(done), 2) + ' s' : '—') +
          (lambda >= 10 ? '\nArrivals equal total capacity: queues grow under any strategy.' : '');
      }
      var offTheme = U.onTheme(draw);
      reset(); draw();
      return function () { halt(); offTheme(); };
    }
  };
})();
