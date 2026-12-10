import { render as home } from './home.mjs';
import { render as igem } from './igem.mjs';
import { render as about, renderTeam as team } from './about.mjs';
import { render as programs } from './programs.mjs';
import { render as enquire } from './enquire.mjs';
import { render as privacy } from './privacy.mjs';
import { render as research } from './research.mjs';
import { render as news } from './news.mjs';
import { render as questions } from './questions.mjs';
import { render as outreach } from './outreach.mjs';
import { render as join } from './join.mjs';
import { render as works } from './works.mjs';
import { render as collaborate } from './collaborate.mjs';
import { render as admissions } from './admissions.mjs';
import { render as teachers } from './teachers.mjs';
import { render as safety } from './safety.mjs';
import { redirect } from './redirect.mjs';

// path is the folder under the language root; '' is the home page.
// `nav` is the menu item a page belongs to, where that is not its own id: it is matched against the menu
// item's `href`, so a page under 研究 carries nav: 'research' and the FAQ carries nav: 'faq'.
// 2026-12-10 架構調整（管理 session 轉達的全站架構）：網站收成三根柱子。
//   我們是誰＝關於／研究團隊；我們做的研究＝iGEM、研究歷程、研究成果、走出實驗室；怎麼開始＝課程、常見問題、預約諮詢。
//   /clubs/ 與 /courses/ 併進 /programs/ 的對應段落，舊網址留成轉址頁（redirect.mjs），不留 404。
//   /blog/ 整頁刪除（從未有內容，也沒有連結進去）。
export const pages = [
  { id: 'home', path: '', render: home },
  { id: 'about', path: 'about', render: about },
  { id: 'team', nav: 'about', path: 'about/team', render: team },
  // 2026-12-10：升學與競賽成果（0618 簡報），放在「我們是誰」這根柱子下
  { id: 'admissions', nav: 'about', path: 'admissions', render: admissions },
  { id: 'igem', nav: 'research', path: 'igem', render: igem },
  { id: 'research', path: 'research', render: research },
  { id: 'works', nav: 'research', path: 'works', render: works },
  { id: 'outreach', nav: 'research', path: 'outreach', render: outreach },
  // 2026-12-11：給學校老師，學生做的教材（提案 S2）
  { id: 'teachers', nav: 'research', path: 'teachers', render: teachers },
  { id: 'join', nav: 'research', path: 'join', render: join },
  { id: 'collaborate', nav: 'research', path: 'collaborate', render: collaborate },
  // 2026-12-11：實驗安全與研究倫理（提案 S1）。家長看安不安全，學者看懂不懂規矩；不進主選單由共用檔決定
  { id: 'safety', nav: 'research', path: 'safety', render: safety },
  { id: 'programs', path: 'programs', render: programs },
  { id: 'questions', nav: 'faq', path: 'faq', render: questions },
  { id: 'news', path: 'news', render: news },
  { id: 'enquire', path: 'enquire', render: enquire },
  { id: 'privacy', path: 'privacy', render: privacy },
  // 舊網址：內容已經在 /programs/ 的段落裡，這兩頁只把訪客帶過去
  { id: 'clubs', nav: 'programs', path: 'clubs', render: redirect('programs', 'clubs') },
  { id: 'courses', nav: 'programs', path: 'courses', render: redirect('programs', 'tests') },
];

export const pagesFor = () => [];
