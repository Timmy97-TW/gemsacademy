// 「怎麼到 GEMS」的兩張插圖（/faq/#way，第九十批，2026-12-19 業主：「做的可愛、貼心一些」，參考 iGEM 的會場地圖）。
// 地圖是示意圖，中間放大；路的走向、路口左右、站牌與停車場的相對位置照 OpenStreetMap，步行時間與出處在 content/pages/questions.mjs。
// 文字是 SVG text，大小由 pages.css 的 .way-l 控制（手機放大，次要的 .way-l--s 收起來）。
import { esc } from './h.mjs';

const tree = (x, y, s = 1, c = '#8fb98a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="8" width="6" height="16" rx="3" fill="#a98862"/><circle cy="-4" r="17" fill="${c}"/><circle cx="-6" cy="-9" r="5" fill="#fff" opacity=".28"/></g>`;
const L = (x, y, t, cls = '', a = 'middle') => `<text class="way-l ${cls}" x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const pill = (x, y, w, t, fill) => `<g class="way-pill" style="--c:${fill}"><rect x="${x - w / 2}" y="${y - 21}" width="${w}" height="42" rx="21" fill="${fill}"/><text class="way-l way-l--pill" x="${x}" y="${y + 8}" text-anchor="middle" fill="#fff">${esc(t)}</text></g>`;
const bus = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-25" y="-17" width="50" height="32" rx="8" fill="#e9a23b"/><rect x="-19" y="-11" width="11" height="11" rx="2.500" fill="#fff"/><rect x="-5" y="-11" width="11" height="11" rx="2.500" fill="#fff"/><rect x="9" y="-11" width="11" height="11" rx="2.500" fill="#fff"/><circle cx="-13" cy="16" r="5.500" fill="#27434c"/><circle cx="13" cy="16" r="5.500" fill="#27434c"/></g>`;
const park = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-19" y="-19" width="38" height="38" rx="10" fill="#3f78b5"/><path d="M-5 11V-10H3a6.500 6.500 0 0 1 0 13H-5" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const station = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-52" y="-30" width="104" height="54" rx="12" fill="#fff" stroke="#b98a4a" stroke-width="4"/><path d="M-60 -28Q0 -58 60 -28z" fill="#b98a4a"/><rect x="-38" y="-16" width="76" height="24" rx="7" fill="#b98a4a"/><g fill="#fff"><rect x="-31" y="-11" width="15" height="11" rx="2.500"/><rect x="-8" y="-11" width="15" height="11" rx="2.500"/><rect x="15" y="-11" width="15" height="11" rx="2.500"/></g></g>`;
const gem = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -10H16L26 2L0 26L-26 2z" fill="#7fd6cf" stroke="#0d5f6b" stroke-width="3" stroke-linejoin="round"/><path d="M-26 2H26M-8 2L0 26L8 2M-16 -10L-8 2L0 -10L8 2L16 -10" fill="none" stroke="#0d5f6b" stroke-width="2.200" stroke-linejoin="round"/></g>`;
const win = (x, y, on) => `<rect x="${x}" y="${y}" width="15" height="12" rx="2.500" fill="${on ? '#ffd773' : '#dcebed'}"/>`;

function tower(x, y) { // GEMS 這棟：2 樓和 9 樓亮著燈
  const rows = Array.from({ length: 9 }, (_, i) => 9 - i); // 9 → 1
  return `<g transform="translate(${x} ${y})"><ellipse cx="46" cy="6" rx="62" ry="10" fill="#1c3a42" opacity=".14"/><rect x="0" y="-196" width="92" height="200" rx="9" fill="#11808a"/><rect x="0" y="-196" width="18" height="200" rx="9" fill="#0d5f6b"/>
    ${rows.map((f, i) => f === 1 ? '' : [26, 46, 66].map(dx => win(dx, -184 + i * 20, f === 9 || f === 2)).join('')).join('')}
    <rect x="35" y="-22" width="30" height="26" rx="4" fill="#fff"/><path d="M50 -22V4" stroke="#11808a" stroke-width="2"/>${gem(46, -222, 1.05)}</g>`;
}

// 兩條路線與主要道路（示意座標）
const RAIL = 'M-20 634L120 632C250 630 330 622 430 566L650 428L900 262C1000 196 1080 120 1230 30';
export function wayMap(t) {
  const l = t.map;
  return `<svg class="way-svg" viewBox="0 0 1200 760" role="img" aria-label="${esc(l.alt)}" preserveAspectRatio="xMidYMid meet">
  
  <path d="M-10 396C60 352 190 360 250 410C300 452 270 520 190 540C110 560 20 556 -10 530z" fill="#b9dfe6"/><path d="M40 440q16 -10 32 0t32 0M150 486q14 -9 28 0t28 0M30 506q12 -8 24 0t24 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  <g class="way-duck"><path d="M112 462c0 14 11 21 26 21s26 -8 26 -20l-12 5c-5 -2 -8 -7 -8 -13a11 11 0 1 0 -21 3c-5 1 -11 2 -11 4z" fill="#fff"/><path d="M122 450l-12 4 11 5z" fill="#e9a23b"/><circle cx="130" cy="449" r="2.400" fill="#27434c"/></g>
  ${[[300, 372], [22, 590], [62, 356, .9], [1130, 400, .9], [900, 470, .85], [1150, 250, 1.1], [1010, 440], [900, 660, 1.1], [760, 690, .9], [560, 660], [620, 700, .85], [300, 120, .95], [200, 150, .8], [100, 180], [420, 80, .9], [860, 60, .8], [700, 620, .8], [1150, 560, .9]].map(a => tree(...a)).join('')}
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#d3dccf" stroke-width="44"><path d="M-20 318C120 292 330 262 496 204S700 90 786 -20L880 -260"/><path d="M-20 652L120 650C250 648 330 640 440 584L662 444L912 278C1012 212 1092 136 1242 46"/><path d="M440 584C410 640 398 700 396 790L392 1040"/><path d="M662 444C760 500 900 570 1220 650"/></g>
    <g stroke="#fff" stroke-width="36"><path d="M-20 318C120 292 330 262 496 204S700 90 786 -20L880 -260"/><path d="M-20 652L120 650C250 648 330 640 440 584L662 444L912 278C1012 212 1092 136 1242 46"/><path d="M440 584C410 640 398 700 396 790L392 1040"/><path d="M662 444C760 500 900 570 1220 650"/></g>
    <path d="M652 440C612 380 560 300 520 200" stroke="#ecd9a4" stroke-width="34"/><path d="M652 440C612 380 560 300 520 200" stroke="#fff6dc" stroke-width="26"/>
  </g>
  <g fill="none" stroke-linecap="round"><path d="${RAIL}" transform="translate(-6 -16)" stroke="#8a6431" stroke-width="13" opacity=".25"/><path d="${RAIL}" transform="translate(-6 -22)" stroke="#b98a4a" stroke-width="11"/><path d="${RAIL}" transform="translate(-6 -22)" stroke="#f1dfc0" stroke-width="3" stroke-dasharray="2 13"/></g>
  <g class="way-route" fill="none" stroke-linecap="round" stroke-width="8" stroke-dasharray="1 17"><path d="M976 232L676 442C650 452 626 420 600 372" stroke="#0d5f6b"/><path d="M296 648C366 636 412 618 452 590L636 470C640 440 616 400 596 366" stroke="#d9722e"/></g>
  <g class="way-train"><rect x="-44" y="-15" width="88" height="27" rx="10" fill="#fff" stroke="#b98a4a" stroke-width="4"/><g fill="#8ec9d4"><rect x="-34" y="-8" width="15" height="11" rx="2.500"/><rect x="-12" y="-8" width="15" height="11" rx="2.500"/><rect x="10" y="-8" width="15" height="11" rx="2.500"/></g></g>
  <g transform="translate(790 262)"><rect x="-50" y="-8" width="100" height="42" rx="6" fill="#fff"/><path d="M-58 -8L-48 -36H48L58 -8z" fill="#fff"/><path d="M-58 -8L-48 -36H-29L-35 -8zM-12 -8L-10 -36H10L12 -8zM35 -8L29 -36H48L58 -8z" fill="#e0725b"/><g><circle cx="-28" cy="16" r="9" fill="#e9a23b"/><circle cx="-8" cy="16" r="9" fill="#8fb98a"/><circle cx="12" cy="16" r="9" fill="#e0725b"/><circle cx="32" cy="16" r="9" fill="#f0c95a"/></g></g>
  ${tower(606, 366)}
  ${station(1010, 150)}${station(236, 612)}
  ${bus(470, 258)}${bus(806, 420)}
  ${park(388, 470)}${park(1120, 150)}
  ${L(790, 322, l.market, 'way-l--mk')}${L(990, 92, l.neihu, 'way-l--b')}${L(236, 562, l.wende, 'way-l--b')}
  ${pill(1000, 372, 186, l.walk1, '#0d5f6b')}${pill(352, 694, 186, l.walk2, '#d9722e')}
  ${L(430, 306, l.bus1, 'way-l--s')}${L(1120, 202, 'CITYLINK', 'way-l--s')}${L(388, 522, l.park2, 'way-l--s')}${L(806, 466, l.bus2, 'way-l--s')}
  ${L(330, 226, l.rd1, 'way-l--r')}${L(560, 560, l.rd2, 'way-l--r', 'start')}${L(900, 596, l.rd3, 'way-l--r')}${L(150, 396, l.lake, 'way-l--s')}
  <g class="way-here"><text class="way-l way-l--gems" x="716" y="166" text-anchor="start">GEMS</text><text class="way-l way-l--no" x="716" y="198" text-anchor="start">${esc(l.no)}</text></g>
</svg>`;
}

// 進門之後：電梯到 2 樓或 9 樓。大樓總樓層不寫，樓頂用雲蓋住。
export function wayLift(t) {
  const l = t.lift, F = [9, 8, 7, 6, 5, 4, 3, 2, 1], h = 52, top = 96;
  const y = f => top + F.indexOf(f) * h;
  return `<svg class="way-svg" viewBox="0 0 420 640" role="img" aria-label="${esc(l.alt)}">
  <rect width="420" height="640" fill="#dfecee"/>
  <g><rect x="76" y="56" width="268" height="${h * 9 + 44}" rx="14" fill="#11808a"/>
  ${F.map(f => { const on = f === 9 || f === 2; return `<rect x="90" y="${y(f)}" width="166" height="${h - 8}" rx="6" fill="${f === 1 ? '#fff' : on ? '#ffe39a' : '#2f929b'}"/>`; }).join('')}
  <rect x="268" y="${top}" width="62" height="${h * 9 - 8}" rx="8" fill="#0b4e58"/><path d="M299 ${top}V${top + h * 9 - 8}" stroke="#5fb3ba" stroke-width="2" stroke-dasharray="4 6"/></g>
  <g transform="translate(0 ${y(9)})"><path d="M104 36h96" stroke="#b98a4a" stroke-width="4" stroke-linecap="round"/><path d="M116 34l7 -16v-8h8v8l7 16z" fill="#8fd3cd" stroke="#0d5f6b" stroke-width="2" stroke-linejoin="round"/><path d="M154 34v-18h8v18z" fill="#f0a58f" stroke="#0d5f6b" stroke-width="2"/><circle cx="184" cy="25" r="8" fill="#fff" stroke="#0d5f6b" stroke-width="2"/></g>
  <g transform="translate(0 ${y(2)})"><rect x="106" y="8" width="44" height="20" rx="3" fill="#fff" stroke="#0d5f6b" stroke-width="2"/><path d="M112 21l8 -6 7 4 10 -7" fill="none" stroke="#d9722e" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/><path d="M162 37h48M168 37v-6h14v6M190 37v-9h13v9" fill="none" stroke="#0d5f6b" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/></g>
  <g class="way-cab"><rect x="274" y="0" width="50" height="${h - 10}" rx="6" fill="#fff"/><path d="M299 3V${h - 13}" stroke="#b7cfd2" stroke-width="2"/><g transform="translate(287 22)"><circle r="5.500" fill="#27434c"/><path d="M-7 17c0 -8 3 -11 7 -11s7 3 7 11z" fill="#e9a23b"/></g><g transform="translate(311 22)"><circle r="5.500" fill="#6b4a35"/><path d="M-7 17c0 -8 3 -11 7 -11s7 3 7 11z" fill="#11808a"/></g></g>
  <g transform="translate(0 ${y(1)})"><rect x="140" y="4" width="46" height="${h - 12}" rx="4" fill="#8ec9d4"/><path d="M163 4v${h - 12}" stroke="#fff" stroke-width="3"/><path d="M200 24h44m-11 -10l11 10 -11 10" fill="none" stroke="#d9722e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g fill="#fff"><circle cx="112" cy="52" r="28"/><circle cx="156" cy="40" r="36"/><circle cx="208" cy="46" r="31"/><circle cx="256" cy="38" r="35"/><circle cx="306" cy="52" r="29"/><rect x="88" y="50" width="244" height="31" rx="15"/></g>
  <path d="M0 ${top + h * 9 + 4}H420V640H0z" fill="#c9d9c2"/>${tree(38, top + h * 9 - 18, 1.2)}${tree(384, top + h * 9 - 16, 1.1)}
  <text class="way-l way-l--fl" x="66" y="${y(9) + 32}" text-anchor="end">${esc(l.f9)}</text><text class="way-l way-l--fl" x="66" y="${y(2) + 32}" text-anchor="end">${esc(l.f2)}</text>
</svg>`;
}
