// The full list of questions (/faq/). The home page keeps four; this page has every question a parent or a
// student asks, in five groups (src/content/pages/questions.mjs). Each answer repeats a fact another page of the
// site already states, or one confirmed in site.config.mjs (address, phone, LINE): nothing is new here.
// The page is a list and runs at its natural height. Every question is open (no accordion): a parent can read
// down the page or search it, and it works without script.
// photographs: one beside the page head, one under the heading of three groups; each in its own shape.
import { esc, ph, img, shape, arrow, lineUrl } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
// 2026-12-11（複查第四批 #6）：三張分組照片在 1023 以下不顯示（pages.css），但設計套件的 system.js 在 load 後把所有
// loading="lazy" 改成 eager，照樣會下載。窄螢幕改給一張 1×1 的透明 gif，寬螢幕照常選 srcset。
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

function fill(ctx, s) {
  const t = ctx.t.questions, c = ctx.config.contact, l = ctx.lang.code;
  const ways = [c.lineId && t.reach.line.replace('{id}', c.lineId), c.phone && t.reach.phone.replace('{n}', c.phone)].filter(Boolean);
  return s.replace('{address}', c.address?.[l] || c.district[l]).replace('{reach}', t.reach.lead + ways.join(t.reach.join) + t.reach.tail);
}

function item(ctx, i) {
  const c = ctx.config.contact;
  const more = i.href ? `<p class="qa__more"><a class="link" href="${ctx.href(i.href)}${i.hash ? '#' + i.hash : ''}">${esc(i.link)}${arrow}</a></p>`
    : i.map && c.mapUrl ? `<p class="qa__more"><a class="link" href="${esc(c.mapUrl)}" rel="noopener">${esc(i.map)}${arrow}</a></p>` : '';
  return `<div class="qa__item">
            <h3>${ph(i.q)}</h3>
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
          <p class="t-lead">${ph(t.lead)}</p>
          <nav class="qa-jump" aria-label="${esc(t.jump)}">
            ${t.groups.map(g => `<a href="#${g.id}">${esc(g.h2)}<span>${g.items.length}</span></a>`).join('')}
          </nav>
        </header>
        <figure class="qa-hero__shot span-5 start-8" style="aspect-ratio:${shape(ctx, 'window-two-backs').ar}">
          ${img(ctx, 'window-two-backs', { alt: t.alt, sizes: '(min-width:1440px) 520px, (min-width:1024px) 40vw, 100vw', eager: true })}
        </figure>
      </div>
    </div>
  </section>

  ${t.groups.map((g, n) => `<section class="section section--flow qa${n % 2 ? ' plate plate--mist' : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 qa__side">
          <h2 id="${g.id}-h">${esc(g.h2)}</h2>
          ${g.photo ? `<figure class="qa__shot" style="aspect-ratio:${shape(ctx, g.photo).ar}"><picture><source media="(max-width: 1023px)" srcset="${BLANK}">${img(ctx, g.photo, { alt: g.alt, sizes: '(min-width:1440px) 412px, (min-width:1024px) 28vw, 100vw' })}</picture></figure>` : ''}
        </div>
        <div class="qa__list span-7 start-6">
          ${g.items.map(i => item(ctx, i)).join('\n          ')}
        </div>
      </div>
    </div>
  </section>`).join('\n\n  ')}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
