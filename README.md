# Knowledge Hub

Five sourced, fact-checked learning sites in one static, installable, offline-capable web app — plain HTML, CSS and
JavaScript, no framework, no build step beyond a small Node script, no backend.

| Site | Path | What it covers |
|---|---|---|
| Markets | `/markets/` | Indian stock market history (BSE 1875 → NSE, Sensex/NIFTY, SEBI, scams, F&O, demat, UPI-era retail) and concepts (options payoff, Greeks, IV, candlesticks, Wyckoff, position sizing, risk) with interactive visuals. Educational only — not investment advice. |
| Explore | `/explore/` | 100+ treks, forts, lakes, waterfalls and day trips within ~250 km of Bengaluru: distance, drive time, difficulty, best months, fees/permits, how to reach, safety notes, sources; filters and an OpenStreetMap map. |
| Research | `/research/` | 20 long-form explainers (tech, finance, science, Indian policy) with key facts, timeline, open questions and further reading. |
| Computing | `/computing/` | How computing and the internet work: ARPANET → today, people, networking, OS, databases, cloud, security, distributed systems, with interactive visuals (packet routing, DNS, TCP, B-trees, hashing, RSA, load balancing, CAP …). |
| Career | `/career/` | Tech career & interview prep for India: roadmaps, question bank with model answers, system-design primer, resume/LinkedIn checklists, and a progress tracker saved in `localStorage`. |

The hub (`/index.html`) links to all five, shows each site's fact-check progress and searches all of them at once.

## Structure

```
index.html                 hub
<site>/index.html          thin shell for each sub-site (markets, explore, research, computing, career)
assets/js/schema.js        sites, collections and field types — shared by the browser and the tools
assets/js/core.js          engine: script loader, hash router, renderers, search, badges, theme, PWA registration
assets/js/viz-common.js    VIZU helpers for interactive visuals
assets/js/sites/<site>.js  site-specific views (explore map/filters, career tracker, research topic pages …)
assets/css/style.css       design system (light/dark, mobile-first)
data/<site>/*.js           content: each file pushes entries into window.SITE.<collection>
viz/<site>/*.js            interactive visuals: VIZ[key] = {title, caption, mount(el)}
factcheck/PROTOCOL.md      what "fact-checked" means
factcheck/<site>/*.md      one log per fact-check slice (shown on each site's Fact-check page)
generated/                 written by tools/build.js — do not edit
vendor/leaflet/            Leaflet 1.9.4 (BSD-2), used by the Explore map
sw.js, manifest.webmanifest  offline cache and install metadata
tools/                     build, validate, slices, smoke test
```

Routing is hash-based (`markets/#/people/harshad-mehta`), so every page works on GitHub Pages without server rules.
All paths are relative, so the site works from any sub-path.

**`SPEC.md` is the data contract** — read it before adding content.

## Adding content

1. Pick the collection in `SPEC.md` and open (or create) a file in `data/<site>/` whose name starts with the collection
   name, e.g. `data/markets/people-3.js`. Keep files to 25 entries (glossaries 150).
2. Add entries:
   ```js
   window.SITE.people.push({
     id: 'new-person', title: 'New Person', role: '…', summary: '…', body: ['…'],
     sources: [{ t: 'Page title', u: 'https://…', k: 'wiki' }]
   });
   ```
3. Run the tools:
   ```bash
   node tools/build.js
   ```
   ```bash
   node tools/validate.js
   ```
4. New entries show "○ not yet checked" until they go through the fact-check process: run
   `node tools/slices.js <site>` to list unchecked entries in 25-entry slices, check them per `factcheck/PROTOCOL.md`,
   then set `checked: 'YYYY-MM'` (plus `confidence: 'medium'` / `unverified: true` where needed) and write a slice log in
   `factcheck/<site>/`.

To add a visual, create `viz/<site>/<key>.js` registering `VIZ['<key>']` (see SPEC §6), rebuild, and reference it from a
concept with `viz: '<key>'`.

## Checks

```bash
node tools/validate.js
```
```bash
node tools/smoke.js --shots /tmp/shots
```
`validate.js` checks schemas, enums, duplicate ids, URL shape, `related`/`viz` references and file sizes.
`smoke.js` (needs Playwright) serves the repo and loads every route of every site at desktop and 390 px mobile widths,
failing on console errors, page errors or horizontal overflow.

## Deploying

`.github/workflows/pages.yml` runs on every push to `main` (and on manual dispatch): checkout → `node tools/build.js` →
`node tools/validate.js` → upload the repository as the Pages artifact → deploy to the `github-pages` environment.

One-time repository settings:
1. Settings → General → Default branch = `main`.
2. Settings → Pages → Build and deployment → Source = **GitHub Actions**.
3. Re-run the "Deploy to GitHub Pages" workflow from the Actions tab (or push to `main`).

## Fact-check status (December 2026)

Every entry outside the glossaries has been through at least one fact-check round (50 slice logs in `factcheck/`).
"Fact-checked" means the main claims and at least one source were confirmed in live web-search results; "partly
verified" means some specifics could not be confirmed and were softened or removed. Source links that never appeared
in results carry an "unverified link" badge (about 1,000 of them, mostly Wikipedia pages: the claim was confirmed
elsewhere, but that exact URL was not seen).

| Site | Entries | Scored | Fact-checked | Partly verified | Pending |
|---|---|---|---|---|---|
| Markets | 403 | 255 | 118 | 137 | 0 |
| Explore | 111 | 111 | 40 | 71 | 0 |
| Research | 160 | 20 | 0 | 20 | 0 |
| Computing | 403 | 253 | 169 | 84 | 0 |
| Career | 275 | 275 | 127 | 148 | 0 |
| **Total** | **1,352** | **914** | **454** | **460** | **0** |

Glossaries (438 entries) are not scored. Fees, timings and rules change: re-run a round on a slice with
`node tools/slices.js <site>` and the process in `factcheck/PROTOCOL.md` before relying on anything time-sensitive.
Each site's **Fact-check** page shows live coverage and every log.

## Offline & install

`sw.js` precaches every page, script and data file listed in `generated/precache.js` (regenerated by `build.js`, which
also bumps the cache version). Pages are network-first with a cache fallback; other files are served from cache and
refreshed in the background. Map tiles you have viewed are kept in a small runtime cache; the place list works fully
offline. Theme choice and career progress are stored in `localStorage` only — nothing leaves the browser.

## Content and licences

Content is educational, written from cited references and checked against web-search results as described in
`factcheck/PROTOCOL.md`. Photos (Explore) are only freely licensed Wikimedia Commons images, credited on each page.
Map data © OpenStreetMap contributors. Leaflet © its authors (BSD-2-Clause, see `vendor/leaflet/LICENSE`).
Nothing on the Markets site is investment advice.
