'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const routePanel = document.querySelector('#route-detail');
  const routeButtons = [...document.querySelectorAll('[data-route-stop]')];

  routeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      routeButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (!routePanel) return;
      const titleEl = routePanel.querySelector('[data-route-title]');
      const seatEl = routePanel.querySelector('[data-route-seat]');
      const edoEl = routePanel.querySelector('[data-route-edo]');
      const nowEl = routePanel.querySelector('[data-route-now]');
      const jumpEl = routePanel.querySelector('[data-route-jump]');

      if (titleEl) titleEl.textContent = button.dataset.title || '';
      if (seatEl) seatEl.textContent = button.dataset.seat || '';
      if (edoEl) edoEl.textContent = button.dataset.edo || '';
      if (nowEl) nowEl.textContent = button.dataset.now || '';
      if (jumpEl && button.dataset.target) {
        jumpEl.setAttribute('href', button.dataset.target);
        jumpEl.textContent = button.dataset.jumpLabel || '';
      }
    });
  });

  document.querySelectorAll('[data-compare-scene]').forEach((scene) => {
    const buttons = [...scene.querySelectorAll('[data-set-view]')];
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.setView || 'both';
        scene.setAttribute('data-view', mode);
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === btn)));
      });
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
