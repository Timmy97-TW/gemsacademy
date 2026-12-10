// Joining a research team (/join/): written to the student. The roles on an iGEM team, the 2026 team's year as
// its own public wiki records it (months only), and how to start. Copy and sources: src/content/pages/join.mjs.
// What the academy has not given (when teams recruit, how the interview works, hours a week) is not written.
// Shares the record-page pieces of /outreach/ (.out-*, pages.css). Photographs: a whole-team picture and backs.
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const fig = (ctx, p, sizes, eager = false) => `<figure class="out-fig">
          <div class="out-fig__pic" style="aspect-ratio:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes, eager })}</div>
          ${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}
        </figure>`;
const list = entries => `<ol class="out-list span-7 start-6">
          ${entries.map(e => `<li><span class="out-list__k"${/^[A-Za-z]/.test(e.k) ? ' lang="en"' : ''}>${esc(e.k)}</span><div><h3>${esc(e.h3)}</h3><p>${esc(e.p)}</p></div></li>`).join('\n          ')}
        </ol>`;

export function render(ctx) {
  const t = ctx.t.join;
  const main = `<main id="top" class="page page--out page--join">
  <section class="section section--flow out-hero" aria-labelledby="join-h">
    <div class="wrap">
      <div class="grid grid--top">
        <header class="page-head span-5">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="join-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
          <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
        </header>
        <div class="span-6 start-7 out-hero__shot">${fig(ctx, t.hero, '(min-width:1440px) 640px, (min-width:1024px) 48vw, 100vw', true)}</div>
      </div>
    </div>
  </section>

  <section class="section section--flow out-year plate plate--mist" id="roles" aria-labelledby="roles-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 out-year__side">
          <h2 id="roles-h">${ph(t.roles.h2)}</h2>
          <p class="out-year__p">${esc(t.roles.p)}</p>
          <p><a class="link" href="${ctx.href('outreach')}">${esc(t.roles.link)}${arrow}</a></p>
        </div>
        ${list(t.roles.entries)}
      </div>
      <div class="out-photos out-photos--3">
        ${t.photos.map(p => fig(ctx, p, '(min-width:1024px) 30vw, 100vw')).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section--flow out-year" id="year" aria-labelledby="year-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 out-year__side">
          <h2 id="year-h">${ph(t.year.h2)}</h2>
          <p class="out-year__p">${esc(t.year.p)}</p>
          <dl class="out-counts">${t.year.counts.map(([n, k]) => `<div><dt>${esc(n)}</dt><dd>${esc(k)}</dd></div>`).join('')}</dl>
          <p><a class="link" href="${esc(t.year.url)}" rel="noopener">${esc(t.year.wiki)}${arrow}</a></p>
        </div>
        ${list(t.year.entries)}
      </div>
    </div>
  </section>

  <section class="section section--flow out-why plate plate--sage" id="start" aria-labelledby="start-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="start-h">${ph(t.start.h2)}</h2><p>${ph(t.start.p)}</p>
          <p><a class="link" href="${ctx.href('enquire')}">${esc(t.start.link)}${arrow}</a></p>
          <p><a class="link" href="${ctx.href('faq')}">${esc(t.start.faq)}${arrow}</a></p></div>
        <dl class="facts span-6 start-7">
          ${t.start.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
