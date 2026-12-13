#!/usr/bin/env node
'use strict';
/* Headless smoke test: serves the repo, loads the hub and every route of every sub-site (all list and detail pages,
 * visuals, search, fact-check, custom routes) in Chromium via Playwright, and reports console errors, page errors
 * and horizontal overflow at 390 px. Usage: node tools/smoke.js [site] [--shots dir] [--desktop-only|--mobile-only]
 * External requests (map tiles, Commons photos) are stubbed with a 1x1 PNG so the test runs offline. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { ROOT, loadSchema, loadSite } = require('./lib');

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.error('playwright is not installed'); process.exit(2); }

const args = process.argv.slice(2);
const only = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--shots');
const shotsIdx = args.indexOf('--shots');
const SHOTS = shotsIdx >= 0 ? args[shotsIdx + 1] : null;
const schema = loadSchema();
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.md': 'text/plain' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

function routesFor(site) {
  const conf = schema.sites[site];
  const { entries } = loadSite(schema, site);
  const r = ['#/', '#/search', '#/search?q=the', '#/factcheck'];
  Object.keys(conf.collections).forEach(c => r.push('#/' + c));
  entries.forEach(x => r.push('#/' + x.collection + '/' + encodeURIComponent(x.entry.id)));
  if (site === 'explore') r.push('#/map');
  if (site === 'career') r.push('#/tracker');
  return r;
}

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const problems = [];
  let pagesVisited = 0;
  const modes = [];
  if (!args.includes('--mobile-only')) modes.push({ name: 'desktop', viewport: { width: 1280, height: 900 } });
  if (!args.includes('--desktop-only')) modes.push({ name: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  for (const mode of modes) {
    const ctx = await browser.newContext({ viewport: mode.viewport, isMobile: !!mode.isMobile, hasTouch: !!mode.hasTouch, serviceWorkers: 'block' });
    await ctx.route(u => !u.href.startsWith(base), route => route.fulfill({ status: 200, contentType: 'image/png', body: PNG }));
    const targets = [['hub', base + 'index.html', ['#/', '#/search?q=sebi']]];
    for (const s of schema.siteOrder) if (!only || only === s) targets.push([s, base + s + '/', routesFor(s)]);
    for (const [name, url, routes] of targets) {
      const page = await ctx.newPage();
      let current = '';
      page.on('console', m => { if (m.type() === 'error') problems.push(`[${mode.name}] ${name} ${current}: console error: ${m.text()}`); });
      page.on('pageerror', e => problems.push(`[${mode.name}] ${name} ${current}: page error: ${e.message}`));
      await page.goto(url + routes[0], { waitUntil: 'load' });
      await page.waitForSelector('main', { timeout: 15000 });
      await page.waitForTimeout(300);
      for (const r of routes) {
        current = r;
        await page.evaluate(h => { location.hash = h; }, r);
        await page.waitForTimeout(r === '#/map' ? 800 : (r.includes('/viz') || /concepts\/|sysdesign\//.test(r) ? 120 : 25));
        pagesVisited++;
        if (mode.name === 'mobile') {
          const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: window.innerWidth,
            wide: [...document.querySelectorAll('main *')].filter(n => n.getBoundingClientRect().right > window.innerWidth + 1 && !n.closest('.table-wrap,pre,.nav,.leaflet-container,.viz-stage svg')).slice(0, 3).map(n => n.tagName + '.' + n.className) }));
          if (o.sw > o.w + 1) problems.push(`[mobile] ${name} ${r}: horizontal overflow ${o.sw}px > ${o.w}px ${o.wide.join(' ')}`);
        }
        const h1 = await page.$('main h1');
        if (!h1) problems.push(`[${mode.name}] ${name} ${r}: no <h1> rendered`);
      }
      if (SHOTS && mode.name === 'mobile') {
        fs.mkdirSync(SHOTS, { recursive: true });
        const shotRoutes = routes.filter(x => x.split('/').length <= 2).slice(0, 12);
        for (const r of shotRoutes) {
          await page.evaluate(h => { location.hash = h; }, r);
          await page.waitForTimeout(r === '#/map' ? 1000 : 150);
          await page.screenshot({ path: path.join(SHOTS, name + '-' + (r.replace(/[^a-z0-9]+/gi, '_') || 'home') + '.png') });
        }
      }
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  server.close();
  const uniq = [...new Set(problems)];
  uniq.slice(0, 200).forEach(p => console.log(p));
  console.log(`\nsmoke: ${pagesVisited} route loads, ${uniq.length} problems`);
  process.exit(uniq.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
