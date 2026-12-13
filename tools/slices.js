#!/usr/bin/env node
'use strict';
/* List unchecked entries packed into ~25-entry, file-aligned slices.
 * Usage: node tools/slices.js <site|all> [--json] [--size 25]
 * Priority: people, cases, timeline, places, institutions/orgs, topics, questions, … learnmore; glossary excluded.
 * A slice never shares a data file with another slice, so slices can be fact-checked in parallel. */
const { loadSchema, loadSite, status } = require('./lib');

const PRIORITY = ['people', 'cases', 'timeline', 'places', 'institutions', 'orgs', 'topics', 'concepts', 'sysdesign',
  'guides', 'roadmaps', 'checklists', 'questions', 'learnmore'];

const schema = loadSchema();
const args = process.argv.slice(2);
const json = args.includes('--json');
const sizeIdx = args.indexOf('--size');
const SIZE = sizeIdx >= 0 ? +args[sizeIdx + 1] : 25;
const target = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--size') || 'all';
const sites = target === 'all' ? schema.siteOrder : [target];

const out = {};
for (const site of sites) {
  const conf = schema.sites[site];
  const { entries } = loadSite(schema, site);
  const byFile = new Map();
  for (const x of entries) {
    const col = conf.collections[x.collection];
    if (!col.factcheck) continue;
    if (status(x.entry) !== 'pending') continue;
    if (!byFile.has(x.file)) byFile.set(x.file, { file: x.file, collection: x.collection, weight: col.sliceWeight, items: [] });
    byFile.get(x.file).items.push({ id: x.entry.id, title: x.entry.title });
  }
  const files = [...byFile.values()].sort((a, b) => {
    const pa = PRIORITY.indexOf(a.collection), pb = PRIORITY.indexOf(b.collection);
    return (pa < 0 ? 99 : pa) - (pb < 0 ? 99 : pb) || a.file.localeCompare(b.file);
  });
  const slices = [];
  let cur = null;
  for (const f of files) {
    const w = f.items.length * f.weight;
    if (!cur || (cur.weight + w > SIZE && cur.weight > 0)) { cur = { n: slices.length + 1, weight: 0, entries: 0, files: [] }; slices.push(cur); }
    cur.files.push(f); cur.weight += w; cur.entries += f.items.length;
  }
  out[site] = slices.map(s => ({ slice: site + '-' + String(s.n).padStart(2, '0'), entries: s.entries, weight: s.weight,
    files: s.files.map(f => ({ file: f.file, collection: f.collection, ids: f.items.map(i => i.id) })) }));
}

if (json) { console.log(JSON.stringify(out, null, 1)); process.exit(0); }
for (const site of Object.keys(out)) {
  const total = out[site].reduce((a, s) => a + s.entries, 0);
  console.log('## ' + site + ' — ' + total + ' unchecked entries in ' + out[site].length + ' slices');
  for (const s of out[site]) {
    console.log('  ' + s.slice + ' (' + s.entries + ' entries, weight ' + s.weight + ')');
    for (const f of s.files) console.log('    ' + f.file + ' [' + f.collection + ']: ' + f.ids.join(', '));
  }
}
