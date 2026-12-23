// The home page. Section order, parts and moments follow the dealt plan (kind: service):
// deal: hero split, nav split, close type, footer dark, rhythm space, buttons tonal, mark the client's logo
// moments: word-highlight (the statement in #field); #portfolio moves on its own script (js/growth.js)
// photographs: every frame is cut to its own photograph's shape (shape() from the manifest), so no
// photograph on this page is cropped; where a frame has to fill what a screen leaves, the photograph
// keeps its shape and gives up width instead
// order (2026-12-10): the six years of results stand straight under the first screen, then the lab, the field and the
// portfolio; the list of courses comes after them, before the questions
// grounds: the page is white; #programmes (what is offered) and #field (people) are plates laid on it, never beside another ground; #proof and the closing stand on the deep ground
import { esc, ph, plain, img, shape, arrow, credit } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { crest } from './admissions.mjs';
import { WALL } from '../content/pages/admissions.mjs';

const HALF = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';
// Neither row stays three-up all the way down: under 640 the lab row's first photograph takes the
// whole width, and between 640 and 1023 the proof row's last one does. A sizes that still said 33vw
// there had the browser fetch a source a third of the width it was shown at, and the photograph
// arrived soft. Each row now declares what it actually measures (checked at 1920 down to 360).
// a justified row (.jrow): each photograph's share of the line is its ratio over the row's sum
// `upright` is the photograph's width where an upright tablet wraps the row (see #lab and #proof in site.css)
const jsizes = (ar, sum, phone, upright) => `(min-width:1440px) ${Math.ceil(1232 * ar / sum)}px, (min-width:1024px) calc((100vw - 208px) * ${(ar / sum).toFixed(3)}), ${upright ? `(min-width:640px) and (orientation:portrait) ${upright}, ` : ''}(min-width:640px) calc((100vw - 144px) * ${(ar / sum).toFixed(3)}), ${phone}`;
const THIRD = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 33vw, 44vw';
const THIRD_LEAD = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 33vw, 92vw';
const PAIR = '(min-width:1440px) 420px, (min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw';
const PAIR_WIDE = '(min-width:1440px) 420px, (min-width:1024px) 30vw, 92vw';
// every frame on this page is cut to its photograph's own shape (shape() from the manifest), so no
// photograph is cropped; a frame never asks for a file wider than the frame itself
const HALF_TALL = '(min-width:1440px) 628px, (min-width:1024px) 45vw, 100vw';

// 首屏的照片輪播（2026-12-11 從 lib/layout.mjs 的 strip() 搬一份到這裡，只有首頁在用）：標記和原本一樣，只有 sizes 不同。
// 這一列是照高度排的，每張的寬度是「列高 × 自己的比例」。列高在 site.css（.hero--intro .strip）：1024 以上是 46svh，
// 640–1023 是 34svh，手機是 clamp(200px, 100svh − 380px, 440px)。
// 第二十六批（2026-12-14，巡檢載入 #2）：手機那一段的寬度乘 2/3，等於以 DPR 2 為上限挑檔（DPR 3 的手機不再抓 2000w）；
// 照片顯示的大小不變。第一張 eager＋fetchpriority=high，其餘由 site.js 依位置放（2026-12-20；手機第一屏只看得到第一張和最後一張的邊）。原本宣告 40vh／26vh，比實際小，手機上小了一半，
// 瀏覽器抓到小一號的檔再放大，照片發糊。改這一列的高度時，這裡的三個數字要一起改。
// 第三十九批（w2，Lika WEB-005 第 3 點）：上一張／下一張按鈕的名稱從 a11y.prev／a11y.next 帶進 data-prev／data-next，
// 按鈕本身、拖曳、方向鍵、觸控板橫捲都由 site.js 加上；沒有 JS 時這一列是原生橫向捲動。
function strip(ctx, photos, { eager = 0, label = '', speed = 0 } = {}) {
  const sizes = ar => `(min-width:1024px) ${(46 * ar).toFixed(1)}vh, (min-width:640px) ${(34 * ar).toFixed(1)}vh, calc((100vh - 380px) * ${(ar * 2 / 3).toFixed(3)})`;
  return `<div class="strip hero__fill" data-strip${speed ? ` data-strip-speed="${speed}"` : ''} data-enter-media role="group"${label ? ` aria-label="${esc(label)}"` : ''} data-pause="${esc(ctx.t.a11y?.pause || 'Pause')}" data-play="${esc(ctx.t.a11y?.play || 'Play')}" data-prev="${esc(ctx.t.a11y?.prev || 'Previous')}" data-next="${esc(ctx.t.a11y?.next || 'Next')}">
        <ul class="strip__track">
          ${photos.map((p, i) => { const m = ctx.manifest[p.slug], ar = m.w / m.h; return `<li style="--ar:${ar.toFixed(4)}">${img(ctx, p.slug, { alt: p.alt, sizes: sizes(ar), eager: i < eager })}</li>`; }).join('\n          ')}
        </ul>
      </div>`;
}

function hero(ctx) {
  const t = ctx.t.hero;
  // The first screen is an intro pair over a strip of photographs (2026-12-08, after thenewgen.com): the
  // headline large on the left seven columns, the lead and the one button on the right four, and
  // under them a row of photographs at one height, each at its own width, so none of them is cropped.
  // 2026-12-10：使用者要求拿掉首屏的 iGEM 徽章卡；之後又要求把右邊的說明與按鈕換成一個大的 GEMS Academy logo
  // （brand/logo-1094.png 是原 547px logo 放大後收緊邊緣的版本）。同日再改：logo 縮小，寶石那一筆改用 SVG 照原圖描線，
  // 進場時一筆畫出來，之後每隔幾秒有一道亮光沿線走一圈；字標仍是原圖（用 clip-path 蓋掉原圖裡的寶石）。
  return `<section class="hero hero--intro" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head intro">
        <div class="intro__title hero__text">
          <h1 id="hero-h">${ph(t.h1)}${t.h1sub ? `<span class="hero__h1-sub" lang="en">${esc(t.h1sub)}</span>` : ''}</h1>
        </div>
        <div class="intro__side intro__side--logo">
          ${logoMark(ctx)}
          <p class="hero__kicker hero__kicker--logo"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        </div>
      </div>
      ${strip(ctx, t.strip, { eager: 1, label: t.stripLabel, speed: 64 })}
    </div></div>
  </section>`;
}

// The four groups of programs (2026-12-10): research leads, as a wide photograph with its name in the display
// face; the other three stand beside it as a short list, each with a small photograph. Every entry is a link
// to its own page. The three small frames are one shape (4:3) so the list reads as a list; their photographs
// are cut to it.
function programmes(ctx) {
  const t = ctx.t.programmes;
  // 2026-12-10 架構重整後：clubs/ 與 courses/ 已併進課程頁，三類直接連到課程頁上各自的錨點；研究與專題有自己的頁面。
  const to = { research: ctx.href('research'), lab: ctx.href('programs') + '#lab', clubs: ctx.href('programs') + '#clubs', tests: ctx.href('programs') + '#tests' };
  const [lead, ...rest] = t.rows;
  // 2026-12-11（polish 巡檢第 8 條）：右欄三張小圖照照片自己的比例（--ar），不裁切；欄寬 1024 以上 168px、640–1023 112px、
  // 手機 96px。英文在 1024–1180px 標題排不進一行，小圖改用 112px（site.css #programmes 那一段），sizes 跟著寫。
  const thumbSizes = ctx.lang.code === 'en' ? '(min-width:1181px) 168px, (min-width:640px) 112px, 96px' : '(min-width:1024px) 168px, (min-width:640px) 112px, 96px';
  return `<section class="section plate plate--mist" id="programmes" aria-labelledby="programmes-h">
    <div class="wrap">
      <div class="section-head"><h2 id="programmes-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
      <div class="prog" style="--lead-ar:${shape(ctx, lead.photo).ar}">
        <a class="prog__lead m-nolift" href="${to[lead.key]}">
          <figure class="prog__shot" style="aspect-ratio:${shape(ctx, lead.photo).ar}">${img(ctx, lead.photo, { alt: lead.alt, sizes: '(min-width:1440px) 737px, (min-width:1024px) calc((100vw - 160px) * 0.576), (min-width:640px) calc(100vw - 96px), calc(100vw - 48px)' })}</figure>
          <span class="prog__name">${esc(lead.name)}${arrow}</span>
          <span class="prog__line">${ph(lead.line)}</span>
        </a>
        <ul class="prog__list">
          ${rest.map((r, i) => `<li><a class="prog__item m-nolift" href="${to[r.key]}">
            <figure class="prog__thumb" style="--ar:${shape(ctx, r.photo).ar}">${img(ctx, r.photo, { alt: r.alt, sizes: thumbSizes })}</figure>
            <span class="prog__name">${esc(r.name)}${arrow}</span>
            <span class="prog__line">${ph(r.line)}</span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
      <p class="programmes__go"><a class="link" href="${ctx.href('programs')}">${esc(t.link)}${arrow}</a></p>
    </div>
  </section>`;
}

// #lab（2026-12-10 改排；2026-12-11 晚加左邊一張大的 lead）：lead 在最左，再來兩張疊一欄，直幅那張站在最右，三欄等高；每張都是自己的比例，不裁切。
// 右欄的寬度由三張的比例算出來（--S 是左邊兩張的 1/比例 相加，--D 再加上右邊那張的），所以換照片不用改 CSS。
// 手機上也是左右拼法（2026-12-11 晚）。640 以上整段壓在一個視窗高度裡，拼圖寬度由剩下的高度反推。規則在 site.css 的 #lab。
export function lab(ctx) {
  const t = ctx.t.lab;
  const all = t.photos.map(p => ({ ...p, ar: shape(ctx, p.slug).ar }));
  const lead = all.find(p => p.lead), ph3 = all.filter(p => !p.lead);
  const tall = ph3.reduce((a, b) => (b.ar < a.ar ? b : a)), stack = ph3.filter(p => p !== tall);
  const S = stack.reduce((n, p) => n + 1 / p.ar, 0), D = S + 1 / tall.ar;
  // 2026-12-11 晚：左邊加一張大的（lead）。一欄的寬 = 高 × 係數（＋間距項）：lead 是 L，右邊兩欄合起來是 1/S + 1/(D − S)。
  // K 是三欄係數相加；site.css 用 K、L、S 由高度反推整塊的寬，或由寬度反推 lead 的寬。
  const L = lead ? lead.ar : 0, K = L + 1 / S + 1 / (D - S);
  const rest = (1 / S + 1 / (D - S)) / K; // 右邊兩欄佔整塊的比例（間距不計）
  const fr = S / D; // the tall photo's share of the right-hand block
  // k：桌機上佔整塊寬的比例；km：手機上（lead 一列、右邊那塊一列，各佔滿寬）佔的比例
  const sizes = (k, km) => `(min-width:1440px) ${Math.ceil(1280 * k)}px, (min-width:1024px) calc((100vw - 160px) * ${k.toFixed(3)}), (min-width:640px) calc((100vw - 96px) * ${k.toFixed(3)}), calc((100vw - 48px) * ${km.toFixed(3)})`;
  const fig = (p, k, cls = '', km = k) => `<figure${cls ? ` class="${cls}"` : ''} style="--ar:${p.ar}">${img(ctx, p.slug, { alt: p.alt, sizes: sizes(k, km) })}</figure>`;
  return `<section class="section" id="lab" aria-labelledby="lab-h">
    <div class="wrap">
      <div class="section-head"><h2 id="lab-h">${ph(t.h2)}</h2>${t.p ? `<p>${ph(t.p)}</p>` : ''}</div>
      <div class="lab__fit${lead ? ' lab__fit--lead' : ''}" style="--S:${S.toFixed(4)};--D:${D.toFixed(4)};--L:${L.toFixed(4)};--K:${K.toFixed(4)}"><div class="lab__mosaic${lead ? ' lab__mosaic--lead' : ''}">
        ${lead ? fig(lead, 1 - rest, 'lab__lead', 1) : ''}
        <div class="lab__rest">
          <div class="lab__stack">
            ${stack.map(p => fig(p, rest * (1 - fr), '', 1 - fr)).join('\n            ')}
          </div>
          ${fig(tall, rest * fr, 'lab__tall', fr)}
        </div>
      </div></div>
    </div>
  </section>`;
}

// 走出實驗室 (2026-12-10 重排，使用者意見：不寫具體地點、原本左右兩欄的排法很怪)：標題與說明並排在上，
// 下面兩列照片等高、各照自己的比例（不裁切）：第一列三張，第二列是那句話加兩張。圖說只留類別。
// 2026-12-11（業主）：圖說的詞不再連到 wiki，只留文字；標題旁的說明（field.p）刪掉。
export function field(ctx) {
  const t = ctx.t.field;
  // 2026-12-14（front，巡檢-1214 第 14 條）：1023 以下照片照比例換行（flex-wrap），每張的寬依螢幕寬跳動，原本一律寫 45vw／90vw，
  // 手機上多半是實際寬的兩倍。量過現在這五張的換行點（中英相同）：348 以上第二列兩張並排；352–383 第一張自己一列、後兩張並排；
  // 384–525 前兩張並排、第三張自己一列；526 以上第一列三張並排。sizes 照這些換行點逐張寫（各取該區間最寬的比例再留一點）。
  // 換照片或改 .out2__row 的 flex 規則時，要重量換行點再改這裡。
  const PHONE = [
    '(min-width:526px) 32vw, (min-width:384px) 45vw, calc(100vw - 48px)',
    '(min-width:526px) 32vw, (min-width:384px) 45vw, (min-width:352px) 48vw, calc(100vw - 48px)',
    '(min-width:526px) 25vw, (min-width:384px) calc(100vw - 48px), (min-width:352px) 38vw, calc(100vw - 48px)',
    '(min-width:348px) 46vw, calc(100vw - 48px)',
  ];
  const fig = (f, i) => `<figure class="out__item" style="--ar:${shape(ctx, f.photo).ar}"><div class="out__shot">${img(ctx, f.photo, { alt: f.alt, sizes: '(min-width:1440px) 440px, (min-width:1024px) 32vw, ' + PHONE[Math.min(i, 3)] })}</div><figcaption><b>${esc(f.where)}</b></figcaption></figure>`;
  const [a, b] = t.rows;
  const sum = a.reduce((n, f) => n + shape(ctx, f.photo).ar, 0).toFixed(4);
  return `<section class="section section--flow plate plate--sage" id="field" aria-labelledby="field-h">
    <div class="wrap">
      <div class="grid grid--top out2__head">
        <div class="section-head span-5"><h2 id="field-h">${ph(t.h2)}</h2></div>${t.p ? `
        <p class="out2__lead span-6 start-7">${ph(t.p)}</p>` : ''}
      </div>
      <div class="out2" style="--sum:${sum}">
        <div class="out2__row">
          ${a.map((f, i) => fig(f, i)).join('\n          ')}
        </div>
        <div class="out2__row">
          <p class="field__more out2__more" data-moment="word-highlight" data-moment-opts='{"from":1,"to":0.95}'>${ph(t.p2)}</p>
          ${b.map((f, i) => fig(f, 3 + i)).join('\n          ')}
        </div>
      </div>
    </div>
  </section>`;
}

// 2026-12-10：使用者決定首頁不放 iGEM 六年成績這一屏；函式留著，render() 不再呼叫。
function proof(ctx) {
  const t = ctx.t.proof; const url = ctx.config.proof?.resultsUrl;
  return `<section class="section ground-inverse" id="proof" aria-labelledby="proof-h">
    <div class="wrap">
      <div class="grid grid--top proof__head">
        <div class="section-head span-5"><h2 id="proof-h">${ph(t.h2)}</h2></div>
        <p class="proof__lead span-6 start-7">${ph(t.p)}</p>
      </div>
      <div class="proof2">
        <figure class="proof2__shot">
          ${img(ctx, t.shot.slug, { alt: t.shot.alt, sizes: '(min-width:1440px) 740px, (min-width:1024px) 56vw, 92vw' })}
          <figcaption><span>${esc(t.shot.cap)}</span><b lang="en">${esc(t.shot.title)}</b></figcaption>
        </figure>
        <ol class="proof2__list">
          ${[...t.years].reverse().map(r => `<li${r.lead ? ' class="is-lead"' : ''}>
            <time datetime="${r.y}">${r.y}</time>
            <div><p class="proof2__m">${r.lead ? `<span lang="en">${esc(r.lead)}</span>・` : ''}${esc(t.medal)}${r.top ? '・<span lang="en">Top 10</span>' : ''}</p>
            ${r.more ? `<p class="proof2__x" lang="en">${r.more.map(([a]) => esc(a)).join(ctx.lang === 'zh' ? '、' : ', ')}</p>` : ''}</div>
          </li>`).join('\n          ')}
        </ol>
      </div>
      ${url ? `<p class="proof__verify"><a class="link" href="${esc(url)}" rel="noopener">${esc(t.verify)}</a></p>` : ''}
    </div>
  </section>`;
}

// 「面」的拼法（2026-12-11）：一棵 H／V 樹，每張照片照自己的比例，不裁切。js/growth.js 裡有同一段算法（動態版），
// 這裡算的是沒有動畫時的靜態版（.gr__still--plane）。一個節點的寬 = a × 高 + b（b 是裡面的間距），
// 一列（H）把子節點的 a、b 相加；一欄（V）是 1 / Σ(1/a)。整面牆放進 boxW × boxH 的框：太高就等比縮小；
// 桌機靠右（右緣對齊版心，和原本的格子牆一樣），手機置中（align = 'center'）。
const wallMeasure = (n, ar, g) => {
  if (!Array.isArray(n)) return { a: ar[n], b: 0 };
  const k = n.slice(1).map(c => wallMeasure(c, ar, g));
  if (n[0] === 'H') return { a: k.reduce((s, c) => s + c.a, 0), b: k.reduce((s, c) => s + c.b, 0) + (k.length - 1) * g };
  const a = 1 / k.reduce((s, c) => s + 1 / c.a, 0);
  return { a, b: a * (k.reduce((s, c) => s + c.b / c.a, 0) - (k.length - 1) * g) };
};
const wallPlace = (n, ar, g, x, y, w, h, out) => {
  if (!Array.isArray(n)) { out.set(n, { x, y, w, h }); return out; }
  for (const c of n.slice(1)) {
    const m = wallMeasure(c, ar, g);
    if (n[0] === 'H') { const cw = m.a * h + m.b; wallPlace(c, ar, g, x, y, cw, h, out); x += cw + g; }
    else { const ch = (w - m.b) / m.a; wallPlace(c, ar, g, x, y, w, ch, out); y += ch + g; }
  }
  return out;
};
export function wallLayout(tree, ar, boxW, boxH, g, align = 'end') {
  const m = wallMeasure(tree, ar, g);
  let w = boxW, h = (w - m.b) / m.a;
  if (h > boxH) { h = boxH; w = m.a * h + m.b; }
  return wallPlace(tree, ar, g, align === 'center' ? (boxW - w) / 2 : boxW - w, 0, w, h, new Map());
}

// 點・線・面 (#portfolio, on the home page and on /research/): one dated photograph is a dot; the four dates of
// the same study it belongs to draw a line from it; the line's photographs then settle among the year's others,
// in date order, into a plane: a regular grid with two lead photographs, the study's five each keeping its point. js/growth.js moves one stage of the
// photographs through the three as the page scrolls (the section is pinned for its length). Without script, or
// with reduced motion, each step stands as a still of its own beside its words: one photograph, a row of five,
// a wall of the year. The dates are the photographs' own (src/content/pages/growth.mjs).
// photographs: the dot and the line show each photograph's own shape (shape() from the manifest); the wall cuts them to its cells
export function portfolio(ctx) {
  const t = ctx.t.portfolio, g = ctx.t.growth;
  const tiles = g.tiles.map(x => ({ ...x, ar: shape(ctx, x.slug).ar }));
  const stops = tiles.filter(x => x.stop);
  const dot = stops[0];
  const md = d => d.slice(5).replace('-', '.');
  const ymd = d => d.replace(/-/g, '.');
  const ym = d => d.slice(0, 7).replace('-', '.');
  const time = (d, s = md(d)) => `<time datetime="${d}">${s}</time>`;
  // the year is told in months: the wall carries no day
  const ranges = [ymd(dot.date), `${ymd(stops[0].date)} – ${md(stops[stops.length - 1].date)}`, `${ym(tiles[0].date)} – ${tiles[tiles.length - 1].date.slice(5, 7)}`];
  const legend = [[dot], stops, tiles].map((list, i) => `<p class="gr__legend-row" data-for="${i}"><span>${ranges[i]}</span><span>${esc(g.legend[i].replace('{n}', list.length))}</span>${i === 2 ? `<span class="gr__key">${esc(g.key)}</span>` : ''}</p>`).join('');
  // 2026-12-10：使用者要求拿掉日期、月份標籤與照片角落的圓點，線上只留一個詞
  const label = x => x.stop ? `<span class="gr__stop">${esc(x.stop)}</span>` : '';
  // a lead photograph's one line on the wall: its month and what it is
  const cap = x => `<span class="gr__date"><time datetime="${x.date.slice(0, 7)}">${esc(g.month(+x.date.slice(5, 7)))}</time></span><span>${esc(x.cap)}</span>`;
  // the stills (no script, reduced motion): a photograph, a row of five, the wall of the year
  const fig = (x, sizes) => `<figure class="gr__f" style="--ar:${x.ar}">${img(ctx, x.slug, { alt: x.alt, sizes })}<figcaption>${label(x)}</figcaption></figure>`;
  // the wall (面): each photograph at its own shape, placed by g.wall (desktop, tablet) and g.wallm (phone); see wallLayout()
  const idx = slug => tiles.findIndex(x => x.slug === slug);
  const tree = t => Array.isArray(t) ? [t[0], ...t.slice(1).map(tree)] : idx(t);
  const wallT = tree(g.wall), wallM = tree(g.wallm), ars = tiles.map(x => x.ar);
  // the still plane keeps its box (4:3, a phone 4:5) and its gap (8px of about 737, 5px of about 327)
  const PD = wallLayout(wallT, ars, 1, 3 / 4, 0.011), PM = wallLayout(wallM, ars, 1, 5 / 4, 0.0153, 'center');
  const pct = (r, bh, k) => r ? `--x${k}:${(r.x * 100).toFixed(3)}%;--y${k}:${(r.y / bh * 100).toFixed(3)}%;--w${k}:${(r.w * 100).toFixed(3)}%;--h${k}:${(r.h / bh * 100).toFixed(3)}%` : '';
  const cell = (x, i) => `<figure class="gr__f${x.stop ? ' is-stop' : ''}${PM.has(i) ? '' : ' is-wide'}${PD.has(i) ? '' : ' is-narrow'}" style="${[pct(PD.get(i), 3 / 4, ''), pct(PM.get(i), 5 / 4, 'm')].filter(Boolean).join(';')}">${img(ctx, x.slug, { alt: x.alt, sizes: x.cap ? '(min-width:1024px) 300px, 40vw' : '(min-width:1024px) 240px, 33vw' })}</figure>`;
  const stills = [
    `<div class="gr__still gr__still--dot">${fig(dot, '(min-width:1024px) 360px, 80vw')}</div>`,
    `<div class="gr__still gr__still--line">${stops.map(x => fig(x, '(min-width:1024px) 220px, 40vw')).join('')}</div>`,
    `<div class="gr__still gr__still--plane">${tiles.map(cell).join('')}</div>`,
  ];
  // the stage: every photograph once; the dot is the largest it is ever shown, the leads and the line's next, the rest a cell of the wall
  const tileSizes = x => x === dot ? '(min-width:1024px) 520px, 85vw' : x.cap ? '(min-width:1024px) 420px, 66vw' : x.stop ? '(min-width:1024px) 280px, 45vw' : x.at && x.at[3] > 1 ? '(min-width:1024px) 240px, 33vw' : '(min-width:1024px) 210px, 33vw';
  const stage = `<div class="gr__stage" role="group" aria-label="${esc(g.stage)}" data-wall="${esc(JSON.stringify(wallT))}" data-wallm="${esc(JSON.stringify(wallM))}">
          <div class="gr__legend" aria-hidden="true"></div>
          ${tiles.map(x => `<figure class="gr__tile${x.stop ? ' is-stop' : ''}" data-ar="${x.ar}"${x.at ? ` data-at="${x.at}"` : ''}${x.atm ? ` data-atm="${x.atm}"` : ''}${x.stop ? ` data-stop="${stops.indexOf(x)}"` : ''}>${img(ctx, x.slug, { alt: x.alt, pos: x.pos, sizes: tileSizes(x) })}</figure>`).join('\n          ')}
          <svg class="gr__thread" aria-hidden="true" focusable="false"><polyline class="gr__line"/>${stops.map(() => '<circle r="5"/>').join('')}</svg>
          ${stops.map(x => `<p class="gr__label" aria-hidden="true">${label(x)}</p>`).join('\n          ')}
        </div>`;
  return `<section class="section growth" id="portfolio" data-growth aria-labelledby="portfolio-h">
    <div class="gr__pin"><div class="wrap gr">
      <div class="gr__text">
        <div class="section-head gr__head"><h2 id="portfolio-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
        <ol class="gr__steps">
          ${t.steps.map((s, i) => `<li class="gr__step${i ? '' : ' is-on'}" data-step="${i}">
            <h3><span class="gr__mark">${esc(s.mark)}</span><span class="gr__name">${esc(s.h3)}</span></h3>
            <div class="gr__more"><div><p class="gr__name2">${esc(s.h3)}</p><p>${esc(s.p)}</p>${s.note ? `<p class="gr__note">${esc(s.note)}</p>` : ''}</div></div>
            ${stills[i]}
          </li>`).join('\n          ')}
        </ol>
      </div>
      ${stage}
    </div></div>
  </section>
  <script>(function(s){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)s.classList.add('is-live')})(document.currentScript.previousElementSibling)</script>
  ${applicationForm(ctx)}`;
}

// 成長檔案之後：一份填好的申請表（2026-12-23）。頁面上不寫申請系統的名稱，靠欄位的原文、字數上限與年級勾選框讓人認出來。
// 第一項攤開，後兩項收合；勾選的年級由 9 年級的實驗課、四年的學科競賽，到 10、11 年級的研究。純展示，不是可以填的表單。
const FORM = {
  type: 'Academic', role: 'Project Lead, Plant Lead', org: 'GEMS Academy, iGEM team', grades: [10, 11],
  // 數字出自 2026 wiki 的 Plant 頁（set 6：0、75、100、150 mM 各 9 株；100 mM 平均根長由 74.95 降到 11.00 mm，少 85%）與 Drylab notebook 頁（Hill 擬合半效濃度 73.1 mM），獎項同 /igem/ 的 2026
  text: 'Designed a 4-level NaCl assay, traced 36 Arabidopsis roots: length halved at 73 mM and fell 85% at 100 mM. iGEM Gold, Top 10, Best Measurement.',
  more: [['Biology, GEMS Clubs', [9, 10, 11, 12]], ['Academic Publication, GEMS Academy', [11, 12]]],
};
function applicationForm(ctx) {
  const c = ctx.t.portfolio.form, f = FORM;
  const field = (k, v, o = {}) => `<div class="appf__field${o.cls ? ' ' + o.cls : ''}"><p class="appf__q">${k}${o.req ? '<i aria-hidden="true">*</i>' : ''}</p>${o.max ? `<p class="appf__max"><span>Max characters: ${o.max}</span><span aria-hidden="true">${v.length}/${o.max}</span></p>` : ''}<p class="appf__in">${esc(v)}</p></div>`;
  const opt = (name, on, kind, n = 0) => `<li class="appf__opt appf__opt--${kind}${on ? ' is-on' : ''}" style="--n:${n}">${name}${on ? '<span class="sr-only"> (selected)</span>' : ''}</li>`;
  return `<section class="section appf" id="application" aria-labelledby="appf-h">
    <div class="wrap appf__grid">
      <div class="appf__side">
        <div class="section-head"><h2 id="appf-h">${ph(c.h2)}</h2><p>${ph(c.p)}</p></div>
        <div class="appf__photos">${c.photos.map(x => `<figure class="appf__photo">${img(ctx, x.slug, { alt: x.alt, sizes: '(min-width:1024px) 240px, (min-width:640px) 200px, 50vw' })}<figcaption>${esc(x.cap)}</figcaption></figure>`).join('')}</div>
      </div>
      <figure class="appf__fig" aria-label="${esc(c.label)}">
        <div class="appf__sheet" lang="en" data-appf>
          <div class="appf__open">
            <p class="appf__no">Activity 1</p>
            <div class="appf__cols">
              <div class="appf__col">
                ${field('Activity or experience type', f.type, { req: true, cls: 'appf__field--select' })}
                ${field('Describe this activity or experience, including what you accomplished and any recognition you received.', f.text, { req: true, max: 150 })}
                ${field('Organization or group (if applicable)', f.org, { max: 100, cls: 'appf__field--org' })}
              </div>
              <div class="appf__col">
                ${field('What was your role?', f.role, { req: true, max: 50 })}
                <div class="appf__field"><p class="appf__q">When did you participate?<i aria-hidden="true">*</i></p><ul class="appf__opts">${[9, 10, 11, 12].map((g, i) => opt(`${g}th grade`, f.grades.includes(g), 'check', i)).join('')}</ul></div>
                <div class="appf__field"><p class="appf__q">Do you plan on participating in this activity in college?<i aria-hidden="true">*</i></p><ul class="appf__opts appf__opts--row">${['Yes', 'No', 'Not sure'].map((s, i) => opt(s, !i, 'radio', 4)).join('')}</ul></div>
              </div>
            </div>
          </div>
          ${f.more.map(([name, grades], k) => `<div class="appf__shut"><p class="appf__no">Activity ${k + 2}</p><p class="appf__name">${esc(name)}</p><ul class="appf__years">${[9, 10, 11, 12].map((g, i) => opt(`${g}th`, grades.includes(g), 'check', i)).join('')}</ul></div>`).join('\n          ')}
        </div>
        <figcaption>${esc(c.note)}</figcaption>
      </figure>
    </div>
  </section>`;
}

// 通往研究各頁的一列三個入口（2026-12-10，使用者選定）：整塊可點。
// 2026-12-19（第八十七批，業主：「看下有什麼進步空間，前兩張照片我想換掉」）：照片和文字原本分開，像一般的文章卡片；
// 改成三塊直幅照片，名稱與一句話放進照片裡，底部淡進各自的深色。整段仍在一個視窗內。手機直排，一塊約 200px 高。
// 照片是填滿的（object-fit: cover），取景位置在 site.css 的 .paths__item--igem／--works／--collaborate。
// 官方照片的出處（credit()）放在連結外面、疊在右上角，連結的名稱才不會多唸一句。
function paths(ctx) {
  const t = ctx.t.paths;
  // 一塊約 420×470，圖要填滿高度：寬度 = 高 × 照片比例
  const sizes = ar => `(min-width:768px) ${Math.round(480 * Math.max(1, ar))}px, 100vw`;
  return `<section class="section paths" id="paths" aria-labelledby="paths-h">
    <div class="wrap">
      <div class="section-head"><h2 id="paths-h">${ph(t.h2)}</h2></div>
      <ul class="paths__list">
        ${t.items.map(i => `<li><a class="paths__item paths__item--${i.to} m-nolift" href="${ctx.href(i.to)}">${img(ctx, i.photo, { alt: i.alt, sizes: sizes(shape(ctx, i.photo).ar) })}<span class="paths__text"><span class="paths__name">${esc(i.name)}${arrow}</span><span class="paths__line">${esc(i.line)}</span></span></a>${credit(i.photo)}</li>`).join('\n        ')}
      </ul>
    </div>
  </section>`;
}

// 升學成果（#admit，2026-12-10，A 案）：左邊標題、一句話、一個連結；右邊是錄取學校的校徽排成一面牆，不放校名，
// 整面牆點下去到 admissions/。學校與數字全部取自 content/pages/admissions.mjs，校徽用那一頁 export 的 crest()。
function admit(ctx) {
  // 2026-12-11（manager 轉達）：校徽牆收成一排（桌機一排 14 個，手機兩排各 7 個），完整名單在升學頁。
  // 挑哪 14 個、什麼順序：2026-12-16 起照 content/pages/admissions.mjs 的 WALL（Lika WEB-005 第 5 點，理由寫在那裡）。
  // 一排 14 個是 site.css 的 .hadm__wall--row 定的，WALL 長度要跟著。
  const t = ctx.t.admit; const groups = ctx.t.admissions.adm.groups; const all = groups.flatMap(g => g.items);
  const shown = WALL.map(slug => {
    const s = all.find(x => x.slug === slug);
    if (!s) throw new Error(`首頁校徽牆：admissions.mjs 的名單裡沒有 ${slug}`);
    return s;
  });
  if (shown.length !== 14) throw new Error(`首頁校徽牆要 14 所，WALL 有 ${shown.length} 所`);
  const fill = s => s.replace('{n}', all.length).replace('{k}', shown.length);
  return `<section class="section hadm" id="admit" aria-labelledby="admit-h">
    <div class="wrap">
      <div class="grid grid--top hadm__grid">
        <div class="section-head span-5"><h2 id="admit-h">${ph(t.h2)}</h2></div>
        <div class="hadm__text span-6 start-7">${t.p ? `<p>${esc(fill(t.p))}</p>` : ''}<p><a class="link" href="${ctx.href('admissions')}">${esc(fill(t.link))}${arrow}</a></p></div>
      </div>
      <a class="hadm__wall hadm__wall--row m-nolift" href="${ctx.href('admissions')}" aria-label="${esc(fill(t.wall))}">
        ${shown.map(x => crest(ctx, x)).join('\n        ')}
      </a>
    </div>
  </section>`;
}

// 2026-12-11：業主決定首頁不放「家長常問的問題」這一區（常見問題有自己的頁面，主選單連得到）；函式留著，render() 不再呼叫。
function faq(ctx) {
  const t = ctx.t.faq;
  return `<section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap">
      <div class="grid grid--top fill faq__grid">
        <div class="section-head span-5"><h2 id="faq-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p>${ctx.t.questions?.homeLink ? `<p><a class="link" href="${ctx.href('faq')}">${esc(ctx.t.questions.homeLink)}${arrow}</a></p>` : ''}</div>
        <div class="faq span-6 start-7">
          ${t.items.map(i => `<div class="faq__item"><h3>${ph(i.q)}</h3><p>${esc(i.a)}</p></div>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>`;
}

// The doorway to the enquiry wizard: what happens next, and two of its first questions (grade, interests). The answers
// are kept on the device (never in the URL) and the wizard page opens with them filled in. It is a
// group of choices and a link, not a form: nothing is sent from here.
// GEMS Academy 的動態 logo（首屏右側與頁尾諮詢區塊共用）：字標是原圖，寶石是照原圖描的一筆線。
// sizes 照 site.css 的 .hero__logo、.door__logo 實際寬度（2026-12-20）：原本兩顆都寫 300px，手機只顯示 172px 卻抓 1094w（61 KB）。
const PHONE_LOGO = '(min-width:500px) 220px, (min-width:341px) 44vw, 150px';
const HERO_LOGO = `(min-width:1450px) 290px, (min-width:1024px) 20vw, ${PHONE_LOGO}`;
const DOOR_LOGO = `(min-width:1530px) 260px, (min-width:1059px) 17vw, (min-width:1024px) 180px, ${PHONE_LOGO}`;
function logoMark(ctx, cls = '') {
  return `<div class="hero__logo${cls}" role="img" aria-label="GEMS Academy" data-logo>
            <img class="hero__logo-word" src="${ctx.rel}brand/logo-1094.png" srcset="${ctx.rel}brand/logo.png 547w, ${ctx.rel}brand/logo-1094.png 1094w" sizes="${cls ? DOOR_LOGO : HERO_LOGO}" alt="" width="1641" height="480" decoding="async">
            <svg class="hero__logo-gem" viewBox="0 0 270 270" aria-hidden="true" focusable="false"><path class="hero__logo-line" pathLength="1" d="M135,226 L12,97 L56,45 L214,45 L258,97 L153,205 L88,138 C74,122 82,88 108,88 C121,88 130,95 134,103 C139,95 148,88 161,88 C186,88 194,120 178,138 L153,168"/><path class="hero__logo-glint" pathLength="1" d="M135,226 L12,97 L56,45 L214,45 L258,97 L153,205 L88,138 C74,122 82,88 108,88 C121,88 130,95 134,103 C139,95 148,88 161,88 C186,88 194,120 178,138 L153,168"/></svg>
          </div>`;
}

// 同日再改：使用者說白板照片還是不好看，拿掉；左欄三個步驟下面放動態 logo，右邊整塊是表單。
// 2026-12-10：白板照片從左欄搬進右邊的表單卡片頂端，只取板面（不含深色外框），使用者意見：原本的照片融不進白底。
function door(ctx) {
  const f = ctx.t.form;
  // 第六十二批：表單網址（form.endpoint）還沒接上時，步驟與按鈕說的是 LINE 與電話（door.off），不提填表單；
  // 兩題照舊，選的東西留在這台裝置，/enquire/ 用它組好一段 LINE 訊息。判斷和 enquire.mjs 相同。
  const formReady = Boolean(String(ctx.config.form.endpoint || '').trim()) || Boolean(ctx.config.form.preview);
  const t = formReady ? ctx.t.door : { ...ctx.t.door, ...ctx.t.door.off };
  const chip = (name, [value, label], type = 'radio') => `<label class="chip"><input type="${type}" name="${name}" value="${value}"><span>${esc(label)}</span></label>`;
  return `<section class="section section--contact" id="enquire" aria-labelledby="enquire-h">
    <div class="wrap">
      <div class="grid grid--top fill door__grid">
        <div class="span-5 door__text">
          <div class="section-head"><h2 id="enquire-h">${ph(t.h2)}</h2><p>${ph(t.p)}</p></div>
          <ol class="door__steps">
            ${t.steps.map((s, i) => `<li><span class="step-num" aria-hidden="true">${i + 1}</span><span>${esc(s)}</span></li>`).join('\n            ')}
          </ol>
          ${logoMark(ctx, ' door__logo')}
        </div>
        <div class="door span-6 start-7" role="group" aria-labelledby="door-title" data-door>
          <p class="door__title" id="door-title">${esc(t.formTitle)}</p>
          ${''/* 2026-12-11：兩題對上諮詢表單的第一步（年級、方向）；學校留給家長在表單裡補 */}<fieldset class="chips"><legend>${esc(f.grade.label)}</legend>
            <div class="chips__row chips__row--grades">${[5, 6, 7, 8, 9, 10, 11, 12].map(g => chip('grade', [String(g), 'G' + g])).join('')}</div>
          </fieldset>
          <fieldset class="chips"><legend>${esc(f.interests.label)}<span class="opt">${esc(f.multi)}</span></legend>
            <div class="chips__row">${f.interests.options.map(o => chip('interests', o, 'checkbox')).join('')}</div>
          </fieldset>
          <div class="door__go"><a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(t.next)}${arrow}</a></div>
        </div>
      </div>
    </div>
  </section>`;
}

export function render(ctx) {
  const { t, config, lang } = ctx;
  const main = `<main id="top">
  ${hero(ctx)}

  ${lab(ctx)}

  ${field(ctx)}

  ${portfolio(ctx)}

  ${paths(ctx)}

  ${admit(ctx)}

  ${programmes(ctx)}

  ${door(ctx)}
</main>`;
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'GEMS Academy',
    description: t.meta.description,
    address: { '@type': 'PostalAddress', addressLocality: lang.code === 'zh' ? '台北市' : 'Taipei', addressRegion: lang.code === 'zh' ? '內湖區' : 'Neihu District', addressCountry: 'TW' },
    ...(config.origin ? { url: config.origin + '/' } : {}),
  };
  return layout(ctx, {
    title: t.meta.title, description: t.meta.description, main, foot: closing(ctx, { cta: false, blend: { slug: 'incubator-two-backs', alt: ctx.t.hero.strip.find(p => p.slug === 'incubator-two-backs').alt } }),
    moments: ['word-highlight'], scripts: ['js/growth.js'], enter: true, jsonld,
  });
}
