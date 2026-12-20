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
const edition = lang => `${lang === 'ja' ? '' : lang + '/'}tonkatsu.html`;
const copyFor = lang => JSON.parse(read(`data/tonkatsu/${lang}.json`));
const documentFor = file => new JSDOM(expandDeliveredSiteChromeHTML({appDir: root, html: read(file), relative: file}), {url: site + file});
const pathname = link => new URL(link.href).pathname;
const photos = JSON.parse(read('data/tonkatsu-photo-sources.json'));
const photoById = new Map(photos.map(p => [p.id, p]));
const chapterIds = ['basics', 'styles', 'regional', 'brothers', 'shops'];
const companionRoutes = ['foods.html', 'drinks.html', 'beer-on-shinkansen.html', 'countryside.html', 'spots/gamagori-greenhouses.html', 'omamori.html', 'donburi.html', 'ramen.html', 'konamono.html', 'anko.html', 'yokai.html', 'udon-soba.html', 'oden.html'];
const entryRoutes = ['everyday-japan.html', ...companionRoutes];
const price = /(?:[¥￥$€£₩฿]\s*\p{N})|(?:\p{N}[\p{N}.,\s]*\s*(?:円|圓|日元|日圓|엔|เยน))|(?:\p{N}[\p{N}.,\s]*\s*(?:yen|jpy|euros?|dollars?|usd|eur|krw|thb)\b)/iu;

test('tonkatsu has ten reviewed language editions and twelve approved photographs', () => {
  assert.deepEqual([...languages].sort(), ['ja', 'en', 'zh-Hant', 'fr', 'de', 'es', 'zh-Hans', 'ko', 'it', 'th'].sort());
  assert.deepEqual(supported('tonkatsu.html'), languages);
  assert.equal(photos.length, 12);
  assert.equal(new Set(photos.map(p => p.id)).size, 12);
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

for (const lang of languages) {
  test(`${edition(lang)}: localized travel article, photos, licensing and related stories`, () => {
    const file = edition(lang);
    const dom = documentFor(file);
    const doc = dom.window.document;
    const copy = copyFor(lang);
    try {
      assert.equal(copy.lang, lang);
      assert.equal(doc.documentElement.lang, lang);
      assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
      assert.equal(doc.querySelector('link[rel="canonical"]').href, site + file);
      assert.deepEqual(
        [...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => [link.hreflang, link.href]).sort(),
        [...languages.map(code => [code, site + edition(code)]), ['x-default', site + edition('en')]].sort()
      );
      const robots = doc.querySelector('meta[name="robots"]').content.split(',').map(v => v.trim());
      assert.ok(robots.includes('index'));
      assert.ok(!robots.includes('noindex'));
      assert.equal(doc.title, copy.metaTitle);
      assert.equal(doc.querySelector('meta[name="description"]').content, copy.description);
      assert.equal(doc.querySelector('meta[property="og:image"]').content, site + 'images/tonkatsu/hero-tonkatsu.webp');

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

      const hero = doc.querySelector('main > .food-hero');
      const article = doc.querySelector('.spot-page-shell > #tonkatsu-content.food-article');
      assert.ok(hero && article && article.querySelector('.food-chapters'));
      assert.equal(doc.querySelectorAll('h1').length, 1);
      assert.equal(doc.querySelector('.skip-link').getAttribute('href'), '#tonkatsu-content');
      assert.deepEqual([...article.querySelectorAll(':scope > section[id]')].map(section => section.id), chapterIds);
      assert.deepEqual([...article.querySelectorAll('.food-chapters a')].map(link => link.getAttribute('href')), chapterIds.map(id => '#' + id));
      assert.equal(article.querySelectorAll('[data-katsu-picker] button[data-region-title]').length, 5, 'Keep five regional katsu tabs in picker');
      assert.equal(article.querySelectorAll('#brothers .tk-cards > section').length, 4, 'Keep four Beyond Pork cards');

      const donburiLinks = [...article.querySelectorAll('a[href]')].filter(a => pathname(a) === `/${lang === 'ja' ? '' : lang + '/'}donburi.html`);
      assert.ok(donburiLinks.length >= 1, `${file}: link to same-language donburi guide`);

      const editorialText = `${hero.textContent} ${article.textContent}`.normalize('NFKC');
      assert.doesNotMatch(editorialText, price, 'Avoid dated menu prices in the travel article');

      const photoButtons = [...doc.querySelectorAll('button.don-photo[data-photo-id]')];
      assert.equal(photoButtons.length, 12);
      for (const btn of photoButtons) {
        const id = btn.dataset.photoId;
        const meta = photoById.get(id);
        assert.ok(meta, `${file}: unknown photo id ${id}`);
        const img = btn.querySelector('img');
        assert.equal(new URL(img.src).pathname, '/' + meta.filename);
        const cap = btn.closest('figure').querySelector('figcaption');
        if (meta.license !== 'owner') {
          assert.ok(cap.querySelector('.don-credit'), `${file}: credit missing for ${id}`);
        } else if (id === 'kushikatsu') {
          assert.equal(cap.querySelector('.don-credit'), null, `${file}: kushikatsu must not display credit`);
        }
      }
    } finally {
      dom.window.close();
    }
  });
}

test('nine languages each offer one tonkatsu entry from Everyday Japan and companion articles', () => {
  for (const lang of languages.filter(code => code !== 'ja')) {
    for (const route of entryRoutes) {
      const file = `${lang}/${route}`;
      const dom = documentFor(file);
      const doc = dom.window.document;
      try {
        const cards = [...doc.querySelectorAll('a[href]')].filter(link => pathname(link) === `/${lang}/tonkatsu.html` && !link.closest('.lang-switch, .tk-crosslink, #everyday'));
        assert.equal(cards.length, 1, `${file}: provide exactly one localized tonkatsu entry`);
        const card = cards[0];
        const image = card.querySelector('img');
        assert.equal(image && new URL(image.src).pathname, '/images/tonkatsu/hero-tonkatsu.webp');
        if (route === 'everyday-japan.html') assert.ok(card.closest('#taste'), `${file}: place tonkatsu card in #taste`);
      } finally {
        dom.window.close();
      }
    }
  }
});

test('donburi katsudon section links to same-language tonkatsu guide across all ten languages', () => {
  for (const lang of languages) {
    const file = `${lang === 'ja' ? '' : lang + '/'}donburi.html`;
    const dom = documentFor(file);
    const doc = dom.window.document;
    try {
      const everyday = doc.querySelector('#everyday');
      assert.ok(everyday, `${file}: #everyday section exists`);
      const links = [...everyday.querySelectorAll('a[href]')].filter(a => pathname(a) === '/' + edition(lang));
      assert.equal(links.length, 1, `${file}: katsudon section should link once to same-language tonkatsu guide`);
    } finally {
      dom.window.close();
    }
  }
});

test('content manifest and sitemap include all ten tonkatsu editions and assets', () => {
  const manifest = JSON.parse(read('content-manifest.json'));
  const files = new Set(manifest.files.map(entry => entry.path));
  const required = [...languages.map(edition), 'tonkatsu.css', 'tonkatsu.js', ...photos.map(p => p.filename)];
  for (const item of required) assert.ok(files.has(item), `content-manifest missing ${item}`);

  const sitemap = read('sitemap.xml');
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const tonkatsuLocations = locations.filter(loc => new URL(loc).pathname.endsWith('/tonkatsu.html'));
  assert.deepEqual(tonkatsuLocations.sort(), languages.map(lang => site + edition(lang)).sort());
});
