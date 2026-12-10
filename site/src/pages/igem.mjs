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

// iGEM's own award icons, medal, trophy, logo and display face (Hubot Sans) are in src/brand/igem, copied from
// static.igem.org on 2026-12-10 at the owner's request. Top 10 and Finalist have no icon on igem.org either.
const ICON = {
  'Gold Medal': 'medal-gold.svg', 'Grand Prize Winner': 'biobrick-high-school.png',
  'Best Model': 'model.svg', 'Best Supporting Entrepreneurship': 'supporting-entrepreneurship.svg',
  'iGEMers Prize': 'igemers-prize.svg', 'Best Wiki': 'wiki.svg', 'Best Project Promotion Video': 'project-promotion.svg',
  'Best New Basic Part': 'new-basic-part.svg', 'Best Measurement': 'measurement.svg', 'Best Hardware': 'hardware.svg',
  'Best Integrated Human Practices': 'integrated-human-practices.svg',
  'Best Presentation': 'presentation.svg', 'Best Education': 'education.svg', 'Safety and Security Award': 'safety-and-security.svg',
};
const RANK = new Set(['Gold Medal', 'Grand Prize Winner', 'Top 10', 'Finalist']);
const icon = (ctx, name, size) => ICON[name]
  ? `<img class="ig-ico" src="${ctx.rel}brand/igem/${ICON[name]}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`
  : name === 'Top 10' || name === 'Finalist'
    ? `<span class="ig-ico ig-ico--text" aria-hidden="true">${name === 'Top 10' ? '10' : 'F'}</span>`
    // an award iGEM has no icon for (Best Village Project): our own neutral mark, never another award's icon
    : `<span class="ig-ico ig-ico--none" aria-hidden="true"></span>`;
const allYears = ctx => { const g = ctx.t.igem; return [...g.years.items, { ...g.now, awards: g.awards.list, noms: g.awards.noms }].sort((a, b) => a.year - b.year); };

// First screen (2026-12-10, the owner's brief): the iGEM mark, every award the six teams have won with iGEM's
// own icons, and the basic facts. The large ghost year and the three grey tiles are gone.
function hero(ctx) {
  const t = ctx.t.igem.story, h = t.sum, ys = allYears(ctx);
  const prizes = ys.flatMap(y => y.awards.filter(([a]) => !RANK.has(a)).map(([a]) => [a, y.year]));
  const noms = ys.reduce((n, y) => n + (y.noms?.length || 0), 0);
  const golds = ys.filter(y => y.awards.some(([a]) => a === 'Gold Medal')).length;
  return `<section class="section section--flow ig-top" aria-labelledby="hero-h">
    <div class="wrap">
      <p class="ig-top__mark"><img src="${ctx.rel}brand/igem/igem-competition.svg" alt="iGEM Competition" width="204" height="44"><span>${esc(h.team)}</span></p>
      <div class="ig-top__head">
        <h1 id="hero-h">${ph(t.h1)}</h1>
      </div>
      <ul class="ig-sum">
        <li class="ig-sum__gp">${icon(ctx, 'Grand Prize Winner', 64)}<p><b lang="en">Grand Prize<br>Winner</b><span>${esc(h.gp)}</span></p></li>
        <li>${icon(ctx, 'Gold Medal', 64)}<p><b><span lang="en">${golds}</span><small>${esc(h.gold[0])}</small></b><span>${esc(h.gold[1])}</span></p></li>
        <li><p><b lang="en">Top 10</b><span>${esc(h.top)}</span>${h.topNote ? `<span class="ig-sum__note">${esc(h.topNote)}</span>` : ''}</p></li>
        <li><p><b><span lang="en">${noms}</span><small>${esc(h.noms[0])}</small></b><span>${esc(h.noms[1])}</span></p></li>
      </ul>
      <div class="ig-pz">
        <h2><b lang="en">${prizes.length}</b>${esc(h.prizes)}</h2>
        <ul>
          ${prizes.map(([a, y]) => `<li>${icon(ctx, a, 36)}<p lang="en">${esc(a)}<small>${y}</small></p></li>`).join('\n          ')}
        </ul>
      </div>
      <dl class="ig-basics">
        ${h.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n        ')}
      </dl>
      <figure class="ig-fig ig-hero__photo" style="--ar:${ratio(ctx, t.heroPhoto.slug).ar}">${img(ctx, t.heroPhoto.slug, { alt: t.heroPhoto.alt, sizes: FULL, eager: true })}</figure>
    </div>
  </section>`;
}

function what(ctx) {
  const g = ctx.t.igem, t = g.what, s = g.story;
  return `<section class="section section--flow plate plate--mist ig-what" id="about-igem" aria-labelledby="what-h">
    <div class="wrap">
      <div class="ig-what__grid">
        <figure class="ig-fig ig-what__photo">${img(ctx, t.photo.slug, { alt: t.photo.alt, sizes: '(min-width:1440px) 740px, (min-width:1024px) 55vw, 100vw' })}</figure>
        <div class="section-head"><h2 id="what-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <dl class="facts">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>`;
}

// The jump row and its heading (“2026 back to 2021”) were removed on 2026-12-10 at the owner's request.
// "duo" is two frames of one height, each as wide as its own shape asks, so neither is cut; "tall" an upright
// frame with two stacked beside it; "mosaic" a wide frame over two small ones with an upright one beside them.
// How each year's photographs are laid out: "solo" is one frame the width of the page, "lead" one large frame
// with the next two stacked beside it, "row" the rest side by side. 2024 and 2026 carry the most.
const YEARS = ['2026', '2025', '2024', '2023', '2022', '2021'];
const SHOTS = {
  2021: [['duo', 2]], 2022: [['duo', 2]], 2023: [['duo', 2]],
  2024: [['solo', 1], ['duo', 2]], 2025: [['tall', 3]], 2026: [['mosaic', 4]],
};

function photos(ctx, year, list) {
  let i = 0;
  return SHOTS[year].map(([kind, n]) => {
    const set = list.slice(i, i + n); i += n;
    const ar = p => p.ar || ratio(ctx, p.slug).ar;
    return `<div class="ig-prow ig-prow--${kind}"${kind === 'duo' ? ` style="--a:${ar(set[0])}fr;--b:${ar(set[1])}fr"` : ''}>
        ${set.map((p, k) => `<figure class="ig-fig" style="--ar:${ar(p)}">${img(ctx, p.slug, { alt: p.alt, pos: p.pos, sizes: kind === 'solo' ? FULL : k === 0 || kind === 'duo' ? LEAD : SIDE })}</figure>`).join('\n        ')}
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
          <ul class="ig-aw">
            ${y.awards.map(([a, zh]) => `<li${/^Grand Prize/.test(a) ? ' class="is-top"' : ''}>${icon(ctx, a, 34)}<span class="ig-aw__en" lang="en">${esc(a)}</span>${zh ? `<span class="ig-aw__zh" lang="zh-Hant">${esc(zh)}</span>` : ''}</li>`).join('')}
          </ul>
          ${y.noms?.length ? `<p class="ig-label ig-nm__label">${esc(g.nLabel)}</p>
          <ul class="ig-nm">
            ${y.noms.map(n => { const [a, zh] = Array.isArray(n) ? n : [n]; return `<li>${icon(ctx, a, 26)}<span class="ig-aw__en" lang="en">${esc(a)}</span>${zh ? `<span class="ig-aw__zh" lang="zh-Hant">${esc(zh)}</span>` : ''}</li>`; }).join('')}
          </ul>` : ''}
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
