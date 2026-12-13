/* Raft leader election among 5 nodes: randomized timeouts, RequestVote, majority, heartbeats, leader failure. */
(function () {
  'use strict';
  var N = 5, EMIN = 150, EMAX = 300, HB = 50, LMIN = 12, LMAX = 28; // simulated milliseconds

  VIZ['raft-election'] = {
    title: 'Raft leader election',
    caption: 'Watch a follower time out, ask for votes and win a majority; then kill the leader and see a new election in a higher term.',
    mount: function (el) {
      var U = window.VIZU;
      var rnd = U.rng((Date.now() % 100000) + 1), t, nodes, msgs, log, stopRun = null, speed = 1;
      var svg = U.svgRoot(el, 400, 312, 'Five Raft nodes exchanging votes and heartbeats');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      var bRun = U.button(ctl, 'Play', function () { if (stopRun) pause(); else play(); }, true);
      U.button(ctl, 'Step', function () { pause(); for (var i = 0; i < 5; i++) sim(5); draw(); });
      U.select(ctl, 'Speed', [{ value: '0.5', label: 'Slow' }, { value: '1', label: 'Normal' }, { value: '2', label: 'Fast' }], function (v) { speed = +v; }, '1');
      var bKill = U.button(ctl2, 'Kill leader', killLeader);
      U.button(ctl2, 'Restart dead nodes', function () {
        var any = false;
        nodes.forEach(function (n) { if (!n.alive) { any = true; n.alive = true; n.state = 'follower'; resetTimer(n); add('N' + n.id + ' restarts as follower (remembers term ' + n.term + ').'); } });
        if (!any) add('No dead nodes.');
        draw();
      });
      U.button(ctl2, 'Reset', function () { init(); draw(); });

      function add(s) { log.push('t=' + Math.round(t) + 'ms  ' + s); if (log.length > 6) log.shift(); }
      function resetTimer(n) { n.dur = EMIN + rnd() * (EMAX - EMIN); n.deadline = t + n.dur; }
      function init() {
        t = 0; msgs = []; log = [];
        nodes = []; for (var i = 0; i < N; i++) { var n = { id: i + 1, state: 'follower', term: 0, votedFor: null, votes: 0, alive: true, nextHb: 0 }; resetTimer(n); nodes.push(n); }
        add('All nodes start as followers in term 0, each with a random election timeout (150–300 ms).');
      }
      function send(from, to, type, extra) {
        var m = { from: from, to: to, type: type, term: nodes[from].term, sent: t, arrive: t + LMIN + rnd() * (LMAX - LMIN) };
        if (extra) m.granted = extra.granted;
        msgs.push(m);
      }
      function leader() { for (var i = 0; i < N; i++) if (nodes[i].alive && nodes[i].state === 'leader') return nodes[i]; return null; }
      function killLeader() {
        var l = leader();
        if (!l) { add('No leader right now — wait for the election to finish.'); draw(); return; }
        l.alive = false; l.state = 'follower';
        add('N' + l.id + ' (leader) crashed. Followers stop hearing heartbeats…'); draw();
      }
      function handle(m) {
        var n = nodes[m.to];
        if (!n.alive) return;
        if (m.term > n.term) {
          if (n.state !== 'follower') add('N' + n.id + ' sees higher term ' + m.term + ' and steps down.');
          n.term = m.term; n.state = 'follower'; n.votedFor = null;
        }
        if (m.type === 'vote') {
          var grant = m.term === n.term && (n.votedFor === null || n.votedFor === m.from);
          if (grant) { n.votedFor = m.from; resetTimer(n); }
          send(m.to, m.from, 'voteResp', { granted: grant });
        } else if (m.type === 'voteResp') {
          if (n.state === 'candidate' && m.term === n.term && m.granted) {
            n.votes++;
            if (n.votes >= 3) { n.state = 'leader'; n.nextHb = t; add('N' + n.id + ' has ' + n.votes + '/5 votes — a majority — and becomes LEADER for term ' + n.term + '.'); }
          }
        } else if (m.type === 'hb') {
          if (m.term >= n.term) {
            if (n.state === 'candidate') add('N' + n.id + ' hears leader N' + (m.from + 1) + ' for term ' + m.term + ' and returns to follower.');
            n.state = 'follower'; resetTimer(n);
          }
        }
      }
      function sim(dt) {
        t += dt;
        msgs.sort(function (a, b) { return a.arrive - b.arrive; });
        while (msgs.length && msgs[0].arrive <= t) handle(msgs.shift());
        nodes.forEach(function (n, i) {
          if (!n.alive) return;
          if (n.state === 'leader') {
            if (t >= n.nextHb) { n.nextHb = t + HB; for (var j = 0; j < N; j++) if (j !== i) send(i, j, 'hb'); }
          } else if (t >= n.deadline) {
            n.term++; n.state = 'candidate'; n.votedFor = i; n.votes = 1; resetTimer(n);
            add('N' + n.id + ' timed out → candidate for term ' + n.term + ', votes for itself, sends RequestVote.');
            for (var k = 0; k < N; k++) if (k !== i) send(i, k, 'vote');
          }
        });
      }
      function play() {
        bRun.textContent = 'Pause';
        stopRun = U.every(40, function () { sim(6 * speed); draw(); });
      }
      function pause() { if (stopRun) stopRun(); stopRun = null; bRun.textContent = 'Play'; }

      function pos(i) { var a = -Math.PI / 2 + i * 2 * Math.PI / N; return [200 + 112 * Math.cos(a), 152 + 106 * Math.sin(a)]; }
      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), bg = U.color('bg2');
        var SC = { follower: U.color('c3'), candidate: U.color('warn'), leader: U.color('ok') };
        var MC = { vote: U.color('warn'), hb: U.color('accent'), yes: U.color('ok'), no: U.color('bad') };
        for (var i = 0; i < N; i++) for (var j = i + 1; j < N; j++) { var a = pos(i), b = pos(j); U.svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: line, 'stroke-width': 1 }, svg); }
        msgs.forEach(function (m) {
          var a = pos(m.from), b = pos(m.to), f = Math.max(0, Math.min(1, (t - m.sent) / (m.arrive - m.sent)));
          var c = m.type === 'voteResp' ? (m.granted ? MC.yes : MC.no) : MC[m.type];
          U.svg('circle', { cx: a[0] + (b[0] - a[0]) * f, cy: a[1] + (b[1] - a[1]) * f, r: m.type === 'hb' ? 4 : 5.5, fill: c, stroke: bg, 'stroke-width': 1 }, svg);
        });
        nodes.forEach(function (n, i) {
          var p = pos(i), col = n.alive ? SC[n.state] : muted;
          if (n.alive && n.state !== 'leader') {
            var frac = Math.max(0, Math.min(1, (n.deadline - t) / n.dur)), R = 38, a0 = -Math.PI / 2, a1 = a0 + frac * 2 * Math.PI;
            if (frac > 0.999) U.svg('circle', { cx: p[0], cy: p[1], r: R, fill: 'none', stroke: col, 'stroke-width': 3, opacity: 0.6 }, svg);
            else if (frac > 0) U.svg('path', { d: 'M' + (p[0] + R * Math.cos(a0)) + ' ' + (p[1] + R * Math.sin(a0)) + ' A' + R + ' ' + R + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + (p[0] + R * Math.cos(a1)) + ' ' + (p[1] + R * Math.sin(a1)), fill: 'none', stroke: col, 'stroke-width': 3, opacity: 0.6 }, svg);
          }
          U.svg('circle', { cx: p[0], cy: p[1], r: 32, fill: n.alive ? U.color('bg3') : bg, stroke: col, 'stroke-width': n.state === 'leader' && n.alive ? 4 : 2, 'stroke-dasharray': n.alive ? null : '4 3' }, svg);
          U.text(svg, p[0], p[1] - 8, 'N' + n.id, { 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle', fill: n.alive ? fg : muted });
          U.text(svg, p[0], p[1] + 6, 'term ' + n.term, { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
          var lbl = !n.alive ? 'DEAD' : n.state === 'leader' ? 'LEADER' : n.state === 'candidate' ? 'candidate ' + n.votes + '/5' : (n.votedFor !== null ? 'voted N' + (n.votedFor + 1) : 'follower');
          U.text(svg, p[0], p[1] + 19, lbl, { 'font-size': 11, 'text-anchor': 'middle', fill: col, 'font-weight': 700, stroke: U.color('bg3'), 'stroke-width': 2, 'paint-order': 'stroke' });
        });
        var lg = [['RequestVote', MC.vote], ['vote yes', MC.yes], ['vote no', MC.no], ['heartbeat', MC.hb]], x = 4;
        lg.forEach(function (l) { U.svg('circle', { cx: x + 5, cy: 302, r: 5, fill: l[1] }, svg); U.text(svg, x + 13, 306, l[0], { 'font-size': 11, fill: muted }); x += l[0].length * 6.2 + 26; });
        U.text(svg, 4, 284, 'ring = time left before election timeout', { 'font-size': 11, fill: muted });
        var l = leader();
        bKill.disabled = !l;
        out.textContent = (l ? 'Leader: N' + l.id + ' (term ' + l.term + '), heartbeats every ' + HB + ' ms.' : 'No leader yet.') + '\n' + log.join('\n');
      }
      var offTheme = U.onTheme(draw);
      init(); draw();
      if (!U.reducedMotion()) play();
      return function () { pause(); offTheme(); };
    }
  };
})();
