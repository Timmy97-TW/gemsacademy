import { render as home } from './home.mjs';
import { render as igem } from './igem.mjs';
import { render as courses } from './courses.mjs';
import { render as clubs } from './clubs.mjs';
import { render as about, renderTeam as team } from './about.mjs';
import { render as programs } from './programs.mjs';
import { render as enquire } from './enquire.mjs';
import { render as privacy } from './privacy.mjs';
import { render as research } from './research.mjs';
import { render as news } from './news.mjs';
import { render as blog, renderPost } from './blog.mjs';
import { render as questions } from './questions.mjs';
import { render as outreach } from './outreach.mjs';
import { render as join } from './join.mjs';

// path is the folder under the language root; '' is the home page
export const pages = [
  { id: 'home', path: '', render: home },
  { id: 'igem', path: 'igem', render: igem },
  { id: 'programs', path: 'programs', render: programs },
  { id: 'courses', nav: 'programs', path: 'courses', render: courses },
  { id: 'clubs', nav: 'programs', path: 'clubs', render: clubs },
  { id: 'about', path: 'about', render: about },
  { id: 'team', nav: 'about', path: 'about/team', render: team },
  { id: 'enquire', path: 'enquire', render: enquire },
  { id: 'privacy', path: 'privacy', render: privacy },
  { id: 'research', path: 'research', render: research },
  { id: 'news', path: 'news', render: news },
  { id: 'blog', path: 'blog', render: blog },
  // 2026-12-10 new pages (ops/new-pages/提案.md); reached from the footer's 更多 column
  { id: 'questions', path: 'faq', render: questions },
  { id: 'outreach', nav: 'research', path: 'outreach', render: outreach },
  { id: 'join', nav: 'igem', path: 'join', render: join },
];
// pages that come from the copy itself: one per blog post (src/content/pages/blog.mjs). `nav` is the menu
// item a page belongs to, where that is not its own id.
export const pagesFor = t => (t.blog?.posts || []).map(post => ({ id: 'blog-post', nav: 'blog', path: 'blog/' + post.slug, render: ctx => renderPost(ctx, post) }));
