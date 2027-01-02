import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { languages } from './shared/locales.mjs';

const slug = 'jomon-yayoi';
const ids = ['omori', 'kikuna', 'toro', 'shijimizuka', 'asahi', 'oiwayama', 'ama', 'miyahara'];

for (const lang of languages) {
  test(`${slug} ${lang}`, () => {
    const prefix = lang === 'ja' ? '' : `${lang}/`;
    const route = `${prefix}${slug}.html`;
    const dom = new JSDOM(fs.readFileSync(route, 'utf8'), {runScripts: 'outside-only'});
    const doc = dom.window.document;
    assert.equal(doc.documentElement.lang, lang);
    assert.match(doc.querySelector('[name=robots]').content, /^index,follow/);
    assert.equal(doc.querySelector('[rel=canonical]').href, `https://www.michikusa-travel.com/${route}`);
    assert.equal(doc.querySelectorAll('link[hreflang]').length, languages.length + 1);
    assert.deepEqual([...doc.querySelectorAll('article section[id].food-section, main section[id].food-section')]
      .map(section => section.id).filter((id, index, all) => ids.includes(id) && all.indexOf(id) === index), ids);
    for (const id of ids) assert.equal(doc.querySelectorAll(`#${id} button[data-photo]`).length >= 2, true, `${id} pairs a find with a view`);
    if (lang !== 'ja') {
      assert.equal(doc.querySelectorAll('main .copy-chunk').length, 0);
      if (!lang.startsWith('zh')) assert.doesNotMatch(doc.querySelector('#overview').textContent, /[\u3040-\u30ff]/);
    }
    const base = prefix ? 'https://site.invalid/' + prefix : 'https://site.invalid/';
    const local = src => decodeURIComponent(new URL(src, doc.querySelector('base') ? new URL(doc.querySelector('base').getAttribute('href'), base) : base).pathname.slice(1));
    for (const img of doc.querySelectorAll('main img[src]')) {
      assert.ok(fs.existsSync(local(img.getAttribute('src'))), img.getAttribute('src'));
    }
    dom.window.eval(fs.readFileSync(`${slug}.js`, 'utf8'));
    doc.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
    const stops = [...doc.querySelectorAll('[data-route-stop]')];
    for (const id of ids) {
      const stop = stops.find(item => item.dataset.id === id);
      stop.click();
      assert.equal(stop.getAttribute('aria-pressed'), 'true');
      assert.equal(stops.filter(item => item.getAttribute('aria-pressed') === 'true').length, 1);
      const jump = doc.querySelector('.uk-route-jump').getAttribute('href');
      assert.ok(jump.endsWith('#' + id) && doc.getElementById(id), jump);
      for (const photo of doc.querySelectorAll('#route-detail [data-route-photo]')) {
        assert.ok(photo.alt);
        assert.ok(fs.existsSync(local(photo.getAttribute('src'))), photo.getAttribute('src'));
      }
    }
    dom.window.close();
  });
}
