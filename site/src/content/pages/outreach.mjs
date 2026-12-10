// 走出實驗室（/outreach/）。2026-12-10 改成按「見的是誰」分四段：農民與田野、學者與研究機構、產業、學校與大眾。
//   原本是逐年四段，和 /igem/ 的逐年結構重複；改版只重排現有條目，每一條保留原文並標上年份，沒有新增任何事實。
// 來源：2026、2025 兩年取自當年隊伍的公開 wiki（human-practices、education、milestones、inclusivity、social-research 頁，
//   2026-12-10 讀取，整理在共用筆記 new-pages-wiki-2025-2026.md）。2022–2024 三年只寫官網 iGEM 頁已經用過的照片與說明
//   （出處是各年 wiki，見共用筆記 igem-page-redesign.md）。2021 年沒有資料，不寫。
// 規則：不寫學生姓名；受訪的老師與業者只寫到機構與身分，不寫個人姓名（和 /collaborate/ 宣告的原則一致）；
//   wiki 上日期互相矛盾的（2025 年的 6 月 12 日、2026 年國中場的日期）不寫日期；wiki 沒有給的總數不自己數。
// 2026-12-10 第二階段驗收補上：/collaborate/ 的機構清單原本有五個單位在這一頁找不到，現在逐一補進對應段落，
//   來源都是 2026 年 wiki 的 human-practices 頁（milestones 頁補日期）：
//     亞蔬—世界蔬菜中心 5/22｜東海大學 6/18、9/4（wiki 記的是東海大學／成功大學的教授）｜史丹佛大學 6/27、9/12
//     ｜源鮮智慧農場 8/11｜法國在台協會 10/20（正式中文名稱，Bureau français de Taipei）。
//   香蕉研究所本來就在「學者與研究機構」段（2022 年 wiki 的 description 頁）。
const URLS = {
  2026: 'https://2026.igem.wiki/gems-taiwan/human-practices',
  2025: 'https://2025.igem.wiki/gems-taiwan/human-practices',
  2024: 'https://2024.igem.wiki/gems-taiwan/',
  2023: 'https://2023.igem.wiki/gems-taiwan/description',
  2022: 'https://2022.igem.wiki/gems-taiwan/description',
};
// 2026-12-11（回看第七輪、文化文件第五節第 8 點）：一段只展開三四則寫了「因此改了什麼」或「量到什麼」的（keep 是要展開的
//   那幾條在 entries 裡的位置），其餘只列名稱與年份；沒有 keep 的那一段全部展開。2025 年蘆洲國小與一所高中的前後測數字
//   出自 2025 wiki 的 education 頁（Post Surveys & Reflection、Summary of education impact），2026-12-11 逐句對過。
const YEARS = [2026, 2025, 2024, 2023, 2022];
const wikis = YEARS.map(y => ({ year: String(y), url: URLS[y] }));

export default {
  zh: {
    navLabel: '走出實驗室',
    meta: {
      title: '走出實驗室：學生去請教農民、學者與企業｜GEMS Academy',
      description: 'GEMS 的學生做研究時見了誰、教了誰：2022 到 2026 年，按對象分成農民與田野、學者與研究機構、產業、學校與大眾四段，記下他們問了誰，以及這些意見怎麼改了研究的設計。',
    },
    kicker: '走出實驗室・2022–2026',
    h1: '學生見了誰、|教了誰，|因此改了什麼',
    lead: '每一年的隊伍都要帶著題目出門：問會用到這項研究的人，問做過類似研究的人，再把學到的講給更小的學生聽。這一頁按對象分成四段，每一條都標著年份。',
    jump: '四個對象',
    more: '同一段還有',
    counts: [
      ['31', '組受訪者（2026）'],
      ['5', '所學校（2026）'],
      ['140', '位學生上過課（2026）'],
      ['706', '人填了問卷（2025）'],
      ['200+', '人到大稻埕的活動（2025）'],
    ],
    hero: { slug: 'field-trellis-backs', alt: '五位穿隊服的學生與提著籃子的農民站在竹棚前，背對鏡頭', cap: '2026 年，隊員和農民在田裡。' },
    why: {
      h2: '為什麼|要出門',
      p: '實驗室裡做得出來，不代表田裡用得上。學生要自己去問，問回來的話會改掉原本的設計。',
      facts: [
        { k: '問使用的人', v: '農民、回收業者、市集裡的民眾：這項研究做出來，他們會不會用。' },
        { k: '問做研究的人', v: '大學、研究機構與政府單位：設計哪裡站不住，法規怎麼看。' },
        { k: '講給別人聽', v: '到國小、國中、高中上一堂課，也在市集與論壇向大眾說明。' },
      ],
    },
    groups: [
      {
        id: 'farmers', span: '2026', h2: '農民|與田野',
        p: '會不會用這項研究，農民最清楚。隊伍到市集、到田裡去問，問回來的話直接改了設計。',
        entries: [
          { k: '2026・5 月 16 日', h3: '花博農民市集', p: '訪問三十多位有機小農。農民最常提到的是病蟲害，隊伍因此把病蟲害也放進考量。' },
          { k: '2026・7 月 21 日', h3: '淡水的自然農法農場', p: '受農民邀請到田裡幫忙。她認為作物不該一直被額外照顧，隊伍的模型因此改成壓力指標到了才給。' },
          { k: '2026・9 月 5 日', h3: '水花園有機農夫市集的論壇與攤位', p: '上午的公開論壇有五十多人參加，下午的攤位來了一百六十多位農民與民眾。農民問的是需要幾台，以及會不會影響有機驗證。' },
        ],
        photos: [
          { slug: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看，背對鏡頭', cap: '農民在田邊指給隊員看。' },
        ],
      },
      {
        id: 'academics', span: '2022–2026', h2: '學者|與研究機構', keep: [0, 1, 7, 9],
        p: '設計哪裡站不住、法規怎麼看，要問做過的人。這五年裡隊伍走進大學、研究院與政府單位，每一次都帶回一個要改的地方。',
        entries: [
          { k: '2026・3 月 27 日', h3: '台灣大學的實驗室', p: '請教該用哪一種植物做實驗。回來後改用阿拉伯芥，種子就是這一天帶回來的。' },
          { k: '2026・4 月 3 日', h3: '中央研究院', p: '請教植物遇到乾旱時的反應。設計方向從「送一種保護物質給植物」，改成「調節植物自己的反應」。' },
          { k: '2026・5 月 22 日', h3: '亞蔬—世界蔬菜中心', p: '線上請教這套東西是做給誰用的。對方要他們先證明對環境安全，隊伍因此把重點收在高溫逆境與永續耕作的標示上。' },
          { k: '2026・6 月 18 日', h3: '東海大學', p: '對方到 GEMS 來談中空纖維膜反應器的設計。隊伍學到枯草桿菌的培養條件、機械消泡，以及流速與跨膜壓差要一直盯著。9 月 4 日再談一次，被提醒要想農民用不用得上。' },
          { k: '2026・6 月 27 日', h3: '史丹佛大學', p: '線上請教保護劑怎麼選、怎麼送。對方要他們先把純化出來的保護劑直接試在植物上，再接進反應器。9 月 12 日的第二次談話談的是對照組，以及怎麼把機制講清楚。' },
          { k: '2026・8 月 6 日', h3: '中興大學', p: '請教蛋白質的表現與分泌，以及植物實驗怎麼設計。' },
          { k: '2026・9 月 11 日', h3: '中興大學的國際研討會', p: '在 International Symposium on Living Systems Design Research 發表海報。教授的回饋是：對自己的實驗數據要理解得更深。' },
          { k: '2026・10 月 12 日', h3: '農業部苗栗區農業改良場', p: '線上請教法規、成本與推廣。因為稻米已經過剩，目標作物改成小番茄與草莓。' },
          { k: '2026・10 月 20 日', h3: '法國在台協會', p: '學術合作專員接待隊伍，談的是這套東西要怎麼走進歐洲。隊伍的結論是先從法國開始。' },
          { k: '2025', h3: '紡織產業綜合研究所、工業技術研究院', p: '被提醒要對照產業現有的標準來設計。隊伍之後決定先把聚酯的分解做出來，再處理混紡。' },
          { k: '2025', h3: '環境部資源循環署', p: '請教紡織品回收的進度與困難。這次談話讓隊伍把循環經濟放進後來的教學內容。' },
          { k: '2022', h3: '香蕉研究所', p: '隊員一行人到園區參訪。' },
        ],
        photos: [
          { slug: 'out-nchu-museum', alt: '一位學生的背影，看著大學裡陳列的動物標本', cap: '2026 年 8 月 6 日，中興大學。' },
          { slug: 'igem22-tbri-visit', alt: '參訪香蕉研究所時，隊員一行人在園區的草地上合影', cap: '2022 年，香蕉研究所。' },
        ],
      },
      {
        id: 'industry', span: '2025–2026', h2: '產業',
        p: '做出來以後怎麼用、每單位面積多少成本、現場怎麼分類，業者看得最實際。',
        entries: [
          { k: '2026・7 月 9 日', h3: '正瀚生技', p: '比較澆灌根部、噴灑葉面與無人機噴灑幾種做法，也開始估算每單位面積的成本。' },
          { k: '2026・8 月 11 日', h3: '源鮮智慧農場', p: '到場看一座密閉水耕農場怎麼管監測、養分與光照。回來重新檢討實驗條件，也想把感測整合得更好、讓設計能對應不同作物。' },
          { k: '2025', h3: '舊衣回收廠', p: '先開會，後來進廠看舊衣怎麼分類。這家回收廠每個月處理上百噸舊衣。' },
          { k: '2025', h3: '大稻埕的永續活動', p: '五個攤位加一場座談，和兩個服飾品牌一起辦，兩百多人參加。' },
        ],
        photos: [
          { slug: 'out-chbio-showroom', alt: '兩位穿隊服的學生背影，看著企業展示區的產品', cap: '2026 年 7 月，正瀚生技。' },
          { slug: 'igem25-recycler', alt: '隊員站在回收廠裡，身後是堆成小山的舊衣', cap: '2025 年，舊衣回收廠。' },
        ],
      },
      {
        id: 'public', span: '2022–2026', h2: '學校|與大眾', keep: [0, 1, 2, 4],
        p: '學到的東西要講得出去。這五年裡隊伍進了國小、國中與高中的教室，也到街頭、海邊與公園向大眾說明、向大眾打聽。',
        link: { to: 'teachers', text: '這些課用的教材' },
        entries: [
          { k: '2026・6 月至 9 月', h3: '到五所學校上課', p: '三所國小、一所國中、一所高中，共 140 位學生。每上完一場，就依學生的提問、問卷和老師的回饋，改下一場的內容。' },
          { k: '2025・6 月 26 日', h3: '蘆洲國小', p: '四到六年級的工作坊，有故事、回收遊戲和舊衣改造。隊伍量了上課前後的答對率：認出人造纖維的從約四成到全對；認出聚酯製品的只從約 33% 到約 48%。' },
          { k: '2025・6 月 12 日', h3: '一所高中的前後測', p: '上課前後各做一次問卷。隊伍自己寫下的結論是影響中等：合成生物學的用途、DNA 的基本觀念，答對的人變多；RNA 配對那一題反而變少；態度幾乎沒變，因為學生原本就持正面看法。隊伍記下：題目可能太難或沒講清楚，之後要改寫或補上說明。' },
          { k: '2025', h3: '國中、高中、偏鄉國小與育幼院', p: '同一年也到一所國中與一所高中上課，到瑞芳的義方國小教約 38 位五、六年級學生，並為育幼院的孩子改寫了一堂課。' },
          { k: '2025', h3: '街頭訪問與問卷', p: '在信義區、中山區、美麗華與西門町訪問路人，過半的受訪者不願意為永續的衣服多付錢。另有 706 人填了線上問卷。' },
          { k: '2024', h3: '國中教室', p: '兩位隊員站上講台介紹合成生物學。' },
          { k: '2024', h3: '動手摺誘捕器', p: '國中生動手用紙摺出誘捕器。' },
          { k: '2024', h3: '和視障學生一起上課', p: '隊員陪視障學生用手摸 DNA 模型，認識它的形狀。' },
          { k: '2023', h3: '沙崙海灘淨灘', p: '參加的人在沙灘上撿了一袋又一袋的垃圾。' },
          { k: '2023', h3: '夏令營', p: '學生分組圍著長桌討論。' },
          { k: '2023', h3: '對著珊瑚的圖解討論', p: '隊員和受訪者站在投影幕前，一起看珊瑚的構造。' },
          { k: '2022', h3: '公園裡的問卷', p: '隊員拿著看板向路人說明，請對方填問卷。' },
          { k: '2022', h3: '高中教室', p: '向十年級的學生介紹香蕉黃葉病。' },
        ],
        photos: [
          { slug: 'out-school-luzhou', alt: '國小教室裡，隊員站在前面講解，小學生的背影坐在台下', cap: '2025 年，蘆洲國小。' },
          { slug: 'igem24-class-talk', alt: '兩位隊員在國中教室的講台前介紹合成生物學，台下的學生背對鏡頭', cap: '2024 年，國中教室。' },
          { slug: 'igem23-beach-cleanup', alt: '淨灘結束後，參加的人在沙灘上和一袋袋撿起的垃圾合影', cap: '2023 年，沙崙海灘。' },
        ],
      },
    ],
    note: {
      h2: '這一頁|怎麼寫的',
      p: [
        '四段按對象分，每一條都標了年份，出自當年隊伍自己寫的公開 wiki。2025 與 2026 年寫得最細；2022 到 2024 年只列了官網已經整理過的三件事，完整的紀錄在各年的 wiki。',
        '學生是未成年人，這一頁不寫任何學生的姓名。受訪的老師與業者只寫到機構。2021 年的隊伍沒有整理進來。',
      ],
      wikisLabel: '每一年的 wiki',
      wikis,
      link: '看六年的題目與成績',
    },
    close: { h2: '孩子會想|問誰問題？', p: '先聊聊他|現在對什麼好奇。' },
  },

  en: {
    navLabel: 'Outside the lab',
    meta: {
      title: 'Outside the lab: students consult farmers, scientists and companies | GEMS Academy',
      description: 'Who GEMS students went to see and whom they taught, 2022 to 2026, grouped by whom they met: farmers and the field, academics and research institutes, industry, schools and the public — and how what they heard changed the design of the research.',
    },
    kicker: 'Outside the lab · 2022–2026',
    h1: 'Who the students met, whom they taught, and what changed',
    lead: 'Every team takes its project out of the door: to the people who would use the research, to people who have done similar work, and to younger students who hear it explained. This page is grouped by whom they met, and every line carries its year.',
    jump: 'Four audiences',
    more: 'Also in this section',
    counts: [
      ['31', 'people and organisations consulted (2026)'],
      ['5', 'schools (2026)'],
      ['140', 'students taught (2026)'],
      ['706', 'survey responses (2025)'],
      ['200+', 'visitors at Dadaocheng (2025)'],
    ],
    hero: { slug: 'field-trellis-backs', alt: 'Five students in team shirts and a farmer carrying a basket stand at a bamboo trellis, seen from behind', cap: '2026: team members with a farmer in the field.' },
    why: {
      h2: 'Why go out',
      p: 'Something that works in the lab may not work in a field. The students go and ask for themselves, and what they hear changes the design.',
      facts: [
        { k: 'The users', v: 'Farmers, recyclers, people at a market: would they use this if it existed?' },
        { k: 'The researchers', v: 'Universities, research institutes and government offices: where the design is weak, and what the rules say.' },
        { k: 'An audience', v: 'A lesson in a primary, junior high or high school, and a stall or a forum for the public.' },
      ],
    },
    groups: [
      {
        id: 'farmers', span: '2026', h2: 'Farmers and the field',
        p: 'Whether the research would be used is something a farmer knows best. The team went to the markets and into the fields to ask, and what came back changed the design.',
        entries: [
          { k: '2026 · 16 May', h3: 'Taipei Expo Farmers Market', p: 'They interviewed more than thirty organic smallholders. Pests and disease came up most often, so the team added them to what it considers.' },
          { k: '2026 · 21 July', h3: 'A natural-farming farm in Tamsui', p: 'Invited by the farmer, they helped in her field. She holds that crops should not be given constant extra support; the team’s model now releases only when the stress readings call for it.' },
          { k: '2026 · 5 September', h3: 'Forum and stalls at the Water Garden Organic Farmers’ Market', p: 'More than fifty people joined the morning forum and over 160 farmers and visitors came to the afternoon stalls. Farmers asked how many units a field needs and whether it affects organic certification.' },
        ],
        photos: [
          { slug: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside, seen from behind', cap: 'A farmer shows the team her seedlings.' },
        ],
      },
      {
        id: 'academics', span: '2022–2026', h2: 'Academics and research institutes', keep: [0, 1, 7, 9],
        p: 'Where a design is weak, and what the rules say, has to be asked of people who have done the work. Over these five years the teams went into universities, institutes and government offices, and each visit sent something back to be changed.',
        entries: [
          { k: '2026 · 27 March', h3: 'A lab at National Taiwan University', p: 'They asked which plant to test on. They switched to Arabidopsis, and brought the seeds home that day.' },
          { k: '2026 · 3 April', h3: 'Academia Sinica', p: 'They asked how plants respond to drought. The design moved from delivering a protective compound to regulating the plant’s own response.' },
          { k: '2026 · 22 May', h3: 'World Vegetable Center', p: 'A video call about who the product is actually for. They were told to show first that it is safe for the environment, so the team narrowed its focus to heat stress and to labelling for sustainable farming.' },
          { k: '2026 · 18 June', h3: 'Tunghai University', p: 'The researcher came to GEMS to go through the design of a hollow-fibre membrane bioreactor: growth conditions for B. subtilis, mechanical foam-breaking, and keeping an eye on flow rate and transmembrane pressure. At a second meeting on 4 September they were asked whether a farmer could actually use it.' },
          { k: '2026 · 27 June', h3: 'Stanford University', p: 'A video call on choosing and delivering the protectant. They were told to test the purified protectant directly on plants before putting it into the bioreactor. A second call on 12 September was about controls and explaining the mechanism clearly.' },
          { k: '2026 · 6 August', h3: 'National Chung Hsing University', p: 'They asked about protein expression and secretion, and how to design the plant tests.' },
          { k: '2026 · 11 September', h3: 'An international symposium at NCHU', p: 'A poster at the International Symposium on Living Systems Design Research. The professors’ feedback: understand your own data more deeply.' },
          { k: '2026 · 12 October', h3: 'Miaoli District Agricultural Research and Extension Station', p: 'A video call on regulation, cost and adoption. Because rice is already in surplus, the target crop became cherry tomato and strawberry.' },
          { k: '2026 · 20 October', h3: 'Bureau français de Taipei', p: 'The attaché for university cooperation received the team, and they talked about how the work could reach Europe. The team decided to start with France.' },
          { k: '2025', h3: 'Taiwan Textile Research Institute and ITRI', p: 'They were told to design against the industry’s existing benchmarks. The team then decided to get polyester degradation working first, and blends after.' },
          { k: '2025', h3: 'Resource Circulation Administration, Ministry of Environment', p: 'They asked about progress and obstacles in textile recycling. The conversation put the circular economy into the team’s later lessons.' },
          { k: '2022', h3: 'The banana research institute', p: 'The team visited the institute’s grounds.' },
        ],
        photos: [
          { slug: 'out-nchu-museum', alt: 'A student seen from behind, looking at animal specimens on display at a university', cap: '6 August 2026, National Chung Hsing University.' },
          { slug: 'igem22-tbri-visit', alt: 'On a visit to the banana research institute, the team together on the lawn', cap: '2022, the banana research institute.' },
        ],
      },
      {
        id: 'industry', span: '2025–2026', h2: 'Industry',
        p: 'How a thing would actually be applied, what it costs per area, how material is sorted on a factory floor: industry sees that most concretely.',
        entries: [
          { k: '2026 · 9 July', h3: 'CH Biotech', p: 'They compared root irrigation, leaf spraying and drone spraying, and began to estimate the cost per area.' },
          { k: '2026 · 11 August', h3: 'Yes Health iFarm', p: 'A visit to see how a closed hydroponic farm handles monitoring, nutrients and light. They came back and reworked their experimental conditions, and wanted better sensor integration and a design that suits different crops.' },
          { k: '2025', h3: 'A used-clothing recycler', p: 'A meeting first, then a visit to see how clothing is sorted. The plant handles more than a hundred tonnes a month.' },
          { k: '2025', h3: 'A sustainability day in Dadaocheng', p: 'Five stalls and a panel talk, held with two clothing brands. More than 200 people came.' },
        ],
        photos: [
          { slug: 'out-chbio-showroom', alt: 'Two students in team shirts, seen from behind, looking at products in a company showroom', cap: 'July 2026, CH Biotech.' },
          { slug: 'igem25-recycler', alt: 'Team members standing in a recycling plant in front of a hill of used clothes', cap: '2025, the used-clothing recycler.' },
        ],
      },
      {
        id: 'public', span: '2022–2026', h2: 'Schools and the public', keep: [0, 1, 2, 4],
        p: 'What they learn has to be carried out again. Over these five years the teams taught in primary, junior high and high school classrooms, and went to the street, the shore and the park both to explain and to ask.',
        link: { to: 'teachers', text: 'The materials used in these lessons' },
        entries: [
          { k: '2026 · June–September', h3: 'Lessons in five schools', p: 'Three primary schools, one junior high and one high school: 140 students. After each session the next one was revised from the students’ questions, the surveys and the teachers’ feedback.' },
          { k: '2025 · 26 June', h3: 'Luzhou Elementary School', p: 'A workshop for grades 4 to 6: a story, a recycling game and upcycling old cloth. The team measured answers before and after: identifying man-made fibres went from about 40% correct to 100%; identifying polyester products only from about 33% to about 48%.' },
          { k: '2025 · 12 June', h3: 'Before-and-after surveys at a high school', p: 'Students answered a survey before and after the session. The team’s own verdict was a moderate overall impact: more students got the questions on the use of synthetic biology and on basic DNA right, fewer got the RNA base-pairing question right, and attitudes barely moved, because the students already held positive views. The team noted that the question may have been too complex or not clearly explained, and should be revised or given more context.' },
          { k: '2025', h3: 'A junior high, a high school, a rural school and a children’s home', p: 'The same year they taught at a junior high and a high school, taught about 38 fifth and sixth graders at Yifang Elementary in Ruifang, and adapted a lesson for a children’s home.' },
          { k: '2025', h3: 'Street interviews and a survey', p: 'Street interviews in Xinyi, Zhongshan, Miramar and Ximending: more than half of those interviewed would not pay extra for sustainable clothing. Separately, 706 people answered an online survey.' },
          { k: '2024', h3: 'A junior high classroom', p: 'Two team members introduced synthetic biology from the front of the room.' },
          { k: '2024', h3: 'Folding a trap', p: 'Junior high students folded a trap out of paper.' },
          { k: '2024', h3: 'A lesson with visually impaired students', p: 'Team members helped students learn the shape of DNA by touch, with a model.' },
          { k: '2023', h3: 'Beach clean-up at Shalun', p: 'The participants filled bag after bag on the sand.' },
          { k: '2023', h3: 'A summer camp', p: 'Students in groups around long tables.' },
          { k: '2023', h3: 'Talking over a diagram of coral', p: 'Team members and an interviewee at a projector screen, going through the structure of coral.' },
          { k: '2022', h3: 'A survey in the park', p: 'Team members with a signboard explained the project to passers-by and asked them to fill in a survey.' },
          { k: '2022', h3: 'A high school classroom', p: 'They introduced Panama disease to tenth graders.' },
        ],
        photos: [
          { slug: 'out-school-luzhou', alt: 'A primary classroom: team members explaining at the front, pupils seen from behind', cap: '2025, Luzhou Elementary School.' },
          { slug: 'igem24-class-talk', alt: 'Two team members introducing synthetic biology at the front of a junior high classroom, students seen from behind', cap: '2024, a junior high classroom.' },
          { slug: 'igem23-beach-cleanup', alt: 'After a beach clean-up, the participants on the sand with the bags of rubbish they collected', cap: '2023, Shalun beach.' },
        ],
      },
    ],
    note: {
      h2: 'How this page was written',
      p: [
        'The four sections are grouped by whom the students met, and every line carries its year. Each comes from the public wiki that year’s team wrote. 2025 and 2026 are the most detailed; for 2022 to 2024 only three things this site had already gathered are listed, and the full record is on each year’s wiki.',
        'The students are minors, so no student is named here. People the teams consulted are given by institution only. The 2021 team is not included.',
      ],
      wikisLabel: 'Each year’s wiki',
      wikis,
      link: 'Six years of topics and results',
    },
    close: { h2: 'Whom would your child want to ask?', p: 'Start by telling us what they are curious about.' },
  },
};
