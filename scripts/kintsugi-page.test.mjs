import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { languages } from './shared/locales.mjs';

const slug = 'kintsugi';

for (const lang of languages) {
  test(`${slug} ${lang}`, () => {
    const prefix = lang === 'ja' ? '' : `${lang}/`;
    const route = `${prefix}${slug}.html`;
    const dom = new JSDOM(fs.readFileSync(route, 'utf8'), {runScripts: 'outside-only'});
    const doc = dom.window.document;
    assert.match(doc.querySelector('[name=robots]').content, /^index,follow/);
    assert.equal(doc.querySelector('[rel=canonical]').href, `https://www.michikusa-travel.com/${route}`);
    assert.equal(doc.querySelectorAll('link[hreflang]').length, languages.length + 1);
    assert.equal(doc.querySelectorAll('article > section').length, 7);
    assert.equal(doc.querySelectorAll('[data-kintsugi-choice]').length, 4);
    assert.equal(doc.querySelectorAll('.om-photo-button[data-photo]').length, 6);
    for (const img of doc.querySelectorAll('article img')) {
      const src = img.getAttribute('src');
      assert.ok(fs.existsSync(prefix + src), src);
    }
    dom.window.eval(fs.readFileSync(`${slug}.js`, 'utf8'));
    for (const button of doc.querySelectorAll('[data-kintsugi-choice]')) {
      button.click();
      assert.equal(button.getAttribute('aria-pressed'), 'true');
      assert.equal(doc.querySelector('#kintsugi-picker-result h3').textContent, button.dataset.title);
      assert.equal(doc.querySelector('[data-picker-duration]').textContent, button.dataset.duration);
      assert.equal(doc.querySelector('[data-picker-caution]').textContent, button.dataset.caution);
    }
    if (prefix) {
      assert.ok(fs.readFileSync(`${prefix}everyday-japan.html`, 'utf8').includes(`href="${slug}.html"`));
    }
    dom.window.close();
  });
}
