// 「怎麼到 GEMS」的地圖與樓層標示（/faq/#way）。第九十一批（2026-12-19 業主：「太 AI 了，重做，要做出高級感，簡約就好，blend 進整頁裡面」）：
// 第九十批的卡通插圖全部拿掉。地圖改成照真實比例的細線圖：道路是淡灰細線，文湖線一條香檳金，兩條步行路線是深青點線，GEMS 一個實心點。
// 沒有外框和底色，邊緣淡出（pages.css 的 .way__map）。線條資料在 way-geo.mjs（ops/faq/way/gen.py 產生）。
import { esc } from './h.mjs';
import { GEO as G } from './way-geo.mjs';

const T = (x, y, t, cls, a = 'start') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const stop = ([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#fff" stroke="#4d6468" stroke-width="1.600"/>`;
const pk = ([x, y]) => `<g class="wm-pk" transform="translate(${x} ${y})"><rect x="-19" y="-19" width="38" height="38" rx="11" fill="#2f6f9f" stroke="#fff" stroke-width="3"/><path d="M-5 10V-10H2.500a6.200 6.200 0 0 1 0 12.400H-5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// GEMS 的地標：品牌的寶石愛心（和首頁 logo 同一條描線），尖端指著門口，輕輕上下浮
const GEM = 'M135,226 L12,97 L56,45 L214,45 L258,97 L153,205 L88,138 C74,122 82,88 108,88 C121,88 130,95 134,103 C139,95 148,88 161,88 C186,88 194,120 178,138 L153,168';
const gem = ([x, y]) => `<g transform="translate(${x} ${y})"><ellipse class="wm-sh" rx="17" ry="5" fill="#0d5f6b" opacity=".2"/><g class="wm-gem"><g transform="translate(-57.400 -99) scale(.425)"><path d="M135 232L8 97L54 41H216L262 97Z" fill="#fff" stroke="#fff" stroke-width="30" stroke-linejoin="round"/><path d="M135 226L12 97L56 45H214L258 97Z" fill="#e3f5f3"/><path d="M134 184L88 138C74 122 82 88 108 88C121 88 130 95 134 103C139 95 148 88 161 88C186 88 194 120 178 138Z" fill="#fff"/><path d="${GEM}" fill="none" stroke="#2aa3ab" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>`;
const exit = ([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#b0915a" stroke-width="2.400"/>`;

export function wayMap(t) {
  const l = t.map, p = G.pts;
  return `<svg class="way-svg" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="${esc(l.alt)}">
  <path d="${G.lake}" fill="#e6f0f1" fill-rule="evenodd"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${G.minor}" stroke="#e9eeee" stroke-width="3"/><path d="${G.main}" stroke="#dde5e5" stroke-width="9"/>
  <path d="${G.rail}" stroke="#c9ad76" stroke-width="2.200"/>
  <path class="wm-route" d="${G.a}" stroke="#0d5f6b" stroke-width="3.600" stroke-dasharray=".1 9"/><path class="wm-route" d="${G.b}" stroke="#0d5f6b" stroke-width="3.600" stroke-dasharray=".1 9"/></g>
  ${T(62, 356, l.lake, 'wm-s')}${T(300, 400, l.rd1, 'wm-s')}${T(478, 590, l.rd2, 'wm-s')}${T(742, 512, l.rd3, 'wm-s')}${T(640, 300, l.rd4, 'wm-s wm-s--gold')}
  ${stop(p.bus1)}${stop(p.bus2)}${T(p.bus2[0] + 14, p.bus2[1] + 26, l.bus2, 'wm-s')}
  ${pk(p.p1)}${T(p.p1[0] - 30, p.p1[1] - 2, 'CITYLINK', 'wm-pl', 'end')}${pk(p.p2)}${T(p.p2[0] - 30, p.p2[1] + 7, l.park2, 'wm-pl', 'end')}
  ${exit(p.neihu)}${T(p.neihu[0] - 20, p.neihu[1] - 30, l.neihu, 'wm-l wm-up', 'end')}${T(p.neihu[0] - 20, p.neihu[1] - 4, l.walk1, 'wm-t', 'end')}
  ${exit(p.wende)}${T(p.wende[0] - 62, p.wende[1] + 50, l.wende, 'wm-l wm-dn')}${T(p.wende[0] - 62, p.wende[1] + 76, l.walk2, 'wm-t wm-dn2')}
  ${gem(p.gems)}${T(p.gems[0] - 68, p.gems[1] - 40, 'GEMS', 'wm-g', 'end')}${T(p.gems[0] - 68, p.gems[1] - 14, l.no, 'wm-a', 'end')}
  <g class="wm-scale"><path d="M792 742v-7h161v7" fill="none" stroke="#8a9a9c" stroke-width="1.300"/>${T(872, 728, '200 m', 'wm-s', 'middle')}</g>
</svg>`;
}
