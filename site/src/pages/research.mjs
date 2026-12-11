// Research (/research/): the menu's fifth item. The page answers one question a parent asks — what does a
// child actually go through doing research here — by walking one real project, ReLEAF (2026), from the first
// question to the talk in Paris: five steps, each with what the students did, what they ran into, and what came
// out of it. Every fact is on that year's own wiki (human-practices, results, jamboree); the copy and the
// sources are in src/content/pages/research.mjs. The six-year record is not retold here: the dark band near
// the end is the doorway to /igem/.
// 2026-12-10: the home page's lab, field and portfolio sections were rendered here word for word; they are
// gone from this page, so nothing on it repeats the home page. The portfolio (#portfolio) stays on the home
// page only — a separate session is redesigning it.
// photographs: backs and hands only, as on the home page; no frame has a recognisable face, and none is of
// equipment, a bench or a plan on a whiteboard. Each frame is cut to its own photograph's shape.
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

// 一列照片等高、每一張都是自己的比例，寬度照比例分配（pages.css 的 .rs-photos）。sizes 照同一個比例算：
// 整列約佔 90vw，一張就是 90vw × 自己那一份；640px 以下改成一張一張整寬疊著。
const rowSizes = (ctx, list, p) => {
  const sum = list.map(x => shape(ctx, x.slug).ar).reduce((a, b) => a + b, 0);
  const share = shape(ctx, p.slug).ar / sum;
  return `(min-width:1024px) ${Math.round(90 * share)}vw, (min-width:640px) ${Math.round(95 * share)}vw, calc(100vw - 48px)`;
};

function hero(ctx) {
  const t = ctx.t.research.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.talk || ctx.t.cta)}${arrow}</a></div>
        <div class="hero__foot"><p><span>${esc(t.foot)}</span></p></div>
      </div>
      <div class="hero__media span-7 start-6" style="--ar:${shape(ctx, 'field-line-walk').ar}">
        ${/* 直立的平板（1024 以上、長比寬高）首屏改成單欄、照片貼底，寬度是 40svh×比例、封頂 480px×比例＝720px；
             這個條件要排在 1440 前面，不然 1440 寬的直立螢幕會拿到 760px。版面在 css/pages.css 的同一條件裡。 */''}
        ${img(ctx, 'field-line-walk', { alt: t.alt, sizes: '(min-width:1024px) and (max-aspect-ratio:1/1) 740px, (min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw', eager: true })}
      </div>
    </div></div>
  </section>`;
}

// what the year was, in three figures, and where the facts come from
function intro(ctx) {
  const t = ctx.t.research.story;
  return `<section class="section section--flow rs-intro" id="one-project" aria-labelledby="intro-h">
    <div class="wrap">
      <div class="rs-intro__grid">
        <div class="section-head">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h2 id="intro-h">${ph(t.h2)}</h2>
          <p>${esc(t.p)}</p>
        </div>
        <dl class="facts">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
      <p class="rs-src">${esc(t.src)}${t.srcUrl ? ` <a class="link" href="${esc(t.srcUrl)}" target="_blank" rel="noopener">${esc(t.srcLink)}${arrow}</a>` : ''}</p>
    </div>
  </section>`;
}

// one step of the year: its number, what they did, what they ran into, what came out, then the photographs
function step(ctx, s, i) {
  const t = ctx.t.research.story, id = `step-${s.n}`;
  const ground = [1, 3].includes(i) ? ` plate plate--${i === 1 ? 'mist' : 'sage'}` : '';
  return `<section class="section section--flow rs-step${ground}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <header class="rs-step__head">
        <p class="rs-step__n" aria-hidden="true" lang="en">${esc(s.n)}</p>
        <div class="rs-step__title">
          <h2 id="${id}-h">${esc(s.h3)}</h2>
          <p class="rs-step__span">${esc(s.span)}</p>
        </div>
      </header>
      <div class="rs-step__grid">
        <div class="rs-step__text">
          <p><span class="rs-label">${esc(t.labels.did)}</span>${esc(s.did)}</p>
          <p><span class="rs-label">${esc(t.labels.turn)}</span>${esc(s.turn)}</p>
        </div>
        <div class="rs-step__got">
          <p class="rs-label">${esc(t.labels.got)}</p>
          <p>${esc(s.got)}</p>
          ${s.link ? `<p class="rs-step__more"><a class="link" href="${esc(s.link.url)}" target="_blank" rel="noopener">${esc(s.link.text)}${arrow}</a></p>` : ''}
        </div>
      </div>
      <div class="rs-photos rs-photos--${s.photos.length}">
        ${s.photos.map(p => `<figure class="rs-fig" style="--ar:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes: rowSizes(ctx, s.photos, p) })}</figure>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

// 2026-12-10：指導教授 Pak 在 2026 年 6 月分享裡的兩句話（0618 簡報第 30、33 頁），放在五步之後、六年成績之前
function voice(ctx) {
  const t = ctx.t.research.voice;
  return `<section class="section section--flow rs-voice plate plate--mist" id="voice" aria-labelledby="voice-h">
    <div class="wrap">
      <p class="hero__kicker" id="voice-h"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
      <figure class="rs-voice__fig">
        <blockquote>
          ${t.quotes.map(q => `<p>${ph(q.text)}</p>${q.orig ? `<p class="rs-voice__orig" lang="en">${esc(q.orig)}</p>` : ''}`).join('\n          ')}
        </blockquote>
        <figcaption>${esc(t.by)}</figcaption>
      </figure>
    </div>
  </section>`;
}

// the doorway to the six-year record: one photograph from Paris, one sentence, one link
function record(ctx) {
  const t = ctx.t.research.record;
  return `<section class="section plate plate--mist" id="record" aria-labelledby="record-h">
    <div class="wrap">
      <div class="grid grid--top record__grid">
        <div class="span-5 record__text">
          <div class="section-head"><h2 id="record-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <p class="record__links"><a class="link" href="${ctx.href('igem')}">${esc(t.link)}${arrow}</a>${(t.more || []).map(m => `<a class="link" href="${ctx.href(m.to)}">${esc(m.text)}${arrow}</a>`).join('')}</p>
        </div>
        <figure class="span-7 start-6 record__shot" style="aspect-ratio:${shape(ctx, 'trophies-table').ar}">
          ${img(ctx, 'trophies-table', { alt: t.alt, sizes: '(min-width:1440px) 760px, (min-width:1024px) 54vw, 100vw' })}
        </figure>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.research;
  const main = `<main id="top" class="page page--research">
  ${hero(ctx)}

  ${intro(ctx)}

  ${t.story.steps.map((s, i) => step(ctx, s, i)).join('\n\n  ')}

  ${voice(ctx)}

  ${record(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, enter: true, styles: ['pages.css'] });
}
