// iGEM 歷程（/igem/）。2026-12-11 第十批重做，方案在 ops/research/igem-1211/方案.md、方案2.md（第八節是最新版）。
// 文案：src/content/pages/igem.mjs（取代 zh.mjs／en.mjs 舊的 igem 區塊）。樣式：css/pages.css 的「iGEM（/igem/）第十批」那一段，前綴 .ig-。
//
// 段落：
//   1 首屏（深藍夜色）：右邊是 Grand Jamboree 入口的 iGEM 標誌照片（igem-venue），左邊大字 Grand Prize Winner、
//     三個數字（金牌、Top 10、單項獎）、Top 10 那一句；底部一條漸層線，九個單項獎坐在線上。
//     設計語言學業主隊伍自己的 releaf-jamboree 首屏（夜色漸層、粗黑大字、薄荷藍漸層字、呼吸的綠點、底部時間軸）。
//   2 iGEM 是什麼：段頂捲過視窗 60% 時整段轉成黑底淺字（背景 0.45 秒漸變），
//     捲回去轉回白底深字。轉的 0.45 秒內文字先藏起來。任何時候看得到的字都是白底深字或黑底淺字，對比 ≥ 4.5（gate 12-11：原本跟著捲動連續變灰，
//     中間會停在灰底灰字）。只有這一頁有這個例外（業主核准）。
//   3 站上世界的舞台：全黑、整版的主會場照片（jam-hall，空景，大螢幕上沒有人臉），下面兩張 GEMS 站在舞台上的照片；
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
import { esc, ph, img, shape } from '../lib/h.mjs';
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
const ico = (ctx, a, cls, size) => ICON[a]
  ? `<img class="${cls}" src="${ctx.rel}brand/igem/${ICON[a]}" alt="" width="${size}" height="${size}" decoding="async">`
  : `<span class="${cls} ${cls}--text" aria-hidden="true">${a === 'Top 10' ? '10' : a === 'Finalist' ? 'F' : ''}</span>`;
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

function hero(ctx) {
  const h = ctx.t.igem.hero;
  return `<section class="section section--flow ig-hero" aria-labelledby="ig-h">
    <div class="ig-hero__photo">${img(ctx, 'igem-venue', { alt: h.alt, sizes: '(min-width:768px) 70vw, 100vw', eager: true, cls: 'ig-hero__img', lqip: false })}</div>
    <div class="wrap ig-hero__wrap">
      <div class="ig-hero__in">
        <p class="ig-kick"><span class="ig-dot" aria-hidden="true"></span><img src="${ctx.rel}brand/igem/igem-competition.svg" alt="iGEM Competition" width="204" height="44"><span>${esc(h.kicker)}</span></p>
        <h1 id="ig-h" class="ig-h1"><span class="ig-h1__a" lang="en">Grand Prize</span><span class="ig-h1__b ig-gt" lang="en">Winner</span><span class="ig-h1__zh">${esc(h.gp)}</span></h1>
        <ul class="ig-nums">
          ${h.nums.map(([n, u, s], i) => `<li style="--i:${i}"><b class="ig-gt" data-to="${n}">${n}</b><span class="ig-nums__u">${esc(u)}<small>${esc(s)}</small></span></li>`).join('\n          ')}
        </ul>
        <p class="ig-note">${esc(h.note)}</p>
      </div>
      <div class="ig-band">
        <h2 class="ig-band__h">${esc(h.awardsH)}</h2>
        <ol class="ig-aw">
          ${h.awards.map(([en, zh], i) => `<li style="--i:${i}">${ico(ctx, en, 'ig-aw__ico', 40)}<span class="ig-aw__en" lang="en">${esc(en)}</span>${zh ? `<span class="ig-aw__zh">${esc(zh)}</span>` : ''}</li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </section>`;
}

function what(ctx) {
  const w = ctx.t.igem.what;
  return `<section class="section section--flow ig-what is-dark" id="about-igem" aria-labelledby="what-h">
    <div class="wrap"><div class="ig-what__grid">
      <figure class="ig-what__photo">${img(ctx, w.photo, { alt: w.alt, sizes: '(min-width:1440px) 600px, (min-width:1024px) 44vw, calc(100vw - 48px)' })}</figure>
      <div class="ig-what__text">
        <h2 id="what-h">${ph(w.h2)}</h2>
        ${w.p.map(p => `<p>${esc(p)}</p>`).join('\n        ')}
        <dl class="ig-what__facts">${w.facts.map(([k, v]) => `<div><dt lang="en">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
    </div></div>
  </section>`;
}

function stage(ctx) {
  const s = ctx.t.igem.stage;
  const ars = s.shots.map(p => shape(ctx, p.slug).ar), sum = ars.reduce((a, b) => a + b, 0);
  return `<section class="section section--flow ig-stage" id="stage" aria-labelledby="stage-h">
    <figure class="ig-stage__frame">
      ${img(ctx, 'jam-hall', { alt: s.alt, sizes: '100vw', cls: 'ig-stage__img' })}
      <figcaption class="ig-stage__copy"><span class="ig-eye" lang="en">${esc(s.eye)}</span><h2 id="stage-h">${esc(s.h2)}</h2><p>${esc(s.p)}</p></figcaption>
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
  const rows = y.rows.map(r => {
    const ars = r.shots.map(s => shape(ctx, s).ar), sum = ars.reduce((a, b) => a + b, 0);
    // 右欄寬：1440 以上約 940px，1024–1439 約 66vw，以下整寬；一張的寬度＝欄寬 × 自己那一份
    const sz = k => `(min-width:1440px) ${Math.round(940 * ars[k] / sum)}px, (min-width:1024px) ${Math.round(66 * ars[k] / sum)}vw, calc(${Math.round(100 * ars[k] / sum)}vw - ${Math.round(48 * ars[k] / sum)}px)`;
    return `<div class="ig-row">${r.label ? `<p class="ig-row__k">${esc(r.label)}</p>` : ''}<div class="ig-row__pics">${r.shots.map((s, k) => `<figure style="--ar:${ars[k]}">${img(ctx, s, { alt: t.alts[s] || '', sizes: sz(k) })}</figure>`).join('')}</div></div>`;
  }).join('\n          ');
  const n = ctx.t.works.groups.reduce((s, g) => s + g.items.filter(i => i.y === y.year).length, 0);
  return `<section class="section section--flow ig-year" id="ig-${y.year}" aria-labelledby="ig-${y.year}-h">
    <div class="wrap"><div class="ig-year__grid">
      <header class="ig-year__side">
        <p class="ig-year__no" lang="en">${y.year}</p>
        <ul class="ig-res">
          ${y.awards.map(([en, zh]) => `<li${en === 'Grand Prize Winner' ? ' class="is-gp"' : ''}>${ico(ctx, en, 'ig-res__ico', 28)}<span class="ig-res__en" lang="en">${esc(en)}</span>${zh ? `<span class="ig-res__zh">${esc(zh)}</span>` : ''}</li>`).join('\n          ')}
        </ul>
        ${y.noms.length ? `<p class="ig-noms"><span>${esc(t.nomsLabel)}</span>${y.noms.map(x => `<span lang="en">${esc(x)}</span>`).join('')}</p>` : ''}
      </header>
      <div class="ig-year__body">
        <h2 id="ig-${y.year}-h">${esc(y.name)}</h2>
        <p class="ig-year__d">${esc(y.d)}</p>
        <div class="ig-photos">
          ${rows}
        </div>
        ${n ? `<p class="ig-year__more"><a class="link" href="${ctx.href('works')}?y=${y.year}">${esc(t.works(n))}${arrow}</a></p>` : ''}
      </div>
    </div></div>
  </section>`;
}

const SCRIPT = `<script>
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
  /* 「iGEM 是什麼」：段頂捲過視窗 60% 就轉黑底淺字，捲回 62% 以下的位置就轉回白底深字（中間留一點，避免在門檻上閃）。
     轉的時候：文字先藏起來 → 換底色（0.45 秒漸變）與字色 → 文字出現。沒有 JavaScript 或減少動態時一直是黑底淺字。 */
  var what = document.querySelector('.ig-what');
  if (!what || calm) return;
  var dark = null, ticking = false, t1, t2;
  function set(d, instant) {
    if (d === dark) return;
    dark = d; cancelAnimationFrame(t1); clearTimeout(t2);
    if (instant) { what.classList.add('no-tr'); what.classList.toggle('is-dark', d); what.classList.remove('is-hiding'); what.offsetHeight; what.classList.remove('no-tr'); return; }
    what.classList.add('is-hiding');
    t1 = requestAnimationFrame(function () { what.classList.toggle('is-dark', d); t2 = setTimeout(function () { what.classList.remove('is-hiding'); }, 460); });
  }
  function upd(instant) {
    ticking = false;
    var top = what.getBoundingClientRect().top, vh = innerHeight;
    if (top < vh * 0.6) set(true, instant); else if (top > vh * 0.62 || dark === null) set(false, instant);
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { upd(false); }); } }, { passive: true });
  addEventListener('resize', function () { upd(true); });
  upd(true);
})();
</script>`;

export function render(ctx) {
  const t = ctx.t.igem;
  const main = `<main id="top" class="page page--igem">
  ${hero(ctx)}

  ${what(ctx)}

  ${stage(ctx)}

  <h2 class="ig-sr">${esc(t.yearsH)}</h2>
  ${t.years.map(y => year(ctx, y)).join('\n\n  ')}
</main>
${SCRIPT}`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'] });
}
