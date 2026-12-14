#!/usr/bin/env node
'use strict';
/* Validate all content against assets/js/schema.js. Usage: node tools/validate.js [site] [--quiet] */
const { loadSchema, loadSite, loadViz } = require('./lib');

const schema = loadSchema();
const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const only = args.find(a => !a.startsWith('--'));
const sites = only ? [only] : schema.siteOrder;
if (only && !schema.sites[only]) { console.error('Unknown site ' + only); process.exit(2); }

let errorCount = 0, warnCount = 0;
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const URL_RE = /^https?:\/\/[^\s/$.?#][^\s]*$/;
const MONTH_RE = /^(19|20)\d\d-(0[1-9]|1[0-2])$/;

function err(where, msg) { errorCount++; console.log('ERROR ' + where + ': ' + msg); }
function warn(where, msg) { warnCount++; if (!quiet) console.log('warn  ' + where + ': ' + msg); }

function isText(v) { return typeof v === 'string' ? v.trim().length > 0 : Array.isArray(v) && v.length > 0 && v.every(p => typeof p === 'string'); }
function checkUrl(where, u) {
  if (typeof u !== 'string' || !URL_RE.test(u)) return err(where, 'bad URL shape: ' + JSON.stringify(u));
  if (/example\.(com|org)/.test(u)) warn(where, 'placeholder URL ' + u);
}
function checkLinks(where, arr, required, kinds) {
  if (!Array.isArray(arr)) { if (required) err(where, 'must be an array of {t,u,k}'); return; }
  if (required && arr.length === 0) err(where, 'needs at least one source');
  arr.forEach((s, i) => {
    const w = where + '[' + i + ']';
    if (!s || typeof s !== 'object') return err(w, 'not an object');
    if (typeof s.t !== 'string' || !s.t.trim()) err(w, 'missing title t');
    checkUrl(w, s.u);
    if (!kinds.includes(s.k)) err(w, 'bad kind k=' + JSON.stringify(s.k) + ' (allowed: ' + kinds.join(',') + ')');
    Object.keys(s).forEach(k => { if (!['t', 'u', 'k', 'unverified', 'note'].includes(k)) warn(w, 'unknown source key ' + k); });
  });
}

function checkField(where, type, v, ctx) {
  const optional = type.endsWith('?') || type.startsWith('enum?');
  const t = type.replace('?', '');
  if (v === undefined || v === null || v === '') {
    if (!optional) err(where, 'required field missing');
    return;
  }
  if (t === 'id') { if (typeof v !== 'string' || !ID_RE.test(v)) err(where, 'bad id ' + JSON.stringify(v)); return; }
  if (t === 'string') { if (typeof v !== 'string') err(where, 'must be a string'); return; }
  if (t === 'number') { if (typeof v !== 'number' || !isFinite(v)) err(where, 'must be a number'); return; }
  if (t === 'int') { if (!Number.isInteger(v)) err(where, 'must be an integer'); return; }
  if (t === 'text') { if (!isText(v)) err(where, 'must be a non-empty string or array of strings'); return; }
  if (t === 'string[]') { if (!Array.isArray(v) || !v.every(x => typeof x === 'string' && x.trim())) err(where, 'must be an array of non-empty strings'); return; }
  if (t === 'url') { checkUrl(where, v); return; }
  if (t === 'bool') { if (typeof v !== 'boolean') err(where, 'must be true or false'); return; }
  if (t === 'month') { if (!MONTH_RE.test(v)) err(where, 'must be YYYY-MM'); return; }
  if (t === 'months') { if (!Array.isArray(v) || !v.length || !v.every(m => Number.isInteger(m) && m >= 1 && m <= 12)) err(where, 'must be array of months 1-12'); return; }
  if (t.startsWith('enum:')) { const opts = t.slice(5).split('|'); if (!opts.includes(v)) err(where, 'must be one of ' + opts.join('|') + ', got ' + JSON.stringify(v)); return; }
  if (t === 'ids') { if (!Array.isArray(v)) return err(where, 'must be array of ids'); v.forEach(r => ctx.refs.push({ where, ref: r })); return; }
  if (t === 'viz') { ctx.vizRefs.push({ where, key: v }); return; }
  if (t === 'sources') { checkLinks(where, v, !optional, ctx.kinds); return; }
  if (t === 'links') { checkLinks(where, v, true, ctx.kinds); return; }
  if (t === 'photos') {
    if (!Array.isArray(v)) return err(where, 'must be an array');
    v.forEach((p, i) => {
      const w = where + '[' + i + ']';
      ['src', 'credit', 'license', 'page'].forEach(k => { if (typeof p[k] !== 'string' || !p[k]) err(w, 'photo needs ' + k); });
      if (p.src) checkUrl(w + '.src', p.src);
      if (p.page) checkUrl(w + '.page', p.page);
      if (p.src && !/^https:\/\/(commons|upload)\.wikimedia\.org\//.test(p.src)) warn(w, 'photo not from Wikimedia Commons — confirm the licence');
    });
    return;
  }
  if (t === 'sections') {
    if (!Array.isArray(v) || !v.length) return err(where, 'must be non-empty array of {h,p}');
    v.forEach((s, i) => { if (!s || typeof s.h !== 'string' || !isText(s.p)) err(where + '[' + i + ']', 'section needs h and p'); });
    return;
  }
  if (t === 'events') {
    if (!Array.isArray(v) || !v.length) return err(where, 'must be non-empty array of {d,e}');
    v.forEach((s, i) => { if (!s || typeof s.d !== 'string' || typeof s.e !== 'string') err(where + '[' + i + ']', 'event needs string d and e'); });
    return;
  }
  if (t === 'stages') {
    if (!Array.isArray(v) || !v.length) return err(where, 'must be non-empty array');
    const seen = new Set();
    v.forEach((s, i) => {
      const w = where + '[' + i + ']';
      if (!s || typeof s.t !== 'string') err(w, 'stage needs t');
      if (!Array.isArray(s.items) || !s.items.length) return err(w, 'stage needs items');
      s.items.forEach((it, j) => {
        const wi = w + '.items[' + j + ']';
        if (!it || typeof it.t !== 'string') err(wi, 'item needs t');
        if (!it || typeof it.id !== 'string' || !ID_RE.test(it.id)) err(wi, 'item needs kebab id');
        else if (seen.has(it.id)) err(wi, 'duplicate item id ' + it.id); else seen.add(it.id);
        if (it.r) checkLinks(wi + '.r', it.r, false, ctx.kinds);
      });
    });
    return;
  }
  if (t === 'items') {
    if (!Array.isArray(v) || !v.length) return err(where, 'must be non-empty array of {t,why?}');
    v.forEach((it, i) => { if (!it || typeof it.t !== 'string') err(where + '[' + i + ']', 'item needs t'); });
    return;
  }
  err(where, 'schema has unknown type ' + type);
}

const totals = {};
for (const site of sites) {
  const conf = schema.sites[site];
  const { entries, errors, files } = loadSite(schema, site);
  errors.forEach(e => err(site, e));
  const vz = loadViz(schema, site);
  vz.errors.forEach(e => err(site, e));
  Object.keys(vz.viz).forEach(k => {
    const m = vz.viz[k];
    if (!m || typeof m.mount !== 'function' || typeof m.title !== 'string') err('viz ' + k, 'must have title and mount()');
    else if (typeof m.caption !== 'string') warn('viz ' + k, 'missing caption');
  });
  const ids = new Map();
  const ctx = { refs: [], vizRefs: [], kinds: schema.sourceKinds };
  const perFile = {};
  for (const { entry: e, collection: c, file, index } of entries) {
    const where = file + '#' + index + (e && e.id ? '(' + e.id + ')' : '');
    perFile[file] = perFile[file] || { n: 0, cols: new Set() };
    perFile[file].n++; perFile[file].cols.add(c);
    if (!e || typeof e !== 'object') { err(where, 'entry is not an object'); continue; }
    const fields = conf.collections[c].allFields;
    Object.keys(fields).forEach(k => checkField(where + '.' + k, fields[k], e[k], ctx));
    Object.keys(e).forEach(k => { if (!(k in fields)) warn(where, 'unknown field ' + k); });
    if (e.id) {
      if (ids.has(e.id)) err(where, 'duplicate id (also in ' + ids.get(e.id) + ')');
      else ids.set(e.id, file);
    }
    if (c === 'places' && typeof e.lat === 'number' && typeof e.lng === 'number') {
      // within ~330 km box of Bengaluru (12.97, 77.59)
      if (Math.abs(e.lat - 12.97) > 3 || Math.abs(e.lng - 77.59) > 3) err(where, 'lat/lng too far from Bengaluru');
      if (e.distanceKm > 300) warn(where, 'distanceKm ' + e.distanceKm + ' > 300');
    }
    if (e.checked && e.sources && e.sources.length && e.sources.every(s => s.unverified) && e.confidence !== 'medium')
      warn(where, 'checked but every source is unverified — should be confidence medium');
  }
  Object.keys(perFile).forEach(f => {
    const p = perFile[f];
    const col = [...p.cols][0];
    const limit = col === 'glossary' ? 150 : 25;
    if (p.cols.size > 1) err(f, 'file mixes collections: ' + [...p.cols].join(','));
    if (p.n > limit) err(f, p.n + ' entries (limit ' + limit + ' per file)');
    const base = f.split('/').pop();
    if (!base.startsWith(col)) warn(f, 'file name should start with collection name "' + col + '"');
  });
  ctx.refs.forEach(r => { if (!ids.has(r.ref)) err(r.where, 'related id not found: ' + r.ref); });
  ctx.vizRefs.forEach(r => { if (!vz.viz[r.key]) err(r.where, 'viz key not registered: ' + r.key); });
  totals[site] = { files: files.length, entries: entries.length, viz: Object.keys(vz.viz).length };
}

console.log('\n' + Object.keys(totals).map(s => s + ': ' + totals[s].entries + ' entries in ' + totals[s].files + ' files, ' + totals[s].viz + ' visuals').join('\n'));
console.log(errorCount + ' errors, ' + warnCount + ' warnings');
process.exit(errorCount ? 1 : 0);
