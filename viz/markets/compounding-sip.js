/* Monthly SIP vs the same total invested as a lump sum on day one. */
(function () {
  'use strict';
  VIZ['compounding-sip'] = {
    title: 'SIP vs lump sum: compounding',
    caption: 'Change the monthly amount, return and years, and watch how the gap between money invested and money grown widens over time.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { m: 10000, r: 12, y: 20 };
      var W = 360, H = 230, L = 46, R = 14, T = 24, B = 26;
      var svg = U.svgRoot(el, W, H, 'Growth of a monthly SIP and an equal lump sum over the years');
      svg.style.maxWidth = '640px'; svg.style.margin = '0 auto';
      var c = U.controls(el);
      U.slider(c, { label: 'Monthly SIP', min: 500, max: 100000, step: 500, value: st.m, format: function (v) { return '₹' + U.fmt(v, 0); }, oninput: function (v) { st.m = v; draw(); } });
      U.slider(c, { label: 'Annual return', min: 0, max: 20, step: 0.5, value: st.r, format: function (v) { return U.fmt(v, 1) + '%'; }, oninput: function (v) { st.r = v; draw(); } });
      U.slider(c, { label: 'Years', min: 1, max: 40, step: 1, value: st.y, format: function (v) { return v + ' yr'; }, oninput: function (v) { st.y = v; draw(); } });
      var out = U.out(el);

      function money(v) {
        if (Math.abs(v) >= 1e7) return '₹' + U.fmt(v / 1e7, 2) + ' crore';
        if (Math.abs(v) >= 1e5) return '₹' + U.fmt(v / 1e5, 2) + ' lakh';
        return '₹' + U.fmt(v, 0);
      }
      function short(v) {
        if (v >= 1e7) return U.fmt(v / 1e7, 1) + 'Cr';
        if (v >= 1e5) return U.fmt(v / 1e5, 1) + 'L';
        if (v >= 1e3) return U.fmt(v / 1e3, 0) + 'k';
        return U.fmt(v, 0);
      }
      function nice(lo, hi, n) {
        var raw = (hi - lo) / (n || 4) || 1, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
        var step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
        for (var v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
        return out;
      }
      function draw() {
        U.clear(svg);
        var n = st.y * 12, i = Math.pow(1 + st.r / 100, 1 / 12) - 1, lump0 = st.m * n;
        var inv = [0], sip = [0], lump = [lump0], v = 0;
        for (var k = 1; k <= n; k++) { v = (v + st.m) * (1 + i); sip.push(v); inv.push(st.m * k); lump.push(lump0 * Math.pow(1 + i, k)); }
        var ymax = Math.max(lump[n], sip[n], 1) * 1.05;
        var X = U.scale(0, n, L, W - R), Y = U.scale(0, ymax, H - B, T);
        var mu = U.color('muted'), ln = U.color('line'), fg = U.color('fg');
        var c1 = U.color('c1'), c2 = U.color('c2'), c3 = U.color('c3');
        nice(0, ymax, 4).forEach(function (yv) {
          U.svg('line', { x1: L, x2: W - R, y1: Y(yv), y2: Y(yv), stroke: ln, 'stroke-width': 0.5 }, svg);
          U.text(svg, L - 3, Y(yv) + 3, '₹' + short(yv), { 'text-anchor': 'end', 'font-size': 9, fill: mu });
        });
        var step = st.y <= 10 ? 1 : st.y <= 20 ? 5 : 10;
        for (k = 0; k <= st.y; k += step) U.text(svg, X(k * 12), H - B + 12, String(k), { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        U.text(svg, (L + W - R) / 2, H - 3, 'Years', { 'text-anchor': 'middle', 'font-size': 9, fill: mu });
        var stride = Math.max(1, Math.floor(n / 160));
        function pts(arr) { var p = []; for (var j = 0; j <= n; j += stride) p.push(X(j).toFixed(1) + ',' + Y(arr[j]).toFixed(1)); if ((n % stride) !== 0) p.push(X(n).toFixed(1) + ',' + Y(arr[n]).toFixed(1)); return p; }
        var base = X(0) + ',' + Y(0), end = X(n) + ',' + Y(0);
        // stacked: invested (bottom) + gains (between invested and value)
        var pS = pts(sip), pI = pts(inv);
        U.svg('polygon', { points: [base].concat(pS, [end]).join(' '), fill: c1, opacity: 0.28 }, svg);
        U.svg('polygon', { points: [base].concat(pI, [end]).join(' '), fill: c3, opacity: 0.35 }, svg);
        U.svg('polyline', { points: pS.join(' '), fill: 'none', stroke: c1, 'stroke-width': 2 }, svg);
        U.svg('polyline', { points: pts(lump).join(' '), fill: 'none', stroke: c2, 'stroke-width': 2, 'stroke-dasharray': '6 3' }, svg);
        // legend
        var lg = [[c3, 'SIP invested', 0], [c1, 'SIP value', 0], [c2, 'Lump sum value', 1]], lx = L + 2;
        lg.forEach(function (a) {
          if (a[2]) U.svg('line', { x1: lx, x2: lx + 14, y1: 9, y2: 9, stroke: a[0], 'stroke-width': 2, 'stroke-dasharray': '4 2' }, svg);
          else U.svg('rect', { x: lx, y: 4, width: 12, height: 10, fill: a[0], opacity: 0.6 }, svg);
          U.text(svg, lx + 17, 13, a[1], { 'font-size': 9.5, fill: fg });
          lx += 22 + a[1].length * 5.2;
        });
        out.textContent = 'Total invested: ' + money(inv[n]) + ' (' + money(st.m) + ' × ' + n + ' months)\n' +
          'SIP corpus after ' + st.y + ' yr: ' + money(sip[n]) + '  · gains ' + money(sip[n] - inv[n]) + '\n' +
          'Same total as a lump sum on day 1: ' + money(lump[n]) + '\n' +
          'A lump sum has all its money working from the start, but needs the cash upfront and takes full timing risk. Returns are assumed constant here; real markets are not.';
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
