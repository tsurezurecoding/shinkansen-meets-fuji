import {yakinikuStoryCard} from './shared/yakiniku-entry.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {assetVersion} from './shared/asset-version.mjs';
import {enhanceContentHead} from './shared/content-metadata.mjs';
import {readSiteSource} from './shared/site-chrome.mjs';
import {withLocaleRegistry, languages, editions} from './shared/locales.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {donburiRelatedHTML} from './shared/everyday-related.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://www.michikusa-travel.com';
const check = process.argv.includes('--check');
const selected = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : null;
if (selected && !languages.includes(selected)) throw Error('Unknown yakitori language: ' + selected);
const e = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const names = [
  ['ねぎま','Negima','はさみ Hasami'], ['つくね','Tsukune'], ['もも','Momo','み Mi'],
  ['かわ','Kawa'], ['砂肝','Sunagimo','ずり Zuri / 砂ずり Sunazuri'], ['ぼんじり','Bonjiri'],
  ['ささみ','Sasami'], ['なんこつ','Nankotsu'], ['ハツ','Hatsu','こころ Kokoro']
];
const ids = ['pick','guide','taste','order','night'];
function buildMain(c, lang, prefix) {
  const ja = lang === 'ja';
  const dir = prefix + 'images/yakitori/';
  const [p,g,t,o,n] = ids.map(id => c.text['#'+id]);
  const h = c.text['.food-hero-copy'];
  const link = (str,url) => {
    if (!/\[\[.+?\]\]/.test(str)) throw Error(lang+' missing link '+url);
    return e(str).replace(/\[\[(.*?)\]\]/, '<a href="'+url+'">$1</a>');
  };
  function photo(i,caption) {
    const [file,w,height] = [['hero-yakitori',1200,705],['scallions',935,552],['night',1672,941]][i];
    const src = dir+file+'.webp';
    return `<figure class="${i===1?'topping':''}"><button class="don-photo" type="button" data-photo="${src}" aria-label="${e(c.zoom+' · '+c.photos[i])}"><img src="${src}" width="${w}" height="${height}" alt="${e(c.photos[i])}" ${i?'loading="lazy"':'fetchpriority="high"'}></button><figcaption>${e(caption)} <span class="don-credit">${e(i===2?c.ai:c.credit+' · michikusa')}</span></figcaption></figure>`;
  }
  const chunk = str => ja ? str.split(/(?<=、|鶏肉を|刺して焼く、|選ぶと、|三本と)/).map(s=>'<span class="copy-chunk">'+e(s)+'</span>').join('') : e(str);
  const heroHTML = `<header class="food-hero"><div class="food-hero-inner">
<div class="food-hero-copy"><p class="food-hub-back"><a href="${ja?'en/everyday-japan.html?lang=en':'everyday-japan.html'}">← ${e(c.backLabel)}</a></p>
<p class="don-eyebrow">${e(h[0])} <span>YAKITORI</span></p><h1>${e(h[1])}</h1>
<p class="don-lead">${chunk(h[2])}</p><p class="don-intro">${e(h[3])}</p><p class="don-intro">${e(h[4])}</p>
<a class="don-primary" href="#pick">${e(h[5])} <span aria-hidden="true">↓</span></a></div>${photo(0,c.heroCaption)}</div></header>`;
  const section = (i,a,body,lead='') => `<section id="${ids[i]}" class="don-wrap don-section" aria-labelledby="${ids[i]}-title">
<div class="don-section-heading"><p class="don-eyebrow">${e(a[0])}</p><h2 id="${ids[i]}-title">${chunk(a[1])}</h2>${lead?'<p>'+lead+'</p>':''}</div>
${body}</section>`;
  const card = ([title,note,detail],i) => {
    const [jp,romaji,alias]=names[i];
    const picture = i===1 ? `<img class="dish" src="${dir}tsukune.webp" width="322" height="322" alt="">` :
      `<span class="dish" aria-hidden="true" style="background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></span>`;
    return `<div data-name="${jp}" data-note="${e(note)}">${picture}<div><h3><span>${e(title)}</span> <small>${ja?'':jp+' · '}${romaji}</small></h3>${alias?'<p class="menu-names">'+e(c.otherName)+' · '+alias+'</p>':''}<p>${e(detail)}</p></div></div>`;
  };
  const bodyMain = `<article id="yakitori-content" class="spot-page-article don-article food-article">
<nav class="food-chapters" aria-label="${e(c.tocAria)}">${c.chapters.map((label,i)=>'<a href="#'+ids[i]+'"><span>0'+(i+1)+'</span>'+e(label)+'</a>').join('')}</nav>
${section(0,p,`<div class="choices" role="group" aria-label="${e(c.group)}">${p.slice(3,8).map((label,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+e(label)+'</button>').join('')}</div>
<div aria-live="polite" aria-atomic="true"><div class="trio" id="result" data-salt="${e(c.salt)}" data-sauce="${e(c.sauce)}"></div>
<p class="credit" data-mixed="${e(c.mixed)}" data-ai="${e(c.ai)}"></p>
<div class="slip"><p class="don-eyebrow">${e(p[8])}</p><p id="phrase" lang="ja"></p><small>${e(p[9])}</small></div></div>`,chunk(p[2]))}
${section(1,g,`<div id="catalog">${c.skewers.map(card).join('\n')}</div>
<p class="don-prose">${link(g[3],'https://www.daikichi.co.jp/menu/yakitori/')}</p><p class="credit">${e(c.mixed)}</p>`,e(g[2]))}
${section(2,t,`<div class="pair">${[2,4].map(i=>'<div><b>'+e(t[i])+' <small>'+(i===2?'SHIO':'TARE')+'</small></b><p>'+e(t[i+1])+'</p></div>').join('')}</div>
<p class="don-prose">${e(t[6])}</p>${photo(1,t[7])}<p class="don-prose">${e(t[8])}</p>`)}
${section(3,o,`<dl class="say">${[2,4,6].map(i=>'<dt>'+e(o[i])+'</dt><dd>'+e(o[i+1])+'</dd>').join('')}</dl>
<p class="don-prose">${link(o[8],'https://torikizoku.co.jp/menu/yakitori/')}</p>`)}
${section(4,n,`${photo(2,n[2])}<dl class="say">${['tokyo','nagoya','kyoto','osaka'].map((id,i)=>{
    const url=['https://www.gotokyo.org/en/spot/63/index.html','https://www.nagoya-info.jp/feature/detail/167/'][i];
    return '<dt id="'+id+'">'+e(n[3+i*2])+'</dt><dd>'+(url?link(n[4+i*2],url):e(n[4+i*2]))+'</dd>';
  }).join('')}</dl><div class="again"><a href="#pick">${e(n[11])} ↑</a></div>`)}
</article>`;
  return {heroHTML,bodyMain,heroAlt:c.photos[0]};
}

for (const lang of selected ? [selected] : languages) {
  const copy = JSON.parse(fs.readFileSync(path.join(root, `data/yakitori/${lang}.json`), 'utf8'));
  if (copy.lang !== lang) throw Error('Yakitori copy language mismatch: ' + lang);
  const prefix = lang === 'ja' ? '' : '../';
  const file = lang === 'ja' ? 'yakitori.html' : `${lang}/yakitori.html`;
  const { heroHTML, bodyMain, heroAlt } = buildMain(copy, lang, prefix);

  const shellFile = lang === 'ja' ? 'castles.html' : `${lang}/foods.html`;
  const shellDom = new JSDOM(readSiteSource(root, shellFile), {url: origin + '/' + shellFile, runScripts: 'outside-only'});
  const shell = shellDom.window.document;
  if (!shell.querySelector('.topbar')) {
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared-data.js'), 'utf8'));
    shellDom.window.eval(fs.readFileSync(path.join(root, 'spot-page-shared.js'), 'utf8'));
  }
  const menu = shell.createElement('div');
  menu.className = 'lang-switch';
  menu.innerHTML = languages.map(code => `<a lang="${code}" href="${prefix}${code === 'ja' ? '' : code + '/'}yakitori.html?lang=${code}"${code === lang ? ' aria-current="page"' : ''}>${editions[code].label}</a>`).join('');
  const oldMenu = shell.querySelector('.article-lang-menu,.lang-switch,.guide-lang-menu');
  if (oldMenu) oldMenu.replaceWith(menu);
  else shell.querySelector('.topbar').append(menu);
  const parts = Object.fromEntries(['.topbar', '.spot-page-rail', '.content-rail-section', 'footer'].map(selector => [selector, shell.querySelector(selector)?.outerHTML || '']));
  shellDom.window.close();

  const alternates = [...languages.map(code => [code, `${code === 'ja' ? '' : code + '/'}yakitori.html`]), ['x-default', 'en/yakitori.html']]
    .map(([code, route]) => `<link rel="alternate" hreflang="${code}" href="${origin}/${route}">`)
    .join('\n');
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><title>${e(copy.metaTitle)}</title><meta name="description" content="${e(copy.description)}"><link rel="canonical" href="${origin}/${file}">${alternates}<meta property="og:title" content="${e(copy.metaTitle)}"><meta property="og:description" content="${e(copy.description)}"><meta property="og:url" content="${origin}/${file}"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:image" content="${origin}/images/yakitori/hero-yakitori.webp"><meta property="og:image:alt" content="${e(heroAlt)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${prefix}favicon.ico">${['style.css', 'castles.css', 'foods.css', 'everyday-related.css', 'donburi.css', 'yakitori.css', 'article-locales.css'].map(asset => `<link rel="stylesheet" href="${prefix + asset}?v=${assetVersion(asset)}">`).join('')}${lang === 'ja' ? `<script src="language-router.js?v=${assetVersion('language-router.js')}"></script>` : ''}${ANALYTICS.withEmbeddedGuard}`;
  let html = `<!doctype html>\n<html lang="${lang}"><head>${head}</head><body id="top" class="spot-page spot-page-utility foods-page don-page don-product yk-page${lang === 'ja' ? '' : ' don-en'}" data-article-localized="" data-spot-page-shared-lang="${lang}" data-spot-page-shared-root="${prefix || './'}" data-spot-page-shared-route="yakitori.html"><a class="skip-link" href="#yakitori-content">${e(copy.skipLink)}</a>${parts['.topbar']}<main>${heroHTML}<div class="spot-page-shell">${parts['.spot-page-rail']}${bodyMain}</div>${donburiRelatedHTML(lang).replace('</nav>',yakinikuStoryCard(lang,prefix)+'</nav>')}${parts['.content-rail-section']}</main>${parts.footer}<dialog class="don-lightbox" aria-labelledby="don-photo-caption"><button class="don-close" type="button" aria-label="${e(copy.closePhoto)}">×</button><img alt=""><p id="don-photo-caption"></p></dialog><script defer src="${prefix}article-locales.js?v=${assetVersion('article-locales.js')}"></script><script src="${prefix}donburi.js?v=${assetVersion('donburi.js')}"></script><script defer src="${prefix}yakitori.js?v=${assetVersion('yakitori.js')}"></script></body></html>\n`;
  html = enhanceContentHead(withLocaleRegistry(html, prefix), file, root, {lang}).replace(/^[\t ]+$/gm, '');
  const target = path.join(root, file);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== html) throw Error('Yakitori edition stale: ' + file);
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, html);
  }
}
console.log(`Yakitori: ${check ? 'checked' : 'generated'} ${selected || languages.join(', ')}.`);
