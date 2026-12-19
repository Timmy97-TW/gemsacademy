// 「怎麼到 GEMS」的地圖與樓層標示（/faq/#way）。第九十一批（2026-12-19 業主：「太 AI 了，重做，要做出高級感，簡約就好，blend 進整頁裡面」）：
// 第九十批的卡通插圖全部拿掉。地圖改成照真實比例的細線圖：道路是淡灰細線，文湖線一條香檳金，兩條步行路線是深青點線，GEMS 一個實心點。
// 沒有外框和底色，邊緣淡出（pages.css 的 .way__map）。線條資料在 way-geo.mjs（ops/faq/way/gen.py 產生）。
import { esc } from './h.mjs';
import { GEO as G } from './way-geo.mjs';

const T = (x, y, t, cls, a = 'start') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
// 一個定位點配一組記號與文字：內層 .wm-k 以定位點為中心縮放（倍率是 pages.css 的 --k），各尺寸的間距才會一致
const at = ([x, y], body) => `<g transform="translate(${x} ${y})"><g class="wm-k">${body}</g></g>`;
const road = (x, y, t, cls = '') => at([x, y], T(0, 0, esc(t), `wm-s${cls}`));
const station = (name, min) => `${esc(name)}<tspan class="wm-t" dx="10">${esc(min)}</tspan>`;
const STOP = '<circle r="4.500" fill="#fff" stroke="#4d6468" stroke-width="1.600"/>';
const EXIT = '<circle r="7" fill="#fff" stroke="#b0915a" stroke-width="2.400"/>';
const PARK = '<rect x="-21" y="-21" width="42" height="42" rx="11.500" fill="#2f6f9f" stroke="#fff" stroke-width="3"/><path d="M-5.500 11V-11H2.700a6.800 6.800 0 0 1 0 13.600H-5.500" fill="none" stroke="#fff" stroke-width="4.400" stroke-linecap="round" stroke-linejoin="round"/>';
// GEMS 的地標：品牌的寶石愛心（和首頁 logo 同一條描線），尖端指著門口，浮在一個柔和的影子上
const GEM = 'M135,226 L12,97 L56,45 L214,45 L258,97 L153,205 L88,138 C74,122 82,88 108,88 C121,88 130,95 134,103 C139,95 148,88 161,88 C186,88 194,120 178,138 L153,168';
const PIN = `<ellipse class="wm-sh" rx="21" ry="6.500" fill="url(#wm-shade)"/><g class="wm-gem"><g transform="translate(-57.400 -111) scale(.425)"><path d="M135 232L8 97L54 41H216L262 97Z" fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round"/><path d="M135 226L12 97L56 45H214L258 97Z" fill="url(#wm-face)"/><path d="M134 184L88 138C74 122 82 88 108 88C121 88 130 95 134 103C139 95 148 88 161 88C186 88 194 120 178 138Z" fill="#fff"/><path d="${GEM}" fill="none" stroke="#2aa3ab" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/></g></g>`;

// 兩條路線從路口到門口是同一段：只留一條畫，點線才不會疊成虛線；門口最後幾公尺的小彎也收掉（走向不變）
const LANE = 'L586 432L580 409L576 390';
const routeA = G.a.replace('L595 446L590 442', '').replace(`${LANE}L584 388`, LANE);
const routeB = G.b.replace(`${LANE}L584 388`, '');

export function wayMap(t) {
  const l = t.map, p = G.pts;
  return `<svg class="way-svg" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="${esc(l.alt)}">
  <defs><radialGradient id="wm-shade"><stop offset="0" stop-color="#0d5f6b" stop-opacity=".34"/><stop offset=".55" stop-color="#0d5f6b" stop-opacity=".15"/><stop offset="1" stop-color="#0d5f6b" stop-opacity="0"/></radialGradient><linearGradient id="wm-face" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#f3fbfa"/><stop offset="1" stop-color="#c6ebe8"/></linearGradient></defs>
  <path d="${G.lake}" fill="#e6f0f1" fill-rule="evenodd"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${G.minor}" stroke="#e9eeee" stroke-width="3"/><path d="${G.main}" stroke="#dde5e5" stroke-width="9"/>
  <path d="${G.rail}" stroke="#c9ad76" stroke-width="2.200"/>
  <path class="wm-route" d="${routeA}" stroke="#0d5f6b" stroke-width="3.600" stroke-dasharray=".1 9"/><path class="wm-route" d="${routeB}" stroke="#0d5f6b" stroke-width="3.600" stroke-dasharray=".1 9"/></g>
  ${road(62, 356, l.lake)}${road(180, 465, l.rd1)}${road(478, 590, l.rd2)}${road(742, 512, l.rd3)}${road(784, 288, l.rd4, ' wm-s--gold')}
  ${at(p.bus2, `<g class="wm-bus">${STOP}${T(14, 26, esc(l.bus2), 'wm-s')}</g>`)}
  ${at(p.p1, PARK + T(-32, 7.5, 'CITYLINK', 'wm-pl', 'end'))}${at(p.p2, PARK + T(-32, 7.5, esc(l.park2), 'wm-pl', 'end'))}
  ${at(p.neihu, EXIT + T(-20, 2, station(l.neihu, l.walk1), 'wm-l', 'end'))}${at(p.wende, EXIT + T(-2, 46, station(l.wende, l.walk2), 'wm-l'))}
  ${at(p.gems, PIN + T(-70, -57, 'GEMS', 'wm-g', 'end') + T(-70, -25, esc(l.no), 'wm-a', 'end'))}
  <g class="wm-scale"><path d="M792 742v-7h161v7" fill="none" stroke="#8a9a9c" stroke-width="1.300"/>${T(872, 727, '200 m', 'wm-s', 'middle')}</g>
</svg>`;
}
