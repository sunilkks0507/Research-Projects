'use strict';
/* Shared helpers for build/validate/slices: load the schema and a site's data in a sandbox. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function loadSchema() {
  const ctx = { globalThis: {} };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/schema.js'), 'utf8'), ctx, { filename: 'schema.js' });
  return ctx.SCHEMA;
}

function listJs(dir) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs)
    .filter(f => f.endsWith('.js') && !f.startsWith('_'))
    .sort()
    .map(f => dir + '/' + f);
}

/** Load every data file of a site. Returns {entries:[{entry, collection, file, index}], errors:[], files:[]} */
function loadSite(schema, site) {
  const conf = schema.sites[site];
  const files = listJs('data/' + site);
  const SITE = {};
  Object.keys(conf.collections).forEach(c => { SITE[c] = []; });
  const ctx = { SITE, console };
  ctx.window = ctx;
  vm.createContext(ctx);
  const entries = [];
  const errors = [];
  for (const file of files) {
    const before = {};
    Object.keys(SITE).forEach(c => { before[c] = SITE[c].length; });
    try {
      vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), ctx, { filename: file, timeout: 2000 });
    } catch (e) {
      errors.push(file + ': failed to execute: ' + e.message);
      continue;
    }
    Object.keys(SITE).forEach(c => {
      for (let i = before[c]; i < SITE[c].length; i++) {
        entries.push({ entry: SITE[c][i], collection: c, file, index: i - before[c] });
      }
    });
    Object.keys(ctx.SITE).forEach(c => { if (!conf.collections[c]) errors.push(file + ': unknown collection SITE.' + c); });
  }
  return { entries, errors, files };
}

/** Load viz modules available to a site; returns {keys:Set, errors:[] , files:[]} */
function loadViz(schema, site) {
  const conf = schema.sites[site];
  const VIZ = {};
  const errors = [];
  const files = [];
  (conf.vizDirs || []).forEach(d => listJs('viz/' + d).forEach(f => files.push(f)));
  const ctx = { VIZ, VIZU: {}, console, document: {}, Math, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of files) {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f, timeout: 2000 }); }
    catch (e) { errors.push(f + ': failed to execute: ' + e.message); }
  }
  return { viz: VIZ, errors, files };
}

function status(e) {
  if (e.confidence === 'medium') return 'medium';
  if (e.checked) return 'checked';
  return 'pending';
}

module.exports = { ROOT, loadSchema, loadSite, loadViz, listJs, status };
