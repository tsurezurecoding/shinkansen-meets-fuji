import { withFeatureMedia } from './shared/feature-media.mjs';
import {composeStory,sortControls} from './shared/story-layout.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {readSiteSource,finalizeSiteChrome} from './shared/site-chrome.mjs';
import {assetVersion} from './shared/asset-version.mjs';
import {ANALYTICS} from './shared/feature-page.mjs';
import {enhanceContentHead} from './shared/content-metadata.mjs';
import {withUtilityLocales} from './shared/utility-locales.mjs';
import {supported,editions,stripEdition,withLocaleRegistry} from './shared/locales.mjs';
import {STORY_SLUGS,STORY_ROUTES,STORY_LANGUAGES,STORY_MEDIA,storyFile,storyAsset,storyCopy,localizedStoryRoute,escapeHTML as e,withStoryWindowLinks} from './shared/story-window.mjs';
import {resolveStoryMarkup,editorialRelated} from './shared/story-editorial.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const origin='https://www.michikusa-travel.com/';
const check=process.argv.includes('--check');
const requested=process.argv.includes('--lang')?process.argv[process.argv.indexOf('--lang')+1]:null;
if(requested&&!STORY_LANGUAGES.includes(requested))throw Error('Unknown story language '+requested);
const langs=requested?[requested]:STORY_LANGUAGES;
let changed=0;
function write(file,text){const dest=path.join(root,file);if(fs.existsSync(dest)&&fs.readFileSync(dest,'utf8')===text)return;if(check)throw Error('Story output stale: '+file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,text);changed++;}
const names={ja:'日本語',en:'English','zh-Hant':'繁體中文',fr:'Français',de:'Deutsch',es:'Español','zh-Hans':'简体中文',ko:'한국어',it:'Italiano',th:'ไทย'};
const text=value=>e(value).replaceAll('\n','<br>');
const fill=(value,name)=>e(value.replaceAll('{name}',name));
function title(value,lang){if(lang!=='ja')return e(value).replace(/(?:搖曳露營|摇曳露营)△|โทริยามะ/g,word=>`<span class="story-work-title">${word}</span>`);const chunks={'シンカリオンと新幹線':['シンカリオンと','新幹線'],'物語の主役に会う旅':['物語の主役に','会う旅'],'鳥山明が暮らした清須':['鳥山明が','暮らした清須'],'世界の冒険を描いた日常':['世界の冒険を','描いた日常'],'ゆるキャン△と浜名湖':['ゆるキャン△と','浜名湖'],'車窓からつながる物語':['車窓から','つながる物語']};return value.split('|').map(line=>`<span class="title-line">${(chunks[line]||[line]).map(s=>`<span class="copy-chunk">${e(s)}</span>`).join('')}</span>`).join('');}
function chrome(lang,route,prefix){
  const sourceFile=(lang==='ja'?'':lang+'/')+'zukan.html';
  const dom=new JSDOM(readSiteSource(root,sourceFile),{url:origin+sourceFile}),doc=dom.window.document;
  const header=doc.querySelector('header.topbar'),footer=doc.querySelector('footer.footer');
  if(!header||!footer)throw Error('Missing established chrome for '+lang);
  const oldMenu=header.querySelector('.lang-switch,.guide-lang-menu');
  const menuLabel=oldMenu?.querySelector('summary')?.getAttribute('aria-label')||(lang==='ja'?'言語を選ぶ':'Choose language');
  oldMenu?.remove();
  for(const el of [header,footer])for(const a of el.querySelectorAll('a[href]')){const url=new URL(a.getAttribute('href'),doc.baseURI);if(url.origin===new URL(origin).origin)a.setAttribute('href',prefix+url.pathname.slice(1)+url.search+url.hash);a.removeAttribute('aria-current');}
  header.insertAdjacentHTML('beforeend',`<details class="guide-lang-menu utility-lang-menu"><summary aria-label="${e(menuLabel)}">${names[lang]}</summary><div class="guide-lang-options">${STORY_LANGUAGES.filter(l=>supported(route).includes(l)).map(l=>`<a lang="${l}" hreflang="${l}" href="${prefix}${localizedStoryRoute(route,l)}${l==='ja'?'?lang=ja':''}"${l===lang?' aria-current="page"':''}>${names[l]}</a>`).join('')}</div></details>`);
  const value={header:header.outerHTML,footer:footer.outerHTML};dom.window.close();return value;
}
// Use the same localized, shared route rail as Everyday Japan. Story pages
// sit one directory deeper than the feature at the language root.
function storyRail(lang) {
 const source=readSiteSource(root,(lang==='ja'?'':lang+'/')+'yakitori.html');
 const rail=source.match(/<aside class="spot-page-rail"[^>]*>[\s\S]*?<\/aside>/)?.[0];
 if(!rail)throw Error('Missing shared route rail for '+lang);
 return rail.replace(/(href|src)="(?![a-z]+:|[/#])/gi,'$1="../');
}
function mapMarkup(copy,prefix){
 const points=[[487.9233,682.1618,517.9233,617.1618],[474.774,197.5795,506.774,127.5795],[540.2701,330.8844,574.2701,335.8844]];
 const label=(value,x,y,width,size,weight='normal')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}"${value.length>width/size*1.85?` textLength="${width}" lengthAdjust="spacingAndGlyphs"`:''}>${e(value)}</text>`;
 return `<svg class="story-map-visual" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1113 822" role="img" aria-label="${e(copy.map.title)}"><image href="${prefix}images/story-window/yuru-map-base.png" width="1113" height="822"/><g font-family="system-ui,sans-serif" fill="#16283a"><rect x="18" y="18" width="780" height="54" rx="9" fill="#fffdf8" fill-opacity=".94"/>${label(copy.map.title,35,54,746,28,'bold')}${points.map(([x,y,bx,by],i)=>`<path d="M${x} ${y} L${bx} ${by+30}" stroke="#933d22" stroke-width="3"/><rect x="${bx}" y="${by}" width="410" height="72" rx="9" fill="#fffdf8" fill-opacity=".96" stroke="#b5775c" stroke-width="1.5"/>${label(copy.map.stops[i].name,bx+15,by+29,380,22,'bold')}${label(copy.map.stops[i].detail,bx+15,by+55,380,16)}<circle cx="${x}" cy="${y}" r="28" fill="#a83c20" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y+12}" text-anchor="middle" font-size="38" fill="#fff" font-weight="bold">${i+1}</text>`).join('')}<rect x="18" y="770" width="1077" height="36" rx="5" fill="#fffdf8" fill-opacity=".95"/>${label(copy.map.footer+' · © OpenStreetMap contributors',30,794,1050,16)}</g></svg>`;
}
const covers = {
 ja:['物語一覧へ','作品から選ぶ','全6作品','映画で見た川。リンが眺めた湖。','あの物語の続きを、新幹線の窓から。','浜名湖・弁天島','トリミング'],
 en:['All stories','Choose a story','6 stories','A river from a film. The lake Rin watched.','See where the story goes from your train window.','Bentenjima, Lake Hamana','cropped'],
 de:['Alle Geschichten','Geschichte auswählen','6 Geschichten','Ein Fluss aus dem Kino. Der See, auf den Rin blickte.','Am Zugfenster geht die Geschichte weiter.','Bentenjima am Hamana-See','Ausschnitt'],
 es:['Todas las historias','Elige una historia','6 historias','Un río de película. El lago que contempló Rin.','La historia continúa al otro lado de la ventanilla.','Bentenjima, lago Hamana','recorte'],
 fr:['Toutes les histoires','Choisir une histoire','6 histoires','Un fleuve vu au cinéma. Le lac que contemplait Rin.','La suite se dessine à la fenêtre du train.','Bentenjima, lac Hamana','recadrage'],
 it:['Tutte le storie','Scegli una storia','6 storie','Un fiume visto al cinema. Il lago che Rin ammirava.','La storia continua fuori dal finestrino.','Bentenjima, lago Hamana','ritaglio'],
 ko:['이야기 목록','작품으로 고르기','총 6편','영화에서 본 강. 린이 바라본 호수.','신칸센 차창 너머로 이야기가 이어집니다.','하마나호 벤텐지마','일부 자름'],
 th:['เรื่องทั้งหมด','เลือกตามผลงาน','6 เรื่อง','แม่น้ำที่เห็นในหนัง ทะเลสาบที่รินเฝ้ามอง','ติดตามเรื่องราวต่อจากหน้าต่างชินคันเซ็น','เบ็นเท็นจิมะ ทะเลสาบฮามานะ','ครอปภาพ'],
 'zh-Hant':['回到故事列表','按作品選擇','共6部','電影裡的河流，凜眺望的湖泊。','從新幹線的車窗，讀下去。','濱名湖・弁天島','裁切'],
 'zh-Hans':['返回故事列表','按作品选择','共6部','电影里的河流，凛眺望的湖泊。','从新干线的车窗，读下去。','滨名湖・弁天岛','裁剪']
};
function shelf(copy,lang,prefix){
 const [,choose,count,line1,line2,place,crop]=covers[lang];
 const cards=JSDOM.fragment(STORY_SLUGS.map(id=>resolveStoryMarkup(copy.stories[id].cardMarkup,lang,prefix).replace('<li ', '<li id="'+id+'" ')).join(''));
 const credit=cards.querySelector('#yurucamp .story-card-credit').innerHTML+' ('+crop+')';
 const posters=STORY_SLUGS.map(id=>{
  const card=cards.getElementById(id);
  const get=selector=>card.querySelector(selector);
  const image=get('img');
  image.sizes='(max-width:700px) 89vw, (max-width:990px) 44vw, 370px';
  image.removeAttribute('class');
  if(id==='dragonball'){
   image.removeAttribute('srcset');
   image.src=prefix+'images/story-window/display/20261107_kiyosu-castle_5194_michikusa-1440.webp';
   image.alt='';
  }
  const by=id==='yurucamp'?credit:id==='dragonball'?cards.querySelector('#godzilla .story-card-credit').innerHTML:get('.story-card-credit').innerHTML;
  return `<article id="${id}" class="story-card"><a class="poster" href="${id}.html"><div class="scene">${image.outerHTML}</div><div class="caption"><small>0${STORY_SLUGS.indexOf(id)+1}　／　${get('.story-place').innerHTML}</small><strong>${get('.story-card-work').innerHTML}</strong>${get('h3').outerHTML}<span aria-hidden="true">→</span></div></a><div class="cr">${by}</div></article>`;
 }).join('');
 return `<header class="cover"><div class="cover-inner"><div class="label">STORIES FROM THE WINDOW</div><h1>${lang==='ja'?'車窓から<br>つながる物語':title(copy.series.name,lang)}</h1><p>${e(line1)}<br>${e(line2)}</p><a class="pick" href="yurucamp.html">${lang==='ja'?'浜名湖の夕日をたどる':cards.querySelector('#yurucamp h3').innerHTML} →</a></div><div class="byline">${e(place)}　${credit}</div></header><section class="shelf"><div class="shelf-head"><h2>${lang==='ja'?'六つの物語':e(count)}</h2>${sortControls(lang)}</div><div class="posters index-story-grid">${posters}</div></section>`;
}
function bodyHTML(lang,slug,copy,prefix){
 const src=fs.readFileSync(path.join(root,'data/story-window',lang,slug+'.html'),'utf8');
 const match=src.match(/<article class="spot-page-article">([\s\S]*?)<\/article>/);if(!match)throw Error('Missing article '+lang+'/'+slug);
 let body=match[1].replace(/<details class="chapter-menu">[\s\S]*?<\/details>/g,'');
 if(lang!=='ja'&&/copy-chunk/.test(body))throw Error('Japanese wrapping in '+lang+'/'+slug);
 const dom=new JSDOM('<body>'+resolveStoryMarkup(body,lang,prefix)+'</body>',{url:origin+storyFile(lang,slug)}),doc=dom.window.document;
 for(const el of doc.querySelectorAll('[src],[href]'))for(const attr of ['src','href']){let value=el.getAttribute(attr);if(!value||value.startsWith('#'))continue;if(/^assets\//.test(value)){el.setAttribute(attr,prefix+storyAsset(value.slice(7)));continue;}if(!/^https?:\/\/(?:www\.)?michikusa-travel\.com\//.test(value))continue;const url=new URL(value);const route=stripEdition(url.pathname.slice(1)),available=supported(route),targetLang=available.includes(lang)?lang:available.includes('en')?'en':available[0],target=localizedStoryRoute(route+url.search+url.hash,lang);if(fs.existsSync(path.join(root,target.split(/[?#]/)[0]))){el.setAttribute(attr,prefix+target);if(targetLang!==lang){el.setAttribute('hreflang',targetLang);if(!/\((?:English|Japanese|EN|JA)\)/.test(el.textContent))el.append(targetLang==='en'?' (English)':targetLang==='ja'?' (Japanese)':` (${targetLang})`);}}}
 if(slug==='yurucamp'){const link=doc.querySelector('.article-map-static a,.article-map-link');if(!link)throw Error('Map missing');link.setAttribute('data-story-map','');link.setAttribute('href',prefix+'images/story-window/yuru-map-base.png');link.innerHTML=mapMarkup(copy,prefix);}
 if(slug==='shinkalion'){
  const train=doc.querySelector('.mecha-car');
  const heading=doc.querySelector('.mecha-heading');
  const screen=doc.querySelector('.mecha-screen');
  const chapter=doc.querySelector('#chapter-train');
  // Place the real train beside its explanation, before the PV comparison.
  const comparison=chapter.querySelectorAll(':scope > h3')[1]?.previousElementSibling;
  if(!train||!heading||!screen||!comparison?.matches('p'))throw Error('Missing train comparison for '+lang);
  comparison.before(train);
  heading.parentElement.classList.add('stage-grid');
  heading.querySelector('.stage-copy').append(heading.querySelector('.stage-deck'));
  heading.replaceWith(heading.querySelector('.stage-copy'));
  screen.replaceWith(screen.querySelector('.stage-video'));
 }
 // Let chapter headings span both prose and supporting media.
 for(const heading of doc.querySelectorAll('.feature-prose > h2')){
  const prose=heading.parentElement;
  const label=heading.previousElementSibling;
  if(label?.matches('.feature-label')){
   prose.before(label,heading);
   prose.normalize();
   const first=prose.firstChild;
   if(first?.nodeType===3)first.data=first.data.replace(/^(?:[ \t]*\n)+/,'\n');
  }
 }
 const kicker=doc.querySelector('.story-stage .stage-kicker');
 if(!kicker)throw Error('Missing story label '+lang+'/'+slug);
 const context=doc.createElement('div');
 context.className='story-context';
 context.innerHTML='<a class="story-back" href="index.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>'+e(covers[lang][0])+'</a>';
 kicker.replaceWith(context);
 context.append(kicker);
 if(slug==='dragonball'){
  const heading=doc.querySelector('#article-title');
  heading.innerHTML=heading.innerHTML.replace(/清須|清须|Kiyosu|기요스|คิโยสุ/,'<em>$&</em>');
 }
 composeStory(doc,lang,slug,covers[lang][6]);
 body=doc.body.innerHTML;dom.window.close();return body;
}
for(const lang of langs){
 const rail=storyRail(lang);
 const copy=storyCopy(root,lang);for(const slug of STORY_SLUGS)if(!copy.stories[slug])throw Error('Story copy missing '+lang+'/'+slug);
 for(const slug of ['index',...STORY_SLUGS]){
  const file=storyFile(lang,slug),route='stories/'+slug+'.html',prefix='../'.repeat(file.split('/').length-1),s=copy.stories[slug],pageTitle=slug==='index'?copy.series.name:s.searchTitle,description=slug==='index'?copy.series.description:s.searchDescription;
  const {header,footer}=chrome(lang,route,prefix);
  let main='';
  if(slug==='index'){
   main=`${shelf(copy,lang,prefix)}<div class="series-content"><section class="series-afterword"><p class="eyebrow">${e(copy.series.afterwordEyebrow)}</p><h2>${e(copy.series.afterwordTitle)}</h2><p>${text(copy.series.afterwordBody)}</p><a class="series-zukan" href="${prefix}${lang==='ja'?'':lang+'/'}zukan.html">${e(copy.series.zukanLink)} →</a></section></div>`;
  }else{
   const body=bodyHTML(lang,slug,copy,prefix);
   const article=body.replace('</header>','</header><div class="spot-page-shell">'+rail+'<div class="story-reading">')+'</div></div>';
   main='<article class="feature-story" aria-labelledby="article-title">'+article+'</article>'+editorialRelated(copy,slug,lang,prefix);
  }
  const styles=['style.css','chrome.css','article-locales.css','utility-locales.css','story-window-article.css',...(slug==='shogun'?['story-window-shogun.css']:[]),...(slug==='yurucamp'?['story-window-map.css']:[]),'story-window.css',...(lang!=='ja'?['story-window-international.css']:[]),'story-window-editorial.css',...(slug==='captain-tsubasa'?['story-window-tsubasa.css']:[])];
  const canonical=origin+file,og=origin+'images/og-shinkansen-window.png';
  const ld={'@context':'https://schema.org','@type':slug==='index'?'CollectionPage':'Article',headline:pageTitle,description,inLanguage:lang,url:canonical,mainEntityOfPage:canonical,publisher:{'@type':'Organization',name:'Michikusa',url:origin}};
  let html=`<!doctype html>\n<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(pageTitle)} | ${e(slug==='index'?(lang==='ja'?'新幹線の窓':'Shinkansen Window'):copy.series.name)}</title><meta name="description" content="${e(description)}"><link rel="canonical" href="${canonical}">${supported(route).map(l=>`<link rel="alternate" hreflang="${l}" href="${origin}${localizedStoryRoute(route,l)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin}${localizedStoryRoute(route,'en')}"><meta property="og:type" content="${slug==='index'?'website':'article'}"><meta property="og:locale" content="${editions[lang].og}"><meta property="og:title" content="${e(pageTitle)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}"><meta property="og:image:alt" content="${e(copy.series.name)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${prefix}favicon.ico">${styles.map(file=>`<link rel="stylesheet" href="${prefix}${file}?v=${assetVersion(file)}">`).join('')}<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<','\\u003c')}</script>${ANALYTICS.withEmbeddedGuard}</head><body class="spot-page spot-reading-layout ${slug==='index'?'series-page story-editorial journal':'story-page story-editorial story-'+slug+' edition '+(slug==='godzilla'?'tokyo':slug==='dragonball'?'kiyosu':'volume '+slug)}${lang!=='ja'?' story-international':''}"><a class="skip-link" href="#main-content">${e(copy.ui.skip)}</a>${header}<main id="main-content">${main}</main>${footer}${slug!=='index'?`<dialog id="photo-dialog" aria-label="${e(copy.ui.photoDialog)}"><button type="button" class="close-photo">${e(copy.ui.closePhoto)} ×</button><div class="photo-dialog-content"><img alt=""></div><p></p></dialog>` : ''}<script src="${prefix}story-window.js?v=${assetVersion('story-window.js')}" data-photo-label="${e(copy.ui.photoDialog)}" data-trailer-label="${e(copy.ui.officialTrailer)}"></script><script src="${prefix}language-router.js?v=${assetVersion('language-router.js')}"></script></body></html>\n`;
  html=withFeatureMedia(withLocaleRegistry(html,prefix),file);
  // The iframe already controls lazy loading. A second lazy boundary inside
  // srcdoc can leave the poster blank, including above the fold.
  html=html.replace(/(https:\/\/i\.ytimg\.com\/vi\/([\w-]+)\/)mqdefault\.jpg&quot; loading=&quot;lazy&quot;/g,
   (_,base,id)=>base+(['K6zQ1qs2hLY','VQfAzBXL1JY','F_1FnUxXk8E'].includes(id)?'maxresdefault':'mqdefault')+'.jpg&quot;');
  write(file,enhanceContentHead(html,file,root));
 }
}
// Refresh only the story card in each existing catalogue. The rest of the
// catalogue remains owned by its existing language pipeline.
for(const lang of langs){
 const file=(lang==='ja'?'':lang+'/')+'zukan.html';
 const source=lang==='ja'?readSiteSource(root,file):fs.readFileSync(path.join(root,file),'utf8');
 write(file,withUtilityLocales(withStoryWindowLinks(source,file,root),file));
}
console.log(`Story window: ${langs.length*(STORY_SLUGS.length+1)} pages; ${changed} outputs changed.`);
