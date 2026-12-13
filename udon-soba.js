(() => {
  'use strict';
  const picker = document.querySelector('[data-dashi-picker]');
  if (!picker) return;
  const buttons = picker.querySelectorAll('button[data-region-title]');
  const swatchEl = picker.querySelector('[data-dashi-swatch]');
  const titleEl = picker.querySelector('[data-dashi-title]');
  const areaEl = picker.querySelector('[data-dashi-area]');
  const descEl = picker.querySelector('[data-dashi-desc]');
  const ktEl = picker.querySelector('[data-dashi-kt]');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      if (swatchEl && btn.dataset.regionColor) swatchEl.style.background = btn.dataset.regionColor;
      if (titleEl) titleEl.textContent = btn.dataset.regionTitle || '';
      if (areaEl) areaEl.textContent = btn.dataset.regionArea || '';
      if (descEl) descEl.textContent = btn.dataset.regionDesc || '';
      if (ktEl) ktEl.textContent = btn.dataset.regionKt || '';
    });
  });
})();
