import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {languages, supported} from './shared/locales.mjs';
import {expandDeliveredSiteChromeHTML} from './shared/site-runtime-validation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://www.michikusa-travel.com/';
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const edition = lang => `${lang === 'ja' ? '' : lang + '/'}udon-soba.html`;
const copyFor = lang => JSON.parse(read(`data/udon-soba/${lang}.json`));
const documentFor = file => new JSDOM(expandDeliveredSiteChromeHTML({appDir: root, html: read(file), relative: file}), {url: site + file});
const pathname = link => new URL(link.href).pathname;
const photos = JSON.parse(read('data/udon-soba-photo-sources.json'));
const photoById = new Map(photos.map(p => [p.id, p]));
const chapterIds = ['basics', 'styles', 'dashi', 'regional', 'chains', 'tips'];
const companionRoutes = ['foods.html', 'drinks.html', 'beer-on-shinkansen.html', 'countryside.html', 'spots/gamagori-greenhouses.html', 'omamori.html', 'donburi.html', 'ramen.html', 'konamono.html', 'anko.html', 'yokai.html'];
const entryRoutes = ['everyday-japan.html', ...companionRoutes];
const price = /(?:[¥￥$€£₩฿]\s*\p{N})|(?:\p{N}[\p{N}.,\s]*\s*(?:円|圓|日元|日圓|엔|เยน))|(?:\p{N}[\p{N}.,\s]*\s*(?:yen|jpy|euros?|dollars?|usd|eur|krw|thb)\b)/iu;

test('udon-soba has ten reviewed language editions and seventeen approved photographs', () => {
  assert.deepEqual([...languages].sort(), ['ja', 'en', 'zh-Hant', 'fr', 'de', 'es', 'zh-Hans', 'ko', 'it', 'th'].sort());
  assert.deepEqual(supported('udon-soba.html'), languages);
  assert.equal(photos.length, 17);
  assert.equal(new Set(photos.map(p => p.id)).size, 17);
  for (const photo of photos) {
    assert.match(photo.permission, /approved/i, photo.filename);
    assert.ok(photo.author?.trim() && photo.license?.trim(), photo.filename);
    if (photo.license !== 'owner') {
      assert.ok(photo.sourceUrl?.startsWith('https://'), photo.filename);
    } else {
      assert.ok(photo.source?.trim(), photo.filename);
    }
    assert.ok(fs.existsSync(path.join(root, photo.filename)), photo.filename);
  }
});

for (const lang of languages) test(`${edition(lang)}: localized travel article, photos, licensing and related stories`, () => {
  const file = edition(lang), dom = documentFor(file), doc = dom.window.document, copy = copyFor(lang);
  try {
    assert.equal(copy.lang, lang);
    assert.equal(doc.documentElement.lang, lang);
    assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, site + file);
    assert.deepEqual([...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => [link.hreflang, link.href]).sort(),
      [...languages.map(code => [code, site + edition(code)]), ['x-default', site + edition('en')]].sort());
    const robots = doc.querySelector('meta[name="robots"]').content.split(',').map(v => v.trim());
    assert.ok(robots.includes(lang === 'ja' ? 'noindex' : 'index'));
    assert.ok(!robots.includes(lang === 'ja' ? 'index' : 'noindex'));
    assert.equal(doc.title, copy.metaTitle);
    assert.equal(doc.querySelector('meta[name="description"]').content, copy.description);
    assert.equal(doc.querySelector('meta[property="og:image"]').content, site + 'images/udon-soba/hero-mori-soba.webp');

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
    const article = doc.querySelector('.spot-page-shell > #udon-soba-content.food-article');
    assert.ok(hero && article && article.querySelector('.food-chapters'));
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.ok(hero.querySelector('h1').textContent.trim());
    assert.equal(doc.querySelector('.skip-link').getAttribute('href'), '#udon-soba-content');
    assert.equal(doc.querySelector('.skip-link').textContent, copy.skipLink);
    assert.deepEqual([...article.querySelectorAll(':scope > section[id]')].map(section => section.id), chapterIds);
    assert.deepEqual([...article.querySelectorAll('.food-chapters a')].map(link => link.getAttribute('href')), chapterIds.map(id => '#' + id));
    for (const link of doc.querySelectorAll('a[href^="#"]')) {
      const id = link.getAttribute('href').slice(1);
      if (id) assert.ok(doc.getElementById(id), `${file}: missing local destination ${id}`);
    }
    assert.equal(article.querySelectorAll('[data-dashi-picker] button[data-region-title]').length, 4, 'Keep four regional dashi tabs in picker');
    assert.equal(article.querySelectorAll('#tips dl dt').length, 6, 'Keep six glossary terms');
    assert.equal(article.querySelectorAll('#tips dl dd').length, 6);
    const tables = [...article.querySelectorAll('.us-table')];
    assert.equal(tables.length, 3, 'Keep three comparison tables (styles, regional, chains)');
    assert.deepEqual(tables.map(t => t.querySelectorAll('tbody tr').length), [8, 6, 6]);
    const editorialText = `${hero.textContent} ${article.textContent}`.normalize('NFKC');
    assert.doesNotMatch(editorialText, price, 'Avoid dated menu prices in the travel article');
    if (lang !== 'ja') assert.equal(doc.querySelectorAll('.copy-chunk').length, 0, 'Japanese line-break chunks must not constrain another language');

    const images = [...hero.querySelectorAll('img'), ...article.querySelectorAll('img')];
    assert.equal(images.length, 18, 'Keep all eighteen photograph placements across the seventeen assets');
    const buttons = [...hero.querySelectorAll('[data-photo-id]'), ...article.querySelectorAll('[data-photo-id]')];
    assert.equal(buttons.length, 18);
    const usedIds = new Set(buttons.map(b => b.dataset.photoId));
    assert.deepEqual([...usedIds].sort(), photos.map(p => p.id).sort(), 'Use all seventeen registered photos');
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
      const credit = caption.querySelector('.don-credit');
      if (photo.license !== 'owner') {
        assert.ok(credit?.textContent.includes(photo.author), `${file}: credit ${photo.author}`);
        assert.ok(credit?.textContent.includes(photo.license), `${file}: license ${photo.license}`);
      }
    }
    assert.match(article.querySelector('.don-sources')?.textContent || '', /michikusa/i, `${file}: credit michikusa in sources`);
    const dialog = doc.querySelector('dialog.don-lightbox');
    assert.ok(dialog?.querySelector('img') && doc.getElementById(dialog.getAttribute('aria-labelledby')));
    assert.equal(dialog.querySelector('.don-close').getAttribute('aria-label'), copy.closePhoto);

    const related = doc.querySelector('main > .everyday-related');
    assert.ok(related?.querySelector('h2')?.textContent.trim());
    const targetLang = lang === 'ja' ? 'en' : lang;
    assert.equal(pathname(related.querySelector('.everyday-all-stories')), `/${targetLang}/everyday-japan.html`);
    const cards = [...related.querySelectorAll('.everyday-story-card')];
    const destinations = cards.map(pathname);
    assert.equal(cards.length, companionRoutes.length, 'Offer all ten companion articles');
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

test('nine languages each offer one udon-soba entry with photo credit from the hub and all ten companion articles', () => {
  for (const lang of languages.filter(code => code !== 'ja')) {
    const copy = copyFor(lang);
    for (const route of entryRoutes) {
      const file = `${lang}/${route}`, dom = documentFor(file), doc = dom.window.document;
      try {
        const cards = [...doc.querySelectorAll('a[href]')].filter(link => pathname(link) === '/' + edition(lang));
        assert.equal(cards.length, 1, `${file}: provide exactly one localized udon-soba entry`);
        const card = cards[0];
        assert.equal(card.querySelector('strong')?.textContent, copy.entry.title, `${file}: reviewed translated title`);
        assert.ok(card.textContent.includes(copy.entry.note), `${file}: reviewed translated introduction`);
        const image = card.querySelector('img');
        assert.equal(image && new URL(image.src).pathname, '/images/udon-soba/hero-mori-soba.webp');
        if (route === 'everyday-japan.html') assert.ok(card.closest('#taste'), `${file}: place udon-soba among food stories`);
        else assert.ok(card.closest('.everyday-related-grid'), `${file}: use common related-story grid`);
        assert.ok(doc.body.innerHTML.includes('Mori-soba_001.jpg') && doc.body.textContent.includes('Ocdp'), `${file}: keep CC0 photo credit for udon-soba card`);
        const related = [...doc.querySelectorAll('.everyday-story-card')].map(pathname);
        assert.equal(new Set(related).size, related.length, `${file}: no duplicate related destination`);
        assert.ok(!related.includes('/' + file), `${file}: no self-recommendation`);
        assert.ok(!related.includes('/udon-soba.html'), `${file}: Japanese is reached via language menu`);
      } finally {
        dom.window.close();
      }
    }
  }
});

test('Japanese udon-soba is reached via site news and language menu, not Japanese article cards', () => {
  for (const file of ['index.html', 'zukan.html', 'castles.html', 'foods.html', 'countryside.html', 'spots/gamagori-greenhouses.html', 'omamori.html', 'donburi.html', 'ramen.html', 'konamono.html', 'anko.html', 'yokai.html']) {
    const dom = documentFor(file), doc = dom.window.document;
    try {
      const jaLinks = [...doc.querySelectorAll('a[href]')].filter(link => pathname(link) === '/udon-soba.html');
      const allowed = file === 'index.html' ? '.lang-switch,.article-lang-menu,.guide-lang-menu,#content-news' : '.lang-switch,.article-lang-menu,.guide-lang-menu';
      for (const link of jaLinks) assert.ok(link.closest(allowed), `${file}: Japanese udon-soba is reached only by language selection or home news`);
    } finally {
      dom.window.close();
    }
  }
});

test('Web distribution includes all ten editions and photos; sitemap lists only the nine visitor languages', () => {
  const manifest = JSON.parse(read('content-manifest.json'));
  const required = [...languages.map(edition), 'udon-soba.css', 'udon-soba.js', 'donburi.js', 'article-locales.js', 'locales.js', 'data/udon-soba-photo-sources.json', ...photos.map(p => p.filename)];
  for (const asset of required) {
    const entries = manifest.files.filter(entry => entry.path === asset);
    assert.equal(entries.length, 1, `${asset}: distribute exactly once`);
    assert.equal(entries[0].url, site + asset);
    assert.ok(entries[0].bytes > 0 && fs.existsSync(path.join(root, asset)), asset);
  }
  const sitemap = new JSDOM(read('sitemap.xml'), {contentType: 'text/xml'});
  try {
    const locations = [...sitemap.window.document.querySelectorAll('loc')].map(loc => loc.textContent);
    const udonSobaLocations = locations.filter(location => new URL(location).pathname.endsWith('/udon-soba.html'));
    assert.deepEqual(udonSobaLocations.sort(), languages.filter(lang => lang !== 'ja').map(lang => site + edition(lang)).sort());
    assert.ok(!locations.includes(site + edition('ja')));
  } finally {
    sitemap.window.close();
  }
});
