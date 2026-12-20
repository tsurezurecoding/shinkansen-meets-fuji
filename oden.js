(() => {
  'use strict';
  const dataEl = document.getElementById('oden-data');
  if (!dataEl) return;
  let data;
  try {
    data = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }

  const items = Array.isArray(data.items) ? data.items : [];
  const presets = Array.isArray(data.presets) ? data.presets : [];
  const labels = data.labels || {};
  const choiceButtons = document.querySelectorAll('.choices button');
  const filterButtons = document.querySelectorAll('.filters button');
  const resultEl = document.querySelector('#result');
  const phraseEl = document.querySelector('#phrase');
  const hintEl = document.querySelector('#hint');
  const catalogEl = document.querySelector('#catalog');

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function picture(id) {
    const col = (id % 3) * 50;
    const row = Math.floor(id / 3) * 50;
    return `<span class="dish" style="background-position:${col}% ${row}%" aria-hidden="true"></span>`;
  }

  function selectMood(index) {
    const preset = presets[index];
    if (!preset || !resultEl || !phraseEl) return;
    choiceButtons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)));

    resultEl.innerHTML = preset.ids.map((id, i) => {
      const item = items[id];
      if (!item) return '';
      return `<div>${picture(id)}<div><b>${escapeHtml(item.name)}</b><em>${escapeHtml(preset.yakumis[i] || item.yakumi)}</em><p>${escapeHtml(item.shortNote)}</p></div></div>`;
    }).join('');

    phraseEl.textContent = preset.phrase || '';
    if (hintEl) hintEl.textContent = preset.hint || '';
  }

  function renderCatalog(filter) {
    if (!catalogEl) return;
    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String((btn.dataset.filter || 'all') === filter));
    });
    const visible = items
      .map((item, id) => ({ item, id }))
      .filter(({ item }) => filter === 'all' || item.category === filter);

    const matLabel = labels.material || 'Base';
    const yakLabel = labels.yakumi || 'Condiment';
    catalogEl.innerHTML = visible.map(({ item, id }) =>
      `<div>${picture(id)}<div><h3>${escapeHtml(item.name)} <small>${escapeHtml(item.reading)}</small></h3><p>${escapeHtml(item.detail)}</p><div class="od-meta"><span class="od-pill">${escapeHtml(matLabel)}: ${escapeHtml(item.material)}</span><span class="od-pill">${escapeHtml(yakLabel)}: ${escapeHtml(item.yakumi)}</span></div></div></div>`
    ).join('');
  }

  choiceButtons.forEach((btn, i) => btn.addEventListener('click', () => selectMood(i)));
  filterButtons.forEach((btn) => btn.addEventListener('click', () => renderCatalog(btn.dataset.filter || 'all')));

  if (presets.length) selectMood(0);
  if (items.length) renderCatalog('all');
})();
