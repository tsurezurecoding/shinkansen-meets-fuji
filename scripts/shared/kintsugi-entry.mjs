import fs from 'node:fs';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export function kintsugiStoryCard(lang = 'en', root = '../', hub = false) {
  if (lang === 'ja') throw Error('Japanese kintsugi is reached through the language menu.');
  const copy = JSON.parse(fs.readFileSync(new URL(`../../data/kintsugi/${lang}.json`, import.meta.url), 'utf8')).entry;
  const e = escape;
  const image = `<img src="${root}images/kintsugi/hero.webp" alt="" width="1200" height="898" loading="lazy" decoding="async">`;
  if (hub) {
    return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="kintsugi.html" data-article="kintsugi" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  }
  return `<a class="everyday-story-card" href="${root}${lang}/kintsugi.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="kintsugi"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}

export function kintsugiPhotoCredit(lang = 'en') {
  if (lang === 'ja') return '';
  const copy = JSON.parse(fs.readFileSync(new URL(`../../data/kintsugi/${lang}.json`, import.meta.url), 'utf8')).entry;
  const e = escape;
  return `<p class="everyday-related-credits" data-edition-only="${lang}">${e(copy.creditLabel)}: <a href="https://commons.wikimedia.org/wiki/File:Bol_%C3%A0_th%C3%A9_(Maison_de_la_Culture_du_Japon,_Paris)_-_Flickr_-_dalbera.png">Jean-Pierre Dalbéra</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</p>`;
}
