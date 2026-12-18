// Research (/research/): how a student does research here, in five steps. Each step is one sentence on what is done
// every year and one example from 2026 (ReLEAF); every fact is on that year's own wiki. Copy and sources are in
// src/content/pages/research.mjs. The six-year record is on /igem/ and is not retold here.
// 2026-12-12：結尾那一段「其他年份的題目，在 iGEM 那一頁」（#record）業主評 🔴，刪掉：業主不要一直把人導去別頁。
// 2026-12-10: the home page's lab, field and portfolio sections were rendered here word for word; they are
// gone from this page, so nothing on it repeats the home page. The portfolio (#portfolio) stays on the home
// page only — a separate session is redesigning it.
// photographs: backs and hands only, as on the home page; no frame has a recognisable face, and none is of
// equipment, a bench or a plan on a whiteboard. Each frame is cut to its own photograph's shape.
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

// 一列照片等高、每一張都是自己的比例，寬度照比例分配（pages.css 的 .rs-photos）。sizes 照同一個比例算：
// 1024 以上整列佔版心 7/12（約 53vw、封頂 750px），一張就是整列 × 自己那一份；639 以下只剩第一張，整寬。
const rowSizes = (ctx, list, p) => {
  const sum = list.map(x => shape(ctx, x.slug).ar).reduce((a, b) => a + b, 0);
  const share = shape(ctx, p.slug).ar / sum;
  return `(min-width:1440px) ${Math.round(750 * share)}px, (min-width:1024px) ${Math.round(53 * share)}vw, (min-width:640px) ${Math.round(95 * share)}vw, calc(100vw - 48px)`;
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

// 第七十七批（2026-12-18）：五步收成一段清單，每步左邊標題、一句做法、一句 2026 年的例子，右邊一排兩張等高照片；
// 手機只放第一張。原本的 #one-project（第一個問題，來自迦納的農民）併進第一步的例子。#step-01～05 的 id 保留，舊連結還有效。
function steps(ctx) {
  const t = ctx.t.research.story;
  return `<section class="section section--flow rs-steps" id="steps" aria-label="${esc(t.label)}">
    <div class="wrap">
      <ol class="rs-list">
        ${t.steps.map(s => `<li class="rs-st" id="step-${s.n}">
          <div class="rs-st__text">
            <p class="rs-st__n" aria-hidden="true" lang="en">${esc(s.n)}</p>
            <h2>${esc(s.h)}</h2>
            <p class="rs-st__p">${ph(s.p)}</p>
            <p class="rs-st__ex"><span class="rs-st__when">${esc(s.when)}</span>${esc(s.ex)}</p>
          </div>
          <div class="rs-photos">
            ${s.photos.map(p => `<figure class="rs-fig" style="--ar:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes: rowSizes(ctx, s.photos, p) })}</figure>`).join('')}
          </div>
        </li>`).join('\n        ')}
      </ol>
      <p class="rs-src">${esc(t.src)}</p>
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

export function render(ctx) {
  const t = ctx.t.research;
  const main = `<main id="top" class="page page--research">
  ${hero(ctx)}

  ${steps(ctx)}

  ${voice(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, enter: true, styles: ['pages.css'] });
}
