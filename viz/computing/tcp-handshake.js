/* TCP connection lifecycle: three-way handshake, data + ACKs, optional loss and retransmission, FIN teardown. */
(function () {
  'use strict';
  // c: client sends (true) / server sends (false); cs/ss: state changes shown on that row
  function m(c, label, ex, cs, ss, kind) { return { c: c, label: label, ex: ex, cs: cs, ss: ss, kind: kind || 'msg' }; }
  function build(lose) {
    var a = [
      m(true, 'SYN seq=1000', 'Client picks an initial sequence number (ISN, random in reality; 1000 here) and sends a segment with the SYN flag. Client: CLOSED → SYN-SENT.', 'SYN-SENT'),
      m(false, 'SYN,ACK seq=5000 ack=1001', 'Server picks its own ISN (5000) and acknowledges the client\'s SYN: ack = 1000 + 1, because a SYN uses one sequence number. Server: LISTEN → SYN-RECEIVED.', null, 'SYN-RCVD'),
      m(true, 'ACK seq=1001 ack=5001', 'Client acknowledges the server\'s SYN (5000 + 1). Three segments; the client can send data right after this, one round trip after its SYN. The connection is open on both sides.', 'ESTABLISHED', 'ESTABLISHED')
    ];
    var data = m(true, 'PSH,ACK seq=1001 len=100', 'Client sends 100 bytes of data (e.g. an HTTP request) starting at byte 1001. Every segment after the SYN carries the ACK flag.');
    if (lose) {
      data.kind = 'lost';
      data.ex = 'The 100-byte data segment is lost in the network (a congested router dropped it). The server never sees it, so it sends no ACK.';
      a.push(data);
      a.push(m(true, 'RTO timer expires', 'The client started a retransmission timer (RTO, derived from measured round-trip times; at least 1 s by RFC 6298) when it sent the data. No ACK arrived before it fired.', null, null, 'note'));
      a.push(m(true, 'PSH,ACK seq=1001 len=100 (retx)', 'Client retransmits the same bytes with the same sequence number, and doubles its RTO in case the network is congested.'));
    } else a.push(data);
    return a.concat([
      m(false, 'PSH,ACK seq=5001 ack=1101 len=300', 'Server acknowledges bytes up to 1100 (ack = next byte expected = 1101) and sends 300 bytes of response in the same segment.'),
      m(true, 'ACK seq=1101 ack=5301', 'Client acknowledges the response: it expects server byte 5301 next.'),
      m(true, 'FIN,ACK seq=1101 ack=5301', 'Client is done sending and starts closing with FIN. Client: FIN-WAIT-1.', 'FIN-WAIT-1'),
      m(false, 'ACK seq=5301 ack=1102', 'Server acknowledges the FIN (a FIN also uses one sequence number). Server: CLOSE-WAIT — it may still send data. Client: FIN-WAIT-2.', 'FIN-WAIT-2', 'CLOSE-WAIT'),
      m(false, 'FIN,ACK seq=5301 ack=1102', 'Server is done too and sends its own FIN. Server: LAST-ACK.', null, 'LAST-ACK'),
      m(true, 'ACK seq=1102 ack=5302', 'Client acknowledges the server\'s FIN. Server: CLOSED. Client: TIME-WAIT.', 'TIME-WAIT', 'CLOSED'),
      m(true, 'wait 2×MSL, then CLOSED', 'The client lingers in TIME-WAIT (twice the maximum segment lifetime) so stray old segments die out and its final ACK can be resent if lost.', 'CLOSED', null, 'note')
    ]);
  }

  VIZ['tcp-handshake'] = {
    title: 'TCP: handshake, data and teardown',
    caption: 'Step through SYN, SYN-ACK, ACK, data and FIN; tick "lose a packet" to see a timeout and retransmission.',
    mount: function (el) {
      var U = window.VIZU;
      var W = 400, XC = 92, XS = 308, TOP = 52, ROW = 34;
      var svg = U.svgRoot(el, W, 300, 'Sequence diagram of TCP segments between client and server');
      var ctl = U.controls(el);
      var out = U.out(el);
      var lose = false, steps = build(false), k = 0, stopPlay = null;
      var bStep = U.button(ctl, 'Step', function () { pause(); step(); }, true);
      var bPlay = U.button(ctl, 'Play', function () { if (stopPlay) pause(); else play(); });
      U.button(ctl, 'Reset', reset);
      U.checkbox(ctl, 'Lose a packet', false, function (v) { lose = v; steps = build(v); reset(); });

      function step() { if (k < steps.length) k++; draw(); if (k >= steps.length) pause(); }
      function play() { if (k >= steps.length) k = 0; bPlay.textContent = 'Pause'; stopPlay = U.every(1500, step); step(); }
      function pause() { if (stopPlay) stopPlay(); stopPlay = null; bPlay.textContent = 'Play'; }
      function reset() { pause(); k = 0; draw(); }

      function draw() {
        var H = TOP + steps.length * ROW + 14;
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), acc = U.color('accent'), bg = U.color('bg2'), bad = U.color('bad');
        [[XC, 'Client', 'CLOSED'], [XS, 'Server', 'LISTEN']].forEach(function (l) {
          U.text(svg, l[0], 16, l[1], { 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle' });
          U.text(svg, l[0], 31, l[2], { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
          U.svg('line', { x1: l[0], y1: 38, x2: l[0], y2: H - 4, stroke: line, 'stroke-width': 2 }, svg);
        });
        for (var i = 0; i < k; i++) {
          var st = steps[i], y = TOP + i * ROW, cur = i === k - 1, col = cur ? acc : muted;
          var x1 = st.c ? XC : XS, x2 = st.c ? XS : XC, y2 = y + 20;
          var tA = { 'font-size': 11, 'text-anchor': 'middle', fill: cur ? fg : muted, stroke: bg, 'stroke-width': 3, 'paint-order': 'stroke' };
          if (st.kind === 'note') {
            U.text(svg, (XC + XS) / 2, y + 14, st.label, { 'font-size': 11, 'text-anchor': 'middle', fill: cur ? U.color('warn') : muted, 'font-style': 'italic' });
            U.svg('circle', { cx: x1, cy: y + 10, r: 4, fill: cur ? U.color('warn') : muted }, svg);
          } else if (st.kind === 'lost') {
            var xm = (x1 + x2) / 2, ym = (y + y2) / 2;
            U.svg('line', { x1: x1, y1: y, x2: xm, y2: ym, stroke: bad, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, svg);
            U.text(svg, xm + 2, ym + 6, '✕', { 'font-size': 16, 'text-anchor': 'middle', fill: bad, 'font-weight': 700 });
            U.text(svg, xm, y - 3, st.label + ' — lost', { 'font-size': 11, 'text-anchor': 'middle', fill: bad, stroke: bg, 'stroke-width': 3, 'paint-order': 'stroke' });
          } else {
            var d = x2 > x1 ? 1 : -1, ang = Math.atan2(y2 - y, x2 - x1), ah = 8;
            U.svg('line', { x1: x1, y1: y, x2: x2 - d * 5, y2: y2 - 1, stroke: col, 'stroke-width': cur ? 2.5 : 1.5 }, svg);
            U.svg('polygon', { points: [x2, y2, x2 - ah * Math.cos(ang - 0.45), y2 - ah * Math.sin(ang - 0.45), x2 - ah * Math.cos(ang + 0.45), y2 - ah * Math.sin(ang + 0.45)].join(','), fill: col }, svg);
            U.text(svg, (x1 + x2) / 2, (y + y2) / 2 - 5, st.label, tA);
          }
          if (st.cs) U.text(svg, XC - 7, y + 14, st.cs, { 'font-size': 11, 'text-anchor': 'end', fill: cur ? U.color('c3') : muted, 'font-weight': cur ? 700 : 400 });
          if (st.ss) U.text(svg, XS + 7, y + 14, st.ss, { 'font-size': 11, 'text-anchor': 'start', fill: cur ? U.color('c3') : muted, 'font-weight': cur ? 700 : 400 });
        }
        if (!k) U.text(svg, W / 2, TOP + 20, 'Press Step or Play', { 'font-size': 12, 'text-anchor': 'middle', fill: muted });
        out.textContent = k ? 'Step ' + k + ' of ' + steps.length + ': ' + steps[k - 1].ex : 'Client is CLOSED; the server is LISTENing on a port. ' + steps.length + ' steps.';
        bStep.disabled = k >= steps.length;
      }
      var offTheme = U.onTheme(draw);
      draw();
      return function () { pause(); offTheme(); };
    }
  };
})();
