// Academic and industry collaboration (/collaborate/): the page a researcher lands on from our letter.
// Copy and sources: src/content/pages/collaborate.mjs. Built from the components /outreach/ and /works/
// already use (.out-fig, .out-list, .out-photos, .facts, .plate); the one new thing is the maturity matrix in
// "how far the students get" (.co-mat), because that is the section this reader stops at. Its own styles are
// at the end of src/css/pages.css under the .co- prefix.
//
// Sections in reading order: who we are → how far the students get → what we would ask → what happens to what
// you say → who has already said yes → contact. The ask and its terms sit next to each other on purpose: the
// first question a reader has after "written into the public record" is "with my name on it?".
//
// Rules: no student is named; people consulted are named only down to the institution; lab ability is written
// as six areas and four maturity levels, never as individual techniques, reagents, equipment or conditions.
// The contact block carries no email because site.config.mjs has none yet (contact.email is null).
import { esc, ph, img, shape, arrow, lineUrl } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const fig = (ctx, p, sizes, eager = false) => `<figure class="out-fig" style="--ar:${shape(ctx, p.slug).ar}">
            <div class="out-fig__pic" style="aspect-ratio:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes, eager })}</div>
            ${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}
          </figure>`;

const photos = (ctx, list) => `<div class="out-photos out-photos--${list.length}">
        ${list.map(p => fig(ctx, p, list.length > 2 ? '(min-width:1024px) 30vw, 100vw' : '(min-width:1024px) 45vw, 100vw')).join('\n        ')}
      </div>`;

// one row of the list component /outreach/ uses: a small key, a heading, a line of prose
const rows = list => `<ol class="out-list">
          ${list.map(e => `<li><span class="out-list__k">${esc(e.k)}</span><div><h3>${esc(e.h3)}</h3><p>${esc(e.p)}</p></div></li>`).join('\n          ')}
        </ol>`;

// The maturity matrix. Every row shows all four levels in the same order, so the colours line up down the
// six rows and the whole picture reads in one pass; the levels that do not apply are dimmed and hidden from
// screen readers (the row's own sentence says it in words), and on a phone only the ones that apply are shown.
function matrix(t) {
  const ids = t.legend.map(l => l.id);
  const label = Object.fromEntries(t.legend.map(l => [l.id, l.k]));
  return `<ol class="co-mat">
        ${t.entries.map(e => `<li>
          <div class="co-mat__head"><span class="co-mat__k">${esc(e.k)}</span><h3>${esc(e.h3)}</h3></div>
          <ul class="co-mat__marks">
            ${ids.map(id => {
              const on = e.marks.includes(id);
              return `<li class="co-mark${on ? ' is-on' : ''}" data-lv="${id}"${on ? '' : ' aria-hidden="true"'}><span class="co-dot"></span>${esc(label[id])}</li>`;
            }).join('')}
          </ul>
          <p class="co-mat__p">${esc(e.p)}</p>
        </li>`).join('\n        ')}
      </ol>`;
}

// The phone number as a link, in the international form the config's local number implies (the page sets
// format-detection: telephone=no, so nothing is linked unless we link it).
const telHref = phone => {
  const d = String(phone || '').replace(/\D/g, '');
  return d ? `tel:${d.startsWith('0') ? '+886' + d.slice(1) : '+' + d}` : null;
};

function contact(ctx) {
  const t = ctx.t.collaborate.contact, c = ctx.config.contact;
  const value = f => {
    const href = f.kind === 'tel' ? telHref(c.phone) : f.kind === 'line' && c.lineId ? lineUrl(c.lineId) : null;
    return href ? `<a href="${esc(href)}"${f.kind === 'line' ? ' rel="noopener"' : ''}>${esc(f.v)}</a>` : esc(f.v);
  };
  return `<dl class="facts co-reach">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${value(f)}${f.note ? `<span class="co-reach__note">${esc(f.note)}</span>` : ''}</dd></div>`).join('\n          ')}
        </dl>`;
}

export function render(ctx) {
  const t = ctx.t.collaborate;
  const main = `<main id="top" class="page page--co">
  <section class="section section--flow co-hero" aria-labelledby="co-h">
    <div class="wrap">
      <div class="grid grid--top">
        <header class="page-head span-7">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="co-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
          <nav class="qa-jump" aria-label="${esc(t.jump)}">
            ${t.jumps.map(([h, l]) => `<a href="${esc(h)}">${esc(l)}</a>`).join('')}
          </nav>
        </header>
        <div class="span-5 start-8 co-hero__shot">${fig(ctx, t.hero, '(min-width:1440px) 520px, (min-width:1024px) 40vw, 100vw', true)}</div>
      </div>
    </div>
  </section>

  <section class="section section--flow plate plate--mist co-who" id="who" aria-labelledby="who-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="who-h">${ph(t.who.h2)}</h2>
          <p>${esc(t.who.p)}</p>
          <p class="co-who__links">${t.who.links.map(([p, l]) => `<a class="link" href="${ctx.href(p)}">${esc(l)}${arrow}</a>`).join('')}</p>
        </div>
        <dl class="facts span-6 start-7">
          ${t.who.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>

  <section class="section section--flow co-level" id="level" aria-labelledby="level-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-6">
          <h2 id="level-h">${ph(t.level.h2)}</h2>
          <p>${esc(t.level.p)}</p>
          <p class="co-level__note">${esc(t.level.note)}</p>
        </div>
        <div class="span-5 start-8 co-legend" role="group" aria-labelledby="legend-h">
          <p class="co-legend__h" id="legend-h">${esc(t.level.legendH)}</p>
          <dl>
            ${t.level.legend.map(l => `<div><dt data-lv="${l.id}"><span class="co-dot"></span>${esc(l.k)}</dt><dd>${esc(l.v)}</dd></div>`).join('\n            ')}
          </dl>
        </div>
      </div>
      ${matrix(t.level)}
      <p class="co-level__p2">${esc(t.level.p2)}</p>
      ${photos(ctx, t.level.photos)}
    </div>
  </section>

  <section class="section section--flow plate plate--sage co-ask" id="ask" aria-labelledby="ask-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-4">
          <h2 id="ask-h">${ph(t.ask.h2)}</h2>
          <p>${esc(t.ask.p)}</p>
        </div>
        <div class="span-7 start-6">
          ${rows(t.ask.entries)}
          <p class="co-not">${esc(t.ask.p2)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flow co-how" id="how" aria-labelledby="how-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="how-h">${ph(t.how.h2)}</h2>
          <p>${esc(t.how.p)}</p>
        </div>
        <dl class="facts span-6 start-7">
          ${t.how.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>

  <section class="section section--flow plate plate--mist co-past" id="past" aria-labelledby="past-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-4">
          <h2 id="past-h">${ph(t.past.h2)}</h2>
          <p>${esc(t.past.p)}</p>
          <p><a class="link" href="${ctx.href('outreach')}">${esc(t.past.link)}${arrow}</a></p>
        </div>
        <div class="span-7 start-6 co-names">
          ${rows(t.past.entries)}
        </div>
      </div>
      <div class="grid grid--top co-pipe">
        <div class="span-4 co-pipe__head">
          <h3>${esc(t.past.pipe.h3)}</h3>
          <p>${esc(t.past.pipe.p)}</p>
        </div>
        <div class="span-7 start-6">
          <ol class="co-pipe__list">
            ${t.past.pipe.rows.map(([k, n, span]) => `<li><span class="co-pipe__k">${esc(k)}</span><span class="co-pipe__n">${esc(n)}</span><span class="co-pipe__d">${esc(span)}</span></li>`).join('\n            ')}
          </ol>
          <p class="co-pipe__note">${esc(t.past.pipe.note)}</p>
        </div>
      </div>
      ${photos(ctx, t.past.photos)}
    </div>
  </section>

  <section class="section section--flow co-reach-sec" id="reach" aria-labelledby="reach-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="reach-h">${ph(t.contact.h2)}</h2>
          <p>${esc(t.contact.p)}</p>
          <p><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(t.contact.link)}${arrow}</a></p>
        </div>
        <div class="span-6 start-7">
          ${contact(ctx)}
        </div>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
