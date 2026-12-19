// 加入我們（/join/）：給想帶學生做研究、上課、帶隊、做行政的人。
// 不寫待遇、條件、缺額、流程：業主沒有給。「|」是可以斷行的地方。
export default {
  zh: {
    title: '加入我們：研究員、課程老師、競賽帶隊老師、行政與升學輔導｜GEMS Academy',
    description: '想陪小五到高三的學生做研究、上課、準備國際競賽、規劃升學，或把課程與活動安排好，歡迎和台北內湖的 GEMS Academy 聊聊。',
    hero: {
      kicker: '加入我們',
      h1: '陪學生|把一件事|做完',
      lead: 'GEMS 的學生從小五到高三，|來自不同學校。|研究生、博士、退休教授，|或想投入教育的行政人才，|都歡迎和我們聊聊。',
      btn: '和我們聊聊',
      alt: '老師站在學生身後，看著學生在實驗櫃前操作，兩人都是背影。',
    },
    roles: {
      h2: '從您|喜歡做的事|開始',
      items: [
        { id: 'researcher', photo: 'join-hands-seedling', icon: 'lab', like: '喜歡待在實驗室', name: '研究員', line: '帶學生設計實驗、|看懂數據。', alt: '兩隻手用鑷子移植一株小苗，桌上是育苗盒。' },
        { id: 'teacher', photo: 'join-teacher-screen', icon: 'book', like: '喜歡把一個概念|講到懂', name: '課程老師', line: '規劃課程，|帶學生討論和動手做。', alt: '老師站在螢幕旁講解，學生坐著聽的背影。' },
        { id: 'coach', photo: 'join-team-backs', icon: 'medal', like: '喜歡陪一群人|準備一件大事', name: '競賽帶隊老師', line: '從選題到上台，|陪隊伍準備國際競賽。', alt: '一隊學生走進國際競賽會場的背影。' },
        { id: 'admin', photo: 'join-admissions-handshake', icon: 'tests', like: '喜歡把下一步|安排好', name: '行政與升學輔導', line: '安排課程與活動，|陪學生規劃升學。', alt: '兩隻手隔著木桌相握，桌上是筆電和文件。' },
      ],
    },
    work: {
      h2: '動手的是學生，|老師陪在旁邊',
      lead: '學生在大學等級的科研實驗室裡，|做自己的題目。',
      photo: { slug: 'join-whiteboard-back', alt: '學生在白板前畫圖的背影。' },
      student: '學生', teacher: '老師',
      steps: [
        { icon: 'ask', name: '提問', student: '找一個|想知道的問題', teacher: '一起讀文獻，|把題目縮到|做得完' },
        { icon: 'lab', name: '實驗', student: '穿上實驗衣，|自己動手', teacher: '示範步驟，|顧好安全' },
        { icon: 'data', name: '分析', student: '整理數據，|失敗也寫下來', teacher: '一起看結果，|討論下一步' },
        { icon: 'present', name: '發表', student: '寫成報告，|上台講給|別人聽', teacher: '陪著練習，|聽完給建議' },
      ],
    },
    hello: {
      h2: '和我們|打個招呼',
      lead: '選好之後，|複製右邊的訊息，|用\u00a0LINE\u00a0傳給我們。',
      leadPhone: '選好之後，|複製下面的訊息，|用\u00a0LINE\u00a0傳給我們。',
      role: '想做的事', who: '現在的身分',
      roles: [['researcher', '研究員'], ['teacher', '課程老師'], ['coach', '競賽帶隊老師'], ['admin', '行政與升學輔導'], ['unsure', '還不確定']],
      whos: [['grad', '研究生'], ['phd', '博士'], ['school', '學校老師'], ['retired', '退休教授'], ['office', '行政人員'], ['other', '其他']],
      msg: {
        hello: '您好，', who: '我是{w}，',
        whos: { grad: '研究生', phd: '博士', school: '學校老師', retired: '退休教授', office: '行政人員' },
        roles: { researcher: '研究員', teacher: '課程老師', coach: '競賽帶隊老師', admin: '行政與升學輔導' },
        want: '想了解 GEMS {list}的工作。', join: '、', last: '和',
        unsure: '還不確定適合做什麼，想先和 GEMS 聊聊。', none: '想了解加入 GEMS 的機會。',
      },
      local: '您的選擇只用來組這段文字，不會送出，也不會儲存。',
    },
  },
  en: {
    title: 'Join us: researchers, teachers, competition coaches, administration and admissions guidance | GEMS Academy',
    description: 'If you would like to guide Grade 5 to 12 students through research, teach, coach a competition team, guide their school applications or keep courses and events running, come and talk to GEMS Academy in Neihu, Taipei.',
    hero: {
      kicker: 'Join us',
      h1: 'Help a student see something through',
      lead: 'Our students are in Grades 5 to 12 and come from many different schools. Graduate students, PhDs, retired professors and administrators who care about education are all welcome to talk to us.',
      btn: 'Talk to us',
      alt: 'A teacher stands behind a student and watches them work at a laboratory cabinet, both seen from behind.',
    },
    roles: {
      h2: 'Start from what you enjoy',
      items: [
        { id: 'researcher', photo: 'join-hands-seedling', icon: 'lab', like: 'You like being in the lab', name: 'Researcher', line: 'Help students design experiments and read their data.', alt: 'Two hands move a seedling with tweezers over a tray of young plants.' },
        { id: 'teacher', photo: 'join-teacher-screen', icon: 'book', like: 'You like making an idea clear', name: 'Course teacher', line: 'Plan lessons, lead discussions and hands-on work.', alt: 'A teacher explains beside a screen while students listen, seen from behind.' },
        { id: 'coach', photo: 'join-team-backs', icon: 'medal', like: 'You like working towards a big day', name: 'Competition coach', line: 'Guide a team from its first idea to the stage.', alt: 'A team of students walks into an international competition venue, seen from behind.' },
        { id: 'admin', photo: 'join-admissions-handshake', icon: 'tests', like: 'You like planning the next step', name: 'Admin & admissions', line: 'Arrange courses and events, and help plan admissions.', alt: 'Two people shake hands across a wooden table with laptops and papers on it.' },
      ],
    },
    work: {
      h2: 'Students do the work,\nwith a teacher close by',
      lead: 'They work on their own topics in a university-level research laboratory.',
      photo: { slug: 'join-whiteboard-back', alt: 'A student draws on a whiteboard, seen from behind.' },
      student: 'Students', teacher: 'Teachers',
      steps: [
        { icon: 'ask', name: 'Ask', student: 'Find a question to answer', teacher: 'Read papers with them and narrow the topic' },
        { icon: 'lab', name: 'Experiment', student: 'Run the experiment themselves', teacher: 'Show the steps and keep everyone safe' },
        { icon: 'data', name: 'Analyse', student: 'Organise the data, failures included', teacher: 'Discuss the results and what to try next' },
        { icon: 'present', name: 'Present', student: 'Write a report and present it', teacher: 'Listen to rehearsals and advise' },
      ],
    },
    hello: {
      h2: 'Say hello',
      lead: 'Make your choices, copy the message on the right and send it to us on LINE.',
      leadPhone: 'Make your choices, copy the message below and send it to us on LINE.',
      role: 'What you would like to do', who: 'What you do now',
      roles: [['researcher', 'Researcher'], ['teacher', 'Course teacher'], ['coach', 'Competition coach'], ['admin', 'Admin & admissions'], ['unsure', 'Not sure yet']],
      whos: [['grad', 'Graduate student'], ['phd', 'PhD graduate'], ['school', 'School teacher'], ['retired', 'Retired professor'], ['office', 'Administrator'], ['other', 'Something else']],
      msg: {
        hello: 'Hello. ', who: 'I am {w}. ',
        whos: { grad: 'a graduate student', phd: 'a PhD graduate', school: 'a school teacher', retired: 'a retired professor', office: 'an administrator' },
        roles: { researcher: 'a researcher', teacher: 'a course teacher', coach: 'a competition coach', admin: 'an administrator and admissions adviser' },
        want: 'I would like to know more about working at GEMS as {list}.', join: ', ', last: ' or ',
        unsure: 'I am not sure which role would suit me and would like to talk first.', none: 'I would like to know more about joining GEMS.',
      },
      local: 'Your choices are only used to write this message. They are not sent or saved.',
    },
  },
};
