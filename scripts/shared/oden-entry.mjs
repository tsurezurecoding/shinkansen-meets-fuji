import fs from 'node:fs';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export function odenStoryCard(lang = 'en', root = '../', hub = false) {
  if (lang === 'ja') throw Error('Japanese oden is reached through the language menu.');
  const copy = JSON.parse(fs.readFileSync(new URL(`../../data/oden/${lang}.json`, import.meta.url), 'utf8')).entry;
  const e = escape;
  const image = `<img src="${root}images/oden/hero-oden.webp" alt="" width="760" height="507" loading="lazy" decoding="async">`;
  if (hub) {
    return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="oden.html" data-article="oden" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  }
  return `<a class="everyday-story-card" href="${root}${lang}/oden.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="oden"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}

export function addOdenHubCard(html, lang = 'en') {
  const anchor = /(<a\b[^>]*data-article="tonkatsu"[\s\S]*?<\/a>)/;
  if (!anchor.test(html)) throw Error('Missing Everyday Japan tonkatsu card: ' + lang);
  return html.replace(anchor, match => match + odenStoryCard(lang, '../', true));
}
