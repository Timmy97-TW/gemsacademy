// About, as two separate pages (the owner, 2026-12-10: no tab bar between them; each has its own header and
// links to the other at its foot). Plan, sources for every sentence, and the photographs considered: ops/about/方案.md.
// /about/      hero · founder (second, as the owner asked) · belief · inquiry · motto · days · who · to the team
// /about/team/ header with one photograph · three groups of name and role · back to About
// grounds: white, then a plate, then white again (two plates never touch). The founder and the "days" album stand
//   on the warm paper plate (--g-paper), the inquiry ledger on the lab's cool mist.
// warmth is carried by: the photographs chosen (hands, objects, backs, nobody posing), the paper ground, the
//   album's white-bordered prints, captions that state one small visible thing, two cards of the students' own
//   words from their wiki, and a slow rise as each print comes into view (CSS only; still under reduced motion).
// To move the founder back down, move the founder(ctx) line in render(); nothing else depends on its place.
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';
const ext = '<svg class="ab-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4"/></svg>';

function hero(ctx) {
  const t = ctx.t.about.hero, s = 'incubator-two-backs';
  return `<section class="hero hero--split ab-hero" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
      </div>
      <div class="hero__media span-6 start-7" style="--ar:${ratio(ctx, s).ar}">
        ${img(ctx, s, { alt: t.alt, sizes: HALF, eager: true })}
      </div>
    </div></div>
  </section>`;
}

// the founder, second on the page. Until his own words arrive this is the one paragraph of checkable fact,
// set as the body of a letter; t.letter (paragraphs) and t.sign (a photo slug of his signature) fill it later.
function founder(ctx) {
  const t = ctx.t.about.founder;
  const body = (t.letter?.length ? t.letter : [t.p]).map(p => `<p>${ph(p)}</p>`).join('');
  return `<section class="section section--flow plate plate--paper ab-founder" id="founder" aria-labelledby="founder-h">
    <div class="wrap">
      <div class="grid founder__grid">
        <figure class="span-4 start-2 founder__shot">
          <div class="founder__img" style="--ar:${ratio(ctx, 'jason-forum').ar}">${img(ctx, 'jason-forum', { alt: t.alt, sizes: '(min-width:1440px) 420px, (min-width:1024px) 30vw, 100vw' })}</div>
        </figure>
        <div class="span-5 start-7 founder__text">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h2 id="founder-h" lang="en">${esc(t.h2)}</h2>
          <p class="founder__role">${esc(t.role)}</p>
          <div class="ab-letter">${body}</div>
          ${t.sign ? `<p class="ab-sign">${img(ctx, t.sign, { alt: t.signAlt, sizes: '220px', lqip: false })}</p>` : ''}
          <p><a class="link" href="${ctx.href('about/team')}">${esc(t.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>`;
}

// the one statement: no photograph beside it, the sentence carries its colour as it is read
function belief(ctx) {
  const t = ctx.t.about.belief;
  return `<section class="section section--flow ab-belief" id="believe" aria-labelledby="believe-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <div class="section-head"><h2 id="believe-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        </div>
        <div class="span-6 start-7 ab-belief__say">
          <p class="belief__more" data-moment="word-highlight" data-moment-opts='{"from":1,"to":0.95}'>${ph(t.p2)}</p>
          <p><a class="link" href="${ctx.href('research')}">${esc(t.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>`;
}

// inquiry and practice: one year of one question as a ledger. What the students went through and left behind;
// no equipment, no course plan, no method.
function inquiry(ctx) {
  const t = ctx.t.about.inquiry, s = 'about-soil-scoop';
  return `<section class="section section--flow plate plate--mist ab-inq" id="inquiry" aria-labelledby="inquiry-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 ab-inq__head">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <div class="section-head"><h2 id="inquiry-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <figure class="ab-inq__shot">
            <div style="--ar:${ratio(ctx, s).ar}">${img(ctx, s, { alt: t.alt, sizes: '(min-width:1440px) 400px, (min-width:1024px) 30vw, 100vw' })}</div>
            <figcaption class="t-small muted">${esc(t.caption)}</figcaption>
          </figure>
        </div>
        <div class="span-7 start-6">
          <ol class="ab-ledger">
            ${t.rows.map(r => `<li><p class="ab-ledger__n" aria-hidden="true"><b>${esc(r.n)}</b>${r.u ? `<span>${esc(r.u)}</span>` : ''}</p><div><h3>${esc(r.k)}</h3><p>${esc(r.v)}</p></div></li>`).join('\n            ')}
          </ol>
          <p class="ab-src t-small"><a href="${esc(t.srcUrl)}" target="_blank" rel="noopener">${esc(t.src)}${ext}</a></p>
          <div class="ab-years">
            <p>${esc(t.yearsLabel)}</p>
            <ul>${t.years.map(([y, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(y + ' ' + t.yearAria)}">${esc(y)}${ext}</a></li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

// Vision · Passion · Mission: one photograph for each word, at its own shape, sides alternating
function motto(ctx) {
  const t = ctx.t.about.motto;
  return `<section class="section section--flow ab-vpm" id="motto" aria-labelledby="motto-h">
    <div class="wrap">
      <div class="ab-vpm__head"><h2 id="motto-h" lang="en">${ph(t.h2)}</h2></div>
      <ol class="ab-vpm__list">
        ${t.facts.map((f, i) => `<li class="ab-vpm__item">
          <figure class="ab-vpm__shot">${img(ctx, f.slug, { alt: f.alt, sizes: '(min-width:1440px) 420px, (min-width:900px) 31vw, 40vw' })}</figure>
          <div class="ab-vpm__text"><span class="ab-vpm__n" aria-hidden="true">0${i + 1}</span><h3 lang="en">${esc(f.k)}</h3><p>${esc(f.v)}</p></div>
        </li>`).join('\n        ')}
      </ol>
    </div>
  </section>`;
}

// the album: three to five photographs thrown down like prints on a table, each a little turned, overlapping
function days(ctx) {
  const t = ctx.t.about.days;
  return `<section class="section section--flow plate plate--paper ab-days" id="days" aria-labelledby="days-h">
    <div class="wrap">
      <div class="ab-album__head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <div class="section-head"><h2 id="days-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
      </div>
      <div class="ab-scatter ab-scatter--${t.items.length}">
        ${t.items.map((it, i) => `<figure class="ab-print ab-s${i + 1}"><div class="ab-print__img" style="--ar:${ratio(ctx, it.slug).ar}">${img(ctx, it.slug, { alt: it.alt, sizes: '(min-width:1024px) 40vw, 80vw' })}</div></figure>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

// the foot of the page: only the way across to the team
function who(ctx) {
  return `<section class="section section--flow ab-who" aria-label="${esc(ctx.t.about.next.kicker)}">
    <div class="wrap">
      ${across(ctx.t.about.next, ctx.href('about/team'))}
    </div>
  </section>`;
}

// the link from one About page to the other, at the foot of each
const across = (t, href) => `<a class="ab-across" href="${href}">
        <span class="ab-across__k">${esc(t.kicker)}</span>
        <span class="ab-across__p">${ph(t.p)}</span>
        <span class="ab-across__go">${esc(t.link)}${arrow}</span>
      </a>`;

export function render(ctx) {
  const t = ctx.t.about;
  const main = `<main id="top" class="page--about">
  ${hero(ctx)}

  ${founder(ctx)}

  ${motto(ctx)}

  ${days(ctx)}

  ${who(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, enter: true, styles: ['pages.css'] });
}

// /about/team/: its own header with one photograph of the place (no portraits: none are cleared for publication),
// three groups of name and role, and the way back to About. A person's own line shows only when it has been given.
export function renderTeam(ctx) {
  const t = ctx.t.about.team, s = 'labcoats-wall';
  const main = `<main id="top" class="page page--team">
  <section class="section section--flow team-hero" aria-labelledby="hero-h">
    <div class="wrap">
      <div class="grid ab-teamhead">
        <header class="page-head span-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="hero-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
        </header>
        <figure class="span-4 start-9 ab-teamhead__shot">
          <div style="--ar:${ratio(ctx, s).ar}">${img(ctx, s, { alt: t.alt, sizes: '(min-width:1440px) 400px, (min-width:1024px) 30vw, 100vw', eager: true })}</div>
        </figure>
      </div>
    </div>
  </section>

  ${t.groups.map((g, i) => `<section class="section section--flow team${i === 1 ? ' plate plate--mist' : ''}" aria-labelledby="team-${i}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4"><div class="section-head team__head"><h2 id="team-${i}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div></div>
        <ul class="team__list span-7 start-6">
          ${g.people.map(p => `<li class="person"><span class="person__name" lang="en">${esc(p.name)}</span><span class="person__role">${esc(p.role)}</span>${p.line ? `<span class="person__line">${esc(p.line)}</span>` : ''}</li>`).join('\n          ')}
        </ul>
      </div>
      ${i === t.groups.length - 1 ? across(t.back, ctx.href('about')) : ''}
    </div>
  </section>`).join('\n\n  ')}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
