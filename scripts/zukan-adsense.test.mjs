import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chooseReleaseScope} from './release-scope.mjs';
import {readSiteSource,finalizeSiteChrome} from './shared/site-chrome.mjs';
import {withStoryWindowLinks} from './shared/story-window.mjs';
import {amazonCardBlock,stripAmazonCard,AMAZON_CARD_BOX} from './shared/amazon-card.mjs';
import {withUtilityLocales} from './shared/utility-locales.mjs';
const html=fs.readFileSync('zukan.html','utf8');
const marker=/<!-- JA_AMAZON_CARD:START -->[\s\S]*?<!-- JA_AMAZON_CARD:END -->/;
const languages=['en','fr','de','es','it','ko','th','zh-Hans','zh-Hant'];
test('the Japanese catalogue and train pages carry one card in place of the display ad; sources agree',()=>{
 for(const id of ['zukan','start']){
 const page=fs.readFileSync(id+'.html','utf8'),expected=amazonCardBlock(id,AMAZON_CARD_BOX[id]);
 assert.equal((page.match(/data-amazon-card /g)||[]).length,1);
 assert.equal(page.match(marker)[0],expected);
 assert.equal(fs.readFileSync('scripts/templates/site-source/'+id+'.html.tpl','utf8').match(marker)[0],expected);
 assert.ok(!marker.test(stripAmazonCard(page)));
 for(const lang of languages)assert.ok(!fs.readFileSync(lang+'/'+id+'.html','utf8').includes('amazon-card'));
 }
 assert.ok(!html.includes('data-ad-slot='));
 assert.ok(html.indexOf('zukanIntentsTitle')<html.indexOf('JA_AMAZON_CARD:START'));
 assert.ok(html.indexOf('JA_AMAZON_CARD:END')<html.indexOf('id="gallery"'));
 const start=fs.readFileSync('start.html','utf8');
 assert.ok(start.indexOf('id="timeline-calculation-note"')<start.indexOf('JA_AMAZON_CARD:START'));
 assert.ok(start.indexOf('JA_AMAZON_CARD:END')<start.indexOf('content-rail-discovery'));
});
test('narrow release contract selects this dependency set',()=>{
 const files=['zukan.html','privacy.html','scripts/templates/site-source/zukan.html.tpl','scripts/templates/site-source/privacy.html.tpl','scripts/generate-language-mirrors.mjs','scripts/release-scope.mjs','scripts/zukan-adsense.test.mjs'];
 assert.equal(chooseReleaseScope(files.map(path=>({path,status:'M'}))).scope,'zukan-adsense');
 assert.notEqual(chooseReleaseScope([...files,'app.js'].map(path=>({path,status:'M'}))).scope,'zukan-adsense');
});

test('published hosts match their owning source pipeline and remove the photo note',()=>{
 const root=process.cwd();
 assert.equal(withUtilityLocales(withStoryWindowLinks(readSiteSource(root,'zukan.html'),'zukan.html',root),'zukan.html'),html);
 assert.equal(finalizeSiteChrome(readSiteSource(root,'privacy.html'),'privacy.html',root),fs.readFileSync('privacy.html','utf8'));
 for(const lang of ['', 'en/','fr/','de/','es/','it/','ko/','th/','zh-Hans/','zh-Hant/'])assert.ok(!fs.readFileSync(lang+'zukan.html','utf8').includes('ja-only-sudoori-credit'));
 assert.ok(fs.readFileSync('privacy.html','utf8').includes('https://myadcenter.google.com/'));
});
