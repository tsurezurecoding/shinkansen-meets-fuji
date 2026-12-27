import {yakinikuStoryCard} from './shared/yakiniku-entry.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead} from './shared/content-metadata.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';
import {withLocaleRegistry, languages, editions} from './shared/locales.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {odenRelatedHTML} from './shared/everyday-related.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://www.michikusa-travel.com';
const check = process.argv.includes('--check');
const selected = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : null;
if (selected && !languages.includes(selected)) throw Error('Unknown oden language: ' + selected);
const e = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const chunks = (parts, lang) => lang === 'ja'
  ? parts.map(p => `<span class="copy-chunk">${e(p)}</span>`).join('')
  : e(parts.join(' '));

function buildMain(copy, lang, prefix) {
  const img = name => `${prefix}images/oden/${name}`;
  const udonHref = `${prefix}${lang === 'ja' ? '' : lang + '/'}udon-soba.html`;
  const backHref = `${lang === 'ja' ? 'en/' : ''}everyday-japan.html${lang === 'ja' ? '?lang=en' : ''}`;
  const h = copy.hero;
  const ch = copy.chapters;
  const w = copy.what;
  const pk = copy.pick;
  const gd = copy.guide;
  const rg = copy.regional;
  const pl = copy.places;
  const nt = copy.notes;

  const heroHTML = `<header class="food-hero"><div class="food-hero-inner"><div class="food-hero-copy"><p class="food-hub-back"><a href="${backHref}">← ${e(copy.backLabel)}</a></p><p class="don-eyebrow">${e(h.eyebrow)} <span>ODEN</span></p><h1>${chunks(h.titleChunks, lang)}</h1><p class="don-lead">${chunks(h.leadChunks, lang)}</p><p class="don-intro">${e(h.intro)}</p><a class="don-primary" href="#what">${e(h.cta)} <span aria-hidden="true">↓</span></a></div><figure><button class="don-photo" type="button" data-photo="${img('hero-oden.webp')}" data-photo-id="hero-oden" aria-label="${e(h.photoAria)}"><img src="${img('hero-oden.webp')}" width="1200" height="800" alt="${e(h.photoAlt)}" fetchpriority="high" decoding="async"></button><figcaption>${e(h.photoCaption)}</figcaption></figure></div></header>`;

  const embeddedData = JSON.stringify({
    labels: gd.labels,
    items: gd.items,
    presets: pk.presets
  }).replace(/</g, '\\u003c');

  const bodyMain = `<article id="oden-content" class="spot-page-article don-article food-article">
<nav class="food-chapters" aria-label="${e(copy.tocAria)}">${ch.map((c, idx) => `<a href="#${c.id}"><span>0${idx + 1}</span>${e(c.label)}</a>`).join('')}</nav>

<section id="what" class="don-wrap don-section" aria-labelledby="what-title">
<div class="don-section-heading"><p class="don-eyebrow">01 / ${e(w.eyebrow)}</p><h2 id="what-title">${chunks(w.titleChunks, lang)}</h2></div>
<div class="don-prose">${w.paragraphs.map(p => `<p>${p}</p>`).join('')}</div>
<div class="what-steps">${w.steps.map((s, idx) => `<div class="what-step"><p class="don-eyebrow">STEP 0${idx + 1}</p><h3>${e(s.title)}</h3><p>${e(s.body)}</p></div>`).join('')}</div>
</section>

<section id="pick" class="don-wrap don-section" aria-labelledby="pick-title">
<div class="don-section-heading"><p class="don-eyebrow">02 / ${e(pk.eyebrow)}</p><h2 id="pick-title">${e(pk.title)}</h2><p>${chunks(pk.leadChunks, lang)}</p></div>
<div class="choices" role="group" aria-label="${e(pk.groupAria)}">${pk.presets.map((p, idx) => `<button type="button" aria-pressed="${idx === 0 ? 'true' : 'false'}">${e(p.label)}</button>`).join('')}</div>
<div aria-live="polite" aria-atomic="true"><div class="trio" id="result"></div><div class="slip"><p class="don-eyebrow">${e(pk.slipEyebrow)}</p><p id="phrase"></p><small id="hint"></small></div></div>
</section>

<section id="guide" class="don-wrap don-section" aria-labelledby="guide-title">
<div class="don-section-heading"><p class="don-eyebrow">03 / ${e(gd.eyebrow)}</p><h2 id="guide-title">${chunks(gd.titleChunks, lang)}</h2><p>${e(gd.lead)}</p></div>
<div class="filters" role="group" aria-label="${e(gd.filterAria)}">${gd.filters.map((f, idx) => `<button type="button" data-filter="${e(f.key)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${e(f.label)}</button>`).join('')}</div>
<div id="catalog"></div>
<p class="credit">${e(gd.aiNote)}</p>
</section>

<section id="regional" class="don-wrap don-section" aria-labelledby="regional-title">
<div class="don-section-heading"><p class="don-eyebrow">04 / ${e(rg.eyebrow)}</p><h2 id="regional-title">${chunks(rg.titleChunks, lang)}</h2><p>${rg.lead.replace('{{UDON_LINK}}', `<a href="${udonHref}">${e(rg.udonLinkText)}</a>`)}</p></div>
<div class="pair"><div id="tokyo"><b>${e(rg.kanto.title)} <small>KANTO</small></b><p>${e(rg.kanto.body)}</p></div><div id="osaka"><b>${e(rg.kansai.title)} <small>KANSAI</small></b><p>${e(rg.kansai.body)}</p></div></div>
<figure><button class="don-photo" type="button" data-photo="${img('oden-night.webp')}" data-photo-id="oden-night" aria-label="${e(rg.nightAria)}"><img src="${img('oden-night.webp')}" width="1344" height="756" alt="${e(rg.nightAlt)}" loading="lazy" decoding="async"></button><figcaption>${e(rg.nightCaption)}<span class="don-credit">${e(copy.aiCredit)}</span></figcaption></figure>
<div class="region-grid">${rg.regions.map(r => `<div class="region-card" id="${e(r.id)}"><figure><button class="don-photo" type="button" data-photo="${img(r.img)}" data-photo-id="${e(r.id)}" aria-label="${e(r.aria)}"><img src="${img(r.img)}" width="1152" height="864" alt="${e(r.alt)}" loading="lazy" decoding="async"></button><figcaption>${e(r.caption)}<span class="don-credit">${e(copy.aiCredit)}</span></figcaption></figure><p class="don-eyebrow">${e(r.eyebrow)}</p><h3>${e(r.title)}</h3><p>${e(r.body)}</p></div>`).join('')}</div>
</section>

<section id="places" class="don-wrap don-section" aria-labelledby="places-title">
<div class="don-section-heading"><p class="don-eyebrow">05 / ${e(pl.eyebrow)}</p><h2 id="places-title">${chunks(pl.titleChunks, lang)}</h2></div>
<dl class="say">${pl.tips.map(t => `<dt>${e(t.title)}</dt><dd>${e(t.body)}</dd>`).join('')}</dl>
<div class="konbini-box"><h3>${e(pl.konbiniTitle)}</h3><p>${pl.konbiniBody}</p></div>
</section>

<section id="notes" class="don-wrap don-section" aria-labelledby="notes-title">
<div class="don-section-heading"><p class="don-eyebrow">06 / ${e(nt.eyebrow)}</p><h2 id="notes-title">${chunks(nt.titleChunks, lang)}</h2><p>${nt.lead}</p></div>
<div class="diet-grid">${nt.cards.map(c => `<div class="diet-card"><p class="don-eyebrow">${e(c.eyebrow)}</p><h3>${e(c.title)}</h3><p>${c.body}</p></div>`).join('')}</div>
<div class="again"><a href="#pick">${e(nt.againLabel)} ↑</a></div>
</section>

<script type="application/json" id="oden-data">${embeddedData}</script>
</article>`;

  return { heroHTML, bodyMain, heroAlt: h.photoAlt };
}

for (const lang of selected ? [selected] : languages) {
  const copy = JSON.parse(fs.readFileSync(path.join(root, `data/oden/${lang}.json`), 'utf8'));
  if (copy.lang !== lang) throw Error('Oden copy language mismatch: ' + lang);
  const prefix = lang === 'ja' ? '' : '../';
  const file = lang === 'ja' ? 'oden.html' : `${lang}/oden.html`;
  const { heroHTML, bodyMain, heroAlt } = buildMain(copy, lang, prefix);

  const shellFile = lang === 'ja' ? 'castles.html' : `${lang}/foods.html`;
  const shellDom = new JSDOM(readSiteSource(root, shellFile), {url: origin + '/' + shellFile, runScripts: 'outside-only'});
  const shell = shellDom.window.document;
  if (!shell.querySelector('.topbar')) {
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared-data.js'), 'utf8'));
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared.js'), 'utf8'));
  }
  const menu = shell.createElement('div');
  menu.className = 'lang-switch';
  menu.innerHTML = languages.map(code => `<a lang="${code}" href="${prefix}${code === 'ja' ? '' : code + '/'}oden.html?lang=${code}"${code === lang ? ' aria-current="page"' : ''}>${editions[code].label}</a>`).join('');
  const oldMenu = shell.querySelector('.article-lang-menu,.lang-switch,.guide-lang-menu');
  if (oldMenu) oldMenu.replaceWith(menu);
  else shell.querySelector('.topbar').append(menu);
  const parts = Object.fromEntries(['.topbar', '.spot-page-rail', '.content-rail-section', 'footer'].map(selector => [selector, shell.querySelector(selector)?.outerHTML || '']));
  shellDom.window.close();

  const alternates = [...languages.map(code => [code, `${code === 'ja' ? '' : code + '/'}oden.html`]), ['x-default', 'en/oden.html']]
    .map(([code, route]) => `<link rel="alternate" hreflang="${code}" href="${origin}/${route}">`)
    .join('\n');
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><title>${e(copy.metaTitle)}</title><meta name="description" content="${e(copy.description)}"><link rel="canonical" href="${origin}/${file}">${alternates}<meta property="og:title" content="${e(copy.metaTitle)}"><meta property="og:description" content="${e(copy.description)}"><meta property="og:url" content="${origin}/${file}"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${origin}/images/oden/hero-oden.webp"><meta property="og:image:alt" content="${e(heroAlt)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${prefix}favicon.ico">${['style.css', 'castles.css', 'foods.css', 'everyday-related.css', 'donburi.css', 'oden.css', 'article-locales.css'].map(asset => `<link rel="stylesheet" href="${prefix + asset}?v=${assetVersion(asset)}">`).join('')}${lang === 'ja' ? `<script src="language-router.js?v=${assetVersion('language-router.js')}"></script>` : ''}${ANALYTICS.withEmbeddedGuard}`;
  let html = `<!doctype html>\n<html lang="${lang}"><head>${head}</head><body id="top" class="spot-page spot-page-utility foods-page don-page don-product od-page${lang === 'ja' ? '' : ' don-en'}" data-article-localized="" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix || './'}" data-spot-page-shared-route="oden.html"><a class="skip-link" href="#oden-content">${e(copy.skipLink)}</a>${parts['.topbar']}<main>${heroHTML}<div class="spot-page-shell">${parts['.spot-page-rail']}${bodyMain}</div>${odenRelatedHTML(lang).replace('</nav>',yakinikuStoryCard(lang,prefix)+'</nav>')}${parts['.content-rail-section']}</main>${parts.footer}<dialog class="don-lightbox" aria-labelledby="don-photo-caption"><button class="don-close" type="button" aria-label="${e(copy.closePhoto)}">×</button><img alt=""><p id="don-photo-caption"></p></dialog><script defer src="${prefix}article-locales.js?v=${assetVersion('article-locales.js')}"></script><script src="${prefix}donburi.js?v=${assetVersion('donburi.js')}"></script><script defer src="${prefix}oden.js?v=${assetVersion('oden.js')}"></script></body></html>\n`;
  html = enhanceContentHead(withLocaleRegistry(html, prefix), file, root, {lang}).replace(/^[\t ]+$/gm, '');
  const target = path.join(root, file);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Oden edition stale: ' + file);
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, html);
  }
}
console.log(`Oden: ${check ? 'checked' : 'generated'} ${selected || languages.join(', ')}.`);
