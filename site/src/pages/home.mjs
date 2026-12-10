// The home page. Section order, parts and moments follow the dealt plan (kind: service):
// deal: hero split, nav split, close type, footer dark, rhythm space, buttons tonal, mark the client's logo
// moments: word-highlight (the statement in #field), pinned-chapters (#portfolio)
// photographs: every frame is cut to its own photograph's shape (shape() from the manifest), so no
// photograph on this page is cropped; where a frame has to fill what a screen leaves, the photograph
// keeps its shape and gives up width instead
// grounds: the page is white; #programmes (what is offered) and #field (people) are plates laid on it, never beside another ground; #proof and the closing stand on the deep ground
import { esc, ph, plain, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing, strip } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';
// Neither row stays three-up all the way down: under 640 the lab row's first photograph takes the
// whole width, and between 640 and 1023 the proof row's last one does. A sizes that still said 33vw
// there had the browser fetch a source a third of the width it was shown at, and the photograph
// arrived soft. Each row now declares what it actually measures (checked at 1920 down to 360).
// a justified row (.jrow): each photograph's share of the line is its ratio over the row's sum
// `upright` is the photograph's width where an upright tablet wraps the row (see #lab and #proof in site.css)
const jsizes = (ar, sum, phone, upright) => `(min-width:1440px) ${Math.ceil(1232 * ar / sum)}px, (min-width:1024px) calc((100vw - 208px) * ${(ar / sum).toFixed(3)}), ${upright ? `(min-width:640px) and (orientation:portrait) ${upright}, ` : ''}(min-width:640px) calc((100vw - 144px) * ${(ar / sum).toFixed(3)}), ${phone}`;
const THIRD = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 33vw, 44vw';
const THIRD_LEAD = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 33vw, 92vw';
const PAIR = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw';
const PAIR_WIDE = '(min-width:1440px) 420px, (min-width:1024px) 30vw, 92vw';
// every frame on this page is cut to its photograph's own shape (shape() from the manifest), so no
// photograph is cropped; a frame never asks for a file wider than the frame itself
const HALF_TALL = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';

function hero(ctx) {
  const t = ctx.t.hero;
  // The first screen is an intro pair over a strip of photographs (2026-12-08, after thenewgen.com): the
  // headline large on the left seven columns, the lead, the one button and the award on the right four, and
  // under them a row of photographs at one height, each at its own width, so none of them is cropped.
  // The award is its own small card with the trophy on it, linked to the results.
  const award = `<a class="hero__award hero__news m-nolift" href="#proof">
          ${img(ctx, 'trophy-one', { alt: '', sizes: '56px', lqip: false, eager: true })}
          <span class="hero__award-text"><span class="hero__award-label">${esc(t.float.label)}</span><span class="hero__award-title">${esc(t.float.title)}</span></span>${arrow}
        </a>`;
  return `<section class="hero hero--intro" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head intro">
        <div class="intro__title hero__text">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="hero-h">${ph(t.h1)}</h1>
        </div>
        <div class="intro__side">
          <p class="hero__lead">${ph(t.lead)}</p>
          <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.cta)}${arrow}</a></div>
          ${award}
        </div>
      </div>
      ${strip(ctx, t.strip, { eager: 4, label: t.stripLabel })}
    </div></div>
  </section>`;
}

function programmes(ctx) {
  const t = ctx.t.programmes;
  return `<section class="section plate plate--mist" id="programmes" aria-labelledby="programmes-h">
    <div class="wrap">
      <div class="section-head"><h2 id="programmes-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
      <div class="grid grid--top fill" data-peek>
        <ul class="rows span-6">
          ${t.rows.map(r => `<li data-peek-to="${r.key}"><span class="rows__name">${esc(r.name)}</span><p>${esc(r.line)}</p>${img(ctx, r.photo, { cls: 'rows__photo', alt: r.alt, sizes: '(min-width:1024px) 1px, (min-width:640px) 240px, 100vw' })}</li>`).join('\n          ')}
        </ul>
        <div class="shot span-6 start-7" style="aspect-ratio:${shape(ctx, t.rows[0].photo).ar}">
          ${t.rows.map((r, i) => img(ctx, r.photo, { alt: r.alt, sizes: HALF_TALL, attrs: `data-peek-for="${r.key}"${i ? ' hidden' : ''}` })).join('\n          ')}
        </div>
      </div>
      <script>(function(g){if(matchMedia('(max-width:1023px)').matches)g.removeAttribute('data-peek');else g.querySelectorAll('[data-peek-to]').forEach(function(r){r.tabIndex=0})})(document.currentScript.previousElementSibling)</script>
    </div>
  </section>`;
}

export function lab(ctx) {
  const t = ctx.t.lab;
  return `<section class="section" id="lab" aria-labelledby="lab-h">
    <div class="wrap">
      <div class="section-head"><h2 id="lab-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
      <div class="jrow lab__row" style="--sum:${t.photos.reduce((a, p) => a + shape(ctx, p.slug).ar, 0).toFixed(3)}">
        ${t.photos.map((p, i, all) => { const ars = all.map(q => shape(ctx, q.slug).ar), sum = ars.reduce((a, b) => a + b, 0);
          return `<figure style="--ar:${ars[i]}">${img(ctx, p.slug, { alt: p.alt, sizes: jsizes(ars[i], sum, i === 0 ? '92vw' : `calc((100vw - 60px) * ${(ars[i] / (sum - ars[0])).toFixed(3)})`, i === 0 ? '92vw' : `calc((100vw - 120px) * ${(ars[i] / (sum - ars[0])).toFixed(3)})`) })}</figure>`; }).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function field(ctx) {
  const t = ctx.t.field;
  return `<section class="section plate plate--sage" id="field" aria-labelledby="field-h">
    <div class="wrap">
      <div class="grid grid--top fill field__grid">
        <div class="span-5 field__text">
          <div class="section-head"><h2 id="field-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <p class="field__more" data-moment="word-highlight" data-moment-opts='{"from":1,"to":0.95}'>${ph(t.p2)}</p>
        </div>
        <div class="span-6 start-7 field__media">
          <figure class="field__main" style="aspect-ratio:${shape(ctx, t.photo).ar}">${img(ctx, t.photo, { alt: t.alt, sizes: HALF })}</figure>
        </div>
      </div>
    </div>
  </section>`;
}

function proof(ctx) {
  const t = ctx.t.proof; const url = ctx.config.proof?.resultsUrl;
  return `<section class="section ground-inverse" id="proof" aria-labelledby="proof-h">
    <div class="wrap">
      <div class="grid grid--top proof__head">
        <div class="section-head span-5"><h2 id="proof-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <ol class="ledger span-6 start-7">
          ${t.ledger.map(r => `<li><time datetime="${r.date.replace('.', '-')}">${esc(r.date)}</time><div><p class="ledger__title">${esc(r.title)}</p><p class="ledger__note">${esc(r.note)}</p>${r.awards ? `<ul class="ledger__awards">${r.awards.map(([a, gloss]) => `<li><span lang="en">${esc(a)}</span>${gloss ? `<span class="ledger__gloss">${esc(gloss)}</span>` : ''}</li>`).join('')}</ul>` : ''}</div></li>`).join('\n          ')}
        </ol>
      </div>
      ${url ? `<p class="proof__verify"><a class="link" href="${esc(url)}" rel="noopener">${esc(t.verify)}</a></p>` : ''}
      <div class="jrow proof__pair">
        ${t.photos.map((p, i, all) => { const ars = all.map(q => shape(ctx, q.slug).ar), sum = ars.reduce((a, b) => a + b, 0), last = i === all.length - 1;
          return `<figure style="--ar:${ars[i]}">${img(ctx, p.slug, { alt: p.alt, sizes: jsizes(ars[i], sum, '92vw', last ? '92vw' : `calc((100vw - 120px) * ${(ars[i] / (sum - ars[all.length - 1])).toFixed(3)})`) })}</figure>`; }).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function portfolio(ctx) {
  const t = ctx.t.portfolio;
  return `<section class="section" id="portfolio" style="--h: 2" data-moment="pinned-chapters" aria-labelledby="portfolio-h">
    <div class="wrap mo-pc__grid">
      <div class="mo-pc__text">
        <div class="section-head"><h2 id="portfolio-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <ol class="mo-pc__steps">
          ${t.steps.map(s => `<li class="mo-pc__step">
            <h3><span class="pf-mark">${esc(s.mark)}</span> <span>${esc(s.h3)}</span></h3>
            <p>${esc(s.p)}</p>
            <figure class="mo-pc__visual${s.wall ? ' mo-pc__visual--wall' : ''}">${s.wall
              ? img(ctx, s.photo, { cls: 'pf-wide', alt: s.alt, sizes: '(min-width:1024px) 1px, (min-width:640px) 90vw, 1px', lqip: false }) + img(ctx, s.photo + '-sq', { cls: 'pf-sq', alt: s.alt, sizes: '(min-width:1024px) 45vw, (min-width:640px) 1px, 90vw', lqip: false })
              : img(ctx, s.photo, { alt: s.alt, sizes: HALF })}</figure>
          </li>`).join('\n          ')}
        </ol>
        <p class="portfolio__go"><a class="link" href="${ctx.href('enquire')}">${esc(t.link)}${arrow}</a></p>
      </div>
      <div class="mo-pc__visuals frame"></div>
    </div>
  </section>`;
}

function faq(ctx) {
  const t = ctx.t.faq;
  return `<section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap">
      <div class="grid grid--top fill faq__grid">
        <div class="section-head span-5"><h2 id="faq-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <div class="faq span-6 start-7">
          ${t.items.map(i => `<div class="faq__item"><h3>${ph(i.q)}</h3><p>${esc(i.a)}</p></div>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>`;
}

// The doorway to the enquiry wizard: what happens next, and the first three questions. The answers
// are kept on the device (never in the URL) and the wizard page opens with them filled in. It is a
// group of choices and a link, not a form: nothing is sent from here.
function door(ctx) {
  const t = ctx.t.door; const f = ctx.t.form;
  const chip = (name, [value, label], type = 'radio') => `<label class="chip"><input type="${type}" name="${name}" value="${value}"><span>${esc(label)}</span></label>`;
  return `<section class="section section--contact" id="enquire" style="--hm: 2" aria-labelledby="enquire-h">
    <div class="wrap">
      <div class="grid grid--top fill door__grid">
        <div class="span-5 door__text">
          <div class="section-head"><h2 id="enquire-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <ol class="door__steps">
            ${t.steps.map((s, i) => `<li><span class="step-num" aria-hidden="true">${i + 1}</span><span>${esc(s)}</span></li>`).join('\n            ')}
          </ol>
          <div class="shot door__shot" style="aspect-ratio:${shape(ctx, t.photo).ar}">${img(ctx, t.photo, { alt: t.alt, sizes: '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw' })}</div>
        </div>
        <div class="door span-6 start-7" role="group" aria-labelledby="door-title" data-door>
          <p class="door__title" id="door-title">${esc(t.formTitle)}</p>
          <fieldset class="chips"><legend>${esc(f.role.label)}</legend>
            <div class="chips__row">${f.role.options.map(o => chip('role', o)).join('')}</div>
          </fieldset>
          <fieldset class="chips"><legend>${esc(f.grade.label)}</legend>
            <div class="chips__row chips__row--grades">${[5, 6, 7, 8, 9, 10, 11, 12].map(g => chip('grade', [String(g), 'G' + g])).join('')}</div>
          </fieldset>
          <fieldset class="chips"><legend>${esc(f.school.label)}</legend>
            <div class="chips__row">${f.school.options.map(o => chip('school', o)).join('')}</div>
          </fieldset>
          <div class="door__go"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(t.next)}${arrow}</a><p class="t-small muted">${esc(t.note)}</p></div>
        </div>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const { t, config, lang } = ctx;
  const main = `<main id="top">
  ${hero(ctx)}

  ${programmes(ctx)}

  ${lab(ctx)}

  ${field(ctx)}

  ${portfolio(ctx)}

  ${proof(ctx)}

  ${faq(ctx)}

  ${door(ctx)}
</main>`;
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'GEMS Academy',
    description: t.meta.description,
    address: { '@type': 'PostalAddress', addressLocality: lang.code === 'zh' ? '台北市' : 'Taipei', addressRegion: lang.code === 'zh' ? '內湖區' : 'Neihu District', addressCountry: 'TW' },
    ...(config.origin ? { url: config.origin + '/' } : {}),
  };
  return layout(ctx, {
    title: t.meta.title, description: t.meta.description, main, foot: closing(ctx),
    moments: ['pinned-chapters', 'word-highlight'], enter: true, jsonld,
  });
}
