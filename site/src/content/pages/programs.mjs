// 培訓課程（/programs/）。只列四大類：類別名稱、一句類別層級的說明、整類的年級範圍與配圖；選單的四欄也讀這一份。
// 2026-12-10 使用者裁示：不列個別課程名稱、各自年級與說明，避免同行照抄（ops/qa-1210/設備與課程稽核.md T1）。
// 年級範圍取自業主傳單上該類各課程的最低到最高年級。不寫價格、時數與師資學歷。
// 第四十八批（w3）：grades 拆成 from／to（數字，G5–G12 之間）與 label（中文寫國小國中高中的說法，英文寫 Grades x to y）。
// 課程頁把 G{from}–G{to} 排成大的襯線字、label 放旁邊，底下一條 G5→G12 的刻度尺標出這一段（src/pages/programs.mjs）。
const groups = {
  zh: [
    {
      id: 'research', href: 'research', title: '研究與專題', grades: { from: 7, to: 11, label: '國一到高二' },
      line: '從讀文獻、做實驗，到把結果寫出來、講出來。',
      h2: '研究與專題',
      p: '從一個問題出發：學方法、進實驗室、分析數據，最後把結果寫出來、講出來。',
      link: '看研究怎麼做', photo: 'plantlets-hand', alt: '一隻手拿著培養皿，裡面是剛發芽的幼苗',
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: '實驗課程', grades: { from: 5, to: 12, label: '小五到高三' },
      line: '進實驗室，先把手上的功夫練穩。',
      h2: '實驗課程',
      p: '在大學等級的科研實驗室上課，先把基本功練穩。', // 2026-12-16（第四十批）：原為「在內湖自己的生物實驗室上課…」
      link: '先和我們談一次', linkTo: 'enquire', photo: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上',
    },
    {
      // 2026-12-11（polish iGEM 用法第 1 條）：講學科競賽，獎項在升學與競賽成果頁；iGEM 不放這一段（它屬於研究與專題）
      id: 'clubs', href: 'admissions', hash: 'awards', title: '學科競賽', grades: { from: 7, to: 12, label: '國一到高三' },
      line: 'GEMS Clubs（學科競賽社團）：在一個學科裡走深。',
      h2: '學科競賽',
      p: 'GEMS Clubs 給對一個學科特別著迷的學生。',
      facts: [
        { k: '走深', v: '讀原文、做難題，往課本後面走。' },
        { k: '有人一起', v: '對同一科著迷的同學彼此講解，講到清楚為止。' },
        { k: '上場', v: '到國際學科競賽比一次，收穫留在成長檔案裡。' },
      ],
      p2: '適合哪一個比賽，看孩子的學科、年級和程度，見面時一起看。學生在生物、物理、化學與經濟拿過的獎，列在升學與競賽成果頁。',
      link: '看學科競賽的獎項', photo: 'board-pair-backs', alt: '兩個人的背影站在白板前一起推敲，一人拿著白板筆',
    },
    {
      id: 'tests', href: 'faq', title: '升學考試與學科', grades: { from: 6, to: 12, label: '小六到高三' },
      line: '申請要過的考試，和學校的課內。',
      h2: '升學考試與學科',
      p: '國際課程的學科內容，和申請要用的測驗，一對一或小班。',
      facts: [
        { k: '為了申請', v: '每一項考試，都對著孩子要送出的申請準備。' },
        { k: '照時程排', v: '哪一項先考、哪一項晚一點，照申請時程排。' },
        { k: '放在一起', v: '研究、課內與考試在同一個地方，哪一科吃力，不必等成績單才發現。' },
      ],
      p2: '要上哪幾科、一週幾次，見面時依孩子的情況一起排。',
      link: '看常見問題', photo: 'class-lesson', alt: '大教室上課中，學生坐在木桌前的背影',
    },
  ],
  en: [
    {
      id: 'research', href: 'research', title: 'Research & projects', grades: { from: 7, to: 11, label: 'Grades 7 to 11' },
      line: 'From reading papers and bench work to writing up the results and presenting them.',
      h2: 'Research & projects',
      p: 'Start from a question, learn the methods, work in the lab, analyse the data, then write it up and present it.',
      link: 'See how research is done', photo: 'plantlets-hand', alt: 'A hand holding a culture dish with newly sprouted seedlings',
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: 'Lab courses', grades: { from: 5, to: 12, label: 'Grades 5 to 12' },
      line: 'Into the lab, starting with steady hands and sound basics.',
      h2: 'Lab courses',
      p: 'Taught in a university-level research lab, where the basics come first.', // 2026-12-16 (batch 40): was 'our own biology lab in Neihu'
      link: 'Talk with us first', linkTo: 'enquire', photo: 'pipette-hands', alt: 'Gloved hands spotting a sample onto test paper with a micropipette',
    },
    {
      id: 'clubs', href: 'admissions', hash: 'awards', title: 'Academic competitions', grades: { from: 7, to: 12, label: 'Grades 7 to 12' },
      line: 'GEMS Clubs: going deep in one subject.',
      h2: 'Academic competitions',
      p: 'GEMS Clubs are for students captivated by one subject.',
      facts: [
        { k: 'Depth', v: 'Hard problems, past the textbook.' },
        { k: 'Companions', v: 'Students who love the same subject explain it to each other until it is clear.' },
        { k: 'The stage', v: 'One international competition; what they bring back goes into their portfolio.' },
      ],
      p2: 'Which competition suits a student depends on the subject, their year and their level; we work that out when we meet. Awards students have won in biology, physics, chemistry and economics are listed on the admissions and competitions page.',
      link: 'Awards in subject competitions', photo: 'board-pair-backs', alt: 'Two people seen from behind at a whiteboard, working something out together, one holding a marker',
    },
    {
      id: 'tests', href: 'faq', title: 'Tests & school subjects', grades: { from: 6, to: 12, label: 'Grades 6 to 12' },
      line: 'The tests university applications require, and school subjects.',
      h2: 'Tests & school subjects',
      p: 'The subjects of the international curricula, and the tests university applications require, one-to-one or in small groups.',
      facts: [
        { k: 'For applying', v: 'Each test is prepared for the application the student will send.' },
        { k: 'In order', v: 'What to sit first and what can wait follows the application timeline.' },
        { k: 'In one place', v: 'With research, schoolwork and tests under one roof, a slipping subject shows up before the report card does.' },
      ],
      p2: 'When we meet, we’ll arrange which subjects and how many sessions a week.',
      link: 'Read the FAQ', photo: 'class-lesson', alt: 'A class in session in the large classroom, students at wooden desks seen from behind',
    },
  ],
};

export default {
  zh: {
    meta: {
      title: '課程：研究專題、生物實驗、學科競賽與升學考試｜GEMS Academy',
      description: 'GEMS Academy 在台北內湖的課程分四類：研究與專題、實驗課程、學科競賽、升學考試與學科，適合小五到高三（G5–G12），各類的年級都列在這一頁。',
    },
    hero: {
      kicker: '培訓課程・G5–G12',
      // 2026-12-16（第四十批，對齊 Lika WEB-005 第 6 點）：四類份量平均；原為「四類課程，|研究放在中間」「研究與專題是重心。…」
      h1: '四類課程，|依孩子的年級|和方向選',
      lead: '研究與專題從問題做到報告，|實驗課把手練穩，|學科競賽讓一科走深，|升學考試與學科顧好申請考試和課內。',
      foot: '從哪裡開始，諮詢時依孩子的情況一起看。',
    },
    // 2026-12-11（升學機構的好做法 G2）：三格只由上面四類的年級範圍推出（研究與專題 G7–G11、實驗課程 G5–G12、
    // 學科競賽 G7–G12、升學考試與學科 G6–G12），加上 faq/ 已寫的「每年組隊參加 iGEM 高中組」。不寫越早越好、來不及。
    stages: {
      h2: '孩子現在幾年級，可以從哪裡開始',
      items: [
        { k: '小五、小六', v: '從實驗課程開始，在實驗室把基本功練穩。小六起，也可以上升學考試與學科。', to: 'lab', link: '看實驗課程' },
        { k: '國中', v: '四類都可以：研究與專題、實驗課程、學科競賽，以及升學考試與學科。', to: 'research', link: '看研究與專題' },
        // 2026-12-11（polish iGEM 用法第 2 條）：高中生的起點帶到學科競賽和考試，不用 iGEM 回答
        { k: '高中', v: '四類都可以，研究與專題到高二。也可以在學科競賽裡專攻一科，或準備申請要用的考試。', to: 'clubs', link: '看學科競賽' },
      ],
    },
    gradesLabel: '適合年級',
    gradesTo: '到', gradesSep: '，', // 第四十八批：螢幕閱讀器讀「適合年級 G7 到 G12，國一到高三」
    close: {
      h2: '不確定|從哪一類開始？',
      p: '先說說孩子|現在的年級和興趣。',
    },
    groups: groups.zh,
  },
  en: {
    meta: {
      title: 'Programmes: research projects, lab courses, competitions and tests | GEMS Academy',
      description: 'GEMS Academy in Neihu, Taipei teaches students in Grades 5 to 12 four kinds of programme: research and projects, lab courses, academic competitions, and tests and school subjects, each listed with the grades it suits.',
    },
    hero: {
      kicker: 'Programmes · Grades 5–12',
      // 2026-12-16 (batch 40, Lika's WEB-005 item 6): the four weigh the same; was '…, with research at the centre' / 'Research and projects are the centre. …'
      h1: 'Four kinds of programme, chosen by grade and interests',
      lead: 'Research and projects take a question through to a presentation. Lab courses steady the hands, competitions take one subject deep, and tests and school subjects cover application tests and schoolwork.',
      foot: 'We’ll work out with you where to begin.',
    },
    stages: {
      h2: 'Where to start, by the grade your child is in',
      items: [
        { k: 'Grades 5–6', v: 'Lab courses come first, getting the basics steady in the lab. From Grade 6, tests and school subjects too.', to: 'lab', link: 'Lab courses' },
        { k: 'Grades 7–9', v: 'All four: research and projects, lab courses, academic competitions, and tests and school subjects.', to: 'research', link: 'Research & projects' },
        { k: 'Grades 10–12', v: 'All four, with research and projects running to Grade 11. A student can also specialise in one subject through academic competitions, or prepare for the tests applications require.', to: 'clubs', link: 'Academic competitions' },
      ],
    },
    gradesLabel: '',
    close: {
      // 第四十一批：h2 最寬約 9.5em（1440 時 484px），「Not sure which programme」放不進一行，改成用不斷行空格讓「to start with?」不拆開、不會剩「with?」一個字
      h2: 'Not sure which programme to\u00a0start\u00a0with?',
      p: 'Tell us what grade your child is in and what they enjoy.',
    },
    groups: groups.en,
  },
};
