/*
 * train-picker.js — 列車選択の画面部品（列車選択・Sparkling Dreams・夜景で共通）。
 *
 * 2026-09-19: Sparkling Dreams は全列車の1つのプルダウン、夜景は東京/新大阪発の時刻だけと、
 * ページごとに列車の選び方も計算も違っていた。方向 → 乗車駅 → 出発時刻 → 5本ずつの候補、
 * という列車選択ページの操作をこの部品1つにまとめ、候補は train-select.js から取る。
 *
 * 素のブラウザスクリプト。train-select.js・data（ROUTE）・data/timetable.js の後に読む。
 * 公開は window.MADO_TRAIN_PICKER。
 *
 *   const picker = MADO_TRAIN_PICKER.mount(element, {
 *     lang: "ja", route: ROUTE, timetable: SHINKANSEN_TIMETABLE,
 *     direction: "west", boardId: "Tokyo", time: "19:00",   // time 省略時は現在時刻
 *     onChange(state) {},            // 方向・乗車駅・時刻が変わった（選択中の列車は無効）
 *     onSearch(state) {},            // 「列車をさがす」
 *     onPage(state, startMin) {},    // 候補の前後ページ
 *     onSelect({ tr, dep }, state) {},  // 列車を選んだ（日付を変えて時刻が変わったときも呼ぶ）
 *     dateInput: element,            // 乗車日の input。無ければ rideDate() 、それも無ければ今日
 *     rideDate() { return "2026-12-26"; },
 *     messages: { ja: { trainNone: "…" } },   // ページ固有の言い回しだけ上書き
 *   });
 */
(function (root) {
  "use strict";

  var MSG = {
    ja: {
      labelDirection: "方向", dirWest: "西へ（大阪方面）", dirEast: "東へ（東京方面）",
      labelBoard: "乗車駅", labelDeparture: "出発時刻", btnNow: "これから乗る",
      btnFind: "この時間の列車をさがす", trainPrev: "前のページ", trainNext: "次のページ",
      trainNone: "この条件の列車が見つかりませんでした。時刻を変えてお試しください。",
      trainPickNote: "{0}に運転する列車です。乗る列車をえらんでください。", dep: "発",
      trainDateUnknown: "この日の運転日データはありません。走らない列車も含みます。",
    },
    en: {
      labelDirection: "Direction", dirWest: "Westbound (for Osaka)", dirEast: "Eastbound (for Tokyo)",
      labelBoard: "Boarding at", labelDeparture: "Departure", btnNow: "Boarding soon",
      btnFind: "Find my train", trainPrev: "Previous", trainNext: "Next",
      trainNone: "No trains found for this time. Try another time.",
      trainPickNote: "Trains scheduled for {0}. Pick your train.", dep: "dep",
      trainDateUnknown: "No operating-day data for this date. Some listed trains may not run.",
    },
  };
  var utilityLocale = root.MADO_UTILITY_LOCALE;
  if (utilityLocale && utilityLocale.tables && utilityLocale.tables.picker) MSG[utilityLocale.lang] = Object.assign({}, MSG.en, utilityLocale.tables.picker);
  function normalizeLang(value) { return MSG[value] ? value : "ja"; }
  function translated(value, lang) { return utilityLocale && lang === utilityLocale.lang ? utilityLocale.t(value) : value; }
  var TRAIN_NAMES = { Nozomi: { ja: "のぞみ", en: "Nozomi" }, Hikari: { ja: "ひかり", en: "Hikari" }, Kodama: { ja: "こだま", en: "Kodama" } };
  var PAGE_SIZE = 5;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function minToClock(min) {
    var m = ((Math.round(min) % 1440) + 1440) % 1440;
    return pad(Math.floor(m / 60)) + ":" + pad(m % 60);
  }
  function clockToMin(value) {
    var match = /^(\d{1,2}):(\d{2})$/.exec(String(value || ""));
    return match ? Number(match[1]) * 60 + Number(match[2]) : null;
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function mount(element, options) {
    var MTS = root.MADO_TRAIN_SELECT;
    if (!element || !MTS) return null;
    var opts = options || {};
    var route = opts.route;
    var timetable = opts.timetable;
    var lang = normalizeLang(opts.lang);
    var state = {
      direction: opts.direction === "east" ? "east" : "west",
      boardId: opts.boardId || (opts.direction === "east" ? "Shin-Osaka" : "Tokyo"),
    };
    var stationNames = {};
    (timetable && timetable.stations || []).forEach(function (s) { stationNames[s.id] = s; });
    route.refStations.forEach(function (s) { if (!stationNames[s.id]) stationNames[s.id] = s; });
    var shown = null; // 表示中の候補ページ { found, startMin }
    var activeKey = null;

    // ページ固有の言い回しだけ messages: { ja: {...}, en: {...} } で上書きできる
    function t(key) {
      var own = opts.messages && opts.messages[lang];
      return own && own[key] != null ? own[key] : MSG[lang][key];
    }
    function stationLabel(id) {
      var s = stationNames[id];
      if (!s) return id;
      var name = lang === "ja" ? (s.ja || s.en || id) : (s.en || s.ja || id);
      return utilityLocale && lang === utilityLocale.lang ? utilityLocale.stationName(name) : name;
    }
    function trainLabel(tr) {
      return translated((TRAIN_NAMES[tr.type] || { ja: tr.type, en: tr.type })[lang === "ja" ? "ja" : "en"], lang) + tr.number;
    }
    function trainKey(tr) { return tr.type + "-" + tr.number; }
    function rideDate() {
      return (opts.dateInput ? opts.dateInput.value : opts.rideDate && opts.rideDate()) || MTS.jstParts().date;
    }
    function candidates() { return MTS.trainCandidates(timetable, route, state.direction, state.boardId, rideDate()); }
    function pickNote() {
      var date = rideDate();
      if (!MTS.coversDate(timetable, date)) return t("trainDateUnknown");
      var label = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { month: "short", day: "numeric", weekday: "short", timeZone: "UTC" }).format(new Date(date));
      return t("trainPickNote").replace("{0}", label).replace("..", "."); // 独仏は曜日・月の略記がピリオドで終わる
    }
    function snapshot() { return { direction: state.direction, boardId: state.boardId, time: $time().value }; }
    function $(sel) { return element.querySelector(sel); }
    function $time() { return $("#departTime"); }
    function $results() { return $("#trainResults"); }

    element.innerHTML =
      '<div class="setup-row">' +
        '<span class="setup-label" data-picker-text="labelDirection"></span>' +
        '<div class="seg" role="group">' +
          '<button type="button" data-dir="west"><span data-picker-text="dirWest"></span></button>' +
          '<button type="button" data-dir="east"><span data-picker-text="dirEast"></span></button>' +
        "</div>" +
      "</div>" +
      '<div class="setup-row">' +
        '<label class="setup-label" for="boardStation" data-picker-text="labelBoard"></label>' +
        '<select id="boardStation" class="board-select"></select>' +
      "</div>" +
      '<div class="setup-row">' +
        '<label class="setup-label" for="departTime" data-picker-text="labelDeparture"></label>' +
        '<div class="depart-wrap">' +
          '<input type="time" id="departTime">' +
          '<button type="button" class="chip-btn" id="nowBtn" data-picker-text="btnNow"></button>' +
        "</div>" +
      "</div>" +
      '<button type="button" class="btn btn-primary btn-wide" id="findTrainsBtn" data-picker-text="btnFind"></button>' +
      '<div class="train-results" id="trainResults" hidden></div>';

    function renderLabels() {
      Array.prototype.forEach.call(element.querySelectorAll("[data-picker-text]"), function (el) {
        el.textContent = t(el.getAttribute("data-picker-text"));
      });
    }
    function renderDirection() {
      Array.prototype.forEach.call(element.querySelectorAll("[data-dir]"), function (b) {
        b.classList.toggle("active", b.getAttribute("data-dir") === state.direction);
      });
    }
    function renderBoard() {
      var stations = route.refStations;
      var list = state.direction === "west"
        ? (opts.includeTerminal ? stations : stations.slice(0, -1))
        : stations.slice(opts.includeTerminal ? 0 : 1).reverse();
      $("#boardStation").innerHTML = list.map(function (s) {
        return '<option value="' + esc(s.id) + '"' + (s.id === state.boardId ? " selected" : "") + ">" + esc(stationLabel(s.id)) + "</option>";
      }).join("");
    }

    function changed() {
      activeKey = null;
      $results().hidden = true;
      shown = null;
      if (opts.onChange) opts.onChange(snapshot());
    }

    function renderResults(startMin) {
      var all = candidates();
      var found = all.filter(function (x) { return x.dep >= startMin; }).slice(0, PAGE_SIZE);
      shown = { found: found, startMin: startMin };
      var first = found.length ? found[0].dep : startMin;
      var last = found.length ? found[found.length - 1].dep : startMin;
      var prev = all.filter(function (x) { return x.dep < first; }).slice(-PAGE_SIZE);
      var prevStart = prev.length ? prev[0].dep : null;
      var nextItem = all.filter(function (x) { return x.dep > last; })[0];
      var nextStart = nextItem ? nextItem.dep : null;
      var controls =
        '<div class="train-shift" role="group" aria-label="' + esc(t("labelDeparture")) + '">' +
          '<button type="button" data-page-start="' + (prevStart == null ? "" : prevStart) + '"' + (prevStart == null ? " disabled" : "") + ">‹ " + esc(t("trainPrev")) + "</button>" +
          "<span>" + (found.length ? esc(minToClock(first)) + " - " + esc(minToClock(last)) : esc(minToClock(startMin))) + "</span>" +
          '<button type="button" data-page-start="' + (nextStart == null ? "" : nextStart) + '"' + (nextStart == null ? " disabled" : "") + ">" + esc(t("trainNext")) + " ›</button>" +
        "</div>";
      var box = $results();
      box.hidden = false;
      box.innerHTML = found.length
        ? controls + '<p class="train-pick-note">' + esc(pickNote()) + "</p>" + found.map(function (x, i) {
            return '<button type="button" class="train-chip' + (trainKey(x.tr) === activeKey ? " active" : "") + '" data-train="' + i + '">' +
              "<strong>" + esc(trainLabel(x.tr)) + "</strong>" +
              "<span>" + esc(minToClock(x.dep)) + " " + esc(t("dep")) + " → " + esc(stationLabel(x.tr.destination)) + "</span>" +
            "</button>";
          }).join("")
        : controls + '<p class="train-none">' + esc(t("trainNone")) + "</p>";
      Array.prototype.forEach.call(box.querySelectorAll("[data-page-start]"), function (btn) {
        btn.addEventListener("click", function () {
          var min = Number(btn.getAttribute("data-page-start"));
          $time().value = minToClock(min);
          activeKey = null;
          if (opts.onChange) opts.onChange(snapshot());
          renderResults(min);
          if (opts.onPage) opts.onPage(snapshot(), min);
        });
      });
      Array.prototype.forEach.call(box.querySelectorAll("[data-train]"), function (btn) {
        btn.addEventListener("click", function () {
          var picked = found[Number(btn.getAttribute("data-train"))];
          markActive(picked.tr);
          if (opts.onSelect) opts.onSelect(picked, snapshot());
        });
      });
    }

    function markActive(tr) {
      activeKey = tr ? trainKey(tr) : null;
      if (!shown) return;
      Array.prototype.forEach.call($results().querySelectorAll("[data-train]"), function (btn) {
        var x = shown.found[Number(btn.getAttribute("data-train"))];
        btn.classList.toggle("active", !!x && trainKey(x.tr) === activeKey);
      });
    }

    /* 乗車日が変わった。候補を描き直し、選択中の列車はその日の時刻へ差し替える。
     * その日に走らない列車は選択を外す。 */
    function dateChanged() {
      var key = activeKey;
      var match = key && candidates().filter(function (x) { return trainKey(x.tr) === key; })[0];
      if (!match) activeKey = null;
      if (shown && !$results().hidden) renderResults(match ? match.dep : shown.startMin);
      if (match) {
        if (opts.onSelect) opts.onSelect(match, snapshot());
      } else if (opts.onChange) opts.onChange(snapshot());
    }

    function search() {
      var min = clockToMin($time().value);
      if (min == null) min = MTS.toMin(MTS.jstParts().time);
      renderResults(min);
    }

    // 利用者の操作
    Array.prototype.forEach.call(element.querySelectorAll("[data-dir]"), function (b) {
      b.addEventListener("click", function () {
        state.direction = b.getAttribute("data-dir");
        state.boardId = state.direction === "west" ? "Tokyo" : "Shin-Osaka";
        renderDirection();
        renderBoard();
        changed();
      });
    });
    $("#boardStation").addEventListener("change", function (e) {
      state.boardId = e.target.value;
      changed();
    });
    $time().addEventListener("input", function () { activeKey = null; if (opts.onChange) opts.onChange(snapshot()); });
    $time().addEventListener("change", function () { activeKey = null; if (opts.onChange) opts.onChange(snapshot()); });
    $("#nowBtn").addEventListener("click", function () {
      var now = MTS.jstParts();
      $time().value = now.time;
      if (opts.dateInput) opts.dateInput.value = now.date;
      activeKey = null;
      if (shown && !$results().hidden) renderResults(MTS.toMin(now.time));
      if (opts.onChange) opts.onChange(snapshot());
    });
    $("#findTrainsBtn").addEventListener("click", function () {
      if (opts.onSearch) opts.onSearch(snapshot());
      search();
    });

    if (opts.dateInput) opts.dateInput.addEventListener("change", dateChanged);

    var initial = MTS.jstParts();
    $time().value = opts.time || initial.time;
    if (opts.dateInput && !opts.dateInput.value) opts.dateInput.value = initial.date;
    renderLabels();
    renderDirection();
    renderBoard();

    return {
      get direction() { return state.direction; },
      get boardId() { return state.boardId; },
      get departMin() { return clockToMin($time().value); },
      /* 言語を切り替える（列車選択ページの言語ボタン）。表示中の候補も描き直す */
      setLang: function (next) {
        lang = normalizeLang(next);
        renderLabels();
        renderBoard();
        if (shown && !$results().hidden) renderResults(shown.startMin);
      },
      /* 方向と乗車駅を外から決め、その列車の候補を表示して選択状態にする（復元・リンク） */
      showTrain: function (direction, boardId, tr) {
        state.direction = direction === "east" ? "east" : "west";
        state.boardId = boardId;
        renderDirection();
        renderBoard();
        var match = candidates().filter(function (x) { return x.tr.type === tr.type && x.tr.number === tr.number; })[0];
        if (!match) { // その日に走らない列車は候補に出さず、近い時刻の候補だけ見せる
          activeKey = null;
          $time().value = tr.times[boardId];
          renderResults(MTS.toMin(tr.times[boardId]));
          return null;
        }
        $time().value = minToClock(match.dep);
        activeKey = trainKey(match.tr);
        renderResults(match.dep);
        return match;
      },
      /* 乗車日が外で変わったときに候補だけ描き直す（選択中の列車の扱いは呼び出し側が決める） */
      refresh: function () { if (shown && !$results().hidden) renderResults(shown.startMin); },
      /* 指定の方向・乗車駅で、列車が候補に存在するか（状態は変えない） */
      findCandidate: function (direction, boardId, type, number) {
        return MTS.trainCandidates(timetable, route, direction, boardId, rideDate()).filter(function (x) {
          return x.tr.type === type && x.tr.number === number;
        })[0] || null;
      },
      dateChanged: dateChanged,
      search: search,
      hideResults: function () { $results().hidden = true; shown = null; },
      markActive: markActive,
    };
  }

  root.MADO_TRAIN_PICKER = { mount: mount, minToClock: minToClock };
})(typeof window !== "undefined" ? window : this);
