// News (/news/): the menu's second item. A dated record, newest first: each entry is a date, what happened, one
// photograph shown whole, and where to read more. Under it, the earlier iGEM years as a plain list (the same
// facts as the iGEM page, t.igem.years). Nothing here is written that the owner has not given
// (src/content/pages/news.mjs). The page runs at its natural height: it is a list, and it will grow.
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const iso = d => d.replace(/\./g, '-');

function entry(ctx, e, i) {
  return `<li class="news__item">
          <div class="news__when"><time datetime="${iso(e.date)}">${esc(e.date)}</time><span class="news__tag">${esc(e.tag)}</span></div>
          <div class="news__body">
            <h2>${ph(e.title)}</h2>
            <p>${esc(e.p)}</p>
            ${e.awards ? `<ul class="news__awards">${e.awards.map(([a, gloss]) => `<li><span lang="en">${esc(a)}</span>${gloss ? `<span class="news__gloss">${esc(gloss)}</span>` : ''}</li>`).join('')}</ul>` : ''}
            <p class="news__more"><a class="link" href="${ctx.href(e.href)}">${esc(e.link)}${arrow}</a></p>
          </div>
          <figure class="news__shot" style="aspect-ratio:${shape(ctx, e.photo).ar}">${img(ctx, e.photo, { alt: e.alt, sizes: '(min-width:1440px) 520px, (min-width:1024px) 38vw, 100vw', eager: i === 0 })}</figure>
        </li>`;
}

export function render(ctx) {
  const t = ctx.t.news; const years = ctx.t.igem.years.items;
  const main = `<main id="top" class="page page--news">
  <section class="section section--flow news" aria-labelledby="news-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="news-h">${ph(t.h1)}</h1>
        <p class="t-lead">${ph(t.lead)}</p>
      </header>
      <ol class="news__list">
        ${t.items.map((e, i) => entry(ctx, e, i)).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section section--flow plate plate--mist news-archive" id="archive" aria-labelledby="archive-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="archive-h">${ph(t.archive.h2)}</h2><p>${ph(t.archive.p)}</p>
          <p><a class="link" href="${ctx.href('igem')}">${esc(t.archive.all)}${arrow}</a></p></div>
        <ol class="archive span-6 start-7">
          ${years.map(y => `<li><time datetime="${y.year}">${esc(y.year)}</time><div><p class="archive__name">${esc(y.name)}</p><p class="archive__team" lang="en">iGEM · ${esc(y.team)}</p></div><a class="link" href="${esc(y.url)}" rel="noopener" aria-label="${esc(y.year + ' ' + t.archive.link)}">${esc(t.archive.link)}</a></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
