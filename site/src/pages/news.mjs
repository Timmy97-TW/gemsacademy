// News (/news/): the menu's second item. A dated record, newest first, a year at a time: the year stands in the
// left column (as on the iGEM page) and its entries run beside it. Each entry is a date, what happened, one
// photograph in a shared 3:2 frame, and where to read more. Under it, the earlier iGEM years as a plain list (the same
// facts as the iGEM page, t.igem.years). Nothing here is written that the owner has not given
// (src/content/pages/news.mjs). The page runs at its natural height: it is a list, and it will grow.
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const iso = d => d.replace(/\./g, '-');

// Entries grouped by year (the first four characters of the date), in the order given: newest first.
function byYear(items) {
  const groups = [];
  items.forEach((e, i) => { const y = e.date.slice(0, 4); const g = groups[groups.length - 1]; if (g && g[0] === y) g[1].push([e, i]); else groups.push([y, [[e, i]]]); });
  return groups;
}

// One entry: a line of date and kind, the title, what happened, the awards as a row of small labels (a gold disc
// on a medal or a Grand Prize, the mark the home page's #proof uses), the link; beside it, where there is one,
// a photograph cut to the same 3:2 frame as every other; a square or upright one keeps a square frame of the
// same height instead, so it is shown whole rather than cut across. The first entry of the page is the lead: a larger frame.
const GOLD = /^(Gold Medal|Grand Prize)/;
function entry(ctx, e, i) {
  return `<li class="news__item${e.photo ? ' has-shot' : ''}${i === 0 ? ' is-lead' : ''}">
          <div class="news__body">
            <p class="news__when"><time datetime="${iso(e.date)}">${esc(e.date)}</time><span class="news__tag">${esc(e.tag)}</span></p>
            <h3>${ph(e.title)}</h3>
            <p>${esc(e.p)}</p>
            ${e.awards ? `<ul class="news__awards">${e.awards.map(([a, gloss]) => `<li${GOLD.test(a) ? ' class="is-gold"' : ''}><span lang="en">${esc(a)}</span>${gloss ? `<span class="news__gloss">${esc(gloss)}</span>` : ''}</li>`).join('')}</ul>` : ''}
            ${e.href ? `<p class="news__more"><a class="link" href="${ctx.href(e.href)}">${esc(e.link)}${arrow}</a></p>` : ''}
          </div>
          ${e.photo ? `<figure class="news__shot${shape(ctx, e.photo).ar < 1.2 ? ' is-tall' : ''}">${img(ctx, e.photo, { alt: e.alt, sizes: i === 0 ? '(min-width:1024px) 440px, 100vw' : '(min-width:1024px) 340px, 100vw', eager: i === 0 })}</figure>` : ''}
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
      ${byYear(t.items).map(([year, list]) => `<section class="news__group" aria-labelledby="y${year}">
        <h2 class="news__year" id="y${year}">${year}</h2>
        <ol class="news__list">
        ${list.map(([e, i]) => entry(ctx, e, i)).join('\n        ')}
        </ol>
      </section>`).join('\n      ')}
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
