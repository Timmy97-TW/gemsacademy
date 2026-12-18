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
      p: '從一個問題出發，做完一個完整的研究。',
      steps: [['ask', '提問'], ['lab', '實驗'], ['data', '分析'], ['present', '發表']], flow: true,
      link: '看研究怎麼做', photo: 'plantlets-hand', alt: '一隻手拿著培養皿，裡面是剛發芽的幼苗',
      more: [['class-board-talk', '小教室裡，老師站在白板前講解，學生圍著桌子聽'], ['bench-live-data', '實驗桌上的筆電顯示即時數據，旁邊是接好的儀器'], ['poster-practice', '學生站在海報前練習講解，其他人坐著聽']],
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: '實驗課程', grades: { from: 5, to: 12, label: '小五到高三' },
      line: '進實驗室，先把手上的功夫練穩。',
      h2: '實驗課程',
      p: '在大學等級的科研實驗室上課，先把基本功練穩。', // 2026-12-16（第四十批）：原為「在內湖自己的生物實驗室上課…」
      steps: [['hand', '操作'], ['look', '觀察'], ['note', '記錄']],
      link: '先和我們談一次', linkTo: 'enquire', photo: 'lab-wide-work', alt: '實驗室裡，穿實驗衣的人在實驗桌旁各自操作',
      more: [['lab-plate-draw', '戴著手套的手用玻璃棒在培養皿上塗開菌液'], ['lab-plate-clover', '培養皿上長出一片發著綠光的四葉幸運草'], ['lab-plate-colors', '培養皿上綠色、黃色與橘色的螢光線條']],
      cap: '用會發螢光的菌在培養皿上作畫。',
    },
    {
      // 2026-12-11（polish iGEM 用法第 1 條）：講學科競賽，獎項在升學與競賽成果頁；iGEM 不放這一段（它屬於研究與專題）
      id: 'clubs', href: 'admissions', hash: 'awards', title: '學科競賽', grades: { from: 7, to: 12, label: '國一到高三' },
      line: 'GEMS Clubs（學科競賽社團）：在一個學科裡走深。',
      h2: '學科競賽',
      p: 'GEMS Clubs：讀原文、解難題、互相講解，參加國際競賽。',
      subjects: [['bio', '生物'], ['phy', '物理'], ['chem', '化學'], ['econ', '經濟']],
      link: '看學科競賽的獎項', photo: 'board-pair-backs', alt: '兩個人的背影站在白板前一起推敲，一人拿著白板筆',
    },
    {
      id: 'tests', href: 'faq', title: '升學考試與學科', grades: { from: 6, to: 12, label: '小六到高三' },
      line: '申請要過的考試，和學校的課內。',
      h2: '升學考試與學科',
      p: '依申請需要與時程，安排學科與考試的順序。',
      steps: [['book', '國際課程學科'], ['check', '申請測驗'], ['group', '一對一或小班']],
      photo: 'small-class-table', alt: '小教室裡，五位學生圍著一張木桌上課，前方是白板和螢幕',
      more: [['class-long-table', '教室裡，學生沿著長桌讀書，老師坐在前面']],
    },
  ],
  en: [
    {
      id: 'research', href: 'research', title: 'Research & projects', grades: { from: 7, to: 11, label: 'Grades 7 to 11' },
      line: 'From reading papers and bench work to writing up the results and presenting them.',
      h2: 'Research & projects',
      p: 'Start from a question and complete a full research project.',
      steps: [['ask', 'Ask'], ['lab', 'Experiment'], ['data', 'Analyse'], ['present', 'Present']], flow: true,
      link: 'See how research is done', photo: 'plantlets-hand', alt: 'A hand holding a culture dish with newly sprouted seedlings',
      more: [['class-board-talk', 'A teacher explaining at a whiteboard, students listening around the table'], ['bench-live-data', 'A laptop showing live data on a bench beside connected instruments'], ['poster-practice', 'A student practising a poster talk while others sit and listen']],
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: 'Lab courses', grades: { from: 5, to: 12, label: 'Grades 5 to 12' },
      line: 'Into the lab, starting with steady hands and sound basics.',
      h2: 'Lab courses',
      p: 'Taught in a university-level research lab, where the basics come first.', // 2026-12-16 (batch 40): was 'our own biology lab in Neihu'
      steps: [['hand', 'Handle'], ['look', 'Observe'], ['note', 'Record']],
      link: 'Talk with us first', linkTo: 'enquire', photo: 'lab-wide-work', alt: 'People in lab coats working along a lab bench',
      more: [['lab-plate-draw', 'Gloved hands spreading a culture over a dish with a glass rod'], ['lab-plate-clover', 'A four-leaf clover glowing green on a culture dish'], ['lab-plate-colors', 'Green, yellow and orange fluorescent lines on a culture dish']],
      cap: 'Drawings on culture dishes, made with bacteria that glow.',
    },
    {
      id: 'clubs', href: 'admissions', hash: 'awards', title: 'Academic competitions', grades: { from: 7, to: 12, label: 'Grades 7 to 12' },
      line: 'GEMS Clubs: going deep in one subject.',
      h2: 'Academic competitions',
      p: 'GEMS Clubs: original texts, hard problems, explaining to each other, and international competitions.',
      subjects: [['bio', 'Biology'], ['phy', 'Physics'], ['chem', 'Chemistry'], ['econ', 'Economics']],
      link: 'Awards in subject competitions', photo: 'board-pair-backs', alt: 'Two people seen from behind at a whiteboard, working something out together, one holding a marker',
    },
    {
      id: 'tests', href: 'faq', title: 'Tests & school subjects', grades: { from: 6, to: 12, label: 'Grades 6 to 12' },
      line: 'The tests university applications require, and school subjects.',
      h2: 'Tests & school subjects',
      p: 'Subjects and tests, ordered around each student’s applications and timeline.',
      steps: [['book', 'International curricula'], ['check', 'Application tests'], ['group', 'One-to-one or small group']],
      photo: 'small-class-table', alt: 'Five students around a wooden table in a small classroom, a whiteboard and a screen at the front',
      more: [['class-long-table', 'Students reading along a long classroom table, the teacher seated at the front']],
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
    },
    // 2026-12-11（升學機構的好做法 G2）：三格只由上面四類的年級範圍推出（研究與專題 G7–G11、實驗課程 G5–G12、
    // 學科競賽 G7–G12、升學考試與學科 G6–G12），加上 faq/ 已寫的「每年組隊參加 iGEM 高中組」。不寫越早越好、來不及。
    // 第七十九批（2026-12-18）：頁首的四行說明、四顆跳轉鈕、依年級的三段文字講同一件事，合成一張「課程 × 年級」圖
    map: { label: '各年級可以選的課程', stages: [['國小', 2], ['國中', 3], ['高中', 3]] },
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
    },
    map: { label: 'Programmes by grade', stages: [['Primary', 2], ['Junior high', 3], ['Senior high', 3]] },
    gradesLabel: '',
    close: {
      // 第四十一批：h2 最寬約 9.5em（1440 時 484px），「Not sure which programme」放不進一行，改成用不斷行空格讓「to start with?」不拆開、不會剩「with?」一個字
      h2: 'Not sure which programme to\u00a0start\u00a0with?',
      p: 'Tell us what grade your child is in and what they enjoy.',
    },
    groups: groups.en,
  },
};
