import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { JSDOM } from 'jsdom';
import locales from '../locales.js';
import { withLocaleRegistry } from './shared/locales.mjs';
import { withArticleLocales } from './shared/castle-locales.mjs';
import { collectEnglish } from './shared/utility-localization.mjs';
const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('Italian and Thai share every regular translated route and leave limited editions behind', () => {
  const routes = [...new Set([...locales.routes, ...Object.keys(locales.episodes)])];
  assert.equal(routes.length, 95, '94 canonical pages including Captain Tsubasa, Anko, Ukiyo-e, Yokai, Udon & Soba, Kanto-Kansai, Tonkatsu, Oden, Yakitori, Yakiniku, Kintsugi and the Jomon and Yayoi sites, and the Ibuki A-seat alias');
  assert.deepEqual(locales.starter, []);
  for (const lang of ['it', 'th']) {
    assert.ok(locales.coreLanguages.includes(lang));
    assert.ok(locales.translated.includes(lang));
    for (const route of routes) assert.ok(locales.supported(route).includes(lang), `${lang}/${route}`);
  }
  assert.deepEqual(locales.supported('727-collection.html'), locales.coreLanguages);
  assert.deepEqual(locales.supported('rivers.html'), locales.coreLanguages);
  assert.deepEqual(locales.supported('ukiyoe.html'), locales.coreLanguages);
  assert.deepEqual(locales.supported('jomon-yayoi.html'), locales.coreLanguages);
  assert.deepEqual(locales.supported('jr-pass-fuji.html'), ['en', ...locales.translated]);
  for (const route of ['hanabi.html','spots/seta-karahashi.html','spots/musashi-kosugi-towers.html','spots/sagami-fuji.html','spots/left-fuji.html']) assert.deepEqual(locales.supported(route), locales.coreLanguages);
});

test('utility translation collection includes spot summaries but excludes article-only photo captions', () => {
  const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
  const keys = collectEnglish(root, { routes: [], includeRuntime: true });
  assert.ok(keys.some(key => key.startsWith('Solar Ark is a ship-shaped solar-power monument')));
  assert.ok(!keys.includes('The small illuminated keep appears in the distance through the dark window.'));
});
test('scenery editions retain companion canonical targets and guide-only Arabic', () => {
  for (const id of ['fujikawa-bridge', 'fuji-paper-mills', 'ibuki', 'ibuki-seat-a']) {
    assert.deepEqual(locales.supported(`spots/${id}.html`), locales.coreLanguages);
  }
  const head = '<head><link rel="canonical" href="https://www.michikusa-travel.com/en/spots/ibuki.html"></head>';
  const html = withArticleLocales(head, 'en/spots/ibuki-seat-a.html', 'test');
  assert.ok(html.includes('hreflang="fr" href="https://www.michikusa-travel.com/fr/spots/ibuki.html"'));
  assert.ok(!html.includes('/fr/spots/ibuki-seat-a.html'));
  const unregistered = '<head><link rel="canonical" href="https://www.michikusa-travel.com/en/spots/hamanako.html"></head>';
  assert.equal(withArticleLocales(unregistered, 'en/spots/hamanako-fuji.html', 'test'), unregistered);
});
test('English visitor articles expose all translated editions without a Japanese destination', () => {
  const dom = new JSDOM('<html lang="en"><head><link rel="canonical" href="https://www.michikusa-travel.com/en/drinks.html"></head><body><header class="topbar"></header></body></html>', {url:'https://www.michikusa-travel.com/en/drinks.html?train=Nozomi-1#tea',runScripts:'outside-only'});
  dom.window.eval(read('locales.js')); dom.window.eval(read('article-locales.js'));
  dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
  const menu = dom.window.document.querySelector('.article-lang-menu');
  assert.equal(menu.querySelectorAll('a').length, locales.supported('drinks.html').length);
  assert.equal(menu.querySelector('a[lang="ja"]'),null);
  const target = new URL(menu.querySelector('a[lang="fr"]').href);
  assert.equal(target.pathname,'/fr/drinks.html'); assert.equal(target.searchParams.get('train'),'Nozomi-1'); assert.equal(target.hash,'#tea');
  dom.window.close();
});

test('delayed shared headers connect article editions once and preserve navigation state in both directions', () => {
  for (const lang of ['ja', 'en']) {
    const route = 'spots/fuji.html';
    const pathname = '/' + (lang === 'ja' ? '' : 'en/') + route;
    const dom = new JSDOM(`<html lang="${lang}"><head><link rel="canonical" href="https://www.michikusa-travel.com${pathname}"></head><body><div data-spot-page-shared-module="topbar"></div></body></html>`, { url: `https://www.michikusa-travel.com${pathname}?train=Nozomi-1&board=Shinagawa&dir=west&focus=fuji#viewpoint`, runScripts: 'outside-only' });
    const { document, Event } = dom.window;
    dom.window.eval(read('locales.js'));
    dom.window.eval(read('article-locales.js'));
    document.dispatchEvent(new Event('DOMContentLoaded'));
    assert.equal(document.querySelector('.article-lang-menu'), null);
    document.querySelector('[data-spot-page-shared-module="topbar"]').outerHTML = '<header class="topbar"><div class="lang-switch"></div></header>';
    document.dispatchEvent(new Event('mado:shared-ui-ready'));
    const menu = document.querySelector('.article-lang-menu');
    assert.ok(menu, `${lang}: late header gets its language menu`);
    assert.equal(menu.querySelectorAll('a').length, locales.supported(route).length);
    menu.open = true;
    document.dispatchEvent(new Event('mado:shared-ui-ready'));
    document.dispatchEvent(new Event('DOMContentLoaded'));
    assert.equal(document.querySelectorAll('.article-lang-menu').length, 1);
    assert.equal(document.querySelector('.article-lang-menu'), menu, 'reconnection preserves the existing menu and listeners');
    assert.equal(menu.open, true);
    const destination = lang === 'ja' ? 'en' : 'ja';
    const link = menu.querySelector(`a[lang="${destination}"]`);
    const target = new URL(link.href);
    assert.equal(target.pathname, '/' + (destination === 'ja' ? '' : destination + '/') + route);
    for (const [key, value] of [['train', 'Nozomi-1'], ['board', 'Shinagawa'], ['dir', 'west'], ['focus', 'fuji']]) assert.equal(target.searchParams.get(key), value);
    assert.equal(target.hash, '#viewpoint');
    if (destination === 'ja') assert.equal(target.searchParams.get('lang'), 'ja');
    link.addEventListener('click', event => event.preventDefault());
    link.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, cancelable: true }));
    assert.equal(dom.window.localStorage.getItem('mado-lang'), destination);
    if (lang === 'ja') assert.equal(new URL(dom.window.location.href).searchParams.get('lang'), 'ja');
    dom.window.close();
  }
});
test('edition registry loads before synchronous routing and after the base URL', () => {
  for (const base of ['', '<base href="../">']) {
    const source = `<html><head><meta charset="utf-8">${base}<script src="language-router.js"></script><script src="../locales.js?v=old"></script></head></html>`;
    const html = withLocaleRegistry(source, '../');
    assert.equal((html.match(/src="\.\.\/locales\.js/g) || []).length, 1);
    assert.ok(html.indexOf('src="../locales.js') < html.indexOf('src="language-router.js'));
    if (base) assert.ok(html.indexOf('<base') < html.indexOf('src="../locales.js'));
    assert.equal(withLocaleRegistry(html, '../'), html);
  }
});
test('new editions match the 50 active pages and Arabic stays guide-only', () => {
  assert.ok(locales.routes.includes('stories/captain-tsubasa.html'));
  assert.equal(locales.routes.length, 50);
  assert.deepEqual(locales.supported('tenugui-furoshiki.html'),locales.languages);
  assert.deepEqual(locales.supported('kintsugi.html'),locales.languages);
  assert.equal(new Set(locales.routes).size, 50);
  assert.deepEqual(locales.supported('factories.html'),locales.languages);
  assert.deepEqual(locales.supported('iga-ueno.html'),locales.languages);
  assert.deepEqual(locales.supported('omamori.html'),locales.languages);
  assert.deepEqual(locales.supported('donburi.html'),locales.languages, 'Donburi is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('ramen.html'),locales.languages, 'Ramen is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('konamono.html'),locales.languages, 'Konamono is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('anko.html'),locales.languages, 'Anko is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('yokai.html'),locales.languages, 'Yokai is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('udon-soba.html'),locales.languages, 'Udon & Soba is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('kanto-kansai.html'),locales.languages, 'Kanto-Kansai is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('tonkatsu.html'),locales.languages, 'Tonkatsu is available in all ten editions, including Japanese through the language menu');
  assert.deepEqual(locales.supported('yakiniku.html'),locales.languages);
  assert.deepEqual(locales.supported('oden.html'),locales.languages, 'Oden is available in all ten editions, including Japanese through the language menu');
  for (const route of locales.routes) for (const lang of locales.translated) assert.ok(locales.supported(route).includes(lang), lang + '/' + route);
  assert.ok(locales.supported('guide.html').includes('ar'));
  assert.ok(!locales.supported('start.html').includes('ar'));
  assert.deepEqual(locales.supported('drinks.html'), ['en', ...locales.translated]);
  assert.deepEqual(locales.supported('beer-on-shinkansen.html'), ['en', ...locales.translated]);
});
test('PR96 Japanese map entry is retained without untranslated cards in other editions', () => {
  assert.ok(read('index.html').includes('data-lp-cta="scenery-card-window-trip"'));
  assert.ok(read('scripts/generate-content-manifest.mjs').includes('images/window-trip-card.webp'));
  for (const lang of ['en', ...locales.translated]) {
    assert.ok(!read(lang + '/index.html').includes('data-lp-cta="scenery-card-window-trip"'));
    for (const route of ['start.html','zukan.html']) assert.ok(!read(lang+'/'+route).includes('写真や墨絵で、車窓の別の表現を楽しむ。'));
  }
});
test('Chinese scripts, regions and exact path editions remain distinct', () => {
  for (const code of ['zh','zh-CN','zh-SG','zh-Hans','zh-Hans-CN','zh_hans']) assert.equal(locales.normalize(code), 'zh-Hans');
  for (const code of ['zh-TW','zh-HK','zh-MO','zh-Hant','zh-Hant-TW','zh_hant']) assert.equal(locales.normalize(code), 'zh-Hant');
  assert.equal(locales.routeLanguage('/zh-Hans/start.html'), 'zh-Hans');
  assert.equal(locales.routeLanguage('/zh-Hant/start.html'), 'zh-Hant');
  assert.equal(locales.routeLanguage('/spots/hamanako.html'), null);
});
function route({ requested, saved, browser = 'zh-CN', path = 'start.html' }) {
  const url = new URL(`https://www.michikusa-travel.com/${path}?train=Nozomi-1&board=Shinagawa&dir=west&focus=fuji#journey`);
  if (requested) url.searchParams.set('lang', requested);
  const dom = new JSDOM('<html lang="ja"><head></head><body></body></html>', { url: url.href, runScripts:'outside-only' });
  if (saved) dom.window.localStorage.setItem('mado-lang', saved);
  Object.defineProperty(dom.window.navigator, 'languages', { value: [browser] });
  let target = '';
  dom.window.eval(read('locales.js'));
  // Read-only location interception for the redirect contract.
  const code = read('language-router.js').replace('location.replace(destination.href);', 'window.__target = destination.href;');
  dom.window.eval(code);
  target = dom.window.__target;
  dom.window.close();
  return target;
}
test('explicit and saved editions preserve train/station/direction/queries/hash', () => {
  for (const lang of ['de','es','zh-Hans','zh-Hant','ko','fr','en','it','th']) for (const input of [{requested:lang},{saved:lang}]) {
    const target = new URL(route(input));
    assert.equal(target.pathname, '/' + lang + '/start.html');
    assert.equal(target.searchParams.get('train'), 'Nozomi-1');
    assert.equal(target.searchParams.get('board'), 'Shinagawa');
    assert.equal(target.searchParams.get('dir'), 'west');
    assert.equal(target.searchParams.get('focus'), 'fuji');
    assert.equal(target.hash, '#journey');
  }
  assert.equal(route({requested:'ja',saved:'zh-Hant'}), undefined);
  assert.equal(route({browser:'zh-CN'}), undefined);
  assert.equal(route({browser:'zh-TW'}), undefined);
  assert.equal(route({requested:'unknown'}), undefined);
});

test('the rivers, ukiyoe and jomon-yayoi articles resolve the selected language through their registered routes', () => {
  for (const routeName of ['rivers.html', 'ukiyoe.html', 'jomon-yayoi.html']) {
    for (const lang of locales.coreLanguages.filter(value => value !== 'ja')) {
      const target = new URL(route({requested: lang, path: routeName}));
      assert.equal(target.pathname, `/${lang}/${routeName}`);
      assert.equal(target.searchParams.get('train'), 'Nozomi-1');
      assert.equal(target.hash, '#journey');
    }
    assert.equal(route({requested: 'ja', saved: 'fr', path: routeName}), undefined);
  }
});

test('castle and episode localization leaves the independently rendered river, ukiyoe and jomon-yayoi editions to their generators', () => {
  for (const [target, expected] of [['rivers.html', 0], ['ukiyoe.html', 0], ['jomon-yayoi.html', 0], ['castles.html', 1], ['spots/maruko-bridge.html', 1]]) {
    const output = execFileSync(process.execPath,
      ['scripts/generate-castle-locales.mjs', '--check', '--lang', 'fr', '--route', target],
      {cwd: new URL('../', import.meta.url), encoding: 'utf8'});
    assert.ok(output.includes(`localized articles: ${expected} pages,`), target);
  }
});


test('727 and wheel collection runtime copies retain localized templates after interaction', async () => {
  const { englishSnapshot } = await import('./shared/castle-localization.mjs');
  const { expansionRuntimeStrings, localizeExpansionRuntime } = await import('./shared/expansion-localization.mjs');
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../',import.meta.url));
  for (const route of ['727-collection.html','ferris-wheels.html']) {
    const dom=englishSnapshot(root,route),doc=dom.window.document;
    const keys=expansionRuntimeStrings(root,route,doc);
    assert.ok(keys.length>10);
    localizeExpansionRuntime(root,route,doc,'fr',value=>'FR '+value);
    doc.documentElement.lang='fr';
    dom.window.eval(read('data/stamp-store.js'));
    if(route==='727-collection.html') {
      dom.window.eval(read('data.js')+';window.BOARD_COLLECTION=BOARD_COLLECTION;window.ROUTE=ROUTE;');
      dom.window.eval(read('locales.js'));
      const config=[...doc.querySelectorAll('script:not([src])')].find(el=>el.textContent.startsWith('window.MADO_727_LOCALE ='));
      dom.window.eval(config.textContent);
      dom.window.MADO_LEAFLET={load:()=>Promise.reject(new Error('offline'))};
      dom.window.eval(read('727-collection.js'));
      assert.match(doc.querySelector('#collectionProgress').textContent,/FR/);
      assert.ok(!doc.querySelector('#collectionProgress').textContent.includes('{found}'));
      const button=doc.querySelector('[data-point-stamp]');button.click();
      assert.match(doc.querySelector('[data-point-card]').textContent,/FR Recorded/);
      assert.equal(doc.querySelector('[data-point-card] .collection-detail-link').getAttribute('href'),'../fr/spots/727-board.html');
    } else {
      const config=[...doc.querySelectorAll('script:not([src])')].find(el=>el.textContent.startsWith('window.FERRIS_WHEEL_COLLECTION ='));
      dom.window.eval(config.textContent);dom.window.eval(read('ferris-wheels.js'));
      assert.match(doc.querySelector('#wheelProgress').textContent,/FR/);
      doc.querySelector('[data-wheel-stamp]').click();
      assert.match(doc.querySelector('[data-wheel-state]').textContent,/FR Tap again/);
    }
    await new Promise(setImmediate);
    dom.window.close();
  }
});


test('station dome marker retains translated labels after show and hide', async () => {
  const {englishSnapshot}=await import('./shared/castle-localization.mjs');
  const {localizeExpansionRuntime}=await import('./shared/expansion-localization.mjs');
  const {fileURLToPath}=await import('node:url');
  const root=fileURLToPath(new URL('../',import.meta.url));
  const dom=englishSnapshot(root,'tokyo-kyoto-stations.html');
  localizeExpansionRuntime(root,'tokyo-kyoto-stations.html',dom.window.document,'fr',value=>'FR '+value);
  dom.window.ResizeObserver=class {observe(){}};
  dom.window.eval(read('stations.js'));
  const button=dom.window.document.querySelector('.clue-toggle');
  button.click();assert.equal(button.textContent,'FR Hide the dome marker');assert.equal(button.getAttribute('aria-pressed'),'true');
  button.click();assert.equal(button.textContent,'FR Show the dome in this photo');assert.equal(button.getAttribute('aria-pressed'),'false');
  dom.window.close();
});


test('fireworks placeholders localize while deferred posts and video titles retain their source', async () => {
  const {englishSnapshot}=await import('./shared/castle-localization.mjs');
  const {expansionRuntimeStrings,localizeExpansionRuntime}=await import('./shared/expansion-localization.mjs');
  const {fileURLToPath}=await import('node:url');
  const root=fileURLToPath(new URL('../',import.meta.url)),dom=englishSnapshot(root,'hanabi.html'),doc=dom.window.document;
  const posts=[...doc.querySelectorAll('.hb-media-frame template')].map(el=>el.innerHTML);
  const videos=[...doc.querySelectorAll('[data-embed="youtube"]')].map(el=>({id:el.dataset.videoId,title:el.dataset.videoTitle}));
  assert.deepEqual(expansionRuntimeStrings(root,'hanabi.html',doc),['Post on X (formerly Twitter)','YouTube video']);
  localizeExpansionRuntime(root,'hanabi.html',doc,'fr',value=>'FR '+value);
  assert.ok([...doc.querySelectorAll('[data-placeholder]')].every(el=>el.dataset.placeholder.startsWith('FR ')));
  assert.deepEqual([...doc.querySelectorAll('.hb-media-frame template')].map(el=>el.innerHTML),posts);
  dom.window.IntersectionObserver=class { observe() {} };
  dom.window.eval(read('feature-media.js'));doc.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
  for (const [i,embed] of [...doc.querySelectorAll('[data-embed="youtube"]')].entries()) {
    embed.querySelector('button').click();const iframe=embed.querySelector('iframe');
    assert.equal(iframe.title,videos[i].title);
    const url=new URL(iframe.src);
    assert.equal(url.origin,'https://www.youtube-nocookie.com');
    assert.equal(url.pathname,'/embed/'+videos[i].id);
    assert.equal(url.searchParams.get('autoplay'),'1');
  }
  dom.window.close();
});

test('JR Pass article CTA events use the translated edition language', async () => {
  const {englishSnapshot}=await import('./shared/castle-localization.mjs');
  const {localizeExpansionRuntime}=await import('./shared/expansion-localization.mjs');
  const {fileURLToPath}=await import('node:url');
  const root=fileURLToPath(new URL('../',import.meta.url)),dom=englishSnapshot(root,'jr-pass-fuji.html'),doc=dom.window.document;
  localizeExpansionRuntime(root,'jr-pass-fuji.html',doc,'fr',value=>'FR '+value);
  const events=[];dom.window.gtag=(kind,name,payload)=>events.push({kind,name,payload});
  const script=[...doc.querySelectorAll('script:not([src]):not([type])')].find(el=>el.textContent.includes('jrpass_cta_click'));
  dom.window.eval(script.textContent);
  const link=doc.querySelector('[data-jrpass-cta="pick_train"]');link.addEventListener('click',event=>event.preventDefault());link.click();
  assert.deepEqual(events.map(e=>e.name),['jrpass_cta_click','cta_train_search_click']);
  assert.ok(events.every(event=>event.payload.language==='fr'));
  assert.equal(events[0].payload.cta_id,'pick_train');
  dom.window.close();
});


test('seasonal and reflection utility boundaries translate controls while preserving supplied media', async () => {
  const { utilitySnapshot, utilityAttributes, preservedUtilityText, collectEnglish, FEATURE_UTILITY_ROUTES } = await import('./shared/utility-localization.mjs');
  const { textNodes } = await import('./shared/castle-localization.mjs');
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../', import.meta.url));
  const keys = collectEnglish(root, { routes: FEATURE_UTILITY_ROUTES, includeRuntime: false });
  assert.ok(keys.includes('Loading the post from X'));
  assert.ok(keys.includes('When'));
  assert.ok(keys.includes('Past Shinagawa'), 'JSON-LD-only place names must also be translated');
  for (const route of FEATURE_UTILITY_ROUTES) {
    assert.deepEqual(locales.supported(route), locales.coreLanguages);
    const dom = utilitySnapshot(root, route), doc = dom.window.document;
    const authors = [...doc.querySelectorAll('.wm-card-by')].map(el => el.textContent);
    const posts = [...doc.querySelectorAll('template')].map(el => el.innerHTML);
    const actualTitles = [...doc.querySelectorAll('iframe[title]')].map(el => el.title);
    for (const author of authors) assert.ok(!keys.includes(author.trim()), 'supplied attribution is outside the translation boundary');
    for (const node of textNodes(doc)) if (!preservedUtilityText(node, route)) node.textContent = 'FR ' + node.textContent;
    for (const el of doc.querySelectorAll('*')) for (const attr of utilityAttributes(el, route)) if (el.getAttribute(attr)?.trim()) el.setAttribute(attr, 'FR ' + el.getAttribute(attr));
    assert.deepEqual([...doc.querySelectorAll('.wm-card-by')].map(el => el.textContent), authors);
    assert.deepEqual([...doc.querySelectorAll('template')].map(el => el.innerHTML), posts);
    assert.deepEqual([...doc.querySelectorAll('iframe[title]')].map(el => el.title), actualTitles);
    if (route === 'window-moments.html') {
      const videos = [...doc.querySelectorAll('[data-embed="youtube"]')].map(el => ({ id: el.dataset.videoId, title: el.dataset.videoTitle }));
      dom.window.IntersectionObserver = class { observe() {} };
      dom.window.eval(read('feature-media.js'));
      for (const [i, card] of [...doc.querySelectorAll('[data-embed="youtube"]')].entries()) {
        card.querySelector('button').click();
        const iframe = card.querySelector('iframe');
        assert.deepEqual({id:new URL(iframe.src).pathname.split('/').pop(), title:iframe.title}, videos[i]);
        assert.equal(doc.querySelectorAll('.wm-facade iframe').length, 1);
      }
      for (const el of doc.querySelectorAll('[data-placeholder]')) assert.match(el.dataset.placeholder, /^FR /);
      assert.deepEqual([...doc.querySelectorAll('template')].map(el => el.innerHTML), posts);
      assert.equal(doc.querySelectorAll('.twitter-tweet').length, 0);
    } else {
      for (const el of doc.querySelectorAll('[data-label]')) assert.equal(el.dataset.label, 'FR When');
    }
    dom.window.close();
  }
});

test('Besides-Fuji reaches the registered Kyoto article in its own edition', () => {
  for (const lang of ['en', 'zh-Hant']) {
    const file = `${lang}/besides-fuji.html`;
    const dom = new JSDOM(read(file), {url:'https://www.michikusa-travel.com/'+file});
    const links = [...dom.window.document.querySelectorAll('a[href*="kyoto-station-views.html"]')];
    assert.equal(links.length, 1);
    assert.equal(new URL(links[0].href).pathname, `/${lang}/kyoto-station-views.html`);
    if (lang === 'zh-Hant') assert.equal(links[0].textContent, '京都塔與京都車站');
    dom.window.close();
  }
});
