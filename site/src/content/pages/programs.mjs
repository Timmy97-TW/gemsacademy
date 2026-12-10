// 培訓課程（/programs/）。只列四大類：類別名稱、一句類別層級的說明、整類的年級範圍與配圖；選單的四欄也讀這一份。
// 2026-12-10 使用者裁示：不列個別課程名稱、各自年級與說明，避免同行照抄（ops/qa-1210/設備與課程稽核.md T1）。
// 年級範圍取自業主傳單上該類各課程的最低到最高年級。不寫價格、時數與師資學歷。
const groups = {
  zh: [
    {
      id: 'research', href: 'research', title: '研究與專題', grades: 'G7–G11',
      line: '從讀文獻、做實驗，到寫成論文投稿。',
      h2: '研究與專題',
      p: 'GEMS 的重心。學生從自己的問題出發，學方法、進實驗室、分析數據，最後把結果寫出來、講出來。',
      link: '看研究怎麼做', photo: 'seedling-transplant', alt: '兩隻手用鑷子把幼苗移進水耕盒',
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: '實驗課程', grades: 'G5–G12',
      line: '進實驗室，先把手上的功夫練穩。',
      h2: '實驗課程',
      p: '在內湖自己的生物實驗室上課，先把基本功練穩。',
      link: '預約諮詢', linkTo: 'enquire', photo: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上',
    },
    {
      id: 'clubs', href: 'clubs', title: '學科競賽', grades: 'G7–G12',
      line: 'GEMS Clubs：在一個學科裡走深。',
      h2: '學科競賽',
      p: 'GEMS Clubs 給對單一學科著迷的學生：一小群人往課本後面走，再到國際的場合上比一次。',
      link: '看 GEMS Clubs', photo: 'notebook-page', alt: '一隻手拿筆，在寫滿的方格記錄本上繼續寫',
    },
    {
      id: 'tests', href: 'courses', title: '升學考試與學科', grades: 'G6–G12',
      line: '申請要過的考試，和學校的課內。',
      h2: '升學考試與學科',
      p: '申請路上要考的試，和學校裡正在修的科目。一對一或小班。',
      link: '看升學考試與學科', photo: 'classroom-lecture', alt: '大教室上課中，學生坐在木桌前',
    },
  ],
  en: [
    {
      id: 'research', href: 'research', title: 'Research & projects', grades: 'G7–G11',
      line: 'From reading papers and bench work to a submitted manuscript.',
      h2: 'Research & projects',
      p: 'The centre of GEMS. Students start from a question of their own, learn the methods, work in the lab, analyse the data, then write it up and present it.',
      link: 'See how research is done', photo: 'seedling-transplant', alt: 'Two hands moving a seedling into a hydroponic box with tweezers',
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: 'Lab courses', grades: 'G5–G12',
      line: 'Into the lab: get the hands steady first.',
      h2: 'Lab courses',
      p: 'Taught in our own biology lab in Neihu, where the basics come first.',
      link: 'Book a consultation', linkTo: 'enquire', photo: 'pipette-hands', alt: 'Gloved hands spotting a sample onto test paper with a micropipette',
    },
    {
      id: 'clubs', href: 'clubs', title: 'Academic competitions', grades: 'G7–G12',
      line: 'GEMS Clubs: going deep in one subject.',
      h2: 'Academic competitions',
      p: 'GEMS Clubs are for students caught by a single subject: a small group goes past the textbook, then competes once on an international stage.',
      link: 'See GEMS Clubs', photo: 'notebook-page', alt: 'A hand writing in a full grid-paper notebook',
    },
    {
      id: 'tests', href: 'courses', title: 'Tests & school subjects', grades: 'G6–G12',
      line: 'The tests an application asks for, and schoolwork.',
      h2: 'Tests & school subjects',
      p: 'The tests on the way to an application, and the subjects a student is taking at school now. One-to-one or small group.',
      link: 'See tests & subjects', photo: 'classroom-lecture', alt: 'A class in session in the large classroom, students at wooden desks',
    },
  ],
};

export default {
  zh: {
    meta: {
      title: '培訓課程｜GEMS Academy',
      description: 'GEMS Academy 的課程分四類：研究與專題、實驗課程、學科競賽、升學考試與學科，各類適合的年級都列在這一頁。',
    },
    hero: {
      kicker: '培訓課程・G5–G12',
      h1: '四類課程，|研究放在中間',
      lead: '研究與專題是重心。|實驗課把手練穩，|學科競賽讓一科走深，|考試與課內我們也一起顧。',
      foot: '從哪裡開始，諮詢時依孩子的情況一起看。',
    },
    gradesLabel: '適合年級',
    close: {
      h2: '不確定|從哪一類開始？',
      p: '先說說孩子|現在的年級和興趣。',
    },
    groups: groups.zh,
  },
  en: {
    meta: {
      title: 'Programs | GEMS Academy',
      description: 'GEMS Academy teaches in four groups: research and projects, lab courses, academic competitions, and tests and school subjects, each listed with the grades it is for.',
    },
    hero: {
      kicker: 'Programs · G5–G12',
      h1: 'Four groups, with research in the middle',
      lead: 'Research and projects are the centre. Lab courses steady the hands, competitions take one subject deep, and we look after tests and schoolwork too.',
      foot: 'Where to begin, we work out with you.',
    },
    gradesLabel: 'Grades',
    close: {
      h2: 'Not sure which group to start with?',
      p: 'Tell us your child’s grade and what they enjoy.',
    },
    groups: groups.en,
  },
};
