// News (/news/): the menu's second item. A dated record, newest first, a year at a time: the year stands in the
// left column (as on the iGEM page) and its entries run beside it. Each entry is a date, what happened, one
// photograph at its own ratio, and where to read more. Under it, two links: the iGEM page and the admissions and
// competitions page (2026-12-11: the
// earlier-years section repeated the yearly iGEM entries above, so it went). Nothing here is written that the owner has not given
// (src/content/pages/news.mjs). The page runs at its natural height: it is a list, and it will grow.
import { esc, ph, img, shape, arrow, credit } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';

const iso = d => d.replace(/\./g, '-');
// 第二十八批：第一則的照片在桌機是 LCP（1440×900），要優先載入；手機（≤639）照片排在文字後面、落在第一屏外，
// 不該不捲動就下載。所以放兩份：桌機那份照舊 eager＋fetchpriority=high，手機給 1×1 透明 gif；
// 手機那份 lazy，只在 ≤639 顯示，≥640 給透明 gif。同一張、同比例、不裁切（pages.css 的 .news__shot--wide／--phone）。
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const lead = (ctx, e) => {
  const ar = shape(ctx, e.photo).ar;
  return `<figure class="news__shot news__shot--wide" style="aspect-ratio:${ar}"><picture><source media="(max-width: 639px)" srcset="${BLANK}">${img(ctx, e.photo, { alt: e.alt, sizes: '(min-width:1440px) 520px, (min-width:1024px) 36vw, 40vw', eager: true })}</picture></figure>`
    + `<figure class="news__shot news__shot--phone" style="aspect-ratio:${ar}"><picture><source media="(min-width: 640px)" srcset="${BLANK}">${img(ctx, e.photo, { alt: e.alt, sizes: 'calc(100vw - 48px)' })}</picture></figure>`;
};
// 2026-12-11（polish 巡檢第 10 條「字和日期不要多」）：左欄已有大字年份，每一則只寫月份；只有年份的那幾則不寫日期，只留類別。
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const month = (ctx, d) => { const m = Number(d.split('.')[1]); return m ? (ctx.lang.code === 'zh' ? `${m} 月` : MONTHS[m - 1]) : ''; };

// Entries grouped by year (the first four characters of the date), in the order given: newest first.
function byYear(items) {
  const groups = [];
  items.forEach((e, i) => { const y = e.date.slice(0, 4); const g = groups[groups.length - 1]; if (g && g[0] === y) g[1].push([e, i]); else groups.push([y, [[e, i]]]); });
  return groups;
}

// One entry: a line of date and kind, the title, what happened, the awards as a row of small labels (a gold disc
// on a medal or a Grand Prize, the mark the home page's #proof uses), the link; beside it, where there is one,
// a photograph at its own ratio: every thumbnail is the same width and as tall as its photograph (nothing is cut
// to a square). The first entry of the page is the lead: a wider column.
const GOLD = /^(Gold Medal|Grand Prize)/;
function entry(ctx, e, i) {
  return `<li class="news__item${e.photo ? ' has-shot' : e.icon ? ' has-ic' : ''}${i === 0 ? ' is-lead' : ''}">
          <div class="news__body">
            <p class="news__when">${month(ctx, e.date) ? `<time datetime="${iso(e.date)}">${esc(month(ctx, e.date))}</time>` : ''}<span class="news__tag">${esc(e.tag)}</span></p>
            <h3>${ph(e.title)}</h3>
            ${e.p ? `<p>${esc(e.p)}</p>` : ''}
            ${e.awards ? `<ul class="news__awards">${e.awards.map(([a, gloss]) => `<li${GOLD.test(a) ? ' class="is-gold"' : ''}><span lang="en">${esc(a)}</span>${gloss ? `<span class="news__gloss">${esc(gloss)}</span>` : ''}</li>`).join('')}</ul>` : ''}
            ${credit(e.photo) ? '<p class="news__credit" lang="en">Photo © iGEM Foundation</p>' : ''}
            ${e.stats ? `<dl class="news__stats">${e.stats.map(([n, k]) => `<div><dt>${esc(k)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>` : ''}
            ${e.links ? `<p class="news__more news__more--out">${e.links.map(l => `<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}<span class="sr-only">${ctx.lang.code === 'zh' ? '（另開分頁）' : ' (opens in a new tab)'}</span>${arrow}</a>`).join(' ')}</p>` : ''}
            ${e.href ? `<p class="news__more"><a class="link" href="${ctx.href(e.href)}${e.hash ? '#' + e.hash : ''}">${esc(e.link)}${arrow}</a></p>` : ''}
          </div>
          ${e.photo ? (i === 0 ? lead(ctx, e) : `<figure class="news__shot" style="--ar:${shape(ctx, e.photo).ar};aspect-ratio:${shape(ctx, e.photo).ar}">${img(ctx, e.photo, { alt: e.alt, sizes: '(min-width:1440px) 304px, (min-width:1024px) 21vw, (min-width:640px) 40vw, 104px' })}${credit(e.photo)}</figure>`) : e.icon ? `<span class="news__ic" aria-hidden="true">${icon(e.icon)}</span>` : ''}
        </li>`;
}

export function render(ctx) {
  const t = ctx.t.news;
  const main = `<main id="top" class="page page--news">
  <section class="section section--flow news" aria-labelledby="news-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="news-h">${ph(t.h1)}</h1>
        ${t.lead ? `<p class="t-lead">${ph(t.lead)}</p>` : ''}
      </header>
      ${byYear(t.items).map(([year, list]) => `<section class="news__group" aria-labelledby="y${year}">
        <h2 class="news__year" id="y${year}">${year}</h2>
        <ol class="news__list">
        ${list.map(([e, i]) => entry(ctx, e, i)).join('\n        ')}
        </ol>
      </section>`).join('\n      ')}
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
