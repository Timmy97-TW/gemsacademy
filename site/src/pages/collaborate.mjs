// 合作紀錄（/collaborate/）。文案：src/content/pages/collaborate.mjs；單位、交流數與地點：src/content/pages/collab-atlas.mjs
// （由 ops/research/collab/atlas.mjs 從業主整理的 GEMS_Stakeholder 產生，不含人名）。
//
// 2026-12-11 第三輪（業主）：首屏改成「走出教室」的標題，右邊四張現場照片（原本的「三件具體的事」併進來）；
// 拿掉段落導覽與「這六年」三個數字；「走過的單位」改成一屏看得完的標誌集合；新增每年交流數、交流對象分類與世界地圖。
// 段落（第七十二批起）：首屏 → 交流單位 → 請教後的設計調整 → 交流次數與地區 → 學校課程與公開活動 → 聯絡。（「一年的樣子」12-12 業主評 🔴，刪掉）
//
// 標誌：src/static/partners/<org_id>.webp。大小看面積不看高度（size()），方的校徽和橫長的字標看起來一樣重。
// 沒有標誌的單位用小字排在同一組的最後。標誌不是連結；名字放在替代文字，滑鼠移上去也看得到。
// 規則：不寫人名；這些單位沒有為 GEMS 背書（牆下一句話說明標誌只用來標示）。
import { esc, ph, img, shape, arrow, lineUrl } from '../lib/h.mjs';
import { layout, closing } from '../lib/layout.mjs';
import { icon } from '../lib/course-icons.mjs';
import atlas from '../content/pages/collab-atlas.mjs';

const ORDER = ['uni', 'biz', 'gov', 'school', 'ngo', 'igem'];
const HIDE = new Set(['igem-syn-bio-summer-camp-participants']);   // GEMS 自己的營隊，不算外部單位
// 地圖的投影要和 atlas.mjs 一致；2021 年才有的國家（日本）用國家中心點
const { w: MW, h: MH } = atlas.map;
const MX = lon => ((lon < -170 ? lon + 360 : lon) + 170) / 360 * MW, MY = lat => (78 - lat) / 134 * MH;
const CENTER = { JP: [36.2, 138.3], TW: [23.7, 121], US: [39, -98] };

// 單位清單：atlas（2022–2026）＋文案檔的 extra（atlas 沒有、這一頁先前查證過的）
function orgs(ctx) {
  const L = ctx.lang.code, w = ctx.t.collaborate.wall;
  const list = atlas.orgs.filter(o => o.g !== 'people' && !HIDE.has(o.id)).map(o => ({
    g: o.g, name: L === 'en' ? o.en : o.zh, yrs: o.yrs, cc: o.cc,
    logo: o.logo ? { src: `partners/${o.id}.webp`, r: o.logo.w / o.logo.h } : null,
  }));
  for (const e of w.extra) list.push({ ...e, logo: e.logo ? { src: e.logo, r: 1 } : null });
  return list;
}

// 地點：atlas 的國家點加上 extra 的國家
function places(ctx, list) {
  const L = ctx.lang.code;
  const names = new Intl.DisplayNames([L === 'en' ? 'en' : 'zh-Hant-TW'], { type: 'region' });
  const out = atlas.places.map(p => ({ ...p, name: L === 'en' ? p.en : p.zh }));
  for (const e of ctx.t.collaborate.wall.extra) {
    if (!e.cc) continue;
    let p = out.find(x => x.cc === e.cc);
    if (!p) { const [lat, lng] = CENTER[e.cc]; p = { cc: e.cc, name: names.of(e.cc), n: 0, x: +MX(lng).toFixed(1), y: +MY(lat).toFixed(1) }; out.push(p); }
    p.n++;
  }
  return out.sort((a, b) => b.n - a.n);
}

// 標誌的寬高（以 --logo 為單位）：面積相同，寬不超過 2.3、高不超過 1.15
function size(r) {
  let w = Math.sqrt(r), h = 1 / Math.sqrt(r);
  if (w > 2.3) { w = 2.3; h = w / r; }
  if (h > 1.15) { h = 1.15; w = h * r; }
  return `--w:${w.toFixed(3)};--h:${h.toFixed(3)}`;
}

function wall(ctx, list) {
  const t = ctx.t.collaborate.wall, sep = ctx.lang.code === 'en' ? ', ' : '・';
  const group = g => {
    const items = list.filter(o => o.g === g);
    const marks = items.filter(o => o.logo), words = items.filter(o => !o.logo);
    return `<section class="co-cluster co-cluster--${g}" aria-labelledby="cl-${g}">
          <h3 id="cl-${g}"><span>${esc(t.groups[g])}</span><span class="co-cluster__n">${items.length}</span></h3>
          <ul class="co-logos">
            ${marks.map(o => `<li class="co-logo" data-tip="${esc(`${o.name}${sep}${o.yrs.join(sep)}`)}"><img src="${ctx.rel}${o.logo.src}" alt="${esc(o.name)}" style="${size(o.logo.r)}" loading="lazy" decoding="async"></li>`).join('')}
            ${words.map(o => `<li class="co-logo co-logo--word">${esc(o.name.replace(/\s*[（(][^）)]*[）)]\s*$/, ''))}</li>`).join('')}
          </ul>
        </section>`;
  };
  return `<div class="co-atlas">
        ${ORDER.map(group).join('\n        ')}
      </div>`;
}

const CATS = ['uni', 'biz', 'school', 'ngo', 'igem', 'people', 'gov'];
function charts(ctx) {
  const t = ctx.t.collaborate.exchange;
  const max = Math.max(...atlas.years.map(y => y.total));
  const years = `<div class="co-chart">
            <h3>${esc(t.years)}</h3>
            <ol class="co-cols" aria-label="${esc(t.years)}">
              ${atlas.years.map(y => `<li>
                <span class="co-cols__n">${y.total}</span>
                <span class="co-cols__bar" style="height:${(y.total / max * 100).toFixed(1)}%">${CATS.filter(c => y.by[c]).map(c => `<i class="co-c--${c}" style="flex-grow:${y.by[c]}" title="${esc(t.labels[c])} ${y.by[c]}"></i>`).join('')}</span>
                <span class="co-cols__y">${y.y}</span>
              </li>`).join('')}
            </ol>
            <ul class="co-key">${CATS.map(c => `<li><i class="co-c--${c}"></i>${esc(t.labels[c])}</li>`).join('')}</ul>
          </div>`;
  const cmax = Math.max(...atlas.cats.map(c => c[1]));
  const cats = `<div class="co-chart">
            <h3>${esc(t.cats)}</h3>
            <ul class="co-hbars">
              ${atlas.cats.map(([c, n]) => `<li><span class="co-hbars__k">${esc(t.labels[c])}</span><span class="co-hbars__t"><i class="co-c--${c}" style="width:${(n / cmax * 100).toFixed(1)}%"></i></span><span class="co-hbars__n">${n}${t.unit ? ` ${esc(t.unit)}` : ''}</span></li>`).join('')}
            </ul>
          </div>`;
  return { years, cats };
}

function map(ctx, pl) {
  const t = ctx.t.collaborate.exchange;
  return `<div class="co-chart co-chart--map">
          <h3>${esc(t.map)}</h3>
          <div class="co-map" style="aspect-ratio:${MW}/${MH}">
            <img src="${ctx.rel}partners/world.svg" alt="" width="${MW}" height="${MH}" loading="lazy" decoding="async">
            ${pl.map(p => `<span class="co-spot${p.n >= 3 ? ' is-big' : ''}" style="left:${(p.x / MW * 100).toFixed(2)}%;top:${(p.y / MH * 100).toFixed(2)}%;--d:${(9 + 3.4 * Math.sqrt(p.n)).toFixed(1)}px" data-tip="${esc(`${p.name} ${p.n}`)}" aria-hidden="true">${p.n >= 3 ? `<b>${esc(p.name)} ${p.n}</b>` : ''}</span>`).join('')}
          </div>
          <ul class="co-places">${pl.map(p => `<li><span>${esc(p.name)}</span><b>${p.n}</b></li>`).join('')}</ul>
          <p class="co-ex__note">${esc(t.note(atlas.years.find(y => y.y === '2026')?.total ?? 0))}</p>
        </div>`;
}

// 電話用設定檔裡的本地號碼推出國際格式（頁面設了 telephone=no，不自己連就不會變連結）
const telHref = phone => {
  const d = String(phone || '').replace(/\D/g, '');
  return d ? `tel:${d.startsWith('0') ? '+886' + d.slice(1) : '+' + d}` : null;
};

function contact(ctx) {
  const t = ctx.t.collaborate.contact, c = ctx.config.contact;
  const value = f => {
    const href = f.kind === 'tel' ? telHref(c.phone) : f.kind === 'line' && c.lineId ? lineUrl(c.lineId) : null;
    return href ? `<a href="${esc(href)}"${f.kind === 'line' ? ' rel="noopener"' : ''}>${esc(f.v)}</a>` : esc(f.v);
  };
  return `<dl class="facts co-reach">
          ${t.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${value(f)}${f.note ? `<span class="co-reach__note">${esc(f.note)}</span>` : ''}</dd></div>`).join('\n          ')}
        </dl>`;
}

// 2026-12-18 第七十二批：請教後的設計調整（表格：日期、對象、請教前、請教後；手機每列疊成一塊）
function changes(ctx) {
  const t = ctx.t.collaborate.changes;
  return `<section class="section section--flow co-chg" id="changes" aria-labelledby="chg-h">
    <div class="wrap">
      <div class="co-ex__head"><h2 id="chg-h">${ph(t.h2)}</h2><p>${esc(t.p)}</p></div>
      <ul class="co-chg__list">
        ${t.items.map(x => `<li>
          <div class="co-chg__pic${x.art ? ` co-chg__pic--${x.art}` : ''}"${x.slug === 'reactor-fiber-membrane' ? ' style="--pos:50% 55%"' : ''}>${x.slug ? img(ctx, x.slug, { alt: x.alt, sizes: '(min-width:1440px) 410px, (min-width:1024px) 30vw, (min-width:640px) 45vw, calc(100vw - 48px)' }) : icon(x.b[0])}</div>
          <h3>${esc(x.who)}</h3><p class="co-chg__d">${esc(x.date)}</p>
          <dl><div><dt>${esc(t.was)}</dt><dd>${icon(x.a[0])}<span>${esc(x.a[1])}</span></dd></div><div><dt>${esc(t.now)}</dt><dd>${icon(x.b[0])}<span>${ph(x.b[1])}</span></dd></div></dl>
        </li>`).join('\n        ')}
      </ul>
      <p class="co-wall__note">${esc(t.note)}</p>
    </div>
  </section>`;
}

// 學校課程與公開活動：四場，照片 3:2 一列，日期、名稱、一句事實
function events(ctx) {
  const t = ctx.t.collaborate.events;
  return `<section class="section section--flow co-ev" id="events" aria-labelledby="ev-h">
    <div class="wrap">
      <div class="co-ex__head"><h2 id="ev-h">${ph(t.h2)}</h2><p>${esc(t.p)}</p></div>
      <ul class="co-ev__list">
        ${t.items.map(e => `<li><div class="co-ev__shot">${img(ctx, e.slug, { alt: e.alt, sizes: '(min-width:1440px) 302px, (min-width:1024px) 22vw, (min-width:640px) 44vw, calc(100vw - 48px)' })}</div><p class="co-ev__d">${esc(e.date)}</p><h3>${esc(e.k)}</h3><p>${esc(e.v)}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>`;
}

export function render(ctx) {
  const t = ctx.t.collaborate;
  // 第三十七批：表單網址（form.endpoint）還沒接上時，enquire 只有 LINE 與電話，連結字改用頁首既有的「聯絡我們」／“Contact us”（t.nav.contact）；
  // 接上後（或 GEMS_FORM_PREVIEW=1）恢復「用表單留下聯絡方式」。判斷和 enquire.mjs、about.mjs 相同。連結目標不變。
  const formReady = Boolean(String(ctx.config.form.endpoint || '').trim()) || Boolean(ctx.config.form.preview);
  const list = orgs(ctx), pl = places(ctx, list);
  const nEx = atlas.years.reduce((n, y) => n + y.total, 0);
  const ch = charts(ctx);
  // 首屏照片兩列，每列等高、寬度照比例分（flex-grow 吃 --ar），照片完整不裁切
  const rows = [t.shots.slice(0, 2), t.shots.slice(2, 4)];
  // 2026-12-15（第三十五批，巡檢-1215-三 1-a）：四張照片仍然 eager（第一屏不留白），但拿掉 fetchpriority="high"。
  // 這頁的 LCP 是文字，四張照片（約 206 KB）和 CSS 同時以高優先下載、搶頻寬，文字要等 CSS 才畫得出來。
  // 慢速 4G（150 ms、1.6 Mbps）量：390 寬 FCP 中 1764→1492、英 1708→1440 ms；照片下載完晚約 0.1 秒（3.0→3.1 秒），
  // 1440 寬最後一張晚約 0.4 秒（2.1→2.5 秒），第一張不變。一張都不留：留第一張時 FCP 只快 0.15 秒，照片也沒有比較早。
  const shot = (p, sizes) => img(ctx, p.slug, { alt: p.alt, sizes, eager: true }).replace(' fetchpriority="high"', '');
  const shots = rows.map(r => `<div class="co-shots__row">
            ${r.map((p, k) => `<figure class="co-shot" style="--ar:${shape(ctx, p.slug).ar}">
              ${shot(p, `(min-width:1024px) ${Math.round(46 * shape(ctx, p.slug).ar / r.reduce((s, q) => s + shape(ctx, q.slug).ar, 0))}vw, calc(${Math.round(100 * shape(ctx, p.slug).ar / r.reduce((s, q) => s + shape(ctx, q.slug).ar, 0))}vw - 30px)`)}
              <figcaption><span class="co-shot__y">${esc(p.y)}</span>${esc(p.cap)}</figcaption>
            </figure>`).join('\n            ')}
          </div>`).join('\n          ');
  const main = `<main id="top" class="page page--co">
  <section class="section section--flow co-hero" aria-labelledby="co-h">
    <div class="wrap">
      <div class="co-hero__grid">
        <header class="page-head co-hero__text">
          <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
          <h1 id="co-h">${ph(t.h1)}</h1>
          <p class="t-lead">${ph(t.lead)}</p>
        </header>
        <div class="co-shots">
          ${shots}
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flow co-wall-sec" id="wall" aria-labelledby="wall-h">
    <div class="wrap">
      <div class="co-wall__head">
        <h2 id="wall-h">${ph(t.wall.h2)}</h2>
        <p>${esc(t.wall.p)}<span class="co-wall__count">${esc(t.wall.count(list.length, pl.length))}</span></p>
      </div>
      ${wall(ctx, list)}
      <p class="co-wall__note">${esc(t.wall.note)}${t.wall.link ? `<a class="link" href="${ctx.href(t.wall.link[0])}">${esc(t.wall.link[1])}${arrow}</a>` : ''}</p>
    </div>
  </section>

  ${changes(ctx)}

  <section class="section section--flow plate plate--mist co-ex" id="exchange" aria-labelledby="ex-h">
    <div class="wrap">
      <div class="co-ex__head">
        <h2 id="ex-h">${ph(t.exchange.h2)}</h2>
        <p>${esc(t.exchange.p(nEx))}</p>
      </div>
      <div class="co-ex__grid">
        ${map(ctx, pl)}
        <div class="co-ex__charts">
          ${ch.years}
          ${ch.cats}
        </div>
      </div>
    </div>
  </section>

  ${events(ctx)}

  <section class="section section--flow co-reach-sec" id="reach" aria-labelledby="reach-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="section-head span-5">
          <h2 id="reach-h">${esc(t.contact.h2)}</h2>
          <p>${esc(t.contact.p)}</p>
          <p><a class="link" href="${ctx.href('enquire')}">${esc(formReady ? t.contact.link : ctx.t.nav.contact)}${arrow}</a></p>
        </div>
        <div class="span-6 start-7">
          ${contact(ctx)}
        </div>
      </div>
    </div>
  </section>
</main>`;
  const foot = closing({ ...ctx, t: { ...ctx.t, close: t.close } });
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot, styles: ['pages.css'], bodyClass: 'is-page' });
}
