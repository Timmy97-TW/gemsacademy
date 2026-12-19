// 加入我們（/join/，2026-12-19）。四段：首屏（老師站在學生身後的照片）、四種角色、
// 學生與老師各做什麼、LINE 訊息與聯絡方式。樣式在 css/pages.css 的 jn- 那一段；訊息的程式是 js/join.js，寫進頁面裡。
import { esc, ph, img, arrow } from '../lib/h.mjs';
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
      <div class="btn-row"><a class="btn btn--primary" href="#hello">${esc(t.btn)}</a></div>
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

function work(ctx, t) {
  return `<section class="section section--flow jn-work" aria-labelledby="jn-work-h">
    <div class="jn-work__pic">${img(ctx, t.photo.slug, { alt: t.photo.alt, sizes: '(min-width:1024px) 42vw, 100vw' })}</div>
    <div class="wrap jn-work__grid">
      <div class="jn-work__main">
        <h2 id="jn-work-h">${ph(t.h2)}</h2>
        <p class="jn-work__lead">${ph(t.lead)}</p>
        <table class="jn-steps">
          <thead><tr><td></td><th scope="col" class="jn-steps__s">${esc(t.student)}</th><th scope="col" class="jn-steps__t">${esc(t.teacher)}</th></tr></thead>
          <tbody>${t.steps.map(s => `
            <tr><th scope="row">${icon(s.icon, 'jn-ic')}<span>${esc(s.name)}</span></th><td class="jn-steps__s">${ph(s.student)}</td><td class="jn-steps__t">${ph(s.teacher)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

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
        ${c.phone ? `<div><dt>${esc(f.reach.phone)}</dt><dd><a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a></dd></div>` : ''}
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
  ${work(ctx, t.work)}
  ${hello(ctx, t.hello)}
</main>
<script type="application/json" id="join-i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>
<script>(function(){${joinJs().replace(/^\s*\/\/.*$/gm, '').replace(/<\/script/gi, '<\\/script')}})()</script>`;
  return layout(ctx, { title: t.title, description: t.description, main, foot: footer(ctx), styles: ['pages.css'], bodyClass: 'is-page' });
}
