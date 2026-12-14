import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {languages, supported} from './shared/locales.mjs';
import {CONTENT_METADATA, metadataProblems} from './shared/content-metadata.mjs';
import {expandDeliveredSiteChromeHTML} from './shared/site-runtime-validation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://www.michikusa-travel.com/';
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const edition = lang => `${lang === 'ja' ? '' : lang + '/'}kanto-kansai.html`;
const copyFor = lang => JSON.parse(read(`data/kanto-kansai/${lang}.json`));
const documentFor = file => new JSDOM(expandDeliveredSiteChromeHTML({appDir: root, html: read(file), relative: file}), {url: site + file});
const pathname = link => new URL(link.href).pathname;
const photos = JSON.parse(read('data/kanto-kansai-photo-sources.json'));
const photoById = new Map(photos.map(p => [p.id, p]));
const chapterIds = ['route', 'transit', 'dishes', 'everyday', 'words', 'checklist'];
const companionRoutes = ['foods.html', 'drinks.html', 'beer-on-shinkansen.html', 'countryside.html', 'spots/gamagori-greenhouses.html', 'omamori.html', 'donburi.html', 'ramen.html', 'konamono.html', 'anko.html', 'yokai.html', 'udon-soba.html'];
const entryRoutes = ['everyday-japan.html', ...companionRoutes];
const price = /(?:[¥￥$€£₩฿]\s*\p{N})|(?:\p{N}[\p{N}.,\s]*\s*(?:円|圓|日元|日圓|엔|เยน))|(?:\p{N}[\p{N}.,\s]*\s*(?:yen|jpy|euros?|dollars?|usd|eur|krw|thb)\b)/iu;

test('kanto-kansai has ten reviewed language editions and eighteen licensed photographs', () => {
  assert.deepEqual([...languages].sort(), ['ja', 'en', 'zh-Hant', 'fr', 'de', 'es', 'zh-Hans', 'ko', 'it', 'th'].sort());
  assert.deepEqual(supported('kanto-kansai.html'), languages);
  assert.equal(photos.length, 18);
  assert.equal(new Set(photos.map(p => p.id)).size, 18);
  for (const photo of photos) {
    assert.match(photo.permission, /approved/i, photo.filename);
    assert.ok(fs.existsSync(path.join(root, photo.filename)), photo.filename);
    if (photo.license !== 'self-owned') {
      assert.ok(photo.author?.trim() && photo.license?.trim() && photo.sourceUrl?.startsWith('https://'), photo.filename);
    }
  }
});

for (const lang of languages) test(`${edition(lang)}: localized east-west border guide, photos, timeline, filter and related stories`, () => {
  const file = edition(lang), dom = documentFor(file), doc = dom.window.document, copy = copyFor(lang);
  try {
    assert.equal(copy.lang, lang);
    assert.equal(doc.documentElement.lang, lang);
    assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, site + file);
    assert.deepEqual([...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => [link.hreflang, link.href]).sort(),
      [...languages.map(code => [code, site + edition(code)]), ['x-default', site + edition('en')]].sort());
    const robots = doc.querySelector('meta[name="robots"]').content.split(',').map(v => v.trim());
    assert.ok(robots.includes('index'));
    assert.ok(!robots.includes('noindex'));
    assert.equal(doc.title, copy.metaTitle);
    assert.equal(doc.querySelector('meta[name="description"]').content, copy.description);
    assert.equal(doc.querySelector('meta[property="og:image"]').content, site + 'images/kanto-kansai/hero-fujikawa.webp');
    assert.equal(CONTENT_METADATA[file].published, undefined, 'Unpublished article must not claim a publication date');

    const menu = doc.querySelector('.topbar .lang-switch');
    assert.ok(menu, 'Use the current common language menu');
    const selections = [...menu.querySelectorAll('a[lang]')];
    assert.equal(selections.length, languages.length);
    for (const code of languages) {
      const links = selections.filter(link => link.lang === code);
      assert.equal(links.length, 1, `${file}: offer language ${code} once`);
      assert.equal(pathname(links[0]), '/' + edition(code));
      assert.equal(new URL(links[0].href).searchParams.get('lang'), code);
    }
    assert.deepEqual([...menu.querySelectorAll('[aria-current="page"]')].map(link => link.lang), [lang]);

    assert.ok(doc.querySelector('.topbar') && doc.querySelector('footer'));
    const hero = doc.querySelector('main > .food-hero');
    const article = doc.querySelector('.spot-page-shell > #kanto-kansai-content.food-article');
    assert.ok(hero && article && article.querySelector('.food-chapters'));
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.ok(hero.querySelector('h1').textContent.trim());
    assert.equal(doc.querySelector('.skip-link').getAttribute('href'), '#kanto-kansai-content');
    assert.equal(doc.querySelector('.skip-link').textContent, copy.skipLink);
    assert.deepEqual([...article.querySelectorAll(':scope > section[id]')].map(section => section.id), chapterIds);
    assert.deepEqual([...article.querySelectorAll('.food-chapters a')].map(link => link.getAttribute('href')), chapterIds.map(id => '#' + id));
    for (const link of doc.querySelectorAll('a[href^="#"]')) {
      const id = link.getAttribute('href').slice(1);
      if (id) assert.ok(doc.getElementById(id), `${file}: missing local destination ${id}`);
    }

    assert.equal(article.querySelectorAll('[data-route-timeline] .kk-stop-btn').length, 7, 'Keep seven Tokaido Shinkansen border stops');
    assert.equal(article.querySelectorAll('[data-route-timeline] .kk-stop-btn[aria-pressed="true"]').length, 1);
    assert.equal(article.querySelectorAll('.kk-gradient-item').length, 4, 'Keep four escalator gradient steps');
    assert.equal(article.querySelectorAll('[data-compare-rows] tr[data-cat]').length, 14, 'Keep fourteen rows in east-west comparison table');
    assert.equal(article.querySelectorAll('.kk-check-card').length, 4, 'Keep four checklist cards');
    const editorialText = `${hero.textContent} ${article.textContent}`.normalize('NFKC');
    assert.doesNotMatch(editorialText, price, 'Avoid dated currency prices in the travel article');
    if (lang !== 'ja') assert.equal(doc.querySelectorAll('.copy-chunk').length, 0, 'Japanese line-break chunks must not constrain another language');

    const images = [...hero.querySelectorAll('img'), ...article.querySelectorAll('img')];
    assert.equal(images.length, 19, 'Keep all nineteen photograph placements across the eighteen assets');
    const buttons = [...hero.querySelectorAll('[data-photo-id]'), ...article.querySelectorAll('[data-photo-id]')];
    assert.equal(buttons.length, 19);
    const usedIds = new Set(buttons.map(b => b.dataset.photoId));
    assert.deepEqual([...usedIds].sort(), photos.map(p => p.id).sort(), 'Use all eighteen registered photos');
    for (const img of images) {
      const button = img.closest('button[data-photo][data-photo-id]');
      assert.ok(button?.getAttribute('aria-label')?.trim());
      const photo = photoById.get(button.dataset.photoId);
      assert.ok(photo, `Unknown photo id: ${button.dataset.photoId}`);
      assert.equal(new URL(img.src).pathname.slice(1), photo.filename);
      assert.equal(new URL(button.dataset.photo, site + file).href, img.src);
      assert.ok(img.alt.trim());
      assert.equal(Number(img.getAttribute('width')), photo.width);
      assert.equal(Number(img.getAttribute('height')), photo.height);
      const caption = img.closest('figure')?.querySelector('figcaption');
      assert.ok(caption?.textContent.trim());
      if (photo.license !== 'self-owned') {
        const credit = caption.querySelector('.don-credit');
        assert.ok(credit?.textContent.includes(photo.author), `${file}: credit ${photo.author}`);
        assert.ok(credit?.textContent.includes(photo.license), `${file}: license ${photo.license}`);
      }
    }
    const dialog = doc.querySelector('dialog.don-lightbox');
    assert.ok(dialog?.querySelector('img') && doc.getElementById(dialog.getAttribute('aria-labelledby')));
    assert.equal(dialog.querySelector('.don-close').getAttribute('aria-label'), copy.closePhoto);

    const related = doc.querySelector('main > .everyday-related');
    assert.ok(related?.querySelector('h2')?.textContent.trim());
    const targetLang = lang === 'ja' ? 'en' : lang;
    assert.equal(pathname(related.querySelector('.everyday-all-stories')), `/${targetLang}/everyday-japan.html`);
    const cards = [...related.querySelectorAll('.everyday-story-card')];
    const destinations = cards.map(pathname);
    assert.equal(cards.length, companionRoutes.length, 'Offer all twelve companion articles');
    assert.equal(new Set(destinations).size, companionRoutes.length, 'No repeated related recommendation');
    assert.deepEqual([...destinations].sort(), companionRoutes.map(route => `/${targetLang}/${route}`).sort());
    for (const card of cards) {
      assert.notEqual(pathname(card), '/' + file);
      assert.ok(card.querySelector('strong')?.textContent.trim());
      const image = card.querySelector('img');
      assert.ok(image && fs.existsSync(path.join(root, new URL(image.src).pathname.slice(1))));
      assert.equal(card.closest('[lang]')?.lang, targetLang);
    }
  } finally {
    dom.window.close();
  }
});

test('nine languages each offer one kanto-kansai entry from the hub and all eleven companion articles', () => {
  for (const lang of languages.filter(code => code !== 'ja')) {
    const copy = copyFor(lang);
    for (const route of entryRoutes) {
      const file = `${lang}/${route}`, dom = documentFor(file), doc = dom.window.document;
      try {
        const cards = [...doc.querySelectorAll('a[href]')].filter(link => pathname(link) === '/' + edition(lang));
        assert.equal(cards.length, 1, `${file}: provide exactly one localized kanto-kansai entry`);
        const card = cards[0];
        assert.equal(card.querySelector('strong')?.textContent, copy.entry.title, `${file}: reviewed translated title`);
        assert.ok(card.textContent.includes(copy.entry.note), `${file}: reviewed translated introduction`);
        const image = card.querySelector('img');
        assert.equal(image && new URL(image.src).pathname, '/images/kanto-kansai/hero-fujikawa.webp');
        if (route === 'everyday-japan.html') assert.ok(card.closest('#countryside'), `${file}: place kanto-kansai in the between-cities section`);
        else assert.ok(card.closest('.everyday-related-grid'), `${file}: use common related-story grid`);
        const related = [...doc.querySelectorAll('.everyday-story-card')].map(pathname);
        assert.equal(new Set(related).size, related.length, `${file}: no duplicate related destination`);
        assert.ok(!related.includes('/' + file), `${file}: no self-recommendation`);
        assert.ok(!related.includes('/kanto-kansai.html'), `${file}: Japanese is reached via language menu`);
      } finally {
        dom.window.close();
      }
    }
  }
  assert.deepEqual(metadataProblems(), []);
});

test('Japanese kanto-kansai is reached via site news and language menu, not Japanese article cards', () => {
  for (const file of ['foods.html', 'countryside.html', 'spots/gamagori-greenhouses.html', 'omamori.html', 'donburi.html', 'ramen.html', 'konamono.html', 'anko.html', 'yokai.html', 'udon-soba.html']) {
    const dom = documentFor(file), doc = dom.window.document;
    try {
      const jaLinks = [...doc.querySelectorAll('a[href]')].filter(link => pathname(link) === '/kanto-kansai.html');
      assert.equal(jaLinks.length, 0, `${file}: do not promote Japanese kanto-kansai in article cards`);
    } finally {
      dom.window.close();
    }
  }
});
