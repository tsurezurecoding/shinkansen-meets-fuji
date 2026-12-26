#!/usr/bin/env node
/*
 * sync-jreast-timetable.mjs — 公式時刻表の全列車と運転日を data/timetable.js へ取り込む。
 *
 * 2026-12-26: それまでの更新は「掲載済みの列車の時刻が変わっていないか」だけを照合していた。
 * そのため年末年始などの臨時列車が丸ごと抜け、逆に運転しない日の列車も候補に出ていた。
 * ここでは列車側ではなく公式側を基準に、列車ページと運転日カレンダーをすべて取り込む。
 *
 * 取得元: JR東日本の時刻表（英語版）。品川・新横浜の駅時刻表 → 列車ページ →
 * 「別の時刻で運転する日」のリンク先、の順にたどる。同じ列車番号でも日によって時刻や
 * 行き先が違えば別エントリにし、days（運転日）で区別する。
 * 名古屋・静岡などから西へ向かい、品川・新横浜を通らない列車は取得元に無い（既存と同じ範囲）。
 *
 * days は operatingPeriod.from を先頭ビットとする16進数。全期間毎日運転する列車には付けない。
 * 読み取りは train-select.js の runsOn だけが行う。
 *
 * 使い方:
 *   node scripts/sync-jreast-timetable.mjs            # 取得して差分を報告（書き込まない）
 *   node scripts/sync-jreast-timetable.mjs --write    # data/timetable.js へ書き込む
 *   --cache <dir>  取得したHTMLを保存・再利用する
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const BASE = "https://timetables.jreast.co.jp/en";
const STATIONS = ["0788", "0888"]; // 品川・新横浜
const STATION_PAGES = ["010", "011", "020", "021"]; // 下り平日/土休日、上り平日/土休日
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const args = process.argv.slice(2);
const WRITE = args.includes("--write");
const CACHE = args.includes("--cache") ? args[args.indexOf("--cache") + 1] : null;
const timetablePath = new URL("../data/timetable.js", import.meta.url);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function get(url) {
  const file = CACHE && path.join(CACHE, url.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_"));
  if (file && existsSync(file)) return readFile(file, "utf8");
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { headers: { "User-Agent": "timetable-sync" } });
      if (!response.ok) throw new Error(`HTTP ${response.status} ${url}`);
      const text = await response.text();
      if (file) await writeFile(file, text);
      await sleep(250); // 公開サイトへの配慮
      return text;
    } catch (error) {
      if (attempt >= 3) throw error;
      await sleep(1500 * attempt);
    }
  }
}

const toText = (html) => html
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");

function parseStops(html, url, idByName) {
  const text = toText(html);
  const name = text.match(/Train name (Nozomi|Hikari|Kodama) (\d+)/);
  const start = text.indexOf("Station name Time Track");
  if (!name || start < 0) throw new Error(`Unreadable train page: ${url}`);
  const end = text.indexOf("Remarks", start);
  const body = text.slice(start + "Station name Time Track".length, end < 0 ? undefined : end);
  const names = [...idByName.keys()].sort((a, b) => b.length - a.length).map((s) => s.replace(/[-.]/g, "\\$&")).join("|");
  const clock = "\\d{1,2}:\\d{2} (?:Arr|Dep)\\.";
  const stops = [];
  let read = 0;
  for (const m of body.matchAll(new RegExp(`(?:^|\\s)(${names}) (${clock}(?: ${clock})*)`, "g"))) {
    const stop = { id: idByName.get(m[1]) };
    for (const t of m[2].matchAll(/(\d{1,2}):(\d{2}) (Arr|Dep)/g)) {
      stop[t[3].toLowerCase()] = `${t[1].padStart(2, "0")}:${t[2]}`;
      read++;
    }
    stops.push(stop);
  }
  // 未知の駅名があると停車駅が黙って落ちるので、時刻の個数で検出する
  if (read !== (body.match(new RegExp(clock, "g")) || []).length) throw new Error(`Unknown station on ${url}`);
  return { type: name[1], number: Number(name[2]), stops };
}

/* カレンダーの各日。ok = このページの時刻で運転 / other = 別の時刻で運転 / none = 運転しない */
function parseCalendar(html, url) {
  const days = {};
  for (const [table] of html.matchAll(/<table[^>]*calendar-month[\s\S]*?<\/table>/g)) {
    const caption = table.match(/<caption>\s*(\w{3}) (\d{4})\s*<\/caption>/);
    if (!caption) throw new Error(`Unreadable calendar: ${url}`);
    const month = `${caption[2]}-${String(MONTHS.indexOf(caption[1]) + 1).padStart(2, "0")}`;
    for (const m of table.matchAll(/<td class="(ok|other|none)">([\s\S]*?)<\/td>/g)) {
      const day = m[2].replace(/<[^>]+>/g, "").match(/\d+/);
      if (day) days[`${month}-${day[0].padStart(2, "0")}`] = m[1];
    }
  }
  return days;
}

function daysToHex(bits) {
  const padded = bits.padEnd(Math.ceil(bits.length / 4) * 4, "0");
  return padded.match(/.{4}/g).map((nibble) => parseInt(nibble, 2).toString(16)).join("");
}

const context = { window: {} };
vm.runInNewContext(await readFile(timetablePath, "utf8"), context);
const timetable = JSON.parse(JSON.stringify(context.window.SHINKANSEN_TIMETABLE));
const idByName = new Map(timetable.stations.map((s) => [s.en, s.id]));

if (CACHE) await mkdir(CACHE, { recursive: true });
const edition = (await get(`${BASE}/timetable/list0788.html`)).match(/\.\.\/(\d{4})\/timetable\/tt0788\//)?.[1];
if (!edition) throw new Error("Could not detect the timetable edition from the Shinagawa station page");

const queue = [];
const seen = new Set();
const enqueue = (url) => { if (!seen.has(url)) { seen.add(url); queue.push(url); } };
for (const station of STATIONS) {
  for (const page of STATION_PAGES) {
    const html = await get(`${BASE}/${edition}/timetable/tt${station}/${station}${page}.html`);
    for (const m of html.matchAll(/href="\.\.\/\.\.\/train\/(\d+\/\d+\.html)"/g)) enqueue(`${BASE}/${edition}/train/${m[1]}`);
  }
}
const pages = [];
while (queue.length) {
  const url = queue.shift();
  const html = await get(url);
  for (const m of html.matchAll(/<td class="other">[\s\S]*?href="(\d+\.html)"/g)) enqueue(new URL(m[1], url).href);
  pages.push({ ...parseStops(html, url, idByName), days: parseCalendar(html, url), url });
}

const dates = Object.keys(pages[0].days).sort();
for (const page of pages) {
  if (JSON.stringify(Object.keys(page.days).sort()) !== JSON.stringify(dates)) throw new Error(`Calendar range differs: ${page.url}`);
}

// 列車番号ごとにまとめ、時刻が同じページは運転日を合算する
const byTrain = new Map();
for (const page of pages) {
  const key = `${page.type} ${page.number}`;
  const variants = byTrain.get(key) || byTrain.set(key, []).get(key);
  const signature = JSON.stringify(page.stops);
  const same = variants.find((v) => v.signature === signature);
  if (same) same.pages.push(page);
  else variants.push({ signature, pages: [page] });
}
const refIndex = new Map(timetable.stations.map((s, i) => [s.id, i]));
const entries = new Map();
for (const [key, variants] of byTrain) {
  for (const date of dates) {
    const states = variants.flatMap((v) => v.pages.map((p) => p.days[date]));
    const running = states.filter((s) => s === "ok").length;
    if (running > 1) throw new Error(`${key} has two timetables on ${date}`);
    if (!running && states.includes("other")) throw new Error(`${key} is missing its timetable for ${date}`);
  }
  entries.set(key, variants.map(({ pages: group }) => {
    group.sort((a, b) => dates.filter((d) => b.days[d] === "ok").length - dates.filter((d) => a.days[d] === "ok").length || a.url.localeCompare(b.url));
    const { type, number, stops, url } = group[0];
    const bits = dates.map((d) => (group.some((p) => p.days[d] === "ok") ? "1" : "0")).join("");
    const first = stops[0];
    const last = stops.at(-1);
    const middle = stops.slice(1, -1).filter((s) => s.arr && s.dep);
    return {
      runs: bits.split("1").length - 1,
      train: {
        type, number,
        direction: refIndex.get(first.id) < refIndex.get(last.id) ? "west" : "east",
        originStation: first.id,
        destination: last.id,
        times: Object.fromEntries(stops.map((s) => [s.id, s.dep || s.arr])),
        ...(middle.length ? { arrivals: Object.fromEntries(middle.map((s) => [s.id, s.arr])) } : {}),
        ...(bits.includes("0") ? { days: daysToHex(bits) } : {}),
        sourceUrl: url,
      },
    };
  }).sort((a, b) => b.runs - a.runs).map((v) => v.train)); // 先頭がその列車番号の代表（運転日が最多）
}

// 既存の並びを保ち、同じ番号の別時刻はその直後、新しい番号は末尾に置く
const before = new Set(timetable.trains.map((t) => `${t.type} ${t.number}`));
const added = [...entries.keys()].filter((k) => !before.has(k))
  .sort((a, b) => a.split(" ")[0].localeCompare(b.split(" ")[0]) || Number(a.split(" ")[1]) - Number(b.split(" ")[1]));
const removed = [...before].filter((k) => !entries.has(k));
const changed = [...before].filter((k) => entries.has(k) && !timetable.trains.some((t) => `${t.type} ${t.number}` === k
  && entries.get(k).some((e) => JSON.stringify([e.times, e.arrivals]) === JSON.stringify([t.times, t.arrivals]))));
timetable.trains = [...[...before].filter((k) => entries.has(k)), ...added].flatMap((k) => entries.get(k));

console.log(`Edition ${edition}: ${pages.length} pages, ${entries.size} train numbers, ${timetable.trains.length} timetables, ${dates[0]}..${dates.at(-1)}`);
console.log(`Added (${added.length}): ${added.join(", ") || "-"}`);
console.log(`Removed (${removed.length}): ${removed.join(", ") || "-"}`);
console.log(`Times changed (${changed.length}): ${changed.join(", ") || "-"}`);

if (WRITE) {
  const { trains, ...head } = timetable;
  delete head.operatingPeriod;
  const next = { ...head, operatingPeriod: { from: dates[0], to: dates.at(-1) }, trains };
  await writeFile(timetablePath, `window.SHINKANSEN_TIMETABLE = ${JSON.stringify(next, null, 2)};\n`);
  console.log("Wrote data/timetable.js. Review datasetId, updatedAt, snapshotMonth, notes and sources by hand.");
}
