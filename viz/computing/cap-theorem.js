/* CAP theorem: two replicas, a network partition, and the choice between consistency (CP) and availability (AP). */
(function () {
  'use strict';
  VIZ['cap-theorem'] = {
    title: 'CAP: partition, then choose C or A',
    caption: 'Cut the link between replicas, then write and read from both sides: CP mode refuses requests, AP mode answers but serves stale data until you heal.',
    mount: function (el) {
      var U = window.VIZU;
      var mode = 'CP', part = false, R, clock, wn, last, log;
      var svg = U.svgRoot(el, 400, 240, 'Two clients, two replicas and the link between them');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      U.select(ctl, 'Mode', [{ value: 'CP', label: 'CP — consistent' }, { value: 'AP', label: 'AP — available' }], function (v) { mode = v; reset('Mode ' + v + '. State reset.'); }, mode);
      var cb = U.checkbox(ctl, 'Network partition', false, function (v) { if (v) { part = true; add('Partition! R1 and R2 can no longer talk.'); draw(); } else heal(); });
      U.button(ctl, 'Reset', function () { reset('Reset.'); });
      U.button(ctl2, 'C1 write', function () { write(0); }, true);
      U.button(ctl2, 'C1 read', function () { read(0); });
      U.button(ctl2, 'C2 write', function () { write(1); }, true);
      U.button(ctl2, 'C2 read', function () { read(1); });

      function reset(m) {
        part = false; cb.checked = false; clock = 1; wn = 0; last = null; log = [];
        R = [{ v: 0, t: 1 }, { v: 0, t: 1 }];
        add(m + ' Both replicas hold x = 0.'); draw();
      }
      function add(s) { log.push(s); if (log.length > 6) log.shift(); }
      function write(c) {
        var v = ++wn * 10, r = R[c], name = 'C' + (c + 1) + ' write x=' + v + ' → R' + (c + 1);
        if (!part) {
          clock++; R[0] = { v: v, t: clock }; R[1] = { v: v, t: clock };
          last = { c: c, kind: 'ok', text: 'OK (both replicas)' }; add(name + ': replicated to both, OK.');
        } else if (mode === 'CP') {
          last = { c: c, kind: 'bad', text: 'ERROR: refused' }; add(name + ': REFUSED — cannot reach the other replica to agree. Consistent, but unavailable.');
        } else {
          clock++; R[c] = { v: v, t: clock };
          last = { c: c, kind: 'warn', text: 'OK (local only)' }; add(name + ': accepted locally only. Replicas now differ.');
        }
        draw();
      }
      function read(c) {
        var r = R[c], o = R[1 - c], name = 'C' + (c + 1) + ' read from R' + (c + 1);
        if (part && mode === 'CP') { last = { c: c, kind: 'bad', text: 'ERROR: refused' }; add(name + ': REFUSED — cannot confirm this copy is the latest.'); }
        else if (part && o.t > r.t) { last = { c: c, kind: 'warn', text: 'x=' + r.v + ' (STALE)' }; add(name + ': x = ' + r.v + ' — STALE, the other side already has x = ' + o.v + '.'); }
        else if (part && o.t !== r.t) { last = { c: c, kind: 'warn', text: 'x=' + r.v + ' (diverged)' }; add(name + ': x = ' + r.v + ' — the other side has a different value (' + o.v + ').'); }
        else { last = { c: c, kind: 'ok', text: 'x=' + r.v }; add(name + ': x = ' + r.v + '.'); }
        draw();
      }
      function heal() {
        part = false;
        if (R[0].t !== R[1].t) {
          var w = R[0].t > R[1].t ? 0 : 1, l = 1 - w;
          add('Healed. Conflict: R1 x=' + R[0].v + ' (t' + R[0].t + ') vs R2 x=' + R[1].v + ' (t' + R[1].t + '). Last-writer-wins keeps x=' + R[w].v + '; the write of x=' + R[l].v + ' is silently lost.');
          R[l] = { v: R[w].v, t: R[w].t };
        } else add('Healed. Replicas agree (x = ' + R[0].v + '), nothing to reconcile.');
        last = null; draw();
      }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), bad = U.color('bad');
        var C = [[80, 34], [320, 34]], P = [[80, 150], [320, 150]];
        var kc = { ok: U.color('ok'), bad: bad, warn: U.color('warn') };
        // replica link
        U.svg('line', { x1: 140, y1: 150, x2: 260, y2: 150, stroke: part ? bad : U.color('accent'), 'stroke-width': 3, 'stroke-dasharray': part ? '6 5' : null }, svg);
        U.text(svg, 200, 142, part ? '✕ partition' : 'replication', { 'font-size': 12, 'text-anchor': 'middle', fill: part ? bad : muted, 'font-weight': part ? 700 : 400 });
        [0, 1].forEach(function (i) {
          var act = last && last.c === i, c = act ? kc[last.kind] : line;
          U.svg('line', { x1: C[i][0], y1: C[i][1] + 16, x2: P[i][0], y2: P[i][1] - 28, stroke: c, 'stroke-width': act ? 3 : 1.5 }, svg);
          U.svg('circle', { cx: C[i][0], cy: C[i][1], r: 16, fill: U.color('bg3'), stroke: fg }, svg);
          U.text(svg, C[i][0], C[i][1] + 5, 'C' + (i + 1), { 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle' });
          if (act) U.text(svg, C[i][0], 88, last.text, { 'font-size': 12, 'text-anchor': 'middle', fill: c, 'font-weight': 700, stroke: U.color('bg2'), 'stroke-width': 3, 'paint-order': 'stroke' });
          var diverged = R[0].t !== R[1].t;
          U.svg('rect', { x: P[i][0] - 60, y: P[i][1] - 28, width: 120, height: 56, rx: 8, fill: U.color('bg3'), stroke: diverged ? U.color('warn') : fg, 'stroke-width': diverged ? 2.5 : 1.2 }, svg);
          U.text(svg, P[i][0], P[i][1] - 10, 'Replica R' + (i + 1), { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
          U.text(svg, P[i][0], P[i][1] + 10, 'x = ' + R[i].v, { 'font-size': 16, 'text-anchor': 'middle', 'font-weight': 700 });
          U.text(svg, P[i][0], P[i][1] + 23, 'version t' + R[i].t, { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
        });
        var expl = mode === 'CP'
          ? ['CP: a write must reach both replicas (a majority of 2).', 'During a partition both sides refuse rather than risk divergence.']
          : ['AP: each replica answers on its own.', 'During a partition reads may be stale; on heal, conflicts are merged.'];
        U.text(svg, 200, 204, expl[0], { 'font-size': 11, 'text-anchor': 'middle', fill: fg });
        U.text(svg, 200, 220, expl[1], { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
        out.textContent = log.join('\n');
      }
      var offTheme = U.onTheme(draw);
      reset('Start.');
      return function () { offTheme(); };
    }
  };
})();
