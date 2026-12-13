/* Fixed-fractional position-size calculator with a risk vs reward bar. */
(function () {
  'use strict';
  VIZ['position-sizing'] = {
    title: 'Position-size calculator',
    caption: 'Enter your capital, how much of it you are willing to lose on one trade, and your entry and stop-loss to get the quantity.',
    mount: function (el) {
      var U = window.VIZU;
      var st = { cap: 500000, risk: 1, e: 1500, s: 1460, t: 1600 };
      var uid = 'ps' + Math.floor(Math.random() * 1e9);
      function num(par, key, label, step) {
        var lab = document.createElement('label'), id = uid + key;
        lab.setAttribute('for', id);
        var sp = document.createElement('span'); sp.textContent = label;
        var inp = document.createElement('input');
        inp.type = 'number'; inp.id = id; inp.className = 'input'; inp.min = 0; inp.step = step; inp.value = st[key];
        inp.inputMode = 'decimal'; inp.style.width = '7.5em'; inp.style.padding = '6px 8px'; inp.style.flex = 'none';
        inp.addEventListener('input', function () { var v = parseFloat(inp.value); st[key] = isFinite(v) ? v : 0; draw(); });
        lab.appendChild(sp); lab.appendChild(inp); par.appendChild(lab);
        return inp;
      }
      var c1 = U.controls(el), c2 = U.controls(el);
      num(c1, 'cap', 'Capital ₹', 1000);
      num(c1, 'risk', 'Risk per trade %', 0.25);
      num(c2, 'e', 'Entry ₹', 0.05);
      num(c2, 's', 'Stop-loss ₹', 0.05);
      num(c2, 't', 'Target ₹ (0 = none)', 0.05);
      var W = 360, H = 120;
      var svg = U.svgRoot(el, W, H, 'Rupees at risk compared with rupees of potential reward');
      svg.style.maxWidth = '640px'; svg.style.margin = '8px auto 0';
      var out = U.out(el);
      function r(n, d) { return '₹' + U.fmt(n, d == null ? 0 : d); }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), mu = U.color('muted');
        var C = Math.max(0, st.cap), E = st.e, S = st.s, Tg = st.t;
        var per = Math.abs(E - S), budget = C * Math.max(0, st.risk) / 100;
        if (!(E > 0) || per <= 0 || C <= 0) {
          out.textContent = E > 0 && per <= 0 ? 'Stop-loss equals entry, so risk per share is zero: no sensible quantity. Move the stop away from the entry.' :
            'Enter a positive capital and entry price.';
          U.text(svg, W / 2, H / 2, 'Waiting for valid inputs', { 'text-anchor': 'middle', 'font-size': 11, fill: mu });
          return;
        }
        var long = S < E;
        var qRisk = Math.floor(budget / per), qCap = Math.floor(C / E), q = Math.min(qRisk, qCap);
        var atRisk = q * per, dep = q * E;
        var tOk = Tg > 0 && (long ? Tg > E : Tg < E);
        var rew = tOk ? q * Math.abs(Tg - E) : 0, R = tOk ? Math.abs(Tg - E) / per : 0;
        var lines = [
          (long ? 'Long' : 'Short') + ' trade · risk per share ' + r(per, 2) + ' (' + U.fmt(per / E * 100, 2) + '% of entry)',
          'Risk budget: ' + U.fmt(st.risk, 2) + '% of ' + r(C) + ' = ' + r(budget),
          'Quantity: ' + U.fmt(q, 0) + ' shares' + (qCap < qRisk ? '  (capped: capital buys only ' + U.fmt(qCap, 0) + ' without leverage)' : ''),
          'Capital deployed: ' + r(dep) + ' (' + U.fmt(C ? dep / C * 100 : 0, 1) + '% of capital)',
          '₹ at risk if stop hits: ' + r(atRisk) + ' (' + U.fmt(C ? atRisk / C * 100 : 0, 2) + '% of capital)'
        ];
        if (tOk) lines.push('Target reward: ' + r(rew) + ' = ' + U.fmt(R, 2) + 'R (reward ÷ risk)');
        else if (Tg > 0) lines.push('Target is on the wrong side of the entry for a ' + (long ? 'long' : 'short') + ' trade.');
        if (q === 0) lines.push('Quantity is 0: the risk budget is smaller than the risk on a single share.');
        lines.push('Ignores brokerage, taxes, slippage and gaps past the stop.');
        out.textContent = lines.join('\n');
        // bars
        var mx = Math.max(atRisk, rew, 1), L = 70, BW = W - L - 70;
        U.text(svg, 4, 16, 'Risk vs reward for this position', { 'font-size': 10.5, 'font-weight': 600, fill: fg });
        [[atRisk, 'At risk', 'bad'], [rew, 'Reward', 'ok']].forEach(function (b, j) {
          var y = 30 + j * 34, w = Math.max(2, BW * b[0] / mx);
          U.text(svg, L - 6, y + 15, b[1], { 'text-anchor': 'end', 'font-size': 10, fill: fg });
          U.svg('rect', { x: L, y: y, width: BW, height: 22, rx: 4, fill: U.color('bg3') }, svg);
          if (b[0] > 0) U.svg('rect', { x: L, y: y, width: w, height: 22, rx: 4, fill: U.color(b[2]), opacity: 0.85 }, svg);
          U.text(svg, L + (b[0] > 0 ? w : 0) + 5, y + 15, b[0] > 0 ? r(b[0]) : (j ? 'no target' : '₹0'), { 'font-size': 10, fill: fg });
        });
        U.text(svg, 4, 112, tOk ? 'Win once at ' + U.fmt(R, 1) + 'R to cover ' + U.fmt(R, 1) + ' losing trades.' : 'Add a target to compare reward with risk.', { 'font-size': 9.5, fill: mu });
      }
      draw();
      var off = U.onTheme(draw);
      return function cleanup() { off(); };
    }
  };
})();
