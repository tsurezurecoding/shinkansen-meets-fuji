import fs from 'node:fs';
import { assetVersion } from './asset-version.mjs';
import { languages } from './locales.mjs';
import { escapeHTML } from './story-window.mjs';

const records = JSON.parse(fs.readFileSync(new URL('../content-news.json', import.meta.url), 'utf8'));
const ids = new Set();
const kinds = ['feature', 'spot', 'spot-update', 'function', 'story', 'artwork'];
for (const { id, date, kind, route, titles } of records) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) throw Error('Invalid or duplicate news ID: ' + id);
  ids.add(id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date) throw Error('Invalid publication date: ' + id);
  if (!kinds.includes(kind)) throw Error('Invalid news category: ' + id);
  if (!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/.test(route)) throw Error('Invalid news route: ' + route);
  if (!Object.keys(titles).length || Object.entries(titles).some(([lang, title]) =>
    !languages.includes(lang) || !(Array.isArray(title) ? lang === 'ja' && title.length && title.every(part => typeof part === 'string' && part.trim()) : typeof title === 'string' && title.trim())
  )) throw Error('Missing or invalid news title: ' + id);
}
const newestFirst = [...records].sort((a, b) => b.date.localeCompare(a.date));
export const newsBaseline = [...ids];
const ui = {
  ja: ['新着', '未読', 'もっと見る'],
  en: ['What’s new', 'Unread', 'Show more'],
  'zh-Hant': ['最新內容', '未讀', '查看更多'],
  fr: ['Nouveautés', 'Non lu', 'Voir plus'],
  de: ['Neu hinzugekommen', 'Ungelesen', 'Mehr anzeigen'],
  es: ['Novedades', 'Sin leer', 'Ver más'],
  'zh-Hans': ['最新内容', '未读', '查看更多'],
  ko: ['새 소식', '읽지 않음', '더 보기'],
  it: ['Novità', 'Da leggere', 'Mostra altro'],
  th: ['มาใหม่', 'ยังไม่ได้อ่าน', 'ดูเพิ่มเติม'],
};

const siteNames = {
  ja: '新幹線の窓',
  en: 'Shinkansen Window',
  'zh-Hant': '新幹線之窗',
  fr: 'Fenêtre du Shinkansen',
  de: 'Shinkansen Window',
  es: 'Shinkansen Window',
  'zh-Hans': '新干线之窗',
  ko: 'Shinkansen Window',
  it: 'Shinkansen Window',
  th: 'หน้าต่างชินคันเซ็น',
};
const origin = 'https://www.michikusa-travel.com';

const edition = language => language === 'ja' ? '' : language + '/';
export const feedPath = language => edition(language) + 'feed.xml';
export const feedTitle = language => `${siteNames[language]} — ${ui[language][0]}`;
const escapeXml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));

export function newsFor(language) {
  return newestFirst.filter(record => record.titles[language]).map(({id, date, kind, route, titles, descriptions}) => {
    const text = titles[language];
    const title = Array.isArray(text) ? text.join('') : text;
    const description = descriptions?.[language];
    return {id, date, kind, title, ...(description ? {description} : {}), path: '/' + edition(language) + route};
  });
}

export function atomFeedXML(language, { subtitle = '' } = {}) {
  const news = newsFor(language);
  const file = feedPath(language);
  const selfUrl = `${origin}/${file}`;
  const homeUrl = `${origin}/${edition(language)}`;
  const updated = (news[0]?.date || '2026-01-01') + 'T00:00:00+09:00';
  const entries = news.map(item => {
    const stamp = `${item.date}T00:00:00+09:00`;
    const summary = item.description ? `\n    <summary>${escapeXml(item.description)}</summary>` : '';
    return `  <entry>
    <id>${escapeXml(`${selfUrl}#${item.id}`)}</id>
    <title>${escapeXml(item.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXml(`${origin}${item.path}`)}"/>
    <published>${stamp}</published>
    <updated>${stamp}</updated>
    <category term="${escapeXml(item.kind)}"/>${summary}
  </entry>`;
  }).join('\n');
  const subtitleTag = subtitle ? `\n  <subtitle>${escapeXml(subtitle)}</subtitle>` : '';
  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${escapeXml(language)}">
  <id>${escapeXml(selfUrl)}</id>
  <title>${escapeXml(feedTitle(language))}</title>${subtitleTag}
  <link rel="self" type="application/atom+xml" href="${escapeXml(selfUrl)}"/>
  <link rel="alternate" type="text/html" href="${escapeXml(homeUrl)}"/>
  <updated>${updated}</updated>
  <author>
    <name>${escapeXml(siteNames[language])}</name>
  </author>
${entries}
</feed>
`;
}

// The utility translator starts from the English page. Its separate dictionaries
// should never need to contain headlines or UI from this section.
export function stripContentNews(html) {
  return html
    .replace(/<!-- CONTENT-NEWS:START -->[\s\S]*?<!-- CONTENT-NEWS:END -->/g, '')
    .replace(/\n?[ \t]*<link\b[^>]*\btype="application\/atom\+xml"[^>]*>/gi, '');
}

export function withContentNews(html, file) {
  const match = /^(?:([^/]+)\/)?(index|zukan)\.html$/.exec(file);
  if (!match || !languages.includes(match[1] || 'ja')) return html;
  const language = match[1] || 'ja';
  const clean = stripContentNews(html);
  if (match[2] === 'zukan') return clean;
  const feedLink = `  <link rel="alternate" type="application/atom+xml" title="${escapeHTML(feedTitle(language))}" href="${origin}/${feedPath(language)}">`;
  const canonicalPattern = /(<link\b[^>]*\brel="canonical"[^>]*>)/i;
  const withFeedLink = canonicalPattern.test(clean)
    ? clean.replace(canonicalPattern, `$1\n${feedLink}`)
    : clean.replace('</head>', `${feedLink}\n</head>`);
  const anchor = '<section class="scenery scenery-editorial"';
  const at = withFeedLink.indexOf(anchor);
  if (at < 0) throw Error('Missing news position in ' + file);
  const prefix = /<base\b/.test(html) || language === 'ja' ? '' : '../';
  const [heading, unread, more] = ui[language];
  const formatter = new Intl.DateTimeFormat(language, {year:'numeric', month:'short', day:'numeric', timeZone:'UTC'});
  const news = newsFor(language);
  const rows = news.map(item => {
    const chunks = records.find(record => record.id === item.id).titles[language];
    const title = Array.isArray(chunks) ? chunks.map(part => '<span class="copy-chunk">' + escapeHTML(part) + '</span>').join('') : escapeHTML(item.title);
    return '<li><a data-news-id="' + item.id + '" data-news-kind="' + item.kind + '" hreflang="' + language + '" href="' + prefix + item.path.slice(1) + '"><time datetime="' + item.date + '">' +
      escapeHTML(formatter.format(new Date(item.date))) + '</time><span class="content-news-text">' + title + ' <small data-news-unread hidden>' + unread +
      '</small></span><span class="content-news-arrow" aria-hidden="true">→</span></a></li>';
  });
  const remaining = rows.length > 3 ? '<details class="content-news-more"><summary>' + more + '</summary><ul>' + rows.slice(3).join('\n') + '</ul></details>' : '';
  const block = '<!-- CONTENT-NEWS:START --><link rel="stylesheet" data-mado-news-asset="content-news.css" href="' + prefix + 'content-news.css?v=' + assetVersion('content-news.css') + '">' +
    '<section id="content-news" class="content-news" aria-labelledby="content-news-title" data-news-baseline="' + newsBaseline.join(' ') + '">' +
    '<div class="content-news-inner"><div class="content-news-head"><h2 id="content-news-title">' + heading + '</h2></div>' +
    '<ul>' + rows.slice(0, 3).join('\n') + '</ul>' + remaining + '</div></section><script defer data-mado-news-asset="content-news.js" src="' + prefix + 'content-news.js?v=' + assetVersion('content-news.js') + '"></script><!-- CONTENT-NEWS:END -->';
  return withFeedLink.slice(0, at) + block + withFeedLink.slice(at);
}
