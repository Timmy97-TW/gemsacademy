// 繁體中文文案。「|」是詞組邊界（標題只在詞組之間換行），「\n」是強制換行。
// 語氣：老師寫給家長的信。只寫學生做了什麼、何時做的；不用驚嘆號，不用「菁英、名師、保證」。
import programs from './pages/programs.mjs';

// the menu's four columns under 培訓課程 are the four groups of the programs page
const cols = programs.zh.groups.map(g => ({ href: 'programs', hash: g.id, title: g.title, line: g.line }));

export default {
  cta: '預約諮詢',
  meta: {
    title: 'GEMS Academy｜台北內湖的學生科學研究孵化中心',
    description: 'GEMS Academy 在台北內湖，有自己的生物實驗室。G5–G12 的學生來自不同學校，在這裡一起做真實的研究。2021 到 2026 年參加 iGEM，六年都拿到金牌；2024 年獲得 Grand Prize Winner，2023 到 2026 年連續四年進入 Top 10。',
  },
  nav: {
    skip: '跳到主要內容', aria: '主選單', menu: '選單',
    // the owner's menu (2026-12-10): 關於 opens two pages; 培訓課程 opens the four groups of the flyer.
    // The seventh, Contact us, is the filled button beside it.
    contact: '聯絡我們', courses: '升學考試與學科', home: '首頁',
    items: [
      { href: 'about', label: '關於', cols: [
        { id: 'about', href: 'about', title: 'GEMS', line: '我們相信什麼，和創辦人。' },
        { id: 'team', href: 'about/team', title: '研究團隊', line: '帶研究的老師，和每天在這裡的同仁。' },
      ] },
      { href: 'programs', label: '培訓課程', cols },
      { href: 'igem', label: 'iGEM' },
      { href: 'research', label: '研究' },
      { href: 'news', label: '最新消息' },
    ],
  },
  a11y: { pause: '暫停照片捲動', play: '繼續照片捲動' },
  hero: {
    kicker: '台北內湖・深耕教育近十年',
    record: { date: '2026.11', label: 'iGEM Grand Jamboree・巴黎・高中組三個獎項' },
    h1: 'G5–G12 學生的\n科學研究|孵化中心',
    lead: '不同學校的學生，|在我們自己的生物實驗室|一起動手做研究：|提問、實驗、|向校外的人報告。',
    alt: '三位穿實驗衣的學生在實驗桌前一起操作燒杯',
    altWide: '十位學生圍著實驗桌做電泳實驗，螢幕上是實驗步驟',
    float: { label: 'iGEM 2021–2026', title: '六年六面金牌' },
    stripLabel: 'GEMS 的實驗室、田野與發表',
    strip: [
      { slug: 'cabinet-over-shoulder', alt: '從學生肩後看：戴手套的手用鑷子處理培養盤' },
      { slug: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上' },
      { slug: 'membrane-tray', alt: '從上方看一位學生低著頭，戴手套的雙手在紅色托盤裡處理樣本' },
      { slug: 'incubator-two-backs', alt: '兩位穿實驗衣的學生背對鏡頭，一起伸手拿發著綠光的試管' },
      { slug: 'seedling-roots', alt: '戴手套的手用鑷子夾起一株帶著長根的幼苗' },
      { slug: 'field-line-walk', alt: '穿著隊服的學生排成一列走在田埂上，背對鏡頭' },
      { slug: 'seedling-transplant', alt: '兩隻手用鑷子把幼苗移進水耕盒' },
      { slug: 'plates-colonies', alt: '黑色桌面上兩片長滿菌落的培養盤，蓋子上有手寫的標記' },
      { slug: 'field-trellis-backs', alt: '穿隊服的學生背影，在田邊的竹架前' },
      { slug: 'pair-laptop-backs', alt: '兩位學生的背影，一人拿著零件、一人看筆電上的程式' },
      { slug: 'plantlets-hand', alt: '一隻手拿著培養皿，裡面是剛發芽的幼苗' },
      { slug: 'trophies-table', alt: '桌上三座 iGEM 2026 獎座' },
    ],
  },
  programmes: {
    h2: 'GEMS 的|四類課程',
    p: '研究是重心；實驗、學科競賽與升學考試，我們也一起顧。',
    link: '看全部課程與適合年級',
    rows: [
      { key: 'research', name: '研究與專題', line: '從讀文獻、做實驗，到寫成論文投稿。', photo: 'write-whiteboard', alt: '一隻手拿白板筆在白板上寫字' },
      { key: 'lab', name: '實驗課程', line: '進實驗室，先把手上的功夫練穩。', photo: 'gel-bluelight', alt: '藍光下的電泳膠，戴手套的手在旁邊' },
      { key: 'clubs', name: '學科競賽', line: 'GEMS Clubs：在一個學科裡走深。', photo: 'notebook-page', alt: '一隻手拿筆，在寫滿的方格記錄本上繼續寫' },
      { key: 'tests', name: '升學考試與學科', line: '申請要過的考試，和學校的課內。', photo: 'classroom-lecture', alt: '教室裡上課的學生背影，木桌與窗邊的植物' },
    ],
  },
  lab: {
    h2: '內湖，|自己的|生物實驗室',
    p: 'G5 到 G12 的學生穿上實驗衣，一起操作、一起記錄，老師在旁邊帶。',
    photos: [
      { slug: 'cabinet-pipette-back', alt: '從身後看一位學生用微量吸管加樣' },
      { slug: 'notebook-bluelight', alt: '學生低頭在藍光下標記樣本，前景是一本寫滿的實驗記錄本' },
      { slug: 'tubing-hands', alt: '戴手套的雙手在量筒上方接管線' },
    ],
  },
  field: {
    h2: '走出|實驗室',
    p: '學生到田裡向農民請教，也去大學、企業和公共論壇，再回中小學教課。聽人說話，也是研究的一部分。',
    p2: '做過一輪研究，|孩子才知道|自己喜歡的是|做實驗、|寫程式，|還是到田裡|找農民聊。',
    rows: [
      [
        { photo: 'field-farmer-kneel', where: '田間', what: '向農民請教', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看' },
        { photo: 'out-nchu-museum', where: '學術界', what: '中興大學', alt: '一位學生的背影，看著大學裡陳列的動物標本' },
      ],
      [
        { photo: 'out-chbio-showroom', where: '產業界', what: '正瀚生技', alt: '兩位穿隊服的學生背影，看著企業展示區的產品' },
        { photo: 'out-forum-dadaocheng', where: '實務界', what: '大稻埕永續座談', alt: '座談會現場，聽眾的背影面向講者與投影幕' },
        { photo: 'out-school-luzhou', where: '回學校教學', what: '蘆洲國小', alt: '國小教室裡，隊員站在前面講解，小學生的背影坐在台下' },
      ],
    ],
  },

  proof: {
    h2: 'iGEM 六年，|六面金牌',
    p: 'iGEM 是源自 MIT 的國際合成生物學競賽，|各國隊伍每年在 Grand Jamboree 發表成果。|GEMS 的學生從 2021 年起每年組隊參賽，|題目自己挑。',
    medal: '金牌',
    years: [
      { y: '2021' },
      { y: '2022', more: [['Best Model'], ['Best Supporting Entrepreneurship']] },
      { y: '2023', top: true, more: [['iGEMers Prize']] },
      { y: '2024', top: true, lead: 'Grand Prize Winner', more: [['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']] },
      { y: '2025', top: true },
      { y: '2026', top: true, more: [['Best Measurement', '最佳量測'], ['Best Hardware', '最佳硬體'], ['Best Integrated Human Practices', '最佳整合人類實踐']] },
    ],
    awards: [['Best Measurement', '最佳量測'], ['Best Hardware', '最佳硬體'], ['Best Integrated Human Practices', '最佳整合人類實踐']],
    verify: '在 iGEM 官方網站查證',
    photos: [
      { slug: 'trophies-table', alt: '桌上三座 iGEM 2026 獎座' },
      { slug: 'jam-cheer-backs', alt: 'Grand Jamboree 觀眾席裡，穿隊服的學生站起來高舉雙手，背對鏡頭' },
      { slug: 'jam-audience-blue', alt: 'Grand Jamboree 的觀眾席，穿隊服的學生背對鏡頭看著舞台' },
    ],
  },
  portfolio: {
    link: '從第一個點開始',
    h2: '每位學生|一份成長檔案',
    p: '我們記錄每位學生的成長，把成果從點連成線，再鋪成面。',
    steps: [
      { mark: '點', h3: '一次實驗', p: '一次實驗、一頁筆記，當天就記下來。', note: '穿上實驗衣照步驟做，老師在旁邊帶。' },
      { mark: '線', h3: '一項研究', p: '幾次結果接起來，成為一張講得清楚的研究海報。', note: '從五月的第一頁實驗記錄，到九月研討會上的海報。' },
      { mark: '面', h3: '一整年的成果', p: '一年的實驗、報告與競賽匯集起來，成為專屬於孩子的真實 portfolio。', note: '五月到十一月，從實驗室、田裡、研討會到巴黎的會場。' },
    ],
  },
  faq: {
    h2: '家長常問的|問題',
    p: '沒列到的，|諮詢時直接問我們。',
    items: [
      { q: 'GEMS 是補習班嗎？', a: '和傳統補習班不同。我們也教學科與考試，但重心是在自己的生物實驗室做研究。' },
      { q: '孩子沒做過實驗，|可以來嗎？', a: '可以。還不知道喜歡什麼也沒關係，我們一起找起點。' },
      { q: '不同學校、|不同年級，|會一起|做研究嗎？', a: '會。G5 到 G12、來自不同學校的學生，在同一個研究裡一起做。' },
      { q: '課程細節與費用|怎麼知道？', a: '費用與時間依方向和年級而定，諮詢時依孩子的情況一次說清楚。' },
    ],
  },
  door: {
    h2: '諮詢|怎麼進行',
    p: '先認識孩子，聯絡您時就能直接談。',
    steps: ['填一份簡單的表單。', '我們依年級與方向準備，再約時間。', '一起談孩子的狀況，再決定要不要開始。'],
    formTitle: '先從兩個問題開始',
    next: '繼續填寫',
    note: '約三分鐘，填到一半也會幫您留著。',
    photo: 'window-monstera',
    alt: '教室窗邊的一盆龜背芋，窗外是城市的樓房',
  },
  close: {
    h2: '每個孩子|都是|一顆寶石，\n一層一層|琢磨',
    p: '還不確定也可以。|先聊聊孩子現在喜歡什麼。',
  },
  footer: {
    lede: '學生科學研究|孵化中心・|台北內湖',
    site: '網站', contact: '聯絡', more: '更多', privacy: '隱私權政策',
    share: 'LINE 傳給家人', motto: 'Vision · Passion · Mission',
  },

  // ───────────── iGEM 歷程（/igem/） ─────────────
  // 事實來源：2021–2026 各年隊伍自己寫的公開 wiki（連結在每一年的列）。這一頁只寫 wiki 上寫過的事。
  igem: {
    meta: {
      title: 'iGEM 2021–2026｜GEMS Academy 的六年',
      description: '從 2026 年的作物逆境往回看到 2021 年的維生素 D：GEMS 的學生每年組一支隊伍，挑一個真實問題做一整年，並把全部過程寫成公開的 wiki。六年都拿到金牌，2024 年獲得 Grand Prize Winner。',
    },
    navLabel: 'iGEM',
    hero: {
      kicker: 'GEMS Academy・2021–2026',
      h1: 'iGEM 的六年，|六個題目',
      lead: '每一年，學生組一支隊伍，|挑一個自己在意的問題做一整年：|讀文獻、設計、進實驗室、|走出去問人，最後上台報告。',
      alt: 'Grand Jamboree 的觀眾席裡，穿隊服的學生站起來高舉雙手，背對鏡頭',
      record: { date: '2026.11', label: 'Grand Jamboree・巴黎・高中組三個獎項' },
    },
    what: {
      h2: 'iGEM 是什麼',
      p: '源自 MIT 的國際合成生物學競賽。各國隊伍用一年設計一套生物系統，把設計、實驗、失敗與修正寫成公開的 wiki，最後在 Grand Jamboree 發表。',
      p2: '每一年的 wiki 都還在，下面的連結會直接帶您到學生自己寫的頁面。',
      alt: 'iGEM 巴黎主會場的空景',
      facts: [
        { k: '一整年', v: '從選題到上台，一支隊伍走完一個完整的研究週期。' },
        { k: '公開', v: '設計、實驗數據與修正過程都寫成 wiki，誰都查得到。' },
        { k: '高中組', v: '2021 年以 KCIS_NewTaipei 的隊名參賽；2022 年起以 GEMS-Taiwan 參賽。' },
      ],
    },
    qLabel: '問題',
    aLabel: '成績',
    nLabel: '提名',
    dLabel: '他們做的',
    now: {
      year: '2026', team: 'GEMS-Taiwan',
      name: 'ReLEAF：作物的高溫與鹽害',
      h2: '2026：|ReLEAF',
      q: '高溫與鹽分讓作物在看得出來之前就先受傷，小農最難即時察覺，也最難用上昂貴的生物製劑。',
      d: '他們用綠光開關控制的細菌分泌幾種保護蛋白，壓低植物的壓力訊號；菌養在中空纖維反應器裡，菌留在裡面、製劑流出來；田裡的感測器與一個數學模型決定今天要給多少。這套設計是在拜訪農民、辦過論壇之後改出來的。',
      tags: ['光控基因開關', 'ACC 去胺酶', '灌流生物反應器', '田間感測'],
      link: '看 2026 的 wiki',
      url: 'https://2026.igem.wiki/gems-taiwan/description',
      photos: [
        { slug: 'field-line-walk', alt: '穿著 ReLEAF 隊服的學生排成一列走在田埂上，背對鏡頭' },
        { slug: 'bench-rig-laptop', alt: '木桌上學生自製的反應器與線路，筆電螢幕顯示量測數據' },
        { slug: 'seedling-transplant', alt: '兩隻手用鑷子把幼苗移進水耕盒，桌上排著由小到大的幼苗' },
      ],
    },
    awards: {
      h2: '在巴黎，|金牌與 Top 10',
      p: '第六年的隊伍拿到金牌、進入 Top 10，並在 Grand Jamboree 高中組拿下三個獎項：量測、硬體，以及把研究和人連起來的整合人類實踐。',
      list: [['Gold Medal', '金牌'], ['Top 10', ''], ['Best Measurement', '最佳量測'], ['Best Hardware', '最佳硬體'], ['Best Integrated Human Practices', '最佳整合人類實踐']],
      noms: [['Best Village Project', '最佳村落專題'], ['Best Wiki', '最佳 wiki'], ['Best Presentation', '最佳簡報']],
      date: '2026.11',
      photos: [
        { slug: 'reactor-booth', alt: 'Grand Jamboree 攤位上，學生做的生物反應器發著綠光' },
        { slug: 'trophies-table', alt: '桌上三座 iGEM 2026 獎座' },
        { slug: 'jam-audience-blue', alt: 'Grand Jamboree 的觀眾席，穿隊服的學生背對鏡頭看著舞台' },
      ],
    },
    years: {
      h2: '在那之前，|還有五年',
      p: '題目都是學生自己挑的。從 2025 往回到 2021。',
      link: '看 wiki',
      note: '每一年的照片，都在當年的 wiki 上。',
      items: [
        {
          year: '2025', team: 'GEMS-Taiwan', name: '混紡衣料的回收',
          q: '衣服多是棉與聚酯的混紡，回收處理不了混在一起的兩種纖維。',
          d: '改造會切聚酯的酵素，六個突變體裡三個更快；棉交給纖維素酶，兩種纖維分開處理。那一年也在大稻埕辦了一場永續活動。',
          tags: ['PET 分解酵素', '纖維素酶', '混紡回收'],
          url: 'https://2025.igem.wiki/gems-taiwan/description',
          awards: [['Gold Medal', '金牌'], ['Top 10']],
          noms: [['Best Village Project', '最佳村落專題'], ['Best Wiki', '最佳 wiki'], ['Best Education', '最佳教育'], ['Best Model', '最佳模型'], ['Best Measurement', '最佳量測']],
        },
        {
          year: '2024', team: 'GEMS-Taiwan', name: '登革熱的病媒蚊',
          q: '登革熱防治靠化學殺蟲劑，而蚊子已經演化出抗藥性。',
          d: '從蚊子的生活史下手：重組的殺幼蟲蛋白、甜菜根皮誘引劑，和黏性的產卵誘捕器。',
          tags: ['生物殺幼蟲蛋白', '甜菜根皮誘引劑', '產卵誘捕器'],
          url: 'https://2024.igem.wiki/gems-taiwan/',
          awards: [['Grand Prize Winner', '高中組總冠軍'], ['Finalist', '決賽隊伍'], ['Top 10'], ['Gold Medal', '金牌'], ['Best Wiki', '最佳 wiki'], ['Best Project Promotion Video', '最佳專題影片'], ['Best New Basic Part', '最佳新基礎元件']],
          noms: [['Best Presentation', '最佳簡報'], ['Best Education', '最佳教育'], ['Best Model', '最佳模型']],
        },
        {
          year: '2023', team: 'GEMS-Taiwan', name: '珊瑚礁的益生菌',
          q: '珊瑚白化與疾病擴散得比復育快，益生菌很難留在珊瑚身上。',
          d: '工程菌先長一層生物膜當膠，把益生菌黏在珊瑚的黏液上；膜會定時關掉，菌一離群就自毀，用水下噴霧裝置送菌。',
          tags: ['珊瑚益生菌', '生物膜', '自毀開關', '水下硬體'],
          url: 'https://2023.igem.wiki/gems-taiwan/description',
          awards: [['Gold Medal', '金牌'], ['Top 10'], ['iGEMers Prize', '參賽者票選']],
        },
        {
          year: '2022', team: 'GEMS-Taiwan', name: '香蕉的黃葉病',
          q: '黃葉病 TR4 從土裡感染香蕉，而出口的香蕉幾乎是同一個品種，一旦擴散就難擋。',
          d: '讓土裡的枯草桿菌分泌幾丁質酶，分解真菌的細胞壁；再以香蕉根部的蘋果酸為訊號，菌一離開根圈就自毀。',
          tags: ['枯草桿菌', '幾丁質酶', '根圈開關'],
          url: 'https://2022.igem.wiki/gems-taiwan/description',
          awards: [['Gold Medal', '金牌'], ['Best Supporting Entrepreneurship', '最佳創業支持'], ['Best Model', '最佳模型']],
          noms: [['Safety and Security Award', '安全與保安'], ['Best Wiki', '最佳 wiki'], ['Best Education', '最佳教育']],
        },
        {
          year: '2021', team: 'KCIS_NewTaipei', name: '維生素 D 的吸收',
          q: '全球有超過十億人維生素 D 不足，補充劑忘了吃就斷。疫情期間大家待在室內，曬得更少：隊伍自己發的問卷在十二天內收到 1355 份回覆，其中 1055 人沒注意過自己的攝取量。',
          d: '改造會產丁酸的益生菌：丁酸讓細胞上的維生素 D 受體變多，身體更用得上原本就有的維生素 D，再把菌做進發酵食品，取名 D-licious。實驗上用梯度 PCR 找出黏合溫度，再以 SDS-PAGE 確認兩個誘導菌落做出了目標蛋白。疫情讓學校關門，他們把衛教簡報改成線上版，分成進階、一般與中文三種講給不同對象聽。',
          tags: ['益生菌', '丁酸', '維生素 D 受體', '發酵食品'],
          url: 'https://2021.igem.org/Team:KCIS_NewTaipei/Description',
          awards: [['Gold Medal', '金牌']],
        },
      ],
    },
    // 2026-12-10 改版：六年依年份排開，每一年有照片、題目、成績與 wiki 連結。
    // marks 只寫成績清單算得出來的事；照片來自各年 wiki（2024 的頒獎台照片來自本機照片池）。
    story: {
      kicker: 'GEMS Academy・2021–2026',
      h1: 'iGEM 的六年，|六個題目',
      lead: '每一年，學生組一支隊伍，挑一個自己在意的問題做一整年。六年都拿到金牌，2024 年拿下高中組 Grand Prize，2023 年起連續四年進入 Top 10。',
      tiles: [
        { n: '6', k: '面金牌', v: '2021–2026，每一年' },
        { n: 'Grand Prize', k: 'Winner', v: '2024・高中組' },
        { n: 'Top 10', k: '連續四年', v: '2023–2026' },
      ],
      heroPhoto: { slug: 'igem26-group-prizes', alt: '2026 年巴黎頒獎典禮後，全隊在會場舉著獎座合影' },
      h2: '2026 回到 2021，|一年一個題目',
      p: '題目都是學生自己挑的。每一年寫三件事：想解決什麼問題、學生做了什麼、拿到什麼成績。',
      jump: '年份',
      wiki: '看這一年的 wiki',
      marks: {
        2021: '第一面金牌',
        2022: '第一次拿到單項獎',
        2023: '第一次進入 Top 10',
        2024: 'Grand Prize Winner',
        2025: '連續第三年 Top 10',
        2026: '金牌、Top 10 與三個單項獎',
      },
      photos: {
        2021: [
          { slug: 'igem21-gel', alt: '2021 年隊伍的電泳膠片：菌落 PCR 的結果，多數樣本在同一個位置出現亮帶' },
          { slug: 'igem21-class-talk', alt: '2021 年隊員站在教室前面，用投影片向坐在桌前的學生講維生素 D 不足' },
        ],
        2022: [
          { slug: 'igem22-class-talk', alt: '兩位隊員站在教室講台前，向學生介紹香蕉黃葉病' },
          { slug: 'igem22-park-survey', alt: '公園裡，兩位隊員拿著心形看板站著說明，受訪的長者坐在長椅上背對鏡頭' },
          { slug: 'igem22-tbri-visit', alt: '參訪香蕉研究所時，隊員一行人在園區的草地上合影' },
        ],
        2023: [
          { slug: 'igem23-beach-cleanup', alt: '淨灘結束後，參加的人在沙灘上和一袋袋撿起的垃圾合影' },
          { slug: 'igem23-expert-screen', alt: '兩位隊員和一位受訪者站在投影幕前，指著珊瑚的圖解討論' },
          { slug: 'igem23-workshop', alt: '夏令營的教室裡，學生分組圍著長桌討論' },
        ],
        2024: [
          { slug: 'igem24-grand-prize', alt: '2024 年 Grand Jamboree 的舞台上，螢幕寫著 Grand Prize, High School，Winner 是 GEMS-Taiwan，全隊在台上合影' },
          { slug: 'igem24-class-talk', alt: '兩位隊員在國中教室的講台前介紹合成生物學，台下的學生背對鏡頭' },
          { slug: 'igem24-stage-talk', alt: '2024 年 Grand Jamboree 的舞台上，隊伍對滿場觀眾報告，螢幕是產卵實驗的結果' },
          { slug: 'igem24-stage-cheer', alt: '2024 年 Grand Jamboree 的舞台上，全隊高舉雙手歡呼' },
        ],
        2025: [
          { slug: 'igem25-recycler', alt: '隊員站在回收廠裡，身後是堆成小山的舊衣' },
          { slug: 'igem25-booth', alt: '隊員在市集的攤位上，指著看板向民眾解說' },
          { slug: 'igem25-school-class', alt: '國小教室的廣角：隊員站在前面的螢幕旁上課，穿黃色制服的學童坐在座位上背對鏡頭' },
        ],
        2026: [
          { slug: 'jam-winners-screen', pos: '18% 50%', alt: '巴黎的頒獎台上，螢幕寫著 Best Integrated Human Practices 高中組得主 GEMS-Taiwan，全隊站在台上' },
          { slug: 'igem26-reveal', alt: '頒獎典禮的觀眾席，聽到隊名的學生跳起來歡呼' },
          { slug: 'igem26-booth-crowd', alt: '巴黎會場裡，人群圍著 ReLEAF 攤位的螢幕' },
          { slug: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看' },
          { slug: 'bench-rig-laptop', alt: '木桌上學生自製的反應器與線路，筆電螢幕顯示量測數據' },
          { slug: 'trophies-table', alt: '桌上三座 iGEM 2026 獎座' },
        ],
      },
    },
    shape: {
      h2: '一年的研究，|怎麼走',
      p: '每一年的路徑都一樣：先找到問題，再把它做成可以驗證的東西，最後講給別人聽。',
      steps: [
        { n: '01', h3: '選題與讀文獻', p: '從學生自己在意的事情開始，查到能講清楚問題為止。', photo: 'whiteboard-system', alt: '兩位學生在白板上畫滿系統設計' },
        { n: '02', h3: '設計與實驗', p: '在自己的實驗室裡做，做不出來就改設計，再做一次。', photo: 'plantlets-hand', alt: '手上拿著培養皿裡的幼苗' },
        { n: '03', h3: '走出去問人', p: '拜訪農民、研究者與政府機構，把聽到的話帶回設計裡。', photo: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看' },
        { n: '04', h3: '上台報告', p: '把一整年寫成 wiki，再到 Grand Jamboree 向各國隊伍報告。', photo: 'jam-stage-talk', alt: '團隊站在 Grand Jamboree 的舞台上報告，身後的螢幕是他們的生物反應器' },
      ],
    },
    close: {
      h2: '下一個題目，|還沒有人做',
      p: '想知道孩子適不適合，|先聊聊他現在喜歡什麼。',
    },
  },


  // ───────────── 課程與考試（/courses/） ─────────────
  // 只寫業主給過的事實（首頁五個方向裡的「學校學科」與「標準化測驗」）：AP、IB、IGCSE 的課內內容，
  // SAT、TOEFL 等申請要用的測驗。不列課表、不寫時數、不寫價格，也不保證分數。
  courses: {
    meta: {
      title: '課程與考試｜GEMS Academy',
      description: 'GEMS Academy 的課內與考試：AP、IB、IGCSE 的學科內容，以及 SAT、TOEFL 等申請要用的測驗。研究是重心，課內與考試一起顧。',
    },
    navLabel: '課程與考試',
    hero: {
      kicker: 'GEMS Academy・G5–G12',
      h1: 'AP、IB、IGCSE，|和申請要用的測驗',
      lead: '研究是重心，|學校的成績|和申請要考的試，|我們也一起顧。',
      alt: '教室裡上課的學生背影，木桌與窗邊的植物',
    },
    why: {
      h2: '為什麼|放在同一個地方',
      p: '一個孩子的一週就只有這麼多。研究、課內、考試分在三個地方，光是路上就先去掉一塊。',
      p2: '放在一起還有一件事比較省力：這學期哪一科在吃力，不必等成績單出來才發現。',
      alt: '教室窗邊的一盆龜背芋，窗外是城市的樓房',
      link: '先聊聊孩子現在的狀況',
    },
    subjects: {
      h2: '學校學科',
      p: 'AP、IB、IGCSE 的課內內容。課本上的名詞，在實驗室裡親手量過一次，就不再只是名詞。',
      marks: ['AP', 'IB', 'IGCSE'],
      note: '要上哪幾科，見面時一起看。',
      alt: '戴手套的手拿著微量吸管，把樣本點到試紙上',
    },
    tests: {
      h2: '標準化測驗',
      p: 'SAT、TOEFL 等申請要用的測驗。該練的題目、該背的字，我們陪著一步一步做完。',
      alt: '空的教室：木桌、白板，和看得見實驗室的窗',
      facts: [
        { k: '為了申請', v: '每一項考試，都對著孩子要送出的那份申請準備。' },
        { k: '照時程排', v: '哪一項先考、哪一項可以晚一點，照申請的時間排。' },
        { k: '陪著練', v: '該做的練習，一題一題陪他做完。' },
      ],
      note: '一週幾次、從哪裡開始，見面時依孩子的情況一起排。',
    },
    close: {
      h2: '先從孩子|現在的狀況開始',
      p: '說說他的年級、體系，|和最近覺得吃力的地方。',
    },
  },

  // ───────────── 學科競賽（/clubs/） ─────────────
  // 業主交代：不要把比賽名稱寫出來，模糊處理即可。所以這一頁只寫「為什麼走深」與「怎麼走」，
  // 不列任何比賽名稱、年度或名次；可公開查證的成果一律指回 iGEM 那一頁。
  clubs: {
    meta: {
      title: '學科競賽｜GEMS Academy',
      description: 'GEMS Clubs：給想在單一學科走深、也想到國際場合比一次的學生。適合哪一個比賽，見面時依孩子的學科與年級一起看。',
    },
    navLabel: '學科競賽',
    hero: {
      kicker: '學科競賽',
      h1: 'GEMS Clubs，|給想在一科|走到最深的孩子',
      foot: 'G5–G12・台北內湖・深耕教育近十年',
      lead: '有些孩子對一個學科特別著迷。|GEMS Clubs 是為他們開的：|在一個學科裡往深處走，|再到國際的場合上比一次。',
      alt: 'Grand Jamboree 的觀眾席，穿隊服的學生背對鏡頭看著舞台',
    },
    what: {
      h2: '一個學科，|一小群人',
      p: '挑一個學科往課本後面走：讀原文、做難的題目、彼此講解，講到清楚為止。',
      alt: '兩位學生的背影湊在一起，一人看筆電上的程式',
      facts: [
        { k: '走深', v: '先挑一個學科，慢慢往深處走。' },
        { k: '有人一起', v: '對同一科著迷的孩子在一起，彼此帶著往前。' },
        { k: '上場', v: '練到最後，到場上比一次，比完的收穫留在他的成長檔案裡。' },
      ],
    },
    path: {
      h2: '走深的路，|大概是這樣',
      p: '每個學科不一樣，往深處走的順序倒是差不多。',
      chapters: [
        { n: '01', h3: '先把底補平', p: '先把課內該會的補齊，後面才走得遠。', photo: 'notebook-page', alt: '一隻手拿筆，在寫滿的方格記錄本上繼續寫' },
        { n: '02', h3: '往課本後面走', p: '讀原文、做難的題目；碰到不會的就停下來，查到清楚為止。', photo: 'study-alone', alt: '一位學生的背影，獨自坐在教室裡，面前是寫滿的白板' },
        { n: '03', h3: '講給別人聽', p: '講給別人聽一次，就知道哪裡還不夠清楚。', photo: 'write-whiteboard', alt: '一隻手拿白板筆在白板上寫字' },
        { n: '04', h3: '上場', p: '到場上比一次。比完回來，把學到的寫進自己的檔案。', photo: 'forum-hall', alt: '講廳裡聽眾的背影，台上的學生正在報告' },
      ],
    },
    quiet: {
      h2: '適合哪一個比賽，|見面時一起看',
      p: '要看孩子的學科、年級和現在的程度。',
      p2: '公開查得到的成果，都在 iGEM 那一頁。',
      link: '看 iGEM 的六年',
      alt: '學生在研討會上向教授講解研究海報',
    },
    close: {
      h2: '他最近|在哪一科|停不下來？',
      p: '先從這個講起，|我們再談|接下來怎麼走。',
    },
  },

  // ───────────── 諮詢表單（/enquire/） ─────────────
  form: {
    title: '預約諮詢｜GEMS Academy',
    description: '三個步驟預約 GEMS Academy 的諮詢：學生背景、想了解的方向、聯絡方式。',
    h1: '預約諮詢',
    intro: '三個步驟，約三分鐘。先認識孩子，聯絡您時就能直接談。',
    after: { title: '送出之後', steps: ['我們依年級與方向準備。', '和您約一個方便的時間。', '一起談孩子的狀況，再決定要不要開始。'] },
    reach: { title: '直接聯絡', line: '官方 LINE ID', phone: '電話諮詢', address: 'GEMS 地址' },
    privacyLine: '資料只用來回覆這次諮詢與安排說明。',
    privacyLink: '個資告知全文',
    progress: '步驟 {n} / 3',
    required: '必填', optional: '選填',
    back: '上一步',
    saved: '已保留上次填寫的內容',
    clear: '清除重填', clearConfirm: '再按一次，確定清除',
    noscript: '這份表單需要開啟 JavaScript，請開啟後再試。',
    noscriptContact: '也可以直接與我們聯絡：{contact}',
    steps: [
      { title: '學生背景', next: '下一步：想了解的方向' },
      { title: '想了解的方向', next: '下一步：聯絡方式' },
      { title: '聯絡方式', next: '送出預約' },
    ],
    role: { label: '填表的是', options: [['parent', '家長'], ['student', '學生本人'], ['other', '其他']], error: '請選一項。' },
    grade: { label: '孩子現在的年級', labelStudent: '你現在的年級', error: '請選年級。' },
    // 業主 2026-12-10：學校改成選擇題，同仁就不用再問。前十所是業主列的；其餘是台北、新北、新竹常見的
    // 國際與雙語學校，由我們補上，業主可以增刪。代碼會寫進試算表（ops/apps-script/Code.gs 的 L.school 要同步）。
    school: { label: '就讀的學校', error: '請選孩子就讀的學校。',
      groups: [
        { label: '台北・新北', options: [['tas', 'TAS 台北美國學校'], ['tes', 'TES 台北歐洲學校'], ['kcis-xiugang', 'KCIS 康橋・秀岡'], ['kcis-linkou', 'KCIS 康橋・林口'], ['kcis-qingshan', 'KCIS 康橋・青山'], ['aaia', 'AAIA 亞美'], ['dis', 'DIS 道明'], ['fhjh', 'FHJH 復興'], ['wego', 'WEGO 薇閣'], ['tsaihsing', '再興'], ['chingshin', '靜心'], ['lihjen', '立人'], ['kss', '奎山 KSS'], ['gca', 'GCA 恩慈'], ['morrison', 'Morrison 馬禮遜'], ['nanshan', '南山']] },
        { label: '新竹', options: [['kcis-hsinchu', 'KCIS 康橋・新竹'], ['ibsh', 'IBSH 竹科實中雙語部'], ['nehs', 'NEHS 竹科實中'], ['pas', 'PAS 亞太美國學校'], ['his', 'HIS 新竹國際學校'], ['hcas', 'HCAS 新竹縣美國學校']] },
        { label: '其他', options: [['public', '公立國中／高中'], ['overseas', '海外就學（線上上課）'], ['homeschool', '自學'], ['other', '其他']] },
      ] },
    schoolOther: { label: '學校名稱', error: '請填學校名稱。' },
    curriculum: { label: '學校的課程體系',
      options: [['ap', 'AP'], ['ib', 'IB'], ['igcse', 'IGCSE／A-Level'], ['tw108', '108 課綱'], ['other', '其他／不確定']] },
    interests: { label: '想了解哪些方向', hint: '可複選。', error: '請至少選一項。',
      options: [['research', '研究與專題（含 iGEM）'], ['lab', '實驗課程'], ['competition', '學科競賽 GEMS Clubs'], ['tests', '升學考試'], ['subjects', '學校學科與英文'], ['advise', '還不確定，請給建議']] },
    competition: { label: '想專攻的學科', hint: '可複選。', options: [['biology', '生物'], ['chemistry', '化學'], ['physics', '物理'], ['math', '數學'], ['humanities', '人文'], ['economics', '經濟']] },
    tests: { label: '準備哪一項考試', hint: '可複選。', options: [['ap', 'AP'], ['ib', 'IB'], ['igcse', 'IGCSE／A-Level'], ['sat', 'SAT'], ['psat', 'PSAT'], ['toefl', 'TOEFL'], ['ielts', 'IELTS'], ['ssat', 'SSAT'], ['isee', 'ISEE']] },
    subjects: { label: '想加強的科目', hint: '可複選。', options: [['math', '數學'], ['science', '自然'], ['social', '社會'], ['english', '英文閱讀與寫作']] },
    topic: { label: '有沒有想研究的主題', hint: '還沒有也沒關係。' },
    start: { label: '希望什麼時候開始', error: '請選一個時間。',
      options: [['asap', '盡快'], ['month', '一個月內'], ['term', '下學期'], ['summer', '暑假'], ['exploring', '還在了解']] },
    message: { label: '還有什麼想讓我們先知道的', hint: '例如孩子的興趣，或最近遇到的困難。' },
    parentName: { label: '家長姓名', labelOther: '聯絡人姓名', hint: '只留姓氏也可以。', error: '請填聯絡人的姓名。' },
    studentName: { label: '學生姓名或暱稱' },
    phone: { label: '手機', error: '請填 09 開頭的 10 碼手機，海外號碼請加國碼。' },
    email: { label: 'Email', error: '請填完整的 Email。' },
    channel: { label: '希望我們怎麼聯絡您', hintLine: '選 LINE 的話，送出後加我們好友就好。', error: '請選一種聯絡方式。', options: [['line', 'LINE'], ['phone', '電話'], ['email', 'Email']] },
    times: { label: '方便接電話的時段', hint: '可複選。', options: [['weekday-day', '平日白天'], ['weekday-eve', '平日晚上'], ['weekend', '週末']] },
    consent: { label: '我已閱讀並同意個資告知，同意 GEMS Academy 為回覆這次諮詢而聯絡我。', labelStudent: '家長已讀過個資告知，並同意 GEMS Academy 為回覆這次諮詢與家長聯絡。', error: '請先勾選同意。' },
    marketing: { label: '願意收到 GEMS 的活動與課程消息（選填）。' },
    studentNote: '這一步請和家長一起填，我們會先聯絡家長。',
    fix: '還有 {n} 個欄位要再看一下。',
    sending: '送出中…',
    failed: '連線不穩，沒有送出。填好的內容都還在，請再試一次。',
    notConnected: '表單暫時無法送出，填好的內容已幫您留著。',
    preview: '預覽模式：這次沒有真的送出資料。',
    done: {
      h2: '已收到，謝謝您',
      next: '我們會用您選的方式和您聯絡，一起約諮詢的時間。',
      nextDays: '我們會在 {n} 個工作天內，用您選的方式和您聯絡，一起約諮詢的時間。',
      another: '再為另一個孩子預約',
      line: '想快一點，也可以直接加我們的 LINE（ID：{id}）。',
      lineChosen: '請按下面的按鈕加我們 LINE 好友（ID：{id}），我們就在 LINE 回覆您。',
      nextLine: '若沒收到您的 LINE 訊息，我們會打您留的手機。',
      lineBtn: '加 LINE 好友',
      lineText: '您好，我剛填了 GEMS Academy 的諮詢表單（{summary}）。',
      heard: { label: '您是怎麼知道 GEMS 的', hint: '', thanks: '謝謝，已記下。',
        options: [['friend', '親友介紹'], ['school', '學校或老師'], ['search', '網路搜尋'], ['social', '社群媒體'], ['event', '活動或論壇'], ['other', '其他']] },
      home: '回到首頁',
    },
    summary: { grade: 'G{g}', sep: '・', join: '、', interests: '想了解：' },
  },

  privacy: {
    title: '隱私權政策與個資告知｜GEMS Academy',
    description: 'GEMS Academy 如何蒐集、使用與保護您在諮詢表單中提供的個人資料。',
    h1: '隱私權政策與個資告知',
    updated: '版本 {v}',
    intro: '您在諮詢表單填寫的資料，我們只用來回覆這次諮詢與安排說明；活動消息要您另外勾選才會寄。以下依《個人資料保護法》第 8 條向您說明。',
    sections: [
      { h: '誰在蒐集', p: ['{entity}（以下稱「我們」），位於{district}。'] },
      { h: '蒐集的目的', p: ['回覆您的諮詢、安排說明，以及這次諮詢的後續聯絡；在您另外勾選同意時，寄送活動與課程消息。'] },
      { h: '蒐集哪些資料', p: ['聯絡人姓名、手機或 Email（依您選的聯絡方式）、方便聯絡的時段（選填）；學生的年級、學校類型與課程體系，以及姓名或暱稱（選填）；您勾選的方向與留言；您怎麼知道我們（選填）；以及處理這次諮詢需要的技術紀錄：送出時間、頁面語言、您從哪個頁面過來，和填寫所花的秒數（用來擋掉機器人）。', '我們不在表單裡蒐集身分證字號、成績單或健康資料，也請不要在留言中提供。'] },
      { h: '利用的期間、地區、對象與方式', p: ['期間：自您送出起，到這次諮詢的目的完成為止；您可以隨時要求我們提前刪除。成為學生之後，另依入學文件辦理。', '地區與對象：在台灣利用。資料存放在我們使用的 Google 雲端服務（伺服器可能位於境外），每一筆諮詢也會以通知信寄到負責同仁的工作信箱；只有負責諮詢與教務的同仁可以查看。我們不出售、不提供給第三方做行銷。', '方式：以您在表單選的方式與您聯絡。'] },
      { h: '您的權利', p: ['依《個人資料保護法》第 3 條，您可以向我們查詢或請求閱覽、製給複製本、補充或更正、停止蒐集處理利用，以及刪除您的資料；勾選過活動消息的，也可以隨時要求停止。{contact}'] },
      { h: '不提供資料的影響', p: ['標示「必填」的欄位如果沒有填，我們就無法與您聯絡或安排諮詢。'] },
      { h: '未成年學生', p: ['學生本人填表時，請和家長一起填寫聯絡方式。我們會先聯絡家長，告知這份資料的來源，取得家長同意後才安排後續。'] },
      { h: '網站上的照片', p: ['網站上的照片都是 GEMS 學生與老師在課程與活動中的真實紀錄。照片中的當事人或家長如果希望撤下某張照片，請與我們聯絡。'] },
      { h: 'Cookie 與第三方服務', p: ['本網站不使用廣告追蹤 Cookie。表單填到一半的內容只保存在您自己的裝置上（瀏覽器的本機儲存），送出或按「清除重填」後即刪除。', '網頁字型由 Google Fonts 提供；載入字型時，您的瀏覽器會連線到 Google 的伺服器。'] },
    ],
    contactSet: '請寫信到 {email}，我們會依法定期限回覆。',
    contactUnset: '請在我們與您聯絡時告訴我們，我們會依法定期限回覆。',
    back: '回到首頁',
  },
};
