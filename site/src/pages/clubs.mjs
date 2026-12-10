// Academic competitions (GEMS Clubs). The owner asked that no competition be named on the site, so this
// page carries why a child goes deep in one subject and what that looks like, and names no competition,
// year or placing. #quiet says so plainly and points at the one record a parent can check (the iGEM page).
// deal: hero split, nav split, close type, footer dark
// moments: photo-chapters (#path, the four steps, one photograph at a time)
// photographs: every frame is cut to its own photograph's shape (ratio() from the manifest), so none is cropped;
// the four chapter photographs are used nowhere else on the page, as the moment asks
// grounds: the page is white; #depth is the one cool grey plate. #path (the moment) is the last section
// before the dark closing, as on the iGEM page: its own screen-high stage sets the gap to the footer
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';

function hero(ctx) {
  const t = ctx.t.clubs.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
        <div class="hero__foot"><p><span>${esc(t.foot)}</span></p></div>
      </div>
      <div class="hero__media span-7 start-6" style="--ar:${ratio(ctx, 'poster-practice').ar}">
        ${img(ctx, 'poster-practice', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
      </div>
    </div></div>
  </section>`;
}

function depth(ctx) {
  const t = ctx.t.clubs.what;
  return `<section class="section plate plate--mist" id="depth" aria-labelledby="depth-h">
    <div class="wrap">
      <div class="grid grid--top fill depth__grid">
        <div class="span-5 depth__text">
          <div class="section-head"><h2 id="depth-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <dl class="facts">
            ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n            ')}
          </dl>
        </div>
        <div class="span-7 start-6 frame frame--photo depth__shot" style="--ratio:${ratio(ctx, 'cabinet-three-backs').pct}%;--ar:${ratio(ctx, 'cabinet-three-backs').ar}">
          ${img(ctx, 'cabinet-three-backs', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

// the moment: one big photograph at a time, the chapter's panel on its lower left
function path(ctx) {
  const t = ctx.t.clubs.path;
  return `<section class="section" id="path" data-moment="photo-chapters" aria-labelledby="path-h">
    <div class="wrap mo-ph">
      <div class="mo-ph__head"><h2 id="path-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
      <ol class="mo-ph__list">
        ${t.chapters.map(c => `<li class="mo-ph__ch">
          <figure class="mo-ph__pic" style="--ar:${ratio(ctx, c.photo).ar}">${img(ctx, c.photo, { alt: c.alt, sizes: '(min-width:1024px) 92vw, 100vw' })}</figure>
          <h3>${esc(c.h3)}</h3>
          <p>${esc(c.p)}</p>
        </li>`).join('\n        ')}
      </ol>
    </div>
  </section>`;
}

function quiet(ctx) {
  const t = ctx.t.clubs.quiet;
  return `<section class="section" id="quiet" aria-labelledby="quiet-h">
    <div class="wrap">
      <div class="grid grid--top fill quiet__grid">
        <div class="span-5 quiet__text">
          <div class="section-head"><h2 id="quiet-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <p class="quiet__note">${ph(t.p2)}</p>
          <p><a class="link" href="${ctx.href('igem')}">${esc(t.link)}${arrow}</a></p>
        </div>
        <div class="span-7 start-6 frame frame--photo quiet__shot" style="--ratio:${ratio(ctx, 'poster-professor-2').pct}%;--ar:${ratio(ctx, 'poster-professor-2').ar}">
          ${img(ctx, 'poster-professor-2', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.clubs;
  const main = `<main id="top">
  ${hero(ctx)}

  ${depth(ctx)}

  ${quiet(ctx)}

  ${path(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, moments: ['photo-chapters'], enter: true });
}
