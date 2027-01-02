/* Shared Web/Android edition and route contract. No browser-language redirects. */
(function (root) {
  'use strict';
  var editions = {
    ja: { label: '日本語', prompt: '言語を選択', og: 'ja_JP', map: 'ja' },
    en: { label: 'English', prompt: 'Choose language', og: 'en_US', map: 'en' },
    'zh-Hant': { label: '繁體中文', prompt: '選擇語言', og: 'zh_TW', map: 'zh-TW' },
    fr: { label: 'Français', prompt: 'Choisir la langue', og: 'fr_FR', map: 'fr' },
    de: { label: 'Deutsch', prompt: 'Sprache wählen', og: 'de_DE', map: 'de' },
    es: { label: 'Español', prompt: 'Elegir idioma', og: 'es_ES', map: 'es' },
    'zh-Hans': { label: '简体中文', prompt: '选择语言', og: 'zh_CN', map: 'zh-CN' },
    ko: { label: '한국어', prompt: '언어 선택', og: 'ko_KR', map: 'ko' },
    it: { label: 'Italiano', prompt: 'Scegli la lingua', og: 'it_IT', map: 'it' },
    th: { label: 'ไทย', prompt: 'เลือกภาษา', og: 'th_TH', map: 'th' },
    ar: { label: 'العربية', prompt: 'اختر اللغة', og: 'ar_AR', map: 'ar' }
  };
  var languages = ['ja', 'en', 'zh-Hant', 'fr', 'de', 'es', 'zh-Hans', 'ko', 'it', 'th'];
  var coreLanguages = languages.slice();
  var starter = [];
  var starterRoutes = [];
  languages = languages.concat(starter);
  var translated = coreLanguages.filter(function (lang) { return lang !== 'ja' && lang !== 'en'; });
  var jaOnly = ["sudoori/index.html","sudoori/stories/tanna.html","sudoori/stories/nishio.html","sudoori/stories/sekigahara.html","sudoori/stories/shimamoto.html","sudoori/stories/aisho.html","sudoori/stories/koura.html"];
  var utility = ['start.html', 'live/index.html', 'zukan.html', 'contact.html', 'mieru.html', 'index.html', 'journal.html', 'window-moments.html', 'reflections.html'];
  var castleIds = ['edo-castle-fujimi-yagura', 'odawara-castle', 'kakegawa', 'kiyosu', 'gifu-castle', 'hikone-castle', 'sawayama-castle', 'kannonji-castle', 'himeji-castle', 'okayama-castle', 'fukuyama-castle', 'odawara', 'nagoya-station-skyline', 'toji', 'hamanako'];
  var castles = ['castles.html'].concat(castleIds.map(function (id) { return 'spots/' + id + '.html'; }));
  var extra = ['sparkling-dreams.html'];
  var storyRoutes = ['stories/index.html','stories/godzilla.html','stories/shogun.html','stories/yurucamp.html','stories/dragonball.html','stories/shinkalion.html','stories/captain-tsubasa.html'];
  var routes = utility.concat(castles, extra, ['guide.html', 'omamori.html', 'donburi.html', 'ramen.html', 'factories.html', 'iga-ueno.html', 'konamono.html', 'anko.html', 'yokai.html', 'udon-soba.html', 'kanto-kansai.html', 'tonkatsu.html', 'oden.html', 'yakitori.html', 'tenugui-furoshiki.html', 'yakiniku.html', 'kintsugi.html'], storyRoutes);
  var enOnly = ['drinks.html', 'beer-on-shinkansen.html', 'everyday-japan.html', 'tokyo-kyoto-stations.html', 'jr-pass-fuji.html'];
  var episodes = {"spots/sekigahara-battlefield.html":translated.slice(),"spots/fuji.html":translated.slice(),"yakei.html":translated.slice(),"spots/fujitec-big-wing.html":translated.slice(),"spots/pocari-fukuroi.html":translated.slice(),"spots/fujikawa-bridge.html":translated.slice(),"spots/fuji-paper-mills.html":translated.slice(),"spots/ibuki.html":translated.slice(),"spots/ibuki-seat-a.html":translated.slice(),"spots/yamazaki-distillery.html":translated.slice(),"drinks.html":translated.slice(),"beer-on-shinkansen.html":translated.slice(),"foods.html":translated.slice(),"countryside.html":translated.slice(),"spots/gamagori-greenhouses.html":translated.slice()};
  ["everyday-japan.html","arenani.html","727-collection.html","spots/727-board.html","ferris-wheels.html","spots/hirakata-park-wheel.html","tokyo-kyoto-stations.html","spots/kirin-beer-factory.html","spots/sapporo-shizuoka-factory.html","spots/lotte-shiga.html","spots/nichiban-anjo.html","spots/shizuoka-tea-fields.html","spots/tokyo-tower.html","spots/ota-fuji.html","spots/solar-ark.html","spots/shimizu-port-chikyu.html","spots/torikai-train-depot.html","spots/maibara-test-trains.html","jr-pass-fuji.html","hanabi.html","spots/seta-karahashi.html","spots/musashi-kosugi-towers.html","spots/sagami-fuji.html","spots/left-fuji.html"].forEach(function (route) { episodes[route] = translated.slice(); });
  episodes['spots/maruko-bridge.html'] = translated.slice();
  episodes['spots/mikawa-oshima.html'] = translated.slice();
  episodes['kyoto-station-views.html'] = translated.slice();
  episodes['rivers.html'] = translated.slice();
  episodes['ukiyoe.html'] = translated.slice();
  episodes['jomon-yayoi.html'] = translated.slice();
  var pattern = languages.filter(function (lang) { return lang !== 'ja'; }).concat(['ar']).join('|');
  function normalize(value) {
    var code = String(value || '').trim().replace(/_/g, '-').toLowerCase();
    if (/^zh(?:-|$)/.test(code)) return /(?:^|-)hant(?:-|$)|^zh-(?:tw|hk|mo)(?:-|$)/.test(code) ? 'zh-Hant' : 'zh-Hans';
    return languages.concat(['ar']).find(function (lang) { return code === lang.toLowerCase() || code.indexOf(lang.toLowerCase() + '-') === 0; }) || 'en';
  }
  function stripEdition(route) { return String(route).replace(new RegExp('^(?:' + pattern + ')/', 'i'), ''); }
  function canonicalRoute(route) { return stripEdition(route).split(/[?#]/)[0].replace(/^live\/$/, 'live/index.html') || 'index.html'; }
  function supported(route) { var key = canonicalRoute(route); if (starterRoutes.indexOf(key) >= 0) return languages.concat(key === 'guide.html' ? ['ar'] : []); return jaOnly.indexOf(key) >= 0 ? ['ja'] : enOnly.indexOf(key) >= 0 ? ['en'].concat(translated) : key === 'guide.html' ? coreLanguages.concat(['ar']) : routes.indexOf(key) >= 0 ? coreLanguages.slice() : ['ja', 'en'].concat(episodes[key] || []); }
  function routeLanguage(path) {
    var match = String(path).match(new RegExp('/(' + pattern + ')(?:/|$)', 'i'));
    return match ? normalize(match[1]) : null;
  }
  function recognized(value) { return /^(?:ja|en|zh|fr|de|es|ko|ar|it|th)(?:-|_|$)/i.test(String(value || '')); }
  var api = { starter: starter, starterRoutes: starterRoutes, coreLanguages: coreLanguages, jaOnly: jaOnly, enOnly: enOnly, episodes: episodes, editions: editions, languages: languages, translated: translated, utility: utility, castleIds: castleIds, castles: castles, extra: extra, routes: routes, pattern: pattern, normalize: normalize, recognized: recognized, stripEdition: stripEdition, canonicalRoute: canonicalRoute, supported: supported, routeLanguage: routeLanguage };
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.MADO_LOCALES = api;
}(typeof window === 'object' ? window : null));
