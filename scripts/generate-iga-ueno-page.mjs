import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { ANALYTICS } from './shared/feature-page.mjs';
import { assetVersion } from './shared/asset-version.mjs';
import { editions, supported, withLocaleRegistry } from './shared/locales.mjs';
import { finalizeSiteChrome, readSiteSource } from './shared/site-chrome.mjs';
import { withSiteRuntimeLoader } from './shared/site-runtime-html.mjs';
import { cover, editionPath, escape as e, imageRoot, readCopy, route } from './shared/iga-ueno.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://www.michikusa-travel.com/';
const languages = supported(route);
const sources = [
  'https://www.kintetsu.co.jp/soukatsu/kounai/iga-kambe.html',
  'https://www.igatetsu.co.jp/?p=911',
  'https://www.tokyu-techno.co.jp/casestudy/railway_remodeling/200910/',
  'https://www.igatetsu.co.jp/?page_id=61',
  'https://www.igatetsu.co.jp/?page_id=17',
  'https://www.igatetsu.co.jp/?page_id=13'
];
const chapters = [
  {id:'platform', paragraphs:3},
  {id:'design', paragraphs:3},
  {id:'route', paragraphs:3},
  {id:'castle', paragraphs:3, photos:[1,2], links:[
    'https://www.igaueno.net/?p=89',
    'https://www.city.iga.lg.jp/cmsfiles/contents/0000003/3870/uenojyou.pdf'
  ]},
  {id:'ninja-house', paragraphs:2, photos:[3], links:[
    'https://www.iganinja.jp/about/ninjayashiki/index.html',
    'https://www.iganinja.jp/about/museum/index.html',
    'https://www.iganinja.jp/access/'
  ]},
  {id:'basho', paragraphs:2, photos:[4], links:[
    'https://www.basho-bp.jp/?page_id=50', 'https://www.city.iga.lg.jp/0000005801.html'
  ]},
  {id:'katayaki', paragraphs:2, photos:[5], links:[
    'https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/katayaki.html'
  ]}
];
const photos = [
  ['ninja-train.webp',1500,1125],
  ['iga-castle-keep.jpg',960,638,'Asturio Cantabrio','Iga_Ueno_Castle_ac.jpg','BY-SA','4.0'],
  ['iga-castle-high-wall.jpg',960,641,'MemColorLab','Iga_Ueno_Castle_stone_wall.jpg','BY-SA','4.0'],
  ['iga-ninja-house.jpg',1825,900,'z tanuki','Ninja_MUSEUM_of_Igaryu_,_伊賀流忍者博物館_-_panoramio_(4).jpg','BY','3.0'],
  ['iga-haisenden.png',642,527],
  ['iga-katayaki.jpg',960,720,'Miyuki Meinaka','Katayaki_by_Kamata_Confectionery.jpg','BY-SA','4.0']
];
const text = value => Array.isArray(value) ? value.map(chunk => `<span class="copy-chunk">${e(chunk)}</span>`).join('') : e(value);
const link = (url, label) => `<a href="${e(url)}">${e(label)}</a>`;

function siteShell(lang) {
  const donor = editionPath(lang, 'rivers.html');
  const dom = new JSDOM(readSiteSource(root, donor), { url: site + donor, runScripts: 'outside-only' });
  const { document } = dom.window;
  const header = document.querySelector('.topbar');
  const menu = header.querySelector('.article-lang-menu,.guide-lang-menu,.lang-switch');
  for (const a of menu.querySelectorAll('a[lang]')) {
    a.setAttribute('href', a.getAttribute('href').replace('rivers.html', route));
  }
  const shell = {
    header: header.outerHTML,
    footer: document.querySelector('footer').outerHTML,
    discovery: document.querySelector('.content-rail-section').outerHTML,
    brand: header.querySelector('.brand-name').textContent
  };
  dom.window.close();
  return shell;
}

function page(lang) {
  const copy = readCopy(lang);
  const { labels } = copy;
  const prefix = lang === 'ja' ? '' : '../';
  const file = editionPath(lang);
  const canonical = site + file;
  const shell = siteShell(lang);
  const title = `${copy.title} | ${copy.subtitle} | ${shell.brand}`;
  const back = 'arenani.html#kintetsu';
  const asset = name => prefix + name + '?v=' + assetVersion(name);
  const alternates = [...languages, 'x-default'].map(code =>
    `<link rel="alternate" hreflang="${code}" href="${site + editionPath(code === 'x-default' ? 'en' : code)}">`
  ).join('\n  ');

  function photo(index) {
    const [name, width, height, author, commons, type, version] = photos[index];
    const [alt, caption] = copy.photos[index];
    const src = prefix + imageRoot + name;
    const credit = author
      ? link('https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(commons), author) + ' ' +
        link(`https://creativecommons.org/licenses/${type.toLowerCase()}/${version}/`, `CC ${type} ${version}`)
      : '道草 / Michikusa';
    const image = `<img src="${src}" width="${width}" height="${height}" alt="${e(alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
    const imageLink = index === 0 ? `<a href="${src}" aria-label="${e(labels.openPhoto)}">${image}</a>` : image;
    const className = index === 0 ? 'iga-photo' : index === 5 ? 'iga-detail-photo iga-detail-photo--snack' : 'iga-detail-photo';
    return `<figure class="${className}"${author ? '' : ' data-photo-owner="michikusa"'}>${imageLink}
            <figcaption><span>${e(caption)}</span><small>${e(labels.photo)} · ${credit}</small></figcaption>
          </figure>`;
  }

  const railGroup = (label, items) => `
            <li class="spot-page-rail-row spot-page-rail-station is-major"><span class="spot-page-rail-station-name">${e(label)}</span></li>
            ${items.map(({id}) => `<li class="spot-page-rail-row"><a class="spot-page-rail-link" href="#iga-${id}">${e(copy.chapters[chapters.findIndex(chapter => chapter.id === id)].nav)}</a></li>`).join('\n            ')}`;
  const stationList = `<ol class="iga-route" aria-label="${e(labels.routeLabel)}">${copy.stations.map(([name, detail]) =>
    `<li><strong>${e(name)}</strong><small>${e(detail)}</small></li>`).join('')}</ol>`;

  const sections = chapters.map((chapter, index) => {
    const section = copy.chapters[index];
    if (section.paragraphs.length !== chapter.paragraphs || (section.links?.length || 0) !== (chapter.links?.length || 0)) {
      throw new Error(`Incomplete article copy: ${lang}/${chapter.id}`);
    }
    let figures = (chapter.photos || []).map(photo).join('\n          ');
    if (chapter.photos?.length === 2) figures = `<div class="iga-castle-photos">${figures}</div>`;
    const links = chapter.links ? `<p class="iga-links">${chapter.links.map((url, i) => link(url, section.links[i])).join('')}</p>` : '';
    return `<section class="iga-chapter" aria-labelledby="iga-${chapter.id}">
          <header>
            <p class="eyebrow">${e(section.kicker)}</p>
            <h2 id="iga-${chapter.id}">${text(section.title)}</h2>
          </header>
          ${section.paragraphs.map(paragraph => `<p>${e(paragraph)}</p>`).join('\n          ')}
          ${chapter.id === 'route' ? stationList : figures}
          ${links}
        </section>`;
  }).join('\n\n        ');

  const schema = JSON.stringify({
    '@context':'https://schema.org', '@type':'Article', headline:title, description:copy.description,
    inLanguage:lang, url:canonical, image:site + cover, author:{'@type':'Organization', name:'Michikusa'}
  }).replaceAll('<', '\\u003c');
  const html = `<!doctype html>
<!-- Generated by scripts/generate-iga-ueno-page.mjs; edit scripts/locales/iga-ueno. -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <title>${e(title)}</title>
  <meta name="description" content="${e(copy.description)}">
  <link rel="canonical" href="${canonical}">
  ${alternates}
  <meta property="og:type" content="article">
  <meta property="og:locale" content="${editions[lang].og}">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(copy.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site + cover}">
  <meta property="og:image:alt" content="${e(copy.photos[0][0])}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${schema}</script>
  <link rel="icon" href="${prefix}favicon.ico">
  <script src="${asset('app-embedded.js')}"></script>
  ${lang === 'ja' ? `<script src="${asset('language-router.js')}"></script>` : ''}
  ${['app-embedded.css','style.css','article-locales.css','iga-ueno.css'].map(css => `<link rel="stylesheet" href="${asset(css)}">`).join('\n  ')}
  ${ANALYTICS.withEmbeddedGuard}
</head>
<body class="spot-page spot-reading-layout iga-spot-page" data-page="iga-ueno" data-article-localized>
  <a class="iga-skip" href="#main-content">${e(labels.skip)}</a>
  ${shell.header}
  <main id="main-content">
    <header class="spot-page-article spot-page-hero iga-hero">
      <nav class="iga-breadcrumb" aria-label="${e(labels.breadcrumb)}">${link(back, '← ' + labels.back)}</nav>
      <p class="eyebrow">${e(copy.kicker)}</p>
      <h1 id="iga-title">${e(copy.title)}<span class="iga-title-detail">${e(copy.subtitle)}</span></h1>
      <p class="iga-lead">${text(copy.lead)}</p>
    </header>
    <div class="spot-page-shell">
      <aside class="spot-page-rail" aria-label="${e(labels.contents)}">
        <header class="spot-page-rail-head">
          <p class="spot-page-rail-eyebrow">${e(copy.title)}</p>
          <h2 class="spot-page-rail-title">${e(copy.subtitle)}</h2>
        </header>
        <nav class="spot-page-rail-list-wrap" aria-label="${e(labels.contents)}">
          <ul class="spot-page-rail-list">${railGroup(labels.railFrom, chapters.slice(0,3))}${railGroup(labels.railWalk, chapters.slice(3))}
          </ul>
        </nav>
        <a class="spot-page-rail-cta" href="${back}">${e(labels.back)}</a>
      </aside>
      <article class="iga-reading spot-page-article" aria-labelledby="iga-title">
        ${photo(0)}
        <p class="iga-intro">${e(copy.intro)}</p>

        ${sections}

        <p class="iga-outro">${e(copy.outro)}</p>
        <aside class="iga-sources" aria-labelledby="iga-sources-title">
          <h2 id="iga-sources-title">${e(labels.sources)}</h2>
          <ul>${sources.map((url, i) => `<li>${link(url, copy.sources[i])}</li>`).join('')}</ul>
        </aside>
        <p class="iga-return"><a class="btn btn-ghost btn-small" href="${back}">${e(labels.back)}</a></p>
      </article>
    </div>
    ${shell.discovery}
  </main>
  ${shell.footer}
  <script defer src="${asset('article-locales.js')}"></script>
</body>
</html>
`;
  return withSiteRuntimeLoader(finalizeSiteChrome(withLocaleRegistry(html.replace(/^[ \t]+$/gm, ''), prefix), file, root), prefix);
}

const langIndex = process.argv.indexOf('--lang');
const selected = langIndex === -1 ? languages : [process.argv[langIndex + 1]];
const check = process.argv.includes('--check');
for (const lang of selected) {
  if (!languages.includes(lang)) throw new Error(`Unknown Iga Ueno edition: ${lang}`);
  const name = editionPath(lang);
  const filename = path.join(root, name);
  const html = page(lang);
  if (check) {
    if (fs.readFileSync(filename, 'utf8').replaceAll('\r\n', '\n') !== html.replaceAll('\r\n', '\n')) {
      throw new Error(`Iga Ueno article is stale: ${name}`);
    }
  } else {
    fs.writeFileSync(filename, html);
  }
}
console.log('Iga Ueno ' + (check ? 'checked' : 'built') + ' · ' + selected.join(', '));
