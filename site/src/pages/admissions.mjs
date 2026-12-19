// 升學與競賽成果（/admissions/）：一面校徽牆（錄取學校），和按學科分組的獎項清單（國際學科競賽）。字很少。
// 文案與規則在 src/content/pages/admissions.mjs：競賽只寫學科、獎項等級與年份，不寫比賽名稱與比例。
// 校徽：src/static/crests/<slug>.svg|png|webp 有檔案就用，沒有就畫一面盾牌放縮寫。
// 獎項不畫獎狀、獎牌與緞帶（2026-12-11 業主指示）。
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { esc, ph } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const CRESTS = fileURLToPath(new URL('../static/crests/', import.meta.url));
const crestFile = slug => ['svg', 'png', 'webp'].map(e => `${slug}.${e}`).find(f => fs.existsSync(CRESTS + f));
const SHIELD = 'M6 4h60v34c0 20-13 32-30 38C19 70 6 58 6 38z';
export function crest(ctx, s) {
  const f = crestFile(s.slug);
  if (f) return `<img class="adm-crest" src="${ctx.rel}crests/${f}" alt="" width="88" height="96" loading="lazy" decoding="async">`;
  const size = s.abbr.length > 3 ? 15 : s.abbr.length > 2 ? 18 : s.abbr.length > 1 ? 22 : 30;
  return `<svg class="adm-crest" viewBox="0 0 72 80" aria-hidden="true"><path class="adm-crest__f" d="${SHIELD}"/><path class="adm-crest__l" d="M11 9h50v29c0 17-11 27-25 32C22 65 11 55 11 38z"/><text x="36" y="${38 + size / 3}" text-anchor="middle" font-size="${size}">${esc(s.abbr)}</text></svg>`;
}

// 首屏就是校徽牆（2026-12-19）：標題置中，下面 9 × 3 一面牆，23 所美國接 4 所英國剛好排滿三排。
// 兩組的標題各是一條細線中間放字；電腦版英國那一條壓在第三排右邊四所的上方（pages.css 的 .adm-wall）。
function schools(ctx) {
  const t = ctx.t.admissions; const a = t.adm;
  const item = s => `<li>${crest(ctx, s)}<span class="adm-school__n" lang="en">${esc(s.name)}</span>${s.sub ? `<span class="adm-school__s">${esc(s.sub).replace(/^加州大學(?=.)/, '$&<wbr>').replace(/(?<=.{6})大學$/, '<wbr>$&')}</span>` : ''}</li>`;
  return `<section class="section section--flow adm-first" id="${a.id}" aria-labelledby="adm-h">
    <div class="wrap">
      <header class="adm-first__head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="adm-h">${ph(t.h1)}</h1>
        <p class="t-lead">${ph(a.p)}</p>
      </header>
      <div class="adm-wall">
        ${a.groups.map(g => `<div class="adm-group adm-group--${g.key}">
          <h2 class="adm-group__h"><span>${esc(g.h3)}<small>${esc(g.count)}</small></span></h2>
          <ul>
            ${g.items.map(item).join('\n            ')}
          </ul>
        </div>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

// 四個學科的細線圖示。這一頁不用，課程頁（programs.mjs）還在引用。自己畫的，不需要標授權。
const LINE = 'fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"';
const FACE = 'fill="currentColor" fill-opacity=".14" stroke="none"';
export const SUBJECT_ICON = {
  // 生物：DNA 雙股螺旋，兩股交叉處中間那一段填淡色，四條鹼基對
  bio: `<path ${FACE} d="M12 7.5C14.5 8.5 17 9.5 17 12C17 14.5 14.5 15.5 12 16.5C9.5 15.5 7 14.5 7 12C7 9.5 9.5 8.5 12 7.5Z"/>`
    + `<path ${LINE} d="M7 3C7 5.5 9.5 6.5 12 7.5C14.5 8.5 17 9.5 17 12C17 14.5 14.5 15.5 12 16.5C9.5 17.5 7 18.5 7 21M17 3C17 5.5 14.5 6.5 12 7.5C9.5 8.5 7 9.5 7 12C7 14.5 9.5 15.5 12 16.5C14.5 17.5 17 18.5 17 21M8.6 5.8h6.8M8.6 9.2h6.8M8.6 14.8h6.8M8.6 18.2h6.8"/>`,
  // 物理：單擺。上面一條支架，實線是擺繩和擺錘（淡色面），虛線是擺到另一邊的位置。
  // 第四十四批（w3-2）：第一版三條交叉橢圓像 React 標誌；試過波耳模型（同心圓＋電子），34px 下電子太小，看起來像靶，改成單擺。
  phy: `<circle cx="17.42" cy="18.56" r="2.6" ${FACE}/>`
    + `<path ${LINE} d="M6 3.5h12M12 3.5L16.54 16.11"/><circle cx="17.42" cy="18.56" r="2.6" ${LINE}/>`
    + `<g ${LINE} stroke-dasharray="1.5 2.5" opacity=".55"><path d="M12 3.5L7.46 16.11"/><circle cx="6.58" cy="18.56" r="2.6"/></g>`,
  // 化學：錐形瓶，下面裝了淡色的液體
  chem: `<path ${FACE} d="M7.24 14H16.76L19.4 18.6A1.6 1.6 0 0 1 18 21H6A1.6 1.6 0 0 1 4.6 18.6Z"/>`
    + `<path ${LINE} d="M9 3h6M10 3v6.2L4.6 18.6A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.4-2.4L14 9.2V3M7.24 14h9.52M11 17.6h.01"/>`,
  // 經濟：座標軸上一條往上走的折線，線下面填淡色
  econ: `<path ${FACE} d="M6.5 16.5L10.5 12L13.5 14.5L19.5 7.5V20.5H6.5Z"/>`
    + `<path ${LINE} d="M3.5 3.5v17h17M6.5 16.5l4-4.5 3 2.5 6-7M16.5 7.5h3v3"/>`,
};

// 獎項（2026-12-19）：四科四欄，每欄一條細線起頭，獎名在左、年份靠右。沒有圖示、卡片與底色。
function awards(ctx) {
  const t = ctx.t.admissions.comp;
  return `<section class="section section--flow adm-awards" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      <header class="adm-awards__head">
        <h2 id="${t.id}-h">${ph(t.h2)}</h2>
        <p>${esc(t.p2)}</p>
      </header>
      <div class="adm-aws">
        ${t.groups.map(g => `<div class="adm-aw">
          <h3>${esc(g.h3)}</h3>
          <ul>
            ${g.items.map(a => `<li><span class="adm-aw__t"><span class="adm-aw__n" lang="en">${esc(a.name)}</span>${a.sub ? `<span class="adm-aw__s">${esc(a.sub)}</span>` : ''}</span><span class="adm-aw__y">${esc(a.year)}</span></li>`).join('\n            ')}
          </ul>
        </div>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.admissions;
  const main = `<main id="top" class="page page--adm">
  ${schools(ctx)}

  ${awards(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
