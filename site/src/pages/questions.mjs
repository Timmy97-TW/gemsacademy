// The questions (/faq/). 2026-12-11 (owner): eight basic questions in one list, no groups
// (src/content/pages/questions.mjs). Each answer repeats a fact another page of the site already states, or one
// confirmed in site.config.mjs (the address): nothing is new here. The page is a list and runs at its natural
// height. Every question is open (no accordion): it works without script.
// photographs: one beside the page head, one beside the list on a desktop (a phone loads only the first).
// 第二十四批（manager 裁示）：≤639px 首屏照片改放在問答後面（.qa-end__shot，同一張、同大小、不裁切），首屏那張在手機給透明 gif；640 以上不變。
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
// 2026-12-11（複查第四批 #6）：三張分組照片在 1023 以下不顯示（pages.css），但設計套件的 system.js 在 load 後把所有
// loading="lazy" 改成 eager，照樣會下載。窄螢幕改給一張 1×1 的透明 gif，寬螢幕照常選 srcset。
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

function fill(ctx, s) {
  const c = ctx.config.contact, l = ctx.lang.code;
  return s.replace('{address}', c.address?.[l] || c.district[l]);
}

function item(ctx, i) {
  const c = ctx.config.contact;
  const more = i.href ? `<p class="qa__more"><a class="link" href="${ctx.href(i.href)}${i.hash ? '#' + i.hash : ''}">${esc(i.link)}${arrow}</a></p>`
    : i.map && c.mapUrl ? `<p class="qa__more"><a class="link" href="${esc(c.mapUrl)}" rel="noopener">${esc(i.map)}${arrow}</a></p>` : '';
  return `<div class="qa__item"${i.id ? ` id="${i.id}"` : ''}>
            <h2>${ph(i.q)}</h2>
            ${i.a.map(p => `<p>${esc(fill(ctx, p))}</p>`).join('')}
            ${more}
          </div>`;
}

export function render(ctx) {
  const t = ctx.t.questions;
  const main = `<main id="top" class="page page--qa">
  <section class="section section--flow qa-hero" aria-labelledby="qa-h">
    <div class="wrap">
      <div class="grid grid--top qa-hero__grid">
        <header class="page-head span-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="qa-h">${ph(t.h1)}</h1>
          ${t.lead ? `<p class="t-lead">${ph(t.lead)}</p>` : ''}
        </header>
        <figure class="qa-hero__shot span-5 start-8" style="aspect-ratio:${shape(ctx, 'window-two-backs').ar}">
          <picture><source media="(max-width: 639px)" srcset="${BLANK}">${img(ctx, 'window-two-backs', { alt: t.alt, sizes: '(min-width:1440px) 520px, (min-width:1024px) 40vw, 100vw', eager: true })}</picture>
        </figure>
      </div>
    </div>
  </section>

  <section class="section section--flow qa" id="list" aria-label="${esc(t.list)}">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 qa__side">
          <figure class="qa__shot" style="aspect-ratio:${shape(ctx, t.photo).ar}"><picture><source media="(max-width: 1023px)" srcset="${BLANK}">${img(ctx, t.photo, { alt: t.photoAlt, sizes: '(min-width:1440px) 412px, (min-width:1024px) 28vw, 100vw' })}</picture></figure>
        </div>
        <div class="qa__list span-7 start-6">
          ${t.items.map(i => item(ctx, i)).join('\n          ')}
        </div>
        <figure class="qa-end__shot" style="aspect-ratio:${shape(ctx, 'window-two-backs').ar}"><picture><source media="(min-width: 640px)" srcset="${BLANK}">${img(ctx, 'window-two-backs', { alt: t.alt, sizes: '100vw' })}</picture></figure>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
