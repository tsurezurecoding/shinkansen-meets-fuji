'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const output = document.querySelector('#spotter-result');
  const buttons = [...document.querySelectorAll('[data-yokai-place]')];

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (!output) return;
      output.querySelector('.om-word-label').textContent = button.dataset.kind || '';
      output.querySelector('h3').textContent = button.dataset.title || '';
      output.querySelector('.om-word-description').textContent = button.dataset.description || '';
      const tip = output.querySelector('[data-spotter-tip]');
      if (tip) tip.textContent = button.dataset.tip || '';
      const link = output.querySelector('[data-spotter-link]');
      if (link && button.dataset.target) {
        link.setAttribute('href', button.dataset.target);
        link.textContent = button.dataset.linkLabel || '';
      }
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
      dialog.showModal();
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
});
