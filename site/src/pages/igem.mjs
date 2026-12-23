// iGEM 歷程（/igem/）。2026-12-11 第十批重做，方案在 ops/research/igem-1211/方案.md、方案2.md（第八節是最新版）。
// 文案：src/content/pages/igem.mjs（取代 zh.mjs／en.mjs 舊的 igem 區塊）。樣式：css/pages.css 的「iGEM（/igem/）第十批」那一段，前綴 .ig-。
//
// 段落：
//   1 首屏（深藍夜色）：右邊是 Grand Jamboree 入口的 iGEM 標誌照片（igem-venue），左邊大字 Grand Prize Winner、
//     三個數字（金牌、Top 10、單項獎）；12-12 業主刪掉最上面的小字（iGEM Competition 標誌與 GEMS Academy · 高中組）和 Top 10 那一句；底部一條漸層線，九個單項獎坐在線上。
//     設計語言學業主隊伍自己的 releaf-jamboree 首屏（夜色漸層、粗黑大字、薄荷藍漸層字、呼吸的綠點、底部時間軸）。
//   2 iGEM 是什麼：12-12 業主改成靜態的深灰底（取照片 igem-entrance-welcome 的顏色），上下緣各一段靜態漸層，不隨捲動切換。
//   3 站上世界的舞台：全黑、整版的主會場（igem-final-stage，業主 12-12 指定；原本 jam-hall 評 🔴），下面兩張 GEMS 站在舞台上的照片；
//     最後一段由黑轉回白。學 releaf-jamboree 的「The Final Stage」。
//   4 2026 到 2021：六年同一套版型。左欄年份與成績（桌機捲動時黏著），右欄題目、一段描述、照片（一列同高、照比例分寬，
//     不裁切）、這一年的成品。不寫隊名、不寫總結句、不連 wiki。
//   5 結尾（共用的 closing）。
//
// 動態（只跑一次，3 秒內停好；prefers-reduced-motion 時全部是完成畫面）：
//   首屏照片由 1.08 倍退到 1.02 倍並亮起（0–2.6 秒）；小字、Grand Prize、Winner、中文一行依序浮入（0.1–1.3 秒）；
//   Winner 的漸層光掃過一次（1.0–2.2 秒）；三個數字從 0 滾到位（0.7–1.6 秒，JS）；底部漸層線由左畫到右（1.0–2.4 秒），
//   九個獎隨線依序亮起（1.05–2.75 秒）。全部是 transform、opacity 與顏色，不改版面（CLS 0）；數字的格子寬度固定。
// 首屏照片是滿版背景，會依視窗比例裁到邊：這是參考頁做法本身的性質，業主指定要學（規則 5 的例外，見方案2.md）。
import { esc, ph, img, shape, credit } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

// iGEM 官方的獎項圖示、標誌與字體（Hubot Sans）在 src/brand/igem，2026-12-10 業主同意從 static.igem.org 下載（來源.md）。
// Top 10 與 Finalist 官網也沒有圖示，用細圓圈裡寫 10、F。
const ICON = {
  'Gold Medal': 'medal-gold.svg', 'Grand Prize Winner': 'biobrick-high-school.png',
  'Best Model': 'model.svg', 'Best Supporting Entrepreneurship': 'supporting-entrepreneurship.svg',
  'iGEMers Prize': 'igemers-prize.svg', 'Best Wiki': 'wiki.svg', 'Best Project Promotion Video': 'project-promotion.svg',
  'Best New Basic Part': 'new-basic-part.svg', 'Best Measurement': 'measurement.svg', 'Best Hardware': 'hardware.svg',
  'Best Integrated Human Practices': 'integrated-human-practices.svg',
};
// 第二十七批：成績表（ig-res）在第一屏外，圖示加 loading="lazy"；首屏的獎項列（ig-aw）照常載入
const ico = (ctx, a, cls, size, lazy = false) => ICON[a]
  ? `<img class="${cls}" src="${ctx.rel}brand/igem/${ICON[a]}" alt="" width="${size}" height="${size}"${lazy ? ' loading="lazy"' : ''} decoding="async">`
  : `<span class="${cls} ${cls}--text" aria-hidden="true">${a === 'Top 10' ? '10' : a === 'Finalist' ? 'F' : ''}</span>`;
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

// 2026-12-15（巡檢-1215 第 6 條）：Entrepreneurship 一個字 122px，320–340 寬兩欄時放不下、撐寬整頁。
// 字裡放軟連字號：放得下時看不到，放不下時才在那裡斷、加「-」。只動這一個字，其他獎名照舊。
// 2026-12-15（巡檢-1215-二 E）：首屏的特別獎（.ig-aw__en）也用同一個 soft()，但 pages.css 在 301 以上把它設成 hyphens: none
// （軟連字號失效，畫面和沒放一樣），只在 300 以下（放大 200%）才會在這裡斷。
// 原因不是首屏照片：照片 scale(1.02) 多出的寬度被 .ig-hero 的 overflow: hidden 收掉了。也不用 CSS 的 hyphens: auto 或
// overflow-wrap: break-word：試過，前者把 Best Measurement、Best New Basic Part 也斷開，後者把 Measurement 斷成沒有連字號的兩截。
const soft = s => s.replace('Entrepreneurship', 'Entre\u00ADpre\u00ADneur\u00ADship');
// 2026-12-15（第三十四批，提案-1215-record 第 4 項）：成績表的「Best Measurement」在 301–341 寬伸出自己那一格（320 寬 11px）。
// 只在成績表、只在 Measurement 放軟連字號，外面包一層 .ig-res__hy，pages.css 在 342 以上設 hyphens: none。
// 不能讓它在所有寬度都有效：試過，有了斷點以後 Chrome 會把「Best Measure-」排在同一行，342–約 415 寬也多一行。
// 外層包住整個獎名（不是只包 Measurement）：只包一個字時，字和前面「Best 」之間多一個元素邊界，430、768 寬同一行時位置差一點點。
const softRes = s => s.includes('Measurement') ? `<span class="ig-res__hy">${s.replace('Measurement', 'Measure\u00ADment')}</span>` : soft(s);
function hero(ctx) {
  const h = ctx.t.igem.hero;
  return `<section class="section section--flow ig-hero" data-ig-dark aria-labelledby="ig-h">
    <div class="ig-hero__photo">${img(ctx, 'igem-venue', { alt: h.alt, sizes: '(min-width:768px) 70vw, 100vw', eager: true, cls: 'ig-hero__img', lqip: false })}</div>${credit('igem-venue')}
    <div class="wrap ig-hero__wrap">
      <div class="ig-hero__in">
        <h1 id="ig-h" class="ig-h1"><span class="ig-h1__a" lang="en">Grand Prize</span><span class="ig-h1__b ig-gt" lang="en">Winner</span><span class="ig-h1__zh">${esc(h.gp)}</span></h1>
        <ul class="ig-nums">
          ${h.nums.map(([n, u, s], i) => `<li style="--i:${i}"><b class="ig-gt" data-to="${n}">${n}</b><span class="ig-nums__u">${esc(u)}<small>${esc(s)}</small></span></li>`).join('\n          ')}
        </ul>
      </div>
      <div class="ig-band">
        <h2 class="ig-band__h">${esc(h.awardsH)}</h2>
        <ol class="ig-aw">
          ${h.awards.map(([en, zh], i) => `<li style="--i:${i}">${ico(ctx, en, 'ig-aw__ico', 40)}<span class="ig-aw__en" lang="en">${soft(esc(en))}</span>${zh ? `<span class="ig-aw__zh">${esc(zh)}</span>` : ''}</li>`).join('\n          ')}
        </ol>
        <p class="ig-band__noms"><span>${esc(h.nomsH)}</span>${h.noms.map(x => `<span lang="en">${soft(esc(x))}</span>`).join('')}</p>
      </div>
    </div>
  </section>`;
}

function what(ctx) {
  const w = ctx.t.igem.what;
  return `<section class="section section--flow ig-what" data-ig-dark id="about-igem" aria-labelledby="what-h">
    <div class="wrap"><div class="ig-what__grid">
      ${/* 第二十批（manager 12-12）：三個數字搬到照片下面，左欄「照片＋數字」對右欄文字，兩欄高度接近，不再上下各空一大塊。
           1279 以下改成一欄，順序是照片、文字、數字（.ig-what__side 在那裡是 display: contents）。sizes 跟著：1280 以上半欄，以下整寬。 */''}
      <div class="ig-what__side">
        <figure class="ig-what__photo">${img(ctx, w.photo, { alt: w.alt, sizes: '(min-width:1440px) 600px, (min-width:1280px) 44vw, calc(100vw - 48px)' })}${credit(w.photo)}</figure>
        <dl class="ig-what__facts">${w.facts.map(([k, v]) => `<div><dt lang="en">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
      <div class="ig-what__text">
        <h2 id="what-h">${ph(w.h2)}</h2>
        ${w.p.map(p => `<p>${esc(p)}</p>`).join('\n        ')}
      </div>
    </div></div>
  </section>`;
}

// iGEM 的一年（12-12 業主）：一條橫向的時間軸，十二月到十一月，分五段，每段的寬度照月數。
// 一段一個顏色，由首屏「Winner」的薄荷綠漸到天藍；最後一段（巴黎）最亮。手機上改成直的一列。
function cycle(ctx) {
  const c = ctx.t.igem.cycle;
  return `<section class="section section--flow ig-cycle" data-ig-dark id="cycle" aria-labelledby="cycle-h">
    <div class="wrap">
      <header class="ig-cycle__head"><h2 id="cycle-h">${esc(c.h2)}</h2></header>
      <ol class="ig-yr">
        ${c.steps.map((x, i) => `<li style="--m:${x.m};--i:${i}"><span class="ig-yr__bar" aria-hidden="true"></span><p class="ig-yr__when">${esc(x.when)}</p><h3>${esc(x.name)}</h3><p class="ig-yr__d">${esc(x.d)}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>`;
}

function stage(ctx) {
  const s = ctx.t.igem.stage;
  const ars = s.shots.map(p => shape(ctx, p.slug).ar), sum = ars.reduce((a, b) => a + b, 0);
  return `<section class="section section--flow ig-stage" data-ig-dark id="stage" aria-labelledby="stage-h">
    <figure class="ig-stage__frame">
      ${img(ctx, 'igem-final-stage', { alt: s.alt, sizes: '100vw', cls: 'ig-stage__img' })}${credit('igem-final-stage')}
      <figcaption class="ig-stage__copy"><h2 id="stage-h">${esc(s.h2)}</h2><p>${esc(s.p)}</p></figcaption>
    </figure>
    <div class="wrap">
      <div class="ig-stage__row">
        ${s.shots.map((p, k) => `<figure style="--ar:${ars[k]}">${img(ctx, p.slug, { alt: p.alt, sizes: `(min-width:1440px) ${Math.round(1280 * ars[k] / sum)}px, (min-width:640px) ${Math.round(90 * ars[k] / sum)}vw, calc(100vw - 48px)` })}<figcaption><span lang="en">${esc(p.y)}</span>${esc(p.cap)}</figcaption></figure>`).join('\n        ')}
      </div>
    </div>
    <div class="ig-stage__fade" aria-hidden="true"></div>
  </section>`;
}

// 一年一個區塊，六年同一套版型
function year(ctx, y) {
  const t = ctx.t.igem;
  // 一列一組照片：同高、照比例分寬、不裁切；桌機高度封頂 240px，所以六年的列高差不多（pages.css 的 --row）。
  // 手機一列放不下的第三張（比例加起來超過 3.2，一張會只剩 80px 高）標 is-extra，639 以下不顯示，也不會下載（loading=lazy）。
  const ars = y.shots.map(s => shape(ctx, s).ar), sum = ars.reduce((a, b) => a + b, 0);
  const extra = k => k > 1 && ars.slice(0, k + 1).reduce((a, b) => a + b, 0) > 3.2;
  const small = ars.filter((_, k) => !extra(k)).reduce((a, b) => a + b, 0);
  const sz = k => `(min-width:1024px) ${Math.round(Math.min(240 * ars[k], 940 * ars[k] / sum))}px, (min-width:640px) ${Math.round(100 * ars[k] / sum)}vw, ${Math.round(Math.min(160 * ars[k], 382 * ars[k] / small))}px`;
  const pics = y.shots.map((s, k) => `<figure${extra(k) ? ' class="is-extra"' : ''} style="--ar:${ars[k]}">${img(ctx, s, { alt: t.alts[s] || '', sizes: sz(k) })}${credit(s)}</figure>`).join('');
  const n = ctx.t.works.groups.reduce((s, g) => s + g.items.filter(i => i.y === y.year).length, 0);
  return `<section class="section section--flow ig-year" id="ig-${y.year}" aria-labelledby="ig-${y.year}-h">
    <div class="wrap"><div class="ig-year__grid">
      <header class="ig-year__side">
        <p class="ig-year__no" lang="en">${y.year}</p>
        <ul class="ig-res">
          ${y.awards.map(([en, zh]) => `<li${en === 'Grand Prize Winner' ? ' class="is-gp"' : ''}>${ico(ctx, en, 'ig-res__ico', 28, true)}<span class="ig-res__en" lang="en">${softRes(esc(en))}</span>${zh ? `<span class="ig-res__zh">${esc(zh)}</span>` : ''}</li>`).join('\n          ')}
        </ul>
        ${y.noms.length ? `<p class="ig-noms"><span>${esc(t.nomsLabel)}</span>${y.noms.map(x => `<span lang="en">${esc(x)}</span>`).join('')}</p>` : ''}
      </header>
      <div class="ig-year__body">
        <h2 id="ig-${y.year}-h">${ph(y.name)}</h2>
        <p class="ig-year__d">${esc(y.d)}</p>
        <div class="ig-row__pics">${pics}</div>
        ${n ? `<p class="ig-year__more"><a class="link" href="${ctx.href('works')}?y=${y.year}" aria-label="${esc(t.worksLabel(n, y.year))}">${esc(t.works(n))}${arrow}</a></p>` : ''}
      </div>
    </div></div>
  </section>`;
}

// 第八十二批（業主）：論文。上面標題、說明與三個數字，下面一列兩張同高：論文首頁（作者姓名已模糊、GEMS 標黃）與讀者地圖（2026-12-20 縮短，原本地圖自成一段）（投稿時程業主 12-18「這個不用 show 出來」，拿掉）
function pub(ctx) {
  const t = ctx.t.igem.pub, ar = k => shape(ctx, k).ar, both = ar(t.cover) + ar(t.map);
  const figSz = k => `(min-width:1440px) ${Math.round(1260 * ar(k) / both)}px, (min-width:768px) ${Math.round(90 * ar(k) / both)}vw, calc(100vw - 48px)`;
  return `<section class="section section--flow ig-pub" id="publication" aria-labelledby="pub-h">
    <div class="wrap">
      <header class="ig-pub__top">
        <div>
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span><span lang="en">${esc(t.kicker)}</span></p>
          <h2 id="pub-h">${ph(t.h2)}</h2>
        </div>
        <div class="ig-pub__say">
          <p>${esc(t.p)}</p>
          <dl class="ig-pub__stats">${t.stats.map(([n, k]) => `<div><dt>${esc(k)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>
          <p><a class="link" href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.link)}<span class="sr-only">${esc(t.out)}</span>${arrow}</a></p>
        </div>
      </header>
      <div class="ig-pub__figs">
        <figure class="ig-pub__cover" style="--ar:${ar(t.cover)}">
          <div>${img(ctx, t.cover, { alt: t.coverAlt, sizes: figSz(t.cover) })}<span class="ig-pub__tag" aria-hidden="true">${esc(t.tag)}</span></div>
          <figcaption>${esc(t.coverCap)}</figcaption>
        </figure>
        <figure class="ig-pub__map" style="--ar:${ar(t.map)}">
          <div>${img(ctx, t.map, { alt: t.mapAlt, sizes: figSz(t.map) })}</div>
          <figcaption><b>${esc(t.mapH)}</b>${esc(t.mapCap)}</figcaption>
        </figure>
      </div>
    </div>
  </section>`;
}

// 第七十九批（業主）：2021 之後的 Advisor 一段。左邊一句話與說明、右邊兩張等高照片，下面五個階段的時間軸（和「iGEM 的一年」同一種畫法，白底）
function advisor(ctx) {
  const a = ctx.t.igem.advisor, ars = a.photos.map(p => shape(ctx, p.slug).ar), sum = ars.reduce((x, y) => x + y, 0);
  const sz = k => `(min-width:1440px) ${Math.round(740 * ars[k] / sum)}px, (min-width:1024px) ${Math.round(53 * ars[k] / sum)}vw, ${Math.round(100 * ars[k] / sum)}vw`;
  return `<section class="section section--flow ig-adv" data-ig-dark id="advisor" aria-labelledby="advisor-h">
    <div class="wrap">
      <div class="ig-adv__top">
        <header>
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(a.kicker)}</p>
          <h2 id="advisor-h">${ph(a.h2)}</h2>
          ${a.p.map(x => `<p>${esc(x)}</p>`).join('')}
        </header>
        <figure class="ig-adv__pics">
          <div>${a.photos.map((p, k) => `<span style="--ar:${ars[k]}">${img(ctx, p.slug, { alt: p.alt, sizes: sz(k) })}</span>`).join('')}</div>
          <figcaption>${esc(a.cap)}</figcaption>
        </figure>
      </div>
      <h3 class="ig-adv__h">${esc(a.h3)}</h3>
      <ol class="ig-adv__steps">
        ${a.steps.map((x, i) => `<li style="--i:${i}"><span class="ig-adv__bar" aria-hidden="true"></span><p class="ig-adv__when">${esc(x.when)}</p><h4>${esc(x.name)}</h4><p>${esc(x.d)}</p></li>`).join('\n        ')}
      </ol>
      <p class="ig-adv__foot">${esc(a.foot)}</p>
    </div>
  </section>`;
}

export const NAV_SCRIPT = `<script>
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nums = document.querySelectorAll('.ig-nums b[data-to]');
  if (!calm && nums.length) {
    nums.forEach(function (el) { el.textContent = '0'; });
    setTimeout(function () {
      var t0 = performance.now(), dur = 900;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        nums.forEach(function (el) { el.textContent = String(Math.round(e * +el.dataset.to)); });
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, 700);
  }
  /* 選單融入底色（12-12 業主）：選單中線底下若是深色段（首屏、iGEM 是什麼、舞台段，以及深色頁尾），<html> 加 .ig-nav-dark，
     logo 換成白色版；白底的段落拿掉。樣式在 pages.css「選單在深色段上」。 */
  /* 這段 script 在頁尾之前：一跑到就先判斷一次（首屏是深色，不會先閃一下白色玻璃）；深色段每次判斷時重新找，頁尾讀到了就算進去 */
  navTone();
  function navTone() {
  var root = document.documentElement, bar = document.querySelector('.nav__bar'), logo = document.querySelector('.nav__logo img');
  if (!bar) return;
  root.classList.add('page-igem-nav');
  var lsrc = logo && logo.getAttribute('src'), lset = logo && logo.getAttribute('srcset');
  var inv = function (v) { return v.replace(/logo(-[0-9]+)?[.]png/g, function (m, n) { return 'logo-inverse' + (n || '') + '.png'; }); };
  var on = null, queued = false;
  function tone() {
    queued = false;
    var r = bar.getBoundingClientRect(), y = r.top + r.height / 2;
    var d = [].slice.call(document.querySelectorAll('[data-ig-dark], .footer--dark')).some(function (el) { var b = el.getBoundingClientRect(); return b.top <= y && b.bottom >= y; });
    if (d === on) return;
    on = d; root.classList.toggle('ig-nav-dark', d);
    if (logo) { logo.setAttribute('src', d ? inv(lsrc) : lsrc); if (lset) logo.setAttribute('srcset', d ? inv(lset) : lset); }
  }
  addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(tone); } }, { passive: true });
  addEventListener('resize', tone);
  tone();
  document.addEventListener('DOMContentLoaded', tone);
  }
})();
</script>`;

export function render(ctx) {
  const t = ctx.t.igem;
  const main = `<main id="top" class="page page--igem">
  ${hero(ctx)}

  ${what(ctx)}

  ${cycle(ctx)}

  ${stage(ctx)}

  <h2 class="ig-sr">${esc(t.yearsH)}</h2>
  ${t.years.map(y => year(ctx, y)).join('\n\n  ')}

  ${pub(ctx)}

  ${advisor(ctx)}
</main>
${NAV_SCRIPT}`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'] });
}
