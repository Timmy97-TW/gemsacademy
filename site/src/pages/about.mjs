// About GEMS. Only what the owner has given: Neihu in Taipei, close to ten years of teaching, its own
// biology lab, G5–G12 students from different schools, and the Vision · Passion · Mission line that has
// been in the footer all along. Since 2026-12-10 the owner wants two pages under About: GEMS (the spirit,
// and the founder, Jason, seen once) and the research team (/about/team/: names and roles only, no
// photographs). A tab bar under the header joins the two. #who says plainly that the method is not published.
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
      <div class="hero__media span-7 start-6" style="--ar:${ratio(ctx, 'incubator-two-backs').ar}">
        ${img(ctx, 'incubator-two-backs', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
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
          <p><a class="link" href="${ctx.href('research')}">${esc(t.link)}${arrow}</a></p>
        </div>
        <div class="span-7 start-6 frame frame--photo" style="--ratio:${ratio(ctx, 'field-walk-in').pct}%;--ar:${ratio(ctx, 'field-walk-in').ar}">
          ${img(ctx, 'field-walk-in', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

// the two About pages share one tab bar; the current one is marked
function tabs(ctx, on) {
  const t = ctx.t.about.tabs;
  const a = (id, label) => `<a href="${ctx.href(id === 'team' ? 'about/team' : 'about')}"${on === id ? ' aria-current="page"' : ''}>${esc(label)}</a>`;
  return `<nav class="subtabs" aria-label="${esc(t.aria)}"><div class="wrap"><div class="subtabs__row">${a('about', t.gems)}${a('team', t.team)}</div></div></nav>`;
}

// how the place works day to day: four plain statements, no photograph
function spirit(ctx) {
  const t = ctx.t.about.spirit;
  return `<section class="section section--flow" id="spirit" aria-labelledby="spirit-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4"><div class="section-head spirit__head"><h2 id="spirit-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div></div>
        <div class="span-7 start-6">
          <ol class="spirit__list">
            ${t.items.map((f, i) => `<li><span class="spirit__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(f.k)}</h3><p>${esc(f.v)}</p></li>`).join('\n            ')}
          </ol>
          <p class="spirit__note">${ph(t.note)}</p>
        </div>
      </div>
    </div>
  </section>`;
}

// the founder, once: his photograph from the public forum, his name, and a link to the team page
function founder(ctx) {
  const t = ctx.t.about.founder;
  return `<section class="section section--flow plate plate--sage" id="founder" aria-labelledby="founder-h">
    <div class="wrap">
      <div class="grid founder__grid">
        <figure class="span-5 founder__shot">
          <div class="founder__img" style="--ar:${ratio(ctx, 'jason-forum').ar}">${img(ctx, 'jason-forum', { alt: t.alt, sizes: '(min-width:1440px) 520px, (min-width:1024px) 38vw, 100vw' })}</div>
          <figcaption class="t-small muted">${esc(t.caption)}</figcaption>
        </figure>
        <div class="span-6 start-7 founder__text">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h2 id="founder-h" lang="en">${esc(t.h2)}</h2>
          <p class="founder__role">${esc(t.role)}</p>
          <p class="founder__p">${ph(t.p)}</p>
          <p><a class="link" href="${ctx.href('about/team')}">${esc(t.link)}${arrow}</a></p>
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
        <div class="span-7 start-6 frame frame--photo" style="--ratio:${ratio(ctx, 'forum-hall').pct}%;--ar:${ratio(ctx, 'forum-hall').ar}">
          ${img(ctx, 'forum-hall', { cls: 'frame__img', alt: t.alt, sizes: HALF })}
        </div>
      </div>
    </div>
  </section>`;
}

function who(ctx) {
  const t = ctx.t.about.who;
  return `<section class="section plate plate--mist" id="who" aria-labelledby="who-h">
    <div class="wrap">
      <div class="grid grid--top fill who__grid">
        <div class="span-5 who__text">
          <div class="section-head"><h2 id="who-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <dl class="facts">
            ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n            ')}
          </dl>
          <p class="who__note">${ph(t.note)}</p>
        </div>
        <figure class="span-7 start-6 who__shot" style="--ar:${ratio(ctx, 'labcoats-wall').ar}">
          ${img(ctx, 'labcoats-wall', { alt: t.alt, sizes: HALF })}
        </figure>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.about;
  const main = `<main id="top">
  ${tabs(ctx, 'about')}

  ${hero(ctx)}

  ${belief(ctx)}

  ${spirit(ctx)}

  ${founder(ctx)}

  ${motto(ctx)}

  ${who(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, moments: ['word-highlight'], enter: true, styles: ['pages.css'] });
}

// /about/team/: three groups, each a short list of name and role. No photographs, no biographies.
export function renderTeam(ctx) {
  const t = ctx.t.about.team;
  const main = `<main id="top" class="page page--team">
  ${tabs(ctx, 'team')}

  <section class="section section--flow team-hero" aria-labelledby="hero-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="t-lead">${ph(t.lead)}</p>
      </header>
    </div>
  </section>

  ${t.groups.map((g, i) => `<section class="section section--flow team${i === 1 ? ' plate plate--mist' : ''}" aria-labelledby="team-${i}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4"><div class="section-head team__head"><h2 id="team-${i}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div></div>
        <ul class="team__list span-7 start-6">
          ${g.people.map(p => `<li class="person"><span class="person__name" lang="en">${esc(p.name)}</span><span class="person__role">${esc(p.role)}</span></li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </section>`).join('\n\n  ')}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
