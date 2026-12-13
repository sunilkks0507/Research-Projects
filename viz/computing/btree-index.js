/* B-tree index: inserts with node splits, search path and comparisons vs a linear scan. */
(function () {
  'use strict';
  function leaf(n) { return !n.kids.length; }

  VIZ['btree-index'] = {
    title: 'B-tree index: inserts, splits and search',
    caption: 'Insert keys and watch full nodes split and push a key upward; then search a key and compare the few comparisons with a full scan.',
    mount: function (el) {
      var U = window.VIZU;
      var order = 3, root, list, last = null, path = [], found = null, fk = null, split = [], log = '', rnd = U.rng(7);
      var wrap = document.createElement('div'); wrap.style.overflowX = 'auto'; el.appendChild(wrap);
      var svg = U.svgRoot(wrap, 400, 220, 'B-tree diagram');
      var ctl = U.controls(el), ctl2 = U.controls(el);
      var out = U.out(el);
      var lab = document.createElement('label'); lab.textContent = 'Key ';
      var inp = document.createElement('input'); inp.type = 'number'; inp.min = 1; inp.max = 99; inp.value = 42; inp.className = 'input'; inp.style.width = '5.5em';
      lab.appendChild(inp); ctl.appendChild(lab);
      U.button(ctl, 'Insert', function () { insert(+inp.value); }, true);
      U.button(ctl, 'Search', function () { search(+inp.value); });
      U.button(ctl, 'Insert random', function () {
        if (list.length >= 60) { log = 'Tree is full for this demo (60 keys).'; draw(); return; }
        var k; do { k = 1 + Math.floor(rnd() * 99); } while (list.indexOf(k) >= 0 && list.length < 99);
        insert(k);
      });
      U.select(ctl2, 'Order (max children)', ['3', '4', '5'], function (v) { order = +v; rebuild(list.slice()); log = 'Rebuilt with order ' + order + ': each node holds at most ' + (order - 1) + ' keys.'; draw(); }, '3');
      U.button(ctl2, 'Clear', function () { rebuild([]); log = 'Empty tree.'; draw(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') insert(+inp.value); });

      function rebuild(keys) {
        root = { keys: [], kids: [] }; list = [];
        keys.forEach(function (k) { add(k, true); });
        last = null; path = []; found = null; split = [];
      }
      function add(k, quiet) {
        split = []; var msgs = [];
        function ins(n) {
          var i = 0; while (i < n.keys.length && k > n.keys[i]) i++;
          if (leaf(n)) n.keys.splice(i, 0, k);
          else {
            var r = ins(n.kids[i]);
            if (r) { n.keys.splice(i, 0, r.key); n.kids.splice(i + 1, 0, r.right); }
          }
          if (n.keys.length > order - 1) {
            var mid = Math.floor((n.keys.length - 1) / 2), up = n.keys[mid];
            var right = { keys: n.keys.slice(mid + 1), kids: n.kids.slice(mid + 1) };
            msgs.push('[' + n.keys.join(' ') + '] overflowed → split, ' + up + ' moves up');
            n.keys = n.keys.slice(0, mid); n.kids = n.kids.slice(0, leaf(n) ? 0 : mid + 1);
            split.push(n, right);
            return { key: up, right: right };
          }
          return null;
        }
        var r = ins(root);
        if (r) { root = { keys: [r.key], kids: [root, r.right] }; split.push(root); msgs.push('root split → tree grows one level taller'); }
        list.push(k);
        if (!quiet) log = 'Inserted ' + k + '. ' + (msgs.length ? msgs.join('; ') + '.' : 'Leaf had room, no split.');
      }
      function insert(k) {
        if (!(k >= 1 && k <= 99) || Math.floor(k) !== k) { log = 'Enter a whole number from 1 to 99.'; draw(); return; }
        if (list.indexOf(k) >= 0) { log = k + ' is already in the index (keys are unique here).'; draw(); return; }
        if (list.length >= 60) { log = 'Tree is full for this demo (60 keys).'; draw(); return; }
        add(k); last = k; path = []; found = null; draw();
      }
      function search(k) {
        if (!(k >= 1 && k <= 99)) { log = 'Enter a number from 1 to 99.'; draw(); return; }
        path = []; found = null; fk = k; split = []; last = null;
        var n = root, cmp = 0, steps = [];
        while (n) {
          path.push(n);
          var i = 0;
          while (i < n.keys.length) { cmp++; if (k <= n.keys[i]) break; i++; }
          steps.push('[' + n.keys.join(' ') + ']');
          if (i < n.keys.length && n.keys[i] === k) { found = n; break; }
          n = leaf(n) ? null : n.kids[i];
        }
        var lin = list.indexOf(k) >= 0 ? list.indexOf(k) + 1 : list.length;
        log = 'Search ' + k + ': ' + (found ? 'found' : 'not found') + ' after visiting ' + path.length + ' node(s) ' + steps.join(' → ') +
          '\nB-tree comparisons: ' + cmp + ' · linear scan of ' + list.length + ' unsorted rows: ' + lin + ' comparisons';
        draw();
      }

      function draw() {
        var KW = 27, PAD = 6, GAP = 10, LH = 60, levels = [];
        (function walk(n, d) { (levels[d] = levels[d] || []).push(n); n.kids.forEach(function (c) { walk(c, d + 1); }); })(root, 0);
        var x = 10;
        function wOf(n) { return Math.max(1, n.keys.length) * KW + PAD; }
        (function place(n) {
          if (leaf(n)) { n._x = x; x += wOf(n) + GAP; }
          else { n.kids.forEach(place); var a = n.kids[0], b = n.kids[n.kids.length - 1]; n._x = (a._x + b._x + wOf(b)) / 2 - wOf(n) / 2; }
        })(root);
        var W = Math.max(400, x + 4), H = (levels.length - 1) * LH + 46, off = (W - x) / 2;
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        svg.style.minWidth = W > 400 ? Math.round(W * 0.8) + 'px' : '';
        U.clear(svg);
        var fg = U.color('fg'), line = U.color('line'), acc = U.color('accent'), muted = U.color('muted');
        levels.forEach(function (lv, d) {
          lv.forEach(function (n) {
            var nx = n._x + off, ny = 12 + d * LH;
            n.kids.forEach(function (c, i) {
              U.svg('line', { x1: nx + PAD / 2 + i * KW, y1: ny + 24, x2: c._x + off + wOf(c) / 2, y2: ny + LH, stroke: path.indexOf(c) >= 0 ? U.color('c2') : muted, 'stroke-width': path.indexOf(c) >= 0 ? 2.5 : 1 }, svg);
            });
          });
        });
        levels.forEach(function (lv, d) {
          lv.forEach(function (n) {
            var nx = n._x + off, ny = 12 + d * LH, onP = path.indexOf(n) >= 0, sp = split.indexOf(n) >= 0;
            U.svg('rect', { x: nx, y: ny, width: wOf(n), height: 24, rx: 4, fill: U.color('bg3'), stroke: onP ? U.color('c2') : (sp ? U.color('warn') : line), 'stroke-width': onP || sp ? 2.5 : 1.2, 'stroke-dasharray': sp && !onP ? '4 2' : null }, svg);
            if (!n.keys.length) U.text(svg, nx + wOf(n) / 2, ny + 15, '∅', { 'font-size': 11, 'text-anchor': 'middle', fill: muted });
            n.keys.forEach(function (k, i) {
              var hit = (found === n && k === fk), isNew = k === last;
              if (hit || isNew) U.svg('rect', { x: nx + PAD / 2 + i * KW + 1, y: ny + 3, width: KW - 2, height: 18, rx: 3, fill: hit ? U.color('ok') : acc }, svg);
              if (i) U.svg('line', { x1: nx + PAD / 2 + i * KW, y1: ny + 3, x2: nx + PAD / 2 + i * KW, y2: ny + 21, stroke: line }, svg);
              U.text(svg, nx + PAD / 2 + i * KW + KW / 2, ny + 16.5, String(k), { 'font-size': 13, 'text-anchor': 'middle', fill: hit || isNew ? U.color('bg') : fg, 'font-weight': 600 });
            });
          });
        });
        out.textContent = log + '\nKeys: ' + list.length + ' · height: ' + levels.length + ' level(s) · order ' + order + ' (≤ ' + (order - 1) + ' keys per node)';
      }
      var offTheme = U.onTheme(draw);
      rebuild([]);
      for (var i = 0; i < 12; i++) { var k; do { k = 1 + Math.floor(rnd() * 99); } while (list.indexOf(k) >= 0); add(k, true); }
      split = [];
      log = 'Started with 12 random keys. Try inserting or searching.';
      draw();
      return function () { offTheme(); };
    }
  };
})();
