// 培訓課程（/programs/）。來源：業主 2026-12-10 給的家長傳單（22 項課程）。整理成四類，選單的四欄也讀這一份。
// 業主交代：升學考試歸成一類，可以寫出具體考試（AP Bio／Calc／Chem、SAT、TOEFL）；學術比賽不寫出名稱
// （SDGs、GEMS Clubs 底下的各項比賽都不列），只留類別。iGEM 有自己的一頁，照舊寫出來。
// 年級照傳單寫。不寫價格、時數與師資學歷。
const groups = {
  zh: [
    {
      id: 'research', href: 'research', title: '研究與專題',
      line: '從讀文獻、做實驗，到寫成論文投稿。',
      h2: '研究與專題',
      p: 'GEMS 的重心。學生從自己的問題出發，學方法、進實驗室、分析數據，最後把結果寫出來、講出來。',
      link: '看研究怎麼做', photo: 'whiteboard-system', alt: '白板上畫滿系統設計與研究流程',
      feature: {
        id: 'data-science', kicker: '全英文培訓・G8–G11',
        h3: 'GEMS 數據科學|培訓計畫',
        p: '我們期許學生能駕馭數據科學的力量，推進人類知識、改善生活，並對社會做出有意義的貢獻。',
        p2: '我們期望培育出的畢業生不只是技術者，更是充滿好奇心且嚴謹的科學家與創新者。',
        facts: [
          { k: '和研究結合', v: '這項計畫與 GEMS 的科學研究深度結合，學生有機會把所學的技能，直接用在科學與真實世界的難題上。' },
          { k: '適合誰', v: 'G8–G11。想超越標準課綱、想用數據解決真實問題的學生。' },
          { k: '授課語言', v: '全英文。' },
        ],
        link: '詢問 Data Science', photo: 'data-science-flyer',
        alt: 'GEMS Data Science Program 的英文簡介單張，標題是 The Language of the Future',
      },
      items: [
        { label: 'iGEM 合成生物研究', grades: 'G9–G11', note: '需面試。一整年的團隊研究，分 Wetlab、Drylab、Human Practices 與 Software。' },
        { label: 'Innovation Project', grades: 'G7–G9', note: '針對一個真實問題提出方案，做專案開發與實驗，再帶到校外發表。' },
        { label: 'Research Methods and Practice', grades: 'G8–G10', note: '研究方法與實踐：設計實驗，收集、整理與分析數據，完成一個迷你研究專案並展示成果。' },
        { label: 'Data Science 數據科學培訓計畫', grades: 'G8–G11', note: '全英文培訓。和 GEMS 的科學研究結合，把學到的技能用在真實的科學問題上。' },
        { label: '期刊發表', grades: 'G9–G11', note: '把做完的研究寫成論文，投稿到同儕審查的期刊。' },
      ],
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: '實驗課程',
      line: '進實驗室，先把手上的功夫練穩。',
      h2: '實驗課程',
      p: '在內湖自己的生物實驗室上課。理論和操作排在同一堂課裡，做完當天就寫記錄。',
      link: '預約諮詢', linkTo: 'enquire', photo: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上',
      items: [
        { label: 'Biology DNA 合成分子生物實驗', grades: 'G7–G12', note: '分子生物的實驗能力，理論與操作一起練。' },
        { label: 'Science Literature & Lab Report', grades: 'G7–G9', note: '學會讀科學論文，再透過實驗實作，寫出自己的 Science Essay。' },
        { label: 'Hands-on 實驗探索', grades: 'G4–G6', note: '從小接觸生物與化學實驗，先培養興趣。' },
      ],
    },
    {
      id: 'clubs', href: 'clubs', title: '學科競賽',
      line: 'GEMS Clubs：在一個學科裡走深。',
      h2: '學科競賽',
      p: 'GEMS Clubs 給對單一學科著迷的學生：一小群人往課本後面走，再到國際的場合上比一次。比賽名稱不寫在網站上，見面時依學科與年級談。',
      link: '看 GEMS Clubs', photo: 'notebook-page', alt: '一隻手拿筆，在寫滿的方格記錄本上繼續寫',
      items: [
        { label: 'Biology Club 生物', grades: 'G7–G12' },
        { label: 'Chemistry Club 化學', grades: 'G7–G12' },
        { label: 'Physics Club 物理', grades: 'G7–G12' },
        { label: 'Math Club 數學', grades: 'G7–G12' },
        { label: 'Humanity Club 人文', grades: 'G7–G12' },
        { label: 'Economics 經濟', grades: 'G7–G11', note: '團體競賽之外，同時修 AP Microeconomics 與 AP Macroeconomics。' },
      ],
    },
    {
      id: 'tests', href: 'courses', title: '升學考試與學科',
      line: '申請要過的考試，和學校的課內。',
      h2: '升學考試與學科',
      p: '申請路上要考的試，和學校裡正在修的科目。一對一或小團班，先做一次模考，再依程度分班。',
      link: '看升學考試與學科', photo: 'classroom-lecture', alt: '大教室上課中，學生坐在木桌前',
      items: [
        { label: 'AP／IB／IGCSE', grades: 'G8–G12', note: '各科皆可，例如 AP Biology、AP Chemistry、AP Calculus。一對一及小團班。' },
        { label: 'SAT・PSAT', grades: 'G8–G12', note: 'SAT English 與 SAT Math；免費模考一次，依程度分班。' },
        { label: 'TOEFL・IELTS', grades: 'G8–G12', note: '免費模考一次，依程度分班；一對一及小團班。' },
        { label: 'SSAT・ISEE', grades: 'G7–G9', note: '客製一對一與迷你班。' },
        { label: 'English Reading & Writing', grades: 'G6–G10', note: '分 Advanced 與 Fundamental 兩種程度。' },
        { label: '先修班／學期班', grades: 'G6–G11', note: 'Math、Science、Social Studies；一對一及小團班。' },
      ],
    },
  ],
  en: [
    {
      id: 'research', href: 'research', title: 'Research & projects',
      line: 'From reading papers and bench work to a submitted manuscript.',
      h2: 'Research & projects',
      p: 'The centre of GEMS. Students start from a question of their own, learn the methods, work in the lab, analyse the data, then write it up and present it.',
      link: 'See how research is done', photo: 'whiteboard-system', alt: 'A whiteboard covered in system design and research workflow',
      feature: {
        id: 'data-science', kicker: 'Taught in English · G8–G11',
        h3: 'GEMS Data Science Program',
        p: 'We want students to command the power of data science to advance human knowledge, improve lives, and make a meaningful contribution to society.',
        p2: 'The graduates we hope for are not only technicians, but curious and rigorous scientists and innovators.',
        facts: [
          { k: 'Tied to research', v: 'The program is closely joined to GEMS scientific research, so students can apply what they learn directly to scientific and real-world problems.' },
          { k: 'Who it is for', v: 'G8–G11. Students who want to go beyond the standard curriculum and solve real problems with data.' },
          { k: 'Language', v: 'English throughout.' },
        ],
        link: 'Ask about Data Science', photo: 'data-science-flyer',
        alt: 'The GEMS Data Science Program flyer, titled The Language of the Future',
      },
      items: [
        { label: 'iGEM synthetic biology research', grades: 'G9–G11', note: 'By interview. A year-long team project across Wetlab, Drylab, Human Practices and Software.' },
        { label: 'Innovation Project', grades: 'G7–G9', note: 'Propose a solution to a real problem, build and test it, then present it outside the academy.' },
        { label: 'Research Methods and Practice', grades: 'G8–G10', note: 'Design an experiment, collect, organise and analyse data, and finish a mini research project with a presentation.' },
        { label: 'Data Science Program', grades: 'G8–G11', note: 'Taught entirely in English. Tied to GEMS research, so the skills are used on real scientific problems.' },
        { label: 'Journal publication', grades: 'G9–G11', note: 'Write finished research up as a paper and submit it to a peer-reviewed journal.' },
      ],
    },
    {
      id: 'lab', href: 'programs', hash: 'lab', title: 'Lab courses',
      line: 'Into the lab: get the hands steady first.',
      h2: 'Lab courses',
      p: 'Taught in our own biology lab in Neihu. Theory and bench work share the same class, and the record is written the same day.',
      link: 'Book a consultation', linkTo: 'enquire', photo: 'pipette-hands', alt: 'Gloved hands spotting a sample onto test paper with a micropipette',
      items: [
        { label: 'Biology DNA: molecular biology lab', grades: 'G7–G12', note: 'Molecular biology bench skills, theory and practice together.' },
        { label: 'Science Literature & Lab Report', grades: 'G7–G9', note: 'Learn to read scientific papers, then write a science essay from hands-on experiments.' },
        { label: 'Hands-on experiments', grades: 'G4–G6', note: 'An early start with biology and chemistry experiments, to build interest.' },
      ],
    },
    {
      id: 'clubs', href: 'clubs', title: 'Academic competitions',
      line: 'GEMS Clubs: going deep in one subject.',
      h2: 'Academic competitions',
      p: 'GEMS Clubs are for students caught by a single subject: a small group goes past the textbook, then competes once on an international stage. We do not name competitions on the site; we talk it through by subject and grade when we meet.',
      link: 'See GEMS Clubs', photo: 'notebook-page', alt: 'A hand writing in a full grid-paper notebook',
      items: [
        { label: 'Biology Club', grades: 'G7–G12' },
        { label: 'Chemistry Club', grades: 'G7–G12' },
        { label: 'Physics Club', grades: 'G7–G12' },
        { label: 'Math Club', grades: 'G7–G12' },
        { label: 'Humanity Club', grades: 'G7–G12' },
        { label: 'Economics', grades: 'G7–G11', note: 'Team competition alongside AP Microeconomics and AP Macroeconomics.' },
      ],
    },
    {
      id: 'tests', href: 'courses', title: 'Tests & school subjects',
      line: 'The tests an application asks for, and schoolwork.',
      h2: 'Tests & school subjects',
      p: 'The tests on the way to an application, and the subjects a student is taking at school now. One-to-one or small group, with a mock test first and classes set by level.',
      link: 'See tests & subjects', photo: 'classroom-lecture', alt: 'A class in session in the large classroom, students at wooden desks',
      items: [
        { label: 'AP / IB / IGCSE', grades: 'G8–G12', note: 'All subjects, for example AP Biology, AP Chemistry and AP Calculus. One-to-one and small group.' },
        { label: 'SAT · PSAT', grades: 'G8–G12', note: 'SAT English and SAT Math; one free mock test, classes by level.' },
        { label: 'TOEFL · IELTS', grades: 'G8–G12', note: 'One free mock test, classes by level; one-to-one and small group.' },
        { label: 'SSAT · ISEE', grades: 'G7–G9', note: 'Custom one-to-one and mini classes.' },
        { label: 'English Reading & Writing', grades: 'G6–G10', note: 'Two levels: Advanced and Fundamental.' },
        { label: 'Pre-term and term classes', grades: 'G6–G11', note: 'Math, Science, Social Studies; one-to-one and small group.' },
      ],
    },
  ],
};

export default {
  zh: {
    meta: {
      title: '培訓課程｜GEMS Academy',
      description: 'GEMS Academy 的課程分四類：研究與專題、實驗課程、學科競賽、升學考試與學科。每一項適合的年級都列在這一頁。',
    },
    hero: {
      kicker: '培訓課程・G4–G12',
      h1: '四類課程，|研究放在中間',
      lead: '研究與專題是重心。|實驗課把手練穩，|學科競賽讓一科走深，|考試與課內我們也一起顧。',
      foot: '每一項後面是適合的年級。從哪裡開始，諮詢時依孩子的情況談。',
    },
    gradesLabel: '適合年級',
    close: {
      h2: '不確定|從哪一類開始？',
      p: '表單裡有「請給建議」的選項，|我們依年級一起排。',
    },
    groups: groups.zh,
  },
  en: {
    meta: {
      title: 'Programs | GEMS Academy',
      description: 'GEMS Academy teaches in four groups: research and projects, lab courses, academic competitions, and tests and school subjects. Each offering is listed with the grades it is for.',
    },
    hero: {
      kicker: 'Programs · G4–G12',
      h1: 'Four groups, with research in the middle',
      lead: 'Research and projects are the centre. Lab courses steady the hands, competitions take one subject deep, and we look after tests and schoolwork too.',
      foot: 'Each offering is followed by the grades it suits. Where to begin is something we work out with you.',
    },
    gradesLabel: 'Grades',
    close: {
      h2: 'Not sure which group to start with?',
      p: 'The form has a “please advise” option; we plan it by grade together.',
    },
    groups: groups.en,
  },
};
