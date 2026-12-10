// 給學校老師：學生做的教材（/teachers/）。2026-12-11 新增（提案 ops/scout/提案.md 的 S2）。
// 這一頁列的是歷年 iGEM 隊伍做給外面學校用的東西，不是 GEMS 自己的課程。
//
// 來源與查核：ops/home/teachers-來源.md。每一個連結 2026-12-11 都實際抓過，回應正常才列。
//   年段、頁數、語言只寫 wiki 自己標的；wiki 沒標的不寫。
//   沒有列的：2021 年的科普簡報（舊網域擋程式抓取，這次沒辦法確認檔案）、2024 年的三套桌遊（那一年的分頁網址
//   開不起來，沒有可以直接下載的檔案）、2025 年的 itch.io 遊戲頁（網址含學生姓名）。
//   「用過的地方」只引用本站 outreach/ 已經寫的句子，數字不另外算。
// 檔案都留在 iGEM 的 wiki 上，本站不另存。
const W = (y, p = '') => `https://${y}.igem.wiki/gems-taiwan/${p}`;
const S = p => `https://static.igem.wiki/teams/${p}`;
const M26 = f => S(`6072/wiki/education/materials/${f}`);
const E25 = f => S(`5729/educationwiki/${f}`);
const H24 = f => S(`5066/human-practice/${f}`);
const SW26 = p => `https://2026.igem.wiki/software/gems-taiwan/engagement/${p}/`;

// 每一筆：y 年份、lv 年段（el 國小、jh 國中、hs 高中、all 不分）、t 中英各一組 [名稱, 一句話]、
// f 檔案 [[中文名, 英文名, 網址, 類型]]，類型 pdf 是直接下載的檔案，web 是打開就能用的網頁，page 是 wiki 上的說明頁。
// 第五欄是語言：zh 中文、en 英文、zhen 中英、zhenja 中英日、pic 圖卡（只有字母或圖，沒有成段的字）、see 查不出來，標「語言見原頁」。
// 語言怎麼判斷：2026 年的檔案 wiki 有標的照 wiki；其餘是 2026-12-11 把每個 PDF 的第一頁轉成圖看過、網頁讀內文判斷的。
const GROUPS = [
  {
    id: 'lessons',
    items: [
      { y: '2026', lv: 'el', t: [['植物怎麼撐過逆境', '給四到六年級的一堂互動課，上過三所國小，每上完一場就改一次。'], ['How plants get through stress', 'An interactive lesson for grades four to six, taught at three primary schools and revised after each one.']],
        f: [['教案（3 頁）', 'Lesson plan (3 pages)', M26('releaf-elementary-lesson-plan-education.pdf'), 'pdf', 'en'], ['投影片（47 張）', 'Slides (47)', M26('releaf-elementary-lesson-slides-education.pdf'), 'pdf', 'zhen']] },
      { y: '2026', lv: 'jh', t: [['光合作用、氣候變遷與合成生物學', '給國中的一堂課，裡面有辯論和一套卡牌。'], ['Photosynthesis, climate change and synthetic biology', 'A junior high lesson with a debate and a card game in it.']],
        f: [['教案（5 頁）', 'Lesson plan (5 pages)', M26('releaf-junior-high-lesson-plan-education.pdf'), 'pdf', 'zh'], ['投影片（73 張）', 'Slides (73)', M26('releaf-junior-high-lesson-slides-education.pdf'), 'pdf', 'zhen']] },
      { y: '2026', lv: 'hs', t: [['作物遇到的兩種逆境', '給高中的一堂課，講環境造成的逆境和生物造成的逆境。'], ['Two kinds of stress on crops', 'A high-school lesson on stress from the environment and stress from living things.']],
        f: [['教案（2 頁）', 'Lesson plan (2 pages)', M26('releaf-high-school-lesson-plan-education.pdf'), 'pdf', 'en'], ['投影片（47 張）', 'Slides (47)', M26('releaf-high-school-lesson-slides-v2-education.pdf'), 'pdf', 'zhen']] },
      { y: '2025', lv: 'el', t: [['塑膠和舊衣服去了哪裡', '給 9 到 12 歲的工作坊，講塑膠和紡織廢棄物怎麼被分解。'], ['Where plastic and old clothes go', 'A workshop for ages 9 to 12 on how plastic and textile waste can be broken down.']],
        f: [['教案', 'Lesson plan', E25('gems-taiwan-elementary-school-teaching-plan-eng.pdf'), 'pdf', 'en'], ['投影片', 'Slides', E25('gems-elementary-slides.pdf'), 'pdf', 'zh']] },
      { y: '2025', lv: 'jh', t: [['紡織廢棄物與合成生物學', '給國中的一堂課，從全球的舊衣問題講起。'], ['Textile waste and synthetic biology', 'A junior high lesson that starts from the world’s discarded clothing.']],
        f: [['教案', 'Lesson plan', E25('gems-taiwan-junior-high-school-lesson-plan-eng.pdf'), 'pdf', 'en'], ['投影片', 'Slides', E25('gems-taiwan-junior-high-school-educationnewest.pdf'), 'pdf', 'zhen']] },
      { y: '2025', lv: 'hs', t: [['把科學接到真實的問題上', '給高中的一堂課，和大學生一起準備。'], ['Science applied to a real problem', 'A high-school lesson, prepared together with university students.']],
        f: [['教案', 'Lesson plan', E25('gems-taiwan-high-school-teaching-plan-eng.pdf'), 'pdf', 'en'], ['投影片', 'Slides', E25('igem-high-school-education.pdf'), 'pdf', 'zhen']] },
      { y: '2024', lv: 'el', t: [['登革熱、怎麼預防，還有基因是什麼', '那一年的隊伍寫給國小的教案。'], ['Dengue, how to prevent it, and what genes are', 'A plan that year’s team wrote for primary school.']],
        f: [['教案', 'Lesson plan', H24('elementary-lesson-plan.pdf'), 'pdf', 'zhen']] },
      { y: '2022', lv: 'all', t: [['香蕉黃葉病的科普簡報', '同一套簡報做了中文和英文兩個版本，放在那一年的教育頁。'], ['Slides on Panama disease', 'One deck in Chinese and in English, on that year’s education page.']],
        f: [['教育頁', 'Education page', W(2022, 'education'), 'page', 'zhen']] },
    ],
  },
  {
    id: 'games',
    items: [
      { y: '2026', lv: 'el', t: [['國小版卡牌', '配對鹼基的卡牌，搭配國小那一堂課用。'], ['Card game, primary version', 'A base-pairing card game that goes with the primary lesson.']],
        f: [['卡牌（8 頁）', 'Cards (8 pages)', M26('releaf-elementary-atcg-card-game-education.pdf'), 'pdf', 'pic']] },
      { y: '2026', lv: 'jh', t: [['國中版卡牌', '感測器和胜肽怎麼回應氣候逆境，做成一套牌。'], ['Card game, junior high version', 'How sensors and peptides answer climate stress, as a deck of cards.']],
        f: [['卡牌（14 頁）', 'Cards (14 pages)', M26('releaf-junior-high-card-game-education.pdf'), 'pdf', 'zh']] },
      { y: '2025', lv: 'all', t: [['卡牌 ATCG Match', '配對鹼基，顏色也要對上。規則書和牌面分開兩個檔。'], ['ATCG Match, a card game', 'Match the bases, and the colours too. The rulebook and the cards are separate files.']],
        f: [['規則書', 'Rulebook', E25('card-game-rulebook.pdf'), 'pdf', 'en'], ['牌面', 'Cards', E25('cards.pdf'), 'pdf', 'pic']] },
      { y: '2025', lv: 'all', t: [['桌遊 Genetic Match', '把麻將的規則改成一套認識合成生物學的桌遊。'], ['Genetic Match, a board game', 'The rules of Mahjong turned into a game about synthetic biology.']],
        f: [['遊戲頁', 'Game page', W(2025, 'game'), 'page', 'en']] },
      { y: '2024', lv: 'all', t: [['英文單字卡', '講登革熱時會用到的英文單字，做成一套卡。'], ['English vocabulary cards', 'The English words that come up when dengue is explained, as a set of cards.']],
        f: [['單字卡', 'Cards', H24('kindergaten-education-cards-compressed.pdf'), 'pdf', 'en']] },
    ],
  },
  {
    id: 'online',
    items: [
      { y: '2026', lv: 'all', t: [['植物逆境模擬器', '調整環境條件，看一株植物一天一天怎麼長；可以把幾種逆境疊在一起。'], ['Plant stress simulator', 'Change the conditions and watch a plant grow day by day; several stresses can be combined.']],
        f: [['打開模擬器', 'Open the simulator', SW26('plant-stress-simulator'), 'web', 'en']] },
      { y: '2026', lv: 'all', t: [['ReLEAFamon vs Distressamon', '植物怎麼回應逆境，做成一款線上對戰遊戲。'], ['ReLEAFamon vs Distressamon', 'How plants answer stress, as an online battle game.']],
        f: [['打開遊戲', 'Open the game', SW26('releafamon-vs-distressamon'), 'web', 'en']] },
      { y: '2026', lv: 'all', t: [['CropShield', '守住生物反應器的小遊戲，手機和電腦都能玩。'], ['CropShield', 'Defend the bioreactor. It plays on a phone or a computer.']],
        f: [['打開遊戲', 'Open the game', W(2026, 'education-website-games-cropshield-final'), 'web', 'en']] },
      { y: '2026', lv: 'all', t: [['教育網站', '2026 年的教案、投影片、卡牌和遊戲集中在這一個網站。'], ['The education website', 'The 2026 lesson plans, slides, card games and online games in one place.']],
        f: [['打開網站', 'Open the site', W(2026, 'education-website'), 'web', 'en']] },
      { y: '2025', lv: 'all', t: [['四款數位遊戲', '酵素配對、分解點擊、裁切與分類四款小遊戲。'], ['Four digital games', 'Enzyme matching, degradation clicking, cutting and sorting.']],
        f: [['遊戲頁', 'Game page', W(2025, 'game'), 'page', 'en']] },
    ],
  },
  {
    id: 'reading',
    items: [
      { y: '2025', lv: 'all', t: [['繪本', '一本講微塑膠的故事書，可以當作討論的開頭。'], ['A picture book', 'A story about microplastics, usable as the start of a discussion.']],
        f: [['繪本', 'Picture book', E25('storybook.pdf'), 'pdf', 'en']] },
      { y: '2025', lv: 'all', t: [['三語有聲書', '繁體中文、英文、日文三個版本，透過台灣數位有聲書推展學會發行，給閱讀不便的學生聽。'], ['An audiobook in three languages', 'Traditional Chinese, English and Japanese, released through a Taiwanese talking-book association for students who cannot read print easily.']],
        f: [['說明頁', 'About the audiobook', W(2025, 'inclusivity'), 'page', 'zhenja']] },
      { y: '2024', lv: 'all', t: [['漫畫書', '三隻蚊子對上一個誘捕器的故事。'], ['A comic book', 'Three mosquitoes against one ovitrap.']],
        f: [['漫畫', 'Comic', S('5066/pdfs/bill-listen-my-children-these-evil-humans-are-trying-to-get-us-extinct-chloe-how-horrid-evil-humans-should-be-stopped-bill-i-heard-they-invented-this-new-ovitrap-they-lure-you-in-to-la.pdf'), 'pdf', 'en']] },
      { y: '2023', lv: 'all', t: [['珊瑚的故事', '一隻獨角鯨每週遇到一個珊瑚和海洋的難題，連載在隊伍的社群頁面上。'], ['A story about coral', 'A narwhal meets one problem of coral and the sea each week, posted as a serial on the team’s social page.']],
        f: [['教育頁', 'Education page', W(2023, 'education'), 'page', 'see']] },
      { y: '2025', lv: 'all', t: [['期刊導讀：塑膠的生物分解', '把專題背後的論文整理成導讀。'], ['Journal review: breaking plastic down with biology', 'The papers behind the project, read and summarised.']],
        f: [['導讀', 'Review', E25('gems-taiwan-journal-review.pdf'), 'pdf', 'en']] },
      { y: '2024', lv: 'all', t: [['期刊導讀：登革熱', '把專題相關的論文整理成導讀。'], ['Journal review: dengue', 'The papers behind the project, read and summarised.']],
        f: [['導讀', 'Review', H24('gems-taiwan-academic-journal-review-compressed.pdf'), 'pdf', 'en']] },
      { y: '2022', lv: 'all', t: [['播客 That’s Bananas!', '一檔科普播客，介紹合成生物學，也記錄一支隊伍的一年。'], ['That’s Bananas!, a podcast', 'Science for a general audience, and a record of one team’s year.']],
        f: [['說明頁', 'About the podcast', W(2022, 'contribution'), 'page', 'see']] },
    ],
  },
];

const build = (L, heads) => GROUPS.map((g, n) => ({
  id: g.id, ...heads[n],
  items: g.items.map(i => ({
    y: i.y, lv: i.lv, h3: i.t[L][0], p: i.t[L][1],
    files: i.f.map(f => ({ label: f[L], url: f[2], kind: f[3], lang: f[4] })),
  })),
}));

export default {
  zh: {
    navLabel: '給學校老師',
    meta: {
      title: '給學校老師：學生做的教材｜GEMS Academy',
      description: 'GEMS 歷年的 iGEM 隊伍為了把研究講給別的學生聽，做了教案、投影片、卡牌、桌遊、線上遊戲和故事書。這一頁按形式排好，每一項連到隊伍 wiki 上公開的檔案。',
    },
    kicker: '給學校老師',
    h1: '學生做的|教材',
    lead: '歷年的 iGEM 隊伍為了把研究講給別的學生聽，做了教案、投影片、卡牌和故事書。檔案都放在隊伍公開的 wiki 上，可以直接下載。',
    jump: '這一頁的四類教材',
    hero: { slug: 'tc-cards26', alt: '木桌上攤開的一疊卡牌，牌面印著 A、T、G、C 四個字母，最上面兩張畫著花', cap: '2026 年國小版的鹼基配對卡牌。' },
    ui: { pdf: 'PDF', web: '線上', page: 'wiki', newTab: '（另開分頁）', levels: { el: '國小', jh: '國中', hs: '高中', all: '' },
      langs: { zh: '中文', en: '英文', zhen: '中英', zhenja: '中英日', pic: '圖卡', see: '語言見原頁' },
      filter: { label: '按年段找', all: '全部', note: '選了年段，只留下 wiki 上標明給那個年段的教材；沒有標年段的在「全部」裡。', count: '{n} 筆' } },
    groups: build(0, [
      { h2: '教案|與投影片', p: '一堂課一張卡，教案和投影片分開下載。' },
      { h2: '卡牌|與桌遊', p: '印出來就能玩的牌，和一套桌遊。' },
      { h2: '線上遊戲|與模擬器', p: '打開網頁就能用，不必安裝。' },
      { h2: '故事書、漫畫|與導讀', p: '可以讀、可以聽的材料。' },
    ]),
    used: {
      h2: '這些教材|用過的地方',
      p: '教材是隊伍帶進教室，上過課再改出來的。',
      entries: [
        { k: '2026', h3: '五所學校', p: '三所國小、一所國中、一所高中，共 140 位學生。每上完一場，就依學生的提問、問卷和老師的回饋，改下一場的內容。' },
        { k: '2025', h3: '蘆洲國小', p: '四到六年級的工作坊，有故事、回收遊戲和舊衣改造。' },
        { k: '2025', h3: '國中、高中、偏鄉國小與育幼院', p: '同一年也到一所國中與一所高中上課，到瑞芳的義方國小教約 38 位五、六年級學生，並為育幼院的孩子改寫了一堂課。' },
        { k: '2024', h3: '和視障學生一起上課', p: '隊員陪視障學生用手摸 DNA 模型，認識它的形狀。' },
        { k: '2022', h3: '高中教室', p: '向十年級的學生介紹香蕉黃葉病。' },
      ],
      photo: { slug: 'tc-planters26', alt: '桌上排著四個用寶特瓶做的自動澆水盆栽，上半裝土、下半裝水，後面看得到學童的手', cap: '2026 年，國小的課堂：用寶特瓶做自動澆水的盆栽。' },
      link: '看隊伍去過的學校',
    },
    note: {
      h2: '怎麼取用',
      p: [
        '每一項都連到 iGEM 的 wiki 或 wiki 上的檔案，本站沒有另外存一份。各年 wiki 的頁尾標明內容以創用 CC 姓名標示 4.0 授權，使用時標明出處是 GEMS-Taiwan 即可。',
        '年段和頁數照 wiki 上的標示寫。語言是每個檔案打開第一頁看過後標的；查不出來的寫「語言見原頁」。',
      ],
      wikisLabel: '各年的教育頁',
      wikis: [{ year: '2026', url: W(2026, 'education') }, { year: '2025', url: W(2025, 'education') }, { year: '2023', url: W(2023, 'education') }, { year: '2022', url: W(2022, 'education') }],
      link: '想在課堂上用，或想和隊伍合作',
    },
    close: { h2: '想在課堂上|用這些教材？', p: '告訴我們|您教的年段。' },
  },

  en: {
    navLabel: 'For teachers',
    meta: {
      title: 'For teachers: materials made by students | GEMS Academy',
      description: 'To explain their research to other students, GEMS iGEM teams have made lesson plans, slides, card games, a board game, online games and story books. This page sorts them by form; each one links to the public file on the team’s wiki.',
    },
    kicker: 'For teachers',
    h1: 'Materials made by students',
    lead: 'To explain their research to other students, each year’s iGEM team made lesson plans, slides, card games and story books. The files are on the teams’ public wikis, free to download.',
    jump: 'The four kinds of material on this page',
    hero: { slug: 'tc-cards26', alt: 'A deck of cards fanned out on a wooden table, each printed with the letters A, T, G and C; the top two show painted flowers', cap: 'The 2026 base-pairing cards, primary version.' },
    ui: { pdf: 'PDF', web: 'Online', page: 'Wiki', newTab: ' (opens in a new tab)', levels: { el: 'Primary', jh: 'Junior high', hs: 'High school', all: '' },
      langs: { zh: 'Chinese', en: 'English', zhen: 'Chinese and English', zhenja: 'Chinese, English, Japanese', pic: 'Picture cards', see: 'Language: see the page' },
      filter: { label: 'Find by level', all: 'All', note: 'With a level chosen, only the materials the wiki marks for that level stay; those with no level marked are under All.', count: '{n} items' } },
    groups: build(1, [
      { h2: 'Lesson plans and slides', p: 'One card per lesson; the plan and the slides download separately.' },
      { h2: 'Card games and a board game', p: 'Cards to print and play, and one board game.' },
      { h2: 'Online games and a simulator', p: 'They open in a browser. Nothing to install.' },
      { h2: 'Story books, a comic and reviews', p: 'Things to read and to listen to.' },
    ]),
    used: {
      h2: 'Where these materials have been used',
      p: 'The teams took them into classrooms and revised them after teaching.',
      entries: [
        { k: '2026', h3: 'Five schools', p: 'Three primary schools, one junior high and one high school: 140 students. After each session the next one was revised from the students’ questions, the surveys and the teachers’ feedback.' },
        { k: '2025', h3: 'Luzhou Elementary School', p: 'A workshop for grades four to six, with a story, a recycling game and old clothes remade.' },
        { k: '2025', h3: 'A junior high, a high school, a rural school and a children’s home', p: 'The same year they taught at a junior high and a high school, taught about 38 fifth and sixth graders at Yifang Elementary in Ruifang, and adapted a lesson for a children’s home.' },
        { k: '2024', h3: 'A lesson with visually impaired students', p: 'Team members helped visually impaired students learn the shape of DNA by touching a model.' },
        { k: '2022', h3: 'A high-school classroom', p: 'They introduced Panama disease to tenth graders.' },
      ],
      photo: { slug: 'tc-planters26', alt: 'Four self-watering planters made from plastic bottles on a desk, soil in the top half and water in the bottom, with pupils’ hands behind them', cap: '2026, a primary-school lesson: self-watering planters made from plastic bottles.' },
      link: 'See the schools the teams visited',
    },
    note: {
      h2: 'Using them',
      p: [
        'Every item links to the iGEM wiki or to a file on it; this site keeps no copy. Each year’s wiki states in its footer that its content is licensed under Creative Commons Attribution 4.0, so crediting GEMS-Taiwan is enough.',
        'Levels and page counts are given as the wiki labels them. The language of each file was checked on its first page; where it could not be told, the item says to see the page.',
      ],
      wikisLabel: 'Education pages by year',
      wikis: [{ year: '2026', url: W(2026, 'education') }, { year: '2025', url: W(2025, 'education') }, { year: '2023', url: W(2023, 'education') }, { year: '2022', url: W(2022, 'education') }],
      link: 'To use them in class, or to work with a team',
    },
    close: { h2: 'Thinking of using these in class?', p: 'Tell us which level you teach.' },
  },
};
