(function () {
  var k = 'dayoff_theme';
  var allowed = { orange: 1, ocean: 1, forest: 1, berry: 1 };
  var t = localStorage.getItem(k) || 'orange';
  if (!allowed[t]) t = 'orange';
  if (t === 'orange') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', t);
})();
