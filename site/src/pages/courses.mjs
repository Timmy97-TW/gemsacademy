// Courses and tests. What the owner has given and nothing more: AP / IB / IGCSE coursework and the
// standardised tests an application asks for. No timetable, no hours, no price, no promise of a score —
// the page says plainly that the timetable is not published and why.
// deal: hero split, nav split, close type, footer dark
// moments: word-highlight (the statement in #why; lines-rise hides its own words until it plays, which
// leaves the section measuring empty, so it is not used here)
// photographs: every frame is cut to its own photograph's shape (ratio() from the manifest), so none is cropped
// grounds: the page is white; #why is a cool grey plate and #tests a sage one, with white #subjects between them
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';

function hero(ctx) {
  const t = ctx.t.courses.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
      </div>
      <div class="hero__media span-7 start-6" style="--ar:${ratio(ctx, 'classroom-lecture').ar}">
        ${img(ctx, 'classroom-lecture', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
      </div>
    </div></div>
  </section>`;
}

// the one section to stop at: the statement under the heading carries its colour as it is read
function why(ctx) {
  const t = ctx.t.courses.why;
  return `<section class="section plate plate--mist" id="why" aria-labelledby="why-h">
    <div class="wrap">
      <div class="grid grid--top fill why__grid">
        <div class="span-5 why__text">
          <div class="section-head">
            <h2 id="why-h">${ph(t.h2)}</h2>
            <p>${ph(t.p)}</p>
          </div>
          <p class="why__more" data-moment="word-highlight" data-moment-opts='{"from":1,"to":0.95}'>${ph(t.p2)}</p>
          <p><a class="link" href="${ctx.href('enquire')}">${esc(t.link)}${arrow}</a></p>
        </div>
        <div class="span-7 start-6 frame frame--photo" style="--ratio:${ratio(ctx, 'window-monstera').pct}%;--ar:${ratio(ctx, 'window-monstera').ar}">
          ${img(ctx, 'window-monstera', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

function subjects(ctx) {
  const t = ctx.t.courses.subjects;
  return `<section class="section" id="subjects" aria-labelledby="subjects-h">
    <div class="wrap">
      <div class="grid grid--top fill subjects__grid">
        <div class="span-5 subjects__text">
          <div class="section-head"><h2 id="subjects-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <ul class="marks" lang="en">${t.marks.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
          <p class="subjects__note">${ph(t.note)}</p>
        </div>
        <div class="span-7 start-6 frame frame--photo" style="--ratio:${ratio(ctx, 'pipette-hands').pct}%;--ar:${ratio(ctx, 'pipette-hands').ar}">
          ${img(ctx, 'pipette-hands', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

function tests(ctx) {
  const t = ctx.t.courses.tests;
  return `<section class="section plate plate--sage" id="tests" aria-labelledby="tests-h">
    <div class="wrap">
      <div class="grid grid--top fill tests__grid">
        <div class="span-5 tests__text">
          <div class="section-head"><h2 id="tests-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <dl class="facts">
            ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n            ')}
          </dl>
          <p class="tests__note">${ph(t.note)}</p>
        </div>
        <figure class="span-7 start-6 tests__shot" style="--ar:${ratio(ctx, 'classroom-empty').ar}">
          ${img(ctx, 'classroom-empty', { alt: t.alt, sizes: HALF })}
        </figure>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.courses;
  const main = `<main id="top">
  ${hero(ctx)}

  ${why(ctx)}

  ${subjects(ctx)}

  ${tests(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, moments: ['word-highlight'], enter: true });
}
