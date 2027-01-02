// Route map and schematic figures for the Jomon and Yayoi feature.
// The line and the stations come from track.js; each site is marked at the nearest point of the line.
const radians = Math.PI / 180;
const round = value => Math.round(value * 10) / 10;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));

// The same line is drawn at two sizes. stations: label offset from the station; photos: centre of each round photo.
const WIDE = {
  className: 'is-pc', width: 900, height: 345, longitude: 135.13, scale: 183, latitude: 35.95, top: 2, dot: 5.5, large: 4.5, small: 2.6, letter: 6.6, fuji: 1, fujiLabel: true,
  stations: {Tokyo: [4, -13], 'Shin-Yokohama': [34, 16], Shizuoka: [24, 22], Hamamatsu: [26, 22], Nagoya: [36, -4], Kyoto: [2, -14], 'Shin-Osaka': [-34, 20]},
  photos: {omori: [752, 46], kikuna: [800, 212], toro: [566, 92], shijimizuka: [492, 168], asahi: [372, 62], oiwayama: [250, 240], ama: [58, 140], miyahara: [146, 276]},
};
const NARROW = {
  className: 'is-sp', width: 330, height: 236, longitude: 135.24, scale: 69, latitude: 35.68, top: 62, dot: 4, large: 3.4, small: 1.8, letter: 6.8, fuji: 0.5, fujiLabel: false,
  stations: {Tokyo: [-1, -9], Shizuoka: [16, 13], Hamamatsu: [-20, -8], Nagoya: [25, -1], Kyoto: [-12, -6], 'Shin-Osaka': [5, 16]},
  photos: {omori: [258, 34], kikuna: [292, 190], toro: [186, 34], shijimizuka: [216, 190], asahi: [114, 34], oiwayama: [140, 190], ama: [36, 34], miyahara: [64, 190]},
};

export function routeMap({track, chapters, stations, fuji}) {
  const points = [...track.matchAll(/\[\s*(3\d\.\d+),\s*(13\d\.\d+)(?:,\s*"([^"]+)")?\s*\]/g)];
  if (points.length < 100) throw Error('Route geometry not found in track.js');
  const length = {};
  function draw(size) {
    const scaleY = size.scale / Math.cos(35.2 * radians);
    const x = longitude => (longitude - size.longitude) * size.scale;
    const y = latitude => (size.latitude - latitude) * scaleY + size.top;
    const line = points.map(([, latitude, longitude, station]) => ({x: x(+longitude), y: y(+latitude), station}));
    let distance = 0;
    line.forEach((point, i) => {
      if (i) distance += Math.hypot(point.x - line[i - 1].x, point.y - line[i - 1].y);
      point.distance = distance;
    });
    const nearest = ([latitude, longitude]) => line.reduce((best, point) => {
      const gap = Math.hypot(point.x - x(longitude), point.y - y(latitude));
      return gap < best.gap ? {gap, point} : best;
    }, {gap: Infinity}).point;
    const marks = Object.fromEntries(chapters.map(({id, site}) => [id, nearest(site)]));
    for (const {id} of chapters) length[id] = round(marks[id].distance / distance * 1000);
    const d = 'M' + line.map(point => round(point.x) + ' ' + round(point.y)).join('L');
    const fx = x(138.7274), fy = y(35.3606);
    const f = (dx, dy) => `${round(fx + dx * size.fuji)} ${round(fy + dy * size.fuji)}`;
    const stops = line.filter(point => point.station).map(point => {
      const offset = size.stations[point.station];
      const circle = `<circle cx="${round(point.x)}" cy="${round(point.y)}" r="${offset ? size.large : size.small}" stroke-width="${round(offset ? size.large / 2.3 : size.small / 1.9)}"/>`;
      if (!offset) return circle;
      if (!stations[point.station]) throw Error('Missing station name: ' + point.station);
      const name = stations[point.station];
      // Long Latin names stay inside the map.
      const half = [...name.replace(/\p{M}/gu, '')].length * (/[a-z\u0e00-\u0e7f]/i.test(name) ? size.letter : 12) / 2 + 3;
      const centre = Math.min(size.width - half, Math.max(half, point.x + offset[0]));
      return circle + `<text x="${round(centre)}" y="${round(point.y + offset[1])}" text-anchor="middle">${esc(stations[point.station])}</text>`;
    }).join('');
    const leads = chapters.map(({id}, i) => `<path d="M${round(marks[id].x)} ${round(marks[id].y)}L${size.photos[id].join(' ')}" data-lead="${id}"${i ? '' : ' class="is-on"'}/>`).join('');
    const dots = chapters.map(({id}, i) => `<circle cx="${round(marks[id].x)}" cy="${round(marks[id].y)}" r="${size.dot}" data-dot="${id}"${i ? '' : ' class="is-on"'}/>`).join('');
    const label = size.fujiLabel ? `<text x="${round(fx)}" y="${round(fy + 33)}" text-anchor="middle" class="jy-fuji-label">${esc(fuji)}</text>` : '';
    return `<svg class="jy-map-svg ${size.className}" viewBox="0 0 ${size.width} ${size.height}" aria-hidden="true"><path class="jy-fuji" d="M${f(-34, 18)}L${f(-8, -14)}L${f(8, -14)}L${f(34, 18)}Z"/><path class="jy-snow" d="M${f(-15, -5)}L${f(-8, -14)}L${f(8, -14)}L${f(15, -5)}L${f(6, -8)}L${f(0, -3)}L${f(-6, -8)}Z"/>${label}<g class="jy-leads">${leads}</g><path class="jy-line-base" d="${d}"/><path class="jy-line-on" d="${d}" pathLength="1000" stroke-dasharray="${length[chapters[0].id]} 2000"/><g class="jy-stations">${stops}</g><g class="jy-dots">${dots}</g></svg>`;
  }
  const svg = draw(WIDE) + draw(NARROW);
  const percent = (size, id) => size.photos[id].map((value, i) => round(value / (i ? size.height : size.width) * 100) + '%');
  const position = Object.fromEntries(chapters.map(({id}) => {
    const wide = percent(WIDE, id), narrow = percent(NARROW, id);
    return [id, `--x:${wide[0]};--y:${wide[1]};--mx:${narrow[0]};--my:${narrow[1]}`];
  }));
  return {svg, length, position};
}

// Schematics drawn from the cited descriptions only: direction and order, not scale or terrain.
const FONT = `font-family="'Yu Gothic','Meiryo',sans-serif"`;
function label(x, y, text, size) {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="#183833">${esc(text)}</text>`;
}
const house = (x, y) => `<path d="M${x - 13} ${y + 9}L${x} ${y - 12}L${x + 13} ${y + 9}Z" fill="#8a6b47"/>`;
export function diagram(kind, text, compact) {
  const size = compact ? 14 : 12;
  const t = (x, y, value) => label(x, y, value, size);
  if (kind === 'inlet') return `<svg viewBox="0 0 400 225" role="img" aria-label="${esc(text.aria)}" ${FONT}><path d="M0 84C36 82 58 100 82 150H232C256 120 268 70 300 64H400V225H0Z" fill="#c9b48c"/><path d="M69 124C74 132 78 142 82 150H232C240 141 246 131 251 124Z" fill="#7fb0bd"/><path d="M69 124H251" stroke="#3f7f90" stroke-width="2"/><ellipse cx="322" cy="64" rx="22" ry="6" fill="#fffefa" stroke="#99482c" stroke-width="1.5"/><path d="M240 112C254 96 262 76 290 54" fill="none" stroke="#99482c" stroke-width="2" stroke-dasharray="4 4"/>${t(160, 112, text.inlet)}${t(160, 176, text.low)}${t(322, 46, text.mound)}${t(338, 100, text.hill)}${t(38, 112, text.west)}</svg>`;
  if (kind !== 'village') throw Error('Unknown diagram: ' + kind);
  let rice = '';
  for (let column = 0; column < 4; column++) for (let row = 0; row < 2; row++) {
    rice += `<rect x="${128 + column * 37}" y="${204 + row * 23}" width="33" height="19" fill="#a9c48a" stroke="#6c8a52"/>`;
  }
  return `<svg viewBox="0 0 400 290" role="img" aria-label="${esc(text.aria)}" ${FONT}><path d="M0 46L46 16L92 40L150 10L214 42L276 14L330 40L400 18V54H0Z" fill="#9db39d"/>${t(200, 48, text.mountains)}<ellipse cx="200" cy="124" rx="82" ry="48" fill="#eadfc4" stroke="#5f9aaa" stroke-width="7"/>${house(162, 120)}${house(200, 106)}${house(238, 120)}${t(200, 148, text.houses)}<rect x="10" y="98" width="92" height="52" rx="8" fill="#d8cdb9"/>${t(56, 129, text.westGraves)}<rect x="298" y="98" width="92" height="52" rx="8" fill="#d8cdb9"/>${t(344, 129, text.eastGraves)}<path d="M104 192H296" stroke="#5f9aaa" stroke-width="5"/>${t(344, 197, text.canal)}${rice}${t(344, 231, text.paddies)}${t(200, 276, text.river)}</svg>`;
}
