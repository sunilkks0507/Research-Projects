/* Computing: site-specific tweaks. */
(function () {
  'use strict';
  var E = window.ENGINE;
  E.searchHint = 'TCP, Vint Cerf, B-tree';
  E.homeExtras.push(function () {
    return '<div class="box"><strong>Start here:</strong> follow the <a href="#/timeline">timeline</a> from ARPANET to today, then pick a <a href="#/concepts">concept</a> — ' +
      'each page explains the idea for a beginner and then shows an <a href="#/viz">interactive visual</a> you can poke at.</div>';
  });
})();
