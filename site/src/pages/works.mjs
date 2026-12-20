// 研究成果（/works/）：六年隊伍留下來、現在還打得開的成品，共八類、107 件。
//
// 版面（2026-12-20 第二段精簡重排；前一版 2026-12-10，在 git 歷史）：
// 首屏一個畫面：照片拼的「107」就是標題裡的數字，右邊接「件公開的成品」；下面一排八類件數（連到那一節），
// 再一條六年細線，有 JavaScript 時是篩選按鈕。原本八類 × 六年的點陣併進這兩排。
// 輕重：硬體、教材大；wiki、影片中；模型、實驗記錄、生物元件、問卷各收成一行 <details>，點開才是全部。
// 每一件只出現一次，都有自己的錨點（#hardware-2026-1）；收合一律用 <details>，鍵盤與沒有 JavaScript 時都能開。
// 2026-12-11 業主要求全站少連 wiki：往 *.igem.wiki／*.igem.org 的項目只顯示、不連出去（網址仍留在資料裡，
// 要恢復就把 live() 改回來）；不在 iGEM 網域上的成品（田間控制台）照舊是連結。
//
// 文案與來源：src/content/pages/works.mjs（圖的對應表 IM 也在那裡，和 items 同順序）。
// 樣式用 .wk- 前綴，在 pages.css 的「研究成果 /works/」那一段。
import { esc, ph, plain, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';

const YEARS = ['2021', '2022', '2023', '2024', '2025', '2026'];

// 頁面上的順序與排法。tiles 是挑出來做成圖卡的項目（items 的索引），其餘進清單；thumbs 是收合那一行右邊的小圖。
// 硬體第一件是「左邊設計、右邊實體」（12-16 業主，第五十一批）：同一件成品的兩張圖，標題與說明只出現一次。
const PLAN = [
  ['hardware', { kind: 'hardware', vs: ['reactor-design-vs', 'reactor-booth-cabinet'], tiles: [0, 1, 2, 5, 7] }],
  // 2026-12-12 業主：2023 暑期營（臉太清楚）拿掉，換 2023 繪本；暑期營留在清單裡、不放圖
  ['teach', { kind: 'feature', tiles: [3, 12, 2, 9, 17] }],
  ['wiki', { kind: 'sites', noN: true }],
  ['film', { kind: 'strip' }],
  ['model', { kind: 'index', body: 'plates', tiles: [0, 1, 3, 7], thumbs: ['wk-protein26', 'wk-stress26*', 'wk-fiber25*'] }],
  ['bench', { kind: 'index', body: 'side', tiles: [0, 1], thumbs: ['wk-bench26', 'notebook-writing', 'wk-measure26'] }],
  ['parts', { kind: 'index', body: 'numbers', noN: true, thumbs: ['wk-modules26*', 'wk-gel22', 'wk-parts25*'] }],
  // 2026-12-12 業主選 A：2025 創業計畫的商業模式圖（wk-biz25）
  ['ask', { kind: 'index', body: 'side', tiles: [2], thumbs: ['wk-biz25*', 'wk-survey21*', 'wk-map23*'] }],
];
const SMALL = '(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 640px) 44vw, 72vw';

const ext = '<svg class="wk-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4"/></svg>';

const tagOf = (t, i) => i.tag ? `<span class="wk-tag wk-tag--${i.tag}">${esc(i.tagText || t.tags[i.tag])}</span>` : '';
// 每一件成品的固定錨點（/works/#hardware-2026-1）與「有沒有得獎或提名」的標記。
// 錨點是類別＋年份＋那一年的第幾件，資料順序不動就不會變；igem/、news/ 可以連到單一件。
const anchorOf = (g, i) => `${g.id}-${i.y}-${g.items.filter(x => x.y === i.y).indexOf(i) + 1}`;
const markOf = (g, i) => ` id="${anchorOf(g, i)}" data-y="${i.y}"${i.tag === 'win' || i.tag === 'nom' ? ' data-aw="1"' : ''}`;
// 只有不在 iGEM 網域上的成品才是連結；其餘整格是不能點的 <div>，沒有箭頭、沒有另開分頁的提示。
// 2026-12-11 晚（業主）：影片連結恢復：video.igem.org 的影片照常連出去，其他 iGEM 網域仍只顯示。
// 2026-12-16（業主）：「六個公開的 wiki」要有連結：資料裡標 link: true 的項目（只有 #wiki 那六件，中英各六）照常連出去。
const live = i => !!i.url && (i.link || /^https?:\/\/video\.igem\.org\//.test(i.url) || !/(^|\.)igem\.(wiki|org)\//.test(i.url.replace(/^https?:\/\//, '')));
// 種類標記：「影片」說的是這件東西是什麼，照留；「PDF」「網站」說的是連過去會打開什麼，不能點的就不寫。
const kindOf = (t, i) => i.kind && t.ui[i.kind] && (live(i) || i.kind === 'video') ? `<span class="wk-kind">${esc(t.ui[i.kind])}</span>` : '';
const linkOpen = (i, cls) => live(i) ? `<a class="${cls}" href="${esc(i.url)}" target="_blank" rel="noopener">` : `<div class="${cls}">`;
const linkClose = i => live(i) ? '</a>' : '</div>';
const extOf = i => live(i) ? ext : '';
const newTab = (t, i) => live(i) ? `<span class="wk-sr">${esc(t.ui.newTab)}</span>` : '';

// 圖卡：圖、年份、名稱、一句話。圖名尾端的星號表示畫面或圖表，完整放在底色上不裁切。
const bare = raw => raw.replace('*', '');
function tile(ctx, g, k, { sizes = SMALL, cls = '', ratio = true, p = true } = {}) {
  const t = ctx.t.works, i = g.items[k], raw = g.im[k], shot = raw.endsWith('*');
  return `<li class="wk-tile${shot ? ' wk-tile--shot' : ''}${cls ? ' ' + cls : ''}"${markOf(g, i)}${ratio ? ` style="--ar:${shape(ctx, bare(raw)).ar}"` : ''}>${linkOpen(i, 'wk-tile__a')}
            <span class="wk-tile__pic">${img(ctx, bare(raw), { alt: '', sizes, lqip: !shot })}</span>
            <span class="wk-tile__cap">
              <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}${kindOf(t, i)}</span>
              <h3 class="wk-tile__h">${ph(i.h3)}${extOf(i)}</h3>
              ${p && i.p ? `<span class="wk-tile__p">${esc(i.p)}</span>` : ''}
            </span>${newTab(t, i)}${linkClose(i)}</li>`;
}

// 第六十五批：同類合併（資料裡標了同一個 m 的幾件）。標題只寫一次（g.merge[m]），下面一年一格；
// 每一格照舊是一件成品，有自己的錨點、data-y、data-aw 與連結，所以件數、總表、年份篩選都不變。
// 外層 data-many 由頁面最後那段 script 管：裡面的年份全被篩掉，整列就收起來。
const yearsOf = (ctx, g, m) => `<ul class="wk-ys">${g.items.filter(i => i.m === m).map(i => {
  const t = ctx.t.works;
  return `<li class="wk-ys__i"${markOf(g, i)}>${linkOpen(i, 'wk-ys__a')}<span class="wk-y">${esc(i.y)}</span>${i.note ? `<span class="wk-ys__n">${esc(i.note)}</span>` : ''}${tagOf(t, i)}${kindOf(t, i)}${extOf(i)}${newTab(t, i)}${linkClose(i)}</li>`;
}).join('')}</ul>`;
const rowMany = (ctx, g, m) => `<li class="wk-row wk-row--many" data-many><div class="wk-row__a">
            <div class="wk-row__b"><h3 class="wk-row__h">${esc(g.merge[m])}</h3>${yearsOf(ctx, g, m)}</div></div></li>`;
// 挑出來當圖卡的那一件如果屬於某個合併組，整組都寫在圖的下面；圖只屬於那一件（data-pic），篩到別年就不顯示
function tileMany(ctx, g, k, { sizes, slug }) {
  const i = g.items[k], raw = slug || g.im[k], shot = raw.endsWith('*'), ar = shape(ctx, raw.replace('*', '')).ar; // 圖表也照自己的比例，圖和下面的字之間不留一截空白
  return `<li class="wk-tile${shot ? ' wk-tile--shot' : ''} wk-tile--many" data-many style="--ar:${ar}"><div class="wk-tile__a">
            <span class="wk-tile__pic" data-pic="${anchorOf(g, i)}">${img(ctx, raw.replace('*', ''), { alt: '', sizes, lqip: !shot })}</span>
            <div class="wk-tile__cap"><h3 class="wk-tile__h">${esc(g.merge[i.m])}</h3>${yearsOf(ctx, g, i.m)}</div></div></li>`;
}

// 清單裡的一行：同一個單位，沒有圖。
function row(ctx, g, i) {
  const t = ctx.t.works;
  return `<li class="wk-row"${markOf(g, i)}>${linkOpen(i, 'wk-row__a')}
            <span class="wk-y">${esc(i.y)}</span>
            <span class="wk-row__b"><h3 class="wk-row__h">${ph(i.h3)}</h3>${tagOf(t, i)}${i.p ? `<span class="wk-row__p">${esc(i.p)}</span>` : ''}</span>
            <span class="wk-row__go">${kindOf(t, i)}${extOf(i)}</span>${newTab(t, i)}${linkClose(i)}</li>`;
}

// 沒挑進圖卡的那些：一行一件，兩欄。fold 時收在「其餘 N 件」裡
function rows(ctx, g, picked, fold = false) {
  const taken = picked.map(k => g.items[k].m).filter(Boolean);
  const rest = g.items.filter((i, k) => !picked.includes(k) && !taken.includes(i.m));
  if (!rest.length) return '';
  const list = `<ul class="wk-rows">
          ${rest.map((i, n) => !i.m ? row(ctx, g, i) : rest.findIndex(x => x.m === i.m) === n ? rowMany(ctx, g, i.m) : '').filter(Boolean).join('\n          ')}
        </ul>`;
  return fold ? `<details class="wk-fold wk-fold--more"><summary>${esc(ctx.t.works.ui.more(rest.length, g.unit))}</summary>${list}</details>` : list;
}

// 第五十七批（業主）：亮點第六條的三份 PDF（2026 wiki contribution 頁 Bioreactor 區塊）。整塊 .wk-vs 不是連結（iGEM 網域），
// 所以這三個 <a> 不會巢狀；業主指定要連，是 12-11 規則的例外。PDF 圖示自己畫，畫法同升學頁的學科圖示
// （24 格 viewBox、細線、圓角、14% 淡色面、currentColor），一張折角的紙，下半一條淡色帶，帶上細線寫 PDF 三個字母。
const DOC_IC = '<svg class="wk-doc__ic" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">'
  + '<path fill="currentColor" fill-opacity=".14" stroke="none" d="M3.5 12.5h12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z"/>'
  + '<path fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" d="M5.5 10V4.5A1.5 1.5 0 0 1 7 3h7.5L19.5 8v11.5A1.5 1.5 0 0 1 18 21H7a1.5 1.5 0 0 1-1.5-1.5v-1M14.5 3v5h5M3.5 12.5h12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1ZM4.6 17.2v-3.4h1.3a1 1 0 0 1 0 2H4.6M8.4 13.8v3.4h.9a1.7 1.7 0 0 0 0-3.4ZM12.5 17.2v-3.4h2M12.5 15.5h1.6"/></svg>';
const docList = x => `<span class="wk-docs">${x.docs.map(d => `<a class="wk-doc" href="${esc(d.url)}" target="_blank" rel="noopener">${DOC_IC}<span class="wk-doc__b"><span class="wk-doc__t">${esc(d.t)}</span><span class="wk-doc__m">${esc(d.m)}</span></span><span class="wk-sr">${esc(x.sr || '')}</span></a>`).join('')}</span>`;

// 「設計 vs 實體」：兩張圖都是黑底、貼著機器裁，照原本的光和顏色放在深色段裡；同高、站在同一條線上。
// 右邊只留兩個數字與三份文件，其餘的規格收在「更多數據」（.wk-spec，不歸年份篩選管）。
// 三份 PDF 是業主指定要連的（第五十七批），是「iGEM 網域只顯示不連」的例外。
function vsBlock(ctx, g, k, pair) {
  const t = ctx.t.works, i = g.items[k], lab = g.vs;
  const fig = (s, n) => `<figure class="wk-vs__fig wk-vs__fig--${n ? 'built' : 'design'}" style="--iar:${shape(ctx, s).ar}">
              <span class="wk-vs__pic">${img(ctx, s, { alt: lab.alt[n], sizes: '(min-width: 1024px) 360px, 46vw', lqip: false })}</span>
              <figcaption>${esc(lab.labels[n])}</figcaption>
            </figure>`;
  const num = x => `<span class="wk-vs__n">${esc(x.n)}<span class="wk-vs__u">${esc(x.u)}</span></span>`;
  const paper = lab.pts.find(x => x.docs);
  return `<div class="wk-vs"${markOf(g, i)}>
          <div class="wk-vs__pics">
            ${pair.map(fig).join('\n            ')}
          </div>
          <div class="wk-vs__cap">
            <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}</span>
            <h3 class="wk-vs__h">${ph(i.h3)}</h3>
            <p class="wk-vs__lede">${esc(lab.lede)}</p>
            <ul class="wk-vs__key">${lab.pts.filter(x => x.key).map(x => `<li>${num(x)}<span>${esc(x.h)}</span></li>`).join('')}</ul>
            ${docList(paper)}
            <details class="wk-spec"><summary>${esc(t.ui.spec)}</summary>
              <p>${esc(lab.more)}</p>
              <ul class="wk-vs__pts">${lab.pts.filter(x => !x.key && !x.docs).map(x => `<li>${num(x)}<b>${esc(x.h)}</b><span>${esc(x.d)}</span></li>`).join('')}</ul>
            </details>
          </div>
        </div>`;
}

const head = (g, p) => `<header class="wk-head">
        <h2 id="${g.id}-h">${ph(g.h2)}</h2>
        ${p.noN ? '' : `<p class="wk-head__n">${g.items.length} ${esc(g.unit)}</p>`}
        ${g.p ? `<p class="wk-head__p">${esc(g.p)}</p>` : ''}
      </header>`;

// 點開之後的內容：四類各有排法
const INSIDE = {
  // 模型：四張圖板，其餘排成清單
  plates: (ctx, g, p) => `<ul class="wk-plates">
        ${p.tiles.map(k => tile(ctx, g, k, { ratio: false })).join('\n        ')}
      </ul>
      ${rows(ctx, g, p.tiles)}`,
  // 元件：一年一個大數字
  numbers: (ctx, g) => `<ul class="wk-nums">
        ${g.items.map(i => `<li class="wk-num"${markOf(g, i)}>
            <span class="wk-num__n">${i.n}</span>
            <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(ctx.t.works, i)}</span>
            <h3 class="wk-sr">${esc(plain(i.h3))}</h3>
            <span class="wk-num__p">${esc(i.p)}</span></li>`).join('\n        ')}
      </ul>`,
  // 照片在左、清單在右
  side: (ctx, g, p) => `<div class="wk-side">
        <ul class="wk-side__tiles">
          ${p.tiles.map(k => g.items[k].m ? tileMany(ctx, g, k, { sizes: SMALL }) : tile(ctx, g, k)).join('\n          ')}
        </ul>
        ${rows(ctx, g, p.tiles)}
      </div>`,
};

const SECTION = {
  // 深色段放反應器，下面淺色段一排四張照片，其餘收合
  hardware: (ctx, g, p) => `<div class="wk-dark"><div class="wrap">
        ${head(g, p)}
        ${vsBlock(ctx, g, p.tiles[0], p.vs)}
      </div></div>
      <div class="wrap">
        <ul class="wk-line">
          ${p.tiles.slice(1).map(k => tile(ctx, g, k)).join('\n          ')}
        </ul>
        ${rows(ctx, g, p.tiles, true)}
      </div>`,
  // 教材：一張大的、四張小的，其餘收合
  feature: (ctx, g, p) => `<div class="wrap">
        ${head(g, p)}
        <ul class="wk-feat">
          ${p.tiles.map((k, n) => tile(ctx, g, k, { ratio: false, cls: n ? '' : 'wk-tile--lead', ...(n ? {} : { sizes: '(min-width: 1280px) 740px, (min-width: 1024px) 56vw, (min-width: 640px) 92vw, 72vw' }) })).join('\n          ')}
        </ul>
        ${rows(ctx, g, p.tiles, true)}
      </div>`,
  // wiki：桌機右邊六行清單、左邊一張大的首頁畫面，指到哪一行就換成哪一年（.is-on，頁尾的 script 管；沒有 script 時 hover 與 focus 照樣換）。
  // 手機和平板是橫向一排卡片。同一份 HTML，圖就在每一行自己的連結裡。
  sites: (ctx, g, p) => `<div class="wrap">
        ${head(g, p)}
        <ul class="wk-sites">
          ${g.items.map((_, k) => tile(ctx, g, k, { ratio: false, p: false, cls: k ? '' : 'is-on', sizes: '(min-width: 1280px) 700px, (min-width: 1024px) 54vw, (min-width: 640px) 300px, 72vw' })).join('\n          ')}
        </ul>
      </div>`,
  // 影片：橫向一排；沒有畫面的兩件是同一排裡的文字卡
  strip: (ctx, g, p) => `<div class="wrap">
        ${head(g, p)}
        <ul class="wk-strip" tabindex="0" aria-label="${esc(g.short)}">
          ${g.items.map((i, k) => g.im[k] ? tile(ctx, g, k, { ratio: false, p: false, sizes: '(min-width: 768px) 260px, 62vw', cls: i.kind === 'video' ? 'wk-tile--play' : '' })
            : `<li class="wk-tile wk-tile--text"${markOf(g, i)}>${linkOpen(i, 'wk-tile__a')}<span class="wk-tile__pic" aria-hidden="true"><span>${esc(i.y)}</span></span><span class="wk-tile__cap"><span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(ctx.t.works, i)}${kindOf(ctx.t.works, i)}</span><h3 class="wk-tile__h">${ph(i.h3)}${extOf(i)}</h3></span>${newTab(ctx.t.works, i)}${linkClose(i)}</li>`).join('\n          ')}
        </ul>
      </div>`,
  // 收成一行的四類：名稱、件數、一句話、三張小圖，點開看全部
  index: (ctx, g, p) => `<div class="wrap"><details class="wk-fold wk-idx"><summary>
          <span class="wk-idx__t"><h2 id="${g.id}-h">${ph(g.h2)}</h2>${p.noN ? '' : `<span class="wk-head__n">${g.items.length} ${esc(g.unit)}</span>`}</span>
          <span class="wk-idx__p">${esc(g.p)}</span>
          <span class="wk-idx__pics" aria-hidden="true">${p.thumbs.map(s => `<span${s.endsWith('*') ? ' class="is-shot"' : ''}>${img(ctx, bare(s), { alt: '', sizes: '112px', lqip: false })}</span>`).join('')}</span>
        </summary>
        <div class="wk-idx__body">${INSIDE[p.body](ctx, g, p)}</div></details></div>`,
};

function section(ctx, [id, p]) {
  const g = ctx.t.works.groups.find(x => x.id === id);
  if (!g) throw new Error(`works: 沒有 ${id} 這一類`);
  if (g.im.length !== g.items.length) throw new Error(`works: ${g.id} 的圖和項目對不起來（${g.im.length} / ${g.items.length}）`);
  return `<section class="wk-sec wk-sec--${p.kind}" id="${g.id}" aria-labelledby="${g.id}-h">
      ${SECTION[p.kind](ctx, g, p)}
  </section>`;
}

// 標題的數字用成果的照片拼出來：3 × 5 的點陣字，一格一張。只挑底色飽滿的照片與畫面（白底的圖會讓筆畫缺一塊），
// 緊緊貼著，遠看就是一個數字。純裝飾，讀螢幕的人聽到的是 h1 裡的數字。每一張都是這一頁上的成品。
const NUM = ['wk-wiki26', 'wk-mahjong25', 'wk-v23film', 'reactor-booth-cabinet', 'wk-wiki22', 'wk-spectro25', 'wk-poster26', 'wk-gel22',
  'wk-amino24', 'wk-twin26', 'wk-class25', 'wk-v26film', 'wk-lpa26', 'wk-wiki23', 'data-map-stall', 'wk-v24final', 'wk-beet24', 'wk-v23talk', 'wk-bench26', 'wk-protein26',
  'wk-eduvid22', 'wk-book23', 'wk-v22talk', 'wk-measure26', 'wk-biz26', 'wk-wiki21', 'notebook-writing', 'wk-photometer26', 'wk-v22film', 'wk-plate22'];
const DIGITS = {
  0: ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'], 1: ['.X.', 'XX.', '.X.', '.X.', 'XXX'], 2: ['XXX', '..X', 'XXX', 'X..', 'XXX'],
  3: ['XXX', '..X', 'XXX', '..X', 'XXX'], 4: ['X.X', 'X.X', 'XXX', '..X', '..X'], 5: ['XXX', 'X..', 'XXX', '..X', 'XXX'],
  6: ['XXX', 'X..', 'XXX', 'X.X', 'XXX'], 7: ['XXX', '..X', '.X.', '.X.', '.X.'], 8: ['XXX', 'X.X', 'XXX', 'X.X', 'XXX'],
  9: ['XXX', 'X.X', 'XXX', '..X', 'XXX'],
};
function numeral(ctx, count) {
  const cells = [];
  [...String(count)].forEach((d, n) => DIGITS[d].forEach((line, r) => [...line].forEach((x, c) => { if (x === 'X') cells.push({ r: r + 1, c: n * 4 + c + 1 }); })));
  if (NUM.length < cells.length) throw new Error('works: 拼數字的圖不夠');
  return `<span class="wk-num107" style="--cols:${String(count).length * 4 - 1}" aria-hidden="true">
          ${cells.map((cl, k) => `<span style="--r:${cl.r};--c:${cl.c}">${img(ctx, NUM[k], { alt: '', sizes: '(min-width: 1024px) 76px, 9vw', lqip: false, eager: true })}</span>`).join('\n          ')}
        </span>`;
}

export function render(ctx) {
  const t = ctx.t.works;
  const groups = PLAN.map(([id]) => t.groups.find(g => g.id === id));
  if (groups.length !== t.groups.length) throw new Error('works: PLAN 和資料的類別數不一樣');
  const count = groups.reduce((s, g) => s + g.items.length, 0);
  const inYear = y => groups.reduce((s, g) => s + g.items.filter(i => i.y === y).length, 0);
  const main = `<main id="top" class="page page--works">
  <section class="wk-hero" aria-labelledby="works-h">
    <div class="wrap">
      <header class="wk-hero__top">
        <h1 id="works-h">${numeral(ctx, count)}<span class="wk-hero__t"><span class="wk-sr">${count} </span>${ph(t.h1)}</span></h1>
        <p class="hero__kicker wk-hero__k"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <p class="wk-hero__p">${ph(t.lead)}</p>
      </header>
      <nav class="wk-kinds" aria-label="${esc(t.ui.kinds)}"><ul>
        ${groups.map(g => `<li><a href="#${g.id}" data-kind="${g.id}"><span class="wk-kinds__n">${g.items.length}</span><span class="wk-kinds__t">${esc(g.short)}</span></a></li>`).join('\n        ')}
      </ul></nav>
      <div class="wk-yrs" role="group" aria-label="${esc(t.ui.years)}">
        <ol>${YEARS.map(y => `<li><a class="wk-yr" data-year="${y}" href="${ctx.href('igem')}#ig-${y}"><i aria-hidden="true"></i><b>${y}</b><span class="wk-yr__n">${inYear(y)}<span class="wk-yr__u"> ${esc(t.ui.unit)}</span></span></a></li>`).join('')}</ol>
        <p class="wk-yrs__foot"><span>${esc(t.ui.dot)}</span><button type="button" class="wk-aw" aria-pressed="false" hidden>${esc(t.ui.aw)}</button></p>
      </div>
    </div>
  </section>

  ${PLAN.map(x => section(ctx, x)).join('\n\n  ')}

  <p class="wk-filter" role="status" hidden data-only="${esc(t.ui.only)}" data-only-aw="${esc(t.ui.onlyAw)}" data-only-both="${esc(t.ui.onlyBoth)}"><span class="wk-filter__t"></span><a class="wk-filter__y link" hidden href="${ctx.href('igem')}" data-base="${ctx.href('igem')}" data-tpl="${esc(t.ui.yr)}"><span class="wk-filter__yt"></span>${arrow}</a><button type="button" class="wk-filter__x">${esc(t.ui.all)}</button></p>
<script>
/* 年份與「只看得獎與提名的」兩個篩選，都寫進網址（/works/?y=2024&aw=1），別人打開那個網址看到同一個畫面。
   類別（#model）與單一件成品（#hardware-2026-1）的錨點：先展開收合的那一層，再捲過去。
   沒有這段 script，年份是連到 iGEM 頁的連結，整頁照常讀、照常展開。 */
(function () {
  var root = document.querySelector('.page--works');
  if (!root) return;
  var all = function (q, el) { return [].slice.call((el || root).querySelectorAll(q)); };
  var items = all('[data-y]'), secs = all('.wk-sec'), folds = all('details.wk-fold'), many = all('[data-many]'), kinds = all('[data-kind]');
  var bar = root.querySelector('.wk-filter'), awb = root.querySelector('.wk-aw'), yl = root.querySelector('.wk-filter__y');
  var sites = all('.wk-sites > li');
  var cur = null, awOn = false;
  var hit = function (el, y, aw) { return (!y || el.dataset.y === y) && (!aw || el.dataset.aw === '1'); };

  var btns = all('.wk-yr').map(function (a) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = a.className; b.dataset.year = a.dataset.year; b.innerHTML = a.innerHTML;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { set(cur === b.dataset.year ? null : b.dataset.year, awOn, true); });
    a.parentNode.replaceChild(b, a);
    return b;
  });
  var years = btns.map(function (b) { return b.dataset.year; });
  root.classList.add('wk-js');
  bar.querySelector('button').addEventListener('click', function () { set(null, false, false); });
  awb.hidden = false; awb.addEventListener('click', function () { set(cur, !awOn, true); });

  function show(li) { sites.forEach(function (x) { x.classList.toggle('is-on', x === li); }); }
  sites.forEach(function (li) { ['pointerenter', 'focusin'].forEach(function (e) { li.addEventListener(e, function () { show(li); }); }); });

  function fromUrl() {
    var sp = new URLSearchParams(location.search), y = sp.get('y'), m = /^#y([0-9]{4})$/.exec(location.hash);
    if (!y && m) y = m[1];
    return { y: years.indexOf(y) < 0 ? null : y, aw: sp.get('aw') === '1' };
  }
  function toUrl() {
    var sp = new URLSearchParams(location.search);
    if (cur) sp.set('y', cur); else sp.delete('y');
    if (awOn) sp.set('aw', '1'); else sp.delete('aw');
    var q = sp.toString(), h = /^#y[0-9]{4}$/.test(location.hash) ? '' : location.hash;
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + h);
  }
  function set(y, aw, jump) {
    cur = y; awOn = !!aw;
    var n = 0, on = !!(y || awOn);
    items.forEach(function (el) { var ok = hit(el, y, awOn); el.hidden = !ok; if (ok) n++; });
    many.forEach(function (m) {
      m.hidden = !all('[data-y]', m).some(function (el) { return !el.hidden; });
      var pic = m.querySelector('[data-pic]');
      if (pic) pic.hidden = document.getElementById(pic.getAttribute('data-pic')).hidden;
    });
    /* 八類與六年的件數跟著篩選走 */
    kinds.forEach(function (a) {
      var k = all('[data-y]', document.getElementById(a.dataset.kind)).filter(function (el) { return !el.hidden; }).length;
      a.querySelector('.wk-kinds__n').textContent = k;
      a.classList.toggle('is-zero', !k);
      if (k) a.removeAttribute('aria-disabled'); else a.setAttribute('aria-disabled', 'true');
    });
    btns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.year === y));
      b.querySelector('.wk-yr__n').firstChild.data = items.filter(function (el) { return hit(el, b.dataset.year, awOn); }).length;
    });
    awb.setAttribute('aria-pressed', String(awOn));
    folds.forEach(function (d) {
      if (on) { if (!d.hasAttribute('data-was')) d.setAttribute('data-was', d.open ? '1' : '0'); d.open = true; }
      else if (d.hasAttribute('data-was')) { d.open = d.getAttribute('data-was') === '1'; d.removeAttribute('data-was'); }
    });
    var first = null;
    secs.forEach(function (s) {
      s.hidden = !all('[data-y]', s).some(function (el) { return !el.hidden; });
      if (!s.hidden && !first) first = s;
    });
    show(sites.filter(function (li) { return !li.hidden; })[0]);
    root.classList.toggle('is-filtered', on);
    bar.hidden = !on;
    if (on) bar.querySelector('.wk-filter__t').textContent = (y && awOn ? bar.dataset.onlyBoth : awOn ? bar.dataset.onlyAw : bar.dataset.only).replace('{y}', y || '').replace('{n}', n);
    yl.hidden = !y;
    if (y) { yl.href = yl.dataset.base + '#ig-' + y; yl.querySelector('.wk-filter__yt').textContent = yl.dataset.tpl.replace('{y}', y); }
    toUrl();
    if (jump && on && first) go(first, 'start');
  }
  function go(el, block) {
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: block });
  }
  /* 展開錨點所在的那一層；回傳要捲到的元素 */
  function open(hash) {
    var el = /^#[a-z]+(-[0-9]{4}-[0-9]+)?$/.test(hash) && document.getElementById(hash.slice(1));
    if (!el || !root.contains(el) || el === root) return null;
    var fold = el.closest('details.wk-fold') || (el.classList.contains('wk-sec') && el.querySelector('details.wk-idx'));
    if (fold) fold.open = true;
    for (var x = el; x && x !== root; x = x.parentElement) x.hidden = false;
    return el;
  }
  kinds.forEach(function (a) { a.addEventListener('click', function (e) { if (a.classList.contains('is-zero')) e.preventDefault(); else open(a.hash); }); });
  function land() { var el = open(location.hash); if (el) el.scrollIntoView({ block: el.classList.contains('wk-sec') ? 'start' : 'center' }); }
  window.addEventListener('hashchange', land);
  var at = fromUrl();
  if (at.y || at.aw) set(at.y, at.aw, false);
  land();
})();
</script>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
