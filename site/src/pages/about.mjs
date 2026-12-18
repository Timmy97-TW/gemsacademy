// About, as two separate pages (the owner, 2026-12-10: no tab bar between them; each has its own header and
// links to the other at its foot). Plan, sources for every sentence, and the photographs considered: ops/about/方案.md.
// /about/      hero · founder (second, as the owner asked) · motto · results · days (inquiry is written but not shown: waiting for the owner)
// /about/team/ header with one photograph · three groups of name and role · back to About
// grounds: white, then a plate, then white again (two plates never touch). The founder and the "days" album stand
//   on the warm paper plate (--g-paper), the inquiry ledger on the lab's cool mist.
// warmth is carried by: the photographs chosen (hands, objects, backs, nobody posing), the paper ground, the
//   album's white-bordered prints, captions that state one small visible thing, two cards of the students' own
//   words from their wiki, and a slow rise as each print comes into view (CSS only; still under reduced motion).
// To move the founder back down, move the founder(ctx) line in render(); nothing else depends on its place.
import { esc, ph, img, shape as ratio, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';
const ext = '<svg class="ab-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4"/></svg>';

// 探究與實作（一個題目做滿一年）：業主還沒決定要不要放，預設不顯示。
// 本機預覽：SHOW_INQUIRY=1 ~/.local/bin/node build.mjs，就會出現在 Passion·Vision·Mission 和「成績」之間。
// 四行文案與每一行的出處在 ops/about/探究與實作-來源.md。
const SHOW_INQUIRY = process.env.SHOW_INQUIRY === '1';
// 「有幾件事，我們不做」（ops/scout/升學機構的好做法.md 第三節第 3 項）：四句都是站上已有的話，
// 出處記在 ops/about/不做的事-出處.md。業主還沒看過，預設不顯示；本機預覽：SHOW_NOTDO=1 node build.mjs。
// 位置在創辦人那一段下面，不搶它的位置。
const SHOW_NOTDO = process.env.SHOW_NOTDO === '1';
// 「GEMS 的故事」（2026-12-11 業主：之後給文字）：創辦人段後面。content 的 story.paras 有內容、
// 而且建置時 SHOW_STORY=1 才出現；兩個條件少一個就不出現，頁面和現在一樣。
const SHOW_STORY = process.env.SHOW_STORY === '1';

// GEMS 的故事：白底、沒有線和框，一張照片（原比例，不裁切）配文字；沒有照片就只有文字。
// 照片在左五欄、文字在右六欄；639 以下照片在上、文字在下。sizes 跟 css/pages.css 的 .ab-story 一起改。
function story(ctx) {
  const t = ctx.t.about.story;
  if (!t || !t.paras?.length) return '';
  const s = t.photo && ctx.manifest[t.photo] ? t.photo : '';
  const head = `${t.kicker ? `<p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>` : ''}
          ${t.h2 ? `<h2 id="story-h">${ph(t.h2)}</h2>` : ''}`;
  const body = t.paras.map(p => `<p>${ph(p)}</p>`).join('');
  return `<section class="section section--flow ab-story${s ? '' : ' ab-story--text'}" id="story"${t.h2 ? ' aria-labelledby="story-h"' : ''}>
    <div class="wrap">
      <div class="grid ab-story__grid">
        ${s ? `<figure class="span-5 ab-story__shot"><div style="--ar:${ratio(ctx, s).ar}">${img(ctx, s, { alt: t.alt, sizes: '(min-width:1440px) 520px, (min-width:1024px) 37vw, (min-width:640px) 40vw, calc(100vw - 48px)' })}</div></figure>` : ''}
        <div class="${s ? 'span-6 start-7' : 'span-8 start-3'} ab-story__text">
          ${head}
          <div class="ab-story__body">${body}</div>
        </div>
      </div>
    </div>
  </section>`;
}

function notdo(ctx) {
  const t = ctx.t.about.notdo;
  return `<section class="section section--flow ab-notdo" id="notdo" aria-labelledby="notdo-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <div class="section-head"><h2 id="notdo-h">${ph(t.h2)}</h2></div>
        </div>
        <ul class="ab-nots span-7 start-6">
          ${t.rows.map(r => `<li><p class="ab-nots__k">${esc(r.k)}</p><p class="ab-nots__v">${esc(r.v)}</p></li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </section>`;
}

function hero(ctx) {
  const t = ctx.t.about.hero, s = 'cabinet-pipette-back';
  return `<section class="hero hero--split ab-hero" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="hero-h">${ph(t.h1)}</h1>
        <p class="hero__lead">${ph(t.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(ctx.t.talk || ctx.t.cta)}${arrow}</a></div>
      </div>
      <div class="hero__media span-6 start-7" style="--ar:${ratio(ctx, s).ar}">
        ${/* 直立平板（1024 以上、長比寬高）首屏改成單欄，照片比兩欄時寬，sizes 要跟著放大；
             寬度上限是 min(40svh, 480px) × 照片比例（1.78），所以螢幕高 1200 以上是 853px，以下才是 40svh 算出來的。
             條件和 css/pages.css 最後那一塊一樣，兩處要一起改。 */ ''}
        ${img(ctx, s, { alt: t.alt, sizes: '(min-width:1024px) and (max-aspect-ratio:1/1) and (min-height:1200px) 860px, (min-width:1024px) and (max-aspect-ratio:1/1) 740px, ' + HALF, eager: true })}
      </div>
    </div></div>
  </section>`;
}

// the founder, second on the page. Until his own words arrive this is the one paragraph of checkable fact,
// set as the body of a letter; t.letter (paragraphs) and t.sign (a photo slug of his signature) fill it later.
function founder(ctx) {
  const t = ctx.t.about.founder;
  const body = (t.letter?.length ? t.letter : [t.p]).map(p => `<p>${ph(p)}</p>`).join('');
  return `<section class="section section--flow plate plate--paper ab-founder" id="founder" aria-labelledby="founder-h">
    <div class="wrap">
      <div class="grid founder__grid">
        <figure class="span-4 start-2 founder__shot">
          <div class="founder__img" style="--ar:${ratio(ctx, 'jason-forum').ar}">${img(ctx, 'jason-forum', { alt: t.alt, sizes: '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 420px, calc(100vw - 48px)' })}</div>
        </figure>
        <div class="span-5 start-7 founder__text">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h2 id="founder-h" lang="en">${esc(t.h2)}</h2>
          <p class="founder__role">${esc(t.role)}</p>
          <div class="ab-letter">${body}</div>
          ${t.sign ? `<p class="ab-sign">${img(ctx, t.sign, { alt: t.signAlt, sizes: '220px', lqip: false })}</p>` : ''}
          <p><a class="link" href="${ctx.href('about/team')}">${esc(t.link)}${arrow}</a></p>
        </div>
      </div>
    </div>
  </section>`;
}

// inquiry and practice: one year of one question as a ledger. What the students went through and left behind;
// no equipment, no course plan, no method.
function inquiry(ctx) {
  const t = ctx.t.about.inquiry;
  // 照片：內容檔的 shot 有值、而且圖庫裡有這張，才會出現。原本那張 about-soil-scoop 的檔案
  // 不在這台機器的圖庫裡（manifest 有、src/img/ 沒有），候選清單在 ops/about/探究與實作-來源.md。
  const s = t.shot && ctx.manifest[t.shot] ? t.shot : '';
  return `<section class="section section--flow plate plate--mist ab-inq" id="inquiry" aria-labelledby="inquiry-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4 ab-inq__head">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <div class="section-head"><h2 id="inquiry-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          ${s ? `<figure class="ab-inq__shot">
            <div style="--ar:${ratio(ctx, s).ar}">${img(ctx, s, { alt: t.alt, sizes: '(min-width:1440px) 400px, (min-width:1024px) 30vw, 100vw' })}</div>
            ${t.caption ? `<figcaption class="t-small muted">${esc(t.caption)}</figcaption>` : ''}
          </figure>` : ''}
        </div>
        <div class="span-7 start-6">
          <ol class="ab-ledger">
            ${t.rows.map(r => `<li><p class="ab-ledger__n" aria-hidden="true"><b>${esc(r.n)}</b>${r.u ? `<span>${esc(r.u)}</span>` : ''}</p><div><h3>${esc(r.k)}</h3><p>${esc(r.v)}</p></div></li>`).join('\n            ')}
          </ol>
          <p class="ab-src t-small"><a href="${esc(t.srcUrl)}" target="_blank" rel="noopener">${esc(t.src)}${ext}</a></p>
          <div class="ab-years">
            <p>${esc(t.yearsLabel)}</p>
            <ul>${t.years.map(([y, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(y + ' ' + t.yearAria)}">${esc(y)}${ext}</a></li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

// Vision · Passion · Mission: one photograph for each word, at its own shape, sides alternating
function motto(ctx) {
  const t = ctx.t.about.motto;
  // a fact marked native keeps its photograph's own shape (nothing cut off); the columns are then weighted by shape so the three stay one height
  const ars = t.facts.map(f => f.native ? ratio(ctx, f.slug).ar : +(4 / 3).toFixed(4));
  const cols = ars.some((a, i) => t.facts[i].native) ? ` style="--cols:${ars.map(a => `minmax(0,${a}fr)`).join(' ')}"` : '';
  return `<section class="section section--flow ab-vpm" id="motto" aria-labelledby="motto-h">
    <div class="wrap">
      <div class="ab-vpm__head"><h2 id="motto-h" lang="en">${ph(t.h2)}</h2></div>
      <ol class="ab-vpm__list"${cols}>
        ${t.facts.map((f, i) => `<li class="ab-vpm__item">
          <figure class="ab-vpm__shot${f.native ? ' ab-vpm__shot--native' : ''}"${f.native ? ` style="--ar:${ars[i]}"` : ''}>${img(ctx, f.slug, { alt: f.alt, sizes: '(min-width:1440px) 420px, (min-width:640px) 31vw, calc(100vw - 48px)' })}</figure>
          <div class="ab-vpm__text"><span class="ab-vpm__n" aria-hidden="true">0${i + 1}</span><h3 lang="en">${esc(f.k)}</h3><p>${esc(f.v)}</p></div>
        </li>`).join('\n        ')}
      </ol>
    </div>
  </section>`;
}

// 2026-12-11：Attributions 連結列（about 的 Mission 下面、team 最後一組下面）業主嫌連結太多，拿掉了。
// 網址記在 content/pages/about.mjs 開頭的註解，要改回再加一個函式即可。

// results（2026-12-18 第六十八批重做）：標題一列，下面四個畫面左右錯開往下走（走出去問 → 來實驗室 → 寫下來 → 一起推進會場），
// 收在一張滿版心的照片上：2024 年站上舞台的全隊，成績與連結壓在下緣的暗處（手機放在照片下面的深色塊）。照片都照原比例，不裁切。
function results(ctx) {
  const t = ctx.t.about.results;
  const f = t.finale;
  const size = ['(min-width:1440px) 628px, (min-width:1024px) 44vw, calc(100vw - 48px)', '(min-width:1440px) 520px, (min-width:1024px) 36vw, calc(100vw - 48px)',
    '(min-width:1440px) 628px, (min-width:1024px) 44vw, calc(100vw - 48px)', '(min-width:1440px) 412px, (min-width:1024px) 29vw, (min-width:640px) 60vw, calc(100vw - 48px)'];
  return `<section class="section section--flow ab-results" id="results" aria-labelledby="results-h">
    <div class="wrap">
      <header class="ab-st__head">
        <div><p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p><h2 id="results-h">${ph(t.h2)}</h2></div>
        <p class="ab-st__lead">${ph(t.p)}</p>
      </header>
      <ol class="ab-st">
        ${t.scenes.map((s, i) => `<li class="ab-st__scene ab-st__scene--${i + 1}">
          <figure class="ab-st__shot" style="--ar:${ratio(ctx, s.slug).ar}">${img(ctx, s.slug, { alt: s.alt, sizes: size[i] })}</figure>
          <div class="ab-st__text">
            ${s.n ? `<p class="ab-st__n"><b>${esc(s.n)}</b> <span>${esc(s.unit)}</span></p>` : ''}
            <h3>${ph(s.k)}</h3>
            <p class="ab-st__v">${ph(s.v)}</p>
          </div>
        </li>`).join('\n        ')}
        <li class="ab-st__note"><p>${esc(t.note)}</p></li>
      </ol>
      <div class="ab-st__end">
        <figure class="ab-st__stage" style="--ar:${ratio(ctx, f.slug).ar}">${img(ctx, f.slug, { alt: f.alt, sizes: '(min-width:1440px) 1280px, (min-width:1024px) calc(100vw - 160px), calc(100vw - 48px)' })}</figure>
        <div class="ab-st__record">
          <p>${ph(t.record)}</p>
          <div>${t.links.map(l => `<a class="link" href="${ctx.href(l.href)}">${esc(l.label)}${arrow}</a>`).join('')}${f.credit ? `<small>${esc(f.credit)}</small>` : ''}</div>
        </div>
      </div>
    </div>
  </section>`;
}

// the album: three to five photographs thrown down like prints on a table, each a little turned, overlapping
function days(ctx) {
  const t = ctx.t.about.days;
  const SIZES = ['(min-width:640px) 48vw, calc(100vw - 48px)', '(min-width:640px) 20vw, 36vw', '(min-width:640px) 32vw, 58vw', '(min-width:640px) 32vw, 58vw', '(min-width:640px) 32vw, calc(100vw - 48px)', '(min-width:640px) 32vw, 48vw', '(min-width:640px) 32vw, 48vw'];
  const print = i => { const it = t.items[i]; return `<figure class="ab-print" style="--ar:${ratio(ctx, it.slug).ar}">${img(ctx, it.slug, { alt: it.alt, sizes: SIZES[i] })}</figure>`; };
  return `<section class="section section--flow plate plate--paper ab-days" id="days" aria-labelledby="days-h">
    <div class="wrap">
      <div class="ab-album__head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <div class="section-head"><h2 id="days-h">${ph(t.h2)}</h2>${t.p ? `<p>${ph(t.p)}</p>` : ''}</div>
      </div>
      ${/* 2026-12-18 第七十批：業主加兩張（玩遊戲、燒壞的電路板），五張改七張。上排：玩遊戲｜走廊直幅｜下棋疊電路板；下排三張 16:9。
           每格都是照片自己的比例，不裁切；寬度同時受視窗高限制，標題加拼貼一個畫面看得完。順序就是 content 的 days.items。 */ ''}
      <div class="ab-mosaic">
        <div class="ab-mosaic__row ab-mosaic__row--top">${print(0)}${print(1)}<div class="ab-mosaic__stack">${print(2)}${print(3)}</div></div>
        <div class="ab-mosaic__row ab-mosaic__row--low">${print(4)}${print(5)}${print(6)}</div>
      </div>
    </div>
  </section>`;
}

// 2026-12-11 業主：team 頁底部回到關於頁的出口（ab-across）拿掉，不要一直連回關於頁。

export function render(ctx) {
  const t = ctx.t.about;
  const main = `<main id="top" class="page--about">
  ${hero(ctx)}

  ${founder(ctx)}
${SHOW_STORY && ctx.t.about.story?.paras?.length ? `\n  ${story(ctx)}\n` : ''}${SHOW_NOTDO ? `\n  ${notdo(ctx)}\n` : ''}
  ${motto(ctx)}
${SHOW_INQUIRY ? `
  ${inquiry(ctx)}
` : ''}
  ${results(ctx)}

  ${days(ctx)}
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, enter: true, styles: ['pages.css'] });
}

// /about/team/: its own header with one photograph of the place (no portraits: none are cleared for publication),
// three groups of name and role, and the way back to About. A person's own line shows only when it has been given.
// team/ 方案 A（ops/about/團隊頁-需要的資料.md）：整體介紹、教職員合照、每個人的背景與一句話、
// 歷年協助的老師與單位，全部是「內容檔有值才出現」。業主給資料前欄位留空，畫面和現在完全一樣。
function person(p) {
  const rich = !!(p.bg || p.line);
  return `<li class="person${rich ? ' person--rich' : ''}">
    <span class="person__name" lang="en">${esc(p.name)}</span>
    <span class="person__role">${esc(p.role)}</span>
    ${p.bg ? `<span class="person__bg">${esc(p.bg)}</span>` : ''}
    ${p.line ? `<p class="person__line">${esc(p.line)}</p>` : ''}
  </li>`;
}

function helpers(t, href) {
  if (!t || !t.p) return '';
  return `<p class="team__helpers">${esc(t.p)}${t.link ? ` <a class="link" href="${href}">${esc(t.link)}${arrow}</a>` : ''}</p>`;
}

export function renderTeam(ctx) {
  const t = ctx.t.about.team;
  // 合照（方案 A 的第 1 點）有就用，沒有就維持牆上那排實驗衣
  const s = t.photo && ctx.manifest[t.photo] ? t.photo : 'labcoats-wall';
  const alt = s === t.photo ? (t.photoAlt || t.alt) : t.alt;
  const main = `<main id="top" class="page page--team">
  <section class="section section--flow team-hero" aria-labelledby="hero-h">
    <div class="wrap">
      <div class="grid ab-teamhead">
        <header class="page-head span-6">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="hero-h">${ph(t.h1)}</h1>
          ${t.lead ? `<p class="t-lead">${ph(t.lead)}</p>` : ''}
          ${t.intro ? `<p class="team__intro">${ph(t.intro)}</p>` : ''}
        </header>
        <figure class="span-4 start-9 ab-teamhead__shot">
          <div style="--ar:${ratio(ctx, s).ar}">${img(ctx, s, { alt, sizes: '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:768px) 420px, 100vw', eager: true })}</div>
        </figure>
      </div>
    </div>
  </section>

  ${t.groups.map((g, i) => `<section class="section section--flow team${i === 1 ? ' plate plate--mist' : ''}" aria-labelledby="team-${i}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4"><div class="section-head team__head"><h2 id="team-${i}-h">${ph(g.h2)}</h2><p>${ph(g.p)}</p></div></div>
        <ul class="team__list span-7 start-6">
          ${g.people.map(person).join('\n          ')}
        </ul>
      </div>
      ${i === t.groups.length - 1 ? helpers(t.helpers, ctx.href('collaborate')) : ''}
    </div>
  </section>`).join('\n\n  ')}
</main>`;
  // 第三十七批：表單還沒有網址時（和 enquire 同一個判斷，見 pages/enquire.mjs），結尾那句不提表單
  const formReady = Boolean(String(ctx.config.form.endpoint || '').trim()) || Boolean(ctx.config.form.preview);
  const close = formReady || !t.close.pNoForm ? t.close : { ...t.close, p: t.close.pNoForm };
  const foot = closing({ ...ctx, t: { ...ctx.t, close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
