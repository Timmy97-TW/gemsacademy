// 升學與競賽成果（/admissions/）。2026-12-10 新增，同日依使用者意見重新設計：
// ・以圖為主：錄取學校是一面校徽牆，競賽是一面獎狀牆。
// ・競賽只寫學科、獎項等級與年份。比賽名稱、主辦單位、組別、得獎比例一律不寫，這個檔案的註解裡也不要寫：
//   repo 是公開的，別的機構不該從這裡看出學生參加哪些比賽。對照用的原始資料在 ops/slides-0618/（不進 git）。
// ・不列學生姓名，也不寫可以對出個別學生的組合。學校後面的 1 表示錄取的 GEMS 學生不只一位。
//   【待業主確認】原始名單沒有人數，這 16 所「多位」是依什麼標的還不清楚；確認不了就整個拿掉（ops/about/admissions-待確認.md 第 2 項）。
// ・名單是歷年累計（使用者 2026-12-10 確認），原始名單結尾是「…etc」，所以 27 所不是全部。
// ・校徽：site/src/static/crests/<slug>.svg（或 .png、.webp）有檔案就用檔案，沒有就畫一面盾牌，中間放縮寫（src/pages/admissions.mjs）。
// 每一列：[slug, 盾牌上的縮寫, 英文校名, 中文校名, 多位, 科系領域]
const US = [
  ['stanford', 'S', 'Stanford University', '史丹佛大學'],
  ['princeton', 'P', 'Princeton University', '普林斯頓大學'],
  ['columbia', 'CU', 'Columbia University', '哥倫比亞大學', 1],
  ['upenn', 'Penn', 'University of Pennsylvania', '賓州大學', 1],
  ['cornell', 'C', 'Cornell University', '康乃爾大學', 1],
  ['dartmouth', 'D', 'Dartmouth College', '達特茅斯學院'],
  ['uchicago', 'UC', 'University of Chicago', '芝加哥大學', 1],
  ['jhu', 'JHU', 'Johns Hopkins University', '約翰霍普金斯大學', 1],
  ['northwestern', 'NU', 'Northwestern University', '西北大學', 1],
  ['duke', 'Duke', 'Duke University', '杜克大學', 1],
  ['cmu', 'CMU', 'Carnegie Mellon University', '卡內基美隆大學', 1],
  ['ucla', 'UCLA', 'UCLA', '加州大學洛杉磯分校', 1],
  ['berkeley', 'Cal', 'UC Berkeley', '加州大學柏克萊分校', 1],
  ['rice', 'Rice', 'Rice University', '萊斯大學'],
  ['vanderbilt', 'VU', 'Vanderbilt University', '范德比大學', 1],
  ['umich', 'UM', 'University of Michigan', '密西根大學', 1],
  ['emory', 'EU', 'Emory University', '艾默里大學', 1],
  ['washu', 'WU', 'Washington University in St. Louis', '聖路易華盛頓大學', 1],
  ['gatech', 'GT', 'Georgia Tech', '喬治亞理工學院'],
  ['nyu', 'NYU', 'New York University', '紐約大學', 1],
  ['usc', 'USC', 'University of Southern California', '南加州大學', 1],
  ['ucsd', 'UCSD', 'UC San Diego', '加州大學聖地牙哥分校'],
  ['ucdavis', 'UCD', 'UC Davis', '加州大學戴維斯分校'],
];
const UK = [
  ['cambridge', 'Cam', 'University of Cambridge', '劍橋大學'],
  ['oxford', 'Ox', 'University of Oxford', '牛津大學'],
  ['imperial', 'ICL', 'Imperial College London', '倫敦帝國學院'],
  ['ucl', 'UCL', 'University College London', '倫敦大學學院'],
];
const schools = (list, l) => list.map(([slug, abbr, en, zh, multi, field]) => ({ slug, abbr, name: en, sub: l === 'zh' ? zh : '', multi: !!multi, field: field?.[l] || '' }));
const total = US.length + UK.length, multi = [...US, ...UK].filter(s => s[4]).length;

// 一張獎狀一列：[學科, 獎項等級（中）, 獎項等級（英）, 年份]。同一個等級拿到兩張就寫兩列。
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
const certs = l => CERTS.map(([s, zh, en, y]) => ({ key: s, subject: SUBJECT[l][s], award: l === 'zh' ? zh : en, sub: l === 'zh' ? en : '', year: y }));

export default {
  zh: {
    navLabel: '升學與競賽成果',
    meta: {
      title: '升學與競賽成果｜GEMS Academy',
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
      p2: `標「多位」的 ${multi} 所，錄取的 GEMS 學生不只一位。`,
      multi: '多位',
      groups: [
        { h3: '美國', count: `${US.length} 所`, items: schools(US, 'zh') },
        { h3: '英國', count: `${UK.length} 所`, items: schools(UK, 'zh') },
      ],
    },
    comp: {
      id: 'awards', nav: '獎項',
      h2: '國際學科競賽的|獎項',
      p: 'iGEM 之外，學生也在生物、物理、化學與經濟的國際學科競賽得獎。',
      p2: `這裡是其中 ${CERTS.length} 項，2024 到 2026 年。`,
      seal: '國際學科競賽',
      items: certs('zh'),
      links: [{ href: 'igem', label: '看 iGEM 的六年' }, { href: 'works', label: '看研究成果' }],
    },
    close: { h2: '想知道|孩子適合|從哪裡開始？', p: '先說說孩子|現在的年級和興趣。' },
  },

  en: {
    navLabel: 'Admissions & competitions',
    meta: {
      title: 'Admissions & competition results | GEMS Academy',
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
      p2: `The ${multi} marked “multiple” admitted more than one GEMS student.`,
      multi: 'Multiple',
      groups: [
        { h3: 'United States', count: String(US.length), items: schools(US, 'en') },
        { h3: 'United Kingdom', count: String(UK.length), items: schools(UK, 'en') },
      ],
    },
    comp: {
      id: 'awards', nav: 'Awards',
      h2: 'Awards from international subject competitions',
      p: 'Beyond iGEM, students win awards in international biology, physics, chemistry and economics competitions.',
      p2: `Here are ${CERTS.length} of them, from 2024 to 2026.`,
      seal: 'International subject competition',
      items: certs('en'),
      links: [{ href: 'igem', label: 'Six years of iGEM' }, { href: 'works', label: 'See the research' }],
    },
    close: { h2: 'Wondering where your child should start?', p: 'Tell us your child’s grade and what they enjoy.' },
  },
};
