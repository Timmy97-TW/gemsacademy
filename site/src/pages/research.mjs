// Research (/research/): the menu's fifth item. The three parts of how research is done here — the lab, the
// field, the portfolio — are the home page's own sections (same copy, same photographs, same ids, so the page
// CSS written for #lab, #field and #portfolio applies), under a hero of their own and above a doorway to the
// iGEM record. Only what the owner has given is said (src/content/pages/research.mjs).
// photographs: every frame is cut to its own photograph's shape (shape() from the manifest)
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { lab, field, portfolio } from './home.mjs';

function hero(ctx) {
  const t = ctx.t.research.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
        <div class="hero__foot"><p><span>${esc(t.foot)}</span></p></div>
      </div>
      <div class="hero__media span-7 start-6" style="--ar:${shape(ctx, 'gel-imager-screen').ar}">
        ${img(ctx, 'gel-imager-screen', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
      </div>
    </div></div>
  </section>`;
}

// the doorway to the six-year record: one photograph from Paris, one sentence, one link
function record(ctx) {
  const t = ctx.t.research.record;
  return `<section class="section ground-inverse" id="record" aria-labelledby="record-h">
    <div class="wrap">
      <div class="grid grid--top fill record__grid">
        <div class="span-5 record__text">
          <div class="section-head"><h2 id="record-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <p><a class="link" href="${ctx.href('igem')}">${esc(t.link)}${arrow}</a></p>
        </div>
        <figure class="span-7 start-6 record__shot" style="aspect-ratio:${shape(ctx, 'trophies-table').ar}">
          ${img(ctx, 'trophies-table', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw' })}
        </figure>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.research;
  const main = `<main id="top">
  ${hero(ctx)}

  ${lab(ctx)}

  ${field(ctx)}

  ${portfolio(ctx)}

  ${record(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, moments: ['word-highlight'], scripts: ['js/growth.js'], enter: true, styles: ['pages.css'] });
}
