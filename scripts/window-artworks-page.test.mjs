import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {JSDOM} from 'jsdom';

const root=fileURLToPath(new URL('../',import.meta.url));
const origin='https://www.michikusa-travel.com/';
const catalog=JSON.parse(fs.readFileSync(path.join(root,'data/window-artworks.json'),'utf8'));
function page(lang,url,capacitor){
  const relative=(lang==='en'?'en/':'')+'window-artworks.html';
  const dom=new JSDOM(fs.readFileSync(path.join(root,relative),'utf8'),{url,runScripts:'outside-only'});
  if(capacitor)dom.window.Capacitor=capacitor;
  for(const card of dom.window.document.querySelectorAll('[data-artwork]')){
    const script=card.nextElementSibling;
    if(script?.tagName!=='SCRIPT')continue;
    Object.defineProperty(dom.window.document,'currentScript',{configurable:true,value:script});
    dom.window.eval(script.textContent);
    delete dom.window.document.currentScript;
  }
  return dom;
}

for(const lang of ['ja','en'])test(`${lang}: artwork thumbnails and original calls to action survive Web and local previews`,()=>{
  const relative=(lang==='en'?'en/':'')+'window-artworks.html';
  for(const url of [new URL(relative,origin).href,new URL(relative,'http://localhost:4173/').href,new URL(relative,'http://127.0.0.1:4173/').href,pathToFileURL(path.join(root,relative)).href]){
    const dom=page(lang,url,{isNativePlatform:()=>false,getPlatform:()=>'web'});
    try{
      const order=[...dom.window.document.querySelectorAll('[data-artwork]')].map(card=>card.dataset.artwork);
      assert.deepEqual(order.slice(0,3),lang==='ja'?['tokaido-dash','window-film','727-hunt']:['tokaido-dash','window-film','folded-tokyo']);
      for(const work of catalog.works.filter(w=>w.status==='published'&&(!w.languages||w.languages.includes(lang)))){
      const card=dom.window.document.querySelector(`[data-artwork="${work.id}"]`),image=card.querySelector('img'),open=card.querySelector('.artwork-open');
      assert.ok(image,`${url}: ${work.id} thumbnail`);assert.equal(image.parentElement.hidden,false);
      assert.equal(image.getAttribute('src'),(/^https:/.test(work.image)||lang!=='en'?'':'../')+work.image);
      assert.equal(image.width,1200);assert.equal(image.height,630);
      const href=work.externalUrl||work.route;
      assert.equal(image.parentElement.getAttribute('href'),href);assert.equal(open.getAttribute('href'),href);
      assert.ok(open.textContent.startsWith((work[lang].open||(lang==='ja'?'作品を見る':'Explore the work'))+' →'));
      if(url.startsWith('file:')&&image.src.startsWith('file:'))assert.ok(fs.existsSync(fileURLToPath(image.src)),image.src);
    }}finally{dom.window.close();}
  }
});

test('native bundles retain the online-only film contract without requesting excluded thumbnails',()=>{
  for(const lang of ['ja','en'])for(const scenario of [
    {origin:'https://localhost/',bridge:{isNativePlatform:()=>true}},
    {origin:'https://custom-native-host/',bridge:{getPlatform:()=>'android'}},
    {origin:'capacitor://localhost/'},
    {origin:'file:///android_asset/www/'}
  ]){
    const relative=(lang==='en'?'en/':'')+'window-artworks.html',dom=page(lang,new URL(relative,scenario.origin).href,scenario.bridge);
    try{for(const work of catalog.works.filter(w=>(w.id==='window-film'||w.webOnly)&&(!w.languages||w.languages.includes(lang)))){
      const card=dom.window.document.querySelector(`[data-artwork="${work.id}"]`),open=card.querySelector('.artwork-open');
      assert.equal(card.querySelector('img'),null);assert.equal(open.href,work.externalUrl||origin+(lang==='en'?'en/':'')+work.route);
      assert.ok(open.textContent.startsWith(work[lang].online||(lang==='ja'?'オンラインで鑑賞（通信が必要です）':'Watch online (internet connection required)')));
    }}finally{dom.window.close();}
  }
});

test('current navigation routes artwork links through the collection', async () => {
  const { expandSiteChrome } = await import('./shared/site-chrome.mjs');
  const legacy = /^\/(?:en\/)?(?:sumie|somato)\.html$/;
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  function checkLinks(html, file, selector, target) {
    const dom = new JSDOM(html, {url: new URL(file, origin)});
    try {
      const links = [...dom.window.document.querySelectorAll(selector)].map(a => new URL(a.href));
      assert.ok(links.every(url => url.origin !== new URL(origin).origin || !legacy.test(url.pathname)), file);
      assert.equal(links.filter(url => url.href === new URL(target, origin).href).length, 1, file);
    } finally {
      dom.window.close();
    }
  }
  for (const locale of ['', 'en/', 'de/', 'es/', 'fr/', 'it/', 'ko/', 'th/', 'zh-Hans/', 'zh-Hant/']) {
    for (const entry of ['index.html', 'start.html']) {
      const file = locale + entry;
      checkLinks(expandSiteChrome(read(file), file, root), file, 'footer a[href]', locale ? 'en/window-artworks.html' : 'window-artworks.html');
    }
  }
  for (const locale of ['de', 'es', 'fr', 'ko', 'zh-Hans', 'zh-Hant']) {
    const file = locale + '/guide.html';
    const html = expandSiteChrome(read(file), file, root);
    checkLinks(html, file, '.top-nav-menu a[href]', 'en/window-artworks.html');
    checkLinks(html, file, '.content-rail-card[href]', 'en/window-artworks.html');
  }
  const footer = 'scripts/templates/site-chrome/en.shell/footer-references.html.tpl';
  const shell = new JSDOM('', {runScripts: 'outside-only'});
  try {
    shell.window.eval(read('shared-ui/en.shell.js'));
    const component = shell.window.MADO_SHARED_UI.components['footer-references'];
    assert.equal(component.trim(), read(footer).trim());
    checkLinks(component.replaceAll('__MADO_ROOT__', '/'), 'en/references.html', 'footer a[href]', 'en/window-artworks.html');
  } finally {
    shell.window.close();
  }
});

test('Kanji Window is an on-demand Japanese artwork with local media and a sitemap entry', async () => {
  const work = catalog.works.find(entry => entry.id === 'kanji-window');
  assert.deepEqual(work.languages, ['ja']);
  assert.equal(work.webOnly, true);
  const japanese = page('ja', new URL('window-artworks.html', origin).href);
  try {
    const cards = [...japanese.window.document.querySelectorAll('[data-artwork]')];
    assert.deepEqual(cards.slice(0, 5).map(card => card.dataset.artwork), ['tokaido-dash', 'window-film', '727-hunt', 'folded-tokyo', 'kanji-window']);
  } finally {
    japanese.window.close();
  }
  const english = page('en', new URL('en/window-artworks.html', origin).href);
  try {
    assert.equal(english.window.document.querySelector('[data-artwork="kanji-window"]'), null);
  } finally {
    english.window.close();
  }
  const file = path.join(root, work.route);
  const dom = new JSDOM(fs.readFileSync(file, 'utf8'), {url: pathToFileURL(file).href});
  try {
    const {document} = dom.window;
    const video = document.querySelector('video');
    assert.equal(document.documentElement.lang, 'ja');
    assert.ok(video.controls && video.hasAttribute('playsinline'));
    assert.equal(video.autoplay, false);
    assert.equal(video.preload, 'none');
    assert.ok(fs.existsSync(fileURLToPath(video.poster)));
    const source = video.querySelector('source');
    assert.equal(source.type, 'video/mp4');
    assert.ok(fs.statSync(fileURLToPath(source.src)).size > 0);
    assert.equal(document.querySelector('main a').href, pathToFileURL(path.join(root, 'window-artworks.html')).href);
  } finally {
    dom.window.close();
  }
  const {sitemapXML} = await import('./generate-spot-pages.mjs');
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  assert.equal(sitemap, sitemapXML());
  assert.ok(sitemap.includes('<loc>' + origin + work.route + '</loc>'));
  assert.ok(!sitemap.includes('<loc>' + origin + 'en/' + work.route + '</loc>'));
});
