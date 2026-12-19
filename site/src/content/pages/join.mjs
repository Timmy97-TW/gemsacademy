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
    together: {
      h2: '老師和學生，|一起動手',
      lead: '我們堅持實作。|接線路、做實驗、|看懂結果、上台報告，|每一樣都要真的會。',
      items: [
        { id: 'bench', slug: 'join-together-bench', cap: '做實驗', alt: '老師背對鏡頭坐在實驗桌旁，學生舉手調整玻璃管柱，後面兩位學生正在移液。' },
        { id: 'rehearse', slug: 'join-together-rehearse', cap: '練報告', alt: '三位學生背對鏡頭看著螢幕練習答題，老師在旁邊彎腰操作電腦。' },
        { id: 'wiring', slug: 'join-together-wiring', cap: '接線路', alt: '幾雙手圍著木桌接線路，中間的人戴著手套。' },
        { id: 'result', slug: 'join-together-result', cap: '看結果', alt: '老師坐著操作儀器，兩位學生站在身後一起看螢幕。' },
      ],
    },
    // 95 個單位＝合作紀錄頁的標誌牆（collaborate.mjs），那邊改了這裡要跟著改
    outside: {
      h2: '帶著問題，|走出實驗室',
      lead: '到田裡問農民，|去研討會請教教授，|也看公司怎麼做。|2021 到 2026 年，|請教與合作過 95 個單位。',
      main: { slug: 'join-out-paddy', alt: '稻田邊，農民提著竹籃向兩位學生說明。' },
      items: [
        { slug: 'join-out-vertical-farm', cap: '植物工廠', alt: '學生和老師站在植物工廠的走道上，看著整面種菜的層架。' },
        { slug: 'join-out-professor', cap: '國際研討會', alt: '研究海報前，一位教授背對鏡頭聽兩位學生說明。' },
      ],
    },
    team: {
      h2: '一個研究團隊，|同甘共苦',
      lead: '晚上趕實驗，|出國推器材，|等結果時一起緊張，|休息時一起切蛋糕。',
      items: [
        { slug: 'join-team-evening', alt: '晚上的實驗室，學生坐在實驗櫃前操作的背影。' },
        { slug: 'join-team-street', alt: '三位學生的背影，在巴黎街上推著裝器材的黑色箱子。' },
        { slug: 'join-team-reveal', at: '16% 50%', alt: '頒獎典禮的觀眾席上，一位學生高舉雙手，隊友跟著站起來。' },
        { slug: 'join-team-cake', at: '78% 50%', alt: '幾位學生端著點了蠟燭的蛋糕走進教室。' },
      ],
    },
    growth: {
      h2: '把數據問到底，|也把人放在心上',
      lead: '實驗記錄一筆一筆寫，|數據要經得起追問。|學生也走進國小教室，|教小朋友認識 DNA。',
      end: '我們做的是教育，|最想看到的是|學生長大。',
      main: { slug: 'join-human-class', alt: '國小教室裡，螢幕上是 DNA 的圖，一位小朋友背對鏡頭舉起手。' },
      small: { slug: 'join-depth-notebook', alt: '一隻戴手套的手，在厚厚的實驗記錄本上寫字。' },
    },
    // 刊登＝iGEM 頁 #publication；研討會與論壇＝合作紀錄頁、最新消息；反應器與光度計＝2025、2026 年 wiki 的 hardware
    lab: {
      h2: '大學等級的實驗室，|有人一起做研究',
      lead: '2025 年的題目，|已經做到發表。',
      main: { slug: 'join-lab-redlight', alt: '紅光下的實驗台，兩位穿實驗衣的人正在移液。' },
      items: [
        { slug: 'join-lab-wide', alt: '大實驗桌旁，老師伸手拿架上的東西，幾位學生正在做實驗。' },
        { slug: 'join-lab-incubator', at: '50% 14%', alt: '老師的背影，正在培養箱前調整裡面的反應器。' },
      ],
      facts: [
        { k: '寫成論文', v: '2025 年的題目，|學生與老師|補做近半年的實驗，|刊登於國際期刊\u00a0|Frontiers in Systems\u00a0Biology。' },
        { k: '和同行交流', v: '在中興大學的|國際研討會發表海報，|也和綠媒體|合辦公開論壇。' },
        { k: '自己做儀器', v: '實驗要用的|生物反應器和光度計，|團隊自己設計、組裝。' },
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
    together: {
      h2: 'Teachers and students, hands on together',
      lead: 'We insist on practical work. Wiring, experiments, reading results, presenting: students learn to do each one properly.',
      items: [
        { id: 'bench', slug: 'join-together-bench', cap: 'Experimenting', alt: 'A teacher, seen from behind, sits at the bench while a student adjusts a glass column and two others pipette.' },
        { id: 'rehearse', slug: 'join-together-rehearse', cap: 'Rehearsing', alt: 'Three students, seen from behind, practise answering questions in front of a screen while a teacher works the laptop.' },
        { id: 'wiring', slug: 'join-together-wiring', cap: 'Wiring', alt: 'Several pairs of hands wire up a circuit on a wooden table.' },
        { id: 'result', slug: 'join-together-result', cap: 'Reading results', alt: 'A teacher operates an instrument while two students stand behind and watch the screen.' },
      ],
    },
    outside: {
      h2: 'Taking questions outside the lab',
      lead: 'We ask farmers in their fields, professors at symposia and companies at their sites. From 2021 to 2026 we consulted or worked with 95 organisations.',
      main: { slug: 'join-out-paddy', alt: 'Beside a rice field, a farmer with a basket talks to two students.' },
      items: [
        { slug: 'join-out-vertical-farm', cap: 'A vertical farm', alt: 'Students and teachers look up at a wall of growing shelves in a vertical farm.' },
        { slug: 'join-out-professor', cap: 'An international symposium', alt: 'A professor, seen from behind, listens to two students in front of their research poster.' },
      ],
    },
    team: {
      h2: 'One research team, through all of it',
      lead: 'We finish experiments in the evening, push equipment through a foreign city, wait for results together and share cake in the break.',
      items: [
        { slug: 'join-team-evening', alt: 'A student, seen from behind, works at a laboratory cabinet in the evening.' },
        { slug: 'join-team-street', alt: 'Three students, seen from behind, push a black equipment case along a street in Paris.' },
        { slug: 'join-team-reveal', at: '16% 50%', alt: 'In the audience at an awards ceremony, a student raises both arms and teammates stand up.' },
        { slug: 'join-team-cake', at: '78% 50%', alt: 'Students carry a cake with lit candles into the classroom.' },
      ],
    },
    growth: {
      h2: 'Question the data, and keep people in mind',
      lead: 'Lab notes are written line by line, and data has to stand up to questions. Students also go into primary schools to teach children about DNA.',
      end: 'Education is what we do. What we most want to see is students growing up.',
      main: { slug: 'join-human-class', alt: 'In a primary school classroom, a child seen from behind raises a hand. The screen shows a drawing of DNA.' },
      small: { slug: 'join-depth-notebook', alt: 'A gloved hand writes in a thick laboratory notebook.' },
    },
    lab: {
      h2: 'A university-level lab, and people to do research with',
      lead: 'Our 2025 project has already been published.',
      main: { slug: 'join-lab-redlight', alt: 'Two people in lab coats pipette at a bench under red light.' },
      items: [
        { slug: 'join-lab-wide', alt: 'Around a large bench, a teacher reaches for a shelf while students run experiments.' },
        { slug: 'join-lab-incubator', at: '50% 14%', alt: 'A teacher, seen from behind, adjusts a reactor inside an incubator.' },
      ],
      facts: [
        { k: 'Publishing', v: 'Students and teachers added nearly six months of experiments to the 2025 project, published in Frontiers in Systems\u00a0Biology.' },
        { k: 'Meeting other researchers', v: 'We presented a poster at an international symposium at National Chung Hsing University and co-hosted a public forum with Green Media.' },
        { k: 'Building instruments', v: 'The team designs and assembles the bioreactors and photometers its experiments need.' },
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
