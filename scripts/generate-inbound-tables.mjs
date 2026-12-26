import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { CASTLE_LOCALE_ROUTES } from "./shared/castle-locales.mjs";
import { supported } from "./shared/locales.mjs";
import { sourceTemplatePath } from "./shared/site-chrome.mjs";

// Fills the Mt. Fuji timing table on en/jr-pass-fuji.html from data/timetable.js.
//
// Why this page needs its own table: the "Mt. Fuji is about 43 minutes after Tokyo"
// figure quoted everywhere — including our own fujiOffsetsMinutes — is a Nozomi figure.
// A Japan Rail Pass covers Nozomi only with a separate special ticket, so pass holders normally ride
// Hikari and Kodama. A Kodama takes 59-71 minutes from Tokyo to reach the same view.
//
// The tables list trains with a scheduled Shin-Fuji stop time. An earlier version
// interpolated a time for trains that pass through, using fujiOffsetsMinutes as a
// distance scale, and produced Hikari arriving 42 minutes after Tokyo — faster than a
// Nozomi, which is impossible. Those offsets are an MVP approximation and are not
// mutually consistent as a time axis (they imply a Shin-Yokohama-Toyohashi run that
// some Hikari beat by five minutes). Riders of non-stopping trains are sent to the
// train picker instead of being handed an invented number.

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHECK_ONLY = process.argv.includes("--check");
const JRPASS_PAGE = path.join(appDir, "en", "jr-pass-fuji.html");
const JRPASS_SOURCE = sourceTemplatePath(appDir, "en/jr-pass-fuji.html");
const BESIDES_PAGE = path.join(appDir, "en", "besides-fuji.html");
const START = "<!-- JRPASS_TABLE_START -->";
const END = "<!-- JRPASS_TABLE_END -->";
const BESIDES_START = "<!-- BESIDES_TABLE_START -->";
const BESIDES_END = "<!-- BESIDES_TABLE_END -->";

const timetableWindow = {};
vm.runInNewContext(fs.readFileSync(path.join(appDir, "data", "timetable.js"), "utf8"), {
  window: timetableWindow,
});
const TIMETABLE = timetableWindow.SHINKANSEN_TIMETABLE;
const STATION_EN = Object.fromEntries(TIMETABLE.stations.map((s) => [s.id, s.en || s.id]));

const { SPOTS, ROUTE } = vm.runInNewContext(
  `${fs.readFileSync(path.join(appDir, "data.js"), "utf8")}\n;({ SPOTS, ROUTE });`,
  {},
  { filename: "data.js" },
);

// These tables are not tied to a travel date, so list each train once and leave out
// extras that run on fewer than a quarter of the days in the operating calendar.
const { from: PERIOD_FROM, to: PERIOD_TO } = TIMETABLE.operatingPeriod;
const PERIOD_DAYS = (Date.parse(PERIOD_TO) - Date.parse(PERIOD_FROM)) / 86400000 + 1;
const runDays = (train) => train.days
  ? [...train.days].reduce((sum, hex) => sum + parseInt(hex, 16).toString(2).replaceAll("0", "").length, 0)
  : PERIOD_DAYS;
const REGULAR_TRAINS = TIMETABLE.trains.filter((train, index, all) =>
  index === all.findIndex((other) => other.type === train.type && other.number === train.number)
  && runDays(train) * 4 >= PERIOD_DAYS);

const TOKAIDO_STATION_IDS = new Set(ROUTE.refStations.map((station) => station.id));

// Through-services may originate outside the Tokaido section (Hakata, Hiroshima,
// Okayama, etc.). The train picker only accepts Tokaido stations, so links must open
// at the first Tokaido stop in the train's direction rather than at originStation.
function routeBoardId(train) {
  const served = ROUTE.refStations.filter((station) => train.times[station.id]);
  const station = train.direction === "east" ? served.at(-1) : served[0];
  if (!station || !TOKAIDO_STATION_IDS.has(station.id)) {
    throw new Error(`No Tokaido boarding station for ${train.type} ${train.number} (${train.direction})`);
  }
  return station.id;
}

// The five points where the mountain itself is the view. They are the ones a grey
// sky takes away, so the "what else is out there" table lists everything but these.
const FUJI_VIEWPOINTS = new Set(["fuji", "ota-fuji", "sagami-fuji", "left-fuji", "hamanako-fuji"]);

// 繁体字のスポット名は既に generate-spot-pages.mjs の GUIDE_RAIL_LOCALIZATION が持っている。
// 40件中38件あり、フジパイプとフジテックの2件は社名なので日本語表記のまま残す（レールと同じ挙動）。
// ここで訳し直すと2箇所で別の表記になるので、必ずそちらから読む。
const RAIL_LOCALIZATION = (() => {
  const source = fs.readFileSync(path.join(appDir, "scripts", "generate-spot-pages.mjs"), "utf8");
  const block = source.match(/const GUIDE_RAIL_LOCALIZATION = \{[\s\S]*?\n\};/);
  if (!block) throw new Error("GUIDE_RAIL_LOCALIZATION not found in generate-spot-pages.mjs");
  const rail = vm.runInNewContext(`${block[0].replace("const GUIDE_RAIL_LOCALIZATION", "var T")}\n;T;`, {});
  const dictionary = JSON.parse(fs.readFileSync(path.join(appDir, 'scripts/locales/utility-zh-Hant.json'), 'utf8'));
  for (const spot of SPOTS) if (spot.guideRoute?.['zh-Hant'] && dictionary[spot.en?.name]) rail['zh-Hant'].spots[spot.id] = dictionary[spot.en.name];
  return rail;
})();

const LANGS = {
  en: {
    dir: "en",
    spotName: (spot) => (spot.en && spot.en.name) || spot.id,
    hook: (spot) => (spot.en && spot.en.hook) || "",
    minutes: (n) => `${n} min`,
    head: ["From Tokyo", "Side", "Spotting", "What it is", ""],
    level: { easy: "Easy", moderate: "Medium", hard: "Hard" },
  },
  "zh-Hant": {
    dir: "zh-Hant",
    // 繁体字のスポットページは無いので、詳細は英語版へ送る（ガイドの既存挙動と同じ）。
    spotHrefPrefix: "../en/spots/",
    spotName: (spot) =>
      RAIL_LOCALIZATION["zh-Hant"].spots[spot.id] || (spot.ja && spot.ja.name) || spot.id,
    // 一言説明の列は出さない。繁体字の hook は40件中6件しか無く、
    // 残りを英語で埋めると中国語のページに英語の列が1本立つだけになる。
    hook: null,
    minutes: (n) => `東京起 ${n} 分`,
    head: ["時間", "座位側", "難易度", "看到的是什麼"],
    level: { easy: "容易", moderate: "普通", hard: "困難" },
  },
};

const SPOTTING_LABEL = LANGS.en.level;

function routedSpotHref(spot, langKey) {
  const L = LANGS[langKey];
  const route = spot.guideRoute?.[langKey] || spot.guideRoute?.en || spot.guideRoute?.ja;
  const localizedRoute = (route || `en/spots/${spot.id}.html`).replace(new RegExp(`^(?:en|${langKey})/`), '');
  if (langKey === 'zh-Hant' && supported(localizedRoute).includes(langKey)) return localizedRoute;
  if (!route) return `${L.spotHrefPrefix || "spots/"}${spot.id}.html`;
  const sameDirectoryPrefix = `${L.dir}/`;
  return route.startsWith(sameDirectoryPrefix) ? route.slice(sameDirectoryPrefix.length) : `../${route}`;
}

function routedSpotUrl(spot, langKey) {
  return new URL(routedSpotHref(spot, langKey), `${SITE_ROOT}/${LANGS[langKey].dir}/besides-fuji.html`).href;
}

const escapeHTML = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

function rowsFor(direction) {
  const rows = REGULAR_TRAINS
    .filter((train) => train.direction === direction)
    .filter((train) => train.type === "Hikari" || train.type === "Kodama")
    .filter((train) => train.times["Shin-Fuji"])
    .map((train) => {
      const origin = train.originStation;
      const departure = train.times[origin];
      if (!departure) return null;
      const fujiAt = train.times["Shin-Fuji"];
      const after = toMinutes(fujiAt) - toMinutes(departure);
      return {
        type: train.type,
        number: train.number,
        boardId: routeBoardId(train),
        direction: train.direction,
        origin: STATION_EN[origin] || origin,
        departure,
        fujiAt,
        after: after > 0 ? after : null,
      };
    })
    .filter(Boolean);

  // JR East exposes some through-services from more than one boarding-station page.
  // The train number and Shin-Fuji time identify the same physical service; keep the
  // earliest listed origin so riders see the complete run only once.
  const unique = new Map();
  for (const row of rows) {
    const key = `${row.type}|${row.number}|${row.fujiAt}`;
    const current = unique.get(key);
    if (!current || toMinutes(row.departure) < toMinutes(current.departure)) unique.set(key, row);
  }
  return [...unique.values()].sort((a, b) => toMinutes(a.fujiAt) - toMinutes(b.fujiAt));
}

// Keep the service names and times in HTML. The browser builds the existing
// share URL when the reader selects a train.
function trainFormHTML(type, number, boardId, direction) {
  return `<form class="jp-train-form" action="start.html" method="get">` +
    `<button type="submit" name="train" value="${type}-${number}">${type} ${number}</button>` +
    `<input type="hidden" name="board" value="${escapeHTML(boardId)}">` +
    `<input type="hidden" name="dir" value="${direction}"></form>`;
}

function tableHTML(caption, seatNote, rows) {
  const body = rows
    .map(
      (row) =>
        `<tr><td>${trainFormHTML(row.type, row.number, row.boardId, row.direction)}</td>` +
        `<td>${row.origin}</td><td>${row.departure}</td>` +
        `<td><b>${row.fujiAt}</b></td><td>${row.after === null ? "—" : `${row.after} min`}</td></tr>`,
    )
    .join("\n            ");
  return (
    `        <h3>${caption}</h3>\n` +
    `        <p class="jp-table-note">${seatNote}</p>\n` +
    `        <div class="jp-table-wrap">\n` +
    `          <table class="jp-table">\n` +
    `            <thead><tr><th>Train</th><th>From</th><th>Departs</th><th>At Shin-Fuji</th><th>Journey so far</th></tr></thead>\n` +
    `            <tbody>\n            ${body}\n            </tbody>\n` +
    `          </table>\n` +
    `        </div>`
  );
}

/* ひかりは新富士に停まらないため、駅の実時刻が存在しない。距離按分での補間は
   過去に「ひかりが東京から42分（のぞみより速い）」という不可能な値を出して撤去済み。
   そこで時刻は一切書かず、列車ピッカーへのリンクだけを出す。通過時刻はタイムライン側の
   interpolateSpot が、その列車自身の停車時刻から算出する。 */
function hikariListHTML() {
  const byDirection = { west: [], east: [] };
  for (const train of REGULAR_TRAINS) {
    if (train.type !== "Hikari") continue;
    if (!train.originStation || !train.direction) continue;
    if (!byDirection[train.direction]) continue;
    byDirection[train.direction].push(train);
  }
  const listFor = (direction) => {
    const seen = new Set();
    return byDirection[direction]
      .filter((train) => {
        const key = train.number;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => a.number - b.number)
      .map(
        (train) =>
          `<li>${trainFormHTML(train.type, train.number, routeBoardId(train), train.direction)} <span class="jp-hikari-from">from ${escapeHTML(train.originStation)}</span></li>`,
      )
      .join("\n              ");
  };
  const west = listFor("west");
  const east = listFor("east");
  if (!west && !east) return "";
  return (
    `        <details class="jp-hikari">\n` +
    `          <summary>Riding a Hikari? Open your train's timeline</summary>\n` +
    `          <p class="jp-table-note">Open a Hikari train to see its estimated passing time, calculated from its scheduled stops.</p>\n` +
    `          <h4>Toward Kyoto and Shin-Osaka</h4>\n          <ul class="jp-hikari-list">\n              ${west}\n          </ul>\n` +
    `          <h4>Toward Tokyo</h4>\n          <ul class="jp-hikari-list">\n              ${east}\n          </ul>\n` +
    `        </details>`
  );
}

const west = rowsFor("west");
const east = rowsFor("east");

const fromTokyo = west.filter((row) => row.origin === "Tokyo" && row.after !== null).map((row) => row.after);
const tokyoRange = fromTokyo.length
  ? `${Math.min(...fromTokyo)}–${Math.max(...fromTokyo)}`
  : "n/a";

const generated =
  `${START}\n` +
  `        <p class="jp-table-note">Timetable data updated on <time datetime="${escapeHTML(TIMETABLE.updatedAt)}">${escapeHTML(TIMETABLE.updatedAt)}</time></p>\n` +
  `        <p class="jp-table-note">Times are in Japan time (JST). Operating dates and live delays are not reflected. Check the railway operator for your travel date.</p>\n` +
  tableHTML(
    "Toward Kyoto and Shin-Osaka",
    "Mt. Fuji is on your <b>right</b>, in <b>Seat E</b>.",
    west,
  ) +
  "\n\n" +
  tableHTML(
    "Toward Tokyo",
    "Mt. Fuji is on your <b>left</b>, in the same <b>Seat E</b>.",
    east,
  ) +
  "\n\n" +
  hikariListHTML() +
  `\n      ${END}`;

// Do not publish a static directory of parameterized train URLs.
// Train selection and shared deep links remain available in the runtime.
const TRAIN_START = "<!-- TRAIN-SEARCH-TABLE:START -->";
const TRAIN_END = "<!-- TRAIN-SEARCH-TABLE:END -->";
applyTo(path.join(appDir, "start.html"), TRAIN_START, TRAIN_END,
  TRAIN_START + "\n  " + TRAIN_END,
  "Japanese train-search directory removal");

// --- "Mt. Fuji is hidden" page: everything that does not need a clear horizon ---

function besidesTableHTML(langKey) {
  const L = LANGS[langKey];
  const rows = SPOTS.filter((spot) => !FUJI_VIEWPOINTS.has(spot.id))
    .slice()
    .sort((a, b) => a.minutesFromTokyo - b.minutesFromTokyo)
    .map((spot) => {
      const href = routedSpotHref(spot, langKey);
      // 見やすさは実車で見た人が付けた評価だけを出す。
      // 未評価は空欄のままにして、評価済みのように見せない。
      const spotting = spot.spotting
        ? `<span class="bf-level bf-level-${spot.spotting}">${L.level[spot.spotting]}</span>`
        : "";
      const hookCell = L.hook ? `<td>${escapeHTML(L.hook(spot))}</td>` : "";
      return (
        `<tr><td>${escapeHTML(L.minutes(spot.minutesFromTokyo))}</td>` +
        `<td><span class="bf-seat">${escapeHTML(spot.side)}</span></td>` +
        `<td>${spotting}</td>` +
        `<td><a href="${escapeHTML(href)}">${escapeHTML(L.spotName(spot))}</a></td>` +
        `${hookCell}</tr>`
      );
    });
  const head = L.head.map((cell) => `<th>${escapeHTML(cell)}</th>`).join("");
  return (
    `${BESIDES_START}\n` +
    `      <div class="bf-table-wrap">\n` +
    `        <table class="bf-table">\n` +
    `          <thead><tr>${head}</tr></thead>\n` +
    `          <tbody>\n            ${rows.join("\n            ")}\n          </tbody>\n` +
    `        </table>\n` +
    `      </div>\n      ${BESIDES_END}`
  );
}


// --- 構造化データ ---
//
// 回答エンジンはドメインの強さより「他に代替のない事実」を選ぶ。このサイトが持っていて
// 他が持っていないのは、40景それぞれの席側・東京からの分・見えている秒数・見つけやすさと、
// 列車ごとの実時刻。名前と説明だけのJSON-LDでは、その優位が機械から見えない。
//
// スポットの詳細は各スポットページの #spot ノードが持つので、ここでは @id で参照して
// 同じ事実を二重に書かない。ズレる余地を作らないためのリンクであって、飾りではない。
const SITE_ROOT = "https://www.michikusa-travel.com";
const LD_MARK_START = "<!-- JSONLD_START -->";
const LD_MARK_END = "<!-- JSONLD_END -->";

function ldScript(payload) {
  return `${LD_MARK_START}
  <script type="application/ld+json">${JSON.stringify(payload, null, 2)}</script>
  ${LD_MARK_END}`;
}

function besidesItemListLd(langKey) {
  const L = LANGS[langKey];
  const pageUrl = `${SITE_ROOT}/${L.dir}/besides-fuji.html`;
  const items = SPOTS.filter((spot) => !FUJI_VIEWPOINTS.has(spot.id))
    .slice()
    .sort((a, b) => a.minutesFromTokyo - b.minutesFromTokyo)
    .map((spot, index) => {
      const spotUrl = routedSpotUrl(spot, langKey);
      return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TouristAttraction",
        // 事実の正本はスポットページ側。ここは参照だけ。
        "@id": `${spotUrl}#spot`,
        name: L.spotName(spot),
        url: spotUrl,
      },
    };
    });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#views`,
        name:
          langKey === "zh-Hant"
            ? "陰天也看得到的東海道新幹線車窗景色"
            : "Tokaido Shinkansen window views that do not need a clear horizon",
        description:
          langKey === "zh-Hant"
            ? `富士山以外的${items.length}個車窗景色，依東京起算的通過順序排列。`
            : `The ${items.length} window views other than Mt. Fuji itself, in the order they pass.`,
        numberOfItems: items.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: items,
      },
    ],
  };
}

function jrPassFaqLd(tokyoRange, kodamaCount) {
  const pageUrl = `${SITE_ROOT}/en/jr-pass-fuji.html`;
  const qa = [
    [
      "Does the Japan Rail Pass cover the Shinkansen to Mt. Fuji?",
      "It covers Hikari and Kodama on the Tokaido Shinkansen. Nozomi requires a separate special ticket for pass holders. All three run on the same track, so the view of Mt. Fuji is identical; only the timing differs.",
    ],
    [
      "How long after leaving Tokyo does Mt. Fuji appear on a Japan Rail Pass train?",
      `On a Kodama it is ${tokyoRange} minutes after Tokyo, not the 40 to 45 minutes usually quoted, which is a Nozomi figure. Kodama also stops at Shin-Fuji, so the mountain is beside the train while it is standing still.`,
    ],
    [
      "Which side of the Shinkansen is Mt. Fuji on?",
      "Heading from Tokyo toward Kyoto and Shin-Osaka it is on the right, in Seat E. Coming back toward Tokyo it is on the left, and the seat letter is still E, because Mt. Fuji sits north of the track and seat letters do not change with direction. In the Green Car the equivalent window seat is Seat D.",
    ],
    [
      "Is the slower train worse for sightseeing?",
      `No. Several window views sit beside stations that only Kodama serves. Kakegawa Castle is the clearest case: ${kodamaCount} Kodama call at Kakegawa and no Hikari or Nozomi stop there at all.`,
    ],
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: qa.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

function applyTo(pageFile, startMarker, endMarker, replacement, label) {
  const html = fs.readFileSync(pageFile, "utf8");
  if (!html.includes(startMarker) || !html.includes(endMarker)) {
    throw new Error(`${label} markers missing in ${pageFile}`);
  }
  const next = html.replace(new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`), replacement);
  if (CHECK_ONLY) {
    if (next !== html) {
      console.error(`${label} is stale. Run: node scripts/generate-inbound-tables.mjs`);
      process.exit(1);
    }
    return false;
  }
  if (next !== html) {
    fs.writeFileSync(pageFile, next, "utf8");
    return true;
  }
  return false;
}

function requireFragment(html, fragment, label) {
  if (!html.includes(fragment)) throw new Error(`${label} is missing`);
}

function validateInboundPageContracts() {
  const jrPass = fs.readFileSync(JRPASS_PAGE, "utf8");
  const besidesEn = fs.readFileSync(BESIDES_PAGE, "utf8");
  const besidesZhPath = path.join(appDir, "zh-Hant", "besides-fuji.html");
  const besidesZh = fs.readFileSync(besidesZhPath, "utf8");
  const pages = [
    [jrPass, "JR Pass page", "data-jrpass-cta", "jrpass_cta_click"],
    [besidesEn, "English Besides-Fuji page", "data-besides-cta", "besides_fuji_cta_click"],
    [besidesZh, "Traditional Chinese Besides-Fuji page", "data-besides-cta", "besides_fuji_cta_click"],
  ];

  for (const [html, label, ctaAttribute, eventName] of pages) {
    requireFragment(html, "if (window.MADO_EMBEDDED_WEB) return;", `${label}: embedded analytics guard`);
    requireFragment(html, "https://www.googletagmanager.com/gtag/js?id=", `${label}: normal-web analytics loader`);
    requireFragment(html, ctaAttribute, `${label}: CTA marker`);
    requireFragment(html, eventName, `${label}: CTA analytics event`);
  }

  const obsoleteFareClaims = ["reserved seats carry a fee", "reservations carry a fee"];
  const guide = fs.readFileSync(path.join(appDir, "en", "guide.html"), "utf8");
  for (const claim of obsoleteFareClaims) {
    if (jrPass.toLowerCase().includes(claim) || guide.toLowerCase().includes(claim)) {
      throw new Error(`Obsolete JR Pass fare claim remains: ${claim}`);
    }
  }
  if (/Nozomi[^.]{0,120}surcharge|surcharge[^.]{0,120}Nozomi/i.test(jrPass) || /Nozomi[^.]{0,120}surcharge|surcharge[^.]{0,120}Nozomi/i.test(guide)) {
    throw new Error("Obsolete Nozomi surcharge wording remains; use the official separate-special-ticket wording");
  }
  requireFragment(jrPass, "includes seat reservations on eligible Hikari and Kodama services at no additional charge", "JR Pass reservation terms");
  const serviceKeys = [...west, ...east].map(row => `${row.type}|${row.number}|${row.fujiAt}`);
  if (new Set(serviceKeys).size !== serviceKeys.length) {
    throw new Error("JR Pass table lists the same train number and Shin-Fuji time more than once");
  }

  const enUrl = "https://www.michikusa-travel.com/en/besides-fuji.html";
  const zhUrl = "https://www.michikusa-travel.com/zh-Hant/besides-fuji.html";
  // 2026-09-13 (GUIDE-CTR-0913): Besides-Fuji was consolidated into the guides' cloudy sections.
  // The pages stay reachable for old links, but their canonical points at the guide and they leave the hreflang cluster.
  requireFragment(besidesEn, `<link rel="canonical" href="https://www.michikusa-travel.com/en/guide.html">`, "English Besides-Fuji canonical to the guide");
  requireFragment(besidesZh, `<link rel="canonical" href="https://www.michikusa-travel.com/zh-Hant/guide.html">`, "Traditional Chinese Besides-Fuji canonical to the guide");
  if (/hreflang=/.test(besidesEn) || /hreflang=/.test(besidesZh)) throw new Error("Besides-Fuji pages must not join an hreflang cluster");
  void enUrl; void zhUrl;
}

const KAKEGAWA_KODAMA = REGULAR_TRAINS.filter(
  (train) => train.type === "Kodama" && train.times.Kakegawa,
).length;

const jrPassSchema = ldScript(jrPassFaqLd(tokyoRange, KAKEGAWA_KODAMA));
for (const file of [JRPASS_SOURCE, JRPASS_PAGE]) {
  applyTo(file, START, END, generated, "JR Pass table");
  applyTo(file, LD_MARK_START, LD_MARK_END, jrPassSchema, "JR Pass structured data");
}
for (const langKey of Object.keys(LANGS)) {
  const page = path.join(appDir, LANGS[langKey].dir, "besides-fuji.html");
  if (!fs.existsSync(page)) continue;
  applyTo(page, BESIDES_START, BESIDES_END, besidesTableHTML(langKey), `Besides-Fuji table (${langKey})`);
  applyTo(page, LD_MARK_START, LD_MARK_END, ldScript(besidesItemListLd(langKey)), `Besides-Fuji structured data (${langKey})`);
}
validateInboundPageContracts();

const besidesCount = SPOTS.filter((spot) => !FUJI_VIEWPOINTS.has(spot.id)).length;
const summary =
  `JR Pass ${west.length} westbound + ${east.length} eastbound Kodama with a real Shin-Fuji stop ` +
  `(${tokyoRange} min from Tokyo); Besides-Fuji ${besidesCount} of ${SPOTS.length} views`;
console.log(`Inbound tables ${CHECK_ONLY ? "current" : "written"}: ${summary}.`);
