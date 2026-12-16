// 第五十四批（w3，2026-12-16）：GEMS Academy 的新標誌（業主選定 C＋D：「C 加 D 的掃光，用真字型定稿上線」）。
// ・徽章：祖母綠切工的八角單線框，中間的 G 是 Source Serif 4 的 G 描成的 path（tools/brand-g.mjs → brand-g.json），
//   16–32px 也清楚，字型還沒載入時不會跳動。
// ・字標：GEMS 是 Source Serif 4、ACADEMY 是 Libre Franklin 的大寫字距，都是頁面上的真文字，和標題走同一條 Google Fonts 連結
//   （layout.mjs 的 latinOf 會把這幾個字母算進子集）。
// ・D 的掃光：頁首與首屏的徽章載入時一道香檳金的光掃過切面一次（1.6 秒），滑鼠移到標誌上再掃一次；減少動態時不動。
//   樣式在 site.css「新標誌」那一段，重播的小 script 是 brandScript。
// 舊的 logo*.png、gem*.png 留在 src/brand，改回時把 layout.mjs、home.mjs 換回 <img> 即可。
import fs from 'node:fs';

const G = JSON.parse(fs.readFileSync(new URL('./brand-g.json', import.meta.url), 'utf8'));
const OUT = [[8, 0], [32, 0], [40, 8], [40, 40], [32, 48], [8, 48], [0, 40], [0, 8]];
const INN = [[11.5, 5.5], [28.5, 5.5], [34.5, 11.5], [34.5, 36.5], [28.5, 42.5], [11.5, 42.5], [5.5, 36.5], [5.5, 11.5]];
const PG = a => 'M' + a.map(p => p.join(' ')).join('L') + 'Z';
const STEPS = OUT.map((p, i) => `M${p[0]} ${p[1]}L${INN[i][0]} ${INN[i][1]}`).join('');
const r = n => +n.toFixed(3);
// G 放在八角框的中心（框 40×48，中心 20,24），高 h
const gAt = h => { const s = h / 100; return `<path class="gm__g" transform="translate(${r(20 - G.w * s / 2)} ${r(24 - h / 2)}) scale(${r(s)})" d="${G.d}"/>`; };

let n = 0;
// 掃光：遮罩裡一道漸層從左移到右，只露出香檳金的切面線
function shine(id) {
  return `<defs><linearGradient id="${id}g"><stop offset="0" stop-color="#000"/><stop offset=".38" stop-color="#000"/><stop offset=".5" stop-color="#fff"/><stop offset=".62" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="${id}m" maskUnits="userSpaceOnUse" x="-10" y="-10" width="80" height="80"><rect class="gm__sweep" x="-130" y="-10" width="120" height="80" fill="url(#${id}g)"/></mask></defs>
<g class="gm__shine" mask="url(#${id}m)"><g fill="none" stroke="#cdb88f" stroke-width="2.8" stroke-linejoin="round"><path d="${PG(OUT)}"/><path d="${PG(INN)}"/><path d="${STEPS}"/></g><path d="${PG(INN)}" fill="#cdb88f" fill-opacity=".22"/></g>`;
}
export function badge({ motion = false, sw = 1.6 } = {}) {
  const id = 'gm' + (++n);
  return `<svg class="gm__badge" viewBox="-2 -2 44 52" aria-hidden="true" focusable="false"><g class="gm__oct" stroke-width="${sw}"><path d="${PG(OUT)}"/><path d="${PG(INN)}"/><path class="gm__steps" d="${STEPS}" stroke-width="${r(sw * 0.7)}"/></g>${gAt(23)}${motion ? shine(id) : ''}</svg>`;
}
// row：徽章＋GEMS＋ACADEMY 一行（頁首、頁尾；手機頁首用 CSS 藏起 ACADEMY）。stack：徽章在上、字標在下（首頁首屏）
export function brandMark({ stack = false, motion = false } = {}) {
  return `<span class="gm ${stack ? 'gm--stack' : 'gm--row'}${motion ? ' gm--motion' : ''}">${badge({ motion, sw: stack ? 1.15 : 1.6 })}<span class="gm__word"><span class="gm__gems">GEMS</span> <span class="gm__acad">Academy</span></span></span>`;
}
// 滑鼠移到有掃光的標誌上：把同一段動畫倒回起點（跳過載入時的 0.6 秒延遲）再播一次。減少動態時沒有動畫，什麼都不做。沒有任何函式庫
export const brandScript = `<script>document.querySelectorAll('.gm--motion').forEach(function(m){var h=m.closest('a,[data-logo]')||m;h.addEventListener('mouseenter',function(){m.querySelectorAll('.gm__sweep').forEach(function(r){(r.getAnimations?r.getAnimations():[]).forEach(function(a){a.currentTime=600;a.play();});});});});</script>`;

// favicon 與 apple-touch-icon（tools/favicon.mjs 用）：白底八角框（深色分頁上也看得到 G）＋大一點的 G；detail 時多畫內框與階梯切面
export function iconSVG({ size = 64, detail = false, bg = false } = {}) {
  const sw = detail ? 1.4 : 3.2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-6 -2 52 52">${bg ? '<rect x="-6" y="-2" width="52" height="52" fill="#fff"/>' : ''}
<path d="${PG(OUT)}" fill="#fff" stroke="#12808a" stroke-width="${sw}" stroke-linejoin="round"/>${detail ? `<g fill="none" stroke="#12808a" stroke-linejoin="round"><path d="${PG(INN)}" stroke-width="1.1"/><path d="${STEPS}" stroke-width=".8" opacity=".7"/></g>` : ''}
<path fill="#201c20" transform="translate(${r(20 - G.w * (detail ? 0.25 : 0.3) / 2)} ${r(24 - (detail ? 12.5 : 15))}) scale(${detail ? 0.25 : 0.3})" d="${G.d}"/></svg>`;
}
