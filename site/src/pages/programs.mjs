// Programs (/programs/): the menu's second item and the page its four columns lead from. Four groups only,
// each with one sentence, the grades it is for and a photograph (2026-12-10: the individual offerings are not
// listed). The copy and the groups live in src/content/pages/programs.mjs, which the menu reads too.
// grounds: white page; the second and fourth groups are plates (mist, sage), so two never touch
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

// the photograph's column as measured (2026-12-11): 413px at 1024, 541 at 1280, 621–628 from 1440; on a phone and a
// tablet the page's width less its gutters
const HALF = '(min-width:1440px) 640px, (min-width:720px) 44vw, calc(100vw - 48px)';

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
        ${t.groups.map(g => `<a href="#${g.id}">${esc(g.title)}</a>`).join('\n        ')}
      </nav>
      ${t.stages ? `<div class="prog-stages">
        <h2 class="prog-stages__h">${esc(t.stages.h2)}</h2>
        <ul class="prog-stages__list">
          ${t.stages.items.map(s => `<li><p class="prog-stages__k">${esc(s.k)}</p><p>${esc(s.v)}</p><p><a class="link" href="#${s.to}">${esc(s.link)}${arrow}</a></p></li>`).join('\n          ')}
        </ul>
      </div>` : ''}
      <p class="prog-hero__foot t-small muted">${esc(t.hero.foot)}</p>
    </div>
  </section>`;
}

// one group: its name, one sentence at the level of the group, the grades it is for and a photograph.
// The individual offerings are not listed (2026-12-10, the owner: nothing a peer could copy line by line).
function group(ctx, g, i) {
  const t = ctx.t.programs;
  const plate = i === 1 ? ' plate plate--mist' : i === 3 ? ' plate plate--sage' : '';
  const to = g.linkTo ? ctx.href(g.linkTo) : ctx.href(g.href) + (g.hash ? '#' + g.hash : '');
  return `<section class="section section--flow prog${plate}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="grid grid--top prog__grid">
        <div class="span-5 prog__side">
          <div class="section-head"><h2 id="${g.id}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div>
          ${g.facts ? `<dl class="facts prog__facts">${g.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}
          ${g.p2 ? `<p class="prog__note">${esc(g.p2)}</p>` : ''}
          <p class="prog__grades"><span class="offer__g">${t.gradesLabel ? `<span class="sr-only">${esc(t.gradesLabel)} </span>` : ''}${esc(g.grades)}</span></p>
          <p><a class="link" href="${to}">${esc(g.link)}${arrow}</a></p>
          ${g.more ? `<p><a class="link" href="${ctx.href(g.more.href)}">${esc(g.more.label)}${arrow}</a></p>` : ''}
        </div>
        <figure class="prog__media span-6 start-7" style="--ar:${ratio(ctx, g.photo).ar}">${img(ctx, g.photo, { alt: g.alt, sizes: HALF })}</figure>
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
