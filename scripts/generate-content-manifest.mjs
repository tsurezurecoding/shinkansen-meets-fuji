import { createHash } from "node:crypto";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SANYO_DETAIL_CASTLES } from './shared/sanyo-castles.mjs';
import { CASTLE_LOCALE_LANGS, CASTLE_LOCALE_ROUTES } from './shared/castle-locales.mjs';
import { UTILITY_ROUTES } from './shared/utility-locales.mjs';
import { EXTRA_LOCALE_ROUTES } from './shared/extra-locale-routes.mjs';
import locales, { episodes } from './shared/locales.mjs';
import { generateSpotPageRuntime } from './generate-spot-page-runtime.mjs';
import { generateSiteRuntime } from './generate-site-runtime.mjs';
import { generateDiscovery } from './generate-discovery.mjs';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteBaseUrl = "https://www.michikusa-travel.com/";
// Publish both clients' projections from the completed, localized field guides.
const discoveryAssets = generateDiscovery({check: Boolean(process.env.MADO_CONTENT_MANIFEST_OUTPUT)});
// The release inventory and the browser's small boot manifest share the same
// asset bytes. Validation must never repair the working tree as a side effect.
const runtime = await generateSpotPageRuntime({ appDir: appRoot, check: Boolean(process.env.MADO_CONTENT_MANIFEST_OUTPUT) });
if (process.env.MADO_CONTENT_MANIFEST_OUTPUT && runtime.changed) throw new Error('spot-page-runtime.json is stale. Run node scripts/generate-spot-page-runtime.mjs.');
const siteRuntime = await generateSiteRuntime({ appDir: appRoot, check: Boolean(process.env.MADO_CONTENT_MANIFEST_OUTPUT) });
if (process.env.MADO_CONTENT_MANIFEST_OUTPUT && siteRuntime.changed) throw new Error('site-runtime.json is stale. Run node scripts/generate-site-runtime.mjs.');

// content-manifest.json の files は、この配列が単一ソース。
//
// content-manifest.json を直接編集して項目を足しても、このスクリプトを次に実行した瞬間に消える。
// 資産を追加するときは、かならずこの配列へ足すこと。
//
// 並び順は下の sortedContentFiles で正規化するため、ここでは意味のまとまりで並べてよい。
const contentFiles = [
  "content-news.css", "content-news.js",
  ...locales.languages.flatMap(lang => ["index","godzilla","shogun","yurucamp","dragonball","shinkalion"].map(slug => `${lang === "ja" ? "" : lang + "/"}stories/${slug}.html`)),
  "story-window.js", "story-window.css", "story-window-editorial.css", "story-window-links.css", "story-window-article.css", "story-window-international.css", "story-window-shogun.css", "story-window-map.css",
  ...await walkFiles("images/story-window", p => /\.(?:jpg|png|svg|webp)$/.test(p)),
  "spot-page-runtime.json",
  "site-runtime.json", "site-runtime-loader.js", "site-chrome.js", "android-app-invite.js",
  ...await walkFiles('shared-ui', p => /\.js$/.test(p)),
  ...locales.starter.flatMap(lang => [...locales.starterRoutes.map(route => `${lang}/${route}`), `${lang}/utility-data.js`]),
  ...['it', 'th'].map(lang => `${lang}/guide.html`),
  "window-quiz.html", "window-guesser.html", ...await walkFiles("quiz", p => /\.(?:js|css|jpg|webp|mp4)$/.test(p)),
  "memory-express.html",
  ...await walkFiles("artworks", p => /\.(?:html|js|css|txt|png)$/.test(p)),
  ...await walkFiles("artworks/727-hunt/media", p => /\.(?:jpg|mp4)$/.test(p)),
  "artworks/folded-tokyo/poster.jpg",
  "artworks/kanji-window/poster.jpg", "artworks/kanji-window/kanji-window.mp4",
  ...await walkFiles("en/artworks", p => /\.html$/.test(p)),
  "images/fuji-guide-hero.webp",
  "journey-light-model.js", "journey-light-events.js", "journey-light-events.css",
  "727-collection.css", "images/727-hero-wide.webp", "images/727-hero-mobile.webp",
  "train-window-preview.css", "train-window-preview.js", "train-window-stage.js", "train-window-geometry.js",
  "images/20261226_solar-ark_michikusa.jpg", "videos/20261226_solar-ark_michikusa.mp4",
  "images/20261010_toranomon-hills-mori-tower_126000_michikusa.jpg", "videos/20261010_toranomon-hills-mori-tower_124-128_michikusa.mp4",
  "images/20261010_takanawa-linkpillar-1_275000_michikusa.jpg", "images/20261010_mon-takanawa_257000_michikusa.jpg", "images/20260911_shiodome-city-center_74500_michikusa.jpg",
  "tokyo-sightline.js", "tokyo-sightline-stage.js", "tokyo-sightline.css",
  "images/tokyo-sightline-tower-preview.png",
  "fujimi-sightline.js", "fujimi-sightline-stage.js", "fujimi-sightline.css",
  'data/sudoori/photo-sources.json',
  ...await walkFiles('sudoori',p=>/\.(?:html|css|js)$/.test(p)),
  ...await walkFiles('images/sudoori',p=>/\.(?:jpg|png)$/.test(p)),
  ...Object.entries(episodes).flatMap(([route, langs]) => langs.map(lang => `${lang}/${route}`)),
  "zukan-hero.css",
  "fujikawa-frequency.css",
  "images/og-window-trip.png", "images/window-trip-card.webp", "window-trip.html", "data/window-trip-photo-sources.json",
  ...CASTLE_LOCALE_LANGS.flatMap(lang => CASTLE_LOCALE_ROUTES.map(route => `${lang}/${route}`)),
  ...CASTLE_LOCALE_LANGS.flatMap(lang => [...UTILITY_ROUTES.map(route => `${lang}/${route}`), `${lang}/utility-data.js`]),
  ...CASTLE_LOCALE_LANGS.flatMap(lang => [...EXTRA_LOCALE_ROUTES.map(route => `${lang}/${route}`), `${lang}/sparkling-data.js`]),
  'sparkling-locale-runtime.js',
  'mieru.js', 'mieru.css',
  'locales.js', 'utility-locales.js', 'utility-locales.css', 'utility-locale-runtime.js',
  'article-locales.js', 'article-locales.css',
  "manifest.json", "images/google-play/ja-badge.png", "images/google-play/en-badge.png",
  "en/foods.html", "foods.css", "foods.js", "data/foods-photo-sources.json",
  "en/everyday-japan.html", "everyday.css", "everyday-related.css",
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}omamori.html`), "omamori.css", "omamori.js", "data/omamori-photo-sources.json",
  ...await walkFiles("images/omamori", p => /\.jpg$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}donburi.html`), "donburi.css", "donburi.js", "data/donburi-photo-sources.json",
  ...await walkFiles("images/donburi", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}ramen.html`), "ramen.css", "data/ramen-photo-sources.json",
  ...await walkFiles("images/ramen", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}konamono.html`), "konamono.css", "data/konamono-photo-sources.json",
  ...await walkFiles("images/konamono", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}anko.html`), "anko.css", "anko.js", "data/anko-photo-sources.json",
  ...await walkFiles("images/anko", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}yokai.html`), "yokai.css", "yokai.js", "data/yokai-photo-sources.json",
  ...await walkFiles("images/yokai", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}udon-soba.html`), "udon-soba.css", "udon-soba.js", "data/udon-soba-photo-sources.json",
  ...await walkFiles("images/udon-soba", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}kanto-kansai.html`), "kanto-kansai.css", "kanto-kansai.js", "data/kanto-kansai-photo-sources.json",
  ...await walkFiles("images/kanto-kansai", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}tonkatsu.html`), "tonkatsu.css", "tonkatsu.js", "data/tonkatsu-photo-sources.json",
  ...await walkFiles("images/tonkatsu", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}oden.html`), "oden.css", "oden.js", "data/oden-photo-sources.json",
  ...await walkFiles("images/oden", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}yakiniku.html`), "yakiniku.css", "images/yakiniku/grill.webp",
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}yakitori.html`), "yakitori.css", "yakitori.js", "data/yakitori-photo-sources.json",
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}tenugui-furoshiki.html`), "tenugui-furoshiki.css", "tenugui-furoshiki.js", "data/tenugui-furoshiki-photo-sources.json",
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}kintsugi.html`), "kintsugi.css", "kintsugi.js", "data/kintsugi-photo-sources.json",
  ...await walkFiles("images/yakitori", p => /\.webp$/.test(p)),
  ...await walkFiles("images/tenugui-furoshiki", p => /\.webp$/.test(p)),
  ...await walkFiles("images/kintsugi", p => /\.webp$/.test(p)),
  ...locales.languages.map(lang=>`${lang==='ja'?'':lang+'/'}factories.html`), "factories.css", "factories.js",
  ...await walkFiles("images/factories", p => /\.webp$/.test(p)),
  ...locales.supported("iga-ueno.html").map(lang => `${lang === "ja" ? "" : lang + "/"}iga-ueno.html`), "iga-ueno.css",
  ...await walkFiles("images/iga-ueno", p => /\.(?:webp|jpe?g|png)$/.test(p)),
  ...await walkFiles("images/foods", p => /\.webp$/.test(p)),
  "kyoto-station-views.html", "en/kyoto-station-views.html", "window-articles.css", "window-articles.js",
  "images/20260704_kyoto-station-building_michikusa_11000.jpg",
  "images/20260704_kyoto-tower_michikusa.webp", "images/20260816_kyoto-tower_michikusa.webp",
  "images/kyoto-tower-day-2022-indo-kujaku.webp", "images/kyoto-tower-night-2025-fotointheworld.webp",
  "en/tokyo-kyoto-stations.html", "stations.css", "stations.js", "data/station-photo-sources.json",
  ...await walkFiles("images/stations", p => /\.jpg$/.test(p)),
  "en/countryside.html", "countryside.css", "home-cards.css", "home-scenery.css", "home-scenery.js", "data/countryside-photo-sources.json",
  "images/20260629_omi_fuji_michikusa.jpg", "images/20260530_shizuoka_tea_fields_1_michikusa.jpg",
  "images/og-live-guide.jpg", "images/stamps/stamp_fuji.svg", "images/stamps/stamp_kakegawa.svg", "images/stamps/stamp_hamanako.svg",
  "en/beer-on-shinkansen.html", "beer.css", "beer.js", "data/beer-photo-sources.json",
  ...await walkFiles("images/beer", p => /\.(?:jpg|png|webp)$/.test(p)),
  "window-artworks.html", "en/window-artworks.html", "window-artworks.css", "data/window-artworks.json",
  "en/drinks.html", "drinks.css", "drinks.js", "data/drinks-photo-sources.json",
  "data/maibara-photo-sources.json",
  "images/maibara_300x_commons.jpg", "images/maibara_star21_commons.jpg", "images/maibara_win350_commons.jpg",
  ...await walkFiles("images/drinks", p => /\.(?:jpg|png|webp|svg)$/.test(p)),
  "hero-cinema.js", "hero-cinema.css", "home-entry.css",
  ...await walkFiles("promo", p => /\.(?:html|js|css|webp|svg)$/.test(p)),
  "reflections.html",
  "en/reflections.html",
  "reflections.css",
  "images/og-reflection.jpg",
  ...await walkFiles("images/reflections", p => /\.webp$/.test(p)),
  "ferris-wheels.html",
  "en/ferris-wheels.html",
  "ferris-wheels.css",
  "ferris-wheels.js",
  "castles.html",
  "en/castles.html",
  "castles.css",
  "sanyo-castles.css",
  ...SANYO_DETAIL_CASTLES.flatMap(castle => [`spots/${castle.id}.html`, `en/spots/${castle.id}.html`, ...castle.detail.photos.map(photo => photo.src)]),
  "arenani.html",
  "en/arenani.html",
  "arenani.css",
  "images/20260930_golf-driving-range_michikusa.jpg",
  "images/20260930_fujitec-big-wing_michikusa.jpg",
  "images/20260930_sawayama-castle_michikusa.jpg",
  // Greenhouse article: gallery photo and the separate farming-sign chapter.
  "images/20260820_toyokawa-greenhouses_41222_michikusa.jpg",
  "images/20260820_farming-sign_18635_michikusa.jpg",
  // ライブ案内・車窓データの本体
  // data.js は編集の正本。data-runtime.js はブラウザが読む部分集合で、
  // 727-collection / journal / sparkling-dreams など同梱ページが参照する。
  "data.js",
  "data-runtime.js",
  "data/timetable.js",
  "live/narration.js",
  "live/styles.css",

  // 期間限定ページ: Sparkling Dreams Shinkansen（日英）
  "en/index.html",
  "en/sparkling-dreams.html",
  "sparkling-dreams.html",
  "sparkling-dreams.js",
  "images/20260802_sparkling-dreams-hamanako_toshi549.jpg",
  "images/og-sparkling-dreams.png",
  "images/sparkling-dreams-window.svg",

  // 季節ページ: 新幹線から見える花火（日英）
  "hanabi.html",
  "en/hanabi.html",
  "hanabi.js",
  "feature-media.js",
  "feature-media.css",
  "hanabi.css",
  "images/hanabi-window.svg",
  "images/og-hanabi.jpg",
  "images/hanabi-hero-pd.jpg",

  // 夜景ページ（日英）
  "yakei.html",
  "en/yakei.html",
  "yakei.js",
  "yakei.css",
  "images/20260629_2158_nagoya_station_night_michikusa.jpg",

  // Rivers feature page: ten language editions and its shared runtime assets.
  "rivers.html",
  "en/rivers.html",
  "rivers.js",
  "rivers.css",
  // Ukiyo-e feature page: ten language editions and its shared runtime assets.
  "ukiyoe.html",
  "en/ukiyoe.html",
  "ukiyoe.js",
  "ukiyoe.css",
  "data/ukiyoe-print-sources.json",
  ...await walkFiles("images/ukiyoe", p => /\.jpg$/.test(p)),
  // Jomon and Yayoi sites feature page: ten language editions and its shared runtime assets.
  "jomon-yayoi.html",
  "en/jomon-yayoi.html",
  "jomon-yayoi.js",
  "jomon-yayoi.css",
  ...await walkFiles("images/jomon-yayoi", p => /\.webp$/.test(p)),
  "billboards.html", "en/billboards.html", "billboards.css",
  ...await walkFiles("images/billboards", p => /\.webp$/.test(p)),
  ...await walkFiles("images/rivers", p => /\.jpg$/.test(p)),

  // 天気で出会う一度きりの車窓（日英）
  "window-moments.html",
  "en/window-moments.html",
  "window-moments.js",
  "window-moments.css",
  "images/wm-hero-snow.jpg",
  "images/wm-snow-town.jpg",
  "images/wm-snow-field.jpg",

  // アプリ本体・共通スポット表示・727看板コレクション
  "app-embedded.css",
  "app-embedded.js",
  "data/stamp-store.js",
  "app.js",
  "train-select.js",
  "train-picker.js",
  "index.html",
  "journal.html",
  "spot-map.js",
  "spot-adsense.js",
  "site-adsense.js",
  "spot-page-shared.js",
  "spot-page-loader.js",
  "spot-media-gallery.js",
  "spot-media-gallery.css",
  "style.css",
  "chrome.css",
  "727-collection.html",
  "en/727-collection.html",
  "727-collection.js",
  "images/og-727-collection.jpg",
  "images/og-jr-pass-fuji.jpg",
  "images/og-besides-fuji.jpg",
  "images/20260629_727_board_1_4x_michikusa.jpg",
  "images/20260629_727_board_2_2x_michikusa.jpg",
  "images/20260704_727_board_kuzuhara_1_michikusa.jpg",
  "images/20260704_putiputi_sign_1_michikusa.jpg",
  "images/20260704_727_board_osawa_michikusa.jpg",
  "images/20260704_727_board_haracho_michikusa.jpg",
  "images/20260704_727_board_miyashiro_a_michikusa.jpg",
  "images/20260704_727_board_fuse_michikusa.jpg",
  "images/20260704_727_board_fuse_2_michikusa.jpg",
  "images/20260803_727_board_karasakiminami_michikusa.jpg",
  "images/20260803_727_board_torikaihachicho_michikusa.jpg",
  "images/stamps/stamp_727-board.svg",
  "vendor/leaflet/LICENSE",
  "vendor/leaflet/images/layers-2x.png",
  "vendor/leaflet/images/layers.png",
  "vendor/leaflet/images/marker-icon-2x.png",
  "vendor/leaflet/images/marker-icon.png",
  "vendor/leaflet/images/marker-shadow.png",
  "vendor/leaflet/leaflet.css",
  "vendor/leaflet/leaflet.js",
];

// Offline journeys need every original selected by the registered photo plan.
const tripPhotos = JSON.parse(await readFile(path.join(appRoot, "data/window-trip-photo-sources.json"), "utf8")).photos;
for (const { src } of tripPhotos) {
  if (!contentFiles.includes(src)) contentFiles.push(src);
}

const thumbPaths = await walkFiles("images/thumbs", relative => relative.endsWith(".webp"));
const registered = new Set([...contentFiles, ...thumbPaths]);
for (const file of discoveryAssets) if (!registered.has(file)) contentFiles.push(file);

// contentVersion は files の並び順に依存するため、宣言順ではなくパスの昇順で正規化する。
// これで「配列のどこへ足したか」で contentVersion が変わることがなくなる。
const sortedContentFiles = [...new Set(contentFiles)].sort((a, b) => a.localeCompare(b));
if (sortedContentFiles.length !== contentFiles.length) {
  const seen = new Set();
  const duplicates = contentFiles.filter((item) => (seen.has(item) ? true : (seen.add(item), false)));
  throw new Error(`generate-content-manifest: contentFiles に重複があります: ${[...new Set(duplicates)].join(", ")}`);
}

async function fileEntry(relativePath) {
  const absolutePath = path.join(appRoot, relativePath);
  const [buffer, info] = await Promise.all([readFile(absolutePath), stat(absolutePath)]).catch((error) => {
    if (error && error.code === "ENOENT") {
      throw new Error(`generate-content-manifest: contentFiles に載っているファイルが見つかりません: ${relativePath}`);
    }
    throw error;
  });
  return {
    path: relativePath.replaceAll("\\", "/"),
    url: new URL(relativePath.replaceAll("\\", "/"), siteBaseUrl).href,
    bytes: info.size,
    sha256: createHash("sha256").update(buffer).digest("hex"),
  };
}

async function walkFiles(directory, predicate) {
  const root = path.join(appRoot, directory);
  const results = [];
  async function walk(current) {
    for (const entry of await readdir(current, { withFileTypes: true })) {
      const target = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(target);
      } else if (entry.isFile()) {
        const relative = path.relative(appRoot, target).replaceAll("\\", "/");
        if (predicate(relative)) results.push(relative);
      }
    }
  }
  await walk(root);
  return results.sort((a, b) => a.localeCompare(b));
}

const audioPaths = await walkFiles("live/audio", (relative) => relative.endsWith(".mp3"));

const audio = await Promise.all(audioPaths.map(fileEntry));
const thumbnails = await Promise.all(thumbPaths.map(fileEntry));
const files = await Promise.all(sortedContentFiles.map(fileEntry));

function audioPack(direction, language) {
  const suffix = `_${direction}_${language}.mp3`;
  const items = audio.filter((item) => item.path.endsWith(suffix));
  const bytes = items.reduce((sum, item) => sum + item.bytes, 0);
  return { direction, language, itemCount: items.length, bytes, items };
}

const audioPacks = [
  audioPack("down", "ja"),
  audioPack("down", "en"),
  audioPack("up", "ja"),
  audioPack("up", "en"),
];
// contentVersion は「出力したマニフェスト自身を、書かれている順に読んだハッシュ」とする。
//
// 以前はここで audio（パス昇順の平坦リスト）を使っていたが、マニフェストに実際に載るのは
// audioPacks（down/ja → down/en → up/ja → up/en の順）で、並びが一致していなかった。
// そのため validate-sparkling-dreams.mjs が読み直して再計算すると必ず値が食い違い、
// 「contentVersion is stale」で落ちていた。検証側の式（同ファイル 372-377行）と揃えてある。
const contentVersion = createHash("sha256")
  .update(files.map((item) => item.sha256).join(":"))
  .update(audioPacks.flatMap((pack) => pack.items).map((item) => item.sha256).join(":"))
  .update(thumbnails.map((item) => item.sha256).join(":"))
  .digest("hex")
  .slice(0, 16);

const manifest = {
  schemaVersion: 1,
  contentVersion,
  minShellVersion: "0.1.0",
  siteBaseUrl,
  files,
  audioPacks,
  thumbnails: {
    itemCount: thumbnails.length,
    bytes: thumbnails.reduce((sum, item) => sum + item.bytes, 0),
    items: thumbnails,
  },
};

await writeFile(
  process.env.MADO_CONTENT_MANIFEST_OUTPUT
    ? path.resolve(process.env.MADO_CONTENT_MANIFEST_OUTPUT)
    : path.join(appRoot, "content-manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
  "utf8"
);

console.log(`content-manifest.json generated: ${manifest.contentVersion}`);
console.log(`content files: ${files.length}`);
console.log(`audio packs: ${manifest.audioPacks.map((pack) => `${pack.direction}/${pack.language} ${pack.itemCount} files ${pack.bytes} bytes`).join(", ")}`);
console.log(`thumbnails: ${manifest.thumbnails.itemCount} files ${manifest.thumbnails.bytes} bytes`);
