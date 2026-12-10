// 給學校老師：學生做的教材（/teachers/）。2026-12-11 新增。
// 歷年 iGEM 隊伍做給外面學校用的教案、卡牌、線上遊戲與故事書，按形式分四組，一筆一張卡：
// 年份、年段、名稱、一句話，下面是連到 wiki 上公開檔案的連結。本站不另存檔案。
// 文案與來源：src/content/pages/teachers.mjs、ops/home/teachers-來源.md。
// 版面沿用走出實驗室頁的 class（.out-hero、.out-fig、.out-list、.out-note、.qa-jump）；
// 這一頁自己的樣式以 .tc- 開頭，在 pages.css 的「給學校老師 /teachers/」那一段。
import { esc, ph, plain, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const ext = '<svg class="tc-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4"/></svg>';

const fig = (ctx, p, sizes, eager = false) => `<figure class="out-fig">
            <div class="out-fig__pic" style="aspect-ratio:${shape(ctx, p.slug).ar}">${img(ctx, p.slug, { alt: p.alt, sizes, eager })}</div>
            ${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}
          </figure>`;

function card(t, i) {
  const lv = t.ui.levels[i.lv];
  return `<li class="tc-card" data-lv="${i.lv}">
            <p class="tc-card__meta"><span>${esc(i.y)}</span>${lv ? `<span class="tc-card__lv">${esc(lv)}</span>` : ''}</p>
            <h3>${esc(i.h3)}</h3>
            <p class="tc-card__p">${esc(i.p)}</p>
            <ul class="tc-files">
              ${i.files.map(f => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener"><span class="tc-files__k">${esc(t.ui[f.kind])}</span><span>${esc(f.label)}</span><span class="tc-files__lang">${esc(t.ui.langs[f.lang])}</span>${ext}<span class="tc-sr">${esc(t.ui.newTab)}</span></a></li>`).join('\n              ')}
            </ul>
          </li>`;
}

// 按年段找：三個年段加「全部」。沒有 JavaScript 時這一排不出現（hidden），全部教材照常顯示。
// 選了年段，只留下 wiki 標明給那個年段的卡片；整組都沒有的那一組收起來。腳本在頁尾，寫在這一頁裡，不用外部套件。
function filter(t) {
  const f = t.ui.filter;
  return `<div class="tc-filter" data-tc-filter hidden>
            <p class="tc-filter__k" id="tc-filter-k">${esc(f.label)}</p>
            <div class="tc-filter__set" role="group" aria-labelledby="tc-filter-k">
              <button type="button" data-lv="" aria-pressed="true">${esc(f.all)}</button>${['el', 'jh', 'hs'].map(k => `<button type="button" data-lv="${k}" aria-pressed="false">${esc(t.ui.levels[k])}</button>`).join('')}
            </div>
            <p class="tc-filter__n" data-tc-count data-tpl="${esc(f.count)}" aria-live="polite"></p>
            <p class="tc-filter__note">${esc(f.note)}</p>
          </div>`;
}

const SCRIPT = `<script>
(function () {
  var box = document.querySelector('[data-tc-filter]'); if (!box) return;
  var btns = box.querySelectorAll('button'), cards = document.querySelectorAll('.tc-card'), count = box.querySelector('[data-tc-count]');
  function apply(lv) {
    var n = 0;
    cards.forEach(function (c) { var on = !lv || c.getAttribute('data-lv') === lv; c.hidden = !on; if (on) n++; });
    document.querySelectorAll('.tc-group').forEach(function (g) { g.hidden = !g.querySelector('.tc-card:not([hidden])'); });
    document.querySelectorAll('.qa-jump a').forEach(function (a) { var g = document.querySelector(a.getAttribute('href')); a.hidden = !!(g && g.hidden); });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lv') === lv)); });
    count.textContent = count.getAttribute('data-tpl').replace('{n}', n);
    box.classList.toggle('is-on', !!lv);
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-lv')); }); });
  box.hidden = false; apply('');
})();
</script>`;

function group(t, g, n) {
  return `<section class="section section--flow tc-group${n % 2 ? '' : ' plate plate--mist'}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <div class="section-head tc-group__head"><h2 id="${g.id}-h">${ph(g.h2)}</h2><p>${esc(g.p)}</p></div>
      <ul class="tc-cards">
          ${g.items.map(i => card(t, i)).join('\n          ')}
      </ul>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.teachers;
  const main = `<main id="top" class="page page--tc">
  <section class="section section--flow out-hero" aria-labelledby="tc-h">
    <div class="wrap">
      <div class="grid grid--top">
        <header class="page-head span-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="tc-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
          <nav class="qa-jump" aria-label="${esc(t.jump)}">
            ${t.groups.map(g => `<a href="#${g.id}">${esc(plain(g.h2))}<span>${g.items.length}</span></a>`).join('')}
          </nav>
          ${filter(t)}
        </header>
        <div class="span-5 start-8 out-hero__shot">${fig(ctx, t.hero, '(min-width:1024px) min(420px, calc((100vw - 160px) * 0.4)), (min-width:640px) 420px, 1px', true)}</div>
      </div>
    </div>
  </section>

  ${t.groups.map((g, n) => group(t, g, n)).join('\n\n  ')}

  <section class="section section--flow plate plate--mist tc-used" id="used" aria-labelledby="used-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 tc-used__side">
          <div class="section-head"><h2 id="used-h">${ph(t.used.h2)}</h2><p>${esc(t.used.p)}</p></div>
          ${fig(ctx, t.used.photo, '(min-width:1440px) 520px, (min-width:1024px) calc((100vw - 160px) * 0.41), (min-width:640px) calc(100vw - 96px), calc(100vw - 48px)')}
        </div>
        <div class="span-6 start-7">
          <ol class="out-list">
            ${t.used.entries.map(e => `<li><span class="out-list__k"><span>${esc(e.k)}</span></span><div><h3>${esc(e.h3)}</h3><p>${esc(e.p)}</p></div></li>`).join('\n            ')}
          </ol>
          <p class="tc-used__more"><a class="link" href="${ctx.href('outreach')}#public">${esc(t.used.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flow out-note" aria-labelledby="note-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5"><h2 id="note-h">${ph(t.note.h2)}</h2></div>
        <div class="span-6 start-7 out-note__text">
          ${t.note.p.map(p => `<p>${esc(p)}</p>`).join('')}
          <p class="out-wikis"><span>${esc(t.note.wikisLabel)}</span>${t.note.wikis.map(w => `<a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.year)}</a>`).join('')}</p>
          <p><a class="link" href="${ctx.href('collaborate')}">${esc(t.note.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>
</main>
${SCRIPT}`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
