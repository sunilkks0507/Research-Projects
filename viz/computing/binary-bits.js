/* Binary, decimal and hex: clickable bits, two's complement and the ASCII character of the low byte. */
(function () {
  'use strict';
  var CTRL = ['NUL', 'SOH', 'STX', 'ETX', 'EOT', 'ENQ', 'ACK', 'BEL', 'BS (backspace)', 'TAB', 'LF (line feed)', 'VT', 'FF', 'CR (carriage return)', 'SO', 'SI',
    'DLE', 'DC1', 'DC2', 'DC3', 'DC4', 'NAK', 'SYN', 'ETB', 'CAN', 'EM', 'SUB', 'ESC (escape)', 'FS', 'GS', 'RS', 'US'];
  function ascii(b) {
    if (b < 32) return 'control code ' + CTRL[b];
    if (b === 32) return '" " (space)';
    if (b < 127) return '"' + String.fromCharCode(b) + '"';
    if (b === 127) return 'DEL (control)';
    return 'not ASCII (ASCII is 7-bit; in UTF-8 this byte is part of a multi-byte character)';
  }
  function pad(s, n) { while (s.length < n) s = '0' + s; return s; }

  VIZ['binary-bits'] = {
    title: 'Bits, binary, hex and two\'s complement',
    caption: 'Click bits to flip them, or type a decimal or hex number; tick "signed" to see how two\'s complement turns the top bit negative.',
    mount: function (el) {
      var U = window.VIZU;
      var w = 8, signed = false, v = 65, note = '';
      var ctl = U.controls(el);
      U.select(ctl, 'Width', [{ value: '8', label: '8-bit' }, { value: '16', label: '16-bit' }], function (x) {
        var nw = +x; if (nw < w && v >= 256) note = 'Narrowed to 8 bits: the high byte was cut off.';
        w = nw; v = v % Math.pow(2, w); render();
      }, '8');
      U.checkbox(ctl, 'Signed (two\'s complement)', false, function (c) { signed = c; note = ''; render(); });
      var grid = document.createElement('div');
      grid.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin:10px 0 4px';
      el.appendChild(grid);
      var ctl2 = U.controls(el);
      function field(label, width, onset) {
        var l = document.createElement('label'); l.textContent = label;
        var i = document.createElement('input'); i.type = 'text'; i.className = 'input'; i.style.width = width; i.setAttribute('inputmode', label === 'Decimal' ? 'numeric' : 'text');
        i.addEventListener('change', function () { onset(i.value); });
        i.addEventListener('keydown', function (e) { if (e.key === 'Enter') onset(i.value); });
        l.appendChild(i); ctl2.appendChild(l); return i;
      }
      var dec = field('Decimal', '7em', function (s) {
        s = String(s).replace(/[\s,_]/g, '');
        if (!/^[-+]?\d{1,12}$/.test(s)) { note = 'Not a whole number: "' + s + '".'; render(); return; }
        var n = parseInt(s, 10), M = Math.pow(2, w), lo = signed ? -M / 2 : 0, hi = signed ? M / 2 - 1 : M - 1;
        note = n < lo || n > hi ? 'Overflow: ' + n + ' does not fit in ' + w + (signed ? '-bit signed' : '-bit unsigned') + ' (' + lo + '…' + hi + '), so it wrapped around.' : '';
        if (n < 0 && !signed && n >= -M / 2) note = 'Negative numbers need "signed" — showing its two\'s complement bit pattern.';
        v = ((n % M) + M) % M; render();
      });
      var hex = field('Hex', '5.5em', function (s) {
        s = String(s).replace(/^\s*0x/i, '').replace(/\s/g, '');
        if (!/^[0-9a-f]{1,8}$/i.test(s)) { note = 'Hex digits are 0–9 and A–F.'; render(); return; }
        var n = parseInt(s, 16), M = Math.pow(2, w);
        note = n >= M ? 'Too many hex digits for ' + w + ' bits — kept the low ' + (w / 4) + '.' : '';
        v = n % M; render();
      });
      var ctl3 = U.controls(el);
      U.button(ctl3, '+1', function () { var M = Math.pow(2, w); note = v === M - 1 ? 'Wrapped around to 0 (overflow).' : ''; v = (v + 1) % M; render(); });
      U.button(ctl3, 'NOT (flip all)', function () { v = Math.pow(2, w) - 1 - v; note = 'Inverted every bit. In two\'s complement, NOT x = −x − 1.'; render(); });
      U.button(ctl3, 'Shift left', function () { note = v >= Math.pow(2, w - 1) ? 'The top bit fell off the left end.' : 'Shift left = multiply by 2.'; v = (v * 2) % Math.pow(2, w); render(); });
      U.button(ctl3, 'Clear', function () { v = 0; note = ''; render(); });
      var out = U.out(el);

      function render() {
        U.clear(grid);
        var bytes = w / 8;
        for (var r = bytes - 1; r >= 0; r--) {
          var row = document.createElement('div');
          row.style.cssText = 'display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;max-width:420px';
          row.setAttribute('role', 'group'); row.setAttribute('aria-label', bytes > 1 ? (r ? 'high byte' : 'low byte') : 'bits');
          for (var j = 7; j >= 0; j--) {
            (function (bit) {
              var on = Math.floor(v / Math.pow(2, bit)) % 2 === 1;
              var weight = signed && bit === w - 1 ? -Math.pow(2, bit) : Math.pow(2, bit);
              var cell = document.createElement('div'); cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;min-width:0';
              var b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (on ? ' primary' : '');
              b.style.cssText = 'width:100%;padding:6px 0;font-family:var(--mono);font-size:1.05rem;font-weight:700';
              b.textContent = on ? '1' : '0';
              b.setAttribute('aria-pressed', on ? 'true' : 'false');
              b.setAttribute('aria-label', 'bit ' + bit + ', weight ' + weight + ', currently ' + (on ? 1 : 0));
              b.addEventListener('click', function () {
                var p = Math.pow(2, bit);
                v = on ? v - p : v + p; note = ''; render();
                var nb = grid.querySelectorAll('button')[(w - 1) - bit]; if (nb) nb.focus();
              });
              var s = document.createElement('span'); s.textContent = String(weight);
              s.style.cssText = 'font-size:.72rem;color:' + (weight < 0 ? 'var(--bad)' : 'var(--muted)') + ';font-family:var(--mono);white-space:nowrap';
              cell.appendChild(b); cell.appendChild(s); row.appendChild(cell);
            })(r * 8 + j);
          }
          grid.appendChild(row);
        }
        var M = Math.pow(2, w), sv = v >= M / 2 ? v - M : v, bin = pad(v.toString(2), w), hx = pad(v.toString(16).toUpperCase(), w / 4);
        dec.value = String(signed ? sv : v); hex.value = hx;
        var lines = [
          'Binary  ' + bin.replace(/(.{4})(?=.)/g, '$1 '),
          'Hex     0x' + hx + '   (each hex digit = 4 bits)',
          'Unsigned ' + v + '   Signed ' + sv + '   range ' + (signed ? (-M / 2) + '…' + (M / 2 - 1) : '0…' + (M - 1)),
          'Low byte as ASCII: ' + ascii(v % 256)
        ];
        if (signed && sv < 0) lines.push('Negative: top bit is worth ' + (-M / 2) + '. To negate, flip all bits and add 1: −' + (-sv) + ' = NOT(' + (-sv) + ') + 1.');
        if (note) lines.push(note);
        out.textContent = lines.join('\n');
      }
      render();
      return function () {};
    }
  };
})();
