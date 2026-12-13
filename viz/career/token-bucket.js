/* Token-bucket rate limiter: tokens refill at a fixed rate up to a capacity; each request spends one token or is rejected (HTTP 429). */
(function () {
  'use strict';
  VIZ['token-bucket'] = {
    title: 'Token-bucket rate limiter',
    caption: 'Set the bucket capacity and refill rate, then press “Send burst” or turn on steady traffic: requests that find a token are accepted (green), the rest are rejected with 429 (red).',
    mount: function (el) {
      var U = window.VIZU;
      var W = 420, H = 230, WINDOW = 20, DT = 0.1;
      var cap = 5, rate = 1, burst = 10, steadyRate = 2;
      var tokens = cap, t = 0, events = [], acc = 0, steady = false, paused = false, okN = 0, badN = 0, lastMsg = '';

      var svg = U.svgRoot(el, W, H, 'Bucket fill level and a timeline of accepted and rejected requests over the last 20 seconds');
      var c1 = U.controls(el), c2 = U.controls(el), c3 = U.controls(el);
      U.slider(c1, { label: 'Capacity (max tokens)', min: 1, max: 20, value: cap, oninput: function (v) { cap = v; tokens = Math.min(tokens, cap); draw(); } });
      U.slider(c1, { label: 'Refill rate', min: 0.5, max: 10, step: 0.5, value: rate, format: function (v) { return v + (v === 1 ? ' token/s' : ' tokens/s'); }, oninput: function (v) { rate = v; draw(); } });
      U.slider(c2, { label: 'Burst size', min: 1, max: 30, value: burst, format: function (v) { return v + ' requests'; }, oninput: function (v) { burst = v; } });
      U.button(c2, 'Send burst', function () { sendMany(burst); }, true);
      U.button(c2, 'Send 1 request', function () { sendMany(1); });
      U.checkbox(c3, 'Steady traffic', false, function (v) { steady = v; acc = 0; });
      U.slider(c3, { label: 'Steady rate', min: 0.5, max: 10, step: 0.5, value: steadyRate, format: function (v) { return v + ' req/s'; }, oninput: function (v) { steadyRate = v; } });
      var bPause = U.button(c3, 'Pause', function () { paused = !paused; bPause.textContent = paused ? 'Resume' : 'Pause'; bPause.setAttribute('aria-pressed', paused ? 'true' : 'false'); });
      bPause.setAttribute('aria-pressed', 'false');
      U.button(c3, 'Reset', function () { tokens = cap; t = 0; events = []; acc = 0; okN = 0; badN = 0; lastMsg = ''; draw(); });
      var out = U.out(el);

      function request(jitter) {
        var ok = tokens >= 1;
        if (ok) { tokens -= 1; okN++; } else badN++;
        events.push({ t: t + (jitter || 0), ok: ok });
        return ok;
      }
      function sendMany(k) {
        var a = 0;
        for (var i = 0; i < k; i++) if (request(i * 0.02)) a++;
        lastMsg = 'Burst of ' + k + ': ' + a + ' accepted, ' + (k - a) + ' rejected (429 Too Many Requests).';
        draw();
      }
      function step() {
        if (paused) return;
        t += DT;
        tokens = Math.min(cap, tokens + rate * DT);
        if (steady) { acc += steadyRate * DT; while (acc >= 1) { acc -= 1; request(0); } }
        while (events.length && events[0].t < t - WINDOW) events.shift();
        draw();
      }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), ok = U.color('ok'), bad = U.color('bad'), acc2 = U.color('accent');
        // bucket
        var bx = 16, by = 30, bw = 70, bh = 150;
        U.text(svg, bx + bw / 2, 18, 'Bucket', { 'font-size': 12, 'text-anchor': 'middle', fill: muted });
        var fillH = bh * (tokens / cap);
        U.svg('rect', { x: bx, y: by + bh - fillH, width: bw, height: fillH, fill: acc2, opacity: 0.35 }, svg);
        U.svg('path', { d: 'M' + bx + ' ' + by + ' L' + bx + ' ' + (by + bh) + ' L' + (bx + bw) + ' ' + (by + bh) + ' L' + (bx + bw) + ' ' + by, fill: 'none', stroke: fg, 'stroke-width': 2 }, svg);
        var shownTok = Math.min(cap, 20), r = Math.min(7, (bh - 8) / (shownTok * 2 + 1) * 1.6);
        for (var i = 0; i < Math.floor(tokens + 1e-9) && i < 20; i++) {
          var col = i % 2, row = Math.floor(i / 2);
          U.svg('circle', { cx: bx + 22 + col * 26, cy: by + bh - 10 - row * (r * 2 + 2), r: r, fill: acc2 }, svg);
        }
        U.text(svg, bx + bw / 2, by + bh + 18, U.fmt(tokens, 1) + ' / ' + cap + ' tokens', { 'font-size': 12, 'text-anchor': 'middle', fill: fg, 'font-weight': 700 });
        U.text(svg, bx + bw / 2, by + bh + 34, '+' + rate + ' per second', { 'font-size': 11, 'text-anchor': 'middle', fill: muted });

        // timeline
        var tx = 110, tw = W - tx - 10, ty = 30, th = 150;
        U.text(svg, tx, 18, 'Requests over the last ' + WINDOW + ' s (newest at right)', { 'font-size': 12, fill: muted });
        U.svg('rect', { x: tx, y: ty, width: tw, height: th, fill: 'none', stroke: line }, svg);
        var yOk = ty + th * 0.3, yBad = ty + th * 0.72;
        U.svg('line', { x1: tx, x2: tx + tw, y1: ty + th / 2, y2: ty + th / 2, stroke: line, 'stroke-dasharray': '4 3' }, svg);
        U.text(svg, tx + 4, ty + 14, 'accepted', { 'font-size': 11, fill: ok, 'font-weight': 700 });
        U.text(svg, tx + 4, ty + th / 2 + 14, 'rejected (429)', { 'font-size': 11, fill: bad, 'font-weight': 700 });
        for (var s = 0; s <= WINDOW; s += 5) {
          var gx = tx + tw - (s / WINDOW) * tw;
          U.svg('line', { x1: gx, x2: gx, y1: ty + th, y2: ty + th + 4, stroke: muted }, svg);
          U.text(svg, gx, ty + th + 16, s === 0 ? 'now' : '−' + s + 's', { 'font-size': 10, fill: muted, 'text-anchor': 'middle' });
        }
        var stack = {};
        events.forEach(function (e) {
          var age = t - e.t; if (age < -0.5 || age > WINDOW) return;
          var x = tx + tw - (Math.max(0, age) / WINDOW) * tw;
          var key = (e.ok ? 'a' : 'r') + Math.round(x / 4);
          var n = stack[key] = (stack[key] || 0) + 1;
          var y = (e.ok ? yOk : yBad) + ((n - 1) % 6) * 7 - 14;
          U.svg('circle', { cx: Math.max(tx + 4, Math.min(tx + tw - 4, x)), cy: y, r: 3.2, fill: e.ok ? ok : bad }, svg);
        });
        var inWin = events.filter(function (e) { return e.t >= t - WINDOW; });
        var okW = inWin.filter(function (e) { return e.ok; }).length;
        U.text(svg, tx + tw / 2, H - 8, 'Long-run limit ≈ ' + rate + ' req/s, bursts up to ' + cap, { 'font-size': 11, fill: muted, 'text-anchor': 'middle' });

        out.textContent = (lastMsg ? lastMsg + '\n' : '') + 'Total accepted ' + okN + ' · rejected ' + badN + ' · last ' + WINDOW + ' s: ' + okW + ' accepted, ' + (inWin.length - okW) + ' rejected' + (paused ? ' · paused' : '');
      }

      var stop = U.every(DT * 1000, step);
      var off = U.onTheme(draw);
      draw();
      return function () { stop(); off(); };
    }
  };
})();
