'use strict';
(function initKintsugi() {
  const bind = () => {
    const output = document.querySelector('#kintsugi-picker-result');
    const buttons = [...document.querySelectorAll('[data-kintsugi-choice]')];

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        if (!output) return;
        const label = output.querySelector('.om-word-label');
        const heading = output.querySelector('h3');
        const desc = output.querySelector('.om-word-description');
        const duration = output.querySelector('[data-picker-duration]');
        const caution = output.querySelector('[data-picker-caution]');
        const link = output.querySelector('[data-picker-link]');

        if (label) label.textContent = button.dataset.kind || '';
        if (heading) heading.textContent = button.dataset.title || '';
        if (desc) desc.textContent = button.dataset.description || '';
        if (duration) duration.textContent = button.dataset.duration || '';
        if (caution) caution.textContent = button.dataset.caution || '';
        if (link && button.dataset.target) {
          link.setAttribute('href', button.dataset.target);
          link.textContent = button.dataset.linkLabel || '';
        }
      });
    });

    const sourceDetails = document.querySelector('#source-details');
    document.querySelectorAll('a[data-credit]').forEach((link) => {
      link.addEventListener('click', () => {
        if (sourceDetails) sourceDetails.open = true;
      });
    });

    const dialog = document.querySelector('.om-lightbox');
    if (!dialog) return;
    let opener = null;
    document.querySelectorAll('[data-photo]').forEach((button) => {
      button.addEventListener('click', () => {
        opener = button;
        const img = dialog.querySelector('img');
        const srcImg = button.querySelector('img');
        img.src = button.dataset.photo;
        img.alt = srcImg ? srcImg.alt : '';
        dialog.querySelector('p').textContent = button.dataset.caption || '';
        if (typeof dialog.showModal === 'function') dialog.showModal();
      });
    });

    const closeBtn = dialog.querySelector('.om-close');
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      if (opener) opener.focus();
    });
    dialog.addEventListener('click', (event) => {
      const b = dialog.getBoundingClientRect();
      if (
        event.clientX < b.left ||
        event.clientX > b.right ||
        event.clientY < b.top ||
        event.clientY > b.bottom
      ) {
        dialog.close();
      }
    });
  };

  if (document.querySelector('#kintsugi-picker-result') || document.readyState !== 'loading') {
    bind();
  } else {
    document.addEventListener('DOMContentLoaded', bind);
  }
})();
