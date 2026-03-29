(function () {
  var STORAGE = 'dayoff_theme';
  var THEMES = ['orange', 'ocean', 'forest', 'berry'];

  function apply(id) {
    if (THEMES.indexOf(id) < 0) id = 'orange';
    if (id === 'orange') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', id);
    }
    try {
      localStorage.setItem(STORAGE, id);
    } catch (e) {}
    var sel = document.getElementById('themeSelect');
    if (sel) sel.value = id;
  }

  function bind() {
    var sel = document.getElementById('themeSelect');
    if (!sel) return;
    var current = localStorage.getItem(STORAGE) || 'orange';
    if (THEMES.indexOf(current) < 0) current = 'orange';
    sel.value = current;
    sel.addEventListener('change', function () {
      apply(sel.value);
    });
  }

  window.DayoffTheme = {
    apply: apply,
    bind: bind,
    themes: THEMES,
  };
})();
