import fs from 'node:fs';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function konamonoStoryCard(lang='en',root='../',hub=false){
  if(lang==='ja')throw Error('Japanese konamono is reached through the language menu.');
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/konamono/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  const image=`<img src="${root}images/konamono/hero-okonomiyaki.webp" alt="" width="1200" height="800" loading="lazy" decoding="async">`;
  if(hub)return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="konamono.html" data-article="konamono" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  return `<a class="everyday-story-card" href="${root}${lang}/konamono.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="konamono"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}
export function konamonoPhotoCredit(lang='en'){
  if(lang==='ja')return '';
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/konamono/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  return `<p class="everyday-related-credits" data-edition-only="${lang}">${e(copy.creditLabel)}: <a href="https://commons.wikimedia.org/wiki/File:Okonomiyaki_cooking_on_teppan_Osaka.jpg">Lianguanlun</a> · <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>.</p>`;
}
export function addKonamonoHubCard(html,lang='en'){
  const anchor=/(<a\b[^>]*data-article="ramen"[\s\S]*?<\/a>)/;
  if(!anchor.test(html))throw Error('Missing Everyday Japan ramen card: '+lang);
  html=html.replace(anchor,match=>match+konamonoStoryCard(lang,'../',true));
  if(/<section\b[^>]*id="taste"[\s\S]*?<\/section>/.test(html)&&!html.includes('Okonomiyaki_cooking_on_teppan_Osaka.jpg')){
    html=html.replace(/(<section\b[^>]*id="taste"[\s\S]*?<\/div>)(<\/section>)/,(_,before,end)=>before+konamonoPhotoCredit(lang)+end);
  }
  return html;
}
