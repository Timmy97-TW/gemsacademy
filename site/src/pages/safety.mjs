// 實驗安全與研究倫理（/safety/）：給家長看「孩子碰的是什麼、規矩是誰訂的」，給學者看這群高中生懂不懂規矩。
// 2026-12-11：原本大標第二行問「誰在旁邊看著」，但現在在內湖由誰監督沒有公開來源，頁面答不出來，所以改成答得出來的問題。
// 文案與每一句的規則在 src/content/pages/safety.mjs，出處在 ops/about/safety-來源.md。
// 版面：開頭（文字＋一張背影照）→ 競賽訂的規矩（四條）→ 隊伍自己留下的紀錄（逐年一行，連到當年 wiki）
//   → 走出實驗室問人的時候（三條，連到 outreach/；原本連 collaborate/ 的那一段已被改版拿掉）→ 安全也是學生做的研究（一句，連到 works/）。
// 白底、淺色、白底交替，沒有框線；照片照原比例。樣式以 sf- 開頭，寫在 pages.css。
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const ext = '<svg class="sf-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4"/></svg>';

function hero(ctx) {
  const t = ctx.t.safety, s = 'plate-tray-cabinet';  // 2026-12-11 換圖：原本那張看得到學生側臉
  return `<section class="section section--flow sf-hero" aria-labelledby="sf-h">
    <div class="wrap">
      <div class="grid grid--top sf-hero__grid">
        <header class="page-head span-5">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="sf-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
        </header>
        <figure class="span-6 start-7 sf-hero__shot">
          <div style="--ar:${ratio(ctx, s).ar}">${img(ctx, s, { alt: t.alt, sizes: '(min-width:1440px) 628px, (min-width:1024px) 45vw, calc(100vw - 48px)', eager: true })}</div>
        </figure>
      </div>
    </div>
  </section>`;
}

// the competition's own rules: four of them, each one line. The link goes to iGEM's safety policies.
function rules(ctx) {
  const t = ctx.t.safety.rules;
  return `<section class="section section--flow plate plate--mist sf-rules" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="${t.id}-h">${ph(t.h2)}</h2>
          <p>${esc(t.p)}</p>
          <p><a class="link" href="${esc(t.linkUrl)}" target="_blank" rel="noopener">${esc(t.link)}${ext}</a></p>
        </div>
        <dl class="facts span-6 start-7">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>`;
}

// what each year's team wrote in public: a year, a line, and the year's own wiki at the foot
function years(ctx) {
  const t = ctx.t.safety.years;
  return `<section class="section section--flow sf-years" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-4">
          <h2 id="${t.id}-h">${ph(t.h2)}</h2>
          <p>${esc(t.p)}</p>
        </div>
        <div class="span-7 start-6">
          <ol class="sf-rows">
            ${t.rows.map(r => `<li><p class="sf-rows__y" aria-hidden="true">${esc(r.y)}</p><p>${esc(r.v)}</p></li>`).join('\n            ')}
          </ol>
          ${t.notes.map(n => `<p class="sf-note">${esc(n)}</p>`).join('\n          ')}
          <div class="sf-years__links">
            <p>${esc(t.yearsLabel)}</p>
            <ul>${t.years.map(([y, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(y + ' ' + t.yearAria)}">${esc(y)}${ext}</a></li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

// how the people students interview are treated; the three lines stand on their own, the link goes to outreach/
function ethics(ctx) {
  const t = ctx.t.safety.ethics;
  return `<section class="section section--flow plate plate--paper sf-ethics" id="${t.id}" aria-labelledby="${t.id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="${t.id}-h">${ph(t.h2)}</h2>
          <p>${esc(t.p)}</p>
          <p><a class="link" href="${ctx.href(t.href)}">${esc(t.link)}${arrow}</a></p>
        </div>
        <dl class="facts span-6 start-7">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </div>
  </section>`;
}

// one line: the students modelled biosafety themselves
function models(ctx) {
  const t = ctx.t.safety.models;
  return `<section class="section section--flow sf-models" aria-labelledby="models-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-8">
          <div class="section-head"><h2 id="models-h">${ph(t.h2)}</h2><p>${esc(t.p)}</p></div>
          <p class="sf-models__go"><a class="link" href="${ctx.href(t.href)}">${esc(t.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.safety;
  const main = `<main id="top" class="page page--safety">
  ${hero(ctx)}

  ${rules(ctx)}

  ${years(ctx)}

  ${ethics(ctx)}

  ${models(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
