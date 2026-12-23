// Programs (/programs/): the menu's second item and the page its four columns lead from. Four groups only,
// each with one sentence, the grades it is for and a photograph (2026-12-10: the individual offerings are not
// listed). The copy and the groups live in src/content/pages/programs.mjs, which the menu reads too.
// 2026-12-19 重做：年級只在首屏那張圖。2026-12-23：下面四塊重新設計。
import { esc, ph, img, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';
import { NAV_SCRIPT } from './igem.mjs';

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

const go = (ctx, g) => `<p class="pgm__go"><a class="link" href="${g.linkTo?.startsWith('#') ? ctx.href('') + g.linkTo : g.linkTo ? ctx.href(g.linkTo) : ctx.href(g.href) + (g.hash ? '#' + g.hash : '')}">${esc(g.link)}${arrow}</a></p>`;

// 2026-12-23 重新設計（業主：「下面的那四塊太難看，幫我重新設計」）。一主三從：
// 研究與專題是一整幅深色場景，四個步驟沿用年級圖的線與節點；實驗、競賽、升學三類排成一列，直幅照片同高，
// 標題、說明、連結各自對齊。
const lead = (ctx, g) => `<section class="section section--flow pgm-lead" id="${g.id}" data-ig-dark aria-labelledby="${g.id}-h">
    <div class="pgm-lead__photo">${img(ctx, g.photo, { alt: g.alt, sizes: '(min-width:1024px) 64vw, 100vw', lqip: false })}</div>
    <div class="wrap">
      <div class="pgm-lead__say">
        <h2 id="${g.id}-h">${ph(g.h2)}</h2>
        <p class="pgm__p">${ph(g.p)}</p>
        <ol class="pgm-lead__steps" style="--n:${g.list.length}">${g.list.map(x => `<li>${ph(x)}</li>`).join('')}</ol>
        ${go(ctx, g)}
      </div>
    </div>
  </section>`;

const one = (ctx, g) => `<section class="pgm" id="${g.id}" aria-labelledby="${g.id}-h">
        <div class="pgm__photo" style="--at:${g.at || '50% 50%'}${g.tone ? `;--tone:${g.tone}` : ''}">${img(ctx, g.photo, { alt: g.alt, sizes: '(min-width:1440px) 411px, (min-width:720px) 30vw, 100vw' })}</div>
        <h2 id="${g.id}-h">${ph(g.h2)}</h2>
        <p class="pgm__p">${ph(g.p)}</p>
        ${go(ctx, g)}
      </section>`;

// 學科與考試（業主 2026-12-23：「每個學科課程或考試，都幫我找一些 icon visual」）：三類底下的項目集中成兩列，
// 每項一件立體物件（業主同日：「做的更有質感和 impressive」；英文不用字母）。桌機一列八格，實驗 3＋競賽 5、考試 3＋學科 5。
const subjects = (ctx, groups) => `<div class="section section--flow pgm-art">
    <div class="wrap">
      ${groups.flatMap(g => g.kinds).map(([h, items]) => `<section class="pgm-kind" style="--n:${items.length}">
        <h3>${esc(h)}</h3>
        <ul>${items.map(([k, name]) => `<li><img src="${ctx.rel}brand/subjects/${k}.webp" alt="" width="440" height="440" loading="lazy" decoding="async"><span>${esc(name)}</span></li>`).join('')}</ul>
      </section>`).join('\n      ')}
    </div>
  </div>`;

export function render(ctx) {
  const t = ctx.t.programs, [first, ...rest] = t.groups;
  const main = `<main id="top" class="page page--programs">
  ${hero(ctx)}

  ${lead(ctx, first)}

  <div class="section section--flow pgm-three">
    <div class="wrap">
      ${rest.map(g => one(ctx, g)).join('\n      ')}
    </div>
  </div>

  ${subjects(ctx, rest)}
</main>
${NAV_SCRIPT}`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
