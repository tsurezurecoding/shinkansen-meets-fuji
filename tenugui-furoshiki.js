(() => {
const buttons = [...document.querySelectorAll('.options button')];
const box = document.querySelector('.result');
const { options: data, pics, images } = JSON.parse(document.getElementById('cloth-options').textContent);
data[0][2] = box.querySelector('p').textContent;
buttons.forEach((button,i) => button.addEventListener('click', () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  const [file, alt] = pics[i];
  const photo = box.querySelector('.sample');
  photo.dataset.photo = images + file + '.webp';
  photo.setAttribute('aria-label', alt + ' ↗');
  photo.querySelector('img').src = photo.dataset.photo;
  photo.querySelector('img').alt = alt;
  ['h3','b','p'].forEach((tag,j) => box.querySelector(tag).textContent = data[i][j]);
}));
// Photo lightbox
  const dialog = document.querySelector('.don-lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const imgEl = dialog.querySelector('img');
    const capEl = dialog.querySelector('p');
    const closeBtn = dialog.querySelector('.don-close');

    document.querySelectorAll('button.don-photo[data-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-photo');
        const thumb = btn.querySelector('img');
        const fig = btn.closest('figure');
        const figcap = fig ? fig.querySelector('figcaption') : null;
        if (imgEl && src) {
          imgEl.src = src;
          imgEl.alt = thumb ? thumb.alt : '';
        }
        if (capEl) {
          capEl.textContent = figcap ? figcap.textContent.trim() : (thumb ? thumb.alt : '');
        }
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
})();
