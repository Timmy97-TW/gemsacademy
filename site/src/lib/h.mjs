// Small template helpers shared by every page.
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Chinese has no spaces, so a heading can break in the middle of a word. Copy marks phrase
// boundaries with "|" and forced line breaks with "\n"; each phrase becomes a span that keeps its
// characters together (word-break: keep-all) with a <wbr> between phrases, so a line breaks only between phrases. English copy passes through unchanged.
export function ph(s) {
  return String(s ?? '').split('\n').map(line =>
    line.includes('|') ? line.split('|').map(p => `<span class="ph">${esc(p)}</span>`).join('<wbr>') : esc(line)
  ).join('<br>');
}
// 電話：設定檔寫本地格式（02-8792-4755），中文頁照寫，英文頁寫國際格式（+886 2 8792 4755）
export const phone = ({ config, lang }) => {
  const p = config.contact.phone;
  return p && lang.code === 'en' ? p.replace(/^0/, '+886 ').replace(/-/g, ' ') : p;
};
export const phoneHref = ctx => `tel:${phone(ctx).replace(/[^\d+]/g, '')}`;

// the same string as plain text (for <title>, alt, aria-label, meta)
export const plain = s => String(s ?? '').replace(/\|/g, '').replace(/\n/g, '');

// One photograph: WebP srcset, JPEG fallback, intrinsic size (no layout shift), and the kit's
// provenance attributes (every photograph on this site is the client's own).
export function img(ctx, slug, { alt = '', sizes = '100vw', cls = '', eager = false, pos = '', posPhone = '', attrs = '', lqip = true } = {}) {
  const m = ctx.manifest[slug];
  if (!m) throw new Error(`img: unknown photo "${slug}"`);
  const base = `${ctx.rel}img/${slug}`;
  const srcset = m.widths.map(w => `${base}-${w}.webp ${w}w`).join(', ');
  // a tiny blurred preview behind the photograph (tools/lqip.mjs), so its frame is never empty on a slow line
  const style = [pos && `--ly-pos:${pos};--pos:${pos};object-position:${pos}`, posPhone && `--ly-pos-phone:${posPhone}`, lqip && m.lqip && `background:url(${m.lqip}) center/cover no-repeat`].filter(Boolean).join(';');
  return `<img${cls ? ` class="${cls}"` : ''} src="${base}-${m.fallback}.jpg" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${m.w}" height="${m.h}"` +
    `${eager ? ' fetchpriority="high" decoding="sync"' : ' loading="lazy" decoding="async"'}` +
    `${style ? ` style="${style}"` : ''}${attrs ? ' ' + attrs : ''}>`;
}

// A photograph's own shape, as a ratio for its frame: rounded to the nearest common family (2:3, 3:4,
// 1:1, 4:3, 3:2, 16:9) when it is within 2% of one, so photographs of the same family stand in one row
// at one height. A frame cut to the photograph's own shape shows all of it: nothing is cropped.
const FAMILIES = [2 / 3, 3 / 4, 1, 4 / 3, 3 / 2, 16 / 9];
export function shape(ctx, slug) {
  const m = ctx.manifest[slug];
  if (!m) throw new Error(`shape: unknown photo "${slug}"`);
  const r = m.w / m.h;
  const f = FAMILIES.find(x => Math.abs(x - r) / r < 0.02) ?? r;
  return { ar: +f.toFixed(4), pct: +(100 / f).toFixed(3) };
}

// 2026-12-18 第七十二批（業主：「用到 iGEM Jamboree 官方照片的，記得 attribute iGEM Foundation」）：官方照片清單，圖上右下角放一行小字。
// 前五張原檔作者欄寫著 Matteo Cogliati／iGEM Foundation；後五張沒有作者欄，尺寸與拍法和官方 Flickr 相簿一致，一併標。grow-hardware-award 的版權欄寫 © 2026 iGEM Foundation（攝影 Anouk Favrel）。來源細節在 src/brand/igem/來源.md。
const IGEM_OFFICIAL = new Set(['igem-venue', 'igem24-grand-prize', 'jam-winners-screen', 'igem-grand-prize-brick', 'res-grand-prize',
  'igem-final-stage', 'igem24-stage-cheer', 'igem24-stage-talk', 'igem-entrance-welcome', 'good-igem24-stage', 'grow-hardware-award']);
export const credit = slug => IGEM_OFFICIAL.has(slug) ? '<small class="ph-credit" lang="en">© iGEM Foundation</small>' : '';

export const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

// The link that opens the academy's LINE: an Official Account (@id) or a personal LINE ID (any other).
export const lineUrl = id => id.startsWith('@') ? `https://line.me/R/ti/p/${encodeURIComponent(id)}` : `https://line.me/ti/p/~${encodeURIComponent(id)}`;
