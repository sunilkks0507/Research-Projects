/* Simplified TLS 1.3 full handshake (1-RTT), step by step. */
(function () {
  'use strict';
  // dir: 1 client→server, -1 server→client, 0 note; enc: plain | hs | app
  function m(dir, label, enc, ex) { return { dir: dir, label: label, enc: enc, ex: ex }; }
  var STEPS = [
    m(1, 'ClientHello + key_share', 'plain', 'ClientHello (in the clear): "I speak TLS 1.3", the cipher suites it supports (e.g. TLS_AES_128_GCM_SHA256), a random nonce, the server name (SNI) and — new in 1.3 — a key_share: a fresh ephemeral Diffie-Hellman public key (e.g. X25519).'),
    m(-1, 'ServerHello + key_share', 'plain', 'ServerHello (in the clear): the chosen cipher suite and the server\'s own ephemeral public key.'),
    m(0, 'both derive handshake keys', 'note', 'Each side combines its private key with the other\'s key_share (ECDHE). Both get the same shared secret — it never crossed the wire — and run it through HKDF to make handshake keys.'),
    m(-1, '{EncryptedExtensions}', 'hs', 'From here on everything is encrypted ({braces}). EncryptedExtensions carries extra settings, e.g. the application protocol chosen via ALPN (h2 or http/1.1).'),
    m(-1, '{Certificate}', 'hs', 'The server\'s certificate chain: its public key and name, signed by a certificate authority (CA). In TLS 1.3 even this is hidden from eavesdroppers.'),
    m(-1, '{CertificateVerify}', 'hs', 'A signature over the whole handshake so far, made with the certificate\'s private key. Proves the server really owns the certificate, not just a copy of it.'),
    m(-1, '{Finished}', 'hs', 'A MAC over the entire transcript. Proves nobody tampered with any earlier message (e.g. downgraded the cipher list).'),
    m(0, 'client verifies cert + Finished', 'note', 'The client checks the chain up to a CA in its trust store, that the certificate covers this hostname and is in date, the CertificateVerify signature and the server\'s Finished MAC. Any failure → abort with an alert.'),
    m(1, '{Finished}', 'hs', 'The client\'s own Finished. Both sides now switch to application traffic keys. Handshake complete in one round trip.'),
    m(1, '[GET /index.html]', 'app', 'Application data (the HTTP request), encrypted with application keys. It can travel in the same flight as the client Finished: one round trip after ClientHello. (TLS 1.2 needed two.)'),
    m(-1, '[NewSessionTicket]', 'app', 'Optional post-handshake message: a ticket the client can use next time to resume with a pre-shared key, even sending 0-RTT early data.'),
    m(-1, '[200 OK + page]', 'app', 'The encrypted HTTP response. Tampering with any record would fail its AEAD authentication tag.')
  ];

  VIZ['tls-handshake'] = {
    title: 'TLS 1.3 handshake',
    caption: 'Step through how a browser and server agree on keys and authenticate the server in one round trip before any HTTP data flows.',
    mount: function (el) {
      var U = window.VIZU;
      var W = 400, XC = 100, XS = 310, TOP = 46, ROW = 33, k = 0, stopPlay = null;
      var H = TOP + STEPS.length * ROW + 34;
      var svg = U.svgRoot(el, W, H, 'Sequence diagram of TLS 1.3 handshake messages');
      var ctl = U.controls(el);
      var out = U.out(el);
      var bStep = U.button(ctl, 'Step', function () { pause(); step(); }, true);
      var bPlay = U.button(ctl, 'Play', function () { if (stopPlay) pause(); else play(); });
      U.button(ctl, 'Reset', function () { pause(); k = 0; draw(); });

      function step() { if (k < STEPS.length) k++; draw(); if (k >= STEPS.length) pause(); }
      function play() { if (k >= STEPS.length) k = 0; bPlay.textContent = 'Pause'; stopPlay = U.every(1600, step); step(); }
      function pause() { if (stopPlay) stopPlay(); stopPlay = null; bPlay.textContent = 'Play'; }

      function draw() {
        U.clear(svg);
        var fg = U.color('fg'), muted = U.color('muted'), line = U.color('line'), bg = U.color('bg2');
        var ENC = { plain: muted, hs: U.color('c3'), app: U.color('ok'), note: U.color('warn') };
        [[XC, 'Client (browser)'], [XS, 'Server']].forEach(function (l) {
          U.text(svg, l[0], 18, l[1], { 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle' });
          U.svg('line', { x1: l[0], y1: 28, x2: l[0], y2: H - 30, stroke: line, 'stroke-width': 2 }, svg);
        });
        for (var i = 0; i < k; i++) {
          var st = STEPS[i], y = TOP + i * ROW, cur = i === k - 1, col = ENC[st.enc];
          var ta = { 'font-size': 11, 'text-anchor': 'middle', fill: cur ? fg : muted, stroke: bg, 'stroke-width': 3, 'paint-order': 'stroke', 'font-weight': cur ? 700 : 400 };
          if (!st.dir) {
            U.svg('rect', { x: XC - 6, y: y + 2, width: XS - XC + 12, height: 18, rx: 9, fill: 'none', stroke: col, 'stroke-dasharray': '3 3', opacity: cur ? 1 : 0.6 }, svg);
            ta.fill = cur ? col : muted;
            U.text(svg, (XC + XS) / 2, y + 15, st.label, ta);
            continue;
          }
          var x1 = st.dir > 0 ? XC : XS, x2 = st.dir > 0 ? XS : XC, y2 = y + 18, ang = Math.atan2(y2 - y, x2 - x1), ah = 8;
          U.svg('line', { x1: x1, y1: y, x2: x2 - st.dir * 5, y2: y2 - 1, stroke: col, 'stroke-width': cur ? 3 : 2, 'stroke-dasharray': st.enc === 'plain' ? '6 4' : null, opacity: cur ? 1 : 0.7 }, svg);
          U.svg('polygon', { points: [x2, y2, x2 - ah * Math.cos(ang - 0.45), y2 - ah * Math.sin(ang - 0.45), x2 - ah * Math.cos(ang + 0.45), y2 - ah * Math.sin(ang + 0.45)].join(','), fill: col }, svg);
          U.text(svg, (x1 + x2) / 2, (y + y2) / 2 - 4, st.label, ta);
        }
        if (k >= 7) { // 1-RTT bracket: ClientHello sent → server Finished received
          var yA = TOP, yB = TOP + 6 * ROW + 18, c = U.color('accent');
          U.svg('path', { d: 'M' + (XC - 14) + ' ' + yA + ' h-8 V' + yB + ' h8', fill: 'none', stroke: c, 'stroke-width': 2 }, svg);
          U.text(svg, XC - 28, (yA + yB) / 2, '1 RTT', { 'font-size': 12, 'font-weight': 700, 'text-anchor': 'end', fill: c });
        }
        var ly = H - 12;
        [['plain', 'plaintext', 6], ['hs', '{handshake keys}', 108], ['app', '[application keys]', 248]].forEach(function (l) {
          U.svg('line', { x1: l[2], y1: ly - 4, x2: l[2] + 20, y2: ly - 4, stroke: ENC[l[0]], 'stroke-width': 2.5, 'stroke-dasharray': l[0] === 'plain' ? '6 4' : null }, svg);
          U.text(svg, l[2] + 24, ly, l[1], { 'font-size': 11, fill: muted });
        });
        if (!k) U.text(svg, W / 2, TOP + 20, 'Press Step or Play', { 'font-size': 12, 'text-anchor': 'middle', fill: muted });
        out.textContent = k ? 'Step ' + k + ' of ' + STEPS.length + ': ' + STEPS[k - 1].ex : 'Assume the TCP connection is already open. ' + STEPS.length + ' steps.';
        bStep.disabled = k >= STEPS.length;
      }
      var offTheme = U.onTheme(draw);
      draw();
      return function () { pause(); offTheme(); };
    }
  };
})();
