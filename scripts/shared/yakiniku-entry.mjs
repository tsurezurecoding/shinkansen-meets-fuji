import fs from 'node:fs';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export function yakinikuStoryCard(lang = 'en', root = '../', hub = false) {
  const [title,note] = JSON.parse(fs.readFileSync(new URL('../../data/yakiniku/entries.json', import.meta.url),'utf8'))[lang];
  const copy = {label:'YAKINIKU',title,note,read:lang==='ja'?'記事を読む':JSON.parse(fs.readFileSync(new URL('../../data/yakitori/'+lang+'.json',import.meta.url),'utf8')).entry.read};
  const e = escape;
  const image = `<img src="${root}images/yakiniku/grill.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async">`;
  if (hub) {
    return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="yakiniku.html" data-article="yakiniku" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  }
  return `<a class="everyday-story-card" href="${lang==='ja'?'':root+lang+'/'}yakiniku.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="yakiniku"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}
