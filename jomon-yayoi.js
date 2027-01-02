'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const panel = document.querySelector('#route-detail');
  const stops = [...document.querySelectorAll('[data-route-stop]')];
  const travelled = [...document.querySelectorAll('.jy-line-on')];
  const marks = [...document.querySelectorAll('.jy-map [data-lead], .jy-map [data-dot]')];

  stops.forEach((stop) => {
    stop.addEventListener('click', () => {
      stops.forEach((item) => item.setAttribute('aria-pressed', String(item === stop)));
      panel.querySelectorAll('[data-route-field]').forEach((field) => {
        field.textContent = stop.getAttribute('data-' + field.dataset.routeField) || '';
      });
      panel.querySelectorAll('[data-route-photo]').forEach((photo) => {
        photo.src = stop.getAttribute('data-' + photo.dataset.routePhoto + '-img');
        photo.alt = stop.getAttribute('data-' + photo.dataset.routePhoto + '-alt');
      });
      panel.querySelector('.uk-route-jump').setAttribute('href', stop.dataset.target);
      travelled.forEach((line) => line.setAttribute('stroke-dasharray', stop.dataset.len + ' 2000'));
      marks.forEach((mark) => mark.classList.toggle('is-on', (mark.dataset.lead || mark.dataset.dot) === stop.dataset.id));
    });
  });

  const dialog = document.querySelector('.om-lightbox');
  if (!dialog) return;
  let opener = null;
  document.querySelectorAll('[data-photo]').forEach((button) => {
    button.addEventListener('click', () => {
      opener = button;
      const image = dialog.querySelector('img');
      image.src = button.dataset.photo;
      image.alt = button.querySelector('img').alt;
      dialog.querySelector('p').textContent = button.dataset.caption || '';
      dialog.showModal();
    });
  });
  dialog.querySelector('.om-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});
