// 繁體中文文案。「|」是詞組邊界（標題只在詞組之間換行），「\n」是強制換行。
// 語氣：老師寫給家長的信。只寫學生做了什麼、何時做的；不用驚嘆號，不用「菁英、名師、保證」。
export default {
  cta: '預約諮詢',
  // 2026-12-11（G4）：內文的聯絡按鈕（關於、研究頁、頁尾結尾那一屏）用「先和我們談一次」，連到 enquire/；導覽列、首頁（首屏與內文）、頁尾連結照舊用 cta
  talk: '先和我們談一次',
  meta: {
    title: 'GEMS Academy｜台北內湖 G5–G12 的研究、實驗、學術競賽與升學課程',
    // 2026-12-11（polish iGEM 用法第 3 條）：先講四類課程，iGEM 只是其中一項的成績
    // 2026-12-16（Lika WEB-005 第 1、4 點）：先講四類課程，實驗室改寫成大學等級的科研實驗室
    description: 'GEMS Academy 在台北內湖，G5–G12 的學生來自不同學校。課程分四類：研究與專題、實驗課程、學術競賽、升學考試與學科，上課用的是大學等級的科研實驗室。2021 到 2026 年參加 iGEM，六年都拿到金牌。',
  },
  nav: {
    skip: '跳到主要內容', aria: '主選單', menu: '選單', expand: '展開「%s」選單',
    // 2026-12-10 架構調整：網站收成三根柱子。關於＝我們是誰；研究＝我們做的研究（iGEM 併進來排第一）；
    // 課程、常見問題、預約諮詢＝怎麼開始。合作、加入研究隊伍放頁尾。
    contact: '聯絡我們', courses: '升學考試與學科', home: '首頁',
    items: [
      { href: 'about', label: '關於', cols: [
        { id: 'about', href: 'about', title: 'GEMS', line: '我們相信什麼，怎麼做研究。' },
        { id: 'admissions', href: 'admissions', title: '升學與競賽成果', line: '學生錄取的學校，和各學科的競賽成績。' },
        { id: 'team', href: 'about/team', title: 'GEMS 團隊', line: '帶研究的老師，和每天在這裡的同仁。' },
        { id: 'join', href: 'join', title: '加入我們', line: '研究員、課程老師、競賽帶隊老師、行政與升學輔導。' },
      ] },
      { href: 'research', label: '研究', cols: [
        { id: 'igem', href: 'igem', title: 'iGEM 六年', line: '2021 到 2026，六個題目，六面金牌。' },
        { id: 'works', href: 'works', title: '研究成果', line: '六年做出來的論文、裝置、軟體與教材。' },
        { id: 'collaborate', href: 'collaborate', title: '合作紀錄', line: '隊伍請教過、拜訪過的大學、研究機構、企業與農民。' },
      ] },
      { href: 'programs', label: '課程' },
      { href: 'news', label: 'GEMS 消息' }, // 2026-12-11 業主改名
      { href: 'faq', label: '常見問題' },
    ],
  },
  a11y: { pause: '暫停照片捲動', play: '繼續照片捲動', prev: '上一張照片', next: '下一張照片' },
  hero: {
    kicker: '台北內湖', // 2026-12-16（Lika WEB-005 第 2 點）：拿掉「2019 年創立」；更早是「深耕教育近十年」
    record: { date: '2026.11', label: 'iGEM Grand Jamboree・巴黎・高中組三個獎項' },
    // 2026-12-16（Lika WEB-005 第 1 點）：不只定位在科學研究，首屏改成四類課程；原為「科學研究|孵化中心」／A Science Research Incubator
    h1: '研究、實驗、|競賽與學科',
    h1sub: 'Research, Labs, Competitions & Subjects',
    lead: '不同學校的學生，|在這裡做研究、上實驗課、|準備學術競賽，|也顧好升學考試與學科。',
    alt: '三位穿實驗衣的學生在實驗桌前一起操作燒杯',
    altWide: '十位學生圍著實驗桌做電泳實驗，螢幕上是實驗步驟',
    float: { label: 'iGEM 2021–2026', title: '六年六面金牌' },
    stripLabel: 'GEMS 的實驗室、田野與發表',
    strip: [
      { slug: 'cabinet-over-shoulder', alt: '從學生肩後看：戴手套的手用鑷子處理培養盤' },
      { slug: 'plate-seedlings-hand', alt: '一隻手托著圓形培養皿，裡面長滿綠色的幼苗' },
      { slug: 'field-woods-backs', alt: '穿隊服的學生排成一列走進樹林裡的小路，背對鏡頭' },
      { slug: 'lab-plate-draw', alt: '戴手套的手用玻璃棒在培養皿上塗菌' },
      { slug: 'jam-cheer-fists', alt: '巴黎頒獎典禮的觀眾席，穿隊服的學生站起來舉拳歡呼，背對鏡頭' },
      { slug: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上' },
      { slug: 'seedling-roots', alt: '戴手套的手用鑷子夾起一株帶著長根的幼苗' },
      { slug: 'field-kneel-soil', alt: '一位穿隊服的學生跪在田裡，兩手伸進翻過的土' },
      { slug: 'incubator-two-backs', alt: '兩位穿實驗衣的學生背對鏡頭，一起伸手拿發著綠光的試管' },
      { slug: 'plantlets-hand', alt: '一隻手拿著培養皿，裡面是剛發芽的幼苗' },
      { slug: 'plate-two-heads', alt: '兩位穿實驗衣的學生低著頭，一起在同一個培養盤上挑種子' },
      { slug: 'data-map-hands', alt: '一隻手在台灣形狀的白色模型上接電線，桌上放著工具' },
    ],
  },
  programmes: {
    h2: 'GEMS 的|四類課程',
    p: '從研究到學科考試，|依孩子的年級與方向，|挑適合的開始。', // 2026-12-16（Lika WEB-005 第 6 點）：原為「研究是重心；…」，四類份量平均
    link: '看全部課程與適合年級',
    rows: [
      { key: 'research', name: '研究與專題', line: '從讀文獻、做實驗，到把結果寫出來、講出來。', photo: 'lab-bench-backs', alt: '實驗室裡，穿實驗衣的學生沿著實驗台操作' },
      { key: 'lab', name: '實驗課程', line: '在實驗室學操作、觀察和記錄。', photo: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上' },
      { key: 'clubs', name: '學術競賽', line: 'GEMS Clubs：|生物、物理、化學、|經濟、數據科學。', photo: 'class-lesson', alt: '大教室上課中，學生坐在木桌前的背影' },
      { key: 'tests', name: '升學考試與學科', line: 'SAT、AP、IB，|和國際課程的|學科 GPA。', photo: 'class-lecture-wide', alt: '坐滿的大教室，學生在木桌前聽課，桌上是筆電' },
    ],
  },
  lab: {
    h2: '大學等級的|科研實驗室', // 2026-12-16（Lika WEB-005 第 4 點）：原為「內湖，|自己的|生物實驗室」
    photos: [
      { slug: 'bench-tubes', alt: '實驗桌上的小離心機、一排貼著手寫標籤的離心管與微量吸管', lead: true }, // 2026-12-11 晚業主：左邊加一張，從候選裡選 bench-tubes
      { slug: 'cabinet-pipette-back', alt: '從身後看一位學生用微量吸管加樣' },
      { slug: 'notebook-bluelight', alt: '學生低頭在藍光下標記樣本，前景是一本寫滿的實驗記錄本' },
      { slug: 'tubing-hands', alt: '戴手套的雙手在量筒上方接管線' },
    ],
  },
  field: {
    h2: '走出|實驗室',
    p2: '做過一輪研究，|孩子才知道|自己喜歡的是|做實驗、|寫程式，|還是到田裡|找農民聊。',
    // 2026-12-11（業主）：照片下的詞只留文字，不連到 wiki。
    rows: [
      [
        { photo: 'field-farmer-kneel', where: '田間', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看' },
        { photo: 'out-nchu-poster', where: '學術界', alt: '研討會上，一位學生的背影指著海報，向兩位教授說明' },
        { photo: 'out-chbio-showroom', where: '產業界', alt: '兩位穿隊服的學生背影，看著企業展示區的產品' },
      ],
      [
        { photo: 'out-forum-dadaocheng-wide', where: '公開論壇', alt: '座談會現場，坐滿的聽眾背對鏡頭，面向講者與投影幕' },
        { photo: 'out-school-yonghe', where: '放大實質影響力', alt: '國中教室裡，兩位隊員站在黑板前講解，台下的學生背對鏡頭' },
      ],
    ],
  },

  proof: {
    h2: 'iGEM 六年，|六面金牌',
    p: 'iGEM 是源自 MIT 的國際合成生物學競賽，|各國隊伍每年在 Grand Jamboree 發表成果。|GEMS 的學生從 2021 年起每年組隊參賽。',
    shot: { slug: 'igem24-grand-prize', cap: '2024・Grand Jamboree・巴黎', title: 'Grand Prize Winner', alt: '2024 年 Grand Jamboree 舞台上，大螢幕顯示高中組 Grand Prize 得主 GEMS-Taiwan，全隊在台上合影' },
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
    h2: '每位學生\n一份|成長檔案', // 2026-12-16（第四十批 w1-2）：原為「每位學生|一份成長檔案」，1024 寬會斷成「一份成長檔／案」
    // 2026-12-23（Jason 終審）：「面」原本只講一年，改成整個成長歷程；三步對應 探索扎根 → 專題與競賽 → 大學申請
    p: '從基礎扎根、專題實戰到大學申請，把跨年級的累積從點連成線，再鋪成面。',
    steps: [
      { mark: '點', h3: '探索與扎根', p: '從實驗操作、研究方法、數據科學到學科先修，老師帶著打好基礎。', note: '每一次實作，都是找到興趣的起點。' },
      { mark: '線', h3: '專題與國際競賽', p: '把單點能力串成主軸：長期研究、期刊發表、iGEM，和各學科的國際競賽。', note: '在 GEMS Clubs 和同學一起準備，也帶動別人。' },
      { mark: '面', h3: '履歷與大學申請', p: '把多年的研究、競賽與成長軌跡，連同 SAT、AP 等升學準備，整理成一份個人作品集。', note: '照片橫跨 2021 到 2026 年。' },
    ],
    // 填好的申請表（2026-12-23，業主：不要直接寫出申請系統的名稱，但要讓人一眼看出來）。
    // 欄位名稱、順序與字數上限照業主提供的 2026–2027 表單截圖，兩種語言都用英文原文；內容是示範
    form: {
      h2: '幾年的累積，\n寫成一份申請',
      p: '哪幾年做了什麼、擔任什麼角色，|都能從成長檔案裡找到。',
      label: '一份填好的大學申請活動欄位，內容為示範',
      note: '示範內容，非真實學生資料',
      photos: [
        { slug: 'grow-pot-june', alt: '幾隻手圍著紅色花盆，把剛發芽的幼苗種進土裡' },
        { slug: 'grow-stakes-aug', alt: '兩隻手替長高開花的阿拉伯芥立竹籤支架' },
      ],
    },
  },
  // 首頁通往「研究」的一列三個入口（2026-12-10，使用者選定 B）。2026-12-11 每個入口加一張照片；備選見 ops/home/研究入口-照片候選.jpg
  paths: {
    h2: '學生的|研究',
    items: [
      { to: 'igem', name: 'iGEM 六年', line: '每年一個題目，做滿一年，六年六面金牌。', photo: 'good-igem24-stage', alt: '2024 Grand Jamboree 的舞台，隊伍站在大螢幕前報告研究' },
      { to: 'works', name: '研究成果', line: '學生做出來的論文、裝置、軟體與教材。', photo: 'lpa-incubator-green', alt: '2026 年隊伍自製的光照板放在培養箱裡，試管發出綠光' },
      { to: 'collaborate', name: '合作紀錄', line: '隊伍請教過的大學、研究機構、企業與農民。', photo: 'textile-visit', alt: '2025 年隊伍拜訪舊衣回收業者，穿隊服的隊員背對鏡頭坐著聽' }, // 2026-12-11 晚業主：原為「走出實驗室」
    ],
    // 2026-12-22（Jason WEB-007）：論文發表。期刊名稱只寫在消息頁與 iGEM 頁；事實同 igem.mjs 的 pub
    paper: { h3: '學生的論文，|刊登於國際期刊', title: 'Engineering <i>Thermobifida fusca</i> cutinase variants for the sustainable recycling of PET from cotton-blended textiles', p: '2025 年的題目，|賽後補做近半年的實驗，|通過兩輪審查。', link: '讀這篇論文', out: '（另開分頁）', url: 'https://www.frontiersin.org/journals/systems-biology/articles/10.3389/fsysb.2026.1914536/full' },
  },
  // 首頁的升學成果區塊（2026-12-10，業主選 A 案：一句話加一面校徽牆）。數字不手寫：{n}、由 home.mjs 從
  // content/pages/admissions.mjs 的名單算出來。事實只取自那一頁；不列姓名、科系、年份。
  admit: {
    h2: 'GEMS 學生|錄取的大學',
    p: '', // 第六十一批：業主 12-18 裁示刪，原為「升學頁列出學生錄取過的其中 {n} 所大學。」
    link: '看全部 {n} 所與競賽獎項',
    wall: 'GEMS 學生歷年錄取的大學校徽，這裡是其中 {k} 所，全部 {n} 所在升學頁',
  },
  faq: {
    h2: '家長常問的|問題',
    p: '沒列到的，|諮詢時直接問我們。',
    items: [
      { q: 'GEMS 是補習班嗎？', a: '和傳統補習班不同。學校學科與升學考試我們也教，另外有大學等級的科研實驗室，讓學生動手做實驗、做專題。' },
      { q: '孩子沒做過實驗，|可以來嗎？', a: '可以。還不知道喜歡什麼也沒關係，我們一起找起點。' },
      { q: '不同學校、|不同年級，|會一起|做研究嗎？', a: '會。不同年級、來自不同學校的學生，在同一個研究裡一起做。' },
      { q: '課程細節與費用|怎麼知道？', a: '費用與時間依方向和年級而定，諮詢時依孩子的情況一次說清楚。' },
    ],
  },
  door: {
    h2: '諮詢|怎麼進行',
    p: '先認識孩子，聯絡您時就能直接談。',
    steps: ['填一份簡單的表單。', '我們依年級與方向準備，再約時間。', '一起談孩子的狀況，再決定要不要開始。'],
    formTitle: '先從兩個問題開始',
    next: '繼續填寫',
    // 第六十二批：表單網址（form.endpoint）還沒接上時用這一組，不提填表單；接上後自動用上面的
    off: {
      p: '先說孩子的年級和想了解的方向，聯絡時就能直接談。',
      steps: ['傳 LINE 或打電話給我們。', '我們依年級與方向準備，再約時間。', '一起談孩子的狀況，再決定要不要開始。'],
      next: '聯絡我們',
    },
    photo: 'hallway-gems-board',
    alt: '走廊的玻璃白板上手寫著 GEMS Academy 與勤思國際',
  },
  close: {
    h2: '每個孩子|都是|一顆寶石，\n一層一層|琢磨',
    p: '還不確定也可以。|先聊聊孩子現在喜歡什麼。',
  },
  redirect: { title: '這一頁搬家了｜GEMS Academy', line: '這一頁的內容已經併進「課程」那一頁。', link: '前往課程',
    teachers: { title: '這一頁已經拿掉｜GEMS Academy', line: '這一頁已經拿掉，帶您到「合作紀錄」。', link: '前往合作紀錄' },
    outreach: { title: '這一頁已經拿掉｜GEMS Academy', line: '這一頁已經拿掉，帶您到「合作紀錄」。', link: '前往合作紀錄' },
    safety: { title: '這一頁已經拿掉｜GEMS Academy', line: '這一頁已經拿掉，帶您回到首頁。', link: '前往首頁' },
  },
  footer: {
    lede: 'G5–G12 的|研究與學科課程・|台北內湖',
    who: '我們是誰', what: '我們做的研究', start: '怎麼開始', contact: '聯絡', privacy: '隱私權政策',
    // 2026-12-11：選單的下拉不再重複頂層那一頁（關於→GEMS、研究→研究歷程），頁尾這兩項的名稱改放這裡
    about: 'GEMS', research: '研究歷程',
    share: 'LINE 傳給家人', motto: 'Passion · Vision · Mission',
  },

  // 2026-12-11：iGEM 頁的文案搬到 src/content/pages/igem.mjs（建置時整塊取代 t.igem），原本這裡的整段刪除。

  // 2026-12-10 架構調整：/courses/ 與 /clubs/ 併進 /programs/（src/content/pages/programs.mjs 的 tests、clubs 兩段），
  // 原本這裡的兩整段文案隨之刪除；舊網址留成轉址頁（src/pages/redirect.mjs）。

  // ───────────── 諮詢表單（/enquire/） ─────────────
  // 預約諮詢（/enquire/）。2026-12-11 業主定案：兩步。第一步年級、方向、學校（先點選，最後才打字）；
  // 第二步稱呼、手機、方便聯絡的時間（選填，2026-12-23 加）、想先讓我們知道的（選填，按了才展開）、個資同意一行。只標「選填」，必填不加標籤。
  // 送出的欄位與 ops/apps-script/Code.gs 對應：school、grade、interests、parent_name、phone、contact_times、message。
  // 改了方向、時段、「怎麼知道 GEMS」的選項，Code.gs 的 LABELS 要跟著改。
  form: {
    title: '預約諮詢：小五到高三的科學研究與課程｜GEMS Academy',
    description: '兩個步驟預約 GEMS Academy（台北內湖）的諮詢：先認識孩子，再留聯絡方式。不用準備成績單。',
    h1: '預約諮詢',
    intro: '不用準備成績單。',
    reach: { title: '直接聯絡', line: 'LINE ID', phone: '電話諮詢', address: '地址', map: '在 Google 地圖上看' },
    // 第六十二批：還沒有表單網址時，這一頁是一段可以直接傳 LINE 的訊息（依年級與方向組好），加 LINE ID、電話與地址
    off: {
      description: '預約 GEMS Academy（台北內湖）的諮詢：傳 LINE 或打電話。不用準備成績單。',
      lead: '傳 LINE 或打電話都可以。',
      way: '怎麼到 GEMS', alt: '教室木桌上一個印著 GEMS 的紙杯',
      msgLabel: 'LINE 訊息', copyMsg: '複製訊息', copyId: '複製', copyIdLabel: '複製 LINE ID', copied: '已複製', copyFailed: '沒有複製成功，請直接選取文字。',
      msg: { hello: '您好，', grade: '孩子 G{g}，', want: '想了解{list}。', join: '、', advise: '還不確定方向，想先聊聊。', none: '想預約諮詢。' },
    },
    privacyLink: '個資告知',
    progress: '步驟 {n} / 2',
    optional: '選填', multi: '可複選', optionalMulti: '選填，可複選',
    back: '上一步',
    saved: '已保留上次填寫的內容',
    clear: '清除重填', clearConfirm: '再按一次，確定清除',
    noscript: '這份表單需要開啟 JavaScript，請開啟後再試。',
    noscriptContact: '也可以直接與我們聯絡：{contact}',
    steps: [
      { title: '先認識孩子', next: '下一步' },
      { title: '怎麼聯絡您', next: '送出預約' },
    ],
    // 建議清單：原本學校選擇題的名稱（業主 2026-12-10 列的十所，加台北、新北、新竹常見的國際與雙語學校）。
    // 家長打一兩個字就能點選；清單外的學校直接打。「海外就學（線上上課）」與「其他」不放。
    school: { label: '就讀的學校', error: '請填孩子就讀的學校。',
      suggest: ['TAS 台北美國學校', 'TES 台北歐洲學校', 'KCIS 康橋・秀岡', 'KCIS 康橋・林口', 'KCIS 康橋・青山', 'AAIA 亞美', 'DIS 道明', 'FHJH 復興', 'WEGO 薇閣', '再興', '靜心', '立人', '奎山 KSS', 'GCA 恩慈', 'Morrison 馬禮遜', '南山', 'KCIS 康橋・新竹', 'IBSH 竹科實中雙語部', 'NEHS 竹科實中', 'PAS 亞太美國學校', 'HIS 新竹國際學校', 'HCAS 新竹縣美國學校', '公立國中／高中', '自學'] },
    grade: { label: '孩子現在的年級', error: '請選年級。' },
    interests: { label: '想了解的方向', error: '請至少選一項。',
      options: [['research', '研究與專題'], ['lab', '實驗課程'], ['competition', '學術競賽'], ['tests', '升學考試與學科'], ['advise', '還不確定']] },
    parentName: { label: '怎麼稱呼您', error: '請填怎麼稱呼您。' },
    phone: { label: '手機', error: '請填 09 開頭的 10 碼手機，海外號碼請加國碼。' },
    times: { label: '方便聯絡的時間', options: [['weekday-day', '平日白天'], ['weekday-eve', '平日晚上'], ['weekend', '週末']] },
    message: { label: '想先讓我們知道的' },
    more: '補充一句（選填）',
    use: '只用來聯絡您、安排諮詢和內部統計。',
    consent: { pre: '我已讀過', post: '，同意 GEMS 為這次諮詢聯絡我。', error: '請先勾選同意。' },
    fix: '還有 {n} 個欄位要再看一下。',
    sending: '送出中…',
    failed: '沒有送出。填好的內容都還在，請再試一次。',
    unsure: '沒有收到系統的確認，可能沒有送到。填好的內容都還在，請再按一次「送出預約」，不會重複登記。',
    invalid: '沒有送出。有欄位系統讀不懂，請檢查年級、手機等內容後再試一次。',
    failReach: '也可以複製填好的內容，用 LINE 傳給我們，或直接打電話。',
    copyForm: '複製填好的內容',
    copyText: { hello: '您好，想預約諮詢。', child: '孩子：G{grade}，{school}', interests: '想了解：{v}', name: '稱呼：{v}', phone: '手機：{v}', times: '方便聯絡的時間：{v}', message: '留言：{v}', join: '、' },
    preview: '預覽模式：這次沒有真的送出資料。',
    done: {
      h2: '已收到，謝謝您',
      next: '我們會打您留的手機，和您約諮詢的時間。',
      nextDays: '我們會在 {n} 個工作天內打您留的手機，和您約諮詢的時間。',
      another: '再為另一個孩子預約',
      heard: { label: '您是怎麼知道 GEMS 的', thanks: '謝謝，已記下。', failed: '這一題沒有記到，不影響您的預約。',
        options: [['friend', '親友介紹'], ['school', '學校或老師'], ['search', '網路搜尋'], ['social', '社群媒體'], ['event', '活動或論壇'], ['other', '其他']] },
    },
  },

  // 第三十二批：dist/404.html（GitHub Pages 找不到網址時顯示）。一頁中英並列，en 的文字在 en.mjs 的 notFound。
  notFound: {
    title: '找不到這一頁｜GEMS Academy',
    description: '這個網址沒有頁面。',
    h1: '找不到這一頁',
    line: '網址可能打錯了，或這一頁已經搬到別的地方。',
    home: '回到首頁',
  },
  privacy: {
    title: '隱私權政策與個資告知｜GEMS Academy',
    description: 'GEMS Academy 如何蒐集、使用與保護您在諮詢表單中提供的個人資料。',
    h1: '隱私權政策與個資告知',
    updated: '版本 {v}',
    intro: '您在諮詢表單填寫的資料，我們只用來回覆這次諮詢、安排說明和內部統計。以下依《個人資料保護法》第 8 條向您說明。',
    sections: [
      { h: '誰在蒐集', p: ['{entity}（以下稱「我們」），位於{district}。'] },
      { h: '蒐集的目的', p: ['回覆您的諮詢、安排說明、這次諮詢的後續聯絡，以及內部統計諮詢件數（例如各年級、各方向有幾件）。'] },
      { h: '蒐集哪些資料', p: ['您希望我們怎麼稱呼您、您的手機、方便聯絡的時間（選填）；學生就讀的學校與年級；您勾選的方向與留言（選填）；您怎麼知道我們（選填）；以及處理這次諮詢需要的紀錄：送出時間、填寫語言、您同意的告知版本。填寫所花的秒數只用來擋掉機器人，不會保存。', '我們不在表單裡蒐集身分證字號、成績單或健康資料，也請不要在留言中提供。'] },
      { h: '利用的期間、地區、對象與方式', p: ['期間：自您送出起持續保存，沒有設定期限；您可以隨時要求我們刪除，方式寫在下面「您的權利」。成為學生之後，另依入學文件辦理。', '地區與對象：在台灣利用。資料存放在我們使用的 Google 雲端服務（伺服器可能位於境外），每一筆諮詢也會以通知信寄到我們的公司信箱；只有負責諮詢與教務的同仁可以查看。我們不出售、不提供給第三方做行銷。', '方式：以您留的手機與您聯絡。'] },
      { h: '您的權利', p: ['依《個人資料保護法》第 3 條，您可以向我們查詢或請求閱覽、製給複製本、補充或更正、停止蒐集處理利用，以及刪除您的資料。{contact}'] },
      { h: '不提供資料的影響', p: ['沒有標「選填」的欄位如果沒有填，我們就無法與您聯絡或安排諮詢。'] },
      { h: '未成年學生', p: ['學生本人填表時，請和家長一起填寫聯絡方式。我們會先聯絡家長，告知這份資料的來源，取得家長同意後才安排後續。'] },
      { h: '網站上的照片', p: ['網站上的照片都是 GEMS 學生與老師在課程與活動中的真實紀錄。iGEM 比賽的照片，有一部分是 iGEM 官方公開的照片；其他照片裡的學生，多以背影、側臉或模糊處理的正臉呈現。照片中的當事人或家長如果希望撤下某張照片，請與我們聯絡。'] },
      { h: 'Cookie 與第三方服務', p: ['本網站不使用廣告追蹤 Cookie。表單填到一半的內容只保存在您自己的裝置上（瀏覽器的本機儲存），送出或按「清除重填」後即刪除。送出後，您的稱呼、手機與方便聯絡的時間會留在這個瀏覽器分頁，方便您再為另一個孩子預約，關閉分頁就會清除。', '網頁字型由 Google Fonts 提供；載入字型時，您的瀏覽器會連線到 Google 的伺服器。'] },
    ],
    contactSet: '請寫信到 {email}，我們會依法定期限回覆。',
    contactUnset: '請在我們與您聯絡時告訴我們，我們會依法定期限回覆。',
    back: '回到首頁',
  },
};
