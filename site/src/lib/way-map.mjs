// 「怎麼到 GEMS」的地圖與樓層標示（/faq/#way）。第九十一批（2026-12-19 業主：「太 AI 了，重做，要做出高級感，簡約就好，blend 進整頁裡面」）：
// 第九十批的卡通插圖全部拿掉。地圖改成照真實比例的細線圖：道路是淡灰細線，文湖線一條香檳金，兩條步行路線是深青點線，GEMS 一個實心點。
// 沒有外框和底色，邊緣淡出（pages.css 的 .way__map）。線條資料在 way-geo.mjs（ops/faq/way/gen.py 產生）。
import { esc } from './h.mjs';
import { GEO as G } from './way-geo.mjs';

const T = (x, y, t, cls, a = 'start') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const stop = ([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#fff" stroke="#4d6468" stroke-width="1.600"/>`;
const pk = ([x, y]) => `<g class="wm-pk" transform="translate(${x} ${y})"><circle r="11" fill="#fff" stroke="#4d6468" stroke-width="1.300"/><text class="wm-p" y="5" text-anchor="middle">P</text></g>`;
const exit = ([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#b0915a" stroke-width="2.400"/>`;

export function wayMap(t) {
  const l = t.map, p = G.pts;
  return `<svg class="way-svg" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="${esc(l.alt)}">
  <path d="${G.lake}" fill="#e6f0f1" fill-rule="evenodd"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${G.minor}" stroke="#e9eeee" stroke-width="3"/><path d="${G.main}" stroke="#dde5e5" stroke-width="9"/>
  <path d="${G.rail}" stroke="#c9ad76" stroke-width="2.200"/>
  <path class="wm-route" d="${G.a}" stroke="#0d5f6b" stroke-width="3.600" stroke-dasharray=".1 9"/><path class="wm-route" d="${G.b}" stroke="#0d5f6b" stroke-width="3.600" stroke-dasharray=".1 9"/></g>
  ${T(62, 356, l.lake, 'wm-s')}${T(330, 286, l.rd1, 'wm-s')}${T(478, 590, l.rd2, 'wm-s')}${T(742, 512, l.rd3, 'wm-s')}${T(688, 262, l.rd4, 'wm-s wm-s--gold')}
  ${stop(p.bus1)}${T(p.bus1[0] - 12, p.bus1[1] - 8, l.bus1, 'wm-s', 'end')}${stop(p.bus2)}${T(p.bus2[0] + 14, p.bus2[1] + 26, l.bus2, 'wm-s')}
  ${pk(p.p1)}${T(p.p1[0] - 18, p.p1[1] + 6, 'CITYLINK', 'wm-s', 'end')}${pk(p.p2)}${T(p.p2[0] - 18, p.p2[1] + 6, l.park2, 'wm-s', 'end')}
  ${exit(p.neihu)}${T(p.neihu[0] - 20, p.neihu[1] - 30, l.neihu, 'wm-l wm-up', 'end')}${T(p.neihu[0] - 20, p.neihu[1] - 4, l.walk1, 'wm-t', 'end')}
  ${exit(p.wende)}${T(p.wende[0] - 62, p.wende[1] + 50, l.wende, 'wm-l wm-dn')}${T(p.wende[0] - 62, p.wende[1] + 76, l.walk2, 'wm-t wm-dn2')}
  <g transform="translate(${p.gems[0]} ${p.gems[1]})"><circle class="wm-pulse" r="11" fill="none" stroke="#0d5f6b" stroke-width="1.500"/><circle r="11" fill="#0d5f6b" stroke="#fff" stroke-width="3"/></g>
  ${T(p.gems[0] - 26, p.gems[1] - 6, 'GEMS', 'wm-g', 'end')}${T(p.gems[0] - 26, p.gems[1] + 20, l.no, 'wm-a', 'end')}
  <g class="wm-scale"><path d="M792 742v-7h161v7" fill="none" stroke="#8a9a9c" stroke-width="1.300"/>${T(872, 728, '200 m', 'wm-s', 'middle')}</g>
</svg>`;
}

// 進門之後：一條細線九格，2 樓與 9 樓是實心點，1 樓是入口。總樓層不寫，線往上淡出。
export function wayFloors(t) {
  const l = t.lift, y = f => 150 - (f - 1) * 15;
  return `<svg class="way-floors" viewBox="0 0 96 172" role="img" aria-label="${esc(l.alt)}">
  <defs><linearGradient id="wf" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="4"><stop offset=".86" stop-color="#b7c5c6"/><stop offset="1" stop-color="#b7c5c6" stop-opacity="0"/></linearGradient></defs>
  <path d="M14 150V4" stroke="url(#wf)" stroke-width="1.300"/>
  ${[3, 4, 5, 6, 7, 8].map(f => `<path d="M10 ${y(f)}h8" stroke="#b7c5c6" stroke-width="1.300"/>`).join('')}
  <circle cx="14" cy="${y(1)}" r="4.500" fill="#fff" stroke="#4d6468" stroke-width="1.500"/><text class="wf-s" x="30" y="${y(1) + 4.500}">${esc(l.f1)}</text>
  ${[[2, l.f2], [9, l.f9]].map(([f, s]) => `<circle cx="14" cy="${y(f)}" r="5.500" fill="#0d5f6b"/><text class="wf-b" x="30" y="${y(f) + 5}">${esc(s)}</text>`).join('')}
</svg>`;
}
