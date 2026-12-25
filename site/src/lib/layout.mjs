// The page shell: <head>, the fixed nav, and the footer (the closing screen on the home page, a plain
// dark footer on inner pages). Built on the design kit in /assets: its classes, tokens and scripts.
import { esc, ph, plain, img, shape, arrow, lineUrl, phone, phoneHref } from './h.mjs';

// Palette: the owner asked for a white ground (2026-12-07), then for other colours between sections so the page
// reads in layers. The page stays white; a light colour is a panel laid on it (--g-mist from the lab's cool
// greys, --g-sage from the field's greens); the inverse ground is the night blue of the stage in Paris, pulled
// toward the logo's teal. The teal of the logo is the one accent. The filled button is that teal a step deeper
// (#12808a) with a white label, and a pale button with night-blue words on the deep ground: the owner found the
// black label on the logo's teal ugly (2026-12-08), and white on the logo's own teal is under 3.2:1. Type as the kit's start.mjs dealt it; the Chinese pages add the Source Han
// (Noto TC) faces after the Latin ones, so Latin words and figures keep Source Serif / Libre Franklin.
const TOKENS = `
  --p-bg: #ffffff; --p-surface: #f3f4f4; --p-ink: #201c20; --p-muted: #696667;
  --p-accent: #2ca0a8; --p-accent-ink: #ffffff; --p-action: #12808a; --p-action-ink: #ffffff;
  --p-inv-bg: #0e2c3a; --p-inv-surface: #17434a; --p-inv-ink: #f4f7f6; --p-inv-muted: #a9c0c1;
  --g-mist: #e9f0f1; --g-sage: #e3eadc; --g-paper: #f6f0e4;
  --p-inv-accent: #2ca0a8; --p-inv-accent-ink: #0e2c3a; --p-inv-action: #f4f7f6; --p-inv-action-ink: #0e2c3a;
  --display-weight: 400;`;
const TYPE = {
  en: `--font-display: "Source Serif 4", "Source Serif 4 Fallback", Georgia, serif; --font-text: "Libre Franklin", "Libre Franklin Fallback", system-ui, sans-serif;
  --display-tracking: -0.02em; --display-tracking-xl: -0.026em;`,
  zh: `--font-display: "Source Serif 4", "Noto Serif TC", "Songti TC", "PMingLiU", serif;
  --font-text: "Libre Franklin", "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Microsoft JhengHei", system-ui, sans-serif;
  --display-tracking: 0em; --display-tracking-xl: 0em;`,
};
// The two Latin families (第二十八批, 2026-12-14): asked of Google by the characters each page writes, like the Chinese serif
// below. Before, both variable files were linked whole (Latin subset, 2026-12-08): Libre Franklin 29 KB and Source
// Serif 4 119 KB on every page. With text= Google returns one file per family holding only those characters, with
// every axis kept (Source Serif 4 keeps its optical size from 8 to 60 and weight 400 to 700; Libre Franklin weight
// 400 to 600), so each letter is drawn exactly as before. The serif takes the characters of the page's text (headings
// and figures are fixed copy; attribute values and data are left out, their % [ ] " alone weigh 27 KB in it); the sans
// takes the attribute values and the form's messages too, and every printable ASCII character as well, because it is also the face of
// the form fields, where a parent may type any of them. Any character outside these lists falls back as before.
const ASCII = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
// what a parent may type into a form besides ASCII (only on pages with a field to type in): Latin-1 (U+00A0 to U+00FF: accented letters, ß, ×, ÷) and the
// curly quotes, dashes and ellipsis that keyboards put in on their own; without them those letters fall to the system face
const TYPED = Array.from({ length: 96 }, (_, i) => String.fromCharCode(0xa0 + i)).join('') + '\u2018\u2019\u201c\u201d\u2013\u2014\u2026';
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', rarr: '→', larr: '←', middot: '·', ndash: '–', mdash: '—', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', times: '×' };
// characters the style sheets draw themselves (content: "\2192" on .link and .btn--arrow, the "·" separators)
const CSS_DRAWN = '→·';
// what the page draws as text: with attrs, also the attribute values and the form's JSON messages a script puts on
// screen (data-error and the like); without, the elements' text only
const latinOf = (attrsToo, ...parts) => {
  let html = parts.join('').replace(/<style\b[\s\S]*?<\/style>/g, '');
  // code is not drawn; the form's own messages (<script type="application/json">) are, so they stay when attrsToo
  html = html.replace(attrsToo ? /<script\b(?![^>]*type="application\/json")[\s\S]*?<\/script>/g : /<script\b[\s\S]*?<\/script>/g, '');
  const attrs = attrsToo ? [...html.matchAll(/\s(?:data-[\w-]+|alt|aria-label|placeholder|title|value)="([^"]*)"/g)].map(m => m[1]).join(' ') : '';
  const text = (html.replace(/<[^>]*>/g, ' ') + ' ' + attrs + CSS_DRAWN)
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] ?? m));
  return [...new Set(text)].filter(ch => { const c = ch.codePointAt(0); return c >= 32 && c < 0x3000 && !(c >= 127 && c < 160); }).sort().join('');
};
// a page with a field a parent can type into (a textarea, or an input that is not a box to tick or a button)
const typeable = html => /<textarea\b|<input\b(?![^>]*type="(?:checkbox|radio|hidden|submit|button|reset|image|file|range|color)")/.test(html);
const latinLinks = (serif, sansChars, typed) => {
  const sans = [...new Set(ASCII + (typed ? TYPED : '') + sansChars)].sort().join('');
  const chars = [...new Set('0123456789' + serif)].sort().join('');   // figures a script may count up to
  const q = s => encodeURIComponent(s);
  return `<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400..600&text=${q(sans)}&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400..700&text=${q(chars)}&display=swap" rel="stylesheet">`;
};
// The Chinese serif is asked for by its characters: one file holding only the characters the page writes
// instead of slices of the whole font. The list is read from the page at every build, so a new sentence brings its
// characters with it (第二十七批：原本是全站字典，超過 Google text= 的上限而失效). Only weight 400 is set in it.
const CJK = /[\u3000-\u9fff\uff00-\uffef]/;
const cjkOf = (...parts) => [...new Set(parts.map(p => JSON.stringify(p)).join(''))].filter(ch => CJK.test(ch)).sort().join('');

export function nav(ctx) {
  const { t, rel, lang, config } = ctx;
  const home = ctx.page.id === 'home' ? '' : ctx.href('');
  const other = config.langs.find(l => l.code !== lang.code);
  const cardTo = c => c.href ? ctx.href(c.href) : `${home}#${c.id}`;
  const card = c => `<a class="menu-card span-4" href="${cardTo(c)}"${c.href ? ` aria-current="${ctx.page.id === c.href ? 'page' : 'false'}"` : ''}>
              <div class="panel">${img(ctx, c.photo, { cls: 'frame__img', alt: c.alt, sizes: '(min-width:1024px) 300px, 1px' })}</div>
              <span class="t-card">${esc(c.title)}</span>
              <span class="t-small muted">${esc(c.line)}</span>
            </a>`;
  // an item leads to a section of the home page, or (with href) to a page of its own
  const to = n => n.href ? ctx.href(n.href) : `${home}#${n.id}`;
  const here = n => (ctx.page.nav || ctx.page.id) === n.href || ctx.page.id === n.href;
  // 2026-12-11：頂層那個字是一頁的連結（關於→/about/、研究→/research/），下拉不再重複列那一頁。
  // 正好在那一頁是 aria-current="page"；在它底下的子頁（team、igem……）是 "true"，不把父頁讀成「目前頁面」。
  const cur = n => !n.href ? '' : ` aria-current="${ctx.page.path === n.href ? 'page' : here(n) ? 'true' : 'false'}"`;
  const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // a menu of columns (2026-12-10): each column is one group of what is taught, its name a link (to a page, or to
  // the group's place on /programs/) and one line under it; an optional list of items follows (培訓課程 has none)
  const col = (c, n) => `<div class="menu-col span-${Math.floor(12 / n)}">
              <a class="menu-col__title" href="${ctx.href(c.href)}${c.hash ? '#' + c.hash : ''}"${ctx.page.id === c.id ? ' aria-current="page"' : ''}>${esc(c.title)}${arrow}</a>
              ${c.line ? `<p class="menu-col__line">${esc(c.line)}</p>` : ''}
              ${c.items ? `<ul class="menu-col__list">${c.items.map(i => `<li><span>${esc(i.label)}</span>${i.grades ? `<span class="menu-col__g">${esc(i.grades)}</span>` : ''}</li>`).join('')}</ul>` : ''}
            </div>`;
  // 第三十一批（巡檢-1215 第 3 條）：桌機上「關於」「研究」這個字帶 aria-expanded／aria-controls，指向它的子選單
  // （site.js 跟著滑鼠與焦點更新，1023 以下拿掉，手機由展開鈕報狀態）
  const menuId = n => 'menu-' + String(n.href || n.id).replace(/[^\w-]/g, '-');
  const item = n => (n.menu || n.cols)
    ? `<div class="nav__item">
        <a class="nav__link" href="${to(n)}"${cur(n)} aria-expanded="false" aria-controls="${menuId(n)}">${esc(n.label)} ${chev}</a>
        <div class="nav__menu${n.cols ? ' nav__menu--cols' : ''}" id="${menuId(n)}">
          <div class="wrap grid">
            ${n.cols ? n.cols.map(c => col(c, n.cols.length)).join('\n            ') : n.menu.map(card).join('\n            ')}
          </div>
        </div>
      </div>`
    : `<div class="nav__item"><a class="nav__link" href="${to(n)}"${cur(n)}>${esc(n.label)}</a></div>`;
  // 第二十七批 a（2026-12-14）：igem 首屏是深色，頁面自己的 script（pages/igem.mjs navTone）在解析時就把頁首 logo 換成白色版。
  // 原本預載掃描器先抓了黑色版（logo-320.png 13 KB）才被換掉。這一頁的頁首 logo 改成瀏覽器原生 lazy（第一屏內，排版後才抓，
  // 那時 src 已經換好），只抓顯示的那一版；head 那段收照片的 script 不收它（data-lz-skip）。黑色版在讀者開始捲動時先抓進快取
  // （data-lz-warm），捲到白色段換回來時不會閃。其他頁不變。
  const darkTop = ctx.page.id === 'igem';
  const logoSet = `${rel}brand/logo-160.png 160w, ${rel}brand/logo-320.png 320w, ${rel}brand/logo.png 547w`;
  return `<header class="nav${ctx.page.id === 'home' ? ' nav--hold' : ''}">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">${esc(t.nav.skip)}</a>
    <a class="nav__logo" href="${home}#top"><img src="${rel}brand/logo-320.png" srcset="${logoSet}" sizes="104px" alt="GEMS Academy" width="547" height="160"${darkTop ? ` loading="lazy" data-lz-skip data-lz-warm="${logoSet}"` : ''}></a>
    <nav class="nav__links" aria-label="${esc(t.nav.aria)}"${t.nav.expand ? ` data-expand="${esc(t.nav.expand)}"` : ''}>
      ${t.nav.items.map(item).join('\n      ')}
    </nav>
    <div class="nav__actions">
      ${''/* the options carry role="radio" and the selected one a [data-glass-highlight]: the glass lens's contract
             (src/glass/liquid-glass/glass-lens.tsx). The track is aria-hidden, so a screen reader still meets one link. */}<a class="lang" href="${ctx.alt(other)}" lang="${other.htmlLang}" hreflang="${other.htmlLang}" aria-label="${esc(other.name)}" data-lang-switch>
        <span class="lang__track" aria-hidden="true">${config.langs.map(l => `<span class="lang__opt${l.code === lang.code ? ' is-on' : ''}" role="radio" aria-checked="${l.code === lang.code}">${l.code === lang.code ? '<span class="lang__hl" data-glass-highlight></span>' : ''}<span class="lang__label">${l.short ? `<span class="lang__full">${esc(l.label)}</span><span class="lang__short">${esc(l.short)}</span>` : esc(l.label)}</span></span>`).join('')}</span>
      </a>
      <a class="btn btn--primary nav__contact" href="${ctx.href('enquire')}"${ctx.page.id === 'enquire' ? ' aria-current="page"' : ''}${t.nav.contactShort ? ` aria-label="${esc(t.nav.contact)}"` : ''}>${t.nav.contactShort ? `<span class="cta__full">${esc(t.nav.contact)}</span><span class="cta__short" aria-hidden="true">${esc(t.nav.contactShort)}</span>` : esc(t.nav.contact)}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="${esc(t.nav.menu)}">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;
}

function contactItems(ctx) {
  const { config, lang } = ctx; const c = config.contact; const out = [];
  if (c.lineId) out.push(`<li><a href="${lineUrl(c.lineId)}" rel="noopener">LINE ID ${esc(c.lineId)}</a></li>`);
  if (c.phone) out.push(`<li><a href="${phoneHref(ctx)}">${esc(phone(ctx))}</a></li>`);
  if (c.email) out.push(`<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`);
  const where = c.address?.[lang.code] || c.district[lang.code];
  // a Chinese address breaks only between its parts (市區・路段・巷號・樓), never inside 成功路三段
  // (one span holds the phrases: on a touch screen the kit makes the link a flex box, which would set them side by side)
  const addr = lang.code === 'zh' ? `<span>${ph(where.replace(/(區|段|號)(?=.)/g, '$1|'))}</span>` : esc(where);
  out.push(c.mapUrl ? `<li><a href="${esc(c.mapUrl)}" rel="noopener">${addr}</a></li>` : `<li>${addr}</li>`);
  if (c.hours?.[lang.code]) out.push(`<li>${esc(c.hours[lang.code])}</li>`);
  return out.join('');
}

// 2026-12-10 架構調整：頁尾依網站的三根柱子分欄（我們是誰／我們做的研究／怎麼開始），再加聯絡。
// 每一欄的項目是 [網址, 文字, 頁面 id]；文字取自主選單與各頁自己的 navLabel，所以不會和選單說法不一致。
// 通往 /enquire/ 的連結全站頁尾只有一個，在「聯絡」欄的第一項（contactItems）。語言切換與隱私權移到最下面一行。
const links = (ctx, list) => list.filter(Boolean).map(([p, label, id]) =>
  `<li><a href="${ctx.href(p)}"${id && ctx.page.id === id ? ' aria-current="page"' : ''}>${esc(label)}</a></li>`).join('');
const col = (ctx, title, items) => `<div class="span-2 footer__col"><h3>${esc(title)}</h3><ul>${items}</ul></div>`;
const navItem = (ctx, href) => ctx.t.nav.items.find(n => n.href === href);
const sub = (ctx, href, id) => { const c = navItem(ctx, href)?.cols?.find(x => x.id === id); return c && [c.href, c.title, c.id]; };

const whoLinks = ctx => links(ctx, [
  ['about', ctx.t.footer.about, 'about'], sub(ctx, 'about', 'admissions'), sub(ctx, 'about', 'team'), sub(ctx, 'about', 'join'),
  ['news', navItem(ctx, 'news')?.label || ctx.t.news?.navLabel, 'news'],
]);
const whatLinks = ctx => links(ctx, [
  ['igem', navItem(ctx, 'igem')?.label, 'igem'], ['research', ctx.t.footer.research, 'research'], sub(ctx, 'research', 'works'),
  sub(ctx, 'research', 'collaborate'), // outreach（走出實驗室）12-12 先拿掉
]);
const startLinks = ctx => links(ctx, [
  ['programs', navItem(ctx, 'programs')?.label, 'programs'],
  ['faq', navItem(ctx, 'faq')?.label, 'questions'],
  ['enquire', ctx.t.cta, 'enquire'],
]);

// 社群連結（Jason WEB-006）：圖示加名稱，兩個 Instagram 才分得出來
const SOC = {
  fb: '<path d="M13.6 21v-7.6h2.6l.4-3h-3V8.500c0-.9.3-1.500 1.500-1.500h1.600V4.300c-.3 0-1.200-.1-2.300-.1-2.300 0-3.900 1.400-3.900 4v2.200H8v3h2.500V21z" fill="currentColor"/>',
  ig: '<g fill="none" stroke="currentColor" stroke-width="1.700"><rect x="4" y="4" width="16" height="16" rx="4.600"/><circle cx="12" cy="12" r="3.700"/></g><circle cx="16.600" cy="7.400" r="1.100" fill="currentColor"/>',
};
const social = ctx => { const s = ctx.config.contact.social; return s?.length ? `<ul class="footer__social">${s.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${SOC[x.icon]}</svg>${esc(x.label)}</a></li>`).join('')}</ul>` : ''; };

function footerLinks(ctx) {
  const { t, rel, lang, config } = ctx;
  const home = ctx.page.id === 'home' ? '' : ctx.href('');
  const other = config.langs.find(l => l.code !== lang.code);
  // a "Contact" column only once there is a way to reach the academy to put in it (a LINE ID, a phone, an email
  // or a street address); until then the district is in the line under the logo and the form is the button above
  const c = config.contact, reach = c.lineId || c.phone || c.email || c.address?.[lang.code] || c.mapUrl;
  return `<div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="${home}#top"><img src="${rel}brand/logo-inverse-320.png" srcset="${rel}brand/logo-inverse-160.png 160w, ${rel}brand/logo-inverse-320.png 320w, ${rel}brand/logo-inverse.png 547w" sizes="150px" alt="GEMS Academy" width="547" height="160" loading="lazy"></a>
          <p class="footer__lede">${ph(t.footer.lede)}</p>
          ${social(ctx)}
        </div>
        ${col(ctx, t.footer.who, whoLinks(ctx))}
        ${col(ctx, t.footer.what, whatLinks(ctx))}
        ${col(ctx, t.footer.start, startLinks(ctx))}
        ${reach ? `<div class="span-2 footer__col footer__col--contact"><h3>${esc(t.footer.contact)}</h3><ul>${contactItems(ctx)}</ul></div>` : ''}
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 ${esc(config.legal.entity || 'GEMS Academy')}${config.legal.registration ? ' · ' + esc(config.legal.registration) : ''}</span>
        <span>${esc(t.footer.motto)}</span>
        <span class="footer__legal-links"><a href="${ctx.alt(other)}" lang="${other.htmlLang}" hreflang="${other.htmlLang}" data-lang-switch>${esc(other.code === 'en' ? 'English' : '繁體中文')}</a><a href="${ctx.href('privacy')}">${esc(t.footer.privacy)}</a><a hidden data-share href="https://line.me/R/share" target="_blank" rel="noopener">${esc(t.footer.share)}</a></span>
      </div>
    </div>`;
}

// cta: false 拿掉大按鈕（2026-12-10 首頁，使用者要求；其他頁照舊）
// blend: { slug, alt } 在深色底的右邊放一張淡進底色的照片（2026-12-10 首頁，使用者選定 A）
// blend（首頁頁尾的寶石段照片）的 sizes 照 site.css 的 .closing__blend：1024 以上 min(68vw, 1120px)，以下滿版；
// 2026-12-14（front）：1024 以上的直立螢幕（高不大於寬）也滿版。
// 2026-12-11 晚業主要「做回 blend、大一些」，從 28vw 的小框改回淡入版。
// 2026-12-16（業主）：首頁頁尾那行大的 Passion · Vision · Mission（12-12 加的）拿掉，首頁和其他頁一樣在最下面一行放小字。
// 內頁結尾（2026-12-19）：上一段的底色漸變進深色，右半邊一張淡進深色的照片，每頁一張、全站不重複。
// 對照表以頁 id 對應；沒有列到的頁沒有照片，只有漸變和文字。pos 是電腦版的取景，posM 是手機版；hM 是手機版照片高度，light 是亮度。
const CLOSE_PHOTO = {
  about: { slug: 'window-monstera', pos: '50% 46%', zh: '教室窗邊的龜背芋，窗外是城市的樓房', en: 'A monstera by the classroom window, with the city outside' },
  team: { slug: 'bench-live-data', pos: '50% 62%', zh: '實驗桌上的反應器和線路，筆電顯示量測曲線', en: 'A bioreactor and wiring on the bench, with a measurement curve on a laptop' },
  admissions: { slug: 'close-medal-trophies', pos: '50% 55%', posM: '48% 50%', light: 1.2, zh: '木桌上的金牌和藍色獎座', en: 'A gold medal and blue trophies on a wooden table' },
  collaborate: { slug: 'close-sesame-field', pos: '50% 43%', light: 1.35, zh: '開著白花的田壟，後面是一片竹林', en: 'Rows of plants in white flower, with bamboo behind them' },
  questions: { slug: 'close-wildflower', pos: '50% 62%', zh: '草叢裡的白色野花', en: 'White wildflowers in the grass' },
  // igem：2026-12-20 起不放照片，只有漸變和文字
  news: { slug: 'jam-walk-in-backs', pos: '50% 62%', zh: '隊員走進巴黎 Grand Jamboree 會場的背影', en: 'Team members, from behind, walking into the Grand Jamboree in Paris' },
  programs: { slug: 'close-classroom', pos: '50% 50%', zh: '沒有人的教室，木桌、黑椅和白磚牆', en: 'An empty classroom with wooden tables, black chairs and a white brick wall' },
  research: { slug: 'close-rice-field', pos: '50% 40%', zh: '晴天的稻田，後面是一整排樹', en: 'A rice field on a clear day, with a line of trees behind it' },
  works: { slug: 'close-photometer', pos: '50% 60%', light: 1.02, zh: '學生自製的光度計，透出橘色的光', en: 'A photometer built by students, glowing orange' },
};

export function closing(ctx, { cta = true, blend = null } = {}) {
  const { t } = ctx; const bg = blend ? null : CLOSE_PHOTO[ctx.page.id];
  return `<footer class="footer closing footer--dark ground-inverse${blend ? '' : ' footer--soft closing--soft'}" id="contact" aria-labelledby="close-h">
  ${bg ? `<figure class="closing__bg" style="--cb-pos:${bg.pos};--cb-pos-m:${bg.posM || bg.pos}${bg.hM ? `;--cb-hm:${bg.hM}` : ''}${bg.light ? `;--cb-light:${bg.light}` : ''}">${img(ctx, bg.slug, { alt: bg[ctx.lang.code], sizes: '(min-width:1024px) 62vw, 100vw', lqip: false })}</figure>` : ''}
  <div class="wrap">
    <div class="closing__cta${blend ? ' close--type closing__cta--blend' : ''}">
      <div class="section-head">
        <h2 id="close-h">${ph(t.close.h2)}</h2>
        <p>${ph(t.close.p)}</p>
      </div>
      ${cta ? `<a class="btn btn--primary" href="${ctx.href('enquire')}">${esc(t.talk || t.cta)}${arrow}</a>` : ''}
      ${blend ? `<figure class="closing__blend">${img(ctx, blend.slug, { alt: blend.alt, sizes: '(min-width:1024px) and (max-aspect-ratio:1/1) 100vw, (min-width:1648px) 1120px, (min-width:1024px) 68vw, 100vw' })}</figure>` : ''}
    </div>
    ${footerLinks(ctx)}
  </div>
</footer>`;
}

// /join/ 自己有一段從淺到深的漸層，頁尾不再加一次。
export function footer(ctx) {
  return `<footer class="footer footer--dark footer--plain footer--soft${ctx.page.id === 'join' ? ' footer--joined' : ''} ground-inverse" id="contact">
  <div class="wrap">
    ${footerLinks(ctx)}
  </div>
</footer>`;
}

// 網站現在的網址（結尾不加斜線）。canonical、hreflang、og:url、og:image 都從這裡組。2026-12-20（體檢-1219 第 11 項）。
// 正式網域決定後填 site.config.mjs 的 origin，就會蓋過這一行，其他地方不用改。
const SITE_NOW = 'https://timmy97-tw.github.io/gemsacademy';

export function layout(ctx, { title, description, main, foot, moments = [], enter = false, scripts = [], styles = [], bodyClass = '', jsonld = null }) {
  const { rel, lang, config, page } = ctx;
  const other = config.langs.find(l => l.code !== lang.code);
  const origin = config.origin || SITE_NOW;
  const url = l => origin + '/' + [l.prefix, page.path].filter(Boolean).map(s => s + '/').join('');
  const lost = page.id === 'notfound'; // 404 沒有自己的網址，不寫 canonical、hreflang、og:url
  const top = nav(ctx);
  // 第二十七批 #3（2026-12-14）：中文襯線字只要這一頁寫到的字。原本用全站字典（ctx.t），字數長到 1,143 個，Google 的
  // text= 超過約 820 字就不理會，改回整套字型的 108 片 unicode-range（每頁 9–19 片、450–1,040 KB）。改成從這一頁的
  // 標題、頁首、內容、頁尾取字（首頁約 290 字）。一頁超過 700 字時拆成幾個 text= 請求（同一個字型名稱，瀏覽器逐一查字）。
  const cjk = lang.code === 'zh' ? [...cjkOf(title, top, main, foot)] : [];
  const latinSerif = latinOf(false, title, top, main, foot), latinSans = latinOf(true, title, top, main, foot);
  const cjkLinks = [];
  for (let i = 0; i < cjk.length; i += 700) cjkLinks.push(`<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400&text=${encodeURIComponent(cjk.slice(i, i + 700).join(''))}&display=swap" rel="stylesheet">`);
  return `<!doctype html>
<html lang="${lang.htmlLang}" data-type="service" data-radius="soft" data-buttons="tonal" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="GEMS Academy">
<meta property="og:locale" content="${lang.og}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${origin}/${lang.code === 'en' ? 'share-en.jpg' : 'share.jpg'}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">${/* 第三十九批（w3 QA-11）：分享圖固定 1200×630（tools/share.mjs）。先寫尺寸，Facebook 第一次分享就能排大圖，不必等抓完圖。
  og:url 和 og:image 用絕對網址；相對路徑的圖 LINE、Facebook 抓不到。 */''}${!lost ? `\n<meta property="og:url" content="${url(lang)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}brand/gem-32.png" type="image/png" sizes="32x32">${/* 第二十七批 b：分頁圖示改用 32px 小檔（tools/favicon.mjs，1.3 KB），原本每頁抓 26 KB 的 gem.png；apple-touch-icon 照舊 */''}
<link rel="apple-touch-icon" href="${rel}brand/gem.png">
<meta name="theme-color" content="#ffffff">
<meta name="color-scheme" content="only light">${/* 第三十二批（巡檢-1215-二 第 5 節）：Android Chrome「網頁內容自動深色」、三星瀏覽器的強制深色不反轉這個站，全站維持白底 */''}
<meta name="format-detection" content="telephone=no">
${!lost ? `<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="${lang.htmlLang}" href="${url(lang)}">
<link rel="alternate" hreflang="${other.htmlLang}" href="${url(other)}">
<link rel="alternate" hreflang="x-default" href="${url(config.langs[0])}">` : ''}
<meta name="site-kind" content="other">
<meta name="page-type" content="service">
<script>document.documentElement.classList.add('js')</script>
${/* 第二十六批 #1（2026-12-14，巡檢載入）：設計套件 system.js 在 load 之後把所有 loading="lazy" 改成 eager（assets/ 不能改），
   瀏覽器自己的 lazy 也會先抓第一屏下方 1250px 內的照片，手機不捲動就下載幾十張。這一小段在 HTML 解析時把 lazy 照片的
   srcset／src 先收進 data-lz-*：DOMContentLoaded 起，照片一進畫面就放回去（第一屏、照片帶自己漂進來的）；讀者開始捲動
   （含照片帶橫向捲動）或按鍵後，改成離畫面上下 900px（約一個手機畫面）、左右 300px 以內就放回去（2026-12-20 前上下也是 300px，快速捲動時常看到還沒載的圖）；
   校徽和標誌沒有模糊預覽，提早到 2500px。
   第二十七批（gate 附記①）：收起來時 src 換成一張和照片同寬高的透明 SVG，載入前也照照片比例排版，不再以 alt 文字排版。
   2026-12-20（體檢-1219 第 1 項）：首頁照片帶啟動時會把自己的捲動位置歸零，那一次 scroll 不算讀者開始捲動（.strip.is-live）。
   沒有 script 時照原本的 lazy 載入。照片的版面、大小、srcset 內容都不變。 */''}<script>(function(){var d=document;if(!('IntersectionObserver' in window&&'MutationObserver' in window))return;var held=[],go=0,io;function hold(i){if(i.getAttribute('loading')!=='lazy'||i.hasAttribute('data-lz-skip'))return;['srcset','src'].forEach(function(a){var v=i.getAttribute(a);if(v&&v.slice(0,5)!=='data:'){i.setAttribute('data-lz-'+a,v);i.removeAttribute(a);}});if(i.hasAttribute('data-lz-srcset')||i.hasAttribute('data-lz-src')){if(!i.hasAttribute('src'))i.setAttribute('src','data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22'+(i.getAttribute('width')||1)+'%22 height=%22'+(i.getAttribute('height')||1)+'%22/%3E');held.push(i);}}function put(i){['srcset','src'].forEach(function(a){var v=i.getAttribute('data-lz-'+a);if(v!=null){i.setAttribute(a,v);i.removeAttribute('data-lz-'+a);}});}function seen(rs){rs.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.tagName==='IMG')hold(n);else n.querySelectorAll('img').forEach(hold);});});}var mo=new MutationObserver(seen);mo.observe(d,{childList:true,subtree:true});function eye(m){return new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.unobserve(e.target);put(e.target);}});},{rootMargin:m,scrollMargin:m});}function watch(m,f){if(io)io.disconnect();io=eye(m);var far=f&&eye(f);held.forEach(function(i){if(i.hasAttribute('data-lz-srcset')||i.hasAttribute('data-lz-src'))(far&&(i.getAttribute('data-lz-src')||'').match('crests/|brand/')?far:io).observe(i);});}function start(e){var t=e&&e.target;if(go||t&&t.classList&&t.classList.contains('strip')&&t.classList.contains('is-live'))return;go=1;removeEventListener('scroll',start,true);watch('900px 300px','2500px 300px');d.querySelectorAll('img[data-lz-warm]').forEach(function(i){var w=new Image();w.sizes=i.sizes;w.srcset=i.getAttribute('data-lz-warm');});}d.addEventListener('DOMContentLoaded',function(){seen(mo.takeRecords());mo.disconnect();if(!go)watch('0px');addEventListener('scroll',start,{capture:true,passive:true});addEventListener('keydown',start,{once:true});if(location.hash||scrollY)start();},{once:true});})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${latinLinks(latinSerif, latinSans, typeable(main))}${cjkLinks.length ? '\n' + cjkLinks.join('\n') : ''}
<link rel="stylesheet" href="${rel}assets/system.css">
<link rel="stylesheet" href="${rel}assets/ui/cards.css">
<link rel="stylesheet" href="${rel}assets/motion/motion.css">
<link rel="stylesheet" href="${rel}assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="${rel}assets/layout/layout.css">
<link rel="stylesheet" href="${rel}assets/icons/icon.css">
<style>
:root {${TOKENS}
  ${TYPE[lang.code]}
}
</style>
<link rel="stylesheet" href="${rel}assets/ui/base.css">
${moments.map(id => `<link rel="stylesheet" href="${rel}assets/moments/${id}/moment.css">`).join('\n')}
<link rel="stylesheet" href="${rel}css/site.css">${styles.map(s => `
<link rel="stylesheet" href="${rel}css/${s}">`).join('')}
${enter ? `<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>` : ''}
<script src="${rel}assets/backgrounds/backgrounds.js"></script>
${moments.length ? `<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="${rel}assets/moments/moments.js">
<link rel="modulepreload" href="${rel}assets/moments/lib.js">
${moments.map(id => `<link rel="modulepreload" href="${rel}assets/moments/${id}/moment.js">`).join('\n')}` : ''}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${top}

${main}

${foot}

<script type="module" src="${rel}assets/system.js"></script>
<script type="module" src="${rel}assets/motion/motion.js"></script>
<script type="module" src="${rel}assets/layout/layout.js"></script>
<script type="module" src="${rel}js/site.js"></script>
${scripts.map(s => `<script type="module" src="${rel}${s}"></script>`).join('\n')}
</body>
</html>
`;
}
