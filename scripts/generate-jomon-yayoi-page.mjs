import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead, SITE} from './shared/content-metadata.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {routeMap, diagram} from './shared/jomon-yayoi-figures.mjs';
import {editions, languages, withLocaleRegistry} from './shared/locales.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = name => JSON.parse(fs.readFileSync(path.join(root, 'data/jomon-yayoi', name + '.json'), 'utf8'));
const structure = readJson('structure');
const track = fs.readFileSync(path.join(root, 'track.js'), 'utf8');
const pageName = structure.slug + '.html';
const pagePath = (lang, file = pageName) => (lang === 'ja' ? '' : lang + '/') + file;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
const versioned = (prefix, asset) => prefix + asset + '?v=' + assetVersion(asset);
const plain = value => Array.isArray(value) ? value.join('') : value;
// Only the Japanese copy is authored in phrase-sized chunks; other editions wrap naturally.
const chunks = value => Array.isArray(value) ? value.map(part => `<span class="copy-chunk">${esc(part)}</span>`).join('') : esc(value);
const number = index => String(index + 1).padStart(2, '0');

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

function resolveRoute(lang, prefix, route) {
  const edition = fs.existsSync(path.join(root, pagePath(lang, route))) ? lang : 'en';
  if (!fs.existsSync(path.join(root, pagePath(edition, route)))) throw Error('Missing target page: ' + route);
  return {href: prefix + pagePath(edition, route), edition};
}

function render(lang) {
  const copy = readJson(lang);
  if (copy.lang !== lang) throw Error('Jomon and Yayoi copy language mismatch: ' + lang);
  const {ui} = copy;
  const prefix = lang === 'ja' ? '' : '../';
  const file = pagePath(lang);
  const chrome = featureChrome(lang, prefix);
  const title = copy.metaTitle + ' | ' + chrome.brand;
  const fill = (template, name) => template.replace('{x}', () => name);
  const wide = ['ja', 'zh-Hans', 'zh-Hant'].includes(lang);
  const aside = html => wide ? `（${html}）` : ` (${html})`;
  const heroPhoto = structure.images[structure.hero];
  const alternates = [...languages, 'x-default']
    .map(code => `<link rel="alternate" hreflang="${code}" href="${SITE}/${pagePath(code === 'x-default' ? 'en' : code)}">`)
    .join('\n');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': SITE + '/' + file,
    url: SITE + '/' + file,
    name: plain(copy.hero.title),
    description: copy.description,
    inLanguage: lang,
  };
  const external = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`;
  const sourceLink = id => `<a href="#credit-${esc(id)}" data-credit="${esc(id)}">${esc(ui.source)}</a>`;
  const image = (id, attributes = '') => {
    const item = structure.images[id];
    return `<img src="${esc(prefix + item.src)}" width="${item.width}" height="${item.height}" alt="${esc(copy.alts[id])}" decoding="async" ${attributes}>`;
  };
  const kindLabel = (spec, now) => now ? ui.kindNow : spec.reference ? ui.kindReference : ui.kindThen;
  const kindTag = (spec, now, attributes = '') => `<span class="uk-hero-tag ${now ? 'is-window' : 'is-print'}"${attributes}>${esc(kindLabel(spec, now))}</span>`;

  function photo(spec, text, now) {
    const item = structure.images[spec.image];
    return `<figure class="om-photo uk-window-frame"${now ? ' data-photo-owner="michikusa"' : ''}>${kindTag(spec, now)}<p class="uk-pair-head"><strong>${esc(text.head)}</strong><span>${esc(text.tag)}</span></p><button type="button" class="om-photo-button" data-photo="${esc(prefix + item.src)}" data-caption="${esc(text.caption)}" aria-label="${esc(fill(ui.zoomLabel, text.head))}">${image(spec.image, 'loading="lazy"')}<span>${esc(ui.zoom)}</span></button><figcaption>${esc(text.caption)}${aside(now ? esc(ui.photoBy) : sourceLink(spec.credit))}</figcaption></figure>`;
  }

  function scene(spec, index) {
    const text = copy.chapters[spec.id];
    if (text.pills.length !== spec.seats.length) throw Error(`Pill count mismatch: ${lang}/${spec.id}`);
    const details = text.timeline
      ? `<ol class="jy-timeline">${text.timeline.map(([year, head, body]) => `<li><b>${esc(year)}</b><div><strong>${esc(head)}</strong><p>${esc(body)}</p></div></li>`).join('')}</ol>`
      : text.facts
        ? `<ul class="uk-contrast-strip">${text.facts.map(([label, value, note]) => `<li><p class="uk-contrast-label">${esc(label)}</p><p class="uk-contrast-val">${esc(value)}</p><p class="uk-contrast-note">${esc(note)}</p></li>`).join('')}</ul>`
        : '';
    const links = [];
    if (spec.route) {
      const {href, edition} = resolveRoute(lang, prefix, spec.route);
      links.push(`<a hreflang="${edition}" href="${esc(href)}">${esc(text.link)}${edition !== lang ? ' <span lang="en">(English)</span>' : ''} →</a>`);
    }
    if (spec.external) links.push(external(spec.external, esc(text.external)));
    const eyebrow = lang === 'ja' ? esc(spec.en) : `<span lang="ja">${esc(spec.kanji)}</span>`;
    return `<section id="${spec.id}" class="food-section" aria-labelledby="${spec.id}-title">
        <header class="chapter-heading"><p class="eyebrow">${number(index)} / ${eyebrow}</p><p class="jy-name">${esc(text.name)}</p><h2 id="${spec.id}-title">${chunks(text.title)}</h2><p>${chunks(text.lead)}</p></header>
        <div class="uk-scene">
          <div class="uk-scene-meta"><div class="uk-scene-tags">${text.pills.map((label, i) => `<span class="uk-pill${spec.seats[i] ? ' ' + spec.seats[i] : ''}">${esc(label)}</span>`).join('')}</div></div>
          <p class="uk-caution">${esc(text.caution)}</p>
          <div class="uk-pair">${photo(spec.then, text.then, false)}${photo(spec.now, text.now, true)}</div>
          ${details}
          <div class="uk-scene-body">${text.body.map(p => `<p>${esc(p)}</p>`).join('')}${spec.diagram ? `<figure class="uk-diagram-card">${diagram(spec.diagram, copy.diagrams[spec.diagram], wide || lang === 'ko')}<figcaption class="uk-diagram-caption">${esc(text.diagram)}</figcaption></figure>` : ''}${links.length ? `<div class="uk-scene-links">${links.join('')}</div>` : ''}</div>
        </div>
      </section>`;
  }

  const stop = (spec, index) => {
    const text = copy.chapters[spec.id];
    const seat = text.pills[spec.seats.findIndex(Boolean)] || ui.unseen;
    return {
      title: `${number(index)} ${text.name}`, seat, then: text.thenLine, now: text.nowLine, target: '#' + spec.id, jump: fill(ui.jump, text.name),
      'then-kind': kindLabel(spec.then, false), 'then-head': text.then.head, 'now-head': text.now.head,
      'then-img': prefix + structure.images[spec.then.image].src, 'then-alt': copy.alts[spec.then.image],
      'now-img': prefix + structure.images[spec.now.image].src, 'now-alt': copy.alts[spec.now.image],
    };
  };
  const first = structure.chapters[0];
  const initial = stop(first, 0);
  const map = routeMap({track, chapters: structure.chapters, stations: ui.stations, fuji: ui.fuji});
  const buttons = structure.chapters.map((spec, index) => {
    const data = Object.entries(stop(spec, index)).map(([key, value]) => `data-${key}="${esc(value)}"`).join(' ');
    return `<button type="button" data-route-stop data-id="${spec.id}" data-len="${map.length[spec.id]}" aria-pressed="${!index}" ${data} style="${map.position[spec.id]}"><span class="jy-thumb"><img src="${prefix}images/jomon-yayoi/thumb-${spec.id}.webp" width="168" height="168" alt="" loading="lazy" decoding="async"><i>${index + 1}</i></span><strong>${esc(copy.chapters[spec.id].nav)}</strong></button>`;
  }).join('');
  const panelPhoto = (key, spec, now) => `<figure>${kindTag(spec, now, now ? '' : ' data-route-field="then-kind"')}${image(spec.image, `loading="lazy" data-route-photo="${key}"`)}<figcaption data-route-field="${key}-head">${esc(initial[key + '-head'])}</figcaption></figure>`;

  const references = structure.references.map(({chapter, links}) =>
    `<li><strong>${esc(copy.chapters[chapter].name)}</strong> · ${links.map(link => external(link.url, `<span lang="ja">${esc(link.title)}</span>`)).join(' · ')}</li>`).join('');
  const credits = structure.credits.map(item =>
    `<li id="credit-${item.id}"><strong>${esc(copy.credits[item.id])}</strong> · ${esc(item.author)} · ${item.licenseUrl ? external(item.licenseUrl, esc(item.license)) : esc(item.license)} · ${external(item.url, 'Wikimedia Commons')}</li>`).join('');
  const visits = structure.visits.map(({id, url, official}) => {
    const text = copy.visit.items[id];
    return `<article class="uk-museum-card"><p class="uk-museum-area">${esc(text.area)}</p><h3>${esc(text.name)}</h3><p>${esc(text.body)}</p>${external(url, esc(official ? ui.officialSite : ui.visitorInfo))}</article>`;
  }).join('');
  const related = structure.related.map(({id, route, image: src}) => {
    const text = copy.related.items[id];
    return `<a class="everyday-story-card" href="${esc(resolveRoute(lang, prefix, route).href)}"><span class="everyday-story-photo"><img src="${esc(prefix + src)}" alt="" width="640" height="480" loading="lazy" decoding="async"></span><span class="everyday-story-copy"><small>${esc(text.kicker)}</small><strong>${esc(text.title)}</strong><span>${esc(text.body)}</span><b>${esc(copy.related.more)}</b></span></a>`;
  }).join('');
  const styles = ['app-embedded.css', 'style.css', 'castles.css', 'foods.css', 'everyday-related.css', 'omamori.css', 'ukiyoe.css', 'jomon-yayoi.css', 'article-locales.css'];

  const markup = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(copy.description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<link rel="canonical" href="${SITE}/${file}">${alternates}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(copy.description)}"><meta property="og:url" content="${SITE}/${file}">
<meta property="og:type" content="article"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${SITE}/${heroPhoto.src}"><meta property="og:image:alt" content="${esc(copy.alts[structure.hero])}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
<link rel="icon" href="${prefix}favicon.ico"><link rel="preload" as="image" href="${prefix}${heroPhoto.src}">
<script src="${versioned(prefix, 'app-embedded.js')}"></script>
${styles.map(asset => `<link rel="stylesheet" href="${versioned(prefix, asset)}">`).join('\n')}
${lang === 'ja' ? `<script src="${versioned(prefix, 'language-router.js')}"></script>` : ''}
<script defer src="${versioned(prefix, 'article-locales.js')}"></script>
${ANALYTICS.withEmbeddedGuard}
</head><body id="top" class="spot-page spot-page-utility foods-page omamori-page ukiyoe-page jomon-page" data-article-localized="" data-spot-page-shared-context="utility" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix || './'}" data-spot-page-shared-route="${pageName}">
<a class="skip-link" href="#jomon-content">${esc(ui.skip)}</a>
${chrome.header}
<main>
  <section class="food-hero" aria-labelledby="jomon-title">
    <div class="food-hero-inner">
      <div class="food-hero-copy">
        <p class="eyebrow">SHINKANSEN WINDOW · JOMON &amp; YAYOI</p>
        <h1 id="jomon-title">${chunks(copy.hero.title)}</h1>
        <p class="hero-lead"><strong>${chunks(copy.hero.lead)}</strong></p>
        <p class="om-hero-story">${esc(copy.hero.story)}</p>
        <a class="btn btn-primary" href="#overview">${esc(copy.hero.cta)} <span aria-hidden="true">↓</span></a>
        <p class="hero-footnote"><a href="#visit">${esc(copy.hero.visit)}</a></p>
      </div>
      <div class="food-hero-pictures">
        <figure class="om-photo jy-hero-photo"><button type="button" class="om-photo-button" data-photo="${esc(prefix + heroPhoto.src)}" data-caption="${esc(copy.hero.caption)}" aria-label="${esc(fill(ui.zoomLabel, copy.hero.caption))}">${image(structure.hero, 'fetchpriority="high"')}<span>${esc(ui.zoom)}</span></button><figcaption>${esc(copy.hero.caption)}${aside(sourceLink(structure.hero))}</figcaption></figure>
      </div>
    </div>
  </section>

  <div class="spot-page-shell">
    ${chrome.rail}
    <article class="spot-page-article food-article" id="jomon-content">
      <div class="food-intro"><p class="food-hub-back"><a href="${esc(resolveRoute(lang, prefix, 'zukan.html').href)}">← ${esc(ui.back)}</a></p></div>

      <nav class="food-chapters" data-chapter-count="${structure.chapters.length}" aria-label="${esc(ui.navLabel)}">${structure.chapters.map((spec, index) => `<a href="#${spec.id}"><span>${number(index)}</span>${esc(copy.chapters[spec.id].nav)}</a>`).join('')}</nav>

      <section id="overview" class="food-section" aria-labelledby="overview-title">
        <header class="chapter-heading"><p class="eyebrow">TWO AGES, ONE WINDOW</p><h2 id="overview-title">${chunks(copy.overview.title)}</h2><p>${chunks(copy.overview.lead)}</p></header>
        <div class="om-compare">${copy.overview.cards.map((card, i) => `<article><p class="om-kanji" lang="ja">${['縄文', '弥生', '車窓'][i]}</p><small>${esc(lang === 'ja' ? ['JOMON · SHELL MOUNDS', 'YAYOI · RICE & BRONZE', 'SHINKANSEN WINDOW'][i] : card.label)}</small><h3>${chunks(card.title)}</h3><p>${esc(card.body)}</p></article>`).join('')}</div>
        <div class="uk-route-box" aria-labelledby="route-map-heading">
          <h3 id="route-map-heading" class="uk-route-heading">${chunks(ui.mapTitle)}</h3>
          <p class="uk-route-lead">${esc(ui.mapLead)}</p>
          <div class="jy-map">${map.svg}<div class="jy-stops" role="group" aria-label="${esc(ui.mapAria)}">${buttons}</div></div>
          <p class="jy-map-note">${esc(ui.mapNote)}</p>
          <div class="uk-route-panel" id="route-detail" aria-live="polite">
            <div class="uk-route-panel-head"><h3 data-route-field="title">${esc(initial.title)}</h3><span class="uk-route-seat" data-route-field="seat">${esc(initial.seat)}</span></div>
            <dl class="uk-route-dual">
              <div>${panelPhoto('then', first.then, false)}<dt>${esc(ui.then)}</dt><dd data-route-field="then">${esc(initial.then)}</dd></div>
              <div>${panelPhoto('now', first.now, true)}<dt>${esc(ui.now)}</dt><dd data-route-field="now">${esc(initial.now)}</dd></div>
            </dl>
            <a class="uk-route-jump" data-route-field="jump" href="${esc(initial.target)}">${esc(initial.jump)}</a>
          </div>
        </div>
      </section>

      ${structure.chapters.map(scene).join('\n\n      ')}

      <div id="visit" class="om-note-card uk-museums">
        <p class="eyebrow">WHERE TO VISIT</p>
        <h3>${esc(copy.visit.title)}</h3>
        <p>${esc(copy.visit.lead)}</p>
        <div class="uk-museum-grid">${visits}</div>
      </div>
      <section class="om-ending" aria-labelledby="jomon-ending-title">
        <p class="eyebrow">NEXT RIDE</p>
        <h2 id="jomon-ending-title">${chunks(copy.ending.title)}</h2>
        ${copy.ending.body.map(p => `<p>${esc(p)}</p>`).join('')}
        <a class="btn btn-primary" href="${esc(resolveRoute(lang, prefix, 'start.html').href)}">${esc(copy.ending.cta)}</a>
      </section>
      <details class="om-sources" id="source-details">
        <summary>${esc(ui.sources)}</summary>
        <ul>${references}${credits}<li>${esc(ui.windowCredit)}</li></ul>
      </details>
      <p class="back-top"><a href="#top">${esc(ui.backTop)}</a></p>
    </article>
  </div>

  <section class="everyday-related" aria-labelledby="everydayRelatedTitle">
    <div class="section-head"><div><p class="eyebrow">MORE FROM THE WINDOW</p><h2 id="everydayRelatedTitle">${esc(copy.related.title)}</h2></div></div>
    <nav class="everyday-related-grid" aria-label="${esc(copy.related.title)}">${related}</nav>
  </section>

  ${chrome.more}
</main>
${chrome.footer}
<dialog class="om-lightbox" aria-label="${esc(ui.dialog)}" aria-describedby="photo-caption">
  <button class="om-close" type="button" aria-label="${esc(ui.close)}">×</button>
  <img alt="">
  <p id="photo-caption"></p>
</dialog>
<script defer src="${versioned(prefix, 'foods.js')}"></script>
<script defer src="${versioned(prefix, 'jomon-yayoi.js')}"></script>
</body></html>
`;
  return enhanceContentHead(withLocaleRegistry(markup, prefix), file, root, {lang}).replace(/[\t ]+$/gm, '');
}

const args = process.argv.slice(2);
const selected = args.includes('--lang') ? args[args.indexOf('--lang') + 1] : null;
if (args.includes('--lang') && !languages.includes(selected)) throw Error('Unknown Jomon and Yayoi language: ' + selected);
const check = args.includes('--check');
for (const lang of selected ? [selected] : languages) {
  const target = path.join(root, pagePath(lang));
  const html = render(lang);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Jomon and Yayoi edition differs: ' + pagePath(lang));
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, html);
  }
}
console.log('Jomon and Yayoi: ' + (check ? 'checked ' : 'generated ') + (selected || languages.join(', ')));
