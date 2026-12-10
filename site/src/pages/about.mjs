// About GEMS. Only what the owner has given: Neihu in Taipei, close to ten years of teaching, its own
// biology lab, G5–G12 students from different schools, and the Vision · Passion · Mission line that has
// been in the footer all along. No founder's name, no staff list, no registration number, no fees —
// and #who says plainly that the method itself is not published.
// deal: hero split, nav split, close type, footer dark
// moments: word-highlight (the statement in #belief)
// photographs: every frame is cut to its own photograph's shape (ratio() from the manifest), so none is cropped
// grounds: white page; #belief is a cool grey plate and #who a sage one, with white #motto between them
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';

function hero(ctx) {
  const t = ctx.t.about.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
        <div class="hero__foot"><p><span>${esc(t.foot)}</span></p></div>
      </div>
      <div class="hero__media span-7 start-6" style="--ar:${ratio(ctx, 'mentor-whiteboard').ar}">
        ${img(ctx, 'mentor-whiteboard', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
      </div>
    </div></div>
  </section>`;
}

// the one section to stop at: the statement under the heading carries its colour as it is read
function belief(ctx) {
  const t = ctx.t.about.belief;
  return `<section class="section plate plate--mist" id="belief" aria-labelledby="belief-h">
    <div class="wrap">
      <div class="grid grid--top fill belief__grid">
        <div class="span-5 belief__text">
          <div class="section-head"><h2 id="belief-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <p class="belief__more" data-moment="word-highlight" data-moment-opts='{"from":1,"to":0.95}'>${ph(t.p2)}</p>
          <p><a class="link" href="${ctx.href('igem')}">${esc(t.link)}${arrow}</a></p>
        </div>
        <div class="span-7 start-6 frame frame--photo" style="--ratio:${ratio(ctx, 'field-walk-in').pct}%;--ar:${ratio(ctx, 'field-walk-in').ar}">
          ${img(ctx, 'field-walk-in', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

function motto(ctx) {
  const t = ctx.t.about.motto;
  return `<section class="section" id="motto" aria-labelledby="motto-h">
    <div class="wrap">
      <div class="grid grid--top fill motto__grid">
        <div class="span-5 motto__text">
          <div class="section-head"><h2 id="motto-h" lang="en">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <dl class="facts">
            ${t.facts.map(f => `<div><dt lang="en">${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n            ')}
          </dl>
          <p class="motto__note">${ph(t.note)}</p>
        </div>
        <div class="span-7 start-6 frame frame--photo" style="--ratio:${ratio(ctx, 'forum-audience').pct}%;--ar:${ratio(ctx, 'forum-audience').ar}">
          ${img(ctx, 'forum-audience', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

function who(ctx) {
  const t = ctx.t.about.who;
  return `<section class="section plate plate--sage" id="who" aria-labelledby="who-h">
    <div class="wrap">
      <div class="grid grid--top fill who__grid">
        <div class="span-5 who__text">
          <div class="section-head"><h2 id="who-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <dl class="facts">
            ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n            ')}
          </dl>
          <p class="who__note">${ph(t.note)}</p>
        </div>
        <figure class="span-7 start-6 who__shot" style="--ar:${ratio(ctx, 'incubator-two-backs').ar}">
          ${img(ctx, 'incubator-two-backs', { alt: t.alt, sizes: HALF })}
        </figure>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.about;
  const main = `<main id="top">
  ${hero(ctx)}

  ${belief(ctx)}

  ${motto(ctx)}

  ${who(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, moments: ['word-highlight'], enter: true });
}
