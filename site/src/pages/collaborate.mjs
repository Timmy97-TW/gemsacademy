// 合作紀錄（/collaborate/）。2026-12-11 大改：這一頁現在是一份紀錄，不是一封邀請信。
// 文案與來源：src/content/pages/collaborate.mjs。
//
// 段落順序（2026-12-11 第二輪，依 ops/scout/合作頁參考.md）：
//   首屏 → 這六年（三個數字）→ 三件具體的事（一件一張現場照片）→ 走過的單位（牆）→ 一年的樣子 → 聯絡。
//   先看到「中興大學給了一株菌」這種具體的事，再看整面牆，牆上的名字才會被讀成同一類的事。
//
// 開頭的三個數字照文案檔的清單實算（count()），不手寫：單位數＝大學與研究機構＋企業與現場＋政府單位
//   ＋只線上請教過一次的那幾所（wall.also），不含 iGEM 隊伍；標 off 的不算。清單改了，數字自己跟著改。
//
// 單位牆（.co-wall）：每一格預設是「名稱＋年份」的文字格。只要 src/static/partners/<slug>.{svg,png,webp}
// 或 src/static/crests/<slug>.{svg,png,webp} 有檔案，那一格就改放標誌——但**整組都有檔案時才切換**，
// 免得一組裡兩格有圖、八格沒圖，看起來像圖沒載出來。所以標誌是一組一組補上去的，中途的每一個狀態都是整齊的。
// crests/ 是 /admissions/ 已經在用的校徽（業主先前核准），stanford 與 berkeley 本來就在裡面。
// 標誌的大小看面積不看高度：方形的校徽吃滿高度，橫長的字標先撞到寬度上限（格寬七成）、高度自己變矮；
// 某一個還是看起來過大或過小時，在文案檔那一筆加 k（預設 1）。標誌的替代文字留空：單位全名就在它正下方，
// 是真的文字，讀螢幕的人會聽到一次，不必再唸一次圖片。
// 有對應 /outreach/ 段落的組別（to），整格是連結，連到本站那一段的紀錄，不連對方官網。
//
// 現場照片：一件事一張，照片維持原比例，高度封頂（寬度跟著比例走），所以三張看起來一樣重。
//
// 規則：不寫學生姓名；受訪者只寫到機構；牆上的單位不寫成夥伴或背書（文案檔的註解寫了原因）。
// 不做跑馬燈、輪播、灰階變色。聯絡區沒有 email，因為 site.config.mjs 還沒有（contact.email is null）。
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { esc, ph, img, shape, arrow, lineUrl } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const DIRS = ['partners', 'crests'].map(d => fileURLToPath(new URL(`../static/${d}/`, import.meta.url)));
// 找得到檔案就回傳網站上的路徑（partners/x.svg 這種），找不到回傳 null
const markFile = slug => {
  for (const [i, dir] of DIRS.entries()) {
    const f = ['svg', 'png', 'webp'].map(e => `${slug}.${e}`).find(n => fs.existsSync(dir + n));
    if (f) return `${['partners', 'crests'][i]}/${f}`;
  }
  return null;
};

const live = g => g.items.filter(i => !i.off);
// 開頭的數字：單位數不含 iGEM 隊伍（那是別的隊伍，不是請教或接待的單位）
function count(t) {
  const also = t.also?.names.length || 0;
  const orgs = t.groups.filter(g => g.id !== 'igem').reduce((n, g) => n + live(g).length, 0) + also;
  const uni = t.groups.find(g => g.id === 'uni');
  return { orgs, unis: (uni ? live(uni).length : 0) + also };
}

const fig = (ctx, p, sizes, eager = false) => `<figure class="out-fig" style="--ar:${shape(ctx, p.slug).ar}">
            <div class="out-fig__pic" style="aspect-ratio:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes, eager })}</div>
            ${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}
          </figure>`;

// 一件具體的事：左邊一張現場照片（原比例、高度封頂），右邊年份、標題、一句話
const cases = (ctx, t) => `<ol class="co-cases">
        ${t.entries.map(e => `<li class="co-case">
          <figure class="co-case__fig" style="--ar:${shape(ctx, e.slug).ar}">
            ${img(ctx, e.slug, { alt: e.alt, sizes: '(min-width:1024px) 42vw, calc(100vw - 48px)' })}
            ${e.cap ? `<figcaption>${esc(e.cap)}</figcaption>` : ''}
          </figure>
          <div class="co-case__text">
            <span class="co-case__k">${esc(e.k)}</span>
            <h3>${esc(e.h3)}</h3>
            <p>${esc(e.p)}</p>
          </div>
        </li>`).join('\n        ')}
      </ol>`;

function wall(ctx, t) {
  const group = g => {
    const items = live(g);
    const marks = items.map(i => markFile(i.slug));
    const all = marks.length > 0 && marks.every(Boolean);   // 整組都有檔案時才換成標誌
    const href = g.to ? `${ctx.href('outreach')}#${g.to}` : null;
    const cell = (it, k) => {
      const inner = `${all ? `<img class="co-cell__mark" style="--k:${it.k || 1}" src="${ctx.rel}${marks[k]}" alt="" loading="lazy" decoding="async">` : ''}
                <span class="co-cell__name">${esc(it.name)}</span>${it.note ? `<span class="co-cell__note">${esc(it.note)}</span>` : ''}
                <span class="co-cell__yrs">${esc(it.yrs)}</span>`;
      return `<li class="co-cell">${href ? `<a class="co-cell__a" href="${esc(href)}">${inner}</a>` : inner}</li>`;
    };
    return `<section class="co-group" aria-labelledby="g-${g.id}">
          <div class="co-group__head">
            <h3 id="g-${g.id}">${esc(g.h3)}</h3>
            <p>${esc(g.p)}</p>
          </div>
          <ul class="co-grid${all ? ' co-grid--marks' : ''}">
            ${items.map(cell).join('\n            ')}
          </ul>
        </section>`;
  };
  return `<div class="co-wall">
        ${t.groups.map(group).join('\n        ')}
      </div>
      ${t.also ? `<p class="co-also"><span class="co-also__h">${esc(t.also.h)}</span>${t.also.names.map(n => `<span>${esc(n)}</span>`).join('')}</p>` : ''}`;
}

// 電話用設定檔裡的本地號碼推出國際格式（頁面設了 telephone=no，不自己連就不會變連結）
const telHref = phone => {
  const d = String(phone || '').replace(/\D/g, '');
  return d ? `tel:${d.startsWith('0') ? '+886' + d.slice(1) : '+' + d}` : null;
};

function contact(ctx) {
  const t = ctx.t.collaborate.contact, c = ctx.config.contact;
  const value = f => {
    const href = f.kind === 'tel' ? telHref(c.phone) : f.kind === 'line' && c.lineId ? lineUrl(c.lineId) : null;
    return href ? `<a href="${esc(href)}"${f.kind === 'line' ? ' rel="noopener"' : ''}>${esc(f.v)}</a>` : esc(f.v);
  };
  return `<dl class="facts co-reach">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${value(f)}${f.note ? `<span class="co-reach__note">${esc(f.note)}</span>` : ''}</dd></div>`).join('\n          ')}
        </dl>`;
}

export function render(ctx) {
  const t = ctx.t.collaborate;
  const n = count(t.wall);
  const main = `<main id="top" class="page page--co">
  <section class="section section--flow co-hero" aria-labelledby="co-h">
    <div class="wrap">
      <div class="grid grid--top">
        <header class="page-head span-7">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="co-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
          <nav class="qa-jump" aria-label="${esc(t.jump)}">
            ${t.jumps.map(([h, l]) => `<a href="${esc(h)}">${esc(l)}</a>`).join('')}
          </nav>
        </header>
        <div class="span-5 start-8 co-hero__shot">${fig(ctx, t.hero, '(min-width:1440px) 520px, (min-width:1024px) 40vw, calc(100vw - 48px)', true)}</div>
      </div>
    </div>
  </section>

  <section class="section section--flow co-cases-sec" id="cases" aria-labelledby="cases-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="cases-h">${ph(t.cases.h2)}</h2>
          <p>${esc(t.cases.p)}</p>
        </div>
      </div>
      ${cases(ctx, t.cases)}
    </div>
  </section>

  <section class="section section--flow co-record" aria-labelledby="rec-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-4">
          <h2 id="rec-h">${esc(t.record.h2)}</h2>
          <p><a class="link" href="${ctx.href(t.record.link[0])}">${esc(t.record.link[1])}${arrow}</a></p>
        </div>
        <dl class="facts span-7 start-6">
          ${t.record.facts.map(f => `<div><dt>${esc(f.count ? `${n[f.count]} ${f.unit}` : f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>

  <section class="section section--flow plate plate--mist co-wall-sec" id="wall" aria-labelledby="wall-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="wall-h">${ph(t.wall.h2)}</h2>
          <p>${esc(t.wall.p)}</p>
          ${t.wall.hint ? `<p class="co-wall__hint">${esc(t.wall.hint)}</p>` : ''}
        </div>
      </div>
      ${wall(ctx, t.wall)}
      <p class="co-wall__note">${esc(t.wall.note)}<a class="link" href="${ctx.href(t.wall.link[0])}">${esc(t.wall.link[1])}${arrow}</a></p>
    </div>
  </section>

  <section class="section section--flow plate plate--mist co-year" id="year" aria-labelledby="year-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-4">
          <h2 id="year-h">${ph(t.year.h2)}</h2>
          <p>${esc(t.year.p)}</p>
        </div>
        <div class="span-7 start-6">
          <ol class="co-pipe__list">
            ${t.year.rows.map(([k, c]) => `<li><span class="co-pipe__k">${esc(k)}</span><span class="co-pipe__n">${esc(c)}</span></li>`).join('\n            ')}
          </ol>
          <p class="co-pipe__note">${esc(t.year.note)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flow co-reach-sec" id="reach" aria-labelledby="reach-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="reach-h">${esc(t.contact.h2)}</h2>
          <p>${esc(t.contact.p)}</p>
          <p><a class="link" href="${ctx.href('enquire')}">${esc(t.contact.link)}${arrow}</a></p>
        </div>
        <div class="span-6 start-7">
          ${contact(ctx)}
        </div>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
