/* =========================================================
 * 新幹線の窓 — 旅の瞬間を見逃さない / Shinkansen Window
 * data.js — 車窓スポットデータ（バイリンガル）
 *
 * minutesFromTokyo: のぞみ基準の東京発からの目安分数（東京→新大阪 約147分）
 * side: "E" = 山側（北側・E席） / "A" = 海側（南側・A席）
 *       東海道新幹線はどちら向きでもE席が山側になる
 * category: 車窓ガイド分類。classic/notable は主要ガイド、curious は高難度・一瞬・ニッチ枠（すべてガイドのみ）
 * confidence: "verified"（実見・写真あり） / "source-backed"（出典あり） / "needs-check"（裏取り中）
 * ========================================================= */

const ROUTE = {
  totalMinutes: 147, // のぞみ 東京→新大阪 目安
  // 全駅の「東京からの通過目安分数」(のぞみ速度基準・距離按分)。
  // 実ダイヤ接続時はこの値を使い、選択列車の停車駅時刻のあいだを線形補間する。
  refStations: [
    { id: "Tokyo", ja: "東京", en: "Tokyo", min: 0, major: true },
    { id: "Shinagawa", ja: "品川", en: "Shinagawa", min: 7, major: true },
    { id: "Shin-Yokohama", ja: "新横浜", en: "Shin-Yokohama", min: 18, major: true },
    { id: "Odawara", ja: "小田原", en: "Odawara", min: 31 },
    { id: "Atami", ja: "熱海", en: "Atami", min: 36 },
    { id: "Mishima", ja: "三島", en: "Mishima", min: 40 },
    { id: "Shin-Fuji", ja: "新富士", en: "Shin-Fuji", min: 45 },
    { id: "Shizuoka", ja: "静岡", en: "Shizuoka", min: 53 },
    { id: "Kakegawa", ja: "掛川", en: "Kakegawa", min: 64 },
    { id: "Hamamatsu", ja: "浜松", en: "Hamamatsu", min: 70 },
    { id: "Toyohashi", ja: "豊橋", en: "Toyohashi", min: 79 },
    { id: "Mikawa-Anjo", ja: "三河安城", en: "Mikawa-Anjo", min: 88 },
    { id: "Nagoya", ja: "名古屋", en: "Nagoya", min: 95, major: true },
    { id: "Gifu-Hashima", ja: "岐阜羽島", en: "Gifu-Hashima", min: 102 },
    { id: "Maibara", ja: "米原", en: "Maibara", min: 112 },
    { id: "Kyoto", ja: "京都", en: "Kyoto", min: 130, major: true },
    { id: "Shin-Osaka", ja: "新大阪", en: "Shin-Osaka", min: 147, major: true },
  ],
  get stations() { return this.refStations.filter((s) => s.major); },
};

const REFERENCES = {
  chudenFrequencyDivide: {
    label: { ja: "中部電力：地域と周波数", en: "Chubu Electric Power: regions and frequencies (Japanese)" },
    url: "https://www.chuden.co.jp/energy/ene_about/electric/chishiki/mame_area/",
  },
  chudenMixedFrequencies: {
    label: { ja: "中部電力ミライズ：お届けする電気の周波数", en: "Chubu Electric Power Miraiz: mixed-frequency districts (Japanese)" },
    url: "https://miraiz.chuden.co.jp/home/electric/contract/structure/frequency/",
  },
  kepcoFrequencyHistory: {
    label: { ja: "関西電力：東日本と西日本で電気の周波数が違うのはなぜ？", en: "Kansai Electric Power: why eastern and western Japan use different frequencies (Japanese)" },
    url: "https://www.kepco.co.jp/brand/for_kids/teach/2016_03/detail1.html",
  },
  jrCentralFrequencyConversion: {
    label: { ja: "JR東海：東海道新幹線の周波数変換（PDF・1ページ）", en: "JR Central: Tokaido Shinkansen frequency conversion (Japanese PDF, p. 1)" },
    url: "https://jr-central.co.jp/news/release/_pdf/000042735.pdf#page=1",
  },
  jntoElectricity: {
    label: { ja: "日本政府観光局：日本のプラグと電気（英語）", en: "Japan National Tourism Organization: plugs and electricity" },
    url: "https://www.japan.travel/en/plan/plug-and-electricity/",
  },
  jntoTravelPlanning: {
    label: { ja: "日本政府観光局：旅行の基本情報・プラグ形状（英語）", en: "Japan National Tourism Organization: travel basics and plug shape" },
    url: "https://www.japan.travel/en/plan/",
  },
  appleAdapterInput: {
    label: { ja: "Apple：USB電源アダプタの入力仕様の例（英語）", en: "Apple: an example of USB power adapter input specifications" },
    url: "https://support.apple.com/en-gb/120548",
  },
  brennenstuhlTravelAdapter: {
    label: { ja: "Brennenstuhl：変換プラグの種類と注意（公式カタログ125ページ・英語）", en: "Brennenstuhl: plug adapter types and limitations (catalogue, p. 125)" },
    url: "https://epaper.brennenstuhl.com/Stromverteilung_2024-2025/125/",
  },
  fujiCityPaperTown: {
    label: { ja: "富士市: 「紙のまち」富士市", en: "Fuji City: 'the paper town' (Japanese only)" },
    url: "https://www.city.fuji.shizuoka.jp/1035050000/miryoku/p007635.html",
  },
  fujiCityPaperHistory: {
    label: { ja: "富士市: 製紙業の歴史", en: "Fuji City: the history of its paper industry (Japanese only)" },
    url: "https://www.city.fuji.shizuoka.jp/sangyo/c0304/fmervo00000084q7.html",
  },
  fujikawaSuikankyoDoboku: {
    label: { ja: "土木ウォッチング: 富士川水管橋", en: "Doboku Watching: the Fujikawa water pipe bridge (Japanese only)" },
    url: "https://www.doboku-watching.com/index.php?kijiId=543",
  },
  fujikawaBridgeSuruga: {
    label: { ja: "駿河湾★百景: 東海道新幹線 富士川橋梁", en: "Surugawan Hyakkei: the Tokaido Shinkansen Fujikawa Bridge (Japanese only)" },
    url: "https://www.surugawan.net/guide/556.html",
  },
  nipponPaperFuji: {
    label: { ja: "日本製紙グループ: 富士工場", en: "Nippon Paper Group: the Fuji Mill" },
    url: "https://www.nipponpapergroup.com/about/sales/fuji/",
  },
  nipponPaperFujiMerger: {
    label: { ja: "日本製紙: 吉永工場と富士工場の統合（2015年）", en: "Nippon Paper: the 2015 merger of the Yoshinaga and Fuji mills" },
    url: "https://www.nipponpapergroup.com/news/year/2015/news150303003031.html",
  },
  hirakataParkKeihan: {
    label: { ja: "京阪グループ: ひらかたパーク", en: "Keihan Group: Hirakata Park (Japanese only)" },
    url: "https://www.keihan.co.jp/visiting/spot/detail/117.html",
  },
  hirakataRedFalcon: {
    label: { ja: "ひらかたパーク: レッドファルコン", en: "Hirakata Park: the Red Falcon coaster (Japanese only)" },
    url: "https://www.hirakatapark.co.jp/attractions/red-falcon/",
  },
  hirakataKikuNingyo: {
    label: { ja: "ひらかた大菊人形（Wikipedia）", en: "Hirakata Chrysanthemum Doll Exhibition (Japanese Wikipedia)" },
    url: "https://ja.wikipedia.org/wiki/%E3%81%B2%E3%82%89%E3%81%8B%E3%81%9F%E5%A4%A7%E8%8F%8A%E4%BA%BA%E5%BD%A2",
  },
  hirakataSkywalker: {
    label: { ja: "ひらかたパーク: スカイウォーカー", en: "Hirakata Park: the Skywalker Ferris wheel (Japanese only)" },
    url: "https://www.hirakatapark.co.jp/attractions/skywalker/",
  },
  toyokeizaiWindow: {
    label: { ja: "東洋経済オンライン: 新幹線の車窓はこんなに面白い", en: "Toyo Keizai Online: Tokaido Shinkansen window views" },
    url: "https://toyokeizai.net/list/column/694384d86b208d3b9c000052",
  },
  toyokeizaiMikawa: {
    label: { ja: "東洋経済オンライン: 三河湾の車窓", en: "Toyo Keizai Online: Mikawa Bay window view" },
    url: "https://toyokeizai.net/articles/-/128329",
  },
  hinataokaTokyuHistory: {
    label: { ja: "東急100年史: 湘南日向岡ニュータウンの開発", en: "Tokyu corporate history: Shonan Hinataoka New Town (Japanese)" },
    url: "https://www.tokyu.co.jp/history/chapter05_6_2/",
  },
  hiratsukaDistrictMap: {
    label: { ja: "平塚市: 地区別地図（最終ページ）", en: "Hiratsuka City district map (last page, Japanese PDF)" },
    url: "https://www.city.hiratsuka.kanagawa.jp/common/200038966.pdf",
  },
  hinataokaDistrictPlan: {
    label: { ja: "平塚市: 日向岡地区地区計画", en: "Hiratsuka City: Hinataoka District Plan (Japanese PDF)" },
    url: "https://www.city.hiratsuka.kanagawa.jp/common/200167385.pdf",
  },
  hinataokaRakumachi: {
    label: { ja: "楽待: 日向岡の住宅地", en: "Rakumachi: Hinataoka hillside homes (Japanese only)" },
    url: "https://www.rakumachi.jp/news/column/339459",
  },
  tokyoTowerBlog: {
    label: { ja: "新幹線の車窓から: 東京タワー車窓記事", en: "Shinkansen window blog: Tokyo Tower window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/507672955.html",
  },
  tokyoTowerOfficial: {
    label: { ja: "東京タワー 公式", en: "Tokyo Tower official site" },
    url: {
      ja: "https://www.tokyotower.co.jp/",
      en: "https://www.tokyotower.co.jp/en/",
    },
  },
  tokyoTowerLightup: {
    label: { ja: "東京タワー: ライトアップ情報", en: "Tokyo Tower: Illumination information" },
    url: {
      ja: "https://www.tokyotower.co.jp/lightup/",
      en: "https://www.tokyotower.co.jp/en/lightup/",
    },
  },
  atami: {
    label: { ja: "熱海市観光協会: 熱海のおすすめ観光スポット", en: "Atami Tourism: Highlights of Atami (Japanese only)" },
    url: "https://www.ataminews.gr.jp/features/42",
  },
  atamiHatsushima: {
    label: { ja: "熱海市観光協会: 初島", en: "Atami Tourism: Hatsushima Island (Japanese only)" },
    url: "https://www.ataminews.gr.jp/spot/779",
  },
  atamiCastle: {
    label: { ja: "熱海市観光協会: 熱海城", en: "Atami Tourism: Atami Castle (Japanese only)" },
    url: "https://www.ataminews.gr.jp/spot/12",
  },
  atamiCityEnvironment: {
    label: { ja: "熱海市: 熱海市の地形と環境", en: "Atami City: Geography and environment of Atami (Japanese only)" },
    url: {
      ja: "https://www.city.atami.lg.jp/_res/projects/default_project/_page_/001/007/555/202310_atami_kankyo.pdf",
      en: "https://www.city.atami.lg.jp/_res/projects/default_project/_page_/001/007/555/202310_atami_kankyo.pdf",
    },
  },
  hatsushimaBlog: {
    label: { ja: "新幹線の車窓から: 初島車窓記事", en: "Shinkansen window blog: Hatsushima window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/516720935.html",
  },
  atamiCastleBlog: {
    label: { ja: "新幹線の車窓から: 熱海城車窓記事", en: "Shinkansen window blog: Atami Castle window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/516721203.html",
  },
  weatherFuji: {
    label: { ja: "ウェザーニュース: 新幹線の富士山スポット", en: "Weathernews: Mt. Fuji from the Shinkansen" },
    url: {
      ja: "https://weathernews.jp/news/202604/240201/",
      en: "https://global.jr-central.co.jp/en/onlinebooking/featured-theme/mtfuji/",
    },
  },
  leftFujiTrafficNews: {
    label: { ja: "乗りものニュース: 左富士", en: "Traffic News: Left-side Fuji (Japanese only)" },
    url: "https://trafficnews.jp/post/62565",
  },
  odawaraCastle: {
    label: { ja: "小田原城公式", en: "Odawara Castle official site" },
    url: "https://odawaracastle.com/",
  },
  odawaraCastleBlog: {
    label: { ja: "新幹線の車窓から: 小田原城車窓記事", en: "Shinkansen window blog: Odawara Castle window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/516754194.html",
  },
  gyoranKannon: {
    label: { ja: "小田原市郷土文化館: 早川東善院の魚籃観音", en: "Odawara City: Gyoran Kannon at Tozen-in (Japanese only)" },
    url: "https://www.city.odawara.kanagawa.jp/public-i/facilities/kyodo/stoneworks/searchforstoneworks20191203.html",
  },
  gyoranKannonTourism: {
    label: { ja: "小田原市観光協会: 魚籃大観音（東善院）", en: "Odawara Tourism: Gyoran Dai-Kannon at Tozen-in (Japanese only)" },
    url: "https://www.odawara-kankou.com/spot/spot_area/gyokou.html",
  },
  fujiKako: {
    label: { ja: "富士化工 公式", en: "Fujikako official site" },
    url: "https://www.fujikako.co.jp/",
  },
  fujiKakoOutline: {
    label: { ja: "富士化工: 会社概要", en: "Fujikako: Corporate profile" },
    url: "https://www.fujikako.co.jp/company/outline/",
  },
  fujiKakoRecruit: {
    label: { ja: "富士化工: 職場環境", en: "Fujikako: Work environment" },
    url: "https://www.fujikako.co.jp/recruit/environment/",
  },
  fujiKakoAccess: {
    label: { ja: "富士化工: アクセス", en: "Fujikako: Access" },
    url: "https://www.fujikako.co.jp/company/access/",
  },
  fujitecBigWing: {
    label: { ja: "フジテック: ビッグウィング", en: "FUJITEC: Big Wing" },
    url: "https://www.fujitec.co.jp/corporate/domestic_bases/big_wing",
  },
  fujitecAnnouncement: {
    label: { ja: "フジテック: ビッグウィング発表", en: "FUJITEC: Big Wing announcement" },
    url: "https://www.fujitec.co.jp/announcement/192",
  },
  fujitecHistory: {
    label: { ja: "フジテック: 沿革", en: "FUJITEC: History" },
    url: "https://www.fujitec.co.jp/corporate/history",
  },
  shimizuPort: {
    label: { ja: "清水港: 地球深部探査船「ちきゅう」", en: "Port of Shimizu: Deep-sea drilling vessel CHIKYU" },
    url: "https://www.portofshimizu.com/overview/%E5%9C%B0%E7%90%83%E6%B7%B1%E9%83%A8%E6%8E%A2%E6%9F%BB%E8%88%B9-%E3%81%A1%E3%81%8D%E3%82%85%E3%81%86/",
  },
  chikyuOfficial: {
    label: { ja: "JAMSTEC: 地球深部探査船「ちきゅう」", en: "JAMSTEC: Deep-sea scientific drilling vessel CHIKYU" },
    url: "https://www.jamstec.go.jp/chikyu/j/",
  },
  shizuokaTeaTourism: {
    label: { ja: "お茶のまち静岡市: 観光", en: "Ochanomachi Shizuoka City: Tourism" },
    url: "https://www.ochanomachi-shizuokashi.jp/tourism/",
  },
  kakegawaCastle: {
    label: { ja: "掛川市: 掛川城", en: "Kakegawa City: Kakegawa Castle (Japanese only)" },
    url: "https://www.city.kakegawa.shizuoka.jp/kanko/spot-list/kakegawajyo.html",
  },
  kakegawaCastleTravel: {
    label: { ja: "全国転勤OLの休日：掛川城と城下町の旅", en: "Zenkoku Tenkin OL no Kyujitsu: Kakegawa Castle and its castle town (Japanese only)" },
    url: "https://note.com/mtryna/n/nbae8afed6626",
  },
  kakegawaCityOfficial: {
    label: { ja: "掛川市公式サイト", en: "Kakegawa City official website (Japanese only)" },
    url: "https://www.city.kakegawa.shizuoka.jp/",
  },
  jiaOfficial: {
    label: { ja: "公益社団法人日本建築家協会（JIA）", en: "Japan Institute of Architects (JIA, Japanese only)" },
    url: "https://www.jia.or.jp/",
  },
  nikkenSekkeiOfficial: {
    label: { ja: "日建設計", en: "Nikken Sekkei official website" },
    url: "https://www.nikken.co.jp/",
  },
  genkiSignBlog: {
    label: { ja: "新幹線の車窓から: しっぺいの応援看板車窓記事", en: "Shinkansen window blog: Shippei cheer-up signs window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/516019488.html",
  },
  shippeiOfficial: {
    label: { ja: "しっぺい公式サイト", en: "Shippei official site (Japanese only)" },
    url: "https://shippei.jp/",
  },
  genkiSignStreetView: {
    label: { ja: "Google ストリートビュー: しっぺいの応援看板付近", en: "Google Street View: Shippei cheer-up signs area" },
    url: "https://www.google.com/maps/@34.7298265,137.8986674,3a,46.4y,18.58h,82.48t/data=!3m7!1e1!3m5!1sWkV2_8Z6dI0WHi46Bem_YA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D7.519999999999996%26panoid%3DWkV2_8Z6dI0WHi46Bem_YA%26yaw%3D18.58!7i16384!8i8192?entry=ttu",
  },
  hamanakoTourism: {
    label: { ja: "浜名湖観光圏", en: "Lake Hamana tourism" },
    url: {
      ja: "https://www.hamanako-tourism.com/",
      en: "https://hamanako-tourism.com/en/",
    },
  },
  hamanakoEnvironment: {
    label: { ja: "浜名湖観光圏: 海苔・牡蠣養殖と浜名湖の環境", en: "Lake Hamana tourism: Nori, oyster farming and the lake environment" },
    url: "https://hamanako-tourism.com/environment/",
  },
  hamanakoBentenjima: {
    label: { ja: "浜松市: 弁天島海浜公園", en: "Hamamatsu City: Bentenjima Seaside Park (Japanese only)" },
    url: "https://www.city.hamamatsu.shizuoka.jp/kanko/bentenjima-kaihinkouen/saiseibi.html",
  },
  hamanakoNori: {
    label: { ja: "浜松市: 浜名湖のりの歴史と養殖", en: "Hamamatsu City: Lake Hamana nori farming (Japanese only)" },
    url: "https://www.city.hamamatsu.shizuoka.jp/foodpark/hamamatsu-foods/nori.html",
  },
  hamanakoBoatRace: {
    label: { ja: "ボートレース浜名湖 公式", en: "Boat Race Hamanako official site" },
    url: {
      ja: "https://www.boatrace-hamanako.jp/modules/access/?page=index_access",
      en: "https://www.boatrace-hamanako.jp/modules/access/?lang=en&page=index_lang_traffic",
    },
  },
  sunMarineBridge: {
    label: { ja: "鹿島建設: サンマリンブリッジ", en: "Kajima: Sun Marine Bridge (Japanese only)" },
    url: "https://www.kajima.co.jp/tech/c_projects/ex/1996snmrnb/index.html",
  },
  hamanakoToriiBlog: {
    label: { ja: "新幹線の車窓から: 浜名湖と弁天島鳥居の車窓記事", en: "Shinkansen window blog: Lake Hamana and Bentenjima torii article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/517074141.html",
  },
  toyohashiTateiwa: {
    label: { ja: "デイリーポータルZ: 東海道本線の車窓から見える岩めぐり", en: "Daily Portal Z: Rocks visible from the Tokaido Line (Japanese only)" },
    url: "https://dailyportalz.jp/kiji/rocks-visible-from-Tokaido-Line",
  },
  toyohashiTateiwaMegalith: {
    label: { ja: "石神・磐座・奇岩研究: 立岩（愛知県豊橋市）", en: "Megalith research blog: Tateiwa in Toyohashi (Japanese only)" },
    url: "https://www.megalithmury.com/2025/10/toyohashi-tateiwa.html",
  },
  toyohashiTateiwaWizz: {
    label: { ja: "青雲のこころざし: 誰もが気になる立岩", en: "Seiun blog: The Tateiwa rock everyone notices (Japanese only)" },
    url: "https://wizzseiun.com/2020/03/15/big-stone/",
  },
  toyohashiTateiwaSazanami: {
    label: { ja: "神秘と感動の絶景を探し歩いて: 豊橋市の立岩", en: "Sazanami blog: Toyohashi Tateiwa (Japanese only)" },
    url: "https://sazanami217.blog.fc2.com/blog-entry-1896.html",
  },
  toyohashiTateiwaCity: {
    label: { ja: "豊橋市: 立岩の利用について", en: "Toyohashi City: Visiting and climbing Tateiwa (Japanese only)" },
    url: "https://www.city.toyohashi.lg.jp/53830.htm",
  },
  kirinBlog: {
    label: { ja: "新幹線の車窓から: キリンビール工場車窓記事", en: "Shinkansen window blog: Kirin Beer Factory window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/518214924.html",
  },
  nichibanBlog: {
    label: { ja: "新幹線の車窓から: セロテープの壁看板車窓記事", en: "Shinkansen window blog: CELLOTAPE Wall Sign window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/510591087.html",
  },
  nichibanPrtimes: {
    label: { ja: "ニチバン公式発表: セロテープ壁面広告リニューアル", en: "Nichiban release: CELLOTAPE wall sign renewal (Japanese only)" },
    url: "https://prtimes.jp/main/html/rd/p/000000069.000011142.html",
  },
  marukoBridgeBlog: {
    label: { ja: "新幹線の車窓から: 丸子橋車窓記事", en: "Shinkansen window blog: Maruko Bridge window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/515810649.html",
  },
  sevenTwoSevenNote: {
    label: { ja: "note: 727看板と新幹線の車窓", en: "note: 727 signs from the Shinkansen (Japanese only)" },
    url: "https://note.com/wotuntun/n/n3d2eceae1689",
  },
  sevenTwoSevenOfficial: {
    label: { ja: "727 セブンツーセブン化粧品", en: "727 Cosmetics official site" },
    url: "https://www.727.co.jp/concept/",
  },
  sevenTwoSevenHistory: {
    label: { ja: "727 セブンツーセブン化粧品: 沿革", en: "727 Cosmetics: Company history (Japanese only)" },
    url: "https://www.727.co.jp/company/history/",
  },
  kinutaDentist248Post: {
    label: { ja: "きぬた歯科: 248看板についての投稿", en: "Kinuta Dental: post about the 248 sign (Japanese only)" },
    url: "https://x.com/kinutashika/status/2032351774292717729",
  },
  kinutaDentist248Meaning: {
    label: { ja: "きぬた歯科: 248は「ニシハチ」", en: "Kinuta Dental: 248 means Nishi-Hachi (Japanese only)" },
    url: "https://x.com/kinutashika/status/2032372303636677124",
  },
  nagoyaCentralTowers: {
    label: { ja: "JRセントラルタワーズ 公式", en: "JR Central Towers official site" },
    url: "https://www.towers.jp/",
  },
  nagoyaSpiralTowers: {
    label: { ja: "名古屋モード学園: スパイラルタワーズ", en: "Nagoya Mode Gakuen: Spiral Towers" },
    url: "https://www.mode.ac.jp/nagoya/facilities",
  },
  nagoyaMidlandSquare: {
    label: { ja: "ミッドランドスクエア 公式", en: "Midland Square official site" },
    url: "https://www.midland-square.com/concept/",
  },
  kinshozanWiki: {
    label: { ja: "Wikipedia: 金生山", en: "Wikipedia: Mt. Kinsho (Japanese only)" },
    url: "https://ja.wikipedia.org/wiki/%E9%87%91%E7%94%9F%E5%B1%B1",
  },
  kiyosuCastle: {
    label: { ja: "清洲城", en: "Kiyosu Castle" },
    url: "http://kiyosujyo.com/",
  },
  gifuCastleBlog: {
    label: { ja: "新幹線の車窓から: 岐阜城車窓記事", en: "Shinkansen window blog: Gifu Castle window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/518296647.html",
  },
  zusshiCastleBlog: {
    label: { ja: "ずっしー。氏: 新幹線からお城を撮影", en: "Zusshi: Castles from the Shinkansen (Japanese only)" },
    url: "https://ameblo.jp/ginga03142008/entry-12251601639.html",
  },
  solarArkBlog: {
    label: { ja: "新幹線の車窓から: ソーラーアーク車窓記事", en: "Shinkansen window blog: Solar Ark from the Shinkansen" },
    url: "https://cotetu.seesaa.net/article/519526266.html",
  },
  solarArkDemolitionNews: {
    label: { ja: "共同通信: ソーラーアーク解体へ", en: "Kyodo News: Solar Ark demolition announced (Japanese only)" },
    url: "https://news.yahoo.co.jp/articles/43adce1fe2523e8a6ea1eb740a61833a832d51fb",
  },
  ibuki: {
    label: { ja: "Wikipedia: 伊吹山", en: "Japan Travel: Mt. Ibuki" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E4%BC%8A%E5%90%B9%E5%B1%B1",
      en: "https://www.japan.travel/en/sports/hiking/courses/mt-ibuki/",
    },
  },
  kojodanWindowCastles: {
    label: { ja: "攻城団: 新幹線から見える城", en: "Kojodan: Castles visible from the Shinkansen" },
    url: "https://blog.kojodan.jp/entry/2019/03/10/130620",
  },
  nanguTaisha: {
    label: { ja: "南宮大社 公式", en: "Nangu Taisha official site" },
    url: "https://www.nangu-san.com/",
  },
  hikoneCastle: {
    label: { ja: "国宝 彦根城公式", en: "Hikone Castle official site" },
    url: "https://hikonecastle.com/",
  },
  sawayama: {
    label: { ja: "彦根観光ガイド: 佐和山城跡", en: "Hikone tourism: Sawayama Castle Ruins" },
    url: "https://www.hikoneshi.com/sightseeing/article/sawayama",
  },
  sawayamaBlog: {
    label: { ja: "新幹線の車窓から: 佐和山城跡と彦根城の車窓記事", en: "Shinkansen window blog: Sawayama and Hikone window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/517840979.html",
  },
  kannonjiCastle: {
    label: { ja: "Wikipedia: 観音寺城", en: "Wikipedia: Kannonji Castle" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E8%A6%B3%E9%9F%B3%E5%AF%BA%E5%9F%8E",
      en: "https://en.wikipedia.org/wiki/Kannonji_Castle",
    },
  },
  omiFujiPark: {
    label: { ja: "Wikipedia: 三上山", en: "Wikipedia: Mount Mikami" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E4%B8%89%E4%B8%8A%E5%B1%B1",
      en: "https://en.wikipedia.org/wiki/Mount_Mikami",
    },
  },
  setaKarahashi: {
    label: { ja: "新幹線の車窓から: 瀬田の唐橋車窓記事", en: "Shinkansen window blog: Seta no Karahashi window article (Japanese only)" },
    url: "https://cotetu.seesaa.net/article/517709224.html",
  },
  toji: {
    label: { ja: "THE THOUSAND KYOTO: 東寺", en: "THE THOUSAND KYOTO: To-ji Temple" },
    url: "https://www.keihanhotels-resorts.co.jp/the-thousand-kyoto/sight/kyoto-kawaramachi/touji.html",
  },
  tojiOfficial: {
    label: { ja: "教王護国寺（東寺）公式", en: "To-ji Temple official site" },
    url: {
      ja: "https://toji.or.jp/",
      en: "https://toji.or.jp/en/",
    },
  },
  tojiPagodaBunka: {
    label: { ja: "文化庁 国指定文化財等データベース: 東寺五重塔", en: "Agency for Cultural Affairs: To-ji Five-Story Pagoda (National Treasure)" },
    url: "https://kunishitei.bunka.go.jp/heritage/detail/102/00001515",
  },
  musashiKosugiKawasaki: {
    label: { ja: "川崎市: 小杉駅周辺のまちづくり", en: "Kawasaki City: Redevelopment around Kosugi Station (Japanese only)" },
    url: "https://www.city.kawasaki.jp/580/page/0000010902.html",
  },
  musashiKosugiTowers: {
    label: { ja: "Wikipedia: 武蔵小杉駅周辺の再開発と超高層マンション", en: "Wikipedia: Musashi-Kosugi Station redevelopment and high-rises" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E6%AD%A6%E8%94%B5%E5%B0%8F%E6%9D%89%E9%A7%85#%E5%86%8D%E9%96%8B%E7%99%BA",
      en: "https://en.wikipedia.org/wiki/Musashi-Kosugi_Station",
    },
  },
  mikawaOshimaGamagori: {
    label: { ja: "蒲郡市観光協会: 三河大島", en: "Gamagori Tourism: Mikawa Oshima (Japanese only)" },
    url: "https://www.gamagori.jp/see/detail?id=00000181",
  },
  mikawaOshimaWiki: {
    label: { ja: "Wikipedia: 大島（三河大島）", en: "Wikipedia: Mikawa Oshima Island (Japanese only)" },
    url: "https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%B3%B6_(%E8%92%B2%E9%83%A1%E5%B8%82)",
  },
  odawaraCastleOfficialEn: {
    label: { ja: "小田原市: 小田原城跡（史跡）", en: "Odawara City: Odawara Castle Site (Historic Site)" },
    url: "https://www.city.odawara.kanagawa.jp/kanko/rekishi/p03700.html",
  },
  kiyosuHistory: {
    label: { ja: "清須市: 清洲城と清須会議", en: "Kiyosu City: Kiyosu Castle and the Kiyosu Conference (Japanese only)" },
    url: "https://www.city.kiyosu.aichi.jp/kanko_bunka/kiyosujo/rekishi.html",
  },
  gifuCastleOfficial: {
    label: { ja: "岐阜市: 岐阜城", en: "Gifu City: Gifu Castle" },
    url: {
      ja: "https://www.city.gifu.lg.jp/kurashi/bunka/rekishi/1002269/1002270.html",
      en: "https://gifucvb.or.jp/en/sightseeing/detail_gifucastle.html",
    },
  },
  ogakiKinshozan: {
    label: { ja: "大垣市: 金生山（金生山化石館・石灰岩採掘）", en: "Ogaki City: Mt. Kinsho fossil museum and limestone quarrying (Japanese only)" },
    url: "https://www.city.ogaki.lg.jp/0000000803.html",
  },
  ogakiKinshozanFossil: {
    label: { ja: "金生山化石館", en: "Kinshozan Fossil Museum (Japanese only)" },
    url: "https://www.city.ogaki.lg.jp/0000001028.html",
  },
  kinshozanChunichi: {
    label: { ja: "中日新聞: 校歌にもなった「金生山」いずれ消滅か…", en: "Chunichi Shimbun: Mt. Kinsho, sung in the school anthem, may one day vanish (Japanese only)" },
    url: "https://www.chunichi.co.jp/article/938755",
  },
  ibukiMaibara: {
    label: { ja: "長浜・米原観光情報サイト: 伊吹山", en: "Kitabiwako.jp: Mt. Ibuki (Nagahama & Maibara tourism, Japanese only)" },
    url: "https://kitabiwako.jp/spot/spot_5081",
  },
  ibukiKojiki: {
    label: { ja: "Wikipedia: 伊吹山（伝承の節）", en: "Wikipedia: Mount Ibuki" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E4%BC%8A%E5%90%B9%E5%B1%B1#%E4%BC%9D%E6%89%BF",
      en: "https://en.wikipedia.org/wiki/Mount_Ibuki",
    },
  },
  nanguTaishaWiki: {
    label: { ja: "Wikipedia: 南宮大社", en: "Wikipedia: Nangu Taisha" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E5%8D%97%E5%AE%AE%E5%A4%A7%E7%A4%BE",
      en: "https://en.wikipedia.org/wiki/Nangu_Shrine",
    },
  },
  gyoranKannonWiki: {
    label: { ja: "Wikipedia: 魚籃観音", en: "Wikipedia: Gyoran Kannon" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E9%AD%9A%E7%B1%83%E8%A6%B3%E9%9F%B3",
      en: "https://en.wikipedia.org/wiki/Guanyin#Gyoran_Kannon",
    },
  },
  sawayamaIshida: {
    label: { ja: "彦根市: 佐和山城跡と石田三成", en: "Hikone City: Sawayama Castle and Ishida Mitsunari (Japanese only)" },
    url: "https://www.city.hikone.lg.jp/kakuka/toshikensetsu/rekisimatidukuri/rekishimatinami/1000073/1000075/1006168.html",
  },
  kannonjiCastleShiga: {
    label: { ja: "近江八幡市観光物産協会: 観音寺城跡", en: "Omihachiman Tourism: Kannonji Castle Ruins (Japanese only)" },
    url: "https://www.omi8.com/spot/kannonji-castle-ruin/",
  },
  omiFujiOfficial: {
    label: { ja: "野洲市観光物産協会: 三上山（近江富士）", en: "Yasu City Tourism: Mt. Mikami (Omi Fuji) (Japanese only)" },
    url: "https://www.yasu-kankou.com/spot/mikamiyama/",
  },
  shizuokaTeaGreenTeaAssoc: {
    label: { ja: "静岡県茶業会議所: 静岡茶", en: "Shizuoka Tea Council: Shizuoka green tea (Japanese only)" },
    url: "https://ochacha.jp/",
  },
  shizuokaTeaGeography: {
    label: { ja: "静岡県: 静岡茶ができるまで（産地と歴史）", en: "Shizuoka Prefecture: Shizuoka tea regions and history (Japanese only)" },
    url: "https://www.pref.shizuoka.jp/sangyoshigoto/nogyo/kayo/1030075/1055376.html",
  },
  shizuokaFrostFan: {
    label: { ja: "静岡県: 茶畑の防霜ファンは何のため？", en: "Shizuoka Prefecture: Why tea fields use frost-protection fans (Japanese only)" },
    url: "https://opendata.pref.shizuoka.jp/dataset/6070/resource/42712/shimadakenteians_vol1young.pdf",
  },
  naroFrostFan: {
    label: { ja: "農研機構: 茶園用防霜ファンのしくみ", en: "NARO: How frost-protection fans work in tea fields (Japanese only)" },
    url: "https://www.naro.go.jp/project/results/laboratory/vegetea/2009/vegetea09-18.html",
  },
  tsumagoiResort: {
    label: { ja: "つま恋リゾート彩の郷 公式: アクセス", en: "Tsumagoi Resort Sainosato: access" },
    url: "https://hmihotelgroup.com/sainosato/access/index.html",
  },
  hikoneCastleUnesco: {
    label: { ja: "国指定文化財等データベース: 彦根城", en: "Agency for Cultural Affairs: Hikone Castle (National Treasure)" },
    url: "https://kunishitei.bunka.go.jp/heritage/detail/102/00001479",
  },
  setaKarahashiOtsu: {
    label: { ja: "大津市観光協会: 瀬田の唐橋", en: "Otsu Tourism: Seta no Karahashi Bridge" },
    url: "https://otsu.or.jp/spot/detail/id/26",
  },
  setaKarahashiWiki: {
    label: { ja: "Wikipedia: 瀬田の唐橋", en: "Wikipedia: Seta no Karahashi Bridge" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E7%80%AC%E7%94%B0%E3%81%AE%E5%94%90%E6%A9%8B",
      en: "https://en.wikipedia.org/wiki/Seta_no_Karahashi",
    },
  },
  otaFujiEarlyMorning: {
    label: { ja: "東京都: 都内から見える富士山（環境局）", en: "Tokyo Metropolitan Government: Views of Mt. Fuji from the city (Japanese only)" },
    url: "https://www.metro.tokyo.lg.jp/tosei/hodohappyo/press/2024/01/12/05.html",
  },
  shinagawaSkyline: {
    label: { ja: "東京都都市整備局: 品川駅周辺のまちづくり", en: "Tokyo Bureau of Urban Development: Shinagawa Station area development (Japanese only)" },
    url: "https://www.toshiseibi.metro.tokyo.lg.jp/topics/2020/topi010.html",
  },
  marukoBridgeWiki: {
    label: { ja: "Wikipedia: 丸子橋", en: "Wikipedia: Maruko Bridge (Japanese only)" },
    url: "https://ja.wikipedia.org/wiki/%E4%B8%B8%E5%AD%90%E6%A9%8B",
  },
  kamenokoyamaKofun: {
    label: { ja: "大田区: 亀甲山古墳（多摩川台古墳群）", en: "Ota City: Kamenokoyama Kofun (Tamagawadai kofun group) (Japanese only)" },
    url: "https://www.city.ota.tokyo.jp/seikatsu/rekishitobunka/bunkazai/1shitei_shiseki/kounotoritukougouryou.html",
  },
  hiratsukaHousing: {
    label: { ja: "平塚市: 都市計画・住宅地の概要（ひなたおか）", en: "Hiratsuka City: Urban planning and residential districts (Japanese only)" },
    url: "https://www.city.hiratsuka.kanagawa.jp/toshi/index.html",
  },
  sagamiFujiTanzawa: {
    label: { ja: "神奈川県: 丹沢大山国定公園", en: "Kanagawa Prefecture: Tanzawa-Oyama Quasi-National Park (Japanese only)" },
    url: "https://www.pref.kanagawa.jp/docs/x8x/cnt/f6942/",
  },
  leftFujiWiki: {
    label: { ja: "Wikipedia: 左富士", en: "Wikipedia: Hidari-Fuji (Left-side Fuji)" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E5%B7%A6%E5%AF%8C%E5%A3%AB",
      en: "https://en.wikipedia.org/wiki/Hidari_Fuji",
    },
  },
  shimizuPortCity: {
    label: { ja: "静岡市: 清水港", en: "Shizuoka City: Port of Shimizu (Japanese only)" },
    url: "https://www.city.shizuoka.lg.jp/000_003042.html",
  },
  granshipPrefecture: {
    label: { ja: "静岡県: グランシップ", en: "Shizuoka Prefecture: Granship" },
    url: "https://www.pref.shizuoka.jp/kankosports/bunkageijutsu/granship/",
  },
  granshipOfficial: {
    label: { ja: "グランシップ 公式", en: "Granship official site" },
    url: "https://www.granship.or.jp/",
  },
  granshipAbout: {
    label: { ja: "グランシップとは（公式）", en: "About Granship (official)" },
    url: "https://www.granship.or.jp/visitors/about/",
  },
  granshipAccess: {
    label: { ja: "グランシップ: アクセス", en: "Granship: Access" },
    url: "https://www.granship.or.jp/visitors/parking/index.html",
  },
  granshipMapFan: {
    label: { ja: "MapFan: グランシップの代表座標", en: "MapFan: Granship representative coordinate" },
    url: "https://mapfan.com/spots/S54IA%2CJ%2CR3T130",
  },
  chikyuJamstecMissions: {
    label: { ja: "JAMSTEC: ちきゅう 主なミッション", en: "JAMSTEC: CHIKYU key missions" },
    url: {
      ja: "https://www.jamstec.go.jp/chikyu/j/CHIKYU/mission.html",
      en: "https://www.jamstec.go.jp/chikyu/e/CHIKYU/mission.html",
    },
  },
  iwataShippei: {
    label: { ja: "磐田市: 市のマスコット しっぺい", en: "Iwata City: Mascot character Shippei (Japanese only)" },
    url: "https://www.city.iwata.shizuoka.jp/kanko_bunka/kanko/shippei/index.html",
  },
  nichibanCompany: {
    label: { ja: "ニチバン株式会社 会社概要", en: "Nichiban Corporate profile" },
    url: {
      ja: "https://www.nichiban.co.jp/company/profile/",
      en: "https://www.nichiban.co.jp/english/company/",
    },
  },
  cellotapeStory: {
    label: { ja: "ニチバン: セロテープの歴史", en: "Nichiban: The story of CELLOTAPE (Japanese only)" },
    url: "https://www.nichiban.co.jp/stationery/cellotape/",
  },
  nagoyaJrGateTower: {
    label: { ja: "JRゲートタワー 公式", en: "JR Gate Tower official site" },
    url: "https://www.jrgatetower.com/",
  },
  meiekiRedevelopment: {
    label: { ja: "名古屋市: 名駅地区のまちづくり", en: "Nagoya City: Meieki district development (Japanese only)" },
    url: "https://www.city.nagoya.jp/jutakutoshi/page/0000097960.html",
  },
  kirinBrewery: {
    label: { ja: "キリンビール 名古屋工場", en: "Kirin Beer Nagoya Brewery" },
    url: {
      ja: "https://www.kirin.co.jp/experience/factory/nagoya/",
      en: "https://www.kirinholdings.com/en/",
    },
  },
  solarArkWikipedia: {
    label: { ja: "Wikipedia: ソーラーアーク", en: "Wikipedia: Solar Ark" },
    url: {
      ja: "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%BC%E3%83%A9%E3%83%BC%E3%82%A2%E3%83%BC%E3%82%AF",
      en: "https://en.wikipedia.org/wiki/Solar_Ark",
    },
  },
  anpachiTownSolarArk: {
    label: { ja: "安八町: SAYONARAソーラーアーク 希望の方舟展", en: "Anpachi Town: Sayonara Solar Ark exhibition (Japanese only)" },
    url: "https://www.town.anpachi.lg.jp/0000002641.html",
  },
  torikaiDepotWiki: {
    label: { ja: "Wikipedia: 鳥飼車両基地", en: "Wikipedia: Torikai Rail Yard (Japanese only)" },
    url: "https://ja.wikipedia.org/wiki/%E9%B3%A5%E9%A3%BC%E8%BB%8A%E4%B8%A1%E5%9F%BA%E5%9C%B0",
  },
  kawakamiSangyo: {
    label: { ja: "川上産業: 会社案内（プチプチ®の発祥）", en: "Kawakami Sangyo: Company profile (originator of PUTIPUTI bubble wrap) (Japanese only)" },
    url: "https://www.putiputi.co.jp/company/",
  },
  kawakamiSangyoNameChange: {
    label: { ja: "川上産業: 社名変更のお知らせ", en: "Kawakami Sangyo: Company-name change notice (Japanese only)" },
    url: "https://www.putiputi.co.jp/11130",
  },
  hamanakoFujiVisibility: {
    label: { ja: "浜松市: 浜名湖越しに富士山が見える条件", en: "Hamamatsu City: Viewing Mt. Fuji across Lake Hamana (Japanese only)" },
    url: "https://www.city.hamamatsu.shizuoka.jp/",
  },
  hinataokaWiki: {
    label: { ja: "Wikipedia: 平塚市の住宅団地", en: "Wikipedia: Housing estates in Hiratsuka (Japanese only)" },
    url: "https://ja.wikipedia.org/wiki/%E5%B9%B3%E5%A1%9A%E5%B8%82",
  },
  setaKarahashiIsogaba: {
    label: { ja: "びわ湖コモン: 瀬田の唐橋と『急がば回れ』の由来", en: "Biwa-ko Common: The origin of the proverb 'isogaba maware' at Seta no Karahashi (Japanese only)" },
    url: "https://biwacommon.com/cat003/seta-no-karahashi/",
  },
  tokaidoShinkansen: {
    label: { ja: "JR東海: 鳥飼車両基地でのメンテナンス", en: "JR Central: Maintenance at Torikai Train Depot (Japanese only)" },
    url: "https://jr-central.co.jp/news/release/nws000645.html",
  },
};

const SPOTS = [
  {
    "id": "edo-castle-fujimi-yagura",
    "icon": "🏯",
    "ja": {
      "name": "江戸城の富士見櫓",
      "area": "東京 → 品川（東京駅のすぐ南）",
      "hook": "都心のすきまに、江戸の櫓。",
      "story": "東京駅のすぐ南、E席側のビルのすきまから白い櫓がのぞきます。皇居に残る江戸城の富士見櫓です。大きな天守を探すのではなく、通りの奥に小さく重なる白壁と屋根が目印。東京から乗るなら発車直後、東京へ向かうなら到着直前の一瞬です。"
    },
    "en": {
      "name": "Edo Castle's Fujimi Turret",
      "area": "Tokyo → Shinagawa (just south of Tokyo Station)",
      "hook": "A castle turret between the towers.",
      "story": "Just south of Tokyo Station, a pale turret appears through a gap in the buildings on the Seat E side. This is Fujimi-yagura, a surviving turret of Edo Castle within the Imperial Palace grounds. Look down the street for small white walls and layered roofs. It is a brief view just after departure from Tokyo, or just before arrival."
    },
    "pageTitle": {
      "ja": "新幹線から見える江戸城の富士見櫓｜東京駅のすぐそばで探す | 新幹線の窓",
      "en": "Edo Castle's Fujimi Turret from the Shinkansen | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "東京駅のすぐそばで、江戸城の富士見櫓を探す",
      "en": "Spot Edo Castle's Fujimi Turret near Tokyo Station"
    },
    "pageHeadingChunks": {
      "ja": [
        "東京駅のすぐそばで、",
        "江戸城の富士見櫓を探す"
      ]
    },
    "metaDescription": {
      "ja": "東京駅の発車直後・到着直前、E席側に一瞬見える江戸城の富士見櫓。大火から再建された櫓の歴史と、ビルの間に白壁や三重の屋根を見つける目印を紹介します。",
      "en": "Discover Edo Castle’s Fujimi Turret near Tokyo Station: its history after the Great Fire of Meireki, and the white walls and tiered roofs to look for from Seat E."
    },
    "pageStory": {
      "ja": "東京駅のそばでビルの間にのぞく白い建物は、江戸城の富士見櫓です。本丸の南の隅に立ち、高さは16m。江戸城に現存する櫓のうち、三重の屋根を持つ唯一の建物です。\n\n1657年の明暦の大火では、天守と富士見櫓がともに焼失しました。富士見櫓は2年後の1659年に再建されましたが、天守は再建されませんでした。再建された富士見櫓は、天守の代わりとしても使われました。\n\n宮内庁の案内によると、江戸時代の将軍はこの櫓から富士山や品川の海、両国の花火を眺めることもあったそうです。高層ビルのすきまに残る建物から、かつては遠い山や海まで見渡せた。その風景の変化も、東京駅近くでこの櫓を探す楽しみです。",
      "en": "The white building glimpsed between office blocks near Tokyo Station is Fujimi-yagura, a surviving turret of Edo Castle. It stands 16 metres tall at the southern corner of the castle’s main enclosure and is the only surviving Edo Castle turret with three roof tiers.\n\nThe Great Fire of Meireki destroyed both this turret and the main keep in 1657. Fujimi-yagura was rebuilt two years later, in 1659; the main keep was never rebuilt. The rebuilt turret also served in place of the main keep.\n\nAccording to the Imperial Household Agency, shoguns sometimes watched Mount Fuji, the sea at Shinagawa and fireworks at Ryogoku from this turret. A building now glimpsed through modern office blocks once offered views of distant mountains and water. That change in the surrounding landscape adds another dimension to this brief view near Tokyo Station."
    },
    "sectionHeading": {
      "ja": "江戸を見渡した富士見櫓",
      "en": "A castle turret with a shogun’s view"
    },
    "explainer": {
      "heading": {
        "ja": "緑に浮かぶ白壁と屋根",
        "en": "White walls and tiered roofs beyond the street"
      },
      "ja": [
        "写真の中央、通りを奥へたどった先に見える白い建物が富士見櫓です。皇居の木々を背景に、白壁と灰色の屋根が段々に重なっています。周囲の四角いビルとは違う、横に張り出した屋根の形が手がかりになります。",
        "車窓では建物の下部が木々に隠れ、手前の架線も重なります。城全体や石垣を探すより、緑の中の白い壁と屋根の輪郭に目を向けると見つけやすくなります。建物のすきまを通して見るため、見える範囲は列車の位置で大きく変わります。"
      ],
      "en": [
        "Follow the street into the centre of the photograph: the small white building at its far end is Fujimi-yagura. Its white walls and grey roofs rise in tiers against the palace trees. The projecting roof edges help distinguish it from the rectangular office blocks around it.",
        "Trees hide the lower part of the building, and railway wires cross the view. Focus on the white walls and roof outline among the greenery. This is a glimpse through a gap in the city, so the portion visible changes quickly as the train moves."
      ]
    },
    "guideHighlight": {
      "ja": "東京駅の発車直後・到着直前にE席側へ。ビルの間、通りの奥の小さな白い櫓を探します。 見える秒数は暫定の目安です。",
      "en": "Watch Seat E just after departure from Tokyo or just before arrival. Look beyond the buildings for a small pale turret at the far end of the street. The viewing duration is a provisional estimate."
    },
    "minutesFromTokyo": 0.5,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 3,
    "scene": "castle",
    "image": "images/20260924_edo-castle-fujimi-yagura_3705_michikusa.jpg",
    "media": {
      "videos": [{
        "kind": "youtube",
        "id": "p-Bjt2tz2JA",
        "url": "https://www.youtube.com/watch?v=p-Bjt2tz2JA",
        "title": "[新幹線の車窓] 江戸城の富士見櫓と東京駅舎"
      }]
    },
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-09-24"
    },
    "references": [
      {
        "label": {
          "ja": "宮内庁：富士見櫓",
          "en": "Imperial Household Agency: Fujimi-yagura"
        },
        "url": "https://sankan.kunaicho.go.jp/multilingual/koukyo/place03.html"
      },
      {
        "label": {
          "ja": "宮内庁：園内に残る歴史的建造物と皇居附属庭園の美",
          "en": "Imperial Household Agency: historic structures in the East Gardens (Japanese)"
        },
        "url": "https://www.kunaicho.go.jp/visit/higashigyoen/structures-gardens/index.html"
      },
      {
        "label": {
          "ja": "宮内庁：ようこそ皇居へ（案内図）",
          "en": "Imperial Household Agency: illustrated palace guide (Japanese PDF)"
        },
        "url": "https://www.kunaicho.go.jp/wp-content/uploads/2026/03/illustrationmap-j.pdf"
      }
    ],
    "map": {
      "lat": 35.68419,
      "lng": 139.7566,
      "ja": "江戸城 富士見櫓",
      "en": "Edo Castle Fujimi-yagura"
    },
    "viewpoint": {
      "lat": 35.6775448,
      "lng": 139.76584789
    },
    "photos": []
  },

  {
    "id": "kaguya-no-akari",
    "icon": "💧",
    "ja": {
      "name": "かぐやの灯",
      "area": "京都 → 新大阪（向日市）",
      "hook": "竹のまちに、配水塔。",
      "story": "京都と新大阪のあいだ、E席側の住宅地に立つ「かぐやの灯（とう）」。向日市の上植野浄水場にある配水塔で、水の落差を利用して家庭へ水を届けています。横からは竹、上からはヒマワリを表す形。市の木と花を取り入れた、暮らしを支えるランドマークです。"
    },
    "en": {
      "name": "Kaguya no To Water Tower",
      "area": "Kyoto → Shin-Osaka (Muko)",
      "hook": "A bamboo-shaped water tower.",
      "story": "Kaguya no To rises above Muko’s houses on the Seat E side between Kyoto and Shin-Osaka. This water tower at Kamiueno Water Treatment Plant uses a difference in height to supply homes with water. Its design represents bamboo from the side and a sunflower from above, combining the city’s tree and flower in an everyday landmark."
    },
    "pageTitle": {
      "ja": "新幹線から見えるかぐやの灯｜向日市の上植野浄水場配水塔 | 新幹線の窓",
      "en": "Kaguya no To Water Tower from the Shinkansen | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "竹のかたちの配水塔、かぐやの灯",
      "en": "Kaguya no To: a bamboo-inspired water tower"
    },
    "pageHeadingChunks": {
      "ja": [
        "竹のかたちの配水塔、",
        "かぐやの灯"
      ]
    },
    "metaDescription": {
      "ja": "京都〜新大阪のE席側に見える「かぐやの灯（とう）」。竹とヒマワリをかたどった向日市の配水塔について、水を届ける仕組みや名前の由来、車窓で目印になる形を写真とともに紹介します。",
      "en": "Discover Kaguya no To, Muko’s water tower: how it supplies homes, why its shape evokes bamboo and a sunflower, and what to look for from the Shinkansen."
    },
    "pageStory": {
      "ja": "住宅の屋根を大きく越えて立つ塔は、向日市の上植野浄水場にある配水塔です。高さは約36m。配水池から送られてきた水を高い位置に受け、その高低差を利用して家庭などへ届けます。街の中でひときわ背が高いのは、水道を支えるためです。\n\nその形には、向日市の木である孟宗竹と、市の花であるヒマワリが取り入れられています。横からは竹、真上からはヒマワリを表すデザイン。市の水道資料には、新幹線の高架に近く、多くの人の目に触れることから、親しみを持てる姿にしたと説明されています。車窓から見られることも、この塔の形を考える理由になっていたのです。\n\n愛称の「かぐやの灯」は「かぐやのとう」と読みます。2025年に市民から名前を募り、投票を経て決まりました。かぐや姫の物語と縁のある向日市を光る竹のように照らし、人々をつなぐ存在に、という願いが込められています。水を届ける塔は、夜には市の取り組みに合わせた色のライトアップで街の目印にもなります。",
      "en": "The tower rising well above the houses belongs to Kamiueno Water Treatment Plant in Muko. About 36 metres tall, it receives water from a distribution reservoir and uses the difference in height to deliver it to homes and other buildings. Its height serves a practical purpose in the city’s water supply.\n\nThe design combines Muko’s official tree, moso bamboo, with its official flower, the sunflower. It represents bamboo when viewed from the side and a sunflower from directly above. The city’s waterworks documents explain that its position near the elevated Shinkansen line, where many people would see it, helped inspire an approachable design. The view from a passing train was part of the thinking behind its shape.\n\nThe nickname Kaguya no To was chosen through public suggestions and a vote in 2025. It refers to Princess Kaguya, the fairy-tale figure associated with a glowing bamboo stalk, and expresses a wish for the tower to illuminate Muko and bring people together. At night, coloured lighting for city campaigns and events gives this working water tower another role as a local landmark."
    },
    "sectionHeading": {
      "ja": "水を届ける高さに、竹のまちの意匠を",
      "en": "A water tower shaped by its town"
    },
    "explainer": {
      "heading": {
        "ja": "竹の節のような上部",
        "en": "A broad top above the rooftops"
      },
      "ja": [
        "望遠写真では、上部を取り巻く縦の丸みと、節のように横へ張り出す輪郭がよくわかります。細い柱から太い上部へ広がる形に、横から見た竹をイメージした意匠が表れています。広い車窓写真では、住宅地の屋根より高く立つ塔の位置も確かめられます。",
        "車窓から見えるのは塔の側面です。ヒマワリを表す真上からの形は、この写真や新幹線の座席からは確認できません。横からの竹の姿に、上からは花になる仕掛けが隠れています。",
        "夜にはライトアップで表情が変わります。夜の姿を探す場合は、参考リンクにある市の点灯スケジュールで当日の実施と時間を確認できます。"
      ],
      "en": [
        "The zoomed photograph shows the rounded vertical forms around the top and its ledge-like, jointed outline. The design evokes bamboo from the side, widening from the narrow shaft to the broad upper section. The wider window photograph shows where the tower stands above the neighbourhood roofs.",
        "The train gives you a side view. The sunflower design, visible from directly above, cannot be seen in this photograph or from a Shinkansen seat. It is another face of the same structure, hidden from the passing passenger.",
        "Lighting changes its appearance after dark. For a night-time view, the city’s lighting schedule in the references gives the dates and hours of each display."
      ]
    },
    "guideHighlight": {
      "ja": "京都と新大阪のあいだ、E席側へ。街並みの上にひらく、竹のような塔の輪郭が目印です。 見える秒数は暫定の目安です。",
      "en": "Between Kyoto and Shin-Osaka, watch Seat E for the tower's flared, bamboo-inspired outline above the town. The viewing duration is a provisional estimate."
    },
    "minutesFromTokyo": 133.6,
    "side": "E",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 5,
    "scene": "solar",
    "image": "images/20260924_kaguya-no-akari_28703_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-09-24",
      "note": {
        "ja": "住宅地の屋根越しに、竹をイメージした塔の全体像が見えます。",
        "en": "The wider view shows the bamboo-inspired tower above the neighbourhood roofs."
      }
    },
    "photos": [
      {
        "src": "images/20261108_kaguya-no-akari_night_2305_michikusa.jpg",
        "alt": { "ja": "オレンジ色にライトアップされたかぐやの灯", "en": "Kaguya no To illuminated orange at night" },
        "credit": { "ja": "michikusa", "en": "michikusa" },
        "date": "2026-11-08",
        "timeOfDay": "night",
        "note": { "ja": "夜の街に、オレンジ色に照らされた配水塔が浮かびます。", "en": "The orange-lit water tower stands out above the town at night." }
      },
      {
        "src": "images/20261018_kaguya-no-akari_night_1747_michikusa.jpg",
        "alt": {
          "ja": "緑に光るかぐやの灯",
          "en": "Kaguya no To glowing green at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-18",
        "timeOfDay": "night",
        "note": {
          "ja": "緑に照らされた塔が、夜の街の屋根越しに見えます。",
          "en": "The green-lit tower rises above the rooftops at night."
        }
      },
      {
        "src": "images/20260930_kaguya-no-akari_32405_michikusa.jpg",
        "alt": {
          "ja": "竹をイメージした上部を望遠で捉えた、かぐやの灯",
          "en": "A zoomed view of Kaguya no To's bamboo-inspired upper section"
        },
        "credit": { "ja": "michikusa", "en": "michikusa" },
        "date": "2026-09-30",
        "note": {
          "ja": "望遠で見ると、竹をイメージした上部の縦の造形と張り出しがわかります。",
          "en": "The zoomed view reveals the bamboo-inspired vertical forms and projecting rim."
        }
      }
    ],
    "media": {
      "heading": { "ja": "動画で見るかぐやの灯", "en": "Kaguya no To in motion" },
      "description": {
        "ja": "ライトアップされたかぐやの灯を、車窓から見る動画です。",
        "en": "See Kaguya no To illuminated from the train window."
      },
      "videos": [{
        "kind": "youtube",
        "id": "MeY8wdwrs68",
        "url": "https://www.youtube.com/watch?v=MeY8wdwrs68",
        "title": { "ja": "[新幹線の車窓] オレンジライトアップのかぐやの灯 (上植野浄水場の配水塔)", "en": "[新幹線の車窓] オレンジライトアップのかぐやの灯 (上植野浄水場の配水塔)" }
      }, {
        "kind": "youtube",
        "id": "8PAjCJxCTVE",
        "url": "https://www.youtube.com/watch?v=8PAjCJxCTVE",
        "title": { "ja": "[新幹線の車窓] ライトアップされたかぐやの灯 (上植野浄水場の配水塔)", "en": "[新幹線の車窓] ライトアップされたかぐやの灯 (上植野浄水場の配水塔)" }
      }],
      "platformNote": { "ja": "動画はYouTubeの公式埋め込みを利用しています。", "en": "This video uses the official YouTube embed." }
    },
    "references": [
      {
        "label": {
          "ja": "向日市：配水塔の愛称が「かぐやの灯」に決定",
          "en": "Muko City: choosing the name Kaguya no To (Japanese)"
        },
        "url": "https://www.city.muko.kyoto.jp/soshiki/1/11831.html"
      },
      {
        "label": {
          "ja": "向日市：水道事業年報（水が届くまで）",
          "en": "Muko City: waterworks annual report and supply process (Japanese PDF)"
        },
        "url": "https://www.city.muko.kyoto.jp/uploaded/attachment/17251.pdf"
      },
      {
        "label": {
          "ja": "向日市：水道ビジョン素案（配水塔の意匠）",
          "en": "Muko City: draft waterworks vision, tower design (Japanese PDF)"
        },
        "url": "https://www.city.muko.kyoto.jp/ikkrwebBrowse/material/files/group/5/suidou_plan.pdf"
      },
      {
        "label": {
          "ja": "向日市：かぐやの灯ライトアップスケジュール",
          "en": "Muko City: Kaguya no To lighting schedule (Japanese)"
        },
        "url": "https://www.city.muko.kyoto.jp/soshiki/1/11316.html"
      },
      {
        "label": {
          "ja": "パナソニック：向日市上植野浄水場配水塔",
          "en": "Panasonic: Kamiueno water tower lighting project (Japanese)"
        },
        "url": "https://www2.panasonic.biz/jp/works/led/building/detail/id/677580000/"
      }
    ],
    "map": {
      "lat": 34.93563388,
      "lng": 135.71233679,
      "ja": "上植野浄水場付近",
      "en": "Kamiueno Water Treatment Plant"
    },
    "viewpoint": {
      "lat": 34.93504114,
      "lng": 135.7141769
    }
  },

  {
    "id": "tokyo-tower",
    "icon": "🗼",
    "ja": {
      "name": "東京タワー",
      "area": "東京 → 品川",
      "hook": "ビルのすきまに、東京の顔。",
      "story": "東京〜品川では、東京駅の赤レンガ、ビルの窓、港へ架かる橋が車窓に重なります。その中でE席側の目印になるのが、赤と白の東京タワー。放送を支えてきた塔の姿と、A席側のレインボーブリッジまで、短い区間に広がる東京の景色を紹介します。"
    },
    "en": {
      "name": "Tokyo Tower",
      "area": "Tokyo → Shinagawa",
      "hook": "Tokyo, between the buildings.",
      "story": "Between Tokyo and Shinagawa, brick station buildings, glass facades and a bridge toward the bay share the skyline. Tokyo Tower is the red-and-white landmark on the Seat E side. Explore the broadcasting tower and the city around it, including Rainbow Bridge on the Seat A side."
    },
    "pageTitle": {
      "ja": "東京タワーと都心の風景｜東京〜品川の車窓 | 新幹線の窓",
      "en": "Tokyo Tower and City Views: Tokyo to Shinagawa | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "東京タワーと都心の風景｜東京〜品川の車窓",
      "en": "Tokyo Tower and City Views: Tokyo to Shinagawa"
    },
    "pageHeadingChunks": {
      "ja": [
        "東京タワーと",
        "都心の風景｜",
        "東京〜品川の車窓"
      ],
      "en": []
    },
    "metaDescription": {
      "ja": "東京〜品川の新幹線車窓を写真で紹介。E席側の東京タワーと東京駅、ビルの窓に映る列車、A席側のレインボーブリッジを探します。江戸城富士見櫓の記事への案内と、席側・見るタイミングも。",
      "en": "Explore Tokyo Tower, Tokyo Station, train reflections and Rainbow Bridge through Shinkansen window photos. Find out what to look for on the Seat E and Seat A sides between Tokyo and Shinagawa."
    },
    "sectionHeading": {
      "ja": "鉄道、電波、港がつくる東京",
      "en": "A city connected by rail, radio and the bay"
    },
    "pageStory": {
      "ja": "東京駅の赤レンガと、その背後に立つ高層ビル。東京〜品川の車窓には、異なる時代に街を支えてきた建物が重なります。1914年に開業した東京駅は、各方面へ延びる鉄道をつなぐ玄関口。丸の内駅舎は、今も駅として使われる歴史的な建物です。\n\n東京タワーは1958年に完成した、高さ333mの総合電波塔です。関東へ放送を届けるための高さが、街の遠くからも分かる姿をつくりました。展望台のある観光名所であると同時に、人々の日常へ情報を届けてきた塔でもあります。\n\n海側に目を向けると、レインボーブリッジが東京港を横断しています。1993年に開通したこの吊橋は、芝浦と台場を結ぶ道。東京タワーの縦の線と、橋の主塔をつなぐケーブルの曲線は、ビルが続く景色の中で異なる輪郭を描きます。",
      "en": "Tokyo Station’s red brick sits beneath a skyline of much taller buildings. Opened in 1914 as a gateway linking railway routes, the Marunouchi station building remains part of a working station. Between Tokyo and Shinagawa, buildings from different periods sit side by side.\n\nTokyo Tower was completed in 1958 as a 333-metre broadcasting tower. Its height was chosen to carry broadcasts across the Kanto region; that practical purpose also gave Tokyo a landmark visible from far away. Alongside its observation decks, the tower has helped deliver information into everyday life.\n\nOn the bay side, Rainbow Bridge crosses Tokyo Port. Opened in 1993, the suspension bridge connects Shibaura and Daiba. The tower’s vertical outline and the bridge’s curved cables offer two very different shapes among the city’s buildings."
    },
    "explainer": {
      "heading": {
        "ja": "窓に現れる東京の顔",
        "en": "Tokyo landmarks to look for"
      },
      "ja": [
        "東京駅から品川へ向かう順に、駅舎の屋根、ビルの窓に映る列車、塔や遠くの橋を紹介します。最後に、品川を出た先の高層ビルも添えました。席側は章ごとに異なります。"
      ],
      "en": [
        "Follow the views from Tokyo Station toward Shinagawa: station roofs, your train reflected in glass, Tokyo Tower and a distant bridge. A final photo shows the skyline just beyond Shinagawa. The seat side varies by landmark."
      ]
    },
    "guideHighlight": {
      "ja": "東京タワーはE席側。東京発では発車後から、東京行きでは品川を出てから窓を意識すると、ビルのすきまに塔が現れます。列車別時刻と地図は東京タワーの目安です。レインボーブリッジはA席側、品川〜田町付近の別の位置で探します。東京駅の駅舎と富士見櫓は、東京発車直後・到着直前のE席側です。",
      "en": "For Tokyo Tower, watch the Seat E side after leaving Tokyo, or after leaving Shinagawa on a Tokyo-bound train. The train times and map refer to Tokyo Tower. Rainbow Bridge is a separate view on the Seat A side between Shinagawa and Tamachi. Look for Tokyo Station and the Fujimi turret on the Seat E side just after departure from Tokyo or just before arrival."
    },
    "minutesFromTokyo": 3,
    "side": "E",
    "category": "classic",
    "confidence": "verified",
    "durationSec": 5,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "hills",
    "image": "images/20250111_tokyo_tower_letus10.jpg",
    "photoCredit": {
      "ja": "新幹線の車窓から",
      "en": "Shinkansen window blog",
      "url": "https://cotetu.seesaa.net/article/507672955.html",
      "note": {
        "ja": "ビルの合間に見える東京タワー",
        "en": "Tokyo Tower between the buildings"
      }
    },
    "photos": [
      {
        "src": "images/20261103_tokyo-tower_night_76831_michikusa.jpg",
        "timeOfDay": "night",
        "width": 1920,
        "height": 1080,
        "alt": {
          "ja": "ビルの間に光る東京タワー",
          "en": "Tokyo Tower glowing between buildings"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "ビルの間に光る東京タワー",
          "en": "Tokyo Tower glowing between buildings"
        }
      },
      {
        "src": "images/20260712_tokyo_tower_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える東京タワー",
          "en": "Tokyo Tower from Seat E on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "東京へ向かう夕暮れ、ビルの間に光る塔",
          "en": "The illuminated tower between buildings on an evening approach to Tokyo"
        }
      },
      {
        "src": "images/20260629_tokyo_tower_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の新幹線から見える東京タワー",
          "en": "Tokyo Tower at night from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "夜の街に、東京タワー",
          "en": "Tokyo Tower in the night city"
        }
      },
      {
        "src": "images/20260629_tokyo_tower_night_2_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜のビルの合間に見える東京タワー",
          "en": "Tokyo Tower between buildings at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "ビルの合間に光る塔",
          "en": "A lit tower between buildings"
        }
      },
      {
        "width": 1920,
        "height": 1080,
        "src": "images/20260924_tokyo-station_19505_michikusa.jpg",
        "alt": {
          "ja": "線路とホーム越しに見える東京駅丸の内駅舎と高層ビル",
          "en": "Tokyo Station’s Marunouchi building and high-rises beyond the tracks and platforms"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "E席側、ホームの向こうの赤レンガ駅舎",
          "en": "Seat E side: the red-brick station beyond the platforms"
        }
      },
      {
        "width": 1920,
        "height": 1080,
        "src": "images/20260919_yurakucho-reflection_46521_michikusa.jpg",
        "alt": {
          "ja": "有楽町マルイの窓に映るディズニー新幹線",
          "en": "The Disney-themed Shinkansen reflected in the windows of Yurakucho Marui"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19",
        "note": {
          "ja": "A席側、窓に映った自分の列車を探す",
          "en": "Seat A side: look for your train in the windows"
        }
      },
      {
        "width": 1920,
        "height": 1080,
        "src": "images/20260804_shinagawa-skyline_46614_michikusa.jpg",
        "alt": {
          "ja": "品川を出た先の車窓に並ぶ高層ビル",
          "en": "High-rise buildings seen just after leaving Shinagawa"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-04",
        "note": {
          "ja": "品川を出た先にも、高層ビルの街並みが続きます。",
          "en": "The high-rise skyline continues just beyond Shinagawa."
        }
      },
      {
        "width": 1920,
        "height": 1080,
        "src": "images/20260924_rainbow-bridge_21057_michikusa.jpg",
        "alt": {
          "ja": "ビルと屋根の向こうに見えるレインボーブリッジの主塔とケーブル",
          "en": "Rainbow Bridge’s towers and cables beyond buildings and roofs"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "A席側、写真右奥の二つの主塔と曲がるケーブル",
          "en": "Seat A side: the two bridge towers and curved cables in the right background"
        }
      },
      {
        "width": 1920,
        "height": 1080,
        "src": "images/20260824_rainbow-bridge-night_6198_michikusa.jpg",
        "alt": {
          "ja": "夜の街の向こうに白く点灯したレインボーブリッジの主塔",
          "en": "Rainbow Bridge’s white-lit towers beyond the city at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-24",
        "note": {
          "ja": "A席側、夜は白く浮かぶ主塔が目印",
          "en": "Seat A side: the white-lit towers stand out at night"
        },
        "timeOfDay": "night"
      },
      {
        "width": 1920,
        "height": 1080,
        "src": "images/20260924_edo-castle-fujimi-yagura_3705_michikusa.jpg",
        "alt": {
          "ja": "ビルの間の通りの奥に見える江戸城富士見櫓",
          "en": "The Fujimi turret of Edo Castle at the far end of a street between buildings"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "E席側、通りの奥の白壁と三重の屋根",
          "en": "Seat E side: white walls and three tiers of roofs beyond the street"
        }
      },
      {
        "src": "images/20260919_tokyo-tower_cp0167_michikusa.jpg",
        "alt": {
          "ja": "品川を出た先、ビルの窓に映る列車",
          "en": "The train reflected in windows just beyond Shinagawa"
        },
        "note": {
          "ja": "品川を出た先、ビルの窓に映る列車",
          "en": "The train reflected in windows just beyond Shinagawa"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      },
      {
        "src": "images/20260919_tokyo-tower_cp0168_michikusa.jpg",
        "alt": {
          "ja": "品川を出た先のガラスに、長く映る車体",
          "en": "The train stretches across glass just beyond Shinagawa"
        },
        "note": {
          "ja": "品川を出た先のガラスに、長く映る車体",
          "en": "The train stretches across glass just beyond Shinagawa"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      },
      {
        "src": "images/20261010_tokyo-tower_155558_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "建物の間に見える東京タワー",
          "en": "Tokyo Tower between the buildings"
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見る東京タワー",
        "en": "Tokyo Tower in motion"
      },
      "description": {
        "ja": "見えるのはビルの合間の数秒です。どのくらいの速さで現れて消えるのか、そして夜のほうが見つけやすいことを動画で確かめられます。",
        "en": "The tower shows for only a few seconds between buildings. These videos show how fast it comes and goes — and why night is the easier time to catch it."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "37PHRoFLIhc",
          "title": {
            "ja": "ライトアップされた東京タワーの車窓動画",
            "en": "Window video of Tokyo Tower illuminated at night"
          },
          "url": "https://www.youtube.com/watch?v=37PHRoFLIhc",
          "comment": {
            "ja": "E席側、ビルの合間に赤い塔が差し込む数秒をそのまま。",
            "en": "From Seat E: the few seconds in which the red tower slots into a gap between buildings."
          }
        },
        {
          "kind": "youtube",
          "id": "6Wl0WBldtyE",
          "title": {
            "ja": "品川〜東京の夜景（ディズニー新幹線の車内から）",
            "en": "Night skyline from Shinagawa to Tokyo, aboard the Sparkling Dreams Shinkansen"
          },
          "url": "https://www.youtube.com/watch?v=6Wl0WBldtyE",
          "comment": {
            "ja": "ディズニー新幹線「Sparkling Dreams」の車内から、品川〜東京の夜景を通しで。",
            "en": "Aboard the Sparkling Dreams Shinkansen: the night run from Shinagawa into Tokyo, uncut."
          }
        }
      ],
      "platformNote": {
        "ja": "動画はYouTubeの公式埋め込みを利用しています。",
        "en": "These videos use the official YouTube embed."
      }
    },
    "references": [
      {
        "label": {
          "ja": "東京タワー 公式",
          "en": "Tokyo Tower official site"
        },
        "url": {
          "ja": "https://www.tokyotower.co.jp/",
          "en": "https://www.tokyotower.co.jp/en/"
        }
      },
      {
        "label": {
          "ja": "東京タワー: ライトアップ情報",
          "en": "Tokyo Tower: Illumination information"
        },
        "url": {
          "ja": "https://www.tokyotower.co.jp/lightup/",
          "en": "https://www.tokyotower.co.jp/en/lightup/"
        }
      },
      {
        "label": {
          "ja": "新幹線の車窓から: 東京タワー車窓記事",
          "en": "Shinkansen window blog: Tokyo Tower window article (Japanese only)"
        },
        "url": "https://cotetu.seesaa.net/article/507672955.html"
      },
      {
        "label": {
          "ja": "JR東日本：東京駅開業110周年",
          "en": "JR East: Tokyo Station’s 110th anniversary (Japanese)"
        },
        "url": "https://media.jreast.co.jp/articles/1976"
      },
      {
        "label": {
          "ja": "東京タワー：タワペディア",
          "en": "Tokyo Tower: Towerpedia (Japanese)"
        },
        "url": "https://www.tokyotower.co.jp/plan/towerpedia/"
      },
      {
        "label": {
          "ja": "首都高速：レインボーブリッジ",
          "en": "Metropolitan Expressway: Rainbow Bridge (Japanese)"
        },
        "url": "https://www.shutoko.co.jp/activities/database/bridge/rainbow-bridge/"
      }
    ],
    "map": {
      "lat": 35.65858,
      "lng": 139.74543,
      "ja": "東京タワー",
      "en": "Tokyo Tower"
    },
    "viewpoint": {
      "lat": 35.65646,
      "lng": 139.75777
    },
    "routeNote": {
      "ja": "東京タワーはE席側、レインボーブリッジはA席側。上り・下りとも座席の文字は同じです。",
      "en": "Tokyo Tower is on the Seat E side; Rainbow Bridge is on the Seat A side. The seat letters stay the same in both directions."
    },
    "pageFacts": {
      "side": {
        "ja": "東京タワー：E席／橋：A席",
        "en": "Tokyo Tower: E / Rainbow Bridge: A"
      },
      "timing": {
        "ja": "東京タワー：東京発約3分／橋は別地点",
        "en": "Tokyo Tower: about 3 min from Tokyo; the bridge appears elsewhere"
      },
      "visibilityNote": {
        "ja": "東京タワーの目安。列車・速度・建物によって変わります。",
        "en": "For Tokyo Tower; varies with the train, speed and buildings."
      }
    },
    "pageChapters": [
      {
        "id": "tokyo-station",
        "heading": {
          "ja": "東京駅｜赤レンガと屋根を探す",
          "en": "Tokyo Station: red brick beyond the platforms"
        },
        "paragraphs": {
          "ja": [
            "E席側の写真中央、線路やホームの向こうに低く見える赤レンガの建物が、東京駅の丸の内駅舎です。背後の四角い高層ビルと比べると、屋根のふくらみや細かな装飾が目に留まります。駅前から見る正面全景とは異なる、鉄道の中からの眺めです。"
          ],
          "en": [
            "In the centre of this Seat E-side photo, the low red-brick building beyond the tracks is Tokyo Station’s Marunouchi building. Its rounded roof and smaller details contrast with the rectangular towers behind it. This is a view from within the railway, rather than the familiar full facade seen from the station square."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260924_tokyo-station_19505_michikusa.jpg",
            "alt": {
              "ja": "線路とホーム越しに見える東京駅丸の内駅舎と高層ビル",
              "en": "Tokyo Station’s Marunouchi building and high-rises beyond the tracks and platforms"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-24",
            "note": {
              "ja": "E席側、ホームの向こうの赤レンガ駅舎",
              "en": "Seat E side: the red-brick station beyond the platforms"
            }
          }
        ],
        "storyLink": {
          "en": {
            "route": "en/tokyo-kyoto-stations.html#look-up",
            "label": "Take a closer look at Tokyo & Kyoto stations →"
          }
        }
      },
      {
        "id": "edo-view",
        "heading": {
          "ja": "ビルの間に残る、江戸城の富士見櫓",
          "en": "A glimpse of Edo Castle between buildings"
        },
        "paragraphs": {
          "ja": [
            "東京駅のすぐ南では、通りの奥に白い櫓がのぞきます。皇居の木々を背景にした白壁と、三重に重なる屋根が目印です。現代のビルの間に江戸城の建物が残る景色を、独立記事でも紹介しています。"
          ],
          "en": [
            "Just south of Tokyo Station, a white turret appears at the far end of a street. Look for three tiers of roofs against the trees of the Imperial Palace grounds. Explore this remnant of Edo Castle among modern buildings in its own guide."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260924_edo-castle-fujimi-yagura_3705_michikusa.jpg",
            "alt": {
              "ja": "ビルの間の通りの奥に見える江戸城富士見櫓",
              "en": "The Fujimi turret of Edo Castle at the far end of a street between buildings"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-24",
            "note": {
              "ja": "E席側、通りの奥の白壁と三重の屋根",
              "en": "Seat E side: white walls and three tiers of roofs beyond the street"
            }
          }
        ],
        "link": {
          "route": "spots/edo-castle-fujimi-yagura.html",
          "label": {
            "ja": "江戸城の富士見櫓を詳しく見る",
            "en": "Explore the Fujimi turret guide"
          }
        }
      },
      {
        "id": "city-buildings",
        "heading": {
          "ja": "有楽町｜ビルの窓に映る列車",
          "en": "Yurakucho: your train reflected in glass"
        },
        "paragraphs": {
          "ja": [
            "高いビルだけでなく、線路に近い建物の窓も見どころです。有楽町マルイの写真では、横に並ぶ窓に列車の白い車体が映っています。大きな壁やガラスの帯、奥の高層ビルを見比べると、街の距離感も伝わってきます。反射は光の向きや窓との角度で変わり、いつも同じように見えるとは限りません。"
          ],
          "en": [
            "The buildings closest to the tracks can be as interesting as the tallest towers. In this photo of Yurakucho Marui, the train’s pale body appears in a row of windows. Compare the broad walls, strips of glass and taller buildings behind them to get a sense of the city’s depth. Reflections depend on the light and viewing angle, so they will not look the same on every trip."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260919_yurakucho-reflection_46521_michikusa.jpg",
            "alt": {
              "ja": "有楽町マルイの窓に映るディズニー新幹線",
              "en": "The Disney-themed Shinkansen reflected in the windows of Yurakucho Marui"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-19",
            "note": {
              "ja": "A席側、窓に映った自分の列車を探す",
              "en": "Seat A side: look for your train in the windows"
            }
          }
        ]
      },
      {
        "id": "tokyo-tower",
        "heading": {
          "ja": "東京タワー｜ビルの間の赤い縦線",
          "en": "Tokyo Tower: a red line between buildings"
        },
        "paragraphs": {
          "ja": [
            "赤と白の細い鉄塔が、ビルとビルのすきまに立ちます。塔の足元まで見渡せる場所を探すより、上部のアンテナと展望台の張り出しを目印にすると見つけやすくなります。薄暮や夜は照明が輪郭を浮かび上がらせますが、点灯の色や内容は日によって異なります。"
          ],
          "en": [
            "Look for a slender red-and-white lattice tower in a gap between buildings. Rather than expecting to see its base, use the antenna and the projecting observation deck as clues. After dusk, the lights pick out its outline; colours and lighting programmes vary by date."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260712_tokyo_tower_michikusa.jpg",
            "alt": {
              "ja": "新幹線のE席側から見える東京タワー",
              "en": "Tokyo Tower from Seat E on the Shinkansen"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-07-12",
            "note": {
              "ja": "東京へ向かう夕暮れ、ビルの間に光る塔",
              "en": "The illuminated tower between buildings on an evening approach to Tokyo"
            }
          }
        ]
      },
      {
        "id": "rainbow-bridge",
        "heading": {
          "ja": "レインボーブリッジ｜A席側の遠景",
          "en": "Rainbow Bridge: a distant view from Seat A"
        },
        "paragraphs": {
          "ja": [
            "昼の写真では、右奥に二つの白い主塔と、間に垂れるケーブルが見えます。手前には屋根や設備、左側には高層住宅が重なります。橋の全体や海面が大きく開ける眺めではなく、街の向こうに橋の輪郭を見つける景色です。",
            "夜の写真では、離れて立つ主塔が白く浮かびます。東京タワーとは席側も見える位置も異なります。A席側、品川〜田町付近でビルの向こうへ目を向けてください。"
          ],
          "en": [
            "In the daytime photo, two white towers and the cables curving between them appear in the right background. Roofs and equipment fill the foreground, with tall residential buildings to the left. You are looking for the bridge’s outline beyond the city, rather than an unobstructed panorama of the bridge and bay.",
            "At night, the separated towers stand out in white. This view is on the opposite seat side from Tokyo Tower and appears at a different point. Watch the Seat A side between Shinagawa and Tamachi."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260924_rainbow-bridge_21057_michikusa.jpg",
            "alt": {
              "ja": "ビルと屋根の向こうに見えるレインボーブリッジの主塔とケーブル",
              "en": "Rainbow Bridge’s towers and cables beyond buildings and roofs"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-24",
            "note": {
              "ja": "A席側、写真右奥の二つの主塔と曲がるケーブル",
              "en": "Seat A side: the two bridge towers and curved cables in the right background"
            }
          },
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260824_rainbow-bridge-night_6198_michikusa.jpg",
            "alt": {
              "ja": "夜の街の向こうに白く点灯したレインボーブリッジの主塔",
              "en": "Rainbow Bridge’s white-lit towers beyond the city at night"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-08-24",
            "note": {
              "ja": "A席側、夜は白く浮かぶ主塔が目印",
              "en": "Seat A side: the white-lit towers stand out at night"
            },
            "timeOfDay": "night"
          }
        ]
      },
      {
        "id": "beyond-shinagawa",
        "heading": {
          "ja": "品川を出た先にも、都心の風景",
          "en": "Beyond Shinagawa: the skyline continues"
        },
        "paragraphs": {
          "ja": [
            "品川を出た先にも、高層ビルの風景が続きます。"
          ],
          "en": [
            "The high-rise skyline continues just beyond Shinagawa."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260804_shinagawa-skyline_46614_michikusa.jpg",
            "alt": {
              "ja": "品川を出た先の車窓に並ぶ高層ビル",
              "en": "High-rise buildings seen just after leaving Shinagawa"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-08-04",
            "note": {
              "ja": "品川を出た先にも、高層ビルの街並みが続きます。",
              "en": "The high-rise skyline continues just beyond Shinagawa."
            }
          }
        ]
      }
    ]
  },
  {
    id: "hinataoka",
    icon: "🏘️",
    ja: { name: "日向岡の街並み", area: "新横浜 → 小田原", hook: "斜面いっぱいに、色違いの三角屋根。", story: "日向岡（ひなたおか）は、神奈川県平塚市の旭地区にある丘陵の住宅地です。相模川を渡った先のE席側には、丘の斜面に赤や青など色違いの三角屋根が段々に並ぶ街並みが一瞬だけ現れます。丘の高低差を生かしたひな壇形式の宅地が、車窓から見る特徴的な景色の土台になっています。" },
    en: { name: "Hinataoka Hillside Homes", area: "Shin-Yokohama → Odawara", hook: "Rows of colorful triangular roofs.", story: "Hinataoka is a hillside residential neighborhood in the Asahi district of Hiratsuka City, Kanagawa. Beyond the Sagami River, look on the Seat E side for a brief view of triangular roofs in different colors, arranged in tiers. The stepped lots make use of the hillside's changes in height, giving the neighborhood its distinctive shape from the train." },
    pageTitle: {
      ja: "新幹線から見えるカラフルな三角屋根の街｜日向岡（平塚市） | 新幹線の窓",
      en: "The Colorful Triangular-Roof Hillside: Hinataoka in Hiratsuka | Shinkansen Window",
    },
    pageHeading: {
      ja: "斜面いっぱいに三角屋根——平塚・日向岡の街並み",
      en: "Triangular roofs across the hill: Hinataoka in Hiratsuka",
    },
    pageHeadingChunks: {
      ja: ["斜面いっぱいに三角屋根——", "平塚・日向岡の街並み"],
      en: ["Triangular roofs across the hill:", "Hinataoka in Hiratsuka"],
    },
    metaDescription: {
      ja: "新横浜〜小田原のE席側に見える三角屋根の丘は、平塚市旭地区の日向岡。1979年に造成が始まり、1987年に分譲を開始した住宅地の背景と、車窓での見つけ方を紹介します。",
      en: "Hinataoka's colorful hillside homes stand in Hiratsuka's Asahi district. Discover their 1979–1987 development history and how to spot them from Seat E.",
    },
    sectionHeading: {
      ja: "カラフルな三角屋根の街は何？",
      en: "What is this colorful triangular-roof neighborhood?",
    },
    pageStory: {
      ja: "平塚市の日向岡一・二丁目は、市の地区別地図では旭地区に位置します。東急の公式史は、1979年11月の起工式と、「湘南日向岡ニュータウン」としての1987年1月の分譲開始を記録しています。開発前の土地には高低差があり、それを生かしてひな壇状に宅地を造成しました。段々の斜面に並ぶ家々を、東海道新幹線の車窓から眺められます。",
      en: "Hinataoka 1-chome and 2-chome are in Hiratsuka City's Asahi district. Tokyu's official history records the start of construction in November 1979 and the launch of sales for Shonan Hinataoka New Town in January 1987. Stepped building lots were created to make use of the site's changes in height. Those terraces underpin the rows of homes visible from the Tokaido Shinkansen.",
    },
    explainer: {
      heading: { ja: "三角屋根と、ひな壇の斜面", en: "Triangular roofs on stepped hillside lots" },
      ja: [
        "色の違う三角屋根が斜面に沿って段々に並び、その間に樹木の緑が入る様子が写真からわかります。平塚市の日向岡地区地区計画では、A・B地区の主たる屋根を勾配屋根に、外壁を落ち着いた色合いにすることが定められています。丘の段差と屋根の形に目を向けると、遠景でも住宅地のまとまりを捉えやすくなります。",
        "車窓では、相模川を渡ってから丹沢山地寄りに視線を向けると、丘の斜面に赤や青の点が集まっているのが目に入ります。晴れた日ほど屋根の色がくっきりし、桜や新緑の季節には周辺の樹木の色と組み合わさって、小さなおもちゃ箱のような光景になります。",
        "同じ相模平野の車窓には、丹沢山地の背後にそびえる富士山、東名高速、進む先の小田原・箱根の山々など見どころが多く、日向岡はその中で「一瞬だけ現れるカラフルな計画住宅地」として、視覚のアクセントになっています。",
      ],
      en: [
        "In the photos, roofs of different colors step up the hillside, with patches of greenery between them. Hiratsuka City's Hinataoka District Plan requires sloped main roofs and subdued exterior-wall colors in its A and B zones. From a distance, focus on the terraces and roof shapes to recognize the grouped hillside homes.",
        "From the train, after crossing the Sagami River, look toward the Tanzawa mountain foothills; you will notice a cluster of red and blue dots on a hillside. Sunny days make the roof colors especially crisp, and in cherry-blossom or fresh-green seasons the surrounding trees add to the effect, giving the hill a small toy-box quality.",
        "This stretch of Sagami plain has several highlights — Mt. Fuji rising behind the Tanzawa range, the Tomei Expressway, and the approaching Odawara and Hakone mountains — and Hinataoka fits in as 'the brief flash of a coordinated colorful hillside' that punctuates them.",
      ],
    },
    guideHighlight: {
      ja: "相模川を渡り終わって少ししたら、E席側の遠く、丹沢の裾野へ続く丘の斜面を探してください。三角屋根がカラフルに並ぶ一角があります。派手なランドマークではないので、事前に「三角屋根の丘」と頭に入れておくのが見つけるコツです。",
      en: "Shortly after crossing the Sagami River, look far off on the Seat E side, toward the foothills climbing into the Tanzawa range. Somewhere in that hillside, a patch of colorful triangular roofs stands out. It is not a bold landmark, so remembering 'the triangular-roof hill' in advance is the key to spotting it.",
    },
    minutesFromTokyo: 27, side: "E", category: "notable", confidence: "verified", durationSec: 3, spotting: "moderate", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260530_hinataoka.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-05-30",
      note: { ja: "カラフルな三角屋根が並ぶ「日向岡住宅」", en: "Colorful triangular roofs line up in Hinataoka." },
    },
    photos: [
      {
        "src": "images/20261107_hinataoka-fuji_217918_michikusa.jpg",
        "alt": {
          "ja": "日向岡の住宅地と、その奥に見える富士山",
          "en": "Mt. Fuji behind the houses of Hinataoka"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "日向岡の奥に富士山",
          "en": "Fuji behind Hinataoka"
        }
      },
      {
        "src": "images/20261103_hinataoka_night_2594_michikusa.jpg",
        "timeOfDay": "night",
        "width": 1920,
        "height": 1080,
        "alt": {
          "ja": "丘の斜面に住宅の灯りが並ぶ日向岡の夜景",
          "en": "Lights of hillside homes in Hinataoka at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "丘の斜面に住宅の灯りが並ぶ日向岡の夜景",
          "en": "Lights of hillside homes in Hinataoka at night"
        }
      },
      {
        src: "images/20260530_hinataoka_2_michikusa.jpg",
        alt: { ja: "新幹線のE席側から見える日向岡の住宅地", en: "Hinataoka hillside homes from Seat E" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "カラフルな三角屋根が並ぶ「日向岡住宅」", en: "Colorful triangular roofs line up in Hinataoka." },
      },
    ],
    media: {
      heading: { ja: "動画で見る日向岡の街並み", en: "Hinataoka in motion" },
      description: {
        ja: "富士山から日向岡へ移る昼の車窓と、丘の住宅に灯りが並ぶ夜の車窓を動画で見られます。",
        en: "Watch the daytime view shift from Mt. Fuji to Hinataoka, then see the hillside homes lit after dark.",
      },
      videos: [
        {
          "kind": "youtube",
          "id": "Kho1OEWqgvc",
          "url": "https://www.youtube.com/watch?v=Kho1OEWqgvc",
          "title": {
            "ja": "[新幹線の車窓] 夜の日向岡住宅",
            "en": "[新幹線の車窓] 夜の日向岡住宅"
          },
          "date": "2026-11-03",
          "comment": {
            "ja": "2026年11月3日撮影。丘の斜面に並ぶ家々の灯り。",
            "en": "Filmed on 3 November 2026: lights of homes along the hillside."
          }
        },
        {
          kind: "youtube",
          id: "cN-cDp0GBik",
          title: { ja: "富士山から日向岡へ移る車窓動画", en: "Train-window view from Mt. Fuji to Hinataoka" },
          url: "https://www.youtube.com/watch?v=cN-cDp0GBik",
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "This video uses the official YouTube embed." },
    },
    references: [REFERENCES.hinataokaTokyuHistory, REFERENCES.hiratsukaDistrictMap, REFERENCES.hinataokaDistrictPlan, REFERENCES.hinataokaRakumachi],
    map: { lat: 35.34154388360787, lng: 139.30266552622092, ja: "日向岡 住宅地 平塚", en: "Hinataoka Hiratsuka" },
    viewpoint: { lat: 35.34051032924051, lng: 139.3058437145373 },
  },
  {
    id: "ota-fuji",
    icon: "🗻",
    ja: { name: "都内からの富士山", area: "品川 → 新横浜（大田区付近）", hook: "東京を出て、最初の富士。", story: "品川を過ぎて多摩川へ向かう途中、空気が澄んだ日には大田区付近から富士山がぽつんと見えることがあります。手前には品川再開発の高層ビル、大井の車両基地、羽田の空、そして工場や住宅が広がる大田区の街並み——その向こうに小さく浮かぶ早い合図です。新富士で見る大きな富士山とは違い、都市越しに見つける富士山。見えたら、その日の旅は少し幸先がいい。" },
    en: { name: "Mt. Fuji from Ota", area: "Shinagawa → Shin-Yokohama", hook: "The first Fuji after Tokyo.", story: "After Shinagawa, on the way toward the Tama River, Mt. Fuji can appear on unusually clear days above the rooftops of Ota. The foreground is dense central Tokyo: the redevelopment towers around Shinagawa, the vast Oi train depot, the sky over Haneda Airport, and the mix of factories and housing that fills Ota. This is not the big Fuji near Shin-Fuji — it is a small, early hint of the mountain, framed by the city. If you catch it, the journey starts with a quiet reward." },
    pageTitle: {
      ja: "新幹線から見える都内の富士山｜品川〜新横浜のE席で探す | 新幹線の窓",
      en: "Mt. Fuji from Central Tokyo | Spotting Fuji from Seat E, Shinagawa to Shin-Yokohama",
    },
    pageHeading: {
      ja: "東京の街並み越しに見える、都内からの富士山",
      en: "Mt. Fuji seen across the Tokyo skyline",
    },
    pageHeadingChunks: {
      ja: ["東京の街並み越しに", "見える、", "都内からの富士山"],
      en: ["Mt. Fuji seen across", "the Tokyo skyline"],
    },
    metaDescription: {
      ja: "品川を過ぎて多摩川へ向かう区間で、大田区の街並み越しにぽつんと見える富士山を紹介。周辺の景色（品川の高層ビル・大井車両基地・羽田・大田区の工場地帯）と合わせて楽しむ見つけ方を解説します。",
      en: "Between Shinagawa and the Tama River, Mt. Fuji sometimes appears above Ota's rooftops. Learn where to look on Seat E and how it fits with the Shinagawa high-rises, Oi train depot, Haneda area and Ota's industrial neighborhoods.",
    },
    sectionHeading: {
      ja: "都内でも富士山は見える？どこで狙う？",
      en: "Can you really see Mt. Fuji from central Tokyo?",
    },
    pageStory: {
      ja: "品川を出て京急蒲田付近を通り、多摩川に近づくころ。東海道新幹線のE席側は、品川の再開発ビル群から一気に低い街並みへ変わります。晴れた朝や冬の乾いた空の日には、その低い屋根の遠くに小さな富士山が浮かびます。都心のビルに切り取られ、送電線と重なり、住宅街の向こうにぽつんと立つ富士山——見つけにくい代わりに、見えた瞬間の意外性はこの区間ならではです。",
      en: "After Shinagawa, as the train passes near Keikyu Kamata and approaches the Tama River, the Seat E side shifts from the redevelopment towers to a lower, denser cityscape. On clear mornings or dry winter days, a small Mt. Fuji floats far beyond those rooftops. It is a Fuji framed by city buildings, sliced by power lines, standing quietly beyond residential blocks. It is harder to find than the big Fuji later on — but the surprise of catching it in central Tokyo is unique to this stretch.",
    },
    explainer: {
      heading: { ja: "都内から富士山が見える条件と、周りの景色", en: "When can you see it, and what surrounds it?" },
      ja: [
        "都内から富士山が見える確率は、空気の乾いた冬から早春がもっとも高く、夏場は霞んでほとんど見えないのが普通です。朝は空気が澄んでいて視程が延び、午後になると都市の熱と水蒸気で見えづらくなる傾向があります。乗車前に、天気予報の湿度や視程を軽く見ておくと期待値の調整になります。",
        "手前の景色にも注目してください。品川駅周辺には近年整備された高層オフィスビルが並び、大井町付近ではJR東日本の車両基地が広がります。さらに進むと大田区の住宅地と町工場が続き、羽田空港へ向かう航空機の姿も入りやすい区間です。都会の日常のなかに、遠くの富士山が立つ——という構図そのものが、この車窓の主役です。",
        "見えなくても落ち込まないでください。この区間は「今日は都心が澄んでいるか」を確かめる指標のような場所でもあります。三島〜新富士には、もっと近くから眺める機会がありますが、雲や霞で見えないこともあります。",
      ],
      en: [
        "Chances of seeing Mt. Fuji from central Tokyo are highest in the dry months of winter and early spring; summer is usually hazy. Mornings offer better visibility, while afternoons tend to lose it to urban heat and humidity. Glancing at the humidity and visibility forecast before you board helps set expectations.",
        "The foreground is part of the show. Around Shinagawa Station, newly built office towers line the tracks; near Oimachi, JR East's large train depots spread beside the line. Further on, Ota's residential blocks and small factories continue, and aircraft climbing from or descending to Haneda often enter the frame. A distant Fuji standing behind everyday Tokyo — that composition itself is the point of this view.",
        "Do not worry if you cannot see it. This stretch is an indicator of how clear central Tokyo is today. Between Mishima and Shin-Fuji, there is another opportunity to see the mountain from much closer, though clouds or haze can still hide it.",
      ],
    },
    guideHighlight: {
      ja: "品川を出たあとは、まずE席側の遠くをぼんやり見てください。近くのビルよりも「屋根の稜線の向こう」に富士山らしい輪郭を探すのがコツです。手前の景色（高層ビル・車両基地・住宅街）も一緒に眺めると、都心を横切っている実感が強くなります。",
      en: "After Shinagawa, let your eyes drift toward the far distance on Seat E. Look beyond the near buildings, along the ridge of rooftops, for a small triangular silhouette. Watching the foreground (skyscrapers, train depots, low neighborhoods) at the same time makes the sense of crossing central Tokyo much stronger.",
    },
    minutesFromTokyo: 10, side: "E", category: "notable", confidence: "verified", durationSec: 15, spotting: "moderate", scene: "fuji",
    image: "images/20261130_ota-fuji_michikusa.jpg",
    photoCredit: {"ja": "michikusa", "en": "michikusa", "date": "2026-11-30", "note": {"ja": "大田区の住宅街の向こうに見える雪化粧の富士山", "en": "Snow-capped Mt. Fuji above the rooftops of Ota"}},
    photos: [
      {"src": "images/20260509_ota_fuji_t_yangyang.jpg", "alt": {"ja": "大田区付近から見える富士山", "en": "Mt. Fuji seen from around Ota."}, "credit": {"ja": "@T_Yangyang", "en": "@T_Yangyang"}, "sourceUrl": "https://x.com/T_Yangyang/status/2056673343630426163"},
      {
        src: "images/20240709_ota_fuji_asami_k920.jpg",
        alt: { ja: "新幹線のE席側から見える都内の街並みと、黒い円で示された遠くの富士山", en: "Tokyo rooftops from Seat E, with a black circle marking distant Mt. Fuji" },
        credit: { ja: "@asami_k920", en: "@asami_k920" },
        sourceUrl: "https://x.com/asami_k920/status/1814134818638274715",
        note: { ja: "写真内の黒い円が富士山の位置を示す", en: "The black circle in the original photo marks Mt. Fuji" },
      },
      {
        src: "images/20241103_ota_fuji_magrittian.jpg",
        alt: { ja: "新幹線の車窓から見える都内の住宅街と、遠くに淡く浮かぶ富士山", en: "Tokyo rooftops seen from the Shinkansen, with a faint Mt. Fuji in the distance" },
        credit: { ja: "@magrittian", en: "@magrittian" },
        sourceUrl: "https://x.com/magrittian/status/1853058445089587416",
        note: { ja: "街並みの奥に、淡い富士山の輪郭が見える", en: "A faint outline of Mt. Fuji beyond the city" },
      },
    ],
    media: {"heading": {"ja": "動画で見る都内からの富士山", "en": "Mt. Fuji from Ota in motion"}, "videos": [{"kind": "youtube", "id": "hsvnwjJ7oAc", "url": "https://www.youtube.com/watch?v=hsvnwjJ7oAc", "title": {"ja": "東京の街並み越しの富士山", "en": "Mt. Fuji above the Tokyo rooftops"}, "date": "2026-11-30"}]},
    references: [REFERENCES.weatherFuji, REFERENCES.otaFujiEarlyMorning],
    map: { lat: 35.360625, lng: 138.727363, ja: "富士山（大田区付近からの遠望対象）", en: "Mt. Fuji, viewed from around Ota" },
    viewpoint: { lat: 35.600575, lng: 139.734265 },
  },
  {
    "id": "yatsuyama-bridge",
    "category": "curious",
    "ja": {
      "name": "八ツ山橋",
      "area": "品川 → 新横浜",
      "hook": "白い新橋と緑の旧鉄橋。",
      "story": "品川発車直後、E席側の頭上に京急の新旧鉄橋。初代ゴジラが現れた八ツ山橋のすぐそばです。"
    },
    "pageHeading": {
      "ja": "品川を出てすぐ、ゴジラゆかりの八ツ山橋",
      "en": "Yatsuyama Bridge, just beyond Shinagawa"
    },
    "pageHeadingChunks": {
      "ja": [
        "品川を出てすぐ、",
        "ゴジラゆかりの八ツ山橋"
      ],
      "en": [
        "Yatsuyama Bridge,",
        "just beyond Shinagawa"
      ]
    },
    "sectionHeading": {
      "ja": "初代ゴジラが東京に現れた場所",
      "en": "Where the original Godzilla came ashore"
    },
    "pageStory": {
      "ja": "初代『ゴジラ』（1954）で、東京湾から現れたゴジラが東京の陸に初めて姿を見せたのが、品川の八ツ山橋東詰付近です。この一帯は、ゴジラが列車を襲う場面へとつながります。いまも道路橋の上から、品川駅へ続く何本もの線路を見下ろせます。\n\n『シン・ゴジラ』（2016）でも、八ツ山橋の向こうにゴジラが姿を現します。品川を出た新幹線は映画ゆかりの橋のそばを通り、その数分後には、同作で戦いの舞台となった多摩川の丸子橋が見えてきます。",
      "en": "In Godzilla (1954), the monster emerges from Tokyo Bay and first appears on Japan’s mainland near the east end of the Yatsuyama road bridge. The scene leads into the attack on a train. From the road bridge today, you can look down over the tracks approaching Shinagawa Station.\n\nGodzilla appears beyond the bridge again in Shin Godzilla (2016). A few minutes after the Shinkansen passes Yatsuyama, look for Maruko Bridge on the Tama River, another setting in the film."
    },
    "pageStoryAnchor": "godzilla",
    "explainer": {
      "heading": {
        "ja": "頭上に重なる、新旧二つの鉄橋",
        "en": "Two generations of railway bridges overhead"
      },
      "ja": [
        "下り新幹線が品川駅を出て最初に入る八ツ山トンネル。その直前に、E席側の頭上を白いトラス橋が斜めに横切ります。この白い橋は、京急本線の新しい八ツ山跨線々路橋（八ツ山橋りょう）です。",
        "白い新トラスのすぐ奥に並ぶ緑色の鉄橋は1933年に開通し、現在の京急線が通る橋です。線路が新しい橋へ切り替わるまで、新旧二世代の鉄橋が重なる姿を見られます。"
      ],
      "en": [
        "Just before the train enters Yatsuyama Tunnel after leaving Shinagawa toward Shin-Osaka, a white truss crosses overhead at an angle on the Seat E side. It is the new Keikyu railway bridge at Yatsuyama.",
        "The green railway bridge beyond it opened in 1933 and still carries Keikyu trains. Until the tracks switch to the new bridge, both generations of trusses are visible together."
      ]
    },
    "pageChapters": [
      {
        "id": "bridges",
        "kind": "background",
        "heading": {
          "ja": "名前の似た｜三つの橋",
          "en": "Three bridges with similar names"
        },
        "paragraphs": {
          "ja": [
            "八ツ山橋は、1872年の鉄道開業時に、東海道と線路を立体交差させるために架けられた道路橋です。日本で最初期の跨線橋の一つで、現在の萌黄色の橋は1985年に架け替えられた4代目。JR品川駅から徒歩約9分、京急の北品川駅から約4分です。",
            "新八ツ山橋も道路橋で、八ツ山橋のすぐ南側に並びます。第一京浜（国道15号）が通り、箱根駅伝の選手もここを走ります。",
            "写真の主役は、京急本線の八ツ山跨線々路橋です。京急の線路がJR在来線や東海道新幹線を斜めにまたぎます。品川駅周辺の連続立体交差事業で、緑色の旧橋のそばに白い新しい橋が架けられました。"
          ],
          "en": [
            "The Yatsuyama road bridge carried the old Tokaido across the railway when it opened in 1872, making it one of Japan’s earliest railway overpasses. The pale green bridge today is the fourth, built in 1985. It is about nine minutes on foot from JR Shinagawa Station and four minutes from Keikyu Kita-shinagawa Station.",
            "Shin-Yatsuyama Bridge is a road bridge just to its south. It carries National Route 15, the Daiichi Keihin road, and is on the Hakone Ekiden relay route.",
            "The photos show the Keikyu railway bridge, which crosses the JR tracks and the Tokaido Shinkansen at an angle. The white truss was built beside the green one as part of the project to separate road and rail traffic around Shinagawa."
          ]
        }
      },
      {
        "id": "construction",
        "kind": "background",
        "heading": {
          "ja": "約3,300トンを｜曲線に沿って送り出す",
          "en": "Launching 3,300 tonnes around a curve"
        },
        "paragraphs": {
          "ja": [
            "本設トラスの支間は99.5m。前後の仮設トラスなどを合わせた送り出し時の構造物は、全長約233m、総重量約3,300トンに達しました。",
            "営業中のJR線の上で、大型クレーンの設置場所を確保しにくいため、品川駅側で組み立てた桁を曲線に沿って少しずつ先へ進める「送り出し工法」が使われました。仮設トラスが先に線路の上へ伸び、その後に列車が通る本設トラスが続きます。",
            "最初の送り出しは2026年2月23日の未明。9月に11回目が完了しました。送り出しの後は仮設トラスを取り外し、本設トラスを回して位置を合わせ、降ろして据え付ける工程です。"
          ],
          "en": [
            "The span between the supports of the permanent truss is 99.5 metres. With temporary trusses and other equipment at both ends, the structure moved during installation was about 233 metres long and weighed around 3,300 tonnes.",
            "There was little room for a large crane over the busy JR lines. The bridge was assembled on the Shinagawa side and launched in stages along a curved path. Temporary trusses reached across the tracks first, followed by the permanent span.",
            "The first launch took place before dawn on February 23, 2026. The eleventh was completed in September. After launching, the temporary trusses are removed and the permanent span is rotated into position, lowered and set on its supports."
          ]
        }
      }
    ],
    "routeNote": {
      "ja": "下りは品川を動き出したら、E席側の窓を少し見上げて待ちましょう。上りは品川駅に着く少し前、八ツ山トンネルを出た直後が目印です。",
      "en": "Toward Shin-Osaka, look slightly up from Seat E as soon as the train leaves Shinagawa. Toward Tokyo, use the same seat side just after emerging from Yatsuyama Tunnel, shortly before Shinagawa."
    },
    "minutesFromTokyo": 7.5,
    "durationSec": 3,
    "side": "E",
    "map": {
      "lat": 35.624848,
      "lng": 139.738711,
      "ja": "京急 八ツ山跨線々路橋",
      "en": "Keikyu railway bridge at Yatsuyama"
    },
    "viewpoint": {
      "lat": 35.624783,
      "lng": 139.739063
    },
    "pageFacts": {
      "timing": {
        "ja": "下りは品川発車直後（東京発のぞみで約7分半が目安）",
        "en": "Just after Shinagawa toward Shin-Osaka (around 7½ minutes from Tokyo)"
      },
      "visibilityNote": {
        "ja": "下りは八ツ山トンネルに入る直前",
        "en": "Just before Yatsuyama Tunnel toward Shin-Osaka"
      }
    },
    "image": "images/yatsuyama-bridge_new-and-old_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "note": {
        "ja": "白い新トラスの奥に、緑色の旧鉄橋が重なる",
        "en": "The old green truss behind the new white span."
      },
      "en": "michikusa"
    },
    "photos": [
      {
        "src": "images/20261010_yatsuyama-bridge_new-truss_michikusa.jpg",
        "alt": {
          "ja": "白い新トラス橋と送り出し工事の仮設トラス",
          "en": "The white permanent span beside a temporary launching truss"
        },
        "note": {
          "ja": "白い新トラス橋と工事用の仮設トラス",
          "en": "The white truss with temporary launching steelwork"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        }
      },
      {
        "src": "images/20261010_yatsuyama-bridge_old-truss_michikusa.jpg",
        "alt": {
          "ja": "青空を背景に架かる1933年の緑色の京急旧鉄橋",
          "en": "The green Keikyu railway truss that opened in 1933"
        },
        "note": {
          "ja": "1933年に開通した緑色の京急旧鉄橋",
          "en": "The old green Keikyu railway bridge"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        }
      },
      {
        "src": "images/20261010_yatsuyama-bridge_construction_michikusa.jpg",
        "alt": {
          "ja": "品川駅側の送り出し用仮設トラスとクレーン",
          "en": "Launching steelwork and a crane on the Shinagawa side"
        },
        "note": {
          "ja": "品川駅側に組まれた仮設トラスとクレーン",
          "en": "Temporary launching truss and crane on the Shinagawa side"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        }
      }
    ],
    "references": [
      {
        "label": {
          "ja": "品川区フィルムコミッション：初代ゴジラの上陸地点",
          "en": "Shinagawa Film Commission: the original Godzilla landing site (Japanese)"
        },
        "url": "https://shinagawa-kanko.or.jp/location/contents/2018_0627_52/"
      },
      {
        "label": {
          "ja": "しながわ観光協会：八ツ山橋の歴史とアクセス",
          "en": "Shinagawa Tourism Association: Yatsuyama Bridge (Japanese)"
        },
        "url": "https://shinagawa-kanko.or.jp/spot/yatsuyamabashi/"
      },
      {
        "label": {
          "ja": "しながわ観光協会：『シン・ゴジラ』と八ツ山橋",
          "en": "Shinagawa Tourism Association: Yatsuyama Bridge and Shin Godzilla (Japanese)"
        },
        "url": "https://shinagawa-kanko.or.jp/location/contents/sanpo_funadamari/"
      },
      {
        "label": {
          "ja": "土木学会：1933年開通の八ツ山跨線線路橋",
          "en": "Japan Society of Civil Engineers: the 1933 Keikyu railway bridge (Japanese)"
        },
        "url": "https://www.library-jsce.jp/archives/jscelib/committee/2003/bridge/T5-134.htm"
      },
      {
        "label": {
          "ja": "京急電鉄：八ツ山工区の工事進捗",
          "en": "Keikyu: construction progress at Yatsuyama (Japanese)"
        },
        "url": "https://www.keikyu.co.jp/shinagawarittaikousa/progress.html"
      },
      {
        "label": {
          "ja": "京急電鉄：送り出しから据え付けまで（PDF）",
          "en": "Keikyu: how the bridge was launched and installed (Japanese PDF)"
        },
        "url": "https://www.keikyu.co.jp/visit/magazine/pdf/nagisa657.pdf"
      },
      {
        "label": {
          "ja": "東京都：八ツ山跨線々路橋の架設",
          "en": "Tokyo Metropolitan Government: installation of the Keikyu railway bridge (Japanese)"
        },
        "url": "https://www.metro.tokyo.lg.jp/information/press/2026/02/2026022506"
      }
    ],
    "icon": "🌉",
    "confidence": "verified",
    "scene": "city",
    "visibleWhenCloudy": true,
    "en": {
      "name": "Yatsuyama Bridge",
      "area": "Shinagawa to Shin-Yokohama",
      "hook": "Two railway bridges overhead.",
      "story": "Look up from Seat E after Shinagawa for two Keikyu bridges near Godzilla’s original landing site."
    },
    "pageTitle": {
      "ja": "八ツ山橋は新幹線から見える？品川・ゴジラゆかりの車窓 | 新幹線の窓",
      "en": "Yatsuyama Bridge from the Shinkansen | Shinagawa and Godzilla"
    },
    "metaDescription": {
      "ja": "品川発車直後、E席側に重なる京急の新旧鉄橋。初代『ゴジラ』ゆかりの八ツ山橋、国道15号の新八ツ山橋、京急の鉄橋の違いと、送り出し工事を写真と地図で紹介します。",
      "en": "See the old green and new white Keikyu bridges from Seat E just after Shinagawa. Find the original Godzilla landmark, a map and the story behind the new truss."
    }
  },
  {
    "id": "maruko-bridge",
    "icon": "🌉",
    "ja": {
      "name": "丸子橋",
      "area": "品川 → 新横浜（多摩川付近）",
      "hook": "多摩川に、青いアーチ橋。",
      "story": "品川を過ぎて新横浜へ向かう途中、多摩川を渡る前後でE席側に青いアーチの丸子橋があらわれます。東京都大田区田園調布本町と、川崎市中原区上丸子八幡町を結ぶ中原街道の橋で、東京のビル街から一気に川の景色に切り替わる序盤の小さな節目です。現在の橋は2000年に架け替えられた2代目で、青く塗られたブレースドリブ・タイドアーチ橋という珍しい形式。丸子橋を含む多摩川沿いは、映画『シン・ゴジラ』にも登場する風景です。橋のすぐ手前（多摩川台）には亀甲山古墳を含む多摩川台古墳群の緑が広がり、都心近郊とは思えない古代の面影が重なります。"
    },
    "en": {
      "name": "Maruko Bridge",
      "area": "Shinagawa → Shin-Yokohama, near the Tama River",
      "hook": "A blue arch over the Tama River.",
      "story": "After Shinagawa, as the train heads toward Shin-Yokohama, the blue-painted arch of Maruko Bridge comes into view on the Seat E side as you cross the Tama River. Carrying the Nakahara Kaido road, the bridge links Denenchofu-honmachi in Ota, Tokyo with Kami-Maruko in Nakahara, Kawasaki. It marks a small early turning point in the ride, where central Tokyo suddenly becomes river scenery. The current bridge is a second-generation braced-rib tied-arch bridge, rebuilt in 2000 and unusual in Japan. The Tama River landscape around Maruko Bridge also appears in Shin Godzilla. Just before the bridge on the Tokyo side rises the green of Tamagawadai Park, home to the Kamenokoyama Kofun and several other early tumuli — an ancient presence you rarely expect this close to central Tokyo."
    },
    "pageTitle": {
      "ja": "新幹線から見える丸子橋｜多摩川の青いアーチ橋 | 新幹線の窓",
      "en": "Maruko Bridge from the Shinkansen | Blue Arch over the Tama River"
    },
    "pageHeading": {
      "ja": "多摩川を渡る合図——青いアーチの丸子橋",
      "en": "A blue arch over the Tama: Maruko Bridge"
    },
    "pageHeadingChunks": {
      "ja": [
        "多摩川を渡る合図——",
        "青いアーチの丸子橋"
      ],
      "en": [
        "A blue arch over the Tama:",
        "Maruko Bridge"
      ]
    },
    "metaDescription": {
      "ja": "新幹線が多摩川を渡る前後、E席側に見える青いアーチ橋が丸子橋。中原街道の道路橋で、映画『シン・ゴジラ』のロケ地としても知られる橋の由来、アーチの構造、周辺の多摩川台古墳群まで紹介します。",
      "en": "As the Shinkansen crosses the Tama River, the blue arch on the Seat E side is Maruko Bridge — a Nakahara Kaido road crossing between Ota, Tokyo and Kawasaki. Learn its history, its unusual arch design, its Shin Godzilla connection, and the ancient tumuli beside it."
    },
    "sectionHeading": {
      "ja": "この青いアーチ橋は何？",
      "en": "What is this blue arch bridge?"
    },
    "pageStory": {
      "ja": "丸子橋は多摩川の下流にかかる中原街道の道路橋で、東京都大田区田園調布本町側と、川崎市中原区上丸子八幡町側を結んでいます。最初の橋は1935年（昭和10年）に開通しました。歩道と車道を備えた鋼製アーチ橋で、多摩川下流の代表的な橋のひとつとして70年近く使われ続けたのち、老朽化と交通量増加に対応するため2000年に2代目が架け替え竣工しました。現在の橋は青色に塗られたブレースドリブ・タイドアーチ橋という珍しい形式で、初代の姿を意識した意匠のバランスが評価されています。",
      "en": "Maruko Bridge is a Nakahara Kaido road crossing over the lower Tama River, linking Denenchofu-honmachi in Ota, Tokyo with Kami-Maruko in Nakahara, Kawasaki. The first bridge opened in 1935 and served central-Tokyo traffic for nearly seventy years. Rising traffic and age eventually required replacement, and the current second-generation bridge was completed in 2000 as a braced-rib tied-arch bridge — an unusual form in Japan. Painted a distinctive blue, its design deliberately echoes the original's silhouette."
    },
    "explainer": {
      "heading": {
        "ja": "青いアーチと、周辺のもう一つの顔",
        "en": "The blue arch and a second, older face of the area"
      },
      "ja": [
        "現在の丸子橋のアーチは、上向きに湾曲した主構と斜めに交差する副材（ブレース）を組んだ「ブレースドリブ・タイドアーチ」と呼ばれる形式です。全長は約400m、中央のアーチ支間が160m以上あります。青いカラーリングは、多摩川の水色と河川敷の緑に合わせて選ばれたと言われ、対岸の武蔵小杉のタワマン群と対比する形で、都心通勤路の景観アイコンにもなっています。",
        "橋の東京側の手前、多摩川台には多摩川台公園と多摩川台古墳群があります。中でも亀甲山古墳（かめのこやまこふん）は4世紀後半に築かれた前方後円墳で、国指定史跡。都心近郊とは思えない緑の丘陵と、その中に眠る大型古墳の存在は、車窓から見えるコンクリートと川面の風景に「意外な深い時間」を差し込んでくれます。",
        "丸子橋を含む多摩川沿いは、映画『シン・ゴジラ』にも登場する風景です。テレビドラマやドキュメンタリーの撮影も多く、東急東横線の多摩川鉄橋・武蔵小杉の高層ビル群と組み合わせて撮られる、川崎・大田の代表的な都市景観のひとつです。"
      ],
      "en": [
        "The current arch is what engineers call a braced-rib tied-arch — a curved main rib stiffened by diagonal cross-bracing. It is roughly 400 meters long, with a central arch span of over 160 meters. The blue color was chosen to blend with the Tama River's water and the riverside greenery, and today it forms a visual counterpart to the tall towers of Musashi-Kosugi rising on the opposite bank.",
        "Just before the bridge on the Tokyo side lies Tamagawadai Park and the Tamagawadai kofun cluster. Its centerpiece, Kamenokoyama Kofun, is a keyhole-shaped tumulus built in the late 4th century and designated a National Historic Site. Finding a wooded ridge with a large ancient tumulus this close to central Tokyo adds an unexpectedly deep layer of time to a view otherwise dominated by concrete and river.",
        "The Tama River landscape around Maruko Bridge also appears in Shin Godzilla (2016). Together with the Tokyu Toyoko Line's Tama River bridge and the Musashi-Kosugi high-rises, it is one of the most recognizable urban river scenes on the Kawasaki-Ota border."
      ]
    },
    "guideHighlight": {
      "ja": "多摩川を渡る少し前、E席側の遠くに青いアーチの輪郭を探してください。渡り始める瞬間から、川面と橋、その先に武蔵小杉のタワマン群という都市景観がまとまって窓に入ります。多摩川を渡り終える前に、東京側の亀甲山古墳の緑もちらりと見えます。夜は橋の照明が川面に長く伸び、タワマンの窓明かりと合わせて、昼とはまったく違う光の景色になります。",
      "en": "Just before the train crosses the Tama, look far off on the Seat E side for the blue arch. The moment you start crossing, the river surface, the arch itself, and the Musashi-Kosugi towers beyond come into the window as a single urban composition. If you glance back toward Tokyo just before finishing the crossing, you can catch the wooded hill of Kamenokoyama Kofun too. At night the bridge lights stretch out across the water and combine with the lit windows of the towers, making a completely different scene from the daytime one."
    },
    "routeNote": {
      "ja": "東京から新大阪方面へ向かう場合は、品川を出て多摩川を渡る直前、E席・山側の窓を見てください。新大阪から東京方面へ向かう場合は、新横浜を出て多摩川を渡り始める直前がタイミングで、同じくE席側に青い丸子橋が見えます。",
      "en": "From Tokyo toward Shin-Osaka, watch the right-hand window (Seat E) just before crossing the Tama River after Shinagawa. From Shin-Osaka toward Tokyo, look for the blue arch on the same Seat E side just as the train starts crossing the Tama River after leaving Shin-Yokohama."
    },
    "minutesFromTokyo": 13,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 3,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "bay",
    "image": "images/20250531_maruko_bridge_letus10.jpg",
    "photoCredit": {
      "ja": "新幹線の車窓から",
      "en": "Shinkansen window blog",
      "date": "2025-05-31",
      "url": "https://cotetu.seesaa.net/article/515810649.html",
      "note": {
        "ja": "多摩川に架かるライトブルーのアーチ",
        "en": "A light-blue arch spanning the Tama River."
      }
    },
    "photos": [
      {
        "src": "images/20260704_maruko_bridge_1_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える丸子橋",
          "en": "Maruko Bridge from Seat E on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-04",
        "note": {
          "ja": "新幹線から見える丸子橋の全景",
          "en": "A wide view of Maruko Bridge from the Shinkansen"
        }
      },
      {
        "src": "images/20260712_maruko_bridge_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える丸子橋",
          "en": "Maruko Bridge from Seat E on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "多摩川にかかる青いアーチ橋",
          "en": "The blue arch bridge over the Tama River"
        }
      },
      {
        "src": "images/20260704_maruko_bridge_2_michikusa.jpg",
        "alt": {
          "ja": "多摩川越しに見える丸子橋",
          "en": "Maruko Bridge seen across the Tama River"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-04",
        "note": {
          "ja": "多摩川と河川敷越しに見える丸子橋",
          "en": "Maruko Bridge beyond the Tama River and riverside fields"
        }
      },
      {
        "src": "images/20260629_2320_maruko_bridge_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の新幹線から見える丸子橋付近",
          "en": "Around Maruko Bridge at night from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "夜の多摩川に続く橋の灯り",
          "en": "Bridge lights stretching across the night Tama River"
        }
      },
      {
        "src": "images/20260924_maruko-bridge_cp0162_michikusa.jpg",
        "alt": {
          "ja": "丸子橋と多摩川沿いのゴルフ練習場",
          "en": "Maruko Bridge and the golf practice area beside the Tama River"
        },
        "note": {
          "ja": "丸子橋と多摩川沿いのゴルフ練習場",
          "en": "Maruko Bridge and the golf practice area beside the Tama River"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24"
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見る丸子橋",
        "en": "Maruko Bridge in motion"
      },
      "description": {
        "ja": "多摩川を渡る前後の丸子橋と周辺の車窓を、投稿動画でも確かめられます。",
        "en": "See Maruko Bridge and the surrounding Tama River window view in motion."
      },
      "videos": [
        {
          "kind": "x",
          "url": "https://x.com/michikusatravel/status/2087327217852502514",
          "handle": "@michikusatravel",
          "accessibleTitle": {
            "ja": "丸子橋のX動画",
            "en": "X video of Maruko Bridge"
          },
          "fallbackText": {
            "ja": "多摩川と丸子橋を通過する車窓動画",
            "en": "Window video passing the Tama River and Maruko Bridge"
          }
        },
        {
          "kind": "x",
          "url": "https://x.com/michikusatravel/status/2087321985542226423",
          "handle": "@michikusatravel",
          "accessibleTitle": {
            "ja": "丸子橋のX動画 2",
            "en": "Second X video of Maruko Bridge"
          },
          "fallbackText": {
            "ja": "新幹線から見る丸子橋の車窓動画",
            "en": "Maruko Bridge from the Shinkansen window"
          }
        },
        {
          "kind": "x",
          "url": "https://x.com/michikusatravel/status/2087324649671807155",
          "handle": "@michikusatravel",
          "accessibleTitle": {
            "ja": "丸子橋のX動画 3",
            "en": "Third X video of Maruko Bridge"
          },
          "fallbackText": {
            "ja": "丸子橋と多摩川の車窓動画",
            "en": "Maruko Bridge and the Tama River from the train"
          }
        }
      ],
      "platformNote": {
        "ja": "動画はX・YouTubeの公式埋め込みを利用しています。",
        "en": "These videos use official X and YouTube embeds."
      }
    },
    "references": [
      {
        "label": {
          "ja": "Wikipedia: 丸子橋",
          "en": "Wikipedia: Maruko Bridge (Japanese only)"
        },
        "url": "https://ja.wikipedia.org/wiki/%E4%B8%B8%E5%AD%90%E6%A9%8B"
      },
      {
        "label": {
          "ja": "大田区: 亀甲山古墳（多摩川台古墳群）",
          "en": "Ota City: Kamenokoyama Kofun (Tamagawadai kofun group) (Japanese only)"
        },
        "url": "https://www.city.ota.tokyo.jp/seikatsu/rekishitobunka/bunkazai/1shitei_shiseki/kounotoritukougouryou.html"
      },
      {
        "label": {
          "ja": "新幹線の車窓から: 丸子橋車窓記事",
          "en": "Shinkansen window blog: Maruko Bridge window article (Japanese only)"
        },
        "url": "https://cotetu.seesaa.net/article/515810649.html"
      }
    ],
    "map": {
      "lat": 35.58537,
      "lng": 139.66883,
      "ja": "丸子橋 多摩川",
      "en": "Maruko Bridge Tama River"
    },
    "viewpoint": {
      "lat": 35.581074,
      "lng": 139.670656
    }
  },
  {
    id: "musashi-kosugi-towers",
    icon: "🏙️",
    ja: { name: "武蔵小杉のタワマン群", area: "品川 → 新横浜（武蔵小杉付近）", hook: "川を越えた、塔の街。", story: "東京から新大阪へ向かうと、丸子橋で多摩川を渡ってすぐ、E席側に武蔵小杉のタワーマンション群が壁のように立ち上がります。もともとは工場跡地だった一帯に、2000年代後半から次々と超高層マンションが建ち、今では駅周辺だけで20棟以上、住宅系タワーが並ぶ日本有数の集積地になりました。名所というより、首都圏の変化そのものを短い車窓に凝縮した景色です。昼は建物の高さが、夜は積み上がった窓明かりが印象に残ります。" },
    en: { name: "Musashi-Kosugi Towers", area: "Shinagawa → Shin-Yokohama, around Musashi-Kosugi", hook: "A wall of towers after the river.", story: "Heading from Tokyo toward Shin-Osaka, just after Maruko Bridge crosses the Tama River, a wall of Musashi-Kosugi high-rises rises on the Seat E side. Built mostly since the late 2000s on former factory land, over twenty residential and mixed-use towers now cluster around the station — one of Japan's densest concentrations of tall apartment buildings. It is not a classic landmark but a compact record of how Greater Tokyo has changed. By day the sheer height stands out; at night, the stacked window lights do." },
    pageTitle: {
      ja: "武蔵小杉のタワマン群｜新幹線から見える再開発の街 | 新幹線の窓",
      en: "Musashi-Kosugi Towers from the Shinkansen | Kawasaki's New Skyline",
    },
    pageHeading: {
      ja: "多摩川を越えたら、塔の街——武蔵小杉のタワマン群",
      en: "After the Tama River: a whole city of towers at Musashi-Kosugi",
    },
    pageHeadingChunks: {
      ja: ["多摩川を越えたら、塔の街——", "武蔵小杉のタワマン群"],
      en: ["After the Tama River:", "a whole city of towers at Musashi-Kosugi"],
    },
    metaDescription: {
      ja: "新幹線のE席側、多摩川を越えたすぐに現れる武蔵小杉のタワーマンション群。再開発の経緯、なぜ武蔵小杉に集中したのか、いま何棟あるのかを、車窓の見つけ方と合わせて紹介します。",
      en: "Right after crossing the Tama River, a wall of Musashi-Kosugi high-rises appears from Seat E on the Shinkansen. Learn how this redevelopment happened, why it concentrated at Kosugi, and how to spot it from the train.",
    },
    sectionHeading: {
      ja: "この塔の街は、いつからできた？",
      en: "When did this city of towers appear?",
    },
    pageStory: {
      ja: "東海道新幹線が多摩川を渡ってすぐ、E席側に迫るのが武蔵小杉のタワーマンション群です。ここは川崎市中原区。もともとはNEC、三菱ふそう、日本電気硝子など大企業の工場や社宅が広がっていた地区でした。2000年代に入って生産機能が郊外や海外へ移転すると、大規模な用地転換が始まり、川崎市の「小杉駅周辺再開発」計画に沿って、住宅・オフィス・商業を積み上げた超高層タワーが次々に立ち上がっていきました。新幹線から見えるのは、その再開発が完成後に描いた新しいスカイラインそのものです。",
      en: "Right after the Shinkansen crosses the Tama River, the Musashi-Kosugi high-rises come into view on the Seat E side. This is Nakahara Ward, Kawasaki City. The area was once filled with factories and company housing of major manufacturers such as NEC, Mitsubishi Fuso and Nippon Electric Glass. When those production functions moved to the suburbs or overseas in the 2000s, large plots of land opened up for redevelopment. Following Kawasaki City's plan for the Kosugi Station area, tall towers combining housing, offices and shops were built one after another. What you see from the train is the skyline this redevelopment produced.",
    },
    explainer: {
      heading: { ja: "なぜ武蔵小杉に、これだけ集まった？", en: "Why did so many towers concentrate at Musashi-Kosugi?" },
      ja: [
        "武蔵小杉駅は、JR南武線・横須賀線・湘南新宿ライン・東急東横線・目黒線が交わる交通結節点です。品川・東京・渋谷・新宿・横浜のいずれへも20〜30分圏で出られる位置にあり、東京都心・横浜の両方に通勤できる立地は、超高層マンションの需要を強く後押ししました。2010年に横須賀線武蔵小杉駅が新設されたことで交通利便がさらに底上げされ、再開発と入居のペースを一気に加速させたと言われます。",
        "供給側の条件も揃っていました。駅の南側・北側には広い工場跡地がまとまって残っており、大街区での一体的な計画開発がしやすかったこと。川崎市が容積率緩和や公開空地を組み合わせた再開発制度を活用したこと。結果として、2008年以降だけで住宅系・オフィス系を合わせて20棟以上のタワーが集積し、いまも住宅系の超高層計画が続いています。新幹線の窓から見える「塔の街」は、そのまま平成後期〜令和の都市計画の縮図です。",
        "課題も知られています。学校・保育・鉄道の混雑、2019年台風19号での多摩川氾濫による内水被害など、超高層集積の副作用は都市計画上の教材にもなりました。車窓で見えるまばゆいスカイラインの背後には、そうした議論と対策の積み重ねがあります。",
      ],
      en: [
        "Musashi-Kosugi Station is a hub where JR Nambu, Yokosuka, Shonan-Shinjuku, and the Tokyu Toyoko and Meguro lines meet. From here, Shinagawa, Tokyo, Shibuya, Shinjuku and Yokohama are all reachable in 20 to 30 minutes, making the area attractive to commuters bound for both central Tokyo and Yokohama. The 2010 opening of the Yokosuka Line platform at Musashi-Kosugi further boosted access and clearly accelerated the pace of new construction and move-ins.",
        "Supply-side conditions aligned too. Large, contiguous factory sites remained on both the north and south sides of the station, making unified large-block planning possible. Kawasaki City used redevelopment schemes that combined higher floor-area ratios with public open space. As a result, since 2008 more than twenty residential and office high-rises have been added, with more still under way. The skyline you see from the Shinkansen is, in effect, a compact picture of Japanese late-Heisei-to-Reiwa urban planning.",
        "The concentration has drawn known concerns as well: crowding on schools, childcare and trains, and flooding of low-lying areas during Typhoon Hagibis in 2019. The bright skyline hides an ongoing discussion about how to manage that scale. Knowing this makes the brief window view more interesting rather than less.",
      ],
    },
    guideHighlight: {
      ja: "新幹線が多摩川を渡り終える瞬間から、E席側の外を先に見ておくと迫力があります。多摩川の開けた空から、いきなり縦のスカイラインが立ち上がる切り替わりを楽しんでください。夜は窓明かりが層になって、都市の密度がいっそう強く見えます。",
      en: "The strongest moment is the second you finish crossing the Tama River. Look toward Seat E in advance and enjoy the sudden switch from open sky above the river to a vertical wall of towers. At night, the layered apartment lights show the sheer density even more clearly.",
    },
    minutesFromTokyo: 14, side: "E", category: "notable", confidence: "verified", durationSec: 8, spotting: "easy", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260804_musashi_kosugi_towers_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-08-04",
      note: { ja: "青空に映える武蔵小杉のタワマン群", en: "Musashi-Kosugi towers against a clear blue sky." },
    },
    photos: [
      {
        src: "images/20260704_musashi_kosugi_towers_1_michikusa.jpg",
        alt: { ja: "新幹線のE席側から見える武蔵小杉のタワマン群", en: "Musashi-Kosugi towers from Seat E on the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-04",
        note: { ja: "曇天に浮かぶ武蔵小杉のタワマン群", en: "Musashi-Kosugi towers rising through an overcast sky" },
      },
      {
        src: "images/20260712_musashi_kosugi_towers_michikusa.jpg",
        alt: { ja: "新幹線のE席側から見える武蔵小杉のタワマン群", en: "Musashi-Kosugi towers from Seat E on the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "多摩川を越えたあとに立ち上がる塔の街", en: "A vertical city rising after the Tama River" },
      },
      {
        src: "images/20260629_musashi_kosugi_towers_night_michikusa.jpg",
        timeOfDay: "night",
        alt: { ja: "夜の新幹線から見える武蔵小杉のタワマン群", en: "Musashi-Kosugi towers at night from the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-06-29",
        note: { ja: "夜は窓明かりが積み重なる街並みに変わる", en: "At night, stacked apartment lights change the view" },
      },
    ],
    references: [REFERENCES.musashiKosugiKawasaki, REFERENCES.musashiKosugiTowers],
    map: { lat: 35.57563, lng: 139.661659, ja: "武蔵小杉駅周辺のタワーマンション群", en: "Musashi-Kosugi high-rise cluster" },
    viewpoint: { lat: 35.575200, lng: 139.663058 },
  },
  {
    id: "putiputi-sign",
    photoSectionHeadingAboveGallery: true,
    photoSectionHeading: { ja: "昔と今、同じ場所の看板", en: "Earlier and current signs at the same location" },
    icon: "🫧",
    ja: { name: "プチプチの看板", area: "新横浜 → 小田原（大磯町付近）", hook: "プチプチ®の謎看板。", story: "新横浜から小田原へ向かう途中、A席側に見える、プチプチ®で知られるプチプチ株式会社（旧・川上産業）の看板です。現在は「私は誰でしょう」と問いかけるコピーとQRコードを掲げています。隣には727 COSMETICS看板も立っているため、少し幅を持って探してください。" },
    en: { name: "Who am I? Sign", area: "Shin-Yokohama → Odawara, around Oiso", hook: "Who am I?", story: "Between Shin-Yokohama and Odawara, a small mystery billboard on the Seat A side asks, 'Who am I?' There is also a QR code in the upper-right corner, but reading it from a Shinkansen window is realistically difficult. The billboard advertises Putiputi Co., Ltd., formerly Kawakami Sangyo, the maker of PUTIPUTI® bubble wrap. Beside it is the familiar 727 COSMETICS sign, so start watching with a little margin." },
    pageTitle: {
      ja: "プチプチの看板｜「私は誰でしょう？」が新幹線から見える場所と席側 | 新幹線の窓",
      en: "Who am I? Sign: A Mystery Shinkansen Billboard | Shinkansen Window",
    },
    pageHeading: {
      ja: "プチプチの看板",
      en: "Where is the “Who am I?” billboard seen from the Shinkansen?",
    },
    pageHeadingChunks: {
      ja: ["プチプチの看板", "「私は誰でしょう？」"],
      en: ["Where is the “Who am I?” billboard", "seen from the Shinkansen?"],
    },
    metaDescription: {
      ja: "新幹線の「私は誰でしょう」看板は、プチプチ株式会社（旧・川上産業）の広告。大磯町のA席側で見える場所を、以前のプチプチ看板と2026年の車窓写真で見比べられます。",
      en: "The 'Who am I?' billboard near Oiso advertises Putiputi Co., Ltd., maker of PUTIPUTI® bubble wrap. Learn where to look from Seat A and compare earlier and current signs in window photographs.",
    },
    sectionHeading: {
      ja: "プチプチの看板とは？",
      en: "What is the 'Who am I?' sign?",
    },
    pageStory: {
      ja: "この看板は、東京から小田原方面へ向かう新幹線のA席側、大磯町寺坂の農地に立つ、プチプチ®で知られるプチプチ株式会社（旧・川上産業株式会社）の広告です。以前は水色の気泡のイラストと商品名を大きく掲げていましたが、2025年頃から「私は誰でしょう」というコピーとQRコードだけのデザインに変わりました。川上産業は2026年10月1日付で社名を「プチプチ株式会社」へ変更しました。同じ場所の新旧写真から、車窓の看板の変化を見比べられます。",
      en: "This billboard is one of several roadside signs standing on farmland at Terasaka in Oiso, on the Seat A side of the Shinkansen as it heads from Tokyo toward Odawara. The billboard advertises Putiputi Co., Ltd., formerly Kawakami Sangyo, the maker of PUTIPUTI® bubble wrap. Earlier signs showed pale-blue bubbles and the product name against the green fields. Around 2025 the sign was replaced with the current 'Who am I?' copy and a QR code alone — a deliberately anonymous look that has attracted online curiosity: what is this? Kawakami Sangyo changed its company name to Putiputi Co., Ltd on October 1, 2026. The photographs show how the sign at this same location has changed.",
    },
    explainer: {
      heading: { ja: "背景と楽しみ方", en: "The backstory and how to enjoy it" },
      ja: [
        "「プチプチ®」は、川上産業が1968年に日本で製造・発売を始めた気泡緩衝材の登録商標で、透明で気泡が並んだあの梱包材の代名詞として親しまれています。海外では bubble wrap が一般名詞ですが、日本語では商品名の『プチプチ』の方が生活語として定着しました。同社は長年ユーモアのある広告展開でも知られ、新幹線沿線のこの看板も、そのブランドコミュニケーションの一環として置かれていました。",
        "現在の「私は誰でしょう」看板は、あえて広告主を明示せず、QRコードでのアクセスに委ねる仕掛けです。新幹線の速度では車内からQRコードを読み取るのはほぼ不可能なので、実質的には「あの看板は何？」と気になった人が家に帰って調べる、という体験そのものが広告になっています。",
        "ページ内には、以前のプチプチ看板と現在の「私は誰でしょう」看板の両方の写真を掲載しています。看板そのものには広告主名が大きく出ていませんが、出稿しているのはプチプチ株式会社（旧・川上産業）です。同社は2026年10月1日付で社名を変更しました。以前の看板と現在の表示を、同じ場所の写真で見比べてみてください。",
        "この看板の隣には、白地に大きく数字を掲げた727 COSMETICSの看板も立っています。727看板はここだけでなく、東海道新幹線沿線の各地に繰り返し現れます。数字の由来と確認した設置場所は、この説明の下にある「727看板コレクション」にまとめています。",
      ],
      en: [
        "'PUTIPUTI®' is Kawakami Sangyo's registered trademark for the clear, air-bubble packaging material it began producing in Japan in 1968; it is the everyday Japanese word for what English speakers call bubble wrap. In Japan, the brand name has become the general term for the product. Kawakami Sangyo has long run playful advertising, and its trackside sign here was part of that brand communication.",
        "The current 'Who am I?' sign deliberately hides the advertiser's name, leaving only a QR code. At Shinkansen speeds, actually scanning the code from the train is essentially impossible — so the sign works because the very act of wondering, 'what was that?' and looking it up later is the advertisement.",
        "Trackside billboards in Japan often change every few years, so recent riders and long-time regulars may remember the spot differently. The photo gallery below includes both the earlier PUTIPUTI sign and the current 'Who am I?' one, which advertises Putiputi Co., Ltd. Kawakami Sangyo changed its name to Putiputi Co., Ltd on October 1, 2026.",
      ],
    },
    guideHighlight: {
      ja: "相模川を渡り、E席側の丘に日向岡のカラフルな三角屋根が見えたら、すぐにA席側の田園の中を意識してください。「私は誰でしょう」と大きく書かれた白い看板と、右上にQRコードが並ぶ、少し不思議な広告が短い時間だけ現れます。すぐ隣には、おなじみの白い727 COSMETICS看板も立っています。",
      en: "After crossing the Sagami River, once the colorful triangular roofs of Hinataoka appear on the hillside on the Seat E side, turn straight to the farmland on the Seat A side. A white sign that reads 'Who am I?' in large Japanese, with a QR code in the upper right, appears briefly. The familiar white 727 COSMETICS sign stands right beside it.",
    },
    minutesFromTokyo: 27.5, side: "A", category: "curious", confidence: "verified", durationSec: 2, spotting: "hard", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260704_putiputi_sign_2_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-07-04",
      note: { ja: "のぞみ27号・A席側、東京11:12発、11:41撮影。2026年7月時点の謎看板", en: "Nozomi 27, Seat A side, Tokyo 11:12 departure, photographed at 11:41. The July 2026 mystery sign." },
    },
    photos: [
      {
        src: "images/20260704_putiputi_sign_1_michikusa.jpg",
        alt: { ja: "プチプチ系看板と727看板", en: "PUTIPUTI-like sign and a 727 sign" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-04",
        note: { ja: "A席側。となりにはおなじみの727 COSMETICS看板", en: "Seat A side. The familiar 727 COSMETICS sign sits next to it." },
      },
      {
        src: "images/20260712_who_am_i_sign_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える「私は誰でしょう」看板", en: "The 'Who am I?' sign from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "走行中はQRコードではなく、白い看板全体を目印に", en: "At speed, use the whole white sign as the marker rather than the QR code." },
      },
      {
        src: "images/20190127_putiputi_sign_putiputi0808.jpg",
        alt: { ja: "以前のプチプチ看板", en: "Earlier PUTIPUTI sign" },
        credit: { ja: "@PUTIPUTI_0808", en: "@PUTIPUTI_0808" },
        sourceUrl: "https://x.com/PUTIPUTI_0808/status/1089401678594433025",
        note: { ja: "川上産業（株）の公式アカウントより。以前の看板", en: "From Kawakami Sangyo's official account. Earlier sign." },
      },
    ],
    references: [
      REFERENCES.kawakamiSangyo,
      REFERENCES.kawakamiSangyoNameChange,
      {
        label: { ja: "OCEANS: プチプチの話", en: "OCEANS: Story of PUTIPUTI (Japanese only)" },
        url: {
          ja: "https://oceans.tokyo.jp/article/detail/30210",
          en: "https://www.putiputi.co.jp/en/products-en/3005",
        },
      },
    ],
    map: { lat: 35.321496, lng: 139.285829, ja: "私は誰でしょう看板付近（旧プチプチ看板付近）", en: "Who am I? sign area, former PUTIPUTI sign area" },
    viewpoint: { lat: 35.322233, lng: 139.285276 },
  },
  {
    id: "727-sign",
    icon: "7️⃣",
    ja: { name: "727 COSMETICS看板", area: "新横浜 → 小田原（藤沢市用田）", hook: "新幹線から見える、あの数字の看板。", story: "東海道新幹線の車窓で「あれは何？」と気になる、定番の野立て看板です。大阪の化粧品メーカー・セブンツーセブンの広告で、沿線各地に繰り返し現れます。藤沢市用田付近では、A席側に続けて現れます。ひとつ見つけたら、次はどこにあるか探して集めるのも楽しみのひとつ。数字の由来と確認した設置場所は、727看板コレクションで詳しく紹介します。" },
    en: { name: "727 Sign", area: "Shin-Yokohama → Odawara, Yoda in Fujisawa", hook: "A mysterious 727 in the fields.", story: "A white billboard bearing the large digits 727 appears in the fields around Yoda, Fujisawa. It advertises Seven Two Seven, an Osaka cosmetics maker. This representative point shows the 727 sign on its own, without another number sign beside it." },
    guideRoute: { ja: "727-collection.html", en: "en/spots/727-board.html" },
    stampAssetId: "727-board",
    minutesFromTokyo: 24, side: "A", category: "curious", confidence: "verified", durationSec: 2, spotting: "hard", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260820_727_board_yoda_solo_3x_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-08-20",
      note: { ja: "のぞみ99号・A席側、品川06:00発、06:18撮影。藤沢市用田付近（ズームして切り出し）", en: "Nozomi 99, Seat A side, Shinagawa 06:00 departure, photographed at 06:18 near Yoda, Fujisawa (zoomed crop)." },
    },
    photos: [
      {
        src: "images/20260820_727_board_yoda_kinuta_michikusa.jpg",
        alt: { ja: "きぬた歯科の黄色い看板と並ぶ藤沢市用田の727看板", en: "727 sign beside a yellow Kinuta Dental sign, Yoda, Fujisawa" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-20",
        note: { ja: "のぞみ99号・A席側、06:17撮影。用田のうち東京寄りの727看板。院長の顔が並ぶきぬた歯科の看板の隣", en: "Nozomi 99, Seat A side, photographed at 06:17. The Tokyo-side 727 sign at Yoda, beside Kinuta Dental's face sign." },
      },
      {
        src: "images/20260820_727_board_yoda_solo_michikusa.jpg",
        alt: { ja: "朝の田の向こうにひとつだけ立つ藤沢市用田の727看板", en: "A single 727 sign beyond the morning rice fields, Yoda, Fujisawa" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-20",
        note: { ja: "のぞみ99号・A席側、06:18撮影。車窓からの実際の見え方", en: "Nozomi 99, Seat A side, photographed at 06:18. How it actually looks from the window." },
      },
      {
        src: "images/20260629_727_board_2_2x_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える727 COSMETICS看板", en: "727 COSMETICS sign from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-06-29",
        note: { ja: "のぞみ99号・A席側、6:18撮影。用田付近のうち東京寄りの727看板。黄色い歯科看板の隣", en: "Nozomi 99, Seat A side, photographed at 6:18. The Tokyo-side 727 sign near Yoda, beside a yellow dental sign." },
      },
      {
        src: "images/20260629_727_board_1_4x_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える727 COSMETICS看板", en: "727 COSMETICS sign from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-06-29",
        note: { ja: "のぞみ99号・A席側、6:18撮影。藤沢市用田付近", en: "Nozomi 99, Seat A side, photographed at 6:18 near Yoda, Fujisawa." },
      },
    ],
    references: [REFERENCES.sevenTwoSevenNote, REFERENCES.sevenTwoSevenOfficial, REFERENCES.sevenTwoSevenHistory],
    map: { lat: 35.403564, lng: 139.405643, ja: "727 COSMETICS看板 藤沢市用田", en: "727 sign, Yoda Fujisawa" },
    viewpoint: { lat: 35.403022, lng: 139.405035 },
  },
  {
    id: "727-board",
    icon: "7️⃣",
    ja: { name: "きぬた歯科の248看板", area: "新横浜 → 小田原（藤沢市付近）", hook: "248は「ニシハチ」。", story: "新横浜を出て藤沢市葛原付近へ入ると、E席側の田園に黄色い「248」看板が現れます。248は「ニシハチ」と読み、西八王子のきぬた歯科を表す広告です。院長の顔写真の看板で知られるきぬた歯科が、車窓で有名な白い727 COSMETICS看板のすぐ隣に立てた、院長の顔と大きな「248」を並べた看板です。" },
    en: { name: "727 and 248 Signs", area: "Shin-Yokohama → Odawara, around Fujisawa", hook: "What are those numbers, and where?", story: "After Shin-Yokohama, white 727 COSMETICS billboards appear several times as the train enters Fujisawa. The representative point is around Kuzuhara, where a 727 sign stands on the Seat E side beside a yellow '248' sign. Farther toward Odawara, more 727 signs appear on the Seat A side around Yoda and nearby areas. 727 is an Osaka cosmetics maker; 248 advertises Kinuta Dental in Nishi-Hachioji." },
    pageTitle: {
      ja: "248看板とは？きぬた歯科の広告が新幹線から見える場所と席側 | 新幹線の窓",
      en: "727 and 248 Signs: Shinkansen Billboards Explained | Shinkansen Window",
    },
    pageHeading: {
      ja: "248看板とは？きぬた歯科の広告",
      en: "What are the 727 and 248 billboards seen from the Shinkansen?",
    },
    pageHeadingChunks: {
      ja: ["248看板とは？", "きぬた歯科の広告"],
      en: ["What are the 727 and 248 billboards", "seen from the Shinkansen?"],
    },
    metaDescription: {
      ja: "新幹線から見える黄色い248看板は、きぬた歯科の広告。藤沢市葛原のE席側で、727看板と並ぶ姿を車窓写真で確認できます。「ニシハチ」の意味、場所と見つけ方を紹介。",
      en: "A guide to the 727 and 248 billboards—the trackside signs seen from the Shinkansen—including what they advertise, where to find them, and which seat side to watch.",
    },
    pageStory: {
      ja: "東京から新大阪方面へ向かう場合は、新横浜を出て約8分後、藤沢市葛原付近でE席側を見てください。田園の中に黄色い248看板が現れ、白い727看板と並びます。248は「ニシハチ」と読む、きぬた歯科の広告です。このページでは黄色い248を主役として、数字の意味と見つけ方を案内します。",
      en: "Heading from Tokyo toward Shin-Osaka, start watching Seat E roughly eight minutes after Shin-Yokohama. Around Kuzuhara in Fujisawa, the white 727 billboard and yellow 248 billboard stand together in the fields; this is the representative point shown on the map. Farther toward Odawara, more 727 signs appear on Seat A around Yoda and beside the 'Who am I?' sign. Because 727 has multiple locations, the correct seat side depends on which sign you are looking for; the mapped point is one representative example among many signs along the route.",
    },
    explainer: {
      heading: { ja: "248看板とは？ 数字の意味は？", en: "What do the 727 and 248 billboards mean?" },
      ja: [
        "黄色い「248」看板は、西八王子の「きぬた歯科」の広告です。248を「ニシハチ」と読み、医院がある西八王子を表しています。きぬた歯科の公式アカウントもこの読み方を認めています。",
        "きぬた歯科は、中央線の西八王子駅前にある歯科医院です。院長の顔写真を大きく載せた黄色やピンクの看板で知られ、2012年頃から八王子を中心に首都圏の道路沿いへ増えていきました。設置数は2021年10月時点で約320か所とされ、車で走っていると思わぬ場所で院長の顔に出会う、看板そのものが名物になっている医院です。",
        "東海道新幹線の車窓で、数字の「248」看板が見えるのはこの葛原付近だけです。一方で、沿線にはきぬた歯科の別の看板もあり、文字をほとんど入れず院長の顔だけを描いたものもあります。用田付近のA席側でも、727看板の隣にきぬた歯科の黄色い看板が立っています。",
        "248が727を意識した看板であることは、並び方を見ればはっきりしています。727は「新幹線から見える謎の数字」として長く話題になってきた看板で、きぬた歯科は車窓から目に入るよう、その727の隣に看板を置いています。白地に大きな727の横に、黄色地に院長の顔と大きな248。医院名を読ませるより、数字で目を引く727の流儀に合わせ、車窓の定番となった謎にもうひとつ謎の数字を重ねた、遊び心のある並びです。",
        "並んで立つ白い「727」看板は、大阪の化粧品メーカー「セブンツーセブン」の野立て看板です。727そのものの由来と、東海道新幹線沿線のどこに立っているかは「727看板コレクション」にまとめています。",
      ],
      en: [
        "727 is the sign of \"Seven Two Seven\" (727 COSMETICS), a cosmetics maker based in Osaka. Its official history records that the company was founded on July 27, 1945. The key thing to know is that 727 is salon-only: it is sold through registered hair salons with in-person advice, not through ordinary shops or drugstores. So the product is rarely seen around town, yet the signs repeatedly appear beside the Shinkansen. That contrast is why 727 has become such a talking point.",
        "The design is deliberate, too: a huge \"727\" with a small \"COSMETICS\" underneath, made to be recognized in a split second from a fast-moving train. There are many of these signs along the Tokaido Shinkansen, so you meet the same sign again and again. It is not a headline view like Mt. Fuji, but for Japanese riders it is a familiar part of the journey — and for first-time visitors, \"What is 727?\" is often the first little mystery of the ride.",
        "The yellow \"248\" sign beside it advertises Kinuta Dental in Nishi-Hachioji. The digits are read as \"Nishi-Hachi,\" a shorthand for Nishi-Hachioji; the clinic's official account has confirmed that reading. Around Kuzuhara, the white 727 and yellow 248 signs sit together, making the pair look even more mysterious if you do not know what the numbers mean.",
      ],
    },
    minutesFromTokyo: 23, side: "E", category: "curious", confidence: "verified", durationSec: 2, spotting: "hard", visibleWhenCloudy: true, scene: "hills",
    image: "images/20261010_727-board_20182_michikusa.jpg",
    photoCredit: {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-10-10",
      "note": {
        "ja": "田園に並ぶ248・727看板",
        "en": "The 248 and 727 signs beside the fields"
      }
    },
    photos: [
      {
        "src": "images/20260804_248_board_kuzuhara_michikusa.jpg",
        "alt": {
          "ja": "院長の顔と248を掲げたきぬた歯科の看板と、並ぶ727看板",
          "en": "Kinuta Dental's 248 sign with the director's face, beside the 727 sign"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-04",
        "note": {
          "ja": "E席側、06:23撮影（動画から切り出し）。朝の光で248看板の院長の顔まで見える",
          "en": "Seat E side, 06:23 (frame from video). Morning light shows the director's face on the 248 sign."
        }
      },
      {
        "src": "images/20260704_727_board_kuzuhara_1_michikusa.jpg",
        "alt": {
          "ja": "248看板と並ぶ727 COSMETICS看板",
          "en": "727 COSMETICS sign beside the 248 sign"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-04",
        "note": {
          "ja": "E席側。248看板と、みんなの介護看板の間に見える727",
          "en": "Seat E side. 727 between the 248 sign and a care-service sign."
        }
      },
      {
        "src": "images/20260704_727_board_kuzuhara_2_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa",
          "date": "2026-07-04",
          "note": {
            "ja": "のぞみ27号・E席側、東京11:12発、11:38撮影。藤沢市葛原付近",
            "en": "Nozomi 27, Seat E side, Tokyo 11:12 departure, photographed at 11:38 near Kuzuhara, Fujisawa."
          }
        },
        "date": "2026-07-04",
        "note": {
          "ja": "のぞみ27号・E席側、東京11:12発、11:38撮影。藤沢市葛原付近",
          "en": "Nozomi 27, Seat E side, Tokyo 11:12 departure, photographed at 11:38 near Kuzuhara, Fujisawa."
        }
      }
    ],
    references: [REFERENCES.sevenTwoSevenNote, REFERENCES.sevenTwoSevenOfficial, REFERENCES.sevenTwoSevenHistory, REFERENCES.kinutaDentist248Post, REFERENCES.kinutaDentist248Meaning, { label: { ja: "Wikipedia: きぬた歯科", en: "Wikipedia: Kinuta Dental (Japanese only)" }, url: { ja: "https://ja.wikipedia.org/wiki/%E3%81%8D%E3%81%AC%E3%81%9F%E6%AD%AF%E7%A7%91", en: "https://ja.wikipedia.org/wiki/%E3%81%8D%E3%81%AC%E3%81%9F%E6%AD%AF%E7%A7%91" } }],
    map: { lat: 35.4167, lng: 139.428027, ja: "きぬた歯科の248看板 藤沢市葛原", en: "727 and 248 signs, Kuzuhara Fujisawa" },
    viewpoint: { lat: 35.415637, lng: 139.428588 },
  },
  {
    id: "sagami-fuji",
    // 相模川と小田原は写真で確認した範囲の目安。遮蔽物で見え方は変わる。
    viewingWindow: {
      name: { ja: ["相模川〜小田原の", "富士山"], en: "Mt. Fuji from Sagami to Odawara",
          translations: { "zh-Hant": "從相模川到小田原眺望富士山", "fr": "Le mont Fuji, de la Sagami à Odawara", "de": "Der Fuji vom Sagami-Fluss bis Odawara", "es": "El monte Fuji entre el río Sagami y Odawara", "zh-Hans": "从相模川到小田原远眺富士山", "ko": "사가미강에서 오다와라까지 보이는 후지산", "it": "Il Monte Fuji dal fiume Sagami a Odawara", "th": "ชมภูเขาไฟฟูจิจากแม่น้ำซางามิถึงโอดาวาระ" } },
      west: [
        { lat: 35.39253, lng: 139.37675, label: { ja: "相模川付近", en: "Sagami River area",
          translations: { "zh-Hant": "相模川附近", "fr": "Près de la rivière Sagami", "de": "Am Sagami-Fluss", "es": "Cerca del río Sagami", "zh-Hans": "相模川附近", "ko": "사가미강 부근", "it": "Nei pressi del fiume Sagami", "th": "ใกล้แม่น้ำซางามิ" } } },
        { lat: 35.26182, lng: 139.16021, label: { ja: "小田原付近", en: "Odawara area",
          translations: { "zh-Hant": "小田原附近", "fr": "Près d’Odawara", "de": "Bei Odawara", "es": "Cerca de Odawara", "zh-Hans": "小田原附近", "ko": "오다와라 부근", "it": "Nei pressi di Odawara", "th": "ใกล้โอดาวาระ" } } },
      ],
    },
    icon: "🗻",
    ja: { name: "相模平野の富士山", area: "新横浜 → 小田原", hook: "丹沢山地の背後に、雄大な富士山。", story: "新横浜から小田原へ向かう途中、相模川が作り上げた広い相模平野の向こうに、丹沢山地の稜線を従えるようにして富士山がそびえます。新富士付近で窓いっぱいに迫る「主役の富士」とは違い、遠くに堂々と構える構図が特徴で、平野・丹沢の緑・箱根外輪山・その奥の富士山と、幾重にも重なる奥行きを一度に見られる区間です。空気の澄んだ冬から早春はもちろん、夏でも早朝や雨上がりなら意外と姿を見せてくれます。" },
    en: { name: "Mt. Fuji over Sagami Plain", area: "Shin-Yokohama → Odawara", hook: "Mt. Fuji rising behind the Tanzawa.", story: "Between Shin-Yokohama and Odawara, Mt. Fuji rises grandly beyond the wide Sagami Plain, framed by the ridges of the Tanzawa mountain range. Unlike the huge main-event Fuji that fills the window near Shin-Fuji, this is a Fuji seen from a distance — with the plain, the greens of Tanzawa, the outer rim of the Hakone caldera, and Mt. Fuji itself layered one behind the other. Dry winter and early-spring days give the sharpest views, but early mornings or after summer rain can also surprise you." },
    pageTitle: {
      ja: "新幹線から見える相模平野越しの富士山｜E席の遠望ポイント | 新幹線の窓",
      en: "Mt. Fuji over the Sagami Plain | Distant Fuji View from Seat E | Shinkansen Window",
    },
    pageHeading: {
      ja: "丹沢山地の背後にそびえる、相模平野越しの富士山",
      en: "Mt. Fuji beyond the Sagami Plain, rising behind the Tanzawa range",
    },
    pageHeadingChunks: {
      ja: ["丹沢山地の背後に", "そびえる、", "相模平野越しの", "富士山"],
      en: ["Mt. Fuji beyond the Sagami Plain,", "rising behind the Tanzawa range"],
    },
    metaDescription: {
      ja: "新横浜から小田原へ向かう区間、新幹線のE席側に、相模平野・丹沢山地・箱根外輪山を挟んで富士山がそびえる遠望ポイントがあります。見つけ方と最適な季節・時間帯を解説します。",
      en: "Between Shin-Yokohama and Odawara, Mt. Fuji rises behind the Tanzawa range across the wide Sagami Plain. Learn how to spot this distant Fuji from Seat E and which seasons and times give the best chance.",
    },
    sectionHeading: {
      ja: "相模平野の富士山とは？",
      en: "What is the Sagami Plain Fuji view?",
    },
    pageStory: {
      ja: "相模平野は、相模川と支流が神奈川県中央部に作った広大な沖積平野で、東を横浜方面、西を丹沢山地、南を相模湾に囲まれています。東海道新幹線は、新横浜を出てからこの平野を斜めに横切っていきます。晴れて空気が澄んでいる日、E席側の遠くには、平野の向こうに丹沢山地の緑の稜線が広がり、その奥から富士山が独立峰らしい鋭い三角形をのぞかせます。丹沢の高峰（大山・塔ノ岳・蛭ヶ岳）や箱根外輪山と重なることも多く、「あ、あそこにも富士山がある」と気づく人が多いポイントです。",
      en: "The Sagami Plain is a broad alluvial plain formed by the Sagami River and its tributaries in central Kanagawa Prefecture, bordered by the Yokohama area to the east, the Tanzawa range to the west, and Sagami Bay to the south. The Tokaido Shinkansen cuts diagonally across it after leaving Shin-Yokohama. On days with clear, dry air, look far off on the Seat E side: the plain opens toward the green ridge of the Tanzawa range, with Mt. Fuji poking out behind as a sharp independent triangle. It often overlaps visually with peaks like Mt. Oyama, Mt. To-no-dake or Mt. Hirugatake, or with the outer rim of the Hakone caldera — a favorite 'wait, there's Fuji too' moment for many riders.",
    },
    explainer: {
      heading: { ja: "見え方は季節と時間で変わる", en: "How the view changes with the season and time" },
      ja: [
        "冬から早春（12月〜3月）は空気が乾いていて視程が伸び、雪をかぶった真っ白な富士山と、まだ緑の少ない丹沢山地のコントラストがくっきり見えます。この時期は、朝から午前中にかけて特に見える確率が高いです。逆に夏は霞や積雲で見えない日が多く、たとえ姿があっても薄い水色にとけ込むように見える傾向があります。",
        "梅雨明け直後や台風後は、大気中の水蒸気が一気に洗われて突然きれいに見えることがあります。夕方は逆光でシルエット化するため、輪郭ははっきり見えても山肌のディテールは失われがちです。「見えたら幸運」と思って、期待しすぎず窓の外へ視線を送っておくのがおすすめです。",
        "この区間は東名高速や国道1号、相模川の緑の帯なども車窓に入り、富士山だけでなく神奈川西部の地形そのものを楽しめます。日向岡の三角屋根や小田原・箱根の山々といった前後の見どころとつなげて眺めると、相模平野の広がりが実感できます。",
      ],
      en: [
        "From winter through early spring (December to March), the air is dry and long-visibility days are common. Snow-covered white Fuji against the still-bare Tanzawa slopes stands out sharply. Mornings tend to give the best odds in this season. Summer is often hazy, and even when Fuji is technically visible, it can blend into the pale sky.",
        "Right after the rainy season lifts, or the day after a typhoon, atmospheric moisture is briefly cleared and unexpectedly crisp views are possible. Late in the afternoon, backlight turns the mountain into a silhouette — its outline may be sharp but its texture is lost. The best approach is to keep an eye on the window without expecting too much.",
        "This stretch of window includes the Tomei Expressway, National Route 1, and the green belt along the Sagami River, so you can enjoy the geography of western Kanagawa as a whole, not just Fuji. Pairing this scene with the triangular roofs of Hinataoka and the Odawara / Hakone mountains that follow gives a real sense of how wide the Sagami Plain is.",
      ],
    },
    guideHighlight: {
      ja: "相模川を渡る前後で、E席側の遠くに丹沢の緑の稜線を探し、その奥に「一段高くとがった白い（または灰青の）山影」を探してください。手前の丹沢と重なると分かりにくいので、視線を少し高く上げて眺めるのがコツです。冬の朝は特に見える確率が高くなります。",
      en: "As the train approaches or crosses the Sagami River, look far off on the Seat E side for the green ridge of Tanzawa; then raise your gaze a little higher for the 'sharper, taller white (or blue-gray) peak' behind it. Fuji can be hidden by overlapping Tanzawa ridges, so lifting your eyes slightly helps. Winter mornings offer the best chance.",
    },
    minutesFromTokyo: 25, side: "E", category: "notable", confidence: "verified", durationSec: 60, spotting: "moderate", scene: "fuji",
    image: "images/20240114_sagami_fuji_odawara_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2024-01-14",
      note: { ja: "小田原に近づくころの富士山", en: "Mt. Fuji as Odawara approaches" },
    },
    photos: [
      {
        src: "images/20260530_sagami_fuji_samukawa_michikusa.jpg",
        alt: { ja: "寒川町付近から見える相模平野越しの富士山", en: "Mt. Fuji beyond Sagami Plain near Samukawa" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "丹沢・箱根の山なみの奥に富士山", en: "Mt. Fuji behind the Tanzawa and Hakone mountains" },
      },
      {
        src: "images/20260530_sagami_fuji_hiratsuka_michikusa.jpg",
        alt: { ja: "平塚市内から見える相模平野越しの富士山", en: "Mt. Fuji beyond Sagami Plain from Hiratsuka" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "平塚市内から、相模平野越しに見える富士山", en: "Mt. Fuji beyond Sagami Plain from Hiratsuka." },
      },
      {"src":"images/20261114_sagami-fuji_hinataoka_165028_michikusa.jpg","alt":{"ja":"日向岡付近の街並み越しに見える、雪をまとった富士山。","en":"Snow-covered Mt. Fuji beyond the houses near Hinataoka."},"credit":{"ja":"michikusa","en":"michikusa"},"date":"","note":{"ja":"日向岡付近の街並み越しに見える、雪をまとった富士山。","en":"Snow-covered Mt. Fuji beyond the houses near Hinataoka."}},
      {"src":"images/20261114_sagami-fuji_odawara_13834_michikusa.jpg","alt":{"ja":"小田原付近の山並みの上に、富士山の頂がのぞきます。","en":"The summit of Mt. Fuji above the hills near Odawara."},"credit":{"ja":"michikusa","en":"michikusa"},"date":"","note":{"ja":"小田原付近の山並みの上に、富士山の頂がのぞきます。","en":"The summit of Mt. Fuji above the hills near Odawara."}},
    ],
    references: [REFERENCES.weatherFuji, REFERENCES.sagamiFujiTanzawa],
    map: { lat: 35.360625, lng: 138.727363, ja: "富士山（相模平野からの遠望対象）", en: "Mt. Fuji, viewed across Sagami Plain" },
    viewpoint: { lat: 35.392780295389095, lng: 139.37658144602017 },
  },
  {
    "id": "odawara",
    "icon": "🌊",
    "ja": {
      "name": "熱海と初島",
      "area": "熱海駅の手前",
      "hook": "海に浮かぶ、低い島。",
      "story": "熱海が近づくと、A席側に斜面の街と海がひらきます。沖に低く横たわる島は初島。山上の白い熱海城も、街と海が重なる景色の目印です。根府川の白糸川橋梁とは別のタイミングで現れるので、トンネルを抜けたらもう一度窓の外へ。"
    },
    "en": {
      "name": "Atami & Hatsushima",
      "area": "Approaching Atami Station",
      "hook": "A low island beyond the hillside town.",
      "story": "As Atami approaches, Seat A reveals hillside buildings and the sea. The low island offshore is Hatsushima; the white Atami Castle stands above the town. This is a later opening than the Shiraitogawa bridge near Nebukawa. Watch the window again as daylight returns after the tunnels."
    },
    "pageTitle": {
      "ja": "熱海城と初島｜新幹線A席から見える熱海の車窓 | 新幹線の窓",
      "en": "Atami from the Shinkansen: Atami Castle & Hatsushima | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "新幹線から見る熱海城と初島",
      "en": "Atami from the Shinkansen: Atami Castle & Hatsushima"
    },
    "pageHeadingChunks": {
      "ja": ["新幹線から見る", "熱海城と初島"],
      "en": []
    },
    "metaDescription": {
      "ja": "熱海城は新幹線から見える？東海道新幹線のA席側で探す、山上の白い熱海城と沖の初島。車窓写真で見える位置と目印を紹介し、熱海海上花火の車窓記録も案内します。",
      "en": "Can you see Atami Castle from the Shinkansen? Find the hillside landmark and Hatsushima from Seat A, with window photos and a link to Atami Sea Fireworks views."
    },
    "sectionHeading": {
      "ja": "海へ下る熱海の街",
      "en": "Atami, where the hills meet the sea"
    },
    "pageStory": {
      "ja": "熱海では、山から海へ下る斜面に家やホテルが重なります。東海道新幹線のA席側で、街の先に相模湾が開ける短い瞬間。山上の白い天守風の建物は熱海城、沖に低く横たわる島は初島です。根府川の白糸川橋梁とは別の車窓なので、トンネルを挟んであらためて窓の外へ目を向けてみてください。",
      "en": "Atami is a seaside resort city where buildings climb the hills above Sagami Bay. From Seat A on the Tokaido Shinkansen, brief openings between tunnels reveal a white castle-like landmark on the hillside and a low island offshore. They are Atami Castle and Hatsushima. This view comes after the separate Shiraitogawa Bridge scene near Nebukawa."
    },
    "explainer": {
      "heading": {
        "ja": "海の向こうと山の上、何が見えている？",
        "en": "What are the island and the white castle?"
      },
      "ja": [
        "熱海は、箱根外輪山へ続く山地から相模湾へ下る斜面に発達した街です。そのため車窓では、海だけでなく、山肌に重なる家やホテルまで一緒に見えます。平らな海辺の街ではなく、海・街・山が縦に重なることが、熱海らしい景色です。",
        "沖に低く浮かぶ島は初島です。熱海港から約10km沖にあり、周囲約4kmの有人島。大きな山には見えず、水平線の手前に細長く浮かぶ輪郭を探すのがコツです。",
        "山の上に見える白い天守風の建物は熱海城です。戦国時代から残る城ではなく、1959年に建てられた観光施設。錦ヶ浦の山上に立つため、新幹線からは熱海到着を知らせる白い目印になります。",
        "2026年11月3日の夜景写真では、街の灯りの右上に熱海城が白く浮かんでいます。掲載写真で、昼とは異なる見つけ方を確かめられます。",
        "トンネルが多いのは、この区間で山がそのまま海へ落ちているからです。箱根の火山体から続く斜面は平地をほとんど残さずに海岸へ達し、線路を通せる平らな土地がありません。だから新幹線は山側を掘って進み、谷が海へ開ける場所でだけ外の光が入ります。海が途切れて見えるのは演出ではなく、地形そのものがこの車窓のリズムを決めているからです。"
      ],
      "en": [
        "Atami developed on steep slopes descending from the mountains toward Sagami Bay. From the train, the sea, stacked houses and hotels, and the green hills appear in layers. That vertical overlap is what makes the Atami coastline distinctive.",
        "The low island offshore is Hatsushima, an inhabited island about 10 kilometers from Atami Port and roughly 4 kilometers around. Look for a long, low outline in front of the horizon rather than a mountainous island.",
        "The white, castle-like building on the hill is Atami Castle. It is not a surviving feudal castle; it was built in 1959 as a tourist attraction. Its position above Nishikigaura makes it a useful visual marker that Atami is close.",
        "In the night photo taken on 3 November 2026, Atami Castle is the white light at the upper right above the town. The photograph shows a different way to spot it after dark.",
        "The tunnels exist because the mountains here drop straight into the sea. Slopes descending from the Hakone volcanic complex reach the shore with almost no flat land left, so there is no level ground for a railway. The Shinkansen therefore runs inside the hillside and admits daylight only where a valley opens toward the water. The broken view is not a matter of scenery but of terrain: the landform sets the rhythm of this window."
      ]
    },
    "guideHighlight": {
      "ja": "案内は2か所に分けています。根府川では橋と海、熱海の手前では街と初島。どちらもA席側ですが、一度の案内で見続ける景色ではなく、トンネルの合間に別々に現れます。",
      "en": "The guide marks two separate openings: bridge and sea near Nebukawa, then town and island near Atami. Both are on Seat A, with tunnels between them."
    },
    "minutesFromTokyo": 36,
    "side": "A",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 60,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "bay",
    "image": "images/20260804_atami_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-08-04",
      "note": {
        "ja": "朝の光にひらく熱海の海",
        "en": "Atami's sea opening in the morning light."
      }
    },
    "photos": [
      {
        "src": "images/20261103_atami_night_11757_michikusa.jpg",
        "timeOfDay": "night",
        "width": 1920,
        "height": 1080,
        "alt": {
          "ja": "熱海の街明かりと右上に光る熱海城",
          "en": "Atami at night with illuminated Atami Castle at the upper right"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "右上の白い灯りが熱海城",
          "en": "Atami Castle at the upper right"
        }
      },
      {
        "src": "images/20260515_atami_sagami_bay.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える熱海と相模湾",
          "en": "Atami and Sagami Bay from Seat A"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-05-15",
        "note": {
          "ja": "熱海と相模湾を一望する代表的な車窓",
          "en": "A broad window view of Atami and Sagami Bay"
        }
      },
      {
        "src": "images/20250523_hatsushima_letus10.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える初島",
          "en": "Hatsushima Island from Seat A"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/516720935.html",
        "note": {
          "ja": "初島: 静岡県唯一の有人島",
          "en": "Hatsushima: Shizuoka's only inhabited island"
        }
      },
      {
        "src": "images/20250524_atami_castle_letus10.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える熱海城",
          "en": "Atami Castle from Seat A"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/516721203.html",
        "note": {
          "ja": "熱海城: 1959年竣工の観光施設",
          "en": "Atami Castle: a sightseeing facility completed in 1959"
        }
      },
      {
        "src": "images/20260712_atami_castle_michikusa.jpg",
        "alt": {
          "ja": "夕暮れの斜面にほんのり光る熱海城",
          "en": "Atami Castle faintly lit on the evening hillside"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "夕暮れ、山の上で白く光る熱海城",
          "en": "At dusk, Atami Castle glows white on the hill."
        }
      },
      {
        "src": "images/20260903_atami_hatsushima_michikusa.jpg",
        "alt": {
          "ja": "熱海の海の向こうに見える初島",
          "en": "Hatsushima Island beyond Atami's sea"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-03",
        "note": {
          "ja": "熱海の海越しに、低く横たわる初島",
          "en": "Hatsushima lies low across the sea from Atami"
        },
        "width": 1920,
        "height": 1080
      },
      {
        "src": "images/20260919_atami_castle_michikusa.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える錦ヶ浦山頂の熱海城",
          "en": "Atami Castle rising on the summit of Nishikigaura, seen from Seat A on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19",
        "note": {
          "ja": "熱海の名勝地、錦ヶ浦山頂にそびえたつ熱海城。",
          "en": "Atami Castle rising above the summit of Nishikigaura, a scenic landmark of Atami."
        },
        "width": 1920,
        "height": 1080
      }
    ],
    "references": [
      {
        "label": {
          "ja": "熱海市観光協会: 熱海のおすすめ観光スポット",
          "en": "Atami Tourism: Highlights of Atami (Japanese only)"
        },
        "url": "https://www.ataminews.gr.jp/features/42"
      },
      {
        "label": {
          "ja": "熱海市観光協会: 初島",
          "en": "Atami Tourism: Hatsushima Island (Japanese only)"
        },
        "url": "https://www.ataminews.gr.jp/spot/779"
      },
      {
        "label": {
          "ja": "熱海市観光協会: 熱海城",
          "en": "Atami Tourism: Atami Castle (Japanese only)"
        },
        "url": "https://www.ataminews.gr.jp/spot/12"
      },
      {
        "label": {
          "ja": "熱海市: 熱海市の地形と環境",
          "en": "Atami City: Geography and environment of Atami (Japanese only)"
        },
        "url": {
          "ja": "https://www.city.atami.lg.jp/_res/projects/default_project/_page_/001/007/555/202310_atami_kankyo.pdf",
          "en": "https://www.city.atami.lg.jp/_res/projects/default_project/_page_/001/007/555/202310_atami_kankyo.pdf"
        }
      },
      {
        "label": {
          "ja": "新幹線の車窓から: 初島車窓記事",
          "en": "Shinkansen window blog: Hatsushima window article (Japanese only)"
        },
        "url": "https://cotetu.seesaa.net/article/516720935.html"
      },
      {
        "label": {
          "ja": "新幹線の車窓から: 熱海城車窓記事",
          "en": "Shinkansen window blog: Atami Castle window article (Japanese only)"
        },
        "url": "https://cotetu.seesaa.net/article/516721203.html"
      }
    ],
    "map": {
      "lat": 35.086425,
      "lng": 139.0786972,
      "ja": "熱海城",
      "en": "Atami Castle"
    },
    "viewpoint": {
      "lat": 35.10008,
      "lng": 139.07235
    },
    "pageHook": {
      "ja": "山上の城、沖に浮かぶ島。",
      "en": "A hilltop castle and an island offshore."
    },
    "pageStoryAnchor": "atami-hatsushima",
    "guideAnchor": "atami-hatsushima",
    "relatedSpotIds": [
      "shiraitogawa-bridge",
      "gyoran-kannon",
      "sagami-fuji"
    ],
    "pageChapters": [
      {
        "id": "atami-castle",
        "heading": {
          "ja": "山上に見える熱海城",
          "en": "Atami Castle: the white landmark on the hill"
        },
        "paragraphs": {
          "ja": [
            "錦ヶ浦の山上に立つ熱海城は、1959年に造られた観光施設です。天守のような姿をしていますが、戦国時代の城跡を復元したものではありません。城の形をした建物が海を見下ろす風景として眺めると、この街らしさが見えてきます。",
            "車窓では山の稜線付近の白い建物を探します。写真のように、手前のホテルや架線が重なることもあります。全景が長く見える場所ではなく、街の向こうに天守の屋根が現れる一瞬が見どころです。"
          ],
          "en": [
            "Atami Castle is a tourist attraction built above Nishikigaura in 1959, rather than a restored feudal fortress. Its castle-like silhouette overlooks the sea and helps you recognise the hillside from the train.",
            "Watch near the ridge for white walls and layered roofs. Hotels and wires may interrupt the view, as they do in the photograph. The glimpse is brief; do not expect an uninterrupted panorama."
          ]
        },
        "photos": [
          {
            "src": "images/20260919_atami_castle_michikusa.jpg",
            "alt": {
              "ja": "新幹線のA席側から見える錦ヶ浦山頂の熱海城",
              "en": "Atami Castle rising on the summit of Nishikigaura, seen from Seat A on the Shinkansen"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-19",
            "note": {
              "ja": "熱海の名勝地、錦ヶ浦山頂にそびえたつ熱海城。",
              "en": "Atami Castle rising above the summit of Nishikigaura, a scenic landmark of Atami."
            },
            "width": 1920,
            "height": 1080
          }
        ]
      },
      {
        "id": "hatsushima",
        "heading": {
          "ja": "海に低く横たわる初島",
          "en": "Hatsushima: a low island offshore"
        },
        "paragraphs": {
          "ja": [
            "初島は熱海港から約10km沖にある有人島です。山のように高く盛り上がる島ではなく、海面の上に細長く横たわる輪郭が目印。写真では、建物の左に開いた海の上に島が見えます。",
            "海が見え始めても、初島がすぐ見えるとは限りません。手前の建物が切れ、水平線近くまで視線が通る瞬間に探してみてください。霞や雨で輪郭が消える日もあります。"
          ],
          "en": [
            "Hatsushima is an inhabited island about ten kilometres from Atami Port. Look for a long, low outline rather than a mountainous shape. In this photograph, it appears in the opening to the left of the buildings.",
            "Wait for a gap that lets you see across the water. Buildings can hide the island even when the sea itself is visible, and haze or rain can soften its outline."
          ]
        },
        "photos": [
          {
            "src": "images/20260903_atami_hatsushima_michikusa.jpg",
            "alt": {
              "ja": "熱海の海の向こうに見える初島",
              "en": "Hatsushima Island beyond Atami's sea"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-03",
            "note": {
              "ja": "熱海の海越しに、低く横たわる初島",
              "en": "Hatsushima lies low across the sea from Atami"
            },
            "width": 1920,
            "height": 1080
          }
        ]
      },
      {
        "id": "atami-fireworks",
        "heading": {
          "ja": "夜の熱海：海上花火の車窓",
          "en": "Atami at night: fireworks over the sea"
        },
        "paragraphs": {
          "ja": [
            "熱海の海は、夜には花火の舞台にもなります。花火ページでは、走る新幹線から熱海海上花火が見えた投稿を紹介しています。開催日や列車の通過時刻が合うときの、昼とは違う車窓の楽しみです。"
          ],
          "en": [
            "Atami’s coastline also hosts fireworks at night. Our fireworks page collects posts showing Atami Sea Fireworks from moving Shinkansen trains—a different window view when an event and your train’s timing coincide."
          ]
        },
        "photos": [],
        "link": {
          "route": "hanabi.html#hb-atami",
          "label": {
            "ja": "熱海海上花火の車窓記録を見る →",
            "en": "See Atami Sea Fireworks from the train →"
          }
        }
      },
      {
        "id": "earlier-nebukawa",
        "heading": {
          "ja": "少し前の車窓：白糸川橋梁",
          "en": "Earlier on the route: Shiraitogawa Bridge"
        },
        "paragraphs": {
          "ja": [
            "東京から新大阪へ向かう場合、白糸川橋梁は熱海より手前、根府川付近です。赤い鉄橋と海を楽しむ場面は別記事にまとめています。"
          ],
          "en": [
            "On a Tokyo-to-Shin-Osaka journey, the red bridge near Nebukawa appears before Atami. Its railway history and viewing tips have their own article."
          ]
        },
        "photos": [],
        "link": {
          "route": "spots/shiraitogawa-bridge.html",
          "label": {
            "ja": "白糸川橋梁と相模湾の車窓へ →",
            "en": "See Shiraitogawa Bridge and Sagami Bay →"
          }
        }
      }
    ]
  },
  {
    id: "odawara-castle",
    icon: "🏯",
    ja: { name: "小田原城", area: "小田原駅付近", hook: "のぞみでは、まばたきする間の城。", story: "小田原駅の前後、A席側に小田原城が一瞬だけ見えます。かつては北条五代が関東の中心として本拠を置き、豊臣秀吉の小田原征伐や幕末の攻防でも歴史の舞台になった城です。天守は明治期に廃城で失われましたが、1960年に鉄筋コンクリートで復興された白い天守が今も市街の中心にそびえます。のぞみでは本当に短い出会い。見えたら、旅の序章に小さな印がつきます。" },
    en: { name: "Odawara Castle", area: "Around Odawara Sta.", hook: "A castle in a blink.", story: "Around Odawara Station, Odawara Castle flashes by on the Seat A side. This was the stronghold of the Hojo clan, who ruled much of eastern Japan from here until Toyotomi Hideyoshi's 1590 siege ended their reign. The Edo-era keep was dismantled in the Meiji period, and the white concrete keep you can see today was rebuilt in 1960 as a museum. On Nozomi services that pass through, the moment is astonishingly short — but it marks the beginning of the journey." },
    pageTitle: {
      ja: "新幹線から見える小田原城｜北条氏の城をA席から一瞬で | 新幹線の窓",
      en: "Odawara Castle from the Shinkansen | The Hojo Fortress from Seat A",
    },
    pageHeading: {
      ja: "新幹線から一瞬だけ見える、小田原城の白い天守",
      en: "The white keep of Odawara Castle, glimpsed from the Shinkansen",
    },
    pageHeadingChunks: {
      ja: ["新幹線から", "一瞬だけ見える、", "小田原城の", "白い天守"],
      en: ["The white keep of Odawara Castle,", "glimpsed from the Shinkansen"],
    },
    metaDescription: {
      ja: "小田原駅前後、新幹線のA席側に一瞬見える白い天守は小田原城。北条五代の本拠、豊臣秀吉の小田原征伐、明治の廃城、1960年の復興天守まで、車窓と一緒に楽しむ城の背景を紹介します。",
      en: "The white keep glimpsed on Seat A around Odawara Station is Odawara Castle. Learn how it grew as the Hojo clan's stronghold, endured Toyotomi Hideyoshi's 1590 siege, was dismantled in Meiji, and was rebuilt in 1960 as today's museum keep.",
    },
    sectionHeading: {
      ja: "この白い天守は、どんな城？",
      en: "What is this white keep?",
    },
    pageStory: {
      ja: "小田原城は、15世紀後半から約100年、関東の広い範囲を治めた戦国大名・後北条氏（北条五代）の本拠です。周囲には広大な総構（そうがまえ）と呼ばれる防御ラインが張られ、当時の日本でも指折りの巨大城郭でした。1590年、豊臣秀吉が全国統一の総仕上げとして20万を超える軍勢で包囲したのが「小田原の陣」。北条氏はこの戦いで滅び、天下統一が事実上完成しました。江戸時代には稲葉氏・大久保氏の居城として整えられ、幕末には海防の要としても機能しました。",
      en: "Odawara Castle was the stronghold of the Later Hojo clan, who ruled much of eastern Japan for about a century from the late 1400s. Its outer defensive line — the so-called sogamae — was among the largest in medieval Japan. In 1590, Toyotomi Hideyoshi laid siege here with an army of more than 200,000 as the final step in unifying the country. The fall of the Hojo effectively completed that unification. In the Edo period, the castle was reorganized under the Inaba and later Okubo families, and during the closing years of the shogunate it served as a key coastal defense point.",
    },
    explainer: {
      heading: { ja: "今見えるのは、いつの天守？", en: "Which keep are you seeing today?" },
      ja: [
        "現在の天守は1960年（昭和35年）に鉄筋コンクリートで復興されたもので、江戸時代の絵図や旧模型を参考に、宝永期（18世紀初め）の姿を基本として外観復元されています。内部は歴史博物館で、北条氏の資料や小田原の街の変遷を伝える展示があり、最上階からは相模湾と箱根の山を一望できます。",
        "明治維新後、多くの城と同様に小田原城も一度は取り壊されましたが、戦後、市民の再建運動を経て天守が復興し、平成には常盤木門・銅門などの主要櫓門も伝統工法で再現されました。城址公園全体が国の史跡に指定されており、線路のすぐそばに歴史そのものが残るのは、東海道新幹線の車窓でも珍しい景色です。",
        "のぞみでは駅を通過するため見える時間は本当に一瞬です。停車するひかり・こだまでも、A席側の窓越しに樹木と街の合間から天守を探すことになります。見えたら、その日は少し運が良かったと思って良い車窓です。",
        "夜は条件が変わります。小田原城の公式案内によれば、天守閣は毎日、日没から21時までライトアップされています。さらに啓発事業などに合わせて色を変える「カラーライトアップ」があり、その月の予定は公式サイトで公開されています。つまり夜に通る場合は、樹木の影の中に「その日の色」を探すことになります。",
      ],
      en: [
        "The keep you see today was rebuilt in 1960 in reinforced concrete, its exterior modeled on the early-1700s (Hoei-era) form using old diagrams and models. Inside is a history museum with materials on the Hojo clan and the city's evolution; the top floor looks out over Sagami Bay and the Hakone mountains.",
        "Odawara Castle, like many others, was dismantled after the Meiji Restoration. Postwar civic campaigns rebuilt the keep, and in the Heisei era the Tokiwagi Gate and Akagane Gate were reconstructed using traditional techniques. The whole castle grounds are designated a National Historic Site — an unusually intact piece of history right beside the Shinkansen line.",
        "On a Nozomi passing through, the view is over in a moment. Even on stopping Hikari and Kodama services, you have to catch the keep between trees and buildings on the Seat A side. If you spot it, count it as a small piece of luck.",
        "At night the odds change. According to the castle's official guide, the keep is lit every evening from sunset until 21:00, and a separate colour light-up tied to awareness campaigns changes which colour it shows, with the schedule for each month published on the official site. Travelling after dark, you are looking for a specific colour among the trees.",
      ],
    },
    guideHighlight: {
      ja: "小田原駅の南東側、A席側の街並みの向こうに白い天守を探してください。新大阪方面は駅到着前、東京方面は駅出発後が目安です。通過列車では一瞬なので、早めに窓の外を見ておきましょう。",
      en: "Look beyond the buildings on the Seat A side for the white keep southeast of Odawara Station: before arrival toward Shin-Osaka, or after departure toward Tokyo. On passing trains the glimpse is brief, so start watching early.",
    },
    minutesFromTokyo: 31, side: "A", category: "curious", confidence: "verified", durationSec: 2, spotting: "moderate", visibleWhenCloudy: true, scene: "castle",
    image: "images/20251112_odawara_castle_castle_traveler.jpg",
    photoCredit: {
      ja: "@Castle_Traveler",
      en: "@Castle_Traveler",
      url: "https://x.com/Castle_Traveler/status/1992009734854218106",
      note: { ja: "のぞみではほんとに一瞬", en: "On Nozomi, it really is over in a blink." },
    },
    photos: [
      {
        "src": "images/20261103_odawara-castle_night_105629_michikusa.jpg",
        "timeOfDay": "night",
        "width": 1920,
        "height": 1080,
        "alt": {
          "ja": "夜の車窓から見える小田原城の白い天守",
          "en": "The white keep of Odawara Castle from the train at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "夜の車窓から見える小田原城の白い天守",
          "en": "The white keep of Odawara Castle from the train at night"
        }
      },
      {
        src: "images/20250526_odawara_castle_letus10.jpg",
        alt: { ja: "新幹線のA席側から見える小田原城", en: "Odawara Castle from Seat A" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/516754194.html",
        note: { ja: "のぞみではほんとに一瞬", en: "On Nozomi, it really is over in a blink." },
      },
      {
        src: "images/20260820_odawara_castle_michikusa.jpg",
        alt: { ja: "朝のA席側、街並みの奥に立つ小田原城の天守", en: "The keep of Odawara Castle beyond the townscape, from Seat A in the morning" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-20",
        note: { ja: "2026-08-20 · 品川06:00発のぞみ99号で06:24撮影", en: "2026-08-20 · Nozomi 99 from Shinagawa, taken at 06:24." },
      },
      {
        src: "images/20260919_odawara_castle_michikusa.jpg",
        alt: { ja: "小田原停車のこだまからズームで撮影した小田原城", en: "A zoomed-in view of Odawara Castle from a Kodama stopping at Odawara" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-19",
        note: { ja: "小田原停車のこだまだと少し余裕があるのでズーム撮影。", en: "A Kodama that stops at Odawara gives a little more time for a zoomed-in shot." },
      },
    ],
    references: [REFERENCES.odawaraCastle, REFERENCES.odawaraCastleOfficialEn, REFERENCES.odawaraCastleBlog],
    map: { lat: 35.2509722, lng: 139.1535778, ja: "小田原城", en: "Odawara Castle" },
  },
  {
    "id": "gyoran-kannon",
    "icon": "🙏",
    "ja": {
      "name": "魚籃観音像",
      "area": "小田原 → 熱海（早川付近）",
      "hook": "魚籠を持つ、白い観音。",
      "story": "小田原を過ぎ、早川漁港のそばでA席側に一瞬あらわれる白い像は、東善院の魚籃大観音です。像の高さは約10m、蓮台まで含めると全体で13m前後。手にした魚籠（ぎょらん）は漁を守る象徴で、海上安全と大漁、そして魚介への感謝を願って1982年に建立されました。相模湾を望む早川の斜面に立ち、新幹線が海側へ景色を切り替える序章の目印になっています。"
    },
    "en": {
      "name": "Gyoran Kannon Statue",
      "area": "Odawara → Atami, near Hayakawa",
      "hook": "A white Kannon holding a fish basket.",
      "story": "The white statue that flashes past on the Seat A side near Hayakawa Fishing Port is Gyoran Dai-Kannon at Tozen-in Temple. The image itself is about 10 meters tall — around 13 meters including its lotus pedestal — and holds a woven basket of fish, the traditional attribute of this form of Kannon. Erected in 1982 to pray for safety at sea, plentiful catches and gratitude for marine life, it stands on a slope above Sagami Bay and marks the moment the Shinkansen view opens toward the coast."
    },
    "pageTitle": {
      "ja": "小田原・早川の白い観音は何？東善院の魚籃大観音 | 新幹線の窓",
      "en": "What is the white Kannon near Odawara? Gyoran Dai-Kannon | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "小田原・早川の白い観音は何？",
      "en": "What is the white Kannon near Odawara?"
    },
    "pageHeadingChunks": {
      "ja": [
        "小田原・早川の",
        "白い観音は何？"
      ],
      "en": [
        "What is the white Kannon",
        "near Odawara?"
      ]
    },
    "metaDescription": {
      "ja": "小田原を過ぎて新幹線のA席側に一瞬見える白い観音は、早川漁港近くの東善院・魚籃大観音。高さ約10m、1982年建立。海上安全と大漁、魚介への感謝を願って建てられた像の背景と、車窓での見つけ方を紹介します。",
      "en": "The white Kannon briefly seen from Seat A after Odawara is Gyoran Dai-Kannon at Tozen-in in Hayakawa: about 10 meters tall, erected in 1982 to pray for safety at sea, good catches and gratitude for marine life. Learn what it is and how to spot it from the train."
    },
    "sectionHeading": {
      "ja": "魚籃観音とは？どんな信仰？",
      "en": "What is Gyoran Kannon?"
    },
    "pageStory": {
      "ja": "魚籃観音（ぎょらんかんのん）は観音菩薩の三十三観音のうちの一体で、手に魚を入れた籠を持つ姿で表されます。中国・唐の時代に、魚を売る美しい娘に姿を変えて仏法を広めたという伝説に由来するとされ、日本では漁業関係者を中心に、魚介への慈しみと海上安全を祈る対象として信仰されてきました。早川の魚籃大観音は、この形の観音を10mを超える大きさで屋外に安置しているという点で全国的にも珍しい存在です。",
      "en": "Gyoran Kannon is one of the traditional 33 forms of the Bodhisattva Kannon (Guanyin), depicted holding a basket of fish. The imagery is linked to a Tang-dynasty legend in which the bodhisattva appeared as a beautiful young woman selling fish to spread the Buddhist teaching. In Japan it has long been revered especially by people working with the sea, both as a prayer for safe voyages and good catches and as an expression of gratitude toward marine life. The 10-meter statue at Hayakawa is a rare example of this form enshrined outdoors at large scale."
    },
    "explainer": {
      "heading": {
        "ja": "早川に大きな観音が立つ理由",
        "en": "Why a large Kannon stands at Hayakawa"
      },
      "ja": [
        "早川はJR早川駅を中心とした小田原市南部の港町で、目の前には全国有数の水揚量を誇る早川漁港（小田原漁港）があります。定置網漁を主体に、四季を通じて多彩な魚が水揚げされる場所で、地元にとって「海の恵み」は生活そのもの。魚籃大観音は、この漁港の背後の斜面に立ち、海に出る人と海の生き物、その両方を包むように相模湾を向いています。",
        "像は東善院（真言宗）の境内にあり、正式には「魚籃大観音」と呼ばれます。台座までを含めた高さは約13m。1982年、地元の願いをまとめるかたちで建立されました。境内には水子供養の観音像も並び、静かな祈りの場になっています。",
        "新幹線からは、海側A席の窓外に、樹木のあいだから白い胴体と観音特有の穏やかな顔立ちが一瞬だけ差し込むように見えます。速度が速く、実物の大きさが直感的に伝わりにくいので、「意外と大きい」と知って眺めると印象が変わります。"
      ],
      "en": [
        "Hayakawa is a fishing town at the southern edge of Odawara City, centered on Hayakawa (Odawara) Fishing Port, one of Japan's most productive coastal ports. Fixed-net fishing brings in a wide seasonal variety of fish here, so 'the bounty of the sea' has always been central to local life. The large Kannon sits on the slope behind the port, facing Sagami Bay as if watching over both the fishermen who go out and the sea life they draw on.",
        "The statue stands in the grounds of Tozen-in, a Shingon Buddhist temple, where it is formally known as Gyoran Dai-Kannon. Including the pedestal, its total height is about 13 meters. It was erected in 1982 to gather the community's prayers into one place. Nearby stand memorial statues for unborn children, adding to the quiet atmosphere of the grounds.",
        "From the train, on the Seat A side, only a brief slice of the white robe and the calm face of the bodhisattva shows through the trees. The speed makes it hard to grasp the true scale on the fly — knowing it is over ten meters tall changes how the moment reads."
      ]
    },
    "guideHighlight": {
      "ja": "早川駅を通過するあたりで、A席側の斜面を見てください。海を背にした白い像は、木立の切れ間にほんの数秒だけ現れます。相模湾がA席側に開ける区間の入口の目印として覚えておくと、続く熱海・初島・熱海城の車窓もつながって楽しめます。",
      "en": "Around Hayakawa Station, look toward the slope on the Seat A side. The white figure with the sea behind it shows only for a few seconds between the trees. Use it as a marker: right after the Kannon, Sagami Bay opens up on Seat A and the sequence continues with Atami, Hatsushima and Atami Castle."
    },
    "minutesFromTokyo": 31.5,
    "side": "A",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 2,
    "spotting": "hard",
    "visibleWhenCloudy": true,
    "scene": "pagoda",
    "image": "images/20260516_gyoran_kannon_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-05-16"
    },
    "photos": [
      {
        "src": "images/20260903_gyoran_kannon_michikusa.jpg",
        "alt": {
          "ja": "一瞬で通り過ぎる魚籃観音像",
          "en": "Gyoran Kannon flashing past the Shinkansen window"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-03",
        "note": {
          "ja": "早川付近、木立の切れ間に見える白い像",
          "en": "The white statue seen through a break in the trees near Hayakawa"
        }
      },
      {
        "src": "images/20260924_gyoran-kannon_48143_michikusa.jpg",
        "alt": {
          "ja": "朝の魚籃観音像",
          "en": "Gyoran Kannon in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝の魚籃観音像",
          "en": "Gyoran Kannon in the morning"
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見る魚籃観音像",
        "en": "Gyoran Kannon in motion"
      },
      "description": {
        "ja": "早川付近の海側に一瞬だけ現れる魚籃観音像を、車窓動画で見られます。",
        "en": "See the Gyoran Kannon statue briefly appear on the sea side near Hayakawa."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "yVik9PXZD8M",
          "title": {
            "ja": "魚籃観音像の車窓動画",
            "en": "Gyoran Kannon from the train window"
          },
          "url": "https://www.youtube.com/watch?v=yVik9PXZD8M",
          "comment": {
            "ja": "海側を眺めている一瞬だけ見える魚籃観音像",
            "en": "Gyoran Kannon appears for only a moment when looking toward the sea."
          }
        }
      ],
      "platformNote": {
        "ja": "動画はYouTubeの公式埋め込みを利用しています。",
        "en": "This video uses the official YouTube embed."
      }
    },
    "references": [
      {
        "label": {
          "ja": "小田原市郷土文化館: 早川東善院の魚籃観音",
          "en": "Odawara City: Gyoran Kannon at Tozen-in (Japanese only)"
        },
        "url": "https://www.city.odawara.kanagawa.jp/public-i/facilities/kyodo/stoneworks/searchforstoneworks20191203.html"
      },
      {
        "label": {
          "ja": "小田原市観光協会: 魚籃大観音（東善院）",
          "en": "Odawara Tourism: Gyoran Dai-Kannon at Tozen-in (Japanese only)"
        },
        "url": "https://www.odawara-kankou.com/spot/spot_area/gyokou.html"
      },
      {
        "label": {
          "ja": "Wikipedia: 魚籃観音",
          "en": "Wikipedia: Gyoran Kannon"
        },
        "url": {
          "ja": "https://ja.wikipedia.org/wiki/%E9%AD%9A%E7%B1%83%E8%A6%B3%E9%9F%B3",
          "en": "https://en.wikipedia.org/wiki/Guanyin#Gyoran_Kannon"
        }
      }
    ],
    "map": {
      "lat": 35.240947333816365,
      "lng": 139.14421331844272,
      "ja": "東善院 魚籃観音 小田原 早川",
      "en": "Tozen-in Gyoran Kannon Odawara Hayakawa"
    },
    "viewpoint": {
      "lat": 35.24082633591658,
      "lng": 139.14394093224604
    }
  },

  {
    id: "mishima-catapult",
    icon: "🚄",
    ja: {
      name: "三島車両所のカタパルト",
      area: "三島 → 新富士",
      hook: "空へ向かう、新幹線カタパルト",
      story: "三島を出て新富士へ向かうA席側に、空へ伸びるように見える高架線があります。通称「発射台」ですが、ロケットの設備ではありません。これは三島車両所の着発線です。車両基地へ入る列車は、いったん本線の西側まで進んでから進行方向を変え、基地へ入ります。黄瀬川の谷へ向かって本線が下る一方、着発線は高い位置を保つため、車窓では線路が空へ駆け上がるように見えます。早朝には停車中の車両が見えることもあります。",
    },
    en: {
      name: "Mishima Shinkansen Catapult",
      area: "Mishima → Shin-Fuji",
      hook: "The depot ramp nicknamed a launchpad",
      story: "After Mishima, an elevated track on the Seat A side seems to rise into the sky. The nickname “catapult” describes its appearance, not a launch system. These are the arrival and departure tracks of the Mishima rolling-stock depot. A train entering the depot first runs west beyond the main line, then reverses into the yard. The main line drops toward the Kise River valley while these tracks stay high, so they appear to climb into the sky. Parked cars may sometimes be visible in the early morning.",
    },
    pageTitle: {
      ja: "空へと向かう三島車両所の新幹線発射台｜カタパルトの謎 | 新幹線の窓",
      en: "Mishima's Shinkansen Catapult | The Track That Climbs into the Sky",
    },
    pageHeading: {
      ja: "空へと向かう三島車両所の新幹線発射台",
      en: "Mishima's Shinkansen catapult, climbing into the sky",
    },
    pageHeadingChunks: {
      ja: ["空へと向かう", "三島車両所の", "新幹線発射台"],
      en: ["Mishima's Shinkansen catapult,", "climbing into the sky"],
    },
    metaDescription: {
      ja: "三島を出て新富士へ向かうA席側に、空へ伸びるような新幹線発射台が見えます。通称カタパルトの正体である三島車両所の着発線と、スイッチバックの仕組みを紹介します。",
      en: "After Mishima, elevated tracks on the Seat A side seem to climb into the sky. Learn why they are nicknamed a catapult and how the Mishima depot's switchback works.",
    },
    sectionHeading: {
      ja: "車窓から見上げるカタパルトの謎",
      en: "The mystery of Mishima's window-side catapult",
    },
    pageStory: {
      ja: "「銀河鉄道999のよう」と言いたくなる高架線は、飾りでも廃線跡でもありません。三島車両所の着発線で、実際に新幹線が使う折り返しスペースです。三島車両所は日常点検や修繕を担う中間基地。東京から来た編成は、基地へ入るためにいったん駅と反対側の西へ進み、ここで折り返して車両所へ入ります。見た目はSFでも、営業運転を支える合理的な配線なのです。",
      en: "The elevated track that looks like it belongs in science fiction is neither decoration nor an abandoned line. It is an active arrival-and-departure track at the Mishima rolling-stock depot, where Shinkansen sets reverse. The depot is a mid-route base for routine inspections and repairs. A set arriving from Tokyo first runs west, away from the station, then reverses into the depot: a thoroughly practical layout that happens to look spectacular from the window.",
    },
    explainer: {
      heading: { ja: "カタパルトの正体は？", en: "What is the “catapult” really?" },
      ja: [
        "「発射台」は正式な設備名ではなく、空へ向かうように見える着発線への愛称です。着発線は、運用を終えた編成を基地へ入れたり、整備を終えた編成を本線へ戻したりするための線路です。三島車両所は、日常点検・修繕と車両の運用を支える新幹線のバックヤードでもあります。",
        "三島車両所へ入る列車は、いったん本線の西側にある着発線へ進み、進行方向を逆転して基地へ入ります。通り過ぎてから戻るように見えるこの動きが、基地の配置に合わせたスイッチバックです。反対に、基地から駅へ向かう編成もこの折り返しスペースを経由します。",
        "この着発線は1968年10月に造られ、1969年に開業した三島駅より少し早い施設です。新幹線1編成分の長さを西へ確保すると、その先は黄瀬川の谷。地面だけが下がっていくため、線路は必要な高さのまま橋脚の上へ延びます。",
        "つまり「線路が空へ上っている」のではなく、「地面が黄瀬川の谷へ下がっている」のです。本線から横に見ると高低差が強調され、終端が空へ飛び出すランプのように見えます。理由を知ってから見ると、SFのような姿が極めて合理的な鉄道設備に変わります。",
      ],
      en: [
        "“Catapult” is a nickname, not an official term, for arrival-and-departure tracks that look skyward. They take sets into the depot after service and return maintained sets to the main line. Mishima is also a working mid-route base for routine inspections and repairs.",
        "A train entering the Mishima depot first runs onto tracks west of the main line, then reverses into the yard. This apparent overshoot and return is a switchback shaped by the depot's layout; sets leaving the depot use the same reversal space in the other direction.",
        "The tracks were built in October 1968, shortly before Mishima Station opened in 1969. Extending them far enough for a full Shinkansen set led toward the Kise River valley, where the ground falls away while the railway has to stay high.",
        "So the track is not climbing into the sky: the ground is falling toward the valley. From the adjacent main line, that height difference exaggerates the effect and makes the end look like a launch ramp. The science-fiction view is a very practical piece of railway engineering.",
      ],
    },
    guideHighlight: {
      ja: "三島を出て新富士へ向かうA席側で、空へ伸びるような2本の高架線を探してください。ロケットの発射設備ではなく、車両基地へ出入りする列車のスイッチバック用線路です。早朝には停車中の車両が見えることもあります。",
      en: "After Mishima, look on the Seat A side for two elevated tracks that seem to rise into the sky. They are not launch equipment, but switchback tracks used by trains entering and leaving the depot. Parked cars may sometimes be visible in the early morning.",
    },
    // 暫定値: 実車校正待ち（分数・秒数・見やすさ）。
    minutesFromTokyo: 40.5, side: "A", category: "curious", confidence: "verified", durationSec: 10, spotting: "moderate", visibleWhenCloudy: true, scene: "solar",
    image: "images/20260904_mishima_catapult_1_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", note: { ja: "三島車両所の着発線を車窓から", en: "The Mishima depot's arrival tracks from the train window" } },
    photos: [
      {
        src: "images/20260904_mishima_catapult_2_michikusa.jpg",
        alt: { ja: "三島車両所の着発線と周辺の車窓", en: "The Mishima depot tracks and surrounding window view" },
        credit: { ja: "michikusa", en: "michikusa" },
      },
      {
        src: "images/20260904_mishima_catapult_3_michikusa.jpg",
        alt: { ja: "三島車両所の高架線", en: "The elevated tracks at the Mishima depot" },
        credit: { ja: "michikusa", en: "michikusa" },
      },
      {
        src: "images/20260904_mishima_catapult_4_michikusa.jpg",
        alt: { ja: "A席側から見た三島車両所", en: "The Mishima depot seen from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
      },
      {
        src: "images/20250706_mishima_catapult_1_letus10.jpg",
        alt: { ja: "三島車両所の発射台のような高架線", en: "The Mishima tracks that look like a launchpad" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/516761121.html",
      },
      {
        src: "images/20250706_mishima_catapult_2_letus10.jpg",
        alt: { ja: "三島車両所の着発線", en: "The Mishima depot's arrival and departure tracks" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/516761121.html",
      },
    ],
    media: {
      heading: { ja: "動画で見る三島車両所", en: "Mishima depot in motion" },
      description: { ja: "三島車両所の高架線と、車窓から見える発射台のような形を動画で見られます。", en: "See the Mishima depot's elevated tracks and their launchpad-like shape from the train window." },
      videos: [
        {
          kind: "youtube",
          id: "ZYVs1yNmZck",
          title: { ja: "朝の三島車両所", en: "The Mishima depot in the morning" },
          url: "https://www.youtube.com/watch?v=ZYVs1yNmZck",
        },
        {
          kind: "youtube",
          id: "U304GsIv2jk",
          title: { ja: "夜の三島車両所の発射台", en: "The Mishima launchpad at night" },
          url: "https://www.youtube.com/watch?v=U304GsIv2jk",
          comment: { ja: "まるで夜の空間に浮かぶ新幹線。", en: "Shinkansen that look like they are floating in the dark." },
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "These videos use the official YouTube embed." },
    },
    references: [
      { label: { ja: "新幹線の車窓から: 銀河鉄道の出発地みたいな高架線", en: "Shinkansen window blog: Elevated tracks like a departure point for Galaxy Express 999" }, url: "https://cotetu.seesaa.net/article/516761121.html" },
      { label: { ja: "鉄道チャンネル: 新幹線カタパルト三島ハッチ", en: "Tetsudo Channel: Mishima Shinkansen catapult hatch" }, url: "https://tetsudo-ch.com/10325569.html" },
      { label: { ja: "東洋経済オンライン: 三島駅近くに見える新幹線「発射台」の真相", en: "Toyo Keizai Online: The truth behind Mishima's Shinkansen launchpad (Japanese)" }, url: "https://toyokeizai.net/articles/-/108792?page=2" },
    ],
    map: { lat: 35.1262151, lng: 138.9001309, ja: "三島車両所", en: "Mishima rolling-stock depot" },
  },
  {
    id: "fuji-pipe-sign",
    icon: "🧪",
    ja: {
      name: "フジパイプ",
      area: "富士化工本社（富士市前田）",
      hook: "カラフルなフジパイプの屋上広告",
      story: "富士市前田の富士化工本社の屋上に、カラフルなクレヨンのような形の「フジパイプ」立体広告があります。1957年創業の富士化工は、工場・電力・食品施設や温泉設備などで使われる高機能プラスチックのパイプ、継手、タンクを手がける会社です。晴れた日に富士山がきれいに見える新富士駅周辺の区間で、街並みに映えるこのオブジェは、公式の採用ページが「昭和レトロなトレードマーク」と紹介する沿線のサインです。",
    },
    en: {
      name: "Fujipipe Rooftop Sign",
      area: "Fujikako HQ, Fuji City",
      hook: "A colorful Fujipipe rooftop sign.",
      story: "On the roof of Fujikako's headquarters in Maeda, Fuji City, a colorful, crayon-like three-dimensional Fujipipe sign stands above the townscape. Founded in 1957, Fujikako makes high-function plastic pipes, fittings and tanks used in plants, power and food facilities, hot-spring equipment and other industrial settings. On clear days, this bright object stands out in the Shin-Fuji stretch, where Mt. Fuji can look especially beautiful. Its official recruiting page calls the rooftop form a 'Showa-retro trademark.'",
    },
    pageTitle: {
      ja: "富士化工の昭和レトロなトレードマーク「フジパイプ」｜新幹線から見える屋上広告 | 新幹線の窓",
      en: "Fujikako's Showa-Retro Rooftop Trademark | Fujipipe from the Shinkansen",
    },
    pageHeading: {
      ja: "富士化工の昭和レトロなトレードマーク",
      en: "Fujikako's Showa-retro rooftop trademark",
    },
    pageHeadingChunks: {
      ja: ["富士化工の", "昭和レトロな", "トレードマーク"],
      en: ["Fujikako's Showa-retro", "rooftop trademark"],
    },
    metaDescription: {
      ja: "三島〜新富士のE席側、富士市の富士化工本社に見えるカラフルな「フジパイプ」屋上広告。晴れた日に富士山がきれいに見える新富士駅周辺で、クレヨンのようなオブジェを探します。",
      en: "On Seat E between Mishima and Shin-Fuji, look for the colorful, crayon-like Fujipipe rooftop sign at Fujikako's Fuji headquarters, near a beautiful Mt. Fuji stretch on clear days.",
    },
    sectionHeading: {
      ja: "このカラフルな屋上広告は何？",
      en: "What is the rooftop sign?",
    },
    pageStory: {
      ja: "三島を過ぎて新富士へ向かうE席側、富士市前田の富士化工本社の屋上に、カラフルなクレヨンのような「フジパイプ」の立体広告が見えます。新富士駅周辺は晴れた日に富士山がきれいに見える区間ですが、車窓の街並みに映えるこのオブジェも見どころです。富士化工は1957年に創業し、工場や電力・食品施設、温泉設備などに使われる高機能プラスチック製品をつくってきました。",
      en: "On the Seat E side after Mishima, the rooftop of Fujikako's headquarters in Maeda, Fuji City carries a colorful, crayon-like three-dimensional Fujipipe sign. The Shin-Fuji stretch can offer a beautiful Mt. Fuji view on clear days, but this object standing out against the townscape is worth watching for too. Founded in 1957, Fujikako makes high-function plastic products — including pipes, fittings and tanks — for plants, power and food facilities, hot-spring equipment and other uses.",
    },
    explainer: {
      heading: { ja: "富士化工は何をつくる会社？", en: "What does Fujikako make?" },
      ja: [
        "富士化工は、耐食性や耐薬品性などを備えた高機能プラスチックのパイプ、継手、タンクを中心に扱います。公式サイトでは、工場設備、電力・食品関連施設、温泉設備など、腐食への対応が必要な場所で使われる製品として紹介されています。",
        "本社は富士市前田にあり、新幹線の線路から近い位置にあります。文字は遠くから読み取りにくいので、まずはカラフルなクレヨンのようなオブジェを探すのがコツです。新富士駅周辺で富士山を見たあと、E席側の街並みに色が差し込むように現れます。",
        "公式採用ページは、この屋上の形を「昭和レトロなトレードマーク」と表現しています。晴れた日はカラフルな形が街並みに映えるので、文字を読むより先に、クレヨンのようなシルエットを目印にして楽しんでください。",
      ],
      en: [
        "Fujikako focuses on high-function plastic pipes, fittings and tanks with properties such as resistance to corrosion and chemicals. Its official site describes uses in plant equipment, power and food facilities, hot-spring systems and other settings where those properties matter.",
        "The headquarters is in Maeda, Fuji City, close to the Shinkansen line. The lettering is hard to read from a moving train, so look first for the colorful, crayon-like object. After watching for Mt. Fuji around Shin-Fuji, it appears as a flash of color in the Seat E townscape.",
        "Fujikako's official recruiting page describes the rooftop form as a 'Showa-retro trademark.' On clear days its colors stand out against the townscape, so use the crayon-like silhouette rather than the distant lettering as your clue.",
      ],
    },
    guideHighlight: {
      ja: "東京06:00発のぞみ1号では、車内時計06:43ごろ・東京から約43分。三島を過ぎ、新富士駅周辺で富士山がきれいに見える区間に入ったら、E席側の街並みに映えるカラフルなクレヨンのようなオブジェを探してください。晴れた日は色がよく映えるので、文字を読むより先に形を目印にします。",
      en: "On Nozomi 1, departing Tokyo at 06:00, the photo clock put this view at about 06:43 — roughly 43 minutes from Tokyo. As you enter the Shin-Fuji stretch, where Mt. Fuji can look beautiful, look on Seat E for the colorful, crayon-like object standing out against the townscape. On clear days its colors pop, so use the shape rather than trying to read the distant lettering.",
    },
    minutesFromTokyo: 44.5,
    side: "E",
    category: "curious",
    confidence: "verified",
    durationSec: 4, spotting: "moderate",
    scene: "hills",
    image: "images/20260804_fujipipe_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-08-04",
      note: { ja: "街並みに映えるカラフルな屋上広告", en: "A colorful rooftop sign standing out against the townscape." },
    },
    photos: [
      {
        src: "images/20260903_fujipipe_fuji_michikusa.jpg",
        alt: { ja: "富士山を背にしたフジパイプの屋上広告", en: "The Fujipipe rooftop sign with Mt. Fuji behind it" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-03",
        note: { ja: "富士山を背景に、屋上広告が立つ", en: "The rooftop sign stands with Mt. Fuji in the background" },
      },
      {"src":"images/20261114_fuji-pipe-sign_124876_michikusa.jpg","alt":{"ja":"富士山を背にした、フジパイプのカラフルな屋上広告。","en":"The colorful Fujipipe rooftop sign with Mt. Fuji behind it."},"credit":{"ja":"michikusa","en":"michikusa"},"date":"","note":{"ja":"富士山を背にした、フジパイプのカラフルな屋上広告。","en":"The colorful Fujipipe rooftop sign with Mt. Fuji behind it."}},
    ],
    references: [REFERENCES.fujiKako, REFERENCES.fujiKakoOutline, REFERENCES.fujiKakoRecruit, REFERENCES.fujiKakoAccess],
    bodyLinks: [
      { ref: REFERENCES.fujiKako, label: { ja: "富士化工の公式サイトを見る", en: "Open Fujikako's official site" } },
      { ref: REFERENCES.fujiKakoRecruit, label: { ja: "採用ページの紹介を見る", en: "Read the recruiting page" } },
    ],
    map: { lat: 35.1445902, lng: 138.678275, ja: "富士化工本社", en: "Fujikako headquarters" },
    viewpoint: { lat: 35.1429, lng: 138.6785 },
  },
  {
    id: "fuji",
    // 新富士周辺の主な眺望。UCC越しの撮影位置と富士川橋梁を目印にする。
    viewingWindow: {
      west: [
        { lat: 35.15549, lng: 138.74610, label: { ja: "UCC富士工場付近", en: "Near the UCC Fuji plant",
          translations: { "zh-Hant": "UCC富士工廠附近", "fr": "Près de l’usine UCC Fuji", "de": "Beim UCC-Werk Fuji", "es": "Cerca de la fábrica UCC Fuji", "zh-Hans": "UCC富士工厂附近", "ko": "UCC 후지 공장 부근", "it": "Vicino allo stabilimento UCC Fuji", "th": "ใกล้โรงงาน UCC ฟูจิ" } } },
        { lat: 35.13813, lng: 138.63160, label: { ja: "富士川橋梁", en: "Fuji River bridge",
          translations: { "zh-Hant": "富士川鐵橋", "fr": "Pont ferroviaire sur la Fuji", "de": "Eisenbahnbrücke über den Fuji", "es": "Puente ferroviario sobre el río Fuji", "zh-Hans": "富士川铁路桥", "ko": "후지강 철교", "it": "Ponte ferroviario sul fiume Fuji", "th": "สะพานรถไฟข้ามแม่น้ำฟูจิ" } } },
      ],
    },
    icon: "🗻",
    ja: { name: "富士山", area: "三島 → 新富士", hook: "日本でいちばん有名な3分間。", story: "三島から新富士のあいだ、富士山が車窓いっぱいに迫ります。見えている時間はおよそ3〜4分。トンネルを抜けるたびに大きくなる富士山は、何度乗っても声が出ます。E席側、少し前から窓の外を。" },
    en: { name: "Mt. Fuji", area: "Mishima → Shin-Fuji", hook: "Japan's famous three minutes.", story: "Between Mishima and Shin-Fuji, Mt. Fuji fills the window — for roughly three to four minutes. It grows bigger after each tunnel, and it gets a gasp out of people every single time. Seat E side; be ready a little early." },
    pageTitle: {
      ja: "三島〜新富士の富士山｜季節で変わる車窓の姿 | 新幹線の窓",
      en: "Mt. Fuji from the Shinkansen: Seasonal Window Photos",
    },
    pageHeading: {
      ja: "三島〜新富士、窓いっぱいの富士山",
      en: "Mt. Fuji filling the Shinkansen window between Mishima and Shin-Fuji",
    },
    pageHeadingChunks: {
      ja: ["三島〜新富士、", "窓いっぱいの富士山"],
      en: ["Mt. Fuji filling the Shinkansen window", "between Mishima and Shin-Fuji"],
    },
    metaDescription: {
      ja: "田んぼや製紙工場越しに眺める三島〜新富士の富士山を、車窓写真で紹介。雪化粧の冬、雪のない夏、夕暮れの山影など、季節と光によって変わる姿を楽しめます。",
      en: "See Mt. Fuji from the bullet train near Shin-Fuji. Compare window photos across seasons, from rice fields and paper mills to dusk silhouettes.",
    },
    sectionHeading: {
      ja: "この3〜4分で、富士山はどう見える？",
      en: "How does Mt. Fuji change during these three to four minutes?",
    },
    pageStory: {
      ja: "このページの主役は、東海道新幹線で富士山が最も大きく見える三島〜新富士の車窓です。三島を過ぎると、街並みや工場、田園の向こうに富士山が現れ、短いトンネルでいったん隠れ、抜けるたびに角度と手前の景色が変わります。冠雪した冬、雪のない夏、夕暮れの輪郭まで、同じ区間でも季節と光によって表情が大きく変わります。",
      en: "On a bullet train journey between Tokyo and Kyoto or Osaka, Mt. Fuji fills the window between Mishima and Shin-Fuji. This photo guide explores its changing foregrounds and seasons. Beyond Mishima, the mountain rises behind towns, factories, and fields, disappears in short tunnels, then returns with a different angle and foreground. Snowy winter, snowless summer, and dusk each turn the same three to four minutes into a different view.",
    },
    explainer: {
      heading: { ja: "写真で見る、三島〜新富士の変化", en: "Reading the Mishima–Shin-Fuji view through photos" },
      ja: [
        "三島寄りでは、富士山は街並みや送電線の向こうに現れます。最初から山だけが大きく見えるのではなく、日常の風景の背後から少しずつ存在感を増していくのが、この区間の面白さです。",
        "新富士へ近づくにつれて手前が田園や低い建物へ変わり、山頂から裾野までの輪郭を追いやすくなります。トンネルで何度か途切れるため、一度見えなくなっても終わりではありません。",
        "見えているあいだ、富士山の手前に横たわる低い山並みにも気づくはずです。これは愛鷹山（あしたかやま）で、富士山の南側に連なる独立した山群です。富士山の裾野の一部に見えますが別の山で、この区間では富士山の輪郭を手前から支えるように重なります。裾野がどこまで広がっているのかを目で追うとき、愛鷹山との境目が最初の手がかりになります。",
        "光の向きも覚えておくと写真が変わります。富士山は線路の北側にあり、日本では太陽が南寄りを通るため、日中はほぼ一日を通して順光です。曇りさえしなければ、朝でも午後でも山肌はしっかり見えます。朝夕の低い光の時間帯は、稜線や谷筋の陰影が濃くなって立体感が増し、輪郭がくっきりします。雪については、例年9月末から10月ごろに初冠雪が観測され、真夏の7〜8月にはほとんど消えます。同じ区間でも季節でまったく別の山に見えるのはこのためです。",
        "このページでは場所・写真・景色の変化に絞ります。E席の取り方、東京・京都・新大阪からの時刻、曇りの日、左富士については、別ページの「富士山ガイド「新幹線から富士山を見る」」でまとめて確認できます。",
      ],
      en: [
        "Near Mishima, Mt. Fuji first appears behind urban scenery and power lines. The appeal is watching it gradually gain presence behind everyday landscapes rather than beginning as an isolated mountain view.",
        "Closer to Shin-Fuji, the foreground opens into fields and lower buildings, making the summit and broad foothills easier to follow. Several tunnels interrupt the view, so its first disappearance is not the end.",
        "While Fuji is in view you will also notice a lower range lying in front of it. That is Mount Ashitaka, a separate volcanic group just south of Fuji. It looks like part of Fuji's skirt but is its own mountain, and along this stretch it overlaps the base of Fuji as though propping up the outline. When you try to trace how far the foothills spread, the seam where Ashitaka ends is the first clue.",
        "The direction of the light is worth knowing too. Mt. Fuji lies north of the tracks, and in Japan the sun tracks across the southern sky, so the mountain is front-lit for essentially the whole day. As long as it is not cloudy, the slopes read clearly in the morning and in the afternoon alike. In the low light of early morning or late afternoon, the ridges and gullies gain shadow and the outline sharpens. As for snow, the first snowcap is usually recorded in late September or October, and by midsummer it has all but vanished — which is why the same stretch of line can show what looks like an entirely different mountain depending on the season.",
        "This page is about the place, photographs, and changing scenery. Seat booking, exact timing from major stations, cloudy-day advice, and Left Fuji are collected separately in the Mt. Fuji guide.",
      ],
    },
    pageChapters: [{
      id: "fuji-clouds",
      kind: "background",
      eyebrow: "CLOUDS",
      languages: ["ja"],
      heading: { ja: "山頂と、隣の空にも" },
      paragraphs: { ja: ["山頂や隣の空に、不思議な形の雲が見えたら。「一度きりの車窓」で、笠雲・つるし雲の見分け方と車窓の記録を紹介しています。"] },
      link: { route: "window-moments.html#clouds", label: { ja: "笠雲・つるし雲の見分け方" } },
    }],
    guideHighlight: {
      ja: "三島側では街の向こう、新富士側では田園の向こうへと前景が変わります。トンネルで見失っても、E席側を見続けてください。抜けるたびに富士山が近づき、裾野まで見える瞬間が増えていきます。",
      en: "The foreground shifts from city blocks near Mishima to open fields near Shin-Fuji. Keep watching Seat E even after a tunnel hides the mountain; each opening brings it closer and reveals more of its foothills.",
    },
    minutesFromTokyo: 44.5, side: "E", category: "classic", confidence: "verified", durationSec: 210, spotting: "easy", scene: "fuji",
    image: "images/20210218_fuji_rumireport.jpg",
    photoCredit: {
      ja: "@rumireport",
      en: "@rumireport",
      url: "https://x.com/rumireports/status/1362350607273586688",
      note: { ja: "夕暮れ時は富士山が最も美しい瞬間の一つ", en: "Dusk is one of Mt. Fuji's most beautiful moments." },
    },
    photos: [
      {
        "src": "images/20240211_fuji_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える富士山",
          "en": "Mt. Fuji from Seat E"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2024-02-11",
        "note": {
          "ja": "雪化粧の富士山はいつ見ても美しい",
          "en": "Snow-capped Mt. Fuji is beautiful every time."
        }
      },
      {
        "src": "images/20260616_fuji_sttraveler.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える富士山",
          "en": "Mt. Fuji from Seat E"
        },
        "credit": {
          "ja": "@STTraveler",
          "en": "@STTraveler"
        },
        "sourceUrl": "https://x.com/STTraveler/status/2066661705372033042",
        "note": {
          "ja": "田んぼの緑とのコントラストが美しい",
          "en": "The contrast with the green rice fields is beautiful."
        }
      },
      {
        "src": "images/20260619_fuji_sttraveler.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える富士山",
          "en": "Mt. Fuji from Seat E"
        },
        "credit": {
          "ja": "@STTraveler",
          "en": "@STTraveler"
        },
        "sourceUrl": "https://x.com/STTraveler/status/2067980954287951976",
        "note": {
          "ja": "街並みの向こうにうっすらと浮かぶ幻想的な富士山",
          "en": "A dreamlike Mt. Fuji faintly floating beyond the town."
        }
      },
      {
        "src": "images/20230913_fuji_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える富士山",
          "en": "Mt. Fuji from Seat E"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2023-09-13",
        "note": {
          "ja": "小麦色の田んぼと雪のない富士山の対比もまた美しい",
          "en": "The contrast between wheat-colored fields and a snowless Fuji is beautiful too."
        }
      },
      {
        "src": "images/20260903_fuji_beyond_factory_smoke_michikusa.jpg",
        "alt": {
          "ja": "工場の煙の奥に見える富士山",
          "en": "Mt. Fuji beyond factory steam"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-03",
        "note": {
          "ja": "暮らしと産業の風景の奥に、富士山が立つ",
          "en": "Mt. Fuji rises beyond an everyday industrial landscape"
        }
      },
      {
        "src": "images/20260529_fuji_paper_mills_kamiyu_g1x_mk2.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夕暮れの富士山と製紙工場の夜景",
          "en": "Mt. Fuji and the paper mills at dusk"
        },
        "credit": {
          "ja": "@kamiyu_G1X_Mk2",
          "en": "@kamiyu_G1X_Mk2"
        },
        "sourceUrl": "https://x.com/kamiyu_G1X_Mk2/status/2060329644491223354",
        "date": "2026-05-29",
        "note": {
          "ja": "夕暮れの富士山と工場夜景のコラボ",
          "en": "A dusk collaboration between Mt. Fuji and the factory lights."
        }
      },
      {
        "src": "images/20260924_fuji-paper-mills_75983_michikusa.jpg",
        "alt": {
          "ja": "製紙工場と朝の富士山",
          "en": "Paper mills and Mt. Fuji in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "製紙工場と朝の富士山",
          "en": "Paper mills and Mt. Fuji in the morning"
        }
      },
      {
        "src": "images/20260924_fuji-paper-mills-reflection_81128_michikusa.jpg",
        "alt": {
          "ja": "製紙工場の沈殿池に映る逆さ富士",
          "en": "Mt. Fuji reflected in a settling pond at the paper mill"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "製紙工場の沈殿池に映る逆さ富士",
          "en": "Mt. Fuji reflected in a settling pond at the paper mill"
        }
      },
      {
        "src": "images/20260924_fuji-ucc_171517_michikusa.jpg",
        "alt": {
          "ja": "UCCの向こうに見える富士山",
          "en": "Mt. Fuji beyond UCC"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "UCCの向こうに見える富士山",
          "en": "Mt. Fuji beyond UCC"
        }
      }
    ],
    media: {
      heading: { ja: "動画で見る富士山", en: "Mt. Fuji in motion" },
      description: { ja: "三島〜新富士の富士山が車窓いっぱいに現れる瞬間を、投稿動画でも見られます。", en: "See the moment Mt. Fuji fills the window between Mishima and Shin-Fuji." },
      videos: [
        {
          kind: "x",
          url: "https://x.com/cram_box/status/2013542376887984274",
          handle: "@cram_box",
          orientation: "portrait",
          accessibleTitle: { ja: "富士山のX動画", en: "X video of Mt. Fuji" },
          fallbackText: { ja: "三島〜新富士の富士山を写した車窓動画", en: "Window video of Mt. Fuji between Mishima and Shin-Fuji" },
        },
        {
          kind: "x",
          url: "https://x.com/fu_min_p/status/2004337753350340699/video/1",
          handle: "@fu_min_p",
          accessibleTitle: { ja: "富士山のX動画 2", en: "Second X video of Mt. Fuji" },
          fallbackText: { ja: "新幹線から見える富士山の車窓動画", en: "Mt. Fuji from the Shinkansen window" },
        },
      ],
      platformNote: { ja: "動画はX・YouTubeの公式埋め込みを利用しています。", en: "These videos use official X and YouTube embeds." },
    },
    relatedSpotIds: ["sagami-fuji", "left-fuji", "ota-fuji", "hamanako-fuji", "fuji-paper-mills", "fujikawa-bridge"],
    references: [REFERENCES.weatherFuji],
    map: { lat: 35.360625, lng: 138.727363, ja: "富士山", en: "Mt. Fuji" },
    viewpoint: { lat: 35.145328, lng: 138.680677 },
  },
  {
    id: "fuji-bus-sales",
    icon: "🚌",
    ja: { name: "富士バス販売", area: "三島 → 新富士（富士市川成島）", hook: "窓の下に、バスの大行列。", story: "E席側で富士山が大きく見えるころ、反対のA席側には何列ものバス。ここは中古バスの売買を手がける富士バス販売です。観光、路線、送迎――別々の道を走ってきた車両が、次の仕事を待つ場所。新富士手前の数秒に、バスの『次の出発』が見えてきます。" },
    en: { name: "Fuji Bus Sales", area: "Mishima → Shin-Fuji, Fuji City", hook: "Rows and rows of buses.", story: "As Mt. Fuji looms on the Seat E side, rows of buses appear across the train on Seat A. This is Fuji Bus Sales, a used-bus dealer. Coaches, route buses and shuttles built for different jobs gather here while they wait for their next one. In the few seconds before Shin-Fuji, you catch a glimpse of buses between journeys." },
    pageTitle: { ja: "新幹線から見える富士バス販売｜新富士手前のA席に並ぶ中古バス | 新幹線の窓", en: "Fuji Bus Sales from the Shinkansen | Rows of Buses near Shin-Fuji" },
    pageHeading: { ja: "富士山の反対側に、バスの大行列", en: "Rows of buses across from Mt. Fuji" },
    pageHeadingChunks: { ja: ["富士山の反対側に、", "バスの大行列"], en: ["Rows of buses", "across from Mt. Fuji"] },
    metaDescription: { ja: "新富士駅近くの新幹線A席側に見える富士バス販売。中古バスが何列も並ぶ展示場を、車窓写真・動画・地図とともに紹介。曇って富士山が見えない日にも楽しめます。", en: "Near Shin-Fuji, Seat A looks down on rows of used buses at Fuji Bus Sales. See the yard in window photos and a video, even on a cloudy Mt. Fuji day." },
    sectionHeading: { ja: "あの大量のバスは何？", en: "Why are so many buses parked here?" },
    pageStory: { ja: "バスはいつも、どこかへ人を運んでいます。ところが新富士の手前では、観光バスも路線バスも送迎バスも、一か所に集まって静かに並ぶ。A席側に見える富士バス販売は、中古バスを買い取り、次の使い手へ売る専門店です。ある会社での仕事を終えた車両が、別の土地や別の用途へ向かう途中にいる。窓を横切る大行列は、バスたちの終点ではなく、次の出発を待つ景色なのです。", en: "Buses usually pass us on their way to somewhere. Just before Shin-Fuji, coaches, route buses and shuttles instead gather in rows on the Seat A side. Fuji Bus Sales buys used buses and offers them to their next operators. A vehicle may have finished one job, but it can be headed for another route, another company or another place. The extraordinary line-up outside the window is a pause between journeys, rather than the end of them." },
    explainer: {
      heading: { ja: "次の仕事を待つバスたち", en: "Buses waiting for their next job" },
      ja: [
        "同じ『バス』でも、仕事が違えばつくりも違います。観光用は座席が多く、路線用には乗り降りしやすいノンステップ車がある。送迎用や小型車も含め、富士バス販売の在庫一覧は用途と大きさで分かれ、年式・定員・走行距離まで載っています。車窓で車体の長さや窓、扉の位置に目を向けると、どんな人を乗せて走ってきたのだろうと想像が広がります。個々の車両の経歴までは、外見だけでは分かりません。",
        "なぜ中古バスを買うのでしょう。新しい路線や送迎を始めるには車両が要りますが、新車をそろえるには大きな初期費用がかかります。国土交通省の自治体調査には、初期投資を抑えるため中古車両を購入し、後に修理費がかさんだという回答もあります。購入価格だけでなく、次の運行で使える状態に保つことまで考えて選ぶ。その現実が、あのバスの列の向こうにあります。",
        "中古バスの次の仕事には、車両を売買するだけでは足りない場合もあります。同社が案内する富士バスボデーは、整備・点検に加え、床や座席の張り替え、外観の塗装や改装も手がけています。実際にどの車両がどの作業を受けたかは分かりませんが、使い手が変われば姿や設備も変わり得る。停まっているバスの向こうに、次の路線や旅が続いています。",
        "公式サイトは在庫を自社に置くと案内しており、新幹線から見えるのはその展示場の一角です。普段は街角で一台ずつ出会うバスが、ここでは何列も一度に現れる。E席側の富士山を追う時間に、A席側ではもう一つの富士市の景色が数秒だけ広がります。山が雲に隠れた日も見つけられる、車窓の小さな驚きです。",
      ],
      en: [
        "The word 'bus' covers very different jobs. Coaches carry seated travellers; some route buses have low floors for easier boarding. Fuji Bus Sales sorts its stock by size and purpose, from sightseeing and route buses to shuttles and minibuses, with each listing giving the age, capacity and mileage. From the train, differences in length, windows and doors invite you to imagine the work these vehicles once did. Their individual histories cannot be read from their appearance alone.",
        "Why buy a used bus? Starting a route or shuttle service takes vehicles, and buying them new means a substantial initial outlay. In a Japanese transport ministry survey, a municipality reported buying used vehicles to reduce its initial investment, then facing higher repair costs. Choosing a bus means considering both the purchase and the work needed to keep it on the road. That practical calculation lies behind the remarkable rows outside the window.",
        "Finding a new operator can involve more than a sale. Fuji Bus Body, promoted on the dealer's website, offers inspections and maintenance as well as new flooring, seat upholstery, repainting and conversions. We cannot tell which vehicles in the yard have had any particular work done. Still, the services show how a bus can change as it prepares for a new role.",
        "The dealer says it keeps its stock on site; the train passes one part of that display yard. Buses that we usually meet one at a time on the road suddenly appear in rows. While passengers on Seat E follow Mt. Fuji, Seat A offers a few seconds of another Fuji City scene, one that remains visible even when clouds hide the mountain.",
      ],
    },
    guideHighlight: { ja: "新富士の手前、A席側の高架下を見てください。「富士バス販売」の赤い看板と白いバスの列が目印です。", en: "Before Shin-Fuji, watch below the Seat A window for the red Fuji Bus Sales sign and rows of white buses." },
    minutesFromTokyo: 44.8, side: "A", category: "notable", confidence: "verified", durationSec: 8, spotting: "easy", scene: "hills", visibleWhenCloudy: true,
    image: "images/20260919_fuji_bus_sales_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-09-19", note: { ja: "第三展示場の看板と並ぶバス", en: "The Third Display Yard sign above rows of buses" } },
    photos: [
      {
        "src": "images/20260919_fuji_bus_sales_2_michikusa.jpg",
        "alt": {
          "ja": "富士バス販売の展示場に並ぶ白い中古バス",
          "en": "Rows of white buses at the Fuji Bus Sales display yard"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19",
        "note": {
          "ja": "新幹線から見下ろすバスの列",
          "en": "Bus rows viewed from the Shinkansen"
        }
      },
      {
        "src": "images/20261010_fuji-bus-sales_86325_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "車窓から見下ろすバスの列",
          "en": "Rows of buses seen from the Shinkansen"
        }
      }
    ],
    media: { heading: { ja: "田子の浦港からバスの列まで", en: "From Tagonoura Port to the bus yard" }, description: { ja: "A席側の車窓が田子の浦港から富士バス販売へ移る様子を動画で見られます。", en: "Follow the Seat A window view from Tagonoura Port to Fuji Bus Sales." }, videos: [{ kind: "youtube", id: "sD61YI0y12o", url: "https://www.youtube.com/watch?v=sD61YI0y12o", title: { ja: "田子の浦港から富士バス販売までのA席車窓", en: "Seat A window from Tagonoura Port to Fuji Bus Sales" } }] },
    relatedSpotIds: ["fuji", "fuji-pipe-sign", "fuji-paper-mills"],
    references: [{ label: { ja: "富士バス販売：会社概要", en: "Fuji Bus Sales: company profile (Japanese)" }, url: "https://www.fujibus-sales.co.jp/company.php" }, { label: { ja: "富士バス販売：取扱車両", en: "Fuji Bus Sales: types of buses (Japanese)" }, url: "https://www.fujibus-sales.co.jp/" }, { label: { ja: "富士バスボデー：修理・改装の実績", en: "Fuji Bus Body: repair and conversion work (Japanese)" }, url: "https://www.fujibus-sales.co.jp/body/works.html" }, { label: { ja: "国土交通省：市区町村における公共交通機関に関する調査", en: "Japan transport ministry: municipal public transport survey (Japanese PDF)" }, url: "https://www.mlit.go.jp/common/001007541.pdf" }, { label: { ja: "Merkmal：中古バス市場を考える", en: "Merkmal: the used-bus market (Japanese)" }, url: "https://merkmal-biz.jp/post/77175" }],
    map: { lat: 35.1432, lng: 138.6750, ja: "富士バス販売の展示場付近", en: "Fuji Bus Sales display yard area" },
    viewpoint: { lat: 35.1439, lng: 138.6748 },
  },
  {
    "id": "fuji-paper-mills",
    "icon": "🏭",
    "ja": {
      "name": "富士の製紙工場",
      "area": "新富士のすぐ手前",
      "hook": "富士のふもとは、紙の街。",
      "story": "富士山が窓いっぱいに見えた直後、新富士に着く少し前。E席側の手前に、煙突とタンクとプラントが並ぶ工場地帯が現れます。富士市は日本有数の製紙の街で、なかでも日本製紙富士工場は市内2地区にまたがる大きな拠点です。富士山の伏流水と、富士川から引かれた大量の工業用水。この水が紙を漉くための水で、街の性格そのものになっています。煙突が手前、富士山が奥。工場と霊峰が一枚に収まるのは、この数十秒だけです。"
    },
    "en": {
      "name": "Fuji's Paper Mills",
      "area": "Just before Shin-Fuji",
      "hook": "Fuji's foothills make paper.",
      "story": "Right after Mt. Fuji fills the window, and shortly before Shin-Fuji, a belt of chimneys, tanks and plant structures slides past on the Seat E side. Fuji City is one of Japan's great papermaking towns, and the Nippon Paper Fuji Mill spreads across two districts of it. Groundwater filtered through Mt. Fuji, plus a large industrial water supply drawn from the Fuji River, is what the mills use to make paper — the water defines the character of the town. Chimneys in front, Mt. Fuji behind: the two share a single frame for only a few dozen seconds."
    },
    "pageTitle": {
      "ja": "新幹線から見える富士の製紙工場｜煙突と富士山が重なるE席の数十秒 | 新幹線の窓",
      "en": "Fuji's Paper Mills from the Shinkansen | Chimneys and Mt. Fuji from Seat E | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "煙突の向こうに富士山が立つ、製紙の街",
      "en": "A papermaking town, with Mt. Fuji standing behind the chimneys"
    },
    "pageHeadingChunks": {
      "ja": [
        "煙突の向こうに",
        "富士山が立つ、",
        "製紙の街"
      ],
      "en": [
        "A papermaking town, with Mt. Fuji",
        "standing behind the chimneys"
      ]
    },
    "metaDescription": {
      "ja": "東海道新幹線の新富士手前、E席側に広がる富士市の製紙工場地帯を車窓写真と地図で紹介。日本製紙富士工場と、富士川から引かれた工業用水が街を作った背景を解説します。",
      "en": "Just before Shin-Fuji, the Seat E side opens onto Fuji City's paper mills. See them in a window photo and on a map, and learn how the Nippon Paper Fuji Mill and the Fuji River's industrial water built the town."
    },
    "sectionHeading": {
      "ja": "なぜ富士山のふもとに製紙工場が集まる？",
      "en": "Why do paper mills cluster at the foot of Mt. Fuji?"
    },
    "pageStory": {
      "ja": "紙を作るには、とにかく大量の水がいります。富士市には富士山の伏流水と、富士川の表流水がありました。この二つが街の運命を決めます。明治23年（1890年）、東京の富士製紙会社が潤井川流域の入山瀬に工場を建て、富士市域で初めて洋紙を作りました。翌年には日本で初めて自社製の砕木パルプの生産に成功し、安価で質のよい更紙を大量に供給します。明治28年には地元資本の原田製紙が、機械すき和紙を日本で最初に生産しました。以後、大正から昭和初期にかけて工場が次々と建ち、富士市は「紙のまち」になります。いまも市内には製紙関連の事業所が70社近くあり、その数は全国一。製造品出荷額に占めるパルプ・紙・紙加工品の割合は約3割に達します。車窓から見える日本製紙富士工場は、2015年に旧・吉永工場（富士市比奈）と旧・富士工場（富士市蓼原）が統合してできた拠点で、約5km離れた2地区にまたがります。新幹線から見えるのは、そのうち新富士寄りの富士地区です。",
      "en": "Making paper takes an enormous amount of water. Fuji City had two sources — groundwater filtered through Mt. Fuji, and surface water from the Fuji River — and between them they decided the town's fate. In 1890 the Tokyo-based Fuji Paper Company built a mill at Iriyamase on the Urui River, the first Western-style paper made anywhere in what is now Fuji City. The following year it became the first company in Japan to produce its own groundwood pulp, supplying cheap, good-quality newsprint in quantity. In 1895 the locally financed Harada Paper became the first in Japan to make machine-milled washi. Mills went up one after another through the Taisho and early Showa eras, and Fuji became the paper town. Nearly seventy paper-related establishments still operate here — more than in any other municipality in Japan — and pulp, paper and paper products account for roughly thirty per cent of the city's manufacturing shipments. The Nippon Paper Fuji Mill you see from the train took its present shape in 2015, when the former Yoshinaga and Fuji mills merged; it spans two districts about five kilometres apart. What passes your window is the Fuji district, the one nearer Shin-Fuji."
    },
    "explainer": {
      "heading": {
        "ja": "車窓での見つけ方と、この街が作っているもの",
        "en": "How to find it, and what this town actually makes"
      },
      "ja": [
        "三島〜新富士で富士山を見終わったあと、そのままE席側を見続けてください。新富士に着く1分ほど手前で、前景が田園から工場へ切り替わります。赤白に塗り分けられた高い煙突が目印で、その周りに円筒形のタンクや配管の塔が固まって立っています。",
        "この区間の面白さは、工場と富士山が同じ方向にあることです。富士山は線路の北側、工場も北側。つまりE席の窓ひとつで、手前に煙突、奥に霊峰という構図が成立します。晴れた日ならもちろん、雲が多い日でも、雲の切れ目から山影が覗くことがあります。",
        "この街が作っているものは、たいてい誰の家にもあります。全国で生産されるトイレットペーパーのおよそ4割が富士市製で、タオルペーパーや再生家庭紙も主力です。古紙配合率100%のトイレットペーパーが日常的に抄かれていて、衛生用紙では国内屈指のシェアを持ちます。窓の外を流れていく煙突とタンクは、今日あなたが使った紙の出どころかもしれません。",
        "水の話には続きがあります。ここから3分ほど先で、列車は富士川を渡ります。そのときE席側の川上に見える白いアーチの列が「富士川水管橋」で、橋そのものが直径2.2mの巨大な水道管です。ここを1日およそ108万トンの工業用水が流れ、行き先がまさにこの製紙工場地帯。工場と橋は別々の車窓に見えますが、一本の水の線でつながっています。",
        "A席側は駿河湾・田子の浦の方向で、こちらにも港湾や別の工場群が見えます。ただし富士山と重ねて見られるのはE席側だけです。工場は24時間動いているので、早朝や夕暮れには煙突からの白い蒸気が光を受けて目立ち、夜間は構内の照明が広く灯って、暗い車窓のなかで工場だけが浮かび上がります。"
      ],
      "en": [
        "After the Mishima–Shin-Fuji stretch of Mt. Fuji, simply keep watching the Seat E side. About a minute before Shin-Fuji, the foreground switches from fields to industry. The landmark is a tall chimney painted in red and white bands, with cylindrical tanks and pipe towers clustered around it.",
        "What makes this stretch interesting is that the mills and the mountain lie in the same direction. Mt. Fuji is north of the line, and so are the mills — so a single Seat E window gives you chimneys in front and the sacred peak behind. On a clear day this is obvious, and even on cloudy days the silhouette often shows through a gap.",
        "What this town makes is probably somewhere in your house. Around forty per cent of all the toilet paper produced in Japan comes from Fuji City, alongside paper towels and recycled household tissue. Toilet paper made from one hundred per cent recovered paper is milled here as a matter of routine, and the city holds one of the country's leading shares in sanitary paper. The chimneys and tanks sliding past your window may well be where today's paper came from.",
        "The water story has a sequel. About three minutes further on, the train crosses the Fuji River. The row of white arches you see upstream on the Seat E side is the Fujikawa water pipe bridge, and the structure itself is a 2.2-metre-diameter water main. Roughly 1.08 million tonnes of industrial water flow through it every day, bound for exactly these mills. The works and the bridge look like two separate window views, but a single line of water connects them.",
        "The Seat A side faces Suruga Bay and Tagonoura, where there are ports and other industrial plants. But only Seat E lets you see the works and Mt. Fuji together. The mills run around the clock, so at dawn and dusk the white plumes catch the light, and after dark the site lighting spreads out until the plant is often the only thing visible from the window."
      ]
    },
    "guideHighlight": {
      "ja": "富士山を見終わってもE席側から目を離さないでください。新富士の1分ほど手前で、赤白の煙突を先頭に工場地帯が現れます。手前に煙突、奥に富士山という一枚は、この数十秒でしか撮れません。",
      "en": "Do not look away from Seat E once Mt. Fuji has passed. About a minute before Shin-Fuji the mills arrive, led by a red-and-white banded chimney. Chimneys in front and Mt. Fuji behind is a shot you only get in these few dozen seconds."
    },
    "media": {
      "heading": {
        "ja": "動画で見る富士の製紙工場",
        "en": "Fuji's Paper Mills in motion"
      },
      "description": {
        "ja": "富士山のふもとに広がる製紙工場地帯を通過する車窓を、投稿動画でも見られます。",
        "en": "See Fuji City's paper mills pass beneath Mt. Fuji in this window video."
      },
      "videos": [
        {
          "kind": "x",
          "url": "https://x.com/yukko27681822/status/2024325906232463473",
          "handle": "@yukko27681822",
          "accessibleTitle": {
            "ja": "富士の製紙工場のX動画",
            "en": "X video of Fuji's paper mills"
          },
          "fallbackText": {
            "ja": "新富士手前の製紙工場地帯を写した車窓動画",
            "en": "Window video of the paper mills just before Shin-Fuji"
          }
        },
        {
          "kind": "x",
          "url": "https://x.com/heartwitt/status/1369529916513939458",
          "handle": "@heartwitt",
          "accessibleTitle": {
            "ja": "富士山と製紙工場のX動画",
            "en": "X video of Mt. Fuji and the paper mills"
          },
          "fallbackText": {
            "ja": "富士山と製紙工場のコントラストを捉えた車窓動画",
            "en": "Window video capturing the contrast between Mt. Fuji and the paper mills"
          },
          "comment": {
            "ja": "富士山と工場とのコントラスト",
            "en": "The contrast between Mt. Fuji and the paper mills."
          }
        }
      ],
      "platformNote": {
        "ja": "動画はXの公式埋め込みを利用しています。",
        "en": "This video uses the official X embed."
      }
    },
    "minutesFromTokyo": 45,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 20,
    "spotting": "easy",
    "visibleWhenCloudy": true,
    "scene": "solar",
    "image": "images/20241129_fuji_paper_mills_OliverinJapan.jpg",
    "photoCredit": {
      "ja": "@OliverinJapan",
      "en": "@OliverinJapan",
      "url": "https://x.com/OliverinJapan/status/1862487767814738420",
      "date": "2024-11-29",
      "note": {
        "ja": "赤白の煙突と富士山が重なる、富士の製紙工場",
        "en": "Fuji's paper mills, with the red-and-white chimney framing Mt. Fuji."
      }
    },
    "photos": [
      {
        "src": "images/20260816_fuji_paper_mills_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える富士の製紙工場",
          "en": "Fuji's paper mills from Seat E on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-16",
        "note": {
          "ja": "右奥、雲の切れ間に富士山のシルエットが写っています",
          "en": "At the far right, Mt. Fuji's silhouette shows through a gap in the cloud."
        }
      },
      {
        "src": "images/20260903_fuji_paper_mills_fuji_michikusa.jpg",
        "alt": {
          "ja": "日本製紙工場の奥に見える富士山",
          "en": "Mt. Fuji beyond the Nippon Paper mill"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-03",
        "note": {
          "ja": "工場の設備越しに富士山の輪郭を追う",
          "en": "Mt. Fuji's outline beyond the mill equipment"
        }
      },
      {
        "src": "images/20260904_fuji_paper_mills_michikusa.jpg",
        "alt": {
          "ja": "製紙工場の煙突越しに見える富士山",
          "en": "Mt. Fuji beyond the paper-mill chimneys"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-04",
        "note": {
          "ja": "蒸気を上げる製紙工場と富士山",
          "en": "Mt. Fuji behind the steaming paper mills"
        }
      },
      {
        "src": "images/20260529_fuji_paper_mills_kamiyu_g1x_mk2.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夕暮れの富士山と製紙工場の夜景",
          "en": "Mt. Fuji and the paper mills at dusk"
        },
        "credit": {
          "ja": "@kamiyu_G1X_Mk2",
          "en": "@kamiyu_G1X_Mk2"
        },
        "sourceUrl": "https://x.com/kamiyu_G1X_Mk2/status/2060329644491223354",
        "date": "2026-05-29",
        "note": {
          "ja": "夕暮れの富士山と工場夜景のコラボ",
          "en": "A dusk collaboration between Mt. Fuji and the factory lights."
        }
      },
      {
        "src": "images/20260924_fuji-paper-mills_75983_michikusa.jpg",
        "alt": {
          "ja": "製紙工場と朝の富士山",
          "en": "Paper mills and Mt. Fuji in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "製紙工場と朝の富士山",
          "en": "Paper mills and Mt. Fuji in the morning"
        }
      },
      {
        "src": "images/20260924_fuji-paper-mills-reflection_81128_michikusa.jpg",
        "alt": {
          "ja": "製紙工場の沈殿池に映る逆さ富士",
          "en": "Mt. Fuji reflected in a settling pond at the paper mill"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "製紙工場の沈殿池に映る逆さ富士",
          "en": "Mt. Fuji reflected in a settling pond at the paper mill"
        }
      },
      {
        "src": "images/20261115_fuji-paper-mills_kouen_67349_michikusa.jpg",
        "alt": {
          "ja": "興亜工業本社工場の大煙突が虹色に光る夜の車窓",
          "en": "The chimney at Koa Kogyo’s head office mill illuminated in rainbow colours at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-15",
        "timeOfDay": "night",
        "width": 1920,
        "height": 1080,
        "note": {
          "ja": "興亜工業の大煙突を彩る「虹煙 -KOUEN-」（2026年11月11〜23日）。",
          "en": "KOUEN rainbow lighting on Koa Kogyo’s chimney, held 11–23 November 2026."
        }
      }
    ],
    "relatedSpotIds": [
      "fuji",
      "fuji-pipe-sign",
      "fujikawa-bridge"
    ],
    "references": [
      {
        "label": {
          "ja": "富士市: 「紙のまち」富士市",
          "en": "Fuji City: 'the paper town' (Japanese only)"
        },
        "url": "https://www.city.fuji.shizuoka.jp/1035050000/miryoku/p007635.html"
      },
      {
        "label": {
          "ja": "富士市: 製紙業の歴史",
          "en": "Fuji City: the history of its paper industry (Japanese only)"
        },
        "url": "https://www.city.fuji.shizuoka.jp/sangyo/c0304/fmervo00000084q7.html"
      },
      {
        "label": {
          "ja": "日本製紙グループ: 富士工場",
          "en": "Nippon Paper Group: the Fuji Mill"
        },
        "url": "https://www.nipponpapergroup.com/about/sales/fuji/"
      },
      {
        "label": {
          "ja": "日本製紙: 吉永工場と富士工場の統合（2015年）",
          "en": "Nippon Paper: the 2015 merger of the Yoshinaga and Fuji mills"
        },
        "url": "https://www.nipponpapergroup.com/news/year/2015/news150303003031.html"
      },
      {
        "label": {
          "ja": "興亜工業：大煙突ライトアップ（2026年11月11〜23日）",
          "en": "Koa Kogyo: chimney lighting, 11–23 November 2026 (Japanese)"
        },
        "url": "https://www.koa-kogyo.co.jp/news/1451/"
      },
      {
        "label": {
          "ja": "パイフォトニクス：光の作品「虹煙 -KOUEN-」",
          "en": "Pi Photonics: KOUEN rainbow light artwork (Japanese)"
        },
        "url": "https://prtimes.jp/main/html/rd/p/000000043.000041665.html"
      }
    ],
    "map": {
      "lat": 35.155,
      "lng": 138.672,
      "ja": "日本製紙 富士工場（富士地区・蓼原）",
      "en": "Nippon Paper Fuji Mill, Fuji district"
    },
    "viewpoint": {
      "lat": 35.143357,
      "lng": 138.670535
    },
    "pageChapters": [
      {
        "id": "kouen",
        "heading": {
          "ja": "期間限定、虹色に光る大煙突",
          "en": "A rainbow chimney for a limited season"
        },
        "paragraphs": {
          "ja": [
            "虹色に光るのは、興亜工業本社工場の高さ116.5mの大煙突。昼の写真で紹介する日本製紙富士工場とは別の工場です。青・緑・黄・赤へ続く光が縦に重なり、夜空へ蒸気が流れています。",
            "光の作品「虹煙 -KOUEN-」は、富士市制60周年・興亜工業設立85周年と全国工場夜景サミットin富士に合わせた企画です。2026年11月11〜23日、17〜24時の期間限定ライトアップとして案内されています。光の演出はパイフォトニクス。写真は常設の照明とは異なる、この期間の景色です。"
          ],
          "en": [
            "The rainbow-lit chimney belongs to Koa Kogyo’s head office mill and stands 116.5 metres tall. It is a different factory from the Nippon Paper Fuji Mill shown in the daytime photographs. Bands of blue, green, yellow and red rise above the plant, with a plume drifting into the night sky.",
            "The light artwork KOUEN marks Fuji City’s 60th anniversary, Koa Kogyo’s 85th anniversary and the National Factory Night View Summit in Fuji. The announced run is 11–23 November 2026, from 17:00 to midnight, with lighting by Pi Photonics. This photograph records that limited installation, rather than a permanent illumination."
          ]
        },
        "photos": [
          {
            "src": "images/20261115_fuji-paper-mills_kouen_67349_michikusa.jpg",
            "alt": {
              "ja": "興亜工業本社工場の大煙突が虹色に光る夜の車窓",
              "en": "The chimney at Koa Kogyo’s head office mill illuminated in rainbow colours at night"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-11-15",
            "timeOfDay": "night",
            "width": 1920,
            "height": 1080,
            "note": {
              "ja": "興亜工業の大煙突を彩る「虹煙 -KOUEN-」（2026年11月11〜23日）。",
              "en": "KOUEN rainbow lighting on Koa Kogyo’s chimney, held 11–23 November 2026."
            }
          }
        ]
      }
    ]
  },
  {
    id: "fujikawa-bridge",
    icon: "🌉",
    ja: { name: "富士川橋梁と水管橋", area: "新富士 → 静岡", hook: "川と富士が、一度に来る。", story: "新富士を出てまもなく、列車は全長約1,373mの富士川橋梁で富士川を渡ります。このときE席側の川上に、白いアーチをいくつも連ねた橋が並走して見えます。これが富士川水管橋。橋そのものが直径2.2mの巨大な水道管で、富士市の工場地帯へ1日およそ108万トンの工業用水を送っています。晴れた日には、そのアーチの列の向こうに富士山が立ちます。川、白いアーチ、そして富士山が一度に窓へ入る十数秒。渡り終えるとすぐトンネルなので、心の準備は橋に乗る前に。" },
    en: { name: "Fujikawa Bridge and the Water Pipe Bridge", area: "Shin-Fuji → Shizuoka", hook: "River and Fuji in one frame.", story: "Soon after Shin-Fuji, the train crosses the Fuji River on the roughly 1,373-metre Fujikawa Bridge. Look upstream on the Seat E side and you will see a line of white arches running parallel to you. That is the Fujikawa water pipe bridge — the structure itself is a 2.2-metre-diameter water main, carrying around 1.08 million tonnes of industrial water a day to Fuji City's mills. On a clear day, Mt. Fuji stands beyond that row of arches. River, white arches and the mountain arrive in the window together for a dozen seconds or so. A tunnel follows immediately after the crossing, so get ready before you reach the bridge." },
    pageTitle: {
      ja: "新幹線から見える富士川橋梁と富士川水管橋｜白いアーチ越しの富士山 | 新幹線の窓",
      en: "The Fujikawa Bridge and Water Pipe Bridge | Mt. Fuji beyond White Arches | Shinkansen Window",
    },
    pageHeading: {
      ja: "白いアーチの向こうに立つ、富士川の富士山",
      en: "Mt. Fuji beyond the white arches of the Fuji River",
    },
    pageHeadingChunks: {
      ja: ["白いアーチの", "向こうに立つ、", "富士川の富士山"],
      en: ["Mt. Fuji beyond the white arches", "of the Fuji River"],
    },
    metaDescription: {
      ja: "東海道新幹線の新富士〜静岡で富士川を渡る十数秒に、E席側で富士川水管橋の白いアーチ越しの富士山が見えます。橋の規模・水管橋の役割・見えるタイミングを車窓写真と地図で解説します。",
      en: "In the dozen seconds it takes to cross the Fuji River between Shin-Fuji and Shizuoka, Seat E gives you Mt. Fuji beyond the white arches of the Fujikawa water pipe bridge. Learn the scale of both bridges, what the pipe carries, and exactly when to look.",
    },
    sectionHeading: {
      ja: "水管橋とは何か、なぜアーチが並ぶのか",
      en: "What the water pipe bridge is, and why it is a row of arches",
    },
    pageStory: {
      ja: "新幹線が渡る富士川橋梁とは別に、そのすぐ川上に並走しているのが富士川水管橋です。全長は約1,040m、白いアーチが10連ならぶ独特の姿をしています。これは装飾ではなく構造で、直径2,200mmの鋼管そのものをアーチで補剛するランガー形式。つまり橋の上に水道管が載っているのではなく、水道管が橋になっています。1960年代後半の架設当時、この形式としては日本最大で、世界でも有数の長大水管橋でした。1970年の富士市広報は表紙で「富士川に世界一の水管橋」と紹介しています。運んでいるのは飲み水ではなく工業用水で、行き先は下流の製紙工場地帯です。",
      en: "The Fujikawa Bridge that the Shinkansen crosses is not the white one. Running parallel just upstream is the Fujikawa water pipe bridge: about 1,040 metres long, formed of ten white arches. The arches are structure, not decoration — this is a Langer design in which a 2,200-millimetre steel pipe is itself stiffened by the arch above it. The water main is not carried by the bridge; the water main is the bridge. When it was built in the late 1960s it was the largest of its type in Japan and among the longest water pipe bridges in the world; Fuji City's public magazine put it on its cover in 1970 as the world's greatest water pipe bridge. What flows through it is industrial water, not drinking water, and it is bound for the paper mills downstream.",
    },
    explainer: {
      "heading": {
        "ja": "十数秒をどう使うか",
        "en": "How to spend the dozen seconds"
      },
      "ja": [
        "新富士を出たら、E席側の窓に張りついてください。橋に乗ると視界がひらけ、広い河原と水面、その川上に白いアーチの列が現れます。富士山は正面やや右、アーチの向こうに立ちます。",
        "渡り終えた直後にトンネルへ入ります。つまり「気づいてから探す」では間に合いません。新富士を出た時点で身構えておくのが唯一のコツです。",
        "冬から早春は、雪をかぶった富士山と白いアーチが対になって、いちばん絵になります。夏は富士山が空に溶けやすいので、その場合はアーチと河原の広さを楽しむ区間だと割り切るのが現実的です。",
        "A席側は下流、駿河湾の方向です。富士山は見えませんが、河口へ向かって広がる河原と、遠くに海が見えることがあります。",
        "水管橋の向こうをよく見ると、小さな観覧車が見えます。東名高速道路・富士川サービスエリア上りの「Fuji Sky View」です。地上60mの観覧車ですが、車窓では白い水管橋と周囲の建物を目印に、その奥の輪を探してみてください。2026年9月24日の上り列車から撮影した2枚を掲載しています。"
      ],
      "en": [
        "Once you leave Shin-Fuji, stay at the Seat E window. As the train reaches the bridge the view opens onto a broad gravel riverbed and the water, with the row of white arches upstream. Mt. Fuji stands ahead and slightly right, beyond the arches.",
        "A tunnel begins the moment the crossing ends. There is no time to notice it and then go looking — the only trick is to be ready as you pull out of Shin-Fuji.",
        "Winter and early spring are the best pairing: a snow-capped Fuji above white arches. In summer the mountain tends to dissolve into the sky, and it is more realistic to enjoy the arches and the width of the riverbed instead.",
        "The Seat A side looks downstream toward Suruga Bay. There is no Mt. Fuji, but the riverbed widens toward the mouth and the sea is sometimes visible in the distance.",
        "Look beyond the water pipe bridge for a small Ferris wheel. Fuji Sky View stands at the Tokyo-bound Fujikawa Service Area on the Tomei Expressway and rises 60 metres above the ground. From the train, use the white bridge and nearby buildings to locate the distant wheel. These two photographs were taken from an eastbound train on 24 September 2026."
      ]
    },
    pageChapters: [
      {
        id: "frequency-divide",
        kind: "background",
        eyebrow: "BEYOND THE VIEW",
        diagram: "fujikawa-frequency",
        heading: {
          ja: "富士川と50Hz・60Hz：｜車窓から知る電気の境界",
          en: "Fujikawa and Japan’s 50/60 Hz divide",
        },
        paragraphs: {
          ja: [
            "日本の家庭用電力は、富士川と新潟県の糸魚川あたりを境に、東が50Hz、西が60Hz。境界付近には混合地区もあり、一本の線では区切れません。",
            "明治時代に東京がドイツ製の50Hz発電機、大阪がアメリカ製の60Hz発電機を導入した歴史が背景にあります。",
            "東海道新幹線の走行用電力は全線60Hzです。富士川より東では、電力会社から受けた50Hzの電気を60Hzへ変換しています。車内コンセントの仕様や、橋での切替を示す説明ではありません。",
          ],
          en: [
            "The river below is also a landmark in Japan’s electricity story. Eastern Japan generally uses 50 Hz power and western Japan 60 Hz, with the divide running roughly between Fujikawa and Itoigawa in Niigata. There are local exceptions near the boundary.",
            "The split traces back to German-built 50 Hz generators introduced in Tokyo and American-built 60 Hz generators in Osaka.",
            "The Tokaido Shinkansen itself uses 60 Hz traction power throughout its route. East of Fujikawa, frequency converters change the utility supply from 50 Hz to 60 Hz. This describes traction power; it does not specify passenger sockets or a switch at the bridge.",
          ],
        },
      },
      {
        id: "charging-in-japan",
        kind: "background",
        languages: ["en"],
        eyebrow: "TRAVEL NOTES",
        heading: {
          en: "Will my devices work in Japan?",
        },
        paragraphs: {
          en: [
            "Japan’s standard household supply is 100 V, and two-flat-pin Type A plugs are common. Check your charger’s INPUT label. “100–240 V, 50/60 Hz” covers Japan’s voltage and both regional frequencies; still follow the manufacturer’s instructions and use a suitable plug connection.",
            "A voltage range alone does not confirm frequency compatibility. A label showing only 110–240 V or 120 V does not include 100 V. A plug adapter changes the connection, not the voltage or frequency.",
            "Check hair dryers, straighteners and other heating or motor-driven appliances individually. If compatibility is unclear, ask the manufacturer before use, or ask your accommodation about available appliances.",
          ],
        },
      },
    ],
    guideHighlight: {
      ja: "新富士を出たらE席側で構えてください。橋に乗った瞬間に河原がひらけ、川上に白いアーチが並びます。その向こうが富士山です。渡り終えるとすぐトンネルなので、探し始めるのでは遅すぎます。",
      en: "Be at the Seat E window as you leave Shin-Fuji. The moment the train reaches the bridge the riverbed opens up and the white arches line up upstream, with Mt. Fuji beyond them. A tunnel follows straight after the crossing, so starting to look once you are on the bridge is already too late.",
    },
    minutesFromTokyo: 45.75, side: "E", category: "notable", confidence: "verified", durationSec: 20, spotting: "easy", visibleWhenCloudy: true, scene: "bay",
    image: "images/20261130_fujikawa-bridge_michikusa.jpg",
    photoCredit: {"ja": "michikusa", "en": "michikusa", "date": "2026-11-30", "note": {"ja": "富士川の水面、白い水管橋と雪化粧の富士山", "en": "The Fuji River, the white water pipe bridge and snow-capped Mt. Fuji"}},
    photos: [
      {"src": "images/20260530_fujikawa_bridge_2_michikusa.jpg", "alt": {"ja": "初夏の河原と白いアーチの向こうに富士山", "en": "Early-summer riverbed, white arches and Mt. Fuji beyond"}, "credit": {"ja": "michikusa", "en": "michikusa"}, "date": "2026-05-30"},
      {
        "src": "images/20261018_fuji-sky-view_night_0_michikusa.jpg",
        "alt": {
          "ja": "夜の富士川の奥に緑色に光るFuji Sky View",
          "en": "Fuji Sky View glowing green beyond the Fuji River at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-18",
        "timeOfDay": "night",
        "note": {
          "ja": "暗い川の向こうに、緑色に光る観覧車の輪が見えます。",
          "en": "A green-lit Ferris wheel stands out beyond the dark river."
        }
      },
      {
        "src": "images/20220205_fujikawa_bridge_michikusa.jpg",
        "alt": {
          "ja": "富士川越しに見る冠雪の富士山と富士川水管橋",
          "en": "Snow-capped Mt. Fuji across the Fuji River with the water pipe bridge"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2022-02-05",
        "note": {
          "ja": "富士川越しの富士山",
          "en": "Mt. Fuji across the Fuji River"
        }
      },
      {
        "src": "images/20260903_fujikawa_cloudy_michikusa.jpg",
        "alt": {
          "ja": "曇天の富士川を渡る新幹線の車窓",
          "en": "The Fuji River from a Shinkansen window under cloud"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-03",
        "note": {
          "ja": "曇りの日は、川幅と白いアーチの存在感が際立つ",
          "en": "On a cloudy day, the river's width and white arches stand out"
        }
      },
      {
        "src": "images/20260924_fujikawa-bridge_21859_michikusa.jpg",
        "alt": {
          "ja": "富士川橋梁から眺める水管橋と富士山",
          "en": "The water pipe bridge and Mt. Fuji from the Fujikawa railway crossing"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "富士川橋梁から眺める水管橋と富士山",
          "en": "The water pipe bridge and Mt. Fuji from the Fujikawa railway crossing"
        }
      },
      {
        "src": "images/20260924_fuji-sky-view_30973_michikusa.jpg",
        "alt": {
          "ja": "水管橋の向こうに見えるFuji Sky Viewの観覧車",
          "en": "Fuji Sky View Ferris wheel beyond the water pipe bridge"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "水管橋の向こうに見えるFuji Sky Viewの観覧車",
          "en": "Fuji Sky View Ferris wheel beyond the water pipe bridge"
        }
      },
      {
        "src": "images/20260924_fuji-sky-view_33058_michikusa.jpg",
        "alt": {
          "ja": "水管橋の向こうに見えるFuji Sky Viewの観覧車",
          "en": "Fuji Sky View Ferris wheel beyond the water pipe bridge"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "水管橋の向こうに見えるFuji Sky Viewの観覧車",
          "en": "Fuji Sky View Ferris wheel beyond the water pipe bridge"
        }
      }
    ],
    relatedSpotIds: ["fuji", "fuji-paper-mills", "shimizu-port-chikyu"],
    references: [{ label: { ja: "Fuji Sky View：公式案内", en: "Fuji Sky View: official information (Japanese)" }, url: "https://www.senyo.co.jp/company/archivements/" }, REFERENCES.fujikawaBridgeSuruga, REFERENCES.fujikawaSuikankyoDoboku],
    pageReferences: [REFERENCES.chudenFrequencyDivide, REFERENCES.chudenMixedFrequencies, REFERENCES.kepcoFrequencyHistory, REFERENCES.jrCentralFrequencyConversion, ...[REFERENCES.jntoElectricity, REFERENCES.jntoTravelPlanning, REFERENCES.appleAdapterInput, REFERENCES.brennenstuhlTravelAdapter].map(reference => ({ ...reference, languages: ["en"] }))],
    map: { lat: 35.1452, lng: 138.6303, ja: "富士川水管橋", en: "Fujikawa water pipe bridge" },
    // GSI bridge centre; seven fast-train GPX station-crossing inverses: median 45.747 min.
    // A common centre gives both directions about 20 s before bridge entry with the native 30 s short cue.
    viewpoint: { lat: 35.13813, lng: 138.63160 },
  },
  {
    id: "left-fuji",
    icon: "🔭",
    ja: { name: "左富士", area: "静岡駅を過ぎ、安倍川を渡ってまもなく", hook: "海側A席に、数秒だけ富士山。", story: "東京から新大阪方面へ向かうなら、静岡駅を過ぎ、安倍川を渡ってまもなくのタイミング。ふつう富士山はE席（山側）のものですが、この短い区間だけ、線路が大きく南へ膨らむため、進行方向左手＝A席・海側に富士山が回り込みます。江戸期の東海道でも、平塚〜茅ヶ崎の「南湖の左富士」、静岡・吉原の「吉原の左富士」が旅の名所として絵に描かれ、和歌に詠まれてきました。今の新幹線からは数秒の出会いですが、A席のあなたにもちゃんと出番があります。" },
    en: { name: "Left-Side Fuji", area: "Just after Shizuoka Sta. and the Abe River", hook: "Fuji switches sides for a few seconds.", story: "Heading from Tokyo toward Shin-Osaka, start looking just after Shizuoka Station, soon after crossing the Abe River. Mt. Fuji normally belongs to Seat E (the mountain side), but in this short stretch the line curves distinctly southward, and the mountain briefly appears on the left — the Seat A / sea side. On the old Edo-period Tokaido highway, this rare geometry was famous enough that the 'Nango Left-Fuji' near Chigasaki and the 'Yoshiwara Left-Fuji' near modern Fuji City became noted travel sights, painted in woodblock prints and celebrated in poetry. Today it is a matter of seconds, but Seat A finally has its moment." },
    pageTitle: {
      ja: "新幹線から見える「左富士」｜A席から富士山が見える珍しい区間 | 新幹線の窓",
      en: "Left-Side Fuji from the Shinkansen | The Rare Seat-A View | Shinkansen Window",
    },
    pageHeading: {
      ja: "A席側にあらわれる、幸運の左富士",
      en: "The lucky Left-side Fuji from Seat A",
    },
    pageHeadingChunks: {
      ja: ["A席側にあらわれる、", "幸運の左富士"],
      en: ["The lucky Left-side Fuji", "from Seat A"],
    },
    metaDescription: {
      ja: "東海道新幹線で、静岡駅を過ぎ安倍川を渡ってまもなくのA席側に、ほんの数秒だけ富士山が見える「左富士」区間があります。歴史的な左富士の背景、見え方の条件、通過タイミングを解説します。",
      en: "On the Tokaido Shinkansen, just after Shizuoka Station and the Abe River, Mt. Fuji briefly appears on the Seat A side — the famous 'Left-side Fuji.' Learn its historical background on the old Tokaido, when it is visible, and how to spot it in a few seconds from the train.",
    },
    sectionHeading: {
      ja: "なぜ左（A席）に富士山が見える？",
      en: "Why does Fuji appear on the left (Seat A)?",
    },
    pageStory: {
      ja: "東海道新幹線は基本的に、東京と新大阪をほぼ東西に結んでいます。そのため、日本の中央に立つ富士山は、進行方向の北側＝E席（山側）から見えるのが原則です。ところが静岡駅を出て安倍川を渡ったあとの短い区間、路線が海側（南）へ大きく膨らむ形で曲がり、富士山が一時的に進行方向の左手＝A席側に回り込みます。これが車窓で言う「左富士」です。江戸期の東海道でも同じ現象が起き、平塚〜茅ヶ崎の「南湖の左富士」と、静岡吉原の「吉原の左富士」の2か所が、旅人にとって珍しい光景として名所化していました。歌川広重の浮世絵にも「東海道五拾三次之内 吉原 左富士」として描かれています。",
      en: "The Tokaido Shinkansen mostly runs east-west between Tokyo and Shin-Osaka. Since Mt. Fuji stands roughly to the north, it is normally seen from Seat E — the mountain side of the train, which is the right-hand window when you are heading toward Kyoto. But in a short stretch just after Shizuoka Station and the Abe River, the line curves noticeably southward toward the sea, and Fuji briefly appears on the left side of the train — Seat A. That is the classic 'Hidari-Fuji' or Left-side Fuji. The same geometry existed on the old Edo-period Tokaido highway, where two spots became famous for this effect: 'Nango Hidari-Fuji' near Chigasaki, and 'Yoshiwara Hidari-Fuji' near today's Fuji City. Utagawa Hiroshige painted the latter as 'Yoshiwara: Left-side Fuji' in his celebrated Fifty-three Stations of the Tokaido woodblock series.",
    },
    explainer: {
      heading: { ja: "見え方のコツと、季節の話", en: "How to catch it, and how the season matters" },
      ja: [
        "新大阪方面へ向かう列車では、静岡駅を出て安倍川を渡ってまもなく、静岡市駿河区の短い区間で左富士を探せます。見えるのは数秒〜十数秒程度。A席側の建物や工場の間に富士山が現れるので、先に窓へ視線を向けておきましょう。",
        "冬から早春は雪を戴いた富士山の輪郭がはっきり見え、A席側の街並みや工場の間からでも見つけやすくなります。雪のない夏場は空気の色に富士山が溶け込みやすく、想像以上に見つけにくいことがあります。雲や雨、霞で見えないこともあります。三島〜新富士のE席側は、より近くから富士山を眺められる別の区間ですが、そちらも天候によって見えないことがあります。",
        "東京方面の列車でも探すのはA席側です。進行方向では右側になるため、左側を探さないようにしてください。「左富士」は新大阪方面へ走る時の呼び名です。",
      ],
      en: [
        "On trains toward Shin-Osaka, this brief view occurs in Suruga Ward, Shizuoka, soon after the Abe River crossing. The opportunity lasts only a few seconds to around 10–15 seconds. Look for Fuji between buildings and factories on the Seat A side, and have your eyes on the window in advance.",
        "In winter and early spring, snow-capped Fuji stands out crisply and you can pick it out even between the buildings and factories on the Seat A side. In snowless summer months, Fuji melts into a similar sky color and can be surprisingly hard to find. Clouds, rain or haze may hide this view. The Seat E view between Mishima and Shin-Fuji offers a closer view in another part of the journey, but visibility there also depends on the weather.",
        "On Tokyo-bound trains, look on the Seat A side as well: this is the right side in the direction of travel. The name Left-side Fuji refers to the view when heading toward Shin-Osaka.",
      ],
    },
    guideHighlight: {
      ja: "安倍川を渡ったら、A席側の建物の間を探してください。ビルや工場の合間から、富士山の頂上部だけ、あるいは輪郭全体がすっと差し込んできます。数秒で消えるので、スマホから顔を上げて窓の外へ視線を先に向けておくのが最大のコツです。",
      en: "As soon as the train finishes crossing the Abe River, focus on the sky slightly above the horizon on the Seat A (sea) side. Fuji — sometimes only the summit, sometimes the whole outline — slips into view between buildings and factories. It lasts only a few seconds, so the single best trick is to look up from your phone in advance and keep your eyes on the window.",
    },
    minutesFromTokyo: 54, side: "A", category: "notable", confidence: "verified", durationSec: 5, spotting: "moderate", scene: "leftfuji",
    routeNote: {
      ja: "東京から新大阪方面へ向かう場合は、静岡駅を過ぎて安倍川を渡った直後、A席・海側の窓を見てください。新大阪から東京方面へ向かう場合は、通過順が逆になります。",
      en: "From Tokyo toward Shin-Osaka, watch the left-hand window (Seat A) just after Shizuoka Station and the Abe River crossing. Toward Tokyo, the order is reversed.",
    },
    image: "images/20240410_left_fuji_earlyretiremile.jpg",
    ogImage: "images/20260513_left_fuji.jpg",
    photoCredit: { ja: "@earlyretiremile", en: "@earlyretiremile", url: "https://x.com/earlyretiremile/status/1777853629682405657" },
    photos: [
      {
        "src": "images/20261107_left-fuji_43661_michikusa.jpg",
        "alt": {
          "ja": "新幹線のA席側から、街並みの向こうに見える富士山",
          "en": "Mt. Fuji beyond the rooftops on the Seat A side of the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "A席側の街並みと富士山",
          "en": "Fuji above the rooftops on the Seat A side"
        }
      },
      {
        src: "images/20260513_left_fuji.jpg",
        alt: { ja: "新幹線のA席側から見える左富士", en: "Left-side Fuji from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-13",
        note: { ja: "雪がないと見つけるのがさらに大変。", en: "Without snow, it is even harder to spot." },
      },
      {
        src: "images/20241212_left_fuji_kawasan3.jpg",
        alt: { ja: "新幹線のA席側から見える冬の左富士", en: "Winter Left-Side Fuji from Seat A" },
        credit: { ja: "@kawasan3", en: "@kawasan3" },
        sourceUrl: "https://x.com/kawasan3/status/1866984276581028088",
      },
    ],
    references: [REFERENCES.leftFujiTrafficNews, REFERENCES.leftFujiWiki],
    map: { lat: 35.360625, lng: 138.727363, ja: "富士山", en: "Mt. Fuji" },
    viewpoint: { lat: 34.95366971111815, lng: 138.36849158839897 },
  },
  {
    id: "shimizu-port-chikyu",
    icon: "🏗️",
    ja: { name: "清水港とちきゅう", area: "新富士 → 静岡", hook: "港にそびえる、白い掘削やぐらの船。", story: "新富士から静岡へ向かう途中、A席側の遠くに清水港のガントリークレーンが並び、その合間に、船体の中央から高さ約70mの白い掘削やぐら（デリック）を突き上げた船が見えることがあります。これが、地球深部探査船「ちきゅう」。国立研究開発法人JAMSTEC（海洋研究開発機構）が運用する日本の科学掘削船で、海底面下7,000mまでライザーで掘り進める能力を持ち、南海トラフや日本海溝の地震発生帯掘削、地球史や海底下生命の研究などで世界的な成果を挙げてきました。清水港は「ちきゅう」の母港のひとつで、航海の合間には港に戻ってメンテナンスを受けます。作業出港中は見えないので、姿があれば少し運の良い車窓です。" },
    en: { name: "Shimizu Port and CHIKYU", area: "Shin-Fuji → Shizuoka", hook: "A white drilling tower at port.", story: "Between Shin-Fuji and Shizuoka, look far off on the Seat A side for the gantry cranes of Shimizu Port. Between them, you may sometimes spot a ship with a white drilling derrick — about 70 meters tall — standing up from the middle of its hull. That is the deep-sea scientific drilling vessel CHIKYU, operated by Japan's JAMSTEC (Japan Agency for Marine-Earth Science and Technology). Equipped with a riser system, it can drill up to about 7,000 meters below the seafloor and has produced globally significant results in seismogenic-zone drilling at the Nankai Trough and Japan Trench, as well as in Earth-history and subseafloor-life research. Shimizu is one of its home ports; when it is out on a mission you will not see it, so catching it in port is a small stroke of luck." },
    pageTitle: {
      ja: "新幹線から見える清水港と「ちきゅう」｜JAMSTECの地球深部探査船 | 新幹線の窓",
      en: "Shimizu Port and CHIKYU from the Shinkansen | JAMSTEC's Deep-Sea Drilling Vessel",
    },
    pageHeading: {
      ja: "港のクレーンの中に立つ、白い掘削やぐら——清水港と「ちきゅう」",
      en: "A white drilling tower among the cranes: Shimizu Port and CHIKYU",
    },
    pageHeadingChunks: {
      ja: ["港のクレーンの", "中に立つ、", "白い掘削やぐら——", "清水港と", "「ちきゅう」"],
      en: ["A white drilling tower among the cranes:", "Shimizu Port and CHIKYU"],
    },
    metaDescription: {
      ja: "新富士〜静岡の新幹線A席側に見える、清水港のクレーン群と地球深部探査船「ちきゅう」。JAMSTECが運用する掘削船の能力・南海トラフや科学掘削の役割・見つけ方をまとめて紹介します。",
      en: "Between Shin-Fuji and Shizuoka, Seat A on the Shinkansen looks toward Shimizu Port and JAMSTEC's deep-sea drilling vessel CHIKYU. Learn what this scientific drilling ship does — from Nankai Trough seismogenic-zone research to subseafloor life — and how to spot it.",
    },
    sectionHeading: {
      ja: "「ちきゅう」はどんな船？",
      en: "What kind of ship is CHIKYU?",
    },
    pageStory: {
      ja: "「ちきゅう」は、JAMSTECが運航する国内唯一の大型科学掘削船です。全長210m、幅38m、船体中央から突き出す白い掘削やぐら（デリック）はそれ自体の高さが約70mあり、船底からの全高は約130mと、外洋船としては特異な姿をしています。石油掘削船と同じ「ライザー掘削」方式を採用し、水深2,500m級の海域で、海底面下7,000mまで掘り抜くことができます。石油探査ではなく、地球科学のための掘削を目的に設計された、世界的にも極めて数の少ない専用船です。",
      en: "CHIKYU is the only large-scale scientific drilling vessel of its kind operated in Japan, run by JAMSTEC. It is 210 meters long and 38 meters wide, and the white drilling derrick rising from its center is about 70 meters tall, while the vessel measures about 130 meters from keel to top, making it look unlike any regular ocean-going ship. Using riser drilling technology developed originally for offshore oil work, it can drill up to 7,000 meters below the seafloor in water depths of about 2,500 meters. It is one of very few vessels in the world designed specifically for scientific — rather than commercial — drilling.",
    },
    explainer: {
      heading: { ja: "何のために掘っている？", en: "What is it drilling for?" },
      ja: [
        "「ちきゅう」の代表的なミッションのひとつが、南海トラフ地震発生帯掘削計画（NanTroSEIZE）です。紀伊半島沖の海底下深部に眠るプレート境界を実際に掘り、地震のしくみを直接調べようという世界初の試みで、掘削孔内に設置した長期観測装置（LTBMS）は今もリアルタイムで地震・地殻変動データを送り続けています。東北地方太平洋沖地震（東日本大震災）の後には、日本海溝の断層帯を掘削し、巨大地震で断層がどのようにずれたかを直接調べる調査（JFAST）も実施しました。",
        "海底から採取する堆積物や岩石のコアは、地球の環境変動を調べる手がかりになります。「ちきゅう」は、海底下深部に生命がどこまで存在するかを探る「深部生命圏」の研究にも取り組んでいます。",
        "清水港は、こうした長期航海の合間に「ちきゅう」が寄港・整備を受ける母港のひとつです。船体のスケールと運用の規模感を、車窓から一瞬でも感じられるのは貴重な機会と言えます。",
      ],
      en: [
        "One of CHIKYU's flagship missions is the Nankai Trough Seismogenic Zone Experiment (NanTroSEIZE) off the Kii Peninsula — the first attempt in the world to drill directly into a plate-boundary fault system to study how great earthquakes originate. Long-term borehole monitoring stations (LTBMS) installed in those holes continue to transmit seismic and crustal-deformation data in near-real time. After the 2011 Tohoku earthquake, the ship carried out the Japan Trench Fast Drilling Project (JFAST), drilling into the ruptured fault of the Japan Trench to directly measure how the fault had slipped during the event.",
        "Sediment and rock cores retrieved from beneath the seafloor provide clues to past environmental change. CHIKYU also studies the deep biosphere: how far life extends beneath the seafloor.",
        "Shimizu is one of the ports where the ship returns between long expeditions for maintenance and preparation. Being able to sense the scale of this working vessel from the train window, even for a few seconds, is a rare treat.",
      ],
    },
    guideHighlight: {
      ja: "新富士を過ぎたら、A席側の遠くに港のクレーン群を探してください。ずらりと並ぶ細長いクレーンの合間に、頭に白い格子状のやぐらを載せた船があれば、それが「ちきゅう」です。港にいない日もあるので、いなくても気を落とさず、清水の港湾工業景として楽しむのがおすすめです。夜は港全体が作業灯とクレーンの明かりに縁取られ、暗い海面を背にした「ちきゅう」のやぐらが昼よりもかえって見分けやすくなります。",
      en: "After Shin-Fuji, look far off on the Seat A side for the row of gantry cranes at Shimizu Port. If, among them, you see a ship with a tall white lattice tower rising from its middle, that is CHIKYU. It is not always in port; if it is gone, just enjoy the industrial harbor scenery of Shimizu instead. At night the whole port is outlined by work lights and crane lamps, and CHIKYU's derrick against the dark water can actually be easier to pick out than by day.",
    },
    minutesFromTokyo: 50, side: "A", category: "notable", confidence: "source-backed", durationSec: 5, spotting: "moderate", visibleWhenCloudy: true, scene: "bay",
    image: "images/20240119_shimizu_port_chikyu_senba16530315.jpg",
    photoCredit: {
      ja: "@senba16530315",
      en: "@senba16530315",
      url: "https://x.com/senba16530315/status/1748226462862508427",
      note: { ja: "ガントリークレーンの合間に見える、停泊中の「ちきゅう」の巨大なデリック", en: "CHIKYU's huge derrick, docked between the gantry cranes" },
    },
    photos: [
      {
        "src": "images/20261107_chikyu_2079_michikusa.jpg",
        "alt": {
          "ja": "清水港の街並みの向こうにそびえる「ちきゅう」の掘削やぐら",
          "en": "The tall drilling derrick of CHIKYU beyond the rooftops of Shimizu"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "街並みの奥に見える「ちきゅう」",
          "en": "CHIKYU beyond the rooftops"
        }
      },
      {
        "src": "images/20261018_shimizu-port-chikyu_night_8189_michikusa.jpg",
        "alt": {
          "ja": "夜の清水港で作業灯に照らされたちきゅうのデリック",
          "en": "CHIKYU’s drilling derrick illuminated by work lights at Shimizu Port at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-18",
        "timeOfDay": "night",
        "note": {
          "ja": "港のクレーンの間に、作業灯に照らされたちきゅうのデリックが見えます。",
          "en": "CHIKYU’s drilling derrick is lit by work lights between the port cranes."
        }
      },
      {
        "src": "images/20260712_shimizu_port_chikyu_1_michikusa.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える清水港とちきゅう",
          "en": "Shimizu Port and CHIKYU from Seat A on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "港のクレーン越しに見える、ちきゅうのデリック",
          "en": "CHIKYU's derrick beyond the port cranes"
        }
      },
      {
        "src": "images/20260712_shimizu_port_chikyu_2_michikusa.jpg",
        "alt": {
          "ja": "新幹線から見える清水港のクレーンとちきゅう",
          "en": "Port cranes and CHIKYU from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "清水港の工業景と、停泊中のちきゅう",
          "en": "Shimizu Port industry with CHIKYU docked"
        }
      },
      {
        "src": "images/20260629_shimizu_port_chikyu_morning_michikusa.jpg",
        "alt": {
          "ja": "朝の新幹線から見える清水港とちきゅう",
          "en": "Shimizu Port and CHIKYU in the morning from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "朝の港に、ちきゅう",
          "en": "CHIKYU in the morning port"
        }
      },
      {
        "src": "images/20260629_2242_shimizu_port_chikyu_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の新幹線から見える清水港とちきゅう",
          "en": "Shimizu Port and CHIKYU at night from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "夜の港に、ちきゅう",
          "en": "CHIKYU in the night port"
        }
      },
      {
        "src": "images/20260820_shimizu_port_chikyu_1_michikusa.jpg",
        "alt": {
          "ja": "曇り空の朝、クレーンの列の奥にちきゅうの櫓が立つ清水港",
          "en": "Shimizu Port on a cloudy morning, CHIKYU's derrick standing beyond a line of cranes"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-20",
        "note": {
          "ja": "2026-08-20 · 品川06:00発のぞみ99号で06:43撮影",
          "en": "2026-08-20 · Nozomi 99 from Shinagawa, taken at 06:43."
        }
      },
      {
        "src": "images/20260820_shimizu_port_chikyu_2_michikusa.jpg",
        "alt": {
          "ja": "電線越しに大きく捉えたちきゅうの掘削櫓",
          "en": "CHIKYU's drilling derrick framed large through the overhead wires"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-20",
        "note": {
          "ja": "2026-08-20 · 2秒後、櫓が真横に来たところ",
          "en": "2026-08-20 · Two seconds later, with the derrick abeam."
        }
      },
      {
        "src": "images/20260924_shimizu-port-chikyu_43876_michikusa.jpg",
        "alt": {
          "ja": "朝の清水港に停泊する「ちきゅう」",
          "en": "Chikyu berthed at Shimizu Port in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝の清水港に停泊する「ちきゅう」",
          "en": "Chikyu berthed at Shimizu Port in the morning"
        }
      }
    ],
    media: {
      heading: { ja: "動画で見る清水港とちきゅう", en: "Shimizu Port and CHIKYU in motion" },
      description: { ja: "清水港のクレーンと、白い掘削やぐらを掲げる「ちきゅう」を、投稿動画でも確かめられます。", en: "See Shimizu Port's cranes and CHIKYU's white drilling derrick in motion." },
      videos: [
        {
          kind: "youtube",
          id: "rUHTtSjrr7U",
          title: { ja: "清水港とちきゅうの車窓動画 1", en: "Shimizu Port and CHIKYU window video 1" },
          url: "https://www.youtube.com/watch?v=rUHTtSjrr7U",
        },
        {
          kind: "youtube",
          id: "MbiVkPPQaOw",
          title: { ja: "清水港とちきゅうの車窓動画 2", en: "Shimizu Port and CHIKYU window video 2" },
          url: "https://www.youtube.com/watch?v=MbiVkPPQaOw",
        },
        {
          kind: "x",
          url: "https://x.com/tomo370/status/1788563724166746292",
          handle: "@tomo370",
          accessibleTitle: { ja: "清水港とちきゅうのX動画 3", en: "Third X video of Shimizu Port and CHIKYU" },
          fallbackText: { ja: "清水港とちきゅうを通過する車窓動画", en: "Passing Shimizu Port and CHIKYU from the Shinkansen window" },
        },
        {
          kind: "x",
          url: "https://x.com/Carmisatasvin/status/2033507101855842753",
          handle: "@Carmisatasvin",
          accessibleTitle: { ja: "清水港とちきゅうのX動画 4", en: "Fourth X video of Shimizu Port and CHIKYU" },
          fallbackText: { ja: "清水港の車窓とちきゅうを写した投稿動画", en: "A window view of Shimizu Port and CHIKYU" },
        },
        {
          kind: "x",
          url: "https://x.com/SDmeTV6NPq0xWMI/status/1766963730494181879",
          handle: "@SDmeTV6NPq0xWMI",
          orientation: "portrait",
          accessibleTitle: { ja: "清水港とちきゅうのX動画 5", en: "Fifth X video of Shimizu Port and CHIKYU" },
          fallbackText: { ja: "港のクレーン越しに見るちきゅうの車窓動画", en: "CHIKYU seen beyond the port cranes" },
        },
        {
          kind: "x",
          url: "https://x.com/keaton_n18/status/1807362136295051274",
          handle: "@keaton_n18",
          orientation: "portrait",
          accessibleTitle: { ja: "清水港とちきゅうのX動画 6", en: "Sixth X video of Shimizu Port and CHIKYU" },
          fallbackText: { ja: "新幹線から見える清水港とちきゅうの車窓動画", en: "Shimizu Port and CHIKYU from the Shinkansen window" },
        },
      ],
      platformNote: { ja: "動画はX・YouTubeの公式埋め込みを利用しています。", en: "These videos use official X and YouTube embeds." },
    },
    references: [REFERENCES.chikyuOfficial, REFERENCES.chikyuJamstecMissions, REFERENCES.shimizuPort, REFERENCES.shimizuPortCity],
    map: { lat: 35.034137, lng: 138.505989, ja: "清水港 地球深部探査船ちきゅう", en: "Shimizu Port CHIKYU" },
    viewpoint: { lat: 35.037074, lng: 138.487157 },
  },
  {
    id: "granship",
    icon: "🏛️",
    ja: {
      name: "グランシップ",
      area: "東静岡駅付近",
      hook: "線路脇に銀色のグランシップ",
      story: "東京から新大阪方面へ向かうなら東静岡駅の少し手前、新大阪から東京方面へ向かうなら東静岡駅を過ぎてすぐ、A席側の窓に大きな銀灰色の建物が現れます。これが東静岡駅の南側に立つグランシップ（静岡県コンベンションアーツセンター）。静岡県が設置する県立の複合文化施設で、大ホール・中ホール、会議ホール、展示ギャラリー、会議室などを備え、文化創造と交流の拠点として使われています。磯崎新アトリエの設計で、1999年に竣工しました。車窓では、線路のすぐ向こうに迫る大きな屋根と銀色の外壁、縦に伸びるガラス面の組み合わせが目印です。",
    },
    en: {
      name: "Granship",
      area: "Around Higashi-Shizuoka Station",
      hook: "A silver cultural complex by the line.",
      story: "From Tokyo toward Shin-Osaka, look just before Higashi-Shizuoka Station; from Shin-Osaka toward Tokyo, the same view appears just after passing Higashi-Shizuoka. On the Seat A side, a large silver-gray complex rises beside the line. This is Granship, formally the Shizuoka Convention & Arts Center. It is a prefectural multi-purpose cultural facility with large and medium halls, a conference hall, exhibition galleries and meeting rooms — a base for cultural creation and exchange in Shizuoka. Designed by Arata Isozaki and Isozaki Arata Atelier, it was completed in 1999. From the train, the practical clue is the combination of the broad roof, silver cladding and tall glazed section close to the tracks.",
    },
    pageTitle: {
      ja: "新幹線から見えるグランシップ｜静岡県コンベンションアーツセンター | 新幹線の窓",
      en: "Granship from the Shinkansen | Shizuoka Convention & Arts Center",
    },
    pageHeading: {
      ja: "線路脇に現れる、銀色のグランシップ",
      en: "Granship, the silver complex near Higashi-Shizuoka",
    },
    pageHeadingChunks: {
      ja: ["線路脇に現れる、", "銀色のグランシップ"],
      en: ["Granship, the silver complex", "near Higashi-Shizuoka"],
    },
    metaDescription: {
      ja: "東静岡駅付近、東海道新幹線のA席側に見える大きな銀灰色の建物はグランシップ。静岡県コンベンションアーツセンターの施設機能、磯崎新アトリエによる設計、東静岡駅との位置関係、車窓からの見つけ方を紹介します。",
      en: "The large silver-gray complex near Higashi-Shizuoka Station on the Seat A side is Granship, the Shizuoka Convention & Arts Center. Learn what its halls and meeting spaces are used for, who designed it, and how to spot it from the train.",
    },
    sectionHeading: {
      ja: "この大きな建物は何？",
      en: "What is the silver complex?",
    },
    pageStory: {
      ja: "グランシップは、静岡県が設置する「静岡県コンベンションアーツセンター」の愛称です。公益財団法人静岡県文化財団が指定管理者として、企画事業、貸館、大規模コンベンションや学術会議などを運営しています。磯崎新アトリエが設計し、1999年に竣工しました。新幹線からは、施設の細かな用途を見分けるより、東静岡の線路脇に続く銀灰色の大きな外壁と、アーチ状のガラス面をひとまとまりの建物として捉えると見つけやすくなります。",
      en: "Granship is the nickname of the Shizuoka Convention & Arts Center, a prefectural facility managed by the Shizuoka Prefecture Cultural Foundation. It hosts its own cultural programs, rented events, large conventions and academic meetings. Designed by Arata Isozaki and Isozaki Arata Atelier, it was completed in 1999. From the Shinkansen, the useful clue is not a single sign or attraction but the whole building mass: silver-gray walls running beside the tracks, capped by a broad roof and a tall arched glazed section.",
    },
    explainer: {
      heading: { ja: "何に使われている施設？", en: "What happens inside?" },
      ja: [
        "静岡県の公式案内では、グランシップは「文化創造と交流の拠点」とされる県立の複合文化施設です。正式名称は静岡県コンベンションアーツセンター、愛称がグランシップです。",
        "大ホール・海、中ホール・大地、会議ホール・風、交流ホール、展示ギャラリー、会議室などを備えています。舞台公演だけでなく、展示、会議、コンベンションにも使われるため、車窓からはひとつの巨大なホールというより複合施設として見えます。",
        "東静岡駅南口からメインエントランスまでは、公式案内で徒歩約5分。磯崎新アトリエによる設計で、1999年に竣工しました。地図は施設の位置確認用、車窓ではA席側の大きな外観を探してください。",
      ],
      en: [
        "Shizuoka Prefecture describes Granship as a prefectural multi-purpose cultural facility and a hub for cultural creation and exchange. Its formal name is the Shizuoka Convention & Arts Center; Granship is the familiar name.",
        "The complex includes the large Sea Hall, medium Earth Hall, Wind Conference Hall, an exchange hall, exhibition galleries and meeting rooms. It hosts performances as well as exhibitions, conferences and conventions, so from the train it reads as a large multi-building complex rather than one isolated hall.",
        "The official access guide says the main entrance is about a five-minute walk from the south exit of Higashi-Shizuoka Station. Designed by Arata Isozaki and Isozaki Arata Atelier, the building was completed in 1999. Use the map for orientation, then look for the large structure from Seat A.",
      ],
    },
    guideHighlight: {
      ja: "東京から新大阪方面へ向かう下り列車なら東静岡駅の少し手前、上り列車なら東静岡駅を過ぎてすぐ。A席側で、線路脇に迫る銀色の大きな屋根と縦長のガラス面を探してください。東京発のぞみ基準では約52分。静岡駅からも近いですが、車窓では東静岡駅を目印にすると見つけやすくなります。",
      en: "On a Tokyo-to-Shin-Osaka train, look just before Higashi-Shizuoka Station; on a Shin-Osaka-to-Tokyo train, look immediately after passing it. Watch Seat A for the broad silver roof and tall glazed section close to the line. The guide uses about 52 minutes from Tokyo. Granship is also close to Shizuoka Station, but Higashi-Shizuoka is the more useful window-view landmark.",
    },
    minutesFromTokyo: 52,
    side: "A",
    category: "notable",
    confidence: "verified",
    durationSec: 8, spotting: "moderate", scene: "hills",
    routeNote: {
      ja: "東京から新大阪方面へ向かう場合は、東静岡駅の少し手前、A席・海側を見てください。新大阪から東京方面へ向かう場合は、東静岡駅を過ぎてすぐのタイミングです。約52分という値は、東京発のぞみ基準の車窓向け目安です。静岡駅からも近いですが、東静岡駅を目印にすると見つけやすくなります。",
      en: "From Tokyo toward Shin-Osaka, watch Seat A just before Higashi-Shizuoka Station. From Shin-Osaka toward Tokyo, the complex appears immediately after passing it. The 52-minute value is a window-view estimate on a Tokyo-originating Nozomi reference run. Granship is also close to Shizuoka Station, but Higashi-Shizuoka is the better landmark for spotting it.",
    },
    image: "images/20260816_granship_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-08-16",
      note: {
        ja: "新大阪→東京の上り列車から、東静岡駅を過ぎてすぐ。ファイル名時刻は参考。",
        en: "Seen from a Shin-Osaka → Tokyo train just after passing Higashi-Shizuoka Station. The filename time is only a reference.",
      },
    },
    photos: [
      {
        src: "images/20260816_granship_2_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見たグランシップの銀色の外観", en: "Granship's silver exterior from Seat A on the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-16",
        note: { ja: "東静岡駅を過ぎてすぐ、線路脇に迫るグランシップ。", en: "Granship close beside the line just after passing Higashi-Shizuoka Station." },
      },
    ],
    media: {
      heading: { ja: "動画で見るグランシップ", en: "Granship in motion" },
      description: { ja: "グランシップが車窓を通り過ぎる瞬間を、投稿動画でも確認できます。", en: "See Granship pass the window in a user-posted train video." },
      videos: [
        {
          kind: "youtube",
          id: "XZVFmnY5dPo",
          title: { ja: "グランシップの車窓動画", en: "Granship from the train window" },
          url: "https://www.youtube.com/watch?v=XZVFmnY5dPo",
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "This video uses the official YouTube embed." },
    },
    references: [REFERENCES.granshipPrefecture, REFERENCES.granshipOfficial, REFERENCES.granshipAbout, REFERENCES.granshipAccess, REFERENCES.granshipMapFan],
    bodyLinks: [
      { ref: REFERENCES.granshipPrefecture, label: { ja: "静岡県の施設概要を見る", en: "Read the prefectural facility overview" } },
      { ref: REFERENCES.granshipOfficial, label: { ja: "グランシップ公式サイトを見る", en: "Open the Granship official site" } },
      { ref: REFERENCES.granshipAbout, label: { ja: "設計・竣工年など公式概要を見る", en: "Read the official history and design details" } },
      { ref: REFERENCES.granshipAccess, label: { ja: "公式アクセス案内を見る", en: "Open the official access guide" } },
    ],
    map: { lat: 34.9857086, lng: 138.4172397, ja: "グランシップ（代表座標）", en: "Granship (representative coordinate)" },
    viewpoint: { lat: 34.98681256, lng: 138.41648866 },
  },
  {
    id: "sapporo-shizuoka-factory",
    icon: "🏭",
    ja: { name: "サッポロビール静岡工場", area: "静岡 → 掛川（焼津付近）", hook: "銀のタンクが、窓に並ぶ。", story: "静岡を出て焼津へ向かうと、A席側に銀色のタンクが一列に迫り、奥にSAPPOROの星印が見えます。札幌の名を持つサッポロビールが、1980年から焼津でビールを造ってきた工場です。清洲城近くのキリンビール名古屋工場に負けない、ほんの数秒の工業車窓です。" },
    en: { name: "Sapporo Beer Shizuoka Brewery", area: "Shizuoka → Kakegawa, near Yaizu", hook: "A row of silver tanks flashes by.", story: "West of Shizuoka, a row of silver tanks fills the Seat A window, with the SAPPORO star behind it. Despite the northern name, Sapporo Beer has brewed in Yaizu since 1980. Like the Kirin brewery near Kiyosu Castle, this is an industrial view worth catching in the few seconds it lasts." },
    pageTitle: { ja: "新幹線から見えるサッポロビール静岡工場｜SAPPOROの星と焼津のタンク | 新幹線の窓", en: "SAPPORO Beer Shizuoka Brewery from the Shinkansen | Tanks near Yaizu" },
    pageHeading: { ja: "焼津の車窓に迫る、サッポロビールのタンク", en: "Sapporo Beer's tanks beside the tracks near Yaizu" },
    pageHeadingChunks: { ja: ["焼津の車窓に迫る、", "サッポロビールのタンク"], en: ["Sapporo Beer's tanks", "beside the tracks near Yaizu"] },
    metaDescription: { ja: "静岡駅を出て焼津へ向かう新幹線のA席側に、サッポロビール静岡工場のタンク列とSAPPOROの星が現れる。1980年から続く焼津の醸造と静岡麦酒の話も紹介。", en: "Spot the SAPPORO star and silver tank row of Sapporo Beer's Shizuoka brewery from Seat A near Yaizu. Discover why the brewery has been here since 1980." },
    sectionHeading: { ja: "SAPPOROの星とタンク、ここは何の工場？", en: "What is behind the SAPPORO star and tanks?" },
    pageStory: { ja: "静岡駅から西へ進み、焼津市浜当目でA席側を見てください。銀色のタンクが線路近くに連なり、その奥にSAPPOROの星印が現れます。2026年9月4日の下り列車から撮った写真では、タンク列が窓を横切りました。一本ずつの用途は車窓だけでは分かりませんが、サッポロビールは静岡工場に巨大な発酵・熟成用タンクが並ぶと紹介しています。", en: "West of Shizuoka Station, watch Seat A near Hamatome in Yaizu. A silver tank row stands close to the line, with the SAPPORO star behind it. Our westbound photograph from 4 September 2026 catches the tanks as they sweep across the window. You cannot identify each tank's job from the train, but Sapporo Beer describes large fermentation and maturation tanks at this brewery." },
    explainer: {
      heading: { ja: "なぜサッポロビールが焼津に？", en: "Why is Sapporo Beer in Yaizu?" },
      ja: [
        "サッポロビール静岡工場は、焼津市浜当目にあります。北海道で生まれた名を持ちながら、静岡での生産は1980年に始まりました。同社の取材記事では、当時の需要の伸びに対応し、輸送の便と用水事情に恵まれた静岡が工場の場所に選ばれたと説明しています。いまでは研究・開発部門も集まり、単なる出荷拠点ではありません。",
        "窓を埋める銀色の列は、ビールづくりを支えるタンク群です。サッポロビールはこの工場に発酵・熟成用の巨大なタンクが並ぶと紹介しています。どの一本に何が入っているかは外から断定できません。それでも、星印の手前にこれだけの設備が集まる景色は、製品が生まれる場所の大きさを一瞬で伝えます。",
        "ここで造られる「静岡麦酒」は、静岡の人と食に向けて企画された地域限定のビール。2013年に発売され、同社は静岡工場での製造を明記しています。清洲城の近くで見えるキリンビール名古屋工場は有名な車窓ですが、焼津にももう一つのビール工場があります。A席から星とタンクを見つけたら、場所は焼津のサッポロビールです。",
      ],
      en: [
        "Sapporo Beer's Shizuoka brewery is in Hamatome, Yaizu. Despite a name born in Hokkaido, brewing here began in 1980. The company's account says Shizuoka was chosen as beer demand grew because transport links and water were favourable. Research and product development now have a presence here as well: it is more than a dispatch point.",
        "The silver row is part of the equipment behind the beer. Sapporo Beer describes large fermentation and maturation tanks at this site. The train window cannot tell you what is inside any particular tank, but the scale of the row beneath the star gives a striking glimpse of the work behind a familiar brand.",
        "Shizuoka Bakushu, a beer developed for the region, is also brewed here. Launched in 2013, it ties a nationally known name to local food and drink. The Kirin brewery near Kiyosu Castle may be the better-known train-window brewery; Yaizu offers a second, equally immediate view. Watch for the star and the tank row from Seat A.",
      ],
    },
    guideHighlight: { ja: "静岡を出たらA席側へ。SAPPOROの星印より先に銀色のタンク列が近づきます。", en: "After Shizuoka, watch Seat A: the silver tank row arrives before the SAPPORO star." },
    minutesFromTokyo: 56, side: "A", category: "notable", confidence: "verified", durationSec: 5, spotting: "easy", scene: "solar", visibleWhenCloudy: true,
    photos: [
      {
        "src": "images/20260924_sapporo-shizuoka-factory_34042_michikusa.jpg",
        "alt": {
          "ja": "朝のサッポロビール静岡工場",
          "en": "Sapporo’s Shizuoka brewery in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝のサッポロビール静岡工場",
          "en": "Sapporo’s Shizuoka brewery in the morning"
        }
      },
      {
        "src": "images/20261010_sapporo-shizuoka-factory_10259_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "工場のタンクと周辺の風景",
          "en": "Factory tanks and the surrounding landscape"
        }
      },
      {
        "src": "images/20261010_sapporo-shizuoka-factory_3961_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "サッポロビール静岡工場のタンク",
          "en": "Tanks at Sapporo Beer’s Shizuoka brewery"
        }
      }
    ],
    image: "images/20260904_sapporo_shizuoka_factory_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-09-04", note: { ja: "焼津付近、A席から見たタンク列", en: "The tank row from Seat A near Yaizu" } },
    references: [
      { label: { ja: "サッポロビール：製造所所在地", en: "Sapporo Beer: brewery location (Japanese)" }, url: "https://www.sapporobeer.jp/info/0000011924/" },
      { label: { ja: "サッポロビール：静岡工場の歩みと静岡麦酒", en: "Sapporo Beer: the Shizuoka brewery and local beer (Japanese)" }, url: "https://www.sapporobeer.jp/shizuokabakusyu/love/" },
      { label: { ja: "サッポロビール公式メディア：静岡に工場を置いた理由", en: "Sapporo Beer: why the brewery is in Shizuoka (Japanese)" }, url: "https://blog.sapporobeer.jp/knowledge/21587/" },
      { label: { ja: "サッポロビール：静岡工場の醸造現場", en: "Sapporo Beer: brewing at Shizuoka (Japanese)" }, url: "https://www.sapporobeer.jp/mugitohop/interview/" },
    ],
    map: { lat: 34.88335, lng: 138.32474, ja: "サッポロビール静岡工場", en: "Sapporo Beer Shizuoka Brewery" },
    viewpoint: { lat: 34.88386648, lng: 138.32258291 },
  },
  {
    id: "shizuoka-tea-fields",
    icon: "🍵",
    ja: { name: "静岡の茶畑", area: "静岡 → 掛川", hook: "緑の畝が、車窓を走る。", story: "掛川城の少し手前、線路の両側に緑の畝がきれいに並ぶ区間があります。ここは静岡県中西部——牧之原台地の南端から掛川・菊川へ続く、日本最大級の茶産地の入口です。細く整えられた畝、防霜ファン（大きな扇風機）が突き立った畑、緩やかな丘の連なり。富士山や城ほど派手ではないけれど、「日本を走っている」と一瞬で分かる車窓が、しばらく続きます。" },
    en: { name: "Shizuoka Tea Fields", area: "Shizuoka → Kakegawa", hook: "Rows of green tea from the window.", story: "A little before Kakegawa Castle, the tracks are lined on both sides by neatly ridged green fields. This is the entrance to one of Japan's largest tea-producing regions, stretching from the southern edge of the Makinohara Plateau across Kakegawa and Kikugawa. Look for the finely trimmed rows, tall frost-protection fans poking up over the fields, and the gentle rolling hills. It is subtler than Mt. Fuji or a castle, but you know at once you are crossing rural Japan." },
    pageTitle: {
      ja: "新幹線から見える静岡の茶畑｜新緑の畝と牧之原・掛川 | 新幹線の窓",
      en: "Shizuoka Tea Fields from the Shinkansen | Green Rows of Makinohara and Kakegawa",
    },
    pageHeading: {
      ja: "静岡の茶畑——丘を走る、新緑の畝",
      en: "Shizuoka's bright green tea fields rolling past the window",
    },
    pageHeadingChunks: {
      ja: ["静岡の茶畑——", "丘を走る、新緑の畝"],
      en: ["Shizuoka's bright green tea fields", "rolling past the window"],
    },
    metaDescription: {
      ja: "静岡〜掛川の車窓に広がる、新緑の畝が美しい茶畑を紹介。牧之原・掛川に茶園が広がった歴史、季節ごとの色、畝の上に立つ防霜ファンの役割を解説します。",
      en: "Discover the bright green tea rows of Shizuoka from the Shinkansen: why they curve across Makinohara and Kakegawa, how the view changes by season, and what the fans above the fields do.",
    },
    sectionHeading: {
      ja: "新緑の畝がつくる、静岡らしい車窓",
      en: "What are those bright green rows?",
    },
    pageStory: {
      ja: "静岡県は長年、全国の荒茶生産量の3〜4割を占めてきた、日本最大級の茶産地です。中でも新幹線が抜ける掛川・菊川・島田・牧之原一帯は、県内でもとりわけ茶園が集中する地域。畑は等高線に沿ってなめらかに並び、細く刈り込まれた畝が丘の起伏をなぞります。畝のあいだにときおり立つ縦長の柱と羽根は防霜ファン（茶園ファン）。冷え込む春先の夜、地表付近に溜まった冷気を上下の空気と混ぜて霜害から新芽を守るための設備です。東京から大阪へ向かうA席側では、掛川の手前で茶畑の奥につま恋リゾート彩の郷の看板が見えます。つま恋リゾート彩の郷は、静岡県掛川市の豊かな自然の中に建つリゾートホテルです。",
      en: "Shizuoka Prefecture has long been Japan's largest tea-producing area, historically accounting for 30–40 percent of the country's crude tea output. The stretch through Kakegawa, Kikugawa, Shimada and Makinohara — right where the Shinkansen runs — is one of its densest tea belts. Fields curve along the contours of the land, with narrow trimmed ridges tracing every rise and dip. The tall poles topped by propellers you see poking above the ridges are frost-protection fans, used on cold spring nights to mix chilled surface air with warmer air above and protect the young buds. On Seat A toward Osaka, the Tsumagoi Resort Sainosato sign is visible beyond the tea fields shortly before Kakegawa. Tsumagoi Resort Sainosato is a resort hotel set in the natural surroundings of Kakegawa, Shizuoka.",
    },
    pageStoryLink: {
      en: { route: "en/drinks.html#tea", label: "Choose Japanese teas for your journey →" },
    },
    explainer: {
      heading: { ja: "新緑の畝、その上に立つ扇風機", en: "And what are the fans above the rows?" },
      ja: [
        "畝の上に何本も立つ大きな扇風機は、発電用でも、茶の葉を夏に冷やすためでもありません。春先の風が弱く晴れた夜は、地表付近の空気が先に冷え、その上に比較的暖かい空気が残ることがあります。防霜ファンは地上約3〜5mの暖かい空気を茶の新芽へ吹き下ろして混ぜ、遅霜による凍霜害を防ぐ設備です。高い柱の先から羽根が斜め下を向いているのは、そのためです。",
        "静岡での茶の栽培は鎌倉時代の僧・聖一国師が持ち帰った茶の種を安倍川流域にまいたのが始まりと伝わり、江戸期には駿河茶として知られるようになりました。産地を一気に広げたのは、明治時代の牧之原台地開拓です。徳川家の旧幕臣らが失職後の生活再建のためにこの台地を開墾し、水はけの良い赤土と、日照・霜対策に適した高台の気候が茶樹に合うことを見出しました。以後、牧之原・掛川・菊川はまとまった大規模茶園として発展していきます。",
        "掛川周辺は、深く蒸して香りとコクを引き出す「深蒸し煎茶」の代表産地としても知られます。淹れると濃く緑がかった色になり、渋みが抑えられて甘味とコクが前に出るのが特徴です。「掛川茶」「牧之原茶」「川根茶」など、静岡の中でも産地ごとの個性がある点が、この一帯の魅力です。",
        "季節によって畑の表情は大きく変わります。4〜5月の一番茶シーズンは畝の先端に淡い黄緑の新芽が並び、収穫直前には防霜ファンが夜どおし回ります。夏〜秋は濃い緑、冬は落ち着いた深緑と、乗車する季節によって同じ区間でも違う車窓になります。",
      ],
      en: [
        "The large fans standing above the rows are not wind turbines, and they are not there to cool the leaves in summer. On clear, still nights in early spring, air close to the ground can become colder while relatively warmer air remains a few metres above it. Each frost-protection fan blows that warmer air down toward the young tea buds and mixes the layers, helping to prevent late-frost damage. That is why the fans sit high on poles and point diagonally down at the plants.",
        "Tea growing in Shizuoka traditionally traces back to the Kamakura-era monk Enni, who is said to have sown seeds along the Abe River. By the Edo period, Suruga tea was already well known. What really turned the region into a major producer was the Meiji-era opening of the Makinohara Plateau: former Tokugawa retainers who had lost their positions cleared and cultivated this upland to rebuild their livelihoods, and discovered that its well-drained red soil and elevated climate suited the tea plant. Makinohara, Kakegawa and Kikugawa grew into a belt of large tea farms from that point onward.",
        "The area around Kakegawa is especially known for fukamushi sencha, a deeply steamed green tea that yields a dark green infusion with softened astringency and rich, sweet notes. Within Shizuoka itself, different districts — Kakegawa, Makinohara, Kawane and others — each have their own character, which is part of what makes this stretch of window fun.",
        "The fields also change dramatically with the season. During the ichibancha (first-flush) harvest in April–May, pale yellow-green buds line the tops of the ridges and the frost fans run through the night. Summer and autumn deepen the green, and winter settles into a calm darker green — the same stretch of window looks quite different depending on when you ride.",
      ],
    },
    guideHighlight: {
      ja: "静岡を過ぎたら、まず線路脇の緑の縞模様に注目してください。次に、畝の上で斜め下を向く羽根を探すと、防霜ファンが一つ見つかったあとに何本も並んでいることに気づきます。東京から大阪へ向かうA席側では、掛川手前でつま恋リゾート彩の郷の看板が畑の奥に見えます。掛川駅前の掛川城とあわせて、「茶畑と扇風機、その次に城」というリズムで覚えると、この区間を見つけやすくなります。",
      en: "After Shizuoka, first notice the striped green pattern beside the tracks. Then look for blades angled down toward the rows: once you spot one frost-protection fan, you will start seeing them all across the fields. Toward Osaka, the Tsumagoi Resort Sainosato sign is visible beyond the fields on Seat A shortly before Kakegawa. Remember the sequence — tea rows and fans, then Kakegawa Castle — and this stretch becomes much easier to catch from the window.",
    },
    minutesFromTokyo: 62, side: "E", sideLabel: { ja: "A席・E席", en: "Seats A and E" }, category: "notable", confidence: "verified", durationSec: 30, spotting: "easy", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260530_shizuoka_tea_fields_1_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-05-30", note: { ja: "E席側に広がる新緑の茶畑。畝の間には防霜ファンも立つ", en: "Bright green tea rows on the Seat E side, with frost-protection fans between them" } },
    photos: [
      {
        src: "images/20260530_shizuoka_tea_fields_2_michikusa.jpg",
        alt: { ja: "新幹線から見える新緑の静岡茶畑と防霜ファン", en: "Bright green Shizuoka tea fields and frost-protection fans from the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "丘の起伏をなぞる緑の畝。その上に防霜ファンが並ぶ", en: "Green rows tracing the hills, with frost-protection fans rising above them" },
      },
      {
        src: "images/20260904_shizuoka_tea_fields_a_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える静岡の茶畑", en: "Shizuoka tea fields from Seat A on the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-04",
        note: { ja: "A席側にひろがる茶畑。奥に見えるのはつま恋リゾートの看板", en: "Tea fields spreading along Seat A, with the Tsumagoi Resort sign beyond" },
      },
      {
        src: "images/20260919_shizuoka_tea_fields_a_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える茶畑とつま恋リゾートの看板", en: "Tea fields and the Tsumagoi Resort sign from Seat A on the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-19",
        note: { ja: "A席側、茶畑の奥に見えるつま恋リゾートの看板。", en: "The Tsumagoi Resort sign beyond the tea fields on the Seat A side." },
      },
    ],
    references: [REFERENCES.shizuokaTeaTourism, REFERENCES.shizuokaTeaGreenTeaAssoc, REFERENCES.shizuokaTeaGeography, REFERENCES.shizuokaFrostFan, REFERENCES.naroFrostFan, REFERENCES.tsumagoiResort],
    map: { lat: 34.774548442725724, lng: 138.099176682925, ja: "静岡の茶畑（代表通過地点）", en: "Shizuoka tea fields representative viewpoint" },
    viewpoint: { lat: 34.773971209238894, lng: 138.0997023958755 },
  },
  {
    id: "kakegawa",
    icon: "🏯",
    ja: { name: "掛川城", area: "掛川駅 前後", hook: "駅のすぐそばに、白い天守。", story: "掛川駅の北側、小高い丘に白い天守が立ちます。戦国末期、山内一豊が城郭を大改修し、城下町を整えた掛川城です。江戸時代の天守は1854年の安政東海地震で倒壊し、失われたまま長らく丘の上には何もありませんでしたが、1994年、地元の寄付を集めて日本初の本格木造復元天守として約140年ぶりに再建されました。今も残る二の丸御殿は現存四御殿のひとつで、国の重要文化財です。のぞみでは数秒しか見えないので、掛川駅が近づいたらE席側を。" },
    en: { name: "Kakegawa Castle", area: "Around Kakegawa Sta.", hook: "A white castle beside the station.", story: "Just north of Kakegawa Station, a white keep stands on a low hill. In the closing years of the Sengoku era, warlord Yamauchi Kazutoyo greatly rebuilt Kakegawa Castle and developed its castle town. The Edo-period keep collapsed in the 1854 Ansei-Tokai earthquake and the hilltop stood empty for over a century, until civic fundraising rebuilt it in 1994 as Japan's first full-scale wooden reconstruction of a castle keep. The surviving Ninomaru Palace beside it is one of only four Edo-era castle palaces remaining in Japan and is a Nationally Designated Important Cultural Property. On a passing Nozomi, watch Seat E just before the station." },
    pageTitle: {
      ja: "新幹線から見える掛川城｜山内一豊と木造復元天守 | 新幹線の窓",
      en: "Kakegawa Castle from the Shinkansen | Yamauchi Kazutoyo's Wooden Reconstruction Keep",
    },
    pageHeading: {
      ja: "駅のすぐ隣に立つ掛川城の白い天守",
      en: "Kakegawa Castle's white keep beside the station",
    },
    pageHeadingChunks: {
      ja: ["駅のすぐ隣に立つ、", "掛川城の白い天守"],
      en: ["Kakegawa Castle's white keep", "beside the station"],
    },
    metaDescription: {
      ja: "新幹線の掛川駅前で見える白い天守は掛川城。山内一豊による大改修、安政地震での倒壊、1994年の本格木造復元、そして現存御殿としての二の丸御殿まで、車窓と合わせて楽しむための背景を紹介します。",
      en: "The white keep next to Kakegawa Station is Kakegawa Castle. Learn about Yamauchi Kazutoyo's rebuilding, its collapse in the 1854 Ansei earthquake, its 1994 wooden reconstruction, and the surviving Ninomaru Palace — history you can pair with the fleeting Shinkansen view.",
    },
    sectionHeading: {
      ja: "掛川城はどんな城？",
      en: "What kind of castle is Kakegawa?",
    },
    pageStory: {
      ja: "掛川城は室町時代、駿河国守護・今川氏の重臣朝比奈氏によって築かれたのが始まりとされ、東海道の要衝を押さえる城として重視されてきました。今川氏滅亡後は徳川家康の支配下に入り、豊臣秀吉の時代に山内一豊が城主となり、天守や城下町を整えます。関ヶ原の戦い後、山内一豊が土佐へ移った後も、譜代大名の交代拠点として江戸時代を通じて維持されました。",
      en: "Kakegawa Castle was first established in the Muromachi period by the Asahina family, senior retainers of the Imagawa clan who governed Suruga Province, as a strategic hold on the Tokaido road. After the Imagawa fell, it came under Tokugawa Ieyasu's control; during Toyotomi Hideyoshi's era, Yamauchi Kazutoyo became lord and organized the keep and castle town. Even after Yamauchi moved to Tosa Province following the 1600 Battle of Sekigahara, Kakegawa served throughout the Edo period as a rotating base for hereditary daimyo of the shogunate.",
    },
    explainer: {
      heading: { ja: "今見える天守と、その下の御殿", en: "The keep you see today, and the palace below it" },
      ja: [
        "現在の天守は1994年、市民の寄付を核に約10億円を集めて再建されました。江戸期に描かれた「東海道分間延絵図」などを参考に、往時の外観を忠実に再現した本格木造復元天守で、全国の木造復元天守の先駆けとして知られます。三重四階、白漆喰の壁と黒い下見板張り、望楼型の意匠が特徴で、丘の上から掛川の街と茶畑を見下ろします。",
        "天守の南麓に残る二の丸御殿は、1861年（文久元年）に再建された江戸後期の書院造建築で、御殿としては全国に4棟しか残っていない貴重な現存例です。式台・広間・書院と続く格式ある間取りは、当時の政務空間そのままで、国指定重要文化財に指定されています。新幹線からは天守しか見えませんが、実は「本物の御殿」がその麓にある——という点は覚えておくと面白いポイントです。",
        "見つけ方は、掛川駅の少し東側からE席側の丘を意識するのがコツ。駅の北側にこんもりした緑の丘があり、その上に白い建物が立ちます。周辺は再開発でビルが増えていますが、天守は今も駅から歩いて数分の場所にあり、時間があれば掛川駅で下車して立ち寄る価値があります。",
        "夜のライトアップは、掛川桜の時期（2月下旬〜3月中旬）や、8月の「水の週間」に合わせた青色の点灯など、期間を区切って行われるものが確認できています。これとは別に、2026年9月11日の夜にも天守が点灯しているのを下りの車窓から確認しました。点灯日程と時間は掛川城の公式案内を参照してください。",
      ],
      en: [
        "The keep you see today was reconstructed in 1994, funded largely by citizen donations totaling about a billion yen. Modeled on Edo-period pictorial records of the Tokaido, it is a full-scale wooden reconstruction — a pioneer among modern wooden castle reconstructions in Japan. It rises as a three-tier, four-story tower with white plaster walls and black wooden cladding in a watchtower (bogaku) style, looking out over Kakegawa and the surrounding tea fields.",
        "At the foot of the keep stands the Ninomaru Palace, rebuilt in 1861 in the late-Edo shoin style. Only four such castle palaces survive in Japan, making this an unusually rare example. Its arrangement — entrance hall, great hall, and inner audience rooms — preserves the layout of actual daimyo administrative space, and it is registered as a Nationally Designated Important Cultural Property. You cannot see it from the train, but it is worth knowing that the 'real' palace sits beneath the reconstructed keep.",
        "For spotting: start watching the Seat E side a little before Kakegawa Station. Look for a low green hill just north of the station with a white building on top. Newer buildings crowd the surroundings, but the castle is still only a few minutes' walk from the station — a good stop if you have time on another trip.",
        "Seasonal lighting events include the Kakegawa cherry blossom period from late February to mid-March, and a blue illumination during Water Week in early August. Outside those periods, we also saw the keep lit from a westbound train on the night of 11 September 2026. Refer to the castle's official information for lighting dates and times.",
      ],
    },
    guideHighlight: {
      ja: "掛川駅に近づいたら、E席側の丘の上を狙ってください。白い天守は樹木の緑を背にして立つので、影に埋もれず見つけやすい形をしています。のぞみは通過するので数秒。停車するひかり・こだまなら、駅ホームから角度を変えて眺めることもできます。",
      en: "As Kakegawa Station approaches, focus on the hill just north of the tracks from Seat E. The white keep is set against a green tree line, which makes it stand out cleanly. On a passing Nozomi you have only a few seconds; on stopping Hikari or Kodama services, you can also see it at a slightly different angle from the platform.",
    },
    minutesFromTokyo: 64, side: "E", category: "classic", confidence: "verified", durationSec: 10, spotting: "moderate", visibleWhenCloudy: true, scene: "castle",
    media: {
      heading: { ja: "動画で見る掛川城", en: "Kakegawa Castle in motion" },
      description: {
        ja: "のぞみの車窓から、掛川駅をはさんで見える掛川城を動画でも確かめられます。",
        en: "See Kakegawa Castle from a Nozomi window, on both sides of Kakegawa Station.",
      },
      videos: [
        {
          kind: "x",
          url: "https://x.com/michikusatravel/status/2088816264529772734",
          handle: "@michikusatravel",
          accessibleTitle: { ja: "掛川城のX動画", en: "X video of Kakegawa Castle" },
          fallbackText: {
            ja: "のぞみの車窓から見える掛川城の動画",
            en: "Kakegawa Castle seen from a Nozomi window",
          },
        },
      ],
    },
    image: "images/20220312_kakegawa_castle_neoromancefan.jpg",
    photoCredit: { ja: "@NeoRomanceFan", en: "@NeoRomanceFan", url: "https://x.com/NeoRomanceFan/status/1502633820075352064" },
    photos: [
      {
        "src": "images/20261103_kakegawa_dusk_42814_michikusa.jpg",
        "width": 1920,
        "height": 1080,
        "alt": {
          "ja": "夕暮れの山並みを背に白い天守が浮かぶ掛川城",
          "en": "The white keep of Kakegawa Castle against the hills at dusk"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "夕暮れの白い天守",
          "en": "A white keep at dusk"
        }
      },
  {
    "src": "images/20260712_kakegawa_castle_michikusa.jpg",
    "alt": {
      "ja": "新幹線のE席側から見える掛川城",
      "en": "Kakegawa Castle from Seat E on the Shinkansen"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-07-12",
    "note": {
      "ja": "掛川駅の近くに一瞬見える天守",
      "en": "The castle keep appearing briefly near Kakegawa Station"
    }
  },
  {
    "src": "images/20261013_kakegawa_castle_morning_michikusa.jpg",
    "alt": {
      "ja": "朝の光を受ける掛川城の白い天守",
      "en": "Kakegawa Castle’s white keep in the morning light"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-10-13",
    "note": {
      "ja": "朝の掛川城。2026年10月13日7:22ごろ、E席側から",
      "en": "Kakegawa Castle in the morning, around 07:22 on 13 October 2026, from Seat E"
    }
  },
  {
    "src": "images/20260911_kakegawa_castle_night_michikusa.jpg",
    "timeOfDay": "night",
    "alt": {
      "ja": "夜の車窓からライトアップされて見える掛川城の天守",
      "en": "Kakegawa Castle's keep lit up, seen from the train at night"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-09-11",
    "note": {
      "ja": "夜の街並みの奥に、白い天守が浮かぶ",
      "en": "The white keep floats above the night townscape"
    }
  }
],
    references: [REFERENCES.kakegawaCastle, REFERENCES.kakegawaCastleTravel],
    map: { lat: 34.775417, lng: 138.0147333, ja: "掛川城", en: "Kakegawa Castle" },
    viewpoint: { lat: 34.769664, lng: 138.017389 },
  },
  {
    id: "kakegawa-city-hall",
    icon: "🏛️",
    ja: {
      name: "掛川市役所",
      area: "掛川 → 浜松（掛川駅のすぐ西）",
      hook: "屋上に銀のドーム、ガラスの市庁舎。",
      story: "掛川駅のすぐ西、E席側に現れる半円形の銀色ドームを載せた建物は1996年竣工の掛川市役所です。設計は林昌二率いる日建設計。屋上のドームは6階の市議会議場で、ガラス張りの内部には茶畑の段々畑をモチーフにした6層吹き抜けのアトリウムが広がります。2023年度JIA25年賞を受賞した名建築です。"
    },
    en: {
      name: "Kakegawa City Hall",
      area: "Kakegawa → Hamamatsu (just west of Kakegawa Sta.)",
      hook: "A silver dome atop a glass city hall.",
      story: "Just west of Kakegawa Station on the Seat E side, a glass building topped with a semicircular silver dome flashes past. Completed in 1996 by Nikken Sekkei under architect Shoji Hayashi, the rooftop dome houses the sixth-floor city council chamber, while the glass facade opens onto a six-story terraced atrium inspired by local tea fields. It received the JIA 25-Year Award in 2023."
    },
    pageTitle: {
      ja: "新幹線から見える掛川市役所｜屋上の銀色ドームとガラス庁舎 | 新幹線の窓",
      en: "Kakegawa City Hall from the Shinkansen | Silver Dome & Glass Atrium"
    },
    pageHeading: {
      ja: "銀のドームが目を引く掛川市役所のガラス庁舎",
      en: "Kakegawa City Hall's silver dome and glass facade"
    },
    pageHeadingChunks: {
      ja: ["銀のドームが目を引く、", "掛川市役所のガラス庁舎"],
      en: ["Kakegawa City Hall's", "silver dome and glass facade"]
    },
    metaDescription: {
      ja: "掛川駅のすぐ西、新幹線のE席側に現れる銀色ドームの建物は掛川市役所。林昌二（日建設計）による1996年竣工のシティホールと6階議場ドームの見どころを紹介します。",
      en: "Just west of Kakegawa Station, spot Kakegawa City Hall's semicircular silver council dome and glass atrium from Seat E—a 1996 landmark by Shoji Hayashi and Nikken Sekkei."
    },
    sectionHeading: {
      ja: "あの銀色のドームは何？",
      en: "What is that silver dome on the roof?"
    },
    pageStory: {
      ja: "掛川駅のすぐ西、新幹線の車窓から目を引く半円形の銀色ドームを載せた建物は、1996年2月に竣工した掛川市役所（掛川市庁舎）です。設計は日建設計で、構想を率いたのは日本のモダニズム建築を代表する建築家・林昌二。1956年竣工の旧庁舎にも若き日に携わっていた縁があり、40年越しに「庁舎はオフィスではなく、市民に開かれたシティホールである」という理念をこの新庁舎で形にしました。屋上のドームは6階の市議会議場で、開かれた議論の場を象徴する造形であり、新幹線からの視線も意識してデザインされています。2023年度には、25年以上にわたり地域社会に貢献し美しく維持されてきた建築に贈られる「JIA25年賞」を受賞しました。",
      en: "Just west of Kakegawa Station, a striking semicircular silver dome rises above a glass building on the north side of the tracks. This is Kakegawa City Hall, completed in February 1996 by Nikken Sekkei under the leadership of renowned Japanese modernist architect Shoji Hayashi. Hayashi had also worked on Kakegawa's former 1956 city hall early in his career, and forty years later he returned with the conviction that a city hall should be an open civic place rather than a closed office block. The rooftop dome houses the sixth-floor city council chamber—designed both as a symbol of open public debate and with the Shinkansen window view in mind. In 2023, the building received the JIA 25-Year Award for architecture that has served its community and been well maintained for over a quarter century."
    },
    explainer: {
      heading: {
        ja: "屋上のドームと、ガラス越しの吹き抜け",
        en: "The ribbed dome and terraced glass atrium"
      },
      ja: [
        "まず目に飛び込むのは、丘の緑を背に庁舎の屋上からせり出す半円形のステンレス製ドームです。放射状に走るリブ（筋）が光を受けて、見る角度によっては巨大なレンズやパラボラアンテナ、あるいは貝殻のようにも見えます。その下に横長に続くのが、鉄骨格子と全面ガラスで構成された明るい外観です。",
        "ガラスの向こう側には、掛川名産の茶畑の段々畑をモチーフにした6層吹き抜けのアトリウム「生涯学習テラス」が広がっています。よく見るとガラス越しに斜めの階段やフロアの重なりが透けて見え、一般的な庁舎ビルとは異なる開放感が車窓からもうかがえます。",
        "掛川城とは約1.5kmしか離れていません。下り列車では駅の隣の白い天守（掛川城）を過ぎて約20秒後にこの銀色ドームが現れ、上り列車ではその逆順になります。江戸の木造復元天守と平成のモダン建築が同じE席側で立て続けに現れる対比も、この区間ならではの面白さです。"
      ],
      en: [
        "The first thing that catches your eye is the semicircular stainless-steel dome emerging from the roof against the green hill behind it. Its radial ribs catch the sunlight so that, depending on the angle, it can look like a giant camera lens, a parabolic dish, or a shell. Stretching horizontally beneath it is a bright facade of steel framing and floor-to-ceiling glass.",
        "Behind that glass lies a six-story open atrium called the Lifelong Learning Terrace, stepped in tiers inspired by Kakegawa's hillside tea fields. Look closely as the train passes and you can glimpse the diagonal stairs and layered floors through the facade—far more open than a typical municipal office building.",
        "The city hall sits only about 1.5 kilometers west of Kakegawa Castle. On a westbound Nozomi, the silver dome appears roughly 20 seconds after the white wooden keep beside Kakegawa Station; eastbound, the order reverses. Seeing a reconstructed Edo castle and a landmark 1990s civic building back-to-back on the same Seat E side is a signature contrast of this stretch."
      ]
    },
    guideHighlight: {
      ja: "下りなら掛川駅（掛川城）を通過してから約20秒後、白いNECの工場建屋を過ぎた直後にE席側へ現れます。上りなら掛川駅の手前約20秒。手前に住宅地や架線柱が挟まるため、少し高めの目線で銀色の半円ドームを探すと見つけやすくなります。",
      en: "Westbound, keep watching Seat E for about 20 seconds after passing Kakegawa Station and Kakegawa Castle—the city hall appears right after the white NEC factory buildings. Eastbound, look out about 20 seconds before Kakegawa Station. Because houses and catenary poles pass in the foreground, aim slightly upward to catch the silver dome against the hill."
    },
    minutesFromTokyo: 64.3, side: "E", category: "notable", confidence: "verified", durationSec: 4, visibleWhenCloudy: true, scene: "city",
    image: "images/20260816_kakegawa_city_hall_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      note: {
        ja: "屋上に載る半円形の銀色ドームと、ガラス張りの庁舎外観",
        en: "The semicircular silver council dome and glass facade of Kakegawa City Hall."
      }
    },
    photos: [
      {
        src: "images/20261029_kakegawa_city_hall_michikusa.jpg",
        width: 1920,
        height: 1080,
        alt: {
          ja: "青空の下、丘の緑を背に立つ掛川市役所の全景",
          en: "Wide view of Kakegawa City Hall with its silver dome against the green hill under a morning sky"
        },
        credit: {
          ja: "michikusa",
          en: "michikusa"
        },
        note: {
          ja: "朝の光を受ける掛川市役所。屋上のドームが街並みの上から顔をのぞかせる",
          en: "Kakegawa City Hall in morning light, its rooftop dome rising above the neighborhood."
        }
      }
    ],
    references: [REFERENCES.kakegawaCityOfficial, REFERENCES.jiaOfficial, REFERENCES.nikkenSekkeiOfficial],
    map: { lat: 34.76875, lng: 137.99839, ja: "掛川市役所", en: "Kakegawa City Hall" },
    viewpoint: { lat: 34.7660, lng: 137.9984 },
  },
  {
    "id": "pocari-fukuroi",
    "icon": "🥤",
    "ja": {
      "name": "大塚製薬のポカリスエット工場",
      "area": "掛川 → 浜松（袋井市）",
      "hook": "芝の丘に、ポカリの青。",
      "story": "掛川を過ぎて浜松へ向かうA席側、芝生の斜面の上に、青い壁と白い「POCARI SWEAT」の文字が現れます。大塚製薬の袋井工場で、1996年から主にポカリスエットのペットボトルをつくってきました。大塚製薬自身が「新幹線の車窓から見える」と紹介している工場で、夜は外壁のサインがライトアップされます。"
    },
    "en": {
      "name": "Otsuka's Pocari Sweat Plant",
      "area": "Kakegawa → Hamamatsu (Fukuroi)",
      "hook": "Pocari Sweat blue on a grassy hill.",
      "story": "After Kakegawa toward Hamamatsu, a blue wall with white POCARI SWEAT lettering appears above a grassy slope on the Seat A side. This is Otsuka Pharmaceutical's Fukuroi Plant, which has mainly made PET bottles of Pocari Sweat since 1996. Otsuka itself notes that the plant can be seen from the Shinkansen, and the wall sign is lit up at night."
    },
    "pageTitle": {
      "ja": "大塚製薬 袋井工場｜新幹線から見えるポカリスエットの青い工場 | 新幹線の窓",
      "en": "Pocari Sweat: A Drink for Your Japan Trip"
    },
    "pageHeading": {
      "ja": "芝の丘に青い壁——大塚製薬のポカリスエット工場",
      "en": "The blue wall of Otsuka's Pocari Sweat plant"
    },
    "pageHeadingChunks": {
      "ja": [
        "芝の丘に青い壁——",
        "大塚製薬の",
        "ポカリスエット工場"
      ],
      "en": [
        "The blue wall of",
        "Otsuka's Pocari Sweat plant"
      ]
    },
    "metaDescription": {
      "ja": "東海道新幹線の掛川〜浜松、A席側の芝の丘に見える青い壁は大塚製薬 袋井工場。ポカリスエットをつくる工場です。「ポカリスエット」の名前の意味と青い色の由来、隣のポーラ袋井工場、車窓での見つけ方を写真で紹介します。",
      "en": "Get to know Pocari Sweat for your Japan trip, from its blue bottle to the factory beside the Shinkansen. Explore more Japanese drinks for the journey."
    },
    "sectionHeading": {
      "ja": "ポカリスエットをつくる青い工場",
      "en": "What is Pocari Sweat?"
    },
    "pageStory": {
      "ja": "芝生の斜面の上に横長に続く建物は、大塚製薬の袋井工場です。1996年5月に操業を始め、敷地は約9万3千平方メートル。東西に長い敷地が東海道新幹線に沿った小高い丘の上にあり、主にポカリスエットのペットボトルを製造しています。ポカリスエット イオンウォーター、ボディメンテ、アミノバリューもここでつくられる製品です。大塚製薬は、芝の斜面とポカリスエットのイメージカラーの外観を、新幹線の車窓から楽しめる工場として紹介しています。\n\nポカリスエットは1980年に発売されました。開発のきっかけは、「汗の飲料はできないか」という提案です。汗をかくと、水分だけでなくナトリウムやカリウムなどの電解質も失われます。それを補う飲み物にするため、体液の浸透圧に着目して糖分を一般的なジュースの約半分に抑え、電解質の苦みを消すために1000種類以上の試作を重ねました。発売当初は「まずい。薄い。売れっこない」とまで言われましたが、野球場や陸上競技場、サウナなど汗をかく場所で試飲を配り、発売の翌年に大きく広がりました。\n\n英語を話す人が驚きやすい名前にも理由があります。「スエット（sweat）」は英語の「汗」で、身体から目に見えて失われる汗を表し、水分とイオンの大切さを訴える言葉です。「ポカリ」は軽く明るい響きを選んだ言葉で、特別な意味はありません。青と白の配色も、発売当時の飲料では「オイル缶みたい」と言われたほど異例でした。それでも、商品の本質である水と電解質の補給を表す色として採用され、40年以上ほとんど変わっていません。車窓の青い壁は、その配色をそのまま大きくした看板です。",
      "en": "Pocari Sweat is a Japanese sports drink made by Otsuka Pharmaceutical to replenish water and electrolytes lost through sweating. Its ingredients include sugars, fruit juice and salts such as sodium and potassium. Despite the unusual English name, it does not contain sweat: it is a drink designed to replace what you lose when you perspire. Look for the blue-and-white bottle shown here when choosing a drink for your journey.\n\nWhy the name? 'Sweat' refers to perspiration and the water and ions the drink is designed to replace. 'Pocari' was chosen for its light, bright sound; it has no particular meaning. The familiar blue-and-white design expresses water and electrolyte replenishment. Those same colors become a much larger landmark outside the train window.\n\nThe long building above the grassy slope is Otsuka Pharmaceutical's Fukuroi Plant. It began operating in May 1996 on a site of about 93,000 square meters. The site stretches east to west on a low hill beside the Tokaido Shinkansen, and the plant mainly makes PET bottles of Pocari Sweat. Pocari Sweat Ion Water, Body Mainte and Amino-Value are also made here. Otsuka describes the grassy slope and the building in Pocari Sweat's signature colors as something passengers can enjoy from the Shinkansen.\n\nPocari Sweat went on sale in 1980. It began with a proposal for a 'sweat drink' (ase no inryo). When you sweat, you lose not only water but also electrolytes such as sodium and potassium. To make a drink that replaces them, the developers looked at the osmotic pressure of body fluids, kept the sugar to about half that of a typical juice, and made more than 1,000 prototypes to remove the bitterness of the electrolytes. At launch it was dismissed as bland and unappealing, but Otsuka handed out samples where people sweat—at baseball stadiums, athletics tracks and saunas—and it took off the following year."
    },
    "pageStoryFigure": {
      "en": {
        "src": "images/drinks/20261004-pocari-michikusa.webp",
        "alt": "A Pocari Sweat bottle with its blue label and white wave design",
        "caption": "The bottle's blue-and-white design also marks the Fukuroi plant.",
        "owner": "michikusa",
        "creditRequired": false,
        "date": "2026-10-04",
        "width": 720,
        "height": 1280
      }
    },
    "pageStoryLink": {
      "en": {
        "route": "en/drinks.html#brand-pocari",
        "label": "Explore Japanese drinks for your journey →"
      }
    },
    "explainer": {
      "heading": {
        "ja": "芝の斜面と青い外壁",
        "en": "The grassy slope and the blue wall"
      },
      "ja": [
        "写真では、線路沿いのフェンスと木々の奥に芝生の斜面がひろがり、その上に工場が横長に並んでいます。右側の青い外壁には、白い「POCARI SWEAT」の文字と、ボトルでおなじみの白い波形。左側にも同じ青の壁面があり、銀色の建物を青が挟む配色です。",
        "見分けるコツは、まず芝の斜面を探すことです。工場の敷地は東西に長く、斜面の上の建物が線路と平行に続きます。青い壁と白い文字が見えたら、そこがポカリスエットの工場です。手前の木々や架線柱で一瞬隠れることがあります。",
        "夜は、青く光るポカリスエットのロゴが目印です。ギャラリーの夜景写真は、夜の走行中に撮影したためぶれています。",
        "工場では、ポカリスエットの生産ラインを見学通路から見られる無料の工場見学を、火曜日から金曜日（祝日・年末年始を除く）に完全予約制で行っています。日時や申込期間は、参考リンクの大塚製薬の案内で最新情報を確認してください。"
      ],
      "en": [
        "In the photograph, a grassy slope rises beyond the trackside fence and trees, with the plant stretched along the top. The blue wall on the right carries white POCARI SWEAT lettering and the white wave familiar from the bottles. Another blue wall on the left frames the silver buildings between the two.",
        "Look for the grassy slope first. The site is long from east to west, so the buildings on the slope run parallel to the tracks. Once you see the blue wall and white letters, you have found the Pocari Sweat plant. Trees and overhead-line poles can hide it for a moment.",
        "At night, look for the blue-lit Pocari Sweat logo. The night photograph in the gallery is blurred because it was taken from a moving train.",
        "The plant runs free tours from Tuesday to Friday (excluding holidays and the New Year period), with a gallery view of the Pocari Sweat production line. Tours require advance reservations and are conducted in Japanese only; visitors who do not speak Japanese must bring a Japanese-speaking interpreter. Check Otsuka's guide in the references for current dates and booking periods."
      ]
    },
    "guideHighlight": {
      "ja": "掛川を過ぎて浜松方面へ進んだら、A席側の丘を見てください。芝の斜面の上に続く青い壁と、白い「POCARI SWEAT」の文字が目印です。見える秒数は暫定の目安です。",
      "en": "After Kakegawa, heading toward Hamamatsu, watch the hill on the Seat A side. Look for the blue wall and white POCARI SWEAT letters along the top of a grassy slope. The viewing duration is a provisional estimate."
    },
    "minutesFromTokyo": 65.5,
    "side": "A",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 8,
    "visibleWhenCloudy": true,
    "scene": "solar",
    "image": "images/20260919_pocari-fukuroi_150379_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-09-19",
      "note": {
        "ja": "芝の斜面の上に、青い外壁と「POCARI SWEAT」の文字が見えます。",
        "en": "The blue wall and POCARI SWEAT lettering above the grassy slope."
      }
    },
    "photos": [
      {
        "src": "images/20261115_pocari-fukuroi_night_15876_michikusa.jpg",
        "alt": {
          "ja": "夜の大塚製薬袋井工場で青く光るポカリスエットのロゴ",
          "en": "The blue-lit Pocari Sweat logo at Otsuka Pharmaceutical’s Fukuroi Plant at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-15",
        "timeOfDay": "night",
        "note": {
          "ja": "暗い工場の上に青く光るポカリスエットのロゴ。",
          "en": "The blue Pocari Sweat logo above the dark factory."
        },
        "width": 1920,
        "height": 1080
      },
      {
        "src": "images/20261010_pocari-fukuroi_80185_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "POCARI SWEATの文字が見える工場",
          "en": "The factory with its POCARI SWEAT lettering"
        }
      }
    ],
    "relatedSpotIds": [
      "lotte-shiga",
      "nichiban-anjo"
    ],
    "references": [
      {
        "languages": [
          "en"
        ],
        "label": {
          "en": "Otsuka Pharmaceutical: Pocari Sweat ingredients and product information"
        },
        "url": "https://www.otsuka.co.jp/en/nutraceutical/products/pocarisweat/"
      },
      {
        "label": {
          "ja": "大塚製薬：袋井工場（バーチャル工場見学）",
          "en": "Otsuka Pharmaceutical: Fukuroi Plant virtual tour (Japanese)"
        },
        "url": "https://www.otsuka.co.jp/virtual-factory-tour/fukuroi/"
      },
      {
        "label": {
          "ja": "大塚製薬：袋井工場 工場見学のご案内",
          "en": "Otsuka Pharmaceutical: Fukuroi Plant tour guide (Japanese)"
        },
        "url": "https://www.otsuka.co.jp/virtual-factory-tour/fukuroi/guide.html"
      },
      {
        "label": {
          "ja": "大塚ホールディングス：生命にとどくまで物語 ポカリスエット",
          "en": "Otsuka Holdings: the story of Pocari Sweat (Japanese)"
        },
        "url": "https://www.otsuka.com/jp/company/history/detaile/story_02.html"
      },
      {
        "label": {
          "ja": "大塚製薬：「ポカリスエット」のネーミングの由来",
          "en": "Otsuka Pharmaceutical: why it is called Pocari Sweat"
        },
        "url": {
          "ja": "https://www.otsuka.co.jp/faq/pocarisweat/01.html",
          "en": "https://www.otsuka.co.jp/en/faq/pocarisweat/01.html"
        }
      },
      {
        "label": {
          "ja": "ポカリスエット公式：禁断のブルー",
          "en": "Pocari Sweat official: the 'forbidden blue' (Japanese)"
        },
        "url": "https://pocarisweat.jp/products/story/episode04/"
      },
      {
        "label": {
          "ja": "ポーラ化成工業：生産",
          "en": "POLA Chemical Industries: production (Japanese)"
        },
        "url": "https://www.pola-rm.co.jp/production/"
      }
    ],
    "map": {
      "lat": 34.747432,
      "lng": 137.9493038,
      "ja": "大塚製薬 袋井工場",
      "en": "Otsuka Pharmaceutical Fukuroi Plant"
    },
    "viewpoint": {
      "lat": 34.74825951,
      "lng": 137.94912083
    },
    "pageChapters": [
      {
        "id": "fukuroi-factories",
        "heading": {
          "ja": "袋井の工場群｜ガラスに列車が映るポーラの工場",
          "en": "Fukuroi's factories: POLA's glass wall"
        },
        "paragraphs": {
          "ja": [
            "掛川から浜松へ向かうA席側では、大塚製薬の工場のほかにも、線路沿いに大きな工場の建物が続きます。新大阪行きなら大塚製薬の約10秒手前、東京行きなら約10秒後に現れるのが、化粧品をつくるポーラ化成工業の袋井工場です。",
            "白く横長の建物の中ほどに、長いガラスの帯が続きます。写真では、その下のほうに通過中の列車が端から端まで一直線に映っています。手前には芝生と植え込み、奥には紅白の煙突。映り込みは光の向きや天気で変わり、いつも同じようには見えません。飲料の青い工場と、化粧品の白い工場が、袋井の線路沿いで続けて並んでいます。"
          ],
          "en": [
            "On the Seat A side between Kakegawa and Hamamatsu, Otsuka's plant is not the only large factory beside the tracks. About 10 seconds before it on trains to Shin-Osaka, or about 10 seconds after it on trains to Tokyo, comes POLA Chemical Industries' Fukuroi Factory, which makes cosmetics.",
            "A long band of glass runs along the middle of the white building. In the photograph, the passing train is reflected in its lower part from end to end. Lawns and hedges sit in front, and a red-and-white chimney rises behind. The reflection changes with the light and weather, so it will not look the same every time. Here in Fukuroi, a blue drinks plant and a white cosmetics plant stand one after the other beside the line."
          ]
        },
        "photos": [
          {
            "width": 1920,
            "height": 1080,
            "src": "images/20260919_pola-fukuroi_139551_michikusa.jpg",
            "alt": {
              "ja": "ポーラ化成工業 袋井工場のガラス面に映る列車",
              "en": "A train reflected in the glass of POLA Chemical Industries' Fukuroi Factory"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-09-19",
            "note": {
              "ja": "A席側、ガラスの下のほうに映る列車（反射鉄の特集でも紹介）",
              "en": "Seat A side: the train reflected low in the glass (also in our reflections feature)"
            }
          }
        ]
      }
    ]
  },
  {
    id: "genki-sign",
    icon: "💬",
    ja: { name: "しっぺいの応援看板", area: "掛川 → 浜松（磐田付近）", hook: "元気が出る、しっぺいの三連看板。", story: "掛川を過ぎて浜松へ向かう途中、ハウス食品静岡工場を過ぎて少ししたE席側の田園の中に、磐田市のマスコット「しっぺい」が描かれた三連続の応援看板が並びます。「いつも 応援してるよ」「みんな ありがとう」「必ず 明日があるからね」。周囲に高い建物や大きな目印が少ないので、いきなり犬のイラストとメッセージが現れる感じで、車窓で気になった人も多い名物看板です。誰が何のために建てたかは公的に明らかにされていませんが、しっぺい自身は磐田市の公式マスコットで、市内のあちこちで目にするキャラクターです。" },
    en: { name: "Shippei Cheer-up Signs", area: "Kakegawa → Hamamatsu, near Iwata", hook: "Three signs that lift the ride.", story: "After Kakegawa, heading toward Hamamatsu, three small roadside signs appear from Seat E out in the fields shortly past the House Foods Shizuoka Factory. They feature Shippei, Iwata City's white dog mascot, with three simple messages: 'I'm always rooting for you,' 'Thank you, everyone,' and 'There will always be tomorrow.' There is little else around them, so the dog illustrations and cheerful lines seem to appear out of nowhere — a small trackside cult favorite. Who put them up and why has not been publicly documented, but Shippei is the official mascot of Iwata City and turns up in many places around town." },
    pageTitle: {
      ja: "新幹線から見えるしっぺいの応援看板｜磐田市の三連看板 | 新幹線の窓",
      en: "The Shippei Cheer-up Signs on the Shinkansen | Iwata's Three-Sign Trackside Message",
    },
    pageHeading: {
      ja: "田んぼの中の応援メッセージ——しっぺいの三連看板",
      en: "Cheer-up messages in a rice field: Iwata's three Shippei signs",
    },
    pageHeadingChunks: {
      ja: ["田んぼの中の", "応援メッセージ——", "しっぺいの", "三連看板"],
      en: ["Cheer-up messages in a rice field:", "Iwata's three Shippei signs"],
    },
    metaDescription: {
      ja: "掛川から浜松へ向かう新幹線のE席側、磐田付近の田園に並ぶ「いつも 応援してるよ」の三連応援看板を紹介。磐田市マスコットのしっぺいと、看板の場所・見つけ方をまとめました。",
      en: "Between Kakegawa and Hamamatsu, three roadside signs featuring Iwata City's mascot Shippei appear on the Seat E side of the Shinkansen. Learn what they say, where they are, and how to spot them from the train.",
    },
    sectionHeading: {
      ja: "しっぺいって誰？なぜ看板が？",
      en: "Who is Shippei, and why the signs?",
    },
    pageStory: {
      ja: "しっぺいは、静岡県磐田市の公式マスコットキャラクターです。磐田市に伝わる、生贄にされる村の娘を救うため、老いたヒヒを退治したという「悉平太郎（しっぺいたろう）」伝説をモチーフに、白い犬をベースにデザインされました。磐田市役所の公式サイトやイベントで登場し、市の広報や観光アピール、防災啓発など幅広く活躍しているキャラクターです。",
      en: "Shippei is the official mascot character of Iwata City in Shizuoka Prefecture. He is inspired by the local legend of Shippeitaro, a brave dog said to have defeated a monstrous baboon to save a village girl. Designed as a friendly white dog, Shippei appears on Iwata's official communications, at city events, and in tourism and safety campaigns.",
    },
    explainer: {
      heading: { ja: "看板そのものについて、わかっていること", en: "What we know about the signs themselves" },
      ja: [
        "この三連看板は、磐田市の田園エリアに沿って設置されており、東海道新幹線のE席側からごく短い時間だけ視界に入ります。書かれている言葉は「いつも 応援してるよ」「みんな ありがとう」「必ず 明日があるからね」。旅の途中でも、仕事帰りでも、ちょっと疲れた日でも、この三つの言葉が窓の外から順番に届く感覚は、見るたびに小さく元気をもらえる車窓です。看板の建立主体や設置年について磐田市の公的な発表は確認できていませんが、匿名のまま静かに続いている応援だからこそ、余計に沁みる景色かもしれません。",
        "しっぺい自身は磐田市の公式マスコットなので、キャラクター使用に関しては市の許諾ルールがあります。看板の運営に磐田市がどこまで関与しているかは公表されていませんが、キャラクターの正確な描写と統一されたデザインからも、地元と何らかの形でつながっていることがうかがえます。",
        "看板の周辺は住宅と田畑がまじる場所で、道路標識や大きな目印が少ないため、Google Maps上でもピンポイントに探すのは難しいエリアです。詳細な場所は、ページ下の地図とストリートビューリンクを参照してください。",
      ],
      en: [
        "The three signs stand along the fields on the Iwata side of the tracks and are visible for just a moment from Seat E on the Shinkansen. The messages read: 'I'm always rooting for you,' 'Thank you, everyone,' and 'There will always be tomorrow.' Whether you are traveling, coming home from work, or just having a long day, watching those three lines slide past the window in order is the kind of view that lifts you a little every time. Iwata City has not publicly disclosed who put up the signs or when, and their quiet anonymity is arguably part of why they land the way they do.",
        "Because Shippei is an official Iwata City mascot, the character itself is governed by the city's usage rules. The extent of the city's direct involvement in the signs has not been made public, but the accurate character rendering and consistent design suggest at least some local connection.",
        "The area itself is a mix of homes and farmland with few road signs or obvious landmarks, so pinning it down on Google Maps is tricky. See the map and Street View link below for the precise location.",
      ],
    },
    guideHighlight: {
      ja: "掛川を出て10分弱、ハウス食品静岡工場のオレンジ色の建物を過ぎたら、E席側の田んぼの中を注意してください。しっぺい（白い犬）と大きな平仮名で書かれたメッセージ看板が、間隔をあけて三つ並びます。速いので、事前に「白い犬・三つの看板」と頭に入れておくと見つけやすくなります。",
      en: "About eight to ten minutes past Kakegawa, once you pass the orange House Foods Shizuoka Factory building, watch the fields on the Seat E side. Three signs featuring Shippei (a white dog) and large hiragana messages appear at intervals. They pass quickly, so keeping the phrase 'white dog, three signs' in mind helps.",
    },
    minutesFromTokyo: 66.5, side: "E", category: "curious", confidence: "verified", durationSec: 5, spotting: "hard", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260712_genki_sign_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-07-12",
      note: { ja: "磐田付近で見える、しっぺいの三連続応援看板", en: "Three Shippei cheer-up signs around Iwata" },
    },
    photos: [
      {
        src: "images/20250608_genki_sign_letus10.jpg",
        alt: { ja: "しっぺいの応援看板の新幹線車窓写真", en: "Shippei Cheer-up Signs from the Shinkansen window" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/516019488.html",
        note: { ja: "掛川・浜松間、山側・E席から見えるしっぺいの三連続応援看板", en: "Three Shippei cheer-up signs between Kakegawa and Hamamatsu, seen from Seat E." },
      },
      {"src":"images/20261114_genki-sign_3330_michikusa.jpg","alt":{"ja":"田畑の向こうに並ぶ、しっぺいの応援看板。","en":"Shippei cheer-up signs beside the fields in Iwata."},"credit":{"ja":"michikusa","en":"michikusa"},"date":"","note":{"ja":"田畑の向こうに並ぶ、しっぺいの応援看板。","en":"Shippei cheer-up signs beside the fields in Iwata."}},
    ],
    media: {
      heading: { ja: "動画で見るしっぺいの応援看板", en: "Shippei Cheer-up Signs in motion" },
      description: { ja: "磐田付近の田園に並ぶ、しっぺいの応援看板を投稿動画でも見られます。", en: "See Shippei's cheer-up signs near Iwata in window-view videos." },
      videos: [
        {
          kind: "x",
          url: "https://x.com/takehiko_kita/status/1986227338523431017",
          handle: "@takehiko_kita",
          accessibleTitle: { ja: "しっぺいの応援看板のX動画", en: "X video of the Shippei Cheer-up Signs" },
          fallbackText: { ja: "しっぺいの応援看板を写した車窓動画", en: "Window video of the Shippei Cheer-up Signs" },
        },
        {
          kind: "youtube",
          id: "-fI7VY5d94k",
          title: { ja: "しっぺいの応援看板の車窓動画", en: "Shippei Cheer-up Signs window video" },
          url: "https://www.youtube.com/watch?v=-fI7VY5d94k",
        },
      ],
      platformNote: { ja: "動画はX・YouTubeの公式埋め込みを利用しています。", en: "These videos use official X and YouTube embeds." },
    },
    references: [REFERENCES.shippeiOfficial, REFERENCES.iwataShippei, REFERENCES.genkiSignBlog, REFERENCES.genkiSignStreetView],
    bodyLinks: [
      { ref: REFERENCES.shippeiOfficial, label: { ja: "しっぺいの公式サイトを見る", en: "Open Shippei official site" } },
      { ref: REFERENCES.genkiSignStreetView, label: { ja: "看板付近をストリートビューで見る", en: "Open the signs in Street View" } },
    ],
    map: { lat: 34.7298265, lng: 137.8986674, ja: "磐田 しっぺい 応援看板", en: "Iwata Shippei cheer-up signs" },
    viewpoint: { lat: 34.727510, lng: 137.900516 },
  },
  {
    id: "hamanako",
    // E席側。11/7下り、9/24上りで湖面が広がる辺りを別々に採用。
    viewingWindow: {
      west: [
        { lat: 34.69463, lng: 137.58947, label: { ja: "弁天島付近", en: "Bentenjima area",
          translations: { "zh-Hant": "弁天島附近", "fr": "Près de Bentenjima", "de": "Bei Bentenjima", "es": "Cerca de Bentenjima", "zh-Hans": "弁天岛附近", "ko": "벤텐지마 부근", "it": "Nei pressi di Bentenjima", "th": "ใกล้เบ็นเท็นจิมะ" } } },
        { lat: 34.69540, lng: 137.56462, label: { ja: "新居側", en: "Arai side",
          translations: { "zh-Hant": "新居一側", "fr": "Côté Arai", "de": "Auf der Arai-Seite", "es": "Por el lado de Arai", "zh-Hans": "新居一侧", "ko": "아라이 쪽", "it": "Lato Arai", "th": "ฝั่งอาราอิ" } } },
      ],
      east: [
        { lat: 34.69512, lng: 137.56612, label: { ja: "新居側", en: "Arai side",
          translations: { "zh-Hant": "新居一側", "fr": "Côté Arai", "de": "Auf der Arai-Seite", "es": "Por el lado de Arai", "zh-Hans": "新居一侧", "ko": "아라이 쪽", "it": "Lato Arai", "th": "ฝั่งอาราอิ" } } },
        { lat: 34.68801, lng: 137.60929, label: { ja: "舞阪側", en: "Maisaka side",
          translations: { "zh-Hant": "舞阪一側", "fr": "Côté Maisaka", "de": "Auf der Maisaka-Seite", "es": "Por el lado de Maisaka", "zh-Hans": "舞阪一侧", "ko": "마이사카 쪽", "it": "Lato Maisaka", "th": "ฝั่งไมซากะ" } } },
      ],
    },
    icon: "🚤",
    ja: { name: "浜名湖", area: "浜松 → 豊橋", hook: "列車が、湖の上をはしる。", story: "浜松を出て街並みが途切れると、窓の両側が急に水面へ変わります。橋の上では線路脇まで水が迫り、まるで海の上を新幹線で走っているよう。A席側の赤鳥居、E席側のボートレース場や白いサンマリンブリッジ、湖面の養殖棚、条件がそろった日の富士山まで、短い間に見どころが連続します。" },
    en: { name: "Lake Hamana", area: "Hamamatsu → Toyohashi", hook: "The train runs over the water.", story: "After Hamamatsu, the city suddenly gives way to water on both sides of the train. With the lake reaching almost to the tracks, it can feel as if the Shinkansen is running over the sea. In a short sequence, look for Bentenjima's red torii from Seat A, the boat-race course and white Sun Marine Bridge from Seat E, aquaculture structures on the water, and—on exceptionally clear days—distant Mt. Fuji." },
    pageTitle: {
      ja: "新幹線から見える浜名湖｜赤鳥居・競艇場・養殖棚・富士山 | 新幹線の窓",
      en: "Lake Hamana from the Shinkansen: Torii, Boat Race and Mt. Fuji",
    },
    pageHeading: {
      ja: "海の上を走るような、浜名湖の車窓",
      en: "Lake Hamana: a Shinkansen ride that feels above the sea",
    },
    pageHeadingChunks: {
      ja: ["海の上を走るような、", "浜名湖の車窓"],
      en: ["Lake Hamana: a Shinkansen ride", "that feels above the sea"],
    },
    metaDescription: {
      ja: "浜松〜豊橋の新幹線車窓から見える浜名湖を、弁天島の赤鳥居、ボートレース浜名湖、養殖棚、サンマリンブリッジ、浜名湖越しの富士山とともに写真で案内します。",
      en: "A photo guide to Lake Hamana from the Tokaido Shinkansen, including Bentenjima's red torii, Boat Race Hamanako, aquaculture structures, Sun Marine Bridge and distant Mt. Fuji.",
    },
    sectionHeading: {
      ja: "海とつながる、浜名湖の車窓",
      en: "Lake Hamana is a sequence of window views",
    },
    pageStory: {
      ja: "浜松から豊橋へ向かうと、街並みが途切れ、窓のすぐ下まで水面がひろがります。新幹線が渡るのは、淡水と海水が混ざる汽水湖・浜名湖。海とつながるこの湖では海苔や牡蠣の養殖が営まれ、水面に並ぶ杭や棚も車窓の景色になっています。橋の上では両側に水が迫り、まるで海の上を走るように感じられます。\n\nただ広い湖を渡るだけではなく、席によって出会う景色が違うのも、この区間の面白さです。A席側には弁天島の赤鳥居、E席側には競艇場や白い橋。空気が澄んだ日には、湖の向こうに小さな富士山が見えることもあります。まずは水辺の目印を知っておくと、数十秒の車窓をより楽しめます。",
      en: "Between Hamamatsu and Toyohashi, the cityscape suddenly opens into water almost directly below the windows. Few parts of the Tokaido Shinkansen run this close to the water, and crossing the bridges can feel less like passing a lake than gliding above the sea. Seats A and E reveal different landmarks, making the view rewarding in both directions.",
    },
    explainer: {
      heading: { ja: "数十秒に重なる、浜名湖の見どころ", en: "What appears during the Lake Hamana crossing" },
      ja: [
        "A席・海側では、弁天島に入った直後、建物の間から赤い鳥居型シンボルタワーが一瞬見えます。神社の鳥居そのものではなく、弁天島を象徴する水上のランドマークです。視界が開く前後に現れるため、湖を見てから探すと間に合わないことがあります。",
        "E席・山側では、ボートレース浜名湖の広い水面やスタンド、その西側に白いサンマリンブリッジを探せます。サンマリンブリッジは競艇場周辺の交通を支えるために架けられた斜張橋で、傾いた一本の主塔と白いケーブルが目印です。",
        "湖面に杭や棚が並ぶ場所では、海苔や牡蠣などを養殖しています。浜名湖の海苔養殖には200年以上の歴史があり、整然と続く養殖施設は、その営みを車窓から感じられる目印です。遠くの岸辺だけでなく、手前の水面にも目を向けてみてください。",
      ],
      en: [
        "From Seat A, just after entering Bentenjima, a red torii-shaped symbol tower flashes between the buildings. It is a waterfront landmark rather than the gate of a shrine, and it can disappear before the wider lake view fully opens.",
        "From Seat E, look for the broad Boat Race Hamanako course and grandstand, followed by the white Sun Marine Bridge. The cable-stayed bridge has a distinctive leaning tower and was built to improve access and safety around the racecourse.",
        "Rows of stakes and frames on the water belong to Lake Hamana's nori seaweed and oyster farming landscape. This is a brackish lake where fresh and salt water mix, and local nori cultivation has more than two centuries of history. The working landscape on the water is as characteristic as the distant shoreline.",
        "In exceptionally clear air, Mt. Fuji may appear from Seat E beyond the bridge and lake. Unlike the large view near Mishima and Shin-Fuji, this is a tiny, distant silhouette at the edge of water and sky—perhaps the most rewarding of the Five Fuji Views simply to spot.",
      ],
    },
    guideHighlight: {
      ja: "浜名湖では、広い水面だけを眺めるのではなく、A席の赤鳥居とE席の競艇場・白い橋・養殖棚を順番に探すと、数十秒の車窓がひとつの物語になります。",
      en: "Treat Lake Hamana as a sequence: the red torii from Seat A, then the racecourse, white bridge and aquaculture landscape from Seat E. The short crossing becomes a complete window story.",
    },
    photoSectionHeading: {
      ja: "写真で見る浜名湖と、湖の向こうの富士山",
      en: "Lake Hamana and distant Mt. Fuji in photographs",
    },
    minutesFromTokyo: 73, side: "E", sideLabel: { ja: "A席・E席", en: "Seats A and E" }, category: "classic", confidence: "verified", durationSec: 90, spotting: "easy", visibleWhenCloudy: true, scene: "lake",
    image: "images/20260505_hamanako_design_photosy.jpg",
    photoCredit: {
      ja: "@Design_photoSY",
      en: "@Design_photoSY",
      url: "https://x.com/Design_photoSY/status/2051484905377521740",
      note: { ja: "E席から見る浜名湖。まるで海の上を走っているかのよう", en: "Lake Hamana from Seat E, as if the train were running over the sea" },
    },
    photos: [
      {
        "src": "images/20261107_hamanako-fuji_67049_michikusa.jpg",
        "alt": {
          "ja": "浜名湖の水面と橋の奥に小さく見える富士山",
          "en": "A small, distant Mt. Fuji beyond Lake Hamana and the bridge"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "浜名湖越しの富士山",
          "en": "Mt. Fuji beyond Lake Hamana"
        }
      },
      {
        src: "images/20260505_hamanako_design_photosy_2.jpg",
        alt: { ja: "新幹線のE席側から見える浜名湖", en: "Lake Hamana from Seat E" },
        credit: { ja: "@Design_photoSY", en: "@Design_photoSY" },
        sourceUrl: "https://x.com/Design_photoSY/status/2051484905377521740",
        note: { ja: "E席（山側）から見える湖面", en: "Lake view from Seat E, mountain side" },
      },
      {
        src: "images/20260530_hamanako.jpg",
        alt: { ja: "新幹線のE席側から見える浜名湖", en: "Lake Hamana from Seat E" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "E席（山側）から見える浜名湖", en: "Lake Hamana from Seat E, mountain side" },
      },
      {
        src: "images/20260516_hamanako_seaside_1_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える浜名湖", en: "Lake Hamana from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-16",
        note: { ja: "A席（海側）から見える浜名湖", en: "Lake Hamana from Seat A, sea side" },
      },
      {
        src: "images/20260516_hamanako_seaside_2_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える浜名湖", en: "Lake Hamana from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-16",
        note: { ja: "A席（海側）から見える水辺", en: "Waterside view from Seat A, sea side" },
      },
      {
        src: "images/20250612_hamanako_torii_letus10.jpg",
        alt: { ja: "新幹線から一瞬見える弁天島の赤鳥居", en: "Bentenjima red torii briefly visible from the Shinkansen" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/517074141.html",
        note: { ja: "A席（海側）から、ビルの谷間に一瞬だけ見える赤鳥居", en: "From Seat A, sea side: a red torii appears briefly between buildings" },
      },
      {
        src: "images/20260516_hamanako_torii_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える弁天島の赤鳥居", en: "Bentenjima red torii from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-16",
        note: { ja: "A席（海側）から、ビルの谷間に一瞬だけ見える赤鳥居", en: "From Seat A, sea side: a red torii appears briefly between buildings" },
      },
      {
        src: "images/250111_hamanako_fuji_proboffin.jpg",
        alt: { ja: "浜名湖の向こうに見える遠くの富士山", en: "A distant Mt. Fuji beyond Lake Hamana" },
        credit: { ja: "@ProBoffin", en: "@ProBoffin" },
        sourceUrl: "https://x.com/ProBoffin/status/1877874599360389543",
        note: { ja: "空気が澄んだ日にだけ、E席側の湖の奥に富士山が現れます", en: "Only when the air is clear does Mt. Fuji appear beyond the lake on the Seat E side." },
      },
    ],
    media: {
      heading: { ja: "動画で見る浜名湖", en: "Lake Hamana in motion" },
      description: { ja: "湖の上を走るような浜名湖の車窓を、投稿動画でも確かめられます。", en: "See the Lake Hamana crossing as the train seems to run across the water." },
      videos: [
        {
          kind: "youtube",
          id: "92ix63nsJ9E",
          title: { ja: "[新幹線の車窓] 浜名湖 (E席山側)", en: "[新幹線の車窓] 浜名湖 (E席山側)" },
          url: "https://www.youtube.com/watch?v=92ix63nsJ9E",
          comment: { ja: "E席（山側）から見る浜名湖の車窓。", en: "Lake Hamana from Seat E on the mountain side." },
        },
        {
          kind: "youtube",
          id: "RZ9HmAfu7I4",
          title: { ja: "[新幹線の車窓] 浜名湖 (A席海側)", en: "[新幹線の車窓] 浜名湖 (A席海側)" },
          url: "https://www.youtube.com/watch?v=RZ9HmAfu7I4",
          comment: { ja: "A席（海側）から見る浜名湖の車窓。", en: "Lake Hamana from Seat A on the sea side." },
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "These videos use official YouTube embeds." },
    },
    relatedSpotIds: ["toyohashi-tateiwa", "kakegawa"],
    references: [REFERENCES.hamanakoTourism, REFERENCES.hamanakoEnvironment, REFERENCES.hamanakoBentenjima, REFERENCES.hamanakoNori, REFERENCES.hamanakoBoatRace, REFERENCES.sunMarineBridge, REFERENCES.hamanakoToriiBlog],
    map: { lat: 34.741111, lng: 137.569722, ja: "浜名湖", en: "Lake Hamana" },
    viewpoint: { lat: 34.690763, lng: 137.599663 },
  },
  {
    id: "hamanako-fuji", icon: "🗻",
    pageHeadingChunks: { ja: ["浜名湖越しの", "富士山は", "いつ見える？", "座席側は？"], en: [] },
    ja: { name: "浜名湖越しの富士山", area: "浜松 → 豊橋", hook: "湖の向こうに、遠くの富士山。", story: "浜名湖を渡るころ、E席側の水面と空の境目に、想像より遠いところに富士山が浮かぶことがあります。浜名湖から富士山までの直線距離は約120km。新富士付近の主役級の富士山とはまったく違い、湖と空の奥に小さく探す一景です。空気が澄んだ冬の朝や、雨上がりで大気が洗われた日など、条件がそろった時だけ会える車窓です。" },
    en: { name: "Mt. Fuji beyond Lake Hamana", area: "Hamamatsu → Toyohashi", hook: "A far, tiny Fuji beyond the lake.", story: "Crossing Lake Hamana, look far off on the Seat E side toward the boundary between water and sky. Mt. Fuji is about 120 km away from here, so this is a small distant Fuji to search for—nothing like the huge main-event Fuji near Shin-Fuji. It shows itself only when conditions align, especially on crisp winter mornings or after rain has washed the air." },
    guidePageId: "hamanako",
    guideAnchor: "hamanako-fuji",
    guideNotice: {
      heading: {
        ja: "浜名湖の景色と一緒に見る",
        en: "See it as part of the Lake Hamana crossing",
      },
      body: {
        ja: "遠くの富士山は、湖面、養殖棚、サンマリンブリッジへと続く浜名湖の車窓の一部として現れます。",
        en: "Distant Fuji appears within a sequence of water, aquaculture structures and Sun Marine Bridge.",
      },
      label: {
        ja: "浜名湖の見どころと写真を見る →",
        en: "See Lake Hamana highlights and photographs →",
      },
    },
    sharedGuideHeading: {
      ja: "もうひとつの主役：浜名湖越しの富士山",
      en: "A second highlight: Mt. Fuji beyond Lake Hamana",
    },
    sharedGuideEyebrow: "BEYOND THE LAKE",
    sharedGuideFigure: true,
    sharedGuideStory: {
      ja: [
        "浜名湖越しの富士山は、富士5景のなかで最も遠く、小さく探す一景です。E席側で、サンマリンブリッジの奥から湖と空の境目へ視線を移してください。冬を中心に空気が澄んだ日だけ出会いやすい、見えたこと自体がうれしい富士山です。",
        "富士山はサンマリンブリッジよりさらに奥、湖と空の境目に小さく現れます。橋を目印にして、その右奥へ視線を移すと探しやすくなります。",
      ],
      en: [
        "Mt. Fuji beyond Lake Hamana is the most distant of the Five Fuji Views. From Seat E, move your eyes from Sun Marine Bridge toward the boundary between water and sky. It is easiest to find in clear winter air, and spotting it is part of the reward.",
        "Fuji appears much farther away than Sun Marine Bridge, close to the boundary between water and sky. Use the bridge as a landmark, then move your gaze beyond its right side.",
      ],
    },
    minutesFromTokyo: 73, side: "E", category: "notable", confidence: "source-backed", durationSec: 30, spotting: "moderate", scene: "fuji",
    image: "images/250111_hamanako_fuji_proboffin.jpg",
    photoCredit: {
      ja: "@ProBoffin",
      en: "@ProBoffin",
      url: "https://x.com/ProBoffin/status/1877874599360389543",
      note: { ja: "浜名湖から見える富士山", en: "Mt. Fuji from Lake Hamana" },
    },
    photos: [
      {
        "src": "images/20191203_hamanako_fuji_kawasan3.jpg",
        "alt": {
          "ja": "浜名湖から見える遠くの富士山",
          "en": "Distant Mt. Fuji seen from Lake Hamana"
        },
        "credit": {
          "ja": "@kawasan3",
          "en": "@kawasan3"
        },
        "sourceUrl": "https://x.com/kawasan3/status/2071620687626973333",
        "note": {
          "ja": "湖の向こうに小さく見える富士山",
          "en": "A tiny Fuji beyond the lake"
        }
      },
      {
        "src": "images/190103_hamanako_fuji_sentokia.jpg",
        "alt": {
          "ja": "浜名湖から見える富士山",
          "en": "Mt. Fuji seen from Lake Hamana"
        },
        "credit": {
          "ja": "@sentokia",
          "en": "@sentokia"
        },
        "sourceUrl": "https://x.com/sentokia/status/1080626377701748737",
        "note": {
          "ja": "サンマリンブリッジの右奥に小さく富士山",
          "en": "Mt. Fuji is small beyond the right side of Sun Marine Bridge"
        }
      },
      {
        "src": "images/20260924_hamanako-fuji_88188_michikusa.jpg",
        "alt": {
          "ja": "浜名湖越しに小さく見える朝の富士山",
          "en": "Distant Mt. Fuji beyond Lake Hamana in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "浜名湖越しに小さく見える朝の富士山",
          "en": "Distant Mt. Fuji beyond Lake Hamana in the morning"
        }
      }
    ],
    relatedSpotIds: ["hamanako"],
    references: [REFERENCES.hamanakoTourism, REFERENCES.weatherFuji],
    map: { lat: 35.360625, lng: 138.727363, ja: "浜名湖 富士山", en: "Lake Hamana Mt. Fuji" },
    viewpoint: { lat: 34.694152, lng: 137.580813 },
  },
  {
    id: "toyohashi-tateiwa",
    icon: "🪨",
    ja: { name: "豊橋の立岩", area: "浜松 → 豊橋", hook: "浜名湖のあと、岩が立つ。", story: "浜名湖を過ぎて豊橋へ向かう途中、E席側の林の丘から、むき出しの岩壁が突き出します。これは豊橋市雲谷町にある通称「立岩」。標高約88mの岩山で、南面が最大約30m切り立つチャート質の露岩です。" },
    en: { name: "Toyohashi Tateiwa Rock", area: "Hamamatsu → Toyohashi", hook: "A standing rock after Lake Hamana.", story: "Shortly after Lake Hamana, a bare rock face rises above a wooded hill on the Seat E side. This is Tateiwa in Unoyacho, Toyohashi: an approximately 88-meter-high rocky hill with a south face of exposed chert that rises as much as 30 meters." },
    pageTitle: {
      ja: "新幹線から見える奇岩、豊橋の立岩とは？ | 新幹線の窓",
      en: "What Is the Upright Rock near Toyohashi? Tateiwa | Shinkansen",
    },
    pageHeading: {
      ja: "新幹線から見える奇岩、豊橋の立岩とは？",
      en: "What is the upright rock seen from the Shinkansen near Toyohashi?",
    },
    pageHeadingChunks: {
      ja: ["新幹線から見える奇岩、", "豊橋の立岩とは？"],
      en: ["What is the upright rock", "seen near Toyohashi?"],
    },
    metaDescription: {
      ja: "浜名湖のあと、新幹線のE席側に見える大きな岩は豊橋市雲谷町の立岩です。標高約88m、南面が最大約30m切り立つチャート質の露岩を紹介します。",
      en: "The upright rock after Lake Hamana is Tateiwa in Toyohashi, an 88-meter rocky hill with an exposed chert face. Learn what it is and where to see it from Seat E.",
    },
    sectionHeading: {
      ja: "新幹線から見える大きな岩は何？",
      en: "What is Toyohashi Tateiwa?",
    },
    pageStory: {
      ja: "東京から新大阪方面へ向かう新幹線では、浜名湖を過ぎ、新所原付近から豊橋へ入るころにE席側を見てください。林に覆われた低い丘の上から、縦に切り立った灰色の岩壁が突然現れます。豊橋市雲谷町の通称「立岩」で、遠くからでも輪郭が際立つため、「あの岩は何？」と気になりやすい車窓です。",
      en: "On a Shinkansen from Tokyo toward Shin-Osaka, watch the Seat E side after Lake Hamana as the train passes the Shinjohara area and enters Toyohashi. A steep gray rock face suddenly rises above a low wooded hill. This is Tateiwa in Unoyacho, Toyohashi, a conspicuous landmark that often leaves passengers wondering what they just saw.",
    },
    explainer: {
      heading: { ja: "立岩はどんな岩？", en: "What kind of rock is Tateiwa?" },
      ja: [
        "立岩は標高約88mの岩山の通称です。南側にはチャート質の岩肌が最大約30m切り立ち、周囲の林から岩壁だけが大きく露出しています。この形が、高速で通過する新幹線からでも目に入りやすい理由です。",
        "麓には立岩稲荷があります。ただし、立岩と信仰の直接的な関係を示す確かな資料は確認されておらず、御神体や磐座と断定するのは避けたほうがよさそうです。",
        "現地はロッククライミングでも知られます。豊橋市は利用方法を愛知県東三河遭難対策協議会へ案内しており、現地案内では岩登りに申請が必要とされています。車窓で見る岩と、現地で登る岩では前提が異なります。",
        "チャートは、放散虫などの微生物の殻が海底に降り積もってできた、二酸化ケイ素を90%以上含む硬い堆積岩です。硬いぶん侵食に強く、まわりのやわらかい地層が削られてもチャートだけが残り、崖や岩峰になることがよく知られています。立岩の南面が林の上へ突き出して見える形も、この性質から説明されることの多いものです。数十秒で通り過ぎる灰色の壁は、そういう時間のかかり方でできています。",
      ],
      en: [
        "Tateiwa is the local name for an approximately 88-meter-high rocky hill. Its south face exposes as much as 30 meters of steep chert above the surrounding trees, which is why it remains conspicuous even from a fast-moving Shinkansen.",
        "Tateiwa Inari stands at the foot of the hill. Some accounts connect the rock with worship, but firm evidence of a direct religious relationship has not been established, so it is best not to describe Tateiwa definitively as a sacred object.",
        "The cliff is also known to rock climbers. Toyohashi City directs visitors to the Aichi Higashi-Mikawa Mountain Rescue Council for access information, and local guidance requires an application for climbing. Seeing it from the train and visiting the cliff are very different activities.",
        "Chert is a hard sedimentary rock, more than 90 percent silica, formed as the remains of radiolarians and other microscopic organisms settled on the sea floor. Because it resists erosion far better than softer surrounding rock, chert commonly survives as crags and cliffs after its surroundings have worn away. That property is the usual explanation for a bare face standing above woodland, as it does here. The grey wall you pass in a few seconds was shaped on that timescale.",
      ],
    },
    guideHighlight: {
      ja: "林の輪郭から岩壁だけが縦に突き出す、不自然なほど強いシルエットが見どころです。『あれは何？』と思った瞬間に見失いやすいので、浜名湖を過ぎたら先にE席側へ目を向けてください。",
      en: "The highlight is the abrupt silhouette: a bare vertical rock face rising out of an otherwise wooded hill. It is easy to lose just as you wonder what it is, so look toward Seat E before the train reaches it.",
    },
    minutesFromTokyo: 76.5, side: "E", category: "curious", confidence: "verified", durationSec: 3, spotting: "easy", visibleWhenCloudy: true, scene: "mountain",
    image: "images/20210923_toyohashi_tateiwa_pato727.jpg",
    ogImage: "images/20260816_toyohashi-tateiwa_64500_michikusa.jpg",
    photoCredit: {
      ja: "@Pato_727",
      en: "@Pato_727",
      url: "https://x.com/Pato_727/status/1443264581577502720",
      note: { ja: "2021年9月23日新幹線の車窓から撮影", en: "Shot from the Shinkansen window on September 23, 2021" },
    },
    photos: [
  {
    "src": "images/20191027_toyohashi_tateiwa_aosemi1995.jpg",
    "alt": {
      "ja": "新幹線のE席側から見える豊橋の立岩",
      "en": "Toyohashi Tateiwa Rock from Seat E"
    },
    "credit": {
      "ja": "@aosemi1995",
      "en": "@aosemi1995"
    },
    "sourceUrl": "https://x.com/aosemi1995/status/1188265245686427654",
    "note": {
      "ja": "新幹線の窓から一瞬見える不思議な岩山",
      "en": "A mysterious rocky hill that appears briefly from the Shinkansen window"
    }
  },
  {
    "src": "images/20220626_toyohashi_tateiwa_suyqs3wr42jnm5i.jpg",
    "alt": {
      "ja": "車窓から見える豊橋の立岩",
      "en": "Toyohashi Tateiwa Rock from the train window"
    },
    "credit": {
      "ja": "@SUyqs3wR42jNm5I",
      "en": "@SUyqs3wR42jNm5I"
    },
    "sourceUrl": "https://x.com/SUyqs3wR42jNm5I/status/1541009819804778497",
    "note": {
      "ja": "実際に見るとその雄大さに感動",
      "en": "Its scale is moving when seen in person"
    }
  },
  {
    "src": "images/20260628_toyohashi_tateiwa_michikusa.jpg",
    "alt": {
      "ja": "車窓から見える豊橋の立岩",
      "en": "Toyohashi Tateiwa Rock from the train window"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-06-28"
  },
  {
    "src": "images/20260816_toyohashi-tateiwa_64500_michikusa.jpg",
    "alt": {
      "ja": "林の上に露出する豊橋の立岩の岩壁",
      "en": "The exposed rock face of Toyohashi Tateiwa rising above a wooded hill"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-08-16",
    "note": {
      "ja": "林の上に岩壁が突き出す豊橋の立岩",
      "en": "Tateiwa's bare rock face rises above the trees"
    }
  },
  {
    "src": "images/20261013_toyohashi_tateiwa_727_michikusa.jpg",
    "alt": {
      "ja": "田畑の727看板と、その奥に見える豊橋の立岩",
      "en": "A 727 sign in the fields with Toyohashi Tateiwa Rock beyond it"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-10-13",
    "note": {
      "ja": "立岩と727看板が同じ車窓に。2026年10月13日7:10ごろ、E席側から",
      "en": "Tateiwa and a 727 sign in the same view, around 07:10 on 13 October 2026, from Seat E"
    }
  }
],
    media: {
      heading: { ja: "動画で見る豊橋の立岩", en: "Toyohashi Tateiwa Rock in motion" },
      description: { ja: "新幹線の車窓から見える豊橋の立岩を、投稿動画でも確かめられます。", en: "See Toyohashi Tateiwa Rock from the Shinkansen window in a video." },
      videos: [
        {
          kind: "youtube",
          id: "6WOeWDI94kI",
          title: { ja: "豊橋の立岩の車窓動画", en: "Toyohashi Tateiwa window video" },
          url: "https://www.youtube.com/watch?v=6WOeWDI94kI",
        },
      ],
      platformNote: { ja: "動画はX・YouTubeの公式埋め込みを利用しています。", en: "These videos use official X and YouTube embeds." },
    },
    references: [REFERENCES.toyohashiTateiwaMegalith, REFERENCES.toyohashiTateiwaCity, REFERENCES.toyohashiTateiwaWizz, REFERENCES.toyohashiTateiwaSazanami, REFERENCES.toyohashiTateiwa],
    map: { lat: 34.7258063, lng: 137.4706861, ja: "豊橋 立岩", en: "Toyohashi Tateiwa rock" },
    viewpoint: { lat: 34.723264, lng: 137.470638 },
  },
  {
    id: "mikawa-oshima",
    pageFacts: { timing: { ja: "東京から約82.5分（三河大島の目安）", en: "About 82.5 min from Tokyo (Mikawa Oshima)" } },
    icon: "🏝️",
    ja: { name: "三河大島と蒲郡竹島", area: "豊橋 → 三河安城", hook: "三河湾の遠くに、島影。", story: "豊橋を過ぎたあと、A席側の遠くに三河湾と三河大島が浮かぶことがあります。蒲郡の沖合約3kmに浮かぶ無人島で、見通しの良い日には低い島影を探せます。浜名湖の水面が過ぎたあとも、海側の車窓にはまだ見つける楽しみが残っている——そんな存在。見通しの良い日に、蒲郡沖の水平線を探してみてください。" },
    en: { name: "Mikawa Oshima and Takeshima", area: "Toyohashi → Mikawa-Anjo", hook: "An island silhouette across the bay.", story: "After Toyohashi, Mikawa Bay and Mikawa Oshima sometimes appear far away on the Seat A side. It is an uninhabited island about 3 km off Gamagori, with a low outline to look for across the water on clear days. After Lake Hamana passes, this is a reminder that Seat A still has quiet discoveries. On clear days, scan the horizon off Gamagori." },
    pageTitle: {
      ja: "新幹線から見える三河大島と蒲郡竹島｜三河湾の二つの島 | 新幹線の窓",
      en: "Mikawa Oshima and Takeshima in Gamagori | Islands from the Shinkansen",
    },
    pageHeading: {
      ja: "三河湾に浮かぶ、三河大島と蒲郡竹島",
      en: "Mikawa Oshima and Takeshima in Gamagori",
    },
    pageHeadingChunks: {
      ja: ["三河湾に浮かぶ、", "三河大島と蒲郡竹島"],
      en: ["Mikawa Oshima and Takeshima", "in Gamagori"],
    },
    metaDescription: {
      ja: "新幹線のA席側に見える三河大島と蒲郡竹島。三河湾に浮かぶ二つの島の違いと車窓での見え方を写真とともに紹介します。",
      en: "Discover Mikawa Oshima and Takeshima in Gamagori, two distinct islands in Mikawa Bay, and see how they appear from the Shinkansen.",
    },
    sectionHeading: {
      ja: "三河湾に浮かぶ、二つの島",
      en: "Two islands in Mikawa Bay",
    },
    pageStory: {
      ja: "三河大島は、愛知県蒲郡市の沖合約3kmに浮かぶ無人島です。車窓からは三河湾の遠くに見える低い島影で、海と街並みが入れ替わる区間の小さな目印になります。夏季には海水浴場が開かれ、季節運航の船で渡れます。開設期間や船の運航日は蒲郡市観光協会の公式案内を参照してください。\n\n同じ蒲郡の海には、岸の近くにもう一つの島、竹島があります。こちらは長さ387mの竹島橋を歩いて渡れる小島。島全体が神社の境内で、木々に囲まれた頂上に八百富神社（やおとみじんじゃ）が鎮座しています。縁結びなどの神様として親しまれる弁天様を祀り、島にはほかにも四つの神社があります。\n\n蒲郡市博物館によると、八百富神社は1181年の創建とされ、三河国司だった歌人・藤原俊成が、琵琶湖の竹生島（ちくぶしま）から弁天様を迎えたという言い伝えがあります。車窓の向こうに見える小さな島影にも、平安時代へさかのぼる物語があるのです。\n\n竹島の森も、この島の特徴です。対岸に近いにもかかわらず、向こう岸のクロマツ林とは異なる植物が育ち、学術的に貴重な植生として国の天然記念物に指定されています。橋で渡る神社の島・竹島と、さらに沖合の三河大島。同じ三河湾に並ぶ、二つの異なる風景です。",
      en: "Mikawa Oshima is an uninhabited island about 3 km off Gamagori City in Aichi Prefecture. From the train, its low outline is a small landmark across Mikawa Bay, in a stretch where sea and town alternate in the window. The island has a summer bathing season and seasonal passenger boats. Refer to the Gamagori tourism association for beach opening dates and boat schedules.\n\nCloser to Gamagori's shore is another island: Takeshima. You can walk across the 387-metre Takeshima Bridge to reach it. The entire island forms the grounds of Yaotomi Shrine, whose main sanctuary stands among the trees at the top. It is dedicated to a deity associated with good fortune and relationships; four other shrines also stand on the island.\n\nAccording to Gamagori City Museum, Yaotomi Shrine is said to have been founded in 1181. Tradition holds that Fujiwara no Shunzei, a poet and governor of Mikawa, brought the deity here from Chikubushima, an island in Lake Biwa. The small silhouette glimpsed from the train carries a story that reaches back to the Heian period.\n\nTakeshima's forest is distinctive too. Although the island is close to shore, its vegetation differs from the black-pine woods on the opposite coast. Its unusual plant life is protected as a National Natural Monument. Takeshima is a shrine island reached by bridge; Mikawa Oshima lies farther offshore. Together they offer two different glimpses of the same bay.",
    },
    explainer: {
      heading: { ja: "三河湾と、車窓からの見え方", en: "Mikawa Bay and how it appears from the train" },
      ja: [
        "三河湾は、渥美半島と知多半島に囲まれた比較的浅い内湾で、東京湾や大阪湾に比べて穏やかな海面が広がるのが特徴です。牡蠣・アサリ・海苔などの養殖が盛んで、いくつもの小島が散らばっています。三河大島はその中でも蒲郡沖に浮かぶ代表的な島のひとつで、蒲郡沖約3kmの位置にあります。",
        "新幹線からは、豊橋を出て蒲郡・三ケ根方向へ進むにつれてA席側に海面が広がる区間があります。海がずっと開けているのではなく、市街地と丘の合間にちらちらと現れる形なので、意識せずに乗っていると通り過ぎがちです。海の向こうの低い島影を意識して窓の外を眺めると、うっすらとしたシルエットが視野に入ってくることがあります。",
        "この一帯は東洋経済オンラインの車窓連載でも取り上げられており、車窓から見える三河湾の風景としては数少ないランドマークのひとつです。晴天で視程が長い日、朝夕の斜光で島の輪郭が濃く出るタイミングが狙い目です。",
        "写真を切り替えると、街並みの向こうに丸く盛り上がる竹島と、沖合に低く横たわる三河大島がそれぞれ現れます。竹島の森や神社を車窓から細かく見分けるのは難しくても、島影の違いを知っていると三河湾の眺めが少し立体的になります。",
      ],
      en: [
        "Mikawa Bay is a relatively shallow inlet enclosed by the Atsumi and Chita peninsulas, calmer than Tokyo Bay or Osaka Bay and dotted with small islands. It is well known for oyster, clam and nori seaweed cultivation. Mikawa Oshima is one of the most recognizable islands in the bay, lying about 3 km offshore from Gamagori.",
        "From the Shinkansen, the Seat A side opens toward the bay in short bursts after Toyohashi as the train moves toward the Gamagori and Sangane area. The sea does not stay in view continuously; it flickers between towns and hills, so it is easy to miss without knowing where to look. Look for a low island silhouette across the water.",
        "This stretch has been featured in Toyo Keizai's Shinkansen window column as one of the rare identifiable landmarks on the Mikawa Bay side. Best conditions: clear days with long visibility, or the angled light of early morning or late afternoon, when the island's outline becomes darker against the water.",
        "Switch between the photographs to compare Takeshima's rounded silhouette beyond the town with Mikawa Oshima's low, elongated outline offshore. The forest and shrine are hard to distinguish in detail from the train, but knowing the two shapes gives the view across the bay another layer.",
      ],
    },
    guideHighlight: {
      ja: "豊橋を出て蒲郡付近を進むあいだ、A席側の遠くに水平線が開ける瞬間があります。そのとき、水平線の上にごく低い島影を探してみてください。派手なランドマークではないぶん、見つけた瞬間のちょっとした達成感がある車窓です。",
      en: "After Toyohashi, as the train passes Gamagori, watch for moments when the far horizon opens on the Seat A side. In those seconds, look for a low island outline sitting just above the water. It is not a bold landmark, but exactly for that reason, spotting it feels like a small quiet win.",
    },
    minutesFromTokyo: 82.5, side: "A", category: "notable", confidence: "verified", durationSec: 5, spotting: "moderate", visibleWhenCloudy: true, scene: "bay",
    image: "images/20181213_mikawa_oshima_kawasan3.jpg",
    photoCredit: {
      ja: "@kawasan3",
      en: "@kawasan3",
      url: "https://x.com/kawasan3/status/1072976990150348800",
      note: { ja: "夕暮れにうかぶ三河大島", en: "Mikawa Oshima floating in the evening light." },
    },
    photos: [
      {
        src: "images/20261103_gamagori-takeshima_0_michikusa.jpg",
        alt: { ja: "新幹線の車窓から見た蒲郡の竹島", en: "Takeshima in Gamagori seen from the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-11-03",
        note: { ja: "街並みの向こうに浮かぶ蒲郡の竹島。三河大島とは別の島です。", en: "Takeshima beyond the town in Gamagori, a different island from Mikawa Oshima." },
      },
      {
        src: "images/20261103_mikawa-oshima_sunset_28750_michikusa.jpg",
        alt: { ja: "夕日に染まる三河湾と三河大島", en: "Mikawa Oshima and Mikawa Bay in the evening sun" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-11-03",
        note: { ja: "夕日に照らされ、三河湾に低く横たわる三河大島。", en: "Mikawa Oshima lies low across the bay in the evening sun." },
      },
      {
        src: "images/20260712_mikawa_oshima_michikusa.jpg",
        alt: { ja: "新幹線のA席側から遠くに見える三河大島", en: "Mikawa Oshima seen far away from Seat A" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "夕方の三河湾に低く浮かぶ島影", en: "A low island silhouette over Mikawa Bay in the evening." },
      },
      {
        src: "images/20260820_mikawa_oshima_1_michikusa.jpg",
        alt: { ja: "朝の三河湾に浮かぶ三河大島と、手前を走る貨物列車", en: "Mikawa Oshima in the morning bay, with a freight train passing in front" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-20",
        note: { ja: "2026-08-20 · 品川06:00発のぞみ99号で07:13撮影", en: "2026-08-20 · Nozomi 99 from Shinagawa, taken at 07:13." },
      },
      {
        src: "images/20260820_mikawa_oshima_2_michikusa.jpg",
        alt: { ja: "町並みの向こう、三河湾に低く横たわる三河大島", en: "Mikawa Oshima lying low across the bay, beyond the rooftops" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-20",
        note: { ja: "2026-08-20 · 2秒後、島が真横に来たところ", en: "2026-08-20 · Two seconds later, with the island abeam." },
      },
    ],
    references: [REFERENCES.toyokeizaiMikawa, REFERENCES.mikawaOshimaGamagori, REFERENCES.mikawaOshimaWiki, { label: { ja: "蒲郡市観光協会：竹島", en: "Gamagori tourism association: Takeshima (Japanese)" }, url: "https://www.gamagori.jp/spot/750" }, { label: { ja: "蒲郡市博物館：竹島の弁天様", en: "Gamagori City Museum: Takeshima's Benzaiten (Japanese)" }, url: "https://www.city.gamagori.lg.jp/site/museum/rekibun-takeshimabenten-gokaicho.html" }, { label: { ja: "蒲郡市博物館：八百富神社の森", en: "Gamagori City Museum: Yaotomi Shrine's forest (Japanese)" }, url: "https://www.city.gamagori.lg.jp/site/museum/meiboku-31.html" }],
    map: { lat: 34.78876767723613, lng: 137.23307674842255, ja: "三河大島", en: "Mikawa Oshima" },
    viewpoint: { lat: 34.824957815965384, lng: 137.24433532297894 },
  },
  {
    "id": "gamagori-greenhouses",
    "icon": "🌱",
    "ja": {
      "name": "豊橋〜蒲郡のビニールハウス",
      "area": "豊橋 → 三河安城（豊川市・蒲郡市）",
      "hook": "山すそに、ハウスの屋根の海。",
      "story": "豊橋を過ぎて名古屋方面へ向かうE席側、豊川市から蒲郡市にかけて、ハウスの屋根が何度も現れます。いちばんの目印は、蒲郡市神ノ郷町の山すそを埋めるハウス群と「蒲郡みかん」の大きな看板。温暖な冬と日照、そして豊川用水の水に支えられて、東三河ではハウス栽培が盛んになりました。"
    },
    "en": {
      "name": "Greenhouses from Toyohashi to Gamagori",
      "area": "Toyohashi → Mikawa-Anjo (Toyokawa, Gamagori)",
      "hook": "A sea of greenhouses below the hills.",
      "story": "After Toyohashi toward Nagoya, greenhouse roofs keep appearing on the Seat E side through Toyokawa and Gamagori. The biggest landmark is the cluster filling the foot of the hills in Kaminogo, Gamagori, beside a large sign for Gamagori mikan. Mild, sunny winters and water from the Toyokawa irrigation system made greenhouse farming thrive across East Mikawa."
    },
    "pageTitle": {
      "ja": "蒲郡みかんの看板とビニールハウス｜新幹線から見える豊橋〜蒲郡 | 新幹線の窓",
      "en": "Japan’s Greenhouses: Summer Mandarins, Flowers and Light"
    },
    "pageHeading": {
      "ja": "豊橋から蒲郡へ、ハウスの屋根の海",
      "en": "Behind Japan’s silver roofs."
    },
    "pageHeadingChunks": {
      "ja": [
        "豊橋から蒲郡へ、",
        "ハウスの屋根の海"
      ],
      "en": []
    },
    "metaDescription": {
      "ja": "新幹線のE席側、豊橋〜蒲郡に続くビニールハウスと蒲郡みかんの看板。豊川放水路付近から山すそへ変わる屋根の風景、ハウスみかんの歴史、豊川用水、トマト・大葉・花の産地を写真でたどります。",
      "en": "Japanese mandarins in summer. Flowers timed with light. Discover what grows beneath Japan’s greenhouse roofs, through photographs and stories from East Mikawa: fruit, shiso leaves, irrigation and the work behind the landscape."
    },
    "sectionHeading": {
      "ja": "屋根の海は、何の産地？",
      "en": "Winter fruit. A summer harvest."
    },
    "pageStory": {
      "ja": "豊橋を過ぎて名古屋方面へ進むと、半透明の屋根を連ねたハウスが何度も現れます。豊川放水路付近ではA席側の平野に長い屋根が並び、E席側の豊川市御津町では田畑の間にハウスが点在。さらに蒲郡市神ノ郷町へ進むと、E席側に山すそを埋めるような屋根の海が現れます。ひとつの名所というより、景色をつなげて眺めたい区間です。\n\n冬の果物と思っていたみかんが、春や夏にも出荷される。菊は夜の光を調整して、咲く時期を変える。豊橋・豊川・蒲郡・田原を含む東三河では、ハウスの下に食べ物や花を育てる工夫が広がっています。中央の赤い「蒲郡みかん」の看板も、その入口です。\n\n背景には、気候と水があります。東三河の冬は温暖で日照に恵まれ、豊橋や田原では温室栽培のトマトが一年を通じて出荷されています。もうひとつの支えが豊川用水。宇連ダムや大島ダム、万場調整池などを結ぶ水の道が、地域に農業用水を届けています。水不足に悩んできた蒲郡でも、1968年の用水完成後にハウス栽培が広がりました。\n\nただし、新幹線が通るのはこの産地の北の端。温室が特に集まる豊橋南部や渥美半島は車窓には入りません。見えている屋根を手がかりに、その向こうにある食べ物や花の産地へ、少し想像を広げてみてください。",
      "en": "Mikan—the small mandarins familiar on a Japanese winter table—also arrive in spring and summer. In Gamagori, greenhouse-grown fruit is shipped from mid-April to mid-September. The red sign among these roofs says “Gamagori mikan”: a place-name you might meet again at a fruit counter.\n\nElsewhere in this region, growers use light to change when chrysanthemums bloom. Aromatic shiso leaves and edible flowers bring the story to a plate. These pale roofs are an invitation to discover some of the work behind everyday food and flowers in Japan."
    },
    "explainer": {
      "heading": {
        "ja": "平野の屋根から、山すその屋根の海へ",
        "en": "An open plain, then roofs below the hills."
      },
      "ja": [
        "主写真は蒲郡市神ノ郷町付近。山のふもとの平地を、三角屋根やかまぼこ形の屋根を持つハウスが埋めています。奥へ幾重にも重なり、まるで屋根の海のよう。右手前にも、線路のすぐ脇に丸い屋根のハウスが並びます。",
        "中央の赤と白の看板は「蒲郡みかん」。手前には、足元に白いシートを敷いた果樹の列も見えます。ただし看板は地域の銘柄を知らせるもので、周囲がすべてみかんのハウスという意味ではありません。",
        "写真を切り替えると、豊川市御津町の、田畑に平行に並ぶ長いハウスへ。覆いは光を受けて銀白色に見えます。山すその密集した屋根と、平野の長い列。同じハウスでも、土地との並び方が違います。"
      ],
      "en": [
        "The main photograph shows Kaminogo, Gamagori, beside Mikawa Bay. Greenhouses overlap below the hills; in the other photographs around Toyokawa, their long roofs stand among open fields. All were taken from a passing Shinkansen.",
        "Plastic-covered greenhouses are often called “vinyl houses” in Japan, though several kinds of plastic are used. You cannot identify each crop from its roof. The food and flower stories below describe the wider region."
      ]
    },
    "guideHighlight": {
      "ja": "名古屋方面へ向かうなら、豊橋を過ぎたらE席側へ。蒲郡の赤い看板と山すその屋根の海を探してください。豊川放水路付近の副画像はA席側の別のハウスです。地図・通過時刻と数秒〜10秒の目安は蒲郡の看板付近のもの。区間全体のハウスが連続して見える秒数ではありません。東京方面は通過順が逆になります。",
      "en": "Towards Nagoya, watch the Seat E side after Toyohashi for the Gamagori mandarin sign and roofs below the hills. The photograph near the Toyokawa Floodway shows a separate view on the Seat A side. The map and viewing time mark the Gamagori sign cluster, not the whole stretch. Towards Tokyo, the sequence is reversed."
    },
    "minutesFromTokyo": 83,
    "side": "E",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 10,
    "visibleWhenCloudy": true,
    "scene": "hills",
    "image": "images/20260924_gamagori-greenhouses_19169_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-09-24",
      "note": {
        "ja": "蒲郡市神ノ郷町付近、山すそを埋めるハウスと「蒲郡みかん」の看板。",
        "en": "Around Kaminogo, Gamagori: greenhouses filling the foothills, with the Gamagori mikan sign."
      }
    },
    "photos": [
      {
        "src": "images/20260816_east_mikawa_greenhouses_michikusa.jpg",
        "alt": {
          "ja": "豊川市御津町付近の田畑に並ぶビニールハウス",
          "en": "Greenhouses among fields around Mito, Toyokawa"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-16",
        "note": {
          "ja": "豊橋を過ぎてすぐ、豊川市御津町付近のE席側",
          "en": "Seat E side just after Toyohashi, around Mito in Toyokawa"
        }
      },
      {
        "src": "images/20260820_toyokawa-greenhouses_41222_michikusa.jpg",
        "alt": {
          "ja": "豊川放水路付近の、丸いハウスと骨組みの見える三角屋根が並ぶ車窓",
          "en": "Rounded greenhouse roofs close to the train, with pointed roofs and green fields beyond"
        },
        "note": {
          "ja": "豊川放水路付近、A席側。丸い屋根と奥に連なる三角屋根。",
          "en": "Near the Toyokawa Floodway, Seat A side: curved roofs in front and pointed roofs behind."
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-20",
        "width": 1920,
        "height": 1080
      }
    ],
    "relatedSpotIds": [
      "mikawa-oshima",
      "shizuoka-tea-fields"
    ],
    "references": [
      {
        "label": {
          "ja": "蒲郡市博物館：蒲郡の歴史と文化財 蒲郡みかん",
          "en": "Gamagori City Museum: the history of Gamagori mikan (Japanese)"
        },
        "url": "https://www.city.gamagori.lg.jp/site/museum/rekibun-gamagori-mikan.html"
      },
      {
        "label": {
          "ja": "蒲郡市：蒲郡市の農業について",
          "en": "Gamagori City: farming in Gamagori (Japanese)"
        },
        "url": "https://www.city.gamagori.lg.jp/site/nougyou/index-nogyo.html"
      },
      {
        "label": {
          "ja": "水資源機構：豊川用水地区のトマト",
          "en": "Japan Water Agency: tomatoes of the Toyokawa irrigation area (Japanese)"
        },
        "url": "https://www.water.go.jp/honsya/honsya/torikumi/tourism/mizucard/area/kiso_toyo/toyokawa_tomato.html"
      },
      {
        "label": {
          "ja": "JAみっかび：ミカンと健康",
          "en": "JA Mikkabi: mikan and health (Japanese)"
        },
        "url": "https://mikkabi.ja-shizuoka.or.jp/mikan/health/"
      },
      {
        "label": {
          "ja": "豊橋市：豊橋市の農業の概要",
          "en": "Toyohashi City: an overview of farming in Toyohashi (Japanese)"
        },
        "url": "https://www.city.toyohashi.lg.jp/50010.htm"
      },
      {
        "label": {
          "ja": "田原市：農業産出額 全国第1位",
          "en": "Tahara City: first in Japan for agricultural output (Japanese)"
        },
        "url": "https://www.city.tahara.aichi.jp/kankou/nogyou/1005074/1001901.html"
      },
      {
        "label": {
          "ja": "農林水産省：施設園芸をめぐる情勢（令和8年5月）",
          "en": "MAFF: the state of greenhouse horticulture, May 2026 (Japanese PDF)"
        },
        "url": "https://www.maff.go.jp/j/seisan/ryutu/engei/sisetsu/attach/pdf/index-100.pdf"
      },
      {
        "url": "https://www.pref.aichi.jp/soshiki/engei/aichisan-hana.html",
        "label": {
          "ja": "愛知県：あいちの農産物（花）",
          "en": "Aichi Prefecture: flower growing and lighting (Japanese)"
        }
      },
      {
        "url": "https://www.ja-toyohashi.com/agriculture_brand.php",
        "label": {
          "ja": "JA豊橋：豊橋の野菜・くだもの・花",
          "en": "JA Toyohashi: local produce (Japanese)"
        }
      },
      {
        "url": "https://www.maff.go.jp/j/tokei/kouhyou/engei/gaiyou/",
        "label": {
          "ja": "農林水産省：園芸施設調査の概要",
          "en": "MAFF: greenhouse covering definitions (Japanese)"
        }
      }
    ],
    "map": {
      "lat": 34.84178,
      "lng": 137.21356,
      "ja": "蒲郡市神ノ郷町付近のハウス群",
      "en": "Greenhouses around Kaminogo, Gamagori"
    },
    "viewpoint": {
      "lat": 34.83751781,
      "lng": 137.21910828
    },
    "pageHook": {
      "ja": "冬のみかんが、夏の果物にも。",
      "en": "Mandarins in summer. Flowers with a different calendar."
    },
    "pageEyebrow": {
      "en": "EVERYDAY JAPAN / EAST MIKAWA"
    },
    "pageFactsAfterArticle": {
      "en": true
    },
    "explainerFigure": {
      "src": "images/20260820_toyokawa-greenhouses_41222_michikusa.jpg",
      "alt": {
        "ja": "豊川放水路付近の、丸いハウスと骨組みの見える三角屋根が並ぶ車窓",
        "en": "Rounded greenhouse roofs close to the train, with pointed roofs and green fields beyond"
      },
      "note": {
        "ja": "豊川放水路付近、A席側。丸い屋根と奥に連なる三角屋根。",
        "en": "Near the Toyokawa Floodway, Seat A side: curved roofs in front and pointed roofs behind."
      },
      "credit": {
        "ja": "michikusa",
        "en": "michikusa"
      },
      "date": "2026-08-20",
      "width": 1920,
      "height": 1080,
      "caption": {
        "ja": "豊川放水路付近、A席側。丸い屋根と奥に連なる三角屋根。",
        "en": "Near the Toyokawa Floodway, Seat A side: curved roofs in front and pointed roofs behind."
      },
      "afterParagraph": {
        "ja": 2,
        "en": 0
      }
    },
    "pageChapters": [
      {
        "id": "toyokawa-roofs",
        "heading": {
          "ja": "豊川放水路付近｜近くで見る、屋根の骨組み",
          "en": "A closer look near the Toyokawa Floodway"
        },
        "paragraphs": {
          "ja": [
            "豊橋の先、豊川放水路付近をA席側から見た写真では、丸い屋根のハウスが手前を大きく横切り、その後ろに三角屋根の建物が連なっています。透けて見える骨組みの繰り返し、すぐ隣に広がる緑の田畑。遠くから銀色の帯に見えたものが、近づくと一棟ずつの形になります。",
            "日差しや角度で、覆いは白くも銀色にも、少し透けても見えます。丸い屋根と三角の屋根、覆われた場所と露地の畑。その違いを追うだけでも、通り過ぎる景色が面白くなります。外からは、中の作物や覆いの素材までは特定できません。"
          ],
          "en": [
            "On the Seat A side near the Toyokawa Floodway, rounded houses pass close to the train, with rows of pointed roofs behind them. You can see the repeated frames through the coverings. From far away, the roofs looked like a silver strip; up close, each house has a shape of its own.",
            "Look at the coverings in the light: white, silver or partly transparent. Then notice the open green fields beside them. Curved roofs, pointed frames and uncovered fields make this plain look quite different from the crowded foothills of Gamagori."
          ]
        },
        "photos": []
      },
      {
        "id": "gamagori-mikan",
        "heading": {
          "ja": "蒲郡みかんの看板｜冬だけではない、みかんの産地",
          "en": "The mandarin sign—and fruit beyond winter"
        },
        "paragraphs": {
          "ja": [
            "蒲郡市は東・北・西の三方を山に囲まれ、南に三河湾がひらく温暖な土地です。看板の「蒲郡みかん」は、ここで育つみかんの銘柄。市博物館によれば、1679年の五井村の記録に数本のみかんが記され、明治中期には「神ノ郷みかん」「西郡みかん」として知られていました。神ノ郷は、主写真を撮った町の名前でもあります。",
            "1973年に隣の御津町で温室みかんが導入されると、蒲郡でも昭和50年代に栽培農家が増えました。2018年時点の市のハウスみかん栽培面積は約30ヘクタール。果実は4月中旬から9月中旬に全国へ出荷されます。冬に親しんだみかんが、ハウスでは春や夏の果物にもなるのです。",
            "「蒲郡みかん」は2008年、愛知県の農産物で初めて地域団体商標に登録されました。車窓の看板を覚えておくと、旅先の店で同じ名前を見かけたとき、屋根の海と食卓がつながるかもしれません。"
          ],
          "en": [
            "Gamagori’s orchards occupy a mild coastal landscape, sheltered by hills on three sides, with Mikawa Bay to the south. The red sign names the area’s mandarins. It identifies a regional brand, rather than the crop inside every surrounding greenhouse.",
            "The place-name on the photograph has its own connection. Local fruit was known as “Kaminogo mikan” by the late 19th century; Kaminogo is the neighbourhood where the main photograph was taken. Greenhouse mandarin growing was introduced in nearby Mito in 1973 and expanded in Gamagori in the following years. The city recorded about 30 hectares of greenhouse mandarins in 2018, and the “Gamagori Mikan” name became a regional collective trademark in 2008.",
            "If you see Gamagori mikan in a shop later, the name can bring this landscape of roofs back to mind."
          ]
        },
        "photos": []
      },
      {
        "id": "under-the-roofs",
        "heading": {
          "ja": "屋根の下は、果物だけではない",
          "en": "Leaves for your meal, flowers for a vase"
        },
        "paragraphs": {
          "ja": [
            "蒲郡の主な作物には、みかんに加え、「サンベリー」の名で出荷されるいちご、そして大葉や食用菊、エディブルフラワーなど、料理に添える「つまもの」もあります。豊橋の産物にも、大葉や菊。豊橋・田原のトマトと合わせて眺めると、ハウスの風景の向こうには、果物売場だけでなく料理の彩りや花の産地も広がっています。",
            "これらは地域の栽培の例です。車窓から、一棟ずつ「これはみかん」「これはトマト」と見分けることはできません。名前を当てるより、ここで育つものと自分の食卓とのつながりを想像してみてください。"
          ],
          "en": [
            "Gamagori also grows strawberries sold as “Sunberry,” and leaves and edible flowers used to garnish food. Shiso, also called oba, is an aromatic green leaf used in Japanese cooking. It is among Toyohashi’s crops, alongside chrysanthemums. The wider region’s greenhouse story reaches from the fruit counter to herbs on a plate and flowers in a vase.",
            "A leaf or flower you notice at a meal may have its own connection to this farming landscape. The region’s crops give the roofs a meaning that the photograph alone cannot show."
          ]
        },
        "photos": []
      },
      {
        "id": "flowers-and-light",
        "heading": {
          "ja": "光で、花の咲く日を変える",
          "en": "A lamp can change when a flower blooms"
        },
        "paragraphs": {
          "ja": [
            "菊は夜の長さに反応して花をつけます。愛知の菊栽培では、夜に照明をつけて開花を遅らせる「電照」と、光を遮る方法を組み合わせ、出荷に合わせて咲く時期を調整しています。",
            "ハウスは寒さをしのぐ屋根であるだけでなく、花が季節を感じる環境を整える場所でもあります。普段見ている花の咲く時期にも、そんな工夫が隠れています。これは愛知の菊栽培の話。写真の棟の作物や、この区間で夜に見える景色を示すものではありません。"
          ],
          "en": [
            "Chrysanthemums respond to the length of the night. In Aichi, growers use light at night to delay flowering, and combine lighting with blackout techniques to adjust the flowering schedule.",
            "A greenhouse can therefore do more than keep plants warm: it can help manage the signals that tell a flower when to bloom. This is a flower-growing practice in Aichi; the crops inside the photographed houses are unknown."
          ]
        },
        "photos": []
      },
      {
        "id": "one-more-sign",
        "heading": {
          "ja": "車窓のおまけ｜「がんばろう日本農業」",
          "en": "One more window find: “Let’s support Japanese farming”"
        },
        "paragraphs": {
          "ja": [
            "同じ日の車窓で、こんな看板も見つかりました。田畑の向こうに、赤・緑・青の帯と「がんばろう 日本農業」の文字。産地の話を知ったあとに見ると、沿線には農業を応援する言葉もあるのだと気づきます。",
            "写真は、豊川放水路付近のハウスから約6分後。さらに三河安城方面へ進んだ、別の場所で見つけたものです。"
          ],
          "en": [
            "Farther along the same journey, this sign appeared beyond the fields. Its message, “Ganbarō Nihon nōgyō,” can be read as “Let’s support Japanese farming.” After seeing the greenhouse landscape, it is a small reminder that the view also includes people’s words about the work behind it.",
            "The photograph was taken about six minutes after the houses near the Toyokawa Floodway, farther towards Mikawa-Anjo—a separate place along the same journey."
          ]
        },
        "photos": [
          {
            "src": "images/20260820_farming-sign_18635_michikusa.jpg",
            "alt": {
              "ja": "田畑の向こうに立つ「がんばろう 日本農業」の看板",
              "en": "A red, green and blue sign beyond fields reading Ganbarō Nihon nōgyō"
            },
            "note": {
              "ja": "同じ日の別の車窓。「がんばろう 日本農業」の文字。",
              "en": "A separate view on the same journey: “Let’s support Japanese farming.”"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-08-20",
            "width": 1920,
            "height": 1080
          }
        ]
      },
      {
        "id": "more-about-region",
        "heading": {
          "ja": "車窓の向こうに広がる、農業のまち",
          "en": "Sunshine helps. Water matters too."
        },
        "paragraphs": {
          "ja": [
            "豊橋市は市町村別の農業産出額で1967年から2004年まで全国1位を続け、田原市は2024年に全国1位。愛知県の園芸施設の設置面積も、熊本県・茨城県に次ぐ全国3位です。これらは車窓のハウスだけの数字ではなく、より広い産地の規模を伝えるものです。",
            "浜名湖の北岸にある浜松市三ヶ日町も、みかんの有名産地です。2015年には、生鮮食品として日本で初めて機能性表示食品の届出が受理されました。ただし、新幹線が通るのは浜名湖の南岸。三ヶ日のみかん畑は、この車窓からは見えません。"
          ],
          "en": [
            "East Mikawa includes Toyohashi, Toyokawa, Gamagori and Tahara. Mild, sunny winters help crops such as tomatoes, which growers in Toyohashi and Tahara ship throughout the year. Greenhouses also make it easier to manage growing conditions. One less visible part of the landscape is the Toyokawa irrigation system: dams, reservoirs and channels supply farms across the region. In Gamagori, which had struggled with shortages, greenhouse growing expanded after the system was completed in 1968.",
            "Toyohashi ranked first among Japanese municipalities for agricultural output from 1967 to 2004; Tahara ranked first in 2024. Aichi ranked third among prefectures for horticultural facility area in the Ministry of Agriculture’s May 2026 report. These figures describe the wider farming region, rather than the farms visible from your seat.",
            "The railway follows the northern edge of the farming region; the larger greenhouse areas in southern Toyohashi and the Atsumi Peninsula lie beyond the train window. Another well-known mandarin area is Mikkabi, on the northern shore of Lake Hamana. Its mandarins became the first fresh food accepted under Japan’s Foods with Function Claims notification system in 2015. The Shinkansen runs along the southern shore, so those orchards are outside this train view."
          ]
        },
        "photos": []
      }
    ],
    "pageChapterOrder": {
      "en": [
        "gamagori-mikan",
        "flowers-and-light",
        "under-the-roofs",
        "toyokawa-roofs",
        "more-about-region",
        "one-more-sign"
      ]
    },
    "pageFacts": {
      "visibilityNote": {
        "ja": "蒲郡の看板付近の暫定目安。区間全体の可視時間ではなく、列車や速度・遮蔽物で変わります。",
        "en": "Estimate for the Gamagori sign cluster, not the whole stretch. Trains, speed and obstructions change the view."
      }
    },
    "routeNote": {
      "ja": "写真は、愛知県東部の東三河で見つけたハウスの風景です。",
      "en": "The photographs introduce East Mikawa, in eastern Aichi Prefecture, central Japan."
    }
  },
  {
    id: "nichiban-anjo",
    icon: "🟦",
    ja: { name: "セロテープの壁看板", area: "三河安城付近", hook: "工場の壁が、まるごとセロテープ。", story: "東京から名古屋方面へ向かう列車では、三河安城を出てすぐのE席側で、工場の壁いっぱいに描かれた巨大な「セロテープ®」の広告看板が視界を覆います。名古屋から東京方面ならば三河安城に着く少し手前。赤・青・黒に彩られたテープ本体とロゴが原寸大どころではないスケールで貼りついているので、思わず「え、いま何？」と反応してしまう車窓です。ここはニチバン株式会社の安城工場で、1967年に開設された、セロテープの製造拠点です。セロテープ自体は1948年発売で、日本の家庭に広く親しまれています。時々「無くしてわかる有難さ。親と健康とセロテープ」など、印象的なコピーが差し替えられます。ただの企業広告以上に、東海道新幹線らしい沿線の“発見”として愛されている看板です。" },
    en: { name: "CELLOTAPE Wall Sign", area: "Around Mikawa-Anjo", hook: "A whole factory wall as a tape ad.", story: "On trains from Tokyo toward Nagoya, a factory wall painted end-to-end with the huge red-and-blue 'CELLOTAPE®' brand mark appears on the Seat E side just after leaving or passing Mikawa-Anjo. Toward Tokyo, look just before arriving at or passing Mikawa-Anjo. The scale is so exaggerated — a roll of sticky tape rendered many meters wide — that first-time riders often do a double take. This is Nichiban Corporation's Anjo Factory, which opened in 1967 and makes CELLOTAPE, the household clear tape launched in 1948. The wall copy is updated from time to time; one memorable Japanese line paired with the brand reads, 'You only appreciate their value once they're gone: parents, health, and CELLOTAPE.' It has grown into one of those loved trackside 'discoveries' that regulars watch for every trip." },
    pageTitle: {
      ja: "新幹線から見えるセロテープの壁看板｜ニチバン安城工場 | 新幹線の窓",
      en: "The Giant CELLOTAPE Wall Sign from the Shinkansen | Nichiban Anjo Factory",
    },
    pageHeading: {
      ja: "工場の壁いっぱいに広がる、セロテープの壁看板",
      en: "A factory wall painted with a giant CELLOTAPE ad",
    },
    pageHeadingChunks: {
      ja: ["工場の壁いっぱいに", "広がる、", "セロテープの", "壁看板"],
      en: ["A factory wall painted with", "a giant CELLOTAPE ad"],
    },
    metaDescription: {
      ja: "三河安城付近、新幹線のE席側で工場の壁全体に描かれた巨大なセロテープ広告は、ニチバン安城工場の壁看板。ニチバンとセロテープの歴史、印象的なコピーの背景、通過タイミングを紹介します。",
      en: "Around Mikawa-Anjo, a factory wall painted with a giant CELLOTAPE ad appears on the Seat E side of the Shinkansen. Learn the history of Nichiban and CELLOTAPE, and how to spot this beloved trackside sign.",
    },
    sectionHeading: {
      ja: "壁看板のあの工場、何を作っているの？",
      en: "What is that factory actually making?",
    },
    pageStory: {
      ja: "壁看板の主は、ニチバン株式会社の安城工場です。ニチバンは1918年（大正7年）に歌橋製薬所として創業した粘着テープ・救急絆創膏の老舗メーカーで、家庭で使うセロテープや「ケアリーヴ」「バトルウィン」など、日常に溶け込んだブランドを数多く展開しています。安城工場はその中でも中核工場のひとつで、1967年に開設されました。セロテープ自体は1948年に発売された商品です。工場そのものは沿線に建つ普通の産業施設ですが、新幹線から見える壁面をまるごと広告として使ってきたことで、東海道新幹線の車窓に不動の存在感を持つ看板として親しまれています。",
      en: "The wall belongs to the Anjo Factory of Nichiban Corporation. Founded in 1918 as Utahashi Seiyakusho, Nichiban is a long-established manufacturer of adhesive tapes and first-aid dressings, whose everyday brands — CELLOTAPE, the Care Leaves bandage line, the BATTLE WIN athletic tape range and more — are familiar in almost every Japanese household. Anjo is one of Nichiban's flagship factories and opened in 1967. CELLOTAPE itself was launched in 1948. The building itself is an ordinary industrial facility, but by using its Shinkansen-facing wall as a giant advertisement, Nichiban has turned it into one of the Tokaido Shinkansen's most recognizable trackside signs.",
    },
    explainer: {
      heading: { ja: "「セロテープ」と、あの一行コピーの話", en: "About CELLOTAPE — and that one-line copy" },
      ja: [
        "「セロテープ®」は、透明で切りやすいセロハン基材の粘着テープに対するニチバンの登録商標です。もともとは第二次世界大戦後、GHQ調達品として同種のテープが求められた際に、日本国内での供給拠点として同社が量産を始めました。文房具用の透明テープは他社製品も多く流通していますが、日本語で「セロテープ」と呼ばれることが多いのは、ニチバンのこの商標が生活語として定着しているためです。",
        "壁看板には、時代によって様々なコピーが掲げられてきました。「無くしてわかる有難さ。親と健康とセロテープ。」は、その中でも特に人気の高い一節で、家庭にあって当たり前だからこそ、その大切さを再確認させるフレーズとして車窓越しの記憶にも残ります。壁ごと差し替え可能な広告面としても、比較的頻繁にリニューアルされる看板です。",
        "沿線広告の中には、単なる企業ロゴでもなく、押しつけがましいセールストークでもない、旅の途中に見ると少し心が動く広告があります。727看板、しっぺい看板、そしてこのセロテープ看板は、その代表格。「今日はどんなコピーが出ているか」を旅の楽しみに数える人も少なくありません。",
      ],
      en: [
        "'CELLOTAPE®' is Nichiban's registered trademark for clear cellophane-based adhesive tape. After World War II, when GHQ procurement created demand for this kind of tape, Nichiban became the leading domestic supplier and volume production spread from there. In Japan, clear stationery tape is very often called serotēpu, echoing Nichiban's brand — a fixed everyday word rather than the name of one product.",
        "The wall has carried many different pieces of ad copy over the years. One of the best loved is: 'You only appreciate their value once they're gone: parents, health, and CELLOTAPE.' It flips a household staple into a small reminder of what you take for granted — an unusual tone for a trackside sign, and something riders often remember. The wall is repainted from time to time, so the exact message you see may not match the one your friend recalls.",
        "Trackside advertising in Japan sometimes reaches beyond a company logo or a straight sales pitch to say something that lightly moves a passing rider. The 727 signs, the Shippei cheer-up signs and this CELLOTAPE wall are the classic trio. Regulars quietly enjoy watching for 'today's line.'",
      ],
    },
    guideHighlight: {
      ja: "新大阪方面では三河安城を出て、または通過してすぐ、E席側の工場地帯を見てください。工場の壁面いっぱいに、太くはっきりした赤・青・白の帯が描かれた建物が見えたらそれがニチバン安城工場のセロテープ壁看板です。東京方面では、三河安城に着く、または通過する直前がタイミングです。夜は看板そのものが照明で照らされ、暗い工場地帯のなかに赤と青の帯だけが浮かび上がるので、昼より見つけやすいくらいです。",
      en: "Toward Shin-Osaka, watch the industrial area on the Seat E side just after leaving or passing Mikawa-Anjo. Look for a factory whose entire wall is dressed in bold red, blue and white stripes — that is Nichiban's Anjo Factory and its CELLOTAPE wall sign. Toward Tokyo, look just before arriving at or passing Mikawa-Anjo. At night the sign itself is lit, so the red and blue bands float out of the dark industrial belt — arguably easier to spot than in daylight.",
    },
    minutesFromTokyo: 88, side: "E", category: "curious", confidence: "source-backed", durationSec: 3, spotting: "moderate", visibleWhenCloudy: true, scene: "solar",
    image: "images/20250221_nichiban_anjo_letus10.jpg",
    photoCredit: {
      ja: "新幹線の車窓から",
      en: "Shinkansen window blog",
      url: "https://cotetu.seesaa.net/article/510591087.html",
      note: { ja: "ニチバン安城工場のセロテープの壁看板", en: "CELLOTAPE wall sign at Nichiban Anjo Factory" },
    },
    photos: [
      {
        src: "images/20260629_nichiban_anjo_night_michikusa.jpg",
        timeOfDay: "night",
        alt: { ja: "夜の新幹線から見えるセロテープの壁看板", en: "CELLOTAPE Wall Sign at night from the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-06-29",
        note: { ja: "夜に浮かぶセロテープ広告", en: "The CELLOTAPE ad glowing at night" },
      },
      {
        src: "images/20260704_nichiban_anjo_michikusa.jpg",
        alt: { ja: "新幹線のE席側から見えるニチバン安城工場", en: "Nichiban Anjo Factory from Seat E" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-04",
        note: { ja: "セロテープの色帯が工場壁面の目印", en: "The CELLOTAPE color bands mark the factory wall." },
      },
    ],
    media: {
      heading: { ja: "動画で見るセロテープの壁看板", en: "The CELLOTAPE wall sign in motion" },
      description: {
        ja: "看板が視界に入ってから流れ去るまでは数秒です。実際にどのくらいの速さで通り過ぎるのかを動画で確かめられます。",
        en: "The sign is in view for only a few seconds. This video shows just how fast it slides past.",
      },
      videos: [
        {
          kind: "youtube",
          id: "9p_XwjtzHBI",
          title: { ja: "セロテープの壁看板の車窓動画", en: "Window video of the CELLOTAPE wall sign" },
          url: "https://www.youtube.com/watch?v=9p_XwjtzHBI",
          comment: { ja: "E席側、壁看板が現れて通り過ぎるまでをそのまま収めています。", en: "From Seat E: the sign appearing and sliding past, uncut." },
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "This video uses the official YouTube embed." },
    },
    references: [REFERENCES.nichibanCompany, REFERENCES.cellotapeStory, REFERENCES.nichibanPrtimes, REFERENCES.nichibanBlog],
    map: { lat: 34.972656, lng: 137.058777, ja: "ニチバン 安城工場 セロテープ 壁看板", en: "Nichiban Anjo Factory CELLOTAPE wall sign" },
    viewpoint: { lat: 34.971971, lng: 137.057485 },
  },
  {
    "id": "nagoya-station-skyline",
    "icon": "🏙️",
    "ja": {
      "name": "名古屋駅前",
      "area": "名古屋到着直前",
      "hook": "あのビル群は何？名古屋駅前。",
      "story": "東京から新大阪方面へ向かう列車では、名古屋到着直前にE席側の景色が一気に高層ビル街へ変わります。ねじれた網目模様はモード学園スパイラルタワーズ、駅の真上に並ぶ2本の白い塔はJRセントラルタワーズ、その隣のガラスの巨大な塔はJRゲートタワー。濃い色をした四角い塔はミッドランドスクエア、白い塔は大名古屋ビルヂング……と、名古屋駅前は明確に名前の付いた高層ビルが5〜6本、密集して立つ日本屈指の駅前スカイラインです。建物の名前が分かるだけで、短い駅前風景が名古屋到着の小さな建築案内になります。"
    },
    "en": {
      "name": "Nagoya Station Skyline",
      "area": "Just before Nagoya",
      "hook": "Which towers are those?",
      "story": "Approaching Nagoya from Tokyo, the view on the Seat E side suddenly opens onto a wall of high-rises. The twisted lattice tower is Mode Gakuen Spiral Towers. The pair of white towers directly above the station are JR Central Towers, and the huge glass tower right beside them is JR Gate Tower. The dark rectangular tower is Midland Square, while the light-colored slab is Dai Nagoya Building — five or six clearly named high-rises grouped around one station, one of Japan's densest station-front skylines. Knowing the names turns the brief cityscape into a small architecture tour announcing your arrival."
    },
    "pageTitle": {
      "ja": "新幹線から見える名古屋駅前のスカイライン｜あの高層ビルの名前 | 新幹線の窓",
      "en": "The Nagoya Station Skyline from the Shinkansen | What Those Towers Are | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "名古屋到着直前——駅前の高層ビル群、その正体",
      "en": "Just before Nagoya — what those towers actually are"
    },
    "pageHeadingChunks": {
      "ja": [
        "名古屋到着直前——",
        "駅前の高層ビル群、その正体"
      ],
      "en": [
        "Just before Nagoya —",
        "what those towers actually are"
      ]
    },
    "metaDescription": {
      "ja": "名古屋到着直前、新幹線のE席側に立ち並ぶ高層ビル群を、モード学園スパイラルタワーズ、JRセントラルタワーズ、JRゲートタワー、ミッドランドスクエアなどの名前と一緒に紹介します。",
      "en": "Just before Nagoya, the Seat E window fills with a wall of high-rises. Here is how to tell Mode Gakuen Spiral Towers, JR Central Towers, JR Gate Tower and Midland Square apart in the Nagoya Station skyline."
    },
    "sectionHeading": {
      "ja": "あの高層ビル、どれがどれ？",
      "en": "Which tower is which?"
    },
    "pageStory": {
      "ja": "名古屋駅前（名駅・めいえき）エリアは、平成〜令和にかけて名古屋の顔として大きく変化してきた再開発エリアです。1999年、駅の真上にJRセントラルタワーズがオフィス・ホテル・百貨店を統合した超高層複合施設として完成し、名古屋のスカイラインを大きく塗り替えました。その後、2007年ミッドランドスクエア（トヨタ自動車の名古屋オフィスなどが入る複合ビル）、2008年モード学園スパイラルタワーズ、2017年JRゲートタワーと、10〜20年のスパンで駅を取り囲む形で超高層ビルが積み上がっていき、駅前は日本国内でも屈指の高層ビル集積地になりました。",
      "en": "The area right in front of Nagoya Station — known locally as Meieki — is one of Japan's most dramatically redeveloped station districts of the Heisei and Reiwa eras. In 1999, JR Central Towers rose directly above the station as a combined office, hotel and department-store complex, redrawing Nagoya's skyline. That was followed by Midland Square (home to Toyota's Nagoya office and other tenants) in 2007, Mode Gakuen Spiral Towers in 2008 and JR Gate Tower in 2017 — a two-decade run of skyscraper construction that has turned Meieki into one of Japan's densest concentrations of high-rise buildings."
    },
    "explainer": {
      "heading": {
        "ja": "主な高層ビル、それぞれの特徴",
        "en": "The main towers, one by one"
      },
      "ja": [
        "JRセントラルタワーズ（1999年）は、駅の真上に立つ双塔で、オフィス側245m、ホテル側226m。当時「駅ビル」の常識を大きく塗り替えた建築として国際的にも注目されました。名古屋駅の顔として長く親しまれる存在です。",
        "JRゲートタワー（2017年）は、セントラルタワーズに隣接し、名古屋駅に直結する約220mの複合ビル。低層部にはJR名古屋高島屋のゲートタワーモール、上層はオフィスとホテルが入っています。",
        "モード学園スパイラルタワーズ（2008年）は、名駅エリアで最も目立つ独特のシルエットを持つ170mの校舎ビル。3本の光沢帯（ホワイトカーテンウォール、ダークメタリック、シルバー系ガラス）が上方向に螺旋を描く外観で、専門学校3校（HAL名古屋・名古屋モード学園・名古屋医専）が入居しています。日本建築学会賞など多数の受賞歴があるモダン建築です。",
        "ミッドランドスクエア（2007年）は、トヨタ自動車の名古屋オフィスなどが入る247mの複合ビル。低層階のブランドショップ、上層のオフィス、最上階には屋外展望施設「スカイプロムナード」があります。夜景スポットとしても知られる存在です。",
        "そのほか、駅の周辺には大名古屋ビルヂング（2015年竣工、2016年全館開業、約175m）、名古屋ルーセントタワー（2007年、180m）などが並び、車窓では複数の高層ビルが折り重なるように見えます。"
      ],
      "en": [
        "JR Central Towers (1999) — the twin towers rising directly above the station, 245 m on the office side and 226 m on the hotel side. When it opened, this complex redefined what a Japanese station building could be and drew international attention.",
        "JR Gate Tower (2017) — a roughly 220 m mixed-use tower beside JR Central Towers, directly connected to Nagoya Station. Its lower floors house the JR Nagoya Takashimaya Gate Tower Mall, while its upper floors contain offices and a hotel.",
        "Mode Gakuen Spiral Towers (2008) — the 170 m academic building with the most distinctive silhouette in Meieki. Three vertical strips (white curtain wall, dark metallic panel and silver glass) spiral upward around the tower. It houses three vocational schools (HAL Nagoya, Nagoya Mode Gakuen and Nagoya Isen) and has won multiple architecture awards.",
        "Midland Square (2007) — a 247 m mixed-use complex housing Toyota's Nagoya office and other tenants. Boutique shops fill the lower floors, offices the middle, and an open-air observatory 'Sky Promenade' crowns the top; it is also a well-known night-view spot.",
        "Nearby stand additional towers such as Dai Nagoya Building (completed in 2015 and fully opened in 2016, about 175 m) and Nagoya Lucent Tower (2007, 180 m), so from the train the skyline appears as multiple high-rises overlapping."
      ]
    },
    "guideHighlight": {
      "ja": "名古屋到着の数分前から、E席側に高層ビル群が見え始めます。まずは「ねじれたスパイラル型」（モード学園）を目印に、そこから駅の方向へ視線を寄せると2本並ぶ白い塔（JRセントラルタワーズ）と、その隣のガラスの塔（JRゲートタワー）が見つかります。もっと視線を上へ振ると濃い色のミッドランドスクエア。夜はライトアップや窓明かりで層状のスカイラインが強調され、昼とは違う印象を楽しめます。",
      "en": "A few minutes before arriving at Nagoya, the Seat E window starts filling with towers. Use the twisted 'spiral' outline of Mode Gakuen Spiral Towers as your first landmark, then move your gaze toward the station itself: the two matching white towers (JR Central Towers) and the glass tower right beside them (JR Gate Tower) come into focus. Look a little higher and to the side for the darker Midland Square. At night, lit windows and building illumination emphasize the layered skyline in a different way from daytime."
    },
    "explainerFigure": {
      "src": "images/20160111_nagoya_station_buildings_alpsdake_cc-by-sa-4.0.jpg",
      "alt": {
        "ja": "名古屋駅前の高層ビルを建物名付きで示した参考図",
        "en": "Labeled reference image of the high-rise buildings around Nagoya Station"
      },
      "caption": {
        "ja": "名古屋駅前の主なビル位置関係を確認するための参考図。2016年撮影のため、JRゲートタワーは建設中の状態で写っています。",
        "en": "Reference image showing the relative positions of Nagoya Station's main towers. Photographed in 2016, with JR Gate Tower still under construction."
      },
      "credit": {
        "ja": "Alpsdake / Wikimedia Commons / CC BY-SA 4.0",
        "en": "Alpsdake / Wikimedia Commons / CC BY-SA 4.0"
      },
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skyscrapers_of_Meieki_(2016-01-11_with_note).JPG",
      "date": "2016-01-11",
      "afterParagraph": 0
    },
    "minutesFromTokyo": 94,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 30,
    "spotting": "easy",
    "visibleWhenCloudy": true,
    "scene": "hills",
    "image": "images/20260530_nagoya_station_1_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-05-30",
      "note": {
        "ja": "ねじれた形のビルはモード学園スパイラルタワーズ",
        "en": "The twisted tower is Mode Gakuen Spiral Towers"
      }
    },
    "photos": [
      {
        "src": "images/20260530_nagoya_station_2_michikusa.jpg",
        "alt": {
          "ja": "新幹線から見える名古屋駅前の高層ビル",
          "en": "Nagoya Station skyline from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-05-30",
        "note": {
          "ja": "中央がJRセントラルタワーズ、右手がミッドランドスクエア",
          "en": "JR Central Towers in the center, Midland Square on the right"
        }
      },
      {
        "src": "images/20260530_nagoya_station_3_michikusa.jpg",
        "alt": {
          "ja": "新幹線から見える名古屋駅前の都市景観",
          "en": "Urban view around Nagoya Station from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-05-30",
        "note": {
          "ja": "モールが建つ前は名古屋城が合間に見えていた",
          "en": "Before the mall was built, Nagoya Castle could be glimpsed between the buildings"
        }
      },
      {
        "src": "images/20260629_2158_nagoya_station_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の新幹線から見える名古屋駅前",
          "en": "Nagoya Station skyline at night from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "夜の名古屋到着前、駅前の光が近づく",
          "en": "City lights approach just before arriving at Nagoya at night"
        }
      },
      {
        "src": "images/20260816_nagoya_station_skyline_michikusa.jpg",
        "alt": {
          "ja": "新幹線から見上げる名古屋駅前の高層ビル",
          "en": "Nagoya Station's towers seen from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-16",
        "note": {
          "ja": "駅に近づくと、ビルが窓いっぱいに立ち上がる",
          "en": "The towers fill the window as the train reaches the station"
        }
      },
      {
        "src": "images/20260919_nagoya-station-skyline_cp0154_michikusa.jpg",
        "alt": {
          "ja": "名古屋駅付近、ビルの窓に映る列車",
          "en": "The train reflected in windows near Nagoya Station"
        },
        "note": {
          "ja": "名古屋駅付近、ビルの窓に映る列車",
          "en": "The train reflected in windows near Nagoya Station"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      },
      {
        "src": "images/20260919_nagoya-station-skyline_cp0155_michikusa.jpg",
        "alt": {
          "ja": "線路沿いのガラスに続く列車の反射",
          "en": "A train reflection across glass beside the tracks"
        },
        "note": {
          "ja": "線路沿いのガラスに続く列車の反射",
          "en": "A train reflection across glass beside the tracks"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      },
      {
        "src": "images/20260919_nagoya-station-skyline_cp0156_michikusa.jpg",
        "alt": {
          "ja": "名古屋のビルに映る、もう一つの新幹線",
          "en": "Another view of the Shinkansen in Nagoya’s windows"
        },
        "note": {
          "ja": "名古屋のビルに映る、もう一つの新幹線",
          "en": "Another view of the Shinkansen in Nagoya’s windows"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      },
      {
        "src": "images/20261010_nagoya-station-skyline_7017_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "名古屋駅前の高層ビル群",
          "en": "The high-rise skyline around Nagoya Station"
        }
      }
    ],
    "references": [
      {
        "label": {
          "ja": "JRセントラルタワーズ 公式",
          "en": "JR Central Towers official site"
        },
        "url": "https://www.towers.jp/"
      },
      {
        "label": {
          "ja": "JRゲートタワー 公式",
          "en": "JR Gate Tower official site"
        },
        "url": "https://www.jrgatetower.com/"
      },
      {
        "label": {
          "ja": "名古屋モード学園: スパイラルタワーズ",
          "en": "Nagoya Mode Gakuen: Spiral Towers"
        },
        "url": "https://www.mode.ac.jp/nagoya/facilities"
      },
      {
        "label": {
          "ja": "ミッドランドスクエア 公式",
          "en": "Midland Square official site"
        },
        "url": "https://www.midland-square.com/concept/"
      },
      {
        "label": {
          "ja": "名古屋市: 名駅地区のまちづくり",
          "en": "Nagoya City: Meieki district development (Japanese only)"
        },
        "url": "https://www.city.nagoya.jp/jutakutoshi/page/0000097960.html"
      }
    ],
    "map": {
      "lat": 35.170693,
      "lng": 136.881638,
      "ja": "名古屋駅",
      "en": "Nagoya Station"
    },
    "viewpoint": {
      "lat": 35.168703,
      "lng": 136.882497
    }
  },
  {
    id: "kirin-beer-factory",
    icon: "🏭",
    ja: { name: "キリンビール工場", area: "名古屋 → 岐阜羽島", hook: "巨大な生ビールが、ずらりと並ぶ。", story: "名古屋を出て庄内川を渡り、枇杷島駅の横を過ぎるころ、E席側の車窓いっぱいにキリンビール名古屋工場（キリンビバレッジ 東海工場と隣接）が広がります。工場敷地の目印になるのが、麦芽を発酵させた液を蓄える大型の発酵貯酒タンク（円筒型ステンレスタンク）。銀色で20mを超える高さがあり、遠目には「巨大な生ビールがずらりと並んでいる」ように見える独特の産業景観です。ここは中京圏の需要を支える主力工場で、清洲城のすぐ手前・線路沿いに位置する、地味だけれど記憶に残る車窓のひとつです。" },
    en: { name: "Kirin Beer Factory", area: "Nagoya → Gifu-Hashima", hook: "Rows of tanks like giant beers.", story: "After leaving Nagoya, crossing the Shonai River and passing Biwajima Station, the Kirin Beer Nagoya Factory (adjacent to Kirin Beverage's Tokai plant) fills the Seat E window. Its most distinctive feature is a row of large cylindrical stainless-steel fermentation and storage tanks — over 20 meters tall — that from a distance look uncannily like a lineup of giant draft beers, complete with silvery bodies. This is one of Kirin's main breweries serving the greater Nagoya region, sitting right beside the tracks just before Kiyosu Castle. Quiet but memorable, it is exactly the kind of industrial scenery that sticks in the mind." },
    pageTitle: {
      ja: "新幹線から見えるキリンビール工場｜名古屋工場の巨大タンク | 新幹線の窓",
      en: "Kirin Beer Nagoya Factory from the Shinkansen | The Giant Tank Line",
    },
    pageHeading: {
      ja: "線路沿いにずらり——キリンビール名古屋工場",
      en: "A wall of shiny tanks by the tracks: Kirin Beer's Nagoya Factory",
    },
    pageHeadingChunks: {
      ja: ["線路沿いにずらり——", "キリンビール名古屋工場"],
      en: ["A wall of shiny tanks by the tracks:", "Kirin Beer's Nagoya Factory"],
    },
    metaDescription: {
      ja: "名古屋を出て枇杷島付近、新幹線のE席側に広がるキリンビール名古屋工場。銀色の巨大タンクが並ぶ独特の車窓と、工場の役割・見学情報などをまとめて紹介します。",
      en: "Just after Nagoya, past Biwajima, the Kirin Beer Nagoya Factory fills the Seat E window with rows of huge silver tanks. Learn what they are, what the factory does, and how to spot it from the Shinkansen.",
    },
    sectionHeading: {
      ja: "この巨大な銀のタンク、何をしている？",
      en: "What are those giant silver tanks for?",
    },
    pageStory: {
      ja: "キリンビール名古屋工場は、愛知県清須市寺野に立地する主力工場のひとつで、ビール類の製造能力・出荷量ともに中京圏最大級です。工場敷地全体はおよそ29ヘクタール（東京ドーム約6個分）と広大で、その中にキリンビールの発酵・貯酒・パッケージング工程を担う建屋群と、キリンビバレッジ東海工場の飲料製造工程が並んでいます。新幹線からいちばん目立つのは、ずらりと並ぶ円筒形の巨大タンク群です。",
      en: "The Kirin Beer Nagoya Factory in Terano, Kiyosu, Aichi Prefecture is one of Kirin's flagship breweries, with among the largest production and shipment capacity in the greater Nagoya region. The site covers roughly 29 hectares (about six Tokyo Domes), with buildings for Kirin's fermentation, storage and packaging processes standing beside the Kirin Beverage Tokai plant that produces soft drinks. What stands out from the Shinkansen is the row of huge cylindrical tanks along the rail side.",
    },
    explainer: {
      heading: { ja: "タンクの正体と、工場の裏側", en: "What the tanks really are, and what happens inside" },
      ja: [
        "銀色の円筒タンクは、ビールを発酵・熟成させ、そのまま貯蔵する「発酵貯酒タンク」です。仕込み釜で麦芽と水から作った麦汁（ばくじゅう）に酵母を加え、糖分がアルコールと炭酸ガスに変わっていく発酵工程がここで行われます。発酵後は0℃前後の低温で数週間、酵母の働きが落ち着くまで熟成させ、味わいを整えます。1基あたり数百キロリットルの容量を持つものも多く、これが数十本並ぶスケール感が、新幹線から見る「巨大な生ビール」のイメージにそのままつながっています。",
        "工場では、原材料の受け入れから、仕込み・発酵・貯酒・ろ過・充填（缶・瓶・樽）・出荷までを一つの敷地でおこなっています。名古屋工場は「一番搾り」など主力ブランドのほか、時期によっては限定ビールも仕込む重要拠点です。",
        "工場では予約制の見学ツアーも行われています。新幹線で見えたタンクが気になったら、後日、工場でビールづくりを学ぶ楽しみ方もあります。内容や予約条件は公式案内をご確認ください。",
      ],
      en: [
        "The tall silver tanks are fermentation-and-conditioning tanks, where wort — the sugar-rich liquid made from malted barley and water — is combined with yeast and turned into beer. Yeast converts the sugars into alcohol and CO2 over a few days, then the beer is held at near-zero temperatures for weeks to condition and clean up the flavor. Individual tanks can hold hundreds of kiloliters, and rows of dozens of them are exactly what gives the 'giant beers' impression from the train.",
        "The site handles the whole process — raw material intake, brewing, fermentation, conditioning, filtration, canning / bottling / kegging, and shipment. The Nagoya Factory brews Kirin's flagship 'Ichiban Shibori' among other core brands, and periodically produces limited-run seasonal beers.",
        "The brewery offers tours by reservation. If the silver tanks catch your eye from the train, you can visit the brewery later to learn how the beer is made. Check the official site for current tour details and booking conditions.",
      ],
    },
    guideHighlight: {
      ja: "名古屋を出て庄内川を渡り、枇杷島駅の横を通ったら、E席側の窓に沿った工業地帯を見てください。ずらりと並ぶ銀色の円筒タンクとキリンのロゴが入った建物が現れます。清洲城のすぐ手前なので、キリン→清洲城→ソーラーアークと連続して短い区間で三つの見どころを楽しめます。",
      en: "After leaving Nagoya, crossing the Shonai River and passing Biwajima Station, look at the industrial area along the Seat E side. A row of silver cylindrical tanks and buildings marked with Kirin's logo appears. Kirin sits just before Kiyosu Castle, so within a short stretch you can enjoy three highlights in sequence: Kirin, Kiyosu Castle, and Solar Ark.",
    },
    minutesFromTokyo: 98, side: "E", category: "notable", confidence: "verified", durationSec: 5, spotting: "easy", visibleWhenCloudy: true, scene: "solar",
    image: "images/20250920_kirin_beer_factory_letus10.jpg",
    photoCredit: { ja: "新幹線の車窓から", en: "Shinkansen window blog", url: "https://cotetu.seesaa.net/article/518214924.html" },
    photos: [
      {
        "src": "images/20261107_kirin-beer-factory_6901_michikusa.jpg",
        "alt": {
          "ja": "キリンビール名古屋工場に並ぶタンクと赤いKIRINの看板",
          "en": "Rows of tanks and the red KIRIN sign at the Kirin Brewery in Nagoya"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "タンクとKIRINの看板",
          "en": "Brewery tanks and the KIRIN sign"
        }
      },
      {
        "src": "images/20250920_kirin_beer_factory_2_letus10.jpg",
        "alt": {
          "ja": "新幹線のE席側から見えるキリンビール工場の貯蔵タンク",
          "en": "Kirin Beer Factory storage tanks from Seat E"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/518214924.html"
      },
      {
        "src": "images/20260530_kirin_beer_factory_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見えるキリンビール工場",
          "en": "Kirin Beer Factory from Seat E"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-05-30"
      },
      {
        "src": "images/20260629_kirin_beer_factory_michikusa.jpg",
        "alt": {
          "ja": "朝の新幹線から見えるキリンビール名古屋工場",
          "en": "Kirin Beer Nagoya Factory from a morning Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "朝の光で銀色のタンク列が見分けやすい写真",
          "en": "Morning light makes the row of silver tanks easier to read."
        }
      },
      {
        "src": "images/20260924_kirin-beer-factory_36523_michikusa.jpg",
        "alt": {
          "ja": "朝焼けの中に立つキリンビール工場のタンク",
          "en": "Kirin brewery tanks in the dawn light"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝焼けの中に立つキリンビール工場のタンク",
          "en": "Kirin brewery tanks in the dawn light"
        }
      },
      {
        "src": "images/20260924_kirin-beer-factory_40249_michikusa.jpg",
        "alt": {
          "ja": "朝焼けの中に立つキリンビール工場のタンク",
          "en": "Kirin brewery tanks in the dawn light"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝焼けの中に立つキリンビール工場のタンク",
          "en": "Kirin brewery tanks in the dawn light"
        }
      },
      {
        "src": "images/20261010_kirin-beer-factory_7041_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "キリンビール名古屋工場のタンクと看板",
          "en": "Tanks and signage at Kirin’s Nagoya brewery"
        }
      }
    ],
    references: [REFERENCES.kirinBrewery, REFERENCES.kirinBlog],
    map: { lat: 35.2098489, lng: 136.8501779, ja: "キリンビール 名古屋工場", en: "Kirin Beer Nagoya Factory" },
    viewpoint: { lat: 35.208877, lng: 136.848211 },
  },
  {
    "id": "kiyosu",
    "icon": "🏯",
    "ja": {
      "name": "清洲城",
      "area": "名古屋 → 岐阜羽島",
      "hook": "信長の城が、線路のすぐ横に。",
      "story": "名古屋を出て数分、線路のすぐ近くに唐茶色の欄干をまとった清洲城の天守があらわれます。ここは織田信長が本拠を置き、桶狭間の戦いへ出陣した城。信長の死後、後継と領地を決めた歴史的な「清洲会議」が開かれた城でもあります。江戸時代初期に名古屋城へ機能が移されて廃城となり、現在の白と朱の天守は1989年に再建された模擬天守。それでも、日本の城で新幹線が最も近くを通る城のひとつであることに変わりはありません。"
    },
    "en": {
      "name": "Kiyosu Castle",
      "area": "Nagoya → Gifu-Hashima",
      "hook": "Nobunaga's trackside castle.",
      "story": "A few minutes out of Nagoya, Kiyosu Castle appears startlingly close to the line, its red-railed white keep coming into view. This was Oda Nobunaga's base and the castle from which he set out for the pivotal Battle of Okehazama. It is also where, after his death, the famous 1582 Kiyosu Conference decided his succession. The original was decommissioned in the early Edo period when its functions moved to Nagoya Castle; today's white-and-vermilion keep was rebuilt in 1989 as a modern reconstruction. Even so, this is arguably the closest the Shinkansen ever runs to a castle in Japan."
    },
    "pageTitle": {
      "ja": "新幹線から見える清洲城｜3秒で撮る「清洲城チャレンジ」 | 新幹線の窓",
      "en": "Kiyosu Castle from the Shinkansen | Seat Side, Timing and Photo Tips"
    },
    "pageHeading": {
      "ja": "新幹線から見える清洲城——3秒の「清洲城チャレンジ」",
      "en": "Kiyosu Castle from Seat E — a three-second window"
    },
    "pageHeadingChunks": {
      "ja": [
        "新幹線から見える",
        "清洲城——",
        "3秒の",
        "「清洲城チャレンジ」"
      ],
      "en": [
        "Kiyosu Castle from Seat E —",
        "a three-second window"
      ]
    },
    "metaDescription": {
      "ja": "清洲城は新幹線から見えます。名古屋を出て数分、E席側のすぐ近くに白と朱の天守が現れ、見えるのは約3秒。走行中に撮る「清洲城チャレンジ」の狙い方を上り・下り別に、目印とタイミング、カメラ設定まで解説。織田信長の本拠・清洲会議の舞台としての歴史もまとめました。",
      "en": "A few minutes out of Nagoya, the white-and-vermilion keep right beside the Shinkansen is Kiyosu Castle — in view for only about three seconds. Which seat to take, what to watch for in each direction, and how to photograph it from a moving train, plus its history as Oda Nobunaga's base and site of the 1582 Kiyosu Conference."
    },
    "sectionHeading": {
      "ja": "清洲城はどんな城？",
      "en": "What kind of castle is Kiyosu?"
    },
    "pageStory": {
      "ja": "清洲城は15世紀に尾張守護の斯波氏の下で築かれ、戦国期には織田信長の本拠として大きく発展しました。信長はここから隣国駿河の今川義元を破った桶狭間の戦い（1560年）に出陣し、以降尾張を統一。清洲は東海道と美濃・伊勢を結ぶ交通の要衝でもあり、城下町として繁栄しました。信長が本能寺で倒れた1582年、羽柴（豊臣）秀吉・柴田勝家・丹羽長秀・池田恒興らが集まり、信長の後継と領地配分を決めた「清洲会議」が開かれたのもこの城です。日本史の分岐点となる会議の舞台として、名前を知る人は多いはずです。",
      "en": "Kiyosu Castle was first built in the 15th century under the Shiba family, military governors of Owari Province, and grew dramatically as the base of Oda Nobunaga during the Sengoku era. From here Nobunaga set out to defeat the invading Imagawa Yoshimoto at the Battle of Okehazama in 1560, sealing his control of Owari. Kiyosu sat at a strategic crossroads between the Tokaido and routes to Mino and Ise provinces, and thrived as a castle town. After Nobunaga's assassination in 1582, the famous Kiyosu Conference — where Hashiba (Toyotomi) Hideyoshi, Shibata Katsuie, Niwa Nagahide and Ikeda Tsuneoki decided his succession and the division of his lands — was held at this castle, a well-known turning point in Japanese history."
    },
    "explainer": {
      "heading": {
        "ja": "今見える天守は、いつの建物？",
        "en": "What is the keep you see today?"
      },
      "ja": [
        "江戸時代初期の1610年、徳川家康の命で始まった「清洲越し」により、清洲の街と城の機能はまるごと新設の名古屋城下へ移されました。清洲城はこのとき廃城となり、以後、城郭建築は残っていません。現在、五条川のほとりに立つ白と朱の天守は、1989年（平成元年）に清須市が観光・地域振興のために建てた模擬天守です。史実の外観を復元したものではありませんが、鮮やかな色合いと立地の良さから、清須の新しいランドマークになっています。",
        "内部は歴史資料の展示や体験施設になっており、映像や模型で信長・秀吉・家康と清洲の関わりを学ぶことができます。天守と五条川、朱色の大手橋、周辺に整備された「清洲城信長公園」を含めた景観は、桜の季節を中心に地元でも人気です。",
        "新幹線からは、線路のすぐ北側に朱色の欄干と白い壁が突然あらわれるので、事前にE席側の窓を見ておくのがコツ。速度が出ているので数秒ですが、これだけ線路と接近して見える城は東海道新幹線でも珍しく、印象に残ります。",
        "点灯している夜に通りかかると、暗い車窓に朱色の天守が浮かび上がり、昼とはまったく違う見え方になります。実施日と時間は清須市の公式案内で確認してください。"
      ],
      "en": [
        "In 1610, under Tokugawa Ieyasu's orders, the so-called Kiyosu-goshi ('Kiyosu Move') relocated the entire town and castle functions of Kiyosu to the new Nagoya Castle town. Kiyosu Castle was decommissioned then, and no castle-era buildings survive. The white-and-vermilion keep you see today beside the Gojo River is a modern reconstruction, built by Kiyosu City in 1989 for tourism and civic revitalization. It is not a faithful restoration of the historical keep, but its vivid coloring and prominent site have made it a fresh local landmark.",
        "Inside, exhibits and interactive displays show how Nobunaga, Hideyoshi and Ieyasu were connected to Kiyosu. The keep, the river, the red Ote Bridge and the surrounding Kiyosu Castle Nobunaga Park form a scenic ensemble, especially popular in cherry-blossom season.",
        "From the train, the red railings and white walls of the keep flash into view just north of the tracks, so look toward the Seat E window in advance. At Shinkansen speed the view lasts only a few seconds — but few castles along the Tokaido line come this close to the rails, which is exactly what makes the moment memorable.",
        "When the castle is lit, the vermilion keep stands out after dark, giving a different view from daytime. Check the city's official information for lighting dates and times."
      ]
    },
    "guideHighlight": {
      "ja": "名古屋と岐阜羽島のあいだ、線路のすぐ北側で朱色と白の建物を探してください。天守と五条川、朱塗りの大手橋がまとまって見えます。桜の季節や夕方は、川の流れと合わせて色鮮やかに映えます。点灯している夜は、暗闇に浮かぶ朱色が特に印象的です。",
      "en": "Between Nagoya and Gifu-Hashima, look for a red-and-white structure just north of the tracks. The keep, the Gojo River and the vermilion Ote Bridge read as one composition. In cherry-blossom season or the evening, the vivid colors stand out against the river. When the keep is lit at night, its vermilion against the dark stands out especially well."
    },
    "photoTip": {
      "heading": {
        "ja": "「清洲城チャレンジ」——3秒で撮るには",
        "en": "How to get the shot in three seconds"
      },
      "ja": [
        "走行中の車内から清洲城を撮ることは「清洲城チャレンジ」と呼ばれ、何度も挑む人がいます。難しい理由ははっきりしていて、見えているのが約3秒しかないうえ、線路との距離が近いぶん流れが速く、気づいてから構えたのでは間に合わないからです。城が見えてからカメラを出すのではなく、見える前から構えて待つ——これが唯一のコツと言っていいくらいです。",
        "下り（東京 → 新大阪）は、名古屋を出たらすぐ北側の窓に構えてください。合図になるのがキリンビール名古屋工場で、銀色の巨大タンクがずらりと並ぶのが見えたら、その直後が清洲城です。名古屋発車からおよそ3分、タンク列が過ぎたら数を数えるくらいのつもりで待つと取りこぼしません。",
        "上り（新大阪 → 東京）は順番が逆で、清洲城のあとにキリン工場が来ます。手前の目印はソーラーアークで、そこから約4分。名古屋到着の車内アナウンスが流れる少し前が本番なので、アナウンスを合図にすると遅れます。減速が始まる前、まだ速度が乗っているうちに構えておいてください。",
        "設定は、シャッター速度を上げる（目安1/1000秒）か連写にしておくと、流れる景色でも天守を止めて写せます。ガラスの反射はレンズを窓に近づけるとかなり消えます。なお車内から窓越しに撮るぶんには問題ありませんが、デッキや通路で立ち止まっての撮影は他のお客さんの通行を妨げるので避けてください。"
      ],
      "en": [
        "Getting a clean photo of Kiyosu Castle from a moving train is genuinely hard, and for a specific reason: it is in view for only about three seconds, and because it sits so close to the line it sweeps past fast. If you wait until you see it, you have already missed it. The one real trick is to be aimed and waiting before it appears. Japanese train fans attempt this often enough that they have a name for it — the \"Kiyosu Castle challenge\".",
        "Southbound (Tokyo → Shin-Osaka), get ready at the north-side window as soon as you leave Nagoya. Your cue is the Kirin Beer Nagoya Factory: once its row of giant silver tanks fills the window, Kiyosu Castle is next. It comes roughly three minutes after leaving Nagoya, so once the tanks have passed, hold your aim and count.",
        "Northbound (Shin-Osaka → Tokyo) the order reverses — the castle comes first, then the Kirin factory. Your earlier marker is the Solar Ark, about four minutes ahead. The castle arrives slightly before the Nagoya arrival announcement, so do not use the announcement as your cue or you will be late. Be ready while the train is still at speed, before it starts slowing.",
        "For settings, raise the shutter speed (around 1/1000s) or shoot a burst, and you can freeze the keep even at full speed. Pressing the lens close to the glass removes most of the reflections. Shooting through the window from your seat is fine, but please avoid standing in the vestibules or aisles to shoot, as it blocks other passengers."
      ]
    },
    "minutesFromTokyo": 99,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 5,
    "spotting": "easy",
    "visibleWhenCloudy": true,
    "scene": "castle",
    "image": "images/20240719_kiyosu_castle_asami_k920.jpg",
    "photoCredit": {
      "ja": "@asami_k920",
      "en": "@asami_k920",
      "url": "https://x.com/asami_k920/status/1814165589851795710"
    },
    "photos": [
      {
        "src": "images/20261107_kiyosu-castle_5194_michikusa.jpg",
        "alt": {
          "ja": "車窓近くに見える清洲城の天守",
          "en": "The keep of Kiyosu Castle close to the train window"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "車窓に迫る清洲城の天守",
          "en": "A close view of Kiyosu Castle"
        }
      },
      {
        "src": "images/20250309_kiyosu_castle_lightup_asami_k920.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "ライトアップされた清洲城",
          "en": "Illuminated Kiyosu Castle"
        },
        "credit": {
          "ja": "@asami_k920",
          "en": "@asami_k920"
        },
        "sourceUrl": "https://x.com/asami_k920/status/1898673771084492889"
      },
      {
        "src": "images/20260530_kiyosu_castle.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える清洲城",
          "en": "Kiyosu Castle from Seat E"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-05-30"
      },
      {
        "src": "images/20260704_kiyosu_castle_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える清洲城と五条川周辺",
          "en": "Kiyosu Castle and the Gojo River area from Seat E"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-04",
        "note": {
          "ja": "名古屋を出てすぐ、線路近くに現れる白と朱の城",
          "en": "A white-and-vermilion keep appearing close to the tracks just after Nagoya."
        }
      },
      {
        "src": "images/20260712_kiyosu_castle_otehashi_michikusa.jpg",
        "alt": {
          "ja": "五条川に架かる真っ赤な大手橋と清洲城",
          "en": "The vermilion Otehashi Bridge over the Gojo River and Kiyosu Castle"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "五条川に架かる真っ赤な大手橋と清洲城",
          "en": "The bright red Otehashi Bridge over the Gojo River, with the castle behind it."
        }
      },
      {
        "src": "images/20260906_kiyosu_castle_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の車窓にライトアップされて浮かぶ清洲城",
          "en": "Kiyosu Castle illuminated against the night from the train window"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-06",
        "note": {
          "ja": "線路脇の夜景に白い天守が浮かぶ",
          "en": "The white keep stands out in the trackside night scene"
        }
      },
      {
        "src": "images/20260924_kiyosu_cp0171_michikusa.jpg",
        "alt": {
          "ja": "朝の車窓から見える清洲城",
          "en": "Kiyosu Castle seen from the train in the morning"
        },
        "note": {
          "ja": "朝の車窓から見える清洲城",
          "en": "Kiyosu Castle seen from the train in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24"
      },
      {
        "src": "images/20261010_kiyosu_30330_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "車窓から近くに見える清洲城",
          "en": "A close view of Kiyosu Castle from the train"
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見る清洲城",
        "en": "Kiyosu Castle in motion"
      },
      "description": {
        "ja": "名古屋を出てすぐ、五条川のそばに立つ清洲城を車窓動画で見られます。",
        "en": "See Kiyosu Castle beside the Gojo River, just after the train leaves Nagoya."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "3NhPqYO42Sc",
          "title": {
            "ja": "ライトアップされた清洲城の車窓動画",
            "en": "Kiyosu Castle lit up, from the train window"
          },
          "url": "https://www.youtube.com/watch?v=3NhPqYO42Sc",
          "comment": {
            "ja": "ライトアップされた清洲城。",
            "en": "Kiyosu Castle under its illumination."
          }
        }
      ],
      "platformNote": {
        "ja": "動画はYouTubeの公式埋め込みを利用しています。",
        "en": "This video uses the official YouTube embed."
      }
    },
    "references": [
      {
        "label": {
          "ja": "清洲城",
          "en": "Kiyosu Castle"
        },
        "url": "http://kiyosujyo.com/"
      },
      {
        "label": {
          "ja": "清須市: 清洲城と清須会議",
          "en": "Kiyosu City: Kiyosu Castle and the Kiyosu Conference (Japanese only)"
        },
        "url": "https://www.city.kiyosu.aichi.jp/kanko_bunka/kiyosujo/rekishi.html"
      },
      {
        "label": {
          "ja": "攻城団: 新幹線から見える城",
          "en": "Kojodan: Castles visible from the Shinkansen"
        },
        "url": "https://blog.kojodan.jp/entry/2019/03/10/130620"
      }
    ],
    "map": {
      "lat": 35.216575,
      "lng": 136.8435972,
      "ja": "清洲城",
      "en": "Kiyosu Castle"
    },
    "viewpoint": {
      "lat": 35.21584,
      "lng": 136.842626
    }
  },
  {
    id: "solar-ark",
    icon: "☀️",
    ja: { name: "ソーラーアーク", area: "岐阜羽島 → 米原", hook: "もうすぐ見納め、太陽の船。", story: "岐阜羽島付近のE席側に見えるソーラーアークは、旧三洋電機が2001年に建設した、全長315m・最高部37mの太陽光発電モニュメントです。約5,046枚の太陽電池パネルをまとった船形が車窓の目印でした。2026年11月30日の車窓では、パネルが外され、船形の骨組みが広い範囲で見えました。工事の進行とともに姿は変わります。" },
    en: { name: "Solar Ark", area: "Gifu-Hashima → Maibara", hook: "A solar ship, soon to disappear.", story: "Solar Ark is a ship-shaped solar-power monument near Gifu-Hashima, on the Seat E side. Built by Sanyo in 2001, it is 315 metres long and up to 37 metres tall, originally clad in about 5,046 solar panels. By 30 November 2026, panel removal had exposed much of the ship-shaped framework. The view will change as work progresses." },
    routeNote: {
      ja: "新大阪方面は岐阜羽島を過ぎたら、東京方面は岐阜羽島に着く前に、E席側の窓を見てください。",
      en: "Look out the Seat E window just after Gifu-Hashima toward Shin-Osaka, or just before Gifu-Hashima toward Tokyo.",
    },
    guideIntro: {
      ja: "新大阪方面は岐阜羽島を過ぎたら、東京方面は岐阜羽島に着く前に、E席側の窓を見てください。乗車中は音声ガイド、事前の確認にはこのページの地図が役立ちます。",
      en: "Look out the Seat E window just after Gifu-Hashima toward Shin-Osaka, or just before Gifu-Hashima toward Tokyo. Use Audio Guide while riding, or the map on this page before you board.",
    },
    pageTitle: {
      ja: "解体中のソーラーアーク｜写真・動画と車窓案内 | 新幹線の窓",
      en: "Solar Ark Dismantling: Photos, Videos and Shinkansen Views",
    },
    pageHeading: {
      ja: "解体中のソーラーアーク——輪郭を変える太陽の船",
      en: "Solar Ark is being dismantled — a changing train-window landmark",
    },
    pageHeadingChunks: {
      ja: ["解体中の","ソーラーアーク——","輪郭を変える","太陽の船"],
      en: ["Solar Ark is being dismantled —","a changing train-window landmark"],
    },
    metaDescription: {
      ja: "三洋電機時代から解体中までのソーラーアークを写真と動画で紹介。東海道新幹線の岐阜羽島駅付近で、E席側から見える場所も案内します。",
      en: "See photos and videos of Solar Ark from the Sanyo era to dismantling, and find where to look from Seat E near Gifu-Hashima on the Tokaido Shinkansen.",
    },
    sectionHeading: {
      ja: "ソーラーアークとは？ なぜ解体される？",
      en: "What is Solar Ark, and why is it being demolished?",
    },
    pageStory: {
      ja: "ソーラーアークは、岐阜県安八郡安八町の三洋電機（旧・岐阜工場）敷地内に、2001年12月に完成した太陽光発電モニュメントです。解体工事が進み、2026年11月3日の車窓動画では、太陽電池パネルの一部が取り外された状態を記録しました。完成時の姿を伝える過去の写真・動画と、解体中の姿を見比べられます。建設のきっかけは、三洋電機が2000年に販売していた住宅用太陽電池モジュールの一部で不具合が判明したこと。原因究明と再発防止に加え、太陽光発電への信頼回復の象徴として、当時の三洋電機が創立50周年記念事業と組み合わせて構想した、というのが公表されている経緯です。設計は谷口吉生建築設計研究所、施工は大林組。船底のようになだらかに反り上がる形状に約5,046枚の太陽電池パネルを組み込み、最大出力は約630kW、年間発電量は約53万kWh（一般家庭150世帯分程度）とされていました。",
      en: "Solar Ark stands on the grounds of Sanyo Electric's former Gifu plant in Anpachi Town, Gifu Prefecture, and was completed in December 2001. Dismantling is now under way. Our train-window footage from 3 November 2026 records some solar panels already removed; earlier photos and videos on this page preserve its previous appearance. The project began after a defect was identified in some residential solar modules Sanyo had sold in 2000. As part of investigating the root cause and preventing recurrence — and rebuilding public trust in photovoltaics — Sanyo tied the effort to its 50th-anniversary commemoration, according to publicly announced background. The structure was designed by Yoshio Taniguchi and Associates and built by Obayashi Corporation. Its softly upswept ship-like form carries roughly 5,046 solar panels, with a rated peak output of about 630 kW and reported annual output of around 530,000 kWh (comparable to the electricity used by about 150 average households).",
    },
    explainer: {
      heading: { ja: "まだ見られる？ いつまで見られる？", en: "Can you still see it, and for how long?" },
      ja: [
        "2026年11月30日の朝、船形の端から中央にかけて格子状の骨組みが見え、すき間から朝の空が透けていました。11月3日にはパネルの一部が外れ、7日には片端の骨組みが広く見えるようになりました。12月26日には、車窓から見て左側で、パネルを支えていた鉄骨の一部も撤去されていました。",
        "2011年、三洋電機はパナソニックの完全子会社となり、その後太陽電池・二次電池事業の再編が進みました。ソーラーアークにも長らく大きな「Panasonic」ロゴが掲げられていましたが、事業体制の変化にともなって外され、いまはロゴのない状態で立っています。ページ内の掲載写真には、2017年撮影の「Panasonicロゴがあった頃」の姿も参考として残しています。",
        "所有会社が安八町へ解体の意向を伝え、2026年9月にも着手すると報じられた計画は、11月3日の撮影時にはパネルの取り外しが見られる段階へ進んでいました。正確な着工日や完了日、車窓から姿が消える日は確認できていません。",
        "新大阪方面では岐阜羽島を過ぎてから、東京方面では岐阜羽島に着く前のE席側です。速度が出ているので数秒〜十数秒。掲載写真・動画は撮影当時の姿です。解体の進み方によっては同じ姿を見られない場合があります。",
      ],
      en: [
        "At dawn on 30 November 2026, the sky showed through the steel lattice from the ends toward the centre. Some panels were already off on 3 November, and much of the framework at one end was visible on 7 November. By 26 December, part of the steel frame that had supported the panels on the left, as seen from the train, was gone.",
        "In 2011, Sanyo became a wholly owned subsidiary of Panasonic, and its solar and battery businesses were reorganized in the following years. Solar Ark carried a large 'Panasonic' logo for a long time, but as business structures shifted it was removed, and the monument now stands without branding. The photos on this page include a 2017 reference image from when the Panasonic logo was still in place.",
        "Earlier reports said the owner had informed Anpachi Town of demolition plans, with work potentially starting in September 2026. By the time of our 3 November filming, panel removal was visible. We have not confirmed the exact start date, completion date or the day the structure will disappear from the train window.",
        "Look on the Seat E side after Gifu-Hashima toward Shin-Osaka, or before Gifu-Hashima toward Tokyo. At speed, the glimpse lasts only a few seconds. The photos and videos show its appearance when recorded; demolition may change what can be seen.",
      ],
    },
    explainerFigure: {"src": "images/20261130_solar-ark_framework_michikusa.jpg", "width": 1920, "height": 1080, "alt": {"ja": "解体が進み、船形の骨組みが広く露出したソーラーアーク", "en": "Solar Ark during dismantling, with much of its ship-shaped framework exposed"}, "credit": {"ja": "michikusa", "en": "michikusa"}, "date": "2026-11-30", "caption": {"ja": "11月30日、格子状の骨組みのすき間から朝の空が透けて見えます。", "en": "On 30 November, the dawn sky shows through the steel lattice."}, "afterParagraph": 0, "clip": {"src":"videos/20261226_solar-ark_michikusa.mp4","poster":"images/20261226_solar-ark_michikusa.jpg","caption":{"ja":"12月26日の車窓。映像の後半、左端の鉄骨が途切れた先にクレーンが見えます。","en":"On 26 December, part of the steel frame on the left was gone. Watch for the crane just beyond the remaining frame in the second half of the video."},"credit":{"ja":"michikusa","en":"michikusa"},"date":"2026-12-26"}},
    guideHighlight: {
      ja: "新大阪方面は岐阜羽島を過ぎてから、東京方面は岐阜羽島に着く前に、E席側の田園の先を探してください。船底のように反り上がる長い構造物が目印です。解体中のため、パネルの覆い方や見える輪郭は撮影時から変わることがあります。",
      en: "Look across the fields on the Seat E side just after Gifu-Hashima when heading toward Shin-Osaka, or before the station when heading toward Tokyo. Find the long, upswept ship-like structure. During dismantling, the panel covering and visible outline may change from the footage shown here.",
    },
    minutesFromTokyo: 103, side: "E", category: "notable", confidence: "verified", durationSec: 5, spotting: "easy", visibleWhenCloudy: true, scene: "solar",
    image: "images/20261130_solar-ark_dawn_michikusa.jpg",
    photoCredit: {"ja": "michikusa", "en": "michikusa", "date": "2026-11-30", "note": {"ja": "朝焼けに浮かぶ解体中のソーラーアーク", "en": "Solar Ark during dismantling, silhouetted against the dawn sky"}},
    articleLeadPhoto: "images/20261204_solar-ark_magic-hour_bon3141.jpg",
    photos: [
      {
        "src": "images/20261204_solar-ark_magic-hour_bon3141.jpg",
        "alt": {
          "ja": "夕暮れの空を背に、骨組みが見える解体中のソーラーアーク",
          "en": "The Solar Ark at dusk, its framework exposed during dismantling"
        },
        "credit": {
          "ja": "ホッケ☆アジ（@bon3141）",
          "en": "ホッケ☆アジ (@bon3141)"
        },
        "sourceUrl": "https://x.com/bon3141/status/2128792116566610134"
      },
      {"src":"images/20261226_solar-ark_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"左端の鉄骨が一部撤去されたソーラーアークとクレーン","en":"Solar Ark with part of the steel frame removed on the left and a crane beside it"},"credit":{"ja":"michikusa","en":"michikusa"},"date":"2026-12-26","note":{"ja":"左端の鉄骨が一部撤去されたソーラーアークとクレーン","en":"Solar Ark with part of the steel frame removed on the left and a crane beside it"}},
      {"src": "images/20261130_solar-ark_framework_michikusa.jpg", "width": 1920, "height": 1080, "alt": {"ja": "解体が進み、船形の骨組みが広く露出したソーラーアーク", "en": "Solar Ark during dismantling, with much of its ship-shaped framework exposed"}, "credit": {"ja": "michikusa", "en": "michikusa"}, "date": "2026-11-30", "note": {"ja": "解体が進み、船形の骨組みが広く露出したソーラーアーク", "en": "Solar Ark during dismantling, with much of its ship-shaped framework exposed"}},
      {"src": "images/20261103_solar-ark_dismantling_9859_michikusa.jpg", "alt": {"ja": "11月3日、パネルの一部が外れたソーラーアーク全景", "en": "The full Solar Ark on 3 November with some panels removed"}, "credit": {"ja": "michikusa", "en": "michikusa"}, "date": "2026-11-03"},
      {
        "src": "images/20261107_solar-ark_dismantling_4129_michikusa.jpg",
        "alt": {
          "ja": "解体が進み、片端の骨組みが広く見えるソーラーアーク",
          "en": "Solar Ark during dismantling, with much of the framework exposed at one end"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "片端の骨組みが露出",
          "en": "Exposed framework at one end"
        }
      },
      {
        "src": "images/20261103_solar-ark_dismantling_10810_michikusa.jpg",
        "width": 1920,
        "height": 1080,
        "alt": {
          "ja": "パネルの一部が外れ、内部の骨組みが見えるソーラーアーク",
          "en": "Solar Ark with some panels removed and the framework exposed"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "パネルの取り外し部分",
          "en": "Exposed framework"
        }
      },
      {
        "src": "images/20260530_solar_ark.jpg",
        "alt": {
          "ja": "解体前の青空に映えるソーラーアーク",
          "en": "Solar Ark before dismantling against a clear blue sky"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-05-30",
        "note": {
          "ja": "青空に映えるソーラーアーク",
          "en": "Solar Ark against a clear blue sky."
        }
      },
      {
        "src": "images/20251212_solar_ark_2_letus10.jpg",
        "alt": {
          "ja": "新幹線の車窓から見えるソーラーアーク",
          "en": "Solar Ark from the Shinkansen window"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/519526266.html",
        "date": "2025-12-12",
        "note": {
          "ja": "ソーラーアークの船形がわかる車窓写真",
          "en": "A window photo showing the Solar Ark's ship-like form"
        }
      },
      {
        "src": "images/20251212_solar_ark_1_letus10.jpg",
        "alt": {
          "ja": "新幹線のE席側から見えるソーラーアーク",
          "en": "Solar Ark from Seat E"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/519526266.html"
      },
      {
        "src": "images/201707_solar_ark_letus10.jpg",
        "alt": {
          "ja": "Panasonicロゴが残っていた頃のソーラーアーク",
          "en": "Solar Ark when the Panasonic logo was still visible"
        },
        "note": {
          "ja": "2017年7月に撮影。Panasonicロゴがあったころの写真",
          "en": "Photographed in July 2017, when the Panasonic logo was still visible"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/519526266.html"
      },
      {
        "src": "images/20260924_solar-ark_9169_michikusa.jpg",
        "alt": {
          "ja": "朝焼けのソーラーアーク",
          "en": "Solar Ark in the dawn light"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝焼けのソーラーアーク",
          "en": "Solar Ark in the dawn light"
        }
      }
    ],
    media: {
      heading: { ja: "動画で見るソーラーアーク", en: "Solar Ark in motion" },
      description: {
        ja: "11月3日・7日・30日の車窓動画で解体の経過を見比べられます。8月20日と9月24日の映像には、解体が進む前の姿も残っています。",
        en: "Compare train-window footage from 3, 7 and 30 November 2026 to follow the dismantling. Footage from 20 August and 24 September shows how Solar Ark looked earlier.",
      },
      videos: [
        {"kind": "youtube", "id": "vNODGx5enLo", "url": "https://www.youtube.com/watch?v=vNODGx5enLo", "title": {"ja": "解体中のソーラーアーク（2026年11月30日）", "en": "Solar Ark during dismantling (30 November 2026)"}, "date": "2026-11-30"},
        {
          "kind": "youtube",
          "id": "DQqRHjNkQPI",
          "url": "https://www.youtube.com/watch?v=DQqRHjNkQPI",
          "title": {
            "ja": "[新幹線の車窓] 解体中のソーラーアーク (2026/11/7)",
            "en": "[新幹線の車窓] 解体中のソーラーアーク (2026/11/7)"
          },
          "date": "2026-11-07",
          "comment": {
            "ja": "船形の端に骨組みが広く見えるようになった11月7日の車窓です。",
            "en": "The view on 7 November shows much of the framework exposed at one end."
          }
        },
        {
          "kind": "youtube",
          "id": "ixWDozxgh_w",
          "url": "https://www.youtube.com/watch?v=ixWDozxgh_w",
          "title": {
            "ja": "[新刊の車窓] 解体中のソーラーアーク",
            "en": "[新刊の車窓] 解体中のソーラーアーク"
          },
          "date": "2026-11-03",
          "comment": {
            "ja": "2026年11月3日撮影。太陽電池パネルの一部が取り外された、解体中の姿。",
            "en": "Filmed on 3 November 2026: dismantling under way, with some solar panels removed."
          }
        },
        {
          kind: "youtube",
          id: "PNit3i2oeSw",
          title: { ja: "ソーラーアークの車窓動画（2026年8月20日撮影）", en: "Solar Ark from the train window (filmed August 20, 2026)" },
          url: "https://www.youtube.com/watch?v=PNit3i2oeSw",
          date: "2026-08-20",
        },
        {
          kind: "youtube",
          id: "2hCvabRwqQw",
          title: { ja: "朝焼けのソーラーアーク", en: "Solar Ark at dawn" },
          url: "https://www.youtube.com/watch?v=2hCvabRwqQw",
          date: "2026-09-24",
        },
        {
          kind: "youtube",
          id: "pAIZ_OzjnT8",
          title: { ja: "パナソニックのロゴがあった頃のソーラーアーク（2017年）", en: "Solar Ark with the Panasonic logo (2017)" },
          url: "https://www.youtube.com/watch?v=pAIZ_OzjnT8",
          articleOnly: true,
        },
        {
          kind: "youtube",
          id: "vyp_mzErLWs",
          title: { ja: "SANYO時代のソーラーアーク（2009年）", en: "Solar Ark in the SANYO era (2009)" },
          url: "https://www.youtube.com/watch?v=vyp_mzErLWs",
          articleOnly: true,
        },
        {
          kind: "youtube",
          id: "tOtcG50G--A",
          title: { ja: "SANYO時代のソーラーアーク、夜の電光表示（2008年）", en: "Solar Ark’s illuminated display in the SANYO era (2008)" },
          url: "https://www.youtube.com/watch?v=tOtcG50G--A",
          articleOnly: true,
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "This video uses the official YouTube embed." },
    },
    references: [REFERENCES.solarArkDemolitionNews, REFERENCES.solarArkWikipedia, REFERENCES.anpachiTownSolarArk, REFERENCES.solarArkBlog],
    map: { lat: 35.331049924069006, lng: 136.6713226517134, ja: "ソーラーアーク", en: "Solar Ark" },
    viewpoint: { lat: 35.330830, lng: 136.668781 },
  },
  {
    id: "gifu-hashima-mahalo",
    icon: "💧",
    ja: {
      name: "岐阜羽島のマハロ看板",
      area: "岐阜羽島駅",
      hook: "岐阜なのにハワイ？",
      story: "岐阜羽島駅に差しかかるA席側、ホームの向こうに「MaHaLo」の大きな文字が現れます。マハロは、羽島市に本社を置く高陽社が販売する、ハワイ島コナ沖で取水した海洋深層水の商品名です。海から遠い岐阜の田園に突然ハワイ語が現れるように見えて、実は販売元のお膝元。ホーム、線路、空と一緒に一枚の景色へ入るので、通過の短さに比べて強く印象に残ります。",
    },
    en: {
      name: "Mahalo Sign at Gifu-Hashima",
      area: "Gifu-Hashima Station",
      hook: "Hawaiʻi in inland Gifu?",
      story: "At Gifu-Hashima, large letters reading 'MaHaLo' appear beyond the platform on the Seat A side. Mahalo is the name of deep-ocean water drawn off Kona, Hawaiʻi, and sold by Koyo-sha, whose headquarters are in Hashima. It seems like Hawaiian suddenly appearing in inland Gifu, but this is the seller's home ground. Platform, tracks, sky, and billboard enter one frame, making it memorable despite the brief passage.",
    },
    pageTitle: {
      ja: "岐阜羽島に立つマハロの巨大看板｜岐阜なのにハワイ？ | 新幹線の窓",
      en: "Mahalo's Giant Sign at Gifu-Hashima | Hawaiʻi in inland Gifu?",
    },
    pageHeading: {
      ja: "岐阜羽島に立つマハロの巨大看板",
      en: "Mahalo's giant sign at Gifu-Hashima",
    },
    pageHeadingChunks: {
      ja: ["岐阜羽島に立つ", "マハロの巨大看板"],
      en: ["Mahalo's giant sign", "at Gifu-Hashima"],
    },
    metaDescription: {
      ja: "岐阜羽島駅を通過するとき、A席側のホーム越しに見える海洋深層水マハロの大きな看板を紹介。岐阜羽島の会社が扱う水のブランドと、駅の景色に残る理由をたどります。",
      en: "As the Shinkansen passes Gifu-Hashima, Mahalo's large deep-ocean-water sign appears beyond the Seat A platform. Learn about the water brand handled in Gifu-Hashima and why this station view stays with you.",
    },
    sectionHeading: {
      ja: "岐阜なのにハワイ？ 巨大看板の正体",
      en: "Hawaiʻi in inland Gifu? The giant sign explained",
    },
    pageStory: {
      ja: "岐阜羽島駅を通過するA席側の車窓に、海洋深層水を掲げるMaHaLoの大きな看板があります。商品はハワイ島コナ沖で取水され、高陽社が2003年から販売しているものです。高陽社は1998年に本社を羽島へ移しており、海から遠い新幹線駅のホーム越しにハワイ語と深海の水が現れる意外さは、まさに販売元のお膝元だからこそ生まれた景色です。",
      en: "On the Seat A side as the train passes Gifu-Hashima, a large MaHaLo sign promotes deep-ocean water. The water is drawn off Kona, Hawaiʻi, and has been sold by Koyo-sha since 2003. The company moved its headquarters to Hashima in 1998, so this surprising collision of Hawaiian, deep-ocean water, and an inland Shinkansen platform exists precisely in the seller's home town.",
    },
    explainer: {
      heading: { ja: "海から遠い岐阜羽島に、なぜ海洋深層水？", en: "Why deep-ocean water in inland Gifu-Hashima?" },
      ja: [
        "MaHaLo（マハロ）は、ハワイ島コナ沖で取水する海洋深層水の商品名です。「Mahalo」はハワイ語で感謝を表す言葉として知られます。岐阜の田園にハワイ語が立つように見えて、販売する高陽社は羽島市に本社を置きます。看板は、遠い海の水と地元企業を一瞬でつなぐ目印です。",
        "高陽社は1972年に東京で創業し、1994年に羽島市へ研修センターを開き、1996年にホテルKOYO、1998年に本社を移しました。2003年にMaHaLoの販売を始めています。巨大な看板は、商品を説明するより先に「羽島に高陽社がある」と伝える、販売元の沿線サインでもあります。",
        "高陽社の2011年の広報誌には、岐阜羽島駅前の写真とともに「車窓からの景色が、この水との出会いでした。」というコピーが載っています。つまり、この看板はたまたま線路際にあるのではなく、新幹線の車窓で見つけられることを会社自身が表現に取り込んできたものです。",
        "新幹線からは小さな説明文を読む余裕がありません。だから沿線には、727のように商品名や会社名だけを極端に大きく掲げる野立て看板が残ります。MaHaLoの大きさも、時速200km超で通過する乗客へのメッセージ。ホーム越しに大きな文字だけをまず見つければ、この広告の設計そのものを体験できます。",
      ],
      en: [
        "MaHaLo is the name of deep-ocean water drawn off Kona, Hawaiʻi. 'Mahalo' is widely known as a Hawaiian word expressing thanks. The sign looks like Hawaii has appeared in the Gifu countryside, but Koyo-sha, the seller, is headquartered in Hashima. It connects a faraway ocean with a local company in a single glance.",
        "Koyo-sha was founded in Tokyo in 1972, opened a training centre in Hashima in 1994 and Hotel KOYO in 1996, moved its headquarters there in 1998, and began selling MaHaLo in 2003. The giant lettering works as a trackside marker for the company behind the product before it explains the product itself.",
        "A 2011 Koyo-sha magazine placed a Gifu-Hashima station image with the line, 'The view from the train window was our encounter with this water.' The billboard is therefore not merely next to the railway: being discovered from the Shinkansen window has been part of the company's own expression.",
        "At Shinkansen speed, small explanatory copy cannot work. That is why trackside billboards such as 727 reduce themselves to enormous product or company names. MaHaLo's scale is itself a message designed for a passing train — find the letters first, then notice the advertising logic behind them.",
      ],
    },
    guideHighlight: {
      ja: "岐阜羽島駅に近づいたら、A席側のホーム越しを見てください。海洋深層水のマハロ看板は、文字を読むより先に、駅の景色の中に現れる大きさと色で見つけます。",
      en: "As the train reaches Gifu-Hashima, look beyond the Seat A platform. Find Mahalo's deep-ocean-water sign by its scale and color in the station view rather than trying to read every word.",
    },
    // 暫定値: 写真・GPX照合による目安。実車校正待ち。
    minutesFromTokyo: 102, side: "A", category: "curious", confidence: "verified", durationSec: 5, spotting: "moderate", visibleWhenCloudy: true, scene: "solar",
    image: "images/20260816_gifu_hashima_mahalo_1_michikusa.jpg",
    photoCredit: {
      ja: "michikusa", en: "michikusa",
      note: { ja: "岐阜羽島駅のホーム越しに見えるマハロ看板", en: "Mahalo's sign beyond the Gifu-Hashima platform" },
    },
    photos: [
      {
        src: "images/20260816_gifu_hashima_mahalo_2_michikusa.jpg",
        alt: { ja: "岐阜羽島駅のホームとマハロ看板", en: "The Gifu-Hashima platform and Mahalo sign" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-16",
        note: { ja: "印象に残るメッセージが、ホーム越しに見える", en: "A memorable message appears beyond the platform" },
      },
      {
        src: "images/20260906_gifu_hashima_station_michikusa.jpg",
        alt: { ja: "新幹線の車窓から見た岐阜羽島駅のホームと駅前", en: "Gifu-Hashima platform and station area from the Shinkansen window" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-06",
        note: { ja: "ホーム越しに巨大看板を探す、岐阜羽島駅の車窓", en: "The Gifu-Hashima station view where the giant billboards appear beyond the platform" },
      },
      {
        src: "images/20260904_gifu_hashima_mahalo_michikusa.jpg",
        alt: { ja: "岐阜羽島駅付近に見えるマハロ看板", en: "The Mahalo sign near Gifu-Hashima Station" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-04",
        note: { ja: "車窓に流れる「こんなおいしい水があったのだろうか？」", en: "The sign asks, “Could there be water this delicious?”" },
      },
    ],
    media: {
      heading: { ja: "動画で見る岐阜羽島のマハロ看板", en: "Mahalo at Gifu-Hashima in motion" },
      description: { ja: "岐阜羽島駅のホーム越しに現れるマハロ看板を、車窓動画で見られます。", en: "See Mahalo's sign appear beyond the Gifu-Hashima platform from the train window." },
      videos: [
        {
          kind: "youtube", id: "GS40hAunYHs",
          title: { ja: "岐阜羽島のマハロ看板", en: "Mahalo sign at Gifu-Hashima" },
          url: "https://www.youtube.com/watch?v=GS40hAunYHs",
        },
      ],
      platformNote: { ja: "動画はYouTubeの公式埋め込みを利用しています。", en: "This video uses the official YouTube embed." },
    },
    references: [
      {
        label: { ja: "Wikipedia: 海洋深層水", en: "Wikipedia: Deep ocean water" },
        url: {
          ja: "https://ja.wikipedia.org/wiki/%E6%B5%B7%E6%B4%8B%E6%B7%B1%E5%B1%A4%E6%B0%B4",
          en: "https://en.wikipedia.org/wiki/Deep_ocean_water",
        },
      },
    ],
    map: { lat: 35.31579561, lng: 136.68565144, ja: "岐阜羽島駅 車窓の目安位置", en: "Approximate viewing location at Gifu-Hashima" },
    // 下りは岐阜羽島の到着前（東京側）に見える（2026-09-19会長の実車確認）。駅中心から東京側へ約300mの線路上
    viewpoint: { lat: 35.314097, lng: 136.687589 },
  },
  {
    id: "gifu-castle",
    // 岐阜羽島の先から長良川を越えた安八付近まで、金華山と天守を探す目安。
    viewingWindow: {
      west: [
        { lat: 35.32094, lng: 136.67975, label: { ja: "岐阜羽島駅西", en: "West of Gifu-Hashima",
          translations: { "zh-Hant": "岐阜羽島站西側", "fr": "À l’ouest de Gifu-Hashima", "de": "Westlich von Gifu-Hashima", "es": "Al oeste de Gifu-Hashima", "zh-Hans": "岐阜羽岛站西侧", "ko": "기후하시마역 서쪽", "it": "A ovest di Gifu-Hashima", "th": "ทางตะวันตกของสถานีกิฟุฮาชิมะ" } } },
        { lat: 35.33292, lng: 136.66565, label: { ja: "安八付近", en: "Anpachi area",
          translations: { "zh-Hant": "安八附近", "fr": "Près d’Anpachi", "de": "Bei Anpachi", "es": "Cerca de Anpachi", "zh-Hans": "安八附近", "ko": "안파치 부근", "it": "Nei pressi di Anpachi", "th": "ใกล้อันปาจิ" } } },
      ],
    },
    icon: "🏯",
    ja: { name: "岐阜城", area: "岐阜羽島 → 米原", hook: "山の上に、小さな城。", story: "岐阜羽島の駅にさしかかるあたりで、E席側の遠くに金華山（標高329m）が見えることがあります。大阪方面から来る場合は、岐阜羽島に着く1〜2分前がいちばんよく見え、このとき金華山はほぼ真横に来ます。その山頂に立つのが岐阜城。かつて斎藤道三が居城とし、のちに織田信長がこの城を落として「岐阜」と改名、「天下布武」の朱印を用い始めた地です。線路からは15kmほど離れているため、山頂の小さな天守を車窓で見つけるには晴れた日と少しの集中力が必要。写真では橋の向こう、金華山の頂に小さく見える白い点を探してください。" },
    en: { name: "Gifu Castle", area: "Gifu-Hashima → Maibara", hook: "A tiny castle on a mountain.", story: "As the train approaches Gifu-Hashima, Mt. Kinka (329 m) may be visible far away on the Seat E side. Coming from Osaka, the best moment is one to two minutes before reaching Gifu-Hashima, when the mountain sits almost directly abeam. Gifu Castle sits on its summit. This was once the mountaintop stronghold of Saito Dosan, later captured by Oda Nobunaga — who renamed the town Gifu and began using his famous 'Tenka Fubu' seal from here. The castle lies about 15 km from the Shinkansen line, so spotting the tiny keep takes a clear day and a focused eye. In the Shinkansen photo, look beyond the bridge for the tiny white dot on top of Mt. Kinka." },
    pageTitle: {
      ja: "新幹線から見える岐阜城｜金華山の山頂に立つ信長ゆかりの城 | 新幹線の窓",
      en: "Gifu Castle from the Shinkansen | Nobunaga's Mountaintop Fortress on Mt. Kinka",
    },
    pageHeading: {
      ja: "遠くの山頂に、岐阜城——信長が「天下布武」を掲げた城",
      en: "Gifu Castle on Mt. Kinka: where Nobunaga raised 'Tenka Fubu'",
    },
    pageHeadingChunks: {
      ja: ["遠くの山頂に、岐阜城——", "信長が「天下布武」を掲げた城"],
      en: ["Gifu Castle on Mt. Kinka:", "where Nobunaga raised 'Tenka Fubu'"],
    },
    metaDescription: {
      ja: "岐阜羽島から米原へ向かう区間で、遠くのE席側に見える金華山山頂の小さな天守が岐阜城。斎藤道三、織田信長、天下布武の背景を、車窓での見つけ方と合わせて紹介します。",
      en: "Between Gifu-Hashima and Maibara, a tiny keep atop distant Mt. Kinka on the Seat E side is Gifu Castle. Learn about Saito Dosan, Oda Nobunaga, and the 'Tenka Fubu' seal — and how to find the castle from the Shinkansen window.",
    },
    sectionHeading: {
      ja: "岐阜城とは？なぜ有名？",
      en: "What is Gifu Castle and why is it famous?",
    },
    pageStory: {
      ja: "岐阜城は、長良川のほとりにそびえる金華山（旧名・稲葉山）の山頂に立つ山城です。鎌倉時代の砦を起源とし、戦国期には「美濃の蝮」と恐れられた斎藤道三が本拠として整えました。1567年、隣国尾張の織田信長がこの稲葉山城を攻略。地名を「岐阜」と改め、この城を新たな本拠として天下統一への足場としました。信長がこの時期から用い始めた「天下布武（てんかふぶ）」の朱印は、日本史のターニングポイントの象徴として広く知られています。江戸初期に廃城となりましたが、金華山と岐阜城のシルエットは、いまも岐阜市街のランドマークです。",
      en: "Gifu Castle stands on the summit of Mt. Kinka (formerly Mt. Inaba), rising sharply beside the Nagara River. Its origins trace back to a Kamakura-era fortress; in the Sengoku era Saito Dosan, feared as the 'Viper of Mino,' developed it into his main stronghold. In 1567, Oda Nobunaga of neighboring Owari captured Inabayama Castle, renamed the town 'Gifu' and made this his base for national unification. The 'Tenka Fubu' (rule the realm through military force) seal he began using around this time is one of Japanese history's most iconic emblems. Though the castle was decommissioned in the early Edo period, the silhouette of Mt. Kinka and its hilltop keep remains a landmark of the modern city.",
    },
    explainer: {
      heading: { ja: "今見える天守と、車窓での探し方", en: "The keep you see today, and how to find it" },
      ja: [
        "現在の天守は1956年（昭和31年）に鉄筋コンクリートで再建された模擬天守で、内部は資料館・展望台になっています。史実の外観そのままではありませんが、金華山山頂の位置に立つ姿は「岐阜城といえばこれ」というイメージを長く担ってきました。麓の岐阜公園から山頂まではロープウェイで結ばれ、天守からは濃尾平野・木曽三川・伊吹山まで一望できます。",
        "新幹線車窓では、岐阜羽島の駅に近いあたりで、E席側の北の方角に金華山を探すことになります。大阪方面からなら岐阜羽島に着く1〜2分前が最良です。山頂に立つ天守は非常に小さく見え、周囲の建物や霞、季節の空気に埋もれやすいので、まずは「三角形に近い低い山」を見つけ、その頂に小さな白い点を探すつもりで眺めるのがコツです。曇りや黄砂・霞がある日は、山そのものはうっすら見えても天守までは判別できないことが多いです。",
        "本来は東海道本線側や、名鉄各務原線側から近く見えます。ページ内には、参考としてJR在来線側から大きく捉えた写真も添えています。新幹線からはそれよりずっと小さく、橋や市街地の向こうに見える点のような天守を探す感覚です。実際に「大きく見える岐阜城」を楽しみたい場合は、乗り継ぎで訪れる価値がある城です。",
      ],
      en: [
        "The keep you see today was rebuilt in 1956 in reinforced concrete as a modern reconstruction, housing a small museum and observation deck. It is not a faithful restoration, but its position on Mt. Kinka has long defined the popular image of Gifu Castle. A ropeway from Gifu Park at the foot of the mountain runs to the summit, from which the Nobi Plain, the Kiso Three Rivers and even Mt. Ibuki come into view.",
        "From the Shinkansen, look northward from the Seat E side for Mt. Kinka as the train nears Gifu-Hashima. Coming from Osaka, the best moment is one to two minutes before the station. The hilltop keep appears very small and blends easily into buildings, haze, or seasonal air. Look first for a low, near-triangular mountain, then a small white dot at its top. On cloudy, hazy or yellow-dust days, even a visible mountain may not reveal the keep itself.",
        "The castle is much more prominent from the Tokaido Main Line, other JR conventional lines, and the Meitetsu Kakamigahara Line. This page also includes a reference photo from those closer directions. From the Shinkansen it is much smaller: look for a dot-like keep beyond the bridge and the city. If you want to see Gifu Castle up close, it is well worth a connecting trip.",
      ],
    },
    guideHighlight: {
      ja: "岐阜羽島に近いあたりで、E席側の北にある一番目立つ低い山を探してください。三角に近いシルエットの頂に、白い点のような天守が見えたらそれが岐阜城です。晴天・冬から早春・朝の時間帯が特に見つけやすくなります。",
      en: "As the train nears Gifu-Hashima, look northward on the Seat E side for the most prominent low mountain. If you can pick out a white dot at the top of its near-triangular silhouette, that is Gifu Castle. Clear days, winter to early spring, and morning light give the best chance.",
    },
    minutesFromTokyo: 103, side: "E", category: "curious", confidence: "source-backed", durationSec: 8, spotting: "hard", scene: "castle",
    image: "images/20260712_gifu_castle_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-07-12", note: { ja: "橋の向こう、金華山の上に小さく写る岐阜城", en: "Gifu Castle appears as a tiny speck on Mt. Kinka beyond the bridge." } },
    photos: [
      {
        src: "images/20170307_gifu_castle_zusshi.jpg",
        alt: { ja: "新幹線から遠くに見える岐阜城", en: "Gifu Castle seen in the distance from the Shinkansen" },
        credit: { ja: "ずっしー。氏", en: "Zusshi" },
        sourceUrl: "https://ameblo.jp/ginga03142008/entry-12251601639.html",
        date: "2017-03-07",
        note: { ja: "晴れた日の新幹線車窓。山頂の小さな天守を探す写真", en: "A clear-day Shinkansen view; look for the tiny keep on the summit." },
      },
      {
        src: "images/20250927_gifu_castle_letus10.jpg",
        role: "reference",
        heading: { ja: "参考: 在来線側から近く見る岐阜城", en: "Reference: Gifu Castle from a closer conventional-line view" },
        intro: {
          ja: "岐阜城は新幹線からはかなり遠く、小さな点のように見えます。下の写真は参考として、JR在来線側から近く見たときの岐阜城です。新幹線車窓で探す対象がどの山・どの建物かを確かめるために添えています。",
          en: "Gifu Castle is very far from the Shinkansen and appears only as a small speck. The photo below is a closer reference view from a JR conventional-line direction, included to show which mountain and keep you are trying to identify.",
        },
        alt: { ja: "在来線側から近く見た岐阜城", en: "Gifu Castle seen closer from a conventional-line direction" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/518296647.html",
        caption: { ja: "新幹線車窓写真ではなく、場所の理解を助けるための参考写真です。", en: "This is a reference image for orientation, not a Shinkansen-window photo." },
      },
      {
        src: "images/20250927_gifu_castle_2_letus10.jpg",
        role: "reference",
        alt: { ja: "JR在来線側から見た岐阜城", en: "Gifu Castle seen from a JR conventional-line direction" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/518296647.html",
      },
    ],
    media: {
      heading: { ja: "動画で見る岐阜城", en: "Gifu Castle in motion" },
      description: { ja: "金華山の頂に小さく見える天守を、動画でも確かめられます。動画中に流れる車内放送はディズニー新幹線仕様です。", en: "See the tiny keep on the summit of Mt. Kinka in motion. The onboard announcement heard in this video is the Disney Shinkansen version." },
      videos: [
        {
          kind: "youtube",
          id: "Tv_x-cJiPYc",
          title: { ja: "岐阜城とディズニー新幹線の車内放送", en: "Gifu Castle, with the Disney Shinkansen announcement" },
          url: "https://www.youtube.com/watch?v=Tv_x-cJiPYc",
        },
      ],
    },
    references: [REFERENCES.gifuCastleOfficial, REFERENCES.zusshiCastleBlog, REFERENCES.gifuCastleBlog],
    map: { lat: 35.4339, lng: 136.7824, ja: "岐阜城 金華山", en: "Gifu Castle Mt. Kinka" },
    viewpoint: { lat: 35.32789, lng: 136.671764 },
  },
  {
    id: "kinshozan",
    // 9/30下り、8/16上りの映像から、白い採掘面を追いやすい範囲を採用。
    viewingWindow: {
      west: [
        { lat: 35.34857, lng: 136.59114, label: { ja: "大垣付近", en: "Ogaki area",
          translations: { "zh-Hant": "大垣附近", "fr": "Près d’Ogaki", "de": "Bei Ogaki", "es": "Cerca de Ōgaki", "zh-Hans": "大垣附近", "ko": "오가키 부근", "it": "Nei pressi di Ōgaki", "th": "ใกล้โองากิ" } } },
        { lat: 35.35259, lng: 136.55045, label: { ja: "垂井寄り", en: "Tarui side",
          translations: { "zh-Hant": "垂井一側", "fr": "Côté Tarui", "de": "Auf der Tarui-Seite", "es": "Por el lado de Tarui", "zh-Hans": "垂井一侧", "ko": "타루이 쪽", "it": "Lato Tarui", "th": "ฝั่งทารุอิ" } } },
      ],
      east: [
        { lat: 35.36073, lng: 136.53667, label: { ja: "垂井寄り", en: "Tarui side",
          translations: { "zh-Hant": "垂井一側", "fr": "Côté Tarui", "de": "Auf der Tarui-Seite", "es": "Por el lado de Tarui", "zh-Hans": "垂井一侧", "ko": "타루이 쪽", "it": "Lato Tarui", "th": "ฝั่งทารุอิ" } } },
        { lat: 35.34883, lng: 136.58425, label: { ja: "大垣付近", en: "Ogaki area",
          translations: { "zh-Hant": "大垣附近", "fr": "Près d’Ogaki", "de": "Bei Ogaki", "es": "Cerca de Ōgaki", "zh-Hans": "大垣附近", "ko": "오가키 부근", "it": "Nei pressi di Ōgaki", "th": "ใกล้โองากิ" } } },
      ],
    },
    icon: "⛏️",
    ja: { name: "金生山", area: "岐阜羽島 → 米原（大垣付近）", hook: "あの切り取られた山は何？", story: "岐阜羽島を過ぎて大垣へ向かうころ、E席側の遠くに、まるでナイフで斜めに切り落としたような山肌がむき出しになった山が見えます。これが金生山（きんしょうざん）。全体が石灰岩でできていて、江戸時代から採掘が続き、大正から昭和の鉄道開通で本格的な鉱山になりました。もともとは複数の峰が連なる丘陵で、最高地点は217mほど。「岐阜のピラミッド」と呼ばれた四角錐は、この山のもとの形ではなく、石灰岩を切り出した採掘の結果として現れた姿です。その頂も今は失われ、白い階段状の岩肌がむき出しの、独特の景観になっています。" },
    en: { name: "Mt. Kinsho", area: "Gifu-Hashima → Maibara, near Ogaki", hook: "What is that carved-away mountain?", story: "After Gifu-Hashima, on the way to Ogaki, a mountain that looks as if it has been sliced diagonally with a knife appears far off on the Seat E side. This is Mt. Kinsho, a hill made almost entirely of limestone, quarried since the Edo period and worked as a full industrial mine once the railways arrived in 1919 and 1928. It was originally a ridge of several summits, the highest about 217 metres. The square pyramid once nicknamed the 'Gifu Pyramid' was never the mountain's natural shape — it was cut out by quarrying. That peak has since gone too, leaving the stepped, chalk-white rock faces that make first-time viewers ask: what am I looking at?" },
    pageTitle: {
      ja: "新幹線から見える「削られた山」は何？大垣・金生山の正体 | 新幹線の窓",
      en: "What Is That Quarried White Mountain near Ogaki? Mt. Kinsho | Shinkansen Window",
    },
    pageHeading: {
      ja: "白く削られたあの山は何？——大垣の金生山",
      en: "What is that pale, carved-away mountain? Mt. Kinsho at Ogaki",
    },
    pageHeadingChunks: {
      ja: ["白く削られた", "あの山は何？——", "大垣の金生山"],
      en: ["What is that pale, carved-away mountain?", "Mt. Kinsho at Ogaki"],
    },
    metaDescription: {
      ja: "岐阜羽島から米原へ向かう区間、大垣付近で新幹線のE席側に見える白く削り取られた山は金生山。「岐阜のピラミッド」と呼ばれた四角錐が採掘で生まれ、やがて失われた経緯と、その独特の景観を解説します。",
      en: "The bright, quarried mountain seen from Seat E after Gifu-Hashima near Ogaki is Mt. Kinsho. Its 'Gifu Pyramid' shape was created by limestone quarrying, not by nature, and has since been mined away. Learn what it is and why it looks the way it does today.",
    },
    sectionHeading: {
      ja: "あの切り取られた白い山は何？",
      en: "What is that pale, carved-away mountain?",
    },
    pageStory: {
      ja: "初めて新幹線の車窓から金生山を見ると、多くの人が「あの山、山頂が階段状にえぐれてる。何？」と感じます。それはあなただけの感想ではなく、この山を写した写真がSNSでも「なんだこの山」「削られすぎ」と繰り返し話題になっています。名前の「金生山」を知って調べる人よりも、白く削られた奇妙な山肌を見て後から正体を探す人のほうが多いかもしれません。答えは、大垣市赤坂町にある石灰岩の丘陵で、採掘前の最高地点は217mほどでした。日本でも屈指の高純度石灰岩と大理石を産出する鉱山として、江戸時代から現代まで採掘が続いてきた場所です。",
      en: "First-time riders often react to Mt. Kinsho with a simple question: 'That mountain — its summit is scooped out in steps. What is it?' You are not alone in that reaction; photos of this hill regularly circulate online with reactions like 'what is that mountain' or 'quarried too much.' More people probably arrive at the name by searching for 'strange white mountain visible from the Shinkansen' than by knowing the name Mt. Kinsho in advance. The answer: a limestone hill in Akasaka, Ogaki City, whose highest point stood about 217 metres before quarrying — one of Japan's foremost sources of high-purity limestone and marble, worked continuously from the Edo period to today.",
    },
    explainer: {
      heading: { ja: "「岐阜のピラミッド」はどこへ？", en: "Where did the 'Gifu Pyramid' go?" },
      ja: [
        "「岐阜のピラミッド」と呼ばれた四角錐は、金生山のもとの形ではありません。採掘前の金生山は東西約1km・南北約2kmの丘陵で、更紗山（217m）・愛宕山（217.1m）・月見山（130m）・花岡山（115m）といった複数の峰を持っていました。整った四角錐は、石灰岩を棚田状に切り出していく採掘の結果として現れた人工的な形です。主成分の石灰岩と大理石はセメント・製鉄用フラックス・化学工業の原料として重要で、採掘は江戸時代に始まり、1919年の美濃赤坂線と1928年の西濃鉄道の開通で本格化しました。2022年には山頂部の採掘も始まり、かつての峰はほぼ失われて、今は明星輪寺のある南東部が残るのみです。",
        "地質的にはさらに古い物語も抱えています。金生山の石灰岩層は約2億6千万年前のペルム紀の海で堆積したもので、ウミユリ・フズリナ・大型の巻貝など海の生き物の化石が豊富に含まれます。大垣市赤坂町には、これらの化石を集めた「金生山化石館」があり、削られていく山が同時に「化石の宝庫」でもあることを伝えています。",
        "つまり金生山は、単に「削られている山」ではなく、日本の産業を支え続けている石灰岩鉱山であり、太古の海を今に伝える化石の山でもあります。車窓の白い岩肌の向こうには、これから先も景観が少しずつ変わっていくという、進行中の物語が広がっています。",
      ],
      en: [
        "The square pyramid known as the 'Gifu Pyramid' was not Mt. Kinsho's original shape. Before quarrying, Mt. Kinsho was a hill roughly 1 km east to west and 2 km north to south, with several summits: Sarasa-yama (217 m), Atago-yama (217.1 m), Tsukimi-yama (130 m) and Hanaoka-yama (115 m). The neat pyramid form was an artificial result of cutting the limestone away in terraced benches. Its limestone and marble are important raw materials for cement, ironmaking flux and chemicals; quarrying began in the Edo period and industrialised once the Mino-Akasaka Line opened in 1919 and the Seino Railway in 1928. Summit-level quarrying began in 2022, and the former peaks are now almost entirely gone — only the south-eastern part, where Myoshorin-ji temple stands, remains.",
        "Geologically, there is a much older story too. The limestone layers of Mt. Kinsho were laid down in a shallow sea about 260 million years ago in the Permian period, and are rich in fossils of crinoids, fusulinids and large sea snails. In Akasaka, Ogaki, the Kinshozan Fossil Museum displays these fossils, reminding visitors that a mountain being quarried away is also a treasure house of ancient life.",
        "So Mt. Kinsho is not just a 'quarried mountain.' It is an active limestone mine that continues to underpin Japanese industry, and simultaneously a witness to a Permian-era sea. Behind the white rock face beyond the window is an ongoing story: the landscape here will keep changing over time.",
      ],
    },
    guideHighlight: {
      ja: "大垣付近を通るあたりで、E席側の遠くに「山頂だけ白く階段状に削られた低い山」を探してください。周囲の山と違って明らかに人の手が入った形なので、一度覚えると次からすぐ見つけられます。頂が消えていく途中の景色を見ている、という視点で眺めると印象がまた変わります。",
      en: "Around Ogaki, look far off on the Seat E side for a 'low mountain with its top scooped away in bright, stepped layers.' Its clearly man-shaped profile makes it easy to recognize once you know what to look for. Watching it as a mountain still in the process of being reshaped changes how the view lands.",
    },
    minutesFromTokyo: 106, side: "E", category: "notable", confidence: "verified", durationSec: 15, spotting: "easy", visibleWhenCloudy: true, scene: "mountain",
    image: "images/20260704_kinshozan_michikusa.jpg",
    photoCredit: {
      ja: "michikusa",
      en: "michikusa",
      date: "2026-07-04",
      note: { ja: "のぞみ27号、東京11:12発、13:00撮影", en: "Nozomi 27, departed Tokyo at 11:12, photographed at 13:00." },
    },
    photos: [
      {
        src: "images/20260712_kinshozan_michikusa.jpg",
        alt: { ja: "新幹線のE席側から見える金生山の白い採掘面", en: "The pale quarried face of Mt. Kinsho from Seat E" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "遠景でも白く削られた山肌が目印", en: "Even from a distance, the pale quarried slope is the marker." },
      },
    ],
    references: [REFERENCES.kinshozanWiki, REFERENCES.ogakiKinshozan, REFERENCES.ogakiKinshozanFossil, REFERENCES.kinshozanChunichi],
    map: { lat: 35.405612, lng: 136.57348, ja: "金生山 大垣", en: "Mt. Kinsho Ogaki" },
    viewpoint: { lat: 35.349235976987565, lng: 136.57673468445847 },
  },
  {
    "id": "sekigahara-battlefield",
    "ja": {
      "name": "関ケ原古戦場",
      "area": "岐阜羽島〜米原・関ケ原",
      "hook": "山裾の六文字に、歴史が重なる。",
      "story": "山裾に並ぶ「古戦場 関ケ原」の六文字。東西の交通が集まるこの町は、1600年の関ケ原の戦いの舞台です。"
    },
    "pageTitle": {
      "ja": "新幹線から見える関ケ原古戦場の看板｜天下分け目の地をE席から",
      "en": "Sekigahara Battlefield from the Shinkansen | Seat E and the Battle of 1600"
    },
    "pageHeading": {
      "ja": "関ケ原古戦場",
      "en": "Sekigahara Battlefield"
    },
    "metaDescription": {
      "ja": "東海道新幹線のE席側、山裾に並ぶ「古戦場 関ケ原」の白い看板。写真で目印を知り、合戦と街道の歴史、関ケ原駅から訪ねる古戦場へ旅をつなぐ。",
      "en": "Look for the white Sekigahara battlefield signs from Seat E. Discover how the battle of 1600 led toward Tokugawa rule, then connect the view with Sawayama Castle Ruins."
    },
    "sectionHeading": {
      "ja": "なぜ、この町が歴史の舞台に？",
      "en": "Why this battle changed Japan"
    },
    "pageStory": {
      "ja": "関ケ原は、山々の間に東西の道が集まる町です。1600年、徳川家康の東軍と、石田三成らの西軍が戦った関ケ原の戦いの舞台となりました。東軍の勝利は、徳川家康の覇権を決定づける大きな節目です。\n\n古代には不破関が置かれ、江戸時代には中山道に北国街道や伊勢街道が交差しました。いまは東海道本線や東海道新幹線、幹線道路が通ります。車窓に近づく山並みを眺めると、人や道が集まってきた土地の姿に気づけます。",
      "en": "On 21 October 1600, armies met at Sekigahara, a narrow passage between the mountains of central Japan. Tokugawa Ieyasu’s Eastern Army defeated a Western coalition that included Ishida Mitsunari. Their struggle followed the death of Toyotomi Hideyoshi, the ruler who had brought much of a divided Japan under his control. The stakes were far greater than possession of this quiet valley.\n\nVictory gave Ieyasu a decisive advantage over his rivals. In 1603 he became shogun and established his government in Edo, now Tokyo. The Tokugawa family would govern Japan for more than 250 years. Sekigahara was a major step toward that long period of rule, rather than an instant end to every conflict: the Toyotomi family’s final defeat at Osaka came in 1615.\n\nThe geography helps make sense of the history. Routes linking eastern and western Japan converge between these hills. Armies once needed to control this corridor; today railways and roads carry travelers through it. From the Shinkansen, the houses and fields are peaceful, but the nearby slopes give a sense of the terrain on which a struggle over Japan’s future unfolded."
    },
    "explainer": {
      "heading": {
        "ja": "山裾に並ぶ「古戦場 関ケ原」",
        "en": "Find the six white panels above the rooftops"
      },
      "ja": [
        "目印は、集落の屋根より少し上に並ぶ六枚の白い看板。「古・戦・場・関・ケ・原」の文字が、一文字ずつ掲げられています。家や電柱を追うより、その奥の山裾へ目を向けると探しやすくなります。",
        "看板の周囲には、田畑、集落、山並みが重なります。写真を切り替えると、文字がはっきり見える一枚と、周辺の地形が広がる一枚を見比べられます。山並みの写真は関ケ原周辺の車窓で、個々の陣跡の場所を示すものではありません。",
        "関ケ原古戦場は一つの石碑や建物だけではなく、決戦地や武将の陣跡が点在する土地です。車窓の看板を見つける楽しさと、現地で史跡を歩く楽しさを、次の鉄道旅につなげてみてください。"
      ],
      "en": [
        "Look beyond the houses toward the foot of the wooded hillside. Six separate white panels carry the characters 古・戦・場・関・ケ・原: “Sekigahara battlefield.” The letters are easier to recognize when you look above the roofs rather than follow the passing utility poles.",
        "Switch between the photographs to compare a clear view of the signs, the surrounding hills and fields, and an earlier distant view. The landscape photograph shows the Sekigahara area; it does not identify an individual commander’s camp.",
        "The battlefield is a landscape with several historic sites, rather than one building or monument. The signs seen from the train are an introduction to the area. The Battle Site Memorial and the camp at Mount Sasao are separate places to visit on foot."
      ]
    },
    "routeNote": {
      "ja": "見る側はE席側。岐阜羽島〜米原の関ケ原周辺で、集落の向こう、山裾に並ぶ白い文字を探してください。東京方面へ向かう場合も同じE席側です。",
      "en": "Watch the Seat E side around Sekigahara, between Gifu-Hashima and Maibara. Seat E is on your right toward Shin-Osaka and on your left toward Tokyo. Look above the houses for white panels at the foot of the hillside."
    },
    "guideHighlight": {
      "ja": "見える時間は10数秒ほどが目安です。手前の家並みより少し上、山裾に並ぶ六枚の白い看板を探し、背後の山と田畑も一緒に眺めてみてください。",
      "en": "The view lasts roughly 10–20 seconds. Look above the nearby roofs toward the white hillside signs, and enjoy the surrounding fields and mountains too."
    },
    "pageFacts": {
      "side": {
        "ja": "E席・山側",
        "en": "Seat E · mountain side"
      },
      "timing": {
        "ja": "関ケ原を通るころ",
        "en": "As you pass Sekigahara"
      },
      "visibilityNote": {
        "ja": "車窓での観察による目安。列車の速度や遮蔽物で変わります。",
        "en": "An approximate viewing window observed from the train. Speed and obstructions can affect it."
      }
    },
    "side": "E",
    "category": "notable",
    "durationSec": 15,
    "scene": "hills",
    "image": "images/20261103_sekigahara-sign_michikusa_28986.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "date": "2026-11-03",
      "note": {
        "ja": "山裾に一文字ずつ並ぶ「古戦場 関ケ原」の看板。新幹線のE席側から。",
        "en": "The six white Sekigahara battlefield signs above the rooftops, photographed from the Seat E side."
      },
      "en": "michikusa"
    },
    "photos": [
      {
        "src": "images/20261103_sekigahara-landscape_michikusa_45599.jpg",
        "alt": {
          "ja": "関ケ原周辺の山並みと田畑、手前の建物をE席側の窓から眺める",
          "en": "Fields and wooded hills around Sekigahara, photographed from the Seat E side of the train"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-03",
        "note": {
          "ja": "関ケ原周辺の山並みと田畑。同じ動画から切り出した別のカット。",
          "en": "Hills and fields around Sekigahara, in another frame from the same video."
        }
      },
      {
        "src": "images/sekigahara-window-1013-0637.jpg",
        "alt": {
          "ja": "朝の関ケ原の田畑と集落。中央奥の山裾に古戦場の看板が小さく見える",
          "en": "An earlier morning view of Sekigahara, with small white battlefield signs at the foot of the hillside"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "note": {
          "ja": "10月13日 朝6:37の車窓。集落の向こうに看板が小さく見えます。",
          "en": "The train window at 6:37 a.m. on 13 October. The signs appear small beyond the houses."
        }
      }
    ],
    "pageStoryLink": {
      "ja": {
        "route": "sudoori/stories/sekigahara.html",
        "label": "不破関と街道から、関ケ原の町を読む →"
      }
    },
    "pageChapters": [
      {
        "id": "visit",
        "kind": "background",
        "heading": {
          "ja": "次の旅は、関ケ原駅から古戦場へ",
          "en": "Step off the train at Sekigahara"
        },
        "paragraphs": {
          "ja": [
            "現地で歩くなら、JR東海道本線の関ケ原駅へ。米原駅や名古屋方面から在来線で訪ねられます。まず岐阜関ケ原古戦場記念館で合戦と地形の全体像を知り、町へ出るのもおすすめです。5階展望室からは、現在の関ケ原を見渡せます。",
            "笹尾山を背に田園が広がる決戦地には、石碑と徳川家・石田家の家紋入りの旗が立ちます。その北西の笹尾山は石田三成の陣跡。竹矢来や馬防柵が復元され、高い場所から古戦場を見渡せます。公式観光案内では、笹尾山へは駅から北へ徒歩約20分です。",
            "車窓の看板、決戦地、笹尾山の陣跡は、同じ一点を指す案内ではありません。気になった史跡の位置を公式の地図で確かめて、駅からの散策を組み立ててください。記念館の映像展示は事前予約優先で、料金は企画展の期間に変わることがあります。"
          ],
          "en": [
            "For a closer look, take the JR Tokaido Main Line to Sekigahara Station, reached from Maibara or the Nagoya direction. The Gifu Sekigahara Battlefield Memorial Museum is a useful first stop: its exhibitions introduce the battle, and its fifth-floor observation room overlooks the present-day town.",
            "The Battle Site Memorial stands among fields below Mount Sasao. On Mount Sasao, the site of Ishida Mitsunari’s camp, reconstructed defensive fences help visitors picture the terrain. The official sightseeing guide places the hill about a 20-minute walk north of the station.",
            "The hillside signs seen from the Shinkansen, the memorial, and the Mount Sasao camp are separate places. Use the official map to plan your walk. Museum film screenings prioritize advance reservations, and admission prices can change during special exhibitions."
          ]
        }
      },
      {
        "id": "sawayama",
        "kind": "background",
        "heading": {
          "ja": "石田三成をたどる、佐和山城跡へ",
          "en": "Continue Mitsunari’s story at Sawayama"
        },
        "paragraphs": {
          "ja": [
            "関ケ原と佐和山城跡をつなぐ人物が、石田三成です。佐和山城は三成の居城で、関ケ原の戦いに敗れた後に落城しました。現在、山頂に天守や櫓は残っていません。",
            "京都・新大阪方面へ進むなら、米原の先でもE席側へ。佐和山城跡の山と看板を見つけると、戦いの舞台と三成の居城が、ひと続きの鉄道旅につながります。東京方面へ向かう場合は、佐和山から関ケ原へと逆の順にたどります。"
          ],
          "en": [
            "Ishida Mitsunari connects this battlefield with Sawayama Castle Ruins near Hikone. Sawayama was his home castle, and it fell after his defeat at Sekigahara. No keep or turrets survive on the hill today: you are looking for a historic castle site, not a restored castle building.",
            "Traveling west toward Kyoto or Shin-Osaka, keep the same Seat E side in mind after Maibara. The hill and the Sawayama Castle Ruins sign add another chapter to the story you began at Sekigahara. Toward Tokyo, you encounter the two places in reverse order."
          ]
        },
        "link": {
          "route": "spots/sawayama-castle.html",
          "label": {
            "ja": "佐和山城跡の車窓案内を見る →",
            "en": "Find Sawayama Castle Ruins from the train →"
          }
        }
      }
    ],
    "relatedSpotIds": [
      "sawayama-castle",
      "ibuki",
      "solar-ark"
    ],
    "en": {
      "name": "Sekigahara Battlefield",
      "area": "Sekigahara, between Gifu-Hashima and Maibara",
      "hook": "Six signs, a turning point in Japan.",
      "story": "White hillside signs mark Sekigahara, where a battle in 1600 helped Tokugawa Ieyasu establish the dynasty that would govern Japan for more than 250 years."
    },
    "icon": "⚔️",
    "minutesFromTokyo": 107.2,
    "confidence": "verified",
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "map": {
      "lat": 35.37047,
      "lng": 136.46161,
      "ja": "関ケ原古戦場（決戦地）",
      "en": "Sekigahara Battle Site Memorial"
    },
    "viewpoint": {
      "lat": 35.35798629,
      "lng": 136.47255463
    },
    "references": [
      {
        "label": {
          "ja": "関ケ原町歴史民俗学習館｜関ケ原の歴史",
          "en": "Sekigahara History Museum: local history (Japanese)"
        },
        "url": "https://rekimin-sekigahara.jp/main/history/"
      }
    ],
    "pageReferences": [
      {
        "label": {
          "ja": "関ケ原観光ガイド｜決戦地",
          "en": "Official sightseeing guide: Battle Site Memorial (Japanese)"
        },
        "url": "https://www.sekigahara1600.com/spot/kessenchi.html"
      },
      {
        "label": {
          "ja": "関ケ原観光ガイド｜笹尾山・石田三成陣跡",
          "en": "Official sightseeing guide: Mount Sasao and Mitsunari’s camp (Japanese)"
        },
        "url": "https://www.sekigahara1600.com/spot/ishidamitsunarijinato.html"
      },
      {
        "label": {
          "ja": "岐阜関ケ原古戦場記念館｜展示と展望室",
          "en": "Battlefield Memorial Museum: exhibitions and observation room (Japanese)"
        },
        "url": "https://sekigahara.pref.gifu.lg.jp/floor/"
      },
      {
        "label": {
          "ja": "岐阜関ケ原古戦場記念館｜アクセス・ご利用案内",
          "en": "Battlefield Memorial Museum: access and visitor information (Japanese)"
        },
        "url": "https://sekigahara.pref.gifu.lg.jp/guide/"
      },
      {
        "label": {
          "en": "Japan National Tourism Organization: Sekigahara"
        },
        "url": "https://www.japan.travel/en/spot/2341/",
        "languages": [
          "en"
        ]
      },
      {
        "label": {
          "en": "US National Park Service: the Battle of Sekigahara"
        },
        "url": "https://www.nps.gov/articles/000/battle-of-sekigahara.htm",
        "languages": [
          "en"
        ]
      },
      {
        "label": {
          "ja": "彦根市｜佐和山城",
          "en": "Hikone City: Sawayama Castle (Japanese)"
        },
        "url": "https://www.city.hikone.lg.jp/kakuka/kanko_bunka/8/2_2/4587.html"
      },
      {
        "label": {
          "en": "Visit Gifu: why Sekigahara was a turning point"
        },
        "url": "https://visitgifu.com/sekigahara/sekigahara-01/",
        "languages": [
          "en"
        ]
      },
      {
        "label": {
          "ja": "長浜・米原・奥びわ湖観光ガイド｜三成の居城・佐和山城跡",
          "en": "Northern Lake Biwa tourism: Mitsunari’s Sawayama Castle (Japanese)"
        },
        "url": "https://kitabiwako.jp/spot/spot_13822"
      }
    ]
  },
  {
    id: "ibuki",
    icon: "⛰️",
    ja: { name: "伊吹山", area: "岐阜羽島 → 米原", hook: "関ヶ原の空に、雪を戴く名峰。", story: "米原の手前、関ヶ原を抜けたあたりのE席側に、どっしりと横たわる伊吹山（標高1,377m）が現れます。滋賀県と岐阜県の県境にそびえる独立峰で、古事記・日本書紀ではヤマトタケルが荒ぶる神と戦い、命を落とすきっかけとなった山として登場する、日本屈指の由緒ある名山です。冬は日本海側から吹き込む雪雲を受け止め、日本一の積雪記録（11.82m）を持つ豪雪の山でもあります。真冬の白く輝く姿から、春の雪解けで山肌の縞模様が現れる季節、夏の緑、秋の枯れ色まで、季節ごとに大きく表情が変わります。" },
    en: { name: "Mt. Ibuki", area: "Gifu-Hashima → Maibara", hook: "Snow-crowned peak of Sekigahara.", story: "Before Maibara, just past Sekigahara — the plain where the decisive 1600 battle that opened the Tokugawa shogunate was fought — Mt. Ibuki rises massive and low on the Seat E side. This 1,377-meter independent peak on the border of Shiga and Gifu Prefectures is one of Japan's oldest storied mountains: in the Kojiki and Nihon Shoki it appears as the mountain whose enraged deity ultimately caused the death of the legendary prince Yamato Takeru. In winter it catches snow clouds pouring in from the Sea of Japan and still holds Japan's official record for the greatest measured snow depth (11.82 m). Its face changes dramatically with the seasons — from the pure white of midwinter, to the striped bare slopes emerging with the spring thaw, to summer's deep green and autumn's russet." },
    pageTitle: {
      ja: "新幹線から見える伊吹山｜関ヶ原にそびえる雪の名峰 | 新幹線の窓",
      en: "Mt. Ibuki from the Shinkansen | The Snow Mountain above Sekigahara",
    },
    pageHeading: {
      ja: "関ヶ原の車窓を支配する、伊吹山",
      en: "Mt. Ibuki: the mountain that dominates the Sekigahara window",
    },
    pageHeadingChunks: {
      ja: ["関ヶ原の車窓を", "支配する、", "伊吹山"],
      en: ["Mt. Ibuki: the mountain that dominates", "the Sekigahara window"],
    },
    metaDescription: {
      ja: "岐阜羽島から米原へ向かうE席側で大きく見える伊吹山（1,377m）。米原手前ではA席側からも別の角度で探せます。日本武尊の伝説、積雪記録、季節ごとの表情を紹介します。",
      en: "Mt. Ibuki fills the Seat E window between Gifu-Hashima and Maibara. Near Maibara, it can also be spotted from Seat A at a separate point. Explore its legends, snow-depth record and changing seasonal colours.",
    },
    pageFacts: {
      side: { ja: "E席・山側／A席・海側（米原付近）", en: "Seat E · right / Seat A · left (near Maibara)" },
    },
    sectionHeading: {
      ja: "伊吹山とはどんな山？",
      en: "What kind of mountain is Mt. Ibuki?",
    },
    pageStory: {
      ja: "伊吹山は滋賀県米原市と岐阜県関ケ原町・揖斐川町にまたがる標高1,377mの独立峰で、伊吹山地の最高峰です。周囲に大きな山がなく、ほぼ単独で盛り上がる形をしているため、新幹線の車窓では実際の高さ以上に「どっしりとした主役」に見えます。地質は主に石灰岩で、山の西側は現在も採掘が行われている一方、山頂部には特殊な高山植物群落が広がり、深田久弥の日本百名山にも選ばれています。日本武尊（ヤマトタケル）が伊吹山の荒ぶる神と戦ったという記紀神話の舞台としても知られ、山頂には日本武尊像が立っています。",
      en: "Mt. Ibuki is a 1,377-meter independent peak straddling the border of Maibara (Shiga) and Sekigahara / Ibigawa (Gifu), the highest point of the Ibuki mountain range. With no other large peaks around it, the mountain rises almost alone from the plain, which is exactly why it looks so commanding from the Shinkansen window — larger in presence than in raw elevation. It is primarily limestone; the western flank is still being quarried, while the summit hosts a unique alpine plant community and is listed as one of Fukada Kyuya's '100 Famous Mountains of Japan.' The Kojiki and Nihon Shoki record it as the mountain where the legendary prince Yamato Takeru fought the local deity, and a statue of Yamato Takeru stands on the summit today. The narrow Sekigahara corridor at its foot is also the site of the Battle of Sekigahara, fought on 21 October 1600: Tokugawa Ieyasu's eastern coalition defeated Ishida Mitsunari's western forces here in a single day, effectively deciding the political order of Japan for the next 260 years of the Edo period.",
    },
    explainer: {
      heading: { ja: "季節でこんなに変わる、伊吹山の表情", en: "How Mt. Ibuki's face changes with the seasons" },
      ja: [
        "冬の伊吹山は、日本海側から流れ込む雪雲を全身で受け止め、山頂から中腹まで真っ白な雪化粧に変わります。1927年2月14日には11.82mの積雪が観測され、これは今も気象庁が公式に認める世界最深の記録です。もっとも寒い時期は青空を背に真っ白な稜線が浮かび、車窓に長い時間主役として居座ります。",
        "春先の伊吹山は、少し季節が進んだ時期に見ると独特の表情になります。上部の雪と、南向き斜面から溶けていく岩肌が縞模様のように交互に並び、白と灰褐色のツートンカラーが山肌全体に広がるのです。「白いだけ」「緑一色」ではない、この途中の姿は、意外と車窓で心に残る季節です。",
        "夏はスキー場跡地を含む中腹まで深い緑に覆われ、山頂周辺は貴重な高山植物が咲きます。秋は落葉樹と草原がやや赤茶けた色に変わり、輪郭がくっきりと締まって見えます。同じ山なのに、乗る季節によってこれほど印象の変わる車窓は東海道新幹線でも少数派です。",
        "西側斜面には、大手セメント会社の石灰岩採掘場が広く広がっています。近距離で見ると採掘のスケールが目を引きますが、車窓の距離では山の全体像のほうが強く印象に残ります。「使われながら守られている山」という側面を頭に入れておくと、車窓の意味が少し深まります。",
      ],
      en: [
        "In winter, Mt. Ibuki absorbs the full force of snow clouds streaming in from the Sea of Japan; its ridge and much of its middle slopes turn brilliant white. On February 14, 1927, an 11.82-meter snow depth was measured here — still officially recognized as the world's deepest snow record. In midwinter the pale ridge against a blue sky can dominate the window for a long stretch.",
        "In early spring, the mountain wears a distinctive in-between look. Snow lingers up high while the sun-facing slopes melt out first, producing alternating stripes of white and pale gray-brown across the flanks. Neither purely white nor fully green, this transitional face is quietly memorable from the train.",
        "Summer covers the middle slopes (including former ski runs) in deep green, and rare alpine plants bloom near the summit. In autumn, deciduous woods and grasslands shift to a russet, giving the mountain sharper edges. Few mountains along the Tokaido Shinkansen change this dramatically from season to season.",
        "The western slopes hold large active limestone quarries operated by a major cement company. Up close, the scale of the workings is striking; from the train, however, it is the mountain's whole silhouette that stays with you. Keeping in mind that this is a mountain both used and protected adds another layer to the view.",
      ],
    },
    guideHighlight: {
      ja: "関ヶ原を抜けたあたりから、E席側で「他の山より一段大きく、単独でどっしりしている山」を探してください。冬なら真っ白、春なら雪と岩肌の縞模様、夏は深い緑、秋は赤茶色——今日の伊吹山はどの姿か、を意識しながら眺めると印象に残ります。伊吹山が見えている間はしばらく車窓の主役なので、少し長めに視線を預けても大丈夫です。",
      en: "After passing through Sekigahara, look toward Seat E for the mountain that stands 'one size larger and clearly alone' from its neighbors. Winter brings pure white; early spring, stripes of lingering snow over pale rock; summer, deep green; autumn, russet. Deciding which Mt. Ibuki you are seeing today makes the view stick. It stays with the train for a good while, so it is fine to let your eyes rest on it.",
    },
    minutesFromTokyo: 110, side: "E", category: "classic", confidence: "verified", durationSec: 30, spotting: "easy", scene: "mountain",
    image: "images/20240114_ibukiyama.png",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2024-01-14", note: { ja: "真冬の雪化粧の伊吹山", en: "Mt. Ibuki fully cloaked in midwinter snow." } },
    photos: [
      {
        src: "images/20260530_ibukiyama.jpg",
        alt: { ja: "雪解け後、深い緑に覆われた初夏の伊吹山", en: "Mt. Ibuki in early summer, covered in fresh green after the snow has melted" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "雪のない季節は、なだらかな稜線と緑の斜面が主役", en: "In snowless months, the gentle ridge line and green slopes take center stage." },
      },
      {
        src: "images/20260530_ibukiyama_2_michikusa.jpg",
        alt: { ja: "初夏、関ヶ原の街並み越しに横たわる伊吹山", en: "Mt. Ibuki lying beyond the town of Sekigahara in early summer" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-05-30",
        note: { ja: "田園と街並みの向こうに、単独で盛り上がる姿", en: "The peak rises alone beyond the fields and the town." },
      },
      {
        src: "images/20250906_ibukiyama_ye__ba.jpg",
        alt: { ja: "黄金色の田園の向こうに見える秋めく伊吹山", en: "Mt. Ibuki taking on early autumn colors beyond golden rice fields" },
        credit: { ja: "@ye__ba", en: "@ye__ba" },
        sourceUrl: "https://x.com/ye__ba/status/1964140328543293477",
        date: "2025-09-06",
        note: { ja: "秋めく伊吹山。黄金色の田園を越えて。", en: "Mt. Ibuki in early autumn, beyond golden rice fields." },
      },
    ],
    media: {
      heading: { ja: "動画で見る伊吹山", en: "Mt. Ibuki in motion" },
      description: {
        ja: "新幹線の車窓を流れる伊吹山の大きさと、見えている時間の感覚を動画で確かめられます。",
        en: "See how Mt. Ibuki fills the Shinkansen window and how long the view lasts.",
      },
      videos: [
        {
          kind: "x",
          url: "https://x.com/730AEVA/status/1838917502124056760",
          mediaUrl: "https://t.co/ORoIxM0lPy",
          handle: "@730AEVA",
          accountName: { ja: "てらちゃん", en: "Terachan" },
          accessibleTitle: { ja: "伊吹山のX動画", en: "X video of Mt. Ibuki" },
          fallbackText: { ja: "車窓シリーズ（新幹線編） 伊吹山を", en: "Shinkansen window series: Mt. Ibuki" },
          date: "September 25, 2024",
        },
        {
          kind: "youtube",
          id: "yQKej6npo8g",
          title: { ja: "伊吹山の車窓動画 2", en: "Mt. Ibuki window video 2" },
          url: "https://www.youtube.com/watch?v=yQKej6npo8g",
        },
        {
          kind: "youtube",
          id: "puK5Tr_2Sxo",
          title: { ja: "伊吹山の車窓動画 3", en: "Mt. Ibuki window video 3" },
          url: "https://www.youtube.com/watch?v=puK5Tr_2Sxo",
        },
        {
          kind: "youtube",
          id: "OW_kRftmgfc",
          title: { ja: "[新幹線の車窓] 山霧と伊吹山", en: "[新幹線の車窓] 山霧と伊吹山" },
          url: "https://www.youtube.com/watch?v=OW_kRftmgfc",
          comment: { ja: "山霧の向こうに現れる伊吹山（2026年9月29日撮影）。", en: "Mt. Ibuki emerging beyond mountain mist (filmed 29 September 2026)." },
        },
        {
          kind: "youtube",
          id: "vVk7fMbhc10",
          title: { ja: "[新幹線の車窓] A席側から見える伊吹山", en: "Mt. Ibuki from Seat A on the Shinkansen" },
          url: "https://www.youtube.com/watch?v=vVk7fMbhc10",
          comment: { ja: "A席側から見える短い眺め（2026年8月16日撮影）。", en: "A brief Seat A view, filmed on 16 August 2026." },
        },
      ],
      platformNote: {
        ja: "動画はX・YouTubeの公式埋め込みを利用しています。",
        en: "These videos use official X and YouTube embeds.",
      },
    },
    references: [REFERENCES.ibuki, REFERENCES.ibukiMaibara, REFERENCES.ibukiKojiki],
    map: { lat: 35.41778, lng: 136.40611, ja: "伊吹山", en: "Mt. Ibuki" },
    viewpoint: { lat: 35.361280, lng: 136.411719 },
  },
  {
    id: "ibuki-seat-a", icon: "⛰️",
    ja: { name: "A席から見る伊吹山", area: "岐阜羽島 → 米原（米原手前）", hook: "A席にも、伊吹山。", story: "米原に近づくころ、A席側からも伊吹山が見えます。田んぼと低い山並みの奥、採石跡が見える山を探してください。E席側で大きく見る地点とは異なる、線路が曲がる場所での短い眺めです。" },
    en: { name: "Mt. Ibuki from Seat A", area: "Gifu-Hashima → Maibara (near Maibara)", hook: "Ibuki appears from Seat A, too.", story: "Near Maibara, Mt. Ibuki also appears through the Seat A window. Look beyond the fields and lower hills for its pale quarried slope. This is a brief view at a different point from the longer Seat E view." },
    guidePageId: "ibuki",
    guideAnchor: "ibuki-seat-a",
    guideNotice: {
      heading: { ja: "伊吹山のもう一つの見え方", en: "Another view of Mt. Ibuki" },
      body: { ja: "E席側の眺めとは地点と見え方が異なります。写真と探す目印は伊吹山の記事へ。", en: "This view uses a different point and angle from the Seat E view. See the photo and landmarks in the Mt. Ibuki guide." },
      label: { ja: "伊吹山の記事で写真を見る →", en: "See the photograph in the Mt. Ibuki guide →" },
    },
    sharedGuideHeading: { ja: "A席からも見える伊吹山", en: "Mt. Ibuki from Seat A" },
    sharedGuideEyebrow: "FROM SEAT A",
    sharedGuideFigure: true,
    sharedGuideShowHook: false,
    sharedGuideStory: {
      ja: ["米原に近づくころ、線路が曲がる場所ではA席側からも伊吹山が見えます。田んぼと低い山並みの奥、写真の左端にある採石跡の白っぽい山を探してください。E席側で大きく見る伊吹山とは、見える地点も角度も異なります。"],
      en: ["Near Maibara, the curve in the tracks brings Mt. Ibuki into view from Seat A. Look beyond the fields and lower hills for the mountain with a pale quarry scar at the far left of the photograph. This is a different angle from the larger Seat E view."],
    },
    guideHighlight: { ja: "米原に近づく下り列車ではA席側へ。田んぼの向こう、低い山並みの左奥に採石跡のある伊吹山を探します。上り列車では米原を出たあとが目安です。", en: "On a westbound train approaching Maibara, watch Seat A for Mt. Ibuki beyond the fields and lower hills. On an eastbound train, look after leaving Maibara." },
    minutesFromTokyo: 111.5, side: "A", category: "classic", confidence: "verified", durationSec: 15, scene: "mountain",
    image: "images/20260816_ibuki-seat-a_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-08-16", note: { ja: "A席側。写真左奥に採石跡の見える伊吹山", en: "Seat A view: Mt. Ibuki and its pale quarried slope at the far left." } },
    references: [REFERENCES.ibuki, REFERENCES.ibukiMaibara],
    map: { lat: 35.41778, lng: 136.40611, ja: "伊吹山", en: "Mt. Ibuki" },
    viewpoint: { lat: 35.33490966, lng: 136.29537202 },
  },
  {
    "id": "sennenq-sign",
    "icon": "♨️",
    "ja": {
      "name": "せんねん灸の看板",
      "area": "米原 → 岐阜羽島（名古屋方面）",
      "hook": "米原の先に、せんねん灸",
      "story": "米原を過ぎて名古屋方面へ進むA席側に、緑の斜面と、赤い文字を載せた白い四角が5つ並ぶせんねん灸の看板が現れます。せんねん灸は、よもぎからつくる「もぐさ」を使ったお灸のブランド。伊吹山のふもとで1949年に創業した会社で、米原を離れた直後にその名前が車窓の記憶になります。看板を見つけたら、その先で田畑や建物が流れていく景色にも目を向けてください。"
    },
    "en": {
      "name": "Sennen Kyū Sign",
      "area": "Maibara → Gifu-Hashima, toward Nagoya",
      "hook": "Sennen Kyu after Maibara",
      "story": "Soon after Maibara, heading toward Nagoya, the Sennen Kyū sign appears on the Seat A side: five white panels with red lettering stand out against a green hillside. Sennen Kyū is a moxibustion brand using moxa prepared from mugwort, made by a company founded at the foot of Mt. Ibuki in 1949. Its name becomes a memorable marker just after Maibara. Once the sign slips away, keep watching the fields and buildings as the view continues toward the Tokai region."
    },
    "pageTitle": {
      "ja": "米原の先で見えるせんねん灸の看板｜A席の車窓目印 | 新幹線の窓",
      "en": "The Sennen Kyū Sign after Maibara | A Seat A Window Marker"
    },
    "pageHeading": {
      "ja": "米原を過ぎて、せんねん灸の看板",
      "en": "The Sennen Kyū sign after Maibara"
    },
    "pageHeadingChunks": {
      "ja": [
        "米原を過ぎて、",
        "せんねん灸の看板"
      ],
      "en": [
        "After Maibara,",
        "the Sennen Kyū sign"
      ]
    },
    "metaDescription": {
      "ja": "米原を過ぎて名古屋方面へ向かう新幹線のA席側に見える、せんねん灸の看板を紹介。文字を車窓の目印に、滋賀から東へ続く景色を楽しみます。",
      "en": "Soon after Maibara toward Nagoya, the Sennen Kyū sign appears on the Seat A side. Use its lettering as a simple marker while the Shiga landscape continues east."
    },
    "sectionHeading": {
      "ja": "米原の先で目印になる看板",
      "en": "A signpost just beyond Maibara"
    },
    "pageStory": {
      "ja": "京都方面から名古屋へ向かう列車が米原を過ぎると、A席側の車窓に「せ・ん・ね・ん・灸」と一文字ずつ並ぶ看板が現れます。看板の正体は、伊吹山のふもとで1949年に創業したせんねん灸の沿線サインです。よもぎからつくる「もぐさ」を使うお灸を、使いやすい形へ変えてきた会社の名が、移り変わる景色の中で米原を離れたことを印象づけます。",
      "en": "After a Kyoto-to-Nagoya train passes Maibara, a sign reading 'Se-n-ne-n-kyū' one character at a time appears on the Seat A side. It is a trackside marker for Sennen Kyū, a company founded at the foot of Mt. Ibuki in 1949. The name represents moxibustion made with moxa prepared from mugwort, reshaped into easier-to-use products, and becomes a memorable signal that the train has left Maibara behind."
    },
    "explainer": {
      "heading": {
        "ja": "せんねん灸とは？",
        "en": "What is Sennen Kyū?"
      },
      "ja": [
        "もぐさは、乾燥させたよもぎから葉や葉脈を除き、葉の裏側にある白い綿毛を集めて精製したものです。火がつきやすく、ゆっくり燃えるためお灸に使われます。せんねん灸は伊吹山のふもとで1949年に創業し、このもぐさを使うお灸をつくってきました。看板の文字は、伊吹山と深く結びつく土地で育ったブランド名でもあります。",
        "1976年発売の「せんねん灸オフ」は、もぐさと肌の間に紙パルプ製の台座を置き、熱さを和らげて使えるようにした商品です。直接燃やすお灸の「熱い・跡が残る」という印象を、家庭で使いやすい日用品へ変えた工夫。2026年に発売50年を迎える定番の背景が、車窓で見る赤い商品名にあります。",
        "この看板の設置年は明らかではありませんが、少なくとも2001年1月28日には、新幹線で東京から神戸へ移動したアニメ監督・今敏の車窓記録に「山の崖に大きく『せんねん灸』の看板が！」と残っています。四半世紀以上、乗客に「米原の先」を知らせてきた目印です。",
        "米原を過ぎたら、A席側で赤い文字が並ぶ白い看板を探してください。文字を一枚ずつ追ううちに通り過ぎますが、看板を見送ったあとも、滋賀から名古屋方面へ移っていく田畑や建物の変化を、ひと続きの車窓として楽しめます。"
      ],
      "en": [
        "Moxa is made by drying mugwort, removing leaf matter and veins, then refining the soft white fibres from the underside of the leaves. It catches easily and burns slowly, which makes it suitable for moxibustion. Founded at the foot of Mt. Ibuki in 1949, Sennen Kyū grew from a landscape closely tied to moxa.",
        "Sennen Kyū Off, introduced in 1976, puts a paper-pulp base between moxa and skin to soften the heat and make moxibustion easier to use at home. It changed the image of direct-burning moxibustion into an everyday product; in 2026 that classic reaches its 50th anniversary.",
        "The sign's installation date is not known, but an entry written by director Satoshi Kon while travelling from Tokyo to Kobe on 28 January 2001 records a large 'Sennen Kyū' sign on a mountainside. It has therefore marked the view beyond Maibara for at least a quarter-century.",
        "After Maibara, look on the Seat A side for the red lettering across separate white panels. It passes while you follow the characters one by one; then enjoy the continuing change in fields and buildings as the route carries on from Shiga toward Nagoya."
      ]
    },
    "guideHighlight": {
      "ja": "米原を過ぎて名古屋方面へ進んだら、A席側の窓でせんねん灸の文字を探してください。看板のあとも、東へ流れる田畑や建物の景色が続きます。",
      "en": "After Maibara, heading toward Nagoya, look on the Seat A side for the Sennen Kyū lettering. After the sign, the fields and buildings continue to flow eastward."
    },
    "minutesFromTokyo": 111.5,
    "side": "A",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 5,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "solar",
    "image": "images/20260816_sennenq_sign_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "note": {
        "ja": "米原の先に見えるせんねん灸の看板",
        "en": "The Sennen Kyū sign beyond Maibara"
      }
    },
    "photos": [
      {
        "src": "images/20260906_sennenq_sign_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の車窓に見えるせんねん灸の看板",
          "en": "The Sennen Kyū sign seen from the train at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-06",
        "note": {
          "ja": "暗い山際で赤い文字が光る",
          "en": "Red lettering glows against the dark hillside"
        }
      },
      {
        "src": "images/20260911_sennenq_sign_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の車窓に赤く光るせんねん灸の看板",
          "en": "The Sennen Kyū sign glowing red from the train at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-11",
        "note": {
          "ja": "下り列車から。米原の手前で、赤い文字だけが闇に浮かぶ",
          "en": "From a westbound train: before Maibara, only the red letters show in the dark"
        }
      },
      {
        "src": "images/20260919_sennenq-sign_cp0157_michikusa.jpg",
        "alt": {
          "ja": "車窓に現れるせんねん灸の看板",
          "en": "The Sennenkyu sign seen from the train"
        },
        "note": {
          "ja": "車窓に現れるせんねん灸の看板",
          "en": "The Sennenkyu sign seen from the train"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      }
    ],
    "references": [
      {
        "label": {
          "ja": "せんねん灸公式: はじめての方へ",
          "en": "Sennen Kyū official: introduction (Japanese)"
        },
        "url": "https://www.sennenq.co.jp/first/"
      },
      {
        "label": {
          "ja": "せんねん灸公式: オフ発売50周年",
          "en": "Sennen Kyū official: Off's 50th anniversary (Japanese)"
        },
        "url": "https://www.sennenq.co.jp/off50th/"
      },
      {
        "label": {
          "ja": "せんねん灸公式: 会社概要",
          "en": "Sennen Kyū official: company profile (Japanese)"
        },
        "url": "https://www.sennenq.co.jp/company/outline.html"
      },
      {
        "label": {
          "ja": "KON'S TONE: 2001年1月28日の車窓記録",
          "en": "KON'S TONE: Train-window note of 28 January 2001 (Japanese)"
        },
        "url": "https://konstone.s-kon.net/modules/notebook/archives/62"
      }
    ],
    "map": {
      "lat": 35.31613772,
      "lng": 136.28994808,
      "ja": "せんねん灸 車窓の目安位置",
      "en": "Approximate viewing location for Sennen Kyū"
    }
  },
  {
    "id": "fujitec-big-wing",
    "icon": "🏢",
    "ja": {
      "name": "フジテック Big Wing",
      "area": "岐阜羽島 → 米原（米原付近）",
      "hook": "米原近くの、170m研究塔。",
      "story": "米原付近のE席側に見える細長い塔は、フジテックのBig Wingにあるエレベータ研究塔です。Big Wingは本社・研究開発・製造を一体にした拠点で、2006年に開設。約15万㎡の敷地に、高層・中層の塔からなる高さ170mの研究塔があります。エレベータを実物大で試験するための施設として、低い建物の向こうに立つ塔が車窓の目印になります。"
    },
    "en": {
      "name": "FUJITEC Big Wing",
      "area": "Near Maibara",
      "hook": "A 170 m elevator research tower.",
      "story": "The slender towers near Maibara on the Seat E side belong to Fujitec's Big Wing, where headquarters, R&D and manufacturing are integrated. Opened in 2006 across roughly 150,000 square metres, the site includes a 170-metre elevator research tower made up of high-rise and mid-rise towers. It contains 13 elevators and has been used to test high-speed models at around 1,000 m/min."
    },
    "pageTitle": {
      "ja": "新幹線から見えるフジテックBig Wingのエレベータ研究塔｜高さ170mの研究拠点",
      "en": "FUJITEC Big Wing's 170 m Elevator Research Tower from the Shinkansen"
    },
    "pageHeading": {
      "ja": "米原近くに立つ、フジテックのエレベータ研究塔",
      "en": "FUJITEC's elevator research tower near Maibara"
    },
    "pageHeadingChunks": {
      "ja": [
        "米原近くに立つ、",
        "フジテックの",
        "エレベータ研究塔"
      ],
      "en": [
        "FUJITEC's elevator research tower",
        "near Maibara"
      ]
    },
    "metaDescription": {
      "ja": "米原付近のE席側に見える高さ170mの塔は、フジテックBig Wingのエレベータ研究塔。2006年開設、約15万㎡の拠点と、車窓からの見つけ方を紹介します。",
      "en": "Near Maibara, the 170 m tower on Seat E belongs to FUJITEC Big Wing's elevator research facility, opened in 2006."
    },
    "sectionHeading": {
      "ja": "この高い塔は何？",
      "en": "What is the tall tower?"
    },
    "pageStory": {
      "ja": "米原付近のE席側に見える塔は、フジテックのBig Wingにあるエレベータ研究塔です。Big Wingは本社、研究開発、製造を一体にした拠点として2006年に開設され、約15万㎡の敷地に施設が広がります。高さ170mの研究塔は高層塔と中層塔からなり、エレベータの試験に使われています。",
      "en": "The tower on the Seat E side near Maibara belongs to the elevator research facility at Fujitec's Big Wing. Big Wing opened in 2006 as an integrated headquarters, R&D and manufacturing base spread over roughly 150,000 square metres. Its 170-metre research tower consists of high-rise and mid-rise towers used for elevator testing."
    },
    "explainer": {
      "heading": {
        "ja": "研究塔では何を試す？",
        "en": "What is tested there?"
      },
      "ja": [
        "公式案内によると、研究塔には13基のエレベータがあり、毎分1,000m級の高速機などを試験しています。建物の高さそのものが目的ではなく、実際の昇降機を安全に評価するための試験設備です。",
        "Big Wingは本社、研究開発、製造を同じ拠点に集めた施設です。研究の塔と工場の建物が並ぶため、車窓からは一本の高い塔だけでなく、その周囲の低い建物も合わせて見ると場所をつかみやすくなります。",
        "研究塔は2006年の開設時、世界最大級のエレベータ研究施設として紹介されました。現在の順位を断定するのではなく、エレベータを実物大で試験するための沿線拠点として眺めるのが適切です。",
        "毎分1,000mは、秒に直すと約17mです。この速さの機械を試すには、加速し、一定の速さで走り、安全に止まるまでの距離が実物として必要になります。塔が170mあるのは眺めのためではなく、その一連の動きを丸ごと収めるための高さです。おおよそ40階建てのビルに相当する高さが、そのまま1台の試験装置になっているということでもあります。"
      ],
      "en": [
        "FUJITEC's official information says the research tower contains 13 elevators and tests high-speed models in the roughly 1,000 m/min class. The height serves a practical purpose: it provides a full-scale test environment for safely evaluating elevator movement.",
        "Big Wing combines headquarters, research and development, and manufacturing on one site. From the train, use the tall tower together with the lower buildings around it as a visual group rather than searching for an isolated skyscraper.",
        "When the tower opened in 2006, it was described as world-leading or world-largest-class for elevator research. This page does not make a present-day ranking claim; the useful clue is the full-scale test facility beside the route.",
        "A thousand metres a minute is about 17 metres a second. Testing a machine at that speed needs real distance: room to accelerate, to run at speed, and to stop safely. The tower is 170 metres tall not for the view but to contain that whole sequence. It amounts to a structure roughly forty storeys high working as a single piece of test equipment."
      ]
    },
    "guideHighlight": {
      "ja": "東京06:00発のぞみ1号では、車内時計07:52ごろ・東京から約113分。岐阜羽島を出て米原へ向かうE席側で、周囲の低い建物から抜け出す細長い塔を探してください。",
      "en": "On Nozomi 1, departing Tokyo at 06:00, this photo was taken at about 07:52 — roughly 113 minutes from Tokyo. After Gifu-Hashima, watch Seat E for the slender tower rising above the lower Big Wing buildings."
    },
    "minutesFromTokyo": 113,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 6,
    "spotting": "moderate",
    "scene": "hills",
    "image": "images/20260712_fujitec_big_wing_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-07-12",
      "note": {
        "ja": "夕暮れ時のフジテック Big Wing。",
        "en": "FUJITEC Big Wing at dusk."
      }
    },
    "photos": [
      {
        "src": "images/20260930_fujitec-big-wing_michikusa.jpg",
        "alt": { "ja": "青空の下、車窓に大きく見えるフジテックBig Wingの研究塔", "en": "FUJITEC Big Wing's research towers filling the train window beneath a blue sky" },
        "credit": { "ja": "michikusa", "en": "michikusa" },
        "date": "2026-09-30",
        "note": { "ja": "青空の下の研究塔。手前の高層塔と、奥の中層塔。", "en": "Research towers beneath a blue sky: the taller tower in front and the mid-rise tower beyond." }
      },
      {
        "src": "images/20260804_fujitec_big_wing_michikusa.jpg",
        "alt": {
          "ja": "高くそびえるフジテックのエレベータ研究塔",
          "en": "FUJITEC's elevator research tower rising high above Big Wing"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-04",
        "note": {
          "ja": "高くそびえるエレベータ研究塔",
          "en": "The elevator research tower rising high above Big Wing."
        }
      },
      {
        "src": "images/20260816_fujitec-big-wing_cp0166_michikusa.jpg",
        "alt": {
          "ja": "フジテックの建物に映る列車",
          "en": "The train reflected in Fujitec’s building"
        },
        "note": {
          "ja": "フジテックの建物に映る列車",
          "en": "The train reflected in Fujitec’s building"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-16"
      },
      {
        "src": "images/20260914_fujitec-big-wing_night_163846_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の車窓に赤く光るフジテックの「世界のFUJITEC」の看板",
          "en": "The red illuminated FUJITEC signs seen from the train at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-14",
        "note": {
          "ja": "赤く光る「世界のFUJITEC」と、白いELEVATOR・ESCALATORの文字。",
          "en": "Red FUJITEC lettering and white ELEVATOR and ESCALATOR signs at night."
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見るフジテック Big Wing",
        "en": "FUJITEC Big Wing in motion"
      },
      "description": {
        "ja": "米原近くの車窓から見える研究塔を、投稿動画でも確認できます。",
        "en": "See the research tower near Maibara from a window-view video."
      },
      "videos": [
        {
          "kind": "x",
          "url": "https://x.com/Train205turumai/status/2070756242637967619",
          "handle": "@Train205turumai",
          "accessibleTitle": {
            "ja": "フジテック Big WingのX動画",
            "en": "X video of FUJITEC Big Wing"
          },
          "fallbackText": {
            "ja": "フジテック Big Wingの車窓動画",
            "en": "FUJITEC Big Wing from the Shinkansen window"
          }
        },
        {
          "kind": "x",
          "url": "https://x.com/michikusatravel/status/2087321229745414638",
          "handle": "@michikusatravel",
          "accessibleTitle": {
            "ja": "フジテック Big WingのX動画 2",
            "en": "Second X video of FUJITEC Big Wing"
          },
          "fallbackText": {
            "ja": "フジテック前を通過する車窓動画",
            "en": "Passing FUJITEC Big Wing from the Shinkansen window"
          }
        }
      ],
      "platformNote": {
        "ja": "動画はX・YouTubeの公式埋め込みを利用しています。",
        "en": "These videos use official X and YouTube embeds."
      }
    },
    "references": [
      {
        "label": {
          "ja": "フジテック: ビッグウィング",
          "en": "FUJITEC: Big Wing"
        },
        "url": "https://www.fujitec.co.jp/corporate/domestic_bases/big_wing"
      },
      {
        "label": {
          "ja": "フジテック: ビッグウィング発表",
          "en": "FUJITEC: Big Wing announcement"
        },
        "url": "https://www.fujitec.co.jp/announcement/192"
      },
      {
        "label": {
          "ja": "フジテック: 沿革",
          "en": "FUJITEC: History"
        },
        "url": "https://www.fujitec.co.jp/corporate/history"
      }
    ],
    "bodyLinks": [
      {
        "ref": {
          "label": {
            "ja": "フジテック: ビッグウィング",
            "en": "FUJITEC: Big Wing"
          },
          "url": "https://www.fujitec.co.jp/corporate/domestic_bases/big_wing"
        },
        "label": {
          "ja": "Big Wingの公式案内を見る",
          "en": "Open the Big Wing profile"
        }
      },
      {
        "ref": {
          "label": {
            "ja": "フジテック: ビッグウィング発表",
            "en": "FUJITEC: Big Wing announcement"
          },
          "url": "https://www.fujitec.co.jp/announcement/192"
        },
        "label": {
          "ja": "研究塔の公式発表を見る",
          "en": "Read the research tower announcement"
        }
      }
    ],
    "map": {
      "lat": 35.2961311,
      "lng": 136.2774037,
      "ja": "フジテック Big Wing",
      "en": "FUJITEC Big Wing"
    },
    "viewpoint": {
      "lat": 35.2962,
      "lng": 136.2793
    }
  },
  {
    "id": "nangu-taisha",
    "icon": "⛩️",
    "ja": {
      "name": "南宮大社の大鳥居",
      "area": "岐阜羽島 → 米原",
      "hook": "田園の向こうに、朱の大鳥居。",
      "story": "岐阜羽島を出て関ヶ原へ向かう途中、A席側の田園の向こうに、突然大きな朱色の鳥居が姿を現します。これは南宮大社の大鳥居。高さ約21mの鉄製の鳥居で、道路をまたぐようにそびえています。実物の下に立つと、その巨大さに車から降りて見上げたくなるほど。車窓では一瞬ですが、周りの田園の低い景色との対比で、一度見たら忘れられない鳥居です。"
    },
    "en": {
      "name": "Nangu Taisha Grand Torii",
      "area": "Gifu-Hashima → Maibara",
      "hook": "A giant red torii in the fields.",
      "story": "Between Gifu-Hashima and Sekigahara, a large vermilion torii suddenly rises beyond the fields on the Seat A side. This is the Grand Torii of Nangu Taisha, an iron torii about 21 meters tall, striding across the road below. Seen up close, its scale makes you want to stop and look up. From the train it is only a flash, but framed against the low farmland, it is a torii you do not easily forget."
    },
    "pageTitle": {
      "ja": "新幹線から見える朱の大鳥居は何？南宮大社（美濃国一の宮） | 新幹線の窓",
      "en": "What Is That Giant Red Torii from the Shinkansen? Nangu Taisha | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "田園の向こうにそびえる、南宮大社の大鳥居",
      "en": "Nangu Taisha's Grand Torii rising beyond the fields"
    },
    "pageHeadingChunks": {
      "ja": [
        "田園の向こうに",
        "そびえる、",
        "南宮大社の大鳥居"
      ],
      "en": [
        "Nangu Taisha's Grand Torii",
        "rising beyond the fields"
      ]
    },
    "metaDescription": {
      "ja": "岐阜羽島〜米原の車窓、A席側の田園の向こうに一瞬現れる巨大な朱の鳥居は南宮大社の大鳥居です。美濃国一の宮としての由緒、鳥居の大きさ、金山彦大神と鉄・金属信仰までまとめて紹介します。",
      "en": "Between Gifu-Hashima and Maibara, the giant vermilion torii that flashes beyond the fields on the Seat A side belongs to Nangu Taisha, the principal shrine of Mino Province. Learn its history, the scale of the torii, and its ties to Kanayamahiko, deity of mining and metalwork."
    },
    "sectionHeading": {
      "ja": "南宮大社ってどんな神社？",
      "en": "What is Nangu Taisha?"
    },
    "pageStory": {
      "ja": "南宮大社（なんぐうたいしゃ）は、岐阜県不破郡垂井町に鎮座する古社で、旧美濃国の一の宮です。ご祭神は金山彦命（かなやまひこのみこと）。鉱山・鍛冶・金属加工を司る神として、古くから鉄鋼・金属関係者の信仰を集めてきました。全国に3,000社以上あるとも言われる鉱山・金属関連の神社の総本社的存在で、現在も金属工業関連の企業や職人からの崇敬を集めています。関ヶ原の戦い（1600年）で社殿の多くが焼失した後、江戸幕府三代将軍・徳川家光の寄進によって再建された朱塗の本殿・拝殿・楼門などは、国の重要文化財に指定されています。",
      "en": "Nangu Taisha, in Tarui Town at the western edge of the Nobi Plain, is an ancient shrine and the ichinomiya (principal shrine) of the former Mino Province. Its enshrined deity, Kanayamahiko-no-Mikoto, is a god of mining, blacksmithing and metalworking. Nangu Taisha is regarded as a kind of head shrine for the thousands of mining and metal-related shrines across Japan, and continues to be revered by metal-industry firms and craftspeople. After the shrine buildings largely burned in the Battle of Sekigahara in 1600, the third Tokugawa shogun Iemitsu funded a full reconstruction; today the vermilion main sanctuary, worship hall and tower gate are Nationally Designated Important Cultural Properties."
    },
    "explainer": {
      "heading": {
        "ja": "あの大鳥居は、実はどれくらい大きい？",
        "en": "How big is that torii, really?"
      },
      "ja": [
        "新幹線から見える朱の大鳥居は、高さ約21mの鉄製の鳥居で、道路をまたぐように立っています。周辺は田園と低い住宅が広がる場所なので、実際の大きさ以上に「ぽつんと現れる巨大な赤」の印象が強く残ります。",
        "この鳥居から本殿までは約1km。車窓から社殿そのものは見えませんが、大鳥居は本殿へ続く参道の入口を告げるシンボルとして機能しています。周辺には旧中山道の垂井宿があり、江戸時代の街道と、金山彦を祀る美濃国一の宮が並び立つ場所として整えられてきました。",
        "参拝すると、朱の楼門、山を背にした社殿、金属関係の奉納品、そして境内の金山神社（金物職人の信仰）など、金属をキーワードにした独自の空気を感じられます。新幹線から鳥居しか見えないのが少しもったいないくらいの神社です。"
      ],
      "en": [
        "The vermilion Grand Torii seen from the train is an iron gate about 21 meters tall, straddling a road. Surrounded by low farmland and modest housing, it stands out even more than its size suggests: a sudden, isolated block of red.",
        "The main sanctuary lies about a kilometer beyond the torii, out of sight from the train. Even so, the Grand Torii clearly marks the entrance to the approach that leads there. Nearby is Tarui-juku, one of the old post-towns on the Nakasendo highway; the shrine and the old road grew up together as a hub of religious life in Mino Province.",
        "If you visit in person, you notice a distinct 'metal' theme — the vermilion tower gate, the sanctuary set against a wooded slope, votive offerings from metal-related companies, and a small Kaneyama subshrine dedicated to metal craftspeople. Seeing only the torii from the Shinkansen leaves quite a lot unseen."
      ]
    },
    "guideHighlight": {
      "ja": "岐阜羽島を出て関ヶ原方向へ進む区間、A席側の田園の向こうを注意してみてください。真っ赤な柱が田畑の背後にぬっと立ち上がる瞬間があります。周りの低い景色との対比で見つけやすく、「あれ、大きい鳥居あった！」と驚く人が多いスポットです。",
      "en": "Between Gifu-Hashima and Sekigahara, watch across the farmland on the Seat A side. At one point, a tall red column rises abruptly out of the fields. Its contrast with the low surroundings makes it easy to spot — and a common 'wait, that torii was huge!' moment for first-time riders."
    },
    "minutesFromTokyo": 107,
    "side": "A",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 2,
    "spotting": "hard",
    "visibleWhenCloudy": true,
    "scene": "pagoda",
    "routeNote": {
      "ja": "東京から新大阪方面なら岐阜羽島を出たあと、新大阪から東京方面なら米原を出て関ヶ原を越えたあと、A席側を見てください。",
      "en": "Tokyo to Shin-Osaka: watch Seat A after Gifu-Hashima. Shin-Osaka to Tokyo: watch Seat A after Maibara and Sekigahara."
    },
    "image": "images/20260629_nangu_taisha_1_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-06-29",
      "note": {
        "ja": "のぞみ99号・A席側、7:40撮影",
        "en": "Nozomi 99, Seat A side, photographed at 7:40."
      }
    },
    "photos": [
      {
        "src": "images/20260629_nangu_taisha_2_michikusa.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える南宮大社の大鳥居",
          "en": "Nangu Taisha torii gate from Seat A"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "田園の向こうに見える大鳥居",
          "en": "The large torii beyond the fields"
        }
      },
      {
        "src": "images/20260919_nangu-taisha_cp0169_michikusa.jpg",
        "alt": {
          "ja": "住宅の屋根の向こうに立つ南宮大社の大鳥居",
          "en": "Nangu Taisha’s large torii beyond the rooftops"
        },
        "note": {
          "ja": "住宅の屋根の向こうに立つ南宮大社の大鳥居",
          "en": "Nangu Taisha’s large torii beyond the rooftops"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19"
      }
    ],
    "references": [
      {
        "label": {
          "ja": "南宮大社 公式",
          "en": "Nangu Taisha official site"
        },
        "url": "https://www.nangu-san.com/"
      },
      {
        "label": {
          "ja": "Wikipedia: 南宮大社",
          "en": "Wikipedia: Nangu Taisha"
        },
        "url": {
          "ja": "https://ja.wikipedia.org/wiki/%E5%8D%97%E5%AE%AE%E5%A4%A7%E7%A4%BE",
          "en": "https://en.wikipedia.org/wiki/Nangu_Shrine"
        }
      }
    ],
    "map": {
      "lat": 35.36582150225837,
      "lng": 136.52692401984618,
      "ja": "南宮大社 大鳥居",
      "en": "Nangu Taisha torii gate"
    },
    "viewpoint": {
      "lat": 35.365985862164244,
      "lng": 136.52702479196853
    }
  },
  {
    id: "sawayama-castle",
    icon: "🏯",
    ja: { name: "佐和山城跡", area: "米原 → 京都", hook: "石田三成の城跡を、田んぼ越しに。", story: "米原を過ぎて少し、E席側に「佐和山城跡」の看板と、その背後の緑濃い山が見えることがあります。ここは関ヶ原の戦い（1600年）で徳川家康と激突し、敗れた西軍の中心人物・石田三成の居城があった場所。三成が「三成に過ぎたるものが二つあり 島の左近と佐和山の城」と評されるほど、この城を大切にしたことでも知られています。戦後、家康方の井伊直政が入り、後に彦根城が築かれると建材まで解体されて移され、山頂に城郭建築はほとんど残っていません。それでも、山の稜線と看板を見つけると、関ヶ原→佐和山→彦根と続く天下分け目の流れが、数分の車窓に重なります。" },
    en: { name: "Sawayama Castle Ruins", area: "Maibara → Kyoto", hook: "Mitsunari's hill beyond the fields.", story: "Soon after Maibara, the 'Sawayama Castle Ruins' sign and the dark green hill behind it may appear on the Seat E side. This was the seat of Ishida Mitsunari, the central figure of the western coalition defeated by Tokugawa Ieyasu at the 1600 Battle of Sekigahara. Contemporaries reportedly said, 'Mitsunari has two possessions above his station: the retainer Shima Sakon, and Sawayama Castle' — a rare tribute to how well he maintained this stronghold. After his defeat, Ii Naomasa of the Tokugawa side took over, then dismantled Sawayama's timbers for use in building Hikone Castle. Almost no castle structure remains on the hill today, but spotting the ridge and the sign links Sekigahara, Sawayama and Hikone across a few minutes of window time." },
    pageTitle: {
      ja: "新幹線から見える佐和山城跡｜石田三成の居城の面影 | 新幹線の窓",
      en: "Sawayama Castle Ruins from the Shinkansen | Ishida Mitsunari's Lost Stronghold",
    },
    pageHeading: {
      ja: "田んぼ越しに山と看板——石田三成の佐和山城跡",
      en: "The hill and the sign: Ishida Mitsunari's Sawayama Castle Ruins",
    },
    pageHeadingChunks: {
      ja: ["田んぼ越しに山と看板——", "石田三成の佐和山城跡"],
      en: ["The hill and the sign:", "Ishida Mitsunari's Sawayama Castle Ruins"],
    },
    metaDescription: {
      ja: "米原を過ぎて新幹線のE席側、田園越しに見える緑濃い山と看板が佐和山城跡。石田三成の居城として知られ、関ヶ原後は徳川家康方に破却された城の歴史を、車窓での楽しみ方と合わせて紹介します。",
      en: "After Maibara, the dark green hill with a signpost visible from Seat E is Sawayama Castle Ruins — Ishida Mitsunari's stronghold before Sekigahara, dismantled by the Tokugawa side after his defeat. Learn its history and how to spot it from the Shinkansen.",
    },
    sectionHeading: {
      ja: "佐和山城とは？なぜ城跡になっている？",
      en: "What was Sawayama Castle, and why only ruins?",
    },
    pageStory: {
      ja: "佐和山城は、標高約232mの佐和山（滋賀県彦根市）に築かれた戦国期の山城です。中山道・北陸道・伊勢街道が交わる交通の要衝を押さえる位置にあり、六角氏、浅井氏、織田氏と時代ごとに支配者を変えながら重要視されました。豊臣秀吉の時代、五奉行のひとりとして政権を支えた石田三成が19万4千石の城主として入り、大規模な普請を行い、五層の天守と厳しい石垣を備えた城として整えたと伝わります。三成は非常に真面目な統治で知られ、居城の維持や下級家臣への待遇も含めて評価が高く、「三成に過ぎたるもの」と称される所以となりました。",
      en: "Sawayama Castle stood on the roughly 232-meter-high Mt. Sawa in what is now Hikone, Shiga Prefecture. Sitting where the Nakasendo, Hokurikudo, and Ise Kaido converged, it was strategically important through successive rulers — the Rokkaku, Azai and Oda clans. Under Toyotomi Hideyoshi, Ishida Mitsunari, one of the go-bugyo administering the regime, became lord with a nominal 194,000 koku income. He greatly expanded the castle, said to have crowned it with a five-tiered keep and reinforced it with strong stonework. Mitsunari was known for exceptionally serious, principled governance — the reason contemporaries described the castle and his retainer Shima Sakon as 'two possessions above his station.'",
    },
    explainer: {
      heading: { ja: "戦い、そして『廃城』——なにが残った？", en: "The battle, and the fall: what remains today?" },
      ja: [
        "1600年の関ヶ原の戦いで西軍が敗れると、佐和山城は東軍の攻撃を受けて陥落し、三成の父や兄など一族も命を落としました。戦後、井伊直政（徳川四天王のひとり）が旧三成領を与えられて入城しますが、まもなくの1603年、直政の跡を継いだ井伊直継（直勝）が近くの彦根山に新たな城を築くことを決定。1606年頃までに佐和山城は徹底的に取り壊され、石垣・建材の多くは彦根城の築城材として運ばれました。「三成の城の跡形も残さない」との意図が働いたとも言われ、現在は主郭跡の平坦地と、わずかな石垣、龍潭寺（りょうたんじ）などの寺社が城の痕跡を伝えるのみとなっています。",
        "彦根市の観光ページでも「石田三成の居城として名高く、関ヶ原の戦い後に廃城となった」と紹介されており、山そのものが史跡として扱われています。麓の龍潭寺は井伊家ゆかりの寺で、境内に佐和山城主・石田三成の像もあり、静かに歴史を偲ぶ場所になっています。",
        "新幹線からは、山頂の石垣や建物は当然見えません。代わりに、車窓のE席側に見える「独立した緑濃い山」と、その麓の田園に立つ大きな『佐和山城跡』の看板が目印です。看板を見つけた瞬間、この山の上で何が起きたかを思い出す——そういう楽しみ方が向いている車窓です。",
      ],
      en: [
        "When the western coalition lost at Sekigahara in 1600, Sawayama was stormed and fell to eastern forces; members of Mitsunari's family died in the attack. Ii Naomasa, one of Tokugawa Ieyasu's Four Generals, was granted Mitsunari's former lands and took the castle, but by 1603 his successor Ii Naotsugu (Naokatsu) decided to build a new castle on nearby Mt. Hikone. By around 1606, Sawayama Castle had been thoroughly dismantled, with much of its stonework and timber carried off to construct Hikone Castle. Some accounts suggest a deliberate intent to leave no trace of Mitsunari's stronghold; today only leveled ground on the main summit, a little residual stonework, and temples such as Ryotan-ji hint at what stood here.",
        "The Hikone City tourism site describes the hill as 'famous as Ishida Mitsunari's castle, dismantled after the Battle of Sekigahara.' Ryotan-ji at the foot of the mountain is a temple long associated with the Ii clan, but its grounds also include a statue of Mitsunari, making it a quiet place to reflect on this history.",
        "Nothing of the summit is visible from the train, of course. Instead, look for the distinctive dark green hill standing alone on the Seat E side, with a large 'Sawayama Castle Ruins' signpost in the fields at its foot. Spotting the sign — and remembering what happened on that hill — is the point of this brief view.",
      ],
    },
    guideHighlight: {
      ja: "米原を通過して数分、E席側の平野に「独立して盛り上がる、まとまった緑の山」を探してください。麓の田園にある大きな看板がタイミングの合図です。天守を探すのではなく、この山の上でかつて何が決まったか、を思いながら眺めるとぐっと印象が変わります。",
      en: "A few minutes past Maibara, look toward Seat E for a single, well-defined green hill rising alone from the plain. The large signpost in the fields below is the timing cue. Do not look for a keep — look at the hill knowing what was decided on it, and the view lands very differently.",
    },
    minutesFromTokyo: 115, side: "E", category: "notable", confidence: "verified", durationSec: 5, spotting: "moderate", scene: "castle",
    image: "images/20240719_sawayama_castle_asami_k920.jpg",
    photoCredit: { ja: "@asami_k920", en: "@asami_k920", url: "https://x.com/asami_k920/status/1814165589851795710" },
    photos: [

      {
        src: "images/20250831_sawayama_castle_letus10.jpg",
        alt: { ja: "新幹線のE席側から見える佐和山城跡の看板と山", en: "Sawayama Castle Ruins sign and hill from Seat E" },
        credit: { ja: "新幹線の車窓から", en: "Shinkansen window blog" },
        sourceUrl: "https://cotetu.seesaa.net/article/517840979.html",
      },
      {
        src: "images/20260930_sawayama-castle_michikusa.jpg",
        alt: { ja: "田園越しに見える佐和山城跡の看板と緑の山", en: "The Sawayama Castle Ruins sign and green hill beyond the fields" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-30",
        note: { ja: "田園越しに見える「佐和山城跡」の看板。", en: "The Sawayama Castle Ruins sign seen across the fields." },
      },
    ],
    references: [REFERENCES.sawayama, REFERENCES.sawayamaIshida, REFERENCES.sawayamaBlog],
    map: { lat: 35.2840, lng: 136.2770, ja: "佐和山城跡", en: "Sawayama Castle Ruins" },
    viewpoint: { lat: 35.283291, lng: 136.281051 },
  },
  {
    "id": "hikone-castle",
    "icon": "🏯",
    "ja": {
      "name": "彦根城",
      "area": "米原 → 京都",
      "hook": "国宝の天守を、街の向こうに。",
      "story": "米原を出たあと、E席側の街並みの向こうに、こんもりとした山の上に立つ白い天守が小さく見えることがあります。それが国宝・彦根城。関ヶ原の戦い後、井伊直政・直継が徳川譜代の要として1622年頃に完成させた城で、江戸時代を通じて彦根藩井伊家35万石の本拠でした。現存12天守のひとつであり、そのうち姫路城・松本城・松江城・犬山城と並んで国宝に指定された「国宝5城」の一角。琵琶湖東岸の歴史を代表するランドマークが、車窓の街並みの上にちらりと現れます。"
    },
    "en": {
      "name": "Hikone Castle",
      "area": "Maibara → Kyoto",
      "hook": "A tiny National Treasure keep.",
      "story": "After Maibara, a small white keep on a low green hill may appear beyond the town on the Seat E side. That is Hikone Castle — one of only twelve original castle keeps left in Japan, and one of just five designated National Treasures (alongside Himeji, Matsumoto, Matsue and Inuyama). Built for Ii Naomasa and completed around 1622 as a key Tokugawa vassal fortress, it served throughout the Edo period as the seat of the 350,000-koku Ii-family Hikone domain. A landmark of eastern Lake Biwa, briefly framed above the roofs from the train."
    },
    "pageTitle": {
      "ja": "新幹線から見える彦根城｜国宝天守を米原の車窓から探す | 新幹線の窓",
      "en": "Hikone Castle from the Shinkansen | Spotting the National Treasure Keep from Seat E"
    },
    "pageHeading": {
      "ja": "街の向こうにちらり——国宝・彦根城",
      "en": "A glimpse beyond the town: National Treasure Hikone Castle"
    },
    "pageHeadingChunks": {
      "ja": [
        "街の向こうにちらり——",
        "国宝・彦根城"
      ],
      "en": [
        "A glimpse beyond the town:",
        "National Treasure Hikone Castle"
      ]
    },
    "metaDescription": {
      "ja": "米原を出た新幹線のE席側、街並みの向こうに小さく見える白い天守は国宝・彦根城。井伊家35万石の本拠として整えられた城の歴史と、車窓での見つけ方を紹介します。",
      "en": "After Maibara, the tiny white keep glimpsed beyond the town from Seat E is National-Treasure Hikone Castle — seat of the Ii clan for over two centuries. Learn its history and how to spot it from the Shinkansen."
    },
    "sectionHeading": {
      "ja": "彦根城はどんな城？",
      "en": "What kind of castle is Hikone?"
    },
    "pageStory": {
      "ja": "彦根城は、滋賀県彦根市の彦根山（標高約136m）に立つ平山城で、井伊直政のあとを継いだ直継（直勝）が1604年に築城を開始、1622年頃に完成しました。関ヶ原以後の徳川政権にとって、京・大坂方面を睨む戦略上の要衝であったため、周辺の佐和山城・大津城・長浜城・小谷城など複数の城の建材を転用してでも急いで整えられた城です。江戸時代を通じて、井伊家が近江彦根藩の藩主として代々居城とし、幕末には大老・井伊直弼を輩出したことでも知られます。",
      "en": "Hikone Castle is a hilltop-plain castle on the roughly 136-meter Mt. Hikone in Hikone City, Shiga Prefecture. Construction began in 1604 under Ii Naotsugu (Naokatsu), successor to Ii Naomasa, and was largely completed around 1622. For the post-Sekigahara Tokugawa regime, Hikone commanded a vital position facing Kyoto and Osaka, and the shogunate hurried its completion — even reusing timber and stone from nearby castles such as Sawayama, Otsu, Nagahama and Odani. Throughout the Edo period the Ii family ruled the Hikone domain from here, and in the late Edo period the castle was the home of the shogunate's chief councillor Ii Naosuke."
    },
    "explainer": {
      "heading": {
        "ja": "現存12天守、そして国宝5城のひとつ",
        "en": "One of Japan's twelve surviving keeps — and five National Treasures"
      },
      "ja": [
        "日本には、江戸時代までに建てられた天守が今も残る「現存12天守」があり、彦根城の三重三階の天守もそのひとつです。さらに姫路城・松本城・犬山城・松江城とあわせて、国宝に指定された「国宝5城」のひとつでもあります。屋根は入母屋・唐破風・切妻を組み合わせた複雑な意匠で、比較的小ぶりながら装飾的で美しい天守として評価が高い建物です。天守以外にも、附櫓・多聞櫓、二の丸の佐和口多聞櫓、太鼓門櫓、天秤櫓など、数多くの江戸期の建物が現存し、これらの多くも国指定重要文化財に指定されています。",
        "麓には大名庭園「玄宮園」が広がり、天守と池を組み合わせた眺めは彦根城を象徴する景観のひとつです。城下町の街並みも近世彦根の面影を残し、「夢京橋キャッスルロード」や旧町人町が今も歩いて楽しめる街として整備されています。滋賀県が世界文化遺産登録を目指している対象でもあり、日本の城郭史のなかで極めて重要な位置を占めています。",
        "新幹線からは、E席側の車窓の「街並みの向こう、小高い緑の丘の上」に白い建物を探すことになります。距離があるので大きくは見えませんが、周囲に高い山がなく彦根山だけが独立して盛り上がっているため、意識すれば意外と輪郭がわかります。米原から数十秒後、街並みの切れ間に出るタイミングを狙うのがコツです。"
      ],
      "en": [
        "Japan has twelve surviving pre-modern castle keeps, known collectively as the genson junitenshu. Hikone's three-tier, three-story keep is one of them, and it is also one of the five keeps designated as National Treasures (along with Himeji, Matsumoto, Inuyama and Matsue). The relatively small tower is admired for its intricate roofline — combining hip-and-gable, kara-hafu curved gables, and standard gables — and for its refined decoration. Beyond the keep, many other Edo-era structures survive on the grounds (turrets, gates, connecting walls), most of them Nationally Designated Important Cultural Properties.",
        "At its foot, the Genkyu-en garden — a daimyo-style stroll garden combining a pond with the keep in the background — is one of Hikone's most iconic views. The old castle-town streets still evoke early-modern Hikone, and areas like Yumekyobashi Castle Road preserve a walkable feudal-period feel. Shiga Prefecture has been pursuing UNESCO World Heritage inscription for the castle, underscoring its central place in Japanese castle history.",
        "From the train, look toward Seat E for the 'small white building on a slightly higher green hill beyond the town.' At this distance it is not large, but because Mt. Hikone rises alone from the surrounding plain, the shape is surprisingly clear once you know what to look for. Aim for the moment a few tens of seconds after Maibara when the buildings briefly thin out."
      ]
    },
    "guideHighlight": {
      "ja": "米原を出て少し経ったら、E席側の遠くに「街並みの上にだけ突き出た小さな緑の丘」を探してください。その頂上に白い点のような天守が見えたらそれが彦根城です。距離があるので双眼鏡や望遠が使える場合は本領を発揮します。実物の迫力を知りたい人は、いつか米原下車でぜひ寄ってみてください。",
      "en": "A little after Maibara, look far off on the Seat E side for a small green hill 'poking up just above the roofs.' If you can pick out a white speck at its summit, that is Hikone Castle. Binoculars or a zoom really shine here. If you want to feel the castle's true scale, plan a stopover from Maibara on another ride."
    },
    "minutesFromTokyo": 116,
    "side": "E",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 3,
    "spotting": "hard",
    "scene": "castle",
    "image": "images/20170307_hikone_castle_zusshi.jpg",
    "photoCredit": {
      "ja": "ずっしー。氏",
      "en": "Zusshi",
      "url": "https://ameblo.jp/ginga03142008/entry-12251601639.html",
      "date": "2017-03-07",
      "note": {
        "ja": "新幹線から見える彦根城。遠景でも天守の位置が比較的わかりやすい写真",
        "en": "Hikone Castle from the Shinkansen, with the keep relatively easy to place despite the distance."
      }
    },
    "photos": [
      {
        "src": "images/20261108_hikone-castle_night_59142_michikusa.jpg",
        "alt": { "ja": "夜の車窓の遠くに白く光る彦根城", "en": "Hikone Castle glowing white in the distance at night" },
        "credit": { "ja": "michikusa", "en": "michikusa" },
        "date": "2026-11-08",
        "timeOfDay": "night",
        "note": { "ja": "暗い車窓の奥に、白く照らされた小さな天守が見えます。", "en": "The small illuminated keep appears in the distance through the dark window." }
      },
      {
        "src": "images/20261018_hikone-castle_night_52688_michikusa.jpg",
        "alt": {
          "ja": "夜の街の奥に白く光る彦根城",
          "en": "The illuminated white keep of Hikone Castle beyond the town at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-18",
        "timeOfDay": "night",
        "note": {
          "ja": "街の明かりの奥、丘の上に白く光る小さな天守が彦根城です。",
          "en": "Hikone Castle is the small white-lit keep on the hill beyond the town lights."
        }
      },
      {
        "src": "images/20240719_hikone_castle_asami_k920.jpg",
        "alt": {
          "ja": "新幹線のE席側から遠くに見える彦根城",
          "en": "Hikone Castle seen far away from Seat E"
        },
        "credit": {
          "ja": "@asami_k920",
          "en": "@asami_k920"
        },
        "sourceUrl": "https://x.com/asami_k920/status/1814165589851795710"
      },
      {
        "src": "images/20260712_hikone_castle_michikusa.jpg",
        "alt": {
          "ja": "曇りの夕方、新幹線のE席側から見える彦根城",
          "en": "Hikone Castle from Seat E on a cloudy evening"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "奥の鉄塔の後ろにごく小さく見える彦根城",
          "en": "The keep is extremely small, behind the distant transmission tower."
        }
      },
      {
        "src": "images/20260914_hikone-castle_cp0149_michikusa.jpg",
        "alt": {
          "ja": "夜の彦根城を車窓から探す",
          "en": "Hikone Castle seen from the train at night"
        },
        "note": {
          "ja": "夜の彦根城を車窓から探す",
          "en": "Hikone Castle seen from the train at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-14",
        "timeOfDay": "night"
      },
      {
        "src": "images/20260924_hikone-castle_cp0170_michikusa.jpg",
        "alt": {
          "ja": "朝の車窓、街の奥に見える彦根城",
          "en": "Hikone Castle beyond the town in the morning"
        },
        "note": {
          "ja": "朝の車窓、街の奥に見える彦根城",
          "en": "Hikone Castle beyond the town in the morning"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24"
      },
      {
        "src": "images/20260930_hikone-castle_26175_michikusa.jpg",
        "alt": {
          "ja": "新幹線から遠くの彦根城天守を望遠で拡大した写真",
          "en": "Zoomed view of Hikone Castle's distant keep from the Shinkansen"
        },
        "note": {
          "ja": "遠くの天守を望遠で拡大。肉眼の車窓では、丘の上の小さな白い点に見えます。",
          "en": "Zoomed in on the distant keep. To the unaided eye, it is a tiny white point on the hill."
        },
        "credit": { "ja": "michikusa", "en": "michikusa" },
        "date": "2026-09-30"
      }
    ],
    "media": {
      "heading": { "ja": "動画で見る彦根城", "en": "Hikone Castle in motion" },
      "description": {
        "ja": "遠くの天守を車窓から探す様子を動画で確かめられます。",
        "en": "See how the distant keep appears through the train window."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "V0t-dPBWI4Q",
          "title": { "ja": "[新幹線の車窓] 遠くに見える彦根城", "en": "[新幹線の車窓] 遠くに見える彦根城" },
          "url": "https://www.youtube.com/watch?v=V0t-dPBWI4Q"
        }
      ]
    },
    "references": [
      {
        "label": {
          "ja": "国宝 彦根城公式",
          "en": "Hikone Castle official site"
        },
        "url": "https://hikonecastle.com/"
      },
      {
        "label": {
          "ja": "国指定文化財等データベース: 彦根城",
          "en": "Agency for Cultural Affairs: Hikone Castle (National Treasure)"
        },
        "url": "https://kunishitei.bunka.go.jp/heritage/detail/102/00001479"
      },
      {
        "label": {
          "ja": "ずっしー。氏: 新幹線からお城を撮影",
          "en": "Zusshi: Castles from the Shinkansen (Japanese only)"
        },
        "url": "https://ameblo.jp/ginga03142008/entry-12251601639.html"
      }
    ],
    "map": {
      "lat": 35.2765,
      "lng": 136.2518,
      "ja": "彦根城",
      "en": "Hikone Castle"
    },
    "viewpoint": {
      "lat": 35.271532,
      "lng": 136.263314
    }
  },
  {
    "id": "lotte-shiga",
    "icon": "🍬",
    "ja": {
      "name": "ロッテ滋賀工場の菓子看板",
      "area": "米原 → 京都",
      "hook": "本当にここでつくってます",
      "story": "米原を過ぎて京都へ向かうA席側、ロッテ滋賀工場の近くで、お菓子の看板が続きます。今見えるのはクーリッシュ、トッポ、ガーナチョコ、雪見だいふく。滋賀工場は1985年にアイスクリーム工場として始まり、1993年には菓子も生産するようになりました。巨大な雪見だいふくは、ただ広告を出しているのではなく、本当にここでつくられている商品の看板です。見ていると、少しお腹がすいてくる車窓です。"
    },
    "en": {
      "name": "Lotte Shiga's Candy Billboards",
      "area": "Maibara → Kyoto",
      "hook": "They are really made here.",
      "story": "After Maibara toward Kyoto, candy billboards appear on the Seat A side near Lotte's Shiga plant: Coolish, Toppo, Ghana chocolate, and Yukimi Daifuku. The plant began as an ice-cream factory in 1985 and added confectionery production in 1993. The giant Yukimi Daifuku is not just an advert; it points to a product really made here. It is the kind of window view that can make you hungry."
    },
    "pageTitle": {
      "ja": "雪見だいふく、クーリッシュ｜ロッテ滋賀工場のお菓子看板 | 新幹線の窓",
      "en": "Yukimi Daifuku and Coolish | Lotte's Shiga Factory Signs"
    },
    "pageHeading": {
      "ja": "雪見だいふく、クーリッシュ——ロッテ滋賀工場のお菓子看板",
      "en": "Yukimi Daifuku and Coolish: Lotte factory signs"
    },
    "pageHeadingChunks": {
      "ja": [
        "雪見だいふく、",
        "クーリッシュ——",
        "ロッテ滋賀工場の",
        "お菓子看板"
      ],
      "en": [
        "Yukimi Daifuku and Coolish:",
        "Lotte factory signs"
      ]
    },
    "metaDescription": {
      "ja": "米原から京都へ向かうA席側、ロッテ滋賀工場の近くで続けて見える菓子ブランドの看板を紹介。クーリッシュ、トッポ、ガーナチョコ、雪見だいふくの色と形を、安土の車窓で楽しめます。",
      "en": "Between Maibara and Kyoto, look for Coolish, Toppo, Ghana chocolate and Yukimi Daifuku billboards near Lotte's Shiga plant on the Seat A side."
    },
    "sectionHeading": {
      "ja": "お菓子の看板はどこから？",
      "en": "Where do the candy billboards come from?"
    },
    "pageStory": {
      "ja": "米原から京都へ向かうA席側の車窓に、ロッテ滋賀工場周辺の菓子看板が連続して現れます。いま目に入るのはクーリッシュ、トッポ、ガーナチョコ、雪見だいふく。この工場では、雪見だいふくやトッポなどがつくられています。看板の色と形が、車窓の景色をつないでいます。1985年にアイスクリーム工場として始まり、1993年に菓子も加わった滋賀工場の前を、列車は一気に通り過ぎます。",
      "en": "On the Seat A side between Maibara and Kyoto, candy billboards appear in sequence around Lotte's Shiga plant. The signs now in view are Coolish, Toppo, Ghana chocolate, and Yukimi Daifuku. The giant Yukimi Daifuku is not merely advertising nearby: it is a product made at this factory. Their colors and shapes link the landscape as the train races past the plant, which began with ice cream in 1985 and added confectionery in 1993."
    },
    "explainer": {
      "heading": {
        "ja": "看板の奥にあるロッテ滋賀工場",
        "en": "The Lotte Shiga plant behind the signs"
      },
      "ja": [
        "ロッテ滋賀工場は1985年にアイスクリーム工場として始まり、1993年には菓子工場も稼働しました。雪見だいふく、クーリッシュ、爽、モナ王、トッポ、パイの実など、車窓で見覚えのある名前がここでつくられています。",
        "雪見だいふくは、1980年のアイス「わたぼうし」を出発点に、マシュマロの代わりにもちでアイスを包む発想から1981年に生まれました。当時、アイスは夏に売れるものという感覚が強く、冬にも食べてもらえるアイスを考えた開発でした。看板の丸い白さは、その逆転の発想から生まれた「冬のアイス」の目印です。",
        "普通のもちなら冷凍庫で硬くなります。雪見だいふくは、低温でもふっくらやわらかく食べられるもちをつくったことで、冷たいアイスをもちで包む組み合わせを実現しました。当初は秋冬限定でしたが、2018年から通年販売に。40年以上続く商品の看板の向こうで、今も実際に製造が続いています。",
        "車窓では工場そのものを探すより、いくつかの菓子看板を色と形の連なりとして追うのがコツです。雪見だいふくのサインを入口に、次の広告も探しているうちに区間が終わります。"
      ],
      "en": [
        "Lotte's Shiga plant began as an ice-cream factory in 1985, with confectionery production added in 1993. It makes familiar products including Yukimi Daifuku, Coolish, Sou, Monaka King, Toppo and Pie no Mi.",
        "Yukimi Daifuku grew out of a 1980 ice cream called Wataboshi and launched in 1981 with ice cream wrapped in mochi rather than marshmallow. At the time ice cream was strongly associated with summer, so the aim was to make an ice cream people would choose in winter too. The rounded white sign marks that reversal of expectation.",
        "Ordinary mochi hardens in a freezer. Yukimi Daifuku developed mochi that remains soft at low temperatures, making the cold-ice-cream-and-soft-mochi combination possible. It began as an autumn-and-winter item, became available year-round in 2018, and is still made behind the billboard more than forty years after launch.",
        "From the train, do not try to identify the factory itself. Follow the candy billboards as a sequence of colors and shapes, using the Yukimi Daifuku sign as your first clue; looking for the next sign is part of the view."
      ]
    },
    "guideHighlight": {
      "ja": "米原を過ぎて京都方面へ進んだら、A席側の窓でお菓子の看板の連なりを探してください。雪見だいふくのサインなど、色と形を目印にします。",
      "en": "After Maibara, heading toward Kyoto, look on the Seat A side for the run of candy billboards. Use the colors and shapes, including the Yukimi Daifuku sign, as your clues."
    },
    "minutesFromTokyo": 119,
    "side": "A",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 10,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "solar",
    "image": "images/20260919_lotte-shiga_6845_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-09-19",
      "note": {
        "ja": "雪見だいふくの看板とロッテ滋賀工場",
        "en": "The Yukimi Daifuku sign at Lotte’s Shiga plant"
      }
    },
    "photos": [
      {
        "src": "images/20260919_lotte-shiga_4190_michikusa.jpg",
        "alt": {
          "ja": "クーリッシュ、トッポ、ガーナの看板",
          "en": "Coolish, Toppo and Ghana signs"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19",
        "note": {
          "ja": "クーリッシュ、トッポ、ガーナの看板",
          "en": "Coolish, Toppo and Ghana signs"
        }
      },
      {
        "src": "images/20260919_lotte-shiga_5876_michikusa.jpg",
        "alt": {
          "ja": "ガーナと雪見だいふくの看板を一緒に",
          "en": "Ghana and Yukimi Daifuku signs together"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-19",
        "note": {
          "ja": "ガーナと雪見だいふくの看板を一緒に",
          "en": "Ghana and Yukimi Daifuku signs together"
        }
      },
      {
        "src": "images/20260906_lotte_shiga_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の車窓に流れるロッテ滋賀工場のお菓子看板",
          "en": "Lotte Shiga's candy billboards passing by at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-06",
        "note": {
          "ja": "夜も明るく浮かぶお菓子の看板",
          "en": "Candy billboards glowing brightly after dark"
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見るロッテ滋賀工場",
        "en": "Lotte Shiga plant in motion"
      },
      "description": {
        "ja": "ロッテ滋賀工場付近で続けて現れるお菓子の看板を、車窓動画で見られます。",
        "en": "See the series of candy billboards near Lotte's Shiga plant from the train window."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "F9ZZdSjRlGA",
          "title": {
            "ja": "ロッテ滋賀工場",
            "en": "ロッテ滋賀工場"
          },
          "url": "https://www.youtube.com/watch?v=F9ZZdSjRlGA"
        }
      ],
      "platformNote": {
        "ja": "動画はYouTubeの公式埋め込みを利用しています。",
        "en": "This video uses the official YouTube embed."
      }
    },
    "references": [
      {
        "label": {
          "ja": "ロッテ公式: おかしの学校・滋賀工場",
          "en": "Lotte official: Okashi School / Shiga plant (Japanese)"
        },
        "url": "https://www.lotte.co.jp/kengaku/"
      },
      {
        "label": {
          "ja": "ロッテ公式: 沿革",
          "en": "Lotte official: company history (Japanese)"
        },
        "url": "https://www.lotte.co.jp/corporate/about/history/index.html"
      },
      {
        "label": {
          "ja": "ロッテ公式: 雪見だいふくのもち",
          "en": "Lotte official: the mochi in Yukimi Daifuku (Japanese)"
        },
        "url": "https://www.lotte.co.jp/entertainment/shallwelotte/product/sozai/mochi/"
      }
    ],
    "map": {
      "lat": 35.12811,
      "lng": 136.15554,
      "ja": "ロッテ滋賀工場",
      "en": "Lotte Shiga plant"
    }
  },
  {
    id: "kannonji-castle",
    icon: "🏯",
    ja: { name: "観音寺城跡", area: "米原 → 京都", hook: "山の稜線に、六角氏の城跡を探す。", story: "安土のすぐ近く、E席側の山並みに観音寺城跡があります。天守を探す車窓ではなく、山そのものを城として読む車窓です。ここに拠った六角氏（近江源氏の名門・佐々木氏の一族）は、南近江を長く支配した戦国大名。日本屈指の巨大山城として名高く、標高432mの繖山（きぬがさやま）の全山にわたって石垣と曲輪（くるわ）を巡らせた城でした。1568年、織田信長の上洛に押されて城主・六角義賢父子は戦わずして城を捨てて逃げ、以後廃城に。1576年、信長は北西の安土山で安土城の築城を始めます。" },
    en: { name: "Kannonji Castle Ruins", area: "Maibara → Kyoto", hook: "A castle ridge in the mountains.", story: "Near Azuchi, the ridge of Kannonji Castle rises on the Seat E side. This is not a view for spotting a keep — it is a view for reading a whole mountain as a fortress. The Rokkaku clan, a branch of the storied Sasaki family that traced its lineage to the Minamoto, ruled southern Omi for generations from here. Kannonji is regarded as one of Japan's largest true mountain castles: stone walls and enclosures once ringed the entire 432-meter Mt. Kinugasa. In 1568, faced with Oda Nobunaga's advance on Kyoto, lord Rokkaku Yoshikata and his son abandoned the castle without a fight, and it was decommissioned. In 1576, Nobunaga began building Azuchi Castle on Mt. Azuchi to the northwest." },
    pageTitle: {
      ja: "新幹線から見える観音寺城跡｜六角氏の巨大山城の面影 | 新幹線の窓",
      en: "Kannonji Castle Ruins from the Shinkansen | The Rokkaku Clan's Mountain Fortress",
    },
    pageHeading: {
      ja: "山そのものが城——観音寺城跡と繖山",
      en: "A mountain that was a castle: Kannonji Ruins on Mt. Kinugasa",
    },
    pageHeadingChunks: {
      ja: ["山そのものが城——", "観音寺城跡と繖山"],
      en: ["A mountain that was a castle:", "Kannonji Ruins on Mt. Kinugasa"],
    },
    metaDescription: {
      ja: "米原と京都のあいだ、安土付近でE席側に見える大きな山が観音寺城跡（繖山）。日本屈指の巨大山城として近江源氏・六角氏が本拠を置き、信長の安土城築城とセットで語られる城の背景を解説します。",
      en: "Between Maibara and Kyoto, near Azuchi, the large mountain on the Seat E side is Kannonji Castle Ruins on Mt. Kinugasa. This was one of Japan's largest true mountain castles, the base of the Rokkaku clan and paired historically with Nobunaga's Azuchi Castle right below it.",
    },
    sectionHeading: {
      ja: "観音寺城とは？なぜ有名？",
      en: "What is Kannonji Castle, and why is it famous?",
    },
    pageStory: {
      ja: "観音寺城は、滋賀県近江八幡市の繖山（きぬがさやま、標高432m）に築かれた大規模な山城です。築城の始まりは南北朝〜室町期にまで遡るとされ、以降は近江源氏の名門・佐々木氏の一族である六角氏が代々の本拠として整えました。全山にわたって尾根や谷筋に石垣が組まれ、無数の曲輪（郭）が配されているのが特徴で、日本の中世〜戦国期の山城としては最大級。日本100名城のひとつに数えられ、麓の観音正寺・桑実寺と一体になった信仰の山でもあります。",
      en: "Kannonji Castle stood on Mt. Kinugasa (432 m) in what is now Omihachiman, Shiga Prefecture. Its origins are traced to the Nanboku-cho and Muromachi periods; from then on, the Rokkaku clan — a branch of the Sasaki family, itself descended from the Minamoto — developed it as its principal seat. Ridges and valleys across the entire mountain were faced with stone walls and organized into countless enclosures (kuruwa), making Kannonji one of the largest medieval-Sengoku mountain castles in Japan. It is listed among the '100 Fine Castles of Japan' and shares the mountain with the temples Kannonshoji and Kuwanomidera, giving it a religious dimension as well.",
    },
    explainer: {
      heading: { ja: "信長と観音寺城、そして安土城", en: "Nobunaga, Kannonji, and Azuchi" },
      ja: [
        "観音寺城が広く知られるのは、織田信長の上洛戦との関係です。1568年、信長は足利義昭を奉じて上洛を目指し、南近江の六角氏に降伏を勧告しますが拒絶されました。信長軍は同年9月、支城の箕作城（みつくりじょう）を1日で攻略し、勢いに驚いた六角義賢・義治父子は本拠の観音寺城を捨てて甲賀方面へ逃亡します。事実上、戦わずに落ちた形で、六角氏の南近江支配は終わりました。",
        "1576年、信長はこの繖山のすぐ北西の琵琶湖畔・安土に、後の天下人の象徴となる安土城の建設を開始します。つまり車窓のこの山には、旧勢力の巨大な山城と、それを飲み込んで生まれた新しい時代の城が地形として隣り合っている、という重要な歴史地理があります。「観音寺城の裏に安土城がある」と知って見ると、車窓の景色が2つの時代の重なりに見えてきます。",
        "現在、山の稜線にはあちこちに石垣・郭跡が残り、麓の観音正寺までは徒歩やタクシーでアクセスできます。国指定史跡でもあり、遺構の保護と発掘調査が続けられています。",
      ],
      en: [
        "Kannonji Castle is best known for its role in Oda Nobunaga's advance on Kyoto. In 1568, escorting the future shogun Ashikaga Yoshiaki, Nobunaga demanded the surrender of the Rokkaku in southern Omi; they refused. His forces then took the subordinate Mitsukuri Castle in a single day. Shocked by the speed of the attack, Rokkaku Yoshikata and his son Yoshiharu abandoned Kannonji and fled toward Koga. The Rokkaku hold over southern Omi effectively ended without a real defense.",
        "In 1576, Nobunaga began building Azuchi Castle on the Lake Biwa shore just northwest of Mt. Kinugasa — a symbol of the new era he was forging. Seen from the train, this landscape holds two chapters of history stacked side by side: the huge mountain castle of the old order, and the new-age lakeside castle that displaced it. Knowing that 'Azuchi Castle is right behind Kannonji' changes how the window reads.",
        "Today, remnants of stone walls and enclosures are scattered along the ridges, and Kannonshoji at the foot of the mountain can be reached on foot or by taxi. The site is a Nationally Designated Historic Site, and preservation and archaeological work continue.",
      ],
    },
    guideHighlight: {
      ja: "安土駅付近を通るあたりで、E席側の平野の中に「他より一段大きく、山の形が長く伸びた山」を探してください。天守も看板も見えませんが、その稜線こそが観音寺城の跡です。「あの山が城だった」と知って眺めるだけで、車窓の意味が変わります。",
      en: "Around Azuchi, look toward Seat E for a mountain that is 'clearly bigger and longer-shouldered' than its neighbors on the plain. There is no keep or sign, but the ridge itself is the castle site. Simply knowing that the mountain once *was* the fortress changes the meaning of the window.",
    },
    minutesFromTokyo: 120, side: "E", category: "notable", confidence: "verified", durationSec: 5, spotting: "moderate", scene: "mountain",
    image: "images/20240719_kannonji_castle_asami_k920.jpg",
    photoCredit: { ja: "@asami_k920", en: "@asami_k920", url: "https://x.com/asami_k920/status/1814165589851795710" },
    photos: [
      {
        src: "images/20260712_kannonji_castle_michikusa.jpg",
        alt: { ja: "新幹線のE席側から見える観音寺城跡の山並み", en: "The Kannonji Castle ridge from Seat E" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "天守ではなく、繖山の山並みそのものを読む車窓", en: "This is a view for reading the ridge itself, not a keep." },
      },
      {
        src: "images/20260712_kannonji_azuchi_castle_sign_michikusa.jpg",
        alt: { ja: "観音寺城跡付近から見える安土城跡案内の看板", en: "Azuchi Castle Ruins sign near the Kannonji Castle area" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "観音寺城跡の少し大阪寄りにある安土城跡案内の看板", en: "An Azuchi Castle Ruins sign slightly toward Osaka from Kannonji Castle." },
      },
    ],
    references: [REFERENCES.kannonjiCastle, REFERENCES.kannonjiCastleShiga],
    map: { lat: 35.1420, lng: 136.1510, ja: "観音寺城跡", en: "Kannonji Castle Ruins" },
    viewpoint: { lat: 35.147590, lng: 136.140183 },
  },
  {
    id: "omi-fuji",
    icon: "⛰️",
    ja: { name: "近江富士", area: "米原 → 京都", hook: "琵琶湖の手前、もうひとつの富士。", story: "米原を出てしばらく走ると、A席側に、きれいな三角形をした低い山があらわれます。標高432mの三上山（みかみやま）、通称「近江富士」。滋賀県野洲市にそびえる独立峰で、あまりに整った円錐形をしているため、古くから富士山になぞらえて呼ばれてきました。ヤマトタケルや藤原秀郷の百足退治伝説の舞台としても知られ、麓の御上神社は式内社の名神大社、本殿は国宝に指定されています。水田に映れば車窓だけの「逆さ富士」。少し早めに窓の外を見ておくと出会えます。" },
    en: { name: "Omi Fuji", area: "Maibara → Kyoto", hook: "Another Fuji, before Kyoto.", story: "After Maibara, look from Seat A for a low mountain rising in a neat triangle. This is Mt. Mikami — 432 meters tall, an independent peak in Yasu, Shiga Prefecture — long nicknamed 'Omi Fuji' for its almost perfect conical shape. Local legends associate it with the prince Yamato Takeru and with Fujiwara no Hidesato's mythical slaying of a giant centipede. At its foot stands Mikami Shrine, an ancient shrine whose main sanctuary is a National Treasure. When the surrounding rice fields fill with water, Omi Fuji can even reflect as a window-seat 'upside-down Fuji.' Start looking a little early." },
    pageTitle: {
      ja: "近江富士（三上山）とは？新幹線から見えるA席側の名峰 | 新幹線の窓",
      en: "What Is Omi Fuji (Mt. Mikami)? A Perfect Cone from the Shinkansen | Shinkansen Window",
    },
    pageHeading: {
      ja: "近江富士（三上山）——琵琶湖手前の三角形",
      en: "Omi Fuji / Mt. Mikami: a perfect triangle before Lake Biwa",
    },
    pageHeadingChunks: {
      ja: ["近江富士（三上山）——", "琵琶湖手前の三角形"],
      en: ["Omi Fuji / Mt. Mikami:", "a perfect triangle before Lake Biwa"],
    },
    metaDescription: {
      ja: "米原と京都のあいだ、新幹線のA席側に見える整った三角の山が近江富士（三上山、標高432m）。名前の由来、御上神社との関係、車窓での見つけ方や逆さ富士の楽しみ方まで紹介します。",
      en: "Between Maibara and Kyoto, the sharp triangular peak on the Seat A side is Omi Fuji (Mt. Mikami, 432 m). Learn the name's origin, the shrine at its foot, and how to spot it — and its 'upside-down Fuji' reflection — from the Shinkansen.",
    },
    sectionHeading: {
      ja: "近江富士（三上山）はどんな山？",
      en: "What is Omi Fuji (Mt. Mikami)?",
    },
    pageStory: {
      ja: "三上山は滋賀県野洲市に立つ独立峰で、標高は432mとそれほど高くはありません。それでも「近江富士」と呼ばれてきたのは、周囲に大きな山がなく、どの角度から見てもほぼ左右対称の三角形に見える、その形の美しさゆえです。江戸期の街道絵図や琵琶湖八景に類する景観の一部として描かれることも多く、「富士山ではないのに富士と呼ばれる山」の代表格として知られてきました。地元では「三上山」のほうが自然な呼び名で、観光文脈や広域向けの紹介では「近江富士」が使われることが多い、という2つの呼び方が並行しているのも特徴です。",
      en: "Mt. Mikami rises alone in Yasu City, Shiga Prefecture, to a modest 432 meters. It has been called 'Omi Fuji' for centuries because — without larger mountains around it — it appears nearly symmetrical from any angle, forming a clean triangle. Edo-era travel prints often show it as a scenic anchor along the highway, and it is one of Japan's most famous 'not-Mt.-Fuji, still called a Fuji' mountains. Locals more often use 'Mt. Mikami,' while 'Omi Fuji' turns up more in tourism materials — the two names run in parallel.",
    },
    explainer: {
      heading: { ja: "御上神社と、伝説の山", en: "Mikami Shrine and the mountain of legends" },
      ja: [
        "三上山の南麓に鎮座する御上神社（みかみじんじゃ）は、天御影命（あめのみかげのみこと）を祀る古社で、平安時代の延喜式神名帳に載る「名神大社」です。三上山そのものを神体山（ご神体としての山）とする信仰があり、山と神社が一体となった祭祀の場として、非常に古い形の日本の信仰を今に伝えています。1300年（正安2年）に再建された本殿は、鎌倉時代を代表する神社建築として、国宝に指定されています。",
        "三上山は物語の宝庫でもあります。日本武尊（ヤマトタケル）の東征伝承の一場面に登場するほか、平安中期の武将・藤原秀郷が湖に架かる瀬田橋の大蛇（実は龍神）の頼みで、三上山に住み着いていた巨大な百足を退治したという「百足退治」の伝説が特に有名です。麓に伝わる百足除けの信仰や、御上神社の伝統行事にもその名残があり、山の姿と物語がセットで語り継がれてきました。",
        "登山道は麓の御上神社側から比較的整備されていて、コースにより1〜1時間半で山頂まで登ることができます。山頂近くには奥宮や巨石群があり、車窓で見た「あの三角の山」に実際に立てるのが、この山の親しみやすさでもあります。",
      ],
      en: [
        "At the southern foot of Mt. Mikami stands Mikami Shrine, dedicated to Ame-no-Mikage-no-Mikoto. Listed as a myojin-taisha in the Heian-era Engishiki register, it is one of the oldest shrines in the region. The mountain itself is worshiped as a shintai — a divine mountain — meaning the peak and the shrine below it function as a single ritual site, preserving a very ancient form of Japanese sacred landscape. The main sanctuary, rebuilt in 1300 (Shoan 2), is designated a National Treasure as a leading example of Kamakura-period shrine architecture.",
        "The mountain is also rich in legend. It appears in tales connected with Yamato Takeru's eastern campaign, and — most famously — in the story of the Heian-era warrior Fujiwara no Hidesato. According to legend, a dragon king asked him at the Seta Bridge to kill a giant centipede living on Mt. Mikami. Traditional beliefs guarding against centipedes and rituals at Mikami Shrine preserve echoes of that story. The mountain's shape and its stories have been handed down together for centuries.",
        "Well-marked hiking trails start from the shrine side and lead to the summit in about an hour to an hour and a half, depending on the route. Near the top are subsidiary shrines and clusters of large stones. That accessibility is part of the appeal: the 'triangular mountain from the window' is one you can actually stand on.",
      ],
    },
    guideHighlight: {
      ja: "米原を出てしばらくしたら、A席側の遠くに「整った三角の低い山」を探してください。周囲に高い山がないので、意識すれば意外とすぐに見つかります。田植え直後（4〜5月）の水を張った田んぼが手前にあると、三上山が水面に映って「逆さ富士」のように見えるボーナスタイムです。",
      en: "A little after Maibara, look far off on the Seat A side for a 'neat, low triangular mountain.' With no taller peaks nearby, it stands out surprisingly quickly once you know what you are looking for. If the foreground fields are freshly flooded around rice-planting season in April–May, Mt. Mikami can reflect on the water into a small 'upside-down Fuji' — a nice bonus if you catch it.",
    },
    minutesFromTokyo: 123, side: "A", sideLabel: { ja: "A席側", en: "Seat A side" }, category: "notable", confidence: "verified", durationSec: 15, spotting: "easy", scene: "mountain",
    image: "images/20250523_omi_fuji_kawasan3.jpg",
    photoCredit: {
      ja: "@kawasan3",
      en: "@kawasan3",
      url: "https://x.com/kawasan3/status/1925668108024320321",
      note: { ja: "水田に映る逆さ富士", en: "Upside-down Fuji reflected in a rice field" },
    },
    photos: [
      {
        "src": "images/20250523_omi_fuji_wheat_kawasan3.jpg",
        "alt": {
          "ja": "近江富士の前が小麦色になった景色",
          "en": "Omi Fuji with golden wheat in front"
        },
        "credit": {
          "ja": "@kawasan3",
          "en": "@kawasan3"
        },
        "sourceUrl": "https://x.com/kawasan3/status/1925668834393960462",
        "note": {
          "ja": "近江富士の前が小麦色",
          "en": "The land in front of Omi Fuji turns wheat-colored"
        }
      },
      {
        "src": "images/20260629_omi_fuji_michikusa.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える近江富士",
          "en": "Omi Fuji from Seat A on the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "田園の向こうの近江富士",
          "en": "Omi Fuji beyond the fields"
        }
      },
      {
        "src": "images/20260903_omi_fuji_cloudy_michikusa.jpg",
        "alt": {
          "ja": "曇天の下、田園の向こうに見える三上山",
          "en": "Mt. Mikami beyond fields under an overcast sky"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-03",
        "note": {
          "ja": "曇天でも、独立峰らしい輪郭は追える",
          "en": "Even under cloud, the standalone peak's outline remains visible"
        }
      },
      {
        "src": "images/20261010_omi-fuji_16003_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "手前の橋脚越しに見る三上山",
          "en": "Mt. Mikami beyond the bridge piers"
        }
      }
    ],
    references: [REFERENCES.omiFujiPark, REFERENCES.omiFujiOfficial],
    map: { lat: 35.05181420454288, lng: 136.0377290179685, ja: "三上山 近江富士", en: "Mt. Mikami Omi Fuji" },
    viewpoint: { lat: 35.0575405061877, lng: 136.01790212955294 },
  },
  {
    "id": "seta-karahashi",
    "icon": "🌉",
    "ja": {
      "name": "瀬田の唐橋",
      "area": "米原 → 京都",
      "hook": "京の手前、伝説を渡る橋。",
      "story": "京都へ近づく少し前、E席側に瀬田川と、川を渡る二連の橋が見えてきます。これが瀬田の唐橋（せたのからはし）。日本書紀にも登場する古代からの交通の要衝で、京の東の玄関口として「唐橋を制する者は天下を制す」と言われた橋です。中央の中の島を挟んで大橋・小橋が並ぶ独特の形状と、唐茶色の欄干が印象的で、日本三名橋・近江八景「瀬田の夕照」にも数えられます。俵藤太（藤原秀郷）の百足退治伝説、壬申の乱、木曽義仲の最期、本能寺の変直後の攻防など、日本史の節目にたびたび登場した舞台でもあります。"
    },
    "en": {
      "name": "Seta no Karahashi Bridge",
      "area": "Maibara → Kyoto",
      "hook": "A legendary bridge before Kyoto.",
      "story": "A little before Kyoto, Seat E opens onto the Seta River and a distinctive two-span bridge crossing it. This is Seta no Karahashi, one of Japan's oldest strategic river crossings — mentioned already in the 8th-century Nihon Shoki as the eastern gate to the capital, and long summed up in the saying, 'whoever controls the Karahashi controls the realm.' Its unusual shape (a large and a small bridge meeting at a central islet) and warm-brown railings make it easy to recognize. It is counted among Japan's Three Famous Bridges and among the Eight Views of Omi ('the Evening Glow at Seta'). Countless turning points of Japanese history — the Jinshin War of 672, the death of Kiso Yoshinaka, battles just after the Honnoji Incident, and the legend of Tawara Toda slaying a giant centipede — unfolded here."
    },
    "pageTitle": {
      "ja": "新幹線から見える瀬田の唐橋｜日本三名橋の由緒と車窓 | 新幹線の窓",
      "en": "Seta no Karahashi from the Shinkansen | One of Japan's Three Famous Bridges"
    },
    "pageHeading": {
      "ja": "京の手前で、歴史を渡る——瀬田の唐橋",
      "en": "Crossing history before Kyoto: Seta no Karahashi"
    },
    "pageHeadingChunks": {
      "ja": [
        "京の手前で、歴史を渡る——",
        "瀬田の唐橋"
      ],
      "en": [
        "Crossing history before Kyoto:",
        "Seta no Karahashi"
      ]
    },
    "metaDescription": {
      "ja": "京都駅の手前、新幹線のE席側に一瞬見える朱の欄干の橋が瀬田の唐橋。日本三名橋・近江八景のひとつで、壬申の乱・俵藤太の百足退治・木曽義仲の最期など、多くの日本史の舞台となった橋の由緒を紹介します。",
      "en": "Just before Kyoto, the warm-brown-railed bridge across the Seta River on the Seat E side is Seta no Karahashi. One of Japan's Three Famous Bridges and an Eight Views of Omi scene, it has been the setting of many turning points in Japanese history — from the 7th-century Jinshin War to the death of Kiso Yoshinaka."
    },
    "sectionHeading": {
      "ja": "瀬田の唐橋とはどんな橋？",
      "en": "What is Seta no Karahashi?"
    },
    "pageStory": {
      "ja": "瀬田の唐橋は、琵琶湖から流れ出た瀬田川に架かる橋で、滋賀県大津市瀬田に位置します。橋の始まりは大化年間（7世紀）以前まで遡るとされ、以来1400年近くにわたってこの地点に橋が架け続けられてきました。京・大津側から東国へ抜けるほぼ唯一の陸路上の主要橋であり、古代から中世・近世を通じて、東国と畿内の軍勢がぶつかる戦略上の要でした。「京の東の玄関」「唐橋を制する者は天下を制す」と評される所以です。現代の橋は昭和54年（1979年）に架け替えられた鉄筋コンクリート橋ですが、木造の伝統橋を踏襲した独特のシルエットと、唐茶色の欄干は今も変わりません。",
      "en": "Seta no Karahashi crosses the Seta River, which flows out of Lake Biwa, in Seta, Otsu City, Shiga Prefecture. Bridges have been recorded at this exact spot since before the mid-7th century, meaning some form of the crossing has stood here for close to 1,400 years. For most of Japanese history it was effectively the only major bridge on the land route between the capital region and the east — the natural clash point whenever eastern armies moved toward the capital or vice versa. Hence the phrase 'the eastern gate to Kyoto' and the old saying that whoever holds Karahashi holds the realm. The present bridge, reconstructed in reinforced concrete in 1979, keeps the silhouette and warm-brown railings of the traditional wooden bridge."
    },
    "explainer": {
      "heading": {
        "ja": "この橋にまつわる、日本史のエピソード",
        "en": "Famous stories tied to this bridge"
      },
      "ja": [
        "瀬田の唐橋を語るうえで欠かせないのが、672年の壬申の乱です。天智天皇の弟・大海人皇子（後の天武天皇）と、皇子の大友皇子との皇位継承争いは、この橋を境にした瀬田川の戦いで大海人側の勝利が決定的となりました。日本古代史における最大の内乱の帰結が決した場所でもあります。",
        "平安中期には、俵藤太（たわらとうた）こと藤原秀郷が、瀬田橋で美しい姫（実は琵琶湖の龍神）に頼まれ、三上山に住む巨大な百足を退治したという「百足退治」の伝説の舞台。三上山（近江富士）の項目とも重なるエピソードで、この橋と山、湖を結ぶ物語として今も語られています。",
        "源平合戦末期の1184年、木曽義仲は京から敗走する中で瀬田橋を目指し、粟津の戦いで討たれました。義仲の腹心・今井兼平が「橋の上で名乗って戦った」場面は『平家物語』の名場面のひとつです。1582年、本能寺の変の後、瀬田城主の山岡景隆はこの唐橋を焼き落として明智光秀の東進を阻止しようとしました。江戸期には東海道の重要な橋として絵図にも度々描かれ、歌川広重の『近江八景』にも「瀬田夕照（せたのせきしょう）」として登場します。",
        "実は日本語のことわざ「急がば回れ」も、この橋が生まれの地です。室町時代の連歌師・宗長（そうちょう）の歌「もののふの やばせの舟は 早くとも 急がば回れ 瀬田の長橋」——武士が京へ急ぐなら、比叡おろしの強風で危険な琵琶湖上の「矢橋（やばせ）の渡し」より、遠回りでも安全な瀬田の唐橋を陸路で渡れ、という意味です。この一首から「急ぐときこそ、遠回りに見えても安全確実な道を」という教訓が広まり、現代まで日常語として使われ続けています。窓から見える橋そのものが、日本人が今も口にすることわざの原風景です。"
      ],
      "en": [
        "One episode that cannot be left out is the Jinshin War of 672. In the succession struggle between Emperor Tenji's younger brother Prince Oama (later Emperor Tenmu) and Tenji's son Prince Otomo, the decisive battle for the capital was fought along the Seta River right at this bridge, with victory going to Prince Oama. In effect, the outcome of ancient Japan's largest civil war was settled here.",
        "In the middle Heian period, this bridge is the setting of the legendary Fujiwara no Hidesato — known as Tawara Toda — being asked by a beautiful woman (secretly the dragon deity of Lake Biwa) to slay a giant centipede living on Mt. Mikami. The story overlaps with the Omi Fuji entry on this site: bridge, mountain and lake are bound together as a single legend.",
        "In 1184, at the tail end of the Genpei War, the warlord Kiso Yoshinaka retreated from Kyoto toward Seta Bridge and was killed at the nearby Battle of Awazu. The scene in The Tale of the Heike where his loyal retainer Imai Kanehira 'names himself on the bridge and fights to the death' is one of that epic's most famous passages. In 1582, right after Akechi Mitsuhide killed Oda Nobunaga at the Honnoji Incident, Seta Castle lord Yamaoka Kagetaka burned this bridge in an attempt to block Mitsuhide's eastward advance. During the Edo period the bridge appears repeatedly in Tokaido guidebooks, and Utagawa Hiroshige's woodblock series Eight Views of Omi includes it as 'Evening Glow at Seta.'",
        "The Japanese proverb 'isogaba maware' — 'if you're in a hurry, take the long way around' — was born from this bridge. The Muromachi-era renga poet Socho wrote: 'For a warrior, even if the ferry across Lake Biwa from Yabase is faster, if you are truly in a hurry, cross by the long Seta Bridge instead.' The point: the Yabase ferry was quick but exposed to sudden dangerous winds off Mt. Hiei, while the land route via Seta no Karahashi was longer but reliably safe. From that single poem grew a proverb still used every day in modern Japanese, teaching that when time really matters, the trusted route beats the shortcut. The bridge outside the window is the original scene behind an expression the whole country still speaks."
      ]
    },
    "guideHighlight": {
      "ja": "京都駅が近づく前の数分、E席側の窓の外に川と橋を探してください。中の島を挟んで大橋・小橋が並ぶシルエットと、唐茶色の欄干が目印です。橋そのものは一瞬ですが、「あの下の川を、天下分け目の軍勢が何度も渡ろうとした」と思って眺めると、京都到着の直前の景色に別の重みが加わります。夜は橋の明かりが瀬田川の水面に映り、唐茶色の欄干の輪郭だけが闇に残ります。京都に着く前の、最後の見どころです。",
      "en": "In the last minutes before Kyoto Station, look toward Seat E for a river and a distinctive bridge. Watch for the two-span silhouette meeting at a central islet, framed by warm-brown railings. The bridge itself passes in a moment, but if you view it thinking 'countless armies fought to cross this water,' the last stretch into Kyoto carries a different kind of weight. At night the bridge lights sit on the surface of the Seta River and only the outline of the warm-brown railings is left against the dark — the last thing worth watching for before Kyoto."
    },
    "minutesFromTokyo": 127,
    "side": "E",
    "category": "notable",
    "confidence": "source-backed",
    "durationSec": 3,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "lake",
    "image": "images/20250909_seta_karahashi_c91256633.jpg",
    "photoCredit": {
      "ja": "@C91256633",
      "en": "@C91256633",
      "url": "https://x.com/C91256633/status/1965377316537925644"
    },
    "photos": [
      {
        "src": "images/20250820_seta_karahashi_letus10.jpg",
        "alt": {
          "ja": "晴れた日の瀬田の唐橋",
          "en": "Seta no Karahashi Bridge on a clear day"
        },
        "credit": {
          "ja": "新幹線の車窓から",
          "en": "Shinkansen window blog"
        },
        "sourceUrl": "https://cotetu.seesaa.net/article/517709224.html"
      },
      {
        "src": "images/20260629_2125_seta_karahashi_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の新幹線から見える瀬田の唐橋付近",
          "en": "Around Seta no Karahashi at night from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "夜の瀬田川を渡る光",
          "en": "Lights crossing the Seta River at night"
        }
      },
      {
        "src": "images/20260712_seta_karahashi_michikusa.jpg",
        "alt": {
          "ja": "新幹線のE席側から見える瀬田川と瀬田の唐橋付近",
          "en": "Seta River and the Seta no Karahashi area from Seat E"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "京都到着前、川と橋が一瞬ひらく昼の車窓",
          "en": "A daytime glimpse of the river and bridge before Kyoto."
        }
      },
      {
        "src": "images/20260914_seta-karahashi_cp0148_michikusa.jpg",
        "alt": {
          "ja": "夕暮れの瀬田の唐橋と川面",
          "en": "Seta Karahashi and the river at dusk"
        },
        "note": {
          "ja": "夕暮れの瀬田の唐橋と川面",
          "en": "Seta Karahashi and the river at dusk"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-14"
      }
    ],
    "references": [
      {
        "label": {
          "ja": "大津市観光協会: 瀬田の唐橋",
          "en": "Otsu Tourism: Seta no Karahashi Bridge"
        },
        "url": "https://otsu.or.jp/spot/detail/id/26"
      },
      {
        "label": {
          "ja": "びわ湖コモン: 瀬田の唐橋と『急がば回れ』の由来",
          "en": "Biwa-ko Common: The origin of the proverb 'isogaba maware' at Seta no Karahashi (Japanese only)"
        },
        "url": "https://biwacommon.com/cat003/seta-no-karahashi/"
      },
      {
        "label": {
          "ja": "Wikipedia: 瀬田の唐橋",
          "en": "Wikipedia: Seta no Karahashi Bridge"
        },
        "url": {
          "ja": "https://ja.wikipedia.org/wiki/%E7%80%AC%E7%94%B0%E3%81%AE%E5%94%90%E6%A9%8B",
          "en": "https://en.wikipedia.org/wiki/Seta_no_Karahashi"
        }
      },
      {
        "label": {
          "ja": "新幹線の車窓から: 瀬田の唐橋車窓記事",
          "en": "Shinkansen window blog: Seta no Karahashi window article (Japanese only)"
        },
        "url": "https://cotetu.seesaa.net/article/517709224.html"
      }
    ],
    "map": {
      "lat": 34.97306,
      "lng": 135.90611,
      "ja": "瀬田の唐橋",
      "en": "Seta no Karahashi Bridge"
    },
    "viewpoint": {
      "lat": 34.969755,
      "lng": 135.905686
    }
  },
  {
    "id": "kyoto-tower",
    "icon": "🗼",
    "ja": {
      "name": "京都タワーと京都駅前",
      "area": "京都駅周辺",
      "hook": "駅の向こうに、白い塔。",
      "story": "京都駅付近、E席側の街並みの向こうに京都タワーが現れます。灯台を思わせる白い姿から、京都駅ビルの大きな空間、夜のライトアップまで。到着の目印を、もう少しゆっくり眺めてみましょう。"
    },
    "en": {
      "name": "Kyoto Tower and Kyoto Station",
      "area": "Around Kyoto Station",
      "hook": "A white tower beyond the station.",
      "story": "Kyoto Tower rises beyond the rooftops on the Seat E side near Kyoto Station. Its lighthouse-inspired shape, the station building and the changing night lights make this arrival view worth a closer look."
    },
    "guideRoute": {
      "ja": "kyoto-station-views.html",
      "en": "en/kyoto-station-views.html",
      "zh-Hant": "zh-Hant/kyoto-station-views.html",
      "zh-Hans": "zh-Hans/kyoto-station-views.html",
      "ko": "ko/kyoto-station-views.html",
      "fr": "fr/kyoto-station-views.html",
      "de": "de/kyoto-station-views.html",
      "es": "es/kyoto-station-views.html",
      "it": "it/kyoto-station-views.html",
      "th": "th/kyoto-station-views.html"
    },
    "minutesFromTokyo": 129.9,
    "side": "E",
    "category": "classic",
    "confidence": "verified",
    "durationSec": null,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "city",
    "image": "images/20260704_kyoto-tower_michikusa.webp",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "references": [
      {
        "label": {
          "ja": "京都タワー",
          "en": "Kyoto Tower"
        },
        "url": {
          "ja": "https://www.kyoto-tower.jp/",
          "en": "https://www.kyoto-tower.jp/en/"
        }
      }
    ],
    "map": {
      "lat": 34.9875,
      "lng": 135.7592,
      "ja": "京都タワー",
      "en": "Kyoto Tower"
    },
    "viewpoint": {
      "lat": 34.98524,
      "lng": 135.761889
    }
  },
  {
    id: "toji",
    routeNote: { en: "Toward Shin-Osaka: look from the left-hand window (Seat A) just after leaving Kyoto. Toward Tokyo: look from the right-hand window (Seat A) just before arriving at Kyoto. The main viewing point is west of Kyoto Station; buildings can interrupt the view." },
    guideIntro: { en: "The main viewing point is between Kyoto and Shin-Osaka. Watch just after leaving Kyoto toward Shin-Osaka, or just before arriving at Kyoto toward Tokyo. Use the map below to place the pagoda beside the line." },
    icon: "⛩️",
    ja: { name: "東寺 五重塔", area: "京都駅 前後", hook: "「京都に来た」が、一瞬でわかる。", story: "京都駅の南、A席側の街並みの向こうに、黒々とした瓦屋根を重ねた五重塔がそびえます。これが東寺（教王護国寺）の五重塔。高さ54.8mは、現存する木造塔として日本最高。平安京遷都のわずか2年後、796年に創建された東寺そのものは、平安京の正門・羅城門の東に建てられた官立の大寺で、後に空海（弘法大師）に下賜され、日本の真言密教の根本道場となりました。塔自体は落雷などで4度焼失し、現在のものは1644年、徳川家光の寄進で再建された5代目。1200年にわたって京都の南のスカイラインを守ってきた塔が、新幹線の窓から一瞬で見える——京都駅西側の車窓を彩る目印です。" },
    en: { name: "To-ji Pagoda", area: "Around Kyoto Sta.", hook: "One glance, and you know it's Kyoto.", story: "South of Kyoto Station, on the Seat A side, a dark-tiled tower of stacked eaves rises above the roofs. This is the five-story pagoda of To-ji Temple (Kyo-o-gokoku-ji). At 54.8 meters it is the tallest surviving wooden tower in Japan. To-ji itself was founded in 796, just two years after the capital moved to Heian-kyo (Kyoto), as an official state temple guarding the eastern side of the Rajomon capital gate. Later it was granted to the priest Kukai (Kobo Daishi) and became the head training temple of Japan's Shingon esoteric Buddhism. The pagoda has burned down four times over the centuries; the current fifth iteration was rebuilt in 1644 with funding from the third Tokugawa shogun, Iemitsu. A tower that has anchored Kyoto's southern skyline for 1,200 years — the perfect announcement, from the Shinkansen window, that you have arrived in Kyoto." },
    pageTitle: {
      ja: "新幹線から見える東寺 五重塔｜日本一高い木造塔と京都到着の合図 | 新幹線の窓",
      en: "To-ji Five-Story Pagoda from the Shinkansen | Japan's Tallest Wooden Tower",
    },
    pageHeading: {
      ja: "京都到着を告げる、東寺の五重塔",
      en: "To-ji's five-story pagoda — Kyoto's arrival signal",
    },
    pageHeadingChunks: {
      ja: ["京都到着を告げる、", "東寺の五重塔"],
      en: ["To-ji's five-story pagoda —", "Kyoto's arrival signal"],
    },
    metaDescription: {
      ja: "京都駅前後、新幹線のA席側にそびえる黒瓦の塔は東寺（教王護国寺）の五重塔。高さ54.8mの日本最高木造塔、空海ゆかりの真言密教の根本道場、江戸期に徳川家光が再建した現在の塔まで、車窓と合わせて楽しむための背景を紹介します。",
      en: "Around Kyoto Station, the dark-tiled pagoda rising on the Seat A side belongs to To-ji Temple (Kyo-o-gokoku-ji). At 54.8 meters it is Japan's tallest surviving wooden tower. Learn about its 8th-century founding, its ties to Kukai's Shingon esoteric Buddhism, and today's Edo-era rebuild by shogun Iemitsu.",
    },
    sectionHeading: {
      ja: "東寺と五重塔——どんな歴史がある？",
      en: "To-ji and its pagoda — what's the story?",
    },
    pageStory: {
      ja: "東寺（正式には教王護国寺）は、796年（延暦15年）、平安京遷都からわずか2年後に、桓武天皇の勅願で羅城門の東に建てられた官立寺院です。西の対をなす西寺とともに、新しい都を仏教で護る「王城鎮護」の役目を担っていました。ところが西寺はやがて衰えて廃絶し、東寺だけが千年以上にわたり京の南に立ち続けています。823年、嵯峨天皇はこの東寺を空海（弘法大師）に下賜し、以後、東寺は日本における真言密教の根本道場となります。講堂に安置された立体曼荼羅（21躯の仏像群）は空海の構想を今に伝える傑作として国宝・重要文化財に多数指定されています。",
      en: "To-ji — formally, Kyo-o-gokoku-ji — was founded in 796 by imperial decree of Emperor Kanmu, just two years after the capital moved to Heian-kyo (present-day Kyoto). Built to the east of the Rajomon capital gate, it was paired with a western counterpart, Sai-ji, to serve as a Buddhist guardian of the new capital. Sai-ji later declined and disappeared, leaving To-ji alone to stand on the city's southern edge for more than a thousand years. In 823, Emperor Saga entrusted To-ji to the priest Kukai (Kobo Daishi), and from then on the temple became the head training center of Shingon esoteric Buddhism in Japan. Its Kodo hall houses the famous three-dimensional mandala — a group of 21 Buddhist statues realizing Kukai's vision, many of them designated National Treasures or Important Cultural Properties.",
    },
    explainer: {
      heading: { ja: "五重塔そのものを、もう少し", en: "A closer look at the pagoda itself" },
      ja: [
        "五重塔の建設は空海の発願で826年に始まりましたが、実際の完成には数十年を要し、9世紀後半にようやく初代の塔が姿を現したと伝わります。以降、888年・1055年・1563年・1635年に火災などで四度焼失を経験し、現在の塔は1644年（寛永21年）に江戸幕府3代将軍・徳川家光の寄進で再建された5代目です。高さ54.8mは、現存する木造塔としては国内最高で、木造建築全体としても屈指の巨大な塔になります。国宝に指定されており、京都のスカイラインを東西どこから見ても目印になる、都のシンボルです。",
        "内部は通常非公開ですが、心柱を中心に密教の五智如来を配し、扉絵や板絵で構造そのものが立体曼荼羅として設計されているのが特徴です。春・秋には特別公開があり、心柱と天井まで貫く縦の空間、内部の絢爛な装飾を実際に見ることができます。",
        "東寺全体でも、金堂（国宝、豊臣秀頼が再建）、講堂（重要文化財）、南大門（重要文化財）などが並び、1994年には「古都京都の文化財」の構成資産としてユネスコ世界文化遺産に登録されました。毎月21日の「弘法市（弘法さん）」は江戸期から続く縁日で、境内が骨董・古着・食べ物の屋台でにぎわう京都名物のひとつです。",
      ],
      en: [
        "Construction of the pagoda was initiated by Kukai in 826, but the first tower is thought to have been completed only in the late 9th century. Struck by lightning and destroyed by fire on four separate occasions — in 888, 1055, 1563 and 1635 — the pagoda you see today is the fifth iteration, rebuilt in 1644 with funding from the third Tokugawa shogun, Iemitsu. At 54.8 meters it is the tallest surviving wooden tower in Japan and among the tallest historical wooden structures anywhere. It is a National Treasure and a signature landmark of the Kyoto skyline in every direction.",
        "The interior is usually closed to the public, but it houses the Five Wisdom Buddhas around the central pillar, with door and panel paintings turning the structure itself into a three-dimensional mandala. Special seasonal openings in spring and autumn allow visitors to see the central pillar rising the full height of the tower and the elaborate inner decoration.",
        "The wider precinct includes the National Treasure Kondo (rebuilt by Toyotomi Hideyori), the Important Cultural Property Kodo, and the Nandaimon south gate. In 1994, To-ji was registered as part of the UNESCO World Heritage 'Historic Monuments of Ancient Kyoto.' The monthly Kobo-ichi flea market on the 21st, held here since Edo times, still fills the grounds with stalls for antiques, kimono and food — one of Kyoto's classic monthly events.",
      ],
    },
    guideHighlight: {
      ja: "東寺は京都駅の西側にあります。新大阪方面では京都駅を出てから、東京方面では京都駅に着く前に、A席側の窓を見てください。街並みの上に重なる黒い瓦屋根が目印です。",
      en: "Heading from Tokyo toward Shin-Osaka, keep an eye on the Seat A side just after Kyoto departure. Heading toward Tokyo, start watching the same side before Kyoto arrival. Look above the roofs for the dark, stacked eaves; the short glimpse changes as buildings pass in front.",
    },
    minutesFromTokyo: 131, side: "A", category: "classic", confidence: "verified", durationSec: 10, spotting: "moderate", visibleWhenCloudy: true, scene: "pagoda",
    image: "images/20260510_toji.png",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-05-10" },
    photos: [
      {
        src: "images/20260712_toji_michikusa.jpg",
        alt: { ja: "新幹線のA席側から見える東寺 五重塔", en: "To-ji Pagoda from Seat A on the Shinkansen" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-12",
        note: { ja: "京都駅の前後で見える五重塔", en: "The five-story pagoda seen around Kyoto Station" },
      },
      {
        src: "images/20260824_toji_michikusa.jpg",
        timeOfDay: "night",
        alt: { ja: "夕暮れの空を背に、金色に輝く東寺の五重塔", en: "To-ji's five-story pagoda glowing gold against the dusk sky" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-08-24",
        note: { ja: "夕暮れの中金色に輝く五重塔", en: "The pagoda glowing gold in the dusk" },
      },
      {
        src: "images/20260906_toji_night_michikusa.jpg",
        timeOfDay: "night",
        alt: { ja: "夜の京都に浮かぶ東寺の五重塔", en: "To-ji's five-story pagoda shining in Kyoto at night" },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-09-06",
        note: { ja: "暗い空を背に金色に光る五重塔", en: "The pagoda shines gold against the dark sky" },
      },
    ],
    media: {
      heading: { ja: "動画で見る東寺 五重塔", en: "To-ji Pagoda in motion" },
      description: { ja: "京都駅の手前、夕暮れにライトアップされた五重塔が流れていくところを動画でも確かめられます。", en: "See the floodlit pagoda slide past at dusk, just before Kyoto Station." },
      videos: [
        {
          kind: "youtube",
          id: "PYDg935DkAs",
          title: { ja: "夕闇に金色に輝く東寺五重塔", en: "To-ji Pagoda glowing gold in the dusk" },
          url: "https://www.youtube.com/watch?v=PYDg935DkAs",
        },
      ],
    },
    references: [REFERENCES.tojiOfficial, REFERENCES.tojiPagodaBunka, REFERENCES.toji],
    map: { lat: 34.980361, lng: 135.747694, ja: "東寺 五重塔", en: "To-ji Pagoda Kyoto" },
    viewpoint: { lat: 34.985303, lng: 135.746690 },
  },
  {
    id: "rakusai-egg-tanks",
    icon: "🏭",
    ja: { name: "洛西浄化センターの卵形タンク", area: "京都 → 新大阪（長岡京付近）", hook: "窓の先に、巨大なたまご。", story: "京都を出てA席側を眺めていると、たまねぎ型の巨大な構造物が二つ現れ、数秒で流れ去ります。長岡京市の洛西浄化センターにある「卵形汚泥消化タンク」です。街の下水をきれいにした後に残る汚泥を処理する設備で、あの不思議な形にも理由があります。" },
    en: { name: "Rakusai's Egg-Shaped Digestion Tanks", area: "Kyoto → Shin-Osaka, near Nagaokakyo", hook: "Two giant eggs beside the tracks.", story: "After Kyoto, two giant onion-shaped structures appear at the Seat A window and vanish within seconds. They are egg-shaped sludge digestion tanks at Rakusai's wastewater treatment centre in Nagaokakyo. They process what remains after wastewater is cleaned, and their unusual shape has a practical purpose." },
    pageTitle: { ja: "新幹線から見える洛西浄化センターの卵形汚泥消化タンク | 新幹線の窓", en: "Rakusai's Egg-Shaped Sludge Digestion Tanks from the Shinkansen" },
    pageHeading: { ja: "洛西浄化センターの卵形汚泥消化タンク", en: "Rakusai's egg-shaped sludge digestion tanks" },
    pageHeadingChunks: { ja: ["洛西浄化センターの", "卵形汚泥消化タンク"], en: ["Rakusai's egg-shaped", "sludge digestion tanks"] },
    metaDescription: { ja: "京都から新大阪へ向かうA席側に見える、洛西浄化センターのたまねぎ型の巨大構造物。その正体「卵形汚泥消化タンク」と、汚泥を減らす仕組みを紹介。", en: "Two giant onion-shaped tanks appear from Seat A after Kyoto. Discover the egg-shaped sludge digestion tanks at Rakusai and why wastewater treatment needs them." },
    sectionHeading: { ja: "たまねぎ型の巨大タンク、何をしている？", en: "What do the onion-shaped tanks do?" },
    pageStory: { ja: "京都駅を出て新大阪へ向かい、長岡京市に入るころ、A席側の低い建物の上にふくらんだ輪郭が二つ現れます。たまねぎ型にも、巨大なたまごにも見える正体は、洛西浄化センターの卵形汚泥消化タンク。京都府の施設仕様では直径24m・高さ44m・有効容量9,600m³の槽が二つあります。写真は2026年9月19日の下り列車から撮影しました。", en: "Heading from Kyoto toward Shin-Osaka, look above the lower buildings on Seat A near Nagaokakyo. Two shapes resembling giant onions or eggs suddenly rise into view. Kyoto Prefecture's specification identifies them as egg-shaped sludge digestion tanks, each 24 metres across, 44 metres high and with a usable capacity of 9,600 cubic metres. Our photograph was taken from a westbound train on 19 September 2026." },
    explainer: {
      heading: { ja: "街の水をきれいにした、その先の仕事", en: "What happens after the water is cleaned?" },
      ja: [
        "洛西浄化センターは、京都市・向日市・長岡京市・大山崎町にまたがる桂川右岸の下水を処理する京都府の施設です。下水の汚れを微生物が取り込むと、その微生物などが汚泥として残ります。卵形タンクの中では酸素を使わない微生物の働きで汚泥の有機分を分解し、量を減らすとともに消化ガスを生み出します。車窓の巨大な二基は、水をきれいにした後の工程を担っています。",
        "なぜ卵形なのか。内側が滑らかな曲面なので、底に砂や汚泥がたまりにくく、混ぜやすい形です。京都府の仕様には上下方向にかき混ぜる攪拌機と汚泥循環ポンプが記載されています。外から見える丸い輪郭は飾りではなく、中身を動かし続けるための設計です。卵形タンク一般の仕組みは京都市の解説でも確認できますが、車窓の二基は京都府の洛西浄化センターの設備です。",
        "この施設の役割はタンクだけでは終わりません。京都府は、処理施設の上を「アクアパルコ洛西」という公園にし、きれいにした水を長岡京市の勝竜寺城公園でも再利用していると紹介しています。数秒だけ見えるたまねぎ型の背後には、街の水を戻し、資源を使い直す大きな仕組みがあります。",
      ],
      en: [
        "Rakusai is a Kyoto Prefecture treatment centre serving communities on the right bank of the Katsura River, including parts of Kyoto, Muko, Nagaokakyo and Oyamazaki. Microbes help clean the wastewater, leaving sludge behind. Inside these tanks, other microbes break down its organic matter without oxygen, reducing the sludge and producing digestion gas. The two enormous shapes are part of the work that continues after the water looks clean.",
        "Why an egg? Smooth curved walls leave fewer places for sand and sludge to settle and make the contents easier to mix. Kyoto Prefecture's specification lists vertical screw mixers and sludge circulation pumps here. The rounded outline is engineering, not decoration. Kyoto City's explanation describes how egg-shaped tanks work in general; the pair in this view belongs to Kyoto Prefecture's Rakusai centre.",
        "The wider site has another life above ground. Kyoto Prefecture says the space over its treatment facilities is used as Aqua Parco Rakusai, while treated water is reused at Shoryuji Castle Park in Nagaokakyo. The giant onions that flash past the window belong to a much larger system for cleaning water and using resources again.",
      ],
    },
    guideHighlight: { ja: "京都を出たらA席側へ。低い建物の上に二つのたまねぎ型が並ぶのが目印です。", en: "After Kyoto, watch Seat A for two onion-shaped silhouettes above the lower buildings." },
    minutesFromTokyo: 135, side: "A", category: "curious", confidence: "verified", durationSec: 5, spotting: "easy", scene: "solar", visibleWhenCloudy: true,
    photos: [
      {
        "src": "images/20260924_rakusai-egg-tanks_8885_michikusa.jpg",
        "alt": {
          "ja": "朝焼けの洛西浄化センターの卵形タンク",
          "en": "Rakusai’s egg-shaped tanks in the dawn light"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝焼けの洛西浄化センターの卵形タンク",
          "en": "Rakusai’s egg-shaped tanks in the dawn light"
        }
      },
      {
        "src": "images/20260924_rakusai-egg-tanks_10371_michikusa.jpg",
        "alt": {
          "ja": "朝焼けの洛西浄化センターの卵形タンク",
          "en": "Rakusai’s egg-shaped tanks in the dawn light"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "朝焼けの洛西浄化センターの卵形タンク",
          "en": "Rakusai’s egg-shaped tanks in the dawn light"
        }
      }
    ],
    image: "images/20260919_rakusai_egg_tanks_michikusa.jpg",
    photoCredit: { ja: "michikusa", en: "michikusa", date: "2026-09-19", note: { ja: "A席から見た二つの卵形タンク", en: "Two egg-shaped tanks from Seat A" } },
    media: { heading: { ja: "動画で見る卵形タンク", en: "See the tanks in motion" }, description: { ja: "車窓からの動画をYouTubeで見ることができます。", en: "Watch a train-window video of the tanks on YouTube." }, videos: [{ kind: "youtube", id: "geqKd62HV5Y", url: "https://www.youtube.com/watch?v=geqKd62HV5Y", title: { ja: "洛西浄化センターの卵形タンク", en: "Egg-shaped tanks at Rakusai" } }] },
    references: [
      { label: { ja: "京都府：洛西浄化センター施設仕様", en: "Kyoto Prefecture: Rakusai facility specification (Japanese)" }, url: "https://www.pref.kyoto.jp/ryuiki/news/documents/07kyoutsushiyousyo.pdf" },
      { label: { ja: "京都府：桂川右岸流域下水道と洛西浄化センター", en: "Kyoto Prefecture: Rakusai and the Katsura River sewer system (Japanese)" }, url: "https://www.pref.kyoto.jp/ryuiki/ugan-rakusai.html" },
      { label: { ja: "京都市：卵形汚泥消化タンクの仕組み", en: "Kyoto City: how egg-shaped digestion tanks work (Japanese)" }, url: "https://www.city.kyoto.lg.jp/suido/page/0000241781.html" },
      { label: { ja: "土木ウォッチング：卵形汚泥消化タンクの例（横浜市）", en: "Doboku Watching: an egg-shaped tank in Yokohama (Japanese)" }, url: "https://www.doboku-watching.com/index.php?Kiji_Detail&kijiId=2" },
    ],
    map: { lat: 34.90956964, lng: 135.70650466, ja: "洛西浄化センター卵形汚泥消化タンク付近", en: "Rakusai egg-shaped digestion tanks" },
    viewpoint: { lat: 34.90967319, lng: 135.70612273 },
  },
  {
    "id": "yamazaki-distillery",
    "icon": "🥃",
    "ja": {
      "name": "サントリー山崎蒸溜所",
      "area": "京都 → 新大阪（島本町）",
      "hook": "車窓に、ウイスキーの故郷。",
      "story": "天王山のふもと、屋根と電線の向こうに「山崎」の文字が現れます。ここは1923年に建設が始まったサントリー山崎蒸溜所。シングルモルトウイスキー「山崎」が生まれる場所を、京都〜新大阪のE席側から探してみてください。"
    },
    "en": {
      "name": "Suntory Yamazaki Distillery",
      "area": "Kyoto → Shin-Osaka (Shimamoto)",
      "hook": "A whisky name becomes a place.",
      "story": "You may know Yamazaki from a bottle or a bar menu. Between Kyoto and Shin-Osaka, its distillery appears beyond the rooftops on the Seat E side. Beneath wooded hills in Shimamoto, Osaka Prefecture, Suntory has made malt whisky since the 1920s."
    },
    "pageTitle": {
      "ja": "新幹線から見える山崎蒸溜所｜ウイスキーの故郷をE席側から | 新幹線の窓",
      "en": "Yamazaki Distillery from the Shinkansen | A Whisky Landmark near Kyoto"
    },
    "pageHeading": {
      "ja": "車窓で出会う、ウイスキーの山崎",
      "en": "Yamazaki, beyond the window"
    },
    "pageHeadingChunks": {
      "ja": [
        "車窓で出会う、",
        "ウイスキーの山崎"
      ]
    },
    "metaDescription": {
      "ja": "京都〜新大阪のE席側に見えるサントリー山崎蒸溜所。1923年の着工と1984年の銘柄誕生、シングルモルトの意味、車窓で探す目印を写真で紹介。島本町の水と気候の物語へもつながります。",
      "en": "Spot Suntory’s Yamazaki Distillery from the E-seat side between Kyoto and Shin-Osaka. Discover the whisky behind the name and official English visitor information."
    },
    "sectionHeading": {
      "ja": "蒸溜所と銘柄、二つの「山崎」の始まり",
      "en": "The place behind the whisky name"
    },
    "pageStory": {
      "ja": "サントリー山崎蒸溜所は、大阪府島本町の天王山のふもとにあります。鳥井信治郎が日本の風土でウイスキーをつくろうと、1923年に建設に着手しました。一方、銘柄としてのシングルモルトウイスキー「山崎」が発売されたのは1984年。車窓に見えるのは、いま知られる銘柄より長い歴史を持つ、日本のモルトウイスキーづくりの出発点です。",
      "en": "Yamazaki is more than a name on a whisky label. Suntory founder Shinjiro Torii began building this malt whisky distillery in 1923; the single malt named Yamazaki followed in 1984. Although often described as near Kyoto, the distillery’s address is in Shimamoto, Osaka Prefecture. It is a place you can glimpse on the journey between Kyoto and Shin-Osaka."
    },
    "pageStoryLink": {
      "ja": {
        "route": "sudoori/stories/shimamoto.html",
        "label": "なぜこの土地に？ 素通りの街・島本町を読む →"
      }
    },
    "pageChapters": [
      {
        "id": "single-malt",
        "kind": "background",
        "eyebrow": "THE WHISKY",
        "heading": {
          "ja": "「シングル」は、ひとつの蒸溜所。",
          "en": "One distillery, many component whiskies"
        },
        "paragraphs": {
          "ja": [
            "シングルモルトの「シングル」は、ひとつの蒸溜所を指し、「モルト」は原料の麦芽を表します。「山崎」は、山崎蒸溜所で生まれたモルト原酒を組み合わせてつくられるウイスキーです。ひとつの樽から、そのまま瓶に詰めた酒という意味ではありません。",
            "山崎蒸溜所では、発酵槽や蒸溜釜、熟成樽を使い分け、多様な原酒をつくり分けています。それぞれの香味を見極め、組み合わせることで、一つの蒸溜所から生まれる味わいを形にしていきます。窓の向こうの建物は、そのものづくりが続く場所です。"
          ],
          "en": [
            "In single malt, “single” refers to one distillery; “malt” refers to malted grain. Yamazaki brings together malt whiskies made at Yamazaki Distillery. It does not mean that every bottle comes from just one cask.",
            "Different fermentation vessels, stills and maturation casks help the distillery create a range of component whiskies. Combining those characters is part of making the finished single malt. The familiar name on the bottle belongs to a place where that work continues."
          ]
        }
      },
      {
        "id": "yamazaki-label",
        "kind": "background",
        "eyebrow": "A NAME TO RECOGNISE",
        "heading": {
          "ja": "土地の名が、世界へ伝わる銘柄に。",
          "en": "A Japanese name recognised overseas"
        },
        "paragraphs": {
          "ja": [
            "シングルモルト「山崎」は1984年3月14日に発売されました。ラベルの「山崎」の文字を手がけたのは、2代目マスターブレンダーの佐治敬三。土地の名前を冠したウイスキーに、つくり手の思いを込めました。",
            "2003年には「山崎12年」が、英国の国際的な酒類品評会インターナショナル・スピリッツ・チャレンジで金賞を受賞しました。海外でも知られるウイスキーの名前を、日本の風景の中に見つける。短い車窓にも、そんなつながりがあります。"
          ],
          "en": [
            "Yamazaki single malt was launched on 14 March 1984. Its Japanese label lettering was written by Keizo Saji, Suntory’s second master blender. The whisky takes its name from the place where it is made.",
            "Yamazaki 12 won gold at the International Spirits Challenge in 2003. If you have encountered the name overseas, spotting the distillery gives it a place on your map of Japan. You can enjoy that connection without being a whisky expert."
          ]
        }
      },
      {
        "id": "water-and-place",
        "kind": "background",
        "eyebrow": "THE PLACE",
        "heading": {
          "ja": "山と川のあいだで、原酒を育てる。",
          "en": "Water, hills and time"
        },
        "paragraphs": {
          "ja": [
            "山崎の良質な水と、桂川・宇治川・木津川が合流する一帯の湿潤な気候は、蒸溜所がこの土地を選んだ背景にあります。仕込みに使う水から樽で過ごす時間まで、土地の条件がウイスキーづくりに関わります。水無瀬の名水や山と川の話は、「素通りの街」の島本町編でたどれます。"
          ],
          "en": [
            "The area’s water and humid climate helped make Yamazaki the chosen site. Rivers and surrounding hills are part of the setting in which the whisky is made and matured. The buildings you see from the train belong to that landscape, rather than standing apart from it."
          ]
        }
      },
      {
        "id": "visit",
        "kind": "background",
        "eyebrow": "PLAN A VISIT",
        "heading": {
          "ja": "いつか降りて、ものづくりの現場へ。",
          "en": "Plan a visit separately from the train ride"
        },
        "paragraphs": {
          "ja": [
            "車窓からは建物の外観を眺められます。製造や熟成の現場をもっと知りたくなったら、サントリーの公式サイトで見学・入場の予約案内を確認してみてください。訪問には公共交通機関が案内されており、一般駐車場はありません。"
          ],
          "en": [
            "The Shinkansen offers a glimpse of the outside. Exploring inside is a separate local trip: start with Suntory’s official English visitor information and reservation links, then check the visit options, conditions and transport guidance before planning your day."
          ]
        }
      },
      {
        "id": "beer-connection",
        "languages": [
          "en"
        ],
        "kind": "background",
        "eyebrow": "MORE TO EXPLORE",
        "heading": {
          "ja": "旅の飲み物と、沿線の風景。",
          "en": "Another taste of the journey"
        },
        "paragraphs": {
          "en": [
            "Suntory also makes The Premium Malt’s beer. Our Beer on the Shinkansen guide introduces familiar Japanese lagers and the Kirin and Sapporo breweries along the line: more names to connect with the landscape."
          ]
        },
        "storyLink": {
          "en": {
            "route": "en/beer-on-shinkansen.html",
            "label": "Read Beer on the Shinkansen →"
          }
        }
      }
    ],
    "explainer": {
      "heading": {
        "ja": "茶色い建物と「山崎」の文字を探す",
        "en": "Look for brown buildings and the 山崎 lettering"
      },
      "ja": [
        "E席側の山すそにある、大きな茶色い建物が目印です。壁面の「SUNTORY YAMAZAKI DISTILLERY」と、縦に並ぶ「山崎」の文字を探してみてください。手前には住宅の屋根と電線が重なります。",
        "近くの屋根が流れても、その奥の山すそへ目を向けると建物を追いやすくなります。写真に写った棟の用途は外観だけでは特定せず、蒸溜所の建物として紹介しています。"
      ],
      "en": [
        "Watch the wooded hillside on the Seat E side for the large brown buildings. Look for SUNTORY YAMAZAKI DISTILLERY and the vertical 山崎 lettering. Houses and overhead wires cross the foreground.",
        "Keep your gaze beyond the nearby rooftops towards the hill. The photographs show the distillery’s buildings, but do not identify the purpose of each individual building."
      ]
    },
    "guideHighlight": {
      "ja": "新大阪→京都では進行方向の左、京都→新大阪では右のE席側です。山すその茶色い建物へ先に目を向け、屋根や電線の奥に「山崎」の文字を探してください。",
      "en": "Use the E-seat side: left from Shin-Osaka towards Kyoto, right from Kyoto towards Shin-Osaka. Watch the brown buildings beneath the hills and look beyond the rooftops and wires for the Yamazaki lettering."
    },
    "minutesFromTokyo": 136.25,
    "side": "E",
    "category": "notable",
    "confidence": "verified",
    "durationSec": null,
    "scene": "hills",
    "visibleWhenCloudy": true,
    "pageFacts": {
      "visibilityNote": {
        "ja": "総可視時間は未計測。写真で確認した短い区間を手がかりに、早めに窓を見てください",
        "en": "The full viewing window has not been measured. Be ready early; rooftops and wires partly screen the view."
      }
    },
    "image": "images/20260924_yamazaki-distillery_6867_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-09-24"
    },
    "photos": [
      {
        "src": "images/20260924_yamazaki-distillery_4134_michikusa.jpg",
        "width": 1280,
        "height": 720,
        "alt": {
          "ja": "屋根と電線の向こう、山すそに見えるサントリー山崎蒸溜所",
          "en": "Suntory Yamazaki Distillery beneath wooded hills, beyond rooftops and wires"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "広い眺め。新大阪から京都へ向かう車窓から",
          "en": "The wider view, travelling from Shin-Osaka towards Kyoto"
        }
      },
      {
        "src": "images/20261114_yamazaki-distillery_3654_michikusa.jpg",
        "alt": {
          "ja": "山すその建物に「山崎」「SINCE 1923」の文字が見えます。",
          "en": "The Yamazaki Distillery building with the “SINCE 1923” sign."
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "",
        "note": {
          "ja": "山すその建物に「山崎」「SINCE 1923」の文字が見えます。",
          "en": "The Yamazaki Distillery building with the “SINCE 1923” sign."
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見る山崎蒸溜所",
        "en": "Yamazaki Distillery in motion"
      },
      "description": {
        "ja": "新幹線の車窓から見える山崎蒸溜所の動画です。",
        "en": "See Yamazaki Distillery from the Shinkansen window."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "HaZ9nYFWmzc",
          "url": "https://www.youtube.com/watch?v=HaZ9nYFWmzc",
          "title": {
            "ja": "[新幹線の車窓] サントリー山崎蒸留所",
            "en": "[新幹線の車窓] サントリー山崎蒸留所"
          }
        }
      ],
      "platformNote": {
        "ja": "動画はYouTubeの公式埋め込みを利用しています。",
        "en": "This video uses the official YouTube embed."
      }
    },
    "references": [
      {
        "label": {
          "ja": "サントリー山崎蒸溜所：見学・予約",
          "en": "Suntory Yamazaki Distillery: visits and reservations"
        },
        "url": {
          "ja": "https://www.suntory.co.jp/factory/yamazaki/",
          "en": "https://www.suntory.com/factory/yamazaki/"
        }
      },
      {
        "label": {
          "ja": "サントリー：シングルモルト「山崎」の誕生と歩み",
          "en": "Suntory: the birth and history of Yamazaki (Japanese)"
        },
        "url": "https://www.suntory.co.jp/factory/blog-d/000127.html"
      },
      {
        "label": {
          "ja": "サントリー：シングルモルトウイスキーとは",
          "en": "Suntory: what single malt means (Japanese)"
        },
        "url": "https://www.suntory.co.jp/whisky/yamazaki/yamazaki_club/001/"
      },
      {
        "label": {
          "ja": "サントリー：山崎蒸溜所リニューアル（製造・風土）",
          "en": "Suntory: distillery production and environment (Japanese)"
        },
        "url": "https://www.suntory.co.jp/news/article/14475.html"
      },
      {
        "label": {
          "ja": "サントリー山崎蒸溜所：アクセス",
          "en": "Suntory Yamazaki Distillery: access and transport"
        },
        "url": {
          "ja": "https://www.suntory.co.jp/factory/yamazaki/access/",
          "en": "https://www.suntory.com/factory/yamazaki/access/"
        }
      }
    ],
    "map": {
      "lat": 34.8924574,
      "lng": 135.6744508,
      "ja": "サントリー山崎蒸溜所",
      "en": "Suntory Yamazaki Distillery"
    },
    "viewpoint": {
      "lat": 34.89154,
      "lng": 135.681904
    }
  },
  {
    "id": "hirakata-park-wheel",
    "icon": "🎡",
    "ja": {
      "name": "ひらパーの観覧車",
      "area": "京都 → 新大阪",
      "hook": "淀川の向こうに、観覧車。",
      "story": "京都を出て新大阪へ向かう終盤、淀川の対岸にぽつんと観覧車が立っています。ひらかたパークの「スカイウォーカー」。最頂部は約80mあり、2km以上離れた線路からでもはっきり見つかります。よく見ると輪の右手に、白く波打つ骨組みが横に伸びています。ジェットコースター「レッドファルコン」の軌道です。ひらかたパークは1912年からこの地で続く、日本でいちばん古い遊園地。もとは京阪電車が沿線に人を呼ぶために作った遊園地で、いまも京阪の子会社が運営しています。地元では「ひらパー」。点灯している夜は、青と金の輪が薄暮の街に浮かびます。もうすぐ新大阪、という合図の一景です。"
    },
    "en": {
      "name": "The Hirakata Park Ferris Wheel",
      "area": "Kyoto → Shin-Osaka",
      "hook": "A Ferris wheel across the river.",
      "story": "In the last stretch from Kyoto toward Shin-Osaka, a lone Ferris wheel stands on the far bank of the Yodo River. It is the Skywalker at Hirakata Park, reaching about 80 metres at the top — tall enough to pick out clearly from a line more than two kilometres away. Look to its right and a pale undulating lattice runs sideways: the track of the Red Falcon rollercoaster. Hirakata Park has operated on this site since 1912 and is the oldest amusement park still running in Japan. A railway company built it to draw passengers out along its new line, and a subsidiary of that same railway still runs it today. When the wheel is lit, a ring of blue and gold stands above the town at dusk. Treat it as your signal that Shin-Osaka is close."
    },
    "pageTitle": {
      "ja": "新幹線から見えるひらパーの観覧車｜京都〜新大阪のA席で探す | 新幹線の窓",
      "en": "The Hirakata Park Ferris Wheel from the Shinkansen | Spotting It from Seat A | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "淀川の対岸に立つ、ひらパーのスカイウォーカー",
      "en": "The Hirakata Park Ferris wheel across the Yodo"
    },
    "pageHeadingChunks": {
      "ja": [
        "淀川の対岸に立つ、",
        "ひらパーの",
        "スカイウォーカー"
      ],
      "en": [
        "The Hirakata Park Ferris wheel",
        "across the Yodo"
      ]
    },
    "metaDescription": {
      "ja": "東海道新幹線の京都〜新大阪、A席側の淀川の向こうに見えるひらかたパークの観覧車スカイウォーカー。夜のライトアップの見え方、高さ約80m、線路からの距離、見えるタイミングを、車窓写真と動画・地図で解説します。",
      "en": "Between Kyoto and Shin-Osaka, the Seat A side shows the Skywalker Ferris wheel at Hirakata Park across the Yodo River. How it looks lit up at night, its height, its distance from the line and exactly when to watch, with window photos, video and a map."
    },
    "sectionHeading": {
      "ja": "あの観覧車は、何の遊園地？",
      "en": "What is that amusement park?"
    },
    "pageStory": {
      "ja": "ひらかたパークは、いま日本でいちばん古くから続いている遊園地です。前身は1910年（明治43年）、京阪電車の開通に合わせて寝屋川市の香里駅近くに開かれた「香里遊園地」。1912年（大正元年）に現在の枚方へ移り、以後この場所で営業を続けています。運営は今も京阪電気鉄道の子会社です。つまりこれは、鉄道会社が沿線に人を呼ぶために作った遊園地が、100年以上そのまま生き残っている姿でもあります。開園の年の秋、東京・両国国技館で人気を集めていた菊人形展を香里遊園地で開いたところ大好評となり、以後「菊人形」がひらかたパークの代名詞になりました。ひらかた大菊人形は2005年12月4日の「義経」を最後に96年の歴史を閉じましたが、いまも園内には菊人形が飾られ、翌年には市民ボランティアの会も生まれています。地元では「ひらパー」と呼ばれ、俳優の岡田准一さんが2代目「ひらパー兄さん」、のちに園長を務めたキャンペーンでも知られます。年間来園者数100万人という達成条件付きの園長就任は、2014年度に約104万人で見事にクリアしました。",
      "en": "Hirakata Park is the oldest amusement park still operating in Japan. It began in 1910 as Kori Amusement Park, opened beside a station on a brand-new Keihan Railway line, and moved to its present site in Hirakata in 1912; it has run here ever since, and is still operated by a Keihan Railway subsidiary. That lineage matters more than it sounds. In early twentieth-century Japan, private railway companies routinely built amusement parks, department stores and baseball grounds at the ends of their lines in order to create passengers — a business model that shaped the suburbs of Osaka and Tokyo. Hirakata Park is that model still running, more than a century later, and you are looking at it from another railway. In its first autumn the park staged an exhibition of kiku-ningyo — life-size figures costumed in living chrysanthemum blooms, an exhibition art then popular in Tokyo — and the chrysanthemum dolls became the park's signature for the next 96 seasons, until the last one closed in December 2005 as the craftsmen aged out and no successors came. Dolls are still displayed in the park, and a citizens' volunteer group formed the following year to keep the craft alive locally."
    },
    "explainer": {
      "heading": {
        "ja": "見つけ方と、窓に写るもの",
        "en": "How to find it, and what else is in the frame"
      },
      "ja": [
        "東海道新幹線は京都を出たあと、淀川の北側を高槻・茨木・摂津と抜けて新大阪へ向かいます。ひらかたパークがあるのは川の南側、枚方市枚方公園町。線路からの距離は約2.3kmあり、決して近くはありません。それでも見つかるのは、観覧車スカイウォーカーの最頂部が約80mと高く、周囲に同じ高さのものがないからです。マンション群の屋根の上に、輪だけがひとつ抜き出て見えます。",
        "東京から新大阪へ向かう場合はA席側です。京都を出てしばらく走り、727看板でおなじみの高槻あたりを過ぎたころ、進行方向左手のやや遠くに輪が現れます。ビルではなく「輪」を探すのが確実です。距離があるので、手前の高圧鉄塔やマンションに紛れて見落としやすい一景でもあります。地平線のあたりではなく、屋根の少し上の高さに視線を置いてください。",
        "見えているのは観覧車だけではありません。輪の右手に、白く波打つ骨組みが横に長く伸びています。ジェットコースター「レッドファルコン」の軌道で、全長1,300m・最高速度は時速70km。園内でいちばん大きな乗り物です。観覧車の輪とコースターの起伏、この二つが並んで見えたら、それがひらかたパークだと確信して構いません。",
        "日中は白っぽい骨組みだけなので難易度が上がります。スカイウォーカーが点灯している夜は、青や金の輪が浮かび、見つけやすくなります。夜間営業・点灯日は公式カレンダーを確認してください。ゴンドラは10色あり、ひとつに最大5人まで乗れます。",
        "昼の写真では、手前の青い鷺打橋も目印になります。橋を見つけたら、さらに奥の街並みへ視線を移してください。観覧車は橋とは別の、淀川の対岸にあります。"
      ],
      "en": [
        "After Kyoto, the Tokaido Shinkansen runs along the north side of the Yodo River through Takatsuki, Ibaraki and Settsu on its way to Shin-Osaka. Hirakata Park sits on the south side, in Hirakata City. It is about 2.3 kilometres from the line — not close at all. You can still find it because the Skywalker Ferris wheel reaches roughly 80 metres at the top and nothing around it is anywhere near that tall, so the wheel alone lifts clear of the apartment rooftops.",
        "Heading from Tokyo toward Shin-Osaka, this is a Seat A view. A while after Kyoto, around the Takatsuki area familiar from the 727 signs, a ring appears in the middle distance to the left. Look for a ring, not a building — that is the reliable cue. Because of the distance it is easy to lose among the pylons and apartment blocks in front, so keep your eyes a little above the rooflines rather than on the horizon.",
        "The wheel is not the only thing in the frame. To its right, a pale undulating lattice runs a long way sideways: that is the track of the Red Falcon, the park's biggest ride, 1,300 metres long and reaching 70 km/h. A ring and a rollercoaster's humps side by side is the combination that confirms you are looking at Hirakata Park and not some other tower.",
        "In daylight the structures are only pale skeletons, which makes them harder to pick out. When the Skywalker is lit, its blue and gold ring is easier to pick out after dark. Check the park’s official calendar for evening opening and illumination dates. The wheel's gondolas come in ten colours and seat up to five people each.",
        "In daylight, the blue Sagiuchi Bridge offers a foreground clue. Move your gaze beyond it toward the buildings on the far side of the Yodo; the wheel is farther away than the bridge."
      ]
    },
    "guideHighlight": {
      "ja": "高槻を過ぎたら、A席側の屋根の少し上を見てください。ビルではなく「輪」を探すのが確実です。観覧車が点灯している夜は、輪を見つけやすくなります。夜間営業・点灯日は公式カレンダーを確認してください。",
      "en": "Once past Takatsuki, look a little above the rooflines on the Seat A side, and search for a ring rather than a building. When the wheel is lit, its outline is easier to find after dark. Check the park’s official calendar for evening opening and illumination dates."
    },
    "minutesFromTokyo": 139,
    "side": "A",
    "category": "notable",
    "confidence": "verified",
    "durationSec": 10,
    "spotting": "moderate",
    "visibleWhenCloudy": true,
    "scene": "solar",
    "routeNote": {
      "ja": "上下どちらもA席側です。東海道新幹線は編成の向きが変わらないため、A席は常に線路の南側になります。変わるのは進行方向に対する左右だけで、東京から新大阪へ向かうときは左手、新大阪から東京へ向かうときは右手です。上り列車では新大阪を出ておよそ6分後に現れます。",
      "en": "Seat A in both directions. Tokaido Shinkansen sets keep the same orientation, so Seat A is always on the southern side of the line; only its relation to your direction of travel changes — on your left toward Shin-Osaka, on your right toward Tokyo. On an eastbound train it appears about six minutes after leaving Shin-Osaka."
    },
    "image": "images/20260824_hirakata_park_wheel_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "note": {
        "ja": "2026-08-24・上りのぞみ104号、18:45頃。輪の右手に伸びる白い骨組みがレッドファルコンの軌道",
        "en": "24 August 2026, eastbound Nozomi 104, around 18:45. The pale lattice to the right of the wheel is the Red Falcon's track."
      }
    },
    "photos": [
      {
        "src": "images/20260824_hirakata_park_wheel_wide_michikusa.jpg",
        "alt": {
          "ja": "夕焼けの空の下、淀川の対岸に小さく光るひらパーの観覧車",
          "en": "The Hirakata Park wheel glowing across the Yodo River under a sunset sky"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-24",
        "note": {
          "ja": "引きで見ると、マンション群と高圧鉄塔のなかに輪がひとつ",
          "en": "Pulled back, the wheel is a single ring among apartment blocks and pylons."
        }
      },
      {
        "src": "images/20261004_hirakata_park_wheel_night_37994_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "青と白に光るひらパー観覧車",
          "en": "Hirakata Park wheel glowing at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-04"
      },
      {
        "src": "images/20260906_hirakata_park_wheel_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の淀川越しに光るひらパーの観覧車",
          "en": "The Hirakata Park wheel glowing across the Yodo River at night"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-06",
        "note": {
          "ja": "夜の街並みに青白く浮かぶ観覧車",
          "en": "The wheel glows blue-white above the night skyline"
        }
      },
      {
        "src": "images/20261010_hirakata-park-wheel_105071_michikusa.jpg",
        "alt": {
          "ja": "日中の新幹線から見えるひらパーの観覧車",
          "en": "Hirakata Park’s Ferris wheel seen from the Shinkansen by day"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "街並みの向こうに見える、昼のスカイウォーカー",
          "en": "Skywalker above the distant buildings in daylight"
        }
      },
      {
        "src": "images/20261010_hirakata-park-wheel_98872_michikusa.jpg",
        "alt": {
          "ja": "手前の青い鷺打橋と、左奥に見えるひらパーの観覧車",
          "en": "Blue Sagiuchi Bridge in front, with Hirakata Park’s Ferris wheel at the far left"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "手前は芥川の鷺打橋。左端の奥に観覧車の輪が見える",
          "en": "Sagiuchi Bridge spans the Akutagawa in front; the wheel is visible at the far left beyond it"
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見るひらパーの観覧車",
        "en": "The Hirakata Park wheel in motion"
      },
      "description": {
        "ja": "写真だと止まって見えますが、実際は回りながら光の模様が変わっていきます。薄暮のイルミネーションが2.3km先からどう見えるのかを動画で確かめられます。",
        "en": "In a still photo the wheel looks fixed, but it turns and its pattern of light keeps changing. The video shows how the dusk illumination actually reads from 2.3 kilometres away."
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "jStt6nf_CNc",
          "title": {
            "ja": "薄暮にライトアップされたスカイウォーカーの車窓動画",
            "en": "Window video of the Skywalker lit up at dusk"
          },
          "url": "https://www.youtube.com/watch?v=jStt6nf_CNc",
          "comment": {
            "ja": "2026-08-24、上りのぞみ104号から。薄暮に灯ったスカイウォーカーを通り過ぎるまで。",
            "en": "2026-08-24, from an eastbound Nozomi: the Skywalker lit against the dusk, until it slips away."
          }
        }
      ],
      "platformNote": {
        "ja": "動画はYouTubeの公式埋め込みを利用しています。",
        "en": "This video uses the official YouTube embed."
      }
    },
    "relatedSpotIds": [
      "toji",
      "torikai-train-depot"
    ],
    "references": [
      {
        "label": {
          "ja": "ひらかたパーク: スカイウォーカー",
          "en": "Hirakata Park: the Skywalker Ferris wheel (Japanese only)"
        },
        "url": "https://www.hirakatapark.co.jp/attractions/skywalker/"
      },
      {
        "label": {
          "ja": "ひらかたパーク: レッドファルコン",
          "en": "Hirakata Park: the Red Falcon coaster (Japanese only)"
        },
        "url": "https://www.hirakatapark.co.jp/attractions/red-falcon/"
      },
      {
        "label": {
          "ja": "京阪グループ: ひらかたパーク",
          "en": "Keihan Group: Hirakata Park (Japanese only)"
        },
        "url": "https://www.keihan.co.jp/visiting/spot/detail/117.html"
      },
      {
        "label": {
          "ja": "ひらかた大菊人形（Wikipedia）",
          "en": "Hirakata Chrysanthemum Doll Exhibition (Japanese Wikipedia)"
        },
        "url": "https://ja.wikipedia.org/wiki/%E3%81%B2%E3%82%89%E3%81%8B%E3%81%9F%E5%A4%A7%E8%8F%8A%E4%BA%BA%E5%BD%A2"
      },
      {
        "label": {
          "ja": "大阪府：橋梁個別施設計画（鷺打橋）",
          "en": "Osaka Prefecture: bridge inventory, Sagiuchi Bridge (Japanese PDF)"
        },
        "url": "https://www.pref.osaka.lg.jp/documents/2904/kobetsu_kyouryou.pdf"
      },
      {
        "label": {
          "ja": "大阪府：芥川・鷺打橋の水質観測地点",
          "en": "Osaka Prefecture: Akutagawa at Sagiuchi Bridge (Japanese)"
        },
        "url": "https://www.pref.osaka.lg.jp/o120070/kankyohozen/osaka-wan/sokuho_kasen_r7.html"
      }
    ],
    "map": {
      "lat": 34.8075,
      "lng": 135.6385,
      "ja": "ひらかたパーク",
      "en": "Hirakata Park"
    },
    "viewpoint": {
      "lat": 34.818985,
      "lng": 135.617755
    },
    "pageChapters": [
      {
        "id": "sagiuchi-bridge",
        "heading": {
          "ja": "青い鷺打橋の、その向こうに",
          "en": "Beyond the blue Sagiuchi Bridge"
        },
        "paragraphs": {
          "ja": [
            "手前に青い弧を描く小さな橋が見えたら、鷺打橋（さぎうちばし）です。淀川へ注ぐ芥川に架かる道路橋で、大阪府の橋梁台帳では1988年架設、橋長95mのアーチ橋とされています。青いアーチと縦の部材の並びは、多摩川の丸子橋を小さくしたようにも見えます。写真の似た形を楽しむ見方で、同じ設計という意味ではありません。この橋に目を引かれたら、さらに奥、淀川の対岸へ。今回の写真では左端に、ひらパーの観覧車が小さく写っています。"
          ],
          "en": [
            "The small blue arch in the foreground is Sagiuchi Bridge, a road crossing over the Akutagawa, which flows into the Yodo. Osaka Prefecture lists it as a 95-metre arch bridge built in 1988. Its blue curve and vertical members can look like a smaller Maruko Bridge over the Tama River—a visual resemblance, rather than a claim of identical design. Use the bridge as a foreground landmark, then look farther across the Yodo. In this photograph, Hirakata Park’s wheel sits at the far left."
          ]
        },
        "photos": [
          {
            "src": "images/20261010_hirakata-park-wheel_98872_michikusa.jpg",
            "width": 1920,
            "height": 1080,
            "alt": {
              "ja": "手前の青い鷺打橋と、左奥に見えるひらパーの観覧車",
              "en": "Blue Sagiuchi Bridge in front, with Hirakata Park’s Ferris wheel at the far left"
            },
            "credit": {
              "ja": "michikusa",
              "en": "michikusa"
            },
            "date": "2026-10-10",
            "note": {
              "ja": "手前は芥川の鷺打橋。左端の奥に観覧車の輪が見える",
              "en": "Sagiuchi Bridge spans the Akutagawa in front; the wheel is visible at the far left beyond it"
            }
          }
        ]
      }
    ]
  },

  {
    id: "torikai-train-depot",
    icon: "🚄",
    ja: { name: "鳥飼車両基地", area: "京都 → 新大阪", hook: "白い新幹線が、ずらり整列。", story: "新大阪に近づくころ、E席側に白い新幹線が何本も並ぶ広大な車両基地が広がります。ここは鳥飼車両基地（正式名称：JR東海 大阪仕業検査車両所・大阪交番検査車両所ほか）。大阪府摂津市鳥飼西に位置し、東海道新幹線開業と同じ1964年10月に運用を開始した、東海道新幹線の車両運用を大阪側から支える大規模な基地です。列車が並んで休むだけでなく、車内清掃・電気検査（交番検査）・軽微な修繕・洗車まで一体的に行われ、次の運行へ整えられていきます。速度が落ち始める区間なので、走ってきた新幹線の舞台裏をゆっくり楽しめる、貴重な車窓です。" },
    en: { name: "Torikai Train Depot", area: "Kyoto → Shin-Osaka", hook: "Rows of Shinkansen at rest.", story: "As Shin-Osaka approaches, the Seat E window opens onto a huge rail yard where dozens of white Shinkansen stand in orderly rows. This is Torikai Rail Yard (officially, JR Central's Osaka rolling-stock service and inspection facilities), located in Torikai-nishi, Settsu City, Osaka. It opened on October 1, 1964 — the same day as the Tokaido Shinkansen itself — and remains a major JR Central depot supporting Shinkansen operations from the Osaka side. It handles not just parking but interior cleaning, electrical (kōban) inspections, minor repairs and washing, preparing each train for its next run. Because the train is already slowing here, it is one of the few window views on the whole ride where you can enjoy the 'backstage' at a relaxed pace." },
    pageTitle: {
      ja: "新幹線から見える鳥飼車両基地｜白い新幹線がずらり並ぶ拠点 | 新幹線の窓",
      en: "Torikai Rail Yard from the Shinkansen | Where the Fleet Rests and Is Serviced",
    },
    pageHeading: {
      ja: "新大阪の手前にひらける、鳥飼車両基地",
      en: "Just before Shin-Osaka: the Torikai Rail Yard opens up",
    },
    pageHeadingChunks: {
      ja: ["新大阪の手前に", "ひらける、", "鳥飼車両基地"],
      en: ["Just before Shin-Osaka:", "the Torikai Rail Yard opens up"],
    },
    metaDescription: {
      ja: "新大阪の手前、新幹線のE席側に広がる鳥飼車両基地は、1964年の東海道新幹線開業と同時に運用開始した大規模な拠点。基地の機能、規模、車窓での見どころをまとめて紹介します。",
      en: "Just before Shin-Osaka, the huge Torikai Rail Yard opens on the Seat E side. Opened alongside the Tokaido Shinkansen in 1964, it services and prepares the fleet. Learn about the depot's role and how to enjoy this window view.",
    },
    sectionHeading: {
      ja: "鳥飼車両基地はどんな場所？",
      en: "What is Torikai Rail Yard?",
    },
    pageStory: {
      ja: "鳥飼車両基地は、大阪府摂津市鳥飼西の東海道新幹線沿線に広がる、JR東海（東海旅客鉄道）の大規模車両基地です。1964年10月1日、東海道新幹線が新幹線としてこの地に誕生したのと同じ日に運用を開始し、以来、東海道・山陽方面の車両運用を大阪側から支えてきました。留置線・検査線・洗浄線が広く伸び、多いときには数十本のN700系・N700S・700系（過去）などが同時に並びます。夜間の留置数は特に多く、新幹線ダイヤの根本にある「早朝どこからどう発車させるか」を実際に支える現場です。",
      en: "Torikai Rail Yard is a large JR Central rolling-stock depot in Torikai-nishi, Settsu City, Osaka Prefecture, running alongside the Tokaido Shinkansen. It opened on October 1, 1964 — the very day the Tokaido Shinkansen entered service — and has since supported Tokaido / Sanyo operations from the Osaka side. Parking, inspection and washing tracks spread over a wide area. Dozens of N700A, N700S and formerly 700-series trains can stand here at once. It is particularly full overnight, and effectively provides the answer to a core question of the Shinkansen timetable: 'which trains are available to depart from where at first light tomorrow.'",
    },
    explainer: {
      heading: { ja: "ここで、何が行われている？", en: "What actually happens inside" },
      ja: [
        "鳥飼車両基地では、走行後の列車に対して段階的な検査・整備が行われます。運転間の短時間で行われる仕業検査（列車の外観・機器の目視点検、走行装置の異音チェックなど）、数日〜数十日おきに実施される交番検査（車両を建屋に入れて詳細に点検）、車内清掃、パンタグラフや台車部の点検、外板の洗浄などが一体的に行われ、次の運行へ整えられます。",
        "施設内には、大屋根で覆われた検修庫、パンタ検査用の高い足場、大規模な洗車機、留置線が広い扇状に伸び、車両を切り替える大量のポイントが敷かれています。東京の大井車両基地とともに、東海道新幹線の運行を東西から支える車両運用の要と言えます。",
        "見学は原則として一般開放されていません。見学イベントがある場合は、JR東海など主催者の公式案内で開催日と申込条件を確認してください。車窓では減速中の数十秒ほど、じっくりと横目で楽しんでください。",
      ],
      en: [
        "Trains here undergo a graded set of inspections. Between short-term operations, quick 'shigyo' inspections check exterior and mechanical condition, listening for irregular noises. Every few days to weeks, more thorough 'kōban' inspections take place inside the depot buildings. On top of these, interior cleaning, pantograph and bogie checks, and washing of the exterior all happen here and prepare each train for the next run.",
        "The site holds long roofed inspection sheds, elevated platforms for pantograph work, large train-wash facilities, and long yard tracks fanning out into a wide grid. Together with Oi Rail Yard in Tokyo, it forms a pair of anchors in the fleet-management system that keeps the Tokaido Shinkansen running.",
        "The depot itself is generally not open for public tours. If an organised depot visit is officially announced, check its dates and entry conditions with the organiser, such as JR Central. From the train, the slowing speed here means you have several tens of seconds to enjoy this backstage view — take your time.",
      ],
    },
    guideHighlight: {
      ja: "京都を過ぎて新大阪の手前、列車の速度がゆっくりになり始めたら、E席側の窓の外を見てください。白い新幹線が扇のように広がった留置線と、大屋根の検修庫、洗車機や高いパンタ検査用足場が次々と現れます。夜は照明に照らされた基地の中に、静かに眠る新幹線が並ぶ幻想的な光景を楽しめます。",
      en: "After Kyoto, as the train starts to slow before Shin-Osaka, watch the Seat E window closely. Rows of white Shinkansen fan out across the yard, followed by long inspection sheds, train-wash bays and tall pantograph inspection platforms. At night, illuminated tracks and quietly resting Shinkansen turn the whole scene into a hushed, almost dreamlike view.",
    },
    minutesFromTokyo: 141, side: "E", category: "notable", confidence: "source-backed", durationSec: 10, spotting: "moderate", visibleWhenCloudy: true, scene: "hills",
    image: "images/20260614_torikai_train_depot_yamato160.jpg",
    photoCredit: { ja: "@yamato160", en: "@yamato160", url: "https://x.com/yamato160/status/2066003172884365364" },
    photos: [
      {
        "src": "images/20260629_torikai_train_depot_michikusa.jpg",
        "alt": {
          "ja": "新幹線から見える鳥飼車両基地",
          "en": "Torikai Train Depot from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "白い列車がずらり",
          "en": "Rows of white trains"
        }
      },
      {
        "src": "images/20260629_torikai_train_depot_night_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の新幹線から見える鳥飼車両基地",
          "en": "Torikai Train Depot at night from the Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-06-29",
        "note": {
          "ja": "夜に眠る新幹線たち",
          "en": "Shinkansen sleeping at night"
        }
      },
      {
        "src": "images/20260712_torikai_depot_michikusa.jpg",
        "alt": {
          "ja": "朝の新幹線から見える鳥飼車両基地",
          "en": "Torikai Train Depot from a morning Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-07-12",
        "note": {
          "ja": "検修庫と留置線の広がりが見える朝の車窓",
          "en": "A morning view showing the inspection sheds and wide yard tracks."
        }
      },
      {
        "src": "images/20260924_torikai-train-depot_34977_michikusa.jpg",
        "alt": {
          "ja": "鳥飼車両基地の奥、ビルの陰に小さく見えるEXPOCITYの観覧車",
          "en": "Torikai depot, with the EXPOCITY wheel small behind the distant buildings"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-24",
        "note": {
          "ja": "鳥飼車両基地の奥、ビルの陰に小さく見えるEXPOCITYの観覧車",
          "en": "Torikai depot, with the EXPOCITY wheel small behind the distant buildings"
        }
      },
      {
        "src": "images/20260914_torikai-train-depot_night_10841_michikusa.jpg",
        "timeOfDay": "night",
        "alt": {
          "ja": "夜の鳥飼車両基地と、奥に小さく光るエキスポシティの観覧車",
          "en": "Torikai Train Depot at night, with the illuminated EXPOCITY Ferris wheel small in the distance"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-09-14",
        "note": {
          "ja": "夜の鳥飼車両基地。奥にエキスポシティの観覧車が小さく光ります。",
          "en": "The EXPOCITY Ferris wheel glows beyond Torikai Train Depot at night."
        }
      }
    ],
    media: {
      heading: { ja: "動画で見る鳥飼車両基地", en: "Torikai Rail Yard in motion" },
      description: {
        ja: "白い新幹線が並ぶ鳥飼車両基地と、そのそばを走る大阪モノレールを投稿動画でも確かめられます。",
        en: "See the rows of white Shinkansen at Torikai Rail Yard, followed by the Osaka Monorail running nearby.",
      },
      videos: [
        {
          kind: "x",
          url: "https://x.com/DHyoshikawa/status/1833392041281392771",
          handle: "@DHyoshikawa",
          accessibleTitle: { ja: "鳥飼車両基地と大阪モノレールのX動画", en: "X video of Torikai Rail Yard and the Osaka Monorail" },
          fallbackText: { ja: "鳥飼車両基地のあと、大阪モノレールも映る投稿動画", en: "A post showing the Osaka Monorail after Torikai Rail Yard" },
          comment: { ja: "車両基地のあと、大阪モノレールも画面に入ります。", en: "After the depot, the Osaka Monorail enters the frame too." },
        },
        { kind: "youtube", id: "HC5Wi6jNESs", url: "https://www.youtube.com/watch?v=HC5Wi6jNESs", title: { ja: "[新幹線の車窓] 日入後の鳥飼車両基地", en: "[新幹線の車窓] 日入後の鳥飼車両基地" } },
      ],

    },
    references: [REFERENCES.tokaidoShinkansen, REFERENCES.torikaiDepotWiki],
    map: { lat: 34.77598, lng: 135.5704782, ja: "鳥飼車両基地", en: "Torikai Train Depot" },
    viewpoint: { lat: 34.775259, lng: 135.571088 },
  },
  {
    "id": "shiraitogawa-bridge",
    "icon": "🌉",
    "ja": {
      "name": "相模湾と白糸川橋梁",
      "area": "小田原 → 熱海（根府川付近）",
      "hook": "赤い鉄橋の向こうに、海。",
      "story": "根府川付近でトンネルを抜けると、A席側に白糸川橋梁と相模湾が一瞬ひらきます。海を背に谷を渡るのは、東海道本線の列車を支える鉄橋。熱海の街や初島より手前の、独立した車窓の一瞬です。"
    },
    "en": {
      "name": "Sagami Bay & Shiraitogawa Bridge",
      "area": "Odawara → Atami, near Nebukawa",
      "hook": "A railway bridge against the sea.",
      "story": "Near Nebukawa, a brief opening on Seat A shows the Shiraitogawa railway bridge with Sagami Bay beyond it. The bridge carries the conventional Tokaido Main Line across the valley. This is an earlier glimpse than Atami and Hatsushima."
    },
    "guideAnchor": "shiraitogawa-bridge",
    "minutesFromTokyo": 32.7,
    "side": "A",
    "category": "notable",
    "confidence": "source-backed",
    "durationSec": 3,
    "visibleWhenCloudy": true,
    "scene": "bay",
    "image": "images/20261010_odawara_2025_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-10-10",
      "note": {
        "ja": "根府川付近の白糸川橋梁",
        "en": "Shiraitogawa railway bridge near Nebukawa"
      }
    },
    "photos": [
      {
        "src": "images/20261107_shiraitogawa-bridge_1528_michikusa.jpg",
        "alt": {
          "ja": "緑の谷を渡る白糸川橋梁の赤い鉄骨と奥に見える相模湾",
          "en": "The red steelwork of Shiraitogawa Bridge above a wooded valley, with Sagami Bay beyond"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-11-07",
        "note": {
          "ja": "白糸川橋梁と相模湾",
          "en": "Shiraitogawa Bridge and Sagami Bay"
        }
      },
      {
        "src": "images/20261010_odawara_2283_michikusa.jpg",
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-10-10",
        "note": {
          "ja": "白糸川橋梁と谷あいの町並み",
          "en": "Shiraitogawa bridge and the surrounding valley"
        }
      },
      {
        "src": "images/20260804_sagami_bay_michikusa.jpg",
        "alt": {
          "ja": "新幹線のA席側から見える朝の相模湾",
          "en": "Sagami Bay from Seat A on a morning Shinkansen"
        },
        "credit": {
          "ja": "michikusa",
          "en": "michikusa"
        },
        "date": "2026-08-04",
        "note": {
          "ja": "のぞみ1号（東京06:00発）、車内時計で06:35ごろ 相模湾の海景。橋自体はこの写真には写っていません。",
          "en": "Nozomi 1 (departed Tokyo at 06:00), onboard clock about 06:35. A sea view of Sagami Bay; the bridge itself is not pictured."
        }
      }
    ],
    "media": {
      "heading": {
        "ja": "動画で見る白糸川橋梁",
        "en": "Shiraitogawa Bridge in motion"
      },
      "videos": [
        {
          "kind": "youtube",
          "id": "ulwkEPLSBx0",
          "url": "https://www.youtube.com/watch?v=ulwkEPLSBx0",
          "title": {
            "ja": "[新幹線の車窓] 白糸川橋梁",
            "en": "[新幹線の車窓] 白糸川橋梁"
          },
          "date": "2026-11-07",
          "comment": {
            "ja": "赤い鉄橋と相模湾が現れる一瞬を、車窓動画で確かめられます。",
            "en": "Watch for the brief view of the red railway bridge and Sagami Bay."
          }
        }
      ]
    },
    "references": [
      {
        "label": {
          "ja": "神奈川県：白糸川鉄橋の記録",
          "en": "Kanagawa Prefecture: Shiraitogawa bridge (Japanese)"
        },
        "url": "https://www.pref.kanagawa.jp/docs/j8g/100th/photo/49.html"
      },
      {
        "label": {
          "ja": "小田原市：旧熱海線の土木遺産",
          "en": "Odawara City: former Atami Line heritage (Japanese)"
        },
        "url": "https://www.city.odawara.kanagawa.jp/press/detail.php?prs_id=10447"
      }
    ],
    "map": {
      "lat": 35.200093,
      "lng": 139.136958,
      "ja": "白糸川橋梁（東海道本線）",
      "en": "Shiraitogawa Bridge, Tokaido Main Line"
    },
    "viewpoint": {
      "lat": 35.20292891908608,
      "lng": 139.1275524720286
    },
    "pageTitle": {
      "ja": "白糸川橋梁と相模湾｜新幹線A席から見る根府川の赤い鉄橋 | 新幹線の窓",
      "en": "Shiraitogawa Bridge & Sagami Bay from the Shinkansen | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "白糸川橋梁と相模湾の車窓",
      "en": "Shiraitogawa Bridge: a red railway bridge above Sagami Bay"
    },
    "pageHook": {
      "ja": "赤い鉄橋の向こうに、海。",
      "en": "A red railway bridge against the sea."
    },
    "metaDescription": {
      "ja": "根府川の白糸川橋梁は東海道本線の赤い鉄橋。東海道新幹線のA席から、魚籃観音像を過ぎた先で橋と相模湾を眺める見方と、その歴史を紹介します。",
      "en": "Identify the red Shiraitogawa Bridge near Nebukawa from Seat A on the Tokaido Shinkansen. Learn its history and where to look after Gyoran Kannon."
    },
    "sectionHeading": {
      "ja": "根府川の谷を渡る、東海道本線の橋",
      "en": "The Tokaido Main Line bridge across the Nebukawa valley"
    },
    "pageStory": {
      "ja": "小田原を過ぎたA席側で、山あいの家々の向こうに赤い鉄橋と青い海が重なる瞬間があります。根府川駅の南にある白糸川橋梁です。写真の橋を渡るのは東海道本線で、新幹線からは橋の側面と、その奥の相模湾を眺めます。\n\n初代の橋は1922年に完成しましたが、翌年の関東大震災で地震と土砂災害により失われました。その後架け直された橋は、旧熱海線の鉄道施設群の一つとして2019年に土木学会選奨土木遺産に認定されています。今の東海道本線がかつて御殿場経由だったこと、熱海線と丹那トンネルが海沿いの道筋をつないだことも、この鉄橋の背景にあります。",
      "en": "After Odawara, watch Seat A for a railway bridge stretched across a valley, with Sagami Bay behind it. This is Shiraitogawa Bridge south of Nebukawa Station, carrying the conventional Tokaido Main Line. From the Shinkansen you see its side: triangular steelwork, village rooftops and sea.\n\nThe first bridge was completed in 1922 and lost in the Great Kanto Earthquake the following year. A replacement was built, and the bridge became part of the former Atami Line facilities recognised as civil engineering heritage in 2019. These structures recall the coastal route that replaced the old Tokaido Main Line path through Gotemba."
    },
    "pageStoryAnchor": "shiraitogawa-bridge",
    "explainer": {
      "heading": {
        "ja": "魚籃観音を過ぎてから、赤い鉄橋へ",
        "en": "After Gyoran Kannon, look for the red bridge"
      },
      "ja": [
        "東京から新大阪へ向かう順番は、魚籃観音像→白糸川橋梁→熱海です。相模湾が少し早く見える区間もありますが、このスポットは白糸川橋梁を見つける場面を基準にしています。",
        "新幹線が渡る橋ではなく、海側の谷にある東海道本線の橋を横から眺めます。赤い桁の三角形が連なる形と、その向こうの海が目印。トンネルや遮蔽物の間の短い開けた場所なので、観音像を過ぎたらA席側を見ておくと見つけやすくなります。"
      ],
      "en": [
        "On a Tokyo-to-Shin-Osaka journey, the order is Gyoran Kannon, Shiraitogawa Bridge, then Atami. The sea may be visible earlier, but this guide point is positioned for the bridge itself.",
        "The Shinkansen does not cross this bridge. You see the Tokaido Main Line structure across the valley on the seaward side. Look for repeated triangular red girders with water beyond them, through a brief opening between tunnels and obstructions."
      ]
    },
    "guideHighlight": {
      "ja": "東京→新大阪では魚籃観音のあと。A席側の谷に、赤い鉄橋と海を探してください。",
      "en": "After Gyoran Kannon towards Shin-Osaka, watch Seat A for a red bridge across the valley with the sea beyond."
    },
    "pageChapters": [
      {
        "id": "later-atami",
        "heading": {
          "ja": "この先の車窓：熱海城と初島",
          "en": "Next along the coast: Atami Castle and Hatsushima"
        },
        "paragraphs": {
          "ja": [
            "さらにトンネルを抜けて進むと、熱海の街と海が見えてきます。山上の城と沖の島は、橋とは別の見どころ。引き続きA席側から探せます。"
          ],
          "en": [
            "Farther along the route, gaps between tunnels reveal Atami. Its hilltop castle and offshore island form a separate viewing scene, also on Seat A."
          ]
        },
        "photos": [],
        "link": {
          "route": "spots/odawara.html",
          "label": {
            "ja": "熱海城と初島の車窓へ →",
            "en": "See Atami Castle and Hatsushima →"
          }
        }
      }
    ],
    "relatedSpotIds": [
      "gyoran-kannon",
      "odawara"
    ]
  },
  {
    "id": "maibara-test-trains",
    "icon": "🚄",
    "ja": {
      "name": "米原の高速試験車両",
      "area": "米原駅の南側",
      "hook": "速さを試した、三つの顔。",
      "story": "米原駅を過ぎたA席側、線路脇の屋根の下に新幹線の先頭車が並びます。ここは新幹線高速試験車両保存場。300X・WIN350・STAR21という高速化を支えた試験車両が、走る新幹線を見送っています。"
    },
    "en": {
      "name": "Maibara’s Shinkansen Test Trains",
      "area": "South of Maibara Station",
      "hook": "Three faces that tested faster travel.",
      "story": "Just after Maibara toward Shin-Osaka, look on Seat A for Shinkansen noses under a shelter beside the tracks. This preservation site holds 300X, WIN350 and STAR21, experimental trains used in the development of faster rail travel."
    },
    "pageTitle": {
      "ja": "米原の新幹線高速試験車両保存場｜300X・WIN350・STAR21 | 新幹線の窓",
      "en": "Maibara Shinkansen Test Trains: 300X, WIN350 & STAR21 | Shinkansen Window"
    },
    "pageHeading": {
      "ja": "米原の新幹線高速試験車両保存場",
      "en": "Maibara’s preserved Shinkansen test trains"
    },
    "pageHeadingChunks": {
      "ja": [
        "米原の",
        "新幹線高速試験車両保存場"
      ],
      "en": []
    },
    "metaDescription": {
      "ja": "米原駅の南、新幹線A席から見える新幹線高速試験車両保存場。300X・WIN350・STAR21の3車両が試した技術と、車窓での見つけ方を写真付きで紹介。",
      "en": "Spot preserved Shinkansen test trains south of Maibara Station from Seat A. Meet JR Central’s 300X, JR West’s WIN350 and JR East’s STAR21 in photographs."
    },
    "sectionHeading": {
      "ja": "どうして新幹線の顔が並んでいる？",
      "en": "Why are these Shinkansen noses here?"
    },
    "pageStory": {
      "ja": "米原駅の南にある新幹線高速試験車両保存場には、JR東海の300X、JR西日本のWIN350、JR東日本のSTAR21の先頭車が1両ずつ並んでいます。1990年代、各社がより速く、より静かに走る新幹線を目指して試作した車両たちです。保存場がある鉄道総研の風洞技術センターでは、風を当てて車体の空気抵抗や騒音を調べます。線路脇に違う顔が並ぶのは、高速化の試みを3社分、同じ場所で見比べられるからです。",
      "en": "South of Maibara Station, three preserved cab cars stand at the Railway Technical Research Institute’s Wind Tunnel Technical Center: JR Central’s 300X, JR West’s WIN350 and JR East’s STAR21. In the 1990s these prototypes explored faster, quieter Shinkansen travel. The neighbouring wind tunnel studies aerodynamic drag and noise; the three different train fronts offer a glimpse of that research history."
    },
    "explainer": {
      "heading": {
        "ja": "米原を過ぎたら、A席側の線路脇へ",
        "en": "After Maibara, watch the tracks on Seat A"
      },
      "ja": [
        "東京から新大阪へ向かう場合、米原駅を通過してすぐのA席側です。通過列車では駅が見えてからカメラを準備するより、米原に近づく前に窓の外を向いておくと安心です。",
        "在来線の線路を挟んだ屋根の下に、形の違う先頭車が横に並びます。写真には架線や電柱も重なるので、細部の車番より「新幹線の顔がいくつも並ぶ場所」を目印にしてください。",
        "通常は敷地内の一般公開がなく、外からの見学が基本です。訪問する場合は公式案内で公開条件を確認してください。車窓からの撮影では席を離れて追いかけず、短い出会いとして楽しみましょう。"
      ],
      "en": [
        "For a Tokyo-to-Shin-Osaka journey, watch Seat A immediately after Maibara Station. On a passing train, be ready before the station rather than waiting to start looking after it.",
        "Look across the conventional tracks for differently shaped noses lined up beneath a shelter. Wires and poles cross the view; the row of train fronts is an easier clue than small vehicle numbers.",
        "The grounds are normally closed to general visitors. Official information describes viewing from outside the fence; check current arrangements before making a visit."
      ]
    },
    "guideHighlight": {
      "ja": "米原駅のすぐ南、A席側。屋根の下に並ぶ先頭車を、駅を過ぎる前から探してください。",
      "en": "Immediately south of Maibara on Seat A. Be ready before passing the station and look for noses beneath the shelter."
    },
    "minutesFromTokyo": 112.1,
    "side": "A",
    "category": "curious",
    "confidence": "verified",
    "durationSec": 3,
    "visibleWhenCloudy": true,
    "scene": "curious",
    "image": "images/20261010_maibara-test-trains_10654_michikusa.jpg",
    "photoCredit": {
      "ja": "michikusa",
      "en": "michikusa",
      "date": "2026-10-10",
      "note": {
        "ja": "米原駅南側の新幹線高速試験車両保存場",
        "en": "Preserved Shinkansen test trains south of Maibara Station"
      }
    },
    "photos": [
  {
    "src": "images/20261013_maibara_test_trains_michikusa.jpg",
    "alt": {
      "ja": "屋根の下に並ぶ米原の高速試験車両",
      "en": "Preserved high-speed test trains beneath their shelters at Maibara"
    },
    "credit": {
      "ja": "michikusa",
      "en": "michikusa"
    },
    "date": "2026-10-13",
    "note": {
      "ja": "朝の高速試験車両保存場。2026年10月13日6:32ごろ。走行中のため、写真にぶれがあります",
      "en": "The test-train preservation site around 06:32 on 13 October 2026. This photograph is blurred by the moving train"
    }
  }
],
    "references": [
      {
        "label": {
          "ja": "米原市：新幹線高速試験車両保存場",
          "en": "Maibara City: preserved test trains (Japanese)"
        },
        "url": "https://www.city.maibara.lg.jp/kanko/station/jr_maibara/4560.html"
      },
      {
        "label": {
          "ja": "鉄道総研：風洞技術センター",
          "en": "RTRI: Wind Tunnel Technical Center (Japanese)"
        },
        "url": "https://www.rtri.or.jp/rtri/labo_maibara.html"
      },
      {
        "label": {
          "ja": "JR東海：300Xと高速鉄道の展示",
          "en": "JR Central: 300X exhibit (Japanese)"
        },
        "url": "https://museum.jr-central.co.jp/floormap/"
      },
      {
        "label": {
          "ja": "JR西日本：WIN350と500系の開発",
          "en": "JR West: WIN350 and the 500 series (Japanese)"
        },
        "url": "https://www.jr-odekake.net/navi/the_last_run/project-500k/"
      },
      {
        "label": {
          "ja": "JR東日本：高速試験車両の開発とSTAR21",
          "en": "JR East: high-speed test trains and STAR21"
        },
        "url": "https://www.jreast.co.jp/en/e/press/20040201/index.html"
      },
      {
        "label": {
          "ja": "国立科学博物館：WIN350の技術史資料",
          "en": "National Museum of Nature and Science: WIN350 (Japanese)"
        },
        "url": "https://sts.kahaku.go.jp/sts/detail.php?c=&city=&id=&no=100910131426&org=&p=259&pref=&word=&y1=&y2="
      },
      {
        "label": {
          "ja": "国立科学博物館：STAR21の技術史資料",
          "en": "National Museum of Nature and Science: STAR21 (Japanese)"
        },
        "url": "https://sts.kahaku.go.jp/sts/detail.php?c=&city=&id=&no=100910131427&org=&p=257&pref=&word=&y1=&y2="
      },
      {
        "label": {
          "ja": "300X・STAR21写真：CC BY 3.0（z tanuki）",
          "en": "300X and STAR21 photographs: CC BY 3.0 (z tanuki)"
        },
        "url": "https://creativecommons.org/licenses/by/3.0/"
      },
      {
        "label": {
          "ja": "WIN350写真：CC BY-SA 4.0（DAJF）",
          "en": "WIN350 photograph: CC BY-SA 4.0 (DAJF)"
        },
        "url": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    ],
    "relatedSpotIds": [
      "sawayama-castle",
      "fujitec-big-wing"
    ],
    "map": {
      "lat": 35.309707,
      "lng": 136.289042,
      "ja": "新幹線高速試験車両保存場",
      "en": "Preserved Shinkansen test trains"
    },
    "viewpoint": {
      "lat": 35.31007050780591,
      "lng": 136.28769948344979
    },
    "pageChapters": [
      {
        "id": "train-300x",
        "heading": {
          "ja": "300X：JR東海の高速鉄道システム研究",
          "en": "300X — JR Central’s high-speed research train"
        },
        "paragraphs": {
          "ja": [
            "300Xは新幹線955形の試験電車です。車体や台車などを含む高速鉄道システムを研究するために造られ、1996年には443km/hという電車方式で当時の世界最高速度を記録しました。速度だけを競うのではなく、その先の営業車両を支える技術を試す役割でした。",
            "参考写真では、白と青の車体に「300X」の文字が見えます。今の車窓写真では架線や電柱が重なり、文字まで読めるとは限りません。"
          ],
          "en": [
            "300X, designated Class 955, was built by JR Central to test a high-speed railway system, including vehicle and running-gear technology. In 1996 it reached 443 km/h, then a world record for an electric multiple-unit train.",
            "The reference photograph shows its white and blue body and 300X lettering. Wires and poles can hide those details in the brief view from a passing train."
          ]
        },
        "photos": [
          {
            "src": "images/maibara_300x_commons.jpg",
            "width": 2133,
            "height": 1600,
            "alt": {
              "ja": "米原に保存されている300Xの先頭車",
              "en": "300X cab car preserved at Maibara"
            },
            "credit": {
              "ja": "z tanuki / Wikimedia Commons / CC BY 3.0",
              "en": "z tanuki / Wikimedia Commons / CC BY 3.0"
            },
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:300X_Shinkansen_Test_train_,_%E6%96%B0%E5%B9%B9%E7%B7%9A_300X_-_panoramio_(1).jpg",
            "date": "2014-04-12",
            "note": {
              "ja": "車両を見分ける参考写真。原版無加工、縮小表示。撮影年は下記のとおり。",
              "en": "Reference photograph to identify the vehicle; original uncropped, resized for display. Taken on the date shown below."
            }
          }
        ]
      },
      {
        "id": "train-win350",
        "heading": {
          "ja": "WIN350：500系へつながったJR西日本の試験車",
          "en": "WIN350 — JR West’s route to the 500 series"
        },
        "paragraphs": {
          "ja": [
            "WIN350はJR西日本の500系900番台。山陽新幹線の高速化に向けて試験を行い、その成果が営業用500系の開発に生かされました。名前の350は350km/h運転を目指した開発を表しています。",
            "参考写真では、低く伸びた先頭部と青い帯、側面の「WIN350」が目印です。速さを支える先頭形状を、ほかの2両と見比べてみてください。"
          ],
          "en": [
            "WIN350 was JR West’s experimental 500-900 series for higher speeds on the Sanyo Shinkansen. The trials informed the production 500 series, and the 350 in its name refers to the development goal of 350 km/h operation.",
            "In the reference photograph, note the long, low front, blue stripe and WIN350 lettering. Compare its profile with the other two experimental trains."
          ]
        },
        "photos": [
          {
            "src": "images/maibara_win350_commons.jpg",
            "width": 1461,
            "height": 940,
            "alt": {
              "ja": "米原に保存されているWIN350の先頭車",
              "en": "WIN350 cab car preserved at Maibara"
            },
            "credit": {
              "ja": "DAJF / Wikimedia Commons / CC BY-SA 4.0",
              "en": "DAJF / Wikimedia Commons / CC BY-SA 4.0"
            },
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:WIN350_Maibara_19981011.jpg",
            "date": "1998-10-11",
            "note": {
              "ja": "車両を見分ける参考写真。原版無加工、縮小表示。撮影年は下記のとおり。",
              "en": "Reference photograph to identify the vehicle; original uncropped, resized for display. Taken on the date shown below."
            }
          }
        ]
      },
      {
        "id": "train-star21",
        "heading": {
          "ja": "STAR21：軽さと静かさを試したJR東日本の車両",
          "en": "STAR21 — JR East’s lighter, quieter prototype"
        },
        "paragraphs": {
          "ja": [
            "STAR21はJR東日本の新幹線952・953形の試験車両。軽量化や空気の流れを整える車体など、次世代車両のための技術を試しました。1993年には試験走行で425km/hを記録しています。",
            "参考写真は米原で保存されている先頭車を正面から見たもの。幅のある運転台の窓と、滑らかに下へ続く前面が印象的です。写真は保存車両の姿を知る参考で、車窓からこの角度で見えるわけではありません。"
          ],
          "en": [
            "STAR21, JR East’s Class 952/953 prototype, explored lower weight, smoother aerodynamics and other technologies for the next generation. It reached 425 km/h during testing in 1993.",
            "This reference photograph faces the preserved Maibara cab car. Notice the broad cab window and the smooth front below it. A passing Shinkansen gives you a different, much briefer angle."
          ]
        },
        "photos": [
          {
            "src": "images/maibara_star21_commons.jpg",
            "width": 2133,
            "height": 1600,
            "alt": {
              "ja": "米原に保存されているSTAR21の先頭車",
              "en": "STAR21 cab car preserved at Maibara"
            },
            "credit": {
              "ja": "z tanuki / Wikimedia Commons / CC BY 3.0",
              "en": "z tanuki / Wikimedia Commons / CC BY 3.0"
            },
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Star21_Shinkansen_Test_train_,_%E6%96%B0%E5%B9%B9%E7%B7%9A_star21_-_panoramio_(1).jpg",
            "date": "2014-04-12",
            "note": {
              "ja": "車両を見分ける参考写真。原版無加工、縮小表示。撮影年は下記のとおり。",
              "en": "Reference photograph to identify the vehicle; original uncropped, resized for display. Taken on the date shown below."
            }
          }
        ]
      }
    ]
  },
{
  "id": "tamaruya-wasabi-sign",
  "icon": "🪧",
  "ja": {
    "name": "田丸屋のわさび漬看板",
    "area": "静岡 → 掛川（静岡駅のすぐ西）",
    "hook": "静岡らしさが、ひと目で。",
    "story": "静岡駅を過ぎたE席側、建物の屋上に緑地と大きな白い「わさび漬」の文字。静岡のわさび漬を手がける田丸屋本店の看板です。黄色い「田丸屋の」と白い三文字が、街並みの中で一瞬だけ顔をそろえます。"
  },
  "en": {
    "name": "Tamaruya Wasabi-zuke Sign",
    "area": "Shizuoka → Kakegawa, just west of Shizuoka Station",
    "hook": "A brief taste of Shizuoka.",
    "story": "Just west of Shizuoka Station, a green rooftop billboard appears on the Seat E side. Its large white characters read wasabi-zuke: wasabi preserved in sake lees. The yellow lettering above names Tamaruya, a Shizuoka maker with a long connection to rail travel."
  },
  "pageTitle": {
    "ja": "静岡を知らせる、緑の看板｜新幹線の窓",
    "en": "Wasabi in the window: a sign for Shizuoka | Shinkansen Window"
  },
  "pageHeading": {
    "ja": "静岡を知らせる、緑の看板",
    "en": "Wasabi in the window: a sign for Shizuoka"
  },
  "pageHeadingChunks": {
    "ja": [
      "静岡を知らせる、",
      "緑の看板"
    ],
    "en": []
  },
  "metaDescription": {
    "ja": "静岡駅のすぐ西、新幹線E席側から見える田丸屋のわさび漬看板。車窓写真で、緑地に白い大文字が現れる場所と見つけ方、静岡駅とわさび漬のつながりを紹介します。",
    "en": "Find Tamaruya’s green wasabi-zuke billboard just west of Shizuoka Station. Train-window photos, Seat E viewing tips and the maker’s connection to railway travel."
  },
  "sectionHeading": {
    "ja": "わさび漬と静岡駅のつながり",
    "en": "Wasabi-zuke and the railway"
  },
  "pageStory": {
    "ja": "わさび漬は、わさびを酒粕に漬け込んだ食品です。田丸屋本店は1875年、静岡市で佃煮・漬物の製造販売を始めました。公式沿革には、1890年に駅前へ移転し、静岡駅の駅弁に添えたわさび漬が好評だったこと、1895年にはホームでの立ち売りの許可を得たことが記されています。静岡を列車で訪れる人と、明治時代からつながってきた味。その名がいまも車窓に大きく現れるのが、この屋上看板です。",
    "en": "Wasabi-zuke is wasabi preserved in sake lees. Tamaruya began making and selling preserved foods in Shizuoka in 1875. Its official history records a move to the station area in 1890, when its wasabi-zuke proved popular alongside Shizuoka Station’s boxed meals, followed by permission to sell on the platform in 1895. The name on this rooftop sign belongs to a food maker whose connection to rail travellers reaches back to the Meiji era."
  },
  "explainer": {
    "heading": {
      "ja": "緑の屋上看板に、白い三文字",
      "en": "Three white characters on green"
    },
    "ja": [
      "目印は、建物の屋上に立つ横長の緑色の看板。上段に黄色い「田丸屋の」、その下に白い「わさび漬」が大きく入っています。文字を読む前でも、緑と白の組み合わせが目に入ります。",
      "写真では、ベージュと茶色の建物の上に看板があり、周囲には別の屋上広告やビルが並んでいます。手前の電線や架線柱が文字を横切るため、全体が読みやすくなるのは短い間です。"
    ],
    "en": [
      "Look for a wide green billboard on a beige-and-brown building. Yellow lettering at the top reads Tamaruya no, meaning “Tamaruya’s”; the large white characters below read wasabi-zuke. The colour combination stands out before you can read the words.",
      "Other rooftop adverts and buildings surround it. Wires and overhead-line poles cross the foreground, so the lettering lines up clearly for only a brief moment."
    ]
  },
  "guideHighlight": {
    "ja": "新大阪方面は静岡駅のホームを抜けたらE席側へ。東京方面は静岡駅へ入る手前です。近くの建物の屋上にある、緑地と白い「わさび漬」の文字を探してください。",
    "en": "Toward Shin-Osaka, watch Seat E as soon as you leave Shizuoka Station behind. Toward Tokyo, look on the same Seat E side just before the station. Scan the nearby rooftops for green and large white lettering."
  },
  "minutesFromTokyo": 53.25,
  "side": "E",
  "category": "curious",
  "confidence": "verified",
  "durationSec": null,
  "visibleWhenCloudy": true,
  "scene": "hills",
  "image": "images/20261114_tamaruya-wasabi-sign_139867_michikusa.jpg",
  "photoCredit": {
    "ja": "michikusa",
    "en": "michikusa",
    "date": "",
    "note": {
      "ja": "田丸屋の「わさび漬」看板。",
      "en": "Tamaruya’s green wasabi-zuke billboard above the surrounding buildings."
    }
  },
  "photos": [
    {
      "src": "images/20261029_tamaruya-wasabi-sign_123500_michikusa.jpg",
      "alt": {
        "ja": "田丸屋のわさび漬看板",
        "en": "Tamaruya Wasabi-zuke Sign"
      },
      "credit": {
        "ja": "michikusa",
        "en": "michikusa"
      },
      "date": "",
      "note": {
        "ja": "静岡通過直後のE席側（拡大）",
        "en": "Seat E just west of Shizuoka Station (cropped)"
      }
    },
    {
      "src": "images/20261029_tamaruya-wasabi-sign_context_123500_michikusa.jpg",
      "width": 1920,
      "height": 1080,
      "alt": {
        "ja": "静岡駅の西側で、街並みの屋上に見える緑色の田丸屋のわさび漬看板",
        "en": "Tamaruya’s green wasabi-zuke billboard among the rooftops west of Shizuoka Station"
      },
      "credit": {
        "ja": "michikusa",
        "en": "michikusa"
      },
      "date": "",
      "note": {
        "ja": "周囲の街並みを含む車窓の全景",
        "en": "The full train-window view, including the surrounding buildings"
      }
    }
  ],
  "references": [
    {
      "label": {
        "ja": "田丸屋本店：歴史・沿革",
        "en": "Tamaruya: history (Japanese)"
      },
      "url": "https://tamaruya.co.jp/history.html"
    },
    {
      "label": {
        "ja": "田丸屋本店：商品案内・わさび漬",
        "en": "Tamaruya: wasabi-zuke products (Japanese)"
      },
      "url": "https://www.tamaruya.co.jp/item.html"
    }
  ],
  "map": {
    "lat": 34.967466,
    "lng": 138.381149,
    "ja": "田丸屋のわさび漬看板のある建物付近",
    "en": "Building carrying the Tamaruya wasabi-zuke sign (approximate)"
  },
  "viewpoint": {
    "lat": 34.966433,
    "lng": 138.380956
  }
},
{
  "id": "kizakura-otsukaresama-sign",
  "icon": "🪧",
  "ja": {
    "name": "黄桜のおつかれさま看板",
    "area": "京都 → 新大阪（到着直前）",
    "hook": "「おつかれさま」で、大阪。",
    "story": "新大阪到着直前、A席側の窓に現れる黄桜の看板。杯を持ったカッパと「おつかれさま」の言葉が、旅の終わりを迎えてくれます。"
  },
  "en": {
    "name": "Kizakura Otsukaresama Sign",
    "area": "Kyoto → Shin-Osaka, just before arrival",
    "hook": "A greeting before Shin-Osaka.",
    "story": "A kappa holding a sake cup and a greeting for arriving travellers, just before Shin-Osaka."
  },
  "pageTitle": {
    "ja": "新大阪で、おつかれさま｜新幹線の窓",
    "en": "A sake sign that welcomes you to Osaka | Shinkansen Window"
  },
  "pageHeading": {
    "ja": "新大阪で、おつかれさま",
    "en": "A sake sign that welcomes you to Osaka"
  },
  "pageHeadingChunks": {
    "ja": [
      "新大阪で、",
      "おつかれさま"
    ],
    "en": []
  },
  "metaDescription": {
    "ja": "新大阪到着直前、A席側から見える黄桜の「おつかれさま」看板。杯を持ったカッパが迎える看板を昼と夜の車窓写真で紹介し、場所と見るタイミングを案内します。",
    "en": "Spot Kizakura’s green otsukaresama billboard on the Seat A side just before Shin-Osaka. Day and night train-window photos, its meaning and when to look."
  },
  "sectionHeading": {
    "ja": "伏見のお酒が、旅人にひと言",
    "en": "A Fushimi brewer’s greeting"
  },
  "pageStory": {
    "ja": "黄桜は京都・伏見に本社を置く酒造会社です。1925年に伏見で始まり、1955年からキャラクターにカッパを起用しています。この看板では着物姿のイラストが盃を差し出し、隣には日本酒「辛口一献」の名が入っています。添えられた「おつかれさま」は、相手の働きや労をねぎらう言葉。降りる支度で慌ただしくなる新大阪の手前で目にすると、広告のひと言が旅人へのあいさつのように感じられます。",
    "en": "Kizakura is a sake maker based in Fushimi, Kyoto. It began there in 1925 and adopted the kappa, a creature from Japanese folklore, as a character in 1955. Here, a kimono-clad figure offers a small cup beside the name of Karakuchi Ikkon sake. Otsukaresama acknowledges another person’s work or effort. Seen as passengers prepare to leave the train, the familiar phrase feels like a greeting at the journey’s end."
  },
  "explainer": {
    "heading": {
      "ja": "緑の看板と、縦書きのあいさつ",
      "en": "Green, a kimono and a vertical greeting"
    },
    "ja": [
      "緑色の面に着物姿のイラスト、その右側に縦書きの「おつかれさま」。黒い面には白地に大きく「辛口一献」と入り、黄桜の名も見えます。昼の写真では、背後の灰色のビルや青い屋上広告との位置関係が手がかりになります。",
      "看板の前を架線や柱が横切ります。夜は緑の面が照らされて見えますが、窓への映り込みや明るい文字のにじみで、昼と同じように読めるとは限りません。"
    ],
    "en": [
      "Find the green panel with a kimono-clad figure and the vertical words otsukaresama to its right. The adjoining black panel carries large Karakuchi Ikkon lettering on white, with the Kizakura name alongside. The grey building and blue rooftop advert behind it help you recognise the location.",
      "Overhead wires and poles cut across the view. The green face is illuminated at night, but window reflections and the glow around bright letters can make it harder to read than in daylight."
    ]
  },
  "guideHighlight": {
    "ja": "新大阪到着の直前までA席側を見てください。東京方面は発車後すぐ、同じA席側（進行方向の右）です。近くのビルの間にある緑の看板を、電線や柱の隙間から探してください。",
    "en": "Watch Seat A right up to arrival at Shin-Osaka. Departing toward Tokyo, look immediately after departure on the same Seat A side, now on your right. Find the green panel between the nearby buildings and overhead-line poles."
  },
  "minutesFromTokyo": 146.9,
  "side": "A",
  "category": "curious",
  "confidence": "verified",
  "durationSec": null,
  "visibleWhenCloudy": true,
  "scene": "hills",
  "image": "images/20261114_kizakura-otsukaresama-sign_13549_michikusa.jpg",
  "photoCredit": {
    "ja": "michikusa",
    "en": "michikusa",
    "date": "",
    "note": {
      "ja": "おちょこを手にしたカッパと、「おつかれさま」の言葉。",
      "en": "A kappa holding a sake cup beside the words “Otsukaresama.”"
    }
  },
  "photos": [
    {
      "src": "images/20260919_kizakura-otsukaresama-sign_31000_michikusa.jpg",
      "alt": {
        "ja": "黄桜のおつかれさま看板",
        "en": "Kizakura Otsukaresama Sign"
      },
      "credit": {
        "ja": "michikusa",
        "en": "michikusa"
      },
      "date": "",
      "note": {
        "ja": "新大阪到着直前のA席側（拡大）",
        "en": "Seat A just before arrival at Shin-Osaka (cropped)"
      }
    },
    {
      "src": "images/20260919_kizakura-otsukaresama-sign_context_30000_michikusa.jpg",
      "width": 1920,
      "height": 1080,
      "alt": {
        "ja": "新大阪到着直前の車窓に、灰色のビルを背にして見える緑色の黄桜看板",
        "en": "The green Kizakura billboard in front of a grey building, just before Shin-Osaka"
      },
      "credit": {
        "ja": "michikusa",
        "en": "michikusa"
      },
      "date": "",
      "note": {
        "ja": "昼の車窓全景。周囲のビルと看板",
        "en": "Daytime context: the billboard and surrounding buildings"
      }
    },
    {
      "src": "images/20261018_kizakura-otsukaresama-sign_night_0_michikusa.jpg",
      "width": 704,
      "height": 528,
      "timeOfDay": "night",
      "alt": {
        "ja": "新大阪発車直後の夜の車窓で、緑の面が照らされた黄桜のおつかれさま看板",
        "en": "Kizakura’s green billboard illuminated at night, just after departure from Shin-Osaka"
      },
      "credit": {
        "ja": "michikusa",
        "en": "michikusa"
      },
      "date": "",
      "note": {
        "ja": "東京方面への発車直後。夜の見え方",
        "en": "Just after departure toward Tokyo: the night view"
      }
    }
  ],
  "references": [
    {
      "label": {
        "ja": "黄桜：会社概要・沿革",
        "en": "Kizakura: company profile and history (Japanese)"
      },
      "url": "https://kizakura.co.jp/company/profile.html"
    }
  ],
  "map": {
    "lat": 34.733754,
    "lng": 135.502758,
    "ja": "黄桜のおつかれさま看板のある建物付近",
    "en": "Building carrying the Kizakura otsukaresama sign (approximate)"
  },
  "viewpoint": {
    "lat": 34.734223,
    "lng": 135.502326
  }
}
];

// 727看板コレクションの内部台帳。sourceNo / id は外部調査元・管理画面との照合用で、公開UIには出さない。
// 公開表示名は外部リストの参照番号や括弧順に依存させず、調査データと1対1で管理する。
// No.19 は既存の代表スポット 727-board のスタンプ状態へ接続する。
// 末尾の2件は、代表写真に写る同伴看板を専用IDで記録するコレクション項目。
const BOARD_COLLECTION_NAMES = Object.freeze({
  19: { collection: "藤沢市葛原", public: "727看板（藤沢市葛原）" },
  20: { collection: "藤沢市用田", public: "727看板（藤沢市用田）" },
  21: { collection: "藤沢市用田", public: "727看板（藤沢市用田）" },
  22: { collection: "大磯町寺坂", public: "727看板（大磯町寺坂）" },
  23: { collection: "豊橋市原町", public: "727看板（豊橋市原町）" },
  24: { collection: "豊川市御津町下佐脇", public: "727看板（豊川市御津町下佐脇）" },
  25: { collection: "豊川市御津町下佐脇", public: "727看板（豊川市御津町下佐脇）" },
  26: { collection: "岡崎市下三ツ木町", public: "727看板（岡崎市下三ツ木町）" },
  27: { collection: "安城市安城町天草", public: "727看板（安城市安城町天草）" },
  28: { collection: "安城市安城町庚申", public: "727看板（安城市安城町庚申）" },
  29: { collection: "知立市上重原町", public: "727看板（知立市上重原町）" },
  30: { collection: "刈谷市新田町", public: "727看板（刈谷市新田町）" },
  31: { collection: "刈谷市一番町", public: "727看板（刈谷市一番町）" },
  32: { collection: "稲沢市平野町", public: "727看板（稲沢市平野町）" },
  33: { collection: "稲沢市平蜂ノ坪町", public: "727看板（稲沢市平蜂ノ坪町）" },
  34: { collection: "一宮市萩原町築込", public: "727看板（一宮市萩原町築込）" },
  35: { collection: "垂井町表佐", public: "727看板（垂井町表佐）" },
  36: { collection: "垂井町宮代", public: "727看板（垂井町宮代）" },
  37: { collection: "垂井町宮代", public: "727看板（垂井町宮代）" },
  38: { collection: "米原市大野木", public: "727看板（米原市大野木）" },
  39: { collection: "長浜市布勢町", public: "727看板（長浜市布勢町）" },
  40: { collection: "彦根市葛籠町", public: "727看板（彦根市葛籠町）" },
  41: { collection: "近江八幡市安養寺町", public: "727看板（近江八幡市安養寺町）" },
  42: { collection: "栗東市出庭", public: "727看板（栗東市出庭）" },
  43: { collection: "高槻市東天川", public: "727看板（高槻市東天川）" },
  44: { collection: "高槻市唐崎南", public: "727看板（高槻市唐崎南）" },
  46: { collection: "豊橋市豊清町（立岩前）", public: "727看板（豊橋市豊清町・立岩前）" },
  45: { collection: "摂津市鳥飼八町", public: "727看板（摂津市鳥飼八町）" },
});
// 英語のalt。日本語の原文（「A席側から見える〜の727看板」）と同じ内容を、
// 地名と席側から組み立てる。地点ごとに英文を書き分ける情報は持っていない。
function boardCollectionAltEn(item) {
  if (!item.photo) return "";
  const seat = item.side === "A" ? "Seat A" : "Seat E";
  const subject = item.collectionKind === "companion"
    ? (item.guidePageId === "putiputi-sign" ? "the 'Who am I?' sign" : "the 248 sign")
    : `the 727 sign at ${item.en}`;
  return `A window photograph of ${subject}, taken from the ${seat} side.`;
}

const BOARD_COLLECTION = [
  { sourceNo: 19, id: "727-no-19", collectionGuidePageId: "727-board", collectionNoteEn: "The 248 sign stands right beside it.", stampId: "727-board", legacyStampIds: ["727-companion-248"], collectionNote: "となりには248看板", minutesFromTokyo: 23, sourceMinutesFromTokyo: 23, segment: "新横浜 → 小田原", side: "E", lat: 35.4167, lng: 139.428027, confidence: "verified", photo: { src: "images/20260704_727_board_kuzuhara_1_michikusa.jpg", alt: "248看板と並ぶ727 COSMETICS看板", note: "michikusa / 2026-07-04" }, ja: "葛原（藤沢市）", en: "Kuzuhara, Fujisawa" },
  { sourceNo: 20, id: "727-no-20", collectionNoteEn: "Next to the yellow Kinuta Dental sign.", collectionNote: "となりにはきぬた歯科", minutesFromTokyo: 24, segment: "新横浜 → 小田原", side: "A", lat: 35.406712, lng: 139.410831, confidence: "verified", photo: { src: "images/20260820_727_board_yoda_kinuta_michikusa.jpg", alt: "きぬた歯科の黄色い看板と並ぶ藤沢市用田の727看板", note: "michikusa / 2026-08-20 · 品川06:00発のぞみ99号で06:18撮影", noteEn: "michikusa / 2026-08-20 · taken at 06:18 on Nozomi 99, the 06:00 from Shinagawa" }, collectionPhotos: [{ src: "images/20260629_727_board_2_2x_michikusa.jpg", alt: "用田付近の727 COSMETICS看板", note: "michikusa / 2026-06-29" }], ja: "用田（藤沢市）", en: "Yoda, Fujisawa" },
  { sourceNo: 21, id: "727-no-21", collectionNoteEn: "A single 727 sign, on its own.", collectionNote: "727看板がひとつだけ", minutesFromTokyo: 24, segment: "新横浜 → 小田原", side: "A", lat: 35.403564, lng: 139.405643, confidence: "verified", photo: { src: "images/20260820_727_board_yoda_solo_michikusa.jpg", alt: "朝の田の向こうにひとつだけ立つ藤沢市用田の727看板", note: "michikusa / 2026-08-20 · 品川06:00発のぞみ99号で06:18撮影", noteEn: "michikusa / 2026-08-20 · taken at 06:18 on Nozomi 99, the 06:00 from Shinagawa" }, collectionPhotos: [{ src: "images/20260629_727_board_1_4x_michikusa.jpg", alt: "用田付近の727 COSMETICS看板", note: "michikusa / 2026-06-29" }], ja: "用田（藤沢市）", en: "Yoda, Fujisawa" },
  { sourceNo: 22, id: "727-no-22", collectionGuidePageId: "putiputi-sign", collectionNoteEn: "Next to the 'Who am I?' sign.", stampId: "putiputi-sign", legacyStampIds: ["727-companion-putiputi"], collectionNote: "となりには私は誰でしょう看板", minutesFromTokyo: 27.5, segment: "新横浜 → 小田原", side: "A", lat: 35.321496, lng: 139.285829, confidence: "verified", photo: { src: "images/20260704_putiputi_sign_1_michikusa.jpg", alt: "「私は誰でしょう」看板の隣に写る727看板候補", note: "michikusa / 2026-07-04・727の対応は確認中", noteEn: "michikusa / 2026-07-04 · which 727 sign this pairs with is still being checked" }, ja: "寺坂（大磯町）", en: "Terasaka, Oiso" },
  { sourceNo: 23, id: "727-no-23", minutesFromTokyo: 76, segment: "浜松 → 豊橋", side: "A", lat: 34.712314, lng: 137.488205, confidence: "verified", photo: { src: "images/20260704_727_board_haracho_michikusa.jpg", alt: "A席側から見える豊橋市原町の727看板", note: "michikusa / 2026-07-04" }, ja: "原町（豊橋市）", en: "Haracho, Toyohashi" },
  { sourceNo: 24, id: "727-no-24", minutesFromTokyo: 81, segment: "豊橋 → 三河安城", side: "E", lat: 34.799607, lng: 137.327733, confidence: "verified", photo: { src: "images/20260816_727_board_shimosawaki_e_michikusa.jpg", alt: "E席側から見える豊川市御津町下佐脇の727看板", note: "michikusa / 2026-08-16" }, ja: "御津町下佐脇（豊川市）", en: "Shimosawaki, Toyokawa" },
  { sourceNo: 25, id: "727-no-25", collectionNoteEn: "Replaced by a different advertisement as of 2026, confirmed both on Street View and from the window.", siteStatus: "removed", collectionNote: "2026年時点で別の広告に入れ替わり。ストリートビューと車窓の双方で確認", minutesFromTokyo: 81, segment: "豊橋 → 三河安城", side: "A", lat: 34.796903, lng: 137.324582, confidence: "verified", ja: "御津町下佐脇（豊川市）", en: "Shimosawaki, Toyokawa" },
  { sourceNo: 26, id: "727-no-26", minutesFromTokyo: 86, segment: "豊橋 → 三河安城", side: "A", lat: 34.901211, lng: 137.120352, confidence: "verified", photo: { src: "images/20260820_727_board_shimomitsugi_michikusa.jpg", alt: "実りかけの田の向こうに立つ岡崎市下三ツ木町の727看板", note: "michikusa / 2026-08-20 · GPSログとA席側からNo.26に照合", noteEn: "michikusa / 2026-08-20 · matched to location 26 from the Seat A side against our GPS log" }, ja: "下三ツ木町（岡崎市）", en: "Shimomitsugi, Okazaki" },
  { sourceNo: 27, id: "727-no-27", minutesFromTokyo: 87, segment: "豊橋 → 三河安城", side: "E", lat: 34.940822, lng: 137.08917, confidence: "verified", photo: { src: "images/20260816_727_board_amakusa_michikusa.jpg", alt: "E席側から見える安城市安城町天草の727看板", note: "michikusa / 2026-08-16 · GPSログとE席側からNo.27に照合", noteEn: "michikusa / 2026-08-16 · matched to location 27 from the Seat E side against our GPS log" }, ja: "安城町天草（安城市）", en: "Amakusa, Anjo" },
  { sourceNo: 28, id: "727-no-28", minutesFromTokyo: 87, segment: "豊橋 → 三河安城", side: "A", lat: 34.939159, lng: 137.086311, confidence: "verified", photo: { src: "images/20260820_727_board_koshin_michikusa.jpg", alt: "A席側から見える安城市安城町庚申の727看板", note: "michikusa / 2026-08-20 · GPSログとA席側からNo.28に照合", noteEn: "michikusa / 2026-08-20 · matched to location 28 from the Seat A side against our GPS log" }, ja: "安城町庚申（安城市）", en: "Koshin, Anjo" },
  { sourceNo: 29, id: "727-no-29", minutesFromTokyo: 89, segment: "三河安城 → 名古屋", side: "E", lat: 34.993895, lng: 137.034414, confidence: "verified", photo: { src: "images/20260816_727_board_kamishigehara_michikusa.jpg", alt: "E席側から見える知立市上重原町の727看板", note: "michikusa / 2026-08-16" }, ja: "上重原町（知立市）", en: "Kamishigehara, Chiryu" },
  { sourceNo: 30, id: "727-no-30", minutesFromTokyo: 90, segment: "三河安城 → 名古屋", side: "E", lat: 35.014537, lng: 137.004105, confidence: "verified", photo: { src: "images/20260816_727_board_shinden_michikusa.jpg", alt: "E席側から見える刈谷市新田町の727看板", note: "michikusa / 2026-08-16" }, ja: "新田町（刈谷市）", en: "Shinden, Kariya" },
  { sourceNo: 31, id: "727-no-31", collectionNoteEn: "Next to the Murata Kinpaku gold-leaf sign.", collectionNote: "となりには村田金箔の看板", minutesFromTokyo: 90, segment: "三河安城 → 名古屋", side: "A", lat: 35.015184, lng: 136.996694, confidence: "verified", photo: { src: "images/20260820_727_board_ichibancho_michikusa.jpg", alt: "村田金箔の看板と並ぶ刈谷市一番町の727看板", note: "michikusa / 2026-08-20 · GPSログとA席側からNo.31に照合", noteEn: "michikusa / 2026-08-20 · matched to location 31 from the Seat A side against our GPS log" }, ja: "一番町（刈谷市）", en: "Ichibancho, Kariya" },
  { sourceNo: 32, id: "727-no-32", collectionNoteEn: "Next to the Tenpo no Osama sign.", collectionNote: "となりには店舗の王様の看板", minutesFromTokyo: 98, segment: "名古屋 → 岐阜羽島", side: "A", lat: 35.236042, lng: 136.783562, confidence: "verified", photo: { src: "images/20260820_727_board_hirano_michikusa.jpg", alt: "倉庫群を背に、店舗の王様の看板と並ぶ稲沢市平野町の727看板", note: "michikusa / 2026-08-20 · GPSログとA席側からNo.32に照合", noteEn: "michikusa / 2026-08-20 · matched to location 32 from the Seat A side against our GPS log" }, ja: "平野町（稲沢市）", en: "Hirano, Inazawa" },
  { sourceNo: 33, id: "727-no-33", minutesFromTokyo: 99, segment: "名古屋 → 岐阜羽島", side: "E", lat: 35.250719, lng: 136.769991, confidence: "verified", photo: { src: "images/20260712_727_board_hirahachinotsubo_michikusa.jpg", alt: "車窓から見える稲沢市平蜂ノ坪町の727看板", note: "michikusa / 2026-07-12 · 上り列車から、清洲城の約2分前に撮影", noteEn: "michikusa / 2026-07-12 · from an eastbound train, about two minutes before Kiyosu Castle" }, ja: "平蜂ノ坪町（稲沢市）", en: "Hirabachinotsubo, Inazawa" },
  { sourceNo: 34, id: "727-no-34", collectionNoteEn: "On the ride of 16 August 2026 a new building stood on the site and no sign could be seen; recorded as removed.", siteStatus: "removed", collectionNote: "2026-08-16乗車時、跡地に建物が建っており看板を確認できず。撤去済みとして記録", minutesFromTokyo: 99, segment: "名古屋 → 岐阜羽島", side: "E", lat: 35.266181, lng: 136.760241, confidence: "verified", ja: "萩原町築込（一宮市）", en: "Hagiwara, Ichinomiya" },
  { sourceNo: 35, id: "727-no-35", minutesFromTokyo: 107, segment: "岐阜羽島 → 米原", side: "E", lat: 35.354772, lng: 136.549999, confidence: "verified", photo: { src: "images/20260704_727_board_osawa_michikusa.jpg", alt: "E席側から見える垂井町表佐の727看板", note: "michikusa / 2026-07-04 · 東京11:12発のぞみ27号で12:59ごろ撮影（宮代A席の約30秒前）", noteEn: "michikusa / 2026-07-04 · around 12:59 on Nozomi 27, the 11:12 from Tokyo, roughly 30 seconds before the Miyashiro sign on the Seat A side" }, collectionPhotos: [{ src: "images/20260712_727_board_osa_kinshozan_michikusa.jpg", alt: "金生山の手前を通り過ぎる垂井町表佐の727看板", note: "michikusa / 2026-07-12 · 金生山をながめていると通り過ぎる", noteEn: "michikusa / 2026-07-12 · it slips past while you are looking at Mount Kinsho" }], ja: "表佐（垂井町）", en: "Osawa, Tarui" },
  { sourceNo: 36, id: "727-no-36", collectionNoteEn: "With Mount Nangu standing behind it.", minutesFromTokyo: 108, segment: "岐阜羽島 → 米原", side: "A", lat: 35.361132, lng: 136.534258, collectionNote: "南宮山をバックに", confidence: "verified", photo: { src: "images/20260820_727_board_miyashiro_a_michikusa.jpg", alt: "南宮山を背にした垂井町宮代の727看板", note: "michikusa / 2026-08-20 · 品川06:00発のぞみ99号で07:40撮影", noteEn: "michikusa / 2026-08-20 · taken at 07:40 on Nozomi 99, the 06:00 from Shinagawa" }, collectionPhotos: [{ src: "images/20260704_727_board_miyashiro_a_michikusa.jpg", alt: "A席側から見える垂井町宮代の727看板", note: "michikusa / 2026-07-04 · 東京11:12発のぞみ27号で13:00撮影", noteEn: "michikusa / 2026-07-04 · taken at 13:00 on Nozomi 27, the 11:12 from Tokyo" }], ja: "宮代（垂井町）", en: "Miyashiro, Tarui" },
  { sourceNo: 37, id: "727-no-37", collectionNoteEn: "With Mount Kinsho standing behind it.", minutesFromTokyo: 107, segment: "岐阜羽島 → 米原", side: "E", lat: 35.362859, lng: 136.535071, collectionNote: "金生山をバックに", confidence: "verified", photo: { src: "images/20260816_727_board_miyashiro_e_michikusa.jpg", alt: "金生山を背にした垂井町宮代の727看板", note: "michikusa / 2026-08-16" }, ja: "宮代（垂井町）", en: "Miyashiro, Tarui" },
  { sourceNo: 38, id: "727-no-38", minutesFromTokyo: 111, segment: "岐阜羽島 → 米原", side: "A", lat: 35.357509, lng: 136.399357, confidence: "verified", photo: { src: "images/20260816_727_board_onogi_michikusa.jpg", alt: "A席側から見える米原市大野木の727看板", note: "michikusa / 2026-08-16" }, collectionPhotos: [{ src: "images/20260816_727_board_onogi_2_michikusa.jpg", alt: "続けて見える米原市大野木の727看板", note: "michikusa / 2026-08-16" }], ja: "大野木（米原市）", en: "Onogi, Maibara" },
  { sourceNo: 39, id: "727-no-39", minutesFromTokyo: 113, segment: "岐阜羽島 → 米原", side: "E", lat: 35.356525, lng: 136.309691, confidence: "verified", photo: { src: "images/20260704_727_board_fuse_michikusa.jpg", alt: "E席側から見える長浜市布勢町の727看板", note: "michikusa / 2026-07-04" }, collectionPhotos: [{ src: "images/20260704_727_board_fuse_2_michikusa.jpg", alt: "長浜市布勢町で続けて見える727看板", note: "michikusa / 2026-07-04" }], ja: "布勢町（長浜市）", en: "Fuse, Nagahama" },
  { sourceNo: 40, id: "727-no-40", collectionNoteEn: "Just after the Furukawa Car Electronics plant. Far from the line and hard to pick out.", collectionNote: "古河のカーエレクトロニクスを過ぎてすぐ。遠いので見つけにくい", minutesFromTokyo: 116, segment: "米原 → 京都", side: "E", lat: 35.21974, lng: 136.244099, confidence: "verified", photo: { src: "images/20260816_727_board_tsuzura_michikusa.jpg", alt: "E席側の遠くに見える彦根市葛籠町の727看板", note: "michikusa / 2026-08-16" }, ja: "葛籠町（彦根市）", en: "Tsuzura, Hikone" },
  { sourceNo: 41, id: "727-no-41", minutesFromTokyo: 122, segment: "米原 → 京都", side: "A", lat: 35.092525, lng: 136.081593, confidence: "verified", photo: { src: "images/20260816_727_board_anyoji_michikusa.jpg", alt: "A席側から見える近江八幡市安養寺町の727看板", note: "michikusa / 2026-08-16" }, ja: "安養寺町（近江八幡市）", en: "Anyoji, Omihachiman" },
  { sourceNo: 42, id: "727-no-42", collectionNoteEn: "Not found on 16 August 2026; roadworks were under way around it.", siteStatus: "not-found", collectionNote: "2026-08-16時点では確認できず（周辺が道路工事中）", minutesFromTokyo: 124, segment: "米原 → 京都", side: "A", lat: 35.039993, lng: 136.008729, confidence: "verified", ja: "出庭（栗東市）", en: "Deiwa, Ritto" },
  { sourceNo: 43, id: "727-no-43", minutesFromTokyo: 138, segment: "京都 → 新大阪", side: "A", lat: 34.847034, lng: 135.642008, confidence: "verified", photo: { src: "images/20260816_727_board_higashiamakawa_michikusa.jpg", alt: "A席側から見える高槻市東天川の727看板", note: "michikusa / 2026-08-16" }, ja: "東天川（高槻市）", en: "Higashiamakawa, Takatsuki" },
  { sourceNo: 44, id: "727-no-44", collectionNoteEn: "Alone beyond the rice fields.", collectionNote: "田んぼの奥にぽつんと", minutesFromTokyo: 141, segment: "京都 → 新大阪", side: "E", lat: 34.81158, lng: 135.608706, confidence: "verified", photo: { src: "images/20260803_727_board_karasakiminami_michikusa.jpg", alt: "田んぼの奥に見える高槻市唐崎南の727看板", note: "michikusa / 2026-08-03 · 鳥飼車両基地の約1〜2分前", noteEn: "michikusa / 2026-08-03 · one to two minutes before the Torikai train depot" }, ja: "唐崎南（高槻市）", en: "Karasakiminami, Takatsuki" },
  { sourceNo: 45, id: "727-no-45", collectionNoteEn: "With the Osaka Central Wholesale Market behind it.", collectionNote: "大阪中央卸売市場をバックに", minutesFromTokyo: 142, segment: "京都 → 新大阪", side: "E", lat: 34.790635, lng: 135.587403, confidence: "verified", photo: { src: "images/20260803_727_board_torikaihachicho_michikusa.jpg", alt: "大阪中央卸売市場を背にした鳥飼八町の727看板", note: "michikusa / 2026-08-03 · 鳥飼車両基地の約30秒前", noteEn: "michikusa / 2026-08-03 · about 30 seconds before the Torikai train depot" }, ja: "鳥飼八町（摂津市）", en: "Torikaihachicho, Settsu" },
  // 自前写真による追加。46は内部ID。地図はGPS撮影地点付近の概略位置。
  {"sourceNo":46,"id":"727-no-46","minutesFromTokyo":76.5,"segment":"浜松 → 豊橋","side":"E","lat":34.71836189,"lng":137.4695668,"confidence":"verified","durationSec":null,"collectionNote":"立岩をバックに。地図は車内からの撮影地点付近の概略位置","collectionNoteEn":"With Tateiwa Rock behind it. The map marks the approximate area seen from the train.","photo":{"src":"images/20261013_toyohashi_tateiwa_727_michikusa.jpg","alt":"E席側の田畑に立つ727看板と、その奥の豊橋の立岩","note":"michikusa / 2026-10-13 · 07:10ごろ、立岩と同じE席側","noteEn":"michikusa / 2026-10-13 · around 07:10, on the Seat E side with Tateiwa"},"ja":"豊橋市豊清町（立岩前）","en":"Hoseicho, Toyohashi (by Tateiwa)"},
].map((item) => {
  const names = BOARD_COLLECTION_NAMES[item.sourceNo] || { collection: item.collectionJaName, public: item.publicJaName };
  return ({
  ...item,
  publicJaName: names.public,
  collectionJaName: names.collection,
  icon: "7️⃣",
  is727Collection: item.collectionKind !== "companion",
  collectionKind: item.collectionKind || "727",
  category: "sign",
  durationSec: item.durationSec === null ? null : 2,
  timeOfDay: "day",
  scene: "hills",
  guidePageId: item.guidePageId || "727-board",
  sideLabel: { ja: item.side === "A" ? "A席側" : "E席側", en: item.side === "A" ? "Seat A" : "Seat E" },
  map: { lat: item.lat, lng: item.lng, ja: names.public, en: item.en },
  image: item.photo?.src || "images/stamps/stamp_727-board.svg",
  photos: item.photo ? [{ src: item.photo.src, alt: { ja: item.photo.alt, en: boardCollectionAltEn(item) }, credit: { ja: "michikusa", en: "michikusa" }, date: (item.photo.note.match(/\d{4}-\d{2}-\d{2}/) || ["2026-07-04"])[0], note: { ja: item.photo.note, en: item.photo.noteEn || item.photo.note } }] : [],
  ja: {
    name: names.public,
    area: "東海道沿線",
    hook: item.collectionKind === "companion" ? (item.guidePageId === "putiputi-sign" ? "車窓に現れる、私は誰でしょう看板" : "727看板のそばに立つ248看板") : "一瞬だけ現れる、727の看板",
    story: item.collectionKind === "companion"
      ? "代表地点で見つけられる、車窓の看板です。"
      : "727は大阪の化粧品メーカー、セブンツーセブンの沿線看板です。車窓では一瞬だけ現れるため、少し早めに窓の外を見てください。",
  },
  en: {
    name: item.collectionKind === "companion" ? item.en : `727 sign · ${item.en}`,
    area: "Tokaido corridor",
    hook: item.collectionKind === "companion"
      ? (item.guidePageId === "putiputi-sign" ? "The 'Who am I?' sign by the line." : "The 248 sign that stands beside 727.")
      : "Gone in a blink, beside the line.",
    story: item.collectionKind === "companion"
      ? "A trackside sign you can find from the representative point."
      : item.sourceNo === 19
        ? "The representative point near Kuzuhara. The yellow 248 sign shares the same view, and the 'Who am I?' sign stands in the same stretch."
        : "One of the roadside billboards for 727, a cosmetics maker in Osaka. It crosses the window in about two seconds, so start watching a little early. Signs may be relocated, removed or hidden by buildings or weather.",
  },
  });
});

// 観覧車コレクションの台帳。727看板と同じく、代表スポット1件（ひらかたパークの観覧車）と
// コレクション地点に分ける。通常スポットを愛知に3件並べると同じ形のカードが続くため、
// 乗車ガイドでは既定で代表だけを出し、トグルで全基を割り込ませる（2026-09-18会長判断）。
// 分数・席側・線路からの距離は generate-ferris-wheel-page.mjs が線路ポリラインへ投影して
// 検算する。ここの宣言値と食い違えば生成が止まる。
// 特集ページの見出しは施設名だけだが、タイムラインでは他のスポットと並ぶので
// 「何が見えるのか」を名前に入れる。既に観覧車と分かる名前はそのまま使う。
function wheelDisplayName(name, lang) {
  if (lang === "ja") return /観覧車/.test(name) ? name : `${name}の観覧車`;
  return /wheel/i.test(name) ? name : `${name} Ferris Wheel`;
}

const WHEEL_COLLECTION = [
  {"id":"fuji-sky-view","stampId":"ferris-wheel-fuji-sky-view","minutesFromTokyo":46,"side":"E","lat":35.16175,"lng":138.61735,"confidence":"verified","durationSec":5,"name":{"ja":"Fuji Sky Viewの観覧車","en":"Fuji Sky View Ferris Wheel"},"area":{"ja":"新富士 → 静岡（富士川橋梁）","en":"Shin-Fuji → Shizuoka (Fuji River bridge)"},"hook":{"ja":"水管橋のむこうに、小さな輪","en":"A small wheel beyond the pipe bridge"},"body":{"ja":"富士川を渡るとき、E席側で白い水管橋のさらに向こうを探してみてください。富士川SA上り線の「Fuji Sky View」が、小さな輪として見えます。富士山や橋といっしょに楽しむ、川上の遠景です。","en":"As the train crosses the Fuji River, look beyond the white pipe bridge on the Seat E side. Fuji Sky View, at the Tokyo-bound Fujikawa service area, appears as a small distant wheel: one more detail in the river-and-mountain panorama."},"story":{"ja":"白い水管橋のむこう、富士川の川上に見える小さな観覧車が「Fuji Sky View」です。2017年2月23日の「富士山の日」に、東名高速道路の富士川SA上り線に開業しました。運営する泉陽興業によると、ゴンドラの最上部は地上60m。新幹線からは約2.8km離れた遠景なので、富士川橋梁へ入る前にE席側へ構え、水管橋の奥を探すのが手がかりです。","en":"The small wheel upstream beyond the white pipe bridge is Fuji Sky View. It opened on Mount Fuji Day, 23 February 2017, at the Tokyo-bound Fujikawa service area on the Tomei Expressway. Operator Senyo describes gondolas reaching 60 metres above ground. From the Shinkansen it is roughly 2.8 km away, so be ready at the Seat E window before crossing the river and look beyond the pipe bridge."},"official":"https://www.senyo.co.jp/fujiskyview/","guidePageId":"fujikawa-bridge","guideRoute":{"ja":"spots/fujikawa-bridge.html","en":"en/spots/fujikawa-bridge.html"},"viewpoint":{"lat":35.138661,"lng":138.63660565},"photo":{"src":"images/20260924_fuji-sky-view_33058_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"水管橋の奥に見えるFuji Sky View","en":"Fuji Sky View beyond the water pipe bridge"},"caption":{"ja":"富士川水管橋の向こうの小さな輪 / 写真：michikusa（2026-09-24）","en":"A small wheel beyond the pipe bridge / Photo: michikusa (2026-09-24)"},"credit":{"ja":"michikusa","en":"michikusa"}},"gallery":[{"src":"images/20261018_fuji-sky-view_night_0_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"夜の富士川の奥に緑色に光るFuji Sky View","en":"Fuji Sky View glowing green beyond the Fuji River at night"},"caption":{"ja":"暗い川の向こうに、緑色に光る観覧車の輪が見えます。 / 写真：michikusa（2026年10月）","en":"A green-lit Ferris wheel stands out beyond the dark river. / Photo: michikusa (October 2026)"},"credit":{"ja":"michikusa","en":"michikusa"},"date":"2026-10-18","timeOfDay":"night"}]},
  {"id":"nonhoi","stampId":"ferris-wheel-nonhoi","minutesFromTokyo":77,"side":"A","lat":34.72111,"lng":137.43194,"confidence":"verified","durationSec":8,"name":{"ja":"のんほいパーク","en":"Nonhoi Park"},"area":{"ja":"浜松 → 豊橋","en":"Hamamatsu → Toyohashi"},"hook":{"ja":"豊橋の手前で、ひとつ","en":"A wheel before Toyohashi"},"body":{"ja":"豊橋に着く手前、A席側。住宅や工場の屋根の向こうに、白い輪が立っています。曇りの日でも空を背にするので、形は見分けられます。","en":"Just before Toyohashi, on the Seat A side, a white wheel stands beyond the roofs of houses and factories. It sits against the sky, so its shape reads even on a cloudy day."},"story":{"ja":"浜松を出て豊橋へ向かう終盤、A席側の住宅と工場の屋根の向こうに、白い観覧車が立っています。豊橋総合動植物公園「のんほいパーク」の大観覧車です。高さは約50m、ゴンドラは6人乗りで、一周はおよそ12分。まわりに高い建物がない平地なので、空を背にした輪の形だけがすっと抜けて見え、曇りの日でも形は見分けられます。のんほいパークは動物園・植物園・自然史博物館・遊園地の4つをひとつにした39.6haの公園で、1992年に今の総合公園として開園しました。愛称の「のんほい」は、東三河の方言「のん」「ほい」から。線路から約0.65kmと近いぶん、現れてから消えるまでは8秒ほどです。まもなく豊橋、という合図にもなる観覧車です。","en":"In the last minutes before Toyohashi, a white Ferris wheel stands beyond the houses and factory roofs on the Seat A side. It belongs to Nonhoi Park, the combined zoo, botanical garden, natural history museum and amusement park that Toyohashi opened in its present form in 1992; the odd name is two words of the local dialect. The wheel is about 50 metres tall, each gondola holds six people, and a full turn takes twelve minutes. Nothing around it comes close to that height, so on this wide, flat plain the ring simply lifts clear of the rooftops against the sky, even on an overcast day. It is only about 0.65 km from the line, which also means it is gone in around eight seconds. It is a sign that Toyohashi is approaching."},"photo":{"src":"images/20260904_nonhoi_wheel_michikusa.jpg","alt":{"ja":"新幹線のA席側から見えるのんほいパークの観覧車","en":"The Nonhoi Park wheel seen from the Seat A side"},"caption":{"ja":"家並みと鉄塔の向こうに立つ輪 / 写真：新幹線の窓","en":"The wheel beyond houses and pylons / Photo: Shinkansen Window"}},"source":"https://cotetu.seesaa.net/article/516613293.html","sourceName":{"ja":"新幹線の車窓から 099","en":"新幹線の車窓から 099 (Japanese)"},"official":"https://www.nonhoi.jp/amusement/","gallery":[{"src":"images/20260924_nonhoi-wheel_15060_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"のんほいパークの観覧車","en":"Nonhoi Park Ferris wheel"},"caption":{"ja":"のんほいパークの観覧車 / 写真：michikusa（2026-09-24）","en":"Nonhoi Park Ferris wheel / Photo: michikusa (2026-09-24)"},"credit":{"ja":"michikusa","en":"michikusa"}}]},
  {"id":"laguna","stampId":"ferris-wheel-laguna","minutesFromTokyo":82,"side":"A","lat":34.807722,"lng":137.27583,"confidence":"verified","durationSec":12,"name":{"ja":"ラグーナテンボス","en":"Laguna Ten Bosch"},"area":{"ja":"豊橋 → 三河安城","en":"Toyohashi → Mikawa-Anjo"},"hook":{"ja":"海辺の街に、輪を探す","en":"Look toward the coastal town"},"body":{"ja":"蒲郡の海辺にあるラグーナテンボスの観覧車。A席側、集合住宅や畑の向こうに白い輪が立っています。まわりの建物より高く出るので、遠くても見分けやすい輪です。","en":"The wheel at Laguna Ten Bosch stands in coastal Gamagori. On the Seat A side it rises white beyond apartment blocks and fields; it stands taller than the buildings around it, so it is easier to pick out than its distance suggests."},"story":{"ja":"豊橋を出て三河安城へ向かう途中、A席側に大きな白い輪が立ちます。蒲郡の海辺にあるラグーナテンボスの観覧車です。高さは65m、ゴンドラは4人乗りで、頂上からは三河湾が一望できます。中心のテーマパーク「ラグナシア」は2002年にラグーナ蒲郡として開業し、いまはラグーナテンボスの名前で営業しています。線路からは約0.8km。集合住宅や畑の向こうに立っていますが、まわりの建物よりずっと高く出るので、探すというより目に入ってくる輪です。夜はイルミネーションが灯り、暗い海辺に光の輪が浮かびます。見送ったあとも窓はそのままに。30秒ほどあと、同じA席側の遠くに三河湾と三河大島が現れます。海側の窓がいちばん楽しい区間です。","en":"Between Toyohashi and Mikawa-Anjo, a large white wheel rises on the Seat A side. This is the Ferris wheel at Laguna Ten Bosch, a seaside resort on the coast at Gamagori whose theme park opened in 2002: 65 metres tall, four to a gondola, with the whole of Mikawa Bay laid out from the top. It stands about 0.8 km from the line, beyond apartment blocks and fields, but it clears everything around it so comprehensively that you do not really have to look for it. After dark it is lit, and the ring floats above the coast. Keep watching the same window afterwards: about half a minute later, Mikawa Bay and the island of Mikawa Oshima appear in the distance. This is the stretch where the sea side earns its keep."},"photo":{"src":"images/20260820_laguna_wheel_michikusa.jpg","alt":{"ja":"新幹線のA席側から見えるラグーナテンボスの観覧車","en":"The Laguna Ten Bosch wheel seen from the Seat A side"},"caption":{"ja":"街並みの向こうに立つ白い輪 / 写真：新幹線の窓","en":"A white wheel beyond the town / Photo: Shinkansen Window"}},"source":"https://cotetu.seesaa.net/article/516613293.html","sourceName":{"ja":"新幹線の車窓から 099","en":"新幹線の車窓から 099 (Japanese)"},"official":"https://www.lagunatenbosch.co.jp/lagunasia/index.html","gallery":[{"src":"images/20260924_laguna-wheel_5380_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"ラグーナテンボスの観覧車","en":"Laguna Ten Bosch Ferris wheel"},"caption":{"ja":"ラグーナテンボスの観覧車 / 写真：michikusa（2026-09-24）","en":"Laguna Ten Bosch Ferris wheel / Photo: michikusa (2026-09-24)"},"credit":{"ja":"michikusa","en":"michikusa"}}]},
  {"id":"horiuchi","stampId":"ferris-wheel-horiuchi","minutesFromTokyo":87,"side":"A","lat":34.9288139,"lng":137.0912944,"confidence":"verified","durationSec":5,"name":{"ja":"堀内公園","en":"Horiuchi Park"},"area":{"ja":"豊橋 → 三河安城","en":"Toyohashi → Mikawa-Anjo"},"hook":{"ja":"公園の輪も、車窓の仲間","en":"A park wheel joins the journey"},"body":{"ja":"安城市の堀内公園にも観覧車があります。三河安城の手前、A席側の住宅地の奥に小さく見えます。ラグーナの輪より低く、建物に紛れやすい輪です。","en":"Horiuchi Park in Anjo has a Ferris wheel too. It appears small beyond the houses on the Seat A side before Mikawa-Anjo. Lower than the Laguna wheel, it blends easily into the buildings."},"story":{"ja":"三河安城に着く1分ほど前、A席側の住宅地の奥に、小さな観覧車が見えます。安城市の堀内公園です。「花とみどりとメルヘン」をテーマにした市営の公園で、入園は無料。汽車のメルヘン号、メリーゴーランド、サイクルモノレール、そしてこの観覧車が、どれも1回100円前後で動いています。遊園地というより、観覧車のある公園。数分前に見えるラグーナテンボスの輪（65m）にくらべるとずっと低く、屋根や電柱と同じ高さの帯に入ってしまいます。空ではなく、屋根の並びのなかに丸い骨組みが混じっていないかを探してください。線路からは約0.45kmと、ここで紹介する観覧車のなかでいちばん近いのに、いちばん見つけにくい——そういう小ささが、この輪の性格です。","en":"About a minute before Mikawa-Anjo, a small Ferris wheel shows beyond the houses on the Seat A side. It belongs to Horiuchi Park, a free municipal park in Anjo built around the theme of flowers, greenery and fairy tales. A little train, a carousel, a cycle monorail and this wheel all run for around a hundred yen a ride; it is less an amusement park than a park that happens to have a Ferris wheel. Compared with the 65-metre wheel at Laguna Ten Bosch a few minutes earlier it is much lower, and it sits in the same band of the window as the roofs and power poles in front of it. Do not look for a ring against the sky — look for something round and latticed among the rooflines. At about 0.45 km it is the closest wheel in this collection to the line and still the hardest to find, which is rather the point of it."},"photo":{"src":"images/20260820_horiuchi_wheel_michikusa.jpg","alt":{"ja":"新幹線のA席側から見える堀内公園の観覧車","en":"The Horiuchi Park wheel seen from the Seat A side"},"caption":{"ja":"住宅地の奥に小さく見える輪 / 写真：新幹線の窓","en":"A small wheel beyond the houses / Photo: Shinkansen Window"}},"source":"https://cotetu.seesaa.net/article/516613293.html","sourceName":{"ja":"新幹線の車窓から 099","en":"新幹線の車窓から 099 (Japanese)"},"official":"https://www.city.anjo.aichi.jp/tanoshimu/koen/horiuchi.html","gallery":[{"src":"images/20260924_horiuchi-wheel_17960_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"堀内公園の観覧車","en":"Horiuchi Park Ferris wheel"},"caption":{"ja":"堀内公園の観覧車 / 写真：michikusa（2026-09-24）","en":"Horiuchi Park Ferris wheel / Photo: michikusa (2026-09-24)"},"credit":{"ja":"michikusa","en":"michikusa"}}]},
  {"id":"nagoya-port","stampId":"ferris-wheel-nagoya-port","minutesFromTokyo":93,"side":"A","lat":35.0935778,"lng":136.8782056,"confidence":"source-backed","durationSec":6,"name":{"ja":"名古屋港シートレインランド","en":"Nagoya Port Sea Train Land"},"area":{"ja":"三河安城 → 名古屋","en":"Mikawa-Anjo → Nagoya"},"hook":{"ja":"ずっと遠くに、小さな輪","en":"A tiny ring in the distance"},"body":{"ja":"堀川を渡るあたり、A席側のビルの隙間に、輪郭だけの小さな輪が現れます。線路から約3kmと遠く、肉眼では見つけにくい対象です。上りは名古屋を出てすぐ。朝焼けや夜のライトアップの時間帯が見つけやすく、昼は逆光になりやすいと紹介されています。","en":"Around the Horikawa River, a faint outline of a wheel appears between buildings on the Seat A side. About 3 km from the line, it is hard to catch with the naked eye. On Tokyo-bound trains it comes just after Nagoya. Accounts suggest dawn light or the evening illumination make it easier to find, while daytime tends to be backlit."},"story":{"ja":"三河安城を過ぎ、名古屋の市街に入って堀川を渡るあたり。A席側のビルの隙間の遠くに、輪郭だけの観覧車が現れます。名古屋港シートレインランドの大観覧車です。1995年に開業した入園無料の遊園地にあり、高さは85m。名古屋市は東海地区最大級と紹介していて、頂上からは伊勢湾や名古屋の市街、晴れた日には鈴鹿山脈や伊吹山まで見渡せます。ただ、線路からは約3kmと、ここで紹介する観覧車のなかでも遠い部類です。肉眼では輪郭をつかむのがやっとで、昼は逆光になりやすく、朝焼けや夜のライトアップの時間帯のほうが見つけやすいと車窓の記録では紹介されています。上り列車なら名古屋を出てすぐです。","en":"Past Mikawa-Anjo, as the train enters Nagoya and crosses the Horikawa River, the faint outline of a wheel appears far off between buildings on the Seat A side. This is the big wheel at Nagoya Port Sea Train Land, a free-entry amusement park that opened in 1995. The wheel is 85 metres tall, which the city describes as among the largest in the Tokai region, and from the top you can see across Ise Bay and the city, and on clear days as far as the Suzuka mountains and Mount Ibuki. From the train, though, it is about 3 km away — one of the most distant wheels in this collection — and with the naked eye you will do well to make out its shape. People who have photographed it from the window say dawn light or the evening illumination makes it easier, while daytime tends to be backlit. On a Tokyo-bound train it comes just after Nagoya."},"photo":{"src":"images/20260919_nagoya_port_wheel_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"新幹線のA席側から堀川越しに遠く見える名古屋港シートレインランドの観覧車","en":"The distant Nagoya Port Sea Train Land wheel seen from Seat A across the Horikawa River"},"caption":{"ja":"川の向こう、街並みの上に小さく見える輪 / 写真：新幹線の窓","en":"A small wheel above the buildings beyond the river / Photo: Shinkansen Window"},"credit":{"ja":"michikusa","en":"michikusa"}},"source":"https://cotetu.seesaa.net/article/516568359.html","sourceName":{"ja":"新幹線の車窓から 115","en":"新幹線の車窓から 115 (Japanese)"},"reference":"https://ameblo.jp/new-nagoyan/entry-12811240802.html","referenceName":{"ja":"参考：なごやんの旅日記「車窓の観覧車⑥ 名古屋港シートレインランド」","en":"Further reading: a blog account of this wheel from the window (Japanese)"},"official":"https://www.city.nagoya.jp/minato/miryoku/1023507/1036753/1023513.html"},
  {"id":"hirakata","stampId":"hirakata-park-wheel","minutesFromTokyo":139,"side":"A","lat":34.8075,"lng":135.6385,"confidence":"verified","durationSec":10,"name":{"ja":"ひらかたパーク","en":"Hirakata Park"},"area":{"ja":"京都 → 新大阪","en":"Kyoto → Shin-Osaka"},"hook":{"ja":"淀川の向こうに、ひらパー","en":"Across the Yodo River"},"body":{"ja":"淀川の対岸に見える「スカイウォーカー」。街並みと鉄塔の中に、小さな輪がひとつ。点灯している夜は、光る輪が暗い対岸にぽつんと浮かびます。","en":"Sky Walker appears across the Yodo River: a small ring among buildings and pylons. When illuminated at night, the wheel floats alone on the dark far bank."},"photo":{"src":"images/20260824_hirakata_park_wheel_michikusa.jpg","alt":{"ja":"夕暮れの新幹線から見えるひらかたパークの観覧車","en":"The Hirakata Park wheel at dusk, seen from the Shinkansen"},"caption":{"ja":"夕暮れに光りはじめたスカイウォーカー / 写真：新幹線の窓","en":"Sky Walker lighting up at dusk / Photo: Shinkansen Window"}},"official":"https://www.hirakatapark.co.jp/attractions/skywalker/"},
  {"id":"osaka-wheel","timingSpotId":"torikai-train-depot","stampId":"ferris-wheel-osaka-wheel","minutesFromTokyo":141,"side":"E","lat":34.80625,"lng":135.53475,"confidence":"source-backed","durationSec":8,"name":{"ja":"エキスポシティの観覧車（OSAKA WHEEL）","en":"OSAKA WHEEL at EXPOCITY"},"area":{"ja":"京都 → 新大阪","en":"Kyoto → Shin-Osaka"},"hook":{"ja":"最後の輪は、反対の窓に","en":"One more wheel, on the other side"},"body":{"ja":"鳥飼車両基地と同じE席側の車窓。車両基地の奥、ビルの陰にEXPOCITYの観覧車が小さく見えます。輪全体が見えるとは限らないので、写真を目印に建物の間を探してください。","en":"From Seat E at Torikai depot, look behind the buildings beyond the parked trains for the small EXPOCITY wheel. It may be partly hidden: use the photograph to find the gap."},"story":{"ja":"京都を過ぎて新大阪が近づくころ、今度は反対のE席側、万博記念公園のとなりに大きな観覧車が立ちます。エキスポシティのOSAKA WHEELです。高さ123mは日本一で、全ゴンドラの床がシースルー、世界初の免震構造を備えた観覧車として知られています。富士川のFuji Sky Viewと同じく、E席側から探せる一基。ただし車窓からは数km離れており、しかも横から見る角度になるため、輪は細い楕円に見え、建物に隠れることもあります。公式サイトによると、現在は営業休止中で、再開の時期は未定です。輪そのものは立っていますが、夜のライトアップが見られるかどうかは分かりません。","en":"As Shin-Osaka approaches, the last wheel appears on the other side of the train — Seat E — beside the Expo '70 Commemorative Park. This is OSAKA WHEEL at EXPOCITY: at 123 metres the tallest Ferris wheel in Japan, with see-through floors in every gondola and a seismic-isolation structure its operator calls a world first. Like Fuji Sky View by the Fuji River, this is a wheel to look for from Seat E. It is several kilometres away, though, and seen almost edge-on, so the ring reads as a narrow oval and can drop behind buildings. According to its official site the wheel is currently closed, with no date set for reopening. The structure still stands, but whether it is lit at night is uncertain."},"photo":{"src":"images/20260924_expocity-wheel_42162_michikusa.jpg","width":1920,"height":1080,"alt":{"ja":"鳥飼車両基地の奥に見えるEXPOCITYの観覧車","en":"EXPOCITY Ferris wheel beyond Torikai depot"},"caption":{"ja":"鳥飼車両基地の奥に見えるEXPOCITYの観覧車 / 写真：michikusa（2026-09-24）","en":"EXPOCITY Ferris wheel beyond Torikai depot / Photo: michikusa (2026-09-24)"},"credit":{"ja":"michikusa","en":"michikusa"}},"source":"https://ameblo.jp/ginga03142008/entry-12194686170.html","sourceName":{"ja":"ずっしー。「新幹線から観覧車見えました！」","en":"Zusshi, “I saw the Ferris wheel from the Shinkansen” (Japanese)"},"official":"https://osaka-wheel.com/","seatSource":"https://www.city.suita.osaka.jp/_res/projects/default_project/_page_/001/035/005/HP2/R6_07_tanpage.pdf","seatSourceName":{"ja":"席側の裏付け：市報すいた 2024年7月号・8ページ","en":"Seat side confirmed by Suita City newsletter, July 2024, p. 8 (Japanese PDF)"},"viewpoint":{"lat":34.775259,"lng":135.571088},"gallery":[{"src":"images/20260914_torikai-train-depot_night_10841_michikusa.jpg","width":1920,"height":1080,"timeOfDay":"night","alt":{"ja":"鳥飼車両基地の奥に光るEXPOCITYの観覧車","en":"EXPOCITY wheel glowing beyond Torikai depot at night"},"caption":{"ja":"夜景 / 写真：michikusa（2026-09-14）","en":"Night view / Photo: michikusa (2026-09-14)"},"credit":{"ja":"michikusa","en":"michikusa"}}]},
].map((item) => ({
  ...item,
  icon: "🎡",
  collectionKind: "wheel",
  // 代表のひらかたパークは通常スポットなので、コレクション側の地点としては扱わない。
  isWheelCollection: item.stampId !== "hirakata-park-wheel",
  guidePageId: item.guidePageId || "hirakata-park-wheel",
  guideRoute: item.guideRoute || { ja: "ferris-wheels.html", en: "en/ferris-wheels.html" },
  category: "notable",
  timeOfDay: "day",
  scene: "solar",
  visibleWhenCloudy: true,
  stampAssetId: item.stampId,
  sideLabel: { ja: item.side === "A" ? "A席側" : "E席側", en: item.side === "A" ? "Seat A" : "Seat E" },
  map: { lat: item.lat, lng: item.lng, ja: item.name.ja, en: item.name.en },
  image: item.photo?.src || "images/stamps/stamp_hirakata-park-wheel.svg",
  photos: [item.photo, ...(item.gallery || [])].filter(Boolean).map(photo => ({ src: photo.src, alt: photo.alt, credit: photo.credit || { ja: "michikusa", en: "michikusa" }, ...(photo.timeOfDay ? { timeOfDay: photo.timeOfDay } : {}), ...(photo.date ? { date: photo.date } : {}), note: photo.caption })),
  ja: { name: wheelDisplayName(item.name.ja, "ja"), area: item.area.ja, hook: item.hook.ja, story: (item.story || item.body).ja },
  en: { name: wheelDisplayName(item.name.en, "en"), area: item.area.en, hook: item.hook.en, story: (item.story || item.body).en },
}));
