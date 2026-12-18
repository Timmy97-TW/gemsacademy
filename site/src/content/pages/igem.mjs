// iGEM 歷程（/igem/）的文案。2026-12-11 第十批重做（ops/research/igem-1211/方案.md、方案2.md）。
// 這個檔建置時會取代 zh.mjs／en.mjs 裡舊的 igem 區塊（build.mjs：content/pages/<名稱>.mjs 併進 t.<名稱>）。
//
// 事實與出處：
//   成績：ops/manager/工作流程.md 第五節第 3 條（逐年核對過 competition.igem.org/results/<年>）。
//   （12-12 業主刪掉首屏的 Top 10 那一句；出處留著備查）Top 10 那一句：competition.igem.org/results/2023–2026 與其官方 API（api.igem.org/v1/competitions/…/awards/results），
//     四年的高中組 Top 10 裡只有 GEMS-Taiwan 一支台灣隊伍（2026-12-11 查）。
//   「iGEM 是什麼」：
//     2003 MIT 一月課程、2004 暑期競賽 5 隊、2011 高中組、2013 獨立非營利 → community.igem.org/about-us/20th-year-of-igem
//     2026 年 430+ 隊、74 個國家與地區、5,000 人、350+ 評審 → jamboree.igem.org/2026/home
//     好幾個月 → competition.igem.org/about（"dedicate months"）；評審是合成生物學專家 → 同頁
//     獎牌不分名次 → competition.igem.org/judging/medals（"Teams compete only with themselves"；gate 12-11 更正出處）
//     三組各有 Grand Prize、加權分數、Green BioBrick Trophy → competition.igem.org/judging/awards/project
//   舞台段：2026 年 5,000 人 → jamboree.igem.org/2026/home；2024 年在巴黎 → jamboree.igem.org/2023/home。
//   每年的題目描述：沿用舊 igem 文案（各年隊伍公開的 wiki），只合併、刪短。
// 規則：全頁不寫「題目是學生自己挑的」（業主 12-11 更正）；不連 wiki；不寫人名。
const AW9_ZH = [
  ['Best Integrated Human Practices', '最佳整合人類實踐'], ['Best Hardware', '最佳硬體'], ['Best Measurement', '最佳量測'],
  ['Best Wiki', '最佳 wiki'], ['Best Project Promotion Video', '最佳專題影片'], ['Best New Basic Part', '最佳新基礎元件'],
  ['iGEMers Prize', '參賽者票選'], ['Best Supporting Entrepreneurship', '最佳創業支持'], ['Best Model', '最佳模型'],
];
const AW9_EN = AW9_ZH.map(([a]) => [a, '']);

// 每一年的照片（一列一組，同高、照比例分寬，不裁切）。
// 2026：12-12 業主評等 🔴 重做，版型和其他年一樣，只改內容與照片：拿掉每列的小標題與 whiteboard-system（🔴）。
// 業主同日要求 2026 照片多一些、小一些：四列各三張（和其他年一列三張同樣大小），實驗室 → 走出去 → 上台 → 頒獎。
// 每一張都看得出是 2026：ReLEAF 隊服或攤位、2026-08-06 中興大學、2026 獎座與頒獎螢幕、2026-05-31 攝影箱量測照；照片池裡日期不確定的不放。
// 業主同日再改：seedling-transplant（用太多次）→ lab-team-gel；igem26-hardware-stage → igem26-booth-crowd（攤位交流）。
// lab-team-gel 業主再退：學生正臉、看得出實驗室配置 → plate-photo-box（2026-05-31 在攝影箱拍阿拉伯芥洋菜盤，只有手）。
// plate-photo-box 業主也退，兩輪候選後選 lpa-first-light（2026-07-11 光照板第一次全部點亮）。
const ROWS = {
  2026: [
    ['lpa-first-light', 'reactor-incubator', 'reactor-fiber-membrane'], // 第六十四批：各頁照片不重複，reactor-booth（首頁成長檔案）、field-farmer-kneel（首頁）換掉
    ['field-farmer-basket', 'field-trellis-backs', 'out-nchu-croc'],
    ['forum-booth-crowd', 'jam-stage-talk', 'igem26-booth-crowd'],
    ['jam-winners-screen', 'igem26-group-prizes', 'trophies-table'],
  ],
  2025: [['igem25-clothes', 'igem25-game', 'igem25-school-class']], // 12-12 業主：第一張換成沒有正臉的 igem25-clothes
  2024: [['igem24-beetroot', 'igem24-stage-cheer', 'igem24-stage-talk']], // 第六十四批：igem24-grand-prize 上面「站上世界的舞台」已經有一張
  2023: [['igem23-whiteboard-drawing', 'igem23-professor', 'igem23-coral-model']],
  2022: [['igem22-tbri-visit', 'igem22-stage', 'igem22-prize']],
  2021: [['igem21-meet', 'igem21-gel']],
};
// 2026-12-15（第三十四批，提案-1215-record 第 2 項）：中文頁的 Top 10 原本沒有中文小字，補「高中組前十名」；出處見檔頭第 6–7 行
// （competition.igem.org/results 2023–2026 的高中組 Top 10）。英文頁照下面第 60 行只取英文，不受影響。
const AWARDS = {
  2026: [['Gold Medal', '金牌'], ['Top 10', '高中組前十名'], ['Best Integrated Human Practices', '最佳整合人類實踐'], ['Best Hardware', '最佳硬體'], ['Best Measurement', '最佳量測']],
  2025: [['Gold Medal', '金牌'], ['Top 10', '高中組前十名']],
  2024: [['Grand Prize Winner', '高中組總冠軍'], ['Finalist', '決賽隊伍'], ['Top 10', '高中組前十名'], ['Gold Medal', '金牌'], ['Best Wiki', '最佳 wiki'], ['Best Project Promotion Video', '最佳專題影片'], ['Best New Basic Part', '最佳新基礎元件']],
  2023: [['Gold Medal', '金牌'], ['Top 10', '高中組前十名'], ['iGEMers Prize', '參賽者票選']],
  2022: [['Gold Medal', '金牌'], ['Best Supporting Entrepreneurship', '最佳創業支持'], ['Best Model', '最佳模型']],
  2021: [['Gold Medal', '金牌']],
};
const NOMS = {
  2026: ['Best Village Project', 'Best Wiki', 'Best Presentation'],
  2025: ['Best Village Project', 'Best Wiki', 'Best Education', 'Best Model', 'Best Measurement'],
  2024: ['Best Presentation', 'Best Education', 'Best Model'],
  2022: ['Safety and Security Award', 'Best Wiki', 'Best Education'],
};
const year = (y, L, name, d, labels) => ({
  year: y, name, d,
  awards: L === 'zh' ? AWARDS[y] : AWARDS[y].map(([a]) => [a, '']),
  noms: NOMS[y] || [],
  rows: ROWS[y].map((shots, i) => ({ label: labels ? labels[i] : '', shots })),
});

export default {
  zh: {
    navLabel: 'iGEM',
    meta: {
      title: 'iGEM 高中組 2021–2026｜GEMS Academy',
      description: 'GEMS 的隊伍 2021 到 2026 年參加 iGEM 高中組：2024 年 Grand Prize Winner（高中組總冠軍），六年六面金牌，2023 到 2026 年連續四年 Top 10，另有九個單項獎。',
    },
    hero: {
      alt: 'Grand Jamboree 會場入口：發著綠光的 iGEM 立體標誌，穿各隊隊服的人從旁邊走過',
      gp: '2024 年，iGEM 高中組總冠軍',
      nums: [['6', '面金牌', '2021–2026，每一年'], ['4', '年 Top 10', '2023–2026，連續四年'], ['9', '個單項獎', '2022–2026']],
      awardsH: '歷年累積特殊獎',
      awards: AW9_ZH,
    },
    what: {
      photo: 'igem-entrance-welcome',
      alt: 'Grand Jamboree 的入口，大看板寫著多國語言的歡迎、iGEM 標誌與「合成生物學的世界博覽會」，下面是排隊進場的人',
      h2: 'iGEM 是什麼',
      p: [
        'iGEM 是國際合成生物學競賽，源自麻省理工學院（MIT）2003 年的一門課程，現由非營利的 iGEM 基金會主辦，2011 年起設高中組。',
        '每一隊用好幾個月設計並做出一套生物系統，把過程寫成公開的網站，秋天到巴黎的 Grand Jamboree 發表。',
        '獎牌不分名次，各隊依銅、銀、金三級標準分別評定。Grand Prize 是各組的總冠軍，依專題、簡報與網站的加權分數評出。',
      ],
      facts: [['2004', '第一屆競賽，5 支隊伍'], ['430+', '2026 年的隊伍，來自 74 個國家與地區'], ['350+', '2026 年的評審']],
    },
    // 12-12 業主：iGEM 是什麼之後，講一年的規劃給家長和學生看。業主不要強調「實驗室七個月對官方三個月」，
    // 要以 2026 實際做的事為例、稍微模糊（不是每年都一樣），用簡單的圖、一屏放得下。
    // 出處：2026 wiki milestones 頁（12/13 第一次開會、12/27 提案、2/5 第一份路線圖；3/7 實驗室安全課、3–4 月拜訪台大、中研院、
    //   5/9 第一批幼苗、5/16 農民市集；6–8 月反應器、感測器、光度計與失敗重來，6/24 起到國小、國中上課，7/21 農場；
    //   9/5 公開論壇、9/11 中興研討會、10/3 模擬評審、10/15–19 wiki 收尾）。11 月巴黎：Grand Jamboree 2026 是 11/13–16（manager 12-12）。
    cycle: {
      h2: 'iGEM 的一年',
      steps: [
        { m: 3, when: '12–2 月', name: '組隊與定題', d: '認識隊友、各自提案，選定題目，排出第一份路線圖。' },
        { m: 3, when: '3–5 月', name: '打基礎', d: '上實驗室安全課，讀文獻、練實驗技術，拜訪大學與研究機構，向和題目有關的人請教。' }, // 2026-12-16 業主：寫通用的 iGEM 週期，不放某一年題目的場景（原有幼苗、農民）
        { m: 3, when: '6–8 月', name: '動手做', d: '做實驗、做硬體或軟體，失敗了再重來；帶著題目走出實驗室，也到學校上科學課。' },
        { m: 2, when: '9–10 月', name: '公開檢驗', d: '對外發表、請專家挑毛病、模擬評審，寫完整年的 wiki。' },
        { m: 1, when: '11 月', name: '巴黎', d: 'Grand Jamboree：攤位、評審、上台報告。' },
      ],
    },
    stage: {
      h2: '站上世界的舞台',
      p: '2026 年，五千人聚到巴黎的 Grand Jamboree。2024 年，GEMS 的隊伍在巴黎拿下高中組總冠軍。',
      alt: '巴黎 Grand Jamboree 的主會場，坐滿觀眾的大廳，遠處是舞台與大螢幕',
      shots: [
        { slug: 'igem24-grand-prize', y: '2024', cap: '高中組總冠軍，全隊站上頒獎台（照片：iGEM Foundation）', alt: '2024 年 Grand Jamboree 的舞台上，螢幕寫著 Grand Prize, High School，Winner 是 GEMS-Taiwan，全隊在台上合影' },
        // 第四十六批（業主）：原為 jam-stage-talk（2026，在 Grand Jamboree 的舞台上報告）。新照片是 iGEM 官方 Flickr 的 2024 Grand Jamboree 第四天相簿，
        // CC BY 2.0，頁面要求標註 iGEM Foundation，所以圖說後面帶出處；來源細節在 src/brand/igem/來源.md。捧獎座的人不知道是誰，圖說只寫畫面。
        { slug: 'igem-grand-prize-brick', y: '2024', cap: '積木拼成的獎座，銘牌刻著歷屆得主（照片：iGEM Foundation）', alt: '一隻手捧著綠色積木拼成的 iGEM 高中組總冠軍獎座，側面貼著 iGEM 標誌，兩旁的銘牌刻著 2011 到 2016 年歷屆得主的年份與隊名' },
      ],
    },
    yearsH: '2026 到 2021',
    nomsLabel: '提名',
    works: n => `這一年的成品（${n} 件）`,
    // 2026-12-15（巡檢-1215 第 5 條）：兩年的連結字相同，螢幕閱讀器的連結清單分不出來。無障礙名稱在看得到的字後面接年份（看得到的字原樣放最前面，語音控制照著念也點得到）
    worksLabel: (n, y) => `這一年的成品（${n} 件），${y} 年`,
    years: [
      // 第四十一批：h2 用 esc() 輸出，不認「|」；字與字之間放 U+2060（word joiner），只能在冒號後換行，「的」不會落在行首
      year('2026', 'zh', 'ReLEAF：作\u2060物\u2060的\u2060高\u2060溫\u2060與\u2060鹽\u2060害', '高溫與鹽分讓作物在看得出來之前就先受傷。隊伍讓細菌在反應器裡做出保護蛋白，只讓保護劑流到植物身邊，田裡的感測器和數學模型決定給多少。'),
      year('2025', 'zh', '混紡衣料的回收', '衣服多是棉與聚酯的混紡，回收處理不了混在一起的兩種纖維。隊伍改造會切聚酯的酵素，六個突變體裡三個更快；棉交給纖維素酶，兩種纖維分開處理。'),
      year('2024', 'zh', '登革熱的病媒蚊', '登革熱防治靠化學殺蟲劑，蚊子已經演化出抗藥性。隊伍從蚊子的生活史下手：重組的殺幼蟲蛋白、甜菜根皮做的誘引劑，和黏性的產卵誘捕器。'),
      year('2023', 'zh', '珊瑚礁的益生菌', '珊瑚白化與疾病擴散得比復育快，益生菌很難留在珊瑚身上。改造過的菌先長一層生物膜，把益生菌黏在珊瑚的黏液上；菌一離群就自毀，再用水下噴霧裝置把菌送到珊瑚上。'),
      year('2022', 'zh', '香蕉的黃葉病', '黃葉病 TR4 從土裡感染香蕉，而出口的香蕉幾乎是同一個品種。隊伍讓枯草桿菌分泌幾丁質酶分解真菌的細胞壁，並以香蕉根部的蘋果酸為訊號，菌一離開根圈就自毀。'),
      year('2021', 'zh', '維生素 D 的吸收', '全球有超過十億人維生素 D 不足，疫情期間大家待在室內，曬得更少。隊伍改造會產丁酸的益生菌，讓細胞上的維生素 D 受體變多，再把菌做進發酵食品，取名 D-licious。'),
    ],
    alts: {
      'whiteboard-system': '兩位學生的背影，在白板上畫滿系統設計與研究流程',
      'whiteboard-flow': '白板上的生物反應器流程圖',
      'seedling-transplant': '兩隻手用鑷子把幼苗移進水耕盒，桌上排著由小到大的幼苗',
      'reactor-incubator': '培養箱裡接好線路的生物反應器原型，上面是蠕動幫浦',
      'reactor-booth': 'Grand Jamboree 攤位上發著綠光的 ReLEAF 生物反應器',
      'reactor-fiber-membrane': '黑色機殼裡直立的白色中空纖維膜管柱，旁邊是接著軟管的藍蓋玻璃瓶',
      'field-farmer-basket': '田裡，農民提著竹籃說話，隊員圍著聽，一位蹲著、一位跪在地上看土，背對鏡頭',
      'forum-booth-crowd': '戶外的攤位前圍著大人和小孩，背對鏡頭看看板，隊員站在看板後面',
      'igem24-stage-cheer': '2024 年 Grand Jamboree 的舞台上，全隊高舉雙手歡呼',
      'igem22-park-survey': '2022 年在公園做問卷：兩位隊員拿著心形看板說明，受訪的長者坐在長椅上背對鏡頭',
      'field-trellis-backs': '穿 ReLEAF 隊服的學生跟著提籃子的農民走到竹棚前，背對鏡頭',
      'out-nchu-croc': '中興大學生命科學院，教授在標本桌旁講解，穿隊服的隊員背對鏡頭圍著聽',
      'igem26-hardware-stage': '頒獎台上，Best Hardware 的得獎螢幕下隊員舉起獎座',
      'plate-photo-box': '一隻手拿著手機，在攝影箱上方拍阿拉伯芥的培養盤',
      'lpa-first-light': '自製的光照板第一次全部點亮，麵包板上接滿紅黑導線與橘色標籤',
      'igem26-booth-crowd': 'Grand Jamboree 的攤位前，戴斗笠的隊員對著 GEMS-Taiwan 的螢幕向圍過來的人解說',
      'jam-winners-screen': '舞台大螢幕寫著 Best Integrated Human Practices，高中組是 GEMS-Taiwan，全隊站在台上',
      'trophies-table': '桌上三座 2026 年的 iGEM 獎座',
      'field-farmer-kneel': '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看',
      'forum-booth-crowd': '2026 年 9 月的農夫市集，民眾圍在隊伍的攤位前看看板',
      'jam-stage-talk': '隊伍在 Grand Jamboree 的舞台上報告，身後螢幕是生物反應器',
      'igem26-group-prizes': '2026 年巴黎頒獎典禮後，全隊在會場舉著獎座合影',
      'igem25-recycler-team': '隊員在舊衣回收廠堆成小山的舊衣前合照',
      'igem25-clothes': '隊員穿著 Textile Fighters 隊服的背影，面前是回收廠裡堆成小山的舊衣',
      'igem25-game': '隊伍做的桌遊 Genetic Match: Textile Fighters，盒子立在木盤上',
      'igem25-school-class': '國小教室的廣角：隊員站在螢幕旁上課，學童坐在座位上背對鏡頭',
      'igem24-beetroot': '窗邊木櫃上堆滿一桌甜菜根',
      'igem24-grand-prize': '2024 年 Grand Jamboree 的舞台上，螢幕寫著 Grand Prize, High School，Winner 是 GEMS-Taiwan，全隊在台上合影',
      'igem24-stage-talk': '2024 年 Grand Jamboree 的舞台上，隊伍對滿場觀眾報告',
      'igem23-whiteboard-drawing': '白板上學生畫的 GEMS-Taiwan、獨角鯨 Nixie、章魚與水母',
      'igem23-professor': '教授站在投影幕前指著珊瑚的圖解，三位隊員背對鏡頭聽',
      'igem23-coral-model': '桌上擺著編織的珊瑚礁和珊瑚模型，老師和兩位隊員低頭看',
      'igem22-tbri-visit': '參訪香蕉研究所時，隊員一行人在園區的草地上合影',
      'igem22-stage': '2022 年 Grand Jamboree 的 Plaza 舞台上，四位隊員站在螢幕兩側報告',
      'igem22-prize': '觀眾席裡，兩位戴口罩的隊員一起拿著 2022 年的獎座',
      'igem21-meet': '2021 年隊員在線上對學生上課的畫面',
      'igem21-gel': '2021 年隊伍的電泳膠片，多數樣本在同一個位置出現亮帶',
    },
    // 第八十二批（2026-12-18，業主）：年份之後的論文段。時程、閱讀次數、讀者地圖出自業主的 Post-iGEM 家長同意書「去年我們已經完整走過一次」；
    // 14.3 倍出自論文摘要（A65H/L90A/I213S，pretreated mesh textile，相對 wild-type）。作者姓名在圖上已模糊，頁面上也不寫學生姓名。
    pub: {
      kicker: 'Publication',
      h2: '比賽之後，|把研究寫成論文',
      p: '2025 年的題目 Textile Fighters，賽後由學生與老師補做近半年的實驗，通過兩輪審查，刊登於國際期刊 Frontiers in Systems Biology。',
      link: '讀這篇論文', url: 'https://www.frontiersin.org/journals/systems-biology/articles/10.3389/fsysb.2026.1914536/full', out: '（另開分頁）',
      cover: 'paper-cover', coverAlt: '論文首頁：Engineering Thermobifida fusca cutinase variants for the sustainable recycling of PET from cotton-blended textiles，單位 GEMS Academy 標成黃色，作者姓名已模糊',
      tag: '第一單位：GEMS Academy', coverCap: 'Front. Syst. Biol. 6:1914536，CC BY 授權。作者姓名已模糊，單位為後製標示。',
      stats: [['1,601', '次閱讀'], ['48', '天，從投稿到接受'], ['14.3', '倍，最佳酵素變異體在預處理網布上的效果，與原始酵素相比']],
      mapH: '讀者分布', map: 'paper-readers', mapAlt: '世界地圖上的讀者分布：北美、南美、歐洲、非洲、亞洲與大洋洲都有標記', mapCap: 'Frontiers 後台統計，2026 年 11 月 26 日。',
      lineH: '2026 年的投稿過程',
      line: [[0, '6/20', '投稿'], [25, '7/15', '第二稿'], [40, '7/30', '第三稿'], [48, '8/7', '接受'], [80, '9/8', '刊登']],
    },
    // 第七十九批（2026-12-18，業主）：2021 之後加 Advisor 一段。內容取自業主的「GEMS-Taiwan 2027 iGEM Advisor 參與同意書」第一、二、四節；
    // 時數、考核門檻、strike、費用、保密與升學的敘述是內部條款，不寫上來。照片用業主指定的那位 Advisor，圖說不寫名字。
    advisor: {
      kicker: 'Student Advisor',
      h2: '走完一年，|回來帶下一隊',
      p: ['第一年是參與者，第二年開始替別人看見盲點。', 'Advisor 由走完前一年專案的學生擔任，和新隊員使用同樣的資源，在熟悉的實驗室和老師身邊，練習教學、建立制度、帶領團隊。'],
      photos: [
        { slug: 'advisor-demo', alt: '實驗桌前，Advisor 拿著微量吸管示範操作，隊員圍著看' },
        { slug: 'lab-demo-point', alt: 'Advisor 站著指向白板講解，隊員圍著實驗桌看過去' },
      ],
      cap: '2026 年 4 月，Advisor 在實驗室帶隊員練習。',
      h3: '五個階段，五種角色',
      steps: [
        { when: '12–1 月', name: '探路者', d: '研究候選題目，查證文獻與歷年專案，和老師一起評估方向。' },
        { when: '2–3 月', name: '制度建立者', d: '把經驗寫成指南、主持工作坊，讓隊員照著文件就能獨立操作。' },
        { when: '4–6 月', name: '助教', d: '主導一項任務，參與設計討論，提出能改進做法的意見。' },
        { when: '7–8 月', name: '工作線負責人', d: '暑期集訓期間帶一條工作線，做到成果被隊伍採用。' },
        { when: '8–11 月', name: '把關者', d: '和全隊一起完成 wiki 與影片，陪隊員準備評審。' },
      ],
      foot: '每個階段都有具名的產出，由老師依品質驗收。',
    },
    close: {
      h2: '想了解|研究課程？',
      p: '先說說孩子|現在的年級和興趣。',
    },
  },

  en: {
    navLabel: 'iGEM',
    meta: {
      title: 'iGEM High School 2021–2026 | GEMS Academy',
      description: 'GEMS teams in the iGEM High School division, 2021 to 2026: Grand Prize Winner in 2024, a gold medal every year, the Top 10 four years running from 2023, and nine special awards.',
    },
    hero: {
      alt: 'The Grand Jamboree entrance: the green iGEM sign lit up, people in team shirts walking past',
      gp: 'iGEM 2024, High School Grand Prize',
      nums: [['6', 'gold medals', '2021–2026, every year'], ['4', 'years in the Top 10', '2023–2026, running'], ['9', 'special awards', '2022–2026']],
      awardsH: 'Special awards, all years',
      awards: AW9_EN,
    },
    what: {
      photo: 'igem-entrance-welcome',
      alt: 'The Grand Jamboree entrance: a board with welcome in several languages, the iGEM logo and “The World Expo of Synthetic Biology”, people queuing to go in',
      h2: 'What iGEM is',
      p: [
        'iGEM is an international synthetic biology competition. It grew out of a 2003 course at MIT, is run by the non-profit iGEM Foundation, and has had a High School division since 2011.',
        'Over several months each team designs and builds a biological system, documents the work on a public website, and presents it at the Grand Jamboree in Paris in the autumn.',
        'Medals are not a ranking: each team is measured against the bronze, silver and gold criteria. The Grand Prize goes to the overall winner of each division, decided by weighted scores for the project, the presentation and the wiki.',
      ],
      facts: [['2004', 'The first competition, five teams'], ['430+', 'Teams in 2026, from 74 countries and regions'], ['350+', 'Judges in 2026']],
    },
    cycle: {
      h2: 'The iGEM year',
      steps: [
        { m: 3, when: 'Dec–Feb', name: 'Team and question', d: 'Meeting the team, pitching ideas, choosing the project and drawing up a first roadmap.' },
        { m: 3, when: 'Mar–May', name: 'Groundwork', d: 'Lab safety, reading papers and learning lab skills, visits to university and institute labs, and asking people the question touches.' }, // 2026-12-16: a general iGEM year, not one year's topic
        { m: 3, when: 'Jun–Aug', name: 'Building', d: 'Experiments, hardware or software, failing and trying again; taking the question outside the lab and teaching science at schools.' },
        { m: 2, when: 'Sep–Oct', name: 'Tested in public', d: 'Presenting outside the team, asking experts to find the holes, mock judging, and the wiki finished.' },
        { m: 1, when: 'Nov', name: 'Paris', d: 'The Grand Jamboree: the booth, judging, the stage talk.' },
      ],
    },
    stage: {
      h2: 'On the world stage',
      p: 'In 2026, five thousand people came to the Grand Jamboree in Paris. In 2024, a GEMS team won the High School Grand Prize there.',
      alt: 'The main hall of the Grand Jamboree in Paris, full of people, the stage and giant screens far ahead',
      shots: [
        { slug: 'igem24-grand-prize', y: '2024', cap: 'High School Grand Prize, the whole team on stage (photo: iGEM Foundation)', alt: 'On the Grand Jamboree stage in 2024, the screen reads Grand Prize, High School, Winner GEMS-Taiwan, the whole team on stage' },
        // batch 46 (owner): was jam-stage-talk. iGEM Foundation photo from its Flickr, CC BY 2.0; source in src/brand/igem/來源.md
        { slug: 'igem-grand-prize-brick', y: '2024', cap: 'The brick trophy, its plaques naming past winners (photo: iGEM Foundation)', alt: 'A hand holding the green brick trophy of the iGEM High School Grand Prize, an iGEM sticker on its side and plaques with the years and names of past winners from 2011 to 2016' },
      ],
    },
    yearsH: '2026 back to 2021',
    nomsLabel: 'Nominated',
    works: n => `The work from that year (${n})`,
    worksLabel: (n, y) => `The work from that year (${n}), ${y}`,
    years: [
      year('2026', 'en', 'ReLEAF: heat and salt stress in crops', 'Heat and salt hurt a crop before the damage shows. The team had bacteria make protective proteins inside a reactor, let only the protectant flow to the plants, and let sensors in the field and a model decide the dose.'),
      year('2025', 'en', 'Recycling blended textiles', 'Most clothes blend cotton and polyester, and recyclers cannot separate the two. The team engineered enzymes that cut the polyester, three of six faster than the original, and left the cotton to cellulases.'),
      year('2024', 'en', 'The dengue mosquito', 'Dengue control leans on insecticides the mosquitoes have evolved resistance to. The team aimed at the mosquito’s life cycle: larvicidal proteins, a beetroot-peel attractant and a sticky egg trap.'),
      year('2023', 'en', 'Probiotics for coral', 'Bleaching outruns reef restoration, and probiotics will not stay on coral. A biofilm holds the probiotics in the coral’s mucus and switches itself off after a set time, and an underwater sprayer delivers them.'),
      year('2022', 'en', 'Fusarium wilt in bananas', 'Panama disease (TR4) lives in the soil, and nearly all exported bananas are a single cultivar. Soil bacteria secrete a chitinase that breaks the fungus’s wall, and die once they leave the root zone.'),
      year('2021', 'en', 'Taking up vitamin D', 'More than a billion people are short of vitamin D, and the pandemic kept people indoors. Probiotics engineered to make butyrate increase the vitamin D receptors on cells, and went into a fermented food called D-licious.'),
    ],
    alts: {
      'whiteboard-system': 'Two students seen from behind, filling a whiteboard with the system design',
      'whiteboard-flow': 'A whiteboard flow diagram of the bioreactor',
      'seedling-transplant': 'Two hands moving seedlings into a hydroponic box with tweezers',
      'reactor-incubator': 'The wired bioreactor prototype inside an incubator, a peristaltic pump on top',
      'reactor-booth': 'The ReLEAF bioreactor glowing green at the Grand Jamboree booth',
      'reactor-fiber-membrane': 'A white hollow-fibre membrane column standing in a black case beside a blue-capped glass bottle with tubing',
      'field-farmer-basket': 'In a field, a farmer with a bamboo basket talking as team members gather round, one crouching and one kneeling to look at the soil, seen from behind',
      'forum-booth-crowd': 'Adults and children gathered at an outdoor stall, seen from behind reading the boards, team members behind the display',
      'igem24-stage-cheer': 'The whole team cheering with arms raised on the 2024 Grand Jamboree stage',
      'igem22-park-survey': 'A park survey in 2022: two team members with a heart-shaped board, an older respondent on a bench seen from behind',
      'field-trellis-backs': 'Students in ReLEAF shirts following a farmer with a basket to a bamboo trellis, seen from behind',
      'out-nchu-croc': 'At National Chung Hsing University a professor explains at a specimen table, team members in team shirts listening, seen from behind',
      'igem26-hardware-stage': 'Team members raising their trophy on stage under the Best Hardware winners screen',
      'plate-photo-box': 'A hand holding a phone over a light box, photographing an Arabidopsis plate',
      'lpa-first-light': 'The home-built light plate lit up for the first time, a breadboard full of red and black wires and orange labels',
      'igem26-booth-crowd': 'At the Grand Jamboree booth, a team member in a straw hat explains the GEMS-Taiwan screen to the people gathered round',
      'jam-winners-screen': 'The giant screen reads Best Integrated Human Practices, GEMS-Taiwan for the high school division, the whole team on stage',
      'trophies-table': 'Three 2026 iGEM trophies on a table',
      'field-farmer-kneel': 'A farmer kneeling at the edge of a field pointing at seedlings, two students crouched beside her',
      'forum-booth-crowd': 'Visitors gathered at the team’s booth at a farmers’ market, September 2026',
      'jam-stage-talk': 'The team presenting on a Grand Jamboree stage, the bioreactor on the screen behind',
      'igem26-group-prizes': 'The whole team holding their trophies after the 2026 award ceremony in Paris',
      'igem25-recycler-team': 'The team in front of a mountain of used clothes at a recycling plant',
      'igem25-clothes': 'A team member seen from behind in a Textile Fighters shirt, facing a hill of used clothes at a recycling plant',
      'igem25-game': 'The team’s board game, Genetic Match: Textile Fighters, standing on a wooden tray',
      'igem25-school-class': 'A primary classroom: a team member teaching by the screen, pupils seated with their backs to the camera',
      'igem24-beetroot': 'A table by the window piled with beetroot',
      'igem24-grand-prize': 'On the Grand Jamboree stage in 2024, the screen reads Grand Prize, High School, Winner GEMS-Taiwan, the whole team on stage',
      'igem24-stage-talk': 'The 2024 team presenting to a full hall at the Grand Jamboree',
      'igem23-whiteboard-drawing': 'A whiteboard drawn by students: GEMS-Taiwan, Nixie the narwhal, an octopus and a jellyfish',
      'igem23-professor': 'A professor pointing at a coral diagram on the screen, three team members listening from behind',
      'igem23-coral-model': 'A knitted coral reef and coral models on a table, a teacher and two team members looking down',
      'igem22-tbri-visit': 'The team photographed on the lawn at the banana research institute',
      'igem22-stage': 'Four team members on either side of the screen on the Plaza stage, Grand Jamboree 2022',
      'igem22-prize': 'Two masked team members holding the 2022 trophy in the audience',
      'igem21-meet': 'The 2021 team teaching students online',
      'igem21-gel': 'The 2021 team’s gel: most samples show a band at the same place',
    },
    pub: {
      kicker: 'Publication',
      h2: 'After the competition, the research became a paper',
      p: 'Students and mentors added nearly six months of experiments to the 2025 project, Textile Fighters. The paper passed two rounds of review and was published in the international journal Frontiers in Systems Biology.',
      link: 'Read the paper', url: 'https://www.frontiersin.org/journals/systems-biology/articles/10.3389/fsysb.2026.1914536/full', out: ' (opens in a new tab)',
      cover: 'paper-cover', coverAlt: 'First page of the paper, Engineering Thermobifida fusca cutinase variants for the sustainable recycling of PET from cotton-blended textiles, with the affiliation GEMS Academy highlighted and the authors’ names blurred',
      tag: 'Affiliation: GEMS Academy', coverCap: 'Front. Syst. Biol. 6:1914536, CC BY. Authors’ names blurred and affiliation highlighted by us.',
      stats: [['1,601', 'views'], ['48', 'days from submission to acceptance'], ['14.3', 'times the original enzyme: the best variant, on pretreated mesh textile']],
      mapH: 'Where the readers are', map: 'paper-readers', mapAlt: 'A world map of readers, with markers in North and South America, Europe, Africa, Asia and Oceania', mapCap: 'Frontiers statistics, 26 November 2026.',
      lineH: 'From submission to publication, 2026',
      line: [[0, '20 Jun', 'Submitted'], [25, '15 Jul', 'Revision 1'], [40, '30 Jul', 'Revision 2'], [48, '7 Aug', 'Accepted'], [80, '8 Sep', 'Published']],
    },
    advisor: {
      kicker: 'Student advisors',
      h2: 'A year in, back to guide the next team',
      p: ['In the first year they take part. In the second they start to see what others miss.', 'Advisors are students who have completed the previous year’s project. With the same resources as the new team, in a lab and beside mentors they already know, they practise teaching, building systems and leading.'],
      photos: [
        { slug: 'advisor-demo', alt: 'At the bench, an advisor demonstrates with a micropipette while team members watch' },
        { slug: 'lab-demo-point', alt: 'An advisor pointing at a whiteboard while team members look on around the bench' },
      ],
      cap: 'April 2026: an advisor training team members in the lab.',
      h3: 'Five stages, five roles',
      steps: [
        { when: 'Dec–Jan', name: 'Scout', d: 'Researches candidate topics, checks the literature and past projects, and weighs the options with the mentors.' },
        { when: 'Feb–Mar', name: 'System builder', d: 'Turns experience into guides and workshops, so team members can work from the document on their own.' },
        { when: 'Apr–Jun', name: 'Teaching assistant', d: 'Leads one task, joins the design discussions, and suggests changes that improve the work.' },
        { when: 'Jul–Aug', name: 'Workstream lead', d: 'Runs one workstream through the summer intensive until the team adopts the result.' },
        { when: 'Aug–Nov', name: 'Gatekeeper', d: 'Finishes the wiki and the video with the whole team, and helps members prepare for judging.' },
      ],
      foot: 'Every stage has a named piece of work, reviewed by the mentors for quality.',
    },
    close: {
      h2: 'Interested in the research programme?',
      p: 'Start by telling us your child’s grade and interests.',
    },
  },
};
