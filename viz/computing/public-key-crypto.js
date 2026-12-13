/* Toy RSA: key generation from small primes, encrypt/decrypt, sign/verify. Toy numbers only. */
(function () {
  'use strict';
  var PAIRS = [[11, 13], [17, 19], [61, 53], [89, 97], [101, 113]];
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function modInv(a, m) {
    var r0 = m, r1 = a % m, t0 = 0, t1 = 1;
    while (r1) { var q = Math.floor(r0 / r1), t; t = r0 - q * r1; r0 = r1; r1 = t; t = t0 - q * t1; t0 = t1; t1 = t; }
    return r0 === 1 ? ((t0 % m) + m) % m : null;
  }
  // all products stay below 113*101 squared ≈ 1.3e8, far inside exact double range
  function modPow(b, e, m) { var r = 1; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e = Math.floor(e / 2); } return r; }
  function toyHash(s, n) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % n; return h; }
  function short(a, max) { return a.length > max ? a.slice(0, max).join(' ') + ' …' : a.join(' '); }

  VIZ['public-key-crypto'] = {
    title: 'Toy RSA: encrypt, decrypt, sign',
    caption: 'Pick two primes, type a short message and watch it encrypted with the public key and recovered with the private key; then tamper with a signed message.',
    mount: function (el) {
      var U = window.VIZU;
      var pi = 2, e = 17, tamper = false;
      var svg = U.svgRoot(el, 400, 250, 'RSA key values and encryption and signature flow');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      U.select(ctl, 'Primes', PAIRS.map(function (p, i) { return { value: String(i), label: 'p=' + p[0] + ', q=' + p[1] }; }), function (v) { pi = +v; fillE(); draw(); }, '2');
      var selE = U.select(ctl, 'e', ['17'], function (v) { e = +v; draw(); });
      var lab = document.createElement('label'); lab.textContent = 'Message ';
      var inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 8; inp.value = 'Hi!'; inp.className = 'input'; inp.style.width = '7em';
      lab.appendChild(inp); ctl2.appendChild(lab);
      inp.addEventListener('input', draw);
      U.checkbox(ctl2, 'Tamper with message after signing', false, function (v) { tamper = v; draw(); });

      function keys() {
        var p = PAIRS[pi][0], q = PAIRS[pi][1], n = p * q, phi = (p - 1) * (q - 1);
        return { p: p, q: q, n: n, phi: phi };
      }
      function fillE() {
        var k = keys(), c = [], cands = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
        cands.forEach(function (x) { if (x < k.phi && gcd(x, k.phi) === 1) c.push(x); });
        U.clear(selE);
        c.forEach(function (x) { var o = document.createElement('option'); o.value = o.textContent = String(x); selE.appendChild(o); });
        e = c.indexOf(17) >= 0 ? 17 : c[0];
        selE.value = String(e);
      }

      function box(x, y, w, h, title, lines, color) {
        U.svg('rect', { x: x, y: y, width: w, height: h, rx: 6, fill: U.color('bg3'), stroke: color || U.color('line'), 'stroke-width': 1.5 }, svg);
        U.text(svg, x + w / 2, y + 15, title, { 'font-size': 11, 'text-anchor': 'middle', fill: U.color('muted') });
        lines.forEach(function (l, i) { U.text(svg, x + w / 2, y + 31 + i * 14, l, { 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 600 }); });
      }
      function arrow(x1, x2, y, label) {
        var c = U.color('accent');
        U.svg('line', { x1: x1, y1: y, x2: x2 - 6, y2: y, stroke: c, 'stroke-width': 2 }, svg);
        U.svg('polygon', { points: x2 + ',' + y + ' ' + (x2 - 8) + ',' + (y - 4) + ' ' + (x2 - 8) + ',' + (y + 4), fill: c }, svg);
        U.text(svg, (x1 + x2) / 2, y - 6, label, { 'font-size': 11, 'text-anchor': 'middle', fill: c });
      }

      function draw() {
        var k = keys(), d = modInv(e, k.phi), n = k.n, ok = U.color('ok'), bad = U.color('bad');
        var msg = String(inp.value || '');
        U.clear(svg);
        U.text(svg, 200, 16, 'p = ' + k.p + ', q = ' + k.q + '  →  n = p·q = ' + n + ',  φ(n) = (p−1)(q−1) = ' + k.phi, { 'font-size': 11, 'text-anchor': 'middle' });
        U.text(svg, 200, 34, 'public key (n, e) = (' + n + ', ' + e + ')', { 'font-size': 12, 'text-anchor': 'middle', fill: ok, 'font-weight': 700 });
        U.text(svg, 200, 50, 'private key d = ' + d + '   (e·d mod φ = ' + ((e * d) % k.phi) + ')', { 'font-size': 12, 'text-anchor': 'middle', fill: bad, 'font-weight': 700 });
        var ms = [], cs = [], ds = [], skipped = 0;
        for (var i = 0; i < msg.length; i++) {
          var m = msg.charCodeAt(i);
          if (m >= n) { skipped++; continue; }
          var c = modPow(m, e, n); ms.push(m); cs.push(c); ds.push(modPow(c, d, n));
        }
        var back = ds.map(function (x) { return String.fromCharCode(x); }).join('');
        U.text(svg, 4, 72, 'Encrypt (anyone, with public e) · decrypt (only owner, with d)', { 'font-size': 11, fill: U.color('muted') });
        box(2, 80, 118, 56, 'plaintext codes', [short(ms, 3) || '—', '"' + msg.slice(0, 8) + '"']);
        arrow(120, 141, 108, 'mᵉ mod n');
        box(141, 80, 118, 56, 'ciphertext', [short(cs, 2) || '—', short(cs.slice(2), 2) || ' ']);
        arrow(259, 280, 108, 'cᵈ mod n');
        box(280, 80, 118, 56, 'decrypted', [short(ds, 3) || '—', '"' + back + '"'], back === msg ? ok : bad);
        var h = toyHash(msg, n), sig = modPow(h, d, n), recv = msg;
        if (tamper && msg.length) recv = msg.slice(0, -1) + String.fromCharCode((Math.abs(msg.charCodeAt(msg.length - 1) - 31) % 95) + 32);
        var h2 = toyHash(recv, n), chk = modPow(sig, e, n), valid = chk === h2;
        U.text(svg, 4, 160, 'Sign (owner, with d) · verify (anyone, with public e)', { 'font-size': 11, fill: U.color('muted') });
        box(2, 168, 118, 56, 'hash(message)', ['h = ' + h, '"' + msg.slice(0, 8) + '"']);
        arrow(120, 141, 196, 'hᵈ mod n');
        box(141, 168, 118, 56, 'signature + message', ['s = ' + sig, '"' + recv.slice(0, 8) + '"']);
        arrow(259, 280, 196, 'sᵉ mod n');
        box(280, 168, 118, 56, 'verify', [chk + (valid ? ' = ' : ' ≠ ') + h2, valid ? '✓ valid' : '✗ INVALID'], valid ? ok : bad);
        U.text(svg, 200, 244, 'Toy numbers — real keys are 2048+ bits (n has ~617 digits)', { 'font-size': 11, 'text-anchor': 'middle', fill: U.color('warn'), 'font-weight': 700 });
        var lines = ['Key: n = ' + n + ', φ = ' + k.phi + ', e = ' + e + ' (shares no factor with φ), d = ' + d + ' (the inverse of e mod φ).'];
        if (!msg.length) lines.push('Type a message (one number per character is encrypted).');
        else {
          lines.push('Char codes m: ' + ms.join(' '));
          lines.push('Ciphertext c = m^' + e + ' mod ' + n + ': ' + cs.join(' '));
          lines.push('Decrypted c^' + d + ' mod ' + n + ': ' + ds.join(' ') + ' → "' + back + '"');
          if (skipped) lines.push(skipped + ' character(s) skipped: code ≥ n cannot be encrypted with these primes.');
          lines.push('Signature check on "' + recv + '": ' + (valid ? 'valid — the message is unchanged and came from the key owner.' : 'invalid — the message was altered after signing.'));
          lines.push('Char-by-char encryption leaks patterns (same letter → same number); real RSA uses random padding (OAEP) and usually just encrypts a symmetric key.');
        }
        out.textContent = lines.join('\n');
      }
      var offTheme = U.onTheme(draw);
      fillE();
      draw();
      return function () { offTheme(); };
    }
  };
})();
