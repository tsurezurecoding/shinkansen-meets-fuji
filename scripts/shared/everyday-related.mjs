import {yakitoriStoryCard} from './yakitori-entry.mjs';
import {omamoriStoryCard,omamoriPhotoCredit} from './omamori-entry.mjs';
import {donburiStoryCard} from './donburi-entry.mjs';
import {ramenStoryCard} from './ramen-entry.mjs';
import {konamonoStoryCard,konamonoPhotoCredit} from './konamono-entry.mjs';
import {ankoStoryCard,ankoPhotoCredit} from './anko-entry.mjs';
import {yokaiStoryCard,yokaiPhotoCredit} from './yokai-entry.mjs';
import {udonSobaStoryCard,udonSobaPhotoCredit} from './udon-soba-entry.mjs';
import {tonkatsuStoryCard} from './tonkatsu-entry.mjs';
import {odenStoryCard} from './oden-entry.mjs';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import path from 'node:path';
import { assetVersion } from './asset-version.mjs';

const stories = [
  { id: 'foods', route: 'foods.html', title: 'Small foods for your journey', note: 'Rice balls, warm buns and sweet stops.', group: 'taste' },
  { id: 'drinks', route: 'drinks.html', title: 'Japanese drinks', note: 'Tea, coffee and a new name on the shelf.', group: 'taste' },
  { id: 'beer', route: 'beer-on-shinkansen.html', title: 'Japanese beer', note: 'Meet the lagers and breweries along the railway.', group: 'taste' },
  { id: 'countryside', route: 'countryside.html', title: 'Japan’s countryside', note: 'Rice fields, tea gardens and the landscape between cities.', group: 'landscape' },
  { id: 'greenhouses', route: 'spots/gamagori-greenhouses.html', title: 'Greenhouses beside the railway', note: 'Look closer at the pale roofs around Gamagori.', group: 'landscape' },
];
const photos = {
  foods: ['foods/onigiri.webp', 'Rice balls wrapped in nori', 'A FIRST BITE', '50% 50%'],
  drinks: ['drinks/20261004-tea-shelf-michikusa.webp', 'Japanese bottled teas on a shop shelf', 'SOMETHING TO SIP', '50% 50%'],
  beer: ['beer/20261004-beer-hero-michikusa.webp', 'Japanese beer cans on a shop shelf', 'MEET THE BREWERS', '50% 35%'],
  countryside: ['20260629_omi_fuji_michikusa.jpg', 'Rice fields below Mount Mikami', 'FROM YOUR WINDOW', '40% 65%'],
  greenhouses: ['20260924_gamagori-greenhouses_19169_michikusa.jpg', 'Greenhouse roofs and a Gamagori mandarin sign', 'LOOK A LITTLE CLOSER', '45% 65%'],
};
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// exclude: stories the article already introduces in its own words, so the cards do not repeat them.
export function everydayRelatedHTML(id, englishRoot = '', exclude = []) {
  const current = stories.find(story => story.id === id) || (id === 'donburi' ? {group:'taste'} : null);
  if (!current) throw Error('Unknown Everyday Japan story: ' + id);
  const related = stories.filter(story => story.id !== id && !exclude.includes(story.id)).sort((a, b) => Number(b.group === current.group) - Number(a.group === current.group));
  const cards = related.map(story => {
    const [src, alt, label, position] = photos[story.id];
    return `<a class="everyday-story-card" href="${englishRoot}${story.route}" data-cta-track="everyday_related_click" data-cta-id="${id}_to_${story.id}"><span class="everyday-story-photo"><img src="${englishRoot}../images/${src}" alt="${escape(alt)}" width="640" height="480" loading="lazy" decoding="async" style="object-position:${position}"></span><span class="everyday-story-copy"><small>${label}</small><strong>${escape(story.title)}</strong><span>${escape(story.note)}</span><b>Read the story <span aria-hidden="true">→</span></b></span></a>`;
  }).join('');
  const credits = !related.some(story => story.id === 'foods') ? 'Photographs: Michikusa.' : 'Photographs: Michikusa. Onigiri: <a href="https://commons.wikimedia.org/wiki/File:Onigiri_001.jpg">Ocdp</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a> (resized, WebP, responsive crop).';
  return `<section class="everyday-related" aria-labelledby="everydayRelatedTitle"><div class="section-head"><div><p class="eyebrow">EVERYDAY JAPAN</p><h2 id="everydayRelatedTitle">Another small discovery.</h2></div><a class="everyday-all-stories" href="${englishRoot}everyday-japan.html">All stories <span aria-hidden="true">→</span></a></div><nav class="everyday-related-grid" aria-label="More Everyday Japan stories">${cards}${id!=='donburi'?donburiStoryCard('en',englishRoot+'../'):''}${ramenStoryCard('en',englishRoot+'../')}${konamonoStoryCard('en',englishRoot+'../')}${ankoStoryCard('en',englishRoot+'../')}${yokaiStoryCard('en',englishRoot+'../')}${udonSobaStoryCard('en',englishRoot+'../')}${tonkatsuStoryCard('en',englishRoot+'../')}${odenStoryCard('en',englishRoot+'../')}${['foods','drinks'].includes(id)?omamoriStoryCard('en',englishRoot+'../'):''}</nav>${['foods','drinks'].includes(id)?omamoriPhotoCredit():''}${konamonoPhotoCredit('en')}${ankoPhotoCredit('en')}${yokaiPhotoCredit('en')}${udonSobaPhotoCredit('en')}<p class="everyday-related-credits">${credits}</p></section>`;
}

// Reuse the existing series copy and photographs; article translations remain independent.
export function donburiRelatedHTML(lang='en') {
  const japanese=lang==='ja',edition=japanese?'en':lang;
  const dom=new JSDOM(everydayRelatedHTML('donburi',japanese?'en/':''));
  const doc=dom.window.document;
  const credit=doc.querySelector('.everyday-related-credits:not([data-edition-only])');
  if(credit)credit.innerHTML=credit.innerHTML.replace(/ \(resized, WebP, responsive crop\)\./,'.');
  if(!['en','ja'].includes(lang)){
    const dictionary=Object.assign({},...['foods','countryside','greenhouses'].map(name=>JSON.parse(fs.readFileSync(new URL(`./${name}-locales.json`,import.meta.url),'utf8'))[lang]));
    const translate=value=>{const key=value.trim();return dictionary[key]===undefined?value:value.replace(key,()=>dictionary[key]);};
    const walker=doc.createTreeWalker(doc.body,4);
    while(walker.nextNode())walker.currentNode.textContent=translate(walker.currentNode.textContent);
    for(const element of doc.querySelectorAll('[alt],[aria-label]'))for(const attr of ['alt','aria-label'])if(element.hasAttribute(attr))element.setAttribute(attr,translate(element.getAttribute(attr)));
  }
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="ramen"]')?.remove();
  grid.querySelector('[data-cta-id="konamono"]')?.remove();
  grid.querySelector('[data-cta-id="anko"]')?.remove();
  grid.querySelector('[data-cta-id="yokai"]')?.remove();
  grid.querySelector('[data-cta-id="udon-soba"]')?.remove();
  grid.querySelector('[data-cta-id="tonkatsu"]')?.remove();
  grid.querySelector('[data-cta-id="oden"]')?.remove();
  doc.querySelectorAll('.everyday-related-credits[data-edition-only]').forEach(el=>el.remove());
  grid.insertAdjacentHTML('beforeend',ramenStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',konamonoStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',ankoStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',yokaiStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',udonSobaStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',tonkatsuStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',odenStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('beforeend',omamoriStoryCard(edition,japanese?'':'../'));
  grid.insertAdjacentHTML('afterend',omamoriPhotoCredit(edition)+konamonoPhotoCredit(edition)+ankoPhotoCredit(edition)+yokaiPhotoCredit(edition)+udonSobaPhotoCredit(edition));
  if(japanese){
    const copy=JSON.parse(fs.readFileSync(new URL('../../data/omamori/ja.json',import.meta.url),'utf8'));
    doc.querySelector('#everydayRelatedTitle').textContent=copy.relatedTitle;
    doc.querySelector('.everyday-all-stories').innerHTML='記事一覧（英語） <span aria-hidden="true">→</span>';
    grid.setAttribute('aria-label','Everyday Japanの関連記事（英語）');
    for(const card of grid.querySelectorAll('a')){
      card.lang='en';
      if(['omamori','ramen','konamono','anko','yokai','udon-soba','tonkatsu','oden'].includes(card.dataset.ctaId))card.href='en/'+card.dataset.ctaId+'.html';
    }
  }
  const result=doc.body.innerHTML;dom.window.close();return result;
}

export function ramenRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="ramen"]')?.remove();
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function konamonoRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="konamono"]')?.remove();
  for(const el of doc.querySelectorAll('.everyday-related-credits[data-edition-only]')){
    if(el.innerHTML.includes('Okonomiyaki_cooking_on_teppan_Osaka.jpg'))el.remove();
  }
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function ankoRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="anko"]')?.remove();
  for(const el of doc.querySelectorAll('.everyday-related-credits[data-edition-only]')){
    if(el.innerHTML.includes('Akafuku-mochi_001.jpg'))el.remove();
  }
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function yokaiRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="yokai"]')?.remove();
  for(const el of doc.querySelectorAll('.everyday-related-credits[data-edition-only]')){
    if(el.innerHTML.includes('071020_Shigaraki_Koka_Shiga_pref_Japan01b8s5.jpg'))el.remove();
  }
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function udonSobaRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="udon-soba"]')?.remove();
  for(const el of doc.querySelectorAll('.everyday-related-credits[data-edition-only]')){
    if(el.innerHTML.includes('Mori-soba_001.jpg'))el.remove();
  }
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function tonkatsuRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="tonkatsu"]')?.remove();
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang!=='ja') grid.insertAdjacentHTML('beforeend',yakitoriStoryCard(lang));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function odenRelatedHTML(lang='en') {
  const edition=lang==='ja'?'en':lang,dom=new JSDOM(donburiRelatedHTML(lang)),doc=dom.window.document;
  const grid=doc.querySelector('.everyday-related-grid');
  grid.querySelector('[data-cta-id="oden"]')?.remove();
  grid.insertAdjacentHTML('beforeend',donburiStoryCard(edition,lang==='ja'?'':'../'));
  if(lang!=='ja') grid.insertAdjacentHTML('beforeend',yakitoriStoryCard(lang));
  if(lang==='ja'){
    const card=grid.querySelector('[data-cta-id="donburi"]');
    card.lang='en';
    card.href='en/donburi.html';
  }
  const html=doc.body.innerHTML;dom.window.close();return html;
}

export function addEverydayRelated(html, id, file, { exclude = [] } = {}) {
  const root = path.posix.relative(path.posix.dirname(file), 'en');
  const englishRoot = root ? root + '/' : '';
  const cssRoot = path.posix.relative(path.posix.dirname(file), '.') + '/';
  const stylesheet = `<link rel="stylesheet" href="${cssRoot}everyday-related.css?v=${assetVersion('everyday-related.css')}">`;
  const marker = '<section data-spot-page-shared-module="content-rail"></section>';
  if (!html.includes(marker)) throw Error('Missing related-story insertion point: ' + file);
  return html.replace('</head>', stylesheet + '\n</head>').replace(marker, everydayRelatedHTML(id, englishRoot, exclude) + '\n' + marker);
}
