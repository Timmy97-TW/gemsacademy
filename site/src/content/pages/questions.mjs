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
      { q: 'GEMS 在哪裡？', a: ['{address}。實驗室和教室在同一個地方。'], hash: 'way', link: '看停車、捷運和公車' },
    ],
    // 第九十批（2026-12-19，業主）：怎麼到 GEMS。步行時間用 OpenStreetMap 的步行路線算再取整（內湖站 1 號出口 502–560 公尺、文德站 1 號出口 656 公尺）；
    // 公車路線與停車格數取自台北市開放資料（2026-12-19 查）；2 樓與 9 樓是業主提供。費率會變，不寫。
    way: {
      h2: '怎麼到 GEMS',
      map: { alt: '地圖：從捷運內湖站或文德站沿著高架軌道走到成功路三段 174 巷，GEMS 在巷子裡，旁邊是湖光市場', neihu: '內湖站 1 號出口', wende: '文德站 1 號出口', walk1: '8 分鐘', walk2: '10 分鐘', market: '湖光市場', bus1: '內湖派出所站', bus2: '湖光市場站', rd1: '內湖路二段', rd2: '成功路三段', rd3: '康寧路一段', lake: '碧湖', park2: '文成停車場', rd4: '捷運文湖線', no: '174 巷 15 號' },
      // 第九十二批（業主：「太多字」「開車先，再是捷運，再公車」「整體在一個 window size 內」）：一種方式兩行，左邊地點、右邊走路時間；公車號碼與轉彎說明拿掉，交給地圖
      walk: '走路時間',
      ways: [
        { icon: 'car', h: '開車', rows: [['CITYLINK 內湖店停車場', '8 分鐘'], ['文成停車場', '6 分鐘']] },
        { icon: 'metro', h: '捷運', rows: [['內湖站 1 號出口', '8 分鐘'], ['文德站 1 號出口', '10 分鐘']] },
        { icon: 'bus', h: '公車', rows: [['內湖派出所站', '3 分鐘'], ['湖光市場站', '4 分鐘']] },
        { icon: 'lift', h: '進門', rows: [['搭電梯到 2\u00a0樓或 9\u00a0樓', '']] },
      ],
      mapLink: '在 Google 地圖上看', note: '地圖 © OpenStreetMap 貢獻者',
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
      { q: 'Where is GEMS?', a: ['{address}. The lab and the classrooms are in the same place.'], hash: 'way', link: 'Parking, metro and bus' },
    ],
    way: {
      h2: 'Getting to GEMS',
      map: { alt: 'Map: from Neihu or Wende metro station, follow the raised track to Lane 174, Section 3, Chenggong Road. GEMS is in the lane, next to Huguang Market', neihu: 'Neihu, Exit 1', wende: 'Wende, Exit 1', walk1: '8 min', walk2: '10 min', market: 'Huguang Market', bus1: 'Police Station stop', bus2: 'Market stop', rd1: 'Neihu Rd. Sec. 2', rd2: 'Chenggong Rd. Sec. 3', rd3: 'Kangning Rd. Sec. 1', lake: 'Bihu Lake', park2: 'Wencheng car park', rd4: 'Wenhu Line', no: 'No. 15, Lane 174' },
      walk: 'On foot',
      ways: [
        { icon: 'car', h: 'Car', rows: [['CITYLINK Neihu car park', '8 min'], ['Wencheng car park', '6 min']] },
        { icon: 'metro', h: 'Metro', rows: [['Neihu station, Exit 1', '8 min'], ['Wende station, Exit 1', '10 min']] },
        { icon: 'bus', h: 'Bus', rows: [['Neihu Police Station stop', '3 min'], ['Huguang Market stop', '4 min']] },
        { icon: 'lift', h: 'Inside', rows: [['Lift to the 2nd or 9th floor', '']] },
      ],
      mapLink: 'Open in Google Maps', note: 'Map © OpenStreetMap contributors',
    },
    close: { h2: 'A question we did not list?', p: 'Ask at the consultation and we will answer in person.' },
  },
};
