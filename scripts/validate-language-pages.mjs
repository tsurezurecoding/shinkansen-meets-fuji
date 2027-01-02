import { supported, translated } from './shared/locales.mjs';
import { CONTENT_METADATA } from './shared/content-metadata.mjs';
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { JSDOM } from "jsdom";
import { fileURLToPath } from "node:url";
import { SANYO_DETAIL_CASTLES } from './shared/sanyo-castles.mjs';
import { CASTLE_LOCALE_LANGS, CASTLE_LOCALE_ROUTES } from './shared/castle-locales.mjs';
import { expandDeliveredSiteChromeHTML, legacyEnglishInternalLinks } from './shared/site-runtime-validation.mjs';

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://www.michikusa-travel.com";
const deliveredPages = new Map();
function readHTML(file) {
  if (!deliveredPages.has(file)) deliveredPages.set(file, expandDeliveredSiteChromeHTML({ appDir, html: fs.readFileSync(file, 'utf8'), relative: path.relative(appDir, file).split(path.sep).join('/') }));
  return deliveredPages.get(file);
}
const dataContext = {};
vm.runInNewContext(`${fs.readFileSync(path.join(appDir, "data.js"), "utf8")}\nglobalThis.__SPOTS = SPOTS;\nglobalThis.__SPOT_COUNT = SPOTS.length;`, dataContext);
const spots = dataContext.__SPOTS;
const spotCount = dataContext.__SPOT_COUNT;
const allSpotIds = spots.map((spot) => spot.id);
const spotIds = spots.filter((spot) => !spot.guideRoute).map((spot) => spot.id);
// 本文をホスト側ページの章として持つスポットは、自分ではなくホストを代表URLにする。
// 同じクエリで自社2ページが並ぶ状態を避けるための、意図的な非自己canonical。
const canonicalSpotIdOf = (id) => {
  const spot = spots.find((item) => item.id === id);
  return spot && spot.guidePageId && spot.guidePageId !== spot.id ? spot.guidePageId : id;
};
const pairs = [
  ...["index","godzilla","shogun","yurucamp","dragonball","shinkalion"].map(slug=>[`/stories/${slug}.html`,`/en/stories/${slug}.html`]),
  ["/foods.html", "/en/foods.html"],
  ["/omamori.html", "/en/omamori.html"],
  ["/donburi.html", "/en/donburi.html"],
  ["/ramen.html", "/en/ramen.html"],
  ["/konamono.html", "/en/konamono.html"],
  ["/anko.html", "/en/anko.html"],
  ["/yokai.html", "/en/yokai.html"],
  ["/udon-soba.html", "/en/udon-soba.html"],
  ["/kanto-kansai.html", "/en/kanto-kansai.html"],
  ["/tonkatsu.html", "/en/tonkatsu.html"],
  ["/yakiniku.html", "/en/yakiniku.html"],
  ["/oden.html", "/en/oden.html"],
  ["/yakitori.html", "/en/yakitori.html"],
  ["/tenugui-furoshiki.html", "/en/tenugui-furoshiki.html"],
  ["/kintsugi.html", "/en/kintsugi.html"],
  ["/factories.html", "/en/factories.html"],
  ["/iga-ueno.html", "/en/iga-ueno.html"],
  ["/countryside.html", "/en/countryside.html"],
  ...SANYO_DETAIL_CASTLES.map(castle => [`/spots/${castle.id}.html`, `/en/spots/${castle.id}.html`]),
  ["/ferris-wheels.html", "/en/ferris-wheels.html"],
  ["/castles.html", "/en/castles.html"],
  ["/arenani.html", "/en/arenani.html"],
  ["/", "/en/"],
  ["/zukan.html", "/en/zukan.html"],
  ["/journal.html", "/en/journal.html"],
  ["/mieru.html", "/en/mieru.html"],
  ["/window-artworks.html", "/en/window-artworks.html"],
  ["/artworks/window-film/index.html", "/en/artworks/window-film/index.html"],
  ["/artworks/sumie/index.html", "/en/artworks/sumie/index.html"],
  ["/artworks/somato/index.html", "/en/artworks/somato/index.html"],
  ["/guide.html", "/en/guide.html"],
  ["/contact.html", "/en/contact.html"],
  ["/android-app.html", "/en/android-app.html"],
  ["/references.html", "/en/references.html"],
  ["/privacy.html", "/en/privacy.html"],
  ["/live/", "/en/live/"],
  ["/sparkling-dreams.html", "/en/sparkling-dreams.html"],
  ["/hanabi.html", "/en/hanabi.html"],
  ["/yakei.html", "/en/yakei.html"],
  ["/window-moments.html", "/en/window-moments.html"],
  ["/reflections.html", "/en/reflections.html"],
  ["/727-collection.html", "/en/727-collection.html"],
  ["/rivers.html", "/en/rivers.html"],
  ["/ukiyoe.html", "/en/ukiyoe.html"],
  ["/jomon-yayoi.html", "/en/jomon-yayoi.html"],
  ["/billboards.html", "/en/billboards.html"]
];

function diskPath(urlPath) {
  if (urlPath === "/") return path.join(appDir, "index.html");
  if (urlPath.endsWith("/")) return path.join(appDir, urlPath, "index.html");
  return path.join(appDir, urlPath);
}

function hasAlternate(html, language, urlPath) {
  const expected = `${origin}${urlPath}`;
  const pattern = new RegExp(
    `<link\\s+rel=["']alternate["']\\s+hreflang=["']${language}["']\\s+href=["']${expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`,
    "i"
  );
  return pattern.test(html);
}

function hasCanonical(html, urlPath) {
  const expected = `${origin}${urlPath}`;
  const pattern = new RegExp(
    `<link\\s+rel=["']canonical["']\\s+href=["']${expected.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")}["']`,
    "i"
  );
  return pattern.test(html);
}

const errors = [];
const expectedSpotIds = new Set([...spotIds, ...SANYO_DETAIL_CASTLES.map(castle => castle.id)]);
if (new Set(allSpotIds).size !== spotCount) {
  errors.push(`data.js: duplicate spot IDs found (${spotCount} spots, ${new Set(allSpotIds).size} unique IDs)`);
}

function collectSpotPageIds(directory) {
  if (!fs.existsSync(directory)) return new Set();
  return new Set(
    fs.readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
      .map((entry) => entry.name.slice(0, -".html".length))
  );
}

const spotPageDirectories = [
  ["spots", path.join(appDir, "spots")],
  ["en/spots", path.join(appDir, "en", "spots")]
];
for (const [label, directory] of spotPageDirectories) {
  const actualIds = collectSpotPageIds(directory);
  for (const id of expectedSpotIds) {
    if (!actualIds.has(id)) errors.push(`${label}/${id}.html: missing generated spot page`);
  }
  for (const id of actualIds) {
    if (!expectedSpotIds.has(id)) errors.push(`${label}/${id}.html: unexpected generated spot page`);
  }
}

for (const id of spotIds) {
  const canonicalId = canonicalSpotIdOf(id);
  const jaPath = `/spots/${canonicalId}.html`;
  const enPath = `/en/spots/${canonicalId}.html`;
  for (const [urlPath, language] of [[jaPath, "ja"], [enPath, "en"]]) {
    const selfPath = language === "ja" ? `/spots/${id}.html` : `/en/spots/${id}.html`;
    const file = diskPath(selfPath);
    if (!fs.existsSync(file)) continue;
    const html = readHTML(file);
    if (!new RegExp(`<html[^>]+lang=["']${language}["']`, "i").test(html)) {
      errors.push(`${selfPath}: html lang must be ${language}`);
    }
    if (!hasCanonical(html, urlPath)) {
      errors.push(`${selfPath}: canonical must point to ${origin}${urlPath}`);
    }
    if (!hasAlternate(html, "ja", jaPath)) {
      errors.push(`${urlPath}: missing Japanese hreflang`);
    }
    if (!hasAlternate(html, "en", enPath)) {
      errors.push(`${urlPath}: missing English hreflang`);
    }
    if (!hasAlternate(html, "x-default", enPath)) {
      errors.push(`${urlPath}: x-default must point to English URL`);
    }
  }
}

for (const [jaPath, enPath] of pairs) {
  for (const [urlPath, language] of [[jaPath, "ja"], [enPath, "en"]]) {
    const file = diskPath(urlPath);
    if (!fs.existsSync(file)) {
      errors.push(`missing: ${urlPath}`);
      continue;
    }
    const html = readHTML(file);
    if (!new RegExp(`<html[^>]+lang=["']${language}["']`, "i").test(html)) {
      errors.push(`${urlPath}: html lang must be ${language}`);
    }
    if (!hasAlternate(html, "ja", jaPath)) {
      errors.push(`${urlPath}: missing Japanese hreflang`);
    }
    if (!hasAlternate(html, "en", enPath)) {
      errors.push(`${urlPath}: missing English hreflang`);
    }
    if (!hasAlternate(html, "x-default", enPath)) {
      errors.push(`${urlPath}: x-default must point to English URL`);
    }
    if (language === "en" && legacyEnglishInternalLinks(html, origin + urlPath).length) {
      errors.push(`${urlPath}: legacy ?lang=en internal link remains`);
    }
  }
}

for (const [jaPath, enPath] of [["/start.html", "/en/start.html"]]) {
  for (const [urlPath, language] of [[jaPath, "ja"], [enPath, "en"]]) {
    const file = diskPath(urlPath);
    if (!fs.existsSync(file)) {
      errors.push(`missing: ${urlPath}`);
      continue;
    }
    const html = readHTML(file);
    if (!new RegExp(`<html[^>]+lang=["']${language}["']`, "i").test(html)) {
      errors.push(`${urlPath}: html lang must be ${language}`);
    }
    if (/<meta name="robots"[^>]*content="[^"]*noindex/i.test(html)) {
      errors.push(`${urlPath}: train search must be indexable`);
    }
    if (!hasCanonical(html, urlPath)) {
      errors.push(`${urlPath}: missing self canonical for the train-search entry`);
    }
    if (!hasAlternate(html, "ja", jaPath) || !hasAlternate(html, "en", enPath) || !hasAlternate(html, "x-default", enPath)) {
      errors.push(`${urlPath}: train-search language alternates are incomplete`);
    }
    if (!html.includes('data-train-picker') || !html.includes('id="fujiTrainAnswer"')) {
      errors.push(`${urlPath}: train picker or Fuji answer slot is missing`);
    }
    if (!html.includes('id="journey"')) {
      errors.push(`${urlPath}: train selector journey anchor is missing`);
    }
  }
}

const localizedGuidePages = [
  ["/zh-Hant/guide.html", "zh-Hant", "zh-Hant-TW"],
  ["/ko/guide.html", "ko", "ko"],
  ["/zh-Hans/guide.html", "zh-Hans", "zh-Hans-CN"],
  ["/fr/guide.html", "fr", "fr"],
  ["/de/guide.html", "de", "de"],
  ["/es/guide.html", "es", "es"]
];

const guideMobileSpotPages = [
  ["/guide.html", /^spots\/[a-z0-9-]+\.html$/],
  ["/en/guide.html", /^spots\/[a-z0-9-]+\.html$/],
  ["/zh-Hant/guide.html", /^\.\.\/en\/spots\/[a-z0-9-]+\.html$/],
  ["/ko/guide.html", /^\.\.\/en\/spots\/[a-z0-9-]+\.html$/],
  ["/zh-Hans/guide.html", /^\.\.\/en\/spots\/[a-z0-9-]+\.html$/],
  ["/fr/guide.html", /^\.\.\/en\/spots\/[a-z0-9-]+\.html$/],
  ["/de/guide.html", /^\.\.\/en\/spots\/[a-z0-9-]+\.html$/],
  ["/es/guide.html", /^\.\.\/en\/spots\/[a-z0-9-]+\.html$/],
];
const guideAlternates = [
  ["ja", "/guide.html"],
  ["en", "/en/guide.html"],
  ["zh-Hant-TW", "/zh-Hant/guide.html"],
  ["zh-Hans-CN", "/zh-Hans/guide.html"],
  ["ko", "/ko/guide.html"],
  ["fr", "/fr/guide.html"],
  ["de", "/de/guide.html"],
  ["es", "/es/guide.html"],
  ["ar", "/ar/guide.html"],
  ["x-default", "/en/guide.html"],
];
function hasLocalizedArticleHref(urlPath, href) {
  const lang = urlPath.split('/')[1];
  if (!CASTLE_LOCALE_LANGS.includes(lang)) return false;
  const url = new URL(href, origin + urlPath);
  const route = url.pathname.replace(new RegExp(`^/${lang}/`), '');
  const registeredArticle = spots.some(spot => spot.guideRoute?.[lang] === `${lang}/${route}`);
  return url.origin === origin && supported(route).includes(lang) && fs.existsSync(diskPath(url.pathname))
    && (href.startsWith(`../${lang}/spots/`) || registeredArticle);
}
for (const [urlPath, hrefPattern] of guideMobileSpotPages) {
  const html = readHTML(diskPath(urlPath));
  if (!html.includes('class="guide-lang-menu"') || html.includes('class="lang-switch"')) {
    errors.push(`${urlPath}: FAQ language navigation must use the compact dropdown`);
  }
  const languageOptionCount = (html.match(/class="guide-lang-options"/g) || []).length === 1
    ? ((html.match(/<a\b[^>]*>(?:日本語|English|繁體中文|简体中文|한국어|Français|Deutsch|Español|العربية)<\/a>/g) || []).length)
    : 0;
  if (languageOptionCount !== 9) {
    errors.push(`${urlPath}: guide language menu must contain all 9 languages, found ${languageOptionCount}`);
  }
  for (const [hreflang, alternatePath] of guideAlternates) {
    if (!hasAlternate(html, hreflang, alternatePath)) {
      errors.push(`${urlPath}: missing ${hreflang} guide hreflang`);
    }
  }
  if (/(?:href|src|data-affiliate-src)=["']\/\//i.test(html)) {
    errors.push(`${urlPath}: protocol-relative URL breaks local file preview`);
  }
  const links = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*data-guide-mobile-spot=["']([^"']+)["'][^>]*>/gi)];
  if (links.length !== 6) {
    errors.push(`${urlPath}: mobile guide strip must contain 6 tracked spot links, found ${links.length}`);
  }
  for (const match of links) {
    if (!hrefPattern.test(match[1]) && !hasLocalizedArticleHref(urlPath, match[1])) errors.push(`${urlPath}: invalid mobile guide spot link: ${match[1]}`);
  }
  // Match the class tokens, not the literal attribute: the guide sections also carry guide-feature-section.
  if (!/class="[^"]*\bspot-page-section\b[^"]*\bguide-mobile-timeline\b[^"]*"/.test(html) || !html.includes('"guide_mobile_spot_click"')) {
    errors.push(`${urlPath}: mobile guide timeline or analytics is missing`);
  }
  const guideLinkCount = (html.match(/class="show-guide-link"/g) || []).length;
  const metaCount = (html.match(/class="guide-mobile-spot-meta"/g) || []).length;
  if (guideLinkCount !== 6 || metaCount !== 0 || !html.includes('class="showcase-rail"')) {
    errors.push(`${urlPath}: mobile cards must match TOP card structure without timing metadata`);
  }
  // What this pins is *which* Kakegawa photo a guide may show, not how many times
  // it shows it. Requiring exactly two occurrences also froze the page layout: the
  // Japanese guide stopped listing the castle when its cloudy section was rebuilt
  // around the five stretches where Mt. Fuji is visible, and a correct page failed.
  // Keep the superseded photo banned; let each guide decide whether to show it.
  if (html.includes("20260530_kakegawa_castle.webp")) {
    errors.push(`${urlPath}: Kakegawa Castle FAQ images must use photo-2, not the superseded photo`);
  }
}

for (const [urlPath, language, hreflang] of localizedGuidePages) {
  const file = diskPath(urlPath);
  if (!fs.existsSync(file)) {
    errors.push(`missing: ${urlPath}`);
    continue;
  }
  const html = readHTML(file);
  if (!new RegExp(`<html[^>]+lang=["']${language}["']`, "i").test(html)) {
    errors.push(`${urlPath}: html lang must be ${language}`);
  }
  if (!hasAlternate(html, hreflang, urlPath)) {
    errors.push(`${urlPath}: missing ${hreflang} hreflang`);
  }
  if (!hasAlternate(html, "ja", "/guide.html") || !hasAlternate(html, "en", "/en/guide.html")) {
    errors.push(`${urlPath}: missing Japanese or English hreflang`);
  }
  if (!hasAlternate(html, "x-default", "/en/guide.html")) {
    errors.push(`${urlPath}: x-default must point to English URL`);
  }
  if (!/"@type"\s*:\s*"WebPage"/.test(html) || /"@type"\s*:\s*"FAQPage"/.test(html)) {
    errors.push(`${urlPath}: structured data must use WebPage, not FAQPage`);
  }
  const railSpotLinks = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*data-guide-rail-spot=["']([^"']+)["'][^>]*>/gi)];
  if (railSpotLinks.length !== spotCount) {
    errors.push(`${urlPath}: guide rail must contain ${spotCount} tracked spot links, found ${railSpotLinks.length}`);
  }
  for (const match of railSpotLinks) {
    if (!/^\.\.\/en\/spots\/[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/.test(match[1]) && !hasLocalizedArticleHref(urlPath, match[1])) {
      errors.push(`${urlPath}: rail link must use an existing English or matching localized article: ${match[1]}`);
    }
  }
  if (!html.includes('"guide_rail_spot_click"') || !html.includes('"guide_rail_view"')) {
    errors.push(`${urlPath}: guide rail analytics events are missing`);
  }
  if (!html.includes('"cta_train_search_click"')) {
    errors.push(`${urlPath}: train-search CTA analytics event is missing`);
  }
  if (!html.includes('class="content-rail-section"')) {
    errors.push(`${urlPath}: bottom content rail is missing`);
  }
  // 2026-09-13 (GUIDE-CTR-0913): the guides follow the Japanese feature layout. Pin the sections by id,
  // not by count, so a correct page is not failed for adding or merging a paragraph.
  for (const id of ["chances", "closeup", "faces", "cloudy", "seat", "timeline"]) {
    if (!new RegExp(`<section class="[^"]*\\bguide-feature-section\\b[^"]*" id="${id}"`).test(html)) {
      errors.push(`${urlPath}: localized guide is missing the ${id} section`);
    }
  }
  if (!html.includes('class="collection-hero guide-fuji-hero"')) {
    errors.push(`${urlPath}: localized guide is missing the feature hero`);
  }
  if (html.includes("data-affiliate-module")) {
    errors.push(`${urlPath}: localized guide must not include affiliate modules during the pilot`);
  }
}

const sitemapHtml = fs.readFileSync(path.join(appDir, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemapHtml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const sitemapLastmods = new Map([...sitemapHtml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
  .map((match) => [match[1], match[2]]));
for (const featureRoute of ["rivers.html", "ukiyoe.html", "jomon-yayoi.html"]) {
  for (const lang of supported(featureRoute)) {
    const route = lang === "ja" ? `/${featureRoute}` : `/${lang}/${featureRoute}`;
    const file = diskPath(route);
    if (!fs.existsSync(file)) {
      errors.push(`${route}: missing localized ${featureRoute} page`);
      continue;
    }
    const html = readHTML(file);
    if (!new RegExp(`<html[^>]+lang=["']${lang}["']`, "i").test(html)) errors.push(`${route}: html lang must be ${lang}`);
    if (!hasCanonical(html, route)) errors.push(`${route}: missing self canonical`);
    for (const code of supported(featureRoute)) {
      if (!hasAlternate(html, code, code === "ja" ? `/${featureRoute}` : `/${code}/${featureRoute}`)) errors.push(`${route}: missing ${code} alternate`);
    }
    if (!hasAlternate(html, "x-default", `/en/${featureRoute}`)) errors.push(`${route}: missing x-default alternate`);
    const sitemapUrl = `${origin}${route}`;
    if (!sitemapUrls.includes(sitemapUrl)) errors.push(`sitemap: missing ${sitemapUrl}`);
    const modified = CONTENT_METADATA[route.slice(1)]?.modified;
    if (!modified || sitemapLastmods.get(sitemapUrl) !== modified) errors.push(`sitemap: ${sitemapUrl} lastmod must match the edition's metadata`);
  }
}
for (const required of [
  `${origin}/zh-Hans/guide.html`,
  `${origin}/fr/guide.html`,
  `${origin}/de/guide.html`,
  `${origin}/es/guide.html`,
  `${origin}/ar/guide.html`,
]) {
  if (!sitemapUrls.includes(required)) errors.push(`sitemap: missing ${required}`);
}
if (new Set(sitemapUrls).size !== sitemapUrls.length) {
  errors.push("sitemap: duplicate URLs found");
}

const englishHtmlFiles = [];
function collectEnglishHtml(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collectEnglishHtml(fullPath);
    else if (entry.isFile() && entry.name.endsWith(".html")) englishHtmlFiles.push(fullPath);
  }
}
collectEnglishHtml(path.join(appDir, "en"));
for (const file of englishHtmlFiles) {
  const html = readHTML(file);
  const japaneseSwitches = html.matchAll(/<a\b([^>]*href=["']([^"']+)["'][^>]*)>\s*日本語\s*<\/a>/gi);
  for (const match of japaneseSwitches) {
    if (!/[?&]lang=ja(?:[&#]|$)/.test(match[2])) {
      errors.push(`${path.relative(appDir, file)}: Japanese language switch must explicitly set lang=ja`);
    }
  }
}

const englishLiveHtml = fs.readFileSync(path.join(appDir, "en", "live", "index.html"), "utf8");
for (const required of [
  'href="../../live/styles.css',
  'src="../../live/live.js'
]) {
  if (!englishLiveHtml.includes(required)) {
    errors.push(`/en/live/: missing shared live asset reference ${required}`);
  }
}

// Page fragments must stay on the field guide despite its root-relative base.
for (const lang of ['en', ...translated]) {
  const route = '/' + lang + '/zukan.html';
  const dom = new JSDOM(readHTML(diskPath(route)), { url: origin + route });
  for (const hash of ['#zukanIntentsTitle', '#gallery']) {
    const links = [...dom.window.document.querySelectorAll('.zukan-switch a')];
    const link = links.find(a => new URL(a.href).hash === hash);
    if (!link || new URL(link.href).pathname !== route || !dom.window.document.getElementById(hash.slice(1))) errors.push(route + ': switch fragment must stay on this field guide: ' + hash);
  }
  dom.window.close();
}
for (const lang of translated) {
  const route = '/' + lang + '/guide.html';
  const dom = new JSDOM(readHTML(diskPath(route)), { url: origin + route });
  const doc = dom.window.document;
  const hero = doc.querySelector('[data-guide-cta="hero_exact_time"]');
  const url = hero && new URL(hero.href);
  if (!url || url.pathname !== '/' + lang + '/start.html' || url.searchParams.get('focus') !== 'fuji' || url.hash !== '#journey') errors.push(route + ': Fuji hero must open the matching-language Fuji answer');
  for (const name of ['rail_exact_time', 'rail_exact_time_bottom']) {
    const a = doc.querySelector('[data-guide-cta="' + name + '"]'), dest = a && new URL(a.href);
    if (!dest || dest.pathname !== '/' + lang + '/start.html' || dest.searchParams.has('focus')) errors.push(route + ': general scenery rail must keep general train search');
  }
  const description = doc.querySelector('meta[name="description"]').content;
  if (/搭乘日期|votre date/.test(description)) errors.push(route + ': metadata promises unsupported date selection');
  for (const query of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) if (doc.querySelector(query).content !== description) errors.push(route + ': description differs in ' + query);
  const walk = value => { if (!value || typeof value !== 'object') return; if (value['@type'] === 'WebPage' && value.description !== description) errors.push(route + ': WebPage description differs'); Object.values(value).forEach(walk); };
  doc.querySelectorAll('script[type="application/ld+json"]').forEach(node => walk(JSON.parse(node.textContent)));
  if (lang === 'fr') for (const a of doc.querySelectorAll('.content-rail-card,.footer-links a')) if (new URL(a.href).pathname.endsWith('/guide.html') && new URL(a.href).pathname !== route) errors.push(route + ': FAQ link leaves the existing French guide');
  dom.window.close();
}

if (errors.length) {
  console.error(`Language page validation failed (${errors.length})`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Language pages valid: ${spotIds.length} spot page pairs for ${spotCount} catalog spots, ${pairs.length} Japanese/English pairs and ${localizedGuidePages.length} localized guides`);
