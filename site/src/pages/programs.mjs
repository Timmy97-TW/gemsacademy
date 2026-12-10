// Programs (/programs/): the menu's second item and the page its four columns lead from. The owner's printed
// flyer (2026-12-10) lists 22 offerings; here they stand in four groups, each offering with the grades it is
// for. The copy and the groups live in src/content/pages/programs.mjs, which the menu reads too.
// The owner's rules: tests are one group and may be named (AP, SAT, TOEFL …); competitions are not named.
// grounds: white page; the second and fourth groups are plates (mist, sage), so two never touch
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 520px, (min-width:1024px) 38vw, 100vw';

function hero(ctx) {
  const t = ctx.t.programs;
  return `<section class="section section--flow prog-hero" aria-labelledby="hero-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.hero.kicker)}</p>
        <h1 id="hero-h">${ph(t.hero.h1)}</h1>
        <p class="t-lead">${ph(t.hero.lead)}</p>
      </header>
      <nav class="prog-jump" aria-label="${esc(t.hero.kicker)}">
        ${t.groups.map((g, i) => `<a href="#${g.id}"><span class="prog-jump__n">${String(i + 1).padStart(2, '0')}</span><span class="prog-jump__t">${esc(g.title)}</span><span class="prog-jump__l">${esc(g.line)}</span></a>`).join('\n        ')}
      </nav>
      <p class="prog-hero__foot t-small muted">${esc(t.hero.foot)}</p>
    </div>
  </section>`;
}

// one offering told at length inside its group: the Data Science program, with its own flyer (2026-12-10)
function feature(ctx, f) {
  return `<article class="feat grid" id="${f.id}" aria-labelledby="${f.id}-h">
        <figure class="feat__shot span-4" style="--ar:${ratio(ctx, f.photo).ar}">${img(ctx, f.photo, { alt: f.alt, sizes: '(min-width:1024px) 400px, 80vw' })}</figure>
        <div class="feat__text span-7 start-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(f.kicker)}</p>
          <h3 id="${f.id}-h">${ph(f.h3)}</h3>
          <p class="feat__p">${esc(f.p)}</p>
          <p class="feat__p">${esc(f.p2)}</p>
          <dl class="facts">
            ${f.facts.map(x => `<div><dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd></div>`).join('\n            ')}
          </dl>
          <p><a class="link" href="${ctx.href('enquire')}">${esc(f.link)}${arrow}</a></p>
        </div>
      </article>`;
}

function group(ctx, g, i) {
  const t = ctx.t.programs;
  const plate = i === 1 ? ' plate plate--mist' : i === 3 ? ' plate plate--sage' : '';
  const to = g.linkTo ? ctx.href(g.linkTo) : ctx.href(g.href);
  return `<section class="section section--flow prog${plate}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="grid grid--top prog__grid">
        <div class="span-4 prog__side">
          <p class="prog__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
          <div class="section-head"><h2 id="${g.id}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div>
          <p><a class="link" href="${to}">${esc(g.link)}${arrow}</a></p>
          <figure class="prog__shot" style="--ar:${ratio(ctx, g.photo).ar}">${img(ctx, g.photo, { alt: g.alt, sizes: HALF })}</figure>
        </div>
        <ul class="offers span-7 start-6" aria-label="${esc(g.title)}">
          ${g.items.map(o => `<li class="offer">
            <div class="offer__head"><h3 class="offer__name">${esc(o.label)}</h3><span class="offer__g"><span class="sr-only">${esc(t.gradesLabel)} </span>${esc(o.grades)}</span></div>
            ${o.note ? `<p class="offer__note">${esc(o.note)}</p>` : ''}
          </li>`).join('\n          ')}
        </ul>
      </div>
      ${g.feature ? feature(ctx, g.feature) : ''}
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
