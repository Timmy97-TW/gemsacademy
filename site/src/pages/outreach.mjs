// 12-12 業主決定先不放，轉址到 collaborate
// Outside the lab (/outreach/): year by year, who the students went to see, whom they taught, and what changed
// in the project because of it. Copy and sources: src/content/pages/outreach.mjs. Every line is something the
// team's own public wiki states (2025, 2026) or something this site already showed from those wikis (2022–2024).
// No student is named. Photographs: groups, backs and hands only; each frame is the photograph's own shape.
// The page is a record and runs at its natural height.
import { esc, ph, plain, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const fig = (ctx, p, sizes, eager = false) => `<figure class="out-fig" style="--ar:${shape(ctx, p.slug).ar}">
            <div class="out-fig__pic" style="aspect-ratio:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes, eager })}</div>
            ${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}
          </figure>`;

// 一列照片是等高的：每一張完整不裁切，寬度照自己的長寬比分配（pages.css 的 .page--out .out-photos）。
// sizes 要照同一個比例算，瀏覽器才會抓到對的檔案：整列在 640px 以上約佔 90vw，一張就是 90vw × 自己那一份；
// 640px 以下改成直排，一張佔滿扣掉左右留白的寬度。一張獨照的那一段放大到八欄（約 66%），所以上限是 60vw。
function rowSizes(ctx, list, p) {
  const sum = list.map(x => shape(ctx, x.slug).ar).reduce((a, b) => a + b, 0);
  const share = shape(ctx, p.slug).ar / sum;
  if (list.length === 1) return '(min-width:1024px) 60vw, (min-width:640px) 92vw, calc(100vw - 48px)';
  return `(min-width:1024px) ${Math.round(90 * share)}vw, (min-width:640px) ${Math.round(95 * share)}vw, calc(100vw - 48px)`;
}

// 一段裡有三十幾條，每一條都從年份開始，整欄看起來就只剩年份。年份只在它那一批的第一條寫一次（.is-y 的
// 那一條上面多留一點空），同一年的其他條只留月日，日期欄因此退到後面，讀的是事情本身。
function years(entries) {
  let prev = null;
  return entries.map(e => {
    const [y, ...rest] = e.k.split(/\s*[・·]\s*/);
    const first = y !== prev;
    prev = y;
    return { ...e, y, d: rest.join(' '), first };
  });
}

// 2026-12-10：一段就是一個對象（農民與田野、學者與研究機構、產業、學校與大眾），側欄寫的是這一段跨了哪幾年，
// 每一條自己標年份。頁尾「這一頁怎麼寫的」列出各年 wiki 的年份（2026-12-11 業主：只留文字，不連過去）。
function group(ctx, more, sep, g, n) {
  // keep：要展開的那幾條；其餘只列名稱，按年份收成一小塊（2026-12-11）
  const shown = g.keep ? g.entries.filter((_, i) => g.keep.includes(i)) : g.entries;
  const rest = g.keep ? g.entries.filter((_, i) => !g.keep.includes(i)) : [];
  const byYear = list => { const m = new Map(); years(list).forEach(e => m.set(e.y, [...(m.get(e.y) || []), e.h3])); return [...m]; };
  return `<section class="section section--flow out-year${n % 2 ? ' plate plate--sage' : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 out-year__side">
          <p class="out-year__n">${esc(g.span)}</p>
          <h2 id="${g.id}-h">${ph(g.h2)}</h2>
          <p class="out-year__p">${esc(g.p)}</p>
          ${g.link ? `<p class="out-year__link"><a class="link" href="${ctx.href(g.link.to)}">${esc(g.link.text)}${arrow}</a></p>` : ''}
        </div>
        <div class="span-7 start-6">
        <ol class="out-list">
          ${years(shown).map(e => `<li${e.first ? ' class="is-y"' : ''}><span class="out-list__k">${e.first ? `<span>${esc(e.y)}</span>` : ''}${e.d ? `<span class="out-list__d">${esc(e.d)}</span>` : ''}</span><div><h3>${esc(e.h3)}</h3><p>${esc(e.p)}</p></div></li>`).join('\n          ')}
        </ol>
        ${rest.length ? `<div class="out-more"><p class="out-more__k">${esc(more)}</p><dl>${byYear(rest).map(([y, names]) => `<div><dt>${esc(y)}</dt><dd>${names.map(esc).join(sep)}</dd></div>`).join('')}</dl></div>` : ''}
        </div>
      </div>
      <div class="out-photos out-photos--${g.photos.length}">
        ${g.photos.map(p => fig(ctx, p, rowSizes(ctx, g.photos, p))).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.outreach;
  const main = `<main id="top" class="page page--out">
  <section class="section section--flow out-hero" aria-labelledby="out-h">
    <div class="wrap">
      <div class="grid grid--top">
        <header class="page-head span-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="out-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
          <nav class="qa-jump" aria-label="${esc(t.jump)}">
            ${t.groups.map(g => `<a href="#${g.id}">${esc(plain(g.h2))}<span>${g.entries.length}</span></a>`).join('')}
          </nav>
          <dl class="out-counts out-counts--hero">${t.counts.map(([n, k]) => `<div><dt>${esc(n)}</dt><dd>${esc(k)}</dd></div>`).join('')}</dl>
        </header>
        <div class="span-6 start-7 out-hero__shot">${fig(ctx, t.hero, '(min-width:1440px) 640px, (min-width:1024px) 48vw, 100vw', true)}</div>
      </div>
    </div>
  </section>

  <section class="section section--flow plate plate--mist out-why" aria-labelledby="why-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="why-h">${ph(t.why.h2)}</h2><p>${ph(t.why.p)}</p></div>
        <dl class="facts span-6 start-7">
          ${t.why.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>

  ${t.groups.map(group.bind(null, ctx, t.more, ctx.lang.code === 'en' ? '; ' : '、')).join('\n\n  ')}

  <section class="section section--flow out-note" aria-labelledby="note-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="note-h">${ph(t.note.h2)}</h2></div>
        <div class="span-6 start-7 out-note__text">
          ${t.note.p.map(p => `<p>${esc(p)}</p>`).join('')}
          <p class="out-wikis"><span>${esc(t.note.wikisLabel)}</span>${t.note.wikis.map(w => `<span class="out-wikis__y">${esc(w.year)}</span>`).join('')}</p>
          <p><a class="link" href="${ctx.href('igem')}">${esc(t.note.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
