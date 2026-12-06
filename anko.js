(() => {
  'use strict';
  const picker = document.querySelector('[data-region-picker]');
  if (!picker) return;
  const buttons = picker.querySelectorAll('button[data-region-name]');
  const titleEl = picker.querySelector('.anko-region-panel [data-region-panel-title]');
  const areaEl = picker.querySelector('.anko-region-panel [data-region-panel-area]');
  const descEl = picker.querySelector('.anko-region-panel [data-region-panel-desc]');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      if (titleEl) titleEl.textContent = btn.dataset.regionName || '';
      if (areaEl) areaEl.textContent = btn.dataset.regionArea || '';
      if (descEl) descEl.textContent = btn.dataset.regionDesc || '';
    });
  });
})();
