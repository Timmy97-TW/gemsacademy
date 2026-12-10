// Blog (/blog/): the menu's sixth item. Posts come from the owner (src/content/pages/blog.mjs); none is written
// for them. With no post the page says so in one line and points to what there is to read. Each post gets a
// page of its own at /blog/<slug>/ (pagesFor in pages/index.mjs).
import { esc, ph, img, shape, arrow } from '../lib/h.mjs';
import { layout, footer } from '../lib/layout.mjs';

const iso = d => d.replace(/\./g, '-');

export function render(ctx) {
  const t = ctx.t.blog; const posts = t.posts || [];
  const card = (p, i) => `<li class="post-card">
          <a href="${ctx.href('blog/' + p.slug)}">
            ${p.photo ? `<figure class="post-card__shot" style="aspect-ratio:${shape(ctx, p.photo).ar}">${img(ctx, p.photo, { alt: p.alt || '', sizes: '(min-width:1024px) 45vw, 100vw', eager: i === 0 })}</figure>` : ''}
            <time datetime="${iso(p.date)}">${esc(p.date)}</time>
            <h2>${ph(p.title)}</h2>
            ${p.summary ? `<p>${esc(p.summary)}</p>` : ''}
            <span class="link">${esc(t.read)}${arrow}</span>
          </a>
        </li>`;
  const meanwhile = [['news', ctx.t.news.meta.title], ['igem', ctx.t.igem.meta.title], ['research', ctx.t.research.meta.title]];
  const main = `<main id="top" class="page page--blog">
  <section class="section section--flow blog" aria-labelledby="blog-h">
    <div class="wrap">
      <header class="page-head">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(t.kicker)}</p>
        <h1 id="blog-h">${ph(t.h1)}</h1>
        <p class="t-lead">${ph(t.lead)}${posts.length ? '' : ' ' + esc(t.empty)}</p>
      </header>
      ${posts.length ? `<ol class="post-list">
        ${posts.map(card).join('\n        ')}
      </ol>` : `<div class="blog__empty">
        <p class="blog__meanwhile">${esc(t.meanwhile)}</p>
        <ul class="blog__links">
          ${meanwhile.map(([href, title]) => `<li><a href="${ctx.href(href)}"><span>${esc(title.split(/[｜|]/)[0].trim())}</span>${arrow}</a></li>`).join('\n          ')}
        </ul>
      </div>`}
    </div>
  </section>
</main>`;
  return layout(ctx, { title: t.meta.title, description: t.meta.description, main, foot: footer(ctx), styles: ['pages.css'], bodyClass: 'is-page' });
}

export function renderPost(ctx, post) {
  const t = ctx.t.blog;
  const block = b => typeof b === 'string' ? `<p>${esc(b)}</p>`
    : b.h ? `<h2>${esc(b.h)}</h2>`
    : b.photo ? `<figure class="post__figure"><div style="aspect-ratio:${shape(ctx, b.photo).ar}">${img(ctx, b.photo, { alt: b.alt || '', sizes: '(min-width:1024px) 720px, 100vw' })}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`
    : '';
  const main = `<main id="top" class="page page--post">
  <article class="section section--flow post" aria-labelledby="post-h">
    <div class="wrap">
      <header class="page-head">
        <p class="post__back"><a class="link" href="${ctx.href('blog')}">${esc(t.back)}</a></p>
        <time datetime="${iso(post.date)}">${esc(post.date)}</time>
        <h1 id="post-h">${ph(post.title)}</h1>
        ${post.summary ? `<p class="t-lead">${esc(post.summary)}</p>` : ''}
      </header>
      ${post.photo ? `<figure class="post__lead" style="aspect-ratio:${shape(ctx, post.photo).ar}">${img(ctx, post.photo, { alt: post.alt || '', sizes: '(min-width:1440px) 1280px, 100vw', eager: true })}</figure>` : ''}
      <div class="post__body prose">
        ${(post.body || []).map(block).join('\n        ')}
      </div>
    </div>
  </article>
</main>`;
  return layout(ctx, { title: `${post.title.replace(/\|/g, '')}｜GEMS Academy`, description: post.summary || t.meta.description, main, foot: footer(ctx), styles: ['pages.css'], bodyClass: 'is-page' });
}
