import fs from 'node:fs';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function yokaiStoryCard(lang='en',root='../',hub=false){
  if(lang==='ja')throw Error('Japanese yokai is reached through the language menu.');
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/yokai/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  const image=`<img src="${root}images/yokai/tanuki-shigaraki.webp" alt="" width="1200" height="803" loading="lazy" decoding="async">`;
  if(hub)return `<a class="journey-intent-card journey-intent-cloudy everyday-card" href="yokai.html" data-article="yokai" data-edition-only="${lang}">${image}<span class="journey-intent-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b class="everyday-read">${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
  return `<a class="everyday-story-card" href="${root}${lang}/yokai.html" data-edition-only="${lang}" data-cta-track="everyday_related_click" data-cta-id="yokai"><span class="everyday-story-photo">${image}</span><span class="everyday-story-copy"><small>${e(copy.label)}</small><strong>${e(copy.title)}</strong><span>${e(copy.note)}</span><b>${e(copy.read)} <span aria-hidden="true">→</span></b></span></a>`;
}
export function yokaiPhotoCredit(lang='en'){
  if(lang==='ja')return '';
  const copy=JSON.parse(fs.readFileSync(new URL(`../../data/yokai/${lang}.json`,import.meta.url),'utf8')).entry,e=escape;
  return `<p class="everyday-related-credits" data-edition-only="${lang}">${e(copy.creditLabel)}: <a href="https://commons.wikimedia.org/wiki/File:071020_Shigaraki_Koka_Shiga_pref_Japan01b8s5.jpg">663highland</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>`;
}
export function addYokaiHubCard(html,lang='en'){
  const anchor=/(<a\b[^>]*data-article="omamori"[\s\S]*?<\/a>)/;
  if(!anchor.test(html))throw Error('Missing Everyday Japan omamori card: '+lang);
  html=html.replace(anchor,match=>match+yokaiStoryCard(lang,'../',true));
  if(/<section\b[^>]*id="small-wishes"[\s\S]*?<\/section>/.test(html)&&!html.includes('071020_Shigaraki_Koka_Shiga_pref_Japan01b8s5.jpg')){
    html=html.replace(/(<section\b[^>]*id="small-wishes"[\s\S]*?)(<\/section>)/,(_,before,end)=>before+yokaiPhotoCredit(lang)+end);
  }
  return html;
}
