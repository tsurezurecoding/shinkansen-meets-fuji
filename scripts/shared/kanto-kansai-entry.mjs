import fs from 'node:fs';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function kantoKansaiStoryCard(lang='en',root='../',hub=false){
  if(lang==='ja')throw Error('Japanese kanto-kansai is reached through the language menu.');
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/kanto-kansai/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  const image=`<img src="${root}images/kanto-kansai/hero-fujikawa.webp" alt="" width="1200" height="675" loading="lazy" decoding="async">`;
  if(hub)return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="kanto-kansai.html" data-article="kanto-kansai" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  return `<a class="everyday-story-card" href="${root}${lang}/kanto-kansai.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="kanto-kansai"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}
export function addKantoKansaiHubCard(html,lang='en'){
  const anchor=/(<a\b[^>]*data-article="greenhouses"[\s\S]*?<\/a>)/;
  if(!anchor.test(html))throw Error('Missing Everyday Japan greenhouses card: '+lang);
  return html.replace(anchor,match=>match+kantoKansaiStoryCard(lang,'../',true));
}
