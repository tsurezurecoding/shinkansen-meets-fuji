import fs from 'node:fs';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export function yakitoriStoryCard(lang = 'en', root = '../', hub = false) {
  if (lang === 'ja') throw Error('Japanese yakitori is reached through the language menu.');
  const copy = JSON.parse(fs.readFileSync(new URL(`../../data/yakitori/${lang}.json`, import.meta.url), 'utf8')).entry;
  const e = escape;
  const image = `<img src="${root}images/yakitori/hero-yakitori.webp" alt="" width="1200" height="705" loading="lazy" decoding="async">`;
  if (hub) {
    return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="yakitori.html" data-article="yakitori" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  }
  return `<a class="everyday-story-card" href="${root}${lang}/yakitori.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="yakitori"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}

export function addYakitoriHubCard(html, lang = 'en') {
  const anchor = /(<a\b[^>]*data-article="oden"[\s\S]*?<\/a>)/;
  if (!anchor.test(html)) throw Error('Missing Everyday Japan oden card: ' + lang);
  return html.replace(anchor, match => match + yakitoriStoryCard(lang, '../', true));
}
