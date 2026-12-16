// 升學與競賽成果（/admissions/）。2026-12-10 新增，同日依使用者意見重新設計：
// ・以圖為主：錄取學校是一面校徽牆。競賽的獎項 2026-12-11 依業主指示改成純排版（原本畫成獎狀卡片，業主說假獎狀不好看）。
// ・競賽只寫學科、獎項等級與年份。比賽名稱、主辦單位、組別、得獎比例一律不寫，這個檔案的註解裡也不要寫：
//   repo 是公開的，別的機構不該從這裡看出學生參加哪些比賽。對照用的原始資料在 ops/slides-0618/（不進 git）。
// ・不列學生姓名，也不寫可以對出個別學生的組合。
// ・2026-12-11 業主指示：不寫「多位」，所以學校只有校名，沒有人數相關的欄位。
// ・名單是歷年累計（使用者 2026-12-10 確認），原始名單結尾是「…etc」，所以 27 所不是全部。
// ・校徽：site/src/static/crests/<slug>.svg（或 .png、.webp）有檔案就用檔案，沒有就畫一面盾牌，中間放縮寫（src/pages/admissions.mjs）。
// 每一列：[slug, 盾牌上的縮寫, 英文校名, 中文校名]
const US = [
  ['stanford', 'S', 'Stanford University', '史丹佛大學'],
  ['princeton', 'P', 'Princeton University', '普林斯頓大學'],
  ['columbia', 'CU', 'Columbia University', '哥倫比亞大學'],
  ['upenn', 'Penn', 'University of Pennsylvania', '賓州大學'],
  ['cornell', 'C', 'Cornell University', '康乃爾大學'],
  ['dartmouth', 'D', 'Dartmouth College', '達特茅斯學院'],
  ['uchicago', 'UC', 'University of Chicago', '芝加哥大學'],
  ['jhu', 'JHU', 'Johns Hopkins University', '約翰霍普金斯大學'],
  ['northwestern', 'NU', 'Northwestern University', '西北大學'],
  ['duke', 'Duke', 'Duke University', '杜克大學'],
  ['cmu', 'CMU', 'Carnegie Mellon University', '卡內基美隆大學'],
  ['ucla', 'UCLA', 'UCLA', '加州大學洛杉磯分校'],
  ['berkeley', 'Cal', 'UC Berkeley', '加州大學柏克萊分校'],
  ['rice', 'Rice', 'Rice University', '萊斯大學'],
  ['vanderbilt', 'VU', 'Vanderbilt University', '范德比大學'],
  ['umich', 'UM', 'University of Michigan', '密西根大學'],
  ['emory', 'EU', 'Emory University', '艾默里大學'],
  ['washu', 'WU', 'Washington University in St. Louis', '聖路易華盛頓大學'],
  ['gatech', 'GT', 'Georgia Tech', '喬治亞理工學院'],
  ['nyu', 'NYU', 'New York University', '紐約大學'],
  ['usc', 'USC', 'University of Southern California', '南加州大學'],
  ['ucsd', 'UCSD', 'UC San Diego', '加州大學聖地牙哥分校'],
  ['ucdavis', 'UCD', 'UC Davis', '加州大學戴維斯分校'],
];
const UK = [
  ['cambridge', 'Cam', 'University of Cambridge', '劍橋大學'],
  ['oxford', 'Ox', 'University of Oxford', '牛津大學'],
  ['imperial', 'ICL', 'Imperial College London', '倫敦帝國學院'],
  ['ucl', 'UCL', 'University College London', '倫敦大學學院'],
];
// 首頁校徽牆（#admit）放哪 14 所、什麼順序。2026-12-16 依驗收 Lika（WEB-005 第 5 點）重選：
// 放家長一眼認得的學校，最有代表性的排前面（桌機一排由左到右，手機第一排是前 7 所）。
// 全部取自上面的 US／UK，名單外的學校不能加。前 9 所出自原始簡報的右欄（簡報自己挑出來的那一組），
// 右欄的 UCL 還沒有校徽檔（會畫成縮寫盾牌），所以不上首頁；其餘 5 所從左欄挑台灣家長熟悉的。
// 改這裡就好，home.mjs 照這個順序排，寫錯 slug 會在建置時報錯。
export const WALL = [
  'stanford', 'oxford', 'cambridge', 'princeton', 'columbia', 'upenn', 'cornell',
  'berkeley', 'ucla', 'jhu', 'uchicago', 'imperial', 'duke', 'dartmouth',
];
const schools = (list, l) => list.map(([slug, abbr, en, zh]) => ({ slug, abbr, name: en, sub: l === 'zh' ? zh : '' }));
const total = US.length + UK.length;

// 一個獎項一列：[學科, 獎項等級（中）, 獎項等級（英）, 年份]。原始資料有幾列就排幾行，重複的照原樣各排一行，
// 不合併成「× 2」：是不是真的各有兩項還待業主確認（ops/about/admissions-待確認.md 第 5 項），合併會讓沒確認的數字更顯眼。
// 順序照這份資料，不替獎項排高低。中譯名還沒跟業主對過（同上第 6 項），所以英文原名在前、中文在後。
const CERTS = [
  ['bio', '全球金獎', 'Global Gold', '2026'],
  ['bio', '亞洲最高金獎', 'Asian Top Gold', '2026'],
  ['phy', '亞洲最高金獎', 'Asian Top Gold', '2026'],
  ['phy', '最高分', 'Top Scorer', '2026'],
  ['phy', '亞洲金獎', 'Asian Gold', '2026'],
  ['phy', '金獎', 'Gold Award', '2026'],
  ['phy', '金獎', 'Gold Award', '2026'],
  ['chem', '特別優異獎', 'Special Merit', '2026'],
  ['chem', '亞洲銀獎', 'Asian Silver', '2026'],
  ['econ', '洲際前十', 'Continental Top 10', '2025'],
  ['econ', '洲際前十', 'Continental Top 10', '2024'],
  ['econ', '洲際前十', 'Continental Top 10', '2024'],
  ['econ', '銀獎', 'Silver Award', '2024'],
];
const SUBJECT = { zh: { bio: '生物', phy: '物理', chem: '化學', econ: '經濟' }, en: { bio: 'Biology', phy: 'Physics', chem: 'Chemistry', econ: 'Economics' } };
const ORDER = ['bio', 'phy', 'chem', 'econ'];
const awards = l => ORDER.map(k => ({
  key: k,
  h3: SUBJECT[l][k],
  items: CERTS.filter(c => c[0] === k).map(([, zh, en, year]) => ({ name: en, sub: l === 'zh' ? zh : '', year })),
}));

export default {
  zh: {
    navLabel: '升學與競賽成果',
    meta: {
      title: '升學與競賽成果：學生錄取的大學與學科競賽獎項｜GEMS Academy',
      description: `GEMS 學生歷年錄取的大學（這裡列出美國 ${US.length} 所、英國 ${UK.length} 所），以及在國際學科競賽拿到的獎。只放學校與獎項，不列學生姓名。`,
    },
    kicker: '升學與競賽成果',
    h1: '學生錄取的學校，|和拿過的獎',
    lead: '只放學校與獎項，|不列學生姓名。',
    jump: '這一頁的段落',
    adm: {
      id: 'schools', nav: '錄取學校',
      h2: '錄取學校',
      p: `GEMS 學生歷年錄取的大學，這裡列出 ${total} 所，另有其他學校。`,
      groups: [
        { h3: '美國', count: `${US.length} 所`, items: schools(US, 'zh') },
        { h3: '英國', count: `${UK.length} 所`, items: schools(UK, 'zh') },
      ],
    },
    comp: {
      id: 'awards', nav: '獎項',
      h2: '國際學科競賽的|獎項',
      // 2026-12-11（ops/polish/iGEM-用法-1211.md 第 6 條）：不拿 iGEM 當開頭的參照，直接講學科競賽；連結只留一個。
      p: '學生在生物、物理、化學與經濟的國際學科競賽得獎。',
      p2: `這裡是其中 ${CERTS.length} 項，2024 到 2026 年。`,
      groups: awards('zh'),
      links: [{ href: 'works', label: '看研究成果' }],
    },
    close: { h2: '想知道|孩子適合|從哪裡開始？', p: '先說說孩子|現在的年級和興趣。' },
  },

  en: {
    navLabel: 'Admissions & competitions',
    meta: {
      title: 'University admissions and competition results | GEMS Academy',
      description: `Universities that have admitted GEMS students over the years (${US.length} in the United States and ${UK.length} in the United Kingdom are shown), and awards from international subject competitions. Schools and awards only; no student is named.`,
    },
    kicker: 'Admissions & competition results',
    h1: 'Where students were admitted, and what they won',
    lead: 'Schools and awards only. No student is named.',
    jump: 'On this page',
    adm: {
      id: 'schools', nav: 'University admissions',
      h2: 'University admissions',
      p: `Universities that have admitted GEMS students over the years. ${total} are shown here; there are others.`,
      groups: [
        { h3: 'United States', count: String(US.length), items: schools(US, 'en') },
        { h3: 'United Kingdom', count: String(UK.length), items: schools(UK, 'en') },
      ],
    },
    comp: {
      id: 'awards', nav: 'Awards',
      h2: 'Awards from international subject competitions',
      p: 'Students win awards in international biology, physics, chemistry and economics competitions.',
      p2: `Here are ${CERTS.length} of them, from 2024 to 2026.`,
      groups: awards('en'),
      links: [{ href: 'works', label: 'See the research' }],
    },
    close: { h2: 'Wondering where your child should start?', p: 'Tell us your child’s grade and what they enjoy.' },
  },
};
