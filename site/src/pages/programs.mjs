// Programs (/programs/): the menu's second item and the page its four columns lead from. Four groups only,
// each with one sentence, the grades it is for and a photograph (2026-12-10: the individual offerings are not
// listed). The copy and the groups live in src/content/pages/programs.mjs, which the menu reads too.
// grounds: white page; the second and fourth groups are plates (mist, sage), so two never touch
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';
import { SUBJECT_ICON } from './admissions.mjs';

// the photograph's column as measured (2026-12-11): 413px at 1024, 541 at 1280, 621–628 from 1440; on a phone and a
// tablet the page's width less its gutters
const HALF = '(min-width:1440px) 640px, (min-width:720px) 44vw, calc(100vw - 48px)';

// 第七十九批：課程 × 年級。一列一類課程，色條蓋住適合的年級，整列可以點到下面那一段；螢幕閱讀器讀名稱加年級那一句。
function map(ctx) {
  const t = ctx.t.programs;
  return `<nav class="prog-map" aria-label="${esc(t.map.label)}">
        <div class="prog-map__head" aria-hidden="true">
          <div class="prog-map__stages">${t.map.stages.map(([k, n]) => `<span style="grid-column:span ${n}">${esc(k)}</span>`).join('')}</div>
          <div class="prog-map__nums">${SCALE.map(n => `<span>${n}</span>`).join('')}</div>
        </div>
        ${t.groups.map(g => `<a class="prog-map__row" href="#${g.id}">
          <span class="prog-map__k">${icon(g.id)}${esc(g.title)}</span>
          <span class="prog-map__t" aria-hidden="true"><span class="prog-map__bar" style="grid-column:${SCALE.indexOf(g.grades.from) + 1} / ${SCALE.indexOf(g.grades.to) + 2}">G${g.grades.from}–G${g.grades.to}</span></span>
          <span class="sr-only">${esc(g.grades.label)}</span>
        </a>`).join('\n        ')}
      </nav>`;
}

function hero(ctx) {
  const t = ctx.t.programs;
  return `<section class="section section--flow prog-hero" aria-labelledby="hero-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.hero.kicker)}</p>
        <h1 id="hero-h">${ph(t.hero.h1)}</h1>
      </header>
      ${map(ctx)}
    </div>
  </section>`;
}

// 第四十八批（w3，2026-12-16）：年級範圍。業主：「年級的那個範圍做得突出、有設計感一些。」原本是一顆細框小膠囊裡的等寬字。
// 改成大的襯線字 G7–G12（網站標題用的字），旁邊小字寫國一到高三；底下一條 G5→G12 的細刻度尺，品牌青標出這一段，
// 四類課程上下捲動時比得出年級差別。螢幕閱讀器只讀「適合年級 G7 到 G12，國一到高三」這一句，刻度尺 aria-hidden。
const SCALE = [5, 6, 7, 8, 9, 10, 11, 12];
function grades(t, gr) {
  const lead = t.gradesLabel ? `${esc(t.gradesLabel)} ` : '';
  // 中文讀「適合年級 G7 到 G12，國一到高三」；英文的 label 本身就是「Grades 7 to 12」，只讀這一句
  const said = t.gradesTo ? `${lead}G${gr.from} ${esc(t.gradesTo)} G${gr.to}${esc(t.gradesSep || '，')}${esc(gr.label)}` : `${lead}${esc(gr.label)}`;
  return `<div class="prog-gr">
            <p class="prog-gr__txt"><span class="sr-only">${said}</span><span class="prog-gr__n" aria-hidden="true">G${gr.from}<span class="prog-gr__dash">–</span>G${gr.to}</span><span class="prog-gr__l" aria-hidden="true">${esc(gr.label)}</span></p>
            <ol class="prog-gr__scale" aria-hidden="true" style="--from:${SCALE.indexOf(gr.from) + 1};--to:${SCALE.indexOf(gr.to) + 1};--n:${SCALE.length}">${SCALE.map(n => `<li${n >= gr.from && n <= gr.to ? ' class="is-on"' : ''}>${n}</li>`).join('')}</ol>
          </div>`;
}

// 第七十九批（業主：「做的更豐富有趣一些，多一些圖示，照片」）：每一類＝圖示方塊＋標題、一句話、一排小圖示、年級尺；
// 旁邊一張主照片加一排小照片（同高、自己的比例、不裁切）。第二、四類左右對調。學科競賽的照片旁邊是四個學科圖示。
function shots(ctx, g) {
  const fig = ([slug, alt], cls, sizes) => `<span class="${cls}" style="--ar:${ratio(ctx, slug).ar}">${img(ctx, slug, { alt, sizes })}</span>`;
  const main = [g.photo, g.alt], more = g.more || [];
  if (g.subjects) return `<div class="prog-pics prog-pics--sub">${fig(main, 'prog-pics__one', '(min-width:1440px) 380px, (min-width:1024px) 27vw, 58vw')}
          <ul class="prog-sub">${g.subjects.map(([k, t]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SUBJECT_ICON[k]}</svg><span>${esc(t)}</span></li>`).join('')}</ul></div>`;
  const pair = more.length === 1, row = pair ? [main, ...more] : more;
  const sum = row.reduce((a, [x]) => a + ratio(ctx, x).ar, 0);
  const sz = x => { const r = ratio(ctx, x).ar / sum; return `(min-width:1440px) ${Math.round(630 * r)}px, (min-width:1024px) ${Math.round(45 * r)}vw, ${Math.round(94 * r)}vw`; };
  return `<figure class="prog-pics">
          ${pair ? '' : fig(main, 'prog-pics__main', HALF)}
          <div class="prog-pics__row">${row.map(x => fig(x, '', sz(x[0]))).join('')}</div>
          ${g.cap ? `<figcaption>${esc(g.cap)}</figcaption>` : ''}
        </figure>`;
}
function group(ctx, g, i) {
  const t = ctx.t.programs;
  const plate = i === 1 ? ' plate plate--mist' : i === 3 ? ' plate plate--sage' : '';
  const to = g.linkTo ? ctx.href(g.linkTo) : ctx.href(g.href) + (g.hash ? '#' + g.hash : '');
  return `<section class="section section--flow prog${plate}${i % 2 ? ' prog--flip' : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="grid grid--top prog__grid">
        <div class="span-5 prog__side">
          <div class="section-head"><span class="prog__tile" aria-hidden="true">${icon(g.id)}</span><h2 id="${g.id}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div>
          ${g.steps ? `<ul class="prog-st${g.flow ? ' prog-st--flow' : ''}">${g.steps.map(([k, x]) => `<li>${icon(k)}<span>${esc(x)}</span></li>`).join('')}</ul>` : ''}
          ${grades(t, g.grades)}
          ${g.link ? `<p><a class="link" href="${to}">${esc(g.link)}${arrow}</a></p>` : ''}
        </div>
        ${shots(ctx, g)}
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.programs;
  const main = `<main id="top" class="page page--programs">
  ${hero(ctx)}

  ${t.groups.map((g, i) => group(ctx, g, i)).join('\n\n  ')}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
