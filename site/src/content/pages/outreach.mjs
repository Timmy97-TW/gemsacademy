// 走出實驗室（/outreach/）。逐年寫學生見了誰、教了誰、因此改了什麼。
// 來源：2026、2025 兩年取自當年隊伍的公開 wiki（human-practices、education、milestones、inclusivity、social-research 頁，
//   2026-12-10 讀取，整理在共用筆記 new-pages-wiki-2025-2026.md）。2022–2024 三年只寫官網 iGEM 頁已經用過的照片與說明
//   （出處是各年 wiki，見共用筆記 igem-page-redesign.md）。2021 年沒有資料，不寫。
// 規則：不寫學生姓名；受訪的老師與業者只寫到機構，不寫個人姓名；wiki 上日期互相矛盾的（2025 年的 6 月 12 日、
//   2026 年國中場的日期）不寫日期；wiki 沒有給的總數不自己數。
const URLS = {
  2026: 'https://2026.igem.wiki/gems-taiwan/human-practices',
  2025: 'https://2025.igem.wiki/gems-taiwan/human-practices',
  2024: 'https://2024.igem.wiki/gems-taiwan/',
  2023: 'https://2023.igem.wiki/gems-taiwan/description',
  2022: 'https://2022.igem.wiki/gems-taiwan/description',
};

export default {
  zh: {
    navLabel: '走出實驗室',
    meta: {
      title: '走出實驗室｜GEMS Academy',
      description: 'GEMS 的學生做研究時見了誰、教了誰：2022 到 2026 年，逐年記下他們拜訪的農民、研究機構、業者與政府單位，去過的學校，以及這些意見怎麼改了研究的設計。',
    },
    kicker: '走出實驗室・2022–2026',
    h1: '學生見了誰、|教了誰，|因此改了什麼',
    lead: '每一年的隊伍都要帶著題目出門：問會用到這項研究的人，問做過類似研究的人，再把學到的講給更小的學生聽。',
    jump: '年份',
    wiki: '看這一年的 wiki',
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
    years: [
      {
        year: '2026', url: URLS[2026],
        h2: 'ReLEAF：|作物的|高溫與鹽害',
        p: '從 2 月到 10 月，隊伍請教了 31 位農民、研究者、業者與政府人員，辦了一場公開論壇，並到五所學校上課。',
        counts: [['31', '位受訪者'], ['5', '所學校'], ['140', '位學生上過課']],
        entries: [
          { k: '3 月 27 日', h3: '台灣大學的實驗室', p: '請教該用哪一種植物做實驗。回來後改用阿拉伯芥，種子就是這一天帶回來的。' },
          { k: '4 月 3 日', h3: '中央研究院', p: '請教植物遇到乾旱時的反應。設計方向從「送一種保護物質給植物」，改成「調節植物自己的反應」。' },
          { k: '5 月 16 日', h3: '花博農民市集', p: '訪問三十多位有機小農。農民最常提到的是病蟲害，隊伍因此把病蟲害也放進考量。' },
          { k: '7 月 9 日', h3: '正瀚生技', p: '比較澆灌根部、噴灑葉面與無人機噴灑幾種做法，也開始估算每單位面積的成本。' },
          { k: '7 月 21 日', h3: '淡水的自然農法農場', p: '受農民邀請到田裡幫忙。她認為作物不該一直被額外照顧，隊伍的模型因此改成壓力指標到了才給。' },
          { k: '8 月 6 日', h3: '中興大學', p: '請教蛋白質的表現與分泌，以及植物實驗怎麼設計。' },
          { k: '9 月 5 日', h3: '水花園有機農夫市集的論壇與攤位', p: '上午的公開論壇有五十多人參加，下午的攤位來了一百六十多位農民與民眾。農民問的是需要幾台，以及會不會影響有機驗證。' },
          { k: '9 月 11 日', h3: '中興大學的國際研討會', p: '在 International Symposium on Living Systems Design Research 發表海報。教授的回饋是：對自己的實驗數據要理解得更深。' },
          { k: '10 月 12 日', h3: '農業部苗栗區農業改良場', p: '線上請教法規、成本與推廣。因為稻米已經過剩，目標作物改成小番茄與草莓。' },
          { k: '6 月至 9 月', h3: '到五所學校上課', p: '三所國小、一所國中、一所高中，共 140 位學生。每上完一場，就依老師的回饋改下一場的內容。' },
        ],
        photos: [
          { slug: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看，背對鏡頭', cap: '農民在田邊指給隊員看。' },
          { slug: 'out-chbio-showroom', alt: '兩位穿隊服的學生背影，看著企業展示區的產品', cap: '7 月，正瀚生技。' },
          { slug: 'out-nchu-museum', alt: '一位學生的背影，看著大學裡陳列的動物標本', cap: '8 月 6 日，中興大學。' },
        ],
      },
      {
        year: '2025', url: URLS[2025],
        h2: '混紡衣料|的回收',
        p: '這一年問的是紡織與回收的人：研究機構、政府、回收廠與品牌，也在街頭和線上問一般人怎麼處理舊衣。',
        counts: [['706', '人填了問卷'], ['200+', '人到大稻埕的活動']],
        entries: [
          { k: '研究機構', h3: '紡織產業綜合研究所、工業技術研究院', p: '被提醒要對照產業現有的標準來設計。隊伍之後決定先把聚酯的分解做出來，再處理混紡。' },
          { k: '政府', h3: '環境部資源循環署', p: '請教紡織品回收的進度與困難。這次談話讓隊伍把循環經濟放進後來的教學內容。' },
          { k: '業者', h3: '舊衣回收廠', p: '先開會，後來進廠看舊衣怎麼分類。這家回收廠每個月處理上百噸舊衣。' },
          { k: '街頭與線上', h3: '街頭訪問與問卷', p: '在信義區、中山區、美麗華與西門町訪問路人；線上問卷有 706 人作答。過半的受訪者不願意為永續的衣服多付錢。' },
          { k: '公開活動', h3: '大稻埕的永續活動', p: '五個攤位加一場座談，和兩個服飾品牌一起辦，兩百多人參加。' },
          { k: '6 月 26 日', h3: '蘆洲國小', p: '四到六年級的工作坊，有故事、回收遊戲和舊衣改造。' },
          { k: '教學', h3: '國中、高中、偏鄉國小與育幼院', p: '同一年也到一所國中與一所高中上課，到瑞芳的義方國小教約 38 位五、六年級學生，並為育幼院的孩子改寫了一堂課。' },
        ],
        photos: [
          { slug: 'igem25-recycler', alt: '隊員站在回收廠裡，身後是堆成小山的舊衣', cap: '舊衣回收廠。' },
          { slug: 'out-forum-dadaocheng', alt: '座談會現場，聽眾的背影面向講者與投影幕', cap: '大稻埕的座談。' },
          { slug: 'out-school-luzhou', alt: '國小教室裡，隊員站在前面講解，小學生的背影坐在台下', cap: '蘆洲國小。' },
        ],
      },
      {
        year: '2024', url: URLS[2024],
        h2: '登革熱的|病媒蚊',
        p: '這一年的隊伍把合成生物學帶進國中教室，也和視障學生一起上了一堂課。',
        entries: [
          { k: '教學', h3: '國中教室', p: '兩位隊員站上講台介紹合成生物學。' },
          { k: '教學', h3: '動手摺誘捕器', p: '國中生動手用紙摺出誘捕器。' },
          { k: '共融', h3: '和視障學生一起上課', p: '隊員陪視障學生用手摸 DNA 模型，認識它的形狀。' },
        ],
        photos: [
          { slug: 'igem24-class-talk', alt: '兩位隊員在國中教室的講台前介紹合成生物學，台下的學生背對鏡頭' },
        ],
      },
      {
        year: '2023', url: URLS[2023],
        h2: '珊瑚礁的|益生菌',
        p: '題目在海裡，隊伍就到海邊去：淨灘、訪談，也辦了夏令營。',
        entries: [
          { k: '行動', h3: '沙崙海灘淨灘', p: '參加的人在沙灘上撿了一袋又一袋的垃圾。' },
          { k: '訪談', h3: '對著珊瑚的圖解討論', p: '隊員和受訪者站在投影幕前，一起看珊瑚的構造。' },
          { k: '教學', h3: '夏令營', p: '學生分組圍著長桌討論。' },
        ],
        photos: [
          { slug: 'igem23-beach-cleanup', alt: '淨灘結束後，參加的人在沙灘上和一袋袋撿起的垃圾合影' },
        ],
      },
      {
        year: '2022', url: URLS[2022],
        h2: '香蕉的|黃葉病',
        p: '第一次以 GEMS-Taiwan 的隊名參賽。隊伍去了香蕉研究所，也到街頭和教室裡說明這種病。',
        entries: [
          { k: '參訪', h3: '香蕉研究所', p: '隊員一行人到園區參訪。' },
          { k: '街頭', h3: '公園裡的問卷', p: '隊員拿著看板向路人說明，請對方填問卷。' },
          { k: '教學', h3: '高中教室', p: '向十年級的學生介紹香蕉黃葉病。' },
        ],
        photos: [
          { slug: 'igem22-tbri-visit', alt: '參訪香蕉研究所時，隊員一行人在園區的草地上合影' },
        ],
      },
    ],
    note: {
      h2: '這一頁|怎麼寫的',
      p: [
        '每一條都出自當年隊伍自己寫的公開 wiki。2025 與 2026 年寫得最細；2022 到 2024 年只列了官網已經整理過的三件事，完整的紀錄在各年的 wiki。',
        '學生是未成年人，這一頁不寫任何學生的姓名。受訪的老師與業者只寫到機構。2021 年的隊伍沒有整理進來。',
      ],
      link: '看六年的題目與成績',
    },
    close: { h2: '孩子會想|問誰問題？', p: '先聊聊他|現在對什麼好奇。' },
  },

  en: {
    navLabel: 'Outside the lab',
    meta: {
      title: 'Outside the lab | GEMS Academy',
      description: 'Who GEMS students went to see and whom they taught, year by year from 2022 to 2026: farmers, research institutes, companies and government offices, the schools they visited, and how what they heard changed the design of the research.',
    },
    kicker: 'Outside the lab · 2022–2026',
    h1: 'Who the students met, whom they taught, and what changed',
    lead: 'Every team takes its project out of the door: to the people who would use the research, to people who have done similar work, and to younger students who hear it explained.',
    jump: 'Years',
    wiki: 'This year’s wiki',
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
    years: [
      {
        year: '2026', url: URLS[2026],
        h2: 'ReLEAF: heat and salt stress in crops',
        p: 'From February to October the team consulted 31 farmers, researchers, companies and officials, held a public forum, and taught in five schools.',
        counts: [['31', 'people consulted'], ['5', 'schools'], ['140', 'students taught']],
        entries: [
          { k: '27 March', h3: 'A lab at National Taiwan University', p: 'They asked which plant to test on. They switched to Arabidopsis, and brought the seeds home that day.' },
          { k: '3 April', h3: 'Academia Sinica', p: 'They asked how plants respond to drought. The design moved from delivering a protective compound to regulating the plant’s own response.' },
          { k: '16 May', h3: 'Taipei Expo Farmers Market', p: 'They interviewed more than thirty organic smallholders. Pests and disease came up most often, so the team added them to what it considers.' },
          { k: '9 July', h3: 'CH Biotech', p: 'They compared root irrigation, leaf spraying and drone spraying, and began to estimate the cost per area.' },
          { k: '21 July', h3: 'A natural-farming farm in Tamsui', p: 'Invited by the farmer, they helped in her field. She holds that crops should not be given constant extra support; the team’s model now releases only when the stress readings call for it.' },
          { k: '6 August', h3: 'National Chung Hsing University', p: 'They asked about protein expression and secretion, and how to design the plant tests.' },
          { k: '5 September', h3: 'Forum and stalls at the Water Garden Organic Farmers’ Market', p: 'More than fifty people joined the morning forum and over 160 farmers and visitors came to the afternoon stalls. Farmers asked how many units a field needs and whether it affects organic certification.' },
          { k: '11 September', h3: 'An international symposium at NCHU', p: 'A poster at the International Symposium on Living Systems Design Research. The professors’ feedback: understand your own data more deeply.' },
          { k: '12 October', h3: 'Miaoli District Agricultural Research and Extension Station', p: 'A video call on regulation, cost and adoption. Because rice is already in surplus, the target crop became cherry tomato and strawberry.' },
          { k: 'June–September', h3: 'Lessons in five schools', p: 'Three primary schools, one junior high and one high school: 140 students. After each session the next one was revised from the teachers’ feedback.' },
        ],
        photos: [
          { slug: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside, seen from behind', cap: 'A farmer shows the team her seedlings.' },
          { slug: 'out-chbio-showroom', alt: 'Two students in team shirts, seen from behind, looking at products in a company showroom', cap: 'July, CH Biotech.' },
          { slug: 'out-nchu-museum', alt: 'A student seen from behind, looking at animal specimens on display at a university', cap: '6 August, National Chung Hsing University.' },
        ],
      },
      {
        year: '2025', url: URLS[2025],
        h2: 'Recycling blended textiles',
        p: 'This team asked the people of textiles and recycling: research institutes, government, a recycler and brands. On the street and online they asked the public what happens to old clothes.',
        counts: [['706', 'survey responses'], ['200+', 'visitors at Dadaocheng']],
        entries: [
          { k: 'Institutes', h3: 'Taiwan Textile Research Institute and ITRI', p: 'They were told to design against the industry’s existing benchmarks. The team then decided to get polyester degradation working first, and blends after.' },
          { k: 'Government', h3: 'Resource Circulation Administration, Ministry of Environment', p: 'They asked about progress and obstacles in textile recycling. The conversation put the circular economy into the team’s later lessons.' },
          { k: 'Industry', h3: 'A used-clothing recycler', p: 'A meeting first, then a visit to see how clothing is sorted. The plant handles more than a hundred tonnes a month.' },
          { k: 'Street and online', h3: 'Street interviews and a survey', p: 'Interviews in Xinyi, Zhongshan, Miramar and Ximending; 706 people answered the online survey. More than half of those interviewed would not pay extra for sustainable clothing.' },
          { k: 'Public event', h3: 'A sustainability day in Dadaocheng', p: 'Five stalls and a panel talk, held with two clothing brands. More than 200 people came.' },
          { k: '26 June', h3: 'Luzhou Elementary School', p: 'A workshop for grades 4 to 6: a story, a recycling game and upcycling old cloth.' },
          { k: 'Teaching', h3: 'A junior high, a high school, a rural school and a children’s home', p: 'The same year they taught at a junior high and a high school, taught about 38 fifth and sixth graders at Yifang Elementary in Ruifang, and adapted a lesson for a children’s home.' },
        ],
        photos: [
          { slug: 'igem25-recycler', alt: 'Team members standing in a recycling plant in front of a hill of used clothes', cap: 'The used-clothing recycler.' },
          { slug: 'out-forum-dadaocheng', alt: 'A panel talk: the audience seen from behind, facing the speakers and a screen', cap: 'The panel in Dadaocheng.' },
          { slug: 'out-school-luzhou', alt: 'A primary classroom: team members explaining at the front, pupils seen from behind', cap: 'Luzhou Elementary School.' },
        ],
      },
      {
        year: '2024', url: URLS[2024],
        h2: 'The dengue mosquito',
        p: 'This team took synthetic biology into a junior high classroom, and taught a lesson with visually impaired students.',
        entries: [
          { k: 'Teaching', h3: 'A junior high classroom', p: 'Two team members introduced synthetic biology from the front of the room.' },
          { k: 'Teaching', h3: 'Folding a trap', p: 'Junior high students folded a trap out of paper.' },
          { k: 'Inclusion', h3: 'A lesson with visually impaired students', p: 'Team members helped students learn the shape of DNA by touch, with a model.' },
        ],
        photos: [
          { slug: 'igem24-class-talk', alt: 'Two team members introducing synthetic biology at the front of a junior high classroom, students seen from behind' },
        ],
      },
      {
        year: '2023', url: URLS[2023],
        h2: 'Probiotics for coral reefs',
        p: 'The topic was in the sea, so the team went to the shore: a beach clean-up, interviews, and a summer camp.',
        entries: [
          { k: 'Action', h3: 'Beach clean-up at Shalun', p: 'The participants filled bag after bag on the sand.' },
          { k: 'Interview', h3: 'Talking over a diagram of coral', p: 'Team members and an interviewee at a projector screen, going through the structure of coral.' },
          { k: 'Teaching', h3: 'A summer camp', p: 'Students in groups around long tables.' },
        ],
        photos: [
          { slug: 'igem23-beach-cleanup', alt: 'After a beach clean-up, the participants on the sand with the bags of rubbish they collected' },
        ],
      },
      {
        year: '2022', url: URLS[2022],
        h2: 'Panama disease in bananas',
        p: 'The first year under the name GEMS-Taiwan. The team visited the banana research institute, and explained the disease on the street and in a classroom.',
        entries: [
          { k: 'Visit', h3: 'The banana research institute', p: 'The team visited the institute’s grounds.' },
          { k: 'Street', h3: 'A survey in the park', p: 'Team members with a signboard explained the project to passers-by and asked them to fill in a survey.' },
          { k: 'Teaching', h3: 'A high school classroom', p: 'They introduced Panama disease to tenth graders.' },
        ],
        photos: [
          { slug: 'igem22-tbri-visit', alt: 'On a visit to the banana research institute, the team together on the lawn' },
        ],
      },
    ],
    note: {
      h2: 'How this page was written',
      p: [
        'Every line comes from the public wiki that year’s team wrote. 2025 and 2026 are the most detailed; for 2022 to 2024 only three things this site had already gathered are listed, and the full record is on each year’s wiki.',
        'The students are minors, so no student is named here. People the teams consulted are given by institution only. The 2021 team is not included.',
      ],
      link: 'Six years of topics and results',
    },
    close: { h2: 'Whom would your child want to ask?', p: 'Start by telling us what they are curious about.' },
  },
};
