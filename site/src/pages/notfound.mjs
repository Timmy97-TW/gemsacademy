// 第三十二批（巡檢-1215-二 發現 C）：dist/404.html。GitHub Pages 找不到網址時，在那個網址底下顯示這一頁，所以它會出現在
// 任何深度（/gemsacademy/a/b/c/），照片、樣式、連結都用網站根目錄起算的絕對路徑（site.config.mjs 的 base，build.mjs 傳進 ctx.rel）。
// 一頁中英並列：頁首、頁尾是中文版（語言切換通往英文首頁），英文那一段帶 lang="en"。不加照片、不加插圖。
import { esc, arrow } from '../lib/h.mjs';
import { layout, footer } from '../lib/layout.mjs';

export function render(ctx) {
  const { langs, config } = ctx;
  const block = (code, h) => {
    const l = config.langs.find(x => x.code === code), n = langs[code].notFound, t = langs[code];
    const to = p => ctx.rel + [l.prefix, p].filter(Boolean).map(s => s + '/').join('');
    return `<div class="${code === 'zh' ? 'span-5' : 'span-5 start-7'} enq__side"${code === 'zh' ? '' : ` lang="${l.htmlLang}"`}>
          <${h} id="nf-${code}">${esc(n.h1)}</${h}>
          <p class="t-lead">${esc(n.line)}</p>
          <p class="nf__links"><a class="link" href="${to('')}">${esc(n.home)}${arrow}</a><a class="link" href="${to('enquire')}">${esc(t.cta)}${arrow}</a></p>
        </div>`;
  };
  const main = `<main id="top" class="page page--text">
  <section class="section section--flow" aria-labelledby="nf-zh">
    <div class="wrap">
      <div class="grid grid--top">
        ${block('zh', 'h1')}
        ${block('en', 'h2')}
      </div>
    </div>
  </section>
</main>`;
  const zh = langs.zh.notFound, en = langs.en.notFound;
  return layout(ctx, { title: `${zh.title.split('｜')[0]}｜${en.title}`, description: `${zh.description} ${en.description}`, main, foot: footer(ctx), bodyClass: 'is-inner' });
}
