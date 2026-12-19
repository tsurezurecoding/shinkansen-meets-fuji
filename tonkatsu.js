(() => {
  'use strict';
  const picker = document.querySelector('[data-katsu-picker]');
  if (!picker) return;
  const buttons = picker.querySelectorAll('button[data-region-title]');
  const swatchEl = picker.querySelector('[data-katsu-swatch]');
  const titleEl = picker.querySelector('[data-katsu-title]');
  const areaEl = picker.querySelector('[data-katsu-area]');
  const descEl = picker.querySelector('[data-katsu-desc]');
  const tipEl = picker.querySelector('[data-katsu-tip]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (swatchEl && btn.dataset.regionColor) swatchEl.style.background = btn.dataset.regionColor;
      if (titleEl) titleEl.textContent = btn.dataset.regionTitle || '';
      if (areaEl) areaEl.textContent = btn.dataset.regionArea || '';
      if (descEl) descEl.textContent = btn.dataset.regionDesc || '';
      if (tipEl) tipEl.textContent = btn.dataset.regionTip || '';
    });
  });
})();
