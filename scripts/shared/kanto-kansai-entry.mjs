import fs from 'node:fs';
import path from 'node:path';
import {parse} from 'parse5';
import {languages, stripEdition} from './locales.mjs';

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Keep this reviewed copy out of the host page's utility translation pass.
export function stripKantoKansaiZukanCard(html) {
  return html.replace(/<!-- KANTO-KANSAI:START -->[\s\S]*?<!-- KANTO-KANSAI:END -->/g, '');
}

export function withKantoKansaiZukanCard(html, file, root) {
  if (stripEdition(file) !== 'zukan.html') return html;
  const lang = languages.find(value => value !== 'ja' && file.startsWith(value + '/')) || 'ja';
  const source = path.join(root, 'data/kanto-kansai', lang + '.json');
  if (!fs.existsSync(source)) return html;
  const {entry} = JSON.parse(fs.readFileSync(source, 'utf8'));
  if (!entry?.label || !entry?.title || !entry?.note) throw Error(`Kanto-Kansai catalogue copy missing: ${lang}`);
  html = stripKantoKansaiZukanCard(html);
  const base = html.match(/<base\b[^>]*href=(["'])(.*?)\1/i)?.[2] || '.';
  const depth = new URL(base, 'https://www.michikusa-travel.com/' + file).pathname.split('/').filter(Boolean).length;
  const prefix = '../'.repeat(depth);
  const route = `${lang === 'ja' ? '' : lang + '/'}kanto-kansai.html`;
  const card = `<!-- KANTO-KANSAI:START --><a class="journey-intent-card journey-intent-cloudy" href="${prefix}${route}" hreflang="${lang}" data-cta-track="zukan_theme_click" data-cta-id="kanto_kansai"><img src="${prefix}images/kanto-kansai/hero-fujikawa.webp" alt="" loading="lazy" decoding="async"><span class="journey-intent-copy"><small>${escapeHTML(entry.label)}</small><strong>${escapeHTML(entry.title)}</strong><span>${escapeHTML(entry.note)}</span></span></a><!-- KANTO-KANSAI:END -->`;
  const document = parse(html, {sourceCodeLocationInfo: true});
  const findGrid = node => node.attrs?.some(a => a.name === 'class' && a.value.split(/\s+/).includes('journey-intent-grid')) ? node : (node.childNodes || []).map(findGrid).find(Boolean);
  const offset = findGrid(document)?.sourceCodeLocation?.endTag?.startOffset;
  if (offset === undefined) throw Error(`Kanto-Kansai catalogue grid missing: ${file}`);
  return html.slice(0, offset) + card + html.slice(offset);
}
