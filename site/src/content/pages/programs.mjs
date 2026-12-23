// 培訓課程（/programs/）。只列四大類：類別名稱、一句類別層級的說明、整類的年級範圍與配圖；選單的四欄也讀這一份。
// 2026-12-10 使用者裁示：不列個別課程名稱、各自年級與說明，避免同行照抄（ops/qa-1210/設備與課程稽核.md T1）。
// 年級範圍取自業主傳單上該類各課程的最低到最高年級。不寫價格、時數與師資學歷。
// 第四十八批（w3）：grades 拆成 from／to（數字，G5–G12 之間）與 label（中文寫國小國中高中的說法，英文寫 Grades x to y）。
// 2026-12-19：年級只在首屏的「課程 × 年級」圖出現一次，label 給螢幕閱讀器讀。
// 2026-12-23：四類的欄位一致：h2、p、link、photo（at＝裁切重心，tone＝調色，讓三張照片的光線成一組）、alt。
// 研究的 list 是四個步驟；其他三類的 kinds 是［分類, [[小圖, 名稱]…]］，圖在 src/brand/subjects/（tools/subject-render 算的），四組合起來是下面那兩列。
const groups = {
  zh: [
    {
      id: 'research', href: 'research', title: '研究與專題', grades: { from: 7, to: 11, label: '國一到高二' },
      line: '從讀文獻、做實驗，到把結果寫出來、講出來。',
      h2: '研究與專題',
      p: '從一個問題開始，|做完一項研究。',
      list: ['提問', '實驗', '分析', '發表'],
      photo: 'prog-roots-scene', alt: '戴手套的手用鑷子把小苗排在黑色墊子上，根系攤開',
      link: '看研究怎麼做',
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: '實驗課程', grades: { from: 5, to: 12, label: '小五到高三' },
      line: '在實驗室學操作、觀察和記錄。',
      h2: '實驗課程',
      p: '從基本功教起，|沒做過實驗也可以來。', // 2026-12-16（第四十批）：原為「在內湖自己的生物實驗室上課…」
      kinds: [['實驗課程', [['pipette', '操作'], ['microscope', '觀察'], ['notebook', '記錄']]]],
      link: '看實驗室', linkTo: '#lab', photo: 'prog-cabinet-back', at: '50% 50%', tone: 'saturate(.8) brightness(1.02)', alt: '從身後看，戴藍手套的學生在操作台裡用微量吸管，把液體加進小培養皿',
    },
    {
      // 2026-12-11（polish iGEM 用法第 1 條）：講學科競賽，獎項在升學與競賽成果頁；iGEM 不放這一段（它屬於研究與專題）
      id: 'clubs', href: 'admissions', hash: 'awards', title: '學術競賽', grades: { from: 7, to: 12, label: '國一到高三' },
      line: 'GEMS Clubs（學術競賽社團）：生物、物理、化學、經濟、數據科學。',
      h2: '學術競賽',
      p: 'GEMS Clubs：讀原文、|解難題、互相講解，|參加國際競賽。',
      kinds: [['學術競賽', [['helix', '生物'], ['cradle', '物理'], ['caffeine', '化學'], ['market', '經濟'], ['data', '數據科學']]]],
      link: '看學術競賽的獎項', photo: 'prog-calc-back', at: '50% 50%', tone: 'saturate(.88)', alt: '從身後看，學生坐在木桌前按計算機，手邊是寫著筆記的紙',
    },
    {
      id: 'tests', href: 'faq', title: '升學考試與學科', grades: { from: 6, to: 12, label: '小六到高三' },
      line: 'SAT、AP、IB，和國際課程的學科 GPA。',
      h2: '升學考試|與學科',
      p: '依申請需要與時程|安排順序，|一對一或小班上課。',
      kinds: [['標準考試', [['sat', 'SAT'], ['ap', 'AP'], ['ib', 'IB']]], ['國際課程 GPA', [['leaf', '生物'], ['flask', '化學'], ['prism', '物理'], ['ico', '數學'], ['book', '英文']]]],
      link: '看升學與競賽成果', linkTo: 'admissions',
      photo: 'prog-dusk-classroom', at: '58% 50%', tone: 'saturate(.85) brightness(1.12)', alt: '傍晚的教室，夕陽從窗外照進來，木桌上放著書本',
    },
  ],
  en: [
    {
      id: 'research', href: 'research', title: 'Research & projects', grades: { from: 7, to: 11, label: 'Grades 7 to 11' },
      line: 'Reading papers, running experiments, then writing up and presenting the results.',
      h2: 'Research & projects',
      p: 'Start with a question and see a research project through.',
      list: ['Ask', 'Experiment', 'Analyse', 'Present'],
      photo: 'prog-roots-scene', alt: 'A gloved hand laying out seedlings with tweezers on a black mat, their roots spread',
      link: 'See how research is done',
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: 'Lab courses', grades: { from: 5, to: 12, label: 'Grades 5 to 12' },
      line: 'Lab technique, observation and record-keeping.',
      h2: 'Lab courses',
      p: 'Taught from the basics. No lab experience needed.', // 2026-12-16 (batch 40): was 'our own biology lab in Neihu'
      kinds: [['Lab courses', [['pipette', 'Practise'], ['microscope', 'Observe'], ['notebook', 'Record']]]],
      link: 'See the lab', linkTo: '#lab', photo: 'prog-cabinet-back', at: '50% 50%', tone: 'saturate(.8) brightness(1.02)', alt: 'Seen from behind, a student in blue gloves pipettes liquid into small culture dishes inside a lab cabinet',
    },
    {
      id: 'clubs', href: 'admissions', hash: 'awards', title: 'Academic competitions', grades: { from: 7, to: 12, label: 'Grades 7 to 12' },
      line: 'GEMS Clubs: biology, physics, chemistry, economics and data science.',
      h2: 'Academic competitions',
      p: 'In GEMS Clubs, students read original texts, solve hard problems, explain ideas to each other and enter international competitions.',
      kinds: [['Academic competitions', [['helix', 'Biology'], ['cradle', 'Physics'], ['caffeine', 'Chemistry'], ['market', 'Economics'], ['data', 'Data science']]]],
      link: 'See academic competition awards', photo: 'prog-calc-back', at: '50% 50%', tone: 'saturate(.88)', alt: 'Seen from behind, a student at a wooden table uses a calculator beside a sheet of handwritten notes',
    },
    {
      id: 'tests', href: 'faq', title: 'Tests & school subjects', grades: { from: 6, to: 12, label: 'Grades 6 to 12' },
      line: 'SAT, AP and IB, and GPA in international curriculum subjects.',
      h2: 'Tests & school subjects',
      p: 'Planned around each student’s applications and timeline, one-to-one or in small groups.',
      kinds: [['Standardised tests', [['sat', 'SAT'], ['ap', 'AP'], ['ib', 'IB']]], ['International curriculum GPA', [['leaf', 'Biology'], ['flask', 'Chemistry'], ['prism', 'Physics'], ['ico', 'Math'], ['book', 'English']]]],
      link: 'See admissions and competition results', linkTo: 'admissions',
      photo: 'prog-dusk-classroom', at: '58% 50%', tone: 'saturate(.85) brightness(1.12)', alt: 'A classroom at dusk, low sun through the window, books on a wooden table',
    },
  ],
};

export default {
  zh: {
    meta: {
      title: '課程：研究專題、生物實驗、學術競賽與升學考試｜GEMS Academy',
      description: 'GEMS Academy 在台北內湖的課程分四類：研究與專題、實驗課程、學術競賽、升學考試與學科，適合小五到高三（G5–G12）。',
    },
    hero: {
      kicker: '培訓課程・G5–G12',
      // 2026-12-16（第四十批，對齊 Lika WEB-005 第 6 點）：四類份量平均；原為「四類課程，|研究放在中間」「研究與專題是重心。…」
      h1: '四類課程，|依孩子的年級|和方向選',
    },
    // 2026-12-11（升學機構的好做法 G2）：三格只由上面四類的年級範圍推出（研究與專題 G7–G11、實驗課程 G5–G12、
    // 學科競賽 G7–G12、升學考試與學科 G6–G12），加上 faq/ 已寫的「每年組隊參加 iGEM 高中組」。不寫越早越好、來不及。
    // 第七十九批（2026-12-18）：頁首的四行說明、四顆跳轉鈕、依年級的三段文字講同一件事，合成一張「課程 × 年級」圖
    map: { label: '各年級可以選的課程', stages: [['國小', 2], ['國中', 3], ['高中', 3]] },
    close: {
      h2: '不確定|從哪一類開始？',
      p: '先說說孩子|現在的年級和興趣。',
    },
    groups: groups.zh,
  },
  en: {
    meta: {
      title: 'Programmes: research projects, lab courses, competitions and tests | GEMS Academy',
      description: 'Four kinds of programme for Grades 5 to 12 in Neihu, Taipei: research projects, lab courses, academic competitions, and tests and school subjects.',
    },
    hero: {
      kicker: 'Programmes · Grades 5–12',
      // 2026-12-16 (batch 40, Lika's WEB-005 item 6): the four weigh the same; was '…, with research at the centre' / 'Research and projects are the centre. …'
      h1: 'Four kinds of programme, chosen by grade and interests',
    },
    map: { label: 'Programmes by grade', stages: [['Primary', 2], ['Junior high', 3], ['Senior high', 3]] },
    close: {
      // 第四十一批：h2 最寬約 9.5em（1440 時 484px），「Not sure which programme」放不進一行，改成用不斷行空格讓「to start with?」不拆開、不會剩「with?」一個字
      h2: 'Not sure which programme to\u00a0start\u00a0with?',
      p: 'Tell us what grade your child is in and what they enjoy.',
    },
    groups: groups.en,
  },
};
