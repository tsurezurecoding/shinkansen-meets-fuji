import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {ANALYTICS} from './shared/feature-page.mjs';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead, imageDimensions, SITE} from './shared/content-metadata.mjs';
import {editions, supported, withLocaleRegistry} from './shared/locales.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';
import {escapeHTML as e} from './shared/story-window.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = 'billboards.html';
const languages = supported(page);
const read = name => JSON.parse(fs.readFileSync(path.join(root, 'data/billboards', name + '.json'), 'utf8'));
const route = read('route');
const pagePath = (lang, file = page) => lang === 'ja' ? file : lang + '/' + file;
const paragraphs = values => values.map(value => '<p>' + e(value) + '</p>').join('\n');
const dateFormatter = new Intl.DateTimeFormat('en', {month: 'long', year: 'numeric', timeZone: 'UTC'});
const arrow = '<span aria-hidden="true">→</span>';

function render(lang) {
  const ja = lang === 'ja';
  const prefix = ja ? '' : '../';
  const file = pagePath(lang);
  const copy = read(lang);
  const asset = name => prefix + name + '?v=' + assetVersion(name);
  const link = target => /^https:/.test(target) ? target : prefix +
    (target.endsWith('.html') || target.startsWith('start.html#') ? pagePath(lang, target) : target);
  const anchor = (cls, href, label, trailing = '') =>
    '<a class="' + cls + '" href="' + e(link(href)) + '">' + e(label) + trailing + '</a>';
  const chunks = values => ja ? values.map(value => '<span class="copy-chunk">' + e(value) + '</span>').join('') : e(values.join(' '));
  const photo = (src, alt, eager = false) => {
    const {width, height} = imageDimensions(src, root);
    if (!width || !height) throw Error('Missing billboard image: ' + src);
    return '<img src="' + e(prefix + src) + '" width="' + width + '" height="' + height + '" ' +
      (eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"') + ' alt="' + e(alt) + '">';
  };
  const dateCaption = date => {
    const [year, month] = date.split('-');
    const value = ja ? year + '年' + Number(month) + '月' : dateFormatter.format(new Date(date + '-01T00:00:00Z'));
    const time = '<time datetime="' + date + '">' + e(value) + '</time>';
    return '<span class="board-photo-date">' + (ja ? '（' + time + '撮影）' : '(Photographed ' + time + ')') + '</span>';
  };
  // Match the two-language menu already in the shared shells so generation
  // can mount it without adding a new shared header or menu profile.
  const switcher = '<a' + (ja ? ' class="active"' : '') + ' href="' + prefix + page +
    (ja ? '' : '?lang=ja') + '">日本語</a><a' + (ja ? '' : ' class="active"') + ' href="' +
    prefix + pagePath('en') + '">EN</a>';
  const peer = pagePath(lang, 'rivers.html');
  const dom = new JSDOM(readSiteSource(root, peer), {url: SITE + '/' + peer});
  const doc = dom.window.document;
  const header = doc.querySelector('.topbar');
  const langMenu = header.querySelector('.lang-switch, .guide-lang-menu');
  langMenu.outerHTML = '<div class="lang-switch" role="group" aria-label="Language">' + switcher + '</div>';
  const headerHTML = header.outerHTML;
  const footerHTML = doc.querySelector('footer').outerHTML;
  const brand = header.querySelector('.brand-name').textContent;
  dom.window.close();

  const rail = [
    ['what-is-a-billboard', copy.whatTitle],
    ['shizuoka', copy.shizuokaTitle],
    ...route.entries.map(({id}) => [id, copy.entries[id].title]),
    ['building-signs', copy.related.title]
  ].map(([id, label]) => '<li><a href="#' + id + '">' + e(label) + '</a></li>').join('\n');
  const signs = route.entries.map(({id, image, full, date, seat, spot, links}) => {
    const item = copy.entries[id];
    const spotLink = spot ? anchor('board-spot-link', spot, item.spot, arrow) : '';
    const extras = links.map((href, i) =>
      anchor('board-link', href, item.links[i], /^https:/.test(href) ? ' ↗' : ' →')).join('\n');
    const location = e(item.place) + (seat ? ' <span>' + (ja ? seat + '席側' : 'Seat ' + seat + ' side') + '</span>' : '');
    return '<article class="board-card" id="' + id + '" aria-labelledby="' + id + '-title">\n' +
      '  <header class="board-entry-head"><p class="board-location">' + location + '</p><h2 id="' + id + '-title">' + e(item.title) + '</h2></header>\n' +
      '  <div class="board-pair">\n' +
      '    <figure data-photo-owner="michikusa"><a class="board-photo" href="' + e(link(full)) + '">' + photo(image, item.alt) + '</a>' +
      '<figcaption>' + e(item.caption) + ' ' + dateCaption(date) + '</figcaption></figure>\n' +
      '    <div class="board-prose">' + paragraphs(item.paragraphs) +
      (spot ? '<div class="board-links">' + spotLink + extras + '</div>' : extras) + '</div>\n' +
      '  </div>\n</article>';
  }).join('\n');
  const related = route.related.map(({href, image}, i) => {
    const card = copy.related.cards[i];
    return '<a class="board-related-card' + (card.body ? ' board-related-feature' : '') + '" href="' + e(link(href)) + '">' +
      photo(image, card.alt).replace('<img ', '<img data-photo-owner="michikusa" ') +
      '<div><p>' + e(card.kicker) + '</p><h3>' + e(card.title) + '</h3>' + (card.body ? '<p>' + e(card.body) + '</p>' : '') +
      '<span>' + e(card.more) + ' →</span></div></a>';
  }).join('\n');
  const sources = route.ordinances.map((href, i) => anchor('board-link', href, copy.ordinanceLabels[i], ' ↗')).join('\n');
  const title = copy.title + (ja ? '｜' : ' | ') + brand;
  const canonical = SITE + '/' + file;
  const alternates = [...languages, 'x-default'].map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + pagePath(code === 'x-default' ? 'en' : code) + '">').join('\n');
  const schema = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: copy.title, description: copy.description,
    url: canonical, inLanguage: lang, image: SITE + '/' + route.cover, author: {'@type': 'Organization', name: 'Michikusa'}
  }).replaceAll('<', '\\u003c');
  const html = `<!doctype html>
<!-- Generated by scripts/generate-billboards-page.mjs. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(copy.description)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${canonical}">
${alternates}
<meta property="og:type" content="article">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(copy.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${editions[lang].og}">
<meta property="og:image" content="${SITE}/${route.cover}">
<meta property="og:image:alt" content="${e(copy.coverAlt)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${schema}</script>
<link rel="icon" href="${prefix}favicon.ico">
<script src="${asset('app-embedded.js')}"></script>
${['app-embedded.css', 'style.css', 'ferris-wheels.css', 'article-locales.css', 'billboards.css'].map(name => '<link rel="stylesheet" href="' + asset(name) + '">').join('\n')}
<script defer src="${asset('article-locales.js')}"></script>
${ANALYTICS.withEmbeddedGuard}
</head>
<body id="top" class="spot-page spot-page-utility billboard-page">
<a class="board-skip" href="#article">${e(copy.skip)}</a>
${headerHTML}
<main id="article" class="board-main">
  <header class="fw-hero board-cover" aria-labelledby="board-title">
    <figure class="board-cover-photo" data-photo-owner="michikusa">${photo(route.cover, copy.coverAlt, true)}</figure>
    <div class="fw-hero-inner">
      <p class="eyebrow">${e(copy.kicker)}</p>
      <h1 id="board-title">${chunks(copy.titleChunks || [copy.title])}</h1>
      <p class="fw-hero-lead">${chunks(copy.lead)}</p>
    </div>
  </header>
  <div class="board-layout">
    <aside class="board-rail" aria-label="${e(copy.contents)}">
      <p class="board-rail-label">${e(copy.contents)}</p>
      <h2 class="board-rail-title">${e(copy.indexTitle)}</h2>
      ${anchor('board-rail-guide', 'start.html#journey', copy.trainGuide)}
      <ol>${rail}</ol>
    </aside>
    <div class="board-article">
      <section class="board-story board-intro" id="what-is-a-billboard" aria-labelledby="what-title">
        <header class="board-section-head"><h2 id="what-title">${e(copy.whatTitle)}</h2></header>
        ${paragraphs([copy.what, copy.intro[0]])}
        <a class="board-collection-link" href="${link('727-collection.html')}">
          <span><strong>${e(copy.collection[0])}</strong><small>${e(copy.collection[1])}</small></span>${arrow}
        </a>
        ${paragraphs([copy.intro[1]])}
      </section>
      <section class="board-story board-rules" id="shizuoka" aria-labelledby="rules-title">
        <header class="board-section-head"><h2 id="rules-title">${e(copy.shizuokaTitle)}</h2></header>
        ${paragraphs(copy.shizuoka)}
        <div class="board-rules-links">${sources}</div>
      </section>
      <div class="board-catalog" id="catalog">
        <p class="board-order"><strong>${e(copy.order)}</strong><span>${e(copy.enlarge)}</span></p>
        ${signs}
      </div>
      <section class="board-story board-history" aria-labelledby="history-title">
        <header class="board-section-head"><h2 id="history-title">${e(copy.history.title)}</h2></header>
        ${paragraphs(copy.history.paragraphs)}
        ${anchor('board-link', route.history, copy.history.label, ' ↗')}
      </section>
      <aside class="board-related" id="building-signs" aria-labelledby="related-title">
        <header class="fw-section-head">
          <p class="board-kicker">${e(copy.related.kicker)}</p>
          <h2 id="related-title">${e(copy.related.title)}</h2>
          <p class="fw-section-lead">${e(copy.related.lead)}</p>
        </header>
        <div class="board-related-grid">${related}</div>
      </aside>
      <p class="board-back">${anchor('board-link', 'zukan.html', '← ' + copy.back)}</p>
    </div>
  </div>
</main>
${footerHTML}
</body>
</html>
`;
  return enhanceContentHead(withLocaleRegistry(html, prefix), file, root, {lang});
}

const check = process.argv.includes('--check');
for (const lang of languages) {
  const file = pagePath(lang);
  const target = path.join(root, file);
  const html = render(lang);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Billboard edition differs: ' + file);
  } else {
    fs.writeFileSync(target, html);
  }
}
console.log('Billboards: ' + (check ? 'checked ' : 'generated ') + languages.join(', '));
