// 論文段（#publication）：iGEM 頁與首頁共用同一段。文案只有一份，在 content/pages/igem.mjs 的 pub；樣式在 css/site.css 的 .ig-pub。
// 首頁這一段是 2026-12-23 業主要求（「首頁把論文這邊擴充成igem裡面的那段」），取代「學生的研究」下面那一列。
import { esc, ph, img, shape, arrow } from './h.mjs';

// 第八十二批（業主）：論文。上面標題、說明與三個數字，下面一列兩張同高：論文首頁（作者姓名已模糊、GEMS 標黃）與讀者地圖（2026-12-20 縮短，原本地圖自成一段）（投稿時程業主 12-18「這個不用 show 出來」，拿掉）
// plain：首頁用，不出現期刊名稱（文字換 pub.plain，論文圖裁掉頁首）
export function publication(ctx, { plain = false } = {}) {
  const pub = ctx.t.igem.pub, t = plain ? { ...pub, ...pub.plain } : pub, ar = k => plain && k === pub.cover ? 1600 / 777 : shape(ctx, k).ar, both = ar(t.cover) + ar(t.map);
  const figSz = k => `(min-width:1440px) ${Math.round(1260 * ar(k) / both)}px, (min-width:768px) ${Math.round(90 * ar(k) / both)}vw, calc(100vw - 48px)`;
  return `<section class="section section--flow ig-pub${plain ? ' ig-pub--plain' : ''}" id="publication" aria-labelledby="pub-h">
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
