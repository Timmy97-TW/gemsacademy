// The iGEM page (2026-12-10 redesign): six years, newest first (2026 back to 2021, the owner's order);
// the closing screen is the word about what comes next.
// The design language follows the 2026 team's own Jamboree page (2026.igem.wiki/gems-taiwan/jamboree):
// results first as a few large tiles, a year set very large behind a short headline, then chapters that are
// mostly photographs (one lead frame and a stack beside it, rounded, close-set, no captions), with one dark
// band for the night that mattered most (2024, the Grand Prize). Type, colour and components are this site's.
// Facts come from the teams' own public wikis (each year links to its page) and the awards list the academy
// supplied. Photographs are from those wikis, kept in this repo (tools/photos.json says where each is from).
// Page-only styles are in css/pages.css under ".ig-".
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const LEAD = '(min-width:1440px) 860px, (min-width:1024px) 62vw, 100vw';
const SIDE = '(min-width:1440px) 420px, (min-width:1024px) 31vw, 50vw';
const FULL = '(min-width:1440px) 1296px, 100vw';

function hero(ctx) {
  const t = ctx.t.igem.story;
  return `<section class="section section--flow ig-hero" aria-labelledby="hero-h">
    <div class="wrap">
      <p class="ig-ghost" aria-hidden="true">2021<span>–</span>2026</p>
      <div class="ig-hero__text">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="ig-hero__lead">${esc(t.lead)}</p>
      </div>
      <ul class="ig-tiles">
        ${t.tiles.map(x => `<li class="ig-tile"><p class="ig-tile__n"><span lang="en">${esc(x.n)}</span> <small>${esc(x.k)}</small></p><p class="ig-tile__v">${esc(x.v)}</p></li>`).join('\n        ')}
      </ul>
      <figure class="ig-fig ig-hero__photo" style="--ar:${ratio(ctx, t.heroPhoto.slug).ar}">${img(ctx, t.heroPhoto.slug, { alt: t.heroPhoto.alt, sizes: FULL, eager: true })}</figure>
    </div>
  </section>`;
}

function what(ctx) {
  const g = ctx.t.igem, t = g.what, s = g.story;
  return `<section class="section section--flow plate plate--mist ig-what" id="about-igem" aria-labelledby="what-h">
    <div class="wrap">
      <div class="ig-what__grid">
        <div class="section-head"><h2 id="what-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <dl class="facts">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>

  <section class="section section--flow ig-intro" id="six-years" aria-labelledby="six-h">
    <div class="wrap">
      <div class="section-head"><h2 id="six-h">${ph(s.h2)}</h2><p>${esc(s.p)}</p></div>
      <nav class="ig-jump" aria-label="${esc(s.jump)}">
        ${YEARS.map(y => `<a href="#ig-${y}"><span>${y}</span><small>${esc(s.marks[y])}</small></a>`).join('\n        ')}
      </nav>
    </div>
  </section>`;
}

// How each year's photographs are laid out: "solo" is one frame the width of the page, "lead" one large frame
// with the next two stacked beside it, "row" the rest side by side. 2024 and 2026 carry the most.
const YEARS = ['2026', '2025', '2024', '2023', '2022', '2021'];
const SHOTS = {
  2021: [['pair', 2]], 2022: [['lead', 3]], 2023: [['lead', 3]],
  2024: [['solo', 1], ['row', 3]], 2025: [['lead', 3]], 2026: [['lead', 3], ['row', 3]],
};

function photos(ctx, year, list) {
  let i = 0;
  return SHOTS[year].map(([kind, n]) => {
    const set = list.slice(i, i + n); i += n;
    return `<div class="ig-prow ig-prow--${kind}">
        ${set.map((p, k) => `<figure class="ig-fig" style="--ar:${ratio(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, pos: p.pos, sizes: kind === 'solo' ? FULL : (kind === 'lead' || kind === 'pair') && k === 0 ? LEAD : SIDE })}</figure>`).join('\n        ')}
      </div>`;
  }).join('\n      ');
}

function chapter(ctx, y) {
  const g = ctx.t.igem, s = g.story;
  const dark = y.year === '2024';
  return `<section class="section section--flow ig-year${dark ? ' ig-year--night ground-inverse' : ''}" id="ig-${y.year}" aria-labelledby="ig-${y.year}-h">
    <div class="wrap">
      <header class="ig-year__head">
        <p class="ig-year__no"><time datetime="${y.year}">${y.year}</time></p>
        <div class="ig-year__title">
          <p class="ig-year__mark">${esc(s.marks[y.year])}</p>
          <h2 id="ig-${y.year}-h">${esc(y.name)}</h2>
          <p class="ig-year__team" lang="en">${esc(y.team)}</p>
        </div>
      </header>
      <div class="ig-year__grid">
        <div class="ig-year__text">
          <p><span class="ig-label">${esc(g.qLabel)}</span>${esc(y.q)}</p>
          <p><span class="ig-label">${esc(g.dLabel)}</span>${esc(y.d)}</p>
        </div>
        <div class="ig-year__result">
          <p class="ig-label">${esc(g.aLabel)}</p>
          <ul class="ig-awards">
            ${y.awards.map(([a, zh]) => `<li${/^Grand Prize/.test(a) ? ' class="is-top"' : ''}><span lang="en">${esc(a)}</span>${zh ? `<span class="ig-awards__zh" lang="zh-Hant">${esc(zh)}</span>` : ''}</li>`).join('')}
          </ul>
          ${y.noms?.length ? `<p class="ig-noms"><span class="ig-label">${esc(g.nLabel)}</span>${y.noms.map(n => Array.isArray(n)
            ? `<span class="ig-nom"><span lang="en">${esc(n[0])}</span> <span lang="zh-Hant">${esc(n[1])}</span></span>`
            : `<span class="ig-nom" lang="en">${esc(n)}</span>`).join('<span class="ig-nom__sep" aria-hidden="true">·</span>')}</p>` : ''}
          <p class="ig-year__link"><a class="link" href="${esc(y.url)}" target="_blank" rel="noopener">${esc(s.wiki)}${arrow}</a></p>
        </div>
      </div>
      <div class="ig-photos">
      ${photos(ctx, y.year, s.photos[y.year])}
      </div>
    </div>
  </section>`;
}

function years(ctx) {
  const g = ctx.t.igem;
  const now = { ...g.now, awards: g.awards.list, noms: g.awards.noms };
  const all = [...g.years.items, now].sort((a, b) => b.year - a.year);
  return all.map(y => chapter(ctx, y)).join('\n\n  ');
}

// Not rendered since 2026-12-10: the owner asked that the site not spell out how a year is run.
function path(ctx) {
  const t = ctx.t.igem.shape;
  return `<section class="section plate plate--mist" id="path" style="--h: 2" data-moment="pinned-chapters" aria-labelledby="path-h">
    <div class="wrap mo-pc__grid">
      <div class="mo-pc__text">
        <div class="section-head"><h2 id="path-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <ol class="mo-pc__steps">
          ${t.steps.map(s => `<li class="mo-pc__step">
            <h3><span class="pf-mark">${esc(s.n)}</span> <span>${esc(s.h3)}</span></h3>
            <p>${esc(s.p)}</p>
            <figure class="mo-pc__visual">${img(ctx, s.photo, { alt: s.alt, sizes: '(min-width:1440px) 628px, (min-width:1024px) 45vw, 38vw' })}</figure>
          </li>`).join('\n          ')}
        </ol>
      </div>
      <div class="mo-pc__visuals frame"></div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.igem;
  const main = `<main id="top" class="page page--igem">
  ${hero(ctx)}

  ${what(ctx)}

  ${years(ctx)}
</main>`;
  // the closing screen says what this page's last word is, not the home page's
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'] });
}
