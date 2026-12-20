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
const edition = lang => `${lang === 'ja' ? '' : lang + '/'}oden.html`;
const copyFor = lang => JSON.parse(read(`data/oden/${lang}.json`));
const documentFor = file => new JSDOM(expandDeliveredSiteChromeHTML({appDir: root, html: read(file), relative: file}), {url: site + file});
const pathname = link => new URL(link.href).pathname;
const photoSources = JSON.parse(read('data/oden-photo-sources.json'));
const chapterIds = ['what', 'pick', 'guide', 'regional', 'places', 'notes'];

test('oden has ten language editions and seven verified webp assets', () => {
  assert.deepEqual([...languages].sort(), ['ja', 'en', 'zh-Hant', 'fr', 'de', 'es', 'zh-Hans', 'ko', 'it', 'th'].sort());
  assert.deepEqual(supported('oden.html'), languages);
  assert.equal(photoSources.photos.length, 7);
  for (const photo of photoSources.photos) {
    assert.ok(fs.existsSync(path.join(root, photo.file)), photo.file);
  }
});

for (const lang of languages) {
  test(`${edition(lang)}: localized oden article, interactive data, dietary notes and links`, () => {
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
      assert.equal(doc.querySelector('meta[property="og:image"]').content, site + 'images/oden/hero-oden.webp');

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
      const article = doc.querySelector('.spot-page-shell > #oden-content.food-article');
      assert.ok(hero && article && article.querySelector('.food-chapters'));
      assert.equal(doc.querySelectorAll('h1').length, 1);
      assert.equal(doc.querySelector('.skip-link').getAttribute('href'), '#oden-content');
      assert.deepEqual([...article.querySelectorAll(':scope > section[id]')].map(section => section.id), chapterIds);
      assert.deepEqual([...article.querySelectorAll('.food-chapters a')].map(link => link.getAttribute('href')), chapterIds.map(id => '#' + id));

      assert.equal(article.querySelectorAll('.choices button').length, 5, 'Keep five mood preset buttons');
      assert.equal(article.querySelectorAll('.filters button').length, 4, 'Keep four ingredient filter buttons');
      assert.equal(article.querySelectorAll('.region-card').length, 4, 'Keep four regional oden cards with images');
      assert.equal(article.querySelectorAll('.diet-card').length, 4, 'Keep four religious/dietary note cards');

      const dataEl = article.querySelector('#oden-data');
      assert.ok(dataEl, 'Embed localized interactive data');
      const embedded = JSON.parse(dataEl.textContent);
      assert.equal(embedded.items.length, 9);
      assert.equal(embedded.presets.length, 5);

      const udonLinks = [...article.querySelectorAll('a[href]')].filter(a => pathname(a) === `/${lang === 'ja' ? '' : lang + '/'}udon-soba.html`);
      assert.ok(udonLinks.length >= 1, `${file}: link to same-language udon-soba guide`);
    } finally {
      dom.window.close();
    }
  });
}
