# SPEC — data model and conventions

This is the contract every content file, visual and tool follows. The machine-readable
version is `assets/js/schema.js`; if the two disagree, `schema.js` wins and this file should be fixed.

## 1. Layout

```
index.html                  hub (global search, fact-check progress)
<site>/index.html           sub-site shell: markets, explore, research, computing, career
assets/js/schema.js         sites, collections, field types (shared by browser + tools)
assets/js/core.js           engine: loader, hash router, renderers, search, badges, theme
assets/js/viz-common.js     helpers for visual modules (VIZU)
assets/js/sites/<site>.js   site-specific views (map, tracker, …)
assets/css/style.css        design system (light/dark)
data/<site>/*.js            CONTENT — one file = one collection, ≤ 25 entries (glossary ≤ 150)
viz/<site>/*.js             interactive visuals, one module per file
factcheck/PROTOCOL.md       fact-check rules
factcheck/<site>/*.md       one log per fact-check slice
generated/*                 written by tools/build.js — never edit by hand
tools/build.js | validate.js | slices.js
```

## 2. Data files

Every content file is plain ES5-compatible JavaScript that only pushes object literals:

```js
/* data/markets/people-1.js — collection: people */
window.SITE.people.push({
  id: 'harshad-mehta',
  title: 'Harshad Mehta',
  role: 'Stockbroker at the centre of the 1992 securities scam',
  born: '1954', died: '2001',
  summary: 'One or two plain sentences.',
  body: ['Paragraph one.', 'Paragraph two with **bold** and a [link](https://example.org).'],
  tags: ['scam', '1990s'],
  related: ['securities-scam-1992'],
  sources: [
    { t: 'Harshad Mehta — Wikipedia', u: 'https://en.wikipedia.org/wiki/Harshad_Mehta', k: 'wiki' }
  ]
});
```

Rules:
- File name: `<collection>-<n>.js` (e.g. `timeline-1.js`, `places-south-2.js` is fine as long as it starts with the collection name). One collection per file.
- At most **25 entries per file** (glossary: at most 150). This keeps fact-check slices file-aligned so two agents never edit one file.
- No functions, no computed values, no `const`/`let` at top level, no trailing code. `node --check` must pass.
- Use single-quoted strings; escape apostrophes (`\'`) or use typographic ’.
- `id`: lowercase kebab-case `^[a-z0-9][a-z0-9-]*$`, **unique across the whole site** (all collections).
- Text fields marked `text` accept a string or an array of strings (paragraphs). Inline mini-markdown: `**bold**`, `*italic*`, `` `code` ``, `[label](https://url)`. A paragraph whose lines start with `- ` renders as a bullet list; a paragraph starting `## ` renders as a sub-heading.
- Write for a curious beginner: plain language first, jargon defined on first use.

## 3. Common fields (every collection)

| field | type | notes |
|---|---|---|
| id | id | required, unique per site |
| title | string | required (name, term, question…) |
| summary | string | 1–2 sentences; required in most collections |
| tags | string[] | optional |
| related | ids | optional; ids of other entries **in the same site** |
| sources | sources | required unless the collection says optional: `[{t, u, k, unverified?}]` |
| confidence | `"medium"` | optional; set when some specifics could not be confirmed |
| checked | `"YYYY-MM"` | set ONLY by the fact-check process (see factcheck/PROTOCOL.md) |
| note | string | optional editorial note shown in small print |

### Source object
`{ t: 'Title of page', u: 'https://…', k: 'kind' }` — kinds: `official, gov, news, book, paper, wiki, reference, dataset, video, blog, course, docs`.
Optional `unverified: true` when the link could not be confirmed during fact-check. Prefer stable URLs
(official sites, regulators, Wikipedia, RFCs, standard docs, reputable news). Never invent URLs with
made-up query strings or IDs — a real section/home page is better than a guessed deep link.

## 4. Field types

| type | meaning |
|---|---|
| `string` / `number` / `int` | as named |
| `text` | string or array of paragraph strings (mini-markdown) |
| `string[]` | array of strings |
| `url` | string starting with `https://` or `http://`, no spaces |
| `month` | `YYYY-MM` |
| `months` | array of ints 1–12 |
| `enum:a|b` | one of the listed values (`enum?:` = optional) |
| `ids` | array of entry ids in the same site |
| `viz` | key of a registered visual (`VIZ[key]`) available to the site |
| `sources` | array of source objects (≥ 1 when required) |
| `links` | array of source objects (same shape) used for reading lists |
| `photos` | `[{src, credit, license, page}]` — see Explore |
| `sections` | `[{h:'Heading', p: text}]` |
| `events` | `[{d:'1991' or '1991-07', e:'What happened'}]` |
| `stages` | `[{t:'Stage title', d?:'description', items:[{id, t, d?, r?: links}]}]` |
| `items` | `[{t:'Checklist item', why?:'Reason'}]` |

## 5. Collections per site

### markets (`data/markets/`)
- **timeline** — `year` int, `date?` ('YYYY-MM-DD' / 'YYYY-MM'), `era?` early (≤1946) | postindep (1947–1990) | liberal (1991–1999) | electronic (2000–2014) | digital (2015–), `summary`, `body?`
- **people** — `role`, `born?`, `died?`, `summary`, `body?`
- **institutions** — `type` exchange|regulator|depository|clearing|index|broker|bank|government|fund|other, `founded?`, `hq?`, `website?`, `summary`, `body?`
- **cases** — scams & crises: `year`, `amount?` (e.g. '≈ ₹4,000 crore'), `summary`, `body`, `outcome?`, `lessons?`
- **concepts** — `category` basics|instruments|derivatives|greeks|technical|risk|regulation|market-structure, `summary`, `body`, `viz?`, `formula?`, `example?`
- **glossary** — `def` (sources optional; not fact-check scored)
- **learnmore** — `url`, `kind` book|course|website|video|paper|official|podcast, `summary`, optional `unverified: true` (the url itself could not be confirmed during fact-check)

Every markets page shows the "not investment advice" notice.

### explore (`data/explore/`)
- **places** — `type` trek|hill|fort|lake|waterfall|temple|heritage|wildlife|dam|viewpoint|daytrip|park|river|cave,
  `district`, `state` Karnataka|Tamil Nadu|Andhra Pradesh|Kerala, `lat`, `lng` (decimal degrees),
  `distanceKm` (road km from central Bengaluru, MG Road), `driveTime` ('2h 30m'), `difficulty` easy|moderate|hard|none,
  `bestMonths` [ints], `fees` (state 'Free' or amounts with year if known), `permits?`, `timings?`, `howToReach`,
  `safety` string[] (≥1), `highlights?`, `summary`, `body?`, `photos?`.
  - `photos`: `[{ src, credit, license, page }]` — ONLY freely licensed images (Wikimedia Commons CC-BY/CC-BY-SA/CC0/PD).
    `src` = `https://commons.wikimedia.org/wiki/Special:FilePath/<File_name.jpg>?width=800`, `page` = the Commons file page,
    `credit` = author, `license` = e.g. 'CC BY-SA 4.0'. Omit photos entirely rather than guess a file name.
- **guides** — general guides (trek etiquette, monsoon safety, booking forest-department treks): `summary`, `body`.

### research (`data/research/`)
- **topics** — one topic per file (`topics-<id>.js`): `area` tech|finance|science|policy, `summary`,
  `keyFacts` string[] (5–10), `sections` [{h, p}] (≥ 4 sections, long-form), `timeline` [{d, e}] (≥ 5),
  `openQuestions` string[] (≥ 3), `furtherReading` links (≥ 3), `sources` (≥ 4), `updated?`.
- **glossary** — `def`.

### computing (`data/computing/`)
- **timeline** — like markets; `era?` foundations (≤1961) | arpanet (1962–1982) | internet (1983–1994) | web (1995–2005) | cloud (2006–2019) | ai (2020–)
- **people** — `role`, `born?`, `died?`, `summary`, `body?`
- **orgs** — `type` standards|company|lab|government|nonprofit|university|project, `founded?`, `hq?`, `website?`, `summary`, `body?`
- **concepts** — `category` networking|os|databases|cloud|security|distributed|web|hardware|programming, `summary`, `body`, `viz?`, `formula?`, `example?`
- **glossary**, **learnmore** — as markets.

### career (`data/career/`)
- **roadmaps** — `role`, `summary`, `stages` [{t, d?, items:[{id, t, d?, r?}]}]; item ids unique within the roadmap (tracker key = `roadmapId/itemId`).
- **questions** — `title` is the question; `topic` dsa|system-design|java|python|javascript|sql|os|networking|cloud|devops|behavioral|oop|security|ml|frontend|testing,
  `level` easy|medium|hard, `answer` text (model answer), `followups?`.
- **sysdesign** — primer chapters: `category` fundamentals|building-blocks|patterns|case-study, `summary`, `body`, `viz?` (computing visuals are available).
- **checklists** — `group` resume|linkedin|interview|offer|job-search, `summary`, `items` [{t, why?}].
- **guides** — India-specific career guides: `summary`, `body`.

## 6. Visual modules (`viz/<site>/<key>.js`)

```js
VIZ['tcp-handshake'] = {
  title: 'TCP three-way handshake',
  caption: 'One sentence telling the reader what to try.',
  mount: function (el) {           // el is an empty <div>
    var ui = VIZU.panel(el);        // helpers from assets/js/viz-common.js
    // build SVG/canvas + controls inside el
    return function cleanup() {};   // optional: stop timers/listeners
  }
};
```
- No external libraries, no network. Must work at 320 px wide (use `viewBox` SVG or a resizing canvas) and in both themes (read colours via `VIZU.color('accent')` etc.).
- All controls must be real `<button>`/`<input>` elements with labels (keyboard accessible).
- A concept references a visual with `viz: 'key'`; the concept page explains in plain language first and then mounts the visual.
- career loads `viz/computing/*` too (system-design chapters may reuse them).

## 7. Fact-check badges

| state | condition | badge |
|---|---|---|
| fact-checked | `checked` set and no `confidence` | ✓ fact-checked YYYY-MM |
| partly verified | `confidence: 'medium'` | ~ partly verified |
| pending | neither | ○ not yet checked |
| per source | `unverified: true` | unverified link |
| learnmore entry | top-level `unverified: true` | unverified link (next to the status badge) |

Coverage = (checked or medium) / entries in collections with `factcheck: true` (glossary excluded).

## 8. Tools

- `node tools/build.js` — regenerates `generated/<site>-files.js` (data + viz file lists), `generated/<site>-factcheck.js`
  (fact-check logs), `generated/search-index.js`, `generated/stats.js`, `generated/precache.js` (service-worker list).
- `node tools/validate.js [site]` — schemas, required fields, enums, duplicate ids, URL shape, `related` and `viz` references,
  entries-per-file limits. Exit code 1 on any error.
- `node tools/slices.js <site> [--json]` — unchecked entries, prioritised (people, cases, timeline, places, institutions, …,
  learnmore; glossary last), packed into ~25-entry, file-aligned slices.
