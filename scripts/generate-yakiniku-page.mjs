import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead} from './shared/content-metadata.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';
import {withLocaleRegistry, languages, editions} from './shared/locales.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {odenRelatedHTML} from './shared/everyday-related.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://www.michikusa-travel.com';
const check = process.argv.includes('--check');
const selected = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : null;
if (selected && !languages.includes(selected)) throw Error('Unknown yakiniku language: ' + selected);
const e = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const entries = JSON.parse(fs.readFileSync(path.join(root,'data/yakiniku/entries.json'),'utf8'));
for (const lang of selected ? [selected] : languages) {
  const [metaTitle,description] = entries[lang];
  const {skipLink} = JSON.parse(fs.readFileSync(path.join(root,'data/oden/'+lang+'.json'),'utf8'));
  const copy = {metaTitle,description,skipLink};
  const prefix = lang === 'ja' ? '' : '../';
  const file = (lang==='ja'?'':lang+'/')+'yakiniku.html';
  const fragment = fs.readFileSync(path.join(root,'data/yakiniku/'+lang+'.inc'),'utf8').replaceAll('assets/grill.webp',prefix+'images/yakiniku/grill.webp');
  const doc = new JSDOM(fragment).window.document;
  const hero = doc.querySelector('.food-hero');
  const heroAlt = hero.querySelector('img').alt;
  const article = doc.querySelector('article');
  article.id = 'yakiniku-content';
  const heroHTML = hero.outerHTML, bodyMain = article.outerHTML;
  doc.defaultView.close();
  const shellFile = lang === 'ja' ? 'castles.html' : `${lang}/foods.html`;
  const shellDom = new JSDOM(readSiteSource(root, shellFile), {url: origin + '/' + shellFile, runScripts: 'outside-only'});
  const shell = shellDom.window.document;
  if (!shell.querySelector('.topbar')) {
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared-data.js'), 'utf8'));
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared.js'), 'utf8'));
  }
  const menu = shell.createElement('div');
  menu.className = 'lang-switch';
  menu.innerHTML = languages.map(code => `<a lang="${code}" href="${prefix}${code === 'ja' ? '' : code + '/'}yakiniku.html?lang=${code}"${code === lang ? ' aria-current="page"' : ''}>${editions[code].label}</a>`).join('');
  const oldMenu = shell.querySelector('.article-lang-menu,.lang-switch,.guide-lang-menu');
  if (oldMenu) oldMenu.replaceWith(menu);
  else shell.querySelector('.topbar').append(menu);
  const parts = Object.fromEntries(['.topbar', '.spot-page-rail', '.content-rail-section', 'footer'].map(selector => [selector, shell.querySelector(selector)?.outerHTML || '']));
  shellDom.window.close();

  const alternates = [...languages.map(code => [code, `${code === 'ja' ? '' : code + '/'}yakiniku.html`]), ['x-default', 'en/yakiniku.html']]
    .map(([code, route]) => `<link rel="alternate" hreflang="${code}" href="${origin}/${route}">`)
    .join('\n');
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><title>${e(copy.metaTitle)}</title><meta name="description" content="${e(copy.description)}"><link rel="canonical" href="${origin}/${file}">${alternates}<meta property="og:title" content="${e(copy.metaTitle)}"><meta property="og:description" content="${e(copy.description)}"><meta property="og:url" content="${origin}/${file}"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${origin}/images/yakiniku/grill.webp"><meta property="og:image:alt" content="${e(heroAlt)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${prefix}favicon.ico">${['style.css', 'castles.css', 'foods.css', 'everyday-related.css', 'donburi.css', 'yakiniku.css', 'article-locales.css'].map(asset => `<link rel="stylesheet" href="${prefix + asset}?v=${assetVersion(asset)}">`).join('')}${lang === 'ja' ? `<script src="language-router.js?v=${assetVersion('language-router.js')}"></script>` : ''}${ANALYTICS.withEmbeddedGuard}`;
  let html = `<!doctype html>\n<html lang="${lang}"><head>${head}</head><body id="top" class="spot-page spot-page-utility foods-page don-page don-product yakiniku-page${lang === 'ja' ? '' : ' don-en'}" data-article-localized="" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix || './'}" data-spot-page-shared-route="yakiniku.html"><a class="skip-link" href="#yakiniku-content">${e(copy.skipLink)}</a>${parts['.topbar']}<main>${heroHTML}<div class="spot-page-shell">${parts['.spot-page-rail']}${bodyMain}</div>${odenRelatedHTML(lang)}${parts['.content-rail-section']}</main>${parts.footer}<script defer src="${prefix}article-locales.js?v=${assetVersion('article-locales.js')}"></script><script src="${prefix}donburi.js?v=${assetVersion('donburi.js')}"></script></body></html>\n`;
  html = enhanceContentHead(withLocaleRegistry(html, prefix), file, root, {lang}).replace(/^[\t ]+$/gm, '');
  const target = path.join(root, file);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Yakiniku edition stale: ' + file);
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, html);
  }
}
console.log(`Yakiniku: ${check ? 'checked' : 'generated'} ${selected || languages.join(', ')}.`);
