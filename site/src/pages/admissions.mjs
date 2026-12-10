// 升學與競賽成果（/admissions/）：一面校徽牆（錄取學校），和按學科分組的獎項清單（國際學科競賽）。字很少。
// 文案與規則在 src/content/pages/admissions.mjs：競賽只寫學科、獎項等級與年份，不寫比賽名稱與比例。
// 校徽：src/static/crests/<slug>.svg|png|webp 有檔案就用，沒有就畫一面盾牌放縮寫。
// 2026-12-11 業主指示：獎項不再畫成獎狀卡片（假獎狀不好看），改成一張「學科 × 獎項」的字表：四列學科，
// 每列右邊一個獎一行，英文原名在前、中文在後、年份靠右成一欄。白底、沒有卡片、沒有底色、沒有橫線，也不畫獎牌與緞帶。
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
        <div><p>${esc(t.p)}</p>${t.p2 ? `<p class="adm-note">${esc(t.p2)}</p>` : ''}</div>
      </header>`;

function schools(ctx) {
  const t = ctx.t.admissions.adm;
  const item = s => `<li>${crest(ctx, s)}<span class="adm-school__n" lang="en">${esc(s.name)}</span>${s.sub ? `<span class="adm-school__s">${esc(s.sub)}</span>` : ''}</li>`;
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
  return `<section class="section section--flow adm adm--awards plate plate--mist" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      ${head(t)}
      <div class="adm-aws">
        ${t.groups.map(g => `<div class="adm-aw">
          <h3 class="adm-aw__sub">${esc(g.h3)}</h3>
          <ul class="adm-aw__list">
            ${g.items.map(a => `<li><span class="adm-aw__t"><span class="adm-aw__n" lang="en">${esc(a.name)}</span>${a.sub ? `<span class="adm-aw__s">${esc(a.sub)}</span>` : ''}</span><span class="adm-aw__y">${esc(a.year)}</span></li>`).join('\n            ')}
          </ul>
        </div>`).join('\n        ')}
      </div>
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
