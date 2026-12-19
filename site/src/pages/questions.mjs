// The questions (/faq/). 2026-12-11 (owner): eight basic questions in one list, no groups
// (src/content/pages/questions.mjs). Each answer repeats a fact another page of the site already states, or one
// confirmed in site.config.mjs (the address): nothing is new here. The page is a list and runs at its natural
// height. Every question is open (no accordion): it works without script.
// 第七十七批（2026-12-18）：首屏和題目合成一段，左邊標題與一張照片、右邊六題，第一個畫面就看得到題目；
// 原本首屏的大照片 window-two-backs 拿掉。1023 以下照片排在題目後面。
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { way } from '../lib/way.mjs';

function fill(ctx, s) {
  const c = ctx.config.contact, l = ctx.lang.code;
  return s.replace('{address}', c.address?.[l] || c.district[l]);
}

function item(ctx, i) {
  const c = ctx.config.contact;
  const more = !i.href && i.hash ? `<p class="qa__more"><a class="link" href="#${i.hash}">${esc(i.link)}${arrow}</a></p>` : i.href ? `<p class="qa__more"><a class="link" href="${ctx.href(i.href)}${i.hash ? '#' + i.hash : ''}">${esc(i.link)}${arrow}</a></p>`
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
  <section class="section section--flow qa" id="list" aria-labelledby="qa-h">
    <div class="wrap">
      <div class="qa__grid">
        <header class="page-head qa__head">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="qa-h">${ph(t.h1)}</h1>
          ${t.lead ? `<p class="t-lead">${ph(t.lead)}</p>` : ''}
        </header>
        <div class="qa__list">
          ${t.items.map(i => item(ctx, i)).join('\n          ')}
        </div>
        <figure class="qa__shot" style="aspect-ratio:${shape(ctx, t.photo).ar}">${img(ctx, t.photo, { alt: t.photoAlt, sizes: '(min-width:1440px) 360px, (min-width:1024px) 26vw, (min-width:640px) 360px, calc(100vw - 48px)' })}</figure>
      </div>
    </div>
  </section>

  ${way(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
