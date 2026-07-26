/* Shared theme and season behavior for every page. */

(function () {
  'use strict';

  var STORE = 'theme';
  var root = document.documentElement;
  var SEASONS = [
    'зима', 'зима', 'зима', 'пролет', 'пролет', 'лято',
    'лято', 'лято', 'есен', 'есен', 'есен', 'зима'
  ];

  function theme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applySavedTheme() {
    try {
      var saved = localStorage.getItem(STORE);
      if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
    } catch (e) {}
  }

  function setTheme(next) {
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(STORE, next); } catch (e) {}
    root.dispatchEvent(new CustomEvent('site:themechange', { detail: { theme: next } }));
  }

  function initializeControls() {
    var now = new Date();
    var seasonText = SEASONS[now.getMonth()] + '  \u00b7  ' +
      now.toLocaleDateString('en-GB', { month: 'long' });

    Array.prototype.forEach.call(
      document.querySelectorAll('.season-note, #season-note'),
      function (note) { note.textContent = seasonText; }
    );

    var button = document.getElementById('theme-toggle');
    if (!button) return;

    function syncButton() {
      button.textContent = theme() === 'dark' ? 'light' : 'dark';
      button.setAttribute('aria-label', 'Switch to ' + button.textContent + ' theme');
    }

    syncButton();
    button.addEventListener('click', function () {
      setTheme(theme() === 'dark' ? 'light' : 'dark');
      syncButton();
    });
  }

  applySavedTheme();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeControls);
  } else {
    initializeControls();
  }

  window.SITE_UI = {
    getTheme: theme,
    setTheme: setTheme
  };
})();
