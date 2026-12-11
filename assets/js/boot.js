/* Self-Discipline in 10 Days — boot (runs before first paint to avoid a theme/language flash) */
(function () {
  var theme = 'light', lang = 'en';
  try {
    var t = localStorage.getItem('sd10_theme');
    var l = localStorage.getItem('sd10_lang');
    if (t === 'dark' || t === 'light') theme = t;
    if (l === 'fil' || l === 'en') lang = l;
  } catch (e) { /* storage unavailable: use defaults */ }
  var root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.setAttribute('lang', lang);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e0f1d' : '#f7f4ee');
})();
