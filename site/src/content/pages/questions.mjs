// 常見問題（/faq/）。2026-12-11 業主：「放過多問題了，太多。放一些基本的就好。全站不要一直用 iGEM 去回答問題。」
// 從二十五題、五組收成六題、一列（業主 12-11 定題）：補習班、教什麼、年級、經驗、次數與費用、地點。
// 講 GEMS 教什麼時四類課程平均出現（研究與專題、實驗課程、學科競賽、升學考試與學科），iGEM 只在「研究與專題」提一次。
// 答案只用網站其他頁面已經寫過、或 site.config.mjs 裡已確認的事實；地址由頁面從 site.config.mjs 讀：{address}。
// 不寫費用、時數、課表、師資學歷。
export default {
  zh: {
    navLabel: '常見問題',
    homeLink: '看全部問題',
    meta: {
      title: '常見問題：課程、年級與費用｜GEMS Academy',
      description: '家長最常問 GEMS Academy 的六件事：是不是補習班、教哪些課程、幾年級可以來、沒做過實驗行不行、上課次數與費用、在哪裡。',
    },
    kicker: '常見問題',
    h1: '家長和學生|最常問的事',
    lead: '', // 第五十九批：原為「諮詢前最常被問到的六件事。」
    alt: '兩位學生的背影站在窗邊，看著窗外的城市',
    // 第五十批（w3）：業主「這張也換掉」。原本 microscope-hair（看顯微鏡、背景雜亂），改成戴手套的手舉起兩支離心管、背景是整齊的實驗台
    photo: 'tubes-hand', photoAlt: '戴手套的手舉起兩支離心管，後面是排好的微量吸管和整齊的實驗台',
    list: '六個問題',
    items: [
      { q: 'GEMS 是補習班嗎？', a: ['和傳統補習班不同。學校學科與升學考試我們也教，另外有大學等級的科研實驗室，讓學生動手做實驗、做專題。'] }, // 2026-12-16（第四十批 w1-2）：原為「自己的生物實驗室」
      { q: 'GEMS 教哪些東西？', a: ['四類：研究與專題（每年組隊參加 iGEM）、實驗課程、學科競賽、升學考試與學科。'], href: 'programs', link: '看四類課程' },
      { q: '幾年級可以來？', a: ['G5 到 G12，也就是小學五年級到高中三年級。'] },
      { q: '孩子沒做過實驗，可以來嗎？', a: ['可以。實驗課程從基本功教起；還不知道自己喜歡什麼也沒關係。'] },
      { q: '一週來幾次？費用怎麼算？', a: ['次數和費用依課程與年級而定，網站上不列。諮詢時依孩子的情況說清楚，聽完再決定要不要開始。'] },
      { q: 'GEMS 在哪裡？', a: ['{address}。實驗室和教室在同一個地方。'], hash: 'way', link: '看捷運、公車和停車' },
    ],
    // 第九十批（2026-12-19，業主）：怎麼到 GEMS。步行時間用 OpenStreetMap 的步行路線算再取整（內湖站 1 號出口 502–560 公尺、文德站 1 號出口 656 公尺）；
    // 公車路線與停車格數取自台北市開放資料（2026-12-19 查）；2 樓與 9 樓是業主提供。費率會變，不寫。
    way: {
      h2: '怎麼到 GEMS',
      lead: '從內湖站或文德站出來，|跟著頭上的捷運軌道走，|就會走到 174 巷口。',
      map: { alt: '示意地圖：從捷運內湖站或文德站沿著高架軌道走到成功路三段 174 巷，GEMS 在巷子裡，旁邊是湖光市場', neihu: '內湖站 1 號出口', wende: '文德站 1 號出口', walk1: '走路 8 分鐘', walk2: '走路 10 分鐘', market: '湖光市場', bus1: '內湖派出所站', bus2: '湖光市場站', rd1: '內湖路二段', rd2: '成功路三段', rd3: '康寧路一段', lake: '碧湖', park2: '文成停車場', no: '174 巷 15 號' },
      lift: { alt: '大樓剖面圖：一樓進門後搭電梯，可以到亮著燈的 2 樓或 9 樓', f9: '9 樓', f2: '2 樓', h: '進門之後', p: '搭電梯到 2\u00a0樓或 9\u00a0樓。' },
      ways: [
        { icon: 'metro', h: '捷運文湖線', rows: [['內湖站 1 號出口', '沿成功路直走，過湖光市場，到康寧路口右轉進 174 巷。'], ['文德站 1 號出口', '沿文德路走到底，左轉成功路三段，再左轉進 174 巷。']] },
        { icon: 'bus', h: '公車', rows: [['內湖派出所站', '走路 3 分鐘內。247、267、278、28、552、小2、小3'], ['湖光市場站', '走路約 4 分鐘。222、240直、284、521、551、681、683、紅2、藍27']] },
        { icon: 'car', h: '開車', rows: [['CITYLINK 內湖店停車場', '成功路四段 188 號，車位最多，走路約 8 分鐘。'], ['台灣聯通文成停車場', '文德路 273 號旁，走路約 6 分鐘。']] },
      ],
      help: '找不到路，打 {phone}', mapLink: '在 Google 地圖上看',
      note: '示意圖，未按比例。地圖資料 © OpenStreetMap 貢獻者；公車與停車場依台北市開放資料，2026 年 12 月。',
    },
    close: { h2: '還有|沒列到的問題？', p: '諮詢時直接問，|我們當面回答。' },
  },

  en: {
    navLabel: 'FAQ',
    homeLink: 'All questions',
    meta: {
      title: 'Questions parents ask: programmes, grades and fees | GEMS Academy',
      description: 'The six things parents most often ask GEMS Academy: whether it is a cram school, what is taught, which grades, whether a child needs lab experience, how often and what it costs, and where we are.',
    },
    kicker: 'FAQ',
    h1: 'What parents and students ask most',
    lead: '',
    alt: 'Two students seen from behind at a window, looking out over the city',
    photo: 'tubes-hand', photoAlt: 'A gloved hand holds up two centrifuge tubes in front of a row of pipettes on a tidy lab bench',
    list: 'Six questions',
    items: [
      { q: 'Is GEMS a cram school?', a: ['It is different from a traditional cram school. We teach school subjects and admissions tests too, and we have a university-level research lab where students run experiments and projects.'] }, // 2026-12-16 (batch 40 w1-2): was 'our own biology lab'
      { q: 'What does GEMS teach?', a: ['Four kinds of programme: research and projects (with a team entering iGEM each year), lab courses, academic competitions, and admissions tests and school subjects.'], href: 'programs', link: 'See the four programmes' },
      { q: 'Which grades do you take?', a: ['Grades 5 to 12.'] },
      { q: 'My child has never done an experiment. Is that all right?', a: ['Yes. Lab courses start from the basics, and not knowing yet what they like is fine too.'] },
      { q: 'How often, and what does it cost?', a: ['Both depend on the programme and your child’s grade, so neither is listed on the site. We go through them at the consultation, and you decide after that whether to start.'] },
      { q: 'Where is GEMS?', a: ['{address}. The lab and the classrooms are in the same place.'], hash: 'way', link: 'Metro, bus and parking' },
    ],
    way: {
      h2: 'Getting to GEMS',
      lead: 'From Neihu or Wende station, follow the raised metro track overhead and it brings you to the corner of Lane 174.',
      map: { alt: 'Sketch map: from Neihu or Wende metro station, follow the raised track to Lane 174, Section 3, Chenggong Road. GEMS is in the lane, next to Huguang Market', neihu: 'Neihu, Exit 1', wende: 'Wende, Exit 1', walk1: '8 min walk', walk2: '10 min walk', market: 'Huguang Market', bus1: 'Police Station stop', bus2: 'Market stop', rd1: 'Neihu Rd. Sec. 2', rd2: 'Chenggong Rd. Sec. 3', rd3: 'Kangning Rd. Sec. 1', lake: 'Bihu Lake', park2: 'Wencheng car park', no: 'No. 15, Lane 174' },
      lift: { alt: 'Cutaway of the building: from the ground-floor door, the lift goes to the lit 2nd and 9th floors', f9: '9F', f2: '2F', h: 'Once inside', p: 'Take the lift to the 2nd or the 9th floor.' },
      ways: [
        { icon: 'metro', h: 'Metro, Wenhu (Brown) Line', rows: [['Neihu station, Exit 1', 'Walk straight along Chenggong Road, past Huguang Market, and turn right into Lane 174 at Kangning Road.'], ['Wende station, Exit 1', 'Walk to the end of Wende Road, turn left onto Chenggong Road Section 3, then left into Lane 174.']] },
        { icon: 'bus', h: 'Bus', rows: [['Neihu Police Station stop', 'Within a 3-minute walk. 247, 267, 278, 28, 552, S2 (小2), S3 (小3)'], ['Huguang Market stop', 'About a 4-minute walk. 222, 240 (直), 284, 521, 551, 681, 683, R2 (紅2), BL27 (藍27)']] },
        { icon: 'car', h: 'Car', rows: [['CITYLINK Neihu car park', 'No. 188, Sec. 4, Chenggong Road. The most spaces, about an 8-minute walk.'], ['Taiwan Parking, Wencheng', 'Beside No. 273, Wende Road, about a 6-minute walk.']] },
      ],
      help: 'Lost? Call {phone}', mapLink: 'Open in Google Maps',
      note: 'Sketch map, not to scale. Map data © OpenStreetMap contributors; bus routes and car parks from Taipei City open data, December 2026.',
    },
    close: { h2: 'A question we did not list?', p: 'Ask at the consultation and we will answer in person.' },
  },
};
