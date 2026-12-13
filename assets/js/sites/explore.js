/* Explore: place filters, map view (Leaflet + OpenStreetMap), place detail pages. */
(function () {
  'use strict';
  var E = window.ENGINE, esc = E.esc;
  var TYPE_ICON = { trek: '🥾', hill: '⛰️', fort: '🏰', lake: '🏞️', waterfall: '💧', temple: '🛕', heritage: '🏛️', wildlife: '🐘',
    dam: '🌊', viewpoint: '🔭', daytrip: '🚗', park: '🌳', river: '🛶', cave: '🕳️' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var TYPE_COLOR = { trek: 'c1', hill: 'c1', fort: 'c2', lake: 'c3', waterfall: 'c6', temple: 'c4', heritage: 'c4', wildlife: 'c5',
    dam: 'c3', viewpoint: 'c1', daytrip: 'c2', park: 'c5', river: 'c6', cave: 'c2' };
  E.searchHint = 'Skandagiri, waterfall, fort';
  E.extraNav.push({ after: 'places', href: '#/map', label: 'Map', desc: 'Every place on an OpenStreetMap map' });

  var state = { type: '', diff: '', maxKm: 300, month: '', q: '', sort: 'distance' };

  function monthsStrip(ms) {
    return '<div class="months" aria-label="Best months: ' + (ms || []).map(function (m) { return MONTHS[m - 1]; }).join(', ') + '">' +
      MONTHS.map(function (m, i) { return '<span class="' + ((ms || []).indexOf(i + 1) >= 0 ? 'on' : '') + '" aria-hidden="true">' + m.charAt(0) + '</span>'; }).join('') + '</div>';
  }
  function placeCard(e) {
    return '<div class="card place-card"><div class="thumb" aria-hidden="true">' + (TYPE_ICON[e.type] || '📍') + '</div>' +
      '<h3><a href="#/places/' + esc(e.id) + '">' + esc(e.title) + '</a></h3>' +
      '<p class="small">' + esc(E.cap(e.type)) + ' · ' + esc(e.district) + ' · ' + e.distanceKm + ' km · ' + esc(e.driveTime) + '</p>' +
      '<p>' + E.inline(e.summary) + '</p>' + monthsStrip(e.bestMonths) +
      '<div class="meta" style="margin-top:6px"><span class="pill">' + esc(e.difficulty === 'none' ? 'No hiking' : E.cap(e.difficulty)) + '</span>' + E.badge(e) + '</div></div>';
  }
  function matches(e) {
    if (state.type && e.type !== state.type) return false;
    if (state.diff && e.difficulty !== state.diff) return false;
    if (e.distanceKm > state.maxKm) return false;
    if (state.month && (e.bestMonths || []).indexOf(+state.month) < 0) return false;
    if (state.q && E.textOf(e).indexOf(state.q.toLowerCase()) < 0 && String(e.district).toLowerCase().indexOf(state.q.toLowerCase()) < 0) return false;
    return true;
  }
  function filtered() {
    var arr = window.SITE.places.filter(matches);
    arr.sort(state.sort === 'name' ? function (a, b) { return a.title.localeCompare(b.title); } : function (a, b) { return a.distanceKm - b.distanceKm; });
    return arr;
  }
  function filterUI(withSort) {
    var types = {};
    window.SITE.places.forEach(function (p) { types[p.type] = (types[p.type] || 0) + 1; });
    return '<div class="filters" role="group" aria-label="Filters">' +
      '<label>Search<input class="input" type="search" data-f="q" value="' + esc(state.q) + '" placeholder="Name, district…"></label>' +
      '<label>Type<select class="input" data-f="type"><option value="">All types</option>' + Object.keys(types).sort().map(function (t) {
        return '<option value="' + t + '"' + (state.type === t ? ' selected' : '') + '>' + E.cap(t) + ' (' + types[t] + ')</option>'; }).join('') + '</select></label>' +
      '<label>Difficulty<select class="input" data-f="diff"><option value="">Any</option>' + ['easy', 'moderate', 'hard', 'none'].map(function (d) {
        return '<option value="' + d + '"' + (state.diff === d ? ' selected' : '') + '>' + (d === 'none' ? 'No hiking' : E.cap(d)) + '</option>'; }).join('') + '</select></label>' +
      '<label>Good in<select class="input" data-f="month"><option value="">Any month</option>' + MONTHS.map(function (m, i) {
        return '<option value="' + (i + 1) + '"' + (+state.month === i + 1 ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select></label>' +
      '<label>Max distance: <output id="kmout">' + state.maxKm + ' km</output><input type="range" min="25" max="300" step="25" data-f="maxKm" value="' + state.maxKm + '"></label>' +
      (withSort ? '<label>Sort<select class="input" data-f="sort"><option value="distance"' + (state.sort === 'distance' ? ' selected' : '') + '>Nearest first</option><option value="name"' + (state.sort === 'name' ? ' selected' : '') + '>Name</option></select></label>' : '') +
      '</div>';
  }
  function bindFilters(main, onchange) {
    E.$$('[data-f]', main).forEach(function (n) {
      n.addEventListener(n.tagName === 'SELECT' ? 'change' : 'input', function () {
        state[n.getAttribute('data-f')] = n.type === 'range' ? +n.value : n.value;
        var o = E.$('#kmout', main); if (o) o.textContent = state.maxKm + ' km';
        onchange();
      });
    });
  }

  E.views.places = function () {
    return '<p class="muted">Distances are approximate road kilometres from central Bengaluru (MG Road). <a href="#/map">Open the map →</a></p>' +
      filterUI(true) + '<p class="muted" id="pcount" aria-live="polite"></p><div class="grid" id="plist"></div>';
  };
  E.on('render', function (o) {
    var list = E.$('#plist', o.main);
    if (!list) return;
    function draw() {
      var arr = filtered();
      E.$('#pcount', o.main).textContent = arr.length + ' of ' + window.SITE.places.length + ' places';
      list.innerHTML = arr.length ? arr.map(placeCard).join('') : '<p class="empty">No places match these filters.</p>';
    }
    bindFilters(o.main, draw);
    draw();
  });

  E.details.places = function (e) {
    var photos = (e.photos || []).map(function (p) {
      return '<figure class="photo"><img loading="lazy" src="' + esc(E.safeUrl(p.src)) + '" alt="' + esc(e.title) + '" width="800" height="533" onerror="this.parentNode.hidden=true">' +
        '<figcaption>Photo: ' + esc(p.credit) + ' · ' + esc(p.license) + ' · ' + E.extLink(p.page, 'source') + '</figcaption></figure>';
    }).join('');
    if (!photos) photos = '<div class="place-card"><div class="thumb" style="margin:0;border-radius:12px;height:120px" aria-hidden="true">' + (TYPE_ICON[e.type] || '📍') + '</div><p class="small muted">No freely licensed photo added yet.</p></div>';
    var osm = 'https://www.openstreetmap.org/?mlat=' + e.lat + '&mlon=' + e.lng + '#map=13/' + e.lat + '/' + e.lng;
    var gmaps = 'https://www.google.com/maps/dir/?api=1&destination=' + e.lat + ',' + e.lng;
    return '<p class="lead">' + E.inline(e.summary) + '</p>' + photos +
      '<dl class="kv"><dt>Type</dt><dd>' + esc(E.cap(e.type)) + '</dd><dt>Where</dt><dd>' + esc(e.district) + ', ' + esc(e.state) + '</dd>' +
      '<dt>Distance</dt><dd>≈ ' + e.distanceKm + ' km from central Bengaluru</dd><dt>Drive time</dt><dd>' + esc(e.driveTime) + ' (typical, traffic-dependent)</dd>' +
      '<dt>Difficulty</dt><dd>' + esc(e.difficulty === 'none' ? 'No hiking needed' : E.cap(e.difficulty)) + '</dd>' +
      '<dt>Entry fees</dt><dd>' + esc(e.fees) + '</dd>' + (e.permits ? '<dt>Permits</dt><dd>' + E.inline(e.permits) + '</dd>' : '') +
      (e.timings ? '<dt>Timings</dt><dd>' + esc(e.timings) + '</dd>' : '') +
      '<dt>Coordinates</dt><dd>' + e.lat.toFixed(4) + ', ' + e.lng.toFixed(4) + ' · ' + E.extLink(osm, 'OpenStreetMap') + ' · ' + E.extLink(gmaps, 'Directions') + '</dd></dl>' +
      '<h2>Best months</h2>' + monthsStrip(e.bestMonths) +
      '<h2>How to reach</h2><div class="body">' + E.md(e.howToReach) + '</div>' +
      '<div class="box" style="border-left:4px solid var(--warn)"><h2 class="small">Safety notes</h2><ul class="safety">' + e.safety.map(function (s) { return '<li>' + E.inline(s) + '</li>'; }).join('') + '</ul></div>' +
      (e.highlights ? '<h2>Highlights</h2><ul>' + e.highlights.map(function (s) { return '<li>' + E.inline(s) + '</li>'; }).join('') + '</ul>' : '') +
      (e.body ? '<h2>About</h2><div class="body">' + E.md(e.body) + '</div>' : '');
  };

  /* ---------- map ---------- */
  var leafletReady = false;
  function withLeaflet(cb) {
    if (window.L) return cb();
    E.loadCss(E.base + 'vendor/leaflet/leaflet.css');
    E.loadScripts([E.base + 'vendor/leaflet/leaflet.js'], function () { leafletReady = !!window.L; cb(); });
  }
  E.routes.map = function (parts, params, main) {
    main.innerHTML = '<p class="crumbs"><a href="#/">Explore</a> › Map</p><h1>Map</h1>' +
      '<p class="muted">Markers are coloured by type. Map data © OpenStreetMap contributors; map tiles need a connection, the list works offline.</p>' +
      filterUI(false) + '<p class="muted" id="mcount" aria-live="polite"></p><div id="map" role="region" aria-label="Map of places"></div>' +
      '<h2 class="small">Places shown</h2><ul class="small" id="mlist"></ul>';
    withLeaflet(function () {
      var el = E.$('#map', main);
      if (!el || !window.L) { if (el) el.innerHTML = '<p class="empty">Map library unavailable offline.</p>'; return; }
      var map = L.map(el, { scrollWheelZoom: false }).setView([12.97, 77.59], 8);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
      L.circleMarker([12.9757, 77.6055], { radius: 6, color: '#000', fillColor: '#fff', fillOpacity: 1, weight: 2 }).addTo(map).bindPopup('Central Bengaluru (MG Road)');
      var layer = L.layerGroup().addTo(map);
      function draw() {
        layer.clearLayers();
        var arr = filtered();
        arr.forEach(function (p) {
          L.circleMarker([p.lat, p.lng], { radius: 7, color: '#ffffff', weight: 1.5, fillColor: VIZcolor(TYPE_COLOR[p.type]), fillOpacity: 0.95 })
            .bindPopup('<strong><a href="#/places/' + esc(p.id) + '">' + esc(p.title) + '</a></strong><br>' + esc(E.cap(p.type)) + ' · ' + p.distanceKm + ' km · ' + esc(p.driveTime))
            .addTo(layer);
        });
        E.$('#mcount', main).textContent = arr.length + ' places';
        E.$('#mlist', main).innerHTML = arr.map(function (p) { return '<li><a href="#/places/' + esc(p.id) + '">' + esc(p.title) + '</a> — ' + p.distanceKm + ' km</li>'; }).join('');
      }
      bindFilters(main, draw);
      draw();
      E.cleanups.push(function () { map.remove(); });
    });
    return null;
  };
  function VIZcolor(n) { return getComputedStyle(document.documentElement).getPropertyValue('--' + (n || 'accent')).trim() || '#0b6e4f'; }

  E.homeExtras.push(function () {
    var types = {};
    window.SITE.places.forEach(function (p) { types[p.type] = (types[p.type] || 0) + 1; });
    return '<h2>Browse by type</h2><div class="chips">' + Object.keys(types).sort().map(function (t) {
      return '<a class="chip" href="#/places" data-type="' + t + '">' + (TYPE_ICON[t] || '') + ' ' + E.cap(t) + ' (' + types[t] + ')</a>';
    }).join('') + '</div>';
  });
  E.on('render', function (o) {
    E.$$('a[data-type]', o.main).forEach(function (a) { a.addEventListener('click', function () { state.type = a.getAttribute('data-type'); }); });
  });
})();
