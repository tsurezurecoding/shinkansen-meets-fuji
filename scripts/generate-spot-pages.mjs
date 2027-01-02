import { withFeatureMedia } from './shared/feature-media.mjs';
import {withSpotAdvertising} from './shared/spot-ad-placements.mjs';
import {STORY_ROUTES,STORY_LANGUAGES,withStoryWindowLinks} from './shared/story-window.mjs';
import { readSiteSource, finalizeSiteChrome } from './shared/site-chrome.mjs';
import {withHomeEntry} from './shared/home-entry.mjs';
import { stripJaTrainWindow } from './shared/train-window-preview.mjs';
import { stripAmazonCard } from './shared/amazon-card.mjs';
import { tokyoSightlineHead, tokyoSightlineHTML } from './shared/tokyo-sightline.mjs';
import { fujimiSightlineHead, fujimiSightlineHTML } from './shared/fujimi-sightline.mjs';
import { withAndroidAppInvite } from './shared/android-app-invite.mjs';
import { everydayRelatedHTML } from './shared/everyday-related.mjs';
import { SANYO_DETAIL_CASTLES } from './shared/sanyo-castles.mjs';
import { CASTLE_LOCALE_LANGS, CASTLE_LOCALE_ROUTES } from './shared/castle-locales.mjs';
import { UTILITY_ROUTES, withUtilityLocales } from './shared/utility-locales.mjs';
import { EXTRA_LOCALE_ROUTES } from './shared/extra-locale-routes.mjs';
import locales, { episodes, supported, languages, translated } from './shared/locales.mjs';
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { thumbnailSrc, hasMiniMapCoordinates, miniMapViewpoint, mercatorPoint, miniMapZoomForViewpoint } from "./shared/geo.mjs";
import { assetVersion } from "./shared/asset-version.mjs";
import { SPOT_COUNT as SHARED_SPOT_COUNT, syncSpotCountClaims } from "./shared/spot-count.mjs";
import { enhanceContentHead, selectSpotOgImage, contentLastmod } from './shared/content-metadata.mjs';
import { readLiveSitemapState } from "./shared/live-sitemap.mjs";
import { YAKEI_SPOT_COUNT } from "./shared/yakei-spots.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, "..");
const dataPath = path.join(appDir, "data.js");
const trackPath = path.join(appDir, "track.js");
const siteRoot = "https://www.michikusa-travel.com";
const CHECK_ONLY = process.argv.includes("--check");
const sharedComponentsContext = {};
sharedComponentsContext.window = sharedComponentsContext;
vm.runInNewContext(
  fs.readFileSync(path.join(appDir, "spot-page-shared.js"), "utf8"),
  sharedComponentsContext,
  { filename: path.join(appDir, "spot-page-shared.js") },
);

function discoveryContentRailHTML(rootPath, lang, options = {}) {
  const render = sharedComponentsContext.MADO_SPOT_PAGE_COMPONENTS?.discoveryContentRailHTML;
  if (typeof render !== "function") {
    throw new Error("spot-page-shared.js must expose discoveryContentRailHTML(rootPath, lang)");
  }
  let html = render(rootPath, lang);
  if (typeof html !== "string" || !/^<section\b/.test(html) || !/class=\"[^\"]*\bcontent-rail-section\b/.test(html)) {
    throw new Error("discoveryContentRailHTML returned an invalid content rail section");
  }
  if (options.staticMarker) {
    html = html.replace(/^<section\b/, `<section data-spot-page-shared-static=\"${options.staticMarker}\"`);
  }
  return html;
}

function replaceTrainSelectorDiscoveryFooter(html, lang, rootPath) {
  const promoPattern = /[\t ]*<section\b(?=[^>]*\bclass=\"[^\"]*\btop-promo-stack\b)[^>]*>[\s\S]*?<\/section>[\t ]*(?:\r?\n)?/g;
  const promoMatches = html.match(promoPattern) || [];
  if (promoMatches.length > 1) throw new Error(`Expected at most one top-promo-stack in ${lang} train selector`);
  const withoutPromo = html.replace(promoPattern, "");
  const railPattern = /<section\b(?=[^>]*\bclass=\"[^\"]*\bcontent-rail-section\b)[^>]*>[\s\S]*?<\/section>/g;
  const railMatches = withoutPromo.match(railPattern) || [];
  if (railMatches.length !== 1) throw new Error(`Expected one content rail in ${lang} train selector; found ${railMatches.length}`);
  return withoutPromo.replace(railPattern, discoveryContentRailHTML(rootPath, lang));
}
// Fixed on purpose: the sitemap is a build artifact and must stay deterministic,
// so re-running the generator never rewrites every <lastmod>. Bump deliberately,
// or give the entry its own explicit lastmod below.
const DEFAULT_LASTMOD = "2026-07-25";

const dataCode = fs.readFileSync(dataPath, "utf8");
const { SPOTS, ROUTE } = vm.runInNewContext(`${dataCode}\n;({ SPOTS, ROUTE });`, {}, { filename: dataPath });
const SPOT_COUNT = SPOTS.length;
if (SPOT_COUNT !== SHARED_SPOT_COUNT) {
  throw new Error(`spot count mismatch: generator ${SPOT_COUNT} vs shared/spot-count.mjs ${SHARED_SPOT_COUNT}`);
}
const SHARED_SPOT_LANGUAGES = new Set(["ja", "en"]);
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
const trackContext = { window: { ROUTE }, ROUTE };
vm.runInNewContext(fs.readFileSync(trackPath, "utf8"), trackContext, { filename: trackPath });
const TRACK = trackContext.window.MADO_TRACK;

const featuredIds = [
  "fuji",
  "left-fuji",
  "hamanako",
  "odawara",
  "odawara-castle",
  "toji",
  "torikai-train-depot",
  "kiyosu",
  "hikone-castle",
  "solar-ark",
  "shimizu-port-chikyu",
  "shizuoka-tea-fields",
  "kakegawa",
  "ibuki",
  "seta-karahashi",
];

const UI = {
  ja: {
    brand: "新幹線の窓",
    navSearch: "列車検索へ",
    navGallery: "車窓図鑑へ",
    langSwitch: "English",
    eyebrow: "TOKAIDO SHINKANSEN WINDOW VIEW",
    titleSuffix: "の車窓ガイド | 新幹線の窓",
    titleQuestion: (name) => `${name}はいつ見える？座席側は？`,
    searchCta: "トップで列車検索する",
    appCta: "この見どころをアプリで開く",
    sectionHow: (name) => `${name}の見つけ方`,
    sectionPoint: "東海道新幹線の車窓としてのポイント",
    sectionPhotos: (name) => `写真で見る${name}`,
    sectionRefs: "参考リンク",
    facts: ["見える区間", "座席側", "タイミング", "写真"],
    photoUnit: "枚",
    routeNote: (area, side) => `東京から新大阪方面へ向かう場合は、${area || "この区間"}が近づいたら${side}の窓を少し早めに見てください。新大阪から東京方面へ向かう場合は、通過順が逆になります。`,
    pointText: (name) => `${name}は、富士山だけではない東海道新幹線の車窓を楽しむための見どころです。列車の速度が速いため、見える時間は短く、天気や座席位置によって見え方が変わります。`,
    sideA: "A席・海側",
    sideE: "E席・山側",
    sideBoth: "左右両側",
    hamanakoSide: "A席・海側 / E席・山側",
    minutes: (m) => Number.isFinite(Number(m)) ? `東京発のぞみ基準で約${Math.round(m)}分後` : "通過時刻は列車により変わります",
    relatedPrev: "ひとつ前",
    relatedNext: "つぎ",
    relatedCategory: "関連",
    fallbackCredit: "新幹線の窓",
    photoAlt: (name) => `${name}の新幹線車窓写真`,
    photoFallback: (name, index) => `${name}の車窓写真 ${index + 1}`,
    homeTitle: "Tokaido Shinkansen 車窓ガイド | 新幹線の窓",
    homeLead: "東海道新幹線から見える富士山、浜名湖、城、東寺、車両基地などを、写真と席側で確認できます。",
    homeCta: "アプリで列車検索する",
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "東京 → 新大阪の車窓",
    railCountSuffix: " の見どころ",
    railNowLabel: (name, min, seat) => `<b>${name}</b>東京から約${min}分 ・ ${seat}`,
    railCta: "乗る列車でガイドを作る",
    railLead: `列車を選ぶと、${SPOT_COUNT}景の見える時刻を実際のダイヤに合わせて表示します。`,
    railBottomCta: `この列車の時刻で${SPOT_COUNT}景を見る`,
    railFoot: "車窓図鑑で写真から探す →",
    railStationSuffix: "分",
    mobileSpotRailLabel: "東京から新大阪までの代表的な車窓",
    mobileSpotMeta: (min, seat) => `東京から約${min}分 · ${seat}席`,
    mobileSpotAction: "ガイドを読む",
    zoomHint: "クリックで拡大",
    photoSource: "元の投稿を見る",
    lightboxClose: "閉じる",
    guideTitle: "新幹線から富士山はいつ見える？どっち側？E席と時刻のFAQ | 新幹線の窓",
    guideLead: "東海道新幹線から富士山はいつ見える？のぞみなら東京から約40〜45分後、三島→新富士で約3〜4分。座席はE席側です。",
    guideHeading: "新幹線から富士山はいつ見える？どっち側？",
    guideBack: "アプリで列車検索する",
    guideQuestions: [
      {
        q: "新幹線から富士山はどちら側に見えますか？",
        a: "東海道新幹線では、東京から新大阪へ向かう場合も、新大阪から東京へ向かう場合も、富士山は主にE席側に見えます。ただし新富士から静岡付近では、短い時間だけA席側に見える「左富士」もあります。",
        link: "spots/left-fuji.html",
        linkText: "左富士を見る",
      },
      {
        q: "新幹線から富士山はいつ見えますか？",
        a: "いちばん大きく見えるのは三島から新富士付近です。天気がよければ品川から新横浜のあたりや、浜名湖付近など、離れた場所から見えることもあります。",
        link: "spots/fuji.html",
        linkText: "富士山の見どころを見る",
      },
      {
        q: "富士山以外に東海道新幹線の車窓で何が見えますか？",
        a: "相模湾、熱海、浜名湖、城、東寺、山、工場、看板などが次々に現れます。新幹線の窓は、富士山だけでなく移動そのものを楽しむための車窓ガイドです。",
        link: "index.html#gallery",
        linkText: "車窓図鑑を見る",
      },
    ],
  },
  en: {
    brand: "Shinkansen Window",
    navSearch: "Find my train",
    navGallery: "Field guide",
    langSwitch: "日本語",
    eyebrow: "TOKAIDO SHINKANSEN WINDOW VIEW",
    titleSuffix: "from the Tokaido Shinkansen | Shinkansen Window",
    titleQuestion: (name) => `When can you see ${name} from the Shinkansen?`,
    searchCta: "Find your train",
    appCta: "Open this view in the app",
    sectionHow: (name) => `How to find ${name}`,
    sectionPoint: "Why this view matters",
    sectionPhotos: (name) => `${name} in photos`,
    sectionRefs: "References",
    facts: ["Section", "Seat side", "Timing", "Photos"],
    photoUnit: "photos",
    routeNote: (area, side) => {
      // 両側から見えるスポット(浜名湖など)のラベルは "Seat A · left / Seat E · right ..." と
      // 連結されている。先頭一致だけで判定すると A席専用と誤読するので、連結を先に弾く。
      const both = side.indexOf(" / ") >= 0 || side.indexOf("Both") === 0;
      const seatE = !both && side.indexOf("Seat E") === 0;
      const seatA = !both && side.indexOf("Seat A") === 0;
      const window = seatE ? "right-hand window (Seat E)" : seatA ? "left-hand window (Seat A)" : "window on either side";
      const flip = seatE
        ? " and the same Seat E is on your left"
        : seatA
          ? " and the same Seat A is on your right"
          : "";
      return `If you are traveling from Tokyo toward Shin-Osaka, start watching the ${window} as you approach ${enApproachArea(area)}. If you are traveling toward Tokyo, the order is reversed${flip}.`;
    },
    pointText: (name) => `${name} is one of the window views that make the Tokaido Shinkansen more than a transfer. The train moves fast, so visibility depends on weather, seat position, and timing.`,
    sideA: "Seat A · left side toward Shin-Osaka; right side toward Tokyo",
    sideE: "Seat E · right side toward Shin-Osaka; left side toward Tokyo",
    sideBoth: "Both sides",
    hamanakoSide: "Seat A · left / Seat E · right (toward Shin-Osaka; reversed toward Tokyo)",
    minutes: (m) => Number.isFinite(Number(m)) ? `About ${Math.round(m)} minutes after leaving Tokyo on a Nozomi train` : "Timing varies by train",
    relatedPrev: "Previous",
    relatedNext: "Next",
    relatedCategory: "Related",
    fallbackCredit: "Shinkansen Window",
    photoAlt: (name) => `${name} from the Shinkansen window`,
    photoFallback: (name, index) => `${name} window photo ${index + 1}`,
    homeTitle: "Tokaido Shinkansen Window Views | Shinkansen Window",
    homeLead: "A field guide to Mt. Fuji, Lake Hamana, castles, To-ji Temple, train depots, and other views from the Tokaido Shinkansen.",
    homeCta: "Find your train in the app",
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "Tokyo → Shin-Osaka window",
    railCountSuffix: " views",
    railNowLabel: (name, min, seat) => `<b>${name}</b>About ${min} min from Tokyo · ${seat}`,
    railCta: "Build my guide by train",
    railLead: `Choose your train to turn all ${SPOT_COUNT} views into expected passing times for that service.`,
    railBottomCta: `Time all ${SPOT_COUNT} views to my train`,
    railFoot: "Browse by photo →",
    railStationSuffix: " min",
    mobileSpotRailLabel: "Recommended views from Tokyo to Shin-Osaka",
    mobileSpotMeta: (min, seat) => `~${min} min · Seat ${seat}`,
    mobileSpotAction: "Read the guide",
    zoomHint: "click to enlarge",
    photoSource: "View original post",
    lightboxClose: "Close",
    guideTitle: "When can you see Mt. Fuji from the Shinkansen? Seat side and timing FAQ | Shinkansen Window",
    guideLead: "On a Nozomi, start watching about 40-45 minutes after Tokyo, between Mishima and Shin-Fuji. Sit in Seat E.",
    guideHeading: "When can you see Mt. Fuji from the Shinkansen?",
    guideBack: "Find your train in the app",
    guideQuickFacts: [
      { label: "Best seat", value: "Seat E", detail: "The mountain-side window on the Tokaido Shinkansen." },
      { label: "From Tokyo", value: "40-45 min", detail: "Start looking before Mishima and Shin-Fuji." },
      { label: "View time", value: "About 3 min", detail: "Weather, speed, and seat position change the exact window." },
    ],
    guidePracticalTitle: "The short answer",
    guidePracticalBody: "Reserve Seat E, keep your camera ready before Shin-Fuji, and do not wait until Fuji is already beside you. The famous view is short. That is what makes it feel like a small event inside the journey.",
    guideFeaturedTitle: "Make the ride worth watching",
    guideFeaturedLead: "Fuji is the headline, but the Tokaido Shinkansen window keeps changing: sea, lakes, castles, factories, tiny signs, and Kyoto's pagoda. These are the kinds of views that make you look up again.",
    guideBeyondTitle: "Turn the window into a route",
    guideBeyondBody: "Choose your train in Shinkansen Window and the app lines up the views in time order. It is less a list of landmarks than a companion for the minutes between stations.",
    guideQuestions: [
      {
        q: "Which side of the Shinkansen is Mt. Fuji on?",
        a: "For the standard Tokaido Shinkansen Mt. Fuji view, choose Seat E. Seat E is the mountain-side window and works in both directions between Tokyo and Kyoto or Shin-Osaka. There is also a short Left-Side Fuji moment near Shin-Fuji to Shizuoka, when Fuji can appear on Seat A.",
        link: "spots/left-fuji.html",
        linkText: "See Left-Side Fuji",
      },
      {
        q: "When can you see Mt. Fuji from the Shinkansen?",
        a: "From Tokyo, start watching about 40-45 minutes after departure on a Nozomi train. The biggest view is around Mishima to Shin-Fuji and usually lasts only a few minutes. On clear days, you may also glimpse Fuji closer to Tokyo or farther west near Lake Hamana.",
        link: "spots/fuji.html",
        linkText: "See the Mt. Fuji view",
      },
      {
        q: "What else can you see from the Tokaido Shinkansen window?",
        a: "Sagami Bay, Atami, Lake Hamana, castles, To-ji Temple, mountains, factories, signs, and other short-lived views make the ride itself part of the journey.",
        link: "index.html#gallery",
        linkText: "Browse the field guide",
      },
    ],
  },
  "zh-Hant": {
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "東京 → 新大阪的車窗",
    railCountSuffix: " 個景色",
    railNowLabel: (name, min, seat) => `<b>${name}</b>東京出發約${min}分鐘 · ${seat}`,
    railCta: "依你的列車建立指南",
    railLead: `選擇列車後，可依實際班次查看${SPOT_COUNT}個景色的預計通過時間。`,
    railBottomCta: `依我的列車查看${SPOT_COUNT}個景色`,
    railFoot: `從照片瀏覽${SPOT_COUNT}個景色 →`,
    railStationSuffix: "分",
    mobileSpotRailLabel: "東京至新大阪的代表車窗景色",
    mobileSpotMeta: (min, seat) => `東京出發約${min}分鐘 · ${seat}座`,
    mobileSpotAction: "閱讀指南",
    sideA: "A座 · 海側",
    sideE: "E座 · 山側",
    sideBoth: "左右兩側",
    hamanakoSide: "A座 · 海側 / E座 · 山側",
  },
  "zh-Hans": {
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "东京 → 新大阪的车窗",
    railCountSuffix: " 个景色",
    railNowLabel: (name, min, seat) => `<b>${name}</b>从东京出发约${min}分钟 · ${seat}`,
    railCta: "按我的列车生成指南",
    railLead: `选择列车后，可按实际班次查看${SPOT_COUNT}个景色的预计经过时间。`,
    railBottomCta: `按我的列车查看${SPOT_COUNT}个景色`,
    railFoot: `从照片浏览${SPOT_COUNT}个景色 →`,
    railStationSuffix: "分",
    mobileSpotRailLabel: "东京至新大阪的代表性车窗景色",
    mobileSpotMeta: (min, seat) => `从东京出发约${min}分钟 · ${seat}座`,
    mobileSpotAction: "阅读指南",
    sideA: "A座 · 海侧",
    sideE: "E座 · 山侧",
    sideBoth: "左右两侧",
    hamanakoSide: "A座 · 海侧 / E座 · 山侧",
  },
  ko: {
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "도쿄 → 신오사카 차창",
    railCountSuffix: "개 풍경",
    railNowLabel: (name, min, seat) => `<b>${name}</b>도쿄에서 약 ${min}분 · ${seat}`,
    railCta: "내 열차로 가이드 만들기",
    railLead: `열차를 선택하면 ${SPOT_COUNT}개 풍경의 예상 통과 시간을 실제 운행에 맞춰 볼 수 있습니다.`,
    railBottomCta: `내 열차 시간으로 ${SPOT_COUNT}개 풍경 보기`,
    railFoot: `사진으로 ${SPOT_COUNT}개 풍경 보기 →`,
    railStationSuffix: "분",
    mobileSpotRailLabel: "도쿄에서 신오사카까지의 대표 차창 풍경",
    mobileSpotMeta: (min, seat) => `도쿄에서 약 ${min}분 · ${seat}석`,
    mobileSpotAction: "가이드 보기",
    sideA: "A석 · 바다 쪽",
    sideE: "E석 · 산 쪽",
    sideBoth: "양쪽",
    hamanakoSide: "A석 · 바다 쪽 / E석 · 산 쪽",
  },
  fr: {
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "Vues Tokyo → Shin-Osaka",
    railCountSuffix: " vues",
    railNowLabel: (name, min, seat) => `<b>${name}</b> À environ ${min} min de Tokyo · ${seat}`,
    railCta: "Créer le guide de mon train",
    railLead: `Choisissez votre train pour connaître l'heure de passage prévue devant chacune des ${SPOT_COUNT} vues.`,
    railBottomCta: `Voir les ${SPOT_COUNT} vues à l'heure de mon train`,
    railFoot: `Parcourir les ${SPOT_COUNT} vues en photos →`,
    railStationSuffix: " min",
    mobileSpotRailLabel: "Vues emblématiques entre Tokyo et Shin-Osaka",
    mobileSpotMeta: (min, seat) => `À environ ${min} min · siège ${seat}`,
    mobileSpotAction: "Lire le guide",
    sideA: "Siège A · côté mer",
    sideE: "Siège E · côté montagne",
    sideBoth: "Des deux côtés",
    hamanakoSide: "Siège A · côté mer / siège E · côté montagne",
  },
  de: {
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "Ausblicke Tokio → Shin-Osaka",
    railCountSuffix: " Ausblicke",
    railNowLabel: (name, min, seat) => `<b>${name}</b> Etwa ${min} Min. ab Tokio · ${seat}`,
    railCta: "Reiseplan für meinen Zug erstellen",
    railLead: `Wählen Sie Ihren Zug, um die voraussichtliche Vorbeifahrtszeit für alle ${SPOT_COUNT} Ausblicke zu sehen.`,
    railBottomCta: `Alle ${SPOT_COUNT} Ausblicke passend zu meinem Zug anzeigen`,
    railFoot: `Alle ${SPOT_COUNT} Ausblicke in Fotos ansehen →`,
    railStationSuffix: " Min.",
    mobileSpotRailLabel: "Empfohlene Ausblicke zwischen Tokio und Shin-Osaka",
    mobileSpotMeta: (min, seat) => `Etwa ${min} Min. · Sitz ${seat}`,
    mobileSpotAction: "Guide lesen",
    sideA: "Sitz A · Meerseite",
    sideE: "Sitz E · Bergseite",
    sideBoth: "Auf beiden Seiten",
    hamanakoSide: "Sitz A · Meerseite / Sitz E · Bergseite",
  },
  es: {
    railEyebrow: "Tokaido Shinkansen",
    railTitle: "Vistas Tokio → Shin-Osaka",
    railCountSuffix: " vistas",
    railNowLabel: (name, min, seat) => `<b>${name}</b> A unos ${min} min de Tokio · ${seat}`,
    railCta: "Crear la guía de mi tren",
    railLead: `Elige tu tren para ver la hora estimada de paso por cada una de las ${SPOT_COUNT} vistas.`,
    railBottomCta: `Ver las ${SPOT_COUNT} vistas a la hora de mi tren`,
    railFoot: `Explorar las ${SPOT_COUNT} vistas en fotos →`,
    railStationSuffix: " min",
    mobileSpotRailLabel: "Vistas destacadas entre Tokio y Shin-Osaka",
    mobileSpotMeta: (min, seat) => `A unos ${min} min · asiento ${seat}`,
    mobileSpotAction: "Leer la guía",
    sideA: "Asiento A · lado del mar",
    sideE: "Asiento E · lado de la montaña",
    sideBoth: "A ambos lados",
    hamanakoSide: "Asiento A · lado del mar / asiento E · lado de la montaña",
  },
};

const GUIDE_RAIL_LOCALIZATION = {
  "zh-Hant": {
    stations: {
      Tokyo: "東京", Shinagawa: "品川", "Shin-Yokohama": "新橫濱", Odawara: "小田原",
      Atami: "熱海", Mishima: "三島", "Shin-Fuji": "新富士", Shizuoka: "靜岡",
      Kakegawa: "掛川", Hamamatsu: "濱松", Toyohashi: "豐橋", "Mikawa-Anjo": "三河安城",
      Nagoya: "名古屋", "Gifu-Hashima": "岐阜羽島", Maibara: "米原", Kyoto: "京都", "Shin-Osaka": "新大阪",
    },
    spots: {
      "sekigahara-battlefield": "關原古戰場",
      "tokyo-tower": "東京鐵塔", "ota-fuji": "大田區的富士山", "maruko-bridge": "丸子橋",
      "musashi-kosugi-towers": "武藏小杉高樓群", "sagami-fuji": "相模平原遠眺富士山",
      "727-board": "727與248號看板", hinataoka: "日向岡山坡住宅區", "putiputi-sign": "「我是誰？」看板",
      "odawara-castle": "小田原城", "gyoran-kannon": "魚籃大觀音像", odawara: "熱海與初島", "shiraitogawa-bridge": "相模灣與白糸川鐵橋", "maibara-test-trains": "米原的新幹線試驗車輛",
      fuji: "富士山", "fuji-bus-sales": "富士巴士銷售展示場", "shimizu-port-chikyu": "清水港與CHIKYU深海探查船", granship: "格蘭希普", "left-fuji": "左富士",
      "sapporo-shizuoka-factory": "札幌啤酒靜岡工廠", "shizuoka-tea-fields": "靜岡茶園", kakegawa: "掛川城", "genki-sign": "悉平加油看板",
      hamanako: "濱名湖", "hamanako-fuji": "濱名湖遠眺富士山", "toyohashi-tateiwa": "豐橋立岩巨石",
      "mikawa-oshima": "三河大島", "nichiban-anjo": "CELLOTAPE牆面看板",
      "nagoya-station-skyline": "名古屋站前天際線", "kirin-beer-factory": "麒麟啤酒工廠",
      kiyosu: "清洲城", "solar-ark": "Solar Ark太陽能設施", "gifu-castle": "岐阜城",
      kinshozan: "金生山", "nangu-taisha": "南宮大社大鳥居", ibuki: "伊吹山", "ibuki-seat-a": "A座看伊吹山",
      "sawayama-castle": "佐和山城跡", "hikone-castle": "彦根城", "kannonji-castle": "觀音寺城跡",
      "omi-fuji": "近江富士", "seta-karahashi": "瀨田唐橋", toji: "東寺五重塔", "rakusai-egg-tanks": "洛西淨化中心蛋形消化槽", "edo-castle-fujimi-yagura": "江戶城富士見櫓", "kaguya-no-akari": "輝夜之燈配水塔", "yamazaki-distillery": "三得利山崎蒸溜所",
      "torikai-train-depot": "鳥飼新幹線車輛基地",
      "727-sign": "727 COSMETICS看板", "mishima-catapult": "三島車輛所的彈射台", "fuji-pipe-sign": "Fujipipe屋頂看板", "fuji-paper-mills": "富士的造紙工廠", "fujikawa-bridge": "富士川鐵橋與水管橋", "gifu-hashima-mahalo": "岐阜羽島的Mahalo看板", "sennenq-sign": "千年灸看板", "fujitec-big-wing": "FUJITEC Big Wing", "lotte-shiga": "樂天滋賀工廠的零食看板", "pocari-fukuroi": "大塚製藥寶礦力水得工廠", "gamagori-greenhouses": "豐橋至蒲郡的溫室群", "hirakata-park-wheel": "枚方公園摩天輪",
    },
  },
  "zh-Hans": {
    stations: {
      Tokyo: "东京", Shinagawa: "品川", "Shin-Yokohama": "新横滨", Odawara: "小田原",
      Atami: "热海", Mishima: "三岛", "Shin-Fuji": "新富士", Shizuoka: "静冈",
      Kakegawa: "挂川", Hamamatsu: "滨松", Toyohashi: "丰桥", "Mikawa-Anjo": "三河安城",
      Nagoya: "名古屋", "Gifu-Hashima": "岐阜羽岛", Maibara: "米原", Kyoto: "京都", "Shin-Osaka": "新大阪",
    },
    spots: {
      "sekigahara-battlefield": "关原古战场",
      "tokyo-tower": "东京塔", "ota-fuji": "大田区远眺富士山", "maruko-bridge": "丸子桥",
      "musashi-kosugi-towers": "武藏小杉高楼群", "sagami-fuji": "相模平原远眺富士山",
      "727-board": "727与248号广告牌", hinataoka: "日向冈山坡住宅区", "putiputi-sign": "“我是谁？”广告牌",
      "odawara-castle": "小田原城", "gyoran-kannon": "鱼篮大观音像", odawara: "热海与初岛", "shiraitogawa-bridge": "相模湾与白糸川铁桥", "maibara-test-trains": "米原的新干线试验车辆",
      fuji: "富士山", "fuji-bus-sales": "富士巴士销售展示场", "shimizu-port-chikyu": "清水港与CHIKYU深海钻探船", granship: "格兰希普", "left-fuji": "左富士",
      "sapporo-shizuoka-factory": "札幌啤酒静冈工厂", "shizuoka-tea-fields": "静冈茶园", kakegawa: "挂川城", "genki-sign": "悉平加油广告牌",
      hamanako: "滨名湖", "hamanako-fuji": "滨名湖远眺富士山", "toyohashi-tateiwa": "丰桥立岩巨石",
      "mikawa-oshima": "三河大岛", "nichiban-anjo": "CELLOTAPE墙面广告",
      "nagoya-station-skyline": "名古屋站前天际线", "kirin-beer-factory": "麒麟啤酒工厂",
      kiyosu: "清洲城", "solar-ark": "Solar Ark太阳能设施", "gifu-castle": "岐阜城",
      kinshozan: "金生山", "nangu-taisha": "南宫大社大鸟居", ibuki: "伊吹山", "ibuki-seat-a": "A座席眺望伊吹山",
      "sawayama-castle": "佐和山城遗址", "hikone-castle": "彦根城", "kannonji-castle": "观音寺城遗址",
      "omi-fuji": "近江富士", "seta-karahashi": "濑田唐桥", toji: "东寺五重塔", "rakusai-egg-tanks": "洛西净化中心蛋形消化罐", "edo-castle-fujimi-yagura": "江户城富士见橹", "kaguya-no-akari": "辉夜之灯配水塔", "yamazaki-distillery": "三得利山崎蒸馏所",
      "torikai-train-depot": "鸟饲新干线车辆基地",
      "727-sign": "727 COSMETICS广告牌", "mishima-catapult": "三岛车辆所的弹射台", "fuji-pipe-sign": "Fujipipe屋顶广告牌", "fuji-paper-mills": "富士的造纸厂", "fujikawa-bridge": "富士川铁桥与水管桥", "gifu-hashima-mahalo": "岐阜羽岛的Mahalo广告牌", "sennenq-sign": "千年灸广告牌", "fujitec-big-wing": "FUJITEC Big Wing", "lotte-shiga": "乐天滋贺工厂的零食广告牌", "pocari-fukuroi": "大冢制药宝矿力水特工厂", "gamagori-greenhouses": "丰桥至蒲郡的温室群", "hirakata-park-wheel": "枚方公园摩天轮",
    },
  },
  ko: {
    stations: {
      Tokyo: "도쿄", Shinagawa: "시나가와", "Shin-Yokohama": "신요코하마", Odawara: "오다와라",
      Atami: "아타미", Mishima: "미시마", "Shin-Fuji": "신후지", Shizuoka: "시즈오카",
      Kakegawa: "가케가와", Hamamatsu: "하마마쓰", Toyohashi: "도요하시", "Mikawa-Anjo": "미카와안조",
      Nagoya: "나고야", "Gifu-Hashima": "기후하시마", Maibara: "마이바라", Kyoto: "교토", "Shin-Osaka": "신오사카",
    },
    spots: {
      "sekigahara-battlefield": "세키가하라 전적지",
      "tokyo-tower": "도쿄 타워", "ota-fuji": "오타에서 보이는 후지산", "maruko-bridge": "마루코교",
      "musashi-kosugi-towers": "무사시코스기 타워맨션", "sagami-fuji": "사가미 평야 너머의 후지산",
      "727-board": "727·248 간판", hinataoka: "히나타오카 언덕 주택가", "putiputi-sign": "「나는 누구일까요?」 간판",
      "odawara-castle": "오다와라성", "gyoran-kannon": "교란 관음상", odawara: "아타미와 하쓰시마", "shiraitogawa-bridge": "사가미만과 시라이토가와 철교", "maibara-test-trains": "마이바라의 신칸센 시험 차량",
      fuji: "후지산", "fuji-bus-sales": "후지버스판매 전시장", "shimizu-port-chikyu": "시미즈항과 CHIKYU 심해 시추선", granship: "그랜십", "left-fuji": "왼쪽 후지산",
      "sapporo-shizuoka-factory": "삿포로 맥주 시즈오카 공장", "shizuoka-tea-fields": "시즈오카 차밭", kakegawa: "가케가와성", "genki-sign": "싯페이 응원 간판",
      hamanako: "하마나호", "hamanako-fuji": "하마나호 너머의 후지산", "toyohashi-tateiwa": "도요하시 다테이와 바위",
      "mikawa-oshima": "미카와오시마", "nichiban-anjo": "CELLOTAPE 벽 간판",
      "nagoya-station-skyline": "나고야역 스카이라인", "kirin-beer-factory": "기린 맥주 공장",
      kiyosu: "기요스성", "solar-ark": "솔라 아크 태양광 시설", "gifu-castle": "기후성",
      kinshozan: "긴쇼산", "nangu-taisha": "난구 다이샤 대도리이", ibuki: "이부키산", "ibuki-seat-a": "A석에서 보는 이부키산",
      "sawayama-castle": "사와야마성 유적", "hikone-castle": "히코네성", "kannonji-castle": "간논지성 유적",
      "omi-fuji": "오미후지", "seta-karahashi": "세타노 가라하시", toji: "도지 오층탑", "rakusai-egg-tanks": "라쿠사이 하수처리장 달걀형 탱크", "edo-castle-fujimi-yagura": "에도성 후지미 망루", "kaguya-no-akari": "가구야노토 급수탑", "yamazaki-distillery": "산토리 야마자키 증류소",
      "torikai-train-depot": "도리카이 신칸센 차량기지",
      "727-sign": "727 COSMETICS 간판", "mishima-catapult": "미시마 차량소 캐터펄트", "fuji-pipe-sign": "후지파이프 옥상 간판", "fuji-paper-mills": "후지의 제지 공장", "fujikawa-bridge": "후지강 철교와 수도관교", "gifu-hashima-mahalo": "기후하시마 마할로 간판", "sennenq-sign": "센넨큐 간판", "fujitec-big-wing": "FUJITEC Big Wing", "lotte-shiga": "롯데 시가 공장 과자 간판", "pocari-fukuroi": "오츠카제약 포카리스웨트 공장", "gamagori-greenhouses": "도요하시~가마고리의 비닐하우스", "hirakata-park-wheel": "히라카타 파크 관람차",
    },
  },
  fr: {
    stations: {
      Tokyo: "Tokyo", Shinagawa: "Shinagawa", "Shin-Yokohama": "Shin-Yokohama", Odawara: "Odawara",
      Atami: "Atami", Mishima: "Mishima", "Shin-Fuji": "Shin-Fuji", Shizuoka: "Shizuoka",
      Kakegawa: "Kakegawa", Hamamatsu: "Hamamatsu", Toyohashi: "Toyohashi", "Mikawa-Anjo": "Mikawa-Anjo",
      Nagoya: "Nagoya", "Gifu-Hashima": "Gifu-Hashima", Maibara: "Maibara", Kyoto: "Kyoto", "Shin-Osaka": "Shin-Osaka",
    },
    spots: {
      "sekigahara-battlefield": "Champ de bataille de Sekigahara",
      "tokyo-tower": "Tour de Tokyo", "ota-fuji": "Mont Fuji depuis Ota", "maruko-bridge": "Pont Maruko",
      "musashi-kosugi-towers": "Tours de Musashi-Kosugi", "sagami-fuji": "Mont Fuji au-delà de la plaine de Sagami",
      "727-board": "Panneaux 727 et 248", hinataoka: "Maisons sur la colline de Hinataoka", "putiputi-sign": "Panneau « Qui suis-je ? »",
      "odawara-castle": "Château d'Odawara", "gyoran-kannon": "Grande statue de Gyoran Kannon", odawara: "Atami et Hatsushima", "shiraitogawa-bridge": "Baie de Sagami et pont de Shiraitogawa", "maibara-test-trains": "Trains d’essai Shinkansen à Maibara",
      fuji: "Mont Fuji", "fuji-bus-sales": "Parc de bus Fuji Bus Sales", "shimizu-port-chikyu": "Port de Shimizu et navire CHIKYU", granship: "Granship", "left-fuji": "Fuji côté gauche",
      "sapporo-shizuoka-factory": "Brasserie Sapporo de Shizuoka", "shizuoka-tea-fields": "Champs de thé de Shizuoka", kakegawa: "Château de Kakegawa", "genki-sign": "Panneau d'encouragement Shippei",
      hamanako: "Lac Hamana", "hamanako-fuji": "Mont Fuji depuis le lac Hamana", "toyohashi-tateiwa": "Rocher Tateiwa de Toyohashi",
      "mikawa-oshima": "Île de Mikawa-Oshima", "nichiban-anjo": "Façade CELLOTAPE",
      "nagoya-station-skyline": "Panorama de la gare de Nagoya", "kirin-beer-factory": "Brasserie Kirin",
      kiyosu: "Château de Kiyosu", "solar-ark": "Centrale solaire Solar Ark", "gifu-castle": "Château de Gifu",
      kinshozan: "Mont Kinshozan", "nangu-taisha": "Grand torii de Nangu Taisha", ibuki: "Mont Ibuki", "ibuki-seat-a": "Mont Ibuki depuis le siège A",
      "sawayama-castle": "Ruines du château de Sawayama", "hikone-castle": "Château de Hikone", "kannonji-castle": "Ruines du château de Kannonji",
      "omi-fuji": "Omi Fuji", "seta-karahashi": "Pont Seta no Karahashi", toji: "Pagode à cinq étages de To-ji", "rakusai-egg-tanks": "Cuves ovoïdes de Rakusai", "edo-castle-fujimi-yagura": "Tourelle Fujimi du château d’Edo", "kaguya-no-akari": "Château d’eau Kaguya no To", "yamazaki-distillery": "Distillerie Suntory Yamazaki",
      "torikai-train-depot": "Dépôt Shinkansen de Torikai",
      "727-sign": "Panneau 727 COSMETICS", "mishima-catapult": "Catapulte Shinkansen de Mishima", "fuji-pipe-sign": "Panneau Fujipipe sur le toit", "fuji-paper-mills": "Papeteries de Fuji", "fujikawa-bridge": "Pont de la Fuji et pont-conduite", "gifu-hashima-mahalo": "Panneau Mahalo à Gifu-Hashima", "sennenq-sign": "Panneau Sennen Kyū", "fujitec-big-wing": "FUJITEC Big Wing", "lotte-shiga": "Panneaux de confiserie de Lotte Shiga", "pocari-fukuroi": "Usine Pocari Sweat d'Otsuka", "gamagori-greenhouses": "Serres de Toyohashi à Gamagori", "hirakata-park-wheel": "Grande roue de Hirakata Park",
    },
  },
  de: {
    stations: {
      Tokyo: "Tokio", Shinagawa: "Shinagawa", "Shin-Yokohama": "Shin-Yokohama", Odawara: "Odawara",
      Atami: "Atami", Mishima: "Mishima", "Shin-Fuji": "Shin-Fuji", Shizuoka: "Shizuoka",
      Kakegawa: "Kakegawa", Hamamatsu: "Hamamatsu", Toyohashi: "Toyohashi", "Mikawa-Anjo": "Mikawa-Anjo",
      Nagoya: "Nagoya", "Gifu-Hashima": "Gifu-Hashima", Maibara: "Maibara", Kyoto: "Kyoto", "Shin-Osaka": "Shin-Osaka",
    },
    spots: {
      "sekigahara-battlefield": "Schlachtfeld von Sekigahara",
      "tokyo-tower": "Tokyo Tower", "ota-fuji": "Fuji vom Stadtbezirk Ota", "maruko-bridge": "Maruko-Brücke",
      "musashi-kosugi-towers": "Hochhäuser von Musashi-Kosugi", "sagami-fuji": "Fuji über der Sagami-Ebene",
      "727-board": "Schilder 727 und 248", hinataoka: "Häuser am Hang von Hinataoka", "putiputi-sign": "„Wer bin ich?“-Schild",
      "odawara-castle": "Burg Odawara", "gyoran-kannon": "Große Gyoran-Kannon-Statue", odawara: "Atami und Hatsushima", "shiraitogawa-bridge": "Sagami-Bucht und Shiraitogawa-Brücke", "maibara-test-trains": "Shinkansen-Testzüge in Maibara",
      "fuji-pipe-sign": "Fuji-Pipe-Schild", fuji: "Fuji", "fuji-bus-sales": "Busgelände von Fuji Bus Sales", "shimizu-port-chikyu": "Hafen Shimizu und Forschungsschiff CHIKYU", granship: "Granship", "left-fuji": "Fuji auf der linken Seite",
      "sapporo-shizuoka-factory": "Sapporo-Brauerei Shizuoka", "shizuoka-tea-fields": "Teefelder von Shizuoka", kakegawa: "Burg Kakegawa", "genki-sign": "Shippei-Aufmunterungsschild",
      hamanako: "Hamana-See", "hamanako-fuji": "Fuji vom Hamana-See", "toyohashi-tateiwa": "Tateiwa-Felsen in Toyohashi",
      "mikawa-oshima": "Insel Mikawa-Oshima", "nichiban-anjo": "CELLOTAPE-Fassade",
      "nagoya-station-skyline": "Skyline am Bahnhof Nagoya", "kirin-beer-factory": "Kirin-Brauerei",
      kiyosu: "Burg Kiyosu", "solar-ark": "Solaranlage Solar Ark", "gifu-castle": "Burg Gifu",
      kinshozan: "Berg Kinshozan", "nangu-taisha": "Großes Torii des Nangu Taisha", ibuki: "Berg Ibuki", "ibuki-seat-a": "Berg Ibuki vom Sitz A", "fujitec-big-wing": "Fujitec Big Wing",
      "sawayama-castle": "Ruinen der Burg Sawayama", "hikone-castle": "Burg Hikone", "kannonji-castle": "Ruinen der Burg Kannonji",
      "omi-fuji": "Omi-Fuji", "seta-karahashi": "Seta-no-Karahashi-Brücke", toji: "Fünfstöckige Pagode des To-ji", "rakusai-egg-tanks": "Eiförmige Tanks in Rakusai", "edo-castle-fujimi-yagura": "Fujimi-Turm der Burg Edo", "kaguya-no-akari": "Wasserturm Kaguya no To", "yamazaki-distillery": "Suntory-Yamazaki-Destillerie",
      "torikai-train-depot": "Shinkansen-Betriebswerk Torikai",
      "727-sign": "727-COSMETICS-Schild", "mishima-catapult": "Shinkansen-Katapult in Mishima", "fuji-paper-mills": "Papierfabriken von Fuji", "fujikawa-bridge": "Fujikawa-Brücke und Wasserrohrbrücke", "gifu-hashima-mahalo": "Mahalo-Schild in Gifu-Hashima", "sennenq-sign": "Sennen-Kyū-Schild", "lotte-shiga": "Süßwarenschilder von Lotte Shiga", "pocari-fukuroi": "Pocari-Sweat-Werk von Otsuka", "gamagori-greenhouses": "Gewächshäuser von Toyohashi bis Gamagori", "hirakata-park-wheel": "Riesenrad im Hirakata Park",
    },
  },
  es: {
    stations: {
      Tokyo: "Tokio", Shinagawa: "Shinagawa", "Shin-Yokohama": "Shin-Yokohama", Odawara: "Odawara",
      Atami: "Atami", Mishima: "Mishima", "Shin-Fuji": "Shin-Fuji", Shizuoka: "Shizuoka",
      Kakegawa: "Kakegawa", Hamamatsu: "Hamamatsu", Toyohashi: "Toyohashi", "Mikawa-Anjo": "Mikawa-Anjo",
      Nagoya: "Nagoya", "Gifu-Hashima": "Gifu-Hashima", Maibara: "Maibara", Kyoto: "Kioto", "Shin-Osaka": "Shin-Osaka",
    },
    spots: {
      "sekigahara-battlefield": "Campo de batalla de Sekigahara",
      "tokyo-tower": "Torre de Tokio", "ota-fuji": "Monte Fuji desde Ota", "maruko-bridge": "Puente Maruko",
      "musashi-kosugi-towers": "Torres de Musashi-Kosugi", "sagami-fuji": "Monte Fuji sobre la llanura de Sagami",
      "727-board": "Carteles 727 y 248", hinataoka: "Casas en la colina de Hinataoka", "putiputi-sign": "Cartel «¿Quién soy?»",
      "odawara-castle": "Castillo de Odawara", "gyoran-kannon": "Gran estatua de Gyoran Kannon", odawara: "Atami y Hatsushima", "shiraitogawa-bridge": "Bahía de Sagami y puente de Shiraitogawa", "maibara-test-trains": "Trenes de prueba Shinkansen en Maibara",
      "fuji-pipe-sign": "Cartel Fuji Pipe", fuji: "Monte Fuji", "fuji-bus-sales": "Explanada de buses Fuji Bus Sales", "shimizu-port-chikyu": "Puerto de Shimizu y buque CHIKYU", granship: "Granship", "left-fuji": "Fuji por el lado izquierdo",
      "sapporo-shizuoka-factory": "Cervecería Sapporo de Shizuoka", "shizuoka-tea-fields": "Campos de té de Shizuoka", kakegawa: "Castillo de Kakegawa", "genki-sign": "Cartel de ánimo de Shippei",
      hamanako: "Lago Hamana", "hamanako-fuji": "Monte Fuji desde el lago Hamana", "toyohashi-tateiwa": "Roca Tateiwa de Toyohashi",
      "mikawa-oshima": "Isla Mikawa-Oshima", "nichiban-anjo": "Fachada de CELLOTAPE",
      "nagoya-station-skyline": "Panorama de la estación de Nagoya", "kirin-beer-factory": "Fábrica de cerveza Kirin",
      kiyosu: "Castillo de Kiyosu", "solar-ark": "Instalación solar Solar Ark", "gifu-castle": "Castillo de Gifu",
      kinshozan: "Monte Kinshozan", "nangu-taisha": "Gran torii de Nangu Taisha", ibuki: "Monte Ibuki", "ibuki-seat-a": "Monte Ibuki desde el asiento A", "fujitec-big-wing": "Fujitec Big Wing",
      "sawayama-castle": "Ruinas del castillo de Sawayama", "hikone-castle": "Castillo de Hikone", "kannonji-castle": "Ruinas del castillo de Kannonji",
      "omi-fuji": "Omi Fuji", "seta-karahashi": "Puente Seta no Karahashi", toji: "Pagoda de cinco pisos de To-ji", "rakusai-egg-tanks": "Tanques ovalados de Rakusai", "edo-castle-fujimi-yagura": "Torre Fujimi del castillo de Edo", "kaguya-no-akari": "Torre de agua Kaguya no To", "yamazaki-distillery": "Destilería Suntory Yamazaki",
      "torikai-train-depot": "Depósito de Shinkansen de Torikai",
      "727-sign": "Cartel de 727 COSMETICS", "mishima-catapult": "Catapulta Shinkansen de Mishima", "fuji-paper-mills": "Papeleras de Fuji", "fujikawa-bridge": "Puente del río Fuji y puente acueducto", "gifu-hashima-mahalo": "Cartel Mahalo en Gifu-Hashima", "sennenq-sign": "Cartel de Sennen Kyū", "lotte-shiga": "Carteles de dulces de Lotte Shiga", "pocari-fukuroi": "Fábrica de Pocari Sweat de Otsuka", "gamagori-greenhouses": "Invernaderos de Toyohashi a Gamagori", "hirakata-park-wheel": "Noria de Hirakata Park",
    },
  },
};
// Shared guide rails include the new points; their full articles remain Japanese/English.
const billboardRailNames = {
  'zh-Hant': ['田丸屋芥末漬看板', '黃櫻「辛苦了」看板'],
  'zh-Hans': ['田丸屋芥末渍看板', '黄樱“辛苦了”看板'],
  fr: ['Panneau de wasabi Tamaruya', 'Panneau d’accueil Kizakura'],
  de: ['Tamaruya-Wasabi-Schild', 'Kizakura-Willkommensschild'],
  es: ['Letrero de wasabi Tamaruya', 'Letrero de bienvenida Kizakura'],
  ko: ['다마루야 와사비 절임 간판', '기자쿠라 수고하셨습니다 간판']
};
for (const [lang, names] of Object.entries(billboardRailNames)) {
  Object.assign(GUIDE_RAIL_LOCALIZATION[lang].spots, { 'tamaruya-wasabi-sign': names[0], 'kizakura-otsukaresama-sign': names[1] });
}
const kyotoTowerRailNames = {
  'zh-Hant': '京都塔與京都車站',
  'zh-Hans': '京都塔与京都站',
  ko: '교토 타워와 교토역',
  fr: 'La tour de Kyoto et la gare de Kyoto',
  de: 'Kyoto-Turm und Bahnhof Kyoto',
  es: 'Torre de Kioto y estación de Kioto',
  it: 'La Torre di Kyoto e la stazione di Kyoto',
  th: 'เกียวโตทาวเวอร์และสถานีเกียวโต',
};
for (const [lang, name] of Object.entries(kyotoTowerRailNames)) {
  if (GUIDE_RAIL_LOCALIZATION[lang]) GUIDE_RAIL_LOCALIZATION[lang].spots['kyoto-tower'] = name;
}
for (const [lang, name] of Object.entries({
  "zh-Hant": "八山橋", "zh-Hans": "八山桥", ko: "야쓰야마 다리",
  fr: "Pont Yatsuyama", de: "Yatsuyama-Brücke", es: "Puente Yatsuyama",
  it: "Ponte Yatsuyama", th: "สะพานยัตสึยามะ",
})) {
  if (GUIDE_RAIL_LOCALIZATION[lang]) GUIDE_RAIL_LOCALIZATION[lang].spots["yatsuyama-bridge"] = name;
}
for (const [lang, name] of Object.entries({
  "zh-Hant": "掛川市役所", "zh-Hans": "挂川市役所", ko: "가케가와 시청",
  fr: "Mairie de Kakegawa", de: "Rathaus Kakegawa", es: "Ayuntamiento de Kakegawa",
  it: "Municipio di Kakegawa", th: "ศาลาว่าการเมืองคาเคงาวะ",
})) {
  if (GUIDE_RAIL_LOCALIZATION[lang]) GUIDE_RAIL_LOCALIZATION[lang].spots["kakegawa-city-hall"] = name;
}


const GUIDE_MOBILE_SPOTS = [
  { id: "tokyo-tower", min: 3, seat: "E" },
  { id: "odawara", min: 36, seat: "A" },
  { id: "fuji", min: 43, seat: "E" },
  { id: "hamanako", min: 73, seat: "E" },
  { id: "solar-ark", min: 103, seat: "E" },
  { id: "toji", min: 131, seat: "A" },
];

const GUIDE_MOBILE_SPOT_NAMES = {
  ja: {
    "tokyo-tower": "東京タワー", odawara: "熱海と初島", fuji: "富士山",
    hamanako: "浜名湖", "solar-ark": "ソーラーアーク", toji: "東寺五重塔",
  },
  en: {
    "tokyo-tower": "Tokyo Tower", odawara: "Atami & Hatsushima", fuji: "Mt. Fuji",
    hamanako: "Lake Hamana", "solar-ark": "Solar Ark", toji: "Toji Five-Story Pagoda",
  },
  "zh-Hant": {
    "tokyo-tower": "東京鐵塔", odawara: "熱海與初島", fuji: "富士山",
    hamanako: "濱名湖", "solar-ark": "Solar Ark", toji: "東寺五重塔",
  },
  "zh-Hans": {
    "tokyo-tower": "东京塔", odawara: "热海与初岛", fuji: "富士山",
    hamanako: "滨名湖", "solar-ark": "Solar Ark", toji: "东寺五重塔",
  },
  ko: {
    "tokyo-tower": "도쿄 타워", odawara: "아타미와 하쓰시마", fuji: "후지산",
    hamanako: "하마나호", "solar-ark": "솔라 아크", toji: "도지 오층탑",
  },
  fr: {
    "tokyo-tower": "Tour de Tokyo", odawara: "Atami et Hatsushima", fuji: "Mont Fuji",
    hamanako: "Lac Hamana", "solar-ark": "Solar Ark", toji: "Pagode de To-ji",
  },
  de: {
    "tokyo-tower": "Tokyo Tower", odawara: "Atami und Hatsushima", fuji: "Fuji",
    hamanako: "Hamana-See", "solar-ark": "Solar Ark", toji: "To-ji-Pagode",
  },
  es: {
    "tokyo-tower": "Torre de Tokio", odawara: "Atami y Hatsushima", fuji: "Monte Fuji",
    hamanako: "Lago Hamana", "solar-ark": "Solar Ark", toji: "Pagoda de To-ji",
  },
};

const GUIDE_MOBILE_SPOT_HOOKS = {
  "zh-Hant": {
    "tokyo-tower": "東京天空中的紅色高塔。", odawara: "穿過隧道，海景豁然展開。", fuji: "日本最知名的三分鐘。",
    hamanako: "列車像在湖面上奔馳。", "solar-ark": "即將告別的太陽之船。", toji: "一眼就知道，京都到了。",
  },
  "zh-Hans": {
    "tokyo-tower": "东京天空中的红色高塔。", odawara: "穿过隧道，海景豁然展开。", fuji: "日本最著名的三分钟。",
    hamanako: "列车仿佛行驶在湖面上。", "solar-ark": "即将告别的太阳之船。", toji: "一眼就知道，京都到了。",
  },
  ko: {
    "tokyo-tower": "도쿄 하늘의 붉은 타워.", odawara: "터널 사이로 바다가 열립니다.", fuji: "일본에서 가장 유명한 3분.",
    hamanako: "열차가 호수 위를 달립니다.", "solar-ark": "곧 마지막이 될 태양의 배.", toji: "교토에 왔다는 것을 단번에 알 수 있습니다.",
  },
  fr: {
    "tokyo-tower": "La tour rouge dans le ciel de Tokyo.", odawara: "Entre deux tunnels, la mer apparaît.", fuji: "Les trois minutes les plus célèbres du Japon.",
    hamanako: "Le train semble glisser sur le lac.", "solar-ark": "Le vaisseau solaire bientôt disparu.", toji: "Un seul regard suffit : vous êtes à Kyoto.",
  },
  de: {
    "tokyo-tower": "Der rote Turm über Tokio.", odawara: "Zwischen den Tunneln öffnet sich der Blick aufs Meer.", fuji: "Die berühmtesten drei Minuten Japans.",
    hamanako: "Der Zug scheint über den See zu gleiten.", "solar-ark": "Das Sonnenschiff, das bald verschwindet.", toji: "Ein Blick genügt: Sie sind in Kyoto.",
  },
  es: {
    "tokyo-tower": "La torre roja en el cielo de Tokio.", odawara: "Entre túneles se abre la vista al mar.", fuji: "Los tres minutos más famosos de Japón.",
    hamanako: "El tren parece deslizarse sobre el lago.", "solar-ark": "La nave solar que pronto desaparecerá.", toji: "Basta una mirada: has llegado a Kioto.",
  },
};
const kyotoTowerMobileHooks = {
  'zh-Hant': '車站後方的白塔。',
  'zh-Hans': '车站后方的白塔。',
  ko: '역 너머로 보이는 흰 탑.',
  fr: 'Une tour blanche au-delà de la gare.',
  de: 'Ein weißer Turm hinter dem Bahnhof.',
  es: 'Una torre blanca más allá de la estación.',
  it: 'Una torre bianca oltre la stazione.',
  th: 'หอคอยสีขาวที่มองเห็นพ้นสถานี',
};
for (const [lang, hook] of Object.entries(kyotoTowerMobileHooks)) {
  GUIDE_MOBILE_SPOT_HOOKS[lang] = { ...GUIDE_MOBILE_SPOT_HOOKS[lang], 'kyoto-tower': hook };
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function text(value) {
  return escapeHTML(value).replace(/\s+/g, " ").trim();
}

function rawText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function localized(value, lang) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.ja || value.en || "";
}

function jaAreaPhrase(area) {
  if (!area) return "この区間";
  return /付近|前後|あたり|区間/.test(area) ? area : `${area}付近`;
}

function enAreaPhrase(area) {
  if (!area) return "this section";
  if (/^Around\b/i.test(area)) return `around ${area.replace(/^Around\s+/i, "")}`;
  if (area.includes("→")) return `in the ${area} section`;
  return `around ${area}`;
}

function enApproachArea(area) {
  if (!area) return "this section";
  return area.replace(/^(Around|Just before|Just after)\s+/i, "");
}

function pagePath(lang, spotId = "") {
  if (spotId) return lang === "ja" ? `/spots/${spotId}.html` : `/en/spots/${spotId}.html`;
  return lang === "ja" ? "/" : "/en/";
}

function pageUrl(lang, spotId = "") {
  return `${siteRoot}${pagePath(lang, spotId)}`;
}

function appHref(lang, spotId = "", prefix = "../") {
  const hash = spotId ? `#spot-${spotId}` : "#journey";
  return lang === "en" ? `${prefix}en/start.html${hash}` : `${prefix}start.html${hash}`;
}

function liveHref(lang, prefix = "../") {
  return lang === "en" ? `${prefix}en/live/` : `${prefix}live/`;
}

function languageSwitchHref(lang, spotId) {
  return lang === "ja" ? `../en/spots/${spotId}.html` : `../../spots/${spotId}.html`;
}

function siteHeaderHTML(lang, prefix, jaHref, enHref, options = {}) {
  const ui = UI[lang];
  const tag = options.tag || "header";
  const staticAttr = options.staticMarker ? ` data-spot-page-shared-static="${options.staticMarker}"` : "";
  const homeHref = lang === "en" ? `${prefix}en/` : `${prefix}index.html`;
  const jaActive = lang === "ja" ? " active" : "";
  const enActive = lang === "en" ? " active" : "";
  return `<${tag} class="topbar"${staticAttr}>
    <a class="brand" href="${homeHref}">
      <span class="brand-mark">窓</span>
      <span class="brand-text">
        <span class="brand-name">${escapeHTML(ui.brand)}</span>
        <small class="brand-sub">${lang === "ja" ? "旅の瞬間を見逃さない" : "Discover more through the train window."}</small>
      </span>
    </a>
    <nav class="top-nav" aria-label="Primary">
      <a href="${lang === "en" ? `${prefix}en/start.html` : `${prefix}start.html`}">${lang === "ja" ? "列車選択" : "Train Search"}</a>
      <a href="${liveHref(lang, prefix)}">${lang === "ja" ? "音声ガイド" : "Audio Guide"}</a>
      <a href="${lang === "en" ? `${prefix}en/zukan.html` : `${prefix}zukan.html`}" data-cta-track="header_nav_click" data-cta-id="nav_features">${lang === "ja" ? "車窓図鑑" : "Field Guide"}</a>
      <a class="top-nav-stamp" href="${lang === "en" ? `${prefix}en/journal.html` : `${prefix}journal.html`}">${lang === "ja" ? "スタンプ帖" : "Journal"}</a>
      <details class="top-nav-more">
        <summary>${lang === "ja" ? "もっと見る" : "More"}</summary>
        <div class="top-nav-menu">
          <a class="top-nav-menu-stamp" href="${lang === "en" ? `${prefix}en/journal.html` : `${prefix}journal.html`}">${lang === "ja" ? "スタンプ帖" : "Journal"}</a>
          <a href="${prefix}${lang === "en" ? "en/" : ""}guide.html">${lang === "ja" ? "富士山を見る" : "See Mt. Fuji"}</a>
          <a href="${lang === "en" ? `${prefix}en/mieru.html` : `${prefix}mieru.html`}">${lang === "ja" ? "今日、富士山は見えるか" : "Visibility β"}</a>
          <a href="${lang === "en" ? `${prefix}en/window-artworks.html` : `${prefix}window-artworks.html`}">${lang === "ja" ? "車窓の作品集" : "Window Artworks"}</a>
          ${lang === "ja" ? `<a href="${prefix}sudoori/index.html#stories">素通りの街</a><a href="${prefix}window-quiz.html">車窓クイズ</a>\n          ` : ""}<a href="${lang === "en" ? `${prefix}en/references.html` : `${prefix}references.html`}">${lang === "ja" ? "リンク集" : "Links"}</a>
          <a href="${prefix}${lang === "en" ? "en/" : ""}contact.html">${lang === "ja" ? "お問い合わせ" : "Contact"}</a>
          <a href="${lang === "en" ? `${prefix}en/privacy.html` : `${prefix}privacy.html`}">${lang === "ja" ? "プライバシーポリシー" : "Privacy Policy"}</a>
        </div>
      </details>
    </nav>
    <div class="lang-switch" role="group" aria-label="Language">
      <a class="${jaActive.trim()}" href="${escapeHTML(lang === "en" ? `${jaHref}${jaHref.includes("?") ? "&" : "?"}lang=ja` : jaHref)}">日本語</a>
      <a class="${enActive.trim()}" href="${escapeHTML(enHref)}">EN</a>
    </div>
  </${tag}>`;
}

function analyticsSnippet() {
  return `<script>
    (function () {
      if (window.MADO_EMBEDDED_WEB) return;
      var measurementId = "G-C2ESB694FV";
      var optoutKey = "mado-ga-optout";
      var params = new URLSearchParams(window.location.search);
      var host = window.location.hostname;
      var isNativeApp = !!(window.Capacitor && ((typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) || (typeof window.Capacitor.getPlatform === "function" && window.Capacitor.getPlatform() !== "web")));
      var isLocalPreview = !isNativeApp && (window.location.protocol === "file:" || host === "localhost" || host === "127.0.0.1");
      var storageOptedOut = false;

      try {
        if (params.get("ga") === "off" || params.get("ga_optout") === "1") {
          localStorage.setItem(optoutKey, "1");
        }
        if (params.get("ga") === "on" || params.get("ga_optout") === "0") {
          localStorage.removeItem(optoutKey);
        }
        storageOptedOut = localStorage.getItem(optoutKey) === "1";
      } catch (error) {
        storageOptedOut = false;
      }

      window.MADO_ANALYTICS_DISABLED = isLocalPreview || storageOptedOut;
      window["ga-disable-" + measurementId] = window.MADO_ANALYTICS_DISABLED;
      if (window.MADO_ANALYTICS_DISABLED) return;

      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      var script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
      document.head.appendChild(script);
      window.gtag("js", new Date());
      window.gtag("config", measurementId);
    })();
  </script>`;
}

function embeddedHeadHTML(prefix) {
  return `<script src="${prefix}app-embedded.js?v=${assetVersion("app-embedded.js")}"></script>
  <link rel="stylesheet" href="${prefix}app-embedded.css?v=${assetVersion("app-embedded.css")}">`;
}

function absoluteImageUrl(spot) {
  const image = spot.image || spot.photos?.[0]?.src || "images/og-shinkansen-window.png";
  return `${siteRoot}/${image}`;
}

function defaultOgImageUrl() {
  return `${siteRoot}/images/og-shinkansen-window.png`;
}

function isOwnPhotoSrc(src) {
  return typeof src === "string" && /michikusa/i.test(src);
}

// 構造化データに、このサイトにしか無い事実を載せる。
// 名前と説明だけなら誰でも書けるが、席側・東京からの分・見えている秒数・見つけやすさ・
// 座標をひとまとまりで持っているのはここだけで、回答エンジンが引く価値はそこにある。
// 数値がのぞみ基準の目安であることは、property名の側で明示する（断定しない）。
const SPOT_FACT_LABELS = {
  ja: {
    side: "座席側",
    sideE: "E席（京都方面へ向かって右）",
    sideA: "A席（京都方面へ向かって左）",
    minutes: "東京発からの目安（のぞみ基準・分）",
    duration: "見えている時間の目安（秒）",
    spotting: "見つけやすさ",
    levels: { easy: "やさしい", moderate: "ふつう", hard: "むずかしい" },
    cloudy: "曇りでも見えるか",
    cloudyYes: "見える",
  },
  en: {
    side: "Seat side",
    sideE: "Seat E (right-hand side heading to Kyoto)",
    sideA: "Seat A (left-hand side heading to Kyoto)",
    minutes: "Minutes after leaving Tokyo (Nozomi estimate)",
    duration: "Typical time in view (seconds)",
    spotting: "How hard it is to spot",
    levels: { easy: "Easy", moderate: "Medium", hard: "Hard" },
    cloudy: "Visible on a cloudy day",
    cloudyYes: "Yes",
  },
};

function spotAttractionJsonLd(spot, lang, url, data, desc, otherLang) {
  const L = SPOT_FACT_LABELS[lang] || SPOT_FACT_LABELS.en;
  const properties = [
    { name: L.side, value: sideLabel(spot, lang) },
    { name: L.minutes, value: spot.minutesFromTokyo },
  ];
  if (typeof spot.durationSec === 'number' && Number.isFinite(spot.durationSec) && spot.durationSec > 0) properties.push({ name: L.duration, value: spot.durationSec });
  if (spot.spotting) properties.push({ name: L.spotting, value: L.levels[spot.spotting] });
  // 曇天可否は true のときだけ載せる。未記載を「見えない」と読ませない。
  if (spot.visibleWhenCloudy) properties.push({ name: L.cloudy, value: L.cloudyYes });
  const attraction = {
    "@type": "TouristAttraction",
    "@id": `${url}#spot`,
    "name": data.name,
    "alternateName": localized(spot[otherLang], "name") || spot[otherLang]?.name || spot.ja.name,
    "description": desc,
    "image": spotOgImageUrl(spot),
    "touristType": "Railway window view",
    "additionalProperty": properties.map((property) => ({
      "@type": "PropertyValue",
      "name": property.name,
      "value": property.value,
    })),
  };
  if (spot.map && Number.isFinite(spot.map.lat) && Number.isFinite(spot.map.lng)) {
    attraction.geo = { "@type": "GeoCoordinates", latitude: spot.map.lat, longitude: spot.map.lng };
  }
  return attraction;
}

function spotOgImageUrl(spot) {
  return selectSpotOgImage(spot, appDir).url;
}

function sideLabel(spot, lang) {
  const ui = UI[lang];
  if (spot.id === "hamanako") return ui.hamanakoSide;
  if (localized(spot.sideLabel, lang)) return localized(spot.sideLabel, lang);
  if (spot.side === "A") return ui.sideA;
  if (spot.side === "E") return ui.sideE;
  return ui.sideBoth;
}

function description(spot, lang) {
  const data = spot[lang] || spot.ja || {};
  if (lang === "ja") {
    const firstSentence = rawText(data.story).split("。").filter(Boolean)[0] || data.hook || "";
    const suffix = "。";
    return text(`${data.name}は東海道新幹線の車窓から見えるスポットです。${sideLabel(spot, lang)}、${jaAreaPhrase(data.area)}。${firstSentence}${suffix}`);
  }
  const firstSentence = rawText(data.hook || data.story || "");
  const suffix = /[.!?]$/.test(firstSentence) ? "" : ".";
  return text(`${data.name} is a Tokaido Shinkansen window view ${enAreaPhrase(data.area)}. Watch from ${sideLabel(spot, lang)}. ${firstSentence}${suffix}`);
}

function creditText(value, lang) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.ja || value.en || "";
}

/* ===== 左ペイン =====
 *
 * PCでスポットページに着地したユーザーに、東海道新幹線の見どころ全体を
 * 意識させて列車検索・他スポットへの回遊を促す。
 * モバイルではレールを隠し、記事末尾の CTA に任せる。 */

/** 左ペインのタイムライン。SPOTS と ROUTE をここで直接使う */
function guideMobileSpotStripHTML(lang, prefix, spotHrefPrefix) {
  const ui = UI[lang];
  const names = GUIDE_MOBILE_SPOT_NAMES[lang];
  const cards = GUIDE_MOBILE_SPOTS.map((item) => {
    const spot = SPOTS.find((candidate) => candidate.id === item.id);
    if (!spot) throw new Error(`Guide mobile spot missing: ${item.id}`);
    const name = names[item.id];
    const image = spot.image || spot.photos?.[0]?.src || "images/og-shinkansen-window.png";
    const meta = ui.mobileSpotMeta(item.min, item.seat);
    const localizedSpot = spot[lang] || spot.en || spot.ja || {};
    const localizedName = names[item.id] || localizedSpot.name || item.id;
    const localizedHook = GUIDE_MOBILE_SPOT_HOOKS[lang]?.[item.id] || localizedSpot.hook || "";
    const rawCredit = creditText(spot.photoCredit, lang);
    const compactCredit = String(rawCredit).toLowerCase() === "michikusa"
      ? spot.photoCredit?.date || ""
      : String(rawCredit).match(/@[\w_]+/)?.[0] || rawCredit;
    const cardCredit = compactCredit ? `<small class="show-credit">${escapeHTML(compactCredit)}</small>` : "";
    const caption = `<span class="show-caption"><strong>${escapeHTML(`${spot.icon || ""} ${localizedName}`.trim())}</strong>${cardCredit}<span>${escapeHTML(localizedHook)}</span><span class="show-guide-link">${escapeHTML(ui.mobileSpotAction)}</span></span>`;
    const media = `<div class="show-media"><img src="${prefix}${escapeHTML(thumbnailSrc(image))}" alt="${escapeHTML(localizedName)}" loading="lazy" decoding="async"></div>`;
    const ariaLabel = `${localizedName}: ${ui.mobileSpotAction}`;
    const guideHref = spot.guideRoute?.[lang] || spot.guideRoute?.en;
    const cardHref = guideHref ? `${prefix}${guideHref}` : `${spotHrefPrefix}${item.id}.html`;
    return `<a class="show-card guide-mobile-spot-card" href="${escapeHTML(cardHref)}" data-guide-mobile-spot="${escapeHTML(item.id)}" aria-label="${escapeHTML(ariaLabel)}">
            ${media}
            ${caption}
          </a>`;
  }).join("\n          ");
  return `<div class="guide-mobile-spots" aria-label="${escapeHTML(ui.mobileSpotRailLabel)}">
          <div class="showcase-rail">
          ${cards}
          </div>
        </div>`;
}

function spotRailHTML(spot, lang, prefix, options = {}) {
  const ui = UI[lang];
  const currentId = spot.id;
  const spotHrefPrefix = options.spotHrefPrefix || "";
  const spotNames = options.spotNames || {};
  const stationNames = options.stationNames || {};
  const railPlacement = options.railPlacement || `${lang}_guide_rail`;

  const rows = [];
  for (const st of ROUTE.refStations) {
    rows.push({ kind: "station", min: st.min, name: stationNames[st.en] || st[lang] || st.en || st.ja, major: !!st.major });
  }
  for (const sp of SPOTS) {
    if (sp.minutesFromTokyo == null) continue;
    const data = sp[lang] || sp.ja || {};
    rows.push({
      kind: "spot",
      min: sp.minutesFromTokyo,
      id: sp.id,
      name: spotNames[sp.id] || data.name || sp.en?.name || sp.id,
      side: sp.side,
      thumb: sp.image ? sp.image : "",
      guide: spotGuideHref(sp),
      guideRoute: sp.guideRoute?.[lang] || sp.guideRoute?.en || "",
    });
  }
  rows.sort((a, b) => a.min - b.min || (a.kind === "station" ? -1 : 1));

  const me = SPOTS.find((sp) => sp.id === currentId);
  const meData = me?.[lang] || me?.ja || {};
  const nowLabel = me
    ? ui.railNowLabel(escapeHTML(spotNames[currentId] || meData.name || me?.en?.name || currentId), me.minutesFromTokyo, escapeHTML(sideLabel(me, lang)))
    : "";

  const items = rows
    .map((r) => {
      if (r.kind === "station") {
        return `<li class="spot-page-rail-row spot-page-rail-station${r.major ? " is-major" : ""}">` +
          `<span class="spot-page-rail-station-name">${escapeHTML(r.name)}</span>` +
          `<span class="spot-page-rail-station-min">${r.min}${escapeHTML(ui.railStationSuffix)}</span>` +
          `</li>`;
      }
      const isCurrent = r.id === currentId;
      const seatCls = r.side === "E" ? "is-e" : r.side === "A" ? "is-a" : "";
      const seatLabel = r.side === "E" ? "E" : r.side === "A" ? "A" : "—";
      const href = r.guideRoute ? `${prefix}${r.guideRoute}` : `${spotHrefPrefix}${r.guide || `${r.id}.html`}`;
      const trackingAttributes = options.trackSpotClicks
        ? ` data-guide-rail-spot="${escapeHTML(r.id)}" data-guide-rail-placement="${escapeHTML(railPlacement)}"`
        : "";
      const thumb = r.thumb
        ? `<span class="spot-page-rail-thumb-wrap">` +
            `<img class="spot-page-rail-thumb" src="${prefix}${escapeHTML(thumbnailSrc(r.thumb))}" alt="" loading="lazy" decoding="async" width="38" height="38">` +
            `<img class="spot-page-rail-preview" src="${prefix}${escapeHTML(thumbnailSrc(r.thumb))}" alt="" loading="lazy" decoding="async">` +
          `</span>`
        : `<span class="spot-page-rail-nothumb" aria-hidden="true"></span>`;
      return `<li class="spot-page-rail-row spot-page-rail-spot${isCurrent ? " is-current" : ""}">` +
        `<a class="spot-page-rail-link" href="${escapeHTML(href)}"${trackingAttributes}${isCurrent ? ' aria-current="page"' : ""}>` +
        thumb +
        `<span class="spot-page-rail-min">${r.min}</span>` +
        `<span class="spot-page-rail-name">${escapeHTML(r.name)}</span>` +
        `<span class="spot-page-rail-seat ${seatCls}">${seatLabel}</span>` +
        `</a></li>`;
    })
    .join("");

  const spotCount = SPOTS.filter((sp) => sp.minutesFromTokyo != null).length;

  const asideClass = options.asideClass || "spot-page-rail";
  const ctaHref = options.ctaHref || appHref(lang, "", prefix);
  const ctaAttributes = options.ctaAttributes ? ` ${options.ctaAttributes}` : "";
  const bottomCtaAttributes = options.bottomCtaAttributes ? ` ${options.bottomCtaAttributes}` : "";
  const railLead = options.showGuideLead ? `\n          <p class="spot-page-rail-lead">${escapeHTML(ui.railLead)}</p>` : "";
  const bottomCta = options.showBottomCta
    ? `\n        <a class="spot-page-rail-cta spot-page-rail-cta-bottom" href="${escapeHTML(ctaHref)}"${bottomCtaAttributes}>${escapeHTML(ui.railBottomCta)}</a>`
    : "";
  const footHref = options.footHref || `${prefix}zukan.html`;
  const affiliatePlacement = options.affiliatePlacement || `${lang}_spot_rail_after_route`;
  const affiliateHTML = !options.includeAffiliate ? "" : lang === "ja"
    ? `<div class="spot-page-rail-affiliate-group" id="spotRailAffiliate">
          <p class="spot-page-rail-affiliate-label">広告</p>
          <div class="spot-page-rail-affiliate" data-affiliate-module data-affiliate-partner="valuecommerce" data-affiliate-offer="nta_shinkansen_hotel" data-affiliate-placement="${escapeHTML(affiliatePlacement)}_primary" data-affiliate-language="ja" data-affiliate-context="spot">
            <div class="spot-page-rail-affiliate-banner">
              <a href="//ck.jp.ap.valuecommerce.com/servlet/referral?sid=2833638&amp;pid=892671040" target="_blank" rel="sponsored nofollow noopener"><img src="//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=2833638&amp;pid=892671040" alt="日本旅行 JR・新幹線とホテルのセットプラン" loading="lazy" decoding="async" fetchpriority="low" width="200" height="200"></a>
              <noscript><a href="//ck.jp.ap.valuecommerce.com/servlet/referral?sid=2833638&amp;pid=892671040" rel="sponsored nofollow noopener"><img src="//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=2833638&amp;pid=892671040" alt="日本旅行 JR・新幹線とホテルのセットプラン" width="200" height="200"></a></noscript>
            </div>
          </div>
          <div class="spot-page-rail-affiliate" data-affiliate-module data-affiliate-partner="valuecommerce" data-affiliate-offer="vc_pid_892671046" data-affiliate-placement="${escapeHTML(affiliatePlacement)}_secondary" data-affiliate-language="ja" data-affiliate-context="spot">
            <div class="spot-page-rail-affiliate-banner">
              <a href="//ck.jp.ap.valuecommerce.com/servlet/referral?sid=2833638&amp;pid=892671046" target="_blank" rel="sponsored nofollow noopener"><img src="//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=2833638&amp;pid=892671046" alt="旅行予約サービス" loading="lazy" decoding="async" fetchpriority="low" width="200" height="200"></a>
              <noscript><a href="//ck.jp.ap.valuecommerce.com/servlet/referral?sid=2833638&amp;pid=892671046" rel="sponsored nofollow noopener"><img src="//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=2833638&amp;pid=892671046" alt="旅行予約サービス" width="200" height="200"></a></noscript>
            </div>
          </div>
          <div class="spot-page-rail-affiliate" data-affiliate-module data-affiliate-partner="amazon" data-affiliate-offer="philips_power_bank_b0fmhz3kvp" data-affiliate-placement="${escapeHTML(affiliatePlacement)}_tertiary" data-affiliate-language="ja" data-affiliate-context="spot">
            <a class="spot-page-rail-amazon" href="https://www.amazon.co.jp/dp/B0FMHZ3KVP?pd_rd_i=B0FMHZ3KVP&amp;pd_rd_w=lU1VV&amp;content-id=amzn1.sym.69e074f9-f3fe-40fa-8127-0a0a78871637&amp;pf_rd_p=69e074f9-f3fe-40fa-8127-0a0a78871637&amp;pf_rd_r=QVE14HXSSSPKSWKTJC8W&amp;pd_rd_wg=TPiT3&amp;pd_rd_r=ee7d1a5c-feca-4385-b43b-9b771d1e485f&amp;sp_csd=d2lkZ2V0TmFtZT1zcF9kZXRhaWxfdGhlbWF0aWM&amp;th=1&amp;linkCode=ll2&amp;tag=programmasavo-22&amp;linkId=e7f7b946499962102ba2f0d6d30ffd9a&amp;ref_=as_li_ss_tl" target="_blank" rel="sponsored nofollow noopener">
              <img src="${prefix}images/affiliate/amazon-philips-power-bank.jpg" alt="Philipsのケーブル一体型モバイルバッテリー" loading="lazy" decoding="async" width="200" height="116">
              <span class="spot-page-rail-amazon-body">
                <small>Amazon.co.jp</small>
                <strong>旅先の充電を1台に</strong>
                <span>ケーブル・コンセント一体型 15000mAh</span>
                <b>Amazonで見る <span aria-hidden="true">↗</span></b>
              </span>
            </a>
          </div>
          <p class="spot-page-rail-affiliate-note">この欄にはアフィリエイトリンクが含まれます。</p>
        </div>`
    : `<div class="spot-page-rail-klook" id="spotRailAffiliate" data-affiliate-module data-affiliate-partner="klook" data-affiliate-placement="${escapeHTML(affiliatePlacement)}" data-affiliate-language="en" data-affiliate-context="${escapeHTML(options.affiliateContext || "spot")}">
          <div class="spot-page-rail-klook-heading" data-affiliate-view-target>
            <p class="spot-page-rail-affiliate-label">AFFILIATE LINKS</p>
            <p class="spot-page-rail-klook-title">Plan beyond the window</p>
            <p class="spot-page-rail-klook-note">Michikusa may earn a commission at no extra cost to you.</p>
          </div>
          <div class="affiliate-card-grid">
            <a class="affiliate-card" href="https://affiliate.klook.com/redirect?aid=129377&amp;aff_adid=1363987&amp;k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass" target="_blank" rel="sponsored nofollow noopener" data-affiliate-partner="klook" data-affiliate-offer="jr_pass">
              <img src="${prefix}images/affiliate/klook-japan-rail-pass.png" alt="" loading="lazy" decoding="async" width="300" height="250">
              <span class="affiliate-card-body"><small>RAIL TRAVEL</small><strong>Whole Japan Rail Pass</strong><span>For travel beyond the Tokaido route.</span><span class="affiliate-card-action">View on Klook <span aria-hidden="true">↗</span></span></span>
            </a>
            <a class="affiliate-card" href="https://affiliate.klook.com/redirect?aid=129377&amp;aff_adid=1363993&amp;k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F75806-fuji-hakone-day-tour" target="_blank" rel="sponsored nofollow noopener" data-affiliate-partner="klook" data-affiliate-offer="fuji_hakone">
              <img src="${prefix}images/affiliate/klook-fuji-hakone-tour.png" alt="" loading="lazy" decoding="async" width="300" height="250">
              <span class="affiliate-card-body"><small>FROM TOKYO</small><strong>Mt. Fuji &amp; Hakone Day Tour</strong><span>For a closer Fuji experience.</span><span class="affiliate-card-action">View on Klook <span aria-hidden="true">↗</span></span></span>
            </a>
            <a class="affiliate-card" href="https://affiliate.klook.com/redirect?aid=129377&amp;aff_adid=1363992&amp;k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F110001-kyoto-nara-deer-arashiyama-train-cherry-blossom-one-day-tour" target="_blank" rel="sponsored nofollow noopener" data-affiliate-partner="klook" data-affiliate-offer="kyoto_nara">
              <img src="${prefix}images/affiliate/klook-kyoto-nara-tour.png" alt="" loading="lazy" decoding="async" width="300" height="250">
              <span class="affiliate-card-body"><small>FROM KYOTO</small><strong>Kyoto &amp; Nara Day Tour</strong><span>Continue the trip beyond Kyoto.</span><span class="affiliate-card-action">View on Klook <span aria-hidden="true">↗</span></span></span>
            </a>
          </div>
        </div>`;
  const normalizedAffiliateHTML = options.absoluteAffiliateUrls
    ? affiliateHTML.replaceAll('="//', '="https://')
    : affiliateHTML;
  const affiliateBlock = normalizedAffiliateHTML ? `\n        ${normalizedAffiliateHTML}` : "";

  return `<aside class="${escapeHTML(asideClass)}" aria-label="${escapeHTML(ui.railTitle)}">
        <div class="spot-page-rail-head">
          <p class="spot-page-rail-eyebrow">${escapeHTML(ui.railEyebrow)}</p>
          <p class="spot-page-rail-title">${escapeHTML(ui.railTitle)}</p>
          <p class="spot-page-rail-count"><strong>${spotCount}</strong>${escapeHTML(ui.railCountSuffix)}</p>${railLead}
          ${nowLabel ? `<p class="spot-page-rail-now">${nowLabel}</p>` : ""}
          <a class="spot-page-rail-cta" href="${escapeHTML(ctaHref)}"${ctaAttributes}>${escapeHTML(ui.railCta)}</a>
        </div>
        <div class="spot-page-rail-list-wrap">
          <ol class="spot-page-rail-list">${items}</ol>
        </div>
        <div class="spot-page-rail-foot">
          <a href="${escapeHTML(footHref)}">${escapeHTML(ui.railFoot)}</a>
        </div>${bottomCta}${affiliateBlock}
      </aside>`;
}

function spotGuideHref(spot) {
  const pageId = spot.guidePageId || spot.id;
  return `${pageId}.html${spot.guideAnchor ? `#${spot.guideAnchor}` : ""}`;
}

// 本文をホスト側ページの章として持つスポット。個別URLは残すが、検索上の代表は
// ホスト1本へ寄せて、同じクエリで自社2ページが順位を分け合う状態を作らない。
function isSubordinateSpot(spot) {
  return Boolean(spot.guidePageId && spot.guidePageId !== spot.id);
}

function hasGeneratedSpotPage(spot) {
  return !spot.guideRoute;
}

function canonicalSpotId(spot) {
  return isSubordinateSpot(spot) ? spot.guidePageId : spot.id;
}

// スポット本文の配信物パス。generate-spot-page-shared-data.mjs と同じ規則。
function spotPagePayloadPath(id, lang) {
  return `data/spot-pages/${id}.${lang}.js`;
}

// 狩野昌運（1700年）Smithsonian F1998.26.3, CC0, cropped for the linked article.
export function ibukiLegendHTML(spot, lang) {
  if (spot.id !== "ibuki" || lang !== "ja") return "";
  return `
<style>
#ibuki-legend{margin-top:1em;scroll-margin-top:105px;container-type:inline-size}

#ibuki-legend .tale{position:relative;display:flex;align-items:center;justify-content:flex-end;gap:18px;padding:20px 24px;min-height:154px;box-sizing:border-box;margin-top:16px;border-radius:15px;background:linear-gradient(90deg,transparent 25%,#20191444 38%,#201914ee 61%,#201914 100%),url("../images/story-window/ibuki-shuten-doji.jpg") 31% 58%/cover no-repeat,#201914;color:#fffaf0;text-decoration:none;line-height:1.6;box-shadow:inset 0 0 0 1px #281d1622}
#ibuki-legend .tale:hover,#ibuki-legend .tale:focus-visible{outline:2px solid #b38745;outline-offset:2px}
#ibuki-legend small{display:block;font-size:12px;font-weight:700;color:#ffdf9e;margin-bottom:5px;letter-spacing:.05em}
#ibuki-legend strong{font:700 clamp(18px,2.65cqw,25px)/1.45 "Yu Mincho","YuMincho",serif;letter-spacing:.035em;color:#fffaf0}
#ibuki-legend strong span{display:inline-block}
#ibuki-legend svg{flex:none;color:#ffe4b4}
@container (max-width:660px){
#ibuki-legend .tale{min-height:188px;align-items:flex-end;justify-content:space-between;padding:14px 16px;gap:4px;background:linear-gradient(0deg,#170f0bfa 0%,#170f0bce 26%,transparent 62%),url("../images/story-window/ibuki-shuten-doji.jpg") 31% 80%/max(100%,440px) auto no-repeat,#201914}
#ibuki-legend strong{font-size:clamp(16px,5.2cqw,21px);letter-spacing:0}
#ibuki-legend svg{position:absolute;top:10px;right:10px;padding:6px;background:#211508b8;border-radius:50%;box-sizing:content-box}
}</style>

<div id="ibuki-legend" hidden>
<p>大江山の鬼として知られる酒呑童子（しゅてんどうじ）にも、伊吹山との縁があります。室町時代の『酒伝童子絵巻』で鬼のすみかとして描かれたのは、車窓に見えるこの山です。</p>
<a class="tale" href="https://mystery.michikusa-travel.com/shuten-doji/" target="_blank" rel="noopener noreferrer">
<span><small>てっちゃんの歴史ミステリー</small><strong><span>酒呑童子 - </span><span>絵巻で追う鬼の正体</span></strong></span>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-label="新しいタブで開く"><path d="M14 4h6v6m0-6L9 15m1-10H4v15h15v-6"/></svg>
</a></div>
<script>
document.addEventListener("mado:shared-ui-ready", function () {
  const story = document.querySelector(".spot-page-section .spot-reading-eyebrow + h2 + p");
  const legend = document.getElementById("ibuki-legend");
  if (!story || !legend) return;
  story.after(legend);
  legend.hidden = false;
  if (location.hash === "#ibuki-legend") legend.scrollIntoView();
}, { once: true });
</script>`;
}

export function windowNoteHTML(spot, lang) {
  if (lang !== "ja") return "";
  let note, sources;
  if (spot.id === "maruko-bridge") {
    note = `<h2>ゴルフ練習場のネット、柱ごと外せます</h2>
<figure class="spot-page-explainer-figure">
  <img loading="lazy" decoding="async" src="../images/thumbs/20260924_maruko-bridge_cp0162_michikusa.webp" width="960" height="540" alt="丸子橋と川崎側の河川敷に並ぶ緑の防球ネット">
  <figcaption>丸子橋の手前に広がるのは、川崎側のゴルフ練習場。　撮影 © michikusa</figcaption>
</figure>
<p>青いアーチの手前に、緑のネットが二列に並んでいます。写真に写っているのは川崎側のゴルフ練習場。実は対岸の東京側にも、もう一つ練習場があります。</p>
<p>東京側の「東京多摩川ゴルフ練習場」では、ボールが外へ飛び出すのを防ぐネットを、木の柱で支えています。しかも、いざというときにはネットを下ろすだけでなく、柱ごと取り外せるつくりです。</p>`;
    sources = `<li><a href="https://www.marukobashi.com/access/" target="_blank" rel="noopener noreferrer">丸子橋ゴルフ練習場｜川崎側の所在地</a></li>
<li><a href="https://www.t-gol.com/access" target="_blank" rel="noopener noreferrer">東京多摩川ゴルフ練習場｜東京側の所在地</a></li>
<li><a href="https://www.gew.co.jp/golf_range/g_78828" target="_blank" rel="noopener noreferrer">ゴルフ産業専門誌 GEW｜東京多摩川ゴルフ練習場の取材記事</a></li>`;
  } else if (spot.id === "omi-fuji") {
    note = `<h2>新幹線の工事で土を掘ったら、弥生時代の銅鐸が10個</h2>
<p>東海道新幹線の開業を２年後に控えた1962年。三上山と同じ野洲市にある大岩山（おおいわやま）で、新幹線の工事に使う土を掘っていたところ、弥生時代の青銅の鐘「銅鐸（どうたく）」が10個も見つかりました。</p>
<p>実は、大岩山で銅鐸が出てきたのは、これが二度目。最初の14個が見つかったのは1881年です。それから81年後、次の10個を掘り当てるきっかけになったのが、いま乗っている新幹線だったのです。</p>`;
    sources = `<li><a href="https://www.city.yasu.lg.jp/material/files/group/65/22775.pdf#page=21" target="_blank" rel="noopener noreferrer">野洲市｜広報やす 2015年8月号・大岩山の銅鐸（PDF）</a></li>
<li><a href="https://www.city.yasu.lg.jp/material/files/group/6/202310.pdf" target="_blank" rel="noopener noreferrer">野洲市｜広報やす 2023年10月号（PDF）</a></li>`;
  } else return "";
  return `
<template id="window-note-template">
<section id="trivia" class="spot-page-section" style="scroll-margin-top:105px">
<p class="eyebrow spot-reading-eyebrow" lang="en">WINDOW NOTES</p>
${note}
</section>
<ul>${sources}</ul>
</template>
<script>
document.addEventListener("mado:shared-ui-ready", function () {
  const template = document.getElementById("window-note-template");
  const map = document.querySelector(".spot-page-article .spot-static-map");
  if (!template || !map) return;
  const section = template.content.querySelector("section");
  map.before(section);
  const sources = document.querySelector("#references ul");
  if (sources) sources.append(...template.content.querySelectorAll("li"));
  template.remove();
  if (location.hash === "#trivia") section.scrollIntoView();
}, { once: true });
</script>`;
}

function thinSpotPageHTML(spot, lang) {
  const ui = UI[lang];
  const data = spot[lang] || spot.ja || {};
  const otherLang = lang === "ja" ? "en" : "ja";
  const title = localized(spot.pageTitle, lang) || (lang === "ja"
    ? `${data.name}はいつ見える？座席側は？ ${data.area}${ui.titleSuffix}`
    : `When can you see ${data.name} from the Shinkansen? ${data.area} | Shinkansen Window`);
  const desc = localized(spot.metaDescription, lang) || description(spot, lang);
  // canonical・og:url・JSON-LD をすべて代表ページの URL で揃える。
  // 従属スポットの個別URLは残るが、自分自身を代表として主張しない。
  const url = pageUrl(lang, canonicalSpotId(spot));
  const prefix = lang === "ja" ? "../" : "../../";
  // Keep page identity and core navigation crawlable, without copying the shared
  // header/card catalogue into every language/spot document.
  const base = `${prefix}${lang === "en" ? "en/" : ""}`;
  const fallbackHTML = `<main data-spot-page-fallback><h1>${escapeHTML(data.name)}</h1><p class="spot-page-lead">${escapeHTML(desc)}</p><nav aria-label="${lang === "ja" ? "車窓案内" : "Window guide"}"><a href="${base}start.html#journey">${lang === "ja" ? "列車選択" : "Train Search"}</a> · <a href="${base}live/">${lang === "ja" ? "音声ガイド" : "Audio Guide"}</a> · <a href="${base}zukan.html">${lang === "ja" ? "車窓図鑑" : "Field Guide"}</a> · <a href="${prefix}spots/${spot.id}.html?lang=ja" lang="ja">日本語</a> · <a href="${prefix}en/spots/${spot.id}.html" lang="en">English</a></nav></main>`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": title,
        "description": desc,
        "inLanguage": lang,
        "isPartOf": { "@type": "WebSite", "name": ui.brand, "url": pageUrl(lang) },
      },
      spotAttractionJsonLd(spot, lang, url, data, desc, otherLang),
    ],
  };
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${spot.id === "solar-ark" && lang === "ja" ? `\n  <link rel="preload" as="style" href="${prefix}chrome.css">` : ""}
  <style id="spot-page-boot-style">html { background:#faf6ef; } .spot-page > :not([data-spot-page-shared-module]) { visibility:hidden; } html.spot-page-loading .spot-page > *, html.spot-page-loading .spot-page > * * { visibility:hidden !important; } [data-spot-page-fallback] { max-width:52rem; margin:3rem auto; padding:0 1rem; font:1rem/1.7 system-ui,sans-serif; color:#292723; }</style>
  <script id="spot-page-boot">(function(){var timer;function release(){window.clearTimeout(timer);document.documentElement.classList.remove('spot-page-loading');var style=document.getElementById('spot-page-boot-style');if(style)style.remove();}window.MADO_SPOT_PAGE_BOOT_RELEASE=release;document.documentElement.classList.add('spot-page-loading');timer=window.setTimeout(release,2000);}());</script>
  <noscript><style>.spot-page > * { visibility:visible; }</style></noscript>
  ${embeddedHeadHTML(prefix)}${fujimiSightlineHead(spot, lang, prefix)}${tokyoSightlineHead(spot, lang, prefix)}${lang === "en" && spot.id === "gamagori-greenhouses" ? `\n  <link rel="stylesheet" href="${prefix}everyday-related.css?v=${assetVersion("everyday-related.css")}">` : ""}${spot.id === "fujikawa-bridge" ? `\n  <link rel="stylesheet" href="${prefix}fujikawa-frequency.css?v=${assetVersion("fujikawa-frequency.css")}">` : ""}
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <title>${text(title)}</title>
  <meta name="description" content="${text(desc)}">
  <link rel="canonical" href="${pageUrl(lang, canonicalSpotId(spot))}">
  <link rel="alternate" hreflang="ja" href="${pageUrl("ja", canonicalSpotId(spot))}">
  <link rel="alternate" hreflang="en" href="${pageUrl("en", canonicalSpotId(spot))}">
  <link rel="alternate" hreflang="x-default" href="${pageUrl("en", canonicalSpotId(spot))}">
  <script src="${prefix}language-router.js?v=${assetVersion("language-router.js")}"></script>
  <meta property="og:title" content="${text(title)}">
  <meta property="og:description" content="${text(desc)}">
  <meta property="og:image" content="${spotOgImageUrl(spot)}">
  <meta property="og:url" content="${url}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${spotOgImageUrl(spot)}">${isSubordinateSpot(spot) ? "" : `
  <script type="application/ld+json">${JSON.stringify(jsonLd, null, 2)}</script>`}
  ${analyticsSnippet()}
</head>
<body class="spot-page" data-spot-page-shared-lang="${escapeHTML(lang)}" data-spot-page-shared-id="${escapeHTML(spot.id)}" data-spot-page-shared-root="${escapeHTML(prefix)}" data-spot-page-shared-mode="page">
  <div data-spot-page-shared-module="topbar"></div>
  <div data-spot-page-shared-module="page">${fallbackHTML}</div>${fujimiSightlineHTML(spot, lang, prefix)}${tokyoSightlineHTML(spot, lang, prefix)}${ibukiLegendHTML(spot, lang)}${windowNoteHTML(spot, lang)}
  ${lang === "en" && spot.id === "gamagori-greenhouses" ? everydayRelatedHTML("greenhouses", "../") + '\n  ' : ""}<div data-spot-page-shared-module="content-rail"></div>
  <script src="${prefix}${spotPagePayloadPath(spot.id, lang)}?v=${assetVersion(spotPagePayloadPath(spot.id, lang))}"></script>
  <script src="${prefix}site-runtime-loader.js?v=${assetVersion("site-runtime-loader.js")}"></script>
</body>
</html>
`;
}

function spotPageHTML(spot, lang) {
  const raw = thinSpotPageHTML(spot, lang);
  const html = ['tamaruya-wasabi-sign', 'kizakura-otsukaresama-sign'].includes(spot.id) ? raw.replace('</head>', `<link rel="stylesheet" href="${lang === 'en' ? '../../' : '../'}window-articles.css?v=${assetVersion('window-articles.css')}">\n</head>`) : raw;
  return enhanceContentHead(withStoryWindowLinks(html, `${lang === "en" ? "en/" : ""}spots/${spot.id}.html`, appDir), `${lang === 'en' ? 'en/' : ''}spots/${spot.id}.html`, appDir, { spot });
}

function englishGuideIndexHTML() {
  const featured = ["fuji", "hamanako", "solar-ark", "torikai-train-depot"].map((id) => {
    const spot = SPOTS.find((item) => item.id === id);
    const data = spot.en || spot.ja;
    return `<a class="guide-visual-card" href="spots/${spot.id}.html">
          <img src="../${escapeHTML(thumbnailSrc(spot.image))}" alt="${escapeHTML(data.name)} from the Shinkansen window" loading="lazy" decoding="async">
          <span>${escapeHTML(data.area)}</span>
          <strong>${escapeHTML(data.name)}</strong>
          <em>${escapeHTML(data.hook)}</em>
        </a>`;
  }).join("");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteRoot}/en/#website`,
    "name": "Shinkansen Window",
    "url": `${siteRoot}/en/`,
    "inLanguage": "en",
    "description": UI.en.homeLead,
    "isPartOf": {
      "@type": "WebSite",
      "name": "新幹線の窓",
      "url": siteRoot,
    },
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHTML(UI.en.homeTitle)}</title>
  <meta name="description" content="${escapeHTML(UI.en.homeLead)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <link rel="canonical" href="${siteRoot}/en/">
  <link rel="alternate" hreflang="ja" href="${siteRoot}/">
  <link rel="alternate" hreflang="en" href="${siteRoot}/en/">
  <link rel="alternate" hreflang="x-default" href="${siteRoot}/">
  <link rel="stylesheet" href="../style.css?v=${assetVersion("style.css")}">
  <meta property="og:title" content="${escapeHTML(UI.en.homeTitle)}">
  <meta property="og:description" content="${escapeHTML(UI.en.homeLead)}">
  <meta property="og:image" content="${defaultOgImageUrl()}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="${siteRoot}/en/">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHTML(UI.en.homeTitle)}">
  <meta name="twitter:description" content="${escapeHTML(UI.en.homeLead)}">
  <meta name="twitter:image" content="${defaultOgImageUrl()}">
  <script type="application/ld+json">${JSON.stringify(jsonLd, null, 2)}</script>
  ${analyticsSnippet()}
</head>
<body class="spot-page">
  ${siteHeaderHTML("en", "../", "../", "./")}
  <main>
    <article class="spot-page-article">
      <p class="eyebrow">TOKAIDO SHINKANSEN WINDOW GUIDE</p>
      <h1>Do not miss the view from your Shinkansen window.</h1>
      <p class="spot-page-lead">${escapeHTML(UI.en.homeLead)}</p>
      <div class="spot-page-actions spot-page-actions-top">
        <a class="btn btn-primary" href="./start.html#journey">Find your train</a>
        <a class="btn btn-ghost" href="zukan.html">Browse the field guide</a>
      </div>
      <section class="spot-page-section guide-answer-panel" aria-label="Quick Shinkansen window guide">
        <div class="guide-answer-copy">
          <h2>Start with Seat E for Mt. Fuji.</h2>
          <p>On the Tokaido Shinkansen, the classic Mt. Fuji view is on the E-seat side. Shinkansen Window also helps you notice short views of lakes, castles, signs, train depots, and Kyoto landmarks.</p>
        </div>
        <dl class="guide-fact-grid">
          <div><dt>Best-known view</dt><dd>Mt. Fuji</dd><p>Watch around Mishima to Shin-Fuji.</p></div>
          <div><dt>Also along the route</dt><dd>${SPOT_COUNT} views</dd><p>From Tokyo to Shin-Osaka.</p></div>
          <div><dt>Best use</dt><dd>Before boarding</dd><p>Pick a train and keep the timeline ready.</p></div>
        </dl>
      </section>
      <section class="spot-page-section guide-featured-panel">
        <div class="guide-section-head">
          <h2>Views worth looking up for</h2>
          <p>These views last only seconds or minutes. That is why the timing matters.</p>
        </div>
        <div class="guide-visual-grid">${featured}</div>
      </section>
      <section class="spot-page-section guide-beyond-panel">
        <h2>Plan the window side before you ride</h2>
        <p>Use the train search to build a timed window guide, or open the Audio Guide while riding.</p>
        <div class="spot-page-actions">
          <a class="btn btn-primary" href="./start.html#journey">Build my timed guide</a>
          <a class="btn btn-ghost" href="live/">Open Audio Guide</a>
          <a class="btn btn-ghost" href="guide.html">Read the Mt. Fuji guide</a>
        </div>
      </section>
    </article>
  </main>
</body>
</html>
`;
}

function localizeEnglishInternalLinks(html) {
  const directRoutes = [
    ["href=\"727-collection.html\"", "href=\"en/727-collection.html\""],
    ["href=\"index.html\"", "href=\"en/\""],
    ["href=\"start.html#journey\"", "href=\"en/start.html#journey\""],
    ["href=\"start.html?", "href=\"en/start.html?"],
    ["href=\"start.html\"", "href=\"en/start.html\""],
    ["href=\"live/index.html\"", "href=\"en/live/\""],
    ["href=\"live/\"", "href=\"en/live/\""],
    ["href=\"spots/", "href=\"en/spots/"],
  ];
  for (const [from, to] of directRoutes) html = html.replaceAll(from, to);
  for (const route of ["ferris-wheels", "castles", "guide", "factories", "zukan", "journal", "mieru", "window-artworks", "sumie", "somato", "references", "contact", "privacy", "lp", "sparkling-dreams", "hanabi", "yakei", "window-moments", "reflections"]) {
    html = html
      .replaceAll(`href=\"${route}.html#`, `href=\"en/${route}.html#`)
      .replaceAll(`href=\"${route}.html\"`, `href=\"en/${route}.html\"`);
  }
  html = html.replaceAll('href="android-app.html?src=top-promo"', 'href="en/android-app.html?src=top-promo"');
  html = html.replace('>Google Playで見る</a>', '>View on Google Play</a>');
  return html;
}

function englishLandingHTML() {
  const title = "Mt. Fuji & More: Tokaido Shinkansen Window Views | Shinkansen Window";
  const description = `Riding the bullet train between Tokyo and Kyoto or Osaka? Discover Mt. Fuji, castles and lakes in window photos, then find viewing times for your train.`;
  const handoff = '<script>(function(){var p=location.pathname.replace(/\\/+$/,"/"),h=location.hash,j=(p==="/en/"||p==="/en/index.html")&&(h==="#journey"||h.indexOf("#spot-")===0);if(j){var q=new URLSearchParams(location.search),r=q.get("lang"),s;try{s=localStorage.getItem("mado-lang")}catch(e){}var t="../en/start.html";if(r==="ja"){try{localStorage.setItem("mado-lang","ja")}catch(e){}t="../start.html"}else if(r==="en"||s==="en"){try{localStorage.setItem("mado-lang","en")}catch(e){}}var u=new URL(t,location.href);u.search=location.search;u.hash=location.hash;location.replace(u.href);return}})();</script>';
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "WebApplication",
      "@id": `${siteRoot}/en/#app`,
      "name": "Shinkansen Window",
      "alternateName": "新幹線の窓",
      "url": `${siteRoot}/en/`,
      "applicationCategory": "TravelApplication",
      "operatingSystem": "Any",
      "inLanguage": "en",
      "description": description,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "JPY" },
    }],
  };
  const copy = [
    ['<span class="copy-chunk">相模湾、茶畑、浜名湖、城。</span><span class="copy-chunk">窓の向こうに、気になる景色が続きます。</span>', 'Castles, rice fields, lakes and a glimpse of Kyoto. There’s more to discover along the way.'],
    ['乗る列車の車窓時刻を調べる', 'Find viewing times for your train'],
    ["富士山が見える時間と座席側を調べ、", "Find when and which side to see Mt. Fuji."],
    ["沿線の景色を写真と解説で楽しめます。", "Discover more with photos and stories from the route."],
    ["乗る列車の", "Check your train’s"],
    ["富士山通過時刻を調べる", "Mt. Fuji time"],
    ["ほかの景色も写真から探す", "Explore more window views"],
    ["フッターナビゲーション", "Footer navigation"],
    ["新幹線の窓 トップへ", "Shinkansen Window home"],
    ["横にスワイプして景色を見る", "Swipe or use arrow keys to explore"],
    ["掲載写真 撮影：michikusa", "Photos: michikusa"],
    ["248看板と並んで立つ727 COSMETICSの看板", "727 COSMETICS sign beside the 248 sign"],
    ["新幹線のE席側から見える掛川城", "Kakegawa Castle from the Shinkansen's Seat E side"],
    ["新幹線のE席側から見える伊吹山", "Mt. Ibuki from the Shinkansen's Seat E side"],
    ["新幹線のA席側から見える東寺の五重塔", "To-ji Pagoda from the Shinkansen's Seat A side"],
    ["新幹線のA席側に広がる浜名湖", "Lake Hamana from the Shinkansen's Seat A side"],
    ["浜名湖の車窓ガイドを見る", "See the Lake Hamana window guide"],
    ["掛川城の車窓ガイドを見る", "See the Kakegawa Castle window guide"],
    ["伊吹山の車窓ガイドを見る", "See the Mt. Ibuki window guide"],
    ["東寺 五重塔の車窓ガイドを見る", "See the To-ji Pagoda window guide"],
    ["727看板と248看板の車窓ガイドを見る", "See the 727 and 248 sign window guide"],
    ["見つけた景色が、旅の手帖になる", "The views you find become part of your travel journal"],
    ["いつ・どちら側に見えるかで案内します。", "with the best time and seat side for your train."],
    ["窓のむこうに、", "There’s another journey"],
    ["もうひとつの旅がある。", "outside your window."],
    ["富士山も、城も、湖も、", "Mt. Fuji, castles, lakes,"],
    ["ふしぎな看板も。", "and unexpected signs."],
    ["車窓の正体を写真と解説で紹介し、", "Travelling between Tokyo and Kyoto or Osaka? Photos and stories explain what you pass,"],
    ["乗る列車で見えるころと座席側も調べられます。", "and you can check when and which side to look for your train."],
    ["地図と音声で次を知らせる", "Map and audio for the next view"],
    ["いつ・どちら側かを調べる", "Check when and which side to watch"],
    ["見つけた景色を記録する", "Record the views you spot"],
    ["車窓図鑑を見る", "Open the field guide"],
    ["デモ走行で試す（α版）", "Try the demo ride (alpha)"],
    ["車窓スタンプを見る", "Open Window Stamps"],
    ["まもなく、浜名湖", "Lake Hamana next"],
    ["A席側の窓をご覧ください", "Watch the Seat A side"],
    ["車窓図鑑に載る景色", "Views from the field guide"],
    ["実際に集められる車窓スタンプ", "Three actual window stamp designs"],
    ["現在地の地図と、次の景色を表示する音声ガイドの実画面", "Live guide preview: your position on a map and the next view"],
    ["車窓の旅の記録", "MY WINDOW MEMORIES"],
    ["富士山だけで、", "Mt. Fuji is only"],
    ["終わらせない。", "the beginning."],
    ["相模湾、茶畑、浜名湖、城、", "Sagami Bay, tea fields, Lake Hamana, castles,"],
    ["建築、線路ぎわの看板。", "architecture, and trackside signs."],
    ["いつもの移動に、", "On one familiar ride,"],
    ["方向・出発駅・列車の3つを選ぶだけ。", "Pick a direction, departure station, and train."],
    ["あとは、その列車のダイヤに合わせて動きます。", "The guide follows that service's timetable."],
    ["東京 → 新大阪", "Tokyo → Shin-Osaka"],
    ["新大阪 → 東京", "Shin-Osaka → Tokyo"],
    ["出発駅", "Boarding at"],
    ["乗る便を選択", "Choose your service"],
    ["実際のダイヤから、見えるころと座席側が並びます。", "Each view includes its estimated time and seat side."],
    ["停車駅の時刻をもとに推計した見えるころと、座席側が並びます。", "Each view includes its estimated time and seat side."],
    ["その時刻に知らせる", "Get a nudge at the right time"],
    ["近づくと、地図とカウントダウンで知らせます。", "A map and countdown tell you when to look."],
    ["方向・出発駅・列車の3つだけです。", "Just three choices: direction, station, and train."],
    ["列車", "Train"],
    ["東京", "Tokyo"],
    ["スマホを見る時間を、", "Turn screen time"],
    ["窓を見る時間へ。", "into window time."],
    ["見えるころがわかれば、", "Once you know when to look,"],
    ["ずっと画面を見張らなくていい。", "you do not have to watch the screen."],
    ["このガイドの役目は、", "This guide exists"],
    ["あなたの視線を窓へ戻すことです。", "to send your eyes back to the window."],
    ["撮影：michikusa", "Photo: michikusa"],
    ["同じ路線でも、", "The same route,"],
    ["旅は毎回ちがう。", "a different journey every time."],
    ["乗る目的が変われば、", "Change the reason you ride,"],
    ["窓の外に探すものも変わります。", "and the view you look for changes too."],
    ["はじめての一本は、", "For a first ride,"],
    ["やっぱり富士山。", "start with Mt. Fuji."],
    ["どちら側の席に座るか、", "Which side to sit on,"],
    ["東京から何分ごろ見えるか。", "and when it should appear from Tokyo."],
    ["いつごろ見えるか。", "and when it should appear."],
    ["目的に合わせて、", "Whatever brings you aboard,"],
    ["窓の外を楽しむ。", "enjoy the view outside."],
    ["乗る前に、ここだけ確認しておけば十分です。", "Those are the only details you need before boarding."],
    ["富士山ガイドへ", "Open the Mt. Fuji guide"],
    ["子どもと乗るなら、", "Riding with children?"],
    ["車窓を探すゲームに。", "Turn the window into a game."],
    ["富士山、城、湖、ふしぎな看板。", "Mt. Fuji, castles, lakes, and curious signs."],
    ["次は何が見えるか一緒に探せば、", "Look together for what comes next,"],
    ["移動時間そのものが旅になります。", "and the ride itself becomes part of the journey."],
    ["親子で探せる車窓を見る", "Find views together"],
    ["何度も乗るなら、", "Ride often?"],
    ["車窓スタンプを集める。", "Collect Window Stamps."],
    ["富士山も、城も、湖も、看板も。", "Mt. Fuji, castles, lakes, and signs."],
    ["いつもの出張で見つけた景色を残せば、", "Save what you spot on familiar business trips,"],
    ["同じ区間にも次の楽しみができます。", "and the same route gives you something new to look forward to."],
    ["スタンプ帖へ", "Open Window Stamps"],
    ["その日だけの、", "Some views only happen"],
    ["時間と季節で、", "The view changes"],
    ["車窓は変わる。", "with time and season."],
    ["車窓。", "at certain times."],
    ["花火の夜、街の灯り、期間限定の車両、", "Fireworks, city lights, limited-run trains,"],
    ["列車選択", "Train Search"],
    ["車窓図鑑でテーマから探す", "Browse by theme"],
    ["夜空にひらく花火", "Fireworks opening in the night sky"],
    ["車窓の花火", "Window fireworks"],
    ["沿線の花火が、窓から見える夜。", "Fireworks along the route, seen from the window."],
    ["新幹線の窓から花火が見えた夜。東海道以外の路線も含みます。", "Nights when fireworks were seen from the train, including lines beyond the Tokaido."],
    ["夜の車窓に見える丸子橋あたりの灯り", "Lights around Maruko Bridge after dark"],
    ["新幹線の夜景", "Tokaido Shinkansen at night"],
    ["暗くなる区間を、出発時刻から。", "See where night begins from your departure time."],
    ["ラッピング車両が走る東海道新幹線の車窓", "A wrapped train on the Tokaido Shinkansen route"],
    ["ホームに停まるディズニーデザインのラッピング新幹線", "A Disney-wrapped Shinkansen stopped at a platform"],
    ["ディズニー新幹線", "Disney Shinkansen"],
    ["すれ違えるかを、時刻から計算。", "Check whether you can catch it from the timetable."],
    ["雪に覆われた田畑と集落を東海道新幹線の車窓から見る", "Snow-covered fields and homes seen from the Tokaido Shinkansen"],
    ["一度きりの車窓", "Weather from the window"],
    ["虹、雪、雲、雷。その日にだけ出会う空。", "Rainbows, snow, Mt. Fuji's clouds, and lightning—views unique to that day."],
    ["WEATHER", "WEATHER · FOUR VIEWS"],
    ["旅の情報だから、", "Travel information,"],
    ["わかることだけを", "with clear limits,"],
    ["丁寧に。", "carefully kept."],
    ["実車で確認", "Checked from the train"],
    ["見えるころと座席側を、乗って確かめています", "We ride the route to check the timing and seat side."],
    ["ほとんどの景色は、見えるころと座席側を乗って確かめています", "For most views, we ride the route to check the timing and seat side."],
    ["通過時刻の目安", "Estimated passing times"],
    ["列車と停車駅の実ダイヤから計算", "Calculated from train and station timetables."],
    ["乗る列車の停車駅の時刻をもとに推計", "Estimated from your train’s stop times."],
    ["写真と出典", "Photos and sources"],
    ["提供写真はクレジット、未確認はそう明記", "Contributed photos are credited; unconfirmed details are marked."],
    ["時刻や見え方は、運行状況・天候・座席位置により前後します。少し早めに窓の外を見てください。", "Times and visibility vary with service conditions, weather, and your seat. Start watching a little early."],
    ["次の新幹線は、", "Your next Shinkansen ride"],
    ["窓から始めよう。", "starts with the window."],
    ["列車をひとつ選ぶだけ。", "Choose one train."],
    ["見えるころと座席側を、", "We will show the timing and seat side"],
    ["あなたの旅に合わせて案内します。", "for your journey."],
    ["まず40景を見てみる", `Browse all ${SPOT_COUNT} views`],
    ["写真と解説で景色を探す", "Explore views in photos and stories"],
    ["時刻は目安です（列車を選ばない場合はのぞみ基準）。列車・天候・座席位置により見え方は変わります。少し早めに窓の外を見てください。", "Times are estimates (Nozomi-based until you choose a train); visibility varies by train, weather, and seat. Start watching a little early."],
    ["時刻は選んだ列車の停車時刻から計算した目安です（未選択のサンプルはのぞみ基準）。天候や座席により見え方は変わります。少し早めに窓の外を見てください。", "Times use your selected train’s timetable; the unselected sample uses Nozomi times. Visibility varies by weather and seat. Start watching a little early."],
    ["道草 / Michikusa — 急がない旅と、偶然の発見を。", "Michikusa — Slow travel and unexpected discoveries."],
    ["富士山の見方", "How to See Mt. Fuji"],
    ["車窓リンク集", "Window View Links"],
    ["Androidアプリ", "Android app"],
    ["よくある質問", "FAQ"],
    ["参考リンク", "References"],
    ["プライバシー", "Privacy"],
    ["旅の途中の景色を、少し早めに。", "Start noticing the views a little early."],
    ["このページは公開前のLP案です。", "A guide to the views along your journey."],
    ["新幹線の窓とは", "About Shinkansen Window"],
    ["見える予報β", "Visibility β"],
    ["墨絵車窓", "Ink-wash Window"],
    ["車窓走馬灯", "Window Revue"],
    ["リンク集", "Links"],
    ["お問い合わせ", "Contact"],
    ["プライバシーポリシー", "Privacy Policy"],
    ["車窓スタンプ", "Window Stamps"],
    ["車窓図鑑をひらく", "Open the field guide"],
    ["乗る列車を選ぶと、", "Choose your train,"],
    ["時刻が決まる。", "and the timing follows."],
    ["見えるころがわかる。", "and see when to look."],
    ["乗る前から、", "Before, during,"],
    ["降りたあとまで。", "and after your ride."],
    ["乗る前に見どころを探し、", "Find views before you board,"],
    ["車内で出会い、", "enjoy them along the way,"],
    ["降りたあとに思い出を残す。", "and keep the memories"],
    ["車窓の楽しみは、", "after you"],
    ["移動の前からあとまで続きます。", "arrive."],
    ["車窓の見どころを知る。", "Discover the window highlights."],
    ["40の車窓から、見たい景色を探す。", "Pick a view from 40 sights."],
    ["眺めるだけでも、旅が始まります。", "The journey starts as you browse."],
    ["次の景色を、", "Know the next view"],
    ["地図と音声で知る。", "with a map and audio."],
    ["ライブ音声ガイド", "Live Audio Guide"],
    ["GPSで現在地から次の車窓を案内", "GPS calls the next view, with map and audio"],
    ["乗車プレビューで試す", "Try a preview ride"],
    ["地図と音声で、次の車窓をお知らせ。", "Maps and audio cue the next view."],
    ["見逃さず、窓の外を楽しめます。", "Look up and enjoy the ride."],
    ["見つけた景色を、", "Turn the views you spot"],
    ["旅の記録に。", "into a travel record."],
    ["見つけた景色を、スタンプに。", "Save each view as a stamp."],
    ["旅の思い出をあとから振り返れます。", "Revisit the journey afterward."],
    ["富士山を見る", "See Mt. Fuji"],
    ["富士山", "Mt. Fuji"],
    ["掛川城", "Kakegawa Castle"],
    ["浜名湖", "Lake Hamana"],
    ["伊吹山", "Mt. Ibuki"],
    ["東寺 五重塔", "To-ji Pagoda"],
    ["727と248の看板", "727 and 248 signs"],
    ["E席・45分", "Seat E · 45 min"],
    ["E席・64分", "Seat E · 64 min"],
    ["両側・73分", "Both sides · 73 min"],
    ["A席側の窓をご覧ください", "Watch the Seat A side"],
    ["A席", "Seat A"],
    ["E席", "Seat E"],
    ["7大会", "7 events"],
    ["8大会", "8 events"],
    [`${YAKEI_SPOT_COUNT}か所`, `${YAKEI_SPOT_COUNT} night scenes`],
    ["新幹線から見える花火", "Fireworks visible from the Shinkansen"],
    ["窓の外に探すものも変わります。", "and the view you look for changes too."],
    ["このページは公開前のLP案です。", "A guide to the views along your journey."],
    ["data-cta-id=\"nav_features\">車窓図鑑</a>", "data-cta-id=\"nav_features\">Field Guide</a>"],
    ["車窓図鑑", "Field guide"],
    ["スタンプ帖", "Window Stamps"],
    ["音声ガイド", "Audio Guide"],
    ["もっと見る", "More"],
    ["乗る列車を選ぶ", "Choose your train"],
    ["新幹線の窓", "Shinkansen Window"],
    ["旅の瞬間を見逃さない", "Discover more through the train window."],
    ["本文へ移動", "Skip to content"],
  ];
  let html = readSiteSource(appDir, "index.html")
    // This map-based entry currently has only a Japanese destination.
    .replace(/<a class="discovery-card"[^>]*data-lp-cta="scenery-card-window-trip">[\s\S]*?<\/a>/, '')
    .replace(/<script>\(function\(\)\{var p=location\.pathname[\s\S]*?<\/script>/, handoff)
    .replace('<html lang="ja">', '<html lang="en" class="english-lp">')
    .replace(
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n  <base href="../">',
    );

  html = html.replace('promo/player.html?film=ja', 'promo/player.html?film=en')
    .replace('<span class="copy-chunk">ディズニー</span><span class="copy-chunk">新幹線</span>', 'Disney Shinkansen')
    .replace('<span class="copy-chunk">一度きりの</span><span class="copy-chunk">車窓</span>', 'Weather from the window')
    .replace('href="arenani.html" data-lp-cta="audience-repeat-arenani"', 'href="en/arenani.html" data-lp-cta="audience-repeat-arenani"')
    .replaceAll('車窓のダイジェスト', 'A glimpse of your window journey')
    .replaceAll('その一瞬を、見逃さない。', 'Catch that fleeting view.')
    .replaceAll('富士山から、夜の景色まで。', 'From Mount Fuji to city lights.')
    .replaceAll('映像を停止', 'Pause scenes')
    .replace('<span class="copy-chunk">1分でわかる、</span><span class="copy-chunk">新幹線の窓</span>', 'Discover Shinkansen Window in a minute')
    .replaceAll('50以上の景色の時刻が並ぶ', '50+ views in a timed list')
    .replaceAll('50以上の景色を見てみる', 'Explore 50+ views');
  // Approved hero integration: English audience copy is pending editorial confirmation.
  html = html.replaceAll('見えるころと座席側がわかる', 'See when and which side to look')
    .replaceAll('スタンプ帖で遊ぶ', 'Play with Window Stamps')
    .replaceAll('あれ、何？を見る', "What's that outside?");
  // Preserve other earlier editorial decisions outside this integration.
  html = html.replaceAll("<span class=\"copy-chunk\">降りたあとに調べ、</span><span class=\"copy-chunk\">思い出を残す。</span>", "<span class=\"copy-chunk\">降りたあとに思い出を残す。</span>");
  html = html.replaceAll("<span class=\"copy-chunk\">あの看板、</span><span class=\"copy-chunk\">何だろう。</span>", "Ride often? See more each time.");
  html = html.replaceAll("<span class=\"copy-chunk\">いつも見かける看板や工場。</span><span class=\"copy-chunk\">何だろうと調べてみると、</span><span class=\"copy-chunk\">次に窓を見る楽しみに。</span><span class=\"copy-chunk\">見つけた景色は、スタンプにも。</span>", "The signs, factories, and towers you pass every time have stories to tell. Look one up, and you may spot something new on your next ride.");
  html = html.replaceAll('<a class="button button-primary audience-card-action" href="zukan.html" data-lp-cta="audience-repeat-browse">気になる景色を探す</a>', '<a class="button button-primary audience-card-action" href="journal.html" data-lp-cta="audience-repeat">スタンプ帖へ</a>');
  html = html.replace(/^[ \t]*<a class="card-secondary-link" href="journal.html" data-lp-cta="audience-repeat">スタンプ帖へ<\/a>\r?\n/gm, "");
  html = html.replaceAll("<span class=\"copy-chunk\">気になった景色は、</span><span class=\"copy-chunk\">降りたあとに図鑑で探せます。</span>", "");
  html = html.replace(/^[ \t]*<a class="card-secondary-link" href="zukan.html" data-lp-cta="step-after-browse">車窓図鑑で調べる<\/a>\r?\n/gm, "");
  html = html.replaceAll('<span class="copy-chunk">727と248の</span><span class="copy-chunk">看板</span>', '727と248の看板');
  html = html.replaceAll('<span class="photo-question"><span class="copy-chunk">この数字、</span><span class="copy-chunk">何の看板？</span></span>', '');
  html = html.replaceAll("<span class=\"copy-chunk\">いつもの車窓を、</span><span class=\"copy-chunk\">再発見。</span>", "Rediscover the view from your window.");
  html = html.replaceAll("<span class=\"copy-chunk\">知ると、いつもの車窓が</span><span class=\"copy-chunk\">変わって見える。</span>", '<span class="copy-chunk">Get to know the sights, and see more through your train window.</span>');
  html = html.replaceAll("<span class=\"copy-chunk\">写真と解説で楽しみ、</span><span class=\"copy-chunk\">いつ・どちら側に見えるかも</span><span class=\"copy-chunk\">調べられます。</span>", '<span class="copy-chunk">Explore photos and stories, and find when and which side to look.</span>');
  html = html.replaceAll("写真から、気になる景色を探す", "Find a view that catches your eye");
  html = html.replaceAll("写真と解説から、見たい景色を探す。", "Explore photos and stories to find the views you want to see.");
  html = html.replaceAll("<span class=\"copy-chunk\">知ってから見ると、</span><span class=\"copy-chunk\">気づくものが増えていきます。</span>", '<span class="copy-chunk">Get to know the sights, and discover more to notice.</span>');
  html = html.replaceAll("特集", "Features");
  html = html.replaceAll("車窓一覧", "All views");
  html = html.replace('<p><span class="copy-chunk">花火の夜、街の灯り、期間限定の車両、</span><span class="copy-chunk">その日にしか出会えない空。</span><span class="copy-chunk">同じ路線が別の景色になります。</span></p>', '<p>Fireworks, city lights, limited-run trains, and skies shaped by the season and time of day.</p>');
  html = html
    .replace(/東海道新幹線の\d+の車窓を、/g, `Find ${SPOT_COUNT} views from the Tokaido Shinkansen,`)
    .replace(/\d+の車窓から、見たい景色を探す。/g, `Browse ${SPOT_COUNT} window views and find your favorites.`)
    .replace(/\d+景を写真から探す/g, `Browse ${SPOT_COUNT} views by photo`)
    .replace(/写真から\d+景を見て、/g, `Browse ${SPOT_COUNT} views by photo.`)
    .replace(/\d+の見どころがあります。/g, `${SPOT_COUNT} views are waiting.`)
    .replace(/\d+景の時刻が並ぶ/g, `${SPOT_COUNT} views in a timed list`)
    .replace(/WINDOW CATALOG · \d+/g, `WINDOW CATALOG · ${SPOT_COUNT}`)
    .replace(/まず\d+景を見てみる/g, `Browse all ${SPOT_COUNT} views`);
  copy.sort((a, b) => b[0].length - a[0].length).forEach(([from, to]) => { html = html.replaceAll(from, to); });
  // English word boundaries belong in the HTML, not CSS-generated whitespace.
  // Unwrap only plain-text copy chunks; preserve all other markup and spacing.
  html = html.replace(/<span class="copy-chunk">[^<]*<\/span>(?:\s*<span class="copy-chunk">[^<]*<\/span>)*/g,
    (run) => [...run.matchAll(/<span class="copy-chunk">([^<]*)<\/span>/g)]
      .map((match) => match[1].trim()).join(" "));
  // The 窓 brand mark stays as is in every language (it is the logo, not a word).
  // Approved traveller selection: familiar Fuji, then castles and everyday countryside.
  const discoveryCards = [
    ['20240211_Mt.Fuji.webp', 'Start with Mt. Fuji.', 'The view you came for. Find which side to sit on and when to look.', 'en/guide.html', 'Snow-covered Mt. Fuji from the Shinkansen', 'fuji', 'Find the Fuji view'],
    ['20260712_kakegawa_castle_michikusa.webp', 'Castles beside the railway.', 'A white tower above the rooftops. Discover castles and the towns around them.', 'en/castles.html', 'Kakegawa Castle above the town', 'castles', 'Discover the castles'],
    ['20260629_omi_fuji_michikusa.webp', 'Japan’s countryside.', 'Rice paddies, crop fields, tea hills and greenhouse roofs. Look closer at everyday Japan.', 'en/countryside.html', 'Green rice paddies below Mount Mikami', 'countryside', 'Explore the countryside'],
    ['20260516_hamanako_seaside_1_michikusa.webp', 'Find your next window view.', 'Lakes, mountains and towns. Browse the photographs and choose a view that catches your eye.', 'en/zukan.html', 'Lake Hamana, one of the views in the photo guide', 'zukan', 'Browse the photo guide'],
    ['20260712_toji_michikusa.webp', 'Spot Kyoto’s five-story pagoda.', 'Look above the rooftops near Kyoto Station for To-ji Temple’s pagoda.', 'en/spots/toji.html', 'To-ji’s pagoda rising above Kyoto’s rooftops', 'toji', 'Explore To-ji Temple'],
    ['20260816_fuji_paper_mills_michikusa.webp', 'What was that?', 'Chimneys, bright green rows and long silver roofs. Discover the stories behind everyday Japan.', 'en/arenani.html', 'Paper-mill chimneys and buildings beside the Shinkansen', 'arenani', 'Discover everyday Japan'],
  ];
  // Tools lead the strip (train timeline, live GPS map, stamp book), as on the Japanese TOP.
  const toolCards = [
    '<a class="discovery-card tool-card" href="en/start.html#journey" data-lp-cta="strip-card-train"><span class="tool-phone tool-phone-train"><img src="promo/assets/ui/en-timeline-fuji.webp" alt="Viewing times and seat sides listed for a chosen train" loading="eager" decoding="async"></span><div class="discovery-copy"><h3>Find viewing times for your train.</h3><p>Choose your train to see when each view passes and which side to sit on.</p></div></a>',
    '<a class="discovery-card tool-card tool-card-map" href="en/live/" data-lp-cta="strip-card-live"><img src="images/og-live-guide.jpg" alt="Live guide map showing the train’s GPS position on the route" loading="eager" decoding="async"><small class="tool-map-credit">© OpenStreetMap contributors</small><div class="discovery-copy"><h3>Hear the next view coming.</h3><p>GPS follows your train and counts down to the next view.</p></div></a>',
  ];
  const stampCard = '<a class="discovery-card tool-card" href="en/journal.html" data-lp-cta="strip-card-stamp"><span class="tool-phone tool-phone-stamp"><img src="promo/assets/ui/en-stamps.webp" alt="Window stamps collected in the stamp book" loading="lazy" decoding="async"></span><div class="discovery-copy"><h3>Collect the views as stamps.</h3><p>Stamp the views you spot and look back on your trip.</p></div></a>';
  const discoveryGrid = '<div class="discovery-grid scenery-strip" id="scenery-photos">' + toolCards.join('\n') + '\n' + discoveryCards.map(([image, heading, copy, url, alt, id, label]) =>
    `<a class="discovery-card" href="${url}" data-lp-cta="scenery-card-${id}"><img src="images/thumbs/${image}" alt="${alt}" loading="eager" decoding="async"><div class="discovery-copy"><h3>${heading}</h3><p>${copy}</p><span>${label} <span aria-hidden="true">→</span></span></div></a>`
  ).join('\n') + '\n' + stampCard + '</div>';
  html = html.replace(/<h2 id="scenery-title" class="visually-hidden">[^<]*<\/h2>/, '<h2 id="scenery-title" class="visually-hidden">Mt. Fuji and more: window views and on-board guides</h2>');
  html = html.replaceAll('>車窓の作品集</a>', '>Window Artworks</a>');
  html = html.replace(/<div class="(?:photo-mosaic|discovery-grid) scenery-strip"[^>]*>[\s\S]*?<\/div>(?=\s*<\/div>\s*<\/section>)/, discoveryGrid);
  html = html.replace('<p>Sagami Bay, tea fields, Lake Hamana, castles, architecture, and trackside signs.</p>', '<p>Come for Mt. Fuji. Discover castles, farmland and lakes along the way.</p>');
  // Approved inbound home chapters: retain explicit audio and digital-stamp explanations.
  html = html.replace(/<section class="select ride-compact ride-audio"[\s\S]*?<\/section>/, `<section class="select ride-compact ride-audio" id="live-guide" aria-labelledby="live-guide-title">
 <div class="section-shell">
   <div class="section-head">
    <p class="eyebrow">Live audio guide</p>
    <h2 id="live-guide-title">Listen for the next view.</h2>
    <p>Already on board? Use GPS for a live map and audio cues as you approach the next view.</p>
   </div>
  <figure class="ride-preview">
   <img src="images/og-live-guide.jpg" width="1200" height="630" alt="Preview of the live guide, showing a map, current position and the next view" loading="lazy" decoding="async">
   <figcaption>A live map and audio guide for the views ahead.</figcaption>
  </figure>
  <a class="button button-primary" href="en/live/" data-lp-cta="step-live">Try the live audio guide</a>
 </div>
</section>`)
    .replace(/<article class="audience-card reveal" data-number="2">[\s\S]*?<\/article>/, `<article class="audience-card reveal" data-number="2">
  <small>WITH CHILDREN</small>
  <h3>Riding with children? Turn the window into a game.</h3>
  <p>Spot Mt. Fuji, castles and lakes together. Collect digital stamps of the views you find, and revisit your journey later.</p>
  <div class="rediscovery-stamps" aria-label="Digital window stamps">
   <img src="images/stamps/stamp_fuji.svg" width="120" height="120" alt="Mt. Fuji" loading="lazy"><img src="images/stamps/stamp_kakegawa.svg" width="120" height="120" alt="Kakegawa Castle" loading="lazy"><img src="images/stamps/stamp_hamanako.svg" width="120" height="120" alt="Lake Hamana" loading="lazy">
  </div>
  <a class="text-link audience-card-action" href="en/journal.html" data-lp-cta="audience-family">Collect Window Stamps</a>
 </article>`)
    .replace(/<span class="select-summary-line">[\s\S]*?<\/span>/, " The guide follows that service's timetable.");
  html = localizeEnglishInternalLinks(html)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHTML(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHTML(description)}">`)
    .replace('<link rel="canonical" href="https://www.michikusa-travel.com/">', `<link rel="canonical" href="${siteRoot}/en/">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHTML(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHTML(description)}">`)
    .replace('<meta property="og:url" content="https://www.michikusa-travel.com/">', `<meta property="og:url" content="${siteRoot}/en/">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHTML(title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHTML(description)}">`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*">/, '<meta name="twitter:image:alt" content="Mt. Fuji and window views from the Tokaido Shinkansen">')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>`)
    .replace('<body>', '<body data-language-route="en">')
    .replace('<button type="button" class="active" data-lang="ja" aria-pressed="true">日本語</button>', '<button type="button" data-lang="ja" aria-pressed="false">日本語</button>')
    .replace('<button type="button" data-lang="en" aria-pressed="false">EN</button>', '<button type="button" class="active" data-lang="en" aria-pressed="true">EN</button>');
  html = withHomeEntry(html, 'en');
  return withUtilityLocales(syncSpotCountClaims(html.replace(/[ \t]*<!-- ja-only-sudoori:start -->[\s\S]*?<!-- ja-only-sudoori:end -->\r?\n?/g, '')), 'en/index.html');
}

function englishAppIndexHTML() {
  const title = "Tokaido Shinkansen Viewing Times for Your Train";
  const description = "Travelling between Tokyo and Kyoto or Osaka? Find estimated viewing times and seat sides for Mt. Fuji, castles and lakes on your Nozomi, Hikari or Kodama.";
  const selectorCopy = [
    ["車窓の時刻はダイヤから計算した目安です。当日の運休・遅延は反映しません。", "Viewing times are timetable estimates. Same-day cancellations and delays are not reflected."],
    ['<span class="copy-chunk">富士山も湖も、</span><span class="copy-chunk">見える時間を</span><span class="copy-chunk">乗る列車に合わせて</span>', "Mt. Fuji, lakes and more. Find viewing times for your train."],
    ['<span class="copy-chunk">方向・乗車駅・出発時刻から、</span><span class="copy-chunk">乗る列車を選んでください。</span>', "Travelling between Tokyo and Kyoto or Osaka? Choose your direction, boarding station and departure time."],
    ["乗る列車の車窓時刻を調べる", "Find viewing times for your train"],
    ["列車番号から富士山の時刻を探す", "Find Mt. Fuji times by train number"],
    ["フッターナビゲーション", "Footer navigation"],
    ["新幹線の窓 トップへ", "Shinkansen Window home"],
    ["方向・乗車駅・出発時刻から、", "Choose a direction, station, and departure time."],
    ["見どころの時刻と座席側を調べます。", "Check when and which side to watch."],
    ["次に見る案内", "Recommended next steps"],
    ["運転日と、車窓で出会う目安を確認。", "Check operating dates and window-side estimates."],
    ["長岡・淀川・熱海など沿線8大会の目撃記録。", "Sightings from 8 fireworks events along the route, including Nagaoka, Yodogawa, and Atami."],
    ["どこから暗くなるか、夜だけの車窓11景。", "11 nighttime scenes showing where darkness begins."],
    ["東京〜新大阪の沿線で727看板を集める", "Collect 727 signs along the Tokyo–Shin-Osaka route."],
    ["無料・登録不要。Google Playで公開中。", "Free, no registration. Available on Google Play."],
    ["ディズニー新幹線", "Disney Shinkansen"],
    ["新幹線から見える花火", "Fireworks visible from the Shinkansen"],
    ["新幹線の夜景", "Tokaido Shinkansen at night"],
    ["727看板コレクション", "727 sign collection"],
    ["Androidアプリ版", "Android app"],
    ["東京〜新大阪", "Tokyo–Shin-Osaka"],
    ["リンク集", "Links"],
    [
      '<span class="copy-chunk">きょうの旅を</span><span class="copy-chunk">教えてください</span>',
      "Tell us about today's ride"
    ],
    ["東京 → 新大阪", "Tokyo → Shin-Osaka"],
    ["新大阪 → 東京", "Shin-Osaka → Tokyo"],
    ["方向", "Direction"],
    ["乗車駅", "Boarding station"],
    ["出発時刻", "Departure time"],
    ["これから乗る", "Boarding soon"],
    ["この時間の列車をさがす", "Find trains for this time"],
    ["これはサンプルです", "This is a sample"],
    ["左のフォームで列車を選ぶと、あなたの列車に合わせたタイムラインに切り替わります。", "Choose a train on the left to see its timed window guide."],
    ["時刻は目安です。列車を選ぶと停車時刻を基に計算します。少し早めに窓の外を見てください。", "Times are estimates. Choose a train to use its timetable. Start watching a little early."],
    ["タイムラインフィルタ", "Timeline filters"],
    ["お気に入り・座席側", "Favorites and seat side"],
    ["時間帯", "Time of day"],
    ["カテゴリ", "Category"],
    ["お気に入り", "Favorites"],
    ["すべて", "All"],
    ["昼景", "Day views"],
    ["夜景", "Night views"],
    ["定番", "Classic"],
    ["自然", "Nature"],
    ["歴史", "History"],
    ["工業", "Industry"],
    ["看板", "Signs"],
    ["街並", "Cityscape"],
    ["A席", "Seat A"],
    ["E席", "Seat E"],
    ["727看板を分けて表示", "Show 727 signs separately"],
    ["つぎの車窓", "Next view"],
    ["富士山を見る", "See Mt. Fuji"],
    ["見える時刻、座席側、曇りの日の答えを確認。", "Check the timing, seat side, and what to expect on cloudy days."],
    ["今日の富士山 見える予報", "Today's Mt. Fuji Visibility Forecast"],
    ["今日の空で富士山が見えそうかを確認。", "Check how likely Mt. Fuji is to appear in today's sky."],
    ["東海道新幹線の車窓を、静かな墨絵で。", "See the Tokaido Shinkansen window as a quiet ink-wash journey."],
    ["実際の車窓写真で、旅を短くめぐる。", "Take a short journey through real window photographs."],
    ["写真や墨絵で、車窓の別の表現を楽しむ。", "Explore window views through photographs and ink wash."],
    ["見つけた景色をスタンプとメダルで記録。", "Record each view with Window Stamps and medals."],
    ["使い方と楽しみ方を30秒で紹介。", "See how the guide works in 30 seconds."],
    ["出典や参考記事をまとめて読む。", "Browse sources and useful articles about the route."],
    ["写真提供、情報の訂正、ご感想はこちら。", "Send a photo, suggest a correction, or share feedback."],
    ["時刻は選んだ列車の停車時刻から計算した目安です（未選択のサンプルはのぞみ基準）。天候や座席により見え方は変わります。少し早めに窓の外を見てください。", "Times use your selected train’s timetable; the unselected sample uses Nozomi times. Visibility varies by weather and seat. Start watching a little early."],
    ["富士山の見方", "How to See Mt. Fuji"],
    ["新幹線の窓とは？", "About Shinkansen Window"],
    ["車窓をもっと楽しむ", "More ways to enjoy the window"],
    ["見える予報β", "Visibility β"],
    ["墨絵車窓", "Ink-wash Window"],
    ["車窓走馬灯", "Window Revue"],
    ["スタンプ帖", "Window Stamps"],
    ["車窓リンク集", "Window View Links"],
    ["お問い合わせ", "Contact"],
    ["プライバシーポリシー", "Privacy Policy"],
    ["新幹線の窓とは", "About Shinkansen Window"],
    ["道草 / Michikusa — 急がない旅と、偶然の発見を。", "Michikusa — Slow travel and unexpected discoveries."],
    ["旅の途中の景色を、少し早めに。", "Start noticing the views a little early."],
    ["列車選択", "Train search"],
    ["音声ガイド", "Audio Guide"],
    ["data-cta-id=\"nav_features\">車窓図鑑</a>", "data-cta-id=\"nav_features\">Field Guide</a>"],
    ["車窓図鑑", "Field guide"],
    ["もっと見る", "More"],
    ["新幹線の窓", "Shinkansen Window"],
    ["旅の瞬間を見逃さない", "Discover more through the train window."],
    ["本文へ移動", "Skip to content"],
  ];
  const japaneseStart = readSiteSource(appDir, "start.html");
  let html = stripJaTrainWindow(stripAmazonCard(japaneseStart))
    .replace('<html lang="ja">', '<html lang="en">')
    .replace(
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n  <base href="../">',
    )
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHTML(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHTML(description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHTML(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHTML(description)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHTML(title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHTML(description)}">`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*">/, '<meta name="twitter:image:alt" content="Tokaido Shinkansen window views, including Mt. Fuji">')
    .replace('<body>', '<body data-language-route="en">\n  <script>try { localStorage.setItem("mado-lang", "en"); } catch (error) {}</script>');
  selectorCopy.push(["車窓の作品集", "Window Artworks"], ["条件をクリア", "Clear filters"], ["すべての見どころを見る", "See all views"], ["タイムラインフィルタ", "Train Search filters"], ["カテゴリ", "Categories"]);
  selectorCopy.sort((a, b) => b[0].length - a[0].length).forEach(([from, to]) => { html = html.replaceAll(from, to); });
  html = html.replace(/<!-- TRAIN-ENTRY-HELP:START -->[\s\S]*?<!-- TRAIN-ENTRY-HELP:END -->/, `<!-- TRAIN-ENTRY-HELP:START -->
    <div class="train-entry-help"><p>Viewing times are timetable estimates. Same-day cancellations and delays are not reflected.</p><a href="en/guide.html#seat">Which seat for Mt. Fuji? →</a><p>For today’s clouds and haze, <a href="en/mieru.html">check the visibility forecast</a>. A passing time is not a promise of a clear view.</p><noscript><p>Enable JavaScript to choose your train.</p></noscript></div>
    <!-- TRAIN-ENTRY-HELP:END -->`);
  html = html.replace(/<!-- TRAIN-SEARCH-TABLE:START -->[\s\S]*?<!-- TRAIN-SEARCH-TABLE:END -->/, `<!-- TRAIN-SEARCH-TABLE:START -->\n\n<!-- TRAIN-SEARCH-TABLE:END -->`);
  html = html.replace('<link rel="canonical" href="https://www.michikusa-travel.com/start.html">', '<link rel="canonical" href="https://www.michikusa-travel.com/en/start.html">').replace('<meta property="og:url" content="https://www.michikusa-travel.com/start.html">', '<meta property="og:url" content="https://www.michikusa-travel.com/en/start.html">');
  html = localizeEnglishInternalLinks(html);
  html = replaceTrainSelectorDiscoveryFooter(html, "en", "");
  html = html.replace('</h2></div><div class="content-rail">', '</h2><p data-start-en-only><a class="inline-cta" href="en/tokyo-kyoto-stations.html">What to see at Tokyo and Kyoto stations before you board →</a></p></div><div class="content-rail">');
  return withUtilityLocales(syncSpotCountClaims(html.replace(/[ \t]*<!-- ja-only-sudoori:start -->[\s\S]*?<!-- ja-only-sudoori:end -->\r?\n?/g, '')), 'en/start.html');
}

function guideHTML(lang) {
  const ui = UI[lang];
  const prefix = lang === "ja" ? "" : "../";
  const guideUrl = lang === "ja" ? `${siteRoot}/guide.html` : `${siteRoot}/en/guide.html`;
  const appUrl = lang === "ja" ? "start.html#journey" : "./start.html#journey";
  const otherUrl = lang === "ja" ? "en/guide.html" : "../guide.html";
  const questions = ui.guideQuestions.map((item) => {
    const href = lang === "ja"
      ? item.link
      : (item.link.startsWith("index") ? `./#scenery` : `../${item.link}`);
    return `<article class="faq-card">
        <h2>${escapeHTML(item.q)}</h2>
        <p>${escapeHTML(item.a)} <a href="${escapeHTML(href)}">${escapeHTML(item.linkText)}</a></p>
      </article>`;
  }).join("");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${guideUrl}#webpage`,
    "url": guideUrl,
    "name": ui.guideTitle,
    "description": ui.guideLead,
    "inLanguage": lang,
  };
  const quickFacts = lang === "en" ? `
      <section class="spot-page-section guide-answer-panel" aria-label="Mt. Fuji quick answer">
        <div class="guide-answer-copy">
          <h2>${escapeHTML(ui.guidePracticalTitle)}</h2>
          <p>${escapeHTML(ui.guidePracticalBody)}</p>
        </div>
        <dl class="guide-fact-grid">
          ${ui.guideQuickFacts.map((fact) => `<div>
            <dt>${escapeHTML(fact.label)}</dt>
            <dd>${escapeHTML(fact.value)}</dd>
            <p>${escapeHTML(fact.detail)}</p>
          </div>`).join("")}
        </dl>
      </section>
      <section class="spot-page-section guide-featured-panel">
        <div class="guide-section-head">
          <h2>${escapeHTML(ui.guideFeaturedTitle)}</h2>
          <p>${escapeHTML(ui.guideFeaturedLead)}</p>
        </div>
        <div class="guide-visual-grid">
          ${["fuji", "hamanako", "toji"].map((id) => {
            const spot = SPOTS.find((item) => item.id === id);
            const data = spot.en || spot.ja;
            return `<a class="guide-visual-card" href="../spots/${spot.id}.html">
              <img src="../${escapeHTML(thumbnailSrc(spot.image))}" alt="${escapeHTML(data.name)}" loading="lazy" decoding="async">
              <span>${escapeHTML(data.area)}</span>
              <strong>${escapeHTML(data.name)}</strong>
              <em>${escapeHTML(data.hook)}</em>
            </a>`;
          }).join("")}
        </div>
      </section>
      <section class="spot-page-section guide-beyond-panel">
        <h2>${escapeHTML(ui.guideBeyondTitle)}</h2>
        <p>${escapeHTML(ui.guideBeyondBody)}</p>
        <div class="spot-page-actions">
          <a class="btn btn-primary" href="./#scenery">Browse timed window views</a>
          <a class="btn btn-ghost" href="./start.html#journey">Find your train</a>
        </div>
      </section>
` : "";
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHTML(ui.guideTitle)}</title>
  <meta name="description" content="${escapeHTML(ui.guideLead)}">
  <link rel="canonical" href="${guideUrl}">
  <link rel="alternate" hreflang="ja" href="${siteRoot}/guide.html">
  <link rel="alternate" hreflang="en" href="${siteRoot}/en/guide.html">
  <link rel="alternate" hreflang="zh-Hant-TW" href="${siteRoot}/zh-Hant/guide.html">
  <link rel="alternate" hreflang="zh-Hans-CN" href="${siteRoot}/zh-Hans/guide.html">
  <link rel="alternate" hreflang="ko" href="${siteRoot}/ko/guide.html">
  <link rel="alternate" hreflang="fr" href="${siteRoot}/fr/guide.html">
  <link rel="alternate" hreflang="de" href="${siteRoot}/de/guide.html">
  <link rel="alternate" hreflang="es" href="${siteRoot}/es/guide.html">
  <link rel="alternate" hreflang="ar" href="${siteRoot}/ar/guide.html">
  <link rel="alternate" hreflang="x-default" href="${siteRoot}/en/guide.html">
  <link rel="stylesheet" href="${prefix}style.css?v=${assetVersion("style.css")}">
  <meta property="og:title" content="${escapeHTML(ui.guideTitle)}">
  <meta property="og:description" content="${escapeHTML(ui.guideLead)}">
  <meta property="og:image" content="${defaultOgImageUrl()}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="${guideUrl}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHTML(ui.guideTitle)}">
  <meta name="twitter:description" content="${escapeHTML(ui.guideLead)}">
  <meta name="twitter:image" content="${defaultOgImageUrl()}">
  <script type="application/ld+json">${JSON.stringify(jsonLd, null, 2)}</script>
  ${analyticsSnippet()}
</head>
<body class="spot-page">
  ${siteHeaderHTML(lang, prefix, lang === "ja" ? "guide.html" : "../guide.html", lang === "ja" ? "en/guide.html" : "guide.html")}
  <main>
    <article class="spot-page-article">
      <p class="eyebrow">${escapeHTML(ui.eyebrow)}</p>
      <h1>${escapeHTML(ui.guideHeading)}</h1>
      <p class="spot-page-lead">${escapeHTML(ui.guideLead)}</p>
      <div class="spot-page-actions spot-page-actions-top">
        <a class="btn btn-primary" href="${appUrl}">${escapeHTML(ui.guideBack)}</a>
        <a class="btn btn-ghost" href="${lang === "ja" ? "spots/fuji.html" : "../spots/fuji.html"}">${escapeHTML(ui.guideQuestions[1].linkText)}</a>
      </div>${quickFacts}
      <section class="spot-page-section">
        <div class="faq-grid">${questions}</div>
      </section>
    </article>
  </main>
</body>
</html>
`;
}

function sitemapXML() {
  const liveSitemapState = readLiveSitemapState(appDir);
  const baseUrls = [
    { loc: pageUrl("ja"), priority: "1.0", changefreq: "weekly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/start.html`, priority: "0.9", changefreq: "weekly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/en/start.html`, priority: "0.9", changefreq: "weekly", lastmod: "2026-10-11" },
    { loc: pageUrl("en"), priority: "0.9", changefreq: "weekly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/reflections.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-09-29" },
    { loc: `${siteRoot}/en/reflections.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-09-29" },
    { loc: `${siteRoot}/ferris-wheels.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-09-26" },
    { loc: `${siteRoot}/en/ferris-wheels.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-09-26" },
    { loc: `${siteRoot}/castles.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-03" },
    { loc: `${siteRoot}/en/castles.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-03" },
    { loc: `${siteRoot}/arenani.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-09-21" },
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}omamori.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-11-23'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}donburi.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-11-15'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}ramen.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-11-17'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}konamono.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-03'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}anko.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-05'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}yokai.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-12'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}udon-soba.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-12'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}kanto-kansai.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-15'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}tonkatsu.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-19'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}oden.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-20'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}yakitori.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-21'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}yakiniku.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-28'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}tenugui-furoshiki.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-25'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}kintsugi.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-29'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}factories.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-11-18'})),
    ...languages.map(lang=>({loc:`${siteRoot}/${lang==='ja'?'':lang+'/'}iga-ueno.html`,priority:'0.7',changefreq:'monthly',lastmod:'2026-12-01'})),
    { loc: `${siteRoot}/foods.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-23" },
    { loc: `${siteRoot}/en/foods.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/en/everyday-japan.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/kyoto-station-views.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-11-14" },
    { loc: `${siteRoot}/en/kyoto-station-views.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-11-14" },
    { loc: `${siteRoot}/en/tokyo-kyoto-stations.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/countryside.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-23" },
    { loc: `${siteRoot}/en/countryside.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-10" },
    { loc: `${siteRoot}/en/beer-on-shinkansen.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-07" },
    { loc: `${siteRoot}/en/drinks.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-10-04" },
    { loc: `${siteRoot}/en/arenani.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-09-21" },
    { loc: `${siteRoot}/zukan.html`, priority: "0.8", changefreq: "weekly", lastmod: "2026-09-23" },
    { loc: `${siteRoot}/en/zukan.html`, priority: "0.8", changefreq: "weekly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/journal.html`, priority: "0.7", changefreq: "weekly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/727-collection.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-09-18" },
    { loc: `${siteRoot}/en/727-collection.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-09-18" },
    { loc: `${siteRoot}/window-moments.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-09-01" },
    { loc: `${siteRoot}/en/window-moments.html`, priority: "0.6", changefreq: "monthly", lastmod: "2026-09-01" },
    { loc: `${siteRoot}/live/`, priority: "0.7", changefreq: "monthly", lastmod: liveSitemapState.ja.lastmod },
    { loc: `${siteRoot}/en/live/`, priority: "0.6", changefreq: "monthly", lastmod: liveSitemapState.en.lastmod },
    { loc: `${siteRoot}/en/journal.html`, priority: "0.7", changefreq: "weekly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/mieru.html`, priority: "0.8", changefreq: "daily", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/en/mieru.html`, priority: "0.8", changefreq: "daily", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/artworks/window-trip/index.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/artworks/kanji-window/index.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-11-29" },
    { loc: `${siteRoot}/artworks/window-film/index.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/en/artworks/window-film/index.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/window-artworks.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-04" },
    { loc: `${siteRoot}/en/window-artworks.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-04" },
    { loc: `${siteRoot}/artworks/sumie/index.html`, priority: "0.5", changefreq: "monthly" },
    { loc: `${siteRoot}/en/artworks/sumie/index.html`, priority: "0.5", changefreq: "monthly" },
    { loc: `${siteRoot}/artworks/somato/index.html`, priority: "0.5", changefreq: "monthly" },
    { loc: `${siteRoot}/en/artworks/somato/index.html`, priority: "0.5", changefreq: "monthly" },
    { loc: `${siteRoot}/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/en/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-11" },
    { loc: `${siteRoot}/yakei.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-08-14" },
    { loc: `${siteRoot}/en/yakei.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-08-14" },
    { loc: `${siteRoot}/rivers.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/en/rivers.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/ukiyoe.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/en/ukiyoe.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/jomon-yayoi.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/en/jomon-yayoi.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/billboards.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/en/billboards.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteRoot}/en/jr-pass-fuji.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-08-22" },
    { loc: `${siteRoot}/hanabi.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-08-13" },
    { loc: `${siteRoot}/sparkling-dreams.html`, priority: "0.8", changefreq: "weekly", lastmod: "2026-12-26" },
    { loc: `${siteRoot}/en/hanabi.html`, priority: "0.7", changefreq: "monthly", lastmod: "2026-08-13" },
    { loc: `${siteRoot}/en/sparkling-dreams.html`, priority: "0.8", changefreq: "weekly", lastmod: "2026-12-26" },
    { loc: `${siteRoot}/zh-Hant/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/ko/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/zh-Hans/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/fr/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/de/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/es/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-12" },
    { loc: `${siteRoot}/it/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-29" },
    { loc: `${siteRoot}/th/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-10-29" },
    { loc: `${siteRoot}/ar/guide.html`, priority: "0.8", changefreq: "monthly", lastmod: "2026-09-13" },
    { loc: `${siteRoot}/android-app.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-18" },
    { loc: `${siteRoot}/en/android-app.html`, priority: "0.5", changefreq: "monthly", lastmod: "2026-10-18" },
    { loc: `${siteRoot}/references.html`, priority: "0.4", changefreq: "monthly" },
    { loc: `${siteRoot}/en/references.html`, priority: "0.4", changefreq: "monthly" },
    { loc: `${siteRoot}/contact.html`, priority: "0.4", changefreq: "monthly" },
    { loc: `${siteRoot}/en/contact.html`, priority: "0.4", changefreq: "monthly" },
    { loc: `${siteRoot}/privacy.html`, priority: "0.3", changefreq: "yearly" },
    { loc: `${siteRoot}/en/privacy.html`, priority: "0.3", changefreq: "yearly" },
  ];
  // 個別に更新したスポットだけ日付を上書きする。全件を一斉に書き換えないための例外表。
  const spotLastmodOverrides = {
    "tokyo-tower": "2026-09-27",
    "lotte-shiga": "2026-09-27",
    "pocari-fukuroi": "2026-10-03",
    "gamagori-greenhouses": "2026-10-03",
    "hamanako": "2026-09-26",
    "edo-castle-fujimi-yagura": "2026-09-26",
    "gyoran-kannon": "2026-09-26",
    "fuji": "2026-09-26",
    "fuji-paper-mills": "2026-09-26",
    "fujikawa-bridge": "2026-10-12",
    "shimizu-port-chikyu": "2026-09-26",
    "hamanako-fuji": "2026-09-26",
    "kirin-beer-factory": "2026-09-26",
    "kaguya-no-akari": "2026-09-26",
    "torikai-train-depot": "2026-09-26",
    "727-board": "2026-08-15",
    "solar-ark": "2026-09-26",
    "ota-fuji": "2026-09-23",
    "fuji-bus-sales": "2026-09-23",
    "sapporo-shizuoka-factory": "2026-09-26",
    "rakusai-egg-tanks": "2026-09-26",
  };
  baseUrls.push(...["sudoori/index.html","sudoori/stories/tanna.html","sudoori/stories/nishio.html","sudoori/stories/sekigahara.html","sudoori/stories/shimamoto.html","sudoori/stories/aisho.html","sudoori/stories/koura.html","window-quiz.html","window-guesser.html"].map(route=>({loc:siteRoot+'/'+route,priority:'0.6',changefreq:'monthly',lastmod:'2026-10-16'})));
  const spotUrls = SPOTS.filter((spot) => hasGeneratedSpotPage(spot) && !isSubordinateSpot(spot)).flatMap((spot) => ["ja", "en"].map((lang) => ({
    loc: pageUrl(lang, spot.id),
    priority: featuredIds.includes(spot.id) ? "0.8" : "0.6",
    changefreq: "monthly",
    lastmod: lang === "en" && ["pocari-fukuroi", "shizuoka-tea-fields"].includes(spot.id) ? (spot.id === "pocari-fukuroi" ? "2026-10-06" : "2026-10-05") : spotLastmodOverrides[spot.id] || "2026-08-02",
  })));
  const sanyoUrls = SANYO_DETAIL_CASTLES.flatMap(castle => ["ja", "en"].map(lang => ({
    loc: `${siteRoot}/${lang === 'en' ? 'en/' : ''}spots/${castle.id}.html`,
    priority: "0.6", changefreq: "monthly", lastmod: "2026-10-03"
  })));
  const utilityLiveState = JSON.parse(fs.readFileSync(path.join(appDir, 'scripts/utility-live-sitemap-state.json'), 'utf8'));
  const episodeUrls = Object.entries(episodes)
    .filter(([route]) => !SPOTS.some(spot => spot.guidePageId && spot.guidePageId !== spot.id && route === `spots/${spot.id}.html`))
    .flatMap(([route, langs]) => langs.map(lang => ({ loc: `${siteRoot}/${lang}/${route}`, priority: "0.6", changefreq: "monthly", lastmod: ["spots/sagami-fuji.html","spots/left-fuji.html"].includes(route) ? "2026-11-01" : ["jr-pass-fuji.html","hanabi.html","spots/seta-karahashi.html","spots/musashi-kosugi-towers.html"].includes(route) ? "2026-10-31" : ["spots/tokyo-tower.html","spots/ota-fuji.html","spots/solar-ark.html","spots/shimizu-port-chikyu.html","spots/torikai-train-depot.html","spots/maibara-test-trains.html"].includes(route) ? "2026-10-30" : ["everyday-japan.html","arenani.html","727-collection.html","spots/727-board.html","ferris-wheels.html","spots/hirakata-park-wheel.html","tokyo-kyoto-stations.html","spots/kirin-beer-factory.html","spots/sapporo-shizuoka-factory.html","spots/lotte-shiga.html","spots/nichiban-anjo.html","spots/shizuoka-tea-fields.html"].includes(route) ? "2026-10-29" : ['it','th'].includes(lang) ? "2026-10-29" : /^(?:spots\/(?:fujikawa-bridge|fuji-paper-mills|ibuki|yamazaki-distillery)|drinks|beer-on-shinkansen)\.html$/.test(route) ? "2026-10-21" : "2026-10-12" })));
  const localizedUrls = translated.flatMap(lang => [...CASTLE_LOCALE_ROUTES, ...UTILITY_ROUTES, ...EXTRA_LOCALE_ROUTES].map(route => ({ loc: `${siteRoot}/${lang}/${route === 'index.html' ? '' : route.replace('live/index.html', 'live/')}`, priority: '0.6', changefreq: 'monthly', lastmod: route === 'sparkling-dreams.html' ? '2026-12-26' : ['window-moments.html','reflections.html'].includes(route) ? '2026-10-31' : ['it','th'].includes(lang) && route !== 'live/index.html' ? '2026-10-29' : route === 'live/index.html' ? utilityLiveState[lang]?.lastmod || '2026-10-12' : ['de','es','zh-Hans','ko'].includes(lang) || ['index.html', 'journal.html', 'mieru.html'].includes(route) ? '2026-10-12' : '2026-10-11' })));
  const starterUrls = locales.starter.flatMap(lang => locales.starterRoutes.map(route => ({loc: `${siteRoot}/${lang}/${route === 'index.html' ? '' : route.replace('live/index.html', 'live/')}`, priority: '0.6', changefreq: 'monthly', lastmod: ['zukan.html', 'live/index.html'].includes(route) ? '2026-10-28' : '2026-10-25'})));
  const storyUrls = STORY_LANGUAGES.flatMap(lang => STORY_ROUTES.map(route => ({loc: `${siteRoot}/${lang === "ja" ? "" : lang + "/"}${route}`, priority: "0.6", changefreq: "monthly", lastmod: "2026-11-05"})));
  const urls = [...storyUrls, ...starterUrls, ...baseUrls, ...spotUrls, ...sanyoUrls, ...localizedUrls, ...episodeUrls].map((item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${contentLastmod(item.loc, item.lastmod || DEFAULT_LASTMOD)}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function comparableSpotHead(html) {
  const head = html.match(/<head>[\s\S]*?<\/head>/i)?.[0] || "";
  return head.replace(/\s*<link rel="stylesheet" href="[^"]*spot-media-gallery\.css[^"]*">/g, "").replace(/\s+/g, " ").trim();
}

function planSpotPage(spotOrId, lang, { requireExisting = false, preserveHead = false } = {}) {
  const spot = typeof spotOrId === "string" ? SPOTS.find((item) => item.id === spotOrId) : spotOrId;
  if (!spot || !SHARED_SPOT_LANGUAGES.has(lang)) throw new Error("Unknown shared spot page: " + spotOrId + "/" + lang);
  const dir = lang === "ja" ? path.join(appDir, "spots") : path.join(appDir, "en", "spots");
  const outputPath = path.join(dir, spot.id + ".html");
  if (requireExisting && !fs.existsSync(outputPath)) throw new Error("Spot page output is missing: " + outputPath);
  const generatedHTML = withSpotAdvertising(spotPageHTML(spot, lang), spot.id, lang);
  if (preserveHead && fs.existsSync(outputPath)) {
    const currentHTML = fs.readFileSync(outputPath, "utf8");
    if (comparableSpotHead(currentHTML) !== comparableSpotHead(generatedHTML)) throw new Error("Spot page head changed unexpectedly: " + outputPath);
  }
  return { outputPath, generatedHTML };
}

function finalPageOutput(outputPath, content) {
  return outputPath.endsWith(".html") ? finalizeSiteChrome(withStoryWindowLinks(content, path.relative(appDir, outputPath).replaceAll("\\", "/"), appDir), path.relative(appDir, outputPath).replaceAll("\\", "/"), appDir) : content;
}

function writeFileIfChanged(outputPath, content) {
  content = finalPageOutput(outputPath, content);
  if (fs.existsSync(outputPath) && fs.readFileSync(outputPath, "utf8") === content) return false;
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, content, "utf8");
  return true;
}

function writeSpotPagePlan({ outputPath, generatedHTML }) {
  writeFileIfChanged(outputPath, generatedHTML);
  return outputPath;
}

function isSpotPagePlanChanged({ outputPath, generatedHTML }) {
  return !fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== generatedHTML;
}

function writeChangedSpotPagePlans(plans, writer = writeSpotPagePlan) {
  const changed = plans.filter(isSpotPagePlanChanged);
  changed.forEach(writer);
  return changed;
}

function reportSpotPagePlan(plans) {
  const changed = plans.filter(isSpotPagePlanChanged);
  const unchangedCount = plans.length - changed.length;
  console.log(`${CHECK_ONLY ? "Spot page preflight" : "Spot page write plan"}: ${changed.length} changed, ${unchangedCount} unchanged.`);
  if (changed.length) {
    const preview = changed.slice(0, 20).map(({ outputPath }) => path.relative(appDir, outputPath));
    console.log(`  ${preview.join(", ")}${changed.length > preview.length ? `, ... +${changed.length - preview.length} more` : ""}`);
  }
  return changed;
}

function generateSpotPage(spotOrId, lang, options = {}) {
  const plan = planSpotPage(spotOrId, lang, options);
  reportSpotPagePlan([plan]);
  if (!CHECK_ONLY) writeChangedSpotPagePlans([plan]);
  return plan.outputPath;
}

function generateSpotPages({ requireExisting = false, preserveHead = false } = {}) {
  const plans = [];
  for (const lang of ["ja", "en"]) for (const spot of SPOTS.filter(hasGeneratedSpotPage)) plans.push(planSpotPage(spot, lang, { requireExisting, preserveHead }));
  reportSpotPagePlan(plans);
  if (!CHECK_ONLY) writeChangedSpotPagePlans(plans);
  return plans.map(({ outputPath }) => outputPath);
}

export { sitemapXML, englishLandingHTML, finalPageOutput, englishAppIndexHTML, SHARED_SPOT_LANGUAGES, SPOTS, generateSpotPage, generateSpotPages, isSpotPagePlanChanged, planSpotPage, spotPageHTML, writeChangedSpotPagePlans };

if (isMain) {
if (process.argv.includes("--start-only")) {
  const target = path.join(appDir, "en", "start.html");
  const output = finalPageOutput(target, englishAppIndexHTML());
  if (CHECK_ONLY && fs.readFileSync(target, "utf8") !== output) throw Error("English train selector is stale");
  if (!CHECK_ONLY) writeFileIfChanged(target, output);
  console.log(`${CHECK_ONLY ? "Checked" : "Generated"} English train selector only.`);
  process.exit(0);
}
const requestedSpotIds = process.argv.slice(2).filter((arg) => arg !== "--check" && arg !== "--defer-manifest");
if (requestedSpotIds.length) {
  requestedSpotIds.forEach((id) => generateSpotPage(id, "ja", { requireExisting: true, preserveHead: true }));
  console.log(`${CHECK_ONLY ? "Preflighted" : "Generated"} ${requestedSpotIds.length} requested Japanese spot pages`);
  process.exit(0);
}
generateSpotPages();
if (CHECK_ONLY) {
  const generatedEntryPages = [
    [path.join(appDir, "start.html"), replaceTrainSelectorDiscoveryFooter(readSiteSource(appDir, "start.html"), "ja", "")],
    [path.join(appDir, "en", "index.html"), withAndroidAppInvite(englishLandingHTML(), "en", "landing")],
    [path.join(appDir, "en", "start.html"), englishAppIndexHTML()],
  ];
  for (const [outputPath, rawHTML] of generatedEntryPages) {
    const generatedHTML = finalPageOutput(outputPath, rawHTML);
    if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== generatedHTML) {
      throw new Error(`Generated English entry page is out of date: ${outputPath}`);
    }
  }
  console.log("Spot page preflight completed without writing files.");
  process.exit(0);
}

writeFileIfChanged(path.join(appDir, "start.html"), replaceTrainSelectorDiscoveryFooter(readSiteSource(appDir, "start.html"), "ja", ""));

fs.mkdirSync(path.join(appDir, "en"), { recursive: true });
// The Japanese root is now an LP; en/index.html is the English explanatory LP; en/start.html is the train selector.
// Keep the English selector in en/start.html and generate both English entry pages together.
await import("./generate-sanyo-discovery.mjs");
await import("./generate-language-mirrors.mjs");
const jaLandingPath=path.join(appDir,'index.html');
writeFileIfChanged(jaLandingPath,withAndroidAppInvite(readSiteSource(appDir, 'index.html'),'ja','landing'));
writeFileIfChanged(path.join(appDir, "en", "index.html"), withAndroidAppInvite(englishLandingHTML(),'en','landing'));
writeFileIfChanged(path.join(appDir, "en", "start.html"), englishAppIndexHTML());
for (const relativePath of ["en/journal.html", "ar/guide.html"]) {
  const absolutePath = path.join(appDir, relativePath);
  if (fs.existsSync(absolutePath)) {
    writeFileIfChanged(absolutePath, syncSpotCountClaims(fs.readFileSync(absolutePath, "utf8")));
  }
}
// Guide pages are hand-edited SEO answer pages.
// Keep only their shared route rail generated from the same source as spot pages.
const guideRailSpot = SPOTS.find((spot) => spot.id === "fuji");
// Italian/Thai guide prose and its rail come from the reviewed English snapshot
// below; the earlier hand-authored editions retain their explicit rail copy.
const guideRailConfigs = locales.coreLanguages.filter(lang => UI[lang]).map(lang => ({
  lang, path: lang === 'ja' ? 'guide.html' : path.join(lang, 'guide.html'),
  prefix: lang === 'ja' ? '' : '../',
  spotHrefPrefix: ['ja','en'].includes(lang) ? 'spots/' : '../en/spots/',
  ctaHref: lang === 'ja' ? 'start.html?focus=fuji#journey' : lang === 'en' ? './start.html?focus=fuji#journey' : '../en/start.html#journey',
  footHref: ['ja','en'].includes(lang) ? 'zukan.html' : '../en/zukan.html',
  includeAffiliate: ['ja','en'].includes(lang),
  trackSpotClicks: !['ja','en'].includes(lang),
}));
for (const config of guideRailConfigs) {
  const lang = config.lang;
  const guidePath = path.join(appDir, config.path);
  const guideHTML = readSiteSource(appDir, config.path);
  const railLocalization = GUIDE_RAIL_LOCALIZATION[lang] || {};
  // A spot added to data.js without a localized rail name used to fall back to Japanese silently
  // (2026-09-13: ten recent spots showed Japanese in every localized guide). Fail the build instead.
  if (railLocalization.spots) {
    const missingNames = SPOTS.map((spot) => spot.id).filter((id) => !railLocalization.spots[id]);
    if (missingNames.length) {
      throw new Error(`GUIDE_RAIL_LOCALIZATION["${lang}"].spots is missing: ${missingNames.join(", ")}`);
    }
  }
  const rail = spotRailHTML(guideRailSpot, lang, config.prefix, {
    asideClass: "spot-page-rail guide-page-rail",
    spotHrefPrefix: config.spotHrefPrefix,
    ctaHref: config.ctaHref,
    ctaAttributes: 'data-guide-cta="rail_exact_time"',
    bottomCtaAttributes: 'data-guide-cta="rail_exact_time_bottom"',
    showGuideLead: true,
    showBottomCta: true,
    footHref: config.footHref,
    includeAffiliate: config.includeAffiliate,
    affiliatePlacement: `${lang}_guide_rail_after_route`,
    affiliateContext: "guide",
    absoluteAffiliateUrls: true,
    spotNames: railLocalization.spots,
    stationNames: railLocalization.stations,
    trackSpotClicks: config.trackSpotClicks,
    railPlacement: `${lang}_guide_rail`,
  });
  const start = "<!-- GUIDE_RAIL_START -->";
  const end = "<!-- GUIDE_RAIL_END -->";
  if (!guideHTML.includes(start) || !guideHTML.includes(end)) {
    throw new Error(`Guide rail markers missing: ${guidePath}`);
  }
  let syncedGuideHTML = guideHTML.replace(
    new RegExp(`${start}[\\s\\S]*?${end}`),
    `${start}\n      ${rail}\n      ${end}`,
  );
  const mobileStart = "<!-- GUIDE_MOBILE_SPOTS_START -->";
  const mobileEnd = "<!-- GUIDE_MOBILE_SPOTS_END -->";
  if (!syncedGuideHTML.includes(mobileStart) || !syncedGuideHTML.includes(mobileEnd)) {
    throw new Error(`Guide mobile spot markers missing: ${guidePath}`);
  }
  const mobileSpots = guideMobileSpotStripHTML(lang, config.prefix, config.spotHrefPrefix);
  syncedGuideHTML = syncedGuideHTML.replace(
    new RegExp(`${mobileStart}[\\s\\S]*?${mobileEnd}`),
    `${mobileStart}\n        ${mobileSpots}\n        ${mobileEnd}`,
  );
  if (['ja', 'en'].includes(lang)) {
    if(!syncedGuideHTML.includes('rel="manifest"'))syncedGuideHTML=syncedGuideHTML.replace('</head>',`  <link rel="manifest" href="${config.prefix}manifest.json">\n</head>`);
    syncedGuideHTML=withAndroidAppInvite(syncedGuideHTML,lang,'fuji_guide');
    syncedGuideHTML = enhanceContentHead(syncedGuideHTML, `${lang === 'en' ? 'en/' : ''}guide.html`, appDir);
  }
  if (CASTLE_LOCALE_LANGS.includes(lang)) {
    const languageMenus = [];
    syncedGuideHTML = syncedGuideHTML.replace(/<details\b[^>]*class="[^"]*guide-lang-menu[^"]*"[^>]*>[\s\S]*?<\/details>/g, menu => {
      languageMenus.push(menu);
      return `<!-- MADO_GUIDE_LANGUAGE_MENU_${languageMenus.length - 1} -->`;
    });
    syncedGuideHTML = syncedGuideHTML.replace(/<a\b[^>]*href="([^\"]+)"[^>]*>/g, (whole, href) => {
      const url = new URL(href, `https://www.michikusa-travel.com/${lang}/guide.html`);
      const route = url.pathname.replace(/^\/en\//, '');
      return url.origin === 'https://www.michikusa-travel.com' && url.pathname.startsWith('/en/') && supported(route).includes(lang)
        ? whole.replace(`href="${href}"`, `href="../${lang}/${route}${url.search}${url.hash}"`).replace(/\s+hreflang="en"/, '') : whole;
    });
    syncedGuideHTML = syncedGuideHTML.replace(/<!-- MADO_GUIDE_LANGUAGE_MENU_(\d+) -->/g, (_, index) => languageMenus[Number(index)]);
  }
  writeFileIfChanged(guidePath, syncSpotCountClaims(syncedGuideHTML));
}
for (const file of ["reflections.html", "en/reflections.html"]) {
  const target = path.join(appDir, file);
  writeFileIfChanged(target, withUtilityLocales(enhanceContentHead(withFeatureMedia(readSiteSource(appDir, file), file), file, appDir), file));
}
writeFileIfChanged(path.join(appDir, "sitemap.xml"), sitemapXML());

await import("./generate-food-country-ja.mjs");
await import("./generate-utility-locales.mjs");
// Article snapshots hash their locale payload; write it before reading its version.
await import("./generate-castle-locales.mjs");
await import("./generate-mieru-page.mjs");
await import("./generate-sparkling-locales.mjs");
await import("./generate-starter-locales.mjs");
await import("./generate-guide-locale-routes.mjs");
await import("./generate-drinks-locales.mjs");
await import("./generate-android-app-invites.mjs");
if (!process.argv.includes("--defer-manifest")) await import("./generate-content-manifest.mjs");

const generatedSpotCount = SPOTS.filter(hasGeneratedSpotPage).length;
console.log(`Generated ${generatedSpotCount} Japanese spot pages, ${generatedSpotCount} English spot pages, /en/, sitemap.xml, and content-manifest.json`);
}
