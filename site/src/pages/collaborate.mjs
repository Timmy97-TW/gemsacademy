// 合作紀錄（/collaborate/）。文案：src/content/pages/collaborate.mjs；單位、交流數與地點：src/content/pages/collab-atlas.mjs
// （由 ops/research/collab/atlas.mjs 從業主整理的 GEMS_Stakeholder 產生，不含人名）。
//
// 2026-12-20 重做：首屏三個現場（都是燈光下的層架）淡接成一片深色畫面；交流次數與地區接著同一片深色，
// 兩組長條併成一張年份 × 類別的圓點表；往下漸變到白，單位牆改成等寬的格子；聯絡縮成一條。
// 段落：首屏 → 交流次數與地區 → 交流單位 → 學校課程與公開活動 → 聯絡。
//
// 標誌：src/static/partners/<org_id>.webp。大小看面積不看高度（size()），方的校徽和橫長的字標看起來一樣重。
// 每組先排方的、再排橫長的；沒有標誌的單位排在同一組最後一行，用字。標誌不是連結，名字放在替代文字，滑鼠移上去也看得到。
// 規則：不寫人名；這些單位沒有為 GEMS 背書（標誌牆有一句話說明標誌只用來標示）。
import { esc, ph, img, arrow, lineUrl } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { NAV_SCRIPT } from './igem.mjs';
import atlas from '../content/pages/collab-atlas.mjs';

const ORDER = ['uni', 'biz', 'gov', 'school', 'ngo', 'igem'];
const HIDE = new Set(['igem-syn-bio-summer-camp-participants']);   // GEMS 自己的營隊，不算外部單位
const { w: MW, h: MH } = atlas.map;

// 單位清單：atlas（2022–2026）＋文案檔的 extra（atlas 沒有、這一頁先前查證過的）
function orgs(ctx) {
  const L = ctx.lang.code, w = ctx.t.collaborate.wall;
  const list = atlas.orgs.filter(o => o.g !== 'people' && !HIDE.has(o.id)).map(o => ({
    g: o.g, name: L === 'en' ? o.en : o.zh, yrs: o.yrs, cc: o.cc,
    logo: o.logo ? { src: `partners/${o.id}.webp`, r: o.logo.w / o.logo.h } : null,
  }));
  for (const e of w.extra) list.push({ ...e, logo: e.logo ? { src: e.logo, r: 1 } : null });
  return list;
}

// 地圖：只算有逐筆紀錄的那些（2026-12-20），和年份、分類同一個算法；extra 的單位沒有逐筆紀錄，只在標誌牆
const places = ctx => atlas.places.map(p => ({ ...p, name: ctx.lang.code === 'en' ? p.en : p.zh }));
// 標誌牆的國家與地區數：紀錄裡的加上 extra 的
const countries = ctx => new Set([...atlas.places, ...ctx.t.collaborate.wall.extra].map(p => p.cc).filter(Boolean)).size;

// 標誌的寬高（以 --logo 為單位）：面積相同，寬不超過 2.3、高不超過 1.15
function size(r) {
  let w = Math.sqrt(r), h = 1 / Math.sqrt(r);
  if (w > 2.3) { w = 2.3; h = w / r; }
  if (h > 1.15) { h = 1.15; w = h * r; }
  return `--w:${w.toFixed(3)};--h:${h.toFixed(3)}`;
}

const WIDE = 2.2;   // 長寬比到這裡算橫長的字標，手機版佔兩格
function wall(ctx, list) {
  const t = ctx.t.collaborate.wall, sep = ctx.lang.code === 'en' ? ', ' : '・';
  const group = g => {
    const items = list.filter(o => o.g === g);
    const marks = items.filter(o => o.logo).sort((a, b) => (a.logo.r >= WIDE) - (b.logo.r >= WIDE)), words = items.filter(o => !o.logo);
    return `<section class="co-cluster" aria-labelledby="cl-${g}">
          <h3 id="cl-${g}"><span>${esc(t.groups[g])}</span><span class="co-cluster__n">${items.length}</span></h3>
          <ul class="co-logos">
            ${marks.map(o => `<li class="co-logo${o.logo.r >= WIDE ? ' is-wide' : ''}" data-tip="${esc(`${o.name}${sep}${o.yrs.join(sep)}`)}"><img src="${ctx.rel}${o.logo.src}" alt="${esc(o.name)}" style="${size(o.logo.r)}" loading="lazy" decoding="async"></li>`).join('')}
            ${words.length ? `<li class="co-names"><ul>${words.map(o => `<li>${esc(o.name.replace(/\s*[（(][^）)]*[）)]\s*$/, ''))}</li>`).join('')}</ul></li>` : ''}
          </ul>
        </section>`;
  };
  return `<div class="co-atlas">
        ${ORDER.map(group).join('\n        ')}
      </div>`;
}

// 年份 × 類別：一格一個圓點，大小照次數（面積），右邊與下面是合計；一張表同時看每年與每類
function matrix(ctx) {
  const t = ctx.t.collaborate.exchange, ys = atlas.years, all = ys.reduce((n, y) => n + y.total, 0);
  const cell = n => n ? `<td style="--d:${(9.5 * Math.sqrt(n) + 8).toFixed(1)}px"><span>${n}</span></td>` : '<td class="is-none"><span class="sr-only">0</span></td>';
  return `<table class="co-mx">
            <caption>${esc(t.matrix)}</caption>
            <thead><tr><td></td>${ys.map(y => `<th scope="col">${y.y}</th>`).join('')}<th scope="col">${esc(t.total)}</th></tr></thead>
            <tbody>
              ${atlas.cats.map(([c, n]) => `<tr><th scope="row">${esc(t.labels[c])}</th>${ys.map(y => cell(y.by[c] || 0)).join('')}<td class="co-mx__sum">${n}</td></tr>`).join('\n              ')}
            </tbody>
            <tfoot><tr><th scope="row">${esc(t.total)}</th>${ys.map(y => `<td class="co-mx__sum">${y.total}</td>`).join('')}<td class="co-mx__sum">${all}</td></tr></tfoot>
          </table>`;
}

// 地圖：光點大小照筆數，從台灣連到每個國家與地區一條細弧線
function map(ctx, pl) {
  const t = ctx.t.collaborate.exchange, tw = pl.find(p => p.cc === 'TW');
  const arc = p => { const mx = (tw.x + p.x) / 2, dx = Math.abs(tw.x - p.x), my = Math.min(tw.y, p.y) - Math.min(70, dx * .2); return `<path d="M${tw.x} ${tw.y}Q${mx.toFixed(1)} ${my.toFixed(1)} ${p.x} ${p.y}"/>`; };
  return `<figure class="co-mapbox">
          <figcaption>${esc(t.map)}</figcaption>
          <div class="co-map" style="aspect-ratio:${MW}/${MH}" aria-hidden="true">
            <div class="co-map__land"></div>
            <svg viewBox="0 0 ${MW} ${MH}">${pl.filter(p => p !== tw).map(arc).join('')}</svg>
            ${pl.map(p => `<span class="co-spot${p.cc === 'AU' ? ' is-left' : ''}" style="left:${(p.x / MW * 100).toFixed(2)}%;top:${(p.y / MH * 100).toFixed(2)}%;--d:${(5 + 2.4 * Math.sqrt(p.n)).toFixed(1)}px" data-tip="${esc(`${p.name} ${p.n}`)}">${p.n >= 3 ? `<b>${esc(p.name)}</b>` : ''}</span>`).join('')}
          </div>
          <ul class="co-places">${pl.map(p => `<li><span>${esc(p.name)}</span><b>${p.n}</b></li>`).join('')}</ul>
        </figure>`;
}

// 電話用設定檔裡的本地號碼推出國際格式（頁面設了 telephone=no，不自己連就不會變連結）
const telHref = phone => {
  const d = String(phone || '').replace(/\D/g, '');
  return d ? `tel:${d.startsWith('0') ? '+886' + d.slice(1) : '+' + d}` : null;
};

// 聯絡：一條，接著共用結尾
function contact(ctx) {
  const t = ctx.t.collaborate.contact, c = ctx.config.contact;
  const href = { tel: telHref(c.phone), line: c.lineId ? lineUrl(c.lineId) : null };
  return `<section class="section section--flow co-reach" id="reach" aria-labelledby="reach-h">
    <div class="wrap">
      <div class="co-reach__say"><h2 id="reach-h">${esc(t.h2)}</h2><p>${esc(t.p)}</p></div>
      <ul class="co-reach__go">${t.facts.map(f => `<li><span>${esc(f.k)}</span>${href[f.kind] ? `<a href="${esc(href[f.kind])}"${f.kind === 'line' ? ' rel="noopener"' : ''}>${esc(f.v)}</a>` : `<b>${esc(f.v)}</b>`}</li>`).join('')}</ul>
      <p class="co-reach__note">${esc(t.note)}</p>
    </div>
  </section>`;
}

// 學校課程與公開活動：四場，照片 3:2 一列，日期、名稱、一句事實
function events(ctx) {
  const t = ctx.t.collaborate.events;
  return `<section class="section section--flow co-ev" id="events" aria-labelledby="ev-h">
    <div class="wrap">
      <div class="co-head"><h2 id="ev-h">${ph(t.h2)}</h2><p>${esc(t.p)}</p></div>
      <ul class="co-ev__list">
        ${t.items.map(e => `<li><div class="co-ev__shot">${img(ctx, e.slug, { alt: e.alt, sizes: '(min-width:1440px) 302px, (min-width:1024px) 22vw, (min-width:640px) 44vw, calc(100vw - 48px)' })}</div><p class="co-ev__d">${esc(e.date)}</p><h3>${esc(e.k)}</h3><p>${esc(e.v)}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.collaborate;
  const list = orgs(ctx), pl = places(ctx);
  const nEx = atlas.years.reduce((n, y) => n + y.total, 0);
  const SIZES = ['(min-width:1024px) 62vw, 100vw', '(min-width:1024px) 26vw, 55vw', '(min-width:1024px) 30vw, 60vw'];
  const main = `<main id="top" class="page page--co">
  <section class="section section--flow co-hero" data-ig-dark aria-labelledby="co-h">
    <div class="co-scene">
      ${t.shots.map((p, k) => `<figure class="co-scene__pic co-scene__pic--${k + 1}">${img(ctx, p.slug, { alt: p.alt, sizes: SIZES[k], eager: k === 0, lqip: false })}<figcaption><span>${esc(p.y)}</span>${esc(p.cap)}</figcaption></figure>`).join('\n      ')}
    </div>
    <div class="wrap">
      <header class="co-hero__text">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="co-h">${ph(t.h1)}</h1>
        <p class="co-hero__lead">${ph(t.lead)}</p>
      </header>
    </div>
  </section>

  <section class="section section--flow co-ex" id="exchange" data-ig-dark aria-labelledby="ex-h">
    <div class="wrap">
      <div class="co-head"><h2 id="ex-h">${ph(t.exchange.h2)}</h2><p>${esc(t.exchange.p(nEx))}</p></div>
      <div class="co-ex__grid">
        ${map(ctx, pl)}
        ${matrix(ctx)}
      </div>
      <p class="co-ex__note">${esc(t.exchange.note(atlas.years.find(y => y.y === '2026')?.total ?? 0, atlas.unplaced))}</p>
    </div>
  </section>

  <section class="section section--flow co-wall-sec" id="wall" aria-labelledby="wall-h">
    <div class="wrap">
      <div class="co-head">
        <h2 id="wall-h">${ph(t.wall.h2)}</h2>
        <p><b>${esc(t.wall.count(list.length, countries(ctx)))}</b>${esc(t.wall.p)}${ctx.lang.code === 'en' ? ' ' : ''}${esc(t.wall.note)}</p>
      </div>
      ${wall(ctx, list)}
    </div>
  </section>

  ${events(ctx)}

  ${contact(ctx)}
</main>
${NAV_SCRIPT}`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
