/* Shared schema: the single source of truth for sites, collections and fields.
 * Loaded by the browser engine (window.SCHEMA) and by tools/*.js (via vm).
 * Field type strings: see SPEC.md ("Field types"). A trailing "?" means optional.
 */
(function (root) {
  var COMMON = {
    id: 'id',
    title: 'string',
    summary: 'string?',
    tags: 'string[]?',
    related: 'ids?',
    sources: 'sources',
    confidence: 'enum?:medium',
    checked: 'month?',
    note: 'string?'
  };

  var SCHEMA = {
    version: 1,
    sourceKinds: ['official', 'gov', 'news', 'book', 'paper', 'wiki', 'reference', 'dataset', 'video', 'blog', 'course', 'docs'],
    sites: {
      markets: {
        title: 'Markets',
        long: 'Indian Stock Market — History & Concepts',
        blurb: 'From the banyan tree brokers of 1875 to UPI-era retail investors: exchanges, regulators, scams, derivatives and the maths of risk.',
        icon: '📈',
        notice: 'Educational content only — not investment advice. Markets involve risk; consult a SEBI-registered adviser before investing.',
        vizDirs: ['markets'],
        collections: {
          timeline: { label: 'Timeline', view: 'timeline', fields: { year: 'int', date: 'string?', era: 'enum?:early|postindep|liberal|electronic|digital', summary: 'string', body: 'text?' } },
          people: { label: 'People', view: 'cards', fields: { role: 'string', born: 'string?', died: 'string?', summary: 'string', body: 'text?' } },
          institutions: { label: 'Institutions', view: 'cards', fields: { type: 'enum:exchange|regulator|depository|clearing|index|broker|bank|government|fund|other', founded: 'string?', hq: 'string?', website: 'url?', summary: 'string', body: 'text?' } },
          cases: { label: 'Scams & Crises', view: 'cards', fields: { year: 'int', amount: 'string?', summary: 'string', body: 'text', outcome: 'string?', lessons: 'string[]?' } },
          concepts: { label: 'Concepts', view: 'concepts', fields: { category: 'enum:basics|instruments|derivatives|greeks|technical|risk|regulation|market-structure', summary: 'string', body: 'text', viz: 'viz?', formula: 'string?', example: 'text?' } },
          glossary: { label: 'Glossary', view: 'glossary', factcheck: false, sourcesOptional: true, fields: { def: 'string' } },
          learnmore: { label: 'Learn more', view: 'links', sourcesOptional: true, fields: { url: 'url', kind: 'enum:book|course|website|video|paper|official|podcast', summary: 'string', unverified: 'bool?' } }
        }
      },
      explore: {
        title: 'Explore',
        long: 'Bangalore Weekend Explorer',
        blurb: 'Treks, forts, lakes, waterfalls and day trips within about 250 km of Bengaluru — with fees, permits, seasons and safety notes.',
        icon: '🧭',
        notice: 'Fees, timings and permit rules change often and some treks close seasonally. Check the official source before you go.',
        vizDirs: [],
        collections: {
          places: { label: 'Places', view: 'places', sliceWeight: 1, fields: {
            type: 'enum:trek|hill|fort|lake|waterfall|temple|heritage|wildlife|dam|viewpoint|daytrip|park|river|cave',
            district: 'string', state: 'enum:Karnataka|Tamil Nadu|Andhra Pradesh|Kerala',
            lat: 'number', lng: 'number', distanceKm: 'int', driveTime: 'string',
            difficulty: 'enum:easy|moderate|hard|none', bestMonths: 'months',
            fees: 'string', permits: 'string?', timings: 'string?',
            howToReach: 'text', safety: 'string[]', highlights: 'string[]?',
            summary: 'string', body: 'text?', photos: 'photos?' } },
          guides: { label: 'Guides', view: 'articles', fields: { summary: 'string', body: 'text' } }
        }
      },
      research: {
        title: 'Research',
        long: 'Deep Research Explainers',
        blurb: 'Twenty long-form, sourced explainers across technology, finance, science and Indian policy — key facts, timelines and open questions.',
        icon: '🔬',
        vizDirs: [],
        collections: {
          topics: { label: 'Topics', view: 'topics', sliceWeight: 5, fields: {
            area: 'enum:tech|finance|science|policy', summary: 'string',
            keyFacts: 'string[]', sections: 'sections', timeline: 'events',
            openQuestions: 'string[]', furtherReading: 'links', updated: 'month?' } },
          glossary: { label: 'Glossary', view: 'glossary', factcheck: false, sourcesOptional: true, fields: { def: 'string' } }
        }
      },
      computing: {
        title: 'Computing',
        long: 'How Computing & the Internet Work',
        blurb: 'ARPANET to today: the people, protocols and ideas behind networks, operating systems, databases, the cloud and security — with interactive visuals.',
        icon: '🖧',
        vizDirs: ['computing'],
        collections: {
          timeline: { label: 'Timeline', view: 'timeline', fields: { year: 'int', date: 'string?', era: 'enum?:foundations|arpanet|internet|web|cloud|ai', summary: 'string', body: 'text?' } },
          people: { label: 'People', view: 'cards', fields: { role: 'string', born: 'string?', died: 'string?', summary: 'string', body: 'text?' } },
          orgs: { label: 'Organisations', view: 'cards', fields: { type: 'enum:standards|company|lab|government|nonprofit|university|project', founded: 'string?', hq: 'string?', website: 'url?', summary: 'string', body: 'text?' } },
          concepts: { label: 'Concepts', view: 'concepts', fields: { category: 'enum:networking|os|databases|cloud|security|distributed|web|hardware|programming', summary: 'string', body: 'text', viz: 'viz?', formula: 'string?', example: 'text?' } },
          glossary: { label: 'Glossary', view: 'glossary', factcheck: false, sourcesOptional: true, fields: { def: 'string' } },
          learnmore: { label: 'Learn more', view: 'links', sourcesOptional: true, fields: { url: 'url', kind: 'enum:book|course|website|video|paper|official|podcast', summary: 'string', unverified: 'bool?' } }
        }
      },
      career: {
        title: 'Career',
        long: 'Tech Career & Interview Prep (India)',
        blurb: 'Skills roadmaps, interview question banks with model answers, a system-design primer, resume and LinkedIn checklists and a progress tracker.',
        icon: '🎯',
        vizDirs: ['computing', 'career'],
        collections: {
          roadmaps: { label: 'Roadmaps', view: 'roadmaps', sliceWeight: 2, fields: { role: 'string', summary: 'string', stages: 'stages' } },
          questions: { label: 'Question bank', view: 'questions', fields: { topic: 'enum:dsa|system-design|java|python|javascript|sql|os|networking|cloud|devops|behavioral|oop|security|ml|frontend|testing', level: 'enum:easy|medium|hard', answer: 'text', followups: 'string[]?', summary: 'string?' } },
          sysdesign: { label: 'System design', view: 'concepts', fields: { category: 'enum:fundamentals|building-blocks|patterns|case-study', summary: 'string', body: 'text', viz: 'viz?', example: 'text?' } },
          checklists: { label: 'Checklists', view: 'checklists', fields: { group: 'enum:resume|linkedin|interview|offer|job-search', summary: 'string', items: 'items' } },
          guides: { label: 'Guides', view: 'articles', fields: { summary: 'string', body: 'text' } }
        }
      }
    }
  };

  // merge common fields into each collection
  Object.keys(SCHEMA.sites).forEach(function (s) {
    var cols = SCHEMA.sites[s].collections;
    Object.keys(cols).forEach(function (c) {
      var f = {};
      Object.keys(COMMON).forEach(function (k) { f[k] = COMMON[k]; });
      Object.keys(cols[c].fields).forEach(function (k) { f[k] = cols[c].fields[k]; });
      if (cols[c].sourcesOptional) f.sources = 'sources?';
      cols[c].allFields = f;
      if (cols[c].factcheck === undefined) cols[c].factcheck = true;
      if (!cols[c].sliceWeight) cols[c].sliceWeight = 1;
    });
  });
  SCHEMA.siteOrder = ['markets', 'explore', 'research', 'computing', 'career'];
  root.SCHEMA = SCHEMA;
})(typeof window !== 'undefined' ? window : globalThis);
