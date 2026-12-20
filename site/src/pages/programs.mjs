// Programs (/programs/): the menu's second item and the page its four columns lead from. Four groups only,
// each with one sentence, the grades it is for and a photograph (2026-12-10: the individual offerings are not
// listed). The copy and the groups live in src/content/pages/programs.mjs, which the menu reads too.
// 2026-12-19 重做：年級只在首屏那張圖。2026-12-20：四段改成同一個版型，首屏換照片。
import { esc, ph, img, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';
import { SUBJECT_ICON } from './admissions.mjs';

const SCALE = [5, 6, 7, 8, 9, 10, 11, 12];

// 課程 × 年級：一列一類，細線上的節點對齊上面的年級，整列可以點到下面那一段。螢幕閱讀器讀名稱加年級那一句。
function map(ctx) {
  const t = ctx.t.programs;
  return `<nav class="prog-map" aria-label="${esc(t.map.label)}">
        <div class="prog-map__head" aria-hidden="true">
          <div class="prog-map__stages">${t.map.stages.map(([k, n]) => `<span style="grid-column:span ${n}">${esc(k)}</span>`).join('')}</div>
          <div class="prog-map__nums">${SCALE.map(n => `<span>${n}</span>`).join('')}</div>
        </div>
        ${t.groups.map(g => `<a class="prog-map__row" href="#${g.id}">
          <span class="prog-map__k">${icon(g.id)}${esc(g.title)}</span>
          <span class="prog-map__t" aria-hidden="true">${SCALE.map(n => `<i${n < g.grades.from || n > g.grades.to ? '' : n === g.grades.from ? ' class="is-on is-from"' : n === g.grades.to ? ' class="is-on is-to"' : ' class="is-on"'}></i>`).join('')}</span>
          <span class="prog-map__g" aria-hidden="true">G${g.grades.from}–G${g.grades.to}</span>
          <span class="sr-only">${esc(g.grades.label)}</span>
        </a>`).join('\n        ')}
      </nav>`;
}

// 首屏：標題接年級圖，不放照片（業主 2026-12-20：「右邊直接拿掉圖片好了」）
function hero(ctx) {
  const t = ctx.t.programs;
  return `<section class="section section--flow bhero bhero--prog" aria-labelledby="hero-h">
    <div class="wrap">
      <div class="bhero__text">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.hero.kicker)}</p>
        <h1 id="hero-h">${ph(t.hero.h1)}</h1>
      </div>
    </div>
    <div class="wrap prog-map__wrap">
      ${map(ctx)}
    </div>
  </section>`;
}

const go = (ctx, g) => g.link ? `<p class="prog__go"><a class="link" href="${g.linkTo?.startsWith('#') ? ctx.href('') + g.linkTo : g.linkTo ? ctx.href(g.linkTo) : ctx.href(g.href) + (g.hash ? '#' + g.hash : '')}">${esc(g.link)}${arrow}</a></p>` : '';
const mark = k => SUBJECT_ICON[k] ? `<svg class="c-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SUBJECT_ICON[k]}</svg>` : icon(k);

// 四張照片的光線調成一組：偏冷的白光為準，藍塑膠、櫃內黃光和夕陽的橘色降一點飽和。只改色調，不改內容。
const TONE = {
  'prog-roots-mat': 'saturate(.82) brightness(1.06)',
  'prog-cabinet-drops': 'saturate(.72) brightness(1.02)',
  'board-pair-backs': 'saturate(.8)',
  'prog-dusk-classroom': 'saturate(.62) brightness(1.18) contrast(.95)',
};

// 2026-12-20 業主：「現在有點亂，沒有一致性」。四段共用同一個版型：一張直線邊的照片貼齊視窗一側、左右交替；
// 標題、說明、一排圖示、連結的順序、位置與尺寸都一樣。要改版型就改這裡，不要替某一段另外開樣式。
const group = (ctx, g) => `<section class="section section--flow prog" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="prog__photo" style="--at:${g.at || '50% 50%'}${TONE[g.photo] ? `;--tone:${TONE[g.photo]}` : ''}">${img(ctx, g.photo, { alt: g.alt, sizes: '(min-width:1024px) 50vw, 100vw' })}</div>
    <div class="wrap">
      <div class="prog__say">
        <div class="section-head prog__head"><h2 id="${g.id}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div>
        <div class="prog__more">
          <ul class="prog__way" style="--n:${g.list.length}">${g.list.map(([k, x]) => `<li>${mark(k)}<span>${ph(x)}</span></li>`).join('')}</ul>
          ${go(ctx, g)}
        </div>
      </div>
    </div>
  </section>`;

export function render(ctx) {
  const t = ctx.t.programs;
  const main = `<main id="top" class="page page--programs">
  ${hero(ctx)}

  ${t.groups.map(g => group(ctx, g)).join('\n\n  ')}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
