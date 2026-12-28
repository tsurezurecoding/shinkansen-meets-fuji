// 日本語ページのAmazonカード。1ページ1枚まで。英語ほかの言語には出さない。
// 大きい写真はこのサイトの車窓写真（列車選択だけAI生成画像）で、商品の写真ではない。価格と在庫は書かない。
// data-affiliate-module を付けると style.css の停止スイッチで消えるので付けない。
const TAG = 'programmasavo-22';
const esc = value => String(value).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

export const AMAZON_CARDS = Object.freeze({
  '727-collection': {
    asin: 'B0CNGSBCHB', offer: 'popondetta_8710', cta: 'affiliate_727_8710_inline', page: '727_collection',
    lead: 'あの看板を、机の上に。',
    title: '727看板のミニチュア', meta: 'ポポンデッタ「野立て看板 セブンツーセブン」8710',
    why: '卓上に飾れる、土台付きの小さな727です。',
    photo: 'images/thumbs/20260820_727_board_yoda_solo_3x_michikusa.webp', position: '50% 62%',
    note: '大きい写真は、新幹線から撮った727看板。',
    // 80px枠・無改変・出典表示。2026-11-03に会長が公開を判断した画像なので、大きくしない。
    product: {src: 'images/affiliate/popondetta-8710.jpg', alt: 'ポポンデッタの727看板ミニチュア（品番8710）', credit: '商品の画像：ポポンデッタ'},
  },
  guide: {
    asin: '4492046046', offer: 'book_4492046046', cta: 'affiliate_guide_4492046046_inline', page: 'guide',
    lead: '富士山のあとも、窓は続く。',
    title: '東海道新幹線の車窓は、こんなに面白い！', meta: '栗原 景 著／東洋経済新報社',
    why: '東京〜新大阪の82か所を、現地の取材をもとに紹介する本です。富士山の見える場所や、新幹線が渡る川も載っています。',
    photo: 'images/thumbs/20240211_fuji_michikusa.webp', position: '62% 60%',
    note: '写真は、新幹線から撮った富士山です。本の表紙ではありません。',
  },
  castles: {
    asin: '4863101511', offer: 'book_4863101511', cta: 'affiliate_castles_4863101511_inline', page: 'castles',
    lead: '窓から見えた城を、もう少し知る。',
    title: '新幹線から見える日本の名城', meta: '加唐亜紀 著／ウェッジ（2015年）',
    why: '東海道・山陽新幹線の主な16の城を、どのあたりで見えるかと、城の生い立ちの両方から紹介する本です。',
    photo: 'images/thumbs/20261107_kiyosu-castle_5194_michikusa.webp', position: '62% 40%',
    note: '写真は、新幹線から撮った清洲城です。本の表紙ではありません。',
  },
  zukan: {
    asin: '4492046046', offer: 'book_4492046046', cta: 'affiliate_zukan_4492046046_inline', page: 'zukan',
    lead: '図鑑の続きを、本でも。',
    title: '東海道新幹線の車窓は、こんなに面白い！', meta: '栗原 景 著／東洋経済新報社',
    why: '東京〜新大阪の82か所を、現地の取材をもとに紹介する本です。富士山だけでなく、新幹線が渡る川も載っています。',
    photo: 'images/thumbs/20230913_fuji_michikusa.webp', position: '50% 55%',
    note: '写真は、新幹線から撮った富士山です。本の表紙ではありません。',
  },
  start: {
    asin: 'B0FMHZ3KVP', offer: 'philips_dlp4351cb', cta: 'affiliate_start_B0FMHZ3KVP_inline', page: 'start',
    lead: '車窓を撮る日は、スマホの充電も。',
    title: 'Philips モバイルバッテリー 15000mAh', meta: 'ケーブル・コンセント一体型 DLP4351CB／約330g',
    why: 'USB-CとLightningのケーブル、コンセントに挿すプラグまで付いた1台です。充電器とケーブルを別に持たずに済みます。',
    // 会長が作ったAI生成画像の切り抜き。AIで作ったことを、画像の下と代替テキストの両方に書く。
    photo: 'images/affiliate/start-charging-ai.webp', position: '45% 78%', size: [504, 412],
    alt: 'AIで作ったイメージ。列車の窓側の席で、テーブルに置いたスマホを充電している手元',
    note: 'AIで作ったイメージです。商品の写真ではありません。',
  },
});

export const AMAZON_CARD_STYLE = `<style>
.amazon-card{margin:32px 0;text-align:left;color:var(--ink);font-family:var(--font-sans)}
.amazon-card p{margin:0}
.amazon-card .amazon-card-ad{margin:0 0 8px;font-size:11px;line-height:1.7;color:var(--ink-soft)}
.amazon-card .amazon-card-ad b{display:inline-block;margin-right:8px;padding:0 7px;border:1px solid currentColor;border-radius:3px;font-weight:700}
.amazon-card a.amazon-card-link{display:flex;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius);background:var(--card);box-shadow:var(--shadow);color:var(--ink);text-decoration:none}
.amazon-card a.amazon-card-link:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.amazon-card .amazon-card-photo{position:relative;flex:0 0 42%;min-height:230px;background:var(--night)}
.amazon-card .amazon-card-photo img{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;border-radius:0;object-fit:cover}
.amazon-card .amazon-card-body{display:block;flex:1;min-width:0;align-self:center;padding:22px 24px}
.amazon-card .amazon-card-lead{display:block;font-size:12px;font-weight:700;line-height:1.6;color:#a84526}
.amazon-card .amazon-card-item{display:flex;align-items:center;gap:14px;margin:4px 0 8px}
.amazon-card .amazon-card-item img{flex:0 0 80px;width:80px;height:80px;margin:0;border-radius:0;object-fit:contain}
.amazon-card .amazon-card-title{display:block;font-family:var(--font-serif);font-size:19px;font-weight:700;line-height:1.5}
.amazon-card .amazon-card-meta{display:block;margin-top:3px;font-size:12px;line-height:1.6;color:var(--ink-soft)}
.amazon-card .amazon-card-why{display:block;font-size:14px;line-height:1.8}
.amazon-card .amazon-card-button{display:inline-block;margin-top:14px;padding:10px 22px;border-radius:99px;background:var(--night);color:#fff;font-size:14px;font-weight:700;line-height:1.5}
.amazon-card a.amazon-card-link:hover .amazon-card-button{background:var(--night-2)}
.amazon-card .amazon-card-credit{margin:8px 0 0;font-size:11px;line-height:1.7;color:var(--ink-soft)}
html.mado-embedded-web .amazon-card,html.is-native-app .amazon-card{display:none!important}
@media(max-width:600px){.amazon-card a.amazon-card-link{display:block}.amazon-card .amazon-card-photo{display:block;min-height:0;height:150px}.amazon-card .amazon-card-body{padding:16px 16px 18px}.amazon-card .amazon-card-title{font-size:17px}.amazon-card .amazon-card-button{display:block;text-align:center}}
</style>`;

// 計測は、以前の727のリンクと同じ2つのイベント。半分以上が1秒見えたら表示1回、押したらクリック1回。
const SCRIPT = `<script>
(function () {
  var block = document.querySelector('[data-amazon-card]');
  if (!block) return;
  var link = block.querySelector('a'), seen = false, timer = null, ratio = 0;
  function emit(name) {
    if (window.MADO_ANALYTICS_DISABLED !== false || typeof window.gtag !== 'function') return false;
    try { if (localStorage.getItem('mado-ga-optout') === '1') return false; } catch (error) { return false; }
    window.gtag('event', name, { cta_id: block.dataset.ctaId, affiliate_partner: 'amazon', affiliate_offer: block.dataset.offer, language: 'ja', page_context: block.dataset.pageContext });
    return true;
  }
  link.addEventListener('click', function () { emit('affiliate_click'); });
  function update() {
    if (timer !== null) { clearTimeout(timer); timer = null; }
    if (seen || ratio < 0.5 || document.visibilityState !== 'visible') return;
    timer = setTimeout(function () {
      timer = null;
      if (ratio >= 0.5 && document.visibilityState === 'visible' && emit('affiliate_module_view')) seen = true;
    }, 1000);
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) { ratio = entries[0].isIntersecting ? entries[0].intersectionRatio : 0; update(); }, { threshold: [0, 0.5, 1] });
    observer.observe(block);
    document.addEventListener('visibilitychange', update);
  }
})();
</script>`;

// 図鑑と列車選択の雛形に置く形。目印ごと、ほかの言語の生成で取り除く。
export function amazonCardBlock(id, box) {
  return `<!-- JA_AMAZON_CARD:START -->\n${AMAZON_CARD_STYLE}\n<div style="${box}">\n${amazonCard(id)}\n</div>\n<!-- JA_AMAZON_CARD:END -->`;
}
export const AMAZON_CARD_BOX = Object.freeze({
  zukan: 'max-width:760px;margin:0 auto;padding:0 20px',
  start: 'max-width:700px;margin:0 auto',
});
export const stripAmazonCard = html => html.replace(/\s*<!-- JA_AMAZON_CARD:START -->[\s\S]*?<!-- JA_AMAZON_CARD:END -->/g, '');

export function amazonCard(id) {
  const c = AMAZON_CARDS[id];
  if (!c) throw Error('Unknown Amazon card: ' + id);
  if (!/^[A-Z0-9]{10}$/.test(c.asin)) throw Error('Invalid ASIN: ' + id);
  const url = `https://www.amazon.co.jp/dp/${c.asin}?tag=${TAG}`;
  const [width, height] = c.size || [960, 540];
  const product = c.product ? `<img src="${esc(c.product.src)}" width="80" height="80" loading="lazy" decoding="async" alt="${esc(c.product.alt)}">` : '';
  return `<aside class="amazon-card" data-amazon-card data-cta-id="${esc(c.cta)}" data-offer="${esc(c.offer)}" data-page-context="${esc(c.page)}" aria-label="広告">
  <p class="amazon-card-ad"><b>広告</b>Amazonのアソシエイトとして、道草は適格販売により収入を得ています。</p>
  <a class="amazon-card-link" href="${url}" target="_blank" rel="sponsored nofollow noopener">
    <span class="amazon-card-photo"><img src="${esc(c.photo)}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(c.alt || '')}" style="object-position:${c.position}"></span>
    <span class="amazon-card-body">
      <span class="amazon-card-lead">${esc(c.lead)}</span>
      <span class="amazon-card-item">${product}<span><span class="amazon-card-title">${esc(c.title)}</span><span class="amazon-card-meta">${esc(c.meta)}</span></span></span>
      <span class="amazon-card-why">${esc(c.why)}</span>
      <span class="amazon-card-button">Amazonで見る ↗</span>
    </span>
  </a>
  <p class="amazon-card-credit">${esc(c.note + (c.product ? c.product.credit : ''))}</p>
</aside>
${SCRIPT}`;
}
