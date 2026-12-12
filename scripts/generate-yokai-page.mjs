import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead} from './shared/content-metadata.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';
import {withLocaleRegistry,languages,editions} from './shared/locales.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {yokaiRelatedHTML} from './shared/everyday-related.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const origin='https://www.michikusa-travel.com';
const photos=JSON.parse(fs.readFileSync(path.join(root,'data/yokai-photo-sources.json'),'utf8'));
const check=process.argv.includes('--check');
const requestedLang=process.argv.includes('--lang')?process.argv[process.argv.indexOf('--lang')+1]:null;
if(requestedLang&&!languages.includes(requestedLang))throw Error('Unknown yokai language: '+requestedLang);
const e=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sourceUrls={
  gov:'https://www.gov-online.go.jp/hlj/en/march_2026/march_2026-03.html',
  mlit:'https://www.mlit.go.jp/tagengo-db/en/R6-00387.html',
  inari:'https://inari.jp/',
  kappabashi:'https://www.kappabashi.or.jp/'
};

for(const lang of requestedLang?[requestedLang]:languages){
  const copy=JSON.parse(fs.readFileSync(path.join(root,`data/yokai/${lang}.json`),'utf8'));
  if(copy.lang!==lang)throw Error('Yokai copy language mismatch: '+lang);
  const prefix=lang==='ja'?'':'../',file=lang==='ja'?'yokai.html':`${lang}/yokai.html`;
  const heading=value=>lang==='ja'?value.split('|').map(part=>`<span class="copy-chunk">${e(part)}</span>`).join(''):e(value.replaceAll('|',' '));
  const credit=photo=>`${copy.photoCreditLabel}: ${photo.author} · ${photo.license}`;
  const kizakuraHref=lang==='ja'||lang==='en'?'spots/kizakura-otsukaresama-sign.html':'../en/spots/kizakura-otsukaresama-sign.html';
  const hubHref=lang==='ja'?'en/everyday-japan.html?lang=en':'everyday-japan.html';

  const picture=(id,hero=false,extraClass='',zoomLabel='')=>{
    const p=photos.find(photo=>photo.id===id),c=copy.photos[id];
    const hasCredit=!p.selfShot;
    const figClass=`om-photo${extraClass?' '+extraClass:''}`;
    const fullCaption=hasCredit?`${c.fullCaption} ${credit(p)}`:c.fullCaption;
    const creditHtml=hasCredit?` <a href="#credit-${id}" data-credit="${id}">${e(credit(p))}</a>`:'';
    const zoom=zoomLabel||copy.photoZoom;
    return `<figure class="${figClass}"><button type="button" class="om-photo-button" data-photo="${prefix+p.filename}" data-photo-id="${id}" data-caption="${e(fullCaption)}" aria-label="${e(c.openLabel)}"><img src="${prefix+p.filename}" width="${p.width}" height="${p.height}" alt="${e(c.alt)}" ${hero?'fetchpriority="high"':'loading="lazy"'} decoding="async"><span>${e(zoom)} ↗</span></button><figcaption>${e(c.caption)}${creditHtml}</figcaption></figure>`;
  };
  const chapterHead=c=>`<header class="chapter-heading"><p class="eyebrow">${e(c.kicker)}</p><h2 id="${c.id}-title">${heading(c.title)}</h2>${c.intro?`<p>${e(c.intro)}</p>`:''}</header>`;

  const parts=copy.chapters.map(c=>{
    let body='';
    if(c.id==='about'){
      body=`<div class="om-reading">${copy.aboutParagraphs.map(text=>`<p>${e(text)}</p>`).join('')}</div>`
        +`<div class="om-compare" aria-label="${e(copy.compareLabel)}">${copy.comparisons.map(item=>`<article><p class="om-kanji" lang="ja">${e(item.kanji)}</p><small>${e(item.romaji)}</small><h3>${e(item.title)}</h3><p>${e(item.text)}</p><p class="om-compare-link"><a href="${e(item.href)}">${e(item.linkLabel)} <span aria-hidden="true">${e(item.arrow)}</span></a></p></article>`).join('')}</div>`;
    }
    if(c.id==='spotter'){
      const first=copy.spotterPlaces[0];
      body=`<div class="om-word-picker"><p>${e(copy.spotterPrompt)}</p><div class="yk-place-grid" role="group" aria-label="${e(copy.spotterGroupLabel)}">${copy.spotterPlaces.map((pl,i)=>`<button type="button" data-yokai-place="${e(pl.id)}" data-kind="${e(pl.kind)}" data-title="${e(pl.title)}" data-description="${e(pl.description)}" data-tip="${e(pl.tip)}" data-target="${e(pl.target)}" data-link-label="${e(pl.linkLabel)}" aria-pressed="${i===0}" aria-controls="spotter-result"><strong>${e(pl.label)}</strong><span>${e(pl.sub)}</span></button>`).join('')}</div>`
        +`<div class="om-word-result" id="spotter-result" role="region" aria-label="${e(copy.spotterResultLabel)}" aria-live="polite" aria-atomic="true"><p class="om-word-label">${e(first.kind)}</p><h3>${e(first.title)}</h3><p class="om-word-description">${e(first.description)}</p><div class="yk-result-meta"><span data-spotter-tip>${e(first.tip)}</span><a href="${e(first.target)}" data-spotter-link>${e(first.linkLabel)}</a></div></div>`
        +`<noscript><dl>${copy.spotterPlaces.slice(1).map(pl=>`<dt>${e(pl.label)}</dt><dd>${e(pl.description)}</dd>`).join('')}</dl></noscript></div>`;
    }
    if(c.id==='shop-shrine'){
      body=`<div class="om-companions">`
        +`<article id="tanuki" class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(copy.tanuki.kanji)}</p><small>${e(copy.tanuki.romaji)}</small><h3>${heading(copy.tanuki.title)}</h3></header><div class="om-companion-media">${picture('tanuki-shop-miyajima')}</div><p class="om-companion-summary">${e(copy.tanuki.summary)}</p><dl class="om-companion-points">${copy.tanuki.points.map(pt=>`<div><dt>${e(pt.term)}</dt><dd>${e(pt.text)}</dd></div>`).join('')}</dl></article>`
        +`<article id="kitsune" class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(copy.kitsune.kanji)}</p><small>${e(copy.kitsune.romaji)}</small><h3>${heading(copy.kitsune.title)}</h3></header><div class="om-companion-media">${picture('kitsune-fushimi-inari')}</div><p class="om-companion-summary">${e(copy.kitsune.summary)}</p><dl class="om-companion-points">${copy.kitsune.points.map(pt=>`<div><dt>${e(pt.term)}</dt><dd>${e(pt.text)}</dd></div>`).join('')}</dl><div class="yk-card-links"><a class="yk-spot-link" href="omamori.html">${e(copy.kitsune.omamoriLink)} →</a></div></article>`
        +`</div>`;
    }
    if(c.id==='roof-mountain'){
      body=`<div class="om-companions">`
        +`<article id="onigawara" class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(copy.onigawara.kanji)}</p><small>${e(copy.onigawara.romaji)}</small><h3>${heading(copy.onigawara.title)}</h3></header><div class="om-companion-media">${picture('onigawara-roof')}</div><p class="om-companion-summary">${e(copy.onigawara.summary)}</p><dl class="om-companion-points">${copy.onigawara.points.map(pt=>`<div><dt>${e(pt.term)}</dt><dd>${e(pt.text)}</dd></div>`).join('')}</dl><div class="yk-card-links"><a class="yk-spot-link" href="omamori.html#choose">${e(copy.onigawara.omamoriLink)} →</a><a class="yk-spot-link" href="castles.html">${e(copy.onigawara.castlesLink)} →</a></div></article>`
        +`<article id="tengu" class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(copy.tengu.kanji)}</p><small>${e(copy.tengu.romaji)}</small><h3>${heading(copy.tengu.title)}</h3></header><div class="om-companion-media">${picture('tengu-kurama')}</div><p class="om-companion-summary">${e(copy.tengu.summary)}</p><dl class="om-companion-points">${copy.tengu.points.map(pt=>`<div><dt>${e(pt.term)}</dt><dd>${e(pt.text)}</dd></div>`).join('')}</dl></article>`
        +`</div>`;
    }
    if(c.id==='river-sign'){
      body=`<div class="om-reading"><p>${e(copy.riverLead)}</p></div><div class="om-companions">`
        +`<article class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(copy.kappaStreet.kanji)}</p><small>${e(copy.kappaStreet.romaji)}</small><h3>${heading(copy.kappaStreet.title)}</h3></header><div class="om-companion-media">${picture('kappa-kappabashi')}</div><p class="om-companion-summary">${e(copy.kappaStreet.summary)}</p></article>`
        +`<article class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(copy.kappaSign.kanji)}</p><small>${e(copy.kappaSign.romaji)}</small><h3>${heading(copy.kappaSign.title)}</h3></header><div class="om-companion-media">${picture('kizakura-sign-michikusa')}</div><p class="om-companion-summary">${e(copy.kappaSign.summary)}</p><div class="yk-card-links"><a class="yk-spot-link" href="${kizakuraHref}">${e(copy.kappaSign.spotLink)} →</a></div></article>`
        +`</div>`;
    }
    if(c.id==='art'){
      body=`<div class="om-reading"><p>${e(copy.artLead)}</p></div>`
        +picture('kuniyoshi-gashadokuro',false,'yk-wide-figure',copy.photoZoomUkiyoe)
        +`<h3 id="anime" class="yk-subhead">${heading(copy.animeHeading)}</h3><p class="yk-sublead">${e(copy.animeLead)}</p>`
        +`<div class="yk-anime-grid" aria-label="${e(copy.animeAriaLabel)}">${copy.animeWorks.map(w=>`<article class="yk-anime-card"><small>${e(w.tag)}</small><h4>${e(w.title)}</h4><p>${e(w.text)}</p><p class="yk-anime-tag">${e(w.note)}</p></article>`).join('')}</div>`
        +`<aside class="om-note-card"><p class="eyebrow">${e(copy.bridgeCard.kicker)}</p><h3>${heading(copy.bridgeCard.title)}</h3><p>${e(copy.bridgeCard.text)}</p><div class="yk-bridge-links"><a href="stories/index.html">${e(copy.bridgeCard.storiesLink)} →</a><a href="omamori.html">${e(copy.bridgeCard.omamoriLink)} →</a></div></aside>`
        +`<h3 class="yk-subhead">${heading(copy.streetsHeading)}</h3><p class="yk-sublead">${e(copy.streetsLead)}</p>`
        +`<div class="yk-spots-grid" aria-label="${e(copy.streetsAriaLabel)}">${copy.streets.map(s=>`<article class="yk-spot-mini"><small>${e(s.place)}</small><h3>${e(s.title)}</h3><p>${e(s.text)}</p></article>`).join('')}</div>`;
    }
    return `<section id="${c.id}" class="food-section" aria-labelledby="${c.id}-title">${chapterHead(c)}${body}</section>`;
  }).join('\n');

  const shellFile=lang==='ja'?'castles.html':`${lang}/foods.html`;
  const shellDom=new JSDOM(readSiteSource(root,shellFile),{url:origin+'/'+shellFile,runScripts:'outside-only'});
  const shell=shellDom.window.document;
  if(!shell.querySelector('.topbar')){
    shellDom.window.eval(fs.readFileSync(path.join(root,'spot-page-shared-data.js'),'utf8'));
    shellDom.window.eval(fs.readFileSync(path.join(root,'spot-page-shared.js'),'utf8'));
  }
  const menu=shell.createElement('div');menu.className='lang-switch';
  menu.innerHTML=languages.map(code=>`<a lang="${code}" href="${prefix}${code==='ja'?'':code+'/'}yokai.html?lang=${code}"${code===lang?' aria-current="page"':''}>${editions[code].label}</a>`).join('');
  const oldMenu=shell.querySelector('.article-lang-menu,.lang-switch,.guide-lang-menu');
  if(oldMenu)oldMenu.replaceWith(menu);else shell.querySelector('.topbar').append(menu);
  const shellParts=Object.fromEntries(['.topbar','.spot-page-rail','.content-rail-section','footer'].map(selector=>[selector,shell.querySelector(selector)?.outerHTML||'']));
  shellDom.window.close();

  const alternates=[...languages.map(code=>[code,`${code==='ja'?'':code+'/'}yokai.html`]),['x-default','en/yokai.html']].map(([code,route])=>`<link rel="alternate" hreflang="${code}" href="${origin}/${route}">`).join('\n');
  const head=`<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="${lang==='ja'?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}"><title>${e(copy.metaTitle)}</title><meta name="description" content="${e(copy.description)}"><link rel="canonical" href="${origin}/${file}">${alternates}<meta property="og:title" content="${e(copy.metaTitle)}"><meta property="og:description" content="${e(copy.description)}"><meta property="og:url" content="${origin}/${file}"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${origin}/${photos[0].filename}"><meta property="og:image:alt" content="${e(copy.photos['tanuki-shigaraki'].alt)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${prefix}favicon.ico">${['style.css','castles.css','foods.css','everyday-related.css','omamori.css','yokai.css','article-locales.css'].map(asset=>`<link rel="stylesheet" href="${prefix+asset}?v=${assetVersion(asset)}">`).join('')}${lang==='ja'?`<script src="language-router.js?v=${assetVersion('language-router.js')}"></script>`:''}${ANALYTICS.withEmbeddedGuard}`;
  let html=`<!doctype html>\n<html lang="${lang}"><head>${head}</head><body id="top" class="spot-page spot-page-utility foods-page omamori-page yokai-page" data-article-localized="" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix||'./'}" data-spot-page-shared-route="yokai.html"><a class="skip-link" href="#yokai-content">${e(copy.skipLink)}</a>${shellParts['.topbar']}<main>
<section class="food-hero" aria-labelledby="yokai-title"><div class="food-hero-inner"><div class="food-hero-copy"><p class="eyebrow">${e(copy.eyebrow)}</p><h1 id="yokai-title">${heading(copy.title)}</h1><p class="hero-lead"><strong>${e(copy.definition)}</strong></p><p class="om-hero-story">${e(copy.lead)}</p><a class="btn btn-primary" href="#spotter">${e(copy.cta)} <span aria-hidden="true">↓</span></a><p class="hero-footnote"><a href="#art">${e(copy.skipAfter)}</a> · <a href="omamori.html">${e(copy.omamoriShortcut)}</a></p></div><div class="food-hero-pictures">${picture('tanuki-shigaraki',true)}</div></div></section>
<div class="spot-page-shell">${shellParts['.spot-page-rail']}<article class="spot-page-article food-article" id="yokai-content"><div class="food-intro"><p class="food-hub-back"><a href="${hubHref}">← ${e(copy.hubLabel)}</a></p></div><nav class="food-chapters" data-chapter-count="${copy.chapters.length}" aria-label="${e(copy.skipLink)}">${copy.chapters.map((c,i)=>`<a href="#${c.id}"><span>${String(i+1).padStart(2,'0')}</span>${e(c.label)}</a>`).join('')}</nav>${parts}
<section class="om-ending"><p class="eyebrow">${e(copy.ending.kicker)}</p><h2>${heading(copy.ending.title)}</h2><p>${e(copy.ending.text)}</p><a href="#spotter">${e(copy.ending.link)} ↑</a></section>
<section id="sources" class="om-sources"><details id="source-details"><summary>${e(copy.sourcesTitle)}</summary><p>${e(copy.sourcesIntro)}</p><ul>${Object.entries(sourceUrls).map(([key,url])=>`<li><a href="${url}" target="_blank" rel="noopener">${e(copy.sourceLabels[key])}</a></li>`).join('')}</ul><h3>${e(copy.photoCredits)}</h3><ul>${photos.filter(photo=>copy.photos[photo.id]&&!photo.selfShot).map(photo=>`<li id="credit-${photo.id}"><strong>${e(credit(photo))}</strong> · <a href="${photo.sourceUrl}">${e(copy.photoOriginal)}</a> · <a href="${photo.licenseUrl}">${e(photo.license)}</a><p>${e(copy.photos[photo.id].fullCaption)}</p></li>`).join('')}</ul></details></section><p class="back-top"><a href="#top">${e(copy.backTop)} ↑</a></p></article></div>${yokaiRelatedHTML(lang)}${shellParts['.content-rail-section']}</main>${shellParts.footer}
<dialog class="om-lightbox" aria-label="${e(copy.photoZoom)}" aria-describedby="photo-caption"><button class="om-close" type="button" aria-label="${e(copy.photoClose)}">×</button><img alt=""><p id="photo-caption"></p></dialog>
<script defer src="${prefix}article-locales.js?v=${assetVersion('article-locales.js')}"></script><script src="${prefix}foods.js?v=${assetVersion('foods.js')}"></script><script defer src="${prefix}yokai.js?v=${assetVersion('yokai.js')}"></script></body></html>\n`;
  html=enhanceContentHead(withLocaleRegistry(html,prefix),file,root,{lang}).replace(/^[\t ]+$/gm,'');
  const target=path.join(root,file);
  if(check){if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==html)throw Error('Yokai edition stale: '+file);}
  else{fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);}
}
console.log(`Yokai: ${check?'checked':'generated'} ${requestedLang||languages.join(', ')}.`);
