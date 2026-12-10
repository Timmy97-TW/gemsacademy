// 部落格（/blog/）。文章由業主提供：這裡不放任何代寫或虛構的文章。posts 是空的時候，頁面只說「第一篇還沒上線」。
// 加一篇文章：在 zh.posts 與 en.posts 各加一筆（slug 相同），建置時會自動產生 /blog/<slug>/。
//   { slug: 'first-post', date: '2026.12.20', title: '標題', summary: '一兩句摘要',
//     photo: 'lab-full-room', alt: '照片說明',            // 照片要先在 src/img/manifest.json 裡（tools/images.mjs）
//     body: ['一段文字。', { h: '小標' }, '另一段。', { photo: 'field-laugh', alt: '…', caption: '圖說' }] }
export default {
  zh: {
    meta: { title: '部落格｜GEMS Academy', description: 'GEMS Academy 的文章。' },
    kicker: '部落格',
    h1: 'GEMS 的|文章',
    lead: '這一頁放 GEMS 的文章。',
    empty: '第一篇還沒上線。',
    meanwhile: '先看這些',
    back: '所有文章', read: '讀這一篇',
    posts: [],
  },
  en: {
    meta: { title: 'Blog | GEMS Academy', description: 'Writing from GEMS Academy.' },
    kicker: 'Blog',
    h1: 'Writing from GEMS',
    lead: 'This page holds writing from GEMS.',
    empty: 'The first post is not up yet.',
    meanwhile: 'Meanwhile',
    back: 'All posts', read: 'Read this post',
    posts: [],
  },
};
