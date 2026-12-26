import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { languages } from './shared/locales.mjs';
const slug = 'tenugui-furoshiki';
for (const lang of languages) test(slug + ' ' + lang, () => {
  const prefix = lang === 'ja' ? '' : lang + '/';
  const route = prefix + slug + '.html';
  const dom = new JSDOM(fs.readFileSync(route, 'utf8'), {runScripts:'outside-only'});
  const doc = dom.window.document;
  assert.match(doc.querySelector('[name=robots]').content, /^index,follow/);
  assert.equal(doc.querySelector('[rel=canonical]').href, 'https://www.michikusa-travel.com/' + route);
  assert.equal(doc.querySelectorAll('link[hreflang]').length, languages.length + 1);
  assert.equal(doc.querySelectorAll('.fold').length, 3);
  assert.equal(doc.querySelectorAll('article section').length, 7);
  dom.window.eval(fs.readFileSync(slug + '.js','utf8'));
  for (const button of doc.querySelectorAll('.options button')) {
    button.click();
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    const src = doc.querySelector('.sample img').getAttribute('src');
    assert.ok(fs.existsSync(prefix + src), src);
  }
  if (prefix) assert.ok(fs.readFileSync(prefix + 'everyday-japan.html','utf8').includes('href="' + slug + '.html"'));
  dom.window.close();
});
