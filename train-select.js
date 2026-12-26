/*
 * train-select.js — 列車選択アルゴリズムの共有モジュール（app.js と mieru.html 共通）。
 *
 * 2026-08-17: mieru.html に列車選択を入れた際、app.js が並行編集中で触れず、
 * 同じアルゴリズム（tokaidoStops/interpolateSpot/trainCandidates）を独立実装で
 * 二重に持ってしまった。時刻表の形式や補間仕様が変わったとき片方だけ直されて
 * 予報の通過時刻がズレるのを防ぐため、ここへ一本化する。
 *
 * 素のブラウザスクリプト（<script src>で読む。ESモジュールではない）。
 * const をトップレベルで宣言しても window には載らないため、公開は
 * 明示的に window.MADO_TRAIN_SELECT へ代入する。
 *
 * 挙動は app.js 側の実装をそのまま踏襲（tokaidoStops は ja/en ラベルつき。
 * mieru.html はこのラベルを使わないが、値を無視するだけなので出力互換）。
 */
(function (root) {
  "use strict";

  function toMin(hhmm) {
    var p = String(hhmm).split(":");
    return (+p[0]) * 60 + (+p[1]);
  }

  function jstParts(now = Date.now()) {
    var iso = new Date(Number(now) + 9 * 60 * 60 * 1000).toISOString();
    return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
  }

  /* 列車の東海道区間の停車駅（時刻順）。
   * clock は発時刻（終着は着時刻）。arr は途中停車駅の着時刻で、時刻表に無ければ clock と同じ。 */
  function tokaidoStops(route, train) {
    var arrivals = train.arrivals || {};
    return route.refStations
      .filter(function (s) { return train.times[s.id]; })
      .map(function (s) {
        var clock = toMin(train.times[s.id]);
        return { id: s.id, ja: s.ja, en: s.en, ref: s.min, clock: clock, arr: arrivals[s.id] ? toMin(arrivals[s.id]) : clock };
      })
      .sort(function (a, b) { return a.clock - b.clock; });
  }

  /* 実ダイヤ補間: スポットの基準分数を、前駅の発から次駅の着までで線形補間する。
   * 2026-09-19: 発時刻どうしで補間すると、こだま・ひかりの途中停車（1〜6分）が駅間の走行へ
   * 按分され、通過予測が最大5分遅れていた（実走7便で確認）。停車駅上のスポットは着時刻になる。 */
  function interpolateSpot(spotRef, stops, stationSide) {
    /* 停車駅と同じ基準分数のスポットは、駅の手前か先かで着と発を使い分ける。
     * stationSide: -1 = 東京側、+1 = 新大阪側、0/未指定 = 不明（着時刻）。
     * 下りは東京側を到着前に、上りは新大阪側を到着前に通る。 */
    var west = stops.length > 1 && stops[stops.length - 1].ref > stops[0].ref;
    for (var k = 0; k < stops.length; k++) {
      var s = stops[k];
      if (s.ref !== spotRef) continue;
      var arr = s.arr != null ? s.arr : s.clock;
      if (!stationSide) return arr;
      var beforeArrival = west ? stationSide < 0 : stationSide > 0;
      return beforeArrival ? arr : s.clock;
    }
    for (var i = 0; i < stops.length - 1; i++) {
      var a = stops[i], b = stops[i + 1];
      var lo = Math.min(a.ref, b.ref), hi = Math.max(a.ref, b.ref);
      if (spotRef >= lo && spotRef <= hi && a.ref !== b.ref) {
        var f = Math.abs(spotRef - a.ref) / Math.abs(b.ref - a.ref);
        var bArr = b.arr != null ? b.arr : b.clock;
        return Math.round(a.clock + f * (bArr - a.clock));
      }
    }
    return null;
  }

  /* 時刻 clock（分）に列車がいる位置（基準分数）。停車中は駅の基準分数にとどまる。
   * 走行区間は前駅の発から次駅の着までで線形。範囲外は null。
   * すれ違い計算（Sparkling Dreams）で、2列車の位置が時刻上で交わる点を探すのに使う。 */
  function positionAt(stops, clock) {
    if (!stops.length) return null;
    for (var i = 0; i < stops.length; i++) {
      var s = stops[i];
      var arr = s.arr != null ? s.arr : s.clock;
      if (clock >= arr && clock <= s.clock) return s.ref;
      if (i < stops.length - 1) {
        var b = stops[i + 1];
        var bArr = b.arr != null ? b.arr : b.clock;
        if (clock > s.clock && clock < bArr) return s.ref + (b.ref - s.ref) * (clock - s.clock) / (bArr - s.clock);
      }
    }
    return null;
  }

  /* 停車駅と同じ基準分数を持つスポットが、駅の東京側(-1)か新大阪側(+1)か。
   * 位置は viewpoint（車窓から見る地点）を優先し、無ければ map（対象物）を線路へ投影する。
   * 列車の停車位置は駅中心から100m前後ずれるため、150m以内は判定しない(0)。
   * 線路データ(track)が無いページ（mieru.html）では常に0。 */
  var STATION_SIDE_MIN_KM = 0.15;
  function spotStationSide(spot, route, track) {
    if (!spot || !track || typeof track.anchors !== "function") return 0;
    var station = null;
    route.refStations.forEach(function (s) { if (s.min === spot.minutesFromTokyo) station = s; });
    if (!station) return 0;
    var anchor = track.anchors().filter(function (a) { return a.id === station.id; })[0];
    var pos = spot.viewpoint || spot.map;
    if (!anchor || !pos || typeof pos.lat !== "number") return 0;
    var d = track.projectToTrack(pos.lat, pos.lng).km - anchor.km;
    if (Math.abs(d) < STATION_SIDE_MIN_KM) return 0;
    return d < 0 ? -1 : 1;
  }

  /* その日の運転日データがあるか。範囲は時刻表の operatingPeriod（公式カレンダーの掲載期間）。 */
  function coversDate(timetable, date) {
    var period = timetable && timetable.operatingPeriod;
    return !!period && !!date && date >= period.from && date <= period.to;
  }

  /* 列車がその日に運転するか。days は operatingPeriod.from を先頭ビットとする16進数で、
   * 毎日運転する列車には無い（作成は scripts/sync-jreast-timetable.mjs）。
   * 運転日データの範囲外は判断できないので true。 */
  function runsOn(timetable, train, date) {
    if (!train.days || !coversDate(timetable, date)) return true;
    var day = Math.round((Date.parse(date) - Date.parse(timetable.operatingPeriod.from)) / 86400000);
    return ((parseInt(train.days.charAt(day >> 2), 16) >> (3 - (day % 4))) & 1) === 1;
  }

  /* 同じ列車番号でも日によって時刻や行き先が違う。その日に走る方の列車を返す。
   * その日は運転しなければ null。日付が範囲外なら代表（運転日が最も多い時刻）を返す。 */
  function trainOn(timetable, type, number, date) {
    return (timetable && timetable.trains || []).find(function (tr) {
      return tr.type === type && tr.number === number && runsOn(timetable, tr, date);
    }) || null;
  }

  /* 列車検索: 乗車日・方向・乗車駅に合う列車を出発時刻順に並べる。
   * 日付が無い・運転日データの範囲外のときは、列車番号ごとの代表を並べる。 */
  function trainCandidates(timetable, route, direction, boardId, date) {
    if (!timetable) return [];
    var seen = {};
    return timetable.trains
      .filter(function (tr) {
        if (tr.direction !== direction || !tr.times[boardId] || !runsOn(timetable, tr, date)) return false;
        // 乗車駅より先に東海道区間の停車駅があること
        var stops = tokaidoStops(route, tr);
        var idx = stops.findIndex(function (s) { return s.id === boardId; });
        return idx >= 0 && idx < stops.length - 1;
      })
      // 同じ列車番号は1本だけ（日付が決まれば元から1本、決まらなければ先頭の代表）
      .filter(function (tr) {
        var key = tr.type + "-" + tr.number;
        if (seen[key]) return false;
        return (seen[key] = true);
      })
      .map(function (tr) { return { tr: tr, dep: toMin(tr.times[boardId]) }; })
      .sort(function (a, b) { return a.dep - b.dep; });
  }

  root.MADO_TRAIN_SELECT = {
    toMin: toMin,
    jstParts: jstParts,
    tokaidoStops: tokaidoStops,
    interpolateSpot: interpolateSpot,
    spotStationSide: spotStationSide,
    positionAt: positionAt,
    coversDate: coversDate,
    runsOn: runsOn,
    trainOn: trainOn,
    trainCandidates: trainCandidates,
  };
})(typeof window !== "undefined" ? window : this);
