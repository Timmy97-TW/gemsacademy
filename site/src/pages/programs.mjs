// Programs (/programs/): the menu's second item and the page its four columns lead from. Four groups only,
// each with one sentence, the grades it is for and a photograph (2026-12-10: the individual offerings are not
// listed). The copy and the groups live in src/content/pages/programs.mjs, which the menu reads too.
// 2026-12-19 重做：首屏照片融進淺底，年級只在首屏那張圖；四段各有構圖（階梯、深色融入、照片跨過交界、夕陽融入），底色連續漸層。
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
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

// 首屏：共用的 .bhero，照片淡進底色；年級圖接在照片下緣
function hero(ctx) {
  const t = ctx.t.programs;
  return `<section class="section section--flow bhero bhero--prog" aria-labelledby="hero-h">
    <div class="bhero__pic">${img(ctx, 'prog-class-hero', { alt: t.hero.alt, sizes: '(min-width:1024px) 66vw, 100vw', eager: true, lqip: false })}</div>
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

const go = (ctx, g) => g.link ? `<p class="prog__go"><a class="link" href="${g.linkTo ? ctx.href(g.linkTo) : ctx.href(g.href) + (g.hash ? '#' + g.hash : '')}">${esc(g.link)}${arrow}</a></p>` : '';
const head = g => `<div class="section-head prog__head"><h2 id="${g.id}-h">${icon(g.id, 'prog__ic')}<span>${ph(g.h2)}</span></h2><p>${ph(g.p)}</p></div>`;
const shot = (ctx, [slug, alt], cls, sizes) => `<span class="${cls}" style="--ar:${ratio(ctx, slug).ar}">${img(ctx, slug, { alt, sizes })}</span>`;
const open = (g, cls) => `<section class="section section--flow prog prog--${g.id}${cls || ''}" id="${g.id}" aria-labelledby="${g.id}-h">`;

// 研究與專題：提問、實驗、分析、發表，一步一張照片，往右一階一階升高，標題放在左上空出來的位置
function research(ctx, g) {
  return `${open(g)}
    <div class="wrap">
      <div class="prog__say">${head(g)}${go(ctx, g)}</div>
      <ol class="prog-stair">${g.steps.map(([k, name, slug, alt]) => `
        <li><span class="prog-stair__k">${icon(k)}${esc(name)}</span>${shot(ctx, [slug, alt], 'prog-stair__pic', '(min-width:1440px) 302px, (min-width:1024px) 22vw, 46vw')}</li>`).join('')}
      </ol>
    </div>
  </section>`;
}

// 實驗課程：照片從右邊融進深青，兩個會發光的培養皿去掉方框放在上面
function lab(ctx, g) {
  return `${open(g, ' ground-inverse')}
    <div class="prog-lab__pic">${img(ctx, g.photo, { alt: g.alt, sizes: '(min-width:1024px) 66vw, 100vw' })}</div>
    <div class="wrap prog-lab__grid">
      <div class="prog__say">
        ${head(g)}
        <ul class="prog-lab__steps">${g.steps.map(([k, x]) => `<li>${icon(k)}<span>${esc(x)}</span></li>`).join('')}</ul>
        ${go(ctx, g)}
      </div>
      <figure class="prog-dishes">
        ${g.dishes.map(([slug, alt], i) => `<span class="prog-dish prog-dish--${i + 1}">${img(ctx, slug, { alt, sizes: i ? '(min-width:1024px) 240px, 34vw' : '(min-width:1024px) 320px, 46vw', lqip: false })}</span>`).join('')}
        <figcaption>${esc(g.cap)}</figcaption>
      </figure>
    </div>
  </section>`;
}

// 學科競賽：直幅照片從上一段的深色跨進淺色，四個學科是兩欄細線
function clubs(ctx, g) {
  return `${open(g)}
    <div class="wrap prog-clubs__grid">
      ${shot(ctx, [g.photo, g.alt], 'prog-clubs__pic', '(min-width:1440px) 520px, (min-width:1024px) 38vw, 48vw')}
      <div class="prog__say">
        ${head(g)}
        <ul class="prog-sub">${g.subjects.map(([k, t]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SUBJECT_ICON[k]}</svg><span>${esc(t)}</span></li>`).join('')}</ul>
        ${go(ctx, g)}
      </div>
    </div>
  </section>`;
}

// 升學考試與學科：傍晚的教室融進暖底，小班的照片疊在左下
function tests(ctx, g) {
  return `${open(g)}
    <div class="prog-tests__pic">${img(ctx, g.photo, { alt: g.alt, sizes: '(min-width:1024px) 58vw, 100vw' })}</div>
    <div class="wrap prog-tests__grid">
      <div class="prog__say">
        ${head(g)}
        <ul class="prog-tests__list">${g.steps.map(([k, x]) => `<li>${icon(k)}<span>${esc(x)}</span></li>`).join('')}</ul>
      </div>
      ${shot(ctx, g.inset, 'prog-tests__inset', '(min-width:1024px) 400px, 56vw')}
    </div>
  </section>`;
}
const SECTION = { research, lab, clubs, tests };

export function render(ctx) {
  const t = ctx.t.programs;
  const main = `<main id="top" class="page page--programs">
  ${hero(ctx)}

  ${t.groups.map(g => SECTION[g.id](ctx, g)).join('\n\n  ')}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
