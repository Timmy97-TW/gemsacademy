// 2026-12-10 架構調整：/clubs/ 與 /courses/ 的內容併進 /programs/ 的對應段落。舊網址不留成 404，
// 改成這一頁：canonical 指向新位置，meta refresh 立刻帶過去，沒有 JS 或不跟隨 refresh 的也看得到一個連結。
// 文案在 zh.mjs／en.mjs 的 `redirect`。頁面不載入整個站的樣式，只有幾行自己的。
// 2026-12-11：第三個參數 key 讓一個轉址帶自己的文案（redirect[key] 的 title、line、link 蓋過預設）；
// 沒給 key 的（clubs、courses）用預設那一句「併進課程那一頁」。
import { esc } from '../lib/h.mjs';

export const redirect = (to, hash, key) => ctx => {
  const url = ctx.href(to) + (hash ? '#' + hash : '');
  const t = { ...ctx.t.redirect, ...(key ? ctx.t.redirect[key] : null) };
  return `<!doctype html>
<html lang="${ctx.lang.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${esc(url)}">
<link rel="canonical" href="${esc(url)}">
<link rel="icon" href="${ctx.rel}brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${ctx.rel}brand/icon-32.png" type="image/png" sizes="32x32">
<style>
  html { color-scheme: light }
  body { margin: 0; min-height: 100svh; display: grid; place-content: center; gap: 12px; padding: 24px;
         font: 400 16px/1.6 system-ui, -apple-system, "Noto Sans TC", sans-serif; color: #0e2c3a; background: #fff; text-align: center }
  a { color: #0e6b7d }
</style>
</head>
<body>
<p>${esc(t.line)}</p>
<p><a href="${esc(url)}">${esc(t.link)}</a></p>
</body>
</html>`;
};
