// News (/news/): the menu's second item. A dated record, newest first, a year at a time: the year stands in the
// left column and its entries run beside it. 2026-12-19: three sizes instead of one, set in src/content/pages/news.mjs.
// A year opens on its large photograph ('lead') or two or three photographs side by side ('card'); everything else is
// one line each, text only. An entry without a photograph gets no icon in its place. Nothing here is written that the
// owner has not given. The page runs at its natural height: it is a list, and it will grow.
import { esc, ph, img, shape, arrow, credit } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { NAV_SCRIPT } from './igem.mjs';

const iso = d => d.replace(/\./g, '-');
// 左欄已有大字年份，每一則只寫月份，知道日子的寫到日；只有年份的那幾則不寫日期，只留類別。
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const month = (ctx, d) => {
  const [, m, day] = d.split('.').map(Number);
  if (!m) return '';
  return ctx.lang.code === 'zh' ? `${m} 月${day ? ` ${day} 日` : ''}` : `${day ? `${day} ` : ''}${MONTHS[m - 1]}`;
};

// Entries grouped by year (the first four characters of the date), in the order given: newest first.
function byYear(items) {
  const groups = [];
  items.forEach(e => { const y = e.date.slice(0, 4); const g = groups[groups.length - 1]; if (g && g[0] === y) g[1].push(e); else groups.push([y, [e]]); });
  return groups;
}

// Awards are a row of small labels, with a gold disc on a medal or a Grand Prize (the mark the home page's #proof uses).
// The first item of the page is not in the list: it is the hero.
const GOLD = /^(Gold Medal|Grand Prize)/;
const awards = e => e.awards ? `<ul class="news__awards">${e.awards.map(([a, gloss]) => `<li${GOLD.test(a) ? ' class="is-gold"' : ''}><span lang="en">${esc(a)}</span>${gloss ? `<span class="news__gloss">${esc(gloss)}</span>` : ''}</li>`).join('')}</ul>` : '';
const when = (ctx, e) => `<p class="news__when${e.said ? ' is-said' : ''}">${e.when ? `<span class="news__date">${esc(e.when)}</span>` : month(ctx, e.date) ? `<time datetime="${iso(e.date)}">${esc(month(ctx, e.date))}</time>` : ''}<span class="news__tag">${esc(e.tag)}</span></p>`;
const links = (ctx, e) => [
  ...(e.links || []).map(l => `<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}<span class="sr-only">${ctx.lang.code === 'zh' ? '（另開分頁）' : ' (opens in a new tab)'}</span>${arrow}</a>`),
  ...(e.href ? [`<a class="link" href="${ctx.href(e.href)}${e.hash ? '#' + e.hash : ''}">${esc(e.link)}${arrow}</a>`] : []),
].join(' ');
const more = (ctx, e) => links(ctx, e) ? `<p class="news__more">${links(ctx, e)}</p>` : '';
// Photographs stand in one 3:2 frame. `h`: the photograph keeps its own shape, at most that many pixels high (a trophy, a
// small original); `ar`: another ratio for the frame.
const SIZES = {
  lead: '(min-width:1440px) 630px, (min-width:1024px) 43vw, (min-width:640px) 54vw, calc(100vw - 40px)',
  card: '(min-width:1440px) 520px, (min-width:1024px) 36vw, (min-width:640px) 45vw, calc(100vw - 40px)',
  small: '(min-width:1440px) 630px, (min-width:1024px) 43vw, (min-width:640px) 54vw, 112px',
};
function shot(ctx, e) {
  const own = e.h ? ` is-own" style="--ar:${shape(ctx, e.photo).ar};--h:${e.h}px` : e.ar ? `" style="--ar:${e.ar.toFixed(4)}` : '';
  return `<figure class="news__shot${own}">${img(ctx, e.photo, { alt: e.alt, pos: e.pos || '', sizes: e.small ? SIZES.small : SIZES[e.size] })}${credit(e.photo)}</figure>`;
}
// lead and card: photograph and text. row: date, title, one line of detail. A row with one page to go to is itself the link.
function entry(ctx, e) {
  if (!e.size) {
    const title = e.href ? `<a class="news__go" href="${ctx.href(e.href)}${e.hash ? '#' + e.hash : ''}">${ph(e.title)}${arrow}</a>` : ph(e.title);
    const note = `${e.p ? `<p>${esc(e.p)}</p>` : ''}${e.links ? more(ctx, e) : ''}`;
    return `<li class="news__item is-row">
          <h3>${title}</h3>
          ${when(ctx, e)}${note ? `
          <div class="news__note">${note}</div>` : ''}
        </li>`;
  }
  const foot = `${e.stats ? `<dl class="news__stats">${e.stats.map(([n, k]) => `<div><dt>${ph(k)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>` : ''}${awards(e)}${more(ctx, e)}`;
  return `<li class="news__item is-${e.size}${e.small ? ' is-small' : ''}${e.awards ? ' has-awards' : ''}">
          ${shot(ctx, e)}
          <div class="news__body">
            ${when(ctx, e)}
            <h3>${ph(e.title)}</h3>
            ${e.p ? `<p class="news__p">${esc(e.p)}</p>` : ''}
          </div>
          ${foot ? `<div class="news__foot">${foot}</div>` : ''}
        </li>`;
}
// Within a year: the large one, then the ones side by side, then the lines; each keeps the order it was given in.
const RANK = { lead: 0, card: 1 };
const ranked = list => [...list].sort((a, b) => (RANK[a.size] ?? 2) - (RANK[b.size] ?? 2));

// 第八十六批：最新一則（t.items 的第一筆）做成頁首。獎座照片去背（ops/news/hero/make.mjs），站在直線邊界上，底座落在下一段的白底；
// 和團隊頁的實驗衣同一個手法。之後第一筆換成別的消息時，要一起換 trophies-cut 這張圖。
function hero(ctx, t, e) {
  return `<section class="section section--flow news-hero" data-ig-dark aria-labelledby="news-h">
    <div class="news-hero__pic">${img(ctx, 'trophies-cut', { alt: e.alt, sizes: '(min-width:1560px) 780px, (min-width:1024px) 50vw, 90vw', eager: true, lqip: false })}</div>
    <div class="wrap"><div class="news-hero__text">
      <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
      <h1 id="news-h">${ph(t.h1)}</h1>
      <div class="news-hero__top">
        <p class="news__when"><time datetime="${iso(e.date)}">${esc(ctx.lang.code === 'zh' ? `${e.date.slice(0, 4)} 年 ${month(ctx, e.date)}` : `${month(ctx, e.date)} ${e.date.slice(0, 4)}`)}</time></p>
        <h2>${ph(e.title)}</h2>
        ${awards(e)}
        <p class="news__more"><a class="link" href="${ctx.href(e.href)}#${e.hash}">${esc(e.link)}${arrow}</a></p>
      </div>
    </div></div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.news;
  const [top, ...rest] = t.items;
  const main = `<main id="top" class="page page--news">
  ${hero(ctx, t, top)}
  <section class="section section--flow news" aria-label="${esc(t.kicker)}">
    <div class="wrap">
      ${byYear(rest).map(([year, list]) => `<section class="news__group" aria-labelledby="y${year}">
        <h2 class="news__year" id="y${year}">${year}</h2>
        <ol class="news__list" style="--n:${list.filter(e => e.size === 'card').length || 1}">
        ${ranked(list).map(e => entry(ctx, e)).join('\n        ')}
        </ol>
      </section>`).join('\n      ')}
    </div>
  </section>
</main>
${NAV_SCRIPT}`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
