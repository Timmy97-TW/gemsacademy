// The iGEM page: the six years, 2026 first and back to 2021.
// Facts come only from the teams' own public wikis — each year links to the page it was read from —
// and from the 2026 awards the academy supplied. Nothing is claimed that those pages do not show.
// The photographs are all from the 2026 season and Paris: the earlier years' pictures on the wikis are
// of the people the teams interviewed, so they are not reproduced here (years.note says so).
// deal: hero split, nav split, close type, footer dark
// photographs: every frame is cut to its own photograph's shape (ratio() from the manifest), so none is cropped
// grounds: the page is white; #what and #path are cool grey plates, #awards stands on the deep ground
// (the record). Two grounds never follow each other: white comes between.
import { esc, ph, plain, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';
const THIRD = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw';

function hero(ctx) {
  const t = ctx.t.igem.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
        <div class="hero__foot">
          <p><time datetime="${t.record.date.replace('.', '-')}">${esc(t.record.date)}</time><span>${esc(t.record.label)}</span></p>
        </div>
      </div>
      <div class="hero__media span-7 start-6" style="--ar:${ratio(ctx, 'jam-cheer-backs').ar}">
        ${img(ctx, 'jam-cheer-backs', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
      </div>
    </div></div>
  </section>`;
}

function what(ctx) {
  const t = ctx.t.igem.what;
  return `<section class="section plate plate--mist" id="what" aria-labelledby="what-h">
    <div class="wrap">
      <div class="grid grid--top fill what__grid">
        <div class="span-5 what__text">
          <div class="section-head"><h2 id="what-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <div class="frame frame--photo" style="--ratio:${ratio(ctx, 'jam-hall').pct}%">${img(ctx, 'jam-hall', { cls: 'frame__img', alt: t.alt, sizes: HALF })}</div>
        </div>
        <div class="span-7 start-6 what__side">
          <dl class="facts">
            ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n            ')}
          </dl>
          <p class="what__note">${ph(t.p2)}</p>
        </div>
      </div>
    </div>
  </section>`;
}

// 2026 in full: the problem, what the students built, and three photographs from that year — the lab,
// the field, and the talk at the symposium.
function now(ctx) {
  const g = ctx.t.igem, t = g.now;
  return `<section class="section" id="y2026" style="--hm: 2" aria-labelledby="now-h">
    <div class="wrap">
      <div class="grid grid--top now__head">
        <div class="section-head span-5"><h2 id="now-h">${ph(t.h2)}</h2><p>${esc(t.q)}</p></div>
        <div class="span-7 start-6 now__body">
          <p class="year__line"><span class="year__label">${esc(g.dLabel)}</span>${esc(t.d)}</p>
          <p class="year__meta">
            <span class="year__tags">${t.tags.map(x => `<span>${esc(x)}</span>`).join('')}</span>
            <a class="link" href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.link)}${arrow}</a>
          </p>
        </div>
      </div>
      <div class="grid fill now__photos">
        ${t.photos.map(p => `<div class="frame frame--photo span-4" style="--ratio:${ratio(ctx, p.slug).pct}%">${img(ctx, p.slug, { cls: 'frame__img', alt: p.alt, sizes: THIRD })}</div>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function awards(ctx) {
  const t = ctx.t.igem.awards;
  return `<section class="section ground-inverse" id="awards" aria-labelledby="awards-h">
    <div class="wrap">
      <div class="grid grid--top awards__head">
        <div class="section-head span-5"><h2 id="awards-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <div class="span-7 start-6 awards__list">
          <p class="awards__date"><time datetime="${t.date.replace('.', '-')}">${esc(t.date)}</time></p>
          <ul>
            ${t.list.map(([a, g]) => `<li><span lang="en">${esc(a)}</span>${g ? `<span class="awards__gloss">${esc(g)}</span>` : ''}</li>`).join('\n            ')}
          </ul>
        </div>
      </div>
      <div class="grid fill awards__strip">
        ${t.photos.map(p => `<figure class="span-4" style="--ar:${ratio(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes: '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw' })}</figure>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

// 2025 back to 2021, one row a year: the year and the team on the page's left line, the problem and
// what they built on the split line beside it, and the link to the wiki the row was read from.
function years(ctx) {
  const g = ctx.t.igem, t = g.years;
  const row = y => `<li class="year">
            <div class="year__mark">
              <time class="year__no" datetime="${esc(y.year)}">${esc(y.year)}</time>
              <span class="year__team" lang="en">${esc(y.team)}</span>
            </div>
            <div class="year__body">
              <h3>${esc(y.name)}</h3>
              <p class="year__line"><span class="year__label">${esc(g.qLabel)}</span>${esc(y.q)}</p>
              <p class="year__line"><span class="year__label">${esc(g.dLabel)}</span>${esc(y.d)}</p>
              <p class="year__meta">
                <span class="year__tags">${y.tags.map(x => `<span>${esc(x)}</span>`).join('')}</span>
                <a class="link" href="${esc(y.url)}" target="_blank" rel="noopener">${esc(t.link)}${arrow}</a>
              </p>
            </div>
          </li>`;
  return `<section class="section" id="years" aria-labelledby="years-h">
    <div class="wrap">
      <div class="section-head"><h2 id="years-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
      <ol class="years">
        ${t.items.map(row).join('\n        ')}
      </ol>
      <p class="years__note">${esc(t.note)}</p>
    </div>
  </section>`;
}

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
  const main = `<main id="top">
  ${hero(ctx)}

  ${what(ctx)}

  ${now(ctx)}

  ${awards(ctx)}

  ${years(ctx)}

  ${path(ctx)}
</main>`;
  // the closing screen says what this page's last word is, not the home page's
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, moments: ['pinned-chapters'], enter: true });
}
