// 升學與競賽成果（/admissions/）：一面校徽牆（錄取學校）與一面獎狀牆（國際學科競賽）。以圖為主，字很少。
// 文案與規則在 src/content/pages/admissions.mjs：競賽只寫學科、獎項等級與年份，不寫比賽名稱與比例。
// 校徽：src/static/crests/<slug>.svg|png|webp 有檔案就用，沒有就畫一面盾牌放縮寫。獎狀是用 CSS 畫的卡片，不是掃描檔。
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { esc, ph, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const CRESTS = fileURLToPath(new URL('../static/crests/', import.meta.url));
const crestFile = slug => ['svg', 'png', 'webp'].map(e => `${slug}.${e}`).find(f => fs.existsSync(CRESTS + f));
const SHIELD = 'M6 4h60v34c0 20-13 32-30 38C19 70 6 58 6 38z';
export function crest(ctx, s) {
  const f = crestFile(s.slug);
  if (f) return `<img class="adm-crest" src="${ctx.rel}crests/${f}" alt="" width="88" height="96" loading="lazy" decoding="async">`;
  const size = s.abbr.length > 3 ? 15 : s.abbr.length > 2 ? 18 : s.abbr.length > 1 ? 22 : 30;
  return `<svg class="adm-crest" viewBox="0 0 72 80" aria-hidden="true"><path class="adm-crest__f" d="${SHIELD}"/><path class="adm-crest__l" d="M11 9h50v29c0 17-11 27-25 32C22 65 11 55 11 38z"/><text x="36" y="${38 + size / 3}" text-anchor="middle" font-size="${size}">${esc(s.abbr)}</text></svg>`;
}
const SEAL = '<svg class="adm-cert__seal" viewBox="0 0 40 52" aria-hidden="true"><path d="M12 30 8 50l12-6 12 6-4-20z"/><circle cx="20" cy="18" r="16"/><circle class="adm-cert__ring" cx="20" cy="18" r="11"/></svg>';

function hero(ctx) {
  const t = ctx.t.admissions;
  return `<section class="section section--flow adm-hero" aria-labelledby="adm-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="adm-h">${ph(t.h1)}</h1>
        <p class="t-lead">${ph(t.lead)}</p>
        <nav class="qa-jump" aria-label="${esc(t.jump)}">
          ${[t.adm, t.comp].map(s => `<a href="#${s.id}">${esc(s.nav)}</a>`).join('')}
        </nav>
      </header>
    </div>
  </section>`;
}

const head = t => `<header class="adm-head">
        <h2 id="${t.id}-h">${ph(t.h2)}</h2>
        <div><p>${esc(t.p)}</p><p class="adm-note">${esc(t.p2)}</p></div>
      </header>`;

function schools(ctx) {
  const t = ctx.t.admissions.adm;
  const item = s => `<li>${crest(ctx, s)}<span class="adm-school__n" lang="en">${esc(s.name)}</span>${s.sub || s.field ? `<span class="adm-school__s">${[s.sub, s.field].filter(Boolean).map(esc).join('・')}</span>` : ''}${s.multi ? `<span class="adm-tag">${esc(t.multi)}</span>` : ''}</li>`;
  return `<section class="section section--flow adm" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      ${head(t)}
      ${t.groups.map(g => `<div class="adm-group">
        <h3>${esc(g.h3)}<span>${esc(g.count)}</span></h3>
        <ul class="adm-wall">
          ${g.items.map(item).join('\n          ')}
        </ul>
      </div>`).join('\n      ')}
    </div>
  </section>`;
}

function awards(ctx) {
  const t = ctx.t.admissions.comp;
  return `<section class="section section--flow adm plate plate--mist" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      ${head(t)}
      <ul class="adm-certs">
        ${t.items.map(c => `<li class="adm-cert adm-cert--${c.key}">
          <span class="adm-cert__subject">${esc(c.subject)}</span>
          <span class="adm-cert__award">${esc(c.award)}</span>
          ${c.sub ? `<span class="adm-cert__sub" lang="en">${esc(c.sub)}</span>` : ''}
          <span class="adm-cert__foot"><span>${esc(t.seal)}<br>${esc(c.year)}</span>${SEAL}</span>
        </li>`).join('\n        ')}
      </ul>
      <div class="btn-row adm-links">${t.links.map(l => `<a class="link" href="${ctx.href(l.href)}">${esc(l.label)}${arrow}</a>`).join('')}</div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.admissions;
  const main = `<main id="top" class="page page--adm">
  ${hero(ctx)}

  ${schools(ctx)}

  ${awards(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
