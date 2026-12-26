/* =========================================================
 * 新幹線の窓 — 見逃さない車窓手帖 / Shinkansen Window
 * app.js — UIロジック（依存ライブラリなし・バックエンドなし）
 * ========================================================= */

const MADO_SPOT_COUNT = Array.isArray(SPOTS) ? SPOTS.length : 0;

/* ---------- i18n ---------- */
const MSG = {
  ja: {
    brandName: "新幹線の窓",
    brandSub: "旅の瞬間を見逃さない",
    heroKicker: "<span class=\"hero-kicker-line\">TOKAIDO SHINKANSEN</span><span class=\"hero-kicker-sep\"> · </span><span class=\"hero-kicker-line\">TOKYO ⇄ SHIN-OSAKA</span>",
    heroTitle: "<span class=\"hero-title-line\">窓のむこうに、</span><span class=\"hero-title-line\">もうひとつの旅がある。</span>",
    heroLead: "<span class=\"hero-lead-line\">富士山も、城も、湖も海も。</span><br class=\"hero-lead-break\"><span class=\"hero-lead-line\">新幹線で「いつ・どちら側を見るか」が</span><span class=\"hero-lead-line\">わかる車窓手帖です。</span>",
    heroCtaStart: "乗る列車でガイドを作る",
    heroCtaBrowse: "車窓図鑑を見る",
    ctaStart: "乗る列車でガイドを作る", ctaBrowse: "車窓をながめる", ctaMedals: "メダルを見る", ctaQuick: "新幹線の窓とは？",
    navQuick: "TOP", navStart: "列車選択", navLive: "音声ガイド", navBrowse: "車窓図鑑", navFeatures: "車窓図鑑", navAllViews: "車窓一覧", navFaq: "富士山を見る", navMedals: "スタンプ帖",
    navMore: "もっと見る", navMieru: "富士山 見える予報", navArtworks: "車窓の作品集", navSumie: "墨絵車窓", navSomato: "車窓走馬灯", navRefs: "リンク集", navLp: "新幹線の窓とは", navContact: "お問い合わせ", navPrivacy: "プライバシーポリシー",
    quickModalTitle: "新幹線の窓とは？",
    quickModalClose: "閉じる",
    setupEyebrow: "YOUR JOURNEY", setupTitle: '<span class="copy-chunk">富士山も湖も、</span><span class="copy-chunk">見える時間を</span><span class="copy-chunk">乗る列車に合わせて</span>',
    setupSub: '<span class="copy-chunk">方向・乗車駅・出発時刻から、</span><span class="copy-chunk">乗る列車を選んでください。</span>',
    trainNotRunning: "この列車は、選んだ乗車日には運転しません。別の日の時刻を表示しています。",
    trainLinkInvalid: "リンクの列車を確認できませんでした。方向・乗車駅・出発時刻から、乗る列車を選び直してください。",
    fujiAnswerTitle: "富士山の通過目安",
    fujiAnswerTime: (time) => `${time}頃 · 新富士付近`,
    fujiAnswerSeat: "普通車はE席・グリーン車はD席",
    fujiAnswerWest: "京都・新大阪方面は進行方向の右側です。",
    fujiAnswerEast: "東京方面は進行方向の左側です。",
    fujiAnswerNote: "時刻はダイヤからの目安です。遅れ・天候・日没により、時刻や見え方が変わります。",
    fujiAnswerOutside: "この乗車区間に、新富士付近の富士山ポイントは含まれません。",
    labelDirection: "方向", labelDeparture: "出発時刻",
    dirWest: "西へ（大阪方面）", dirEast: "東へ（東京方面）",
    btnNow: "これから乗る",
    btnBuild: "目安タイムラインを見る",
    labelBoard: "乗車駅",
    btnFind: "この時間の列車をさがす",
    trainPrev: "前のページ",
    trainNext: "次のページ",
    trainNone: "この条件の列車が見つかりませんでした。時刻を変えるか、目安タイムラインをどうぞ。",
    showEyebrow: "WHAT YOU'LL SEE", showTitle: "たとえば、こんな景色",
    intentFamilyLabel: "FAMILY TRIP",
    intentCloudyLabel: "CLOUDY DAY",
    intentNightLabel: "AFTER DARK",
    readGuide: "ガイドを読む",
    readGuideDetail: "詳しい車窓ガイドを見る",
    readGuideDetailAria: (name) => `${name}の詳しい車窓ガイドを開く`,
    estimateTag: "目安時間", estimateNote: "列車を選ぶと実ダイヤに切替", trainTag: "実ダイヤ",
    dep: "発", arr: "着",
    nextupLabel: "つぎの車窓",
    eaBandEyebrow: "ANDROID APP",
    eaBandTitle: "Androidアプリを公開しました",
    eaBandBody: "無料・登録不要。ホーム画面からすぐ開けて、乗車中の音声ガイドも使えます。",
    eaBandCta: "Androidアプリを見る",
    tlEyebrow: "WINDOW TIMELINE",
    tlSub: "時刻は目安です。列車を選ぶと停車時刻を基に計算します。少し早めに窓の外を見てください。",
    tlTitleWest: "東京 → 新大阪の車窓タイムライン", tlTitleEast: "新大阪 → 東京の車窓タイムライン",
    previewBannerTitle: "サンプル",
    previewBannerBody: "列車を選ぶと、あなた用に切り替わります。",
    memEyebrow: "YOUR WINDOW STAMP JOURNAL", memTitle: "車窓スタンプとメダル",
    memSub: "見つけた景色を記録して、旅の進み具合を眺めます。",
    journalIntro: "見つけた景色を、車窓スタンプとして残せます。メダルを選ぶと、対象の景色と記録状況を確認できます。",
    journalHeroEyebrow: "TOKAIDO SHINKANSEN WINDOW STAMPS",
    journalHeroTitle: `<span class="copy-chunk">見つけた車窓を、</span><span class="copy-chunk">デジタルスタンプに</span>`,
    journalHeroLead: `<span class="copy-chunk">駅スタンプを集めるように、</span><span class="copy-chunk">富士山、城、湖、看板など、</span><span class="copy-chunk">東海道新幹線の車窓を</span><span class="copy-chunk">デジタルスタンプに。</span><span class="copy-chunk">親子の景色探しにも、</span><span class="copy-chunk">一人旅の記録にも。</span>`,
    journalHeroPrimary: "乗る列車でガイドをつくる",
    journalHeroSecondary: "車窓スタンプを集める",
    journalHowEyebrow: "HOW IT WORKS",
    journalHowTitle: `<span class="copy-chunk">見つけて、記録して、</span><span class="copy-chunk">車窓の旅を育てる</span>`,
    journalHowSub: "乗る前に次の景色を知り、乗車中に見つけたら記録します。",
    journalStep1Title: "列車と次の景色を選ぶ",
    journalStep1Body: "列車を選ぶと、進行方向に合わせた車窓タイムラインが開きます。",
    journalStep2Title: "見つけたら、チェックして記録",
    journalStep2Body: "窓の外でスポットを見つけたら、スタンプを押して記録します。",
    journalStep3Title: "スタンプを集め、メダルを育てる",
    journalStep3Body: "記録した景色がスタンプ盤に残り、シリーズごとのメダルが育ちます。",
    journalHowCta: "スタンプ盤を見る",
    journalUsesEyebrow: "FIND YOUR WAY TO COLLECT",
    journalUsesTitle: `<span class="copy-chunk">このスタンプ帖を、</span><span class="copy-chunk">こんな旅に</span>`,
    journalFamilyTitle: `<span class="copy-chunk">子連れなら、</span><span class="copy-chunk">車窓ゲームに</span>`,
    journalFamilyBody: "「次は何が見える？」を親子で探して、見つけた景色を一緒に記録できます。",
    journalSoloTitle: `<span class="copy-chunk">一人旅なら、</span><span class="copy-chunk">旅の記録に</span>`,
    journalSoloBody: "移動中に出会った富士山や城、湖を、自分のペースで残せます。",
    journalStationTitle: `<span class="copy-chunk">駅スタンプ好きなら、</span><span class="copy-chunk">車窓コレクションに</span>`,
    journalStationBody: "駅で紙に押す駅スタンプ（eki stamp）とは別の楽しみとして、乗車中に景色を集める感覚で使えます。",
    journalZukanCta: "車窓図鑑で、見つける景色を見る",
    journalOfficialEyebrow: "A COMPLEMENTARY GAME",
    journalOfficialTitle: `<span class="copy-chunk">子ども向けの、</span><span class="copy-chunk">しんかんせんであそぼ！</span>`,
    journalOfficialBody: "画面の中でも新幹線を楽しみたいときは、JR東海公式「しんかんせんであそぼ！」へ。動物探しやパズルなど、子ども向けのゲームで遊べます。「新幹線の窓」は、実際に乗って窓の外を探すゲームとして一緒に楽しめます。",
    journalOfficialCta: "公式サイトで遊ぶ",
    journalModalClose: "閉じる",
    journalCta: "メダルとスタンプを見る",
    journalTeaser: "見つけた景色はスタンプに。集めるほどメダルが育ちます。",
    stampHeading: "すべてのスタンプ",
    stampListHint: "スタンプを選ぶと、説明と記録ボタンが開きます。",
    stampDetailEyebrow: "SELECTED STAMP",
    stampDetailEmpty: "気になるスタンプを選んでください。",
    stampCheck: "チェックして記録",
    stampChecked: "記録済み",
    medalEyebrow: "MEDALS",
    medalSummary: "集めた景色の進み具合",
    medalOverall: "看板マニア",
    medalOverallDesc: "車窓に現れる名物看板を集める。",
    medalOverallStory: "「私は誰でしょう」、727と248、しっぺい、セロテープ、マハロ、せんねん灸、ロッテ。意味を知ると次の乗車でも探したくなる、東海道新幹線らしい看板シリーズです。",
    medalCastle: "城ハンター",
    medalCastleDesc: "新幹線から見える城を集める。",
    medalCastleStory: "小田原、掛川、清洲、岐阜、彦根。数秒の車窓に、戦国から城下町までの記憶が重なります。まずは通過駅の少し前から、窓の端を意識してみてください。",
    medalFuji: "富士五景",
    medalFujiDesc: "場所ごとに違う富士山を集める。",
    medalFujiStory: "都内の遠い富士、相模平野の背後に立つ富士、三島から新富士の主役の富士、数秒だけ反対側に現れる左富士。ひとつの山でも、車窓では別々の景色になります。",
    medalClassic: "定番めぐり",
    medalClassicDesc: "まず見てほしい定番車窓を集める。",
    medalClassicStory: "初めて使うならこのシリーズから。富士山、浜名湖、東寺など、知っていると旅の印象が変わる定番の車窓をまとめています。",
    medalBronze: "銅",
    medalSilver: "銀",
    medalGold: "金",
    medalNoMedal: "未獲得",
    medalProgress: (n, total) => `${n} / ${total}`,
    medalNext: (label, remain) => `次は${label}まであと${remain}`,
    medalComplete: "金メダル達成",
    medalTargets: "対象スポット",
    medalTargetHint: "スタンプを選ぶと、下の詳細でチェックできます。",
    medalDetailOpen: (name) => `${name}の詳細を開く`,
    medalSelectHint: "メダルを選ぶと、説明と対象スポットが開きます。",
    btnReset: "スタンプをリセット",
    galEyebrow: "FIELD GUIDE", galTitle: "車窓図鑑",
    galDiscovery: "<span class=\"copy-chunk\">知ると、</span><span class=\"copy-chunk\">車窓はもっと面白い。</span>",
    galSub: "<span class=\"copy-chunk\">見慣れた看板の正体も、</span><span class=\"copy-chunk\">富士山と工場のつながりも。</span><span class=\"copy-chunk\">写真と解説で知ると、</span><span class=\"copy-chunk\">次に窓を見る楽しみが増えます。</span>",
    seasonalKicker: "期間限定の車窓メモ",
    seasonalTitle: '<span class="copy-chunk">特別塗装列車と、</span><span class="copy-chunk">すれ違う時刻を調べる</span>',
    seasonalBody: "2026年夏〜2027年春の「Sparkling Dreams Shinkansen」を、車窓から追いかけます。",
    galPhotoNote: "掲載写真は、撮影者または権利者の許可を得て紹介しています。",
    zukanThemeEyebrow: "BROWSE BY THEME",
    zukanThemeTitle: "テーマから、車窓を探す",
    zukanSwitchFeatures: "特集から探す",
    zukanSwitchAll: "車窓一覧を見る",
    themeAllLabel: "ALL VIEWS",
    themeAllTitle: "車窓一覧を見る",
    themeAllBody: "写真から、すべての車窓を。席側やカテゴリでしぼれます。",
    themeHanabiLabel: "FIREWORKS",
    themeHanabiTitle: "車窓の花火",
    themeHanabiBody: "沿線8大会を、見える区間と時刻で。",
    themeYakeiLabel: "AFTER DARK",
    themeYakeiTitle: "新幹線の夜景",
    themeYakeiBody: "暗くなる区間を、出発時刻から。",
    themeDisneyLabel: "LIMITED",
    themeDisneyTitle: "ディズニー新幹線",
    themeDisneyBody: "すれ違えるかを、時刻から計算。",
    themeSignLabel: "TRACKSIDE SIGNS",
    themeSignTitle: "727看板コレクション",
    themeSignBody: "沿線に何度も現れる、あの看板の正体。",
    themeFujiLabel: "MOUNT FUJI",
    themeFujiTitle: "富士山はいつ見える",
    themeFujiBody: "どちら側の席か、東京から何分ごろか。",
    zukanAllEyebrow: "ALL WINDOW VIEWS",
    zukanAllTitle: "すべての車窓を見る",
    morePhotos: "ほかの写真も見る",
    fClear: "条件をクリア",
    tlFilteredCount: (shown, total) => `区間内の全${total}件中${shown}件を表示`,
    tlActiveFilters: filters => `絞り込み中：${filters}`,
    tlAllViews: "すべて表示中",
    tlMoreViews: count => `この区間には、ほかにも${count}件の見どころがあります。`,
    tlNoClassics: "この区間・条件に合う定番スポットはありません。すべての見どころもご覧ください。",
    tlSeeAll: "すべての見どころを見る",
    fAll: "すべて", fSeatA: "A席", fSeatE: "E席", fDay: "昼間", fDayShort: "昼", fDayPhoto: "昼の見どころ", fNight: "夜景", fNightPhoto: "夜の見どころ", fCloudy: "曇りでも", fClassic: "定番", fNature: "自然", fHistory: "歴史", fIndustry: "工業", fSign: "看板", f727: "727", fCity: "街並", c727Toggle: "727看板を分けて表示", cWheelToggle: "観覧車を分けて表示",
    cWheelCollectionCta: (total) => `新幹線から見える観覧車 全${total}基を見る`,
    footerNote: "時刻は選んだ列車の停車時刻から計算した目安です（未選択のサンプルはのぞみ基準）。天候や座席により見え方は変わります。少し早めに窓の外を見てください。",
    footerGuide: "富士山の見方",
    footerReferences: "車窓リンク集",
    footerMieru: "富士山 見える予報",
    footerSumie: "墨絵車窓",
    footerSomato: "車窓走馬灯",
    footerContact: "お問い合わせ",
    footerPrivacy: "プライバシーポリシー",
    footerCredit: "道草 / Michikusa — 急がない旅と、偶然の発見を。",
    faqEyebrow: "TRAVEL FAQ",
    faqTitle: "新幹線から富士山を見るには？",
    faqSub: "はじめて東海道新幹線に乗る人が、窓の外を見逃さないための短い案内です。",
    faqQSide: "新幹線から富士山はどちら側に見えますか？",
    faqASide: "東海道新幹線では、東京から新大阪へ向かう場合も、新大阪から東京へ向かう場合も、富士山は主にE席側に見えます。ただし新富士から静岡付近では、短い時間だけA席側に見える「左富士」もあります。",
    faqLinkLeftFuji: "左富士を見る",
    faqQWhen: "新幹線から富士山はいつ見えますか？",
    faqAWhen: "いちばん大きく見えるのは三島から新富士付近です。天気がよければ品川から新横浜のあたりや、浜名湖付近など、離れた場所から見えることもあります。",
    faqLinkFuji: "富士山の見どころを見る",
    faqQViews: "東海道新幹線の車窓では富士山以外に何が見えますか？",
    faqAViews: "新幹線の窓では、相模湾、熱海、浜名湖、城、東寺、山、工場、看板などが次々に現れます。このアプリは富士山だけでなく、東海道新幹線の移動そのものを楽しむための車窓ガイドです。",
    faqLinkGallery: "車窓図鑑を見る",
    faqQEnglish: "英語でも使えますか？",
    faqAEnglish: "ページ上部のENボタンで英語表示に切り替えられます。海外から来た人にも、富士山の見える席側やタイミングが伝わるようにしています。",
    timelineTimePrefix: "", timelineTimeSuffix: "頃",
    seatE: "E席・山側", seatA: "A席・海側",
    confCheck: "裏取り中",
    nightPhotoAvailable: "夜景あり",
    lowLightLimited: "夜は見えにくい",
    spotted: "記録済み", spotBtn: "チェックして記録", spotBtnDone: "記録済み ✓",
    spotBtnCompact: "記録", spotBtnDoneCompact: "済",
    spotBtnAriaAdd: (name) => `${name}をチェックして記録`,
    spotBtnAriaRemove: (name) => `${name}の記録を解除`,
    favBtn: "お気に入り", favBtnDone: "お気に入り済 ★",
    favBtnAriaAdd: (name) => `${name}をお気に入りに追加`,
    favBtnAriaRemove: (name) => `${name}をお気に入りから外す`,
    fFavorites: "★ お気に入り",
    galFavoritesEmpty: "条件に合うお気に入りはありません。カードの★を押すと、ここに表示できます。",
    tlFavoritesEmpty: "お気に入りに追加したスポットがまだありません。カードの★を押すと、ここに絞り込めます。",
    more: "くわしく", less: "とじる", mapLink: "地図をひらく", liveMapLink: "乗車中は音声ガイドで見る", miniMapSummary: "位置の目安", miniMapSpotMode: "スポット", miniMapViewpointMode: "新幹線視点", miniMapNote: "スポット位置と、新幹線から見る位置を切り替えられます。", miniMapFallbackNote: "この地点は地図表示の座標調整中です。外部地図で位置を確認できます。",
    inMinutes: (m) => `あと${m}分`, elapsedMinutes: (m) => `約${m}分`, soon: "まもなく!", passed: "通過",
    anytime: "全区間",
    departed: (t) => `${t} 出発`,
    confirmReset: "スタンプをぜんぶ消しますか?",
    emptyCard: "まだスタンプがありません。タイムラインでチェックして記録してみてください。",
  },
  en: {
    brandName: "Shinkansen Window",
    brandSub: "Discover more through the train window.",
    heroKicker: "<span class=\"hero-kicker-line\">TOKAIDO SHINKANSEN</span><span class=\"hero-kicker-sep\"> · </span><span class=\"hero-kicker-line\">TOKYO ⇄ SHIN-OSAKA</span>",
    heroTitle: "There's another journey<br>outside your window.",
    heroLead: "Fuji, castles, lakes and sea. Know when to look, and which side to watch from your Tokaido bullet train seat.",
    heroCtaStart: "Build my guide",
    heroCtaBrowse: "Open field guide",
    ctaStart: "Build my guide", ctaBrowse: "Browse the views", ctaMedals: "See medals", ctaQuick: "What is it?",
    navQuick: "Home", navStart: "Train Search", navLive: "Audio Guide", navBrowse: "Field Guide", navFeatures: "Field Guide", navAllViews: "All views", navFaq: "See Mt. Fuji", navMedals: "Journal",
    navMore: "More", navMieru: "Visibility β", navArtworks: "Window Artworks", navSumie: "Sumie Window", navSomato: "Window Journey", navRefs: "Links", navLp: "About this app", navContact: "Contact", navPrivacy: "Privacy Policy",
    quickModalTitle: "What is Shinkansen Window?",
    quickModalClose: "Close",
    setupEyebrow: "YOUR JOURNEY", setupTitle: "Mt. Fuji, lakes and more. Find viewing times for your train.",
    setupSub: "Travelling between Tokyo and Kyoto or Osaka? Choose your direction, boarding station and departure time.",
    trainNotRunning: "This train does not run on your travel date. The times shown are for another day.",
    trainLinkInvalid: "We could not find the train in this link. Choose your direction, boarding station, and departure time to select the right train.",
    fujiAnswerTitle: "Mt. Fuji passing time",
    fujiAnswerTime: (time) => `Around ${time} · near Shin-Fuji`,
    fujiAnswerSeat: "Ordinary car: seat E · Green Car: seat D",
    fujiAnswerWest: "Look right toward Kyoto / Shin-Osaka.",
    fujiAnswerEast: "Look left toward Tokyo.",
    fujiAnswerNote: "Estimated from the timetable. Delays may shift the time; clouds and darkness can hide Mt. Fuji.",
    fujiAnswerOutside: "The Mt. Fuji viewpoint near Shin-Fuji is outside your boarding section.",
    labelDirection: "Direction", labelDeparture: "Departure",
    dirWest: "Westbound (for Osaka)", dirEast: "Eastbound (for Tokyo)",
    btnNow: "Boarding soon",
    btnBuild: "Show sample timeline",
    labelBoard: "Boarding at",
    btnFind: "Find my train",
    trainPrev: "Previous",
    trainNext: "Next",
    trainNone: "No trains found for this time. Try another time, or use the estimate timeline.",
    showEyebrow: "WHAT YOU'LL SEE", showTitle: "Views like these",
    intentFamilyLabel: "FAMILY TRIP",
    intentCloudyLabel: "CLOUDY DAY",
    intentNightLabel: "AFTER DARK",
    readGuide: "Read guide",
    readGuideDetail: "Read the full window guide",
    readGuideDetailAria: (name) => `Open the full window guide for ${name}`,
    estimateTag: "Estimate times", estimateNote: "Pick a train for real timetable", trainTag: "Real timetable",
    dep: "dep", arr: "arr",
    nextupLabel: "NEXT VIEW",
    eaBandEyebrow: "ANDROID APP",
    eaBandTitle: "Shinkansen Window is on Android",
    eaBandBody: "Free, no registration. Open it from your home screen and use the Audio Guide while you ride.",
    eaBandCta: "See the Android app",
    tlEyebrow: "WINDOW TIMELINE",
    tlSub: "Times are estimates. Choose a train to use its timetable. Start watching a little early.",
    tlTitleWest: "Tokyo → Shin-Osaka window timeline", tlTitleEast: "Shin-Osaka → Tokyo window timeline",
    previewBannerTitle: "Sample",
    previewBannerBody: "Pick your train to make it yours.",
    memEyebrow: "YOUR WINDOW STAMP JOURNAL", memTitle: "Window Stamps & Medals",
    memSub: "Record the views you find and watch your journey take shape.",
    journalIntro: "Keep the Mt. Fuji, castles, lakes and signs you spot from the Tokaido Shinkansen as Window Stamps.",
    journalHeroEyebrow: "TOKAIDO SHINKANSEN WINDOW STAMPS",
    journalHeroTitle: `Turn the views you find into digital stamps`,
    journalHeroLead: `<span class="copy-chunk">Like collecting station stamps,</span> <span class="copy-chunk">save Mt. Fuji, castles, lakes and signs from the Tokaido Shinkansen window.</span> <span class="copy-chunk">Make it a family spotting game</span> <span class="copy-chunk">or a journal for a solo ride.</span>`,
    journalHeroPrimary: "Build my guide",
    journalHeroSecondary: "Collect window stamps",
    journalHowEyebrow: "HOW IT WORKS",
    journalHowTitle: `Find it, record it, grow the journey`,
    journalHowSub: "Choose your train before you ride, then record the views you spot from the window.",
    journalStep1Title: "Choose a train and next view",
    journalStep1Body: "Pick a train to open a window timeline for your direction.",
    journalStep2Title: "Spot it and mark it seen",
    journalStep2Body: "When a view appears outside, tap its stamp to record the moment.",
    journalStep3Title: "Collect stamps and grow medals",
    journalStep3Body: "Your recorded views stay on the stamp board, building progress across each medal series.",
    journalHowCta: "Open the stamp board",
    journalUsesEyebrow: "FIND YOUR WAY TO COLLECT",
    journalUsesTitle: `One collection, different kinds of journey`,
    journalFamilyTitle: `A window game for family trips`,
    journalFamilyBody: "Ask “What will we see next?” and look for scenery together, then record the moment as a stamp.",
    journalSoloTitle: `A travel journal for solo rides`,
    journalSoloBody: "Keep the Fuji, castles and lakes you meet along the way, at your own pace.",
    journalStationTitle: `A moving collection for station-stamp fans`,
    journalStationBody: "If you love collecting paper eki stamps at stations, try gathering scenery between stations as a different kind of travel collection.",
    journalZukanCta: "Browse the window field guide",
    journalOfficialEyebrow: "A COMPLEMENTARY GAME",
    journalOfficialTitle: `A child-friendly Shinkansen game`,
    journalOfficialBody: "For an on-screen Shinkansen activity, try JR Central’s official “Shinkansen de asobo!” site. It includes child-friendly games such as finding animals and solving puzzles. Shinkansen Window works differently: it turns the real view outside into a game while you ride.",
    journalOfficialCta: "Open the official game",
    journalModalClose: "Close",
    journalCta: "Open stamps and medals",
    journalTeaser: "Each view becomes a stamp, and every stamp grows your medals.",
    stampHeading: "All stamps",
    stampListHint: "Select a stamp to open its story and record control.",
    stampDetailEyebrow: "SELECTED STAMP",
    stampDetailEmpty: "Select a stamp to see its details.",
    stampCheck: "Check off this view",
    stampChecked: "Recorded",
    medalEyebrow: "MEDALS",
    medalSummary: "Your collected view progress",
    medalOverall: "Sign Spotter",
    medalOverallDesc: "Collect the route's memorable trackside signs.",
    medalOverallStory: "The mystery “Who am I?” sign, 727 and 248, Shippei, CELLOTAPE, Mahalo, Sennenkyu and Lotte: trackside signs worth watching for again.",
    medalCastle: "Castle Hunter",
    medalCastleDesc: "Collect castles seen from the Shinkansen.",
    medalCastleStory: "Odawara, Kakegawa, Kiyosu, Gifu and Hikone flash past in seconds. This series helps you watch for history before it disappears.",
    medalFuji: "Fuji Five",
    medalFujiDesc: "Collect Mt. Fuji from five places.",
    medalFujiStory: "Distant Fuji near Tokyo, Fuji beyond the Sagami Plain, the main Mishima-Shin-Fuji view, and the brief Left Fuji: one mountain becomes several window moments.",
    medalClassic: "Classic Tour",
    medalClassicDesc: "Collect the essential window views first.",
    medalClassicStory: "Start here. These are the views most likely to change how the ride feels: Mt. Fuji, Lake Hamana, To-ji and other essentials.",
    medalBronze: "Bronze",
    medalSilver: "Silver",
    medalGold: "Gold",
    medalNoMedal: "Not yet",
    medalProgress: (n, total) => `${n} / ${total}`,
    medalNext: (label, remain) => `${remain} more to ${label}`,
    medalComplete: "Gold medal complete",
    medalTargets: "Included views",
    medalTargetHint: "Select a stamp, then check it off in the detail below.",
    medalDetailOpen: (name) => `Open details for ${name}`,
    medalSelectHint: "Select a medal to open its story and included views.",
    btnReset: "Reset stamps",
    galEyebrow: "FIELD GUIDE", galTitle: "Shinkansen Window Field Guide",
    galDiscovery: "Get to know the sights. Enjoy the view even more.",
    galSub: "What are those signs? Why are there paper mills below Mt. Fuji? Explore the photos and stories, then look out for the details on your next ride.",
    seasonalKicker: "SEASONAL WINDOW NOTE",
    seasonalTitle: '<span class="copy-chunk">Track the Sparkling Dreams Shinkansen</span>',
    seasonalBody: "Check when your train may meet the limited-time special service.",
    galPhotoNote: "Photos are shown with permission from their photographers or rights holders.",
    zukanThemeEyebrow: "BROWSE BY THEME",
    zukanThemeTitle: "Find window views by theme",
    zukanSwitchFeatures: "Browse features",
    zukanSwitchAll: "See all views",
    themeAllLabel: "ALL VIEWS",
    themeAllTitle: "Browse every view",
    themeAllBody: "Every window view as a photo, filtered by seat side and category.",
    themeHanabiLabel: "FIREWORKS",
    themeHanabiTitle: "Fireworks from the window",
    themeHanabiBody: "Eight festivals, with the stretch and time to watch.",
    themeYakeiLabel: "AFTER DARK",
    themeYakeiTitle: "Night views",
    themeYakeiBody: "Which stretch is dark, from your departure time.",
    themeDisneyLabel: "LIMITED",
    themeDisneyTitle: "Disney Shinkansen",
    themeDisneyBody: "Work out whether your train will pass it.",
    themeSignLabel: "TRACKSIDE SIGNS",
    themeSignTitle: "The 727 sign collection",
    themeSignBody: "The signs that keep reappearing along the line.",
    themeFujiLabel: "MOUNT FUJI",
    themeFujiTitle: "When you can see Mt. Fuji",
    themeFujiBody: "Which side to sit on, and how long after Tokyo.",
    zukanAllEyebrow: "ALL WINDOW VIEWS",
    zukanAllTitle: "Browse every window view",
    morePhotos: "More photos",
    fClear: "Clear filters",
    tlFilteredCount: (shown, total) => `Showing ${shown} of ${total} views on this stretch`,
    tlActiveFilters: filters => `Filters: ${filters}`,
    tlAllViews: "Showing all views",
    tlMoreViews: count => `There are ${count} more views on this stretch.`,
    tlNoClassics: "No classic views match these filters. See all views instead.",
    tlSeeAll: "See all views",
    fAll: "All", fSeatA: "Seat A", fSeatE: "Seat E", fDay: "Day", fDayShort: "Day", fDayPhoto: "Day views", fNight: "Night", fNightPhoto: "Night views", fCloudy: "Even when cloudy", fClassic: "Classic", fNature: "Nature", fHistory: "History", fIndustry: "Industry", fSign: "Signs", f727: "727", fCity: "City", c727Toggle: "Show 727 billboards separately", cWheelToggle: "Show Ferris wheels separately",
    cWheelCollectionCta: (total) => `See all ${total} Ferris wheels visible from the window`,
    footerNote: "Times use your selected train’s timetable; the unselected sample uses Nozomi times. Visibility varies by weather and seat. Start watching a little early.",
    footerGuide: "How to see Mt. Fuji",
    footerReferences: "Window links",
    footerMieru: "Visibility β",
    footerSumie: "Sumie Window",
    footerSomato: "Window Journey",
    footerContact: "Contact",
    footerPrivacy: "Privacy Policy",
    footerCredit: "Michikusa — unhurried journeys and chance discoveries.",
    faqEyebrow: "TRAVEL FAQ",
    faqTitle: "How do you see Mt. Fuji from the Shinkansen?",
    faqSub: "A short guide for travelers who want to notice what is outside the window.",
    faqQSide: "Which side of the Shinkansen is Mt. Fuji on?",
    faqASide: "On the Tokaido Shinkansen, Mt. Fuji is mainly on the E-seat side in both directions. There is also a brief Left-Side Fuji moment near Shin-Fuji to Shizuoka, when Fuji can appear on the A-seat side.",
    faqLinkLeftFuji: "See Left-Side Fuji",
    faqQWhen: "When can you see Mt. Fuji from the Shinkansen?",
    faqAWhen: "The biggest view is around Mishima to Shin-Fuji. On clear days, you may also glimpse Fuji closer to Tokyo, around Shinagawa to Shin-Yokohama, or even from farther west near Lake Hamana.",
    faqLinkFuji: "See the Mt. Fuji view",
    faqQViews: "What else can you see from the Tokaido Shinkansen window?",
    faqAViews: "This is the heart of the app: Sagami Bay, Atami, Lake Hamana, castles, Toji Temple, mountains, factories, signs, and other short-lived views that make the ride itself part of the journey.",
    faqLinkGallery: "Browse the field guide",
    faqQEnglish: "Can I use it in English?",
    faqAEnglish: "Yes. Use the EN button at the top of the page to switch the app to English.",
    timelineTimePrefix: "~", timelineTimeSuffix: "",
    seatE: "Seat E", seatA: "Seat A",
    confCheck: "verifying",
    nightPhotoAvailable: "Night view",
    lowLightLimited: "Hard to see at night",
    spotted: "Recorded", spotBtn: "Check off", spotBtnDone: "Recorded ✓",
    spotBtnCompact: "Record", spotBtnDoneCompact: "Saved",
    spotBtnAriaAdd: (name) => `Check off ${name} as seen`,
    spotBtnAriaRemove: (name) => `Remove the record for ${name}`,
    favBtn: "Favorite", favBtnDone: "Favorited ★",
    favBtnAriaAdd: (name) => `Add ${name} to favorites`,
    favBtnAriaRemove: (name) => `Remove ${name} from favorites`,
    fFavorites: "★ Favorites",
    galFavoritesEmpty: "No favorites match these filters. Tap the ★ on a card to add one.",
    tlFavoritesEmpty: "No favorites yet. Tap the ★ on a card to add it, then filter here.",
    more: "More", less: "Close", mapLink: "Open map", liveMapLink: "Use Audio Guide while riding", miniMapSummary: "Location at a glance", miniMapSpotMode: "Spot", miniMapViewpointMode: "Train viewpoint", miniMapNote: "Switch between the spot and the Shinkansen viewpoint.", miniMapFallbackNote: "Inline coordinates are still being tuned for this spot. You can check the location in an external map.",
    inMinutes: (m) => `in ${m} min`, elapsedMinutes: (m) => `About ${m} min`, soon: "Coming up!", passed: "Passed",
    anytime: "Anywhere en route",
    departed: (t) => `Departed ${t}`,
    confirmReset: "Clear all stamps?",
    emptyCard: "No stamps yet. Check off a view from the timeline to record it.",
  },
};

// Additional utility locales are loaded by their HTML entry before this script.
const utilityLocale = window.MADO_UTILITY_LOCALE;
if (utilityLocale?.tables?.app) MSG[utilityLocale.lang] = { ...MSG.en, ...utilityLocale.tables.app };
function translateUtility(value) {
  return utilityLocale && lang === utilityLocale.lang && typeof value === "string" ? utilityLocale.t(value) : value;
}
function localizedValue(value) {
  if (!value || typeof value !== "object") return translateUtility(value);
  return translateUtility(value[lang] ?? value[lang === "ja" ? "ja" : "en"] ?? value.en ?? value.ja);
}
function attributionValue(value) {
  if (!value || typeof value !== "object") return value;
  return value[lang === "ja" ? "ja" : "en"] ?? value.en ?? value.ja;
}
function spotCopy(spot) {
  if (!spot) return {};
  const copy = spot[lang] || (lang === "ja" ? spot.ja : spot.en) || spot.en || spot.ja || {};
  return Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, translateUtility(value)]));
}
function utilityHref(route) {
  return utilityLocale && lang === utilityLocale.lang ? utilityLocale.href(route) : lang === "ja" ? route : `en/${route === "index.html" ? "" : route}`;
}
function translatedStation(station, fallback = "") {
  const value = lang === "ja" ? station?.ja || station?.en || fallback : station?.en || station?.ja || fallback;
  return utilityLocale && lang === utilityLocale.lang ? utilityLocale.stationName(value) : value;
}

/* ---------- state ---------- */
function normalizeLang(value) {
  const normalized = window.MADO_LOCALES ? window.MADO_LOCALES.normalize(value) : String(value || "");
  return MSG[normalized] ? normalized : "en";
}
function getInitialLang() {
  const pathLang = window.MADO_LOCALES?.routeLanguage(location.pathname) || window.MADO_UTILITY_LOCALE?.lang;
  if (pathLang && MSG[normalizeLang(pathLang)]) return normalizeLang(pathLang);
  const urlLang = new URLSearchParams(location.search).get("lang");
  if (urlLang === "ja" || urlLang === "en") {
    try { localStorage.setItem("mado-lang", urlLang); } catch (error) {}
    return urlLang;
  }
  if (/\/en(?:\/|$)/i.test(location.pathname)) {
    try { localStorage.setItem("mado-lang", "en"); } catch (error) {}
    return "en";
  }
  return "ja";
}
let lang = getInitialLang();

function localizedPageHref(targetLang) {
  const path = location.pathname.replace(/\\/g, "/");
  const file = path.endsWith("/start.html") ? "start.html"
    : path.endsWith("/zukan.html") ? "zukan.html"
    : path.endsWith("/journal.html") ? "journal.html"
    : "index.html";
  const target = targetLang === "ja" ? file : `${targetLang}/${file === "index.html" ? "" : file}`;
  const destination = new URL(target, document.baseURI);
  destination.search = location.search;
  // A query-language override must follow the switch, not force the previous language.
  if (targetLang === "ja" || destination.searchParams.has("lang")) destination.searchParams.set("lang", targetLang);
  if (isTrainSearchPage() && journey?.mode === "train") setJourneyParams(destination, journey);
  destination.hash = location.hash;
  return destination.href;
}
let direction = "west";
let boardId = "Tokyo";        // 乗車駅
let journey = null;           // 生成済みタイムライン {mode, train, stops, spots}
let invalidTrainLink = false;
let trainNotRunning = false;  // 表示中の列車が、選んだ乗車日には運転しない
const BASE_PAGE_TITLE = document.title;
const PREVIEW_DEP_MIN = 0;
let boardCollectionExpanded = false;

// 現地で確認できなかった／撤去済みの地点は、列車選択後のタイムラインには出さない。
// 727コレクションページ側のリストには記録として残す（727-collection.js の isMissing と同じ判定）。
function isRetired727Point(spot) {
  return spot?.siteStatus === "not-found" || spot?.siteStatus === "removed";
}

function boardCollectionSpots() {
  return BOARD_COLLECTION.filter((spot) => spot.collectionKind === "727" && spot.sourceNo !== 19 && spot.sourceNo !== 22 && spot.sourceNo !== 21 && !isRetired727Point(spot)).map((spot) => {
    const representative = SPOTS.find((candidate) => candidate.id === "727-board");
    const media = spot.photo ? {
      image: spot.photo.src,
      photos: [{
        src: spot.photo.src,
        alt: { ja: spot.photo.alt, en: spot.photo.alt },
        credit: { ja: "michikusa", en: "michikusa" },
        date: "2026-07-04",
        note: { ja: spot.photo.note, en: spot.photo.note },
      }],
    } : { image: "images/stamps/stamp_727-board.svg", photos: [] };
    return {
      ...spot,
      ...media,
      // 葛原（代表・23分）→ 用田（24分）の線路順を保つため、用田の2地点は自分の分数を使う。
      minutesFromTokyo: spot.minutesFromTokyo,
      timelineOrder: [20, 21].includes(spot.sourceNo) ? spot.sourceNo : 99,
      collectionPointId: spot.id,
      is727Collection: true,
      map: { lat: spot.lat, lng: spot.lng, ja: spot.ja, en: spot.en },
    };
  });
}
// 観覧車コレクション。代表のひらかたパークは通常スポットなので除く。
// 727と違い、地点ごとに日英の名前・hook・本文とスタンプSVGを持つ。
function wheelCollectionSpots() {
  if (typeof WHEEL_COLLECTION === "undefined") return [];
  return WHEEL_COLLECTION.filter((wheel) => wheel.isWheelCollection).map((wheel) => ({
    ...wheel,
    id: wheel.stampId,
    collectionPointId: wheel.id,
    isWheelCollection: true,
  }));
}
function isWheelCollectionSpot(spot) {
  return spot?.isWheelCollection === true || spot?.id === "hirakata-park-wheel";
}
function is727CollectionSpot(spot) {
  return spot?.is727Collection === true || spot?.id === "727-board" || spot?.id === "727-sign";
}
let stamps = window.MadoStamps.read();
function loadFavorites() {
  try {
    const parsed = JSON.parse(localStorage.getItem("mado-favorites") || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
let favorites = loadFavorites();
function saveFavorites() {
  try { localStorage.setItem("mado-favorites", JSON.stringify(favorites)); } catch {}
}
let liveTimer = null;
let activeSpotModal = null;
let activeQuickModal = null;
const MODAL_HISTORY_KEY = "madoModal";

function modalHistoryState(kind, details = {}) {
  const next = { ...(history.state || {}) };
  delete next.spotId;
  delete next.photoIndex;
  delete next.journalKind;
  delete next.journalId;
  next[MODAL_HISTORY_KEY] = kind;
  return { ...next, ...details };
}

function pushModalHistory(kind, details = {}, url = location.href) {
  const replace = history.state?.[MODAL_HISTORY_KEY] === kind;
  history[replace ? "replaceState" : "pushState"](modalHistoryState(kind, details), "", url);
}

function withoutModalHistoryState() {
  const next = { ...(history.state || {}) };
  delete next[MODAL_HISTORY_KEY];
  delete next.spotId;
  delete next.photoIndex;
  delete next.journalKind;
  delete next.journalId;
  return next;
}

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
function appSelfForPath(pathname) {
  const normalized = String(pathname).replace(/\\/g, "/");
  const routeLang = (typeof window !== "undefined" && window.MADO_LOCALES ? window.MADO_LOCALES.routeLanguage(normalized) : null) || (/\/(?:en)(?:\/|$)/.test(normalized) ? "en" : null);
  const file = normalized.endsWith("/zukan.html") ? "zukan.html"
    : normalized.endsWith("/start.html") ? "start.html"
    : normalized.endsWith("/journal.html") ? "journal.html"
    : "index.html";
  if (!routeLang) return file;
  if (normalized.endsWith(`/${routeLang}`) || normalized.endsWith(`/${routeLang}/`)) return `${routeLang}/`;
  return `${routeLang}/${file}`;
}
const APP_SELF = appSelfForPath(location.pathname);
const GOOGLE_MAPS_EMBED_API_KEY = "AIzaSyDE3UdN_9m9cK5sLTlfuc7KElsfceYNwrs";
function spotPageHref(spot) {
  if (spot?.isWheelCollection && spot.collectionPointId) return utilityHref(`ferris-wheels.html#${spot.collectionPointId}`);
  const routed = spot?.guideRoute?.[lang] || spot?.guideRoute?.[lang === "ja" ? "ja" : "en"];
  if (routed) return utilityLocale && lang === utilityLocale.lang ? utilityHref(routed.replace(new RegExp("^" + lang + "/"), "")) : routed;
  if (lang === "ja" && spot?.is727Collection) return "727-collection.html";
  const pageId = spot.guidePageId || spot.id;
  const anchor = spot.guideAnchor ? `#${spot.guideAnchor}` : "";
  return utilityHref(`spots/${pageId}.html${anchor}`);
}
function liveMapHref(targetLang = lang) {
  return targetLang === lang ? utilityHref("live/") : targetLang === "ja" ? "live/" : `${targetLang}/live/`;
}
const t = (key, ...args) => {
  const v = MSG[lang]?.[key] ?? MSG.en[key];
  return typeof v === "function" ? v(...args) : (v ?? key);
};
function track(eventName, params = {}) {
  if (window.MADO_ANALYTICS_DISABLED) return;
  const pageContext = document.body?.dataset?.page
    || (APP_SELF.endsWith("start.html") ? "train_selector"
      : APP_SELF.endsWith("zukan.html") ? "field_guide"
        : APP_SELF.endsWith("journal.html") ? "journal"
          : "home");
  const payload = {
    language: lang,
    page_context: pageContext,
    ...params,
  };
  if (typeof window.gtag === "function") window.gtag("event", eventName, payload);
}
function eventSafeId(id) {
  return String(id || "unknown").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function spotEventName(prefix, spotId) {
  return `${prefix}_${eventSafeId(spotId)}`.slice(0, 40);
}
function spotAnalyticsParams(spot, source, extra = {}) {
  if (!spot) return { source, ...extra };
  return {
    spot_id: spot.id,
    spot_name_ja: spot.ja?.name || spot.id,
    spot_name_en: spot.en?.name || spot.id,
    spot_category: spot.category || "unknown",
    spot_side: spot.side || "unknown",
    spot_area_ja: spot.ja?.area || "",
    spot_area_en: spot.en?.area || "",
    source,
    ...extra,
  };
}
function referenceHref(ref) {
  if (!ref) return "";
  const url = ref.url;
  return typeof url === "object" ? (localizedValue(url) || "") : (url || "");
}
function bodyLinksHTML(spot, className = "spot-body-links") {
  const sourceLinks = [...(spot.bodyLinks || []), ...(spot.references || [])];
  const seen = new Set();
  const links = sourceLinks.map((item) => {
    const ref = item.ref || item;
    const href = item.url
      ? (typeof item.url === "object" ? (localizedValue(item.url) || "") : item.url)
      : referenceHref(ref);
    const label = (item.label && (localizedValue(item.label))) || (ref.label && (localizedValue(ref.label)));
    if (!href || !label) return "";
    if (seen.has(href)) return "";
    seen.add(href);
    return `<a href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
  }).filter(Boolean);
  const prefix = lang === "ja" ? "もっと見る:" : translateUtility("More:");
  return links.length ? `<p class="${className}"><span>${prefix}</span> ${links.join("<span aria-hidden=\"true\"> / </span>")}</p>` : "";
}

/* ---------- helpers ---------- */
const REF = Object.fromEntries(ROUTE.refStations.map((s) => [s.id, s.min]));
const STATION = Object.fromEntries(ROUTE.refStations.map((s) => [s.id, s]));
const TIMETABLE_STATION = Object.fromEntries((window.SHINKANSEN_TIMETABLE?.stations || []).map((s) => [s.id, s]));

function toMin(hhmm) { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; }
function minToClock(m) {
  // Keep fractional minutes in journey calculations; round only the displayed clock.
  m = Math.round(m);
  m = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
function nowMin() { return toMin(MTS.jstParts().time); }

/* 列車選択アルゴリズム(tokaidoStops/interpolateSpot/trainCandidates)は
   train-select.js (window.MADO_TRAIN_SELECT) に一本化。mieru.html と共有し、
   時刻表形式や補間仕様が変わったときの片方だけ直し漏れ（予報の通過時刻ズレ）を防ぐ。 */
const MTS = window.MADO_TRAIN_SELECT;

/* 列車の東海道区間の停車駅（時刻順） */
function tokaidoStops(train) {
  return MTS.tokaidoStops(ROUTE, train);
}

/* 実ダイヤ補間: スポットの基準分数を、前駅の発から次駅の着までで線形補間する */
function interpolateSpot(spotRef, stops, stationSide) {
  return MTS.interpolateSpot(spotRef, stops, stationSide);
}

/* タイムラインへ置くスポット1件。停車駅と同じ分数のスポットは、駅の手前か先か
   （stationSide）で着・発を選び、同時刻の並びも進行方向の位置（seq）で決める。 */
function timelinePoint(sp, spotClock, dirSign, boardRef, depMin) {
  const side = MTS.spotStationSide(sp, ROUTE, window.MADO_TRACK);
  const ref = sp.minutesFromTokyo;
  let clock = spotClock(ref, side);
  if (ref === boardRef) {
    // The approach side has already passed; an on-station or outgoing sight starts at departure.
    clock = side * dirSign < 0 ? null : depMin;
  }
  return { sp, clock, seq: (ref + side * 0.01) * dirSign };
}

/* 列車検索: 方向・乗車駅に合う列車を出発時刻順に並べる */
function trainCandidates(date = selectedRideDate()) {
  return MTS.trainCandidates(window.SHINKANSEN_TIMETABLE, ROUTE, direction, boardId, date);
}

/* 乗車日。入力欄は journey-light-events.js が後から足すので、それまではURL、無ければ今日 */
function selectedRideDate() {
  return $("#nd-date")?.value || new URLSearchParams(location.search).get("rideDate") || MTS.jstParts().date;
}

/* リンク・保存値の列車を探す。乗車日に走らない列車は、別の日の時刻で見せて注意書きを出す */
function findTrainCandidate(type, number) {
  const same = (x) => x.tr.type === type && x.tr.number === number;
  const today = trainCandidates().find(same);
  const match = today || trainCandidates(null).find(same);
  if (match) trainNotRunning = !today;
  return match;
}

/* 乗車日が変わったとき、表示中の列車をその日の時刻へ差し替える（描画は呼び出し側） */
function applyRideDate() {
  if (journey?.mode === "train" && !journey.preview) {
    const match = findTrainCandidate(journey.train.type, journey.train.number);
    if (match && match.tr !== journey.train) journey = { ...computeJourney(match.tr, match.dep), preview: false };
  }
  trainPicker?.refresh();
  renderTrainLinkNotice();
}


/* タイムライン計算（train=nullなら目安モード） */
function computeJourney(train, depMin) {
  const boardRef = REF[boardId];
  const dirSign = direction === "west" ? 1 : -1;
  let stops, spotClock;
  if (train) {
    const all = tokaidoStops(train);
    const bi = all.findIndex((s) => s.id === boardId);
    stops = all.slice(bi);
    spotClock = (ref, side) => interpolateSpot(ref, stops, side);
  } else {
    stops = ROUTE.refStations
      .filter((s) => s.major && (s.min - boardRef) * dirSign >= 0)
      .map((s) => ({ id: s.id, ja: s.ja, en: s.en, ref: s.min, clock: depMin + Math.abs(s.min - boardRef) }))
      .sort((a, b) => a.clock - b.clock);
    spotClock = (ref) => ((ref - boardRef) * dirSign < 0 ? null : depMin + Math.abs(ref - boardRef));
  }
  const spots = SPOTS
    .filter((sp) => sp.minutesFromTokyo != null)
    .map((sp) => timelinePoint(sp, spotClock, dirSign, boardRef, depMin))
    .filter((x) => x.clock != null)
    .sort((a, b) => a.clock - b.clock || a.seq - b.seq);
  return {
    mode: train ? "train" : "estimate",
    train,
    depMin,
    direction,
    boardId,
    stops,
    spots,
  };
}
/* ---------- 列車選択の永続化（実車での再訪時に復元。有効期限1日） ---------- */
const TRAIN_STORAGE_KEY = "mado-last-journey";
const TRAIN_STORAGE_MAX_AGE_MS = 24 * 60 * 60 * 1000;
function saveLastJourney(tr) {
  try {
    localStorage.setItem(TRAIN_STORAGE_KEY, JSON.stringify({
      direction,
      boardId,
      trainType: tr.type,
      trainNumber: tr.number,
      savedAt: Date.now(),
    }));
  } catch {}
}
/* 期限切れ・データ不整合の場合は静かに破棄し、通常の未選択状態に戻す。
   ただし「まだ読めていない」と「壊れている」を必ず区別すること。Androidの
   android-storage.js は removeItem をフックして Capacitor Preferences 側の
   正本も消すため、空読みで removeItem すると保存値を自分で破壊する。 */
function restoreLastJourney() {
  let saved = null;
  let hadRawValue = false;
  try {
    const raw = localStorage.getItem(TRAIN_STORAGE_KEY);
    if (raw) {
      hadRawValue = true;
      saved = JSON.parse(raw);
    }
  } catch {
    saved = null;
  }
  const looksValid = saved && typeof saved === "object"
    && (saved.direction === "west" || saved.direction === "east")
    && typeof saved.boardId === "string"
    && typeof saved.trainType === "string"
    && Number.isFinite(saved.trainNumber)
    && Number.isFinite(saved.savedAt)
    && (Date.now() - saved.savedAt) >= 0
    && (Date.now() - saved.savedAt) <= TRAIN_STORAGE_MAX_AGE_MS;
  let match = null;
  if (looksValid && Object.prototype.hasOwnProperty.call(REF, saved.boardId)) {
    const prevDirection = direction;
    const prevBoardId = boardId;
    direction = saved.direction;
    boardId = saved.boardId;
    match = findTrainCandidate(saved.trainType, saved.trainNumber);
    if (!match) {
      direction = prevDirection;
      boardId = prevBoardId;
    }
  }
  if (!match) {
    // 値が実在して不正だった場合だけ捨てる。空読み時に消すと、Androidでは
    // シム経由で Preferences の正本まで消えて二度と復元できなくなる。
    if (hadRawValue) {
      try { localStorage.removeItem(TRAIN_STORAGE_KEY); } catch {}
    }
    return false;
  }
  trainPicker.showTrain(direction, boardId, match.tr);
  invalidateJourneyForInputChange();
  buildTimeline(match.tr, match.dep, { initial: true });
  renderTrainLinkNotice();
  track("journey_restored", { direction, board_station: boardId, train_type: match.tr.type, train_number: match.tr.number });
  return true;
}
/* Androidでは localStorage は同期的な互換キャッシュにすぎず、正本は
   Capacitor Preferences 側にある。hydrate() が非同期なので、初回の同期読みでは
   まだ空のことがある。シムが完了時に投げる mado:storage-ready を1回だけ拾って
   再試行する。すでに利用者が列車を選んでいれば何もしない。 */
function restoreLastJourneyAfterHydration() {
  if (!window.MadoStorage) return;
  window.addEventListener("mado:storage-ready", () => {
    if (journey || invalidTrainLink) return;
    restoreLastJourney();
  }, { once: true });
}
/* 列車を指定して外部から入ってくる導線（例: /en/jr-pass-fuji.html の便一覧）。
   ?train=Kodama-817&board=Tokyo&dir=west の形で受ける。時刻の再計算はせず、
   保存済みジャーニーの復元と同じ経路（trainCandidates → buildTimeline）へ委譲する。
   保存値より優先する。リンクで来た人は、前回の選択ではなくリンク先を見たいため。 */
function selectTrainFromLink() {
  const params = new URLSearchParams(location.search);
  if (!["train", "board", "dir"].some((key) => params.has(key))) return "none";
  const rejectLink = () => {
    invalidTrainLink = true;
    renderTrainLinkNotice();
    return "invalid";
  };
  const raw = params.get("train");
  const parsed = /^([A-Za-z]+)[-\s]?(\d{1,4})$/.exec((raw || "").trim());
  if (!parsed) return rejectLink();
  const wantType = parsed[1].charAt(0).toUpperCase() + parsed[1].slice(1).toLowerCase();
  const wantNumber = Number(parsed[2]);
  const wantBoard = params.get("board");
  const wantDir = params.get("dir");
  if (wantDir !== "west" && wantDir !== "east") return rejectLink();
  if (!wantBoard || !Object.prototype.hasOwnProperty.call(REF, wantBoard)) return rejectLink();

  const prevDirection = direction;
  const prevBoardId = boardId;
  direction = wantDir;
  boardId = wantBoard;
  const match = findTrainCandidate(wantType, wantNumber);
  if (!match) {
    direction = prevDirection;
    boardId = prevBoardId;
    return rejectLink();
  }
  trainPicker.showTrain(direction, boardId, match.tr);
  invalidateJourneyForInputChange();
  buildTimeline(match.tr, match.dep, { initial: true });
  renderTrainLinkNotice();
  track("journey_from_link", { direction, board_station: boardId, train_type: match.tr.type, train_number: match.tr.number });
  return "selected";
}

function isTrainSearchPage() {
  return /\/start\.html$/i.test(location.pathname.replace(/\\/g, "/"));
}

function hasFujiIntent() {
  return isTrainSearchPage() && new URLSearchParams(location.search).get("focus") === "fuji";
}

function setJourneyParams(url, selected) {
  url.searchParams.set("train", `${selected.train.type}-${selected.train.number}`);
  url.searchParams.set("board", selected.boardId);
  url.searchParams.set("dir", selected.direction);
}

// Keep the current route, query flags, and modal hash. Native/embedded pages own their URLs.
function syncJourneyUrl() {
  if (!isTrainSearchPage() || window.MADO_EMBEDDED_WEB || window.MADO_NATIVE_APP || window.Capacitor || window.top !== window.self) return;
  try {
    const url = new URL(location.href);
    if (journey?.mode === "train") setJourneyParams(url, journey);
    else ["train", "board", "dir"].forEach((key) => url.searchParams.delete(key));
    history.replaceState(history.state, "", url);
  } catch {
    // Some local-file and embedded previews cannot update history; the result still works.
  }
}

function renderTrainLinkNotice() {
  let notice = $("#trainLinkNotice");
  if (!notice && (invalidTrainLink || trainNotRunning)) {
    const picker = $("[data-train-picker]");
    if (!picker) return;
    notice = document.createElement("p");
    notice.id = "trainLinkNotice";
    notice.className = "train-link-notice";
    notice.setAttribute("role", "status");
    picker.before(notice);
  }
  if (!notice) return;
  notice.hidden = !invalidTrainLink && !trainNotRunning;
  notice.textContent = invalidTrainLink ? t("trainLinkInvalid") : trainNotRunning ? t("trainNotRunning") : "";
}
function collectionTimelineSpots(board = boardCollectionExpanded) {
  if (!journey) return [];
  const boardRef = REF[boardId];
  const dirSign = direction === "west" ? 1 : -1;
  const spotClock = journey.mode === "train"
    ? (ref, side) => interpolateSpot(ref, journey.stops, side)
    : (ref) => (ref - boardRef) * dirSign < 0 ? null : journey.depMin + Math.abs(ref - boardRef);
  const points = []
    .concat(board ? boardCollectionSpots() : [])
    .concat(wheelCollectionSpots())
    .map((sp) => timelinePoint(sp, spotClock, dirSign, boardRef, journey.depMin))
    .filter((item) => item.clock != null);
  return journey.spots
    .concat(points)
    .sort((a, b) => a.clock - b.clock || timeline727Order(a.sp) - timeline727Order(b.sp) || a.seq - b.seq);
}
function timeline727Order(spot) {
  if (spot.id === "727-board") return 0;
  if (spot.is727Collection && spot.sourceNo === 20) return 1;
  if (spot.is727Collection && spot.sourceNo === 21) return 2;
  return 99;
}
function currentTimelineSpotCandidates(board = boardCollectionExpanded) {
  return collectionTimelineSpots(board).filter((item) => matchesTimelineFilters(item.sp));
}
function reachableCollectionCandidates(kind) {
  if (!journey || journey.direction !== direction || journey.boardId !== boardId) return [];
  return kind === "727"
    ? currentTimelineSpotCandidates(true).filter((item) => item.sp.is727Collection)
    : [];
}
function seatTags(spot) {
  const tags = new Set();
  const labelJa = spot.sideLabel?.ja || "";
  const labelEn = spot.sideLabel?.en || "";
  const isBoth = /A席・E席|左右|両側/.test(labelJa) || /Seats A and E|Both sides/i.test(labelEn);
  if (spot.side === "A" || /A席/.test(labelJa) || /Seat A/i.test(labelEn) || isBoth) tags.add("seat-a");
  if (spot.side === "E" || /E席/.test(labelJa) || /Seat E/i.test(labelEn) || isBoth) tags.add("seat-e");
  return tags;
}
function seatBadge(spot) {
  if (!spot.side) return "";
  const tags = seatTags(spot);
  const cls = tags.has("seat-a") && tags.has("seat-e")
    ? "badge-seat-both"
    : (spot.side === "E" ? "badge-seat-E" : "badge-seat-A");
  const label = localizedValue(spot.sideLabel) || (spot.side === "E" ? t("seatE") : t("seatA"));
  return `<span class="badge ${cls}">${label}</span>`;
}
function seatShortBadge(spot) {
  if (!spot.side) return "";
  const tags = seatTags(spot);
  const bothSides = tags.has("seat-a") && tags.has("seat-e");
  const cls = bothSides ? "badge-seat-both" : (tags.has("seat-e") ? "badge-seat-E" : "badge-seat-A");
  const label = bothSides
    ? (lang === "ja" ? "A/E席" : translateUtility("Seats A/E"))
    : (tags.has("seat-e") ? t("fSeatE") : t("fSeatA"));
  const compactLabel = bothSides ? "A/E" : (tags.has("seat-e") ? "E" : "A");
  return `<span class="badge ${cls}"><span class="seat-badge-label-full">${escapeHTML(label)}</span><span class="seat-badge-label-compact" aria-hidden="true">${compactLabel}</span></span>`;
}
function catBadge(spot) {
  return timelineThemeTagBadgesHTML(spot);
}
function confBadge(spot) {
  if (spot.confidence !== "needs-check") return "";
  const label = spot.is727Collection && lang === "ja" ? "確認中" : t("confCheck");
  return `<span class="badge badge-check">${label}</span>`;
}
function stationLabel(id) {
  const station = STATION[id] || TIMETABLE_STATION[id];
  if (!station) return id;
  return translatedStation(station, id);
}
function mapHref(spot) {
  if (!spot.map) return "";
  if (spot.map.lat != null && spot.map.lng != null) return `https://www.google.com/maps/search/?api=1&query=${spot.map.lat},${spot.map.lng}`;
  const query = localizedValue(spot.map);
  return query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : "";
}
function mapLinkHTML(spot, className = "") {
  const href = mapHref(spot);
  const classes = ["map-link", className].filter(Boolean).join(" ");
  return href ? `<a class="${classes}" href="${href}" target="_blank" rel="noopener noreferrer" data-map="${spot.id}"><span class="map-link-icon" aria-hidden="true">↗</span><span>${t("mapLink")}</span></a>` : "";
}
function hasMiniMapCoordinates(spot) {
  return !!(spot?.map && typeof spot.map.lat === "number" && typeof spot.map.lng === "number" && typeof spot.minutesFromTokyo === "number");
}
function miniMapViewpoint(spot) {
  if (!hasMiniMapCoordinates(spot)) return null;
  if (typeof spot.viewpoint?.lat === "number" && typeof spot.viewpoint?.lng === "number") {
    return { lat: spot.viewpoint.lat, lng: spot.viewpoint.lng };
  }
  const trackLayer = window.MADO_TRACK;
  if (!trackLayer || typeof trackLayer.minToKm !== "function" || typeof trackLayer.latLngAtKm !== "function") return null;
  const km = trackLayer.minToKm(spot.minutesFromTokyo);
  if (!Number.isFinite(km)) return null;
  return trackLayer.latLngAtKm(km);
}
function mercatorPoint(lat, lng) {
  const safeLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
  const sinLat = Math.sin((safeLat * Math.PI) / 180);
  return {
    x: (lng + 180) / 360,
    y: 0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI),
  };
}
function miniMapZoomForViewpoint(spot, viewPos, distanceKm) {
  if (!viewPos) return 14;
  const spotPoint = mercatorPoint(spot.map.lat, spot.map.lng);
  const routePoint = mercatorPoint(viewPos.lat, viewPos.lng);
  const dx = Math.abs(spotPoint.x - routePoint.x);
  const dy = Math.abs(spotPoint.y - routePoint.y);
  const fitRatio = 0.3;
  const tileSize = 256;
  const zoomX = dx > 0 ? Math.floor(Math.log2((640 * fitRatio) / (dx * tileSize))) : 21;
  const zoomY = dy > 0 ? Math.floor(Math.log2((320 * fitRatio) / (dy * tileSize))) : 21;
  const fitZoom = Math.max(8, Math.min(15, zoomX, zoomY));
  if (Number.isFinite(distanceKm) && distanceKm <= 0.35) return Math.max(fitZoom, 15);
  if (Number.isFinite(distanceKm) && distanceKm <= 3) return Math.max(fitZoom, 14);
  return fitZoom;
}
function googleMapsEmbedHref(spot) {
  if (!hasMiniMapCoordinates(spot)) return "";
  const viewPos = miniMapViewpoint(spot);
  const trackLayer = window.MADO_TRACK;
  const distanceKm = viewPos && trackLayer && typeof trackLayer.haversineKm === "function"
    ? trackLayer.haversineKm(viewPos.lat, viewPos.lng, spot.map.lat, spot.map.lng)
    : NaN;
  const params = new URLSearchParams({
    key: GOOGLE_MAPS_EMBED_API_KEY,
    q: `${spot.map.lat},${spot.map.lng}`,
    center: `${spot.map.lat},${spot.map.lng}`,
    zoom: String(miniMapZoomForViewpoint(spot, viewPos, distanceKm)),
    maptype: "satellite",
    language: lang === "zh-Hant" ? "zh-TW" : lang,
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}
function googleMapsViewpointHref(spot) {
  if (!hasMiniMapCoordinates(spot)) return "";
  const viewPos = miniMapViewpoint(spot);
  if (!viewPos) return "";
  const trackLayer = window.MADO_TRACK;
  const distanceKm = trackLayer && typeof trackLayer.haversineKm === "function"
    ? trackLayer.haversineKm(viewPos.lat, viewPos.lng, spot.map.lat, spot.map.lng)
    : NaN;
  const params = new URLSearchParams({
    key: GOOGLE_MAPS_EMBED_API_KEY,
    q: `${viewPos.lat},${viewPos.lng}`,
    center: `${spot.map.lat},${spot.map.lng}`,
    zoom: String(miniMapZoomForViewpoint(spot, viewPos, distanceKm)),
    maptype: "satellite",
    language: lang === "zh-Hant" ? "zh-TW" : lang,
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}
function miniMapDetailsHTML(spot, options = {}) {
  const hasCoordinates = hasMiniMapCoordinates(spot);
  const fallbackLink = mapLinkHTML(spot, "spot-mini-map-link");
  if (!hasCoordinates && !fallbackLink) return "";
  const title = options.summary || t("miniMapSummary");
  const liveHref = liveMapHref();
  const liveLabel = lang === "ja" ? "乗車中は音声ガイドで見る" : translateUtility("Use Audio Guide while riding");
  if (!hasCoordinates) {
    return `<section class="spot-static-map">
    <div class="spot-static-map-head">
      <h3>${title}</h3>
    </div>
    <div class="spot-mini-map-fallback">
      <p>${t("miniMapFallbackNote")}</p>
      ${fallbackLink}
    </div>
  </section>`;
  }
  const name = spotCopy(spot).name || spot.id;
  const embedHref = googleMapsEmbedHref(spot);
  const viewpointHref = googleMapsViewpointHref(spot);
  const openMapLabel = lang === "ja" ? `${name}をGoogle Mapsで開く` : translateUtility("Open {name} in Google Maps").replace("{name}", name);
  const modebar = viewpointHref ? `<div class="spot-map-modebar" role="group" aria-label="${escapeAttr(t("miniMapSummary"))}">
      <button type="button" class="spot-map-mode is-active" data-mini-map-mode="spot" data-map-src="${escapeAttr(embedHref)}" aria-pressed="true">${t("miniMapSpotMode")}</button>
      <button type="button" class="spot-map-mode" data-mini-map-mode="viewpoint" data-map-src="${escapeAttr(viewpointHref)}" aria-pressed="false">${t("miniMapViewpointMode")}</button>
    </div>` : "";
  return `<section class="spot-static-map">
    <div class="spot-static-map-head">
      <h3>${title}</h3>
      ${fallbackLink}
    </div>
    ${modebar}
    <iframe class="spot-google-map-frame" src="${escapeAttr(embedHref)}" title="${escapeAttr(openMapLabel)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
    <p class="spot-mini-map-note">${t("miniMapNote")} <a href="${liveHref}">${liveLabel}</a></p>
  </section>`;
}
function compactCreditLabel(label) {
  const handle = String(label || "").match(/@[\w_]+/);
  return handle ? handle[0] : label;
}
function escapeAttr(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function photoCreditHTML(spot, options = {}) {
  if (!spot.photoCredit) return "";
  const showNote = options.showNote !== false;
  const label = attributionValue(spot.photoCredit);
  const isMichikusa = String(label).toLowerCase() === "michikusa";
  const text = isMichikusa ? spot.photoCredit.date : compactCreditLabel(label);
  const note = showNote ? localizedValue(spot.photoCredit.note) || "" : "";
  if (!text) return "";
  const source = spot.photoCredit.url
    ? `<a href="${spot.photoCredit.url}" target="_blank" rel="noopener noreferrer">${text}</a>`
    : text;
  const noteHTML = note ? `<span class="photo-note">${escapeAttr(note)}</span>` : "";
  return `<figcaption class="photo-credit"><span class="photo-credit-source">${source}</span>${noteHTML}</figcaption>`;
}
function photoMetaHTML(photo) {
  if (!photo) return "";
  // Date-only gallery photos are Michikusa-owned; third-party photos must keep credit/sourceUrl.
  const credit = attributionValue(photo.credit) || "";
  const isMichikusa = String(credit).toLowerCase() === "michikusa";
  const creditText = isMichikusa || (!credit && photo.date) ? photo.date : (credit ? compactCreditLabel(credit) : "");
  const note = localizedValue(photo.note) || "";
  const source = photo.sourceUrl
    ? `<a href="${photo.sourceUrl}" target="_blank" rel="noopener noreferrer">${creditText}</a>`
    : creditText;
  const creditHTML = source ? `<span class="photo-credit-source">${source}</span>` : "";
  const noteHTML = note ? `<span class="photo-note">${escapeAttr(note)}</span>` : "";
  return creditHTML || noteHTML ? `<figcaption class="photo-credit">${creditHTML}${noteHTML}</figcaption>` : "";
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function spotReferencesHTML(spot) {
  const refs = spot.references || [];
  if (!refs.length) return "";
  const title = lang === "ja" ? "もっと知る" : translateUtility("Learn more");
  const links = refs.map((ref) => {
    const url = typeof ref.url === "object" ? (localizedValue(ref.url)) : ref.url;
    const label = localizedValue(ref.label) || url;
    return `<a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${escapeAttr(label)}</a>`;
  }).join("");
  return `<div class="spot-modal-refs"><span>${title}</span>${links}</div>`;
}
function spotRelatedHTML(spot) {
  const related = (spot.relatedSpotIds || []).map(findSpotById).filter(Boolean);
  if (!related.length) return "";
  const title = lang === "ja" ? "関連" : translateUtility("Related");
  const links = related.map((item) => {
    const label = spotCopy(item).name || item.id;
    return `<a href="${APP_SELF}${spotHash(item.id)}">${escapeAttr(label)}</a>`;
  }).join("");
  return `<div class="spot-modal-refs spot-modal-related"><span>${title}</span>${links}</div>`;
}
function collectionGuideLinkHTML(spot) {
  if (isWheelCollectionSpot(spot)) {
    const href = utilityHref("ferris-wheels.html");
    const total = typeof WHEEL_COLLECTION === "undefined" ? 6 : WHEEL_COLLECTION.length;
    return `<a class="spot-modal-collection-cta" href="${href}"><span>${escapeHTML(t("cWheelCollectionCta", total))}</span><span aria-hidden="true">→</span></a>`;
  }
  // 727コレクションのページは日本語だけなので、英語では出さない。
  if (lang !== "ja" || !(spot?.is727Collection || ["727-board", "putiputi-sign"].includes(spot?.id))) return "";
  return `<a class="spot-modal-collection-cta" href="727-collection.html"><span>727看板の設置場所 全${BOARD_COLLECTION.length}地点を見る</span><span aria-hidden="true">→</span></a>`;
}
function showCreditHTML(spot) {
  if (!spot.photoCredit) return "";
  const label = attributionValue(spot.photoCredit);
  const isMichikusa = String(label).toLowerCase() === "michikusa";
  const text = isMichikusa ? spot.photoCredit.date : compactCreditLabel(label);
  if (!text) return "";
  const body = spot.photoCredit.url
    ? `<a href="${spot.photoCredit.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${text}</a>`
    : text;
  return `<small class="show-credit">${body}</small>`;
}
function thumbnailSrc(src) {
  if (!src) return src;
  return String(src).replace(/^images\/(.+)\.(jpe?g|png)$/i, "images/thumbs/$1.webp");
}
function spotImageHTML(spot, label, className = "spot-photo", figureAttrs = "", options = {}) {
  if (!spot.image) return "";
  return `<figure class="photo-figure" ${figureAttrs}><img class="${className}" loading="lazy" decoding="async" src="${thumbnailSrc(spot.image)}" alt="${escapeAttr(label)}">${photoCreditHTML(spot, options)}</figure>`;
}
function spotMediaFigureHTML(item, className = "spot-photo") {
  if (!item?.src) return "";
  return `<figure class="photo-figure"><img class="${className}" loading="lazy" decoding="async" src="${thumbnailSrc(item.src)}" alt="${escapeAttr(item.alt)}">${item.creditHTML}</figure>`;
}
function spotMediaItems(spot) {
  const L = spotCopy(spot);
  const items = [];
  const seen = new Set();
  const add = (item) => {
    if (!item?.src || seen.has(item.src)) return;
    seen.add(item.src);
    items.push(item);
  };
  if (spot.image) {
    add({ src: spot.image, alt: L.name, creditHTML: photoCreditHTML(spot), timeOfDay: spot.timeOfDay || "day" });
  }
  (spot.photos || []).forEach((photo) => {
    const alt = localizedValue(photo.alt) || spotCopy(spot).name;
    add({ src: photo.src, alt, creditHTML: photoMetaHTML(photo), timeOfDay: photo.timeOfDay || "day" });
  });
  return items;
}
function activeTimeOfDayFilter() {
  if (activeGalleryFilters.has("night")) return "night";
  if (activeGalleryFilters.has("day")) return "day";
  return "";
}
function activeTimelineTimeOfDayFilter() {
  if (activeTimelineFilters.has("night")) return "night";
  if (activeTimelineFilters.has("day")) return "day";
  return "";
}
function spotHasTimeOfDay(spot, timeOfDay) {
  if (!timeOfDay) return true;
  if (spot.is727Collection && spot.timeOfDay === timeOfDay) return true;
  return spotMediaItems(spot).some((item) => item.timeOfDay === timeOfDay);
}
function preferredSpotMedia(spot, timeOfDay = "") {
  const items = spotMediaItems(spot);
  if (!items.length) return null;
  const index = timeOfDay ? items.findIndex((item) => item.timeOfDay === timeOfDay) : -1;
  const resolvedIndex = index >= 0 ? index : 0;
  return { ...items[resolvedIndex], index: resolvedIndex };
}
function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}
function seasonalDaylightWindow(date = new Date()) {
  const season = Math.cos(((dayOfYear(date) - 172) * 2 * Math.PI) / 365);
  return {
    sunrise: 342 - 72 * season,
    sunset: 1075 + 95 * season,
  };
}
function isClearlyDark(clock, date = new Date()) {
  if (!Number.isFinite(clock)) return false;
  const daylight = seasonalDaylightWindow(date);
  return clock < daylight.sunrise - 25 || clock > daylight.sunset + 25;
}
function spotModalMediaHTML(spot) {
  const items = spotMediaItems(spot);
  if (!items.length) return `<div class="spot-modal-main-media"><div class="scene">${sceneSVG(spot.scene)}</div></div>`;
  const first = items[0];
  const thumbs = items.length > 1
    ? `<div class="spot-photo-thumbs" aria-label="${t("morePhotos")}">${items.map((item, index) => `
        <button type="button" class="spot-photo-thumb${index === 0 ? " active" : ""}" data-photo-index="${index}" aria-label="${escapeAttr(item.alt)}">
          <img src="${thumbnailSrc(item.src)}" alt="" loading="lazy" decoding="async">
        </button>`).join("")}</div>`
    : "";
  return `<div class="spot-modal-main-media">
    ${thumbs}
    <figure class="photo-figure spot-modal-active-figure">
      <img class="spot-photo spot-modal-active-photo" src="${thumbnailSrc(first.src)}" alt="${escapeAttr(first.alt)}" decoding="async">
      <div class="spot-modal-active-credit">${first.creditHTML}</div>
    </figure>
  </div>`;
}
function stampBadgeHTML(sp, size, fallbackCls) {
  if (sp.is727Collection) {
    return `<span class="stamp-badge"><span class="${fallbackCls} board-stamp-mark${stamps[sp.id] ? "" : " is-uncollected"}" aria-hidden="true"><strong>727</strong></span></span>`;
  }
  const inked = !!stamps[sp.id];
  const stampAssetId = sp.stampAssetId || sp.id;
  return `<span class="stamp-badge">` +
    `<img class="stamp-badge-image${inked ? "" : " is-uncollected"}" src="images/stamps/stamp_${stampAssetId}.svg" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" ` +
    `onerror="this.hidden=true;this.nextElementSibling.hidden=false">` +
    `<span class="${fallbackCls}" hidden>${sp.icon}</span></span>`;
}
function editorialNoteHTML(spot) {
  const locale = window.MADO_UTILITY_LOCALE;
  return locale?.lang === lang ? locale.editorialNotes?.[spot.id] || '' : '';
}
function spotDetailModalHTML(spot) {
  const L = spotCopy(spot);
  const heroMedia = spotModalMediaHTML(spot);
  const guideAria = t("readGuideDetailAria", L.name);
  return `
    <div class="spot-modal-backdrop" data-modal-close></div>
    <section class="spot-modal-panel" role="dialog" aria-modal="true" aria-labelledby="spot-modal-title" tabindex="-1">
      <button type="button" class="spot-modal-close" data-modal-close aria-label="${escapeAttr(t('quickModalClose'))}">×</button>
      <div class="spot-modal-head">
        ${stampBadgeHTML(spot, 64, "spot-modal-icon")}
        <div class="spot-modal-titleblock">
          <p class="spot-modal-area">${L.area}</p>
          <h2 id="spot-modal-title">${L.name}</h2>
          <div class="tl-meta">${seatBadge(spot)}${catBadge(spot)}${confBadge(spot)}</div>
        </div>
      </div>
      <div class="spot-modal-content">
        ${heroMedia}
        <div class="spot-modal-copy">
          <p class="spot-modal-hook">${L.hook}</p>
          <p class="spot-modal-story">${L.story}</p>
          ${editorialNoteHTML(spot)}
          ${collectionGuideLinkHTML(spot)}
          <div class="spot-modal-actions">
            <a class="spot-modal-guide-cta" href="${spotPageHref(spot)}" aria-label="${escapeAttr(guideAria)}"><span class="spot-modal-guide-label">${escapeHTML(t("readGuideDetail"))}</span><span class="spot-modal-guide-arrow" aria-hidden="true">→</span></a>
            <div class="spot-modal-toggles" role="group" aria-label="${escapeAttr(L.name)}">
              ${favoriteButtonHTML(spot.id, !!favorites[spot.id], "lg")}
              ${stampIconButtonHTML(spot.id, !!stamps[spot.id], "lg")}
            </div>
          </div>
          ${miniMapDetailsHTML(spot)}
          ${spotRelatedHTML(spot)}
        </div>
      </div>
    </section>`;
}

/* ---------- i18n apply ---------- */
function annotateStarterFallbackLinks(scope = document) {
  // These editions retain English-only destinations after joining the full
  // route set; promotion must not hide their existing language-change cue.
  if (!['it', 'th'].includes(lang) && !window.MADO_LOCALES?.starter?.includes(lang)) return;
  scope.querySelectorAll('a[href]').forEach(link => {
    if (link.closest('.guide-lang-menu,.lang-switch') || !link.textContent.trim()) return;
    const url = new URL(link.getAttribute('href'), document.baseURI);
    if (url.origin !== new URL(document.baseURI).origin || !url.pathname.includes('/en/')) return;
    link.hreflang = 'en';
    if (link.querySelector('.discovery-language')) return;
    const note = document.createElement('small'); note.className = 'discovery-language';
    note.textContent = ' (' + translateUtility(url.pathname.includes('/live/') ? 'English — audio also in English' : 'English') + ')';
    link.append(note);
  });
}
function applyLangTo(scope = document) {
  const nodes = (selector) => scope.querySelectorAll(selector);
  nodes("[data-i18n]").forEach((el) => {
    const v = MSG[lang]?.[el.dataset.i18n] ?? MSG.en[el.dataset.i18n];
    if (typeof v === "string") el.innerHTML = v;
  });
  nodes("[data-journal-close]").forEach((el) => el.setAttribute("aria-label", t("journalModalClose")));
  COLLECTION_TOGGLES.forEach((group) => nodes(group.selector).forEach((el) => el.setAttribute("aria-label", t(group.labelKey))));
  nodes(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  nodes('[data-guide-nav]').forEach((link) => link.setAttribute("href", utilityHref("guide.html")));
  nodes('[data-contact-nav]').forEach((link) => link.setAttribute("href", utilityHref("contact.html")));
  if (lang !== "ja") {
    const englishRoutes = {
      "index.html": "en/",
      "index.html#journey": "en/start.html#journey",
      "index.html#quick-intro": "en/#quick-intro",
      "start.html": "en/start.html",
      "start.html#journey": "en/start.html#journey",
      "zukan.html": "en/zukan.html",
      "zukan.html?filter=night": "en/zukan.html?filter=night",
      "zukan.html?filter=cloudy#gallery": "en/zukan.html?filter=cloudy#gallery",
      "zukan.html?filter=night#gallery": "en/zukan.html?filter=night#gallery",
      "zukan.html?filter=sign#gallery": "en/zukan.html?filter=sign#gallery",
      "hanabi.html": "en/hanabi.html",
      "yakei.html": "en/yakei.html",
      "sparkling-dreams.html": "en/sparkling-dreams.html",
      "spots/727-board.html": "en/spots/727-board.html",
      "guide.html#cloudy": "en/guide.html#cloudy",
      "guide.html#entertainment": "en/guide.html#entertainment",
      "journal.html": "en/journal.html",
      "mieru.html": "en/mieru.html",
      "sumie.html": "en/sumie.html",
      "somato.html": "en/somato.html",
      "references.html": "en/references.html",
      "privacy.html": "en/privacy.html",
      "live/": "en/live/",
      "live/index.html": "en/live/",
    };
    nodes("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (link.hasAttribute("hreflang") || link.closest(".article-lang-menu, .utility-lang-menu")) return;
      if (utilityLocale && lang === utilityLocale.lang) {
        if (href && !/^(?:[a-z]+:|\/|#)/i.test(href)) link.setAttribute("href", utilityHref(window.MADO_LOCALES ? window.MADO_LOCALES.stripEdition(href) : href));
      } else if (englishRoutes[href]) link.setAttribute("href", englishRoutes[href]);
    });
  }
  nodes("[data-live-nav]").forEach((link) => link.setAttribute("href", liveMapHref()));
  nodes("[data-live-nav-link]").forEach((link) => link.setAttribute("href", liveMapHref()));
  annotateStarterFallbackLinks(scope);
}

function applyLang() {
  document.documentElement.lang = lang;
  applyLangTo();
  renderMedalBoard();
  renderStampboard();
  renderGallery();
  syncCollectionToggleUI();
  updateGalleryFilterButtons();
  updateTimelineFilterButtons();
  renderShowcase();
  renderTrainLinkNotice();
  trainPicker?.setLang(lang);
  const tl = $("#timelineSection");
  if (tl && !tl.hidden) renderTimeline();
  annotateStarterFallbackLinks();
}

function shouldShowEnglishLandingPrompt() {
  const path = location.pathname.replace(/\/+$/, "/");
  const params = new URLSearchParams(location.search);
  if (!(path === "/" || path.endsWith("/index.html"))) return false;
  if (params.has("lang")) return false;
  try {
    if (localStorage.getItem("mado-lang")) return false;
    if (sessionStorage.getItem("mado-en-landing-prompt-dismissed") === "1") return false;
  } catch (error) {
    return false;
  }
  const browserLangs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
  return browserLangs.some((value) => /^en\b/i.test(String(value))) && !browserLangs.some((value) => /^ja\b/i.test(String(value)));
}

function showEnglishLandingPrompt() {
  if (!shouldShowEnglishLandingPrompt()) return;
  // language-router.js が全日本語ページで同じ案内を出すようになったため、二重に出さない
  if (document.querySelector(".lang-landing-prompt")) return;
  const prompt = document.createElement("aside");
  prompt.className = "lang-landing-prompt";
  prompt.setAttribute("aria-label", "English version");
  prompt.innerHTML = `
    <div>
      <strong>English version available</strong>
      <span>Open the Shinkansen Window landing page in English.</span>
    </div>
    <a href="en/" data-en-landing-link>Open English</a>
    <button type="button" aria-label="Dismiss English version prompt">&times;</button>
  `;
  prompt.querySelector("button").addEventListener("click", () => {
    try { sessionStorage.setItem("mado-en-landing-prompt-dismissed", "1"); } catch (error) {}
    prompt.remove();
  });
  prompt.querySelector("[data-en-landing-link]").addEventListener("click", () => {
    try { localStorage.setItem("mado-lang", "en"); } catch (error) {}
    track("english_landing_prompt_click", { source: "root_prompt" });
  });
  document.body.prepend(prompt);
  track("english_landing_prompt_shown", { source: "root_prompt" });
}

/* ---------- showcase（まず何が見えるかを見せる） ---------- */
const showcaseSpotIds = [
  "fuji",
  "hamanako",
  "odawara",
  "toji",
  "nagoya-station-skyline",
  "kirin-beer-factory",
  "kiyosu",
  "solar-ark",
  "727-board",
];

function renderShowcase() {
  const rail = $("#showcaseRail");
  if (!rail) return;
  const spots = showcaseSpotIds
    .map((id) => SPOTS.find((sp) => sp.id === id))
    .filter(Boolean);
  rail.innerHTML = spots.map((sp) => {
    const L = spotCopy(sp);
    const media = sp.image
      ? `<img loading="lazy" decoding="async" src="${thumbnailSrc(sp.image)}" alt="${L.name}">`
      : sceneSVG(sp.scene);
    return `<div class="show-card" data-show-spot="${sp.id}" role="button" tabindex="0" aria-label="${t("more")}: ${L.name}">
        <div class="show-media">${media}</div>
        <span class="show-caption"><strong>${sp.icon} ${L.name}</strong>${showCreditHTML(sp)}<span>${L.hook}</span><a class="show-guide-link" href="${spotPageHref(sp)}">${t("readGuide")}</a></span>
      </div>`;
  }).join("");
  const ctaLabel = lang === "ja" ? "もっと見る" : translateUtility("More");
  const ctaSub = lang === "ja" ? "この区間の景色を一覧で見る" : translateUtility("Browse every view in this stretch");
  const remaining = Math.max(0, SPOTS.length - showcaseSpotIds.length);
  rail.insertAdjacentHTML("beforeend", `
    <a class="show-card show-card-cta" href="zukan.html" aria-label="${ctaLabel}: ${t("galTitle")}">
      <div class="show-media show-media-cta" aria-hidden="true">
        <div class="show-cta-badge">
          <span class="show-cta-arrow">→</span>
        </div>
        <span class="show-cta-count">+${remaining} spots</span>
      </div>
      <span class="show-caption">
        <strong>${ctaLabel}</strong>
        <span>${ctaSub}</span>
      </span>
    </a>`);
  rail.querySelectorAll("[data-show-spot]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      if (event.target.closest("[data-stamp]")) return;
      openSpotModal(card.dataset.showSpot, "showcase");
    });
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openSpotModal(card.dataset.showSpot, "showcase");
    });
  });
}

/* ---------- hero sky ---------- */
function renderHero() {
  $("#heroSky").innerHTML = `
  <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#101c2c"/><stop offset="0.55" stop-color="#27405e"/>
        <stop offset="0.8" stop-color="#b96a4e"/><stop offset="1" stop-color="#e8a06a"/>
      </linearGradient>
      <linearGradient id="fujig" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8aa6c8"/><stop offset="1" stop-color="#3d5878"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="560" fill="url(#sky)"/>
    <circle cx="880" cy="330" r="46" fill="#f7d9a0" opacity="0.9"/>
    <g class="cloud" style="animation-duration:80s" opacity="0.5">
      <ellipse cx="300" cy="120" rx="120" ry="22" fill="#fff" opacity="0.18"/>
      <ellipse cx="900" cy="180" rx="160" ry="26" fill="#fff" opacity="0.14"/>
      <ellipse cx="1500" cy="110" rx="120" ry="22" fill="#fff" opacity="0.18"/>
      <ellipse cx="2100" cy="180" rx="160" ry="26" fill="#fff" opacity="0.14"/>
    </g>
    <path d="M380 470 L600 240 L660 300 L700 260 L920 470 Z" fill="url(#fujig)"/>
    <path d="M563 280 L600 240 L660 300 L686 274 L668 318 Q640 300 612 320 Q590 300 575 312 Z" fill="#f3f6fa"/>
    <path d="M0 470 Q200 430 420 462 Q700 500 1200 455 L1200 560 L0 560 Z" fill="#16263a"/>
    <rect x="0" y="492" width="1200" height="6" fill="#0c1622"/>
    <g class="train-move">
      <g>
        <path d="M0 460 q10 -28 56 -28 h300 a12 12 0 0 1 12 12 v22 a8 8 0 0 1 -8 8 h-352 q-10 0 -8 -14 z" fill="#eef3f7"/>
        <path d="M0 460 q10 -28 56 -28 h300 a12 12 0 0 1 12 12 v6 h-372 z" fill="#eef3f7"/>
        <rect x="30" y="441" width="330" height="7" rx="3" fill="#1b6bb0"/>
        <g fill="#27405e"><rect x="80" y="452" width="26" height="11" rx="3"/><rect x="120" y="452" width="26" height="11" rx="3"/><rect x="160" y="452" width="26" height="11" rx="3"/><rect x="200" y="452" width="26" height="11" rx="3"/><rect x="240" y="452" width="26" height="11" rx="3"/><rect x="280" y="452" width="26" height="11" rx="3"/></g>
      </g>
    </g>
  </svg>`;
}

/* ---------- scene illustrations (license-free inline SVG) ---------- */
function sceneSVG(type) {
  const W = `viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img"`;
  const sky = (a, b) => `<defs><linearGradient id="g${type}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="300" fill="url(#g${type})"/>`;
  // 手前の防音壁 + 流れる景色のスピード線で「車窓から見ている」感を出す
  const frame = `
    <g stroke="#ffffff" stroke-linecap="round" opacity="0.5">
      <line x1="8" y1="84" x2="86" y2="82" stroke-width="3" opacity="0.5"/>
      <line x1="-4" y1="150" x2="60" y2="149" stroke-width="2.4" opacity="0.35"/>
      <line x1="540" y1="110" x2="608" y2="108" stroke-width="3" opacity="0.45"/>
      <line x1="500" y1="200" x2="604" y2="198" stroke-width="2" opacity="0.3"/>
    </g>
    <rect x="0" y="250" width="600" height="14" fill="#223346" opacity="0.65"/>
    <rect x="0" y="262" width="600" height="38" fill="#16263a"/>`;
  switch (type) {
    case "fuji": return `<svg ${W}>${sky("#bcd4ec", "#f4e3cd")}<path d="M110 262 L300 70 L335 110 L370 75 L490 262 Z" fill="#5a7ca3"/><path d="M268 103 L300 70 L335 110 L355 89 L342 132 Q318 116 296 134 Q278 118 262 128 Z" fill="#fff"/><circle cx="480" cy="70" r="26" fill="#f0b04e"/>${frame}</svg>`;
    case "leftfuji": return `<svg ${W}>${sky("#cfdeee", "#f2e2cf")}<path d="M60 262 L210 110 L245 145 L272 118 L390 262 Z" fill="#7d96b5"/><path d="M186 134 L210 110 L245 145 L259 131 L249 162 Q229 148 211 162 Q198 150 186 158 Z" fill="#fff"/><g stroke="#e8704a" stroke-width="5" fill="none"><path d="M430 120 a60 60 0 0 1 0 120" /><path d="M450 140 a40 40 0 0 1 0 80" /></g><text x="436" y="190" font-size="30">↺</text>${frame}</svg>`;
    case "hills": return `<svg ${W}>${sky("#cfe3ef", "#efe6d4")}<path d="M0 262 Q150 150 360 200 Q500 230 600 200 L600 262 Z" fill="#94ab84"/><g fill="#f4efe4" stroke="#c9694a" stroke-width="3">${[0,1,2,3,4,5,6,7].map(i=>`<g transform="translate(${100+i*55} ${188-i*7})"><rect x="0" y="10" width="34" height="22"/><path d="M-4 12 L17 -6 L38 12 Z" fill="#c9694a"/></g>`).join("")}</g>${frame}</svg>`;
    case "bay": return `<svg ${W}>${sky("#bfd9ea", "#f6e8d2")}<rect y="170" width="600" height="92" fill="#5f8fae"/><path d="M0 170 Q120 160 220 170 T600 170 L600 178 Q420 188 220 178 Q100 174 0 178 Z" fill="#fff" opacity="0.5"/><g transform="translate(80 92)"><rect x="18" y="36" width="44" height="42" fill="#f4efe4" stroke="#5a6c7e" stroke-width="3"/><path d="M8 40 L40 12 L72 40 Z" fill="#5a6c7e"/><rect x="30" y="20" width="20" height="16" fill="#f4efe4" stroke="#5a6c7e" stroke-width="3"/></g>${frame}</svg>`;
    case "castle": return `<svg ${W}>${sky("#cddcec", "#f4e9d6")}<g transform="translate(210 60)" stroke="#3e4c5c" stroke-width="4" fill="#f7f3e8"><rect x="40" y="120" width="100" height="60"/><path d="M28 122 L90 96 L152 122 Z" fill="#3e4c5c"/><rect x="55" y="64" width="70" height="40"/><path d="M44 66 L90 42 L136 66 Z" fill="#3e4c5c"/><rect x="68" y="16" width="44" height="32"/><path d="M58 18 L90 -4 L122 18 Z" fill="#3e4c5c"/><path d="M86 -10 q4 -8 8 0" stroke="#d9a440" fill="none"/></g><path d="M0 262 Q300 236 600 262 Z" fill="#8fa783"/>${frame}</svg>`;
    case "lake": return `<svg ${W}>${sky("#c3dcec", "#f7e9d0")}<rect y="160" width="600" height="102" fill="#6f9cba"/><ellipse cx="300" cy="160" rx="320" ry="14" fill="#9cc0d6"/><g stroke="#7c6a4f" stroke-width="4">${[0,1,2].map(i=>`<g transform="translate(${150+i*130} 190)"><line x1="0" y1="0" x2="60" y2="0"/><line x1="10" y1="0" x2="10" y2="-12"/><line x1="50" y1="0" x2="50" y2="-12"/></g>`).join("")}</g><circle cx="500" cy="66" r="24" fill="#f0b04e"/>${frame}</svg>`;
    case "mountain": return `<svg ${W}>${sky("#c8d8e8", "#f1e7d6")}<path d="M40 262 L240 80 L330 180 L420 120 L580 262 Z" fill="#62788f"/><path d="M205 112 L240 80 L286 132 L266 138 L252 124 L236 136 Z" fill="#fff"/><path d="M0 262 Q300 244 600 262 Z" fill="#a8b193"/>${frame}</svg>`;
    case "pagoda": return `<svg ${W}>${sky("#d8d2e2", "#f6e3cd")}<g transform="translate(225 26)" stroke="#3e4c5c" stroke-width="4" fill="#f7f3e8">${[0,1,2,3,4].map(i=>`<g transform="translate(0 ${i*42})"><rect x="${28+i*4}" y="22" width="${94-i*8}" height="22"/><path d="M${10+i*5} 24 L75 ${2-i*0} L${140-i*5} 24 Z" fill="#5c4a3a"/></g>`).join("")}<line x1="75" y1="-18" x2="75" y2="2" stroke="#d9a440" stroke-width="5"/></g><path d="M0 262 Q300 248 600 262 Z" fill="#9aa78b"/>${frame}</svg>`;
    case "solar": return `<svg ${W}>${sky("#c4dced", "#f4ecd6")}<path d="M0 262 Q300 236 600 262 Z" fill="#91a56c"/><g transform="translate(92 96)"><path d="M0 86 Q205 0 416 86" stroke="#2e4050" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M8 88 Q205 18 408 88" stroke="#6f8294" stroke-width="3" fill="none" opacity="0.8"/><g stroke="#9fb3c0" stroke-width="2" opacity="0.55">${[0,1,2,3,4,5,6,7].map(i=>`<line x1="${30+i*50}" y1="${80-Math.sin(i/7*Math.PI)*40}" x2="${54+i*50}" y2="${88-Math.sin(i/7*Math.PI)*44}"/>`).join("")}</g></g><circle cx="500" cy="58" r="22" fill="#f0b04e"/>${frame}</svg>`;
    default: return `<svg ${W}>${sky("#cdd9e6", "#f2e8d6")}${frame}</svg>`;
  }
}

/* ---------- train picker ---------- */
const TRAIN_NAMES = { Nozomi: { ja: "のぞみ", en: "Nozomi" }, Hikari: { ja: "ひかり", en: "Hikari" }, Kodama: { ja: "こだま", en: "Kodama" } };

/* 列車選択の部品は train-picker.js（Sparkling Dreams・夜景と共通）。
   このページの状態（direction / boardId / journey）への反映と計測だけをここで持つ。 */
let trainPicker = null;
function mountTrainPicker() {
  const el = $("[data-train-picker]");
  if (!el || !window.MADO_TRAIN_PICKER) return;
  trainPicker = window.MADO_TRAIN_PICKER.mount(el, {
    lang,
    route: ROUTE,
    timetable: window.SHINKANSEN_TIMETABLE,
    rideDate: selectedRideDate,
    direction,
    boardId,
    messages: Object.fromEntries(Object.entries(MSG).map(([code, messages]) => [code, { trainNone: messages.trainNone }])),
    onChange(state) {
      const directionChanged = state.direction !== direction;
      direction = state.direction;
      boardId = state.boardId;
      trainNotRunning = false;
      renderTrainLinkNotice();
      invalidateJourneyForInputChange();
      syncJourneyUrl();
      if (directionChanged && $("#timelineSection")?.classList.contains("timeline-preview")) renderInitialTimelinePreview();
    },
    onSearch() {
      track("train_search", { direction, board_station: boardId });
    },
    onPage(state, startMin) {
      track("train_results_page", { direction, board_station: boardId, page_start: minToClock(startMin) });
    },
    onSelect({ tr, dep }) {
      track("train_selected", { direction, board_station: boardId, train_type: tr.type, train_number: tr.number });
      invalidTrainLink = false;
      trainNotRunning = false;
      renderTrainLinkNotice();
      saveLastJourney(tr);
      buildTimeline(tr, dep);
      syncJourneyUrl();
    },
  });
}

/* ---------- timeline ---------- */
function buildTimeline(train = null, depMin = null, options = {}) {
  if (depMin == null) depMin = $("#departTime").value ? toMin($("#departTime").value) : nowMin();
  journey = computeJourney(train, depMin);
  journey.preview = !!options.preview;
  syncCollectionToggleUI();
  if (!options.preview) {
    track("timeline_built", {
      mode: train ? "train" : "estimate",
      direction,
      board_station: boardId,
      spot_count: journey.spots.length,
    });
  }
  const timelineSection = $("#timelineSection");
  timelineSection.hidden = false;
  timelineSection.classList.toggle("timeline-preview", !!options.preview);
  timelineSection.classList.toggle("timeline-estimate", journey.mode === "estimate");
  timelineSection.classList.toggle("timeline-train", journey.mode === "train");
  renderTimeline();
  if (options.preview) {
    stopLive();
  } else {
    startLive();
    scrollToJourneyResult(options);
  }
}

function scrollToJourneyResult(options = {}) {
  const answer = $("#fujiTrainAnswer");
  const focusAnswer = hasFujiIntent() && answer && !answer.hidden;
  if (options.initial && focusAnswer) {
    const initialJourney = journey;
    // The browser can apply #journey after DOMContentLoaded and cancel a smooth scroll.
    // Wait for the initial load/fragment layout, then make one definite navigation.
    // Timeline thumbnails are below the answer, so their lazy loads need no retries.
    const afterLoad = () => requestAnimationFrame(() => {
      if (journey !== initialJourney || !hasFujiIntent() || answer.hidden || activeSpotModal || activeQuickModal) return;
      answer.scrollIntoView({ behavior: "instant", block: "start" });
    });
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return;
  }
  (focusAnswer ? answer : $("#timelineSection")).scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderInitialTimelinePreview() {
  const currentBoardId = boardId;
  boardId = direction === "west" ? "Tokyo" : "Shin-Osaka";
  buildTimeline(null, PREVIEW_DEP_MIN, { preview: true });
  boardId = currentBoardId;
  syncCollectionToggleUI();
}


// Coordinates on the railway are independent of the reference for the highlight.
// A window covers the E-side view; the lake's A-side card retains its point time.
function timelineViewingRange(spot, trip) {
  const bounds = spot?.viewingWindow;
  const trackLayer = window.MADO_TRACK;
  if (!bounds || !trackLayer) return null;
  const west = trip.direction === "west";
  const sign = west ? 1 : -1;
  const [first, last] = west ? bounds.west : bounds.east || [...bounds.west].reverse();
  const toRef = point => trackLayer.kmToMin(trackLayer.projectToTrack(point.lat, point.lng).km);
  const firstRef = toRef(first);
  const lastRef = toRef(last);
  const boardRef = REF[trip.boardId];
  const terminal = trip.stops.at(-1);
  if (!terminal || !Number.isFinite(boardRef) || sign * (lastRef - boardRef) <= 0 || sign * (firstRef - terminal.ref) >= 0) return null;

  const startsAtBoarding = sign * (firstRef - boardRef) <= 0;
  const endsAtTerminal = sign * (lastRef - terminal.ref) >= 0;
  const timeAt = ref => trip.mode === "train" ? interpolateSpot(ref, trip.stops) : trip.depMin + Math.abs(ref - boardRef);
  const start = startsAtBoarding ? trip.depMin : timeAt(firstRef);
  const end = endsAtTerminal ? terminal.arr ?? terminal.clock : timeAt(lastRef);
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) return null;
  const windowLabel = value => value.translations?.[lang] ?? localizedValue(value);
  return {
    start,
    end,
    startsAtBoarding,
    seq: sign * (startsAtBoarding ? boardRef : firstRef),
    from: startsAtBoarding ? stationLabel(trip.boardId) : windowLabel(first.label),
    to: endsAtTerminal ? stationLabel(terminal.id) : windowLabel(last.label),
    nameChunks: lang === "ja" ? bounds.name?.ja : undefined,
    name: bounds.name ? (lang === "ja" ? bounds.name.ja.join("") : windowLabel(bounds.name)) : undefined,
  };
}

function timelineRangeText(first, last) {
  return first === last ? first : first + (lang === "ja" ? "〜" : "–") + last;
}

function timelineRangeTimeHTML(range) {
  if (journey.preview) {
    const elapsed = minutes => Math.max(0, Math.round(minutes - journey.depMin));
    return escapeHTML(t("elapsedMinutes", timelineRangeText(elapsed(range.start), elapsed(range.end))));
  }
  const first = minToClock(range.start);
  const last = minToClock(range.end);
  const time = value => '<time datetime="' + value + '">' + value + '</time>';
  const clocks = timelineRangeText(time(first), time(last));
  const suffix = lang === "ja" ? "ごろ" : t("timelineTimeSuffix");
  return escapeHTML(t("timelineTimePrefix")) + clocks + '<span class="tl-time-suffix">' + escapeHTML(suffix) + '</span>';
}

function renderTimeline() {
  if (!journey) return;
  const ranges = new Map();
  const onlySeatA = activeTimelineFilters.has("seat-a") && !activeTimelineFilters.has("seat-e");
  if (!onlySeatA) {
    for (const spot of SPOTS) {
      const range = timelineViewingRange(spot, journey);
      if (range) ranges.set(spot.id, range);
    }
  }
  renderFujiTrainAnswer();
  const base = t(direction === "west" ? "tlTitleWest" : "tlTitleEast");
  const tag = journey.mode === "train"
    ? timelineTrainTagHTML(journey.train)
    : `<span class="tl-title-estimate"><span>${escapeHTML(t("estimateTag"))}</span><small>${escapeHTML(t("estimateNote"))}</small></span>`;
  $("#tlTitle").innerHTML = `
    <span class="tl-title-line">
      <span class="tl-title-base">${escapeHTML(base)}</span>
      <span class="tl-title-divider" aria-hidden="true">—</span>
    </span>
    ${tag}`;
  const items = [];
  const dirSign = journey.direction === "west" ? 1 : -1;
  journey.stops.forEach((s) => items.push({ kind: "station", clock: s.clock, seq: s.ref * dirSign, st: s }));
  const candidates = currentTimelineSpotCandidates();
  // If boarding is within the window, the highlight may have passed already.
  for (const [id, range] of ranges) {
    if (!range.startsAtBoarding || candidates.some(item => item.sp.id === id)) continue;
    const sp = findSpotById(id);
    if (matchesTimelineFilters(sp)) candidates.push({ sp, clock: range.start, seq: range.seq });
  }
  const visibleCandidates = recommendedTimelineCandidates(candidates);
  renderTimelineRecommendationSummary(candidates, visibleCandidates);
  for (const candidate of visibleCandidates) {
    const range = ranges.get(candidate.sp.id);
    items.push({
      kind: "spot",
      sp: candidate.sp,
      clock: range?.start ?? candidate.clock,
      seq: range?.seq ?? candidate.seq,
      highlightClock: candidate.clock,
      range,
    });
  }
  // 同時刻は進行方向の位置順（到着前のスポット→駅→発車後のスポット）。位置も同じなら駅を先に置く
  items.sort((a, b) => a.clock - b.clock || a.seq - b.seq || (a.kind === "station" ? -1 : 1));
  const hasSpotItems = items.some((it) => it.kind === "spot");
  if (!hasSpotItems && activeTimelineFilters.has("favorites")) {
    $("#timeline").innerHTML = `<li class="tl-empty">${escapeHTML(t("tlFavoritesEmpty"))}</li>`;
    return;
  }
  const html = [];
  items.forEach((it, i) => {
    if (it.kind === "station") {
      html.push(`<li class="tl-station"><span class="tl-time">${journey.preview ? escapeHTML(t("elapsedMinutes", Math.max(0, Math.round(it.clock - journey.depMin)))) : minToClock(it.clock)}</span>${translatedStation(it.st)}</li>`);
    } else {
      html.push(spotItemHTML(it.sp, it.highlightClock, it.range));
    }
  });
  $("#timeline").innerHTML = html.join("");
  bindSpotEvents($("#timeline"));
}

function renderFujiTrainAnswer() {
  if (!isTrainSearchPage()) return;
  const answer = $("#fujiTrainAnswer");
  if (!answer) return;
  if (!journey || journey.mode !== "train") {
    answer.hidden = true;
    answer.replaceChildren();
    document.title = BASE_PAGE_TITLE;
    return;
  }
  const train = journey.train;
  const type = localizedValue(TRAIN_NAMES[train.type] || { ja: train.type, en: train.type });
  const trainName = lang === "ja" ? `${type}${train.number}号` : `${type} ${train.number}`;
  if (!hasFujiIntent()) {
    answer.hidden = true;
    answer.replaceChildren();
    document.title = `${trainName} | ${BASE_PAGE_TITLE}`;
    return;
  }
  const range = timelineViewingRange(findSpotById("fuji"), journey);
  const fuji = journey.spots.find((item) => item.sp.id === "fuji" && Number.isFinite(item.clock));
  const time = fuji ? minToClock(fuji.clock) : null;
  const windowTime = range ? timelineRangeText(minToClock(range.start), minToClock(range.end)) : time;
  const boarding = `${stationLabel(journey.boardId)} ${minToClock(journey.depMin)} ${t("dep")}`;
  answer.setAttribute("aria-labelledby", "fujiTrainAnswerTitle");
  answer.innerHTML = `
    <p class="fuji-train-answer-kicker">${translateUtility("YOUR TRAIN")}</p>
    <h2 class="fuji-train-answer-title" id="fujiTrainAnswerTitle">${escapeHTML(t("fujiAnswerTitle"))}</h2>
    <p class="fuji-train-answer-train">${escapeHTML(trainName)} · ${escapeHTML(boarding)}</p>
    ${windowTime ? `
      <p class="fuji-train-answer-time">${range ? `<strong class="fuji-answer-window-time">${timelineRangeTimeHTML(range)}</strong>` : `<time datetime="${time}">${escapeHTML(t("fujiAnswerTime", time).split(" · ")[0])}</time>`}<span>${escapeHTML(t("fujiAnswerTime", windowTime).split(" · ")[1])}</span></p>
      <p class="fuji-train-answer-seat"><strong>${escapeHTML(t("fujiAnswerSeat"))}</strong><span>${escapeHTML(t(journey.direction === "west" ? "fujiAnswerWest" : "fujiAnswerEast"))}</span></p>
      <p class="fuji-train-answer-note">${escapeHTML(t("fujiAnswerNote"))}</p>
    ` : `<p class="fuji-train-answer-note">${escapeHTML(t("fujiAnswerOutside"))}</p>`}`;
  answer.hidden = false;
  const titleAnswer = windowTime ? (lang === "ja" ? `富士山 ${windowTime}頃` : `${translateUtility("Mt. Fuji")} ~${windowTime}`) : t("fujiAnswerTitle");
  document.title = `${trainName} — ${titleAnswer} | ${BASE_PAGE_TITLE}`;
}

function timelineTrainTagHTML(train) {
  const type = localizedValue(TRAIN_NAMES[train?.type] || { ja: train?.type || "", en: train?.type || "" });
  const number = escapeHTML(train?.number || "");
  return `
    <span class="tl-title-train">
      <span class="tl-title-train-main">
        <span class="tl-title-train-kind">${escapeHTML(type)}</span>
        <span class="tl-title-train-number">${number}</span>
      </span>
      <small class="tl-title-train-mode">${escapeHTML(t("trainTag"))}</small>
    </span>`;
}

function spotItemHTML(sp, clock, range) {
  const L = spotCopy(sp);
  const lowLight = journey?.mode !== "estimate" && isClearlyDark(clock);
  const timeMode = activeTimelineTimeOfDayFilter() || (lowLight ? "night" : "day");
  const featuredMedia = preferredSpotMedia(sp, timeMode);
  const hasNightMedia = spotHasTimeOfDay(sp, "night");
  const lowLightLimited = lowLight && !hasNightMedia;
  const name = range?.name || L.name;
  const nameHTML = range?.nameChunks
    ? range.nameChunks.map(part => `<span class="copy-chunk">${escapeHTML(part)}</span>`).join("")
    : escapeHTML(name);
  const time = range
    ? `<span class="tl-time-big tl-window-time">${timelineRangeTimeHTML(range)}</span>`
    : clock == null
    ? `<span class="tl-time-big">✦</span>`
    : journey?.preview
    ? `<span class="tl-time-big">${escapeHTML(t("elapsedMinutes", Math.max(0, Math.round(clock - journey.depMin))))}</span>`
    : `<span class="tl-time-big">${t("timelineTimePrefix")}${minToClock(clock)}<span class="tl-time-suffix">${t("timelineTimeSuffix")}</span></span>`;
  const thumb = featuredMedia
    ? `<div class="tl-thumb${lowLightLimited ? " tl-thumb-muted" : ""}" aria-hidden="true"><img loading="lazy" decoding="async" src="${thumbnailSrc(featuredMedia.src)}" alt=""></div>`
    : "";
  // 定番は行ごと強調する。40件を等価に並べると初見の利用者が選べない。
  // ラベルは既存の fClassic（定番 / Classic）を使い、UI文字列を増やさない。
  const isClassic = hasTimelineRecommendations() ? isTimelineRecommended(sp, clock) : sp.category === "classic";
  const classicBadge = isClassic
    ? `<span class="tl-classic-badge">${escapeHTML(t("fClassic"))}</span>`
    : "";
  const recommendationBadge = hasTimelineRecommendations() && isTimelineRecommended(sp, clock)
    ? `<span class="tl-recommended-badge">${escapeHTML(t("fClassic"))}</span>` : "";
  return `
      <li class="tl-item${isClassic ? " tl-item-classic" : ""}${range ? " tl-viewing-window" : ""}${lowLightLimited ? " low-light-limited" : ""}" data-spot="${sp.id}" data-gallery-photo-index="${featuredMedia?.index ?? 0}">
        <div class="tl-card tl-card-button" role="button" tabindex="0" data-more aria-label="${escapeHTML(t("more"))}: ${escapeHTML(name)}">
          <div class="tl-card-main">
            <div class="tl-copy">
              <div class="tl-top">
                <div class="tl-top-left">${time}<span class="tl-icon">${sp.icon}</span><span class="tl-name">${nameHTML}</span>${hasTimelineRecommendations() ? recommendationBadge : classicBadge}</div>
              </div>
              ${range ? `<p class="tl-window-route"><span class="copy-chunk">${escapeHTML(range.from)}</span><span class="copy-chunk">→ ${escapeHTML(range.to)}</span></p>` : ""}
              <div class="spot-card-footer">
                <div class="tl-meta">${seatShortBadge(range && sp.sideLabel ? { ...sp, sideLabel: null } : sp)}${sp.is727Collection ? catBadge(sp) : ""}${sp.is727Collection ? confBadge(sp) : ""}</div>
                <div class="spot-card-toggles">
                  ${favoriteButtonHTML(sp.id, Boolean(favorites[sp.id]))}
                  ${stampIconButtonHTML(sp.id, Boolean(stamps[sp.id]))}
                </div>
              </div>
            </div>
            ${thumb}
          </div>
        </div>
      </li>`;
}

function spotCardStampButtonHTML(spotId, got) {
  const fullLabel = got ? t("spotBtnDone") : t("spotBtn");
  const compactLabel = got ? t("spotBtnDoneCompact") : t("spotBtnCompact");
  const spotName = spotCopy(findSpotById(spotId)).name || fullLabel;
  const ariaLabel = got ? t("spotBtnAriaRemove", spotName) : t("spotBtnAriaAdd", spotName);
  const icon = got
    ? '<svg class="spot-btn-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.2 8.2 3 3 6.6-6.6"/></svg>'
    : '<svg class="spot-btn-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.7 8s2.3-4 6.3-4 6.3 4 6.3 4-2.3 4-6.3 4S1.7 8 1.7 8Z"/><circle cx="8" cy="8" r="1.8"/></svg>';
  return `<button type="button" class="spot-btn spot-card-stamp${got ? " stamped" : ""}" data-stamp="${spotId}" aria-label="${escapeAttr(ariaLabel)}" aria-pressed="${got}">${icon}<span class="spot-btn-label-full">${escapeHTML(fullLabel)}</span><span class="spot-btn-label-compact" aria-hidden="true">${escapeHTML(compactLabel)}</span></button>`;
}

function updateStampButton(btn, got) {
  btn.classList.toggle("stamped", got);
  if (btn.classList.contains("spot-icon-btn")) {
    const size = btn.classList.contains("spot-stamp-btn-lg") ? "lg" : "sm";
    const replacement = document.createElement("template");
    replacement.innerHTML = stampIconButtonHTML(btn.dataset.stamp, got, size).trim();
    const rendered = replacement.content.firstElementChild;
    btn.className = rendered.className;
    btn.innerHTML = rendered.innerHTML;
    btn.setAttribute("aria-label", rendered.getAttribute("aria-label"));
    btn.setAttribute("aria-pressed", String(got));
    btn.setAttribute("title", rendered.getAttribute("title"));
    return;
  }
  if (btn.classList.contains("spot-card-stamp")) {
    const replacement = document.createElement("template");
    replacement.innerHTML = spotCardStampButtonHTML(btn.dataset.stamp, got).trim();
    const rendered = replacement.content.firstElementChild;
    btn.innerHTML = rendered.innerHTML;
    btn.setAttribute("aria-label", rendered.getAttribute("aria-label"));
    btn.setAttribute("aria-pressed", String(got));
    return;
  }
  btn.textContent = got ? t("spotBtnDone") : t("spotBtn");
}

function findSpotById(id) {
  return SPOTS.find((sp) => sp.id === id)
    || boardCollectionSpots().find((sp) => sp.id === id || sp.collectionPointId === id)
    || wheelCollectionSpots().find((sp) => sp.id === id || sp.collectionPointId === id);
}
function spotHash(spotId, photoIndex = 0) {
  const index = Number(photoIndex);
  const photoSuffix = Number.isInteger(index) && index > 0 ? `/photo-${index + 1}` : "";
  return `#spot-${spotId}${photoSuffix}`;
}
function spotHashState(hash = location.hash) {
  const match = String(hash || "").match(/^#spot-([^/]+)(?:\/photo-(\d+))?$/);
  if (!match) return { spotId: "", photoIndex: 0 };
  const photoNumber = Number(match[2] || 1);
  const photoIndex = Number.isInteger(photoNumber) && photoNumber > 0 ? photoNumber - 1 : 0;
  return { spotId: match[1], photoIndex };
}
function spotIdFromHash(hash = location.hash) {
  return spotHashState(hash).spotId;
}
function setSpotHash(spotId, { photoIndex = 0, replace = false } = {}) {
  if (!spotId) return;
  const nextHash = spotHash(spotId, photoIndex);
  const url = new URL(location.href);
  url.hash = nextHash;
  if (location.hash === nextHash && history.state?.[MODAL_HISTORY_KEY] === "spot") return;
  history[replace ? "replaceState" : "pushState"](modalHistoryState("spot", { spotId, photoIndex }), "", url);
}
function clearSpotHash({ replace = true } = {}) {
  if (!spotIdFromHash()) return;
  const url = new URL(location.href);
  url.hash = "";
  history[replace ? "replaceState" : "pushState"](withoutModalHistoryState(), "", url);
}
function openSpotModal(spotId, source = "unknown", options = {}) {
  const spot = findSpotById(spotId);
  if (!spot) return;
  const updateUrl = options.updateUrl !== false;
  const photoIndex = Math.max(0, Number(options.photoIndex) || 0);
  if (updateUrl) setSpotHash(spotId, { photoIndex, replace: !!options.replaceUrl });
  closeQuickModal("replace");
  closeSpotModal("replace", { updateUrl: false });
  const modal = document.createElement("div");
  modal.className = "spot-modal";
  modal.innerHTML = spotDetailModalHTML(spot);
  document.body.appendChild(modal);
  document.body.classList.add("modal-open");
  activeSpotModal = { element: modal, spotId, source };
  track("spot_detail_open", spotAnalyticsParams(spot, source));
  track(spotEventName("spot_open", spotId), spotAnalyticsParams(spot, source));
  modal.querySelector(".spot-modal-panel")?.focus();
  bindSpotEvents(modal);
  if (window.MADO_MINI_MAP?.bindMiniMapDetails) window.MADO_MINI_MAP.bindMiniMapDetails(modal, { lang });
  modal.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", () => closeSpotModal("button"));
  });
  bindSpotModalGallery(modal, spot, { initialPhotoIndex: photoIndex, updateUrl });
}
function bindSpotModalGallery(modal, spot, options = {}) {
  const items = spotMediaItems(spot);
  if (!items.length) return;
  const image = modal.querySelector(".spot-modal-active-photo");
  const credit = modal.querySelector(".spot-modal-active-credit");
  const selectPhoto = (index, { trackSelection = true, updateUrl = true, replaceUrl = false } = {}) => {
    const item = items[index];
    if (!item || !image || !credit) return false;
    image.src = thumbnailSrc(item.src);
    image.alt = item.alt;
    credit.innerHTML = item.creditHTML;
    modal.querySelectorAll("[data-photo-index]").forEach((thumb) => {
      thumb.classList.toggle("active", Number(thumb.dataset.photoIndex) === index);
    });
    if (updateUrl) setSpotHash(spot.id, { photoIndex: index, replace: replaceUrl });
    if (trackSelection) track("spot_photo_selected", spotAnalyticsParams(spot, "spot_modal", { photo_index: index }));
    return true;
  };
  const initialPhotoIndex = Math.max(0, Number(options.initialPhotoIndex) || 0);
  if (initialPhotoIndex > 0) selectPhoto(initialPhotoIndex, { trackSelection: false, updateUrl: false });
  if (items.length <= 1) return;
  modal.querySelectorAll("[data-photo-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.photoIndex);
      selectPhoto(index, { replaceUrl: true });
    });
  });
}
function closeSpotModal(reason = "close", options = {}) {
  if (!activeSpotModal) return;
  const { element, spotId, source } = activeSpotModal;
  const spot = findSpotById(spotId);
  element.remove();
  document.body.classList.remove("modal-open");
  activeSpotModal = null;
  if (options.updateUrl !== false && history.state?.[MODAL_HISTORY_KEY] === "spot") {
    history.back();
  } else if (options.updateUrl !== false && spotIdFromHash() === spotId) {
    clearSpotHash({ replace: true });
  }
  if (reason !== "replace") track("spot_detail_close", spotAnalyticsParams(spot, source, { reason }));
}

function openQuickModal(source = "hero") {
  closeQuickModal("replace");
  const modal = document.createElement("div");
  modal.className = "quick-modal";
  const promoSrc = `promo.html?v=20260724-narrow-layout&lang=${encodeURIComponent(lang === "ja" ? "ja" : "en")}`;
  modal.innerHTML = `
    <div class="quick-modal-backdrop" data-quick-close></div>
    <section class="quick-modal-panel" role="dialog" aria-modal="true" aria-labelledby="quick-modal-title" tabindex="-1">
      <div class="quick-modal-head">
        <h2 id="quick-modal-title">${t("quickModalTitle")}</h2>
        <button type="button" class="quick-modal-close" data-quick-close aria-label="${t("quickModalClose")}">×</button>
      </div>
      <div class="quick-modal-frame">
        <iframe src="${promoSrc}" title="${t("quickModalTitle")}" loading="eager" allow="autoplay"></iframe>
      </div>
    </section>`;
  document.body.appendChild(modal);
  document.body.classList.add("modal-open");
  const timers = [
    setTimeout(() => track("quick_intro_10s", { source, language: lang, duration_sec: 10 }), 10000),
    setTimeout(() => track("quick_intro_complete", { source, language: lang, duration_sec: 30 }), 30000),
  ];
  activeQuickModal = { element: modal, source, timers };
  track("quick_intro_open", { source, language: lang });
  modal.querySelector(".quick-modal-panel")?.focus();
  modal.querySelectorAll("[data-quick-close]").forEach((el) => {
    el.addEventListener("click", () => closeQuickModal("button"));
  });
}
function closeQuickModal(reason = "close") {
  if (!activeQuickModal) return;
  const { element, source, timers = [] } = activeQuickModal;
  timers.forEach((timer) => clearTimeout(timer));
  element.remove();
  document.body.classList.remove("modal-open");
  activeQuickModal = null;
  if (reason !== "replace") track("quick_intro_close", { source, reason });
}

function bindSpotEvents(root) {
  annotateStarterFallbackLinks(root);
  root.querySelectorAll("[data-stamp]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleStamp(btn.dataset.stamp);
    });
  });
  root.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(btn.dataset.fav);
    });
  });
  root.querySelectorAll("[data-gallery-detail]").forEach((link) => {
    const trackDetailOpen = () => {
      const spot = findSpotById(link.closest(".gal-card")?.dataset.spot);
      if (spot) track("spot_detail_open", spotAnalyticsParams(spot, "gallery"));
    };
    link.addEventListener("click", trackDetailOpen);
    link.addEventListener("auxclick", (event) => {
      if (event.button === 1) trackDetailOpen();
    });
  });
  root.querySelectorAll("[data-more]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      if (event.target.closest("[data-stamp], [data-fav]")) return;
      const item = btn.closest(".tl-item");
      const photoIndex = item?.dataset.galleryPhotoIndex;
      openSpotModal(item?.dataset.spot, "timeline", { photoIndex });
    });
    btn.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target.closest("[data-stamp], [data-fav]")) return;
      event.preventDefault();
      const item = btn.closest(".tl-item");
      const photoIndex = item?.dataset.galleryPhotoIndex;
      openSpotModal(item?.dataset.spot, "timeline", { photoIndex });
    });
  });
  root.querySelectorAll("[data-map]").forEach((link) => {
    link.addEventListener("click", () => track("map_opened", spotAnalyticsParams(findSpotById(link.dataset.map), "inline_map")));
  });
  root.querySelectorAll("[data-mini-map-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const wrapper = button.closest(".spot-static-map");
      const frame = wrapper?.querySelector(".spot-google-map-frame");
      const src = button.dataset.mapSrc;
      if (!frame || !src) return;
      if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
      wrapper.querySelectorAll("[data-mini-map-mode]").forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    });
  });
  root.querySelectorAll(".tl-card-button:not([data-more])").forEach((card) => {
    card.addEventListener("click", () => openSpotModal(card.closest(".tl-item")?.dataset.spot, "timeline"));
  });
}

/* ---------- live next-up ---------- */
function startLive() {
  clearInterval(liveTimer);
  updateLive();
  liveTimer = setInterval(updateLive, 20000);
}
function stopLive() {
  clearInterval(liveTimer);
  liveTimer = null;
  const banner = $("#nextup");
  if (banner) banner.hidden = true;
}
function updateLive() {
  const banner = $("#nextup");
  const japan = MTS.jstParts();
  // A deep link can restore its train before the date control has mounted.
  const rideDate = $("#nd-date")?.value ?? new URLSearchParams(location.search).get("rideDate");
  if (!journey || journey.preview || !journey.spots.length || (rideDate !== null && rideDate !== japan.date)) {
    banner.hidden = true;
    return;
  }
  const now = toMin(japan.time);
  const end = journey.stops.length ? journey.stops[journey.stops.length - 1].clock : journey.depMin;
  if (now < journey.depMin - 30 || now > end + 15) { banner.hidden = true; return; }
  const upcoming = journey.spots.find((x) => x.clock >= now - 1);
  if (!upcoming) { banner.hidden = true; return; }
  const remain = upcoming.clock - now;
  banner.hidden = false;
  $("#nextupName").textContent = `${upcoming.sp.icon} ${spotCopy(upcoming.sp).name}`;
  $("#nextupCount").textContent = remain <= 1 ? t("soon") : t("inMinutes", remain);
}

/* ---------- medals ---------- */
const CASTLE_MEDAL_IDS = [
  "odawara-castle",
  "kakegawa",
  "kiyosu",
  "gifu-castle",
  "sawayama-castle",
  "hikone-castle",
  "kannonji-castle",
];
const FUJI_MEDAL_IDS = [
  "ota-fuji",
  "sagami-fuji",
  "fuji",
  "left-fuji",
  "hamanako-fuji",
];
const SIGN_MEDAL_IDS = [
  "putiputi-sign",
  "727-board",
  "genki-sign",
  "nichiban-anjo",
  "gifu-hashima-mahalo",
  "sennenq-sign",
  "lotte-shiga",
];
const MEDAL_SETS = [
  {
    id: "sign",
    image: "images/medals/emblem-sign.webp",
    photos: [
      "images/thumbs/20260704_putiputi_sign_1_michikusa.webp",
      "images/thumbs/20260704_727_board_kuzuhara_1_michikusa.webp",
      "images/thumbs/20260712_genki_sign_michikusa.webp",
    ],
    titleKey: "medalOverall",
    descKey: "medalOverallDesc",
    storyKey: "medalOverallStory",
    spots: () => SIGN_MEDAL_IDS.map(findSpotById).filter(Boolean),
  },
  {
    id: "castle",
    image: "images/medals/emblem-castle.webp",
    photos: [
      "images/thumbs/20260712_kakegawa_castle_michikusa.webp",
      "images/thumbs/20260530_kiyosu_castle.webp",
    ],
    titleKey: "medalCastle",
    descKey: "medalCastleDesc",
    storyKey: "medalCastleStory",
    spots: () => CASTLE_MEDAL_IDS.map(findSpotById).filter(Boolean),
  },
  {
    id: "fuji",
    image: "images/medals/emblem-fuji.webp",
    photos: [
      "images/thumbs/20260530_sagami_fuji_hiratsuka_michikusa.webp",
      "images/thumbs/20240211_fuji_michikusa.webp",
      "images/thumbs/20260513_left_fuji.webp",
    ],
    titleKey: "medalFuji",
    descKey: "medalFujiDesc",
    storyKey: "medalFujiStory",
    spots: () => FUJI_MEDAL_IDS.map(findSpotById).filter(Boolean),
  },
  {
    id: "classic",
    image: "images/medals/emblem-classic.webp",
    photos: [
      "images/thumbs/20260712_tokyo_tower_michikusa.webp",
      "images/thumbs/20260530_hamanako.webp",
      "images/thumbs/20240114_ibukiyama.webp",
    ],
    titleKey: "medalClassic",
    descKey: "medalClassicDesc",
    storyKey: "medalClassicStory",
    spots: () => SPOTS.filter((sp) => sp.category === "classic"),
  },
];
const MEDAL_LEVELS = [
  { key: "gold", labelKey: "medalGold", rank: 3 },
  { key: "silver", labelKey: "medalSilver", rank: 2 },
  { key: "bronze", labelKey: "medalBronze", rank: 1 },
];

function medalThresholds(total) {
  return {
    bronze: total > 0 ? 1 : 0,
    silver: Math.max(1, Math.ceil(total / 2)),
    gold: total,
  };
}
function medalProgress(set) {
  const targets = set.spots();
  const total = targets.length;
  const got = targets.filter((sp) => stamps[sp.id]).length;
  const thresholds = medalThresholds(total);
  const level = MEDAL_LEVELS.find((candidate) => got >= thresholds[candidate.key]) || null;
  const next = [...MEDAL_LEVELS].reverse().find((candidate) => got < thresholds[candidate.key]);
  return { targets, total, got, thresholds, level, next };
}
function medalLevelLabel(level) {
  return level ? t(level.labelKey) : t("medalNoMedal");
}
function medalArtworkHTML(set) {
  return `
    <svg class="medal-artwork" viewBox="0 0 100 112" aria-hidden="true" focusable="false">
      <path class="medal-art-ribbon medal-art-ribbon-left" d="M27 4h20l5 29-16 13-9-42Z"></path>
      <path class="medal-art-ribbon medal-art-ribbon-right" d="M53 4h20l-9 42-16-13 5-29Z"></path>
      <rect class="medal-art-bridge" x="35" y="27" width="30" height="14" rx="3"></rect>
      <circle class="medal-art-shell" cx="50" cy="72" r="34"></circle>
      <circle class="medal-art-face" cx="50" cy="72" r="27"></circle>
      <image class="medal-art-emblem" href="${set.image}" x="25" y="49" width="50" height="46" preserveAspectRatio="xMidYMid meet"></image>
    </svg>`;
}
let selectedMedalId = null;
let selectedStampId = null;

function renderMedalBoard() {
  const board = $("#medalBoard");
  if (!board) return;
  const selectedSet = MEDAL_SETS.find((set) => set.id === selectedMedalId) || null;
  board.innerHTML = `
    <div class="medal-overview">
      ${MEDAL_SETS.map((set) => {
        const progress = medalProgress(set);
        const levelClass = progress.level ? `medal-${progress.level.key}` : "medal-none";
        const label = `${t(set.titleKey)} ${t("medalProgress", progress.got, progress.total)} ${medalLevelLabel(progress.level)}`;
        return `
          <button type="button" class="medal-overview-item ${levelClass}${set.id === selectedSet?.id ? " is-selected" : ""}"
            data-medal-select="${set.id}" aria-label="${escapeAttr(`${t("medalDetailOpen", t(set.titleKey))}${lang === "ja" ? "。" : ". "}${label}`)}"
            aria-haspopup="dialog" aria-expanded="${set.id === selectedSet?.id}" aria-controls="journalModal">
            ${medalArtworkHTML(set)}
            <strong>${escapeHTML(t(set.titleKey))}</strong>
            <span>${escapeHTML(t("medalProgress", progress.got, progress.total))}</span>
          </button>`;
      }).join("")}
    </div>
    <p class="medal-select-hint">${escapeHTML(t("medalSelectHint"))}</p>`;
}

function medalDetailHTML(selectedSet) {
  const selectedProgress = medalProgress(selectedSet);
  const selectedLevelClass = selectedProgress.level ? `medal-${selectedProgress.level.key}` : "medal-none";
  const selectedNextText = selectedProgress.next
    ? t("medalNext", t(selectedProgress.next.labelKey), Math.max(0, selectedProgress.thresholds[selectedProgress.next.key] - selectedProgress.got))
    : t("medalComplete");
  return `<section class="medal-series-detail ${selectedLevelClass}">
      <div class="medal-detail-lead">
        <span class="medal-detail-art">${medalArtworkHTML(selectedSet)}</span>
        <div class="medal-series-copy">
          <p class="eyebrow">${escapeHTML(t("medalEyebrow"))}</p>
          <h2 id="journalModalTitle">${escapeHTML(t(selectedSet.titleKey))}</h2>
          <p>${escapeHTML(t(selectedSet.descKey))}</p>
          <p class="medal-series-story">${escapeHTML(t(selectedSet.storyKey))}</p>
        </div>
        <div class="medal-series-status">
          <strong>${escapeHTML(t("medalProgress", selectedProgress.got, selectedProgress.total))}</strong>
          <span>${escapeHTML(medalLevelLabel(selectedProgress.level))}</span>
          <small>${escapeHTML(selectedNextText)}</small>
        </div>
      </div>
      <div class="medal-photo-strip" aria-hidden="true">
        ${selectedSet.photos.map((src) => `<img src="${src}" alt="" loading="lazy" decoding="async">`).join("")}
      </div>
      <p class="medal-photo-credit">Photo: michikusa</p>
      <div class="medal-target-head">
        <strong>${escapeHTML(t("medalTargets"))}</strong>
        <span>${escapeHTML(t("medalTargetHint"))}</span>
      </div>
      <div class="medal-target-list">
        ${selectedProgress.targets.map((sp) => {
          const L = spotCopy(sp);
          return `<button type="button" class="medal-target-card${stamps[sp.id] ? " is-stamped" : ""}" data-medal-target="${sp.id}">
            ${sp.is727Collection ? `<span class="medal-target-stamp board-stamp-mark${stamps[sp.id] ? "" : " is-uncollected"}" aria-hidden="true"><strong>727</strong></span>` : `<img class="medal-target-stamp" src="images/stamps/stamp_${sp.id}.svg" alt="" width="42" height="42" loading="lazy" decoding="async">`}
            <span class="medal-target-copy"><strong>${escapeHTML(L.name)}</strong><span>${escapeHTML(L.hook || sp.hook || "")}</span></span>
          </button>`;
        }).join("")}
      </div>
    </section>`;
}

/* ---------- stamps ---------- */
// 到達済みメダルの記録。GAへ送るのは「初めてその段階へ到達した瞬間」だけにする。
// スタンプを消して押し直すたびに再送すると、達成数が実態より膨らむ。
const MEDAL_REACHED_KEY = "mado-medals-reached";
function loadMedalsReached() {
  try {
    const raw = JSON.parse(localStorage.getItem(MEDAL_REACHED_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch (error) {
    return {};
  }
}
function medalLevelSnapshot() {
  const snapshot = {};
  MEDAL_SETS.forEach((set) => {
    const progress = medalProgress(set);
    snapshot[set.id] = { rank: progress.level ? progress.level.rank : 0, progress };
  });
  return snapshot;
}
function reportMedalGains(before) {
  const reached = loadMedalsReached();
  let changed = false;
  MEDAL_SETS.forEach((set) => {
    const progress = medalProgress(set);
    const rank = progress.level ? progress.level.rank : 0;
    if (rank <= (before[set.id]?.rank ?? 0)) return;
    if (rank <= (reached[set.id] ?? 0)) return;
    reached[set.id] = rank;
    changed = true;
    track("medal_earned", {
      medal_id: set.id,
      medal_level: progress.level ? progress.level.key : "none",
      collected: progress.got,
      medal_total: progress.total,
      completed: progress.got >= progress.total,
    });
  });
  if (changed) {
    try {
      localStorage.setItem(MEDAL_REACHED_KEY, JSON.stringify(reached));
    } catch (error) {
      /* 保存できなくても計測以外に影響はない */
    }
  }
}

function toggleStamp(id) {
  return window.MadoStamps.toggle([id], (updated, previous) => {
    stamps = previous;
    const medalsBefore = medalLevelSnapshot();
    stamps = updated;
    const stampEventParams = { spot_id: id };
    if (document.body?.classList.contains("journal-page")) stampEventParams.page_context = "journal";
    track(stamps[id] ? "stamp_added" : "stamp_removed", stampEventParams);
    if (stamps[id]) reportMedalGains(medalsBefore);
    refreshStampDisplay(id);
  });
}
function refreshStampDisplay(id) {
  renderMedalBoard();
  renderStampboard();
  const journalModal = $("#journalModal");
  const journalContent = $("#journalModalContent");
  if (journalModal && !journalModal.hidden && journalContent) {
    if (journalModal.dataset.kind === "stamp" && selectedStampId) {
      const selected = findSpotById(selectedStampId);
      if (selected) {
        journalContent.innerHTML = stampDetailHTML(selected);
        bindSpotEvents(journalContent);
      }
    } else if (journalModal.dataset.kind === "medal" && selectedMedalId) {
      const selected = MEDAL_SETS.find((set) => set.id === selectedMedalId);
      if (selected) journalContent.innerHTML = medalDetailHTML(selected);
    }
  }
  $$(id ? `[data-stamp="${id}"]` : "[data-stamp]").forEach((btn) => {
    updateStampButton(btn, !!stamps[btn.dataset.stamp]);
  });
}
window.MadoStamps.onChange((updated) => {
  stamps = updated;
  refreshStampDisplay();
});
function toggleFavorite(id) {
  const removed = !!favorites[id];
  if (removed) delete favorites[id];
  else favorites[id] = Date.now();
  track(removed ? "favorite_removed" : "favorite_added", { spot_id: id });
  saveFavorites();
  $$(`[data-fav="${id}"]`).forEach((btn) => {
    updateFavoriteButton(btn, !removed);
  });
  if (activeTimelineFilters.has("favorites")) {
    renderTimeline();
  }
  if (activeGalleryFilters.has("favorites")) {
    renderGallery();
  }
}
function favoriteButtonHTML(spotId, faved, size = "sm") {
  const spot = findSpotById(spotId);
  const spotName = spotCopy(spot).name || spotId;
  const ariaLabel = faved ? t("favBtnAriaRemove", spotName) : t("favBtnAriaAdd", spotName);
  const cls = size === "lg" ? "spot-icon-btn spot-fav-btn spot-fav-btn-lg" : "spot-icon-btn spot-fav-btn";
  const iconPath = faved
    ? '<path d="M8 1.6 9.9 5.7 14.4 6.3 11 9.5 11.9 14 8 11.9 4.1 14 5 9.5 1.6 6.3 6.1 5.7Z"/>'
    : '<path d="M8 1.6 9.9 5.7 14.4 6.3 11 9.5 11.9 14 8 11.9 4.1 14 5 9.5 1.6 6.3 6.1 5.7Z" fill="none"/>';
  return `<button type="button" class="${cls}${faved ? " is-on" : ""}" data-fav="${spotId}" aria-label="${escapeAttr(ariaLabel)}" aria-pressed="${faved}" title="${escapeAttr(faved ? t("favBtnDone") : t("favBtn"))}"><svg class="spot-icon-btn-svg" viewBox="0 0 16 16" aria-hidden="true">${iconPath}</svg></button>`;
}
function stampIconButtonHTML(spotId, got, size = "sm") {
  const spot = findSpotById(spotId);
  const spotName = spotCopy(spot).name || spotId;
  const ariaLabel = got ? t("spotBtnAriaRemove", spotName) : t("spotBtnAriaAdd", spotName);
  const cls = size === "lg" ? "spot-icon-btn spot-stamp-btn spot-stamp-btn-lg" : "spot-icon-btn spot-stamp-btn";
  const iconMarkup = got
    ? '<path d="M3.6 8.4 6.6 11.2 12.6 5.2" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<path d="M3.8 8.6 6.7 11.4 12.4 5.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>';
  return `<button type="button" class="${cls}${got ? " is-on" : ""}" data-stamp="${spotId}" aria-label="${escapeAttr(ariaLabel)}" aria-pressed="${got}" title="${escapeAttr(got ? t("spotBtnDone") : t("spotBtn"))}"><svg class="spot-icon-btn-svg" viewBox="0 0 16 16" aria-hidden="true">${iconMarkup}</svg></button>`;
}
function updateFavoriteButton(btn, faved) {
  if (!btn) return;
  const spotId = btn.dataset.fav;
  const size = btn.classList.contains("spot-fav-btn-lg") ? "lg" : "sm";
  const replacement = document.createElement("template");
  replacement.innerHTML = favoriteButtonHTML(spotId, faved, size).trim();
  const rendered = replacement.content.firstElementChild;
  btn.className = rendered.className;
  btn.innerHTML = rendered.innerHTML;
  btn.setAttribute("aria-label", rendered.getAttribute("aria-label"));
  btn.setAttribute("aria-pressed", String(faved));
  btn.setAttribute("title", rendered.getAttribute("title"));
}
function renderStampboard() {
  const board = $("#stampboard");
  if (!board) return;
  const stampSpots = SPOTS.filter((sp) => sp.id !== "727-board");
  board.innerHTML = `
    <p class="stamp-list-hint">${escapeHTML(t("stampListHint"))}</p>
    <div class="stamp-list">
      ${stampSpots.map((sp) => `
    <button type="button" class="stamp${stamps[sp.id] ? " got" : ""}${selectedStampId === sp.id ? " is-selected" : ""}"
      data-stamp-select="${sp.id}" aria-haspopup="dialog" aria-expanded="${selectedStampId === sp.id}" aria-controls="journalModal">
      <span class="s-icon stampboard-icon">
        <img class="stampboard-image${stamps[sp.id] ? "" : " is-uncollected"}" src="images/stamps/stamp_${sp.stampAssetId || sp.id}.svg" alt="" width="36" height="36" loading="lazy" decoding="async" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="stampboard-fallback" hidden>${sp.icon}</span>
      </span>
      <span class="s-name">${spotCopy(sp).name}</span>
    </button>`).join("")}
    </div>`;
  bindSpotEvents(board);
}

function stampDetailHTML(selected) {
  const L = spotCopy(selected);
  const got = Boolean(stamps[selected.id]);
  const media = spotMediaItems(selected)[0] || null;
  const stampVisual = selected.is727Collection
    ? `<span class="stamp-detail-image board-stamp-mark${got ? "" : " is-uncollected"}" aria-hidden="true"><strong>727</strong></span>`
    : `<img class="stamp-detail-image${got ? "" : " is-uncollected"}" src="images/stamps/stamp_${selected.stampAssetId || selected.id}.svg" alt="" width="86" height="86">`;
  return `<div class="stamp-detail has-selection">
          ${stampVisual}
          <div class="stamp-detail-copy">
            <p class="eyebrow">${escapeHTML(t("stampDetailEyebrow"))}</p>
            <h2 id="journalModalTitle">${escapeHTML(L.name)}</h2>
            <p>${escapeHTML(L.hook || selected.hook || "")}</p>
          </div>
          ${media ? `<figure class="stamp-detail-photo">
            <img src="${thumbnailSrc(media.src)}" alt="${escapeAttr(media.alt)}" loading="lazy" decoding="async">
            ${media.creditHTML}
          </figure>` : ""}
          <div class="stamp-detail-actions">
            <button type="button" class="stamp-detail-check${got ? " is-on" : ""}" data-stamp="${selected.id}" aria-pressed="${got}">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.6 8.4 6.6 11.2 12.6 5.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>${escapeHTML(got ? t("stampChecked") : t("stampCheck"))}</span>
            </button>
            <a class="stamp-detail-guide" href="${spotPageHref(selected)}">${escapeHTML(t("readGuideDetail"))}<span aria-hidden="true">→</span></a>
          </div>
        </div>`;
}

function openJournalModal(kind, id, options = {}) {
  const modal = $("#journalModal");
  const content = $("#journalModalContent");
  if (!modal || !content) return;
  if (kind === "medal") {
    const set = MEDAL_SETS.find((candidate) => candidate.id === id);
    if (!set) return;
    selectedMedalId = id;
    content.innerHTML = medalDetailHTML(set);
    renderMedalBoard();
  } else {
    const spot = findSpotById(id);
    if (!spot) return;
    selectedStampId = id;
    content.innerHTML = stampDetailHTML(spot);
    renderStampboard();
  }
  modal.dataset.kind = kind;
  modal.dataset.itemId = id;
  bindSpotEvents(content);
  modal.hidden = false;
  document.body.classList.add("modal-open");
  if (options.updateHistory !== false) {
    pushModalHistory("journal", { journalKind: kind, journalId: id });
  }
  track("journal_item_opened", {
    item_type: kind,
    saved_state: kind === "stamp"
      ? (stamps[id] ? "saved" : "not_saved")
      : (medalProgress(MEDAL_SETS.find((candidate) => candidate.id === id)).got > 0 ? "started" : "not_started"),
  });
  modal.querySelector(".journal-modal-close")?.focus();
}

function closeJournalModal(options = {}) {
  const modal = $("#journalModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (options.updateHistory !== false && history.state?.[MODAL_HISTORY_KEY] === "journal") {
    history.back();
  }
}

/* ---------- gallery ---------- */
const activeGalleryFilters = new Set(["day"]);

function applyInitialGalleryFilter() {
  if (!$("#galleryGrid")) return;
  const filter = new URLSearchParams(location.search).get("filter");
  const supported = new Set(["day", "night", "favorites", "seat-a", "seat-e", "cloudy", "classic", "nature", "history", "industry", "sign", "city"]);
  if (!supported.has(filter)) return;
  activeGalleryFilters.clear();
  if (filter !== "day" && filter !== "night") activeGalleryFilters.add("day");
  activeGalleryFilters.add(filter);
}
const TIMELINE_FILTER_KEY = "mado-timeline-filters-v1";
const TIMELINE_FILTER_IDS = ["favorites", "seat-a", "seat-e", "day", "night", "classic", "nature", "history", "industry", "sign", "727", "city"];
const activeTimelineFilters = new Set(loadTimelineFilters());
function loadTimelineFilters() {
  try {
    const saved = JSON.parse(localStorage.getItem(TIMELINE_FILTER_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(value => TIMELINE_FILTER_IDS.includes(value)) : [];
  } catch { return []; }
}
function saveTimelineFilters() {
  try { localStorage.setItem(TIMELINE_FILTER_KEY, JSON.stringify([...activeTimelineFilters])); } catch {}
}

// 日本語startだけで先行する編集選。図鑑・他言語・727の展開状態には適用しない。
const TIMELINE_RECOMMENDATION_KEY = "mado-timeline-selection-ja";
const TIMELINE_DAY_RECOMMENDATIONS = new Set([
  "tokyo-tower", "odawara", "fuji", "fuji-bus-sales", "shizuoka-tea-fields",
  "kakegawa", "hamanako", "ferris-wheel-laguna", "nichiban-anjo", "kiyosu",
  "kinshozan", "ibuki", "ibuki-seat-a", "omi-fuji", "toji", "rakusai-egg-tanks", "torikai-train-depot",
]);
const TIMELINE_NIGHT_RECOMMENDATIONS = new Set([
  "tokyo-tower", "musashi-kosugi-towers", "fuji-paper-mills", "nagoya-station-skyline",
  "kiyosu", "toji", "hirakata-park-wheel",
]);
let timelineSelection = loadTimelineSelection();

function hasTimelineRecommendations() {
  return Boolean($("[data-timeline-recommendations]"));
}
function loadTimelineSelection() {
  try { return localStorage.getItem(TIMELINE_RECOMMENDATION_KEY) === "all" ? "all" : "recommended"; }
  catch { return "recommended"; }
}
function setTimelineSelection(selection) {
  timelineSelection = selection === "all" ? "all" : "recommended";
  try { localStorage.setItem(TIMELINE_RECOMMENDATION_KEY, timelineSelection); } catch {}
}
function recommendedTimelineCandidates(candidates) {
  if (!hasTimelineRecommendations() || timelineSelection === "all") return candidates;
  const themes = [...activeTimelineFilters].filter(value => !["seat-a", "seat-e", "day", "night", "favorites"].includes(value));
  return candidates.filter(({ sp, clock }) => isTimelineRecommended(sp, clock) || (boardCollectionExpanded && is727CollectionSpot(sp)) || themes.some(value => galleryTags(sp).has(value)));
}
function isTimelineRecommended(spot, clock) {
  const explicitTime = activeTimelineTimeOfDayFilter();
  const night = explicitTime ? explicitTime === "night"
    : !journey?.preview && journey?.mode === "train" && isClearlyDark(clock);
  return (night ? TIMELINE_NIGHT_RECOMMENDATIONS : TIMELINE_DAY_RECOMMENDATIONS).has(spot.id);
}
function renderTimelineRecommendationSummary(candidates, visible) {
  if (!hasTimelineRecommendations()) return;
  const summary = $("#timelineRecommendationSummary");
  const more = $("#timelineRecommendationMore");
  const recommended = timelineSelection === "recommended";
  const hidden = candidates.length - visible.length;
  const labels = [...(recommended ? [t("fClassic")] : []), ...[...activeTimelineFilters].map(filter =>
    $('#timelineFilterbar [data-timeline-filter="' + filter + '"]')?.textContent.trim() || filter)];
  const total = collectionTimelineSpots().length;
  const count = t("tlFilteredCount", visible.length, total);
  summary.textContent = labels.length
    ? `${t("tlActiveFilters", labels.join(" · "))} ／ ${count}`
    : `${t("tlAllViews")} ／ ${count}`;
  more.hidden = !recommended || !hidden;
  more.querySelector("p").textContent = visible.length
    ? t("tlMoreViews", hidden)
    : t("tlNoClassics");
}
function discoverySpotOrder(a, b) {
  const priorityA = a.id === "fuji" ? 0 : 1;
  const priorityB = b.id === "fuji" ? 0 : 1;
  return priorityA - priorityB || a.minutesFromTokyo - b.minutesFromTokyo || a.id.localeCompare(b.id);
}
function gallerySpots() {
  return SPOTS.concat(wheelCollectionSpots());
}
// 「曇りでも見える」は data.js の visibleWhenCloudy が持つ。ここに ID を並べていた頃は、
// 席側や見やすさと同じ「実際に何が見えるか」の事実だけがスポットのデータから離れていて、
// 構造化データにも出せなかった。以下に残る5つはジャンル分けで、別種のもの。
// 新しく「見え方」の属性を足すときは、ここではなく data.js へ書く。
const galleryTagGroups = {
  nature: new Set(["ota-fuji", "sagami-fuji", "fuji", "left-fuji", "odawara", "hamanako", "hamanako-fuji", "toyohashi-tateiwa", "mikawa-oshima", "shizuoka-tea-fields", "fujikawa-bridge", "ibuki", "omi-fuji"]),
  history: new Set(["odawara-castle", "gyoran-kannon", "kakegawa", "kiyosu", "gifu-castle", "sawayama-castle", "hikone-castle", "kannonji-castle", "seta-karahashi", "toji"]),
  industry: new Set(["shimizu-port-chikyu", "mishima-catapult", "fuji-paper-mills", "kirin-beer-factory", "sapporo-shizuoka-factory", "rakusai-egg-tanks", "solar-ark", "torikai-train-depot", "kinshozan", "fujitec-big-wing"]),
  sign: new Set(["putiputi-sign", "727-board", "727-sign", "genki-sign", "nichiban-anjo", "fuji-pipe-sign", "gifu-hashima-mahalo", "sennenq-sign", "lotte-shiga"]),
  city: new Set(["tokyo-tower", "yatsuyama-bridge", "maruko-bridge", "musashi-kosugi-towers", "hinataoka", "granship", "kakegawa-city-hall", "nagoya-station-skyline"]),
};
const galleryTagOrder = ["seat-a", "seat-e", "day", "night", "cloudy", "classic", "nature", "history", "industry", "sign", "727", "city"];
const galleryTagLabelKeys = {
  "seat-a": "fSeatA",
  "seat-e": "fSeatE",
  day: "fDay",
  night: "fNight",
  cloudy: "fCloudy",
  classic: "fClassic",
  nature: "fNature",
  history: "fHistory",
  industry: "fIndustry",
  sign: "fSign",
  727: "f727",
  city: "fCity",
};
function galleryTags(spot) {
  const tags = new Set();
  if (is727CollectionSpot(spot)) {
    tags.add("727");
    tags.add("sign");
  }
  seatTags(spot).forEach((tag) => tags.add(tag));
  if (spotHasTimeOfDay(spot, "day")) tags.add("day");
  if (spotHasTimeOfDay(spot, "night")) tags.add("night");
  if (spot.category === "classic") tags.add("classic");
  if (spot.visibleWhenCloudy) tags.add("cloudy");
  Object.entries(galleryTagGroups).forEach(([tag, ids]) => {
    if (ids.has(spot.id)) tags.add(tag);
  });
  return tags;
}
function galleryTagBadgesHTML(spot) {
  const tags = galleryTags(spot);
  return galleryTagOrder
    .filter((tag) => tags.has(tag) && !["day", "night", "cloudy"].includes(tag) && !(lang !== "ja" && tag === "727"))
    .map((tag) => `<span class="badge gal-tag gal-tag-${tag}">${escapeHTML(t(galleryTagLabelKeys[tag]))}</span>`)
    .join("");
}
function timelineThemeTagBadgesHTML(spot) {
  if (spot.is727Collection && spot.confidence === "needs-check") return "";
  const tags = galleryTags(spot);
  return galleryTagOrder
    .filter((tag) => tags.has(tag) && !["seat-a", "seat-e", "day", "night", "cloudy"].includes(tag) && !(lang !== "ja" && tag === "727"))
    .map((tag) => `<span class="badge gal-tag gal-tag-${tag}">${escapeHTML(t(galleryTagLabelKeys[tag]))}</span>`)
    .join("");
}
function matchesGalleryFilters(spot) {
  if (!activeGalleryFilters.size) return true;
  if (activeGalleryFilters.has("favorites") && !favorites[spot.id]) return false;
  const tags = galleryTags(spot);
  const selectedSeats = [...activeGalleryFilters].filter((filter) => filter === "seat-a" || filter === "seat-e");
  const selectedTimes = [...activeGalleryFilters].filter((filter) => filter === "day" || filter === "night");
  const selectedThemes = [...activeGalleryFilters].filter((filter) => !["seat-a", "seat-e", "day", "night", "favorites"].includes(filter));
  const seatMatch = !selectedSeats.length || selectedSeats.some((filter) => tags.has(filter));
  const timeMatch = !selectedTimes.length || selectedTimes.some((filter) => tags.has(filter));
  const themeMatch = !selectedThemes.length || selectedThemes.some((filter) => tags.has(filter));
  return seatMatch && timeMatch && themeMatch;
}
function matchesTimelineFilters(spot) {
  if (!activeTimelineFilters.size) return true;
  if (activeTimelineFilters.has("favorites") && !favorites[spot.id]) return false;
  const tags = galleryTags(spot);
  const selectedSeats = [...activeTimelineFilters].filter((filter) => filter === "seat-a" || filter === "seat-e");
  const selectedTimes = [...activeTimelineFilters].filter((filter) => filter === "day" || filter === "night");
  const selectedThemes = [...activeTimelineFilters].filter((filter) => !["seat-a", "seat-e", "day", "night", "favorites"].includes(filter));
  const seatMatch = !selectedSeats.length || selectedSeats.some((filter) => tags.has(filter));
  const timeMatch = !selectedTimes.length || selectedTimes.some((filter) => tags.has(filter));
  const themeMatch = (hasTimelineRecommendations() && timelineSelection === "recommended") || !selectedThemes.length || selectedThemes.some((filter) => tags.has(filter));
  return seatMatch && timeMatch && themeMatch;
}
function updateGalleryFilterButtons() {
  const hasTagFilters = [...activeGalleryFilters].some((filter) => filter !== "day" && filter !== "night");
  $$("#filterbar button[data-filter], #galleryModebar button[data-filter]").forEach((button) => {
    const filter = button.dataset.filter;
    const active = filter === "all" ? !hasTagFilters : activeGalleryFilters.has(filter);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
function updateTimelineFilterButtons() {
  saveTimelineFilters();
  const hasFilters = activeTimelineFilters.size > 0;
  $$("#timelineFilterbar button[data-timeline-filter]").forEach((button) => {
    const filter = button.dataset.timelineFilter;
    const active = hasTimelineRecommendations() && ["recommended", "all"].includes(filter)
      ? (filter === "recommended" ? timelineSelection === "recommended" : timelineSelection === "all" && !hasFilters)
      : filter === "all" ? !hasFilters : activeTimelineFilters.has(filter);
    button.classList.toggle("active", active);
    if (hasTimelineRecommendations() && filter === "all") button.removeAttribute("aria-pressed");
    else button.setAttribute("aria-pressed", String(active));
  });
  syncCollectionToggleUI();
}

function invalidateJourneyForInputChange() {
  journey = null;
  renderFujiTrainAnswer();
  syncCollectionToggleUI();
}

// 727だけは既存の代表＋展開方式を維持する。
const COLLECTION_TOGGLES = [
  {
    kind: "727",
    selector: "[data-727-collection-toggle]",
    labelKey: "c727Toggle",
    get expanded() { return boardCollectionExpanded; },
    set expanded(value) { boardCollectionExpanded = value; },
  },
];
function syncCollectionToggleUI() {
  COLLECTION_TOGGLES.forEach((group) => {
    const hasCandidate = reachableCollectionCandidates(group.kind).length > 0;
    $$(group.selector).forEach((toggle) => {
      toggle.disabled = !hasCandidate;
      toggle.setAttribute("aria-disabled", String(!hasCandidate));
      toggle.checked = group.expanded;
      toggle.setAttribute("aria-checked", String(group.expanded));
      toggle.closest(".timeline-collection-toggle")?.classList.toggle("is-disabled", !hasCandidate);
      toggle.closest(".timeline-collection-toggle")?.classList.toggle("is-on", group.expanded);
    });
  });
}

function renderGallery() {
  const grid = $("#galleryGrid");
  if (!grid) return;
  const visibleSpots = gallerySpots()
      .filter(matchesGalleryFilters)
      .slice()
      .sort(discoverySpotOrder);
  if (!visibleSpots.length && activeGalleryFilters.has("favorites")) {
    grid.innerHTML = `<p class="gallery-empty">${escapeHTML(t("galFavoritesEmpty"))}</p>`;
    return;
  }
  grid.innerHTML = visibleSpots
      .map((sp) => {
        const L = spotCopy(sp);
        const featuredMedia = preferredSpotMedia(sp, activeTimeOfDayFilter());
        const media = featuredMedia
          ? spotMediaFigureHTML({ ...featuredMedia, creditHTML: featuredMedia.creditHTML.replace(/<span class="photo-note">.*?<\/span>/g, "") }, "gal-photo")
          : sceneSVG(sp.scene);
        return `
          <div class="gal-card" id="spot-${sp.id}" data-spot="${sp.id}" data-gallery-photo-index="${featuredMedia?.index ?? 0}">
            <div class="gal-media-wrap">
              ${media}
            </div>
            <div class="gal-body">
              <div class="gal-top">
                <div class="gal-top-left">${stampBadgeHTML(sp, 38, "tl-icon")}<a class="gal-name gal-detail-link" data-gallery-detail href="${escapeAttr(spotPageHref(sp))}" aria-label="${escapeAttr(t("readGuideDetailAria", L.name))}">${L.name}</a></div>
                <div class="spot-card-toggles gal-toggles">
                  ${favoriteButtonHTML(sp.id, Boolean(favorites[sp.id]))}
                  ${stampIconButtonHTML(sp.id, Boolean(stamps[sp.id]))}
                </div>
              </div>
              <p class="gal-area">${L.area}</p>
              <div class="spot-card-footer">
                <div class="tl-meta gal-tags">${galleryTagBadgesHTML(sp)}</div>
              </div>
            </div>
          </div>`;
      }).join("");
  bindSpotEvents(grid);
}
function openSpotFromHash(source = "hash") {
  const { spotId, photoIndex } = spotHashState();
  if (!findSpotById(spotId)) return false;
  openSpotModal(spotId, source, { updateUrl: false, photoIndex });
  return true;
}
function syncModalWithLocation(source = "url") {
  const modalState = history.state || {};
  if (modalState[MODAL_HISTORY_KEY] === "journal" && modalState.journalKind && modalState.journalId) {
    closeSpotModal("replace", { updateUrl: false });
    closeQuickModal("replace");
    openJournalModal(modalState.journalKind, modalState.journalId, { updateHistory: false });
    return;
  }
  closeJournalModal({ updateHistory: false });
  if (location.hash === "#quick-intro") {
    closeSpotModal("replace", { updateUrl: false });
    openQuickModal(source);
    return;
  }
  const { spotId, photoIndex } = spotHashState();
  if (spotId) {
    if (findSpotById(spotId)) openSpotModal(spotId, source, { updateUrl: false, photoIndex });
    return;
  }
  if (activeSpotModal) closeSpotModal(source, { updateUrl: false });
}

window.MADO_CLOSE_ACTIVE_MODAL = function () {
  const journalModal = $("#journalModal");
  if (journalModal && !journalModal.hidden) {
    closeJournalModal();
    return true;
  }
  if (activeSpotModal) {
    closeSpotModal("system_back");
    return true;
  }
  if (activeQuickModal) {
    closeQuickModal("system_back");
    return true;
  }
  return false;
};

function bindGalleryControls() {
  $(".journey-intents-guide")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const presetLink = target?.closest("[data-gallery-preset]");
    if (!presetLink) return;
    const filter = presetLink.dataset.galleryPreset;
    event.preventDefault();
    activeGalleryFilters.clear();
    if (filter !== "day" && filter !== "night") activeGalleryFilters.add("day");
    activeGalleryFilters.add(filter);
    updateGalleryFilterButtons();
    renderGallery();
    try {
      const nextUrl = new URL(location.href);
      nextUrl.searchParams.set("filter", filter);
      nextUrl.hash = "gallery";
      history.replaceState(null, "", nextUrl);
    } catch (error) {
      // Filtering still works when a local preview blocks history updates.
    }
    track("gallery_preset_selected", { preset: filter });
    $("#gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#filterbar")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest("button[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;
    if (filter === "all") {
      const timeMode = activeTimeOfDayFilter();
      activeGalleryFilters.clear();
      if (timeMode) activeGalleryFilters.add(timeMode);
    } else if (activeGalleryFilters.has(filter)) {
      activeGalleryFilters.delete(filter);
    } else {
      activeGalleryFilters.add(filter);
    }
    updateGalleryFilterButtons();
    track("gallery_filtered", { filters: [...activeGalleryFilters].join(",") || "all" });
    renderGallery();
  });
  $("#galleryModebar")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest("button[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;
    if (activeGalleryFilters.has(filter)) {
      activeGalleryFilters.delete(filter);
    } else {
      activeGalleryFilters.delete("day");
      activeGalleryFilters.delete("night");
      activeGalleryFilters.add(filter);
    }
    updateGalleryFilterButtons();
    track("gallery_time_mode_changed", { mode: activeTimeOfDayFilter() || "all" });
    renderGallery();
  });
}

function bindTimelineControls() {
  $("#timelineRecommendationMore button")?.addEventListener("click", () => {
    setTimelineSelection("all");
    activeTimelineFilters.clear();
    updateTimelineFilterButtons();
    renderTimeline();
    track("timeline_filtered", { filters: [...activeTimelineFilters].join(",") || "all", selection: timelineSelection });
  });
  $("#timelineFilterbar")?.addEventListener("change", (event) => {
    const input = event.target instanceof HTMLInputElement ? event.target : null;
    const group = input ? COLLECTION_TOGGLES.find((candidate) => input.closest(candidate.selector)) : null;
    if (!group) return;
    const toggle = input.closest(group.selector);
    if (toggle.disabled) {
      toggle.checked = group.expanded;
      return;
    }
    group.expanded = toggle.checked;
    syncCollectionToggleUI();
    track(group.kind === "727" ? "timeline_727_collection_toggled" : "timeline_wheel_collection_toggled", { expanded: group.expanded });
    renderTimeline();
  });
  $("#timelineFilterbar")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest("button[data-timeline-filter]");
    if (!button) return;
    const filter = button.dataset.timelineFilter;
    if (hasTimelineRecommendations() && ["recommended", "all"].includes(filter)) {
      setTimelineSelection(filter === "recommended" && timelineSelection === "recommended" ? "all" : filter);
      if (filter === "all") activeTimelineFilters.clear();
    } else if (filter === "all") {
      activeTimelineFilters.clear();
    } else if (["classic", "nature", "history", "industry", "sign", "727", "city"].includes(filter)) {
      // Category tags remain selected until explicitly toggled or cleared.
      if (activeTimelineFilters.has(filter)) activeTimelineFilters.delete(filter);
      else activeTimelineFilters.add(filter);
    } else if (activeTimelineFilters.has(filter)) {
      activeTimelineFilters.delete(filter);
    } else {
      activeTimelineFilters.add(filter);
    }
    updateTimelineFilterButtons();
    track("timeline_filtered", { filters: [...activeTimelineFilters].join(",") || "all", ...(hasTimelineRecommendations() ? { selection: timelineSelection } : {}) });
    renderTimeline();
  });
}

function bindJournalControls() {
  $("#medalBoard")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const medalButton = target?.closest("[data-medal-select]");
    if (medalButton) {
      openJournalModal("medal", medalButton.dataset.medalSelect);
      return;
    }
    const stampButton = target?.closest("[data-medal-target]");
    if (!stampButton) return;
    openJournalModal("stamp", stampButton.dataset.medalTarget);
  });
  $("#stampboard")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-stamp]")) return;
    const stampButton = target?.closest("[data-stamp-select]");
    if (!stampButton) return;
    openJournalModal("stamp", stampButton.dataset.stampSelect);
  });
  $("#journalModal")?.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-journal-close]")) {
      closeJournalModal();
      return;
    }
    const stampButton = target?.closest("[data-medal-target]");
    if (stampButton) openJournalModal("stamp", stampButton.dataset.medalTarget);
  });
  $("#resetBtn")?.addEventListener("click", () => {
    if (confirm(t("confirmReset"))) {
      window.MadoStamps.clear((updated) => {
        stamps = updated;
        favorites = {};
        saveFavorites();
        renderMedalBoard();
        renderStampboard();
        renderGallery();
        const tl = $("#timelineSection");
        if (tl && !tl.hidden) renderTimeline();
      });
    }
  });
}

/* ---------- init ---------- */
const boundLanguageButtons = new WeakSet();
function bindLanguageButtons() {
  $$(".lang-switch button").forEach((button) => {
    if (boundLanguageButtons.has(button)) return;
    boundLanguageButtons.add(button);
    button.addEventListener("click", () => {
      const nextLang = button.dataset.lang;
      if (nextLang === lang) return;
      localStorage.setItem("mado-lang", nextLang);
      track("language_changed", { language: nextLang });
      location.href = localizedPageHref(nextLang);
    });
  });
}

function connectSharedUI() {
  // Only late common chrome is localized. Journey selection, filters and body
  // renderers must retain the state established by init/user interaction.
  $$(".topbar,.footer,.content-rail-section,.spot-page-rail,.spot-page-showcase,.spot-compact-guide,.spot-reading-related").forEach((root) => applyLangTo(root));
  bindLanguageButtons();
}

function init() {
  if ($("#heroSky")) renderHero();
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("[data-cta-track]") : null;
    if (!link) return;
    track(link.dataset.ctaTrack || "cta_click", {
      cta_id: link.dataset.ctaId || "",
      cta_label: link.textContent?.trim() || "",
      destination: link.getAttribute("href") || "",
    });
  });
  bindLanguageButtons();
  bindGalleryControls();
  bindTimelineControls();
  bindJournalControls();
  applyInitialGalleryFilter();
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSpotModal("escape");
      closeQuickModal("escape");
      closeJournalModal();
    }
  });
  // ここから先はアプリ画面（index.html）専用の初期化
  mountTrainPicker();
  if (!trainPicker) {
    applyLang();
    showEnglishLandingPrompt();
    window.addEventListener("hashchange", () => syncModalWithLocation("hashchange"));
    window.addEventListener("popstate", () => syncModalWithLocation("popstate"));
    syncModalWithLocation("url");
    return;
  }
  $("#buildBtn")?.addEventListener("click", () => buildTimeline(null));
  applyLang();
  renderInitialTimelinePreview();
  const trainLinkResult = selectTrainFromLink();
  if (trainLinkResult === "none" && !restoreLastJourney()) restoreLastJourneyAfterHydration();
  window.addEventListener("hashchange", () => syncModalWithLocation("hashchange"));
  window.addEventListener("popstate", () => syncModalWithLocation("popstate"));
  const params = new URLSearchParams(location.search);
  if (params.get("intro") === "1" && location.hash !== "#quick-intro") {
    openQuickModal("url");
  } else {
    syncModalWithLocation("url");
  }
  showEnglishLandingPrompt();
}
document.addEventListener("DOMContentLoaded", init);
document.addEventListener("mado:shared-ui-ready", connectSharedUI);
