(function () {
  'use strict';
  var modules = [
    { id: 'speed', name: 'Speed Boost', category: 'movement', icon: 'fa-bolt', description: 'Turn up the pace and move faster.', color: 'purple', tag: 'POPULAR' },
    { id: 'jump', name: 'Super Jump', category: 'movement', icon: 'fa-arrow-up', description: 'Reach new heights with every jump.', color: 'pink' },
    { id: 'fly', name: 'Fly Mode', category: 'movement', icon: 'fa-paper-plane', description: 'Take a different view from above.', color: 'blue' },
    { id: 'noclip', name: 'No Clip', category: 'movement', icon: 'fa-cube', description: 'Explore beyond the usual boundaries.', color: 'orange' },
    { id: 'esp', name: 'Player ESP', category: 'visuals', icon: 'fa-eye', description: 'Keep track of players around you.', color: 'pink' },
    { id: 'brightness', name: 'Full Bright', category: 'visuals', icon: 'fa-sun', description: 'Bring a little light to dark places.', color: 'orange' },
    { id: 'avatar', name: 'Avatar Scale', category: 'player', icon: 'fa-user', description: 'Make your presence your own.', color: 'blue' },
    { id: 'gravity', name: 'Low Gravity', category: 'world', icon: 'fa-globe', description: 'Give your world a lighter feel.', color: 'purple' }
  ];
  var key = 'vexa-preview-modules-v1';
  var saved = {};
  try {
    var restored = JSON.parse(localStorage.getItem(key));
    if (restored !== null && typeof restored === 'object' && !Array.isArray(restored)) {
      saved = restored;
    }
  } catch (e) {}
  var activeFilter = 'all';
  var grid = document.getElementById('module-grid');
  var search = document.getElementById('search');
  var toastTimer;
  function save() { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {} }
  function notify(message) { var toast = document.getElementById('toast'); toast.textContent = message; toast.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('visible'); }, 2600); }
  function render() {
    var term = search.value.trim().toLowerCase();
    var visible = modules.filter(function (item) { return (activeFilter === 'all' || item.category === activeFilter) && (item.name + ' ' + item.category + ' ' + item.description).toLowerCase().indexOf(term) !== -1; });
    grid.innerHTML = visible.map(function (item) { return '<article class="module-card"><div class="card-top"><span class="module-icon ' + item.color + '"><i class="fas ' + item.icon + '"></i></span>' + (item.tag ? '<span class="popular">✦ ' + item.tag + '</span>' : '') + '<button type="button" class="toggle ' + (saved[item.id] ? 'on' : '') + '" role="switch" aria-checked="' + Boolean(saved[item.id]) + '" aria-label="' + item.name + '" data-id="' + item.id + '"><span></span></button></div><h3>' + item.name + '</h3><p>' + item.description + '</p><div class="card-bottom"><span>' + item.category.toUpperCase() + '</span><span class="card-state">' + (saved[item.id] ? 'ENABLED' : 'DISABLED') + '</span></div></article>'; }).join('');
    document.getElementById('empty-state').hidden = visible.length !== 0;
    document.getElementById('module-count').textContent = String(visible.length).padStart(2, '0');
    var count = modules.filter(function (item) { return saved[item.id]; }).length;
    document.getElementById('active-count').textContent = count;
    document.getElementById('progress').style.width = (count / modules.length * 100) + '%';
    document.getElementById('stat-percent').textContent = Math.round(count / modules.length * 100) + '% CONFIGURED';
    document.querySelectorAll('.filter').forEach(function (button) { button.classList.toggle('active', button.dataset.filter === activeFilter); });
    document.querySelectorAll('[data-view]').forEach(function (link) { link.classList.toggle('active', link.dataset.view === activeFilter); });
  }
  grid.addEventListener('click', function (event) {
    var button = event.target.closest('[data-id]');
    if (!button) return;
    var id = button.dataset.id;
    var hadFocus = document.activeElement === button;
    saved[id] = !saved[id];
    save();
    render();
    if (hadFocus) grid.querySelector('[data-id="' + id + '"]').focus();
  });
  document.querySelectorAll('.filter').forEach(function (button) { button.addEventListener('click', function () { activeFilter = button.dataset.filter; render(); }); });
  document.querySelectorAll('[data-view]').forEach(function (link) { link.addEventListener('click', function () { activeFilter = link.dataset.view; search.value = ''; render(); }); });
  search.addEventListener('input', render);
  document.addEventListener('keydown', function (event) { if (event.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { event.preventDefault(); search.focus(); } });
  document.getElementById('reset-all').addEventListener('click', function () { saved = {}; save(); render(); notify('All modules reset.'); });
  document.querySelectorAll('[data-preset]').forEach(function (button) { button.addEventListener('click', function () { var presets = { explorer: ['speed', 'jump', 'esp', 'brightness'], speedster: ['speed', 'jump', 'fly'], custom: [] }; saved = {}; presets[button.dataset.preset].forEach(function (id) { saved[id] = true; }); save(); render(); notify(button.dataset.preset === 'custom' ? 'Fresh setup ready.' : button.querySelector('strong').textContent + ' preset loaded.'); }); });
  render();
}());
