import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { languages } from './shared/locales.mjs';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
for (const lang of languages) {
  test(lang + ': yakiniku article, related links and visitor news', () => {
    const prefix = lang === 'ja' ? '' : lang + '/';
    const dom = new JSDOM(read(prefix + 'yakiniku.html'));
    const doc = dom.window.document;
    assert.equal(doc.documentElement.lang, lang);
    assert.equal(doc.querySelectorAll('article section').length, 6);
    assert.equal(doc.querySelectorAll('.cuts > div').length, 9);
    assert.equal(doc.querySelectorAll('article .say').length, 7);
    for (const a of doc.querySelectorAll('article a[href^="#"]')) assert.ok(doc.querySelector(a.hash));
    for (const other of ['yakitori', 'oden', 'tonkatsu']) {
      assert.equal(read(prefix + other + '.html').split('data-cta-id="yakiniku"').length, 2);
    }
    if (prefix) assert.equal(read(prefix + 'everyday-japan.html').split('data-article="yakiniku"').length, 2);
    const news = JSON.parse(read('data/discovery/' + lang + '.json')).news;
    assert.equal(news.filter(n => n.id === 'yakiniku-guide').length, prefix ? 1 : 0);
    dom.window.close();
  });
}
