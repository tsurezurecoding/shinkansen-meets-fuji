import fs from 'node:fs';

export const route = 'iga-ueno.html';
export const imageRoot = 'images/iga-ueno/';
export const cover = imageRoot + 'ninja-train.webp';
export const editionPath = (lang, file = route) => (lang === 'ja' ? '' : lang + '/') + file;
export const escape = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const readCopy = lang => JSON.parse(fs.readFileSync(new URL('../locales/iga-ueno/' + lang + '.json', import.meta.url), 'utf8'));

export function renderIgaEntry(lang) {
  const copy = readCopy(lang);
  const { area, question, body, cta } = copy.card;
  const prefix = lang === 'ja' ? '' : '../';
  return `<article class="an-embed-card" id="iga-ninja-card">
      <figure class="an-iga-photo" data-photo-owner="michikusa">
        <a href="${route}"><img src="${prefix + cover}" width="1500" height="1125" alt="${escape(copy.photos[0][0])}" loading="lazy" decoding="async"></a>
        <figcaption>${escape(copy.labels.photo)} · 道草 / Michikusa</figcaption>
      </figure>
      <div class="cs-spot-body">
        <p class="cs-spot-meta"><span class="cs-pill an-pill-line">${escape(area)}</span></p>
        <p class="an-answer">${escape(question)}</p>
        <h3 class="an-question">${escape(copy.title)} · ${escape(copy.subtitle)}</h3>
        <p>${escape(body)}</p>
        <p class="an-links"><a href="${route}">${escape(cta)} →</a></p>
      </div>
    </article>`;
}
