import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { languages } from './shared/locales.mjs';
import { feedPath, feedTitle, withContentNews } from './shared/content-news.mjs';

const root = new URL('../', import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), 'utf8');
const origin = 'https://www.michikusa-travel.com/';
const script = read('content-news.js');
const inventory = JSON.parse(read('content-manifest.json'));
const distributed = new Set([...inventory.files, ...inventory.thumbnails.items].map(item => '/' + item.path));
function page(file) {
  return new JSDOM(read(file), {url:origin + file, runScripts:'outside-only'});
}

for (const language of languages) {
  test(language + ': discovery matches the live edition’s field guide, news links and ride entry', () => {
    const feed = JSON.parse(read('data/discovery/' + language + '.json'));
    const prefix = language === 'ja' ? '' : language + '/';
    for (const asset of ['/data/discovery/' + language + '.json', '/' + feedPath(language), '/' + prefix + 'index.html', '/' + prefix + 'zukan.html', '/content-news.js', '/content-news.css']) {
      assert.ok(distributed.has(asset), asset);
    }
    for (const item of [...feed.features, ...feed.news]) {
      assert.ok(distributed.has(new URL(item.path, origin).pathname), item.path);
      if (item.image) assert.ok(distributed.has(item.image), item.image);
    }
    assert.equal(feed.schema, 1);
    assert.equal(feed.language, language);
    assert.equal(new Set(feed.news.map(item => item.id)).size, feed.news.length);
    assert.ok(feed.news.every(item => feed.newsBaseline.includes(item.id)));
    assert.ok(!feed.newsBaseline.includes('spot-video-selection'));
    assert.ok(!feed.newsBaseline.includes('solar-ark-section-correction'));
    const billboardEdition = language === 'ja' || language === 'en';
    const visitorEdition = language !== 'ja';
    const latest = visitorEdition
      ? [
        'yakitori-guide',
        'oden-guide',
        ...(billboardEdition ? ['kakegawa-city-hall-added'] : []),
        'tonkatsu-guide',
        'kanto-kansai-divide',
        'udon-soba-guide',
        'yokai-guide',
        'ukiyoe-tokaido',
        'anko-guide',
        ...(billboardEdition ? ['trackside-billboards'] : []),
        'konamono-guide', 'iga-ueno-ninja-train',
      ]
      : ['kakegawa-city-hall-added', 'kanto-kansai-divide', 'ukiyoe-tokaido', 'trackside-billboards', 'iga-ueno-ninja-train'];
    latest.unshift('story-captain-tsubasa');
    if (visitorEdition) latest.unshift('tenugui-furoshiki-guide');
    latest.unshift('solar-ark-dismantling-1226', 'holiday-trains-1227');
    const offset = 1 + (visitorEdition ? 2 : 0) + (billboardEdition ? 1 : 0);
    if (visitorEdition) latest.unshift('kintsugi-guide', 'yakiniku-guide');
    if (billboardEdition) latest.unshift('tokaido-dash-video');
    latest.unshift('jomon-yayoi-sites');
    assert.deepEqual(feed.news.slice(0, latest.length).map(item => item.id), latest);
    assert.equal(feed.news[0].path, '/' + prefix + 'jomon-yayoi.html');
    assert.equal(feed.news[offset + 0].path, '/' + prefix + 'spots/solar-ark.html');
    assert.equal(feed.news[offset + 1].path, '/' + prefix + 'start.html');
    assert.equal(feed.news[offset + 2].path, '/' + prefix + (visitorEdition ? 'tenugui-furoshiki.html' : 'stories/captain-tsubasa.html'));
    assert.equal(feed.news.some(item => item.id === 'trackside-billboards'), billboardEdition);
    for (const id of ['kintsugi-guide', 'yakiniku-guide', 'tenugui-furoshiki-guide', 'yakitori-guide', 'oden-guide', 'tonkatsu-guide', 'udon-soba-guide', 'yokai-guide', 'anko-guide', 'konamono-guide', 'donburi-guide']) {
      assert.equal(feed.news.some(item => item.id === id), visitorEdition, id);
    }
    if (visitorEdition) assert.equal(feed.news.find(item => item.id === 'konamono-guide').path, '/' + prefix + 'konamono.html');
    assert.equal(feed.news.find(item => item.id === 'iga-ueno-ninja-train').path, '/' + prefix + 'iga-ueno.html');
    assert.deepEqual(feed.news.map(item => item.date), feed.news.map(item => item.date).sort().reverse());
    for (const route of ['zukan.html', 'index.html']) {
      const file = prefix + route;
      const dom = page(file);
      try {
        const doc = dom.window.document;
        const guide = route === 'zukan.html';
        assert.equal(doc.querySelectorAll('#content-news').length, guide ? 0 : 1);
        const section = doc.querySelector('#content-news');
        const rows = [...doc.querySelectorAll('#content-news a[data-news-id]')];
        assert.deepEqual(rows.map(link => link.dataset.newsId), guide ? [] : feed.news.map(item => item.id));
        for (const [i, link] of rows.entries()) {
          assert.equal(link.href, origin + feed.news[i].path.slice(1));
          assert.equal(link.querySelector('time').dateTime, feed.news[i].date);
          assert.equal(fs.existsSync(new URL(feed.news[i].path.slice(1), root)), true);
          const title = link.querySelector('.content-news-text').cloneNode(true);
          title.querySelector('small').remove();
          assert.equal(title.textContent.trim(), feed.news[i].title);
        }
        assert.equal(withContentNews(read(file), file), read(file));
        assert.ok(doc.querySelector('a[href="' + prefix + 'start.html"]'));
        if (guide) {
          const cards = [...doc.querySelectorAll('.journey-intent-grid .journey-intent-card')];
          assert.equal(doc.querySelector('[data-cta-id="story_window"]').hreflang, language);
          assert.ok(cards.length > 0);
          assert.deepEqual(cards.map(card => card.dataset.ctaId), feed.features.map(item => item.id));
          cards.forEach((card, index) => {
            const item = feed.features[index];
            assert.equal(new URL(card.href).pathname, item.path);
            assert.equal(new URL(card.querySelector('img').src).pathname, item.image);
            const copy = card.querySelector('.journey-intent-copy');
            assert.equal(copy.querySelector('strong').textContent.trim(), item.title);
            assert.equal(copy.querySelector(':scope > span').textContent.trim(), item.description);
          });
        } else {
          assert.ok(doc.querySelector('.home-purpose').compareDocumentPosition(section) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
          const atomLinks = [...doc.querySelectorAll('head link[rel="alternate"][type="application/atom+xml"]')];
          assert.equal(atomLinks.length, 1);
          assert.equal(atomLinks[0].href, origin + feedPath(language));
          assert.equal(atomLinks[0].title, feedTitle(language));
        }
      } finally { dom.window.close(); }
    }
    const atomDom = new JSDOM(read(feedPath(language)), {contentType: 'text/xml'});
    try {
      const atomDoc = atomDom.window.document;
      const rootEl = atomDoc.documentElement;
      assert.equal(rootEl.localName, 'feed');
      assert.equal(rootEl.namespaceURI, 'http://www.w3.org/2005/Atom');
      assert.equal(rootEl.getAttribute('xml:lang'), language);
      assert.equal(atomDoc.querySelector('feed > id')?.textContent, origin + feedPath(language));
      assert.equal(atomDoc.querySelector('feed > title')?.textContent, feedTitle(language));
      assert.equal(atomDoc.querySelector('feed > link[rel="self"]')?.getAttribute('href'), origin + feedPath(language));
      assert.equal(atomDoc.querySelector('feed > link[rel="alternate"]')?.getAttribute('href'), origin + prefix);
      assert.equal(atomDoc.querySelector('feed > updated')?.textContent, feed.news[0].date + 'T00:00:00+09:00');
      const entries = [...atomDoc.querySelectorAll('feed > entry')];
      assert.equal(entries.length, feed.news.length);
      for (const [i, entry] of entries.entries()) {
        const item = feed.news[i];
        assert.equal(entry.querySelector('id')?.textContent, origin + feedPath(language) + '#' + item.id);
        assert.equal(entry.querySelector('title')?.textContent, item.title);
        assert.equal(entry.querySelector('link[rel="alternate"]')?.getAttribute('href'), origin + item.path.slice(1));
        assert.equal(entry.querySelector('published')?.textContent, item.date + 'T00:00:00+09:00');
        assert.equal(entry.querySelector('updated')?.textContent, item.date + 'T00:00:00+09:00');
        assert.equal(entry.querySelector('category')?.getAttribute('term'), item.kind);
      }
    } finally { atomDom.window.close(); }
  });
}

test('first visit, later publication, activation and reopening share stable IDs between routes and languages', () => {
  const home = page('index.html');
  const guide = page('en/index.html');
  const back = page('en/index.html');
  try {
    const baselineKey = 'mado-content-news.baseline.v1';
    const selector = '[data-news-unread]:not([hidden])';
    home.window.eval(script);
    assert.equal(home.window.document.querySelectorAll(selector).length, 0);
    const current = JSON.parse(home.window.localStorage.getItem(baselineKey));
    const id = guide.window.document.querySelector('[data-news-id]').dataset.newsId;
    // Model a browser whose first visit preceded the most recent announcement.
    guide.window.localStorage.setItem(baselineKey, JSON.stringify(current.filter(value => value !== id)));
    guide.window.eval(script);
    const badge = guide.window.document.querySelector(selector);
    assert.equal(badge.closest('a').dataset.newsId, id);
    assert.equal(guide.window.document.querySelectorAll(selector).length, 1);
    guide.window.document.addEventListener('click', event => event.preventDefault());
    badge.closest('a').click();
    assert.equal(guide.window.document.querySelectorAll(selector).length, 0);
    for (const key of Object.keys(guide.window.localStorage)) back.window.localStorage.setItem(key, guide.window.localStorage.getItem(key));
    back.window.eval(script);
    assert.equal(back.window.document.querySelectorAll(selector).length, 0);
  } finally { home.window.close(); guide.window.close(); back.window.close(); }
});

test('the header updates its dated inbox after reading one item or all updates', async () => {
  const dom = page('index.html');
  try {
    const {window} = dom;
    const document = window.document;
    const feed = JSON.parse(read('data/discovery/ja.json'));
    Object.defineProperty(document, 'currentScript', {value: {src: origin + 'content-news.js'}});
    window.fetch = async () => ({ok: true, json: async () => feed});
    const prototype = window.HTMLDialogElement.prototype;
    prototype.showModal = function () { this.open = true; };
    prototype.close = function () { this.open = false; this.dispatchEvent(new window.Event('close')); };
    window.localStorage.setItem('mado-content-news.baseline.v1', JSON.stringify(feed.newsBaseline.filter(id => id !== 'kakegawa-city-hall-added' && id !== 'jomon-yayoi-sites')));
    window.eval(script);
    await new Promise(resolve => setTimeout(resolve, 0));
    const bell = document.querySelector('.news-bell');
    const badge = bell.querySelector('.news-count');
    assert.equal(badge.textContent, '2');
    bell.click();
    const dialog = document.querySelector('#header-news-drawer');
    assert.ok(dialog.open);
    assert.equal(badge.textContent, '2');
    assert.deepEqual([...dialog.querySelectorAll('time')].map(date => date.dateTime), ['2027-01-02', '2026-12-31', '2026-12-27', '2026-12-23']);
    assert.deepEqual([...dialog.querySelectorAll('.news-kind')].map(kind => kind.textContent), ['特集','作品','スポット更新','機能','読み物']);
    dialog.querySelector('.news-item').addEventListener('click', event => event.preventDefault());
    dialog.querySelector('.news-item').click();
    assert.equal(badge.textContent, '1');
    assert.equal(dialog.open, false);
    assert.equal(dialog.querySelector('.news-more').href, origin + 'index.html#content-news');
    const homeAction = document.querySelector('#content-news .news-read-all');
    const drawerAction = dialog.querySelector('.news-read-all');
    const olderId = feed.news[5].id;
    const baseline = JSON.parse(window.localStorage.getItem('mado-content-news.baseline.v1')).filter(id => id !== olderId);
    window.localStorage.setItem('mado-content-news.baseline.v1', JSON.stringify(baseline));
    // The remaining latest item is read in place, leaving the open drawer in focus.
    bell.click();
    drawerAction.click();
    assert.equal(dialog.open, true);
    assert.equal(drawerAction.getAttribute('aria-disabled'), 'true');
    assert.equal(homeAction.getAttribute('aria-disabled'), 'true');
    assert.equal(dialog.querySelectorAll('.is-unread').length, 0);
    assert.equal(badge.hidden, true);
    assert.equal(window.localStorage.getItem('mado-content-news.read.' + olderId), '1');
    assert.equal(window.localStorage.getItem('mado-content-news.read.future'), null);
  } finally { dom.window.close(); }
});

test('the Android shell owns its mount and storage, and blocked Web storage leaves headlines readable', () => {
  const native = page('index.html');
  const web = page('index.html');
  try {
    native.window.MADO_NATIVE_APP = true;
    native.window.eval(script);
    assert.equal(native.window.localStorage.length, 0);
    assert.ok(native.window.document.getElementById('content-news').hidden);
    Object.defineProperty(web.window, 'localStorage', {get() { throw Error('Storage disabled'); }});
    web.window.eval(script);
    assert.equal(web.window.document.getElementById('content-news').hidden, false);
    assert.equal(web.window.document.querySelectorAll('[data-news-unread]:not([hidden])').length, 0);
  } finally { native.window.close(); web.window.close(); }
});
