import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead} from './shared/content-metadata.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';
import {withLocaleRegistry, languages, editions} from './shared/locales.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {donburiRelatedHTML} from './shared/everyday-related.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://www.michikusa-travel.com';
const photos = JSON.parse(fs.readFileSync(path.join(root, 'data/kintsugi-photo-sources.json'), 'utf8'));
const check = process.argv.includes('--check');
const requestedLang = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : null;
if (requestedLang && !languages.includes(requestedLang)) throw Error('Unknown kintsugi language: ' + requestedLang);
const e = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const sourceUrls = {
  mhlw: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/kigu/index_00003.html',
  kmtc: 'https://kmtc.jp/',
  tnm: 'https://www.tnm.jp/',
  tokoname: 'https://www.tokoname-kankou.net/',
  kanazawa: 'https://www.kanazawa-kankoukyoukai.or.jp/',
  shigaraki: 'https://www.e-shigaraki.org/'
};

for (const lang of requestedLang ? [requestedLang] : languages) {
  const copy = JSON.parse(fs.readFileSync(path.join(root, `data/kintsugi/${lang}.json`), 'utf8'));
  if (copy.lang !== lang) throw Error('Kintsugi copy language mismatch: ' + lang);
  const prefix = lang === 'ja' ? '' : '../';
  const file = lang === 'ja' ? 'kintsugi.html' : `${lang}/kintsugi.html`;
  const heading = value => lang === 'ja' ? value.split('|').map(part => `<span class="copy-chunk">${e(part)}</span>`).join('') : e(value.replaceAll('|', ' '));
  const credit = photo => `${copy.photoCreditLabel}: ${photo.author} · ${photo.license}`;
  const hubHref = lang === 'ja' ? 'en/everyday-japan.html?lang=en' : 'everyday-japan.html';

  const picture = (id, hero = false, extraClass = '') => {
    const p = photos.find(photo => photo.id === id);
    const c = copy.photos[id];
    const figClass = `om-photo${extraClass ? ' ' + extraClass : ''}`;
    const fullCaption = `${c.fullCaption} ${credit(p)}`;
    const creditHtml = ` <a href="#credit-${id}" data-credit="${id}">${e(credit(p))}</a>`;
    return `<figure class="${figClass}"><button type="button" class="om-photo-button" data-photo="${prefix + p.filename}" data-photo-id="${id}" data-caption="${e(fullCaption)}" aria-label="${e(c.openLabel)}"><img src="${prefix + p.filename}" width="${p.width}" height="${p.height}" alt="${e(c.alt)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><span>${e(copy.photoZoom)} ↗</span></button><figcaption>${e(c.caption)}${creditHtml}</figcaption></figure>`;
  };
  const chapterHead = c => `<header class="chapter-heading"><p class="eyebrow">${e(c.kicker)}</p><h2 id="${c.id}-title">${heading(c.title)}</h2>${c.intro ? `<p>${e(c.intro)}</p>` : ''}</header>`;

  const parts = copy.chapters.map(c => {
    let body = '';
    if (c.id === 'about') {
      body = `<div class="om-reading">${copy.aboutParagraphs.map(text => `<p>${e(text)}</p>`).join('')}</div>`
        + picture('mishima-chawan', false, 'kt-feature-photo')
        + `<div class="om-reading"><p>${e(copy.variantsLead)}</p></div>`
        + `<div class="kt-variants" aria-label="${e(copy.variantsAriaLabel)}">${copy.variants.map(item => `<article class="kt-variant-card"><p class="om-kanji" lang="ja">${e(item.kanji)}</p><small>${e(item.romaji)}</small><h3>${e(item.title)}</h3><p>${e(item.text)}</p></article>`).join('')}</div>`;
    }
    if (c.id === 'picker') {
      const first = copy.pickerChoices[0];
      body = `<div class="om-word-picker"><p>${e(copy.pickerPrompt)}</p><div class="kt-picker-grid" role="group" aria-label="${e(copy.pickerGroupLabel)}">${copy.pickerChoices.map((ch, i) => `<button type="button" data-kintsugi-choice="${e(ch.id)}" data-kind="${e(ch.kind)}" data-title="${e(ch.title)}" data-description="${e(ch.description)}" data-duration="${e(ch.duration)}" data-caution="${e(ch.caution)}" data-target="${e(ch.target)}" data-link-label="${e(ch.linkLabel)}" aria-pressed="${i === 0}" aria-controls="kintsugi-picker-result"><strong>${e(ch.label)}</strong><span>${e(ch.sub)}</span></button>`).join('')}</div>`
        + `<div class="om-word-result" id="kintsugi-picker-result" role="region" aria-label="${e(copy.pickerResultLabel)}" aria-live="polite" aria-atomic="true"><p class="om-word-label">${e(first.kind)}</p><h3>${e(first.title)}</h3><p class="om-word-description">${e(first.description)}</p><dl class="kt-result-grid"><div class="kt-result-item"><dt>${e(copy.pickerDurationLabel)}</dt><dd data-picker-duration>${e(first.duration)}</dd></div><div class="kt-result-item"><dt>${e(copy.pickerCautionLabel)}</dt><dd data-picker-caution>${e(first.caution)}</dd></div></dl><div class="kt-result-actions"><a href="${e(first.target)}" data-picker-link>${e(first.linkLabel)}</a></div></div>`
        + `<noscript><dl>${copy.pickerChoices.map(ch => `<dt>${e(ch.label)}</dt><dd>${e(ch.description)}</dd>`).join('')}</dl></noscript></div>`;
    }
    if (c.id === 'steps') {
      body = `<div class="kt-steps-layout"><ol class="om-steps">${copy.steps.map(st => `<li><h3>${e(st.title)} <span class="kt-step-term">${e(st.term)}</span></h3><p>${e(st.text)}</p></li>`).join('')}</ol>`
        + `<div class="kt-steps-side">${picture('kyusu-lid')}<aside class="kt-muro-box"><p class="eyebrow">${e(copy.muro.eyebrow)}</p><h3>${e(copy.muro.title)}</h3><p>${e(copy.muro.text)}</p></aside></div></div>`;
    }
    if (c.id === 'kit-safety') {
      const tbl = copy.compareTable;
      body = `<div class="om-reading"><p>${e(copy.kitLead)}</p></div>`
        + `<table class="kt-compare-table" aria-label="${e(tbl.ariaLabel)}"><thead><tr><th scope="col">${e(tbl.colItem)}</th><th scope="col">${e(tbl.colReal)}<small>${e(tbl.colRealSub)}</small></th><th scope="col">${e(tbl.colModern)}<small>${e(tbl.colModernSub)}</small></th></tr></thead><tbody>${tbl.rows.map(row => `<tr><th scope="row">${e(row.item)}</th><td><span class="kt-cell-tag">${e(tbl.colReal)}</span>${e(row.real)}</td><td><span class="kt-cell-tag">${e(tbl.colModern)}</span>${e(row.modern)}</td></tr>`).join('')}</tbody></table>`
        + `<aside class="kt-caution-card" aria-label="${e(copy.cautionCard.ariaLabel)}"><p class="eyebrow">${e(copy.cautionCard.eyebrow)}</p><h3>${heading(copy.cautionCard.title)}</h3><p>${e(copy.cautionCard.lead)}</p><ul class="kt-caution-list">${copy.cautionCard.items.map(it => `<li><strong>${e(it.strong)}</strong> ${e(it.text)}</li>`).join('')}</ul></aside>`
        + `<div class="kt-kit-split">${picture('chip-repair')}<div class="kt-kit-tips"><h3>${heading(copy.kitTips.title)}</h3><p>${e(copy.kitTips.lead)}</p><ul class="kt-checklist">${copy.kitTips.items.map(it => `<li><strong>${e(it.strong)}</strong> ${e(it.text)}</li>`).join('')}</ul></div></div>`;
    }
    if (c.id === 'travel') {
      body = `<div class="kt-travel-grid" aria-label="${e(copy.workshopAriaLabel)}">${copy.workshopTips.map(w => `<article class="kt-travel-card"><small>${e(w.kicker)}</small><h3>${e(w.title)}</h3><p>${e(w.text)}</p></article>`).join('')}</div>`
        + `<h3 id="travel-towns" class="kt-subhead">${heading(copy.townsHeading)}</h3><p class="kt-sublead">${e(copy.townsLead)}</p>`
        + `<div class="om-companions">${copy.townCards.map(tc => `<article class="om-companion-card"><header class="om-companion-head"><p class="om-kanji" lang="ja">${e(tc.kanji)}</p><small>${e(tc.romaji)}</small><h3>${heading(tc.title)}</h3></header><div class="om-companion-media">${picture(tc.photoId)}</div><p class="om-companion-summary">${e(tc.summary)}</p><dl class="om-companion-points"><div><dt>${e(tc.pointTerm)}</dt><dd>${e(tc.pointText)}</dd></div></dl></article>`).join('')}</div>`
        + `<aside class="om-note-card"><p class="eyebrow">${e(copy.packing.eyebrow)}</p><h3>${heading(copy.packing.title)}</h3><p>${e(copy.packing.lead)}</p><div class="kt-packing-grid">${copy.packing.items.map(pi => `<div class="kt-packing-item"><strong>${e(pi.title)}</strong><p>${e(pi.text)}</p></div>`).join('')}</div></aside>`;
    }
    return `<section id="${c.id}" class="food-section" aria-labelledby="${c.id}-title">${chapterHead(c)}${body}</section>`;
  }).join('\n');

  const shellFile = lang === 'ja' ? 'castles.html' : `${lang}/foods.html`;
  const shellDom = new JSDOM(readSiteSource(root, shellFile), {url: origin + '/' + shellFile, runScripts: 'outside-only'});
  const shell = shellDom.window.document;
  if (!shell.querySelector('.topbar')) {
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared-data.js'), 'utf8'));
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared.js'), 'utf8'));
  }
  const menu = shell.createElement('div');
  menu.className = 'lang-switch';
  menu.innerHTML = languages.map(code => `<a lang="${code}" href="${prefix}${code === 'ja' ? '' : code + '/'}kintsugi.html?lang=${code}"${code === lang ? ' aria-current="page"' : ''}>${editions[code].label}</a>`).join('');
  const oldMenu = shell.querySelector('.article-lang-menu,.lang-switch,.guide-lang-menu');
  if (oldMenu) oldMenu.replaceWith(menu);
  else shell.querySelector('.topbar').append(menu);
  const shellParts = Object.fromEntries(['.topbar', '.spot-page-rail', '.content-rail-section', 'footer'].map(selector => [selector, shell.querySelector(selector)?.outerHTML || '']));
  shellDom.window.close();

  const alternates = [...languages.map(code => [code, `${code === 'ja' ? '' : code + '/'}kintsugi.html`]), ['x-default', 'en/kintsugi.html']]
    .map(([code, route]) => `<link rel="alternate" hreflang="${code}" href="${origin}/${route}">`)
    .join('\n');
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><title>${e(copy.metaTitle)}</title><meta name="description" content="${e(copy.description)}"><link rel="canonical" href="${origin}/${file}">${alternates}<meta property="og:title" content="${e(copy.metaTitle)}"><meta property="og:description" content="${e(copy.description)}"><meta property="og:url" content="${origin}/${file}"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${origin}/${photos[0].filename}"><meta property="og:image:alt" content="${e(copy.photos.hero.alt)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${prefix}favicon.ico">${['style.css', 'castles.css', 'foods.css', 'everyday-related.css', 'omamori.css', 'kintsugi.css', 'article-locales.css'].map(asset => `<link rel="stylesheet" href="${prefix + asset}?v=${assetVersion(asset)}">`).join('')}${lang === 'ja' ? `<script src="language-router.js?v=${assetVersion('language-router.js')}"></script>` : ''}${ANALYTICS.withEmbeddedGuard}`;
  let html = `<!doctype html>\n<html lang="${lang}"><head>${head}</head><body id="top" class="spot-page spot-page-utility foods-page omamori-page kintsugi-page" data-article-localized="" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix || './'}" data-spot-page-shared-route="kintsugi.html"><a class="skip-link" href="#kintsugi-content">${e(copy.skipLink)}</a>${shellParts['.topbar']}<main>
<section class="food-hero" aria-labelledby="kintsugi-title"><div class="food-hero-inner"><div class="food-hero-copy"><p class="eyebrow">${e(copy.eyebrow)}</p><h1 id="kintsugi-title">${heading(copy.title)}</h1><p class="hero-lead"><strong>${e(copy.definition)}</strong></p><p class="om-hero-story">${e(copy.lead)}</p><a class="btn btn-primary" href="#picker">${e(copy.cta)} <span aria-hidden="true">↓</span></a><p class="hero-footnote"><a href="#kit-safety">${e(copy.skipSafety)}</a> · <a href="#travel">${e(copy.skipTravel)}</a></p></div><div class="food-hero-pictures">${picture('hero', true)}</div></div></section>
<div class="spot-page-shell">${shellParts['.spot-page-rail']}<article class="spot-page-article food-article" id="kintsugi-content"><div class="food-intro"><p class="food-hub-back"><a href="${hubHref}">← ${e(copy.hubLabel)}</a></p></div><nav class="food-chapters" data-chapter-count="${copy.chapters.length}" aria-label="${e(copy.skipLink)}">${copy.chapters.map((c, i) => `<a href="#${c.id}"><span>${String(i + 1).padStart(2, '0')}</span>${e(c.label)}</a>`).join('')}</nav>${parts}
<section class="om-ending"><p class="eyebrow">${e(copy.ending.kicker)}</p><h2>${heading(copy.ending.title)}</h2><p>${e(copy.ending.text)}</p><a href="#picker">${e(copy.ending.link)} ↑</a></section>
<section id="sources" class="om-sources"><details id="source-details"><summary>${e(copy.sourcesTitle)}</summary><p>${e(copy.sourcesIntro)}</p><ul>${Object.entries(sourceUrls).map(([key, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${e(copy.sourceLabels[key])}</a></li>`).join('')}</ul><h3>${e(copy.photoCredits)}</h3><ul>${photos.map(photo => `<li id="credit-${photo.id}"><strong>${e(credit(photo))}</strong> · <a href="${photo.sourceUrl}" target="_blank" rel="noopener">${e(copy.photoOriginal)}</a> · <a href="${photo.licenseUrl}" target="_blank" rel="noopener">${e(photo.license)}</a><p>${e(copy.photos[photo.id].fullCaption)}</p></li>`).join('')}</ul></details></section><p class="back-top"><a href="#top">${e(copy.backTop)} ↑</a></p></article></div>${donburiRelatedHTML(lang)}${shellParts['.content-rail-section']}</main>${shellParts.footer}
<dialog class="om-lightbox" aria-label="${e(copy.photoZoom)}" aria-describedby="photo-caption"><button class="om-close" type="button" aria-label="${e(copy.photoClose)}">×</button><img alt=""><p id="photo-caption"></p></dialog>
<script defer src="${prefix}article-locales.js?v=${assetVersion('article-locales.js')}"></script><script src="${prefix}foods.js?v=${assetVersion('foods.js')}"></script><script defer src="${prefix}kintsugi.js?v=${assetVersion('kintsugi.js')}"></script></body></html>\n`;
  html = enhanceContentHead(withLocaleRegistry(html, prefix), file, root, {lang}).replace(/^[\t ]+$/gm, '');
  const target = path.join(root, file);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Kintsugi edition stale: ' + file);
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, html);
  }
}
console.log(`Kintsugi: ${check ? 'checked' : 'generated'} ${requestedLang || languages.join(', ')}.`);
