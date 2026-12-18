(() => {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const items = Array.from(document.querySelectorAll('[data-topics]'));
  const countEl = document.getElementById('filter-count');
  if (!buttons.length || !items.length) return;

  function applyFilter(topic, updateHash = true) {
    const valid = ['all', 'labor', 'health', 'econometrics'].includes(topic) ? topic : 'all';
    let shown = 0;

    items.forEach((item) => {
      const topics = (item.getAttribute('data-topics') || '').split(/\s+/);
      const match = valid === 'all' || topics.includes(valid);
      item.classList.toggle('is-hidden', !match);
      if (match) shown += 1;
    });

    buttons.forEach((btn) => {
      const isActive = btn.getAttribute('data-filter') === valid;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (countEl) {
      countEl.textContent = valid === 'all'
        ? `Showing all ${shown} items`
        : `Showing ${shown} of ${items.length} items`;
    }

    if (updateHash) {
      if (valid === 'all') {
        history.replaceState(null, '', location.pathname);
      } else {
        history.replaceState(null, '', `#${valid}`);
      }
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter')));
  });

  const initial = location.hash.replace('#', '').toLowerCase();
  applyFilter(initial || 'all', false);
})();
