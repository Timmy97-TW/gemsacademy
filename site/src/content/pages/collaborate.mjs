// 合作紀錄（/collaborate/）。2026-12-11 大改：業主要這一頁從「求合作」變成「合作與請教過的單位」。
// 2026-12-11 第三輪（業主親自要求）：首屏改成「走出教室，走進真實的世界」，「三件具體的事」的照片併進首屏右邊；
//   拿掉段落導覽、「這六年」三個數字；「走過的單位」改成標誌集合（資料 collab-atlas.mjs）；新增交流次數、對象分類與世界地圖。
//   下面第二輪的說明留作紀錄，其中 record、cases、wall.groups、also 已經不在這個檔裡。
// 拿掉的：四條長條的能力表（level）、想請您做什麼（ask）、您的意見會怎麼被對待（how）。
//   能力表的中英原文備份在 ops/research/collab/能力表-備份.md，內容出自業主的 2026 GEMS Lab Technique 簡報，別處查不到。
// 2026-12-11 第二輪（manager 依 ops/scout/合作頁參考.md 的六點）：
//   1 排序改成 首屏 → 數字 → 三件具體的事 → 單位牆 → 一年的樣子 → 聯絡；三件事各配一張現場照片。
//   2 名單的依據寫進首屏導言，不再只放在牆下面的小字。
//   3 開頭的三個數字改成這一頁才有的（年數、單位數、其中大學與研究機構數），由 pages/collaborate.mjs 照
//     下面的清單實算，不手寫；標［待核］的單位不在清單裡，所以不會被算進去。
//   4 只線上請教過一次的國外大學不上牆，收在 wall.also 一行字裡（史丹佛三次，留在牆上）。
//
// 每一筆單位的欄位：
//   slug  標誌檔名（site/src/static/partners/<slug>.svg|png|webp，或 crests/<slug>），沒有檔案就只出現名稱
//   name  單位全名（替代文字也用全名，不寫「logo」）     yrs 年份
//   k     標誌的縮放係數，預設 1；某個標誌看起來過大或過小時只調這一筆（例：k: 0.8）
//   off   設成 true 就整筆消失（被要求撤下時用），牆上不出現、開頭的數字也不會算它
// 一組裡只要有一個單位沒有標誌檔，整組就一起用文字排（見 pages/collaborate.mjs 的 wall()），不會一組裡有圖有字。
//
// 來源，逐段：
//   record     年數與單位數 → 下面的清單實算；清單出處見 ops/research/collab/合作單位.md
//   cases      中興大學的菌株與研討會海報 → 2026 wiki human-practices、milestones；香蕉研究所 → 2022 wiki human-practices
//   wall       每一個單位的年份與性質 → ops/research/collab/合作單位.md（原始出處是各年隊伍的公開 wiki，
//              逐條附網址；2021 年讀的是 2021.igem.org/Team:KCIS_NewTaipei 的 Attributions 與 Collaborations）
//   contact    site/src/site.config.mjs
//
// 規則：這些單位絕大多數是接受隊伍請教或接待隊伍參訪，不是合作夥伴，也沒有為 GEMS 背書，所以分組標題照事實寫，
//   首屏導言先講清楚依據，牆下面再寫一次；中英文都不寫「夥伴」「策略聯盟」「支持單位」。不寫學生姓名。
//   工業技術研究院（2025）暫時不列在牆上：/outreach/ 寫得出來，但 2026-12-11 重讀 2025 wiki 沒有在逐字段落找到，
//   查到再補。China Medical University 那一條因為該年 wiki 的全名與縮寫對不起來，也先不列。
export default {
  zh: {
    navLabel: '合作紀錄',
    meta: {
      title: '合作紀錄｜GEMS Academy',
      description: '2021 到 2026 年，GEMS 學生隊伍請教、參訪與合作的單位，請教後的設計調整，以及學校課程與公開活動。資料出自各年隊伍公開的 wiki。',
    },
    kicker: '合作與交流・2021–2026',
    h1: '走出教室，\n走進|真實的世界', // 第四十一批：原為「走出教室，|走進真實|的世界」。manager 定的「走出教室，|走進真實的世界」在 1440 會斷成「走進真實的世／界」（七個字放不進一行），所以逗號後強制換行、「走進」後再留一個斷點：手機兩行，桌機三行
    // 2026-12-18 第七十二批（業主：「caption 的語氣我都不喜歡」「把這一頁做的客觀一些」「再多做 2 段」）：全頁改成只寫誰、何時、做了什麼、結果是什麼；
    //   新增 changes（請教後的設計調整）與 events（學校課程與公開活動）。h1 是業主 12-11 定的，不動。
    lead: '2021 到 2026 年，GEMS 學生隊伍|在研究過程中請教、參訪|與合作的單位。',
    // 首屏右邊四張現場照片（2026-12-11 業主要求：原本的「三件具體的事」併進首屏）。照片原比例、不裁切。
    // 說明的出處：植物工廠＝2026 HP；中興大學的菌株與海報＝2026 wiki human-practices、milestones；香蕉研究所＝2022 wiki human-practices。
    shots: [
      { slug: 'vertical-farm', alt: '四位學生站在發著紫光的垂直農場層架前，多數是背影', y: '2026', cap: '參訪室內垂直農場' },
      { slug: 'out-nchu-croc', alt: '中興大學生命科學院裡，教授在標本桌旁講解，穿隊服的學生背對鏡頭圍著聽', y: '2026', cap: '中興大學，提供研究用的枯草桿菌菌株' },
      { slug: 'good-ntu-lab', alt: '植物培養室裡，老師站在培養箱前說明，學生背對鏡頭圍著聽', y: '2026', cap: '國立臺灣大學，請教實驗植物的選擇' },
      { slug: 'igem22-tbri-visit', alt: '參訪香蕉研究所時，隊員一行人在園區的草地上合影', y: '2022', cap: '參訪台灣香蕉研究所' },
    ],
    wall: {
      h2: '交流|單位',
      p: '依單位性質分為六類。',
      // 標誌與清單由 collab-atlas.mjs 產生（出自業主整理的 GEMS_Stakeholder，見 ops/research/collab/atlas.mjs）；
      // 下面 extra 是那份資料沒有、但原本這一頁已經查證過的單位（出處見 ops/research/collab/合作單位.md）。
      groups: { uni: '大學與研究機構', biz: '企業與產業', gov: '公部門、醫院與國際組織', school: '中小學與教育單位', ngo: '協會、基金會與媒體', igem: 'iGEM 隊伍' },
      extra: [
        { g: 'uni', name: '東海大學', yrs: ['2026'], cc: 'TW' },
        { g: 'uni', name: '加州大學柏克萊分校', yrs: ['2021'], cc: 'US', logo: 'crests/berkeley.webp' },
        { g: 'uni', name: '波士頓大學', yrs: ['2021'], cc: 'US' },
        { g: 'biz', name: 'Agriweather', yrs: ['2026'] },
        { g: 'biz', name: 'Owl Lab', yrs: ['2026'] },
        { g: 'gov', name: '法國在台協會', yrs: ['2026'], cc: 'TW' },
        { g: 'igem', name: 'TAS_Taipei', yrs: ['2021'], cc: 'TW' },
        { g: 'igem', name: 'ASIJ_Tokyo', yrs: ['2021'], cc: 'JP' },
      ],
      count: (n, c) => `${n} 個單位，分布在 ${c} 個國家與地區`,
      note: '標誌只用來標示單位。',
    },
    // 每一列的「請教前／請教後」＝2026 wiki human-practices 頁各次訪談的 Before／After，2026-12-18 逐條對過原文：
    //   台大 3/27（移除滲透壓；不以水耕為主，改培養皿到土壤）｜史丹佛 4/18（kill switch → 物理圍堵為主、半透膜）
    //   ｜花博 5/16（把生物逆境列為目標）｜正瀚 7/9（比較三種施用方式、單位面積成本）｜苗栗場 10/12（水稻 → 小番茄與草莓）
    //   ｜法國在台協會 10/20（直接進歐洲 → 先以法國為目標）。只寫單位，不寫受訪者姓名。
    changes: {
      h2: '請教後的|設計調整',
      p: '2026 年的題目 ReLEAF，六次請教前後的設計。',
      was: '請教前', now: '請教後',
      // 第七十九批（業主：「想辦法用圖示、照片體現 impact」）：表格改成六張圖卡。沒有現場照片的三次（史丹佛線上、苗栗用 LINE、法國在台協會）放成品照或圖示
      items: [
        { date: '3 月 27 日', who: '國立臺灣大學', slug: 'chg-ntu', alt: '教授拿著培養皿說明，學生圍著看', a: ['stress4', '研究四種逆境'], b: ['stress3', '移除滲透壓'] },
        { date: '4 月 18 日', who: '史丹佛大學', slug: 'reactor-fiber-membrane', alt: '反應器裡的中空纖維膜與培養瓶', a: ['dna', '基因自毀開關'], b: ['membrane', '改用半透膜隔離'] },
        { date: '5 月 16 日', who: '花博農民市集', slug: 'chg-market', alt: '市集攤位上，農民指著學生手上的資料說明', a: ['thermo', '只看高溫與鹽分'], b: ['bug', '加入病蟲害'] },
        { date: '7 月 9 日', who: '正瀚生技', slug: 'chg-chbio', alt: '研究員在研究牆前說明，隊員背對鏡頭聽', a: ['reactor', '只開發反應器'], b: ['spray', '比較三種|施用方式'] },
        { date: '10 月 12 日', who: '苗栗區農業改良場', art: 'fruit', a: ['rice', '以水稻為目標'], b: ['fruit', '改為小番茄|與草莓'] },
        { date: '10 月 20 日', who: '法國在台協會', art: 'france', a: ['globe', '直接進入歐洲'], b: ['pin', '先以法國為目標'] },
      ],
      note: '出處：2026 年隊伍公開 wiki 的 human-practices 頁。',
    },
    // 出處：學校課程＝2026 wiki education（五所學校、140 位學生）；論壇與攤位＝2026 wiki human-practices（over 50 participants、over 160 visitors）；
    //   研討會＝2026 wiki human-practices、milestones（9/11，2nd International Symposium on Living Systems Design Research，中興大學）。
    events: {
      h2: '學校課程與|公開活動',
      p: '2026 年，隊伍對外授課、展示與發表的場次。',
      items: [
        { slug: 'out26-school-photosynthesis', alt: '國小自然教室裡，隊員在台前講光合作用，學生背對鏡頭坐在實驗桌旁', date: '6 月至 9 月', k: '學校課程', v: '三所國小、一所國中、一所高中，共 140 位學生。' },
        { slug: 'out26-forum-stage', alt: '公開論壇的台上，四位隊員輪流說明研究，前排是觀眾的背影', date: '9 月 5 日', k: '公開論壇', v: '與綠媒體合辦「田野對話：氣候變遷的農業解方」，五十多人參加。' },
        { slug: 'out26-sound-kid', alt: '攤位上，小朋友戴著耳機聽缺水植物的聲音，背對鏡頭', date: '9 月 5 日', k: '農夫市集展示', v: '水花園有機農夫市集，六個互動攤位，一百六十多位訪客。' },
        { slug: 'out26-symposium-night', alt: '研討會的海報區，幾位學生背對鏡頭，聽講者說明海報', date: '9 月 11 日', k: '國際研討會', v: '中興大學第二屆生命系統設計研究國際研討會，海報發表。' },
      ],
    },
    exchange: {
      h2: '交流次數|與地區',
      p: n => `2022 到 2026 年，各年隊伍公開 wiki 上的 ${n} 筆交流紀錄。`,
      years: '每年交流次數',
      cats: '交流對象類別',
      map: '交流對象所在地區',
      labels: { uni: '大學與研究機構', biz: '企業與產業', school: '中小學與教育', ngo: '協會、基金會與媒體', igem: 'iGEM 隊伍', people: '農友與民眾', gov: '公部門與國際組織' },
      unit: '次', who: '個',
      // 2026-12-14 第二十三批：原本寫「同一個人或單位跨年只算一個交流對象」，但 collab-atlas 的長條圖與地圖都是筆數（例：台灣大學四個年份各算一次，大學 37＝各年加總）；
      //   一個單位只算一次的是上面的標誌牆（95 個單位）。
      note: n26 => `以次數計算，同一單位在不同年份分別計入。2021 年沒有逐筆紀錄，只列入地圖。2026 年的 ${n26} 筆與該年 wiki 所列的 31 組受訪者，計算方式不同。`,
    },
    contact: {
      h2: '聯絡',
      p: '學術合作、產業合作與參訪，請以電話或 LINE 聯絡。',
      facts: [
        { k: '電話', kind: 'tel', v: '02-8792-4755', note: '來電請說明合作性質，由負責的老師回覆。' },
        { k: 'LINE', kind: 'line', v: 'ID 0931050195', note: '' },
        { k: '地點', v: '台北市內湖區成功路三段174巷15號2樓之1', note: '可預約參訪實驗室。' },
        { k: '語言', v: '中文、英文', note: '' },
      ],
      link: '用表單留下聯絡方式',
    },
    close: { h2: '想了解|合作方式？', p: '學術、產業與學校的來訪，|都可以先和我們聯絡。' },
  },

  en: {
    navLabel: 'Collaborations',
    meta: {
      title: 'Collaborations | GEMS Academy',
      description: 'The organisations GEMS student teams consulted, visited and worked with from 2021 to 2026, how the designs changed afterwards, and the lessons and public events the teams ran. Sources: each year’s public wiki.',
    },
    kicker: 'Collaboration and exchange, 2021–2026',
    h1: 'Out of the classroom, into the real world',
    lead: 'Organisations that GEMS student teams consulted, visited and worked with during their research, 2021 to 2026.',
    shots: [
      { slug: 'vertical-farm', alt: 'Four students in front of the purple-lit racks of a vertical farm, mostly seen from behind', y: '2026', cap: 'Visit to an indoor vertical farm' },
      { slug: 'out-nchu-croc', alt: 'At National Chung Hsing University’s life-science museum, a professor explains at a specimen table while students in team shirts listen, seen from behind', y: '2026', cap: 'National Chung Hsing University, which supplied the Bacillus subtilis strain' },
      { slug: 'good-ntu-lab', alt: 'In a plant growth room, a professor explains beside a growth chamber while students listen, seen from behind', y: '2026', cap: 'National Taiwan University, consulted on the choice of test plant' },
      { slug: 'igem22-tbri-visit', alt: 'On a visit to the banana research institute, the team photographed together on the lawn', y: '2022', cap: 'Visit to the Taiwan Banana Research Institute' },
    ],
    wall: {
      h2: 'Organisations',
      p: 'Grouped by type.',
      groups: { uni: 'Universities and research institutes', biz: 'Companies and industry', gov: 'Government, hospitals and international bodies', school: 'Schools', ngo: 'Associations, foundations and media', igem: 'iGEM teams' },
      extra: [
        { g: 'uni', name: 'Tunghai University', yrs: ['2026'], cc: 'TW' },
        { g: 'uni', name: 'University of California, Berkeley', yrs: ['2021'], cc: 'US', logo: 'crests/berkeley.webp' },
        { g: 'uni', name: 'Boston University', yrs: ['2021'], cc: 'US' },
        { g: 'biz', name: 'Agriweather', yrs: ['2026'] },
        { g: 'biz', name: 'Owl Lab', yrs: ['2026'] },
        { g: 'gov', name: 'Bureau français de Taipei', yrs: ['2026'], cc: 'TW' },
        { g: 'igem', name: 'TAS_Taipei', yrs: ['2021'], cc: 'TW' },
        { g: 'igem', name: 'ASIJ_Tokyo', yrs: ['2021'], cc: 'JP' },
      ],
      count: (n, c) => `${n} organisations in ${c} countries and regions`,
      note: 'Logos identify the organisations only.',
    },
    changes: {
      h2: 'What changed after consultation',
      p: 'Six consultations from the 2026 project, ReLEAF, with the design before and after each.',
      was: 'Before', now: 'After',
      items: [
        { date: '27 March', who: 'National Taiwan University', slug: 'chg-ntu', alt: 'A professor explaining with a culture plate in hand, students gathered round', a: ['stress4', 'Four stresses'], b: ['stress3', 'Osmotic stress dropped'] },
        { date: '18 April', who: 'Stanford University', slug: 'reactor-fiber-membrane', alt: 'The hollow-fibre membrane and culture bottle inside the reactor', a: ['dna', 'Genetic kill switch'], b: ['membrane', 'Semi-permeable membrane'] },
        { date: '16 May', who: 'Taipei Expo Farmers Market', slug: 'chg-market', alt: 'At a market stall, a farmer points at the notes a student is holding', a: ['thermo', 'Heat and salinity only'], b: ['bug', 'Pests and disease added'] },
        { date: '9 July', who: 'CH Biotech', slug: 'chg-chbio', alt: 'A researcher explaining in front of a wall of research, team members seen from behind', a: ['reactor', 'Reactor only'], b: ['spray', 'Three delivery methods compared'] },
        { date: '12 October', who: 'Miaoli District Agricultural Research and Extension Station', art: 'fruit', a: ['rice', 'Rice'], b: ['fruit', 'Cherry tomato and strawberry'] },
        { date: '20 October', who: 'Bureau français de Taipei', art: 'france', a: ['globe', 'All of Europe'], b: ['pin', 'France first'] },
      ],
      note: 'Source: the human-practices page of the 2026 team’s public wiki.',
    },
    events: {
      h2: 'School lessons and public events',
      p: 'Lessons, displays and presentations given by the 2026 team.',
      items: [
        { slug: 'out26-school-photosynthesis', alt: 'In a primary-school science room, team members present photosynthesis while pupils sit at lab tables, seen from behind', date: 'June to September', k: 'School lessons', v: 'Three primary schools, one junior high and one senior high; 140 students in total.' },
        { slug: 'out26-forum-stage', alt: 'On stage at a public forum, four team members take turns presenting, the audience seen from behind', date: '5 September', k: 'Public forum', v: '“Field Dialogue: Agricultural Solutions to Climate Change”, co-hosted with Green Media; over fifty people attended.' },
        { slug: 'out26-sound-kid', alt: 'At the stall, a small child seen from behind wears headphones to hear the sound of a drought-stressed plant', date: '5 September', k: 'Farmers’ market display', v: 'Water Garden Organic Farmers’ Market; six interactive booths, over 160 visitors.' },
        { slug: 'out26-symposium-night', alt: 'In the poster area of a symposium, students seen from behind listen to a presenter', date: '11 September', k: 'International symposium', v: '2nd International Symposium on Living Systems Design Research, NCHU; poster presentation.' },
      ],
    },
    exchange: {
      h2: 'Exchanges by year and region',
      p: n => `${n} exchanges recorded on the teams’ public wikis, 2022 to 2026.`,
      years: 'Exchanges per year',
      cats: 'Exchanges by type',
      map: 'Exchanges by region',
      labels: { uni: 'Universities and research', biz: 'Companies and industry', school: 'Schools', ngo: 'Associations, foundations, media', igem: 'iGEM teams', people: 'Farmers and the public', gov: 'Government and international bodies' },
      unit: '', who: '',
      note: n26 => `Counted by exchange: an organisation met in two years counts twice. 2021 has no itemised record and appears on the map only. The ${n26} exchanges for 2026 and the 31 people and organisations on that year’s wiki are counted differently.`,
    },
    contact: {
      h2: 'Contact',
      p: 'For academic or industry collaboration and visits, please phone or use LINE.',
      facts: [
        { k: 'Phone', kind: 'tel', v: '+886 2 8792 4755', note: 'Please state the nature of the collaboration; the teacher responsible will reply.' },
        { k: 'LINE', kind: 'line', v: 'ID 0931050195', note: '' },
        { k: 'Address', v: '2F-1, No. 15, Ln. 174, Sec. 3, Chenggong Rd., Neihu Dist., Taipei', note: 'Lab visits by appointment.' },
        { k: 'Language', v: 'Chinese or English', note: '' },
      ],
      link: 'Leave your details on the form',
    },
    close: { h2: 'Interested in working together?', p: 'Universities, companies and schools are welcome to contact us.' },
  },
};
