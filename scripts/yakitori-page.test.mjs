import {expandDeliveredSiteChromeHTML} from './shared/site-runtime-validation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {languages,supported} from './shared/locales.mjs';

const origin = 'https://www.michikusa-travel.com/';
const read = file => fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
const route = lang => (lang==='ja'?'':lang+'/')+'yakitori.html';
const sitemap = read('sitemap.xml');
test('Yakitori is a registered ten-edition article',()=>{
  assert.deepEqual(supported('yakitori.html'),languages);
  for (const photo of JSON.parse(read('data/yakitori-photo-sources.json')).photos) {
    assert.ok(fs.existsSync(new URL('../'+photo.file,import.meta.url)));
  }
});
for(const lang of languages) test(route(lang)+' entry, photos, menu aliases and ordering',()=>{
  const file=route(lang), url=origin+file, ja=lang==='ja';
  const copy=JSON.parse(read('data/yakitori/'+lang+'.json'));
  const dom=new JSDOM(expandDeliveredSiteChromeHTML({appDir:process.cwd(),html:read(file),relative:file}),{url,runScripts:'outside-only'});
  const doc=dom.window.document;
  try {
    assert.equal(doc.documentElement.lang,lang);
    assert.equal(doc.title,copy.metaTitle);
    assert.equal(doc.querySelector('[rel=canonical]').href,url);
    assert.ok(!doc.querySelector('[name=robots]').content.includes('noindex'));
    assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
    for(const code of languages){
      assert.equal(doc.querySelector('[hreflang="'+code+'"]').href,origin+route(code));
      assert.equal(doc.querySelector('.lang-switch a[lang="'+code+'"]').href,origin+route(code)+'?lang='+code);
    }
    assert.equal(doc.querySelectorAll('h1').length,1);
    assert.equal(doc.querySelectorAll('#catalog .dish').length,9);
    assert.equal(doc.querySelectorAll('.menu-names').length,4);
    assert.equal(doc.querySelectorAll('button[data-photo]').length,3);
    assert.ok(!doc.querySelector('article').textContent.includes('[['));
    dom.window.eval(read('yakitori.js'));
    const orders=new Set();
    for(const button of doc.querySelectorAll('.choices button')){
      button.click();
      assert.equal(button.getAttribute('aria-pressed'),'true');
      assert.equal(doc.querySelectorAll('#result b').length,3);
      const order=doc.querySelector('#phrase').textContent;
      assert.ok(order.endsWith('を一本ずつお願いします。'));
      orders.add(order);
    }
    assert.equal(orders.size,5);
    const news=JSON.parse(read('data/discovery/'+lang+'.json')).news.filter(n=>n.id==='yakitori-guide');
    assert.equal(news.length,ja?0:1);
    if(!ja){
      assert.equal(news[0].path,'/'+file);
      assert.equal(read(lang+'/everyday-japan.html').split('data-article="yakitori"').length,2);
    }
    for(const id of ['oden','tonkatsu']){
      const other=(ja?'':lang+'/')+id+'.html';
      assert.equal(read(other).split('data-cta-id="yakitori"').length,ja?1:2);
      if(!ja) assert.equal(doc.querySelector('[data-cta-id="'+id+'"]').href,origin+other);
    }
  } finally {dom.window.close()}
});
