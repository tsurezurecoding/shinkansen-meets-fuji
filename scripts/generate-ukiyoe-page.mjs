import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead, SITE} from './shared/content-metadata.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {editions, languages, withLocaleRegistry} from './shared/locales.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = name => JSON.parse(fs.readFileSync(path.join(root, 'data/ukiyoe', name + '.json'), 'utf8'));
const structure = readJson('structure');
const pageName = structure.slug + '.html';
const pagePath = (lang, file = pageName) => (lang === 'ja' ? '' : lang + '/') + file;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
const versioned = (prefix, asset) => prefix + asset + '?v=' + assetVersion(asset);

function chunkText(text, lang) {
  if (lang !== 'ja') return esc(text);
  return text.split(/(?<=[、。])/u).filter(Boolean).map(part => `<span class="copy-chunk">${esc(part)}</span>`).join('');
}

function featureChrome(lang, prefix) {
  const peer = pagePath(lang, 'ferris-wheels.html');
  const dom = new JSDOM(readSiteSource(root, peer), {url: SITE + '/' + peer, runScripts: 'outside-only'});
  const doc = dom.window.document;
  if (!doc.querySelector('.topbar')) {
    for (const script of ['spot-page-shared-data.js', 'spot-page-shared.js']) {
      dom.window.eval(fs.readFileSync(path.join(root, script), 'utf8'));
    }
  }
  const header = doc.querySelector('.topbar');
  const menu = doc.createElement('div');
  menu.className = 'lang-switch';
  menu.innerHTML = languages
    .map(code => `<a lang="${code}" href="${prefix}${pagePath(code)}?lang=${code}"${code === lang ? ' aria-current="page"' : ''}>${esc(editions[code].label)}</a>`)
    .join('');
  const oldMenu = header.querySelector('.lang-switch, .guide-lang-menu, .article-lang-menu');
  if (oldMenu) oldMenu.replaceWith(menu);
  else header.append(menu);
  const chrome = {
    brand: header.querySelector('.brand-name').textContent,
    header: header.outerHTML,
    rail: doc.querySelector('.spot-page-rail').outerHTML,
    more: doc.querySelector('.content-rail-section').outerHTML,
    footer: doc.querySelector('footer').outerHTML,
  };
  dom.window.close();
  return chrome;
}

function resolveRoute(lang, prefix, rawRoute) {
  const [file, hash] = rawRoute.split('#');
  const edition = fs.existsSync(path.join(root, pagePath(lang, file))) ? lang : 'en';
  if (!fs.existsSync(path.join(root, pagePath(edition, file)))) {
    throw Error('Missing ukiyo-e target page: ' + file);
  }
  return {
    href: prefix + pagePath(edition, file) + (hash ? '#' + hash : ''),
    edition,
  };
}

function renderLinks(linksSpec, labels, lang, prefix) {
  if (!linksSpec || !linksSpec.length) return '';
  const items = linksSpec.map(item => {
    const {href, edition} = resolveRoute(lang, prefix, item.route);
    const label = labels[item.id];
    const suffix = edition !== lang ? ' <span lang="en">(English)</span>' : '';
    return `<a hreflang="${edition}" href="${esc(href)}">${esc(label)}${suffix} →</a>`;
  });
  return `<div class="uk-scene-links">${items.join('')}</div>`;
}

function renderCompareScene(id, spec, copy, lang, prefix, {extraId = '', contrasts = null, bodyHtml = '', secondaryHtml = ''} = {}) {
  const seatHtml = (copy.seatPills || [])
    .map((label, idx) => `<span class="uk-pill ${spec.seatPills[idx] || ''}">${esc(label)}</span>`)
    .join('');
  const notePillHtml = copy.notePill ? `<span class="uk-pill">${esc(copy.notePill)}</span>` : '';
  const vs = copy._vs;
  const idAttr = extraId ? ` id="${esc(extraId)}"` : '';
  const contrastsHtml = contrasts
    ? `<ul class="uk-contrast-strip">${contrasts.map(c => `<li><p class="uk-contrast-label">${esc(c.label)}</p><p class="uk-contrast-val">${esc(c.val)}</p><p class="uk-contrast-note">${esc(c.note)}</p></li>`).join('')}</ul>`
    : '';
  const linksHtml = renderLinks(spec.links, copy.links || {}, lang, prefix);

  return `<div class="uk-scene"${idAttr} data-compare-scene data-view="both">
  <div class="uk-scene-meta">
    <div class="uk-scene-tags"><span class="uk-pill">${esc(copy.sectionPill)}</span>${seatHtml}${notePillHtml}</div>
    <div class="uk-view-switch" role="group" aria-label="${esc(vs.ariaLabel)}">
      <button type="button" data-set-view="both" aria-pressed="true">${esc(vs.both)}</button>
      <button type="button" data-set-view="print" aria-pressed="false">${esc(vs.print)}</button>
      <button type="button" data-set-view="window" aria-pressed="false">${esc(vs.window)}</button>
    </div>
  </div>
  <p class="uk-caution">${esc(copy.caution)}</p>
  <div class="uk-pair">
    <figure class="om-photo uk-print-frame uk-pair-print">
      <p class="uk-pair-head"><strong>${esc(copy.printTitle)}</strong><span>${esc(copy.printSub)}</span></p>
      <button type="button" class="om-photo-button" data-photo="${esc(prefix + spec.printImage)}" data-caption="${esc(copy.printModalCaption)}" aria-label="${esc(copy.printTitle)}">
        <img src="${esc(prefix + spec.printImage)}" width="${spec.printWidth}" height="${spec.printHeight}" loading="lazy" decoding="async" alt="${esc(copy.printAlt)}">
        <span>${esc(copy._zoom)}</span>
      </button>
      <figcaption>${esc(copy.printCapPrefix)}<a href="#${esc(spec.creditId)}">${esc(copy.printCapLink)}</a>${esc(copy.printCapSuffix)}</figcaption>
    </figure>
    <figure class="om-photo uk-window-frame uk-pair-window" data-photo-owner="michikusa">
      <p class="uk-pair-head"><strong>${esc(copy.windowTitle)}</strong><span>${esc(copy.windowSub)}</span></p>
      <button type="button" class="om-photo-button" data-photo="${esc(prefix + spec.windowImage)}" data-caption="${esc(copy.windowModalCaption)}" aria-label="${esc(copy.windowTitle)}">
        <img src="${esc(prefix + spec.windowImage)}" width="${spec.windowWidth}" height="${spec.windowHeight}" loading="lazy" decoding="async" alt="${esc(copy.windowAlt)}">
        <span>${esc(copy._zoom)}</span>
      </button>
      <figcaption>${esc(copy.windowCaption)}</figcaption>
    </figure>
  </div>
  ${contrastsHtml}
  ${bodyHtml ? `<div class="uk-scene-body">${bodyHtml}${secondaryHtml ? '' : linksHtml}</div>` : ''}
  ${secondaryHtml ? `${secondaryHtml}${linksHtml}` : ''}
</div>`;
}

function render(lang) {
  const copy = readJson(lang);
  if (copy.lang !== lang) throw Error('Ukiyo-e copy language mismatch: ' + lang);
  const prefix = lang === 'ja' ? '' : '../';
  const file = pagePath(lang);
  const chrome = featureChrome(lang, prefix);
  const title = copy.metaTitle + (lang === 'ja' ? ' | ' : ' | ') + chrome.brand;
  const alternates = [...languages, 'x-default']
    .map(code => `<link rel="alternate" hreflang="${code}" href="${SITE}/${pagePath(code === 'x-default' ? 'en' : code)}">`)
    .join('\n');
  const styles = ['app-embedded.css', 'style.css', 'castles.css', 'foods.css', 'everyday-related.css', 'omamori.css', 'ukiyoe.css', 'article-locales.css'];
  const ogImage = SITE + '/' + structure.heroPrint.image;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': SITE + '/' + file,
    url: SITE + '/' + file,
    name: copy.hero.title,
    description: copy.description,
    inLanguage: lang,
  };

  const withUi = obj => ({...obj, _vs: copy.viewSwitch, _zoom: copy.zoom});
  const firstStopKey = structure.routeStops[0].id;
  const firstStop = copy.sec1.routeStops[firstStopKey];
  const firstStopTarget = structure.routeStops[0].target;

  const routeButtons = structure.routeStops.map((stop, idx) => {
    const s = copy.sec1.routeStops[stop.id];
    return `<button type="button" data-route-stop="${esc(stop.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}" data-title="${esc(s.title)}" data-seat="${esc(s.seat)}" data-edo="${esc(s.edo)}" data-now="${esc(s.now)}" data-target="${esc(stop.target)}" data-jump-label="${esc(s.jumpLabel)}"><small>${esc(s.time)}</small><strong>${esc(s.name)}</strong><span>${esc(s.sub)}</span></button>`;
  }).join('');

  const odawaraHtml = renderCompareScene(
    'odawara',
    structure.scenes.odawara,
    withUi(copy.sec2),
    lang,
    prefix,
    {
      contrasts: copy.sec2.contrasts,
      bodyHtml: `<p>${esc(copy.sec2.body)}</p>`,
    }
  );

  const yoshiwaraHtml = renderCompareScene(
    'yoshiwara',
    structure.scenes.yoshiwara,
    withUi(copy.sec3.yoshiwara),
    lang,
    prefix,
    {
      bodyHtml: copy.sec3.yoshiwara.paragraphs.map(p => `<p>${esc(p)}</p>`).join(''),
    }
  );

  const katakuraHtml = renderCompareScene(
    'katakura',
    structure.scenes.katakura,
    withUi(copy.sec3.katakura),
    lang,
    prefix,
    {
      bodyHtml: `<p>${esc(copy.sec3.katakura.body)}</p>`,
    }
  );

  const kanayaSpec = structure.scenes.shimada.secondaryPrint;
  const kanayaHtml = `<figure class="om-photo uk-print-frame uk-standalone-print is-secondary">
    <button type="button" class="om-photo-button" data-photo="${esc(prefix + kanayaSpec.image)}" data-caption="${esc(copy.sec5.shimada.kanayaModalCaption)}" aria-label="${esc(copy.sec5.shimada.kanayaCapPrefix)}">
      <img src="${esc(prefix + kanayaSpec.image)}" width="${kanayaSpec.width}" height="${kanayaSpec.height}" loading="lazy" decoding="async" alt="${esc(copy.sec5.shimada.kanayaAlt)}">
      <span>${esc(copy.zoom)}</span>
    </button>
    <figcaption>${esc(copy.sec5.shimada.kanayaCapPrefix)}<a href="#${esc(kanayaSpec.creditId)}">${esc(copy.sec5.shimada.kanayaCapLink)}</a>${esc(copy.sec5.shimada.kanayaCapSuffix)}</figcaption>
  </figure>`;

  const shimadaHtml = renderCompareScene(
    'shimada',
    structure.scenes.shimada,
    withUi(copy.sec5.shimada),
    lang,
    prefix,
    {
      bodyHtml: `<p>${esc(copy.sec5.shimada.body)}</p>`,
      secondaryHtml: kanayaHtml,
    }
  );

  const maisakaHtml = renderCompareScene(
    'maisaka',
    structure.scenes.maisaka,
    withUi(copy.sec5.maisaka),
    lang,
    prefix,
    {
      extraId: 'hamanako-card',
      bodyHtml: `<p>${esc(copy.sec5.maisaka.body)}</p>`,
    }
  );

  const setaHtml = renderCompareScene(
    'seta',
    structure.scenes.seta,
    withUi(copy.sec6.seta),
    lang,
    prefix,
    {
      bodyHtml: `<p>${esc(copy.sec6.seta.body)}</p>`,
    }
  );

  const kyotoHtml = renderCompareScene(
    'kyoto',
    structure.scenes.kyoto,
    withUi(copy.sec6.kyoto),
    lang,
    prefix
  );

  const yuiSpec = structure.scenes.yui;
  const s4 = copy.sec4;
  const yuiHtml = `<div class="uk-scene">
  <div class="uk-scene-meta">
    <div class="uk-scene-tags"><span class="uk-pill">${esc(s4.sectionPill)}</span><span class="uk-pill">${esc(s4.notePill)}</span></div>
  </div>
  <p class="uk-caution">${esc(s4.caution)}</p>
  <div class="uk-pair">
    <figure class="om-photo uk-print-frame">
      <p class="uk-pair-head"><strong>${esc(s4.printTitle)}</strong><span>${esc(s4.printSub)}</span></p>
      <button type="button" class="om-photo-button" data-photo="${esc(prefix + yuiSpec.printImage)}" data-caption="${esc(s4.printModalCaption)}" aria-label="${esc(s4.printTitle)}">
        <img src="${esc(prefix + yuiSpec.printImage)}" width="${yuiSpec.printWidth}" height="${yuiSpec.printHeight}" loading="lazy" decoding="async" alt="${esc(s4.printAlt)}">
        <span>${esc(copy.zoom)}</span>
      </button>
      <figcaption>${esc(s4.printCapPrefix)}<a href="#${esc(yuiSpec.creditId)}">${esc(s4.printCapLink)}</a>${esc(s4.printCapSuffix)}</figcaption>
    </figure>
    <div class="uk-diagram-card">
      <p class="uk-pair-head"><strong>${esc(s4.diagramTitle)}</strong><span>${esc(s4.diagramSub)}</span></p>
      <svg viewBox="0 0 480 300" role="img" aria-labelledby="satta-svg-title satta-svg-desc">
        <title id="satta-svg-title">${esc(s4.svgTitle)}</title>
        <desc id="satta-svg-desc">${esc(s4.svgDesc)}</desc>
        <rect width="480" height="300" rx="8" fill="#faf5ec"/>
        <path d="M295 160 L368 62 L396 62 L465 160 Z" fill="#d8e0ea"/>
        <path d="M368 62 L396 62 L411 85 L393 78 L381 88 L368 78 L354 85 Z" fill="#ffffff"/>
        <text x="382" y="48" text-anchor="middle" font-size="12" fill="#4f5f70" font-family="serif">${esc(s4.svgFuji)}</text>
        <rect x="190" y="218" width="290" height="82" fill="#cfe0ec"/>
        <text x="345" y="264" text-anchor="middle" font-size="13" fill="#2e526e" font-family="serif">${esc(s4.svgBay)}</text>
        <path d="M0 98 L128 112 L195 198 L255 218 L255 300 L0 300 Z" fill="#c9baa4"/>
        <path d="M0 112 L124 126 L186 206 L245 224" fill="none" stroke="#9b8972" stroke-width="2"/>
        <circle cx="116" cy="108" r="7" fill="#9b5033"/>
        <line x1="124" y1="108" x2="345" y2="108" stroke="#9b5033" stroke-width="1.5" stroke-dasharray="5 4"/>
        <rect x="12" y="24" width="210" height="60" rx="6" fill="#fffaf3" stroke="#d4c3ae"/>
        <text x="22" y="45" font-size="11.5" font-weight="700" fill="#9b5033">${esc(s4.svgEdoHead)}</text>
        <text x="22" y="62" font-size="10.5" fill="#4f4940">${esc(s4.svgEdoLine1)}</text>
        <text x="22" y="77" font-size="10" fill="#776d60">${esc(s4.svgEdoLine2)}</text>
        <rect x="150" y="196" width="76" height="22" rx="4" fill="#101c2c"/>
        <text x="188" y="211" text-anchor="middle" font-size="10.5" fill="#ffffff" font-weight="700">${esc(s4.svgTrainBadge)}</text>
        <rect x="12" y="226" width="240" height="58" rx="6" fill="#eef3f8" stroke="#b9cade"/>
        <text x="22" y="246" font-size="11" font-weight="700" fill="#101c2c">${esc(s4.svgNowHead)}</text>
        <text x="22" y="263" font-size="10" fill="#3a4c5e">${esc(s4.svgNowLine1)}</text>
        <text x="22" y="277" font-size="9.5" fill="#5e6f80">${esc(s4.svgNowLine2)}</text>
      </svg>
      <p class="uk-diagram-caption">${esc(s4.diagramCaption)}</p>
    </div>
  </div>
  <div class="uk-scene-body"><p>${esc(s4.body)}</p></div>
</div>`;

  const museumCards = structure.museums.map(m => {
    const item = copy.sec6.museums.items[m.id];
    return `<article class="uk-museum-card"><p class="uk-museum-area">${esc(item.area)}</p><h3>${esc(item.name)}</h3><p>${esc(item.body)}</p><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(copy.sec6.museums.visitSite)}</a></article>`;
  }).join('');

  const creditItems = structure.credits.map(c =>
    `<li id="${esc(c.id)}"><strong>${esc(copy.credits[c.id])}</strong> · ${esc(c.license)} · <a href="${esc(c.url)}" target="_blank" rel="noopener">Wikimedia Commons</a></li>`
  ).join('\n');

  const relatedCards = structure.related.map(r => {
    const item = copy.related.items[r.id];
    const {href} = resolveRoute(lang, prefix, r.route);
    return `<a class="everyday-story-card" href="${esc(href)}"><span class="everyday-story-photo"><img src="${esc(prefix + r.image)}" alt="" width="640" height="480" loading="lazy" decoding="async"></span><span class="everyday-story-copy"><small>${esc(item.kicker)}</small><strong>${esc(item.title)}</strong><span>${esc(item.body)}</span><b>${esc(copy.related.readMore)}</b></span></a>`;
  }).join('');

  const startRoute = resolveRoute(lang, prefix, 'start.html').href;
  const zukanRoute = resolveRoute(lang, prefix, 'zukan.html').href;

  const markup = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(copy.description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<link rel="canonical" href="${SITE}/${file}">${alternates}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(copy.description)}"><meta property="og:url" content="${SITE}/${file}">
<meta property="og:type" content="article"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${ogImage}"><meta property="og:image:alt" content="${esc(copy.hero.printAlt)}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
<link rel="icon" href="${prefix}favicon.ico"><link rel="preload" as="image" href="${prefix}${structure.heroPrint.image}">
<script src="${versioned(prefix, 'app-embedded.js')}"></script>
${styles.map(asset => `<link rel="stylesheet" href="${versioned(prefix, asset)}">`).join('\n')}
${lang === 'ja' ? `<script src="${versioned(prefix, 'language-router.js')}"></script>` : ''}
<script defer src="${versioned(prefix, 'article-locales.js')}"></script>
${ANALYTICS.withEmbeddedGuard}
</head><body id="top" class="spot-page spot-page-utility foods-page omamori-page ukiyoe-page" data-article-localized="" data-spot-page-shared-context="utility" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix || './'}" data-spot-page-shared-route="${pageName}">
<a class="skip-link" href="#ukiyoe-content">${esc(copy.skipLink)}</a>
${chrome.header}
<main>
  <section class="food-hero" aria-labelledby="ukiyoe-title">
    <div class="food-hero-inner">
      <div class="food-hero-copy">
        <p class="eyebrow">${esc(copy.hero.eyebrow)}</p>
        <h1 id="ukiyoe-title">${chunkText(copy.hero.title, lang)}</h1>
        <p class="hero-lead"><strong>${chunkText(copy.hero.lead, lang)}</strong></p>
        <p class="om-hero-story">${esc(copy.hero.story)}</p>
        <a class="btn btn-primary" href="#route-overview">${esc(copy.hero.cta)} <span aria-hidden="true">↓</span></a>
        <p class="hero-footnote"><a href="#museums">${esc(copy.hero.footnote)}</a></p>
      </div>
      <div class="food-hero-pictures">
        <div class="uk-hero-pair">
          <figure class="om-photo uk-print-frame">
            <span class="uk-hero-tag is-print">${esc(copy.hero.printTag)}</span>
            <button type="button" class="om-photo-button" data-photo="${esc(prefix + structure.heroPrint.image)}" data-caption="${esc(copy.hero.printModalCaption)}" aria-label="${esc(copy.hero.printCaption)}">
              <img src="${esc(prefix + structure.heroPrint.image)}" width="${structure.heroPrint.width}" height="${structure.heroPrint.height}" alt="${esc(copy.hero.printAlt)}" fetchpriority="high" decoding="async">
              <span>${esc(copy.zoom)}</span>
            </button>
            <figcaption>${(() => { const parts = copy.hero.printCaption.split(copy.hero.printCreditLink); return parts.length === 2 ? `${esc(parts[0])}<a href="#${esc(structure.heroPrint.creditId)}">${esc(copy.hero.printCreditLink)}</a>${esc(parts[1])}` : esc(copy.hero.printCaption); })()}</figcaption>
          </figure>
          <figure class="om-photo uk-window-frame" data-photo-owner="michikusa">
            <span class="uk-hero-tag is-window">${esc(copy.hero.windowTag)}</span>
            <button type="button" class="om-photo-button" data-photo="${esc(prefix + structure.heroWindow.image)}" data-caption="${esc(copy.hero.windowModalCaption)}" aria-label="${esc(copy.hero.windowCaption)}">
              <img src="${esc(prefix + structure.heroWindow.image)}" width="${structure.heroWindow.width}" height="${structure.heroWindow.height}" alt="${esc(copy.hero.windowAlt)}" fetchpriority="high" decoding="async">
              <span>${esc(copy.zoom)}</span>
            </button>
            <figcaption>${esc(copy.hero.windowCaption)}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>

  <div class="spot-page-shell">
    ${chrome.rail}
    <article class="spot-page-article food-article" id="ukiyoe-content">
      <div class="food-intro">
        <p class="food-hub-back"><a href="${esc(zukanRoute)}">← ${esc(copy.backToGuide)}</a></p>
      </div>

      <nav class="food-chapters" data-chapter-count="6" aria-label="${esc(copy.chaptersNavLabel)}">
        ${copy.chapters.map(ch => `<a href="#${esc(ch.id)}"><span>${esc(ch.num)}</span>${esc(ch.label)}</a>`).join('')}
      </nav>

      <section id="route-overview" class="food-section" aria-labelledby="route-overview-title">
        <header class="chapter-heading">
          <p class="eyebrow">${esc(copy.sec1.eyebrow)}</p>
          <h2 id="route-overview-title">${chunkText(copy.sec1.title, lang)}</h2>
          <p>${chunkText(copy.sec1.lead, lang)}</p>
        </header>
        <div class="om-reading">${copy.sec1.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="om-compare" aria-label="${esc(copy.sec1.pillarsAria)}">
          ${copy.sec1.pillars.map(p => `<article><p class="om-kanji" lang="ja">${esc(p.kanji)}</p><small>${esc(p.sub)}</small><h3>${chunkText(p.title, lang)}</h3><p>${esc(p.body)}</p></article>`).join('')}
        </div>
        <div class="uk-route-box" aria-labelledby="route-bar-heading">
          <h3 id="route-bar-heading" class="uk-route-heading">${chunkText(copy.sec1.routeBoxTitle, lang)}</h3>
          <p class="uk-route-lead">${esc(copy.sec1.routeBoxLead)}</p>
          <div class="uk-route-stops" role="group" aria-label="${esc(copy.sec1.routeStopsAria)}">${routeButtons}</div>
          <div class="uk-route-panel" id="route-detail" aria-live="polite">
            <div class="uk-route-panel-head">
              <h3 data-route-title>${esc(firstStop.title)}</h3>
              <span class="uk-route-seat" data-route-seat>${esc(firstStop.seat)}</span>
            </div>
            <dl class="uk-route-dual">
              <div><dt>${esc(copy.sec1.routeEdoLabel)}</dt><dd data-route-edo>${esc(firstStop.edo)}</dd></div>
              <div><dt>${esc(copy.sec1.routeNowLabel)}</dt><dd data-route-now>${esc(firstStop.now)}</dd></div>
            </dl>
            <a class="uk-route-jump" data-route-jump href="${esc(firstStopTarget)}">${esc(firstStop.jumpLabel)}</a>
          </div>
        </div>
        <figure class="om-photo uk-print-frame uk-standalone-print">
          <button type="button" class="om-photo-button" data-photo="${esc(prefix + structure.greatWave.image)}" data-caption="${esc(copy.sec1.greatWave.modalCaption)}" aria-label="${esc(copy.sec1.greatWave.captionPrefix)}">
            <img src="${esc(prefix + structure.greatWave.image)}" width="${structure.greatWave.width}" height="${structure.greatWave.height}" loading="lazy" decoding="async" alt="${esc(copy.sec1.greatWave.alt)}">
            <span>${esc(copy.zoom)}</span>
          </button>
          <figcaption>${esc(copy.sec1.greatWave.captionPrefix)}<a href="#${esc(structure.greatWave.creditId)}">${esc(copy.sec1.greatWave.creditLink)}</a>${esc(copy.sec1.greatWave.captionSuffix)}</figcaption>
        </figure>
      </section>

      <section id="odawara" class="food-section" aria-labelledby="odawara-title">
        <header class="chapter-heading">
          <p class="eyebrow">${esc(copy.sec2.eyebrow)}</p>
          <h2 id="odawara-title">${chunkText(copy.sec2.title, lang)}</h2>
          <p>${chunkText(copy.sec2.lead, lang)}</p>
        </header>
        ${odawaraHtml}
      </section>

      <section id="fuji-area" class="food-section" aria-labelledby="fuji-area-title">
        <header class="chapter-heading">
          <p class="eyebrow">${esc(copy.sec3.eyebrow)}</p>
          <h2 id="fuji-area-title">${chunkText(copy.sec3.title, lang)}</h2>
          <p>${chunkText(copy.sec3.lead, lang)}</p>
        </header>
        ${yoshiwaraHtml}
        ${katakuraHtml}
      </section>

      <section id="yui-satta" class="food-section" aria-labelledby="yui-title">
        <header class="chapter-heading">
          <p class="eyebrow">${esc(copy.sec4.eyebrow)}</p>
          <h2 id="yui-title">${chunkText(copy.sec4.title, lang)}</h2>
          <p>${chunkText(copy.sec4.lead, lang)}</p>
        </header>
        ${yuiHtml}
      </section>

      <section id="oi-hamanako" class="food-section" aria-labelledby="oi-title">
        <header class="chapter-heading">
          <p class="eyebrow">${esc(copy.sec5.eyebrow)}</p>
          <h2 id="oi-title">${chunkText(copy.sec5.title, lang)}</h2>
          <p>${chunkText(copy.sec5.lead, lang)}</p>
        </header>
        ${shimadaHtml}
        ${maisakaHtml}
      </section>

      <section id="seta-kyoto" class="food-section" aria-labelledby="seta-title">
        <header class="chapter-heading">
          <p class="eyebrow">${esc(copy.sec6.eyebrow)}</p>
          <h2 id="seta-title">${chunkText(copy.sec6.title, lang)}</h2>
          <p>${chunkText(copy.sec6.lead, lang)}</p>
        </header>
        ${setaHtml}
        ${kyotoHtml}
        <div id="museums" class="om-note-card uk-museums">
          <p class="eyebrow">${esc(copy.sec6.museums.eyebrow)}</p>
          <h3>${esc(copy.sec6.museums.title)}</h3>
          <p>${esc(copy.sec6.museums.lead)}</p>
          <div class="uk-museum-grid">${museumCards}</div>
        </div>
        <section class="om-ending" aria-labelledby="ukiyoe-ending-title">
          <p class="eyebrow">${esc(copy.ending.eyebrow)}</p>
          <h2 id="ukiyoe-ending-title">${chunkText(copy.ending.title, lang)}</h2>
          <p>${esc(copy.ending.body)}</p>
          <a class="btn btn-primary" href="${esc(startRoute)}">${esc(copy.ending.cta)}</a>
        </section>
        <details class="om-sources" id="source-details">
          <summary>${esc(copy.sourcesTitle)}</summary>
          <ul>
            ${creditItems}
            <li>${esc(copy.windowPhotoCredit)}</li>
            <li>${esc(copy.referencesNote)}</li>
          </ul>
        </details>
      </section>

      <p class="back-top"><a href="#top">${esc(copy.backTop)}</a></p>
    </article>
  </div>

  <section class="everyday-related" aria-labelledby="everydayRelatedTitle">
    <div class="section-head"><div><p class="eyebrow">${esc(copy.related.eyebrow)}</p><h2 id="everydayRelatedTitle">${esc(copy.related.title)}</h2></div></div>
    <nav class="everyday-related-grid" aria-label="${esc(copy.related.title)}">${relatedCards}</nav>
  </section>

  ${chrome.more}
</main>
${chrome.footer}
<dialog class="om-lightbox" aria-label="${esc(copy.dialogLabel)}" aria-describedby="photo-caption">
  <button class="om-close" type="button" aria-label="${esc(copy.closeDialog)}">×</button>
  <img alt="">
  <p id="photo-caption"></p>
</dialog>
<script defer src="${versioned(prefix, 'foods.js')}"></script>
<script defer src="${versioned(prefix, 'ukiyoe.js')}"></script>
</body></html>
`;
  return enhanceContentHead(withLocaleRegistry(markup, prefix), file, root, {lang}).replace(/^[\t ]+$/gm, '');
}

const args = process.argv.slice(2);
const selected = args.includes('--lang') ? args[args.indexOf('--lang') + 1] : null;
if (args.includes('--lang') && !languages.includes(selected)) throw Error('Unknown ukiyo-e language: ' + selected);
const check = args.includes('--check');
for (const lang of selected ? [selected] : languages) {
  const target = path.join(root, pagePath(lang));
  const html = render(lang);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Ukiyo-e edition differs: ' + pagePath(lang));
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, html);
  }
}
console.log('Ukiyo-e: ' + (check ? 'checked ' : 'generated ') + (selected || languages.join(', ')));
