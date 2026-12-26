import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { JSDOM } from "jsdom";
import { CONTENT_METADATA, SITE, imageDimensions, metadataProblems, selectSpotOgImage, enhanceContentHead, contentLastmod } from './shared/content-metadata.mjs';
import { auditContentMetadata } from './shared/content-metadata-audit.mjs';
import { findUnregisteredCountClaims } from './shared/spot-count.mjs';
import locales from '../locales.js';
import { STORY_ROUTES } from './shared/story-window.mjs';

test('verified image rights survive generation across language editions without global defaults', () => {
  const imageNodes = html => {
    const found = [];
    const walk = value => {
      if (!value || typeof value !== 'object') return;
      if (value['@type'] === 'ImageObject') found.push(value);
      for (const item of Object.values(value)) walk(item);
    };
    for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) walk(JSON.parse(match[1]));
    return found;
  };
  const editions = ['', 'en/', 'fr/', 'es/', 'de/', 'zh-Hans/', 'zh-Hant/', 'ko/', 'it/', 'th/'];
  const commons = 'https://commons.wikimedia.org/wiki/File:Firework.jpg';
  const cases = [
    { routes: ['window-quiz.html', 'window-guesser.html'], src: 'images/20261013_kakegawa_castle_morning_michikusa.jpg', creator: { '@type': 'Person', name: 'michikusa' }, notice: '© michikusa', credit: 'michikusa', size: [1920, 1080] },
    { routes: editions.map(prefix => prefix + 'sparkling-dreams.html'), src: 'images/20260816_sparkling_dreams_shizuoka_bg_michikusa.jpg', creator: { '@type': 'Organization', name: '新幹線の窓' }, notice: '写真：新幹線の窓／車体装飾：©Disney', credit: '新幹線の窓 / ©Disney', size: [1600, 900] },
    { routes: editions.map(prefix => prefix + 'hanabi.html'), src: 'images/og-hanabi.jpg', creator: { '@type': 'Person', name: 'Jon Sullivan' }, credit: 'Jon Sullivan (public domain)', size: [1200, 630] },
  ];
  for (const item of cases) for (const file of item.routes) {
    const target = new URL('../' + file, import.meta.url);
    // Only existing supported editions belong in this change.
    if (!fs.existsSync(target)) continue;
    const html = fs.readFileSync(target, 'utf8');
    const images = imageNodes(html).filter(image => image.url === SITE + '/' + item.src);
    assert.ok(images.length, file);
    for (const image of images) {
      assert.deepEqual(image.creator, item.creator, file);
      assert.equal(image.copyrightNotice, item.notice, file);
      assert.equal(image.creditText, item.credit, file);
      assert.deepEqual([image.width, image.height], item.size, file);
      assert.equal(image.license, item.src === 'images/og-hanabi.jpg' ? commons : undefined, file);
      assert.equal(image.isBasedOn, item.src === 'images/og-hanabi.jpg' ? commons : undefined, file);
      assert.equal(image.acquireLicensePage, undefined, file);
    }
    // Regeneration of registered heads preserves the exact rights, body and links.
    if (CONTENT_METADATA[file]) assert.equal(enhanceContentHead(html, file), html, file);
  }
  // The similarly named Disney hero is a separate asset, with no inferred rights.
  for (const src of ['images/20260816_sparkling_dreams_shizuoka_michikusa.jpg', 'images/og-shinkansen-window.png']) {
    const fixture = `<html lang="en"><head><meta property="og:image" content="${SITE}/${src}"><meta property="og:image:alt" content="Fixture"><script type="application/ld+json">{"@type":"WebPage"}</script></head><body></body></html>`;
    const [image] = imageNodes(enhanceContentHead(fixture, 'unregistered-fixture.html'));
    for (const key of ['creator', 'copyrightNotice', 'license', 'acquireLicensePage', 'isBasedOn']) assert.equal(image[key], undefined, src + ': ' + key);
  }
});

test('spot counts ignore image dimensions while still checking nearby prose', () => {
  assert.deepEqual(findUnregisteredCountClaims('<img width="1200" height="630" alt="現在地と次の景色">'), []);
  assert.equal(findUnregisteredCountClaims('<img height="630" alt="景色"><p>999 amazing views</p>').length, 1);
});

test('unmeasured viewing windows stay unknown in both page facts and structured data', () => {
  const spots = vm.runInNewContext(fs.readFileSync(new URL('../data.js', import.meta.url), 'utf8') + ';SPOTS');
  assert.equal(spots.find(spot => spot.id === 'yamazaki-distillery').durationSec, null);
  for (const lang of ['ja', 'en']) {
    const context = {}; context.window = context;
    vm.runInNewContext(fs.readFileSync(new URL('../data/spot-pages/yamazaki-distillery.' + lang + '.js', import.meta.url), 'utf8'), context);
    assert.equal(context.MADO_SPOT_PAGE_DATA.readingLayout.visibility.value, lang === 'ja' ? '未計測' : 'Not measured');
    const durationName = lang === 'ja' ? '見えている時間の目安（秒）' : 'Typical time in view (seconds)';
    const prefix = lang === 'en' ? 'en/' : '';
    const properties = id => {
      const doc = new JSDOM(fs.readFileSync(new URL('../' + prefix + 'spots/' + id + '.html', import.meta.url), 'utf8')).window.document;
      const nodes = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(node => { const value = JSON.parse(node.textContent); return value['@graph'] || [value]; });
      return nodes.find(node => node['@type'] === 'TouristAttraction').additionalProperty;
    };
    assert.equal(properties('yamazaki-distillery').some(property => property.name === durationName), false);
    assert.equal(properties('fuji').find(property => property.name === durationName).value, spots.find(spot => spot.id === 'fuji').durationSec);
  }
});

test('editorial metadata covers each curated route and its required editions', () => {
  function expectEditions(routes, languages) {
    for (const route of routes) {
      for (const lang of languages) {
        const file = lang === 'ja' ? route : `${lang}/${route}`;
        assert.ok(Object.hasOwn(CONTENT_METADATA, file), `Missing editorial metadata for ${file}`);
      }
    }
  }

  // Top-level articles with per-edition JSON, and the story series, register every supported edition.
  const dataRoot = new URL('../data/', import.meta.url);
  const translatedArticles = fs.readdirSync(dataRoot, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && fs.existsSync(new URL(entry.name + '/ja.json', dataRoot))
      && fs.existsSync(new URL('../' + entry.name + '.html', dataRoot)))
    .map(entry => entry.name + '.html');
  for (const route of [...translatedArticles, ...STORY_ROUTES, 'kyoto-station-views.html',
    'spots/fuji-paper-mills.html', 'spots/pocari-fukuroi.html', 'spots/sekigahara-battlefield.html']) {
    expectEditions([route], locales.supported(route));
  }

  // These earlier editorial decisions apply to particular editions of otherwise wider language routes.
  expectEditions([
    '727-collection.html', 'arenani.html', 'castles.html', 'ferris-wheels.html', 'guide.html', 'hanabi.html',
    'reflections.html', 'sparkling-dreams.html', 'window-artworks.html', 'window-moments.html',
    'spots/727-board.html', 'spots/edo-castle-fujimi-yagura.html', 'spots/fuji-bus-sales.html',
    'spots/fuji-pipe-sign.html', 'spots/fukuyama-castle.html', 'spots/gyoran-kannon.html', 'spots/himeji-castle.html',
    'spots/hinataoka.html', 'spots/hirakata-park-wheel.html', 'spots/kaguya-no-akari.html', 'spots/kinshozan.html',
    'spots/kirin-beer-factory.html', 'spots/kiyosu.html', 'spots/kizakura-otsukaresama-sign.html', 'spots/lotte-shiga.html',
    'spots/maibara-test-trains.html', 'spots/nagoya-station-skyline.html', 'spots/odawara.html', 'spots/okayama-castle.html',
    'spots/omi-fuji.html', 'spots/putiputi-sign.html', 'spots/rakusai-egg-tanks.html', 'spots/sapporo-shizuoka-factory.html',
    'spots/shiraitogawa-bridge.html', 'spots/tamaruya-wasabi-sign.html', 'spots/tokyo-tower.html',
    'spots/toyohashi-tateiwa.html', 'spots/yamazaki-distillery.html',
  ], ['ja', 'en']);
  expectEditions([...locales.jaOnly.filter(route => route.startsWith('sudoori/')),
    'window-guesser.html', 'window-quiz.html', 'spots/fujitec-big-wing.html', 'spots/left-fuji.html', 'spots/mishima-catapult.html'], ['ja']);
  expectEditions(['beer-on-shinkansen.html', 'drinks.html', 'everyday-japan.html', 'tokyo-kyoto-stations.html'], ['en']);
  expectEditions(['countryside.html', 'foods.html', 'spots/gamagori-greenhouses.html', 'yakei.html'],
    ['ja', 'en', 'zh-Hant', 'fr', 'de', 'es', 'zh-Hans', 'ko']);
  expectEditions(['spots/fuji.html'], ['zh-Hant', 'es', 'zh-Hans', 'ko']);
  expectEditions(['spots/maruko-bridge.html'], locales.translated);
});

test('editorial metadata: curated candidates and generated spot contracts pass the site gate', () => {
  const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
  const spots = vm.runInNewContext(fs.readFileSync(new URL('../data.js', import.meta.url), 'utf8') + ';SPOTS');
  const audit = auditContentMetadata(root, spots);
  assert.deepEqual(audit.problems, []);
  for (const route of ['ramen.html', 'rivers.html', 'factories.html']) {
    for (const lang of locales.supported(route)) {
      const file = lang === 'ja' ? route : lang + '/' + route;
      assert.equal(CONTENT_METADATA[file]?.article, route !== 'rivers.html', file);
    }
  }
  for (const file of ['zh-Hant/spots/fuji.html','es/spots/fuji.html','de/yakei.html','fr/yakei.html','zh-Hant/yakei.html']) {
    assert.equal(CONTENT_METADATA[file].modified, file.endsWith('/yakei.html') ? '2026-11-16' : '2026-10-20');
    assert.equal(CONTENT_METADATA[file].published, undefined, 'local translation dates must not assert publication');
    assert.match(CONTENT_METADATA[file].modifiedEvidence, file.endsWith('/yakei.html') ? /owner-requested/ : /unpublished branch/);
  }
  assert.equal(CONTENT_METADATA['en/foods.html'].article, true);
  assert.equal(CONTENT_METADATA['en/everyday-japan.html'].kind, 'collection');
  assert.equal(CONTENT_METADATA['en/everyday-japan.html'].article, false);
  assert.equal(CONTENT_METADATA['en/countryside.html'].article, true);
  assert.equal(CONTENT_METADATA['en/countryside.html'].published, '2026-10-11');
  for (const prefix of ['', 'en/']) for (const id of ['shiraitogawa-bridge', 'maibara-test-trains']) {
    const meta = CONTENT_METADATA[prefix + 'spots/' + id + '.html'];
    assert.equal(meta.published, '2026-10-11');
    assert.equal(meta.modified, '2026-10-11');
  }
  for (const file of ['spots/toyohashi-tateiwa.html', 'en/spots/toyohashi-tateiwa.html']) {
    assert.equal(CONTENT_METADATA[file].article, false);
    assert.equal(CONTENT_METADATA[file].modified, '2026-10-08');
  }
  const tateiwa = spots.find(spot => spot.id === 'toyohashi-tateiwa');
  assert.equal(selectSpotOgImage(tateiwa).src, 'images/20260816_toyohashi-tateiwa_64500_michikusa.jpg');
  for (const file of ['arenani.html', '727-collection.html', 'castles.html', 'en/castles.html','hanabi.html','en/hanabi.html']) assert.equal(CONTENT_METADATA[file].article, false);
  for (const file of ['guide.html','spots/left-fuji.html','spots/gyoran-kannon.html','spots/fujitec-big-wing.html','spots/727-board.html']) assert.equal(CONTENT_METADATA[file].article, true);
});

test('editorial articles can omit unknown dates without fabricating a publication history', () => {
  const file = 'spots/mishima-catapult.html';
  const saved = CONTENT_METADATA[file];
  try {
    CONTENT_METADATA[file] = { kind: 'editorial article', article: true, published: null, modified: null };
    assert.deepEqual(metadataProblems({ [file]: CONTENT_METADATA[file] }), []);
    const html = enhanceContentHead(fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8'), file);
    const doc = new JSDOM(html).window.document;
    const nodes = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(s => { const j = JSON.parse(s.textContent); return j['@graph'] || [j]; });
    const article = nodes.find(node => node['@type'] === 'Article');
    assert.ok(article.headline && article.image && article.author);
    assert.equal('datePublished' in article, false);
    assert.equal('dateModified' in article, false);
  } finally { CONTENT_METADATA[file] = saved; }
});

test('OG selection never promotes a third-party photo, even if its filename looks owned', () => {
  const foreign = { id: 'fixture', image: 'images/unapproved_michikusa.jpg', photoCredit: { ja: '@someone' }, photos: [{ src: 'images/20240211_fuji_michikusa.jpg', credit: { ja: '@someone' } }], ja: { name: 'Fixture' } };
  assert.equal(selectSpotOgImage(foreign).url, SITE + '/images/og-shinkansen-window.png');
  assert.throws(() => selectSpotOgImage({ ...foreign, ogImage: foreign.image }), /permission evidence/);
  const own = { ...foreign, photos: [{ src: 'images/20240211_fuji_michikusa.jpg', credit: { ja: 'michikusa' } }] };
  assert.equal(selectSpotOgImage(own).src, own.photos[0].src);
  assert.ok(imageDimensions(own.photos[0].src).width >= 1200);
});

test('invalid dates and unsupported Article decisions are rejected; builds do not change lastmod', () => {
  for (const date of ['2026-02-30','2026-13-01','2026-1-01','not-a-date']) assert.ok(metadataProblems({ 'test.html': { modified: date, modifiedEvidence: 'fixture' } }).length);
  assert.ok(metadataProblems({ 'test.html': { published: '2026-10-08', modified: '2026-10-07', publishedEvidence: 'fixture', modifiedEvidence: 'fixture' } }).length);
  assert.ok(metadataProblems({ 'test.html': { kind: 'collection', article: true } }).length);
  assert.equal(contentLastmod(SITE + '/index.html', '2026-07-29'), '2026-07-29');
  assert.equal(contentLastmod(SITE + '/spots/left-fuji.html', '2026-08-02'), '2026-08-23');
  assert.ok(metadataProblems({ 'test.html': { publishedAccuracy: 'estimated-day', published: '2026-07-01', publishedEvidence: 'fixture' } }).length);
  assert.equal(contentLastmod(SITE + '/yakei.html', '2026-08-14'), '2026-11-16');
});

test('metadata enrichment is idempotent and does not change body content or internal links', () => {
  for (const file of Object.keys(CONTENT_METADATA)) {
    const html = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
    const next = enhanceContentHead(html, file);
    assert.equal(next, html, file);
    assert.equal(next.slice(next.indexOf('<body')), html.slice(html.indexOf('<body')), file);
  }
});
test('standalone castle Articles retain their identity and use only explicitly permitted covers', () => {
  for (const lang of ['', 'en/']) for (const id of ['himeji-castle','okayama-castle','fukuyama-castle']) {
    const file = lang + 'spots/' + id + '.html';
    const original = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
    const doc = new JSDOM(enhanceContentHead(original, file)).window.document;
    const nodes = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(s => { const j = JSON.parse(s.textContent); return j['@graph'] || [j]; });
    assert.equal(nodes.length, 1);
    const article = nodes[0];
    assert.equal(article['@type'], 'Article');
    assert.equal(article.image.url, SITE + '/' + CONTENT_METADATA[file].image);
    assert.equal(article.image.creditText, CONTENT_METADATA[file].imageCredit);
    assert.equal(article.author.url, SITE + '/');
    assert.equal(article.mainEntityOfPage['@id'], SITE + '/' + file);
    assert.equal(doc.querySelector('meta[property="og:image"]').content, SITE + '/' + CONTENT_METADATA[file].image);
    assert.ok(doc.querySelector('[data-gallery-source-output]').href.startsWith('https://'));
    assert.equal(enhanceContentHead(original, file).slice(enhanceContentHead(original, file).indexOf('<body')), original.slice(original.indexOf('<body')));
  }
});

test('drinks Article can be created from a schema-free head without changing editorial text', () => {
  const file = 'en/drinks.html';
  const original = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '').replace(/<meta name="robots"[^>]*>/g, '');
  const enhanced = enhanceContentHead(original, file);
  const doc = new JSDOM(enhanced).window.document;
  const nodes = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
  assert.deepEqual(nodes.map(n => n['@type']), ['WebPage','Article']);
  assert.equal(nodes[1].headline, doc.querySelector('meta[property="og:title"]').content);
  assert.equal(nodes[1].author.name, 'Shinkansen Window');
  assert.equal(nodes[1].image.width, 1280);
  assert.ok(doc.querySelector('meta[name="robots"]').content.includes('max-image-preview:large'));
  assert.equal(enhanced.slice(enhanced.indexOf('<body')), original.slice(original.indexOf('<body')));
  assert.equal(enhanceContentHead(enhanced, file), enhanced);
});

test('third-party covers need an exact asset, representative-image permission and attribution', () => {
  const allowed = CONTENT_METADATA['spots/himeji-castle.html'];
  assert.deepEqual(metadataProblems({ 'test.html': allowed }), []);
  assert.ok(metadataProblems({ 'test.html': { ...allowed, imagePermissions: ['page'] } }).length);
  assert.ok(metadataProblems({ 'test.html': { ...allowed, imagePermissionEvidence: null } }).length);
  assert.ok(metadataProblems({ 'test.html': { ...allowed, imageCredit: null } }).length);
  const file = 'test-unapproved.html';
  try {
    CONTENT_METADATA[file] = { kind: 'editorial article', article: true, representativeImage: false, imageReview: 'No OG permission', published: null, modified: null, imageAlt: 'Shared banner' };
    const html = '<head><meta property="og:image" content="' + SITE + '/images/og-shinkansen-window.png"><script type="application/ld+json">{"@type":"Article","headline":"Test article","description":"Editorial reading","image":"unapproved.jpg"}</script></head><body></body>';
    const doc = new JSDOM(enhanceContentHead(html, file)).window.document;
    const article = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
    assert.equal('image' in article, false);
  } finally { delete CONTENT_METADATA[file]; }
});

test('fireworks stays a collection and Disney stays a utility page, rather than becoming Articles', () => {
  for (const file of ['hanabi.html','en/hanabi.html','sparkling-dreams.html','en/sparkling-dreams.html']) {
    const doc = new JSDOM(fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8')).window.document;
    const nodes = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(s => { const j = JSON.parse(s.textContent); return j['@graph'] || [j]; });
    assert.deepEqual(nodes.map(n => n['@type']), [file.includes('hanabi') ? 'CollectionPage' : 'WebPage']);
    if (file.includes('sparkling')) assert.equal('dateModified' in nodes[0], false);
  }
});

import {
  generateSpotPage,
  planSpotPage,
  writeChangedSpotPagePlans,
} from "./generate-spot-pages.mjs";

test("Train search remains indexable and guides link to the dynamic selector", () => {
  const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  const start = new JSDOM(read("en/start.html")).window.document;
  assert.equal(start.documentElement.lang, "en");
  assert.ok(!start.querySelector('meta[name="robots"]').content.includes("noindex"));
  assert.equal(start.querySelector('link[rel="canonical"]').href, "https://www.michikusa-travel.com/en/start.html");
  for (const file of ["guide.html", "en/guide.html"]) {
    const guide = new JSDOM(read(file)).window.document;
    assert.equal(guide.querySelectorAll("#trainTimes tbody tr").length, 0);
    assert.ok(guide.querySelector('#trainTimes a[href*="focus=fuji"]'));
  }

});

test("unchanged spot page plans do not invoke the writer", () => {
  const plan = planSpotPage("tokyo-tower", "ja", { requireExisting: true });
  const writes = [];

  const changed = writeChangedSpotPagePlans([plan], (writtenPlan) => writes.push(writtenPlan));

  assert.deepEqual(changed, []);
  assert.deepEqual(writes, []);
});

test("generateSpotPage leaves an unchanged output timestamp untouched", () => {
  const plan = planSpotPage("tokyo-tower", "ja", { requireExisting: true });
  const before = fs.statSync(plan.outputPath).mtimeNs;

  const outputPath = generateSpotPage("tokyo-tower", "ja", { requireExisting: true });

  assert.equal(outputPath, plan.outputPath);
  assert.equal(fs.statSync(plan.outputPath).mtimeNs, before);
});

test("changed spot page plans still invoke the writer", () => {
  const plan = planSpotPage("tokyo-tower", "ja", { requireExisting: true });
  const writes = [];
  const changedPlan = { ...plan, generatedHTML: `${plan.generatedHTML}\n` };

  const changed = writeChangedSpotPagePlans([changedPlan], (writtenPlan) => writes.push(writtenPlan));

  assert.equal(changed.length, 1);
  assert.deepEqual(writes, [changedPlan]);
});

function renderedArticle(id, lang, embedded = false, mutatePage) {
  const plan = planSpotPage(id, lang);
  const dom = new JSDOM(plan.generatedHTML, { runScripts: "outside-only", url: `https://example.test/${lang === "en" ? "en/" : ""}spots/${id}.html` });
  dom.window.MADO_EMBEDDED_WEB = embedded;
  dom.window.__renderErrors = [];
  dom.window.console.error = message => { dom.window.__renderErrors.push(String(message)); };
  dom.window.__sharedUIReady = 0;
  dom.window.document.addEventListener('mado:shared-ui-ready', () => { dom.window.__sharedUIReady += 1; });
  for (const relative of ["spot-page-shared-data.js", `data/spot-pages/${id}.${lang}.js`, "spot-page-shared.js"]) {
    if (relative === 'spot-page-shared.js' && mutatePage) mutatePage(dom.window.MADO_SPOT_PAGE_DATA);
    dom.window.eval(fs.readFileSync(new URL(`../${relative}`, import.meta.url), "utf8"));
  }
  return dom;
}

test('Japanese Solar Ark preloads the imported CSS and activates only the selected video', () => {
  const dom = renderedArticle('solar-ark', 'ja');
  try {
    const doc = dom.window.document;
    const css = doc.querySelectorAll('link[rel="preload"][as="style"]');
    assert.deepEqual([...css].map(link => link.getAttribute('href')), ['../chrome.css']);
    const figures = [...doc.querySelectorAll('.spot-page-explainer-figure img')];
    assert.deepEqual(figures.map(img => img.dataset.photoOriginalSrc.match(/(\d{8})_solar/)[1]), ['20261130', '20261226']);
    assert.equal(doc.querySelector('.spot-page-explainer-figure video'), null);
    const clip = doc.querySelector('.spot-page-video-grid > :first-child video');
    assert.ok(clip.controls && clip.hasAttribute('playsinline'));
    assert.equal(clip.preload, 'none');
    assert.match(clip.src, /videos\/20261226_solar-ark_michikusa\.mp4$/);
    assert.match(clip.poster, /20261226_solar-ark_michikusa\.webp$/);
    assert.match(doc.getElementById(clip.getAttribute('aria-labelledby')).textContent, /12月26日/);
    const section = doc.querySelector('.spot-page-video-section');
    const buttons = [...section.querySelectorAll('button.spot-video-play')];
    const videos = dom.window.MADO_SPOT_PAGE_DATA.media.videos;
    assert.equal(buttons.length, videos.length);
    assert.ok(buttons.length >= 4);
    assert.equal(section.querySelectorAll('iframe').length, 0);
    for (const [index, button] of buttons.entries()) {
      assert.ok(button.getAttribute('aria-label').includes(videos[index].title));
      assert.ok(button.querySelector('img').src.includes(videos[index].id));
      button.click();
      const frames = section.querySelectorAll('iframe');
      assert.equal(frames.length, 1);
      assert.equal(new URL(frames[0].src).pathname, '/embed/' + videos[index].id);
      assert.equal(new URL(frames[0].src).searchParams.get('autoplay'), '1');
      assert.equal(frames[0].title, videos[index].title);
      assert.equal(button.hidden, false);
      frames[0].dispatchEvent(new dom.window.Event('load'));
      assert.deepEqual(buttons.filter(item => item.hidden), [button]);
    }
  } finally { dom.window.close(); }
  for (const [id, lang] of [['solar-ark', 'en'], ['hikone-castle', 'en']]) {
    const control = renderedArticle(id, lang);
    try {
      const doc = control.window.document;
      assert.equal(doc.querySelector('link[rel="preload"][href$="chrome.css"], .spot-page-video-card iframe'), null);
      const button = doc.querySelector('.spot-video-play');
      assert.ok(button);
      button.click();
      assert.ok(doc.querySelector('.spot-page-video-card iframe[src*="youtube-nocookie.com/embed/"]'));
    } finally { control.window.close(); }
  }
  const single = renderedArticle('hikone-castle', 'ja');
  try {
    const doc = single.window.document;
    assert.equal(doc.querySelector('.spot-page-video-card iframe'), null);
    doc.querySelector('.spot-video-play').click();
    assert.ok(doc.querySelector('.spot-page-video-card iframe[src*="V0t-dPBWI4Q"]'));
  } finally { single.window.close(); }
});

test('Spot videos keep the selected thumbnail until the X video frame is ready', async () => {
  const dom = renderedArticle('ibuki', 'ja', false, page => {
    page.chapters = [{ id: 'video-chapter', kind: 'background', heading: '車窓', paragraphs: [],
      media: { ...page.media, videos: page.media.videos.slice(0, 1) } }];
    page.media.videos = page.media.videos.slice(1, 2);
  });
  try {
    const doc = dom.window.document;
    const [post, youtube] = doc.querySelectorAll('.spot-video-play');
    assert.ok(post && youtube);
    const widgetScript = () => doc.querySelector('script[src="https://platform.twitter.com/widgets.js"]');
    assert.equal(widgetScript(), null);
    assert.equal(doc.querySelector('.spot-page-video-card iframe, blockquote.twitter-tweet'), null);
    post.click();
    const firstPost = doc.querySelector('.spot-x-post');
    assert.ok(firstPost.querySelector('blockquote a[href]'));
    assert.ok(firstPost.classList.contains('spot-video-pending'));
    assert.equal(post.hidden, false);
    const script = widgetScript();
    assert.ok(script);
    youtube.click();
    doc.querySelector('.spot-page-video-card iframe').dispatchEvent(new dom.window.Event('load'));
    assert.ok(!firstPost.isConnected && !post.hidden && youtube.hidden);
    const rendered = [];
    dom.window.twttr = { widgets: { load: target => rendered.push(target) } };
    script.dispatchEvent(new dom.window.Event('load'));
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(rendered, []);
    post.click();
    await new Promise(resolve => setImmediate(resolve));
    const selected = doc.querySelector('.spot-x-post');
    assert.deepEqual(rendered, [selected]);
    assert.equal(doc.querySelector('.spot-page-video-card iframe'), null);
    assert.equal(widgetScript(), script);
    assert.ok(!post.hidden && !youtube.hidden);
    const frame = doc.createElement('iframe');
    frame.style.height = '156px';
    frame.style.visibility = 'visible';
    selected.append(frame);
    await new Promise(resolve => setImmediate(resolve));
    assert.ok(post.hidden && !youtube.hidden);
  } finally { dom.window.close(); }
});

test('thin spot shells keep static fallback entries and defer common chrome and catalog to runtime', () => {
  for (const lang of ['ja', 'en']) {
    const plan = planSpotPage('fuji', lang);
    const dom = new JSDOM(plan.generatedHTML, { url: `https://example.test/${lang === 'en' ? 'en/' : ''}spots/fuji.html` });
    const doc = dom.window.document;
    assert.deepEqual([...doc.querySelectorAll('[data-spot-page-shared-module]')].map(el => el.dataset.spotPageSharedModule), ['topbar', 'page', 'content-rail']);
    assert.equal(doc.querySelector('.topbar, .content-rail-section'), null);
    const fallback = doc.querySelector('[data-spot-page-shared-module="page"] > main[data-spot-page-fallback]');
    assert.ok(fallback?.querySelector('h1')?.textContent.trim());
    assert.ok(fallback?.querySelector('p.spot-page-lead')?.textContent.trim());
    const links = [...fallback.querySelectorAll('a[href]')].map(a => new URL(a.href));
    const base = lang === 'ja' ? '/' : '/en/';
    for (const target of [base + 'start.html#journey', base + 'live/', base + 'zukan.html', '/spots/fuji.html?lang=ja', '/en/spots/fuji.html']) {
      const expected = new URL(target, dom.window.location.href);
      assert.ok(links.some(url => url.href === expected.href), `${lang}: fallback ${target}`);
    }
    const runtime = [...doc.querySelectorAll('script[src]')].map(script => new URL(script.src).pathname);
    assert.equal(runtime.filter(src => src.endsWith('/spot-page-shared-data.js')).length, 0);
    assert.equal(runtime.filter(src => src === `/data/spot-pages/fuji.${lang}.js`).length, 1);
    assert.equal(runtime.filter(src => src === '/site-runtime-loader.js').length, 1);
    assert.ok(runtime.indexOf(`/data/spot-pages/fuji.${lang}.js`) < runtime.indexOf('/site-runtime-loader.js'));
    dom.window.close();
  }
});

test('runtime replaces fallback once and suppresses common chrome in embedded articles', () => {
  for (const lang of ['ja', 'en']) for (const embedded of [false, true]) {
    const dom = renderedArticle('fuji', lang, embedded);
    const doc = dom.window.document;
    assert.equal(dom.window.MADO_SPOT_PAGE_RENDERED, true);
    assert.deepEqual(dom.window.__renderErrors, []);
    assert.equal(dom.window.__sharedUIReady, 1);
    assert.equal(doc.querySelector('[data-spot-page-fallback]'), null);
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.equal(doc.querySelectorAll('.topbar').length, embedded ? 0 : 1);
    assert.equal(doc.querySelectorAll('.content-rail-discovery').length, embedded ? 0 : 1);
    assert.equal(doc.querySelectorAll('.spot-page-rail').length, embedded ? 0 : 1);
    dom.window.close();
  }
});

test('invalid page payload retains the static fallback and never announces successful chrome', () => {
  for (const lang of ['ja', 'en']) {
    const dom = renderedArticle('fuji', lang, false, page => { page.id = 'wrong-spot'; });
    const doc = dom.window.document;
    assert.notEqual(dom.window.MADO_SPOT_PAGE_RENDERED, true);
    assert.ok(dom.window.__renderErrors.some(message => message.includes('page payload does not match')));
    assert.equal(dom.window.__sharedUIReady, 0);
    assert.ok(doc.querySelector('[data-spot-page-fallback] h1'));
    assert.equal(doc.querySelectorAll('[data-spot-page-fallback] a[href]').length, 5);
    assert.equal(doc.querySelector('.topbar, .content-rail-section'), null);
    dom.window.close();
  }
});

test('Fujikawa background notes use editorial headings and a safe static comparison; device advice is English-only', () => {
  for (const lang of ['ja', 'en']) for (const embedded of [false, true]) {
    const dom = renderedArticle('fujikawa-bridge', lang, embedded);
    const doc = dom.window.document;
    const frequency = doc.querySelector('#frequency-divide');
    const charging = doc.querySelector('#charging-in-japan');
    assert.ok(frequency, `${lang}: frequency note is present`);
    assert.ok(frequency.querySelector(':scope > h2'));
    assert.equal(frequency.querySelector(':scope > .spot-reading-eyebrow').textContent, 'BEYOND THE VIEW');
    assert.equal(Boolean(charging), lang === 'en', `${lang}: charging advice is English-only`);
    if (charging) {
      assert.ok(frequency.compareDocumentPosition(charging) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
      assert.ok(charging.querySelector(':scope > h2'));
      assert.equal(charging.querySelector(':scope > .spot-reading-eyebrow').textContent, 'TRAVEL NOTES');
    }
    assert.ok((charging || frequency).compareDocumentPosition(doc.querySelector('.spot-static-map')) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING, `${lang}: notes precede the map`);
    const viewingAdvice = [...doc.querySelectorAll('h2')].find(heading => heading.textContent === (lang === 'ja' ? '十数秒をどう使うか' : 'How to spend the dozen seconds'));
    assert.ok(viewingAdvice, `${lang}: original viewing advice remains`);
    assert.ok(viewingAdvice.compareDocumentPosition(frequency) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING, `${lang}: background follows the scenic advice`);
    assert.ok(doc.querySelector('[data-gallery-src$="20260530_fujikawa_bridge_2_michikusa.jpg"]'), `${lang}: original scenery photo remains`);
    assert.match(frequency.textContent, /50\s?Hz/);
    assert.match(frequency.textContent, /60\s?Hz/);
    const diagram = frequency.querySelector('.spot-frequency-diagram');
    assert.ok(diagram && diagram.getAttribute('aria-label'));
    assert.equal(diagram.querySelectorAll('svg[role="img"] title').length, 2);
    assert.equal(diagram.querySelectorAll('svg[role="img"] desc').length, 2);
    assert.deepEqual([...diagram.querySelectorAll('[data-frequency-layer="regional"] .spot-frequency-values strong')].map(el => el.textContent), ['60 Hz', '50 Hz']);
    assert.deepEqual([...diagram.querySelectorAll('[data-frequency-layer="rail"] .spot-frequency-values strong')].map(el => el.textContent), ['60 Hz', '60 Hz']);
    assert.equal(diagram.querySelectorAll('animate,animateTransform,iframe,button').length, 0);
    assert.match(diagram.textContent, lang === 'ja' ? /走行用電力/ : /traction power/);
    assert.match(diagram.querySelector('figcaption').textContent, lang === 'ja' ? /厳密な地理境界ではありません/ : /not an exact geographic boundary/);
    assert.match(diagram.querySelector('figcaption').textContent, lang === 'ja' ? /車内コンセントの仕様は示していません/ : /does not show a switch at the bridge or specify passenger sockets/);
    if (charging) {
      assert.match(charging.textContent, /100–240\s?V/);
      assert.match(charging.textContent, /110–240\s?V/);
      assert.match(charging.textContent, /50\/60\s?Hz/);
    }
    assert.ok(doc.querySelector('.spot-reading-guide[data-app-redundant]'), `${lang}: an editorial note does not expose duplicate ride prompts`);
    assert.equal(doc.querySelector('.spot-reading-guide > p:not(.spot-reading-eyebrow)'), null, `${lang}: no repeated viewing highlight`);
    const sources = doc.querySelector('.spot-reading-sources');
    const deviceSources = ['https://www.japan.travel/en/plan/plug-and-electricity/', 'https://support.apple.com/en-gb/120548', 'https://epaper.brennenstuhl.com/Stromverteilung_2024-2025/125/'];
    for (const destination of ['https://www.chuden.co.jp/energy/ene_about/electric/chishiki/mame_area/', 'https://jr-central.co.jp/news/release/_pdf/000042735.pdf#page=1', ...(lang === 'en' ? deviceSources : [])]) {
      assert.ok([...sources.querySelectorAll('a')].some(a => a.href === destination), `${lang}: primary source ${destination}`);
    }
    if (lang === 'ja') assert.ok(deviceSources.every(url => ![...sources.querySelectorAll('a')].some(a => a.href === url)));
    dom.window.close();
  }
  for (const lang of ['ja', 'en']) {
    const dom = renderedArticle('tokyo-tower', lang, true);
    assert.equal(dom.window.document.querySelector('.spot-frequency-diagram'), null);
    assert.ok(dom.window.document.querySelector('#tokyo-station > h3'), `${lang}: existing landmark headings retain h3`);
    assert.ok(dom.window.document.querySelector('.spot-reading-guide:not([data-app-redundant]) > p:not(.spot-reading-eyebrow)'), `${lang}: landmark chapters retain their boarding context`);
    dom.window.close();
  }
});

test('embedded articles hide duplicate ride prompts but retain facts, stamps and sources', () => {
  const css = fs.readFileSync(new URL('../app-embedded.css', import.meta.url), 'utf8');
  for (const lang of ['ja', 'en']) for (const id of ['kiyosu', 'fuji', 'pocari-fukuroi']) {
    for (const embedded of [false, true]) {
      const dom = renderedArticle(id, lang, embedded);
      const doc = dom.window.document;
      const style = doc.createElement('style'); style.textContent = css; doc.head.append(style);
      if (embedded) doc.documentElement.classList.add('mado-embedded-web');
      const hidden = el => { for (; el; el = el.parentElement) if (dom.window.getComputedStyle(el).display === 'none') return true; return false; };
      const ctas = [...doc.querySelectorAll('[data-cta-id="spot_next_train"], [data-cta-id="spot_next_live"], [data-cta-id="spot_guide_timing"]')];
      assert.ok(ctas.length, `${lang}/${id}: ride prompts remain available on the Web`);
      for (const cta of ctas) assert.equal(hidden(cta), embedded, `${lang}/${id}: ${cta.dataset.ctaId}`);
      assert.equal(hidden(doc.querySelector('.spot-page-stamp')), false);
      assert.equal(hidden(doc.querySelector('.spot-page-refs, .spot-reading-sources')), false);
      const reading = doc.querySelector('.spot-compact-guide');
      assert.ok(reading, `${lang}/${id}: compact guide remains available on the Web`);
      assert.ok(reading.querySelector(':scope > p.spot-reading-eyebrow'), `${lang}/${id}: compact guide eyebrow remains structured`);
      const tools = reading.querySelector(':scope > .tools-grid');
      assert.ok(tools && tools.hasAttribute('data-app-redundant'), `${lang}/${id}: tool panels are marked as app-redundant`);
      assert.equal(reading.querySelectorAll(':scope > .tools-grid > .tool-panel').length, 2, `${lang}/${id}: compact guide has two panels`);
      assert.ok(reading.querySelector(':scope > .tools-grid > a.tool-panel[data-cta-id="spot_next_train"]'), `${lang}/${id}: train card retains its CTA`);
      assert.ok(reading.querySelector(':scope > .tools-grid > article.tool-panel > a.tool-main[data-cta-id="spot_next_live"]'), `${lang}/${id}: live card retains its CTA`);
      assert.ok(reading.querySelector(':scope > .tools-grid > article.tool-panel > a.android-store-link[href^="https://play.google.com/store/apps/"]'), `${lang}/${id}: live card retains its Google Play link`);
      assert.equal(reading.querySelectorAll('.spot-reading-action, .spot-reading-actions').length, 0, `${lang}/${id}: large legacy action cards are gone`);
      assert.equal(doc.querySelector('.spot-page-next-card[data-cta-id="spot_next_train"], .spot-page-next-card[data-cta-id="spot_next_live"]'), null, `${lang}/${id}: duplicate train/live cards are gone`);
      const lead = reading.querySelector(':scope > .spot-compact-guide-lead');
      if (lead) {
        assert.equal(reading.hasAttribute('data-app-redundant'), false, `${lang}/${id}: landmark guide stays visible`);
        assert.equal(hidden(lead), false, `${lang}/${id}: landmark highlight stays visible`);
        assert.equal(hidden(tools), embedded, `${lang}/${id}: only the tools grid hides in the embedded app`);
      } else {
        assert.ok(reading.hasAttribute('data-app-redundant'), `${lang}/${id}: guide without a landmark is app-redundant`);
        assert.equal(hidden(reading), embedded, `${lang}/${id}: guide without a landmark hides as one section`);
      }
      dom.window.close();
    }
  }
});

test('translated article snapshots preserve app-only suppression and collection/stamp routes', () => {
  const css = fs.readFileSync(new URL('../app-embedded.css', import.meta.url), 'utf8');
  for (const lang of ['', 'en/', 'zh-Hant/', 'fr/', 'de/', 'es/', 'zh-Hans/', 'ko/']) {
    const dom = new JSDOM(fs.readFileSync(new URL(`../${lang}castles.html`, import.meta.url), 'utf8'));
    const doc = dom.window.document;
    const prompts = [...doc.querySelectorAll('.cs-hero-actions a[href*="start.html"], .cs-card-actions a[href*="start.html"]')];
    assert.equal(prompts.length, 2);
    for (const prompt of prompts) assert.ok(prompt.hasAttribute('data-app-redundant'), lang);
    assert.ok(doc.querySelector('.cs-next p [data-app-redundant]'), lang);
    assert.ok(doc.querySelector('.cs-card-actions a[href*="journal.html"]:not([data-app-redundant])'), lang);
    const style = doc.createElement('style'); style.textContent = css; doc.head.append(style);
    assert.notEqual(dom.window.getComputedStyle(prompts[0]).display, 'none');
    doc.documentElement.classList.add('mado-embedded-web');
    assert.equal(dom.window.getComputedStyle(prompts[0]).display, 'none');
    dom.window.close();
  }
});

test("English article additions stay out of Japanese pages", () => {
  for (const id of ["pocari-fukuroi", "shizuoka-tea-fields"]) {
    const dom = renderedArticle(id, "ja");
    assert.equal(dom.window.document.querySelector(".spot-page-story-figure"), null);
    assert.equal(dom.window.document.querySelector(".spot-page-story-link"), null);
    assert.equal(dom.window.document.querySelector('a[href="https://www.otsuka.co.jp/en/nutraceutical/products/pocarisweat/"]'), null);
    dom.window.close();
  }
});

test("Pocari story answers the drink question before the factory and uses an uncredited owner photo", () => {
  for (const embedded of [false, true]) {
    const dom = renderedArticle("pocari-fukuroi", "en", embedded);
    const document = dom.window.document;
    const story = document.querySelector(".spot-page-story-lead").closest("section");
    assert.equal(story.querySelector("h2").textContent, "What is Pocari Sweat?");
    assert.match(story.querySelector(".spot-page-story-lead > p").textContent, /^Pocari Sweat is a Japanese sports drink/);
    const figure = story.querySelector("figure");
    assert.equal(figure.dataset.photoOwner, "michikusa");
    assert.equal(figure.querySelector("img").getAttribute("src"), "../../images/drinks/20261004-pocari-michikusa.webp");
    assert.doesNotMatch(figure.textContent, /michikusa|Credit/);
    assert.equal(story.querySelector(".spot-page-story-link a").getAttribute("href"), "../../en/drinks.html#brand-pocari");
    dom.window.close();
  }
});

test("English tea fields link reaches the tea section of the drink guide", () => {
  const dom = renderedArticle("shizuoka-tea-fields", "en");
  assert.equal(dom.window.document.querySelector(".spot-page-story-link a").getAttribute("href"), "../../en/drinks.html#tea");
  dom.window.close();
});


test('remaining editorial rollout preserves optional dates, language-specific updates and collections', () => {
  for (const prefix of ['', 'en/']) {
    for (const id of ['gamagori-greenhouses','pocari-fukuroi','rakusai-egg-tanks','kaguya-no-akari','kinshozan','putiputi-sign','lotte-shiga','hinataoka','fuji-bus-sales','fuji-pipe-sign','kiyosu','tokyo-tower','fuji-paper-mills','edo-castle-fujimi-yagura']) {
      const meta = CONTENT_METADATA[prefix + 'spots/' + id + '.html'];
      assert.equal(meta.article, true);
      assert.equal(meta.published, undefined);
      assert.ok(meta.dateReview && meta.editorialEvidence);
    }
  }
  assert.equal(CONTENT_METADATA['spots/pocari-fukuroi.html'].modified, '2026-11-15');
  assert.equal(CONTENT_METADATA['en/spots/pocari-fukuroi.html'].modified, '2026-11-15');
  assert.equal(contentLastmod(SITE + '/spots/pocari-fukuroi.html', '2026-10-03'), '2026-11-15');
  for (const file of ['en/arenani.html','en/727-collection.html','reflections.html','en/reflections.html','ferris-wheels.html','en/ferris-wheels.html','window-artworks.html','en/window-artworks.html']) {
    assert.equal(CONTENT_METADATA[file].kind, 'collection');
    assert.equal(CONTENT_METADATA[file].article, false);
  }
  assert.equal(CONTENT_METADATA['en/guide.html'].imageRights, 'own');
});


test('station article entry is English-only and preserves the existing Japanese chapter', () => {
  const payload = lang => { const context = {}; context.window = context; vm.runInNewContext(fs.readFileSync(new URL('../data/spot-pages/tokyo-tower.' + lang + '.js', import.meta.url), 'utf8'), context); return context.MADO_SPOT_PAGE_DATA; };
  const en = payload('en').chapters.find(c => c.id === 'tokyo-station');
  const ja = payload('ja').chapters.find(c => c.id === 'tokyo-station');
  assert.equal(en.link.route, 'en/tokyo-kyoto-stations.html#look-up');
  assert.ok(!ja.link);
  assert.equal(en.photos[0].src, ja.photos[0].src);
  assert.ok(!fs.readFileSync(new URL('../en/zukan.html', import.meta.url), 'utf8').includes('tokyo-kyoto-stations.html'));
});
