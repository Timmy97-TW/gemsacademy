// 研究成果（/works/）：六年隊伍留下來、現在還打得開的成品，共八類。
//
// 版面（2026-12-10 重做，診斷在 ops/works/診斷.md）：
// 首屏只講一件事：總數「107」用成果的照片拼出來（做法學 2026 年 wiki 的 Dry Lab Notebook 頁首，
// 但不能點、不洗牌），旁邊是標題，下面一張點陣圖，一點是一件成品，八類 × 六年。點陣同時是導覽：
// 類別連到那一節，年份（有 JavaScript 時）變成按鈕，只看那一年。
// 八類不共用模板，各自的排法寫在 PLAN：wiki 六張並排、硬體與教材是照片拼貼、模型是四張圖板、
// 元件是六個大數字、量測與問卷是「照片在左、清單在右」、影片是橫向一排。
// 不論哪一種排法，每一件都是同一個小單位：年份、名稱、一句話。
// 2026-12-11 業主要求全站少連 wiki：往 *.igem.wiki／*.igem.org 的項目只顯示、不連出去（網址仍留在資料裡，
// 要恢復就把 live() 改回來）；不在 iGEM 網域上的成品（田間控制台）照舊是連結。
// 每一件只出現一次。沒有圖的、沒被挑進圖卡的都在清單裡，長清單收在 <details>。
// 沒有 JavaScript 也全部讀得到；數字與點陣都由資料算出來。
//
// 文案與來源：src/content/pages/works.mjs（圖的對應表 IM 也在那裡，和 items 同順序）。
// 樣式用 .wk- 前綴，在 pages.css 的「研究成果 /works/」那一段。
import { esc, ph, plain, img, shape, arrow } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';
// 第八十批之二：總表每一類前面一個圖示
const KIND = { wiki: 'globe', hardware: 'reactor', model: 'data', parts: 'dna', bench: 'note', teach: 'dice', film: 'play', ask: 'check' };

const YEARS = ['2021', '2022', '2023', '2024', '2025', '2026'];

// 每一類的排法。tiles 是挑出來做成圖卡的項目（items 的索引，第一個是最大的那張）；
// 其餘項目進清單，fold 表示清單預設收合。lead 換掉第一張圖卡用的圖（同一件成品的另一張照片）。
// show 只換那一節圖卡上的圖（項目索引 → 圖名），首屏拼 107 的圖照舊取 IM（12-12 業主評等：首屏 🟢 不動，
// #wiki 的 wk-wiki25、#ask 的 igem25-booth 評 🔴，只在段落裡換掉）。
const PLAN = {
  // 2026-12-16 業主：2025 卡片改回 wiki 首頁截圖。wk-wiki25 已重截（等拼貼字母停好再截，第四十九批），不再用 wk-v25talk 代替
  // 第六十五批：noN 表示大標已經寫了數字（六個、九十五個），上面就不再放「6 個」「95 個」
  wiki: { kind: 'sites', noN: true },
  // 2026-12-16 業主（第五十一批）：第一排只放生物反應器，左邊是設計（3D 渲染 wk-biz26），右邊是做出來的實體
  // （reactor-booth-cabinet，Grand Jamboree 攤位上那台）。vs 是「同一件成品的兩張圖並排」，標題與說明只出現一次；
  // 其餘圖卡照原本順序兩張一排（光度計＋光照板、光譜儀＋甜菜根皮），不留空格。
  // 第五十一批之二（業主：裁切更 balance）：兩張改成同樣的 4:5 黑底框，機器各自貼邊裁（reactor-design-vs、reactor-booth-cabinet），
  // 在框裡同高、置中、底部對齊；設計圖原圖同 wk-biz26（#ask 那張照舊用 wk-biz26）。
  hardware: { kind: 'mosaic', tiles: [0, 1, 2, 5, 7], fold: true, vs: ['reactor-design-vs', 'reactor-booth-cabinet'] },
  model: { kind: 'plates', tiles: [0, 1, 3, 7], fold: true, band: 'mist' },
  parts: { kind: 'numbers', noN: true },
  bench: { kind: 'side', tiles: [0, 1] },
  // 2026-12-12 業主：2023 暑期營（wk-camp23，臉太清楚）拿掉，換 2023 繪本；暑期營留在清單裡、不放圖
  teach: { kind: 'mosaic', tiles: [3, 12, 2, 9, 17], fold: true, flip: true, band: 'sage' },
  film: { kind: 'strip' },
  // 2026-12-12 業主選 A：原本是 2025 社會研究報告配 wk-interview25（路人正臉清楚），改成 2025 創業計畫的商業模式圖（wk-biz25）
  ask: { kind: 'side', tiles: [2] },
};

// 768–1023（直拿的平板）拼貼會變成兩欄，圖比桌機還寬，所以每一條 sizes 在那裡多一個斷點，
// 不然瀏覽器會照桌機的寬度挑圖，挑到比實際小一半的檔（2026-12-11 巡檢第二批第 3 項）。
const SIZES = {
  lead: '(min-width: 1280px) 560px, (min-width: 1024px) 42vw, (min-width: 768px) 90vw, 92vw',
  third: '(min-width: 1280px) 430px, (min-width: 1024px) 31vw, (min-width: 768px) 44vw, 46vw',
  quarter: '(min-width: 1280px) 320px, (min-width: 1024px) 24vw, (min-width: 768px) 44vw, 46vw',
  strip: '(min-width: 768px) 300px, 240px',
  // 照片在左的那兩節：一張的那一節（ask）在 1024 以下是整寬，不是半欄；兩張的（bench）左右各一半
  side1: '(min-width: 1280px) 430px, (min-width: 1024px) 33vw, calc(100vw - 48px)',
  side2: '(min-width: 1024px) 23vw, 46vw',
};

// 拼貼一列裡某一張佔的寬度比例 → sizes。整列在桌機約 88vw、平板 92vw；手機一張一張疊著，整寬。
const rowSizes = share => `(min-width: 1280px) ${Math.round(1150 * share)}px, (min-width: 1024px) ${Math.round(88 * share)}vw, (min-width: 640px) ${Math.round(92 * share)}vw, 92vw`;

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
// 2026-12-11（巡檢第 1 條）：照片的框就是照片自己的比例（--ar），不再把直幅放進橫框、16:9 放進方框。
// 畫面與圖表（星號）照舊放在固定比例的白底框裡完整顯示（contain），本來就沒有裁切。
// --mar：一組照片裡最寬的比例。手機橫排時所有照片同高，高度照最寬那張算，才不會超出右邊界
const marOf = (ctx, g, ks) => Math.max(...ks.map(k => arOf(ctx, g.im[k]) || 4 / 3));
const arOf = (ctx, raw) => raw && !raw.endsWith('*') ? shape(ctx, raw).ar : null;
function tile(ctx, g, k, { sizes, slug, cls = '', eager = false, pos = '' } = {}) {
  const t = ctx.t.works;
  const i = g.items[k];
  const raw = slug || g.im[k];
  const shot = raw.endsWith('*');
  const s = shot ? raw.slice(0, -1) : raw;
  const ar = arOf(ctx, raw);
  return `<li class="wk-tile${shot ? ' wk-tile--shot' : ''}${cls ? ' ' + cls : ''}"${markOf(g, i)}${ar ? ` style="--ar:${ar}"` : ''}>${linkOpen(i, 'wk-tile__a')}
            <span class="wk-tile__pic">${img(ctx, s, { alt: '', sizes, lqip: !shot, eager, pos })}</span>
            <span class="wk-tile__cap">
              <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}${kindOf(t, i)}</span>
              <h3 class="wk-tile__h">${ph(i.h3)}${extOf(i)}</h3>
              ${i.p ? `<span class="wk-tile__p">${esc(i.p)}</span>` : ''}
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

// fold 預設收合；phone 只在手機上收（639 以下，頁面最後那段 script 關起來），其他寬度照常攤開、不顯示按鈕
function rows(ctx, g, picked, { fold = false, phone = false, cols = 2 } = {}) {
  const taken = picked.map(k => g.items[k].m).filter(Boolean);
  const rest = g.items.filter((i, k) => !picked.includes(k) && !taken.includes(i.m));
  if (!rest.length) return '';
  const list = `<ul class="wk-rows wk-rows--${cols}">
          ${rest.map((i, n) => !i.m ? row(ctx, g, i) : rest.findIndex(x => x.m === i.m) === n ? rowMany(ctx, g, i.m) : '').filter(Boolean).join('\n          ')}
        </ul>`;
  return fold || phone
    ? `<details class="wk-fold${phone ? ' wk-fold--phone" open' : '"'}><summary><span>${esc(ctx.t.works.ui.more(rest.length, g.unit))}</span></summary>${list}</details>`
    : list;
}

// 「設計 vs 實體」（第五十一批；之二改版）：兩個一樣大的 4:5 黑底框並排，各標一個小標籤；
// 兩張圖都貼著機器裁（機器約佔圖高 97%），在框裡一樣高（框高的 86%）、水平置中、底部離框 7%，
// 所以兩台機器一樣大、站在同一條線上。實體照四邊用 CSS 遮罩淡進黑底（設計圖本來就是黑底）。
// 年份、得獎標籤、名稱、一段敘述與亮點（之二加的 lede、pts）只出現一次：1280 以上圖佔 7/12、文字 5/12 垂直置中；
// 1279 以下文字在圖下面，亮點排成三欄（767 以下兩欄）。
// 整塊帶同一組 id 與 data-y，年份篩選照舊。
// 第五十七批（業主）：亮點第六條的三份 PDF（2026 wiki contribution 頁 Bioreactor 區塊）。整塊 .wk-vs 不是連結（iGEM 網域），
// 所以這三個 <a> 不會巢狀；業主指定要連，是 12-11 規則的例外。PDF 圖示自己畫，畫法同升學頁的學科圖示
// （24 格 viewBox、細線、圓角、14% 淡色面、currentColor），一張折角的紙，下半一條淡色帶，帶上細線寫 PDF 三個字母。
const DOC_IC = '<svg class="wk-doc__ic" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">'
  + '<path fill="currentColor" fill-opacity=".14" stroke="none" d="M3.5 12.5h12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z"/>'
  + '<path fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" d="M5.5 10V4.5A1.5 1.5 0 0 1 7 3h7.5L19.5 8v11.5A1.5 1.5 0 0 1 18 21H7a1.5 1.5 0 0 1-1.5-1.5v-1M14.5 3v5h5M3.5 12.5h12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1ZM4.6 17.2v-3.4h1.3a1 1 0 0 1 0 2H4.6M8.4 13.8v3.4h.9a1.7 1.7 0 0 0 0-3.4ZM12.5 17.2v-3.4h2M12.5 15.5h1.6"/></svg>';
const docList = x => `<span class="wk-docs">${x.docs.map(d => `<a class="wk-doc" href="${esc(d.url)}" target="_blank" rel="noopener">${DOC_IC}<span class="wk-doc__b"><span class="wk-doc__t">${esc(d.t)}</span><span class="wk-doc__m">${esc(d.m)}</span></span><span class="wk-sr">${esc(x.sr || '')}</span></a>`).join('')}</span>`;

function vsBlock(ctx, g, k, [design, built]) {
  const t = ctx.t.works;
  const i = g.items[k];
  const ars = [design, built].map(s => arOf(ctx, s) || 4 / 3);
  const lab = g.vs || {};
  // 圖的顯示寬 = 框高 × 0.86 × 圖的比例；框寬 1280 以上約 350px（框高約 440）、以下約 45vw
  const w = (fw, ar) => (fw * 1.25 * 0.86 * ar);
  const fig = (s, n) => `<span class="wk-vs__fig wk-vs__fig--${n ? 'built' : 'design'}" style="--iar:${ars[n]}">
              <span class="wk-vs__pic">${img(ctx, s, { alt: (lab.alt || [])[n] || '', sizes: `(min-width: 1280px) ${Math.round(w(350, ars[n]))}px, ${Math.round(w(45, ars[n]))}vw` })}</span>
              <span class="wk-vs__lab">${esc((lab.labels || [])[n] || '')}</span>
            </span>`;
  return `<div class="wk-vs"${markOf(g, i)}>${linkOpen(i, 'wk-vs__a')}
          <span class="wk-vs__pics">
            ${fig(design, 0)}
            ${fig(built, 1)}
          </span>
          <div class="wk-tile__cap wk-vs__cap">
            <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}${kindOf(t, i)}</span>
            <h3 class="wk-tile__h">${ph(i.h3)}${extOf(i)}</h3>
            ${lab.lede ? `<span class="wk-vs__lede">${esc(lab.lede)}</span>` : i.p ? `<span class="wk-tile__p">${esc(i.p)}</span>` : ''}
            ${(lab.pts || []).length ? `<ul class="wk-vs__pts">
              ${lab.pts.map((x, j, a) => `<li${x.docs ? ' class="wk-vs__pt--docs"' : a[j + 1] && a[j + 1].docs ? ' class="wk-vs__pt--wide"' : ''}><span class="wk-vs__n">${esc(x.n)}<span class="wk-vs__u">${esc(x.u)}</span></span><b class="wk-vs__ph">${esc(x.h)}</b>${x.d ? `<span class="wk-vs__pd">${esc(x.d)}</span>` : ''}${x.docs ? docList(x) : ''}</li>`).join('\n              ')}
            </ul>` : ''}
          </div>${newTab(t, i)}${linkClose(i)}</div>
      `;
}

// 拼貼的列：每一列同高、寬度照比例分（第五十一批起，vs 之後的圖卡用這個排成每列 per 張）
function mosaicRows(ctx, g, p, list, per) {
  const ar = x => arOf(ctx, x.slug || g.im[x.k]) || 4 / 3;
  const rowsOf = [];
  for (let n = 0; n < list.length; n += per) rowsOf.push(list.slice(n, n + per));
  return `<div class="wk-mosaic" style="--mar:${marOf(ctx, g, list.map(x => x.k))}">
        ${rowsOf.map(r => {
          const sum = r.reduce((s, x) => s + ar(x), 0);
          return `<ul class="wk-mrow">
          ${r.map(x => tile(ctx, g, x.k, { sizes: rowSizes(ar(x) / sum) })).join('\n          ')}
        </ul>`;
        }).join('\n        ')}
      </div>
      ${rows(ctx, g, p.tiles, { fold: p.fold })}`;
}

const BODY = {
  // 六個網站並排，一年一張首頁
  sites: (ctx, g, p) => `<ul class="wk-sites">
        ${g.items.map((_, k) => tile(ctx, g, k, { sizes: SIZES.third, slug: p.show?.[k] })).join('\n        ')}
      </ul>`,

  // 照片拼貼（2026-12-11 巡檢第 1 條改版）：兩列，每一列的照片同高、寬度照各自的比例分配，所以每一張都完整。
  // 第一列是大的那張加一張（flip 時大的在右），第二列三張；其餘進清單。
  mosaic: (ctx, g, p) => {
    if (p.vs) return vsBlock(ctx, g, p.tiles[0], p.vs) + mosaicRows(ctx, g, p, p.tiles.slice(1).map(k => ({ k })), 2);
    const list = p.tiles.map((k, n) => ({ k, slug: n === 0 ? p.lead : null, lead: n === 0 }));
    const rowsOf = [p.flip ? [list[1], list[0]] : [list[0], list[1]], list.slice(2)];
    const ar = x => arOf(ctx, x.slug || g.im[x.k]) || 4 / 3;
    return `<div class="wk-mosaic${p.flip ? ' wk-mosaic--flip' : ''}" style="--mar:${marOf(ctx, g, p.tiles)}">
        ${rowsOf.map(r => {
          const sum = r.reduce((s, x) => s + ar(x), 0);
          return `<ul class="wk-mrow">
          ${r.map(x => tile(ctx, g, x.k, { sizes: rowSizes(ar(x) / sum), slug: x.slug || undefined, cls: x.lead ? 'wk-tile--lead' : '' })).join('\n          ')}
        </ul>`;
        }).join('\n        ')}
      </div>
      ${rows(ctx, g, p.tiles, { fold: p.fold })}`;
  },

  // 四張圖板，其餘收合
  plates: (ctx, g, p) => `<ul class="wk-plates">
        ${p.tiles.map(k => tile(ctx, g, k, { sizes: SIZES.quarter })).join('\n        ')}
      </ul>
      ${rows(ctx, g, p.tiles, { fold: p.fold })}`,

  // 元件：一年一個大數字
  numbers: (ctx, g) => {
    const t = ctx.t.works;
    return `<ul class="wk-nums">
        ${g.items.map(i => `<li class="wk-num"${markOf(g, i)}>${linkOpen(i, 'wk-num__a')}
            <span class="wk-num__n">${i.n}</span>
            <span class="wk-meta"><span class="wk-y">${esc(i.y)}</span>${tagOf(t, i)}</span>
            <h3 class="wk-sr">${esc(plain(i.h3))}</h3>
            ${i.p ? `<span class="wk-num__p">${esc(i.p)}</span>` : ''}
            ${kindOf(t, i) || live(i) ? `<span class="wk-num__go">${live(i) ? esc(t.ui[i.kind] || '') : ''}${extOf(i)}</span>` : ''}
            ${newTab(t, i)}${linkClose(i)}</li>`).join('\n        ')}
      </ul>`;
  },

  // 只有清單，兩欄
  list: (ctx, g) => rows(ctx, g, [], { cols: 2 }),

  // 照片在左、清單在右
  side: (ctx, g, p) => `<div class="wk-side wk-side--${p.tiles.length}" style="--mar:${marOf(ctx, g, p.tiles)}">
        <ul class="wk-side__tiles">
          ${p.tiles.map(k => {
            if (p.tiles.length === 1) return (g.items[k].m ? tileMany : tile)(ctx, g, k, { sizes: SIZES.side1, pos: p.pos, slug: p.show?.[k] });
            // 兩張的那一節（bench）同高並排、寬度照比例分；手機上一張一張疊著
            const ars = p.tiles.map(j => arOf(ctx, g.im[j]) || 4 / 3), share = (arOf(ctx, g.im[k]) || 4 / 3) / ars.reduce((a, b) => a + b, 0);
            return tile(ctx, g, k, { sizes: `(min-width: 1024px) ${Math.round(46 * share)}vw, (min-width: 640px) ${Math.round(92 * share)}vw, 92vw`, pos: p.pos });
          }).join('\n          ')}
        </ul>
        ${rows(ctx, g, p.tiles, { phone: true, cols: p.tiles.length === 1 ? 2 : 1 })}
      </div>`,

  // 影片：橫向一排，可以左右捲；沒有畫面的兩件接在下面
  strip: (ctx, g) => {
    const has = g.items.map((_, k) => k).filter(k => g.im[k]);
    return `<ul class="wk-strip" tabindex="0" aria-label="${esc(g.short)}">
        ${has.map(k => tile(ctx, g, k, { sizes: SIZES.strip, cls: g.items[k].kind === 'video' && live(g.items[k]) ? 'wk-tile--play' : '' })).join('\n        ')}
      </ul>
      ${rows(ctx, g, has)}`;
  },
};

function section(ctx, g) {
  const p = PLAN[g.id];
  if (!p) throw new Error(`works: ${g.id} 沒有排法`);
  if (g.im.length !== g.items.length) throw new Error(`works: ${g.id} 的圖和項目對不起來（${g.im.length} / ${g.items.length}）`);
  const n = g.matrix === 'sum' ? g.items.reduce((s, i) => s + (i.n || 0), 0) : g.items.length;
  return `<section class="wk-sec wk-sec--${p.kind}${p.band ? ` wk-sec--band wk-sec--${p.band}` : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="wrap">
      <header class="wk-head">
        ${p.noN ? '' : `<p class="wk-head__n">${n} ${esc(g.unit)}</p>`}
        <h2 id="${g.id}-h">${ph(g.h2)}</h2>
        ${g.p ? `<p class="wk-head__p">${esc(g.p)}</p>` : ''}
      </header>
      ${BODY[p.kind](ctx, g, p)}
    </div>
  </section>`;
}

// 總數用照片拼出來：3 × 5 的點陣字，一格一張成果的圖。圖從八類輪流取，照片先、畫面與圖表後，
// 所以相鄰的格子不會是同一類。純裝飾，讀螢幕的人聽到的是旁邊 h1 裡的數字。
const DIGITS = {
  0: ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'], 1: ['.X.', 'XX.', '.X.', '.X.', 'XXX'], 2: ['XXX', '..X', 'XXX', 'X..', 'XXX'],
  3: ['XXX', '..X', 'XXX', '..X', 'XXX'], 4: ['X.X', 'X.X', 'XXX', '..X', '..X'], 5: ['XXX', 'X..', 'XXX', '..X', 'XXX'],
  6: ['XXX', 'X..', 'XXX', 'X.X', 'XXX'], 7: ['XXX', '..X', '.X.', '.X.', '.X.'], 8: ['XXX', 'X.X', 'XXX', 'X.X', 'XXX'],
  9: ['XXX', 'X.X', 'XXX', '..X', 'XXX'],
};
function numeral(ctx, groups, count) {
  const cells = [];
  [...String(count)].forEach((d, n) => DIGITS[d].forEach((line, r) => [...line].forEach((x, c) => { if (x === 'X') cells.push({ r: r + 1, c: n * 4 + c + 1 }); })));
  const pools = [false, true].map(star => groups.map(g => g.im.filter(s => s && s.endsWith('*') === star).map(s => s.replace('*', ''))));
  const pics = [];
  for (const pool of pools) for (let k = 0; pool.some(p => p[k]); k++) for (const p of pool) if (p[k]) pics.push(p[k]);
  if (pics.length < cells.length) throw new Error('works: 拼數字的圖不夠');
  cells.sort((a, b) => a.c - b.c || a.r - b.r);
  const cols = String(count).length * 4 - 1;
  // 手機（639 以下）十一欄每格只有 27px（巡檢第 3 條），所以手機改排兩行：前兩個數字一行（7 欄），
  // 其餘的數字在第二行置中。--r2、--c2 是手機上的位置，pages.css 在 639 以下改用它們。
  const n1 = Math.min(2, String(count).length), cols2 = n1 * 4 - 1;
  cells.forEach(cl => {
    const d = Math.floor((cl.c - 1) / 4), within = (cl.c - 1) % 4;
    if (d < n1) { cl.r2 = cl.r; cl.c2 = cl.c; }
    else { const rest = String(count).length - n1, w = rest * 4 - 1, off = Math.floor((cols2 - w) / 2); cl.r2 = cl.r + 6; cl.c2 = off + (d - n1) * 4 + within + 1; }
  });
  return `<div class="wk-num107" style="--cols:${cols};--cols2:${cols2}" role="img" aria-label="${esc(ctx.t.works.ui.numeral(count))}">
          ${cells.map((cl, k) => `<span style="--r:${cl.r};--c:${cl.c};--r2:${cl.r2};--c2:${cl.c2}">${img(ctx, pics[(k * 7) % cells.length], { alt: '', sizes: '(min-width: 768px) 80px, 13vw', lqip: false })}</span>`).join('\n          ')}
        </div>`;
}

// 點陣：一點是一件成品。語意上是一張表（列是類別、欄是年份），
// 讀螢幕的人聽到的是數字，點是裝飾。
function map(ctx, groups, count) {
  const t = ctx.t.works;
  const dots = items => items.map(() => '<i></i>').join('');
  return `<table class="wk-map">
          <caption class="wk-sr">${esc(t.ui.mapCaption)}</caption>
          <thead>
            <tr><td></td>
              ${YEARS.map(y => `<th scope="col" data-year="${y}"><a href="${ctx.href('igem')}#ig-${y}">${y}</a></th>`).join('')}
              <td></td></tr>
          </thead>
          <tbody>
            ${groups.map(g => `<tr>
              <th scope="row"><a href="#${g.id}">${icon(KIND[g.id])}${esc(g.short)}${arrow}</a></th>
              ${YEARS.map(y => {
                const items = g.items.filter(i => i.y === y);
                return `<td data-year="${y}">${items.length ? `<span class="wk-sr">${items.length}</span><span class="wk-dots" aria-hidden="true">${dots(items)}</span>` : ''}</td>`;
              }).join('')}
              <td class="wk-map__sum">${g.items.length}</td>
            </tr>`).join('\n            ')}
          </tbody>
        </table>
        <p class="wk-map__cap"><span class="wk-map__key"><i></i>${esc(t.ui.dot)}</span><button type="button" class="wk-aw" aria-pressed="false" hidden>${esc(t.ui.aw)}</button></p>`;
}

export function render(ctx) {
  const t = ctx.t.works;
  const count = t.groups.reduce((s, g) => s + g.items.length, 0);
  const main = `<main id="top" class="page page--works">
  <section class="wk-hero" aria-labelledby="works-h">
    <div class="wrap"><div class="wk-hero__grid">
      <div class="wk-hero__pic">
        ${numeral(ctx, t.groups, count)}
      </div>
      <header class="wk-hero__text">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="works-h"><span class="wk-hero__n">${count}</span> <span class="wk-hero__t">${ph(t.h1)}</span></h1>
        <p class="t-lead">${ph(t.lead)}</p>
      </header>
      <div class="wk-hero__map">
        ${map(ctx, t.groups, count)}
      </div>
    </div></div>
  </section>

  ${t.groups.map(g => section(ctx, g)).join('\n\n  ')}

  <p class="wk-filter" role="status" hidden data-only="${esc(t.ui.only)}" data-only-aw="${esc(t.ui.onlyAw)}" data-only-both="${esc(t.ui.onlyBoth)}"><span class="wk-filter__t"></span><button type="button" class="wk-filter__x">${esc(t.ui.all)}</button><a class="wk-filter__y link" hidden href="${ctx.href('igem')}" data-base="${ctx.href('igem')}" data-tpl="${esc(t.ui.yr)}"><span class="wk-filter__yt"></span>${arrow}</a></p>
<script>
/* 年份與「只看得獎與提名的」兩個篩選，都寫進網址（/works/?y=2024&aw=1），別人打開那個網址看到同一個畫面。
   每一件成品有自己的錨點（/works/#hardware-2026-1），從網址進來會自動展開收合的清單並捲過去。
   沒有這段 script，年份就是普通的欄標題，整頁照常讀。 */
(function () {
  var root = document.querySelector('.page--works');
  if (!root) return;
  var heads = [].slice.call(root.querySelectorAll('.wk-map thead th[data-year]'));
  var cells = [].slice.call(root.querySelectorAll('.wk-map [data-year]'));
  var items = [].slice.call(root.querySelectorAll('[data-y]'));
  var secs = [].slice.call(root.querySelectorAll('.wk-sec'));
  var folds = [].slice.call(root.querySelectorAll('details.wk-fold'));
  var bar = root.querySelector('.wk-filter');
  var awb = root.querySelector('.wk-aw');
  var yl = root.querySelector('.wk-filter__y');
  var many = [].slice.call(root.querySelectorAll('[data-many]'));
  /* 手機才收的清單：639 以下關起來，轉成寬螢幕再攤開；篩選中先不動，只記下篩完要回到的樣子 */
  var phone = window.matchMedia('(max-width: 639px)');
  function side() {
    folds.forEach(function (d) {
      if (!d.classList.contains('wk-fold--phone')) return;
      if (d.hasAttribute('data-was')) d.setAttribute('data-was', phone.matches ? '0' : '1'); else d.open = !phone.matches;
    });
  }
  side();
  if (phone.addEventListener) phone.addEventListener('change', side);
  if (!heads.length || !bar) return;
  var years = heads.map(function (th) { return th.dataset.year; });
  var cur = null, awOn = false, btns = [];
  heads.forEach(function (th) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'wk-yr'; b.textContent = th.dataset.year;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { set(cur === th.dataset.year ? null : th.dataset.year, awOn, true); });
    th.textContent = ''; th.appendChild(b); btns.push(b);
  });
  root.classList.add('wk-js');
  bar.querySelector('button').addEventListener('click', function () { set(null, false, false); });
  if (awb) { awb.hidden = false; awb.addEventListener('click', function () { set(cur, !awOn, true); }); }
  function fromUrl() {
    var sp = new URLSearchParams(location.search);
    var y = sp.get('y');
    var m = /^#y([0-9]{4})$/.exec(location.hash);
    if (!y && m) y = m[1];
    if (years.indexOf(y) < 0) y = null;
    return { y: y, aw: sp.get('aw') === '1' };
  }
  function toUrl() {
    var sp = new URLSearchParams(location.search);
    if (cur) sp.set('y', cur); else sp.delete('y');
    if (awOn) sp.set('aw', '1'); else sp.delete('aw');
    var q = sp.toString();
    var h = /^#y[0-9]{4}$/.test(location.hash) ? '' : location.hash;
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + h);
  }
  function set(y, aw, jump) {
    cur = y; awOn = !!aw;
    var n = 0;
    items.forEach(function (el) {
      var on = (!y || el.dataset.y === y) && (!awOn || el.dataset.aw === '1');
      el.hidden = !on; if (on) n++;
    });
    many.forEach(function (m) {
      m.hidden = ![].slice.call(m.querySelectorAll('[data-y]')).some(function (el) { return !el.hidden; });
      var pic = m.querySelector('[data-pic]');
      if (pic) pic.hidden = document.getElementById(pic.getAttribute('data-pic')).hidden;
    });
    cells.forEach(function (c) { c.classList.toggle('is-dim', !!y && c.dataset.year !== y); });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === y)); });
    if (awb) awb.setAttribute('aria-pressed', String(awOn));
    folds.forEach(function (d) {
      if (y || awOn) { if (!d.hasAttribute('data-was')) d.setAttribute('data-was', d.open ? '1' : '0'); d.open = true; }
      else if (d.hasAttribute('data-was')) { d.open = d.getAttribute('data-was') === '1'; d.removeAttribute('data-was'); }
    });
    var first = null;
    secs.forEach(function (s) {
      var any = !![].slice.call(s.querySelectorAll('[data-y]')).filter(function (el) { return !el.hidden; }).length;
      s.hidden = !any; if (any && !first) first = s;
    });
    root.classList.toggle('is-filtered', !!(y || awOn));
    bar.hidden = !(y || awOn);
    if (y || awOn) {
      var tpl = y && awOn ? bar.dataset.onlyBoth : (awOn ? bar.dataset.onlyAw : bar.dataset.only);
      bar.querySelector('.wk-filter__t').textContent = tpl.replace('{y}', y || '').replace('{n}', n);
    }
    if (yl) {
      yl.hidden = !y;
      if (y) { yl.href = yl.dataset.base + '#ig-' + y; yl.querySelector('.wk-filter__yt').textContent = yl.dataset.tpl.replace('{y}', y); }
    }
    toUrl();
    if (jump && first) {
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      first.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    }
  }
  var at = fromUrl();
  if (at.y || at.aw) set(at.y, at.aw, false);
  /* 單一件成品的錨點：收合的清單先展開，再捲過去。 */
  var hash = location.hash;
  if (/^#[a-z]+-[0-9]{4}-[0-9]+$/.test(hash)) {
    var el = document.getElementById(hash.slice(1));
    if (el) {
      var fold = el.closest('details.wk-fold');
      if (fold) fold.open = true;
      if (el.hidden) { el.hidden = false; var mn = el.closest('[data-many]'); if (mn) mn.hidden = false; var sec = el.closest('.wk-sec'); if (sec) sec.hidden = false; }
      el.scrollIntoView({ block: 'center' });
    }
  }
})();
</script>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
