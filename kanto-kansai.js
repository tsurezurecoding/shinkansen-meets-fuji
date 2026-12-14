(() => {
  'use strict';

  const routeBox = document.querySelector('[data-route-timeline]');
  if (routeBox) {
    const buttons = routeBox.querySelectorAll('button[data-stop-title]');
    const badgeEl = routeBox.querySelector('[data-stop-badge-out]');
    const titleEl = routeBox.querySelector('[data-stop-title-out]');
    const descEl = routeBox.querySelector('[data-stop-desc-out]');
    const changeEl = routeBox.querySelector('[data-stop-change-out]');
    const windowEl = routeBox.querySelector('[data-stop-window-out]');
    const linkEl = routeBox.querySelector('[data-stop-link-out]');

    const ZONE_CLASS = {
      east: 'kk-badge kk-badge-east',
      mid: 'kk-badge kk-badge-mid',
      west: 'kk-badge kk-badge-west',
    };

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        const zone = btn.dataset.zone || 'east';
        if (badgeEl) {
          badgeEl.className = ZONE_CLASS[zone] || ZONE_CLASS.east;
          badgeEl.textContent = btn.dataset.stopBadge || '';
        }
        if (titleEl) titleEl.textContent = btn.dataset.stopTitle || '';
        if (descEl) descEl.textContent = btn.dataset.stopDesc || '';
        if (changeEl) changeEl.textContent = btn.dataset.stopChange || '';
        if (windowEl) windowEl.textContent = btn.dataset.stopWindow || '';
        if (linkEl) {
          if (btn.dataset.stopHref && btn.dataset.stopLinkLabel) {
            linkEl.href = btn.dataset.stopHref;
            linkEl.textContent = btn.dataset.stopLinkLabel;
            linkEl.hidden = false;
          } else {
            linkEl.hidden = true;
          }
        }
      });
    });
  }

  const filterWrap = document.querySelector('[data-compare-filter]');
  const tableBody = document.querySelector('[data-compare-rows]');
  if (filterWrap && tableBody) {
    const filterButtons = filterWrap.querySelectorAll('button[data-cat]');
    const rows = tableBody.querySelectorAll('tr[data-cat]');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.cat;
        filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        rows.forEach(row => {
          row.hidden = !(cat === 'all' || row.dataset.cat === cat);
        });
      });
    });
  }
})();
