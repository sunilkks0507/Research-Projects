/* Markets: site-specific tweaks. */
(function () {
  'use strict';
  var E = window.ENGINE;
  E.searchHint = 'Harshad Mehta, delta, SEBI';
  E.homeExtras.push(function () {
    return '<div class="box"><strong>Start here:</strong> read the <a href="#/timeline">timeline</a> from the 1875 founding of the Bombay exchange to the UPI era, ' +
      'then work through the <a href="#/concepts">concepts</a> — each one explains the idea in plain language and then lets you play with an <a href="#/viz">interactive model</a>.</div>';
  });
})();
