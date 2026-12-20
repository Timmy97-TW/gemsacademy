// 加入我們（/join/，2026-12-19）。首屏、四種角色，接著五段照片（一起動手、走出去、同甘共苦、科學與人、實驗室），
// 最後是 LINE 訊息與聯絡方式。樣式在 css/pages.css 的 jn- 那一段；訊息的程式是 js/join.js，寫進頁面裡。
import { esc, ph, img, shape, arrow, phone, phoneHref } from '../lib/h.mjs';
import { layout, footer } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';
import fs from 'node:fs';

const joinJs = () => fs.readFileSync(new URL('../js/join.js', import.meta.url), 'utf8');

// 首屏和關於頁、研究頁同一套 .bhero：一張真實照片整幅淡進淺色底
function hero(ctx, t) {
  return `<section class="section section--flow bhero bhero--join" aria-labelledby="jn-h">
    <div class="bhero__pic">${img(ctx, 'join-mentor-watch', { alt: t.alt, sizes: '(min-width:1024px) 74vw, 100vw', eager: true, lqip: false })}</div>
    <div class="wrap"><div class="bhero__text">
      <p class="hero__kicker"><span class="dot"></span>${esc(t.kicker)}</p>
      <h1 id="jn-h">${ph(t.h1)}</h1>
      <p class="bhero__lead">${ph(t.lead)}</p>
      <div class="btn-row"><a class="btn btn--primary" href="#hello">${esc(t.btn)}${arrow}</a></div>
    </div></div>
  </section>`;
}

function roles(ctx, t) {
  return `<section class="section section--flow jn-roles" aria-labelledby="jn-roles-h">
    <div class="wrap">
      <h2 id="jn-roles-h">${ph(t.h2)}</h2>
      <ul class="jn-roles__list">${t.items.map(r => `
        <li><a class="jn-role jn-role--${r.id}" href="#hello" data-jn-role="${r.id}">
          ${img(ctx, r.photo, { alt: r.alt, sizes: '(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw' })}
          <span class="jn-role__text">
            <span class="jn-role__like">${icon(r.icon, 'jn-ic')}<span>${ph(r.like)}</span></span>
            <strong class="jn-role__name">${esc(r.name)}${arrow}</strong>
            <span class="jn-role__line">${ph(r.line)}</span>
          </span>
        </a></li>`).join('')}
      </ul>
    </div>
  </section>`;
}

const fig = (ctx, i, cls, sizes) => `<figure class="${cls}"${i.at ? ` style="--at:${i.at}"` : ''}>${img(ctx, i.slug, { alt: i.alt, sizes })}${i.cap ? `<figcaption>${esc(i.cap)}</figcaption>` : ''}</figure>`;
const section = (id, inner) => `<section class="section section--flow jn-s jn-${id}" aria-labelledby="jn-${id}-h">
    ${inner}
  </section>`;

// 一起動手：四張照片拼成一塊，標題佔左上角那一格
const together = (ctx, t) => section('together', `<div class="wrap jn-together__grid">
      <div class="jn-together__text"><h2 id="jn-together-h">${ph(t.h2)}</h2><p class="jn-lead">${ph(t.lead)}</p></div>
      ${t.items.map(i => fig(ctx, i, `jn-pic jn-pic--${i.id}`, i.id === 'bench' ? '(min-width:1024px) 58vw, 100vw' : '(min-width:1024px) 34vw, (min-width:640px) 48vw, 92vw')).join('\n      ')}
    </div>`);

// 走出去：滿版的稻田上下淡進底色，兩張小照片壓在右邊
const outside = (ctx, t) => section('outside', `<div class="wrap jn-outside__head"><h2 id="jn-outside-h">${ph(t.h2)}</h2><p class="jn-lead">${ph(t.lead)}</p></div>
    <div class="jn-outside__stage">
      <div class="jn-outside__main">${img(ctx, t.main.slug, { alt: t.main.alt, sizes: '100vw' })}</div>
      <div class="wrap jn-outside__side">${t.items.map(i => fig(ctx, i, 'jn-pic', '(min-width:1024px) 24vw, 46vw')).join('')}</div>
    </div>`);

// 同甘共苦：一條貫穿左右的照片帶
const team = (ctx, t) => section('team', `<div class="wrap jn-team__head"><h2 id="jn-team-h">${ph(t.h2)}</h2><p class="jn-lead">${ph(t.lead)}</p></div>
    <div class="jn-team__strip">${t.items.map(i => `<figure class="jn-pic" style="--ar:${shape(ctx, i.slug).ar}${i.at ? `;--at:${i.at}` : ''}">${img(ctx, i.slug, { alt: i.alt, sizes: '(min-width:1024px) 36vw, 50vw' })}</figure>`).join('')}</div>`);

// 科學與人：一大一小兩張疊在一起
const growth = (ctx, t) => section('growth', `<div class="wrap jn-growth__grid">
      <div class="jn-growth__text"><h2 id="jn-growth-h">${ph(t.h2)}</h2><p class="jn-lead">${ph(t.lead)}</p><p class="jn-growth__end">${ph(t.end)}</p></div>
      ${fig(ctx, t.main, 'jn-pic jn-growth__main', '(min-width:1024px) 56vw, 100vw')}
      ${fig(ctx, t.small, 'jn-pic jn-growth__small', '(min-width:1024px) 24vw, 44vw')}
    </div>`);

// 實驗室：標題壓在大照片裡，下面三件做過的事
const lab = (ctx, t) => section('lab', `<div class="wrap">
      <div class="jn-lab__grid">
        <div class="jn-lab__main">${img(ctx, t.main.slug, { alt: t.main.alt, sizes: '(min-width:1024px) 62vw, 100vw' })}<div class="jn-lab__text"><h2 id="jn-lab-h">${ph(t.h2)}</h2>${t.lead ? `<p class="jn-lead">${ph(t.lead)}</p>` : ''}</div></div>
        ${t.items.map(i => fig(ctx, i, 'jn-pic', '(min-width:1024px) 30vw, 48vw')).join('')}
      </div>
      <dl class="jn-facts">${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${ph(f.v)}</dd></div>`).join('')}</dl>
    </div>`);

function hello(ctx, t) {
  const { config, lang } = ctx; const f = ctx.t.form; const o = f.off; const c = config.contact; const where = c.address?.[lang.code];
  const chip = (name, [value, label], type) => `<label class="chip"><input type="${type}" name="${name}" value="${value}"><span>${esc(label)}</span></label>`;
  return `<section class="section section--flow jn-hello" id="hello" aria-labelledby="jn-hello-h">
    <div class="wrap jn-hello__grid">
      <div class="jn-hello__side">
        <h2 id="jn-hello-h" tabindex="-1">${ph(t.h2)}</h2>
        <p class="jn-hello__lead" data-jn-needs hidden><span class="jn-wide">${ph(t.lead)}</span><span class="jn-narrow">${ph(t.leadPhone)}</span></p>
      </div>
      <div class="jn-panel" role="group" aria-labelledby="jn-hello-h" data-jn-panel hidden>
        <fieldset class="chips"><legend>${esc(t.role)}<span class="opt">${esc(f.multi)}</span></legend>
          <div class="chips__row">${t.roles.map(x => chip('role', x, 'checkbox')).join('')}</div></fieldset>
        <fieldset class="chips"><legend>${esc(t.who)}</legend>
          <div class="chips__row">${t.whos.map(x => chip('who', x, 'radio')).join('')}</div></fieldset>
        <div class="jn-msg">
          <h3 class="t-label muted">${esc(o.msgLabel)}</h3>
          <p class="jn-msg__text" data-jn-msg>${esc(t.msg.hello + t.msg.none)}</p>
          <div class="jn-msg__go"><button class="btn btn--primary" type="button" data-jn-copy data-label="${esc(o.copyMsg)}"><span data-copy-label>${esc(o.copyMsg)}</span></button>
            <p class="jn-msg__local">${esc(t.local)}</p></div>
        </div>
      </div>
      <dl class="reach jn-reach">
        ${c.lineId ? `<div><dt>${esc(f.reach.line)}</dt><dd><span data-jn-line>${esc(c.lineId)}</span> <button class="linklike jn-copyid" type="button" data-jn-copyid data-label="${esc(o.copyId)}" aria-label="${esc(o.copyIdLabel)}" hidden><span data-copy-label>${esc(o.copyId)}</span></button></dd></div>` : ''}
        ${c.phone ? `<div><dt>${esc(f.reach.phone)}</dt><dd><a href="${phoneHref(ctx)}">${esc(phone(ctx))}</a></dd></div>` : ''}
        ${where ? `<div><dt>${esc(f.reach.address)}</dt><dd>${esc(where).replace(/\d+巷\d+號\d+樓之\d+/, m => `<span class="ph">${m}</span>`)}${c.mapUrl ? `<br><a class="link" href="${esc(c.mapUrl)}" rel="noopener">${esc(f.reach.map)}${arrow}</a>` : ''}</dd></div>` : ''}
      </dl>
      <p class="sr-only" role="status" data-jn-status></p>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.join; const o = ctx.t.form.off;
  const i18n = { msg: t.hello.msg, copied: o.copied, copyFailed: o.copyFailed };
  const main = `<main id="top" class="page page--join">
  ${hero(ctx, t.hero)}
  ${roles(ctx, t.roles)}
  ${together(ctx, t.together)}
  ${outside(ctx, t.outside)}
  ${team(ctx, t.team)}
  ${growth(ctx, t.growth)}
  ${lab(ctx, t.lab)}
  ${hello(ctx, t.hello)}
</main>
<script type="application/json" id="join-i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>
<script>(function(){${joinJs().replace(/^\s*\/\/.*$/gm, '').replace(/<\/script/gi, '<\\/script')}})()</script>`;
  return layout(ctx, { title: t.title, description: t.description, main, foot: footer(ctx), styles: ['pages.css'], bodyClass: 'is-page' });
}
