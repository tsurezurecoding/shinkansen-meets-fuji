import fs from 'node:fs';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function ankoStoryCard(lang='en',root='../',hub=false){
  if(lang==='ja')throw Error('Japanese anko is reached through the language menu.');
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/anko/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  const image=`<img src="${root}images/anko/hero-akafuku-tea.webp" alt="" width="1200" height="797" loading="lazy" decoding="async">`;
  if(hub)return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="anko.html" data-article="anko" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  return `<a class="everyday-story-card" href="${root}${lang}/anko.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="anko"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}
export function ankoPhotoCredit(lang='en'){
  if(lang==='ja')return '';
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/anko/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  return `<p class="everyday-related-credits" data-edition-only="${lang}">${e(copy.creditLabel)}: <a href="https://commons.wikimedia.org/wiki/File:Akafuku-mochi_001.jpg">Ocdp</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>.</p>`;
}
export function addAnkoHubCard(html,lang='en'){
  const anchor=/(<a\b[^>]*data-article="konamono"[\s\S]*?<\/a>)/;
  if(!anchor.test(html))throw Error('Missing Everyday Japan konamono card: '+lang);
  html=html.replace(anchor,match=>match+ankoStoryCard(lang,'../',true));
  if(/<section\b[^>]*id="taste"[\s\S]*?<\/section>/.test(html)&&!html.includes('Akafuku-mochi_001.jpg')){
    html=html.replace(/(<section\b[^>]*id="taste"[\s\S]*?)(<\/section>)/,(_,before,end)=>before+ankoPhotoCredit(lang)+end);
  }
  return html;
}
