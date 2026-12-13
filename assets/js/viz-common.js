/* Helpers for interactive visual modules (VIZ[key] = {title, caption, mount(el)}). No dependencies. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var U = window.VIZU = {};

  /** Read a theme colour: accent, fg, muted, line, bg, bg2, bg3, ok, warn, bad, c1..c6 */
  U.color = function (name) {
    return getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim() || '#888';
  };
  U.palette = function () { return ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].map(U.color); };

  /** Create an SVG element with attributes; append to parent if given. */
  U.svg = function (tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  };
  /** Responsive SVG root with a viewBox (scales to container width). */
  U.svgRoot = function (el, w, h, label) {
    var s = U.svg('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img', 'aria-label': label || '', preserveAspectRatio: 'xMidYMid meet' }, el);
    s.style.fontFamily = 'inherit';
    return s;
  };
  U.text = function (parent, x, y, str, attrs) {
    var a = { x: x, y: y, fill: U.color('fg'), 'font-size': 12 };
    if (attrs) Object.keys(attrs).forEach(function (k) { a[k] = attrs[k]; });
    var t = U.svg('text', a, parent); t.textContent = str; return t;
  };
  U.clear = function (n) { while (n && n.firstChild) n.removeChild(n.firstChild); };

  /** Responsive canvas. draw(ctx, w, h) is called on resize/theme change. Returns {canvas, ctx, redraw, destroy}. */
  U.canvas = function (el, height, draw) {
    var cv = document.createElement('canvas');
    cv.setAttribute('role', 'img');
    el.appendChild(cv);
    var ctx = cv.getContext('2d');
    var api = { canvas: cv, ctx: ctx, w: 0, h: height };
    api.redraw = function () {
      var w = Math.max(200, el.clientWidth || 320);
      var dpr = window.devicePixelRatio || 1;
      cv.width = Math.round(w * dpr); cv.height = Math.round(height * dpr);
      cv.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      api.w = w; api.h = height;
      ctx.clearRect(0, 0, w, height);
      draw(ctx, w, height);
    };
    var ro = window.ResizeObserver ? new ResizeObserver(function () { api.redraw(); }) : null;
    if (ro) ro.observe(el); else window.addEventListener('resize', api.redraw);
    var off = U.onTheme(api.redraw);
    api.destroy = function () { if (ro) ro.disconnect(); else window.removeEventListener('resize', api.redraw); off(); };
    api.redraw();
    return api;
  };

  /** Controls row */
  U.controls = function (el) { var d = document.createElement('div'); d.className = 'viz-controls'; el.appendChild(d); return d; };
  var uid = 0;
  U.slider = function (parent, o) {
    var id = 'vz' + (++uid);
    var lab = document.createElement('label'); lab.setAttribute('for', id);
    var span = document.createElement('span');
    var inp = document.createElement('input');
    inp.type = 'range'; inp.id = id; inp.min = o.min; inp.max = o.max; inp.step = o.step || 1; inp.value = o.value;
    var val = document.createElement('output'); val.setAttribute('for', id);
    var fmt = o.format || function (v) { return v; };
    function upd() { val.textContent = fmt(+inp.value); }
    span.textContent = o.label;
    lab.appendChild(span); lab.appendChild(inp); lab.appendChild(val);
    parent.appendChild(lab);
    inp.addEventListener('input', function () { upd(); if (o.oninput) o.oninput(+inp.value); });
    upd();
    return inp;
  };
  U.button = function (parent, label, onclick, primary) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (primary ? ' primary' : '');
    b.textContent = label; b.addEventListener('click', onclick); parent.appendChild(b); return b;
  };
  U.select = function (parent, label, options, onchange, value) {
    var id = 'vz' + (++uid);
    var lab = document.createElement('label'); lab.setAttribute('for', id); lab.textContent = label + ' ';
    var s = document.createElement('select'); s.id = id; s.className = 'input';
    options.forEach(function (o) {
      var op = document.createElement('option');
      if (typeof o === 'string') { op.value = o; op.textContent = o; } else { op.value = o.value; op.textContent = o.label; }
      s.appendChild(op);
    });
    if (value != null) s.value = value;
    s.addEventListener('change', function () { onchange(s.value); });
    lab.appendChild(s); parent.appendChild(lab); return s;
  };
  U.checkbox = function (parent, label, checked, onchange) {
    var lab = document.createElement('label');
    var c = document.createElement('input'); c.type = 'checkbox'; c.checked = !!checked;
    c.addEventListener('change', function () { onchange(c.checked); });
    lab.appendChild(c); lab.appendChild(document.createTextNode(' ' + label)); parent.appendChild(lab); return c;
  };
  U.out = function (el) { var d = document.createElement('div'); d.className = 'viz-out'; d.setAttribute('aria-live', 'polite'); el.appendChild(d); return d; };

  /** Re-render on theme change; returns an unsubscribe function. */
  var themeFns = [];
  U.onTheme = function (fn) { themeFns.push(fn); return function () { var i = themeFns.indexOf(fn); if (i >= 0) themeFns.splice(i, 1); }; };
  if (window.ENGINE && window.ENGINE.on) window.ENGINE.on('theme', function () { themeFns.slice().forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); });

  /** Interval that is easy to clean up. */
  U.every = function (ms, fn) { var t = setInterval(fn, ms); return function () { clearInterval(t); }; };
  U.reducedMotion = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /** Maths helpers */
  U.normCdf = function (x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989422804014327 * Math.exp(-x * x / 2);
    var p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x > 0 ? 1 - p : p;
  };
  U.normPdf = function (x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); };
  U.fmt = function (n, d) { return Number(n).toLocaleString('en-IN', { maximumFractionDigits: d == null ? 2 : d, minimumFractionDigits: 0 }); };
  U.scale = function (d0, d1, r0, r1) { return function (v) { return r0 + (v - d0) * (r1 - r0) / ((d1 - d0) || 1); }; };
  /** Seeded PRNG for repeatable simulations. */
  U.rng = function (seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1e9) / 1e9; }; };
})();
