// Outside the lab (/outreach/): year by year, who the students went to see, whom they taught, and what changed
// in the project because of it. Copy and sources: src/content/pages/outreach.mjs. Every line is something the
// team's own public wiki states (2025, 2026) or something this site already showed from those wikis (2022–2024).
// No student is named. Photographs: groups, backs and hands only; each frame is the photograph's own shape.
// The page is a record and runs at its natural height.
import { esc, ph, plain, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const fig = (ctx, p, sizes, eager = false) => `<figure class="out-fig" style="--ar:${shape(ctx, p.slug).ar}">
            <div class="out-fig__pic" style="aspect-ratio:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes, eager })}</div>
            ${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}
          </figure>`;

// 2026-12-10：一段就是一個對象（農民與田野、學者與研究機構、產業、學校與大眾），側欄寫的是這一段跨了哪幾年，
// 每一條自己標年份。各年 wiki 的連結集中在頁尾的「這一頁怎麼寫的」。
function group(ctx, g, n) {
  return `<section class="section section--flow out-year${n % 2 ? ' plate plate--sage' : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 out-year__side">
          <p class="out-year__n">${esc(g.span)}</p>
          <h2 id="${g.id}-h">${ph(g.h2)}</h2>
          <p class="out-year__p">${esc(g.p)}</p>
        </div>
        <ol class="out-list span-7 start-6">
          ${g.entries.map(e => `<li><span class="out-list__k">${e.k.split(/\s*[・·]\s*/).map(x => `<span>${esc(x)}</span>`).join('')}</span><div><h3>${esc(e.h3)}</h3><p>${esc(e.p)}</p></div></li>`).join('\n          ')}
        </ol>
      </div>
      <div class="out-photos out-photos--${g.photos.length}">
        ${g.photos.map(p => fig(ctx, p, g.photos.length > 2 ? '(min-width:1024px) 30vw, 100vw' : '(min-width:1024px) 45vw, 100vw')).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.outreach;
  const main = `<main id="top" class="page page--out">
  <section class="section section--flow out-hero" aria-labelledby="out-h">
    <div class="wrap">
      <div class="grid grid--top">
        <header class="page-head span-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="out-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
          <nav class="qa-jump" aria-label="${esc(t.jump)}">
            ${t.groups.map(g => `<a href="#${g.id}">${esc(plain(g.h2))}<span>${g.entries.length}</span></a>`).join('')}
          </nav>
          <dl class="out-counts out-counts--hero">${t.counts.map(([n, k]) => `<div><dt>${esc(n)}</dt><dd>${esc(k)}</dd></div>`).join('')}</dl>
        </header>
        <div class="span-6 start-7 out-hero__shot">${fig(ctx, t.hero, '(min-width:1440px) 640px, (min-width:1024px) 48vw, 100vw', true)}</div>
      </div>
    </div>
  </section>

  <section class="section section--flow plate plate--mist out-why" aria-labelledby="why-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="why-h">${ph(t.why.h2)}</h2><p>${ph(t.why.p)}</p></div>
        <dl class="facts span-6 start-7">
          ${t.why.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>

  ${t.groups.map(group.bind(null, ctx)).join('\n\n  ')}

  <section class="section section--flow out-note" aria-labelledby="note-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="note-h">${ph(t.note.h2)}</h2></div>
        <div class="span-6 start-7 out-note__text">
          ${t.note.p.map(p => `<p>${esc(p)}</p>`).join('')}
          <p class="out-wikis"><span>${esc(t.note.wikisLabel)}</span>${t.note.wikis.map(w => `<a href="${esc(w.url)}" rel="noopener">${esc(w.year)}</a>`).join('')}</p>
          <p><a class="link" href="${ctx.href('igem')}">${esc(t.note.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
