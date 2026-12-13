import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {JSDOM} from 'jsdom';
import {SPOT_AD_PLACEMENTS,withSpotAdvertising} from './shared/spot-ad-placements.mjs';
import {SPOTS,spotPageHTML,planSpotPage,finalPageOutput} from './generate-spot-pages.mjs';
import {withPageAndroidAppInvite} from './shared/android-app-invite.mjs';
import {readSiteSource,finalizeSiteChrome} from './shared/site-chrome.mjs';
const source=fs.readFileSync('spot-adsense.js','utf8');
function harness({url='https://www.michikusa-travel.com/spots/kakegawa.html',position='before-map',lang='ja',id='kakegawa',map=true,embedded=false,native=false,iframe=false,ready=false,viewportWidth=1280,boxWidth=728}={}) {
 const config={version:1,spot:'kakegawa',lang:'ja',client:'ca-pub-5756673901202661',slot:'6439684093',position};
 const dom=new JSDOM('<!doctype html><body data-spot-page-shared-lang="'+lang+'" data-spot-page-shared-id="'+id+'"><script type="application/json" id="mado-spot-ad-config">'+JSON.stringify(config)+'</script><article class="spot-page-article"><section class="story">Story</section>'+(map?'<section class="spot-static-map"><button>Map control</button></section>':'')+'<section class="guide">Guide</section></article>',{url});
 const observers=[];let resolveReady;const root={document:dom.window.document,location:new URL(url),MADO_EMBEDDED_WEB:embedded,Capacitor:{isNativePlatform:()=>native},innerWidth:viewportWidth,matchMedia:q=>({matches:q==='(max-width: 767px)'?viewportWidth<768:false})};root.self=root;root.top=iframe?{}:root;
 root.IntersectionObserver=class {constructor(callback,options){this.callback=callback;this.options=options;observers.push(this);}observe(node){this.node=node;}disconnect(){this.disconnected=true;}};
 if(ready)root.MADO_SPOT_PAGE_READY=new Promise(resolve=>{resolveReady=resolve;});
 dom.window.HTMLElement.prototype.getBoundingClientRect=function(){return {width:boxWidth};};
 const run=()=>vm.runInNewContext(source,{window:root});run();
 return {root,doc:root.document,observers,run,resolveReady,intersect:()=>observers[0]?.callback([{isIntersecting:true}]),sdk:()=>root.document.querySelectorAll('script[src*="adsbygoogle.js"]').length};
}
test('only the selected Japanese articles have one matching placement in their final HTML', () => {
 const spots = ['genki-sign', 'hikone-castle', 'hinataoka', 'kakegawa', 'kiyosu', 'solar-ark'];
 assert.deepEqual(Object.keys(SPOT_AD_PLACEMENTS).sort(), spots.map(spot => 'ja/' + spot));
 const original = '<body>article</body>';
 for (const spot of spots) {
   const html = withSpotAdvertising(original, spot, 'ja');
   assert.equal(withSpotAdvertising(html, spot, 'ja'), html);
   assert.ok(html.endsWith('<!-- SPOT_ADSENSE_END -->\n</body>'));
   assert.ok(!html.includes('site-runtime-loader.js'));
   const plan = planSpotPage(spot, 'ja', {requireExisting:true, preserveHead:true});
   const final = finalPageOutput(plan.outputPath, plan.generatedHTML);
   assert.equal(fs.readFileSync(plan.outputPath, 'utf8'), final, spot);
   const configs = [...final.matchAll(/<script id="mado-spot-ad-config" type="application\/json">([^<]+)<\/script>/g)];
   assert.equal(configs.length, 1, spot);
   assert.deepEqual(JSON.parse(configs[0][1]), {version:1, spot, lang:'ja', client:'ca-pub-5756673901202661', position:'before-map', slot:'6439684093'});
   assert.equal((final.match(/src="\.\.\/spot-adsense\.js\?/g) || []).length, 1, spot);
   for (const lang of ['en', 'fr']) assert.equal(withSpotAdvertising(original, spot, lang), original);
   assert.ok(!planSpotPage(spot, 'en').generatedHTML.includes('mado-spot-ad-config'));
 }
 for (const spot of ['fuji', 'ibuki', '727-board']) assert.equal(withSpotAdvertising(original, spot, 'ja'), original);
});
test('Kakegawa keeps the same ad and loader order through both generation paths', () => {
 const file = 'spots/kakegawa.html';
 const source = spotPageHTML(SPOTS.find(spot => spot.id === 'kakegawa'), 'ja');
 const advertise = html => withSpotAdvertising(html, 'kakegawa', 'ja');
 const invite = html => withPageAndroidAppInvite(html, file);
 const spot = planSpotPage('kakegawa', 'ja');
 const final = finalPageOutput(spot.outputPath, spot.generatedHTML);
 assert.equal(invite(final), final, 'the full build leaves the committed spot output intact');
 assert.equal(finalPageOutput(spot.outputPath, advertise(invite(source))), final);
 assert.equal(finalPageOutput(spot.outputPath, invite(advertise(source))), final);
 assert.equal(advertise(final), final);

 const dom = new JSDOM(final);
 try {
   const document = dom.window.document;
   const config = document.querySelector('#mado-spot-ad-config');
   assert.equal(JSON.parse(config.textContent).slot, '6439684093');
   const ad = config.nextElementSibling;
   assert.match(ad.getAttribute('src'), /^\.\.\/spot-adsense\.js\?v=[a-f\d]{8}$/);
   assert.ok(ad.defer);
   assert.equal(ad.nextElementSibling, document.body.lastElementChild);
   assert.match(ad.nextElementSibling.getAttribute('src'), /^\.\.\/site-runtime-loader\.js\?v=[a-f\d]{8}$/);
 } finally {
   dom.window.close();
 }
});
 test('reserves the slot before the map and defers all Google work to proximity',()=>{
 const h=harness();assert.equal(h.doc.querySelector('.spot-static-map').previousElementSibling.id,'mado-spot-ad');
 assert.equal(h.sdk(),0);assert.equal(h.root.adsbygoogle,undefined);assert.equal(h.observers[0].options.rootMargin,'300px 0px');
 h.intersect();h.intersect();assert.equal(h.sdk(),1);assert.equal(h.root.adsbygoogle.length,1);assert.equal(h.observers[0].disconnected,true);
 h.run();assert.equal(h.doc.querySelectorAll('#mado-spot-ad').length,1);assert.equal(h.sdk(),1);
 const unit=h.doc.querySelector('.spot-ad-unit');
 assert.equal(unit.getAttribute('data-ad-format'),null);
 assert.equal(unit.getAttribute('data-full-width-responsive'),'false');
 unit.setAttribute('data-ad-status','unfilled');unit.style.display='none';
 assert.ok(h.doc.querySelector('style').textContent.includes('.spot-ad-space{min-height:250px}'));
 assert.ok(h.doc.querySelector('style').textContent.includes('.spot-ad-space{min-height:90px}'));
 assert.equal(h.doc.querySelector('.spot-static-map button').textContent,'Map control');
});
test('mobile viewports enable full-width auto-height responsive mode on pilot spot slots',()=>{
 const m=harness({viewportWidth:390,boxWidth:354});
 m.intersect();
 const unit=m.doc.querySelector('.spot-ad-unit');
 assert.equal(unit.getAttribute('data-ad-format'),'auto');
 assert.equal(unit.getAttribute('data-full-width-responsive'),'true');
 assert.ok(m.doc.querySelector('style').textContent.includes('.spot-ad-unit{display:block;width:100%}'));
});
test('position changes use the same implementation and missing anchors make no requests',()=>{
 let h=harness({position:'after-map'});assert.equal(h.doc.querySelector('.spot-static-map').nextElementSibling.id,'mado-spot-ad');
 h=harness({position:'article-end',map:false});assert.equal(h.doc.querySelector('article').lastElementChild.id,'mado-spot-ad');
 for(const options of [{map:false},{position:'unknown'}]){h=harness(options);assert.equal(h.doc.querySelector('#mado-spot-ad'),null);assert.equal(h.sdk(),0);}
});
test('previews never request Google and native, iframe, language or spot mismatch never mount',()=>{
 for(const url of ['http://127.0.0.1:8893/spots/kakegawa.html','file:///C:/app/spots/kakegawa.html','https://preview.example/spots/kakegawa.html','https://www.michikusa-travel.com/en/spots/kakegawa.html']){
  const h=harness({url});h.intersect();assert.equal(h.sdk(),0);assert.equal(h.root.adsbygoogle,undefined);
 }
 for(const options of [{embedded:true},{native:true},{iframe:true},{lang:'en'},{id:'fuji'}]){const h=harness(options);assert.equal(h.doc.querySelector('#mado-spot-ad'),null);assert.equal(h.sdk(),0);}
});
test('mount waits for article rendering and does not gate the article ready promise',async()=>{
 const h=harness({ready:true});assert.equal(h.doc.querySelector('#mado-spot-ad'),null);h.resolveReady();await h.root.MADO_SPOT_PAGE_READY;await Promise.resolve();assert.ok(h.doc.querySelector('#mado-spot-ad'));assert.equal(h.sdk(),0);
});
test('privacy source outputs agree in both languages and disclose the expanded scope',()=>{
 for(const file of ['privacy.html','en/privacy.html']){const html=fs.readFileSync(file,'utf8');assert.equal(finalizeSiteChrome(readSiteSource(process.cwd(),file),file,process.cwd()),html);for(const s of ['AdSense','myadcenter.google.com','aboutads.info/choices/'])assert.ok(html.includes(s));}
 const japanese=fs.readFileSync('privacy.html','utf8');
 assert.ok(japanese.includes('一部のスポットページ'));
 assert.ok(japanese.includes('selected spot pages use Google AdSense'));
 assert.equal((japanese.match(/aboutads.info\/choices\//g)||[]).length,2);
 assert.ok(japanese.includes('2026年11月17日'));
 for(const file of ['privacy.html','en/privacy.html'])assert.ok(fs.readFileSync(file,'utf8').includes('November 17, 2026'));
});
