/* DNS resolution of www.example.com, step by step, with caching on later lookups. */
(function () {
  'use strict';
  var LANES = [['Browser'], ['OS stub', 'resolver'], ['Recursive', 'resolver'], ['Root', 'server'], ['.com TLD', 'server'], ['Authori-', 'tative']];
  var IP = '192.0.2.10';
  var Q = 'A? www.example.com';
  function s(f, t, label, ex) { return { f: f, t: t, label: label, ex: ex }; }
  var common = [
    s(0, 0, 'cache: miss', 'The browser checks its own DNS cache for www.example.com. Nothing there.'),
    s(0, 1, Q, 'The browser asks the operating system\'s stub resolver (e.g. via getaddrinfo) for the IPv4 address (an "A" record).'),
    s(1, 1, 'hosts + cache: miss', 'The OS checks its hosts file and its own DNS cache. Still nothing.'),
    s(1, 2, Q, 'The stub sends a recursive query (RD flag set), usually over UDP port 53, to the resolver it was configured with — your ISP\'s, or a public one such as 1.1.1.1 or 8.8.8.8.')
  ];
  var tail = [
    s(2, 1, 'A ' + IP, 'The recursive resolver returns the answer and keeps it in its cache until the TTL runs out.'),
    s(1, 0, 'A ' + IP, 'The OS caches it too and hands it to the browser, which caches it and opens a TCP/TLS connection to ' + IP + '. (' + IP + ' is an illustrative address.)')
  ];
  var SC = {
    cold: common.concat([
      s(2, 2, 'cache: miss', 'The recursive resolver has nothing cached, so it starts at the top of the hierarchy.'),
      s(2, 3, Q, 'It asks a root server. It knows their addresses from built-in "root hints" (13 named roots, a–m, each served from many anycast sites).'),
      s(3, 2, 'referral: .com NS', 'The root does not know the answer. It replies with a referral: the name servers for .com (a.gtld-servers.net …) plus their addresses ("glue").'),
      s(2, 4, Q, 'The resolver repeats the question to a .com TLD server.'),
      s(4, 2, 'referral: example.com NS', 'The TLD server refers it to the authoritative name servers for example.com. The resolver caches these NS records (TTL often 1–2 days).'),
      s(2, 5, Q, 'The resolver asks example.com\'s authoritative server, which holds the actual zone data.'),
      s(5, 2, 'A ' + IP + ' TTL 3600', 'An authoritative answer: the A record, with a TTL of 3600 s saying how long anyone may cache it.')
    ]).concat(tail),
    browser: [
      s(0, 0, 'cache: HIT', 'Same browser, within the TTL: the address is still in the browser\'s DNS cache. No network traffic for DNS at all.'),
      s(0, 0, 'connect ' + IP, 'The browser connects straight away. This is why repeat visits feel faster.')
    ],
    device: common.concat([
      s(2, 2, 'cache: HIT (TTL 3412 s left)', 'Another device using the same recursive resolver: its own caches are empty, but the resolver still has the answer cached (TTL counting down), so no root/TLD/authoritative queries are needed.')
    ]).concat(tail),
    expired: common.concat([
      s(2, 2, 'A expired; NS still cached', 'More than 3600 s later the A record has expired, but the NS records for example.com (longer TTL) are still cached — so the resolver skips the root and .com servers.'),
      s(2, 5, Q, 'It goes straight to example.com\'s authoritative server.'),
      s(5, 2, 'A ' + IP + ' TTL 3600', 'Fresh answer with a new TTL.')
    ]).concat(tail)
  };

  VIZ['dns-resolution'] = {
    title: 'DNS resolution step by step',
    caption: 'Step through a cold lookup of www.example.com, then pick a repeat lookup to see which caches answer and what gets skipped.',
    mount: function (el) {
      var U = window.VIZU;
      var W = 400, X0 = 34, DX = 66.4, TOP = 50, ROW = 31;
      var svg = U.svgRoot(el, W, 200, 'Sequence diagram of DNS messages between browser, OS, resolver and name servers');
      var ctl = U.controls(el);
      var out = U.out(el);
      var sc = 'cold', k = 0, stopPlay = null;
      U.select(ctl, 'Lookup', [
        { value: 'cold', label: 'First lookup (cold caches)' },
        { value: 'browser', label: 'Again, same browser' },
        { value: 'device', label: 'Another device, same resolver' },
        { value: 'expired', label: 'After the TTL expired' }
      ], function (v) { sc = v; reset(); }, sc);
      var bStep = U.button(ctl, 'Step', function () { pause(); step(); }, true);
      var bPlay = U.button(ctl, 'Play', function () { if (stopPlay) pause(); else play(); });
      U.button(ctl, 'Reset', reset);

      function step() { if (k < SC[sc].length) k++; draw(); if (k >= SC[sc].length) pause(); }
      function play() { if (k >= SC[sc].length) k = 0; bPlay.textContent = 'Pause'; stopPlay = U.every(1500, step); step(); }
      function pause() { if (stopPlay) stopPlay(); stopPlay = null; bPlay.textContent = 'Play'; }
      function reset() { pause(); k = 0; draw(); }
      function lx(i) { return X0 + i * DX; }

      function draw() {
        var steps = SC[sc], H = TOP + steps.length * ROW + 12;
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), acc = U.color('accent'), bg = U.color('bg2');
        LANES.forEach(function (l, i) {
          l.forEach(function (t, j) { U.text(svg, lx(i), 16 + j * 13, t, { 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle' }); });
          U.svg('line', { x1: lx(i), y1: 36, x2: lx(i), y2: H - 4, stroke: line, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, svg);
        });
        for (var i = 0; i < k; i++) {
          var st = steps[i], y = TOP + i * ROW + 14, cur = i === k - 1, col = cur ? acc : muted;
          var halo = { 'font-size': 11, 'text-anchor': 'middle', fill: cur ? fg : muted, stroke: bg, 'stroke-width': 3, 'paint-order': 'stroke' };
          if (st.f === st.t) {
            var x = lx(st.f), hit = /HIT|NS still/.test(st.label);
            U.svg('rect', { x: x - 5, y: y - 9, width: 10, height: 18, fill: hit ? U.color('ok') : (cur ? acc : line), rx: 2 }, svg);
            var anc = st.f >= 3 ? 'end' : 'start';
            halo['text-anchor'] = anc;
            halo.fill = hit ? U.color('ok') : halo.fill;
            U.text(svg, x + (anc === 'end' ? -9 : 9), y + 4, st.label, halo);
          } else {
            var x1 = lx(st.f), x2 = lx(st.t), d = x2 > x1 ? 1 : -1;
            U.svg('line', { x1: x1, y1: y, x2: x2 - d * 6, y2: y, stroke: col, 'stroke-width': cur ? 2.5 : 1.5 }, svg);
            U.svg('polygon', { points: x2 + ',' + y + ' ' + (x2 - d * 8) + ',' + (y - 4.5) + ' ' + (x2 - d * 8) + ',' + (y + 4.5), fill: col }, svg);
            var mid = (x1 + x2) / 2;
            if (Math.abs(x2 - x1) < 70) mid = Math.max(60, Math.min(W - 60, mid));
            U.text(svg, mid, y - 5, st.label, halo);
          }
        }
        if (!k) U.text(svg, W / 2, TOP + 20, 'Press Step or Play', { 'font-size': 12, 'text-anchor': 'middle', fill: muted });
        var rq = 0;
        for (var j = 0; j < k; j++) if (steps[j].f === 2 && steps[j].t > 2) rq++;
        out.textContent = (k ? 'Step ' + k + ' of ' + steps.length + ': ' + steps[k - 1].ex : 'Ready. ' + steps.length + ' steps in this scenario.') +
          '\nQueries made by the recursive resolver so far: ' + rq + (k === steps.length ? '\nDone — the browser has the address.' : '');
        bStep.disabled = k >= steps.length;
      }
      var offTheme = U.onTheme(draw);
      draw();
      return function () { pause(); offTheme(); };
    }
  };
})();
