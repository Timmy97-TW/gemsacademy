// 研究成果（/works/）：六年隊伍留下來、現在還打得開的成品，共八類。
//
// 版面（2026-12-10 重做，診斷在 ops/works/診斷.md）：
// 首屏只講一件事：總數「107」用成果的照片拼出來（做法學 2026 年 wiki 的 Dry Lab Notebook 頁首，
// 但不能點、不洗牌），旁邊是標題，下面一張點陣圖，一點是一件成品，八類 × 六年。點陣同時是導覽：
// 類別連到那一節，年份（有 JavaScript 時）變成按鈕，只看那一年。
// 八類不共用模板，各自的排法寫在 PLAN：wiki 六張並排、硬體與教材是照片拼貼、模型是四張圖板、
// 元件是六個大數字、量測與問卷是「照片在左、清單在右」、影片是橫向一排。
// 不論哪一種排法，每一件都是同一個小單位：年份、名稱、一句話，整個是一個連出去的連結。
// 每一件只出現一次，所以頁面上的外連數等於項目數。沒有圖的、沒被挑進圖卡的都在清單裡，長清單收在 <details>。
// 沒有 JavaScript 也全部讀得到、點得到；數字與點陣都由資料算出來。
//
// 文案與來源：src/content/pages/works.mjs（圖的對應表 IM 也在那裡，和 items 同順序）。
// 樣式用 .wk- 前綴，在 pages.css 的「研究成果 /works/」那一段。
import { esc, ph, img } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const YEARS = ['2021', '2022', '2023', '2024', '2025', '2026'];

// 每一類的排法。tiles 是挑出來做成圖卡的項目（items 的索引，第一個是最大的那張）；
// 其餘項目進清單，fold 表示清單預設收合。lead 換掉第一張圖卡用的圖（同一件成品的另一張照片）。
const PLAN = {
  wiki: { kind: 'sites' },
  hardware: { kind: 'mosaic', tiles: [0, 1, 2, 5, 7], lead: 'wk-biz26' },
  model: { kind: 'plates', tiles: [0, 1, 3, 7], fold: true, band: 'mist' },
  parts: { kind: 'numbers' },
  bench: { kind: 'side', tiles: [0, 1] },
  teach: { kind: 'mosaic', tiles: [3, 12, 2, 9, 18], fold: true, flip: true, band: 'sage' },
  film: { kind: 'strip' },
  ask: { kind: 'side', tiles: [7] },
};

const SIZES = {
  lead: '(min-width: 1280px) 560px, (min-width: 768px) 42vw, 92vw',
  third: '(min-width: 1280px) 430px, (min-width: 768px) 31vw, 46vw',
  quarter: '(min-width: 1280px) 320px, (min-width: 768px) 24vw, 46vw',
  strip: '(min-width: 768px) 300px, 240px',
};

const ext = '<svg class="wk-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4"/></svg>';

const tagOf = (t, i) => i.tag ? `<span class="wk-tag wk-tag--${i.tag}">${esc(i.tagText || t.tags[i.tag])}</span>` : '';
const kindOf = (t, i) => i.kind ? `<span class="wk-kind">${esc(t.ui[i.kind])}</span>` : '';
const linkOpen = (i, cls) => `<a class="${cls}" href="${esc(i.url)}" target="_blank" rel="noopener">`;
const newTab = t => `<span class="wk-sr">${esc(t.ui.newTab)}</span>`;

// 圖卡：圖、年份、名稱、一句話。圖名尾端的星號表示畫面或圖表，完整放在底色上不裁切。
function tile(ctx, g, k, { sizes, slug, cls = '', eager = false, pos = '' } = {}) {
  const t = ctx.t.works;
  const i = g.items[k];
  const raw = slug || g.im[k];
  const shot = raw.endsWith('*');
  const s = shot ? raw.slice(0, -1) : raw;
  return `<li class="wk-tile${shot ? ' wk-tile--shot' : ''}${cls ? ' ' + cls : ''}" data-y="${i.y}">${linkOpen(i, 'wk-tile__a')}
            <span class="wk-tile__pic">${img(ctx, s, { alt: '', sizes, lqip: !shot, eager, pos })}</span>
            <span class="wk-tile__cap">
              <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}${kindOf(t, i)}</span>
              <h3 class="wk-tile__h">${esc(i.h3)}${ext}</h3>
              ${i.p ? `<span class="wk-tile__p">${esc(i.p)}</span>` : ''}
            </span>${newTab(t)}</a></li>`;
}

// 清單裡的一行：同一個單位，沒有圖。
function row(ctx, i) {
  const t = ctx.t.works;
  return `<li class="wk-row" data-y="${i.y}">${linkOpen(i, 'wk-row__a')}
            <span class="wk-y">${esc(i.y)}</span>
            <span class="wk-row__b"><h3 class="wk-row__h">${esc(i.h3)}</h3>${tagOf(t, i)}${i.p ? `<span class="wk-row__p">${esc(i.p)}</span>` : ''}</span>
            <span class="wk-row__go">${kindOf(t, i)}${ext}</span>${newTab(t)}</a></li>`;
}

function rows(ctx, g, picked, { fold = false, cols = 2 } = {}) {
  const rest = g.items.filter((_, k) => !picked.includes(k));
  if (!rest.length) return '';
  const list = `<ul class="wk-rows wk-rows--${cols}">
          ${rest.map(i => row(ctx, i)).join('\n          ')}
        </ul>`;
  return fold
    ? `<details class="wk-fold"><summary><span>${esc(ctx.t.works.ui.more(rest.length, g.unit))}</span></summary>${list}</details>`
    : list;
}

const BODY = {
  // 六個網站並排，一年一張首頁
  sites: (ctx, g) => `<ul class="wk-sites">
        ${g.items.map((_, k) => tile(ctx, g, k, { sizes: SIZES.third })).join('\n        ')}
      </ul>`,

  // 照片拼貼：一張大的、四張小的；其餘進清單
  mosaic: (ctx, g, p) => `<ul class="wk-mosaic${p.flip ? ' wk-mosaic--flip' : ''}">
        ${p.tiles.map((k, n) => tile(ctx, g, k, n === 0 ? { sizes: SIZES.lead, slug: p.lead, cls: 'wk-tile--lead' } : { sizes: SIZES.third })).join('\n        ')}
      </ul>
      ${rows(ctx, g, p.tiles, { fold: p.fold })}`,

  // 四張圖板，其餘收合
  plates: (ctx, g, p) => `<ul class="wk-plates">
        ${p.tiles.map(k => tile(ctx, g, k, { sizes: SIZES.quarter })).join('\n        ')}
      </ul>
      ${rows(ctx, g, p.tiles, { fold: p.fold })}`,

  // 元件：一年一個大數字
  numbers: (ctx, g) => {
    const t = ctx.t.works;
    return `<ul class="wk-nums">
        ${g.items.map(i => `<li class="wk-num" data-y="${i.y}">${linkOpen(i, 'wk-num__a')}
            <span class="wk-num__n">${i.n}</span>
            <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}</span>
            <h3 class="wk-sr">${esc(i.h3)}</h3>
            ${i.p ? `<span class="wk-num__p">${esc(i.p)}</span>` : ''}
            ${newTab(t)}</a></li>`).join('\n        ')}
      </ul>`;
  },

  // 只有清單，兩欄
  list: (ctx, g) => rows(ctx, g, [], { cols: 2 }),

  // 照片在左、清單在右
  side: (ctx, g, p) => `<div class="wk-side wk-side--${p.tiles.length}">
        <ul class="wk-side__tiles">
          ${p.tiles.map(k => tile(ctx, g, k, { sizes: SIZES.third, pos: p.pos })).join('\n          ')}
        </ul>
        ${rows(ctx, g, p.tiles, { cols: p.tiles.length === 1 ? 2 : 1 })}
      </div>`,

  // 影片：橫向一排，可以左右捲；沒有畫面的兩件接在下面
  strip: (ctx, g) => {
    const has = g.items.map((_, k) => k).filter(k => g.im[k]);
    return `<ul class="wk-strip" tabindex="0" aria-label="${esc(g.short)}">
        ${has.map(k => tile(ctx, g, k, { sizes: SIZES.strip, cls: g.items[k].kind === 'video' ? 'wk-tile--play' : '' })).join('\n        ')}
      </ul>
      ${rows(ctx, g, has)}`;
  },
};

function section(ctx, g) {
  const p = PLAN[g.id];
  if (!p) throw new Error(`works: ${g.id} 沒有排法`);
  if (g.im.length !== g.items.length) throw new Error(`works: ${g.id} 的圖和項目對不起來（${g.im.length} / ${g.items.length}）`);
  const n = g.matrix === 'sum' ? g.items.reduce((s, i) => s + (i.n || 0), 0) : g.items.length;
  return `<section class="wk-sec wk-sec--${p.kind}${p.band ? ` wk-sec--band wk-sec--${p.band}` : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <header class="wk-head">
        <p class="wk-head__n">${n} ${esc(g.unit)}</p>
        <h2 id="${g.id}-h">${ph(g.h2)}</h2>
        ${g.p ? `<p class="wk-head__p">${esc(g.p)}</p>` : ''}
      </header>
      ${BODY[p.kind](ctx, g, p)}
    </div>
  </section>`;
}

// 總數用照片拼出來：3 × 5 的點陣字，一格一張成果的圖。圖從八類輪流取，照片先、畫面與圖表後，
// 所以相鄰的格子不會是同一類。純裝飾，讀螢幕的人聽到的是旁邊 h1 裡的數字。
const DIGITS = {
  0: ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'], 1: ['.X.', 'XX.', '.X.', '.X.', 'XXX'], 2: ['XXX', '..X', 'XXX', 'X..', 'XXX'],
  3: ['XXX', '..X', 'XXX', '..X', 'XXX'], 4: ['X.X', 'X.X', 'XXX', '..X', '..X'], 5: ['XXX', 'X..', 'XXX', '..X', 'XXX'],
  6: ['XXX', 'X..', 'XXX', 'X.X', 'XXX'], 7: ['XXX', '..X', '.X.', '.X.', '.X.'], 8: ['XXX', 'X.X', 'XXX', 'X.X', 'XXX'],
  9: ['XXX', 'X.X', 'XXX', '..X', 'XXX'],
};
function numeral(ctx, groups, count) {
  const cells = [];
  [...String(count)].forEach((d, n) => DIGITS[d].forEach((line, r) => [...line].forEach((x, c) => { if (x === 'X') cells.push({ r: r + 1, c: n * 4 + c + 1 }); })));
  const pools = [false, true].map(star => groups.map(g => g.im.filter(s => s && s.endsWith('*') === star).map(s => s.replace('*', ''))));
  const pics = [];
  for (const pool of pools) for (let k = 0; pool.some(p => p[k]); k++) for (const p of pool) if (p[k]) pics.push(p[k]);
  if (pics.length < cells.length) throw new Error('works: 拼數字的圖不夠');
  cells.sort((a, b) => a.c - b.c || a.r - b.r);
  const cols = String(count).length * 4 - 1;
  return `<div class="wk-num107" style="--cols:${cols}" role="img" aria-label="${esc(ctx.t.works.ui.numeral(count))}">
          ${cells.map((cl, k) => `<span style="--r:${cl.r};--c:${cl.c}">${img(ctx, pics[(k * 7) % cells.length], { alt: '', sizes: '(min-width: 768px) 80px, 9vw', lqip: false })}</span>`).join('\n          ')}
        </div>`;
}

// 點陣：一點是一件成品。語意上是一張表（列是類別、欄是年份），
// 讀螢幕的人聽到的是數字，點是裝飾。
function map(ctx, groups, count) {
  const t = ctx.t.works;
  const dots = items => items.map(() => '<i></i>').join('');
  return `<table class="wk-map">
          <caption class="wk-sr">${esc(t.ui.mapCaption)}</caption>
          <thead>
            <tr><td></td>
              ${YEARS.map(y => `<th scope="col" data-year="${y}">${y}</th>`).join('')}
              <td></td></tr>
          </thead>
          <tbody>
            ${groups.map(g => `<tr>
              <th scope="row"><a href="#${g.id}">${esc(g.short)}</a></th>
              ${YEARS.map(y => {
                const items = g.items.filter(i => i.y === y);
                return `<td data-year="${y}">${items.length ? `<span class="wk-sr">${items.length}</span><span class="wk-dots" aria-hidden="true">${dots(items)}</span>` : ''}</td>`;
              }).join('')}
              <td class="wk-map__sum">${g.items.length}</td>
            </tr>`).join('\n            ')}
          </tbody>
        </table>
        <p class="wk-map__cap"><span class="wk-map__key"><i></i>${esc(t.ui.dot)}</span><span class="wk-map__hint">${esc(t.ui.hint)}</span></p>`;
}

export function render(ctx) {
  const t = ctx.t.works;
  const count = t.groups.reduce((s, g) => s + g.items.length, 0);
  const main = `<main id="top" class="page page--works">
  <section class="wk-hero" aria-labelledby="works-h">
    <div class="wrap"><div class="wk-hero__grid">
      <div class="wk-hero__pic">
        ${numeral(ctx, t.groups, count)}
      </div>
      <header class="wk-hero__text">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="works-h"><span class="wk-hero__n">${count}</span> <span class="wk-hero__t">${ph(t.h1)}</span></h1>
        <p class="t-lead">${ph(t.lead)}</p>
      </header>
      <div class="wk-hero__map">
        ${map(ctx, t.groups, count)}
      </div>
    </div></div>
  </section>

  ${t.groups.map(g => section(ctx, g)).join('\n\n  ')}

  <section class="wk-note" aria-labelledby="works-note-h">
    <div class="wrap">
      <h2 id="works-note-h">${esc(t.note.h2)}</h2>
      <p>${esc(t.note.p)}</p>
    </div>
  </section>

  <p class="wk-filter" role="status" hidden data-only="${esc(t.ui.only)}"><span class="wk-filter__t"></span><button type="button" class="wk-filter__x">${esc(t.ui.all)}</button></p>
<script>
/* 點年份只看那一年。沒有這段 script，年份就是普通的欄標題，整頁照常讀。 */
(function () {
  var root = document.querySelector('.page--works');
  if (!root) return;
  var heads = [].slice.call(root.querySelectorAll('.wk-map thead th[data-year]'));
  var cells = [].slice.call(root.querySelectorAll('.wk-map [data-year]'));
  var items = [].slice.call(root.querySelectorAll('[data-y]'));
  var secs = [].slice.call(root.querySelectorAll('.wk-sec'));
  var folds = [].slice.call(root.querySelectorAll('details.wk-fold'));
  var bar = root.querySelector('.wk-filter');
  if (!heads.length || !bar) return;
  var cur = null, btns = [];
  heads.forEach(function (th) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'wk-yr'; b.textContent = th.dataset.year;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { set(cur === th.dataset.year ? null : th.dataset.year, true); });
    th.textContent = ''; th.appendChild(b); btns.push(b);
  });
  root.classList.add('wk-js');
  bar.querySelector('button').addEventListener('click', function () { set(null, false); });
  function set(y, jump) {
    cur = y;
    var n = 0;
    items.forEach(function (el) { var on = !y || el.dataset.y === y; el.hidden = !on; if (on) n++; });
    cells.forEach(function (c) { c.classList.toggle('is-dim', !!y && c.dataset.year !== y); });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === y)); });
    folds.forEach(function (d) {
      if (y) { if (!d.hasAttribute('data-was')) d.setAttribute('data-was', d.open ? '1' : '0'); d.open = true; }
      else if (d.hasAttribute('data-was')) { d.open = d.getAttribute('data-was') === '1'; d.removeAttribute('data-was'); }
    });
    var first = null;
    secs.forEach(function (s) {
      var any = !y || !!s.querySelector('[data-y="' + y + '"]');
      s.hidden = !any; if (any && !first) first = s;
    });
    root.classList.toggle('is-filtered', !!y);
    bar.hidden = !y;
    if (y) bar.querySelector('.wk-filter__t').textContent = bar.dataset.only.replace('{y}', y).replace('{n}', n);
    if (y && jump && first) {
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      first.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    }
  }
})();
</script>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
