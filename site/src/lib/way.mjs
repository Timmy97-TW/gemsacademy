import { esc, ph, arrow } from './h.mjs';
import { icon } from './course-icons.mjs';
import { wayMap } from './way-map.mjs';

// 怎麼到 GEMS：左欄一張小表（開車、捷運、公車、進門），右欄細線地圖；整段在一個畫面內（第九十二批）。圖在 lib/way-map.mjs
// 常見問題頁與關於頁共用這一份；文字在 content/pages/questions.mjs 的 way，樣式在 css/pages.css 的 .way
export function way(ctx) {
  const t = ctx.t.questions.way, c = ctx.config.contact;
  return `<section class="section section--flow way" id="way" aria-labelledby="way-h">
    <div class="wrap"><div class="way__grid">
      <div class="way__head"><h2 id="way-h">${ph(t.h2)}</h2><p class="way__walk" aria-hidden="true">${esc(t.walk)}</p></div>
      <div class="way__map">${wayMap(t)}<p class="way__note">${esc(t.note)}</p></div>
      <dl class="way__list">
        ${t.ways.map(w => `<div><dt>${icon(w.icon)}${esc(w.h)}</dt><dd>${w.rows.map(([k, v]) => `<p><span>${esc(k)}</span>${v ? `<b><span class="sr-only">${esc(t.walk)} </span>${esc(v)}</b>` : ''}</p>`).join('')}</dd></div>`).join('\n        ')}
      </dl>
      <p class="way__foot"><a class="link" href="${esc(c.mapUrl)}" target="_blank" rel="noopener">${esc(t.mapLink)}${arrow}</a><a class="way__tel" href="tel:${esc(String(c.phone).replace(/[^0-9+]/g, ''))}">${esc(c.phone)}</a></p>
    </div></div>
  </section>`;
}
