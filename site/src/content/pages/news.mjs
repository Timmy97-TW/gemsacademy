// GEMS 消息（/news/；2026-12-11 業主改名）。只記有日期、查得到的事：首頁「成果」那份紀錄（2026.09 學術研討會、2026.11 iGEM Grand Jamboree）
// 與 iGEM 頁寫過的事（2026 年的公開論壇）。2021–2025 各年的題目沿用 iGEM 頁的內容（t.igem.years）。
// 要加一則消息：在 items 最前面加一筆（date 寫 'YYYY.MM'），中英各一份。不要寫業主沒給過的事。
export default {
  zh: {
    meta: {
      title: 'GEMS 消息：學生的研究、教學與比賽紀錄｜GEMS Academy',
      description: 'GEMS 學生最近做的事：在中興大學的國際研討會上報告研究海報、到五所學校上課、到農民市集向小農請教、辦公開論壇、每一年 iGEM 的成績，以及國際學科競賽的得獎。',
    },
    kicker: 'GEMS 消息',
    h1: '比賽、報告|與活動',
    lead: '', // 第五十九批：原為「GEMS 學生最近做的事。」
    items: [
      {
        date: '2026.11', tag: 'iGEM',
        title: 'iGEM Grand\u00a0Jamboree・巴黎：|金牌、Top\u00a010 |與三個獎項', // 第四十一批：隊名、獎名中間用不斷行空格（U+00A0）
        p: '題目 ReLEAF 處理作物的高溫與鹽害，隊員來自八所學校。另有三項提名：Best Presentation、Best Wiki、Best Village Project。',
        awards: [['Gold Medal', '金牌'], ['Top 10'], ['Best Measurement', '最佳量測'], ['Best Hardware', '最佳硬體'], ['Best Integrated Human Practices', '最佳整合人類實踐']],
        photo: 'trophies-close', alt: '三座 iGEM 2026 獎座的近照',
        href: 'igem', hash: 'ig-2026', link: '看 2026 年的成績',
      },
      {
        date: '2026.10',
        tag: '校外交流',
        title: '拜訪法國在台協會，|請教歐洲市場',
        icon: 'pin',
        p: '10 月 20 日。隊伍依建議，先以法國為目標市場。',
      },
      // 出處：業主 2026/2027 Post-iGEM 家長同意書「去年我們已經完整走過一次」；期刊、日期、第一單位 GEMS Academy 對過 Crossref（10.3389/fsysb.2026.1914536，2026-12-18 查）。
      // 48 天＝6/20 上傳第一稿到 8/7 通過審核；六大洲＝同一份文件裡 Frontiers 後台 11/26 的讀者分布圖（北美、南美、歐、非、亞、大洋洲都有）。
      {
        date: '2026.09',
        tag: '論文發表',
        title: '學生研究刊登於 |Frontiers in Systems\u00a0Biology',
        p: '2025 年隊伍的後續研究：改造酵素，回收棉與聚酯混紡布裡的 PET。學生與老師補做近半年的實驗，通過兩輪審查，9 月 8 日刊出。',
        stats: [['1,601', '次閱讀（至 2026/11/26）'], ['6', '大洲都有讀者'], ['48', '天，從投稿到接受']],
        photo: 'textile-visit',
        alt: '2025 年隊伍拜訪舊衣回收業者，穿隊服的隊員背對鏡頭坐著聽',
        links: [{ url: 'https://doi.org/10.3389/fsysb.2026.1914536', label: '讀這篇論文' }],
      },
      {
        date: '2026.09', tag: '研討會',
        title: '中興大學的國際研討會：|研究海報，向教授報告',
        p: '9 月 11 日，Living Systems Design Research 國際研討會。',
        photo: 'poster-professor-2', alt: '研討會上，一位教授從身後看學生的研究海報',
      },
      // 2026-12-14 第二十三批：出處 2026 wiki human-practices 頁 Public engagement 段 "On September 5, 2026, our team organized an event at
      //   Taipei Water Garden Organic Farmers' Market."、"we co-hosted a public forum "Field Dialogue: Agricultural Solutions to Climate Change"
      //   with Green Media"、"engaged more than 50 participants"。原標題「在 GEMS 的教室」是跟著舊照片 forum-audience 寫的，wiki 沒有。
      {
        date: '2026.09', tag: '論壇',
        title: '和綠媒體合辦，|一場公開論壇',
        p: '9 月 5 日在台北水花園有機農夫市集，主題「田野對話：氣候變遷的農業解方」，五十多人參加。',
        photo: 'forum-hall', alt: '講廳裡聽眾的背影，台上的學生正在報告',
      },
      {
        date: '2026.09',
        tag: '產業展',
        title: '台灣智慧農業週：|向農民與業者介紹研究',
        icon: 'stall',
        p: '9 月 9 日。最感興趣的是年輕農民。',
      },
      {
        date: '2026.07',
        tag: '校外交流',
        title: '淡水的自然農法農場：|跟著農友工作一天',
        photo: 'field-farmer-rows', alt: '農民蹲在田壟邊，伸手指著土裡剛長出來的苗',
        p: '7 月 21 日，隊員下田採收，並請教農友對設計的看法。',
      },
      {
        date: '2026.07',
        tag: '產業展',
        title: 'BIO Asia–Taiwan 生技展：|請教業界',
        photo: 'bio-asia', alt: '展場裡，隊員彎腰看攤位上的儀器',
        p: '7 月 18 日。依業界的意見，反應器優先加入溶氧感測。',
      },
      {
        date: '2026', tag: '校外交流',
        title: '到五所學校上課：|三所國小、一所國中、一所高中',
        photo: 'school-dna', alt: '小朋友背對鏡頭，在白板上寫 DNA 配對',
        // 第六十三批（w2）：測驗結果那幾句（最後一輪分數最高、鹼基配對 0 到三成）連同限制一起拿掉，家長讀不下去；出處留著備查。
        // 第二十六批（manager 裁示，方案 A）：量到的結果與因此的判斷，出處是 2026 education 頁 https://2026.igem.wiki/gems-taiwan/education （2026-12-14 實測 200）：
        //   "we separated the five lessons we held into four different trials: Preliminary trial (June 24th, 2026), Trial 1 (June 25th - 26th, 2026), Trial 2 (June 29th, 2026), and Trial 3 (July 14th, 2026)."
        //   "Knowledge scores generally improved after lessons, and scores were highest in Trial 3, which is consistent with our changes helping, though the classes also differed."
        //   （國中 Junior High Analysis）"DNA base-pairing remained the toughest concept to land: despite a meaningful jump from a 0% pre-test baseline to 30% post-test accuracy, … signaling that this topic needs a more hands-on teaching method rather than passive explanation alone."
        //   「最後一輪」＝Trial 3（時間上是第四場，所以不寫「第三輪」）。
        //   同類的 2025 原文（這次沒用，方案 B 不做）：https://2025.igem.wiki/gems-taiwan/education （200）"The outreach session at Xisong High School had a moderate overall impact. … Attitude changes were minimal, as students already held positive views, …"
        p: '6 月到 9 月，共 140 位學生。每場結束後，依提問、問卷與老師的回饋修改下一場的內容。',
      },
      {
        date: '2026.05', tag: '校外交流',
        title: '花博農民市集：|向三十多位有機小農請教',
        icon: 'talk',
        p: '農民最常提到病蟲害，隊伍因此將它列入研究目標。',
      },
      // 2026-12-11（polish iGEM 用法第 5 條）：學科競賽。事實只取自 admissions 頁（2026 生物、物理、化學；經濟 2024、2025），
      // 只寫年份與學科，不寫獎名（中譯名還沒和業主對過）
      {
        date: '2026', tag: '學科競賽',
        title: '國際學科競賽：|生物、物理與化學',
        icon: 'clubs',
        p: '學生在三科的國際競賽得獎。經濟科在 2024 與 2025 年也有學生得獎。',
        href: 'admissions', hash: 'awards', link: '看學科競賽的獎項',
      },
      {
        // 第六十三批（w2）：官方公告 28–31 October, 2025（https://jamboree.igem.org/2025/home ，2026-12-18 查）
        date: '2025.10', tag: 'iGEM',
        title: 'iGEM 2025：|金牌、Top\u00a010 |與五項提名',
        p: '連續第五年金牌，連續第三年進入高中組 Top 10。另有五項提名：Best Model、Best Measurement、Best Education、Best Wiki、Best Village Project。',
        awards: [['Gold Medal', '金牌'], ['Top 10']],
        photo: 'igem25-clothes', alt: '隊員穿著 Textile Fighters 隊服的背影，面前是回收廠裡堆成小山的舊衣',
        href: 'igem', hash: 'ig-2025', link: '看 2025 年的題目',
      },
      {
        date: '2025',
        tag: '教材',
        title: '三語有聲書發行',
        icon: 'headphones',
        p: '繁體中文、英文與日文版，透過台灣數位有聲書推展學會發行，供閱讀不便的學生使用。',
      },
      {
        // 第六十三批（w2）：官方公告 23–26 October, 2024（https://jamboree.igem.org/2023/home ，2026-12-18 查）
        date: '2024.10', tag: 'iGEM',
        title: 'iGEM 2024：|高中組 Grand\u00a0Prize',
        p: '高中組總冠軍。另有三項提名：Best Model、Best Education、Best Presentation。',
        awards: [['Grand Prize Winner'], ['Top 10'], ['Gold Medal', '金牌'], ['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']],
        photo: 'good-igem24-stage', alt: '2024 Grand Jamboree 的舞台，隊伍站在大螢幕前報告研究',
        href: 'igem', hash: 'ig-2024', link: '看 2024 年的題目',
      },
      {
        date: '2024',
        tag: '校外交流',
        title: 'Dengue Day：|登革熱科普活動',
        photo: 'wk-dday24', alt: 'Dengue Day 的活動海報',
        p: '以攤位和遊戲介紹登革熱。',
      },
      {
        date: '2024', tag: '永續競賽',
        title: 'The\u00a0Earth\u00a0Prize 2024：|EcoFruitFlow 隊入選 Scholars',
        icon: 'leaf',
      },
      {
        date: '2023.11', tag: 'iGEM',
        title: 'iGEM 2023：|金牌、Top\u00a010 |與 iGEMers\u00a0Prize',
        icon: 'medal',
        p: '隊員來自六所學校。',
        awards: [['Gold Medal', '金牌'], ['Top 10'], ['iGEMers Prize']],
        href: 'igem', hash: 'ig-2023', link: '看 2023 年的題目',
      },
      {
        date: '2023.11',
        tag: '媒體報導',
        title: '中央社與工商時報報導|珊瑚益生菌研究',
        icon: 'paper',
        p: '報導 GEMS 隊伍的研究，以及在巴黎的成績。',
        links: [{ url: 'https://www.cna.com.tw/news/ait/202311100017.aspx', label: '中央社' }, { url: 'https://www.ctee.com.tw/news/20231114701914-431204', label: '工商時報' }],
      },
      {
        date: '2023', tag: '校外交流',
        title: '沙崙海灘淨灘',
        photo: 'igem23-beach-cleanup', alt: '淨灘後，參加的人在沙灘上和一袋袋垃圾合影',
      },
      {
        // 第六十三批（w2）：獎座刻 October 26–28, 2022
        date: '2022.10', tag: 'iGEM',
        title: 'iGEM 2022：|金牌與兩個高中組獎項',
        awards: [['Gold Medal', '金牌'], ['Best Supporting Entrepreneurship'], ['Best Model']],
        photo: 'fb-igem22-trophy', alt: '2022 Grand Jamboree 的玻璃獎座，刻著 Best Supporting Entrepreneurship, High School',
        href: 'igem', hash: 'ig-2022', link: '看 2022 年的題目',
      },
      {
        date: '2022.03', tag: '永續競賽',
        title: 'The\u00a0Earth\u00a0Prize 2022：|Big\u00a0GEMS 隊拿到 Runners\u2011up',
        icon: 'leaf',
      },
      {
        date: '2022',
        tag: '校外交流',
        title: '線上資訊圖表聯展：|八支隊伍一起舉辦',
        photo: 'wk-info22', alt: '介紹香蕉黃葉病的資訊圖表',
        p: '參展隊伍來自台灣、德國、泰國與挪威。',
      },
      {
        date: '2021',
        tag: 'iGEM',
        title: 'iGEM 2021：|第一次參加，金牌',
        photo: 'igem21-class-talk', alt: '2021 年，隊員在教室前面介紹維生素 D，學生坐著聽',
        p: '隊名 KCIS_NewTaipei，題目是維生素 D 的吸收。',
        awards: [['Gold Medal', '金牌']],
        href: 'igem',
        hash: 'ig-2021',
        link: '看 2021 年的題目',
      },
    ],
    close: {
      h2: '想了解|課程？',
      p: '先說說孩子|現在的年級和興趣。',
    },
  },
  en: {
    meta: {
      title: 'GEMS News: student research, teaching and competitions | GEMS Academy',
      description: 'What GEMS students have been doing: presenting research posters at a symposium at National Chung Hsing University, teaching in five schools, asking organic smallholders at a farmers’ market, holding a public forum, each year’s iGEM results, and awards in international subject competitions.',
    },
    kicker: 'GEMS News',
    h1: 'Competitions, talks and events',
    lead: '',
    items: [
      {
        date: '2026.11', tag: 'iGEM',
        title: 'iGEM Grand\u00a0Jamboree, Paris: Gold\u00a0Medal, Top\u00a010 and three awards', // batch 41: no-break spaces (U+00A0) inside team and award names
        p: 'The project, ReLEAF, takes on heat and salt stress in crops. The team came from eight schools, and was also nominated for Best Presentation, Best Wiki and Best Village Project.',
        awards: [['Gold Medal'], ['Top 10'], ['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']],
        photo: 'trophies-close', alt: 'A close view of three iGEM 2026 trophies',
        href: 'igem', hash: 'ig-2026', link: 'See the 2026 results',
      },
      {
        date: '2026.10',
        tag: 'Outreach',
        title: 'Bureau français de Taipei: advice on the European market',
        icon: 'pin',
        p: '20 October. On their advice, the team chose France as its first European market.',
      },
      // 出處：業主 2026/2027 Post-iGEM 家長同意書「去年我們已經完整走過一次」；期刊、日期、第一單位 GEMS Academy 對過 Crossref（10.3389/fsysb.2026.1914536，2026-12-18 查）。
      // 48 天＝6/20 上傳第一稿到 8/7 通過審核；六大洲＝同一份文件裡 Frontiers 後台 11/26 的讀者分布圖（北美、南美、歐、非、亞、大洋洲都有）。
      {
        date: '2026.09',
        tag: 'Publication',
        title: 'Student research published in Frontiers in Systems\u00a0Biology',
        p: 'A follow-up to the 2025 project: engineered enzymes that recycle PET from cotton-blended textiles. Students and mentors added nearly six months of experiments and went through two rounds of review. Published on 8 September.',
        stats: [['1,601', 'views by 26 Nov 2026'], ['6', 'continents with readers'], ['48', 'days from submission to acceptance']],
        photo: 'textile-visit',
        alt: 'The 2025 team visiting a textile recycler, members in team shirts seen from behind',
        links: [{ url: 'https://doi.org/10.3389/fsysb.2026.1914536', label: 'Read the paper' }],
      },
      {
        date: '2026.09', tag: 'Symposium',
        title: 'A symposium at National\u00a0Chung\u00a0Hsing\u00a0University: research posters, presented to professors',
        p: '11 September, the Living Systems Design Research symposium.',
        photo: 'poster-professor-2', alt: 'At the symposium, a professor reading a student research poster, seen from behind',
      },
      {
        date: '2026.09', tag: 'Forum',
        title: 'Co-hosted with Green\u00a0Media: a public forum',
        p: '5 September, Taipei Water Garden Organic Farmers’ Market. The topic was “Field Dialogue: Agricultural Solutions to Climate Change”, and more than fifty people took part.',
        photo: 'forum-hall', alt: 'A lecture hall from the back rows, students presenting at the front',
      },
      {
        date: '2026.09',
        tag: 'Trade show',
        title: 'Taiwan Smart Agriweek: showing the research to farmers and industry',
        icon: 'stall',
        p: '9 September. Young farmers showed the most interest.',
      },
      {
        date: '2026.07',
        tag: 'Outreach',
        title: 'A day of work on a natural-farming farm in Tamsui',
        photo: 'field-farmer-rows', alt: 'A farmer crouching by a furrow, pointing at new shoots',
        p: '21 July. Team members helped with the harvest and asked the farmer about the design.',
      },
      {
        date: '2026.07',
        tag: 'Trade show',
        title: 'BIO Asia–Taiwan: advice from industry',
        photo: 'bio-asia', alt: 'Team members leaning in to look at an instrument on an exhibition stand',
        p: '18 July. On industry advice, an oxygen sensor became a priority for the bioreactor.',
      },
      {
        date: '2026', tag: 'Outreach',
        title: 'Lessons in five schools: three primary, one junior high, one high school',
        photo: 'school-dna', alt: 'A child seen from behind writing matching DNA letters on a whiteboard',
        // Batch 26 (plan A): sources are the 2026 education page quoted on the Chinese item above.
        p: 'June to September, 140 students in all. Each session was revised from the questions, surveys and teachers’ feedback on the one before.',
      },
      {
        date: '2026.05', tag: 'Outreach',
        title: 'Taipei\u00a0Expo Farmers Market: asking more than thirty organic smallholders',
        icon: 'talk',
        p: 'Pests and disease came up most often, so the team added them to the research targets.',
      },
      {
        date: '2026', tag: 'Subject competitions',
        title: 'International subject competitions: biology, physics and chemistry',
        icon: 'clubs',
        p: 'Students won awards in all three subjects. In economics, students also won awards in 2024 and 2025.',
        href: 'admissions', hash: 'awards', link: 'Awards in subject competitions',
      },
      {
        // 第六十三批（w2）：官方公告 28–31 October, 2025（https://jamboree.igem.org/2025/home ，2026-12-18 查）
        date: '2025.10', tag: 'iGEM',
        title: 'iGEM 2025: Gold\u00a0Medal, Top\u00a010 and five nominations',
        p: 'The fifth gold medal in a row and the third year in a row in the High School Top 10. The team was also nominated for Best Model, Best Measurement, Best Education, Best Wiki and Best Village Project.',
        awards: [['Gold Medal'], ['Top 10']],
        photo: 'igem25-clothes', alt: 'A team member seen from behind in a Textile Fighters shirt, facing a hill of used clothes at a recycling plant',
        href: 'igem', hash: 'ig-2025', link: 'See the 2025 project',
      },
      {
        date: '2025',
        tag: 'Teaching materials',
        title: 'An audiobook in three languages',
        icon: 'headphones',
        p: 'Released in Traditional Chinese, English and Japanese through a Taiwanese audiobook association, for students who have difficulty reading print.',
      },
      {
        // 第六十三批（w2）：官方公告 23–26 October, 2024（https://jamboree.igem.org/2023/home ，2026-12-18 查）
        date: '2024.10', tag: 'iGEM',
        title: 'iGEM 2024: the High\u00a0School Grand\u00a0Prize',
        p: 'The overall winner of the High School division. The team was also nominated for Best Model, Best Education and Best Presentation.',
        awards: [['Grand Prize Winner'], ['Top 10'], ['Gold Medal'], ['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']],
        photo: 'good-igem24-stage', alt: 'The 2024 Grand Jamboree stage, the team presenting in front of the large screen',
        href: 'igem', hash: 'ig-2024', link: 'See the 2024 project',
      },
      {
        date: '2024',
        tag: 'Outreach',
        title: 'Dengue Day: a public science event',
        photo: 'wk-dday24', alt: 'The Dengue Day poster',
        p: 'Booths and games about dengue fever.',
      },
      {
        date: '2024', tag: 'Sustainability',
        title: 'The\u00a0Earth\u00a0Prize 2024: team EcoFruitFlow named a Scholar team',
        icon: 'leaf',
      },
      {
        date: '2023.11', tag: 'iGEM',
        title: 'iGEM 2023: Gold\u00a0Medal, Top\u00a010 and the iGEMers\u00a0Prize',
        icon: 'medal',
        p: 'The team came from six schools.',
        awards: [['Gold Medal'], ['Top 10'], ['iGEMers Prize']],
        href: 'igem', hash: 'ig-2023', link: 'See the 2023 project',
      },
      {
        date: '2023.11',
        tag: 'In the press',
        title: 'Central News Agency and Commercial Times on the coral probiotics project',
        icon: 'paper',
        p: 'Both covered the GEMS team’s research and its results in Paris.',
        links: [{ url: 'https://www.cna.com.tw/news/ait/202311100017.aspx', label: 'Central News Agency' }, { url: 'https://www.ctee.com.tw/news/20231114701914-431204', label: 'Commercial Times' }],
      },
      {
        date: '2023', tag: 'Outreach',
        title: 'Beach clean-up at Shalun',
        photo: 'igem23-beach-cleanup', alt: 'After the clean-up, volunteers on the beach with the bags of rubbish they collected',
      },
      {
        // 第六十三批（w2）：獎座刻 October 26–28, 2022
        date: '2022.10', tag: 'iGEM',
        title: 'iGEM 2022: Gold\u00a0Medal and two High\u00a0School awards',
        awards: [['Gold Medal'], ['Best Supporting Entrepreneurship'], ['Best Model']],
        photo: 'fb-igem22-trophy', alt: 'The glass trophy from the 2022 Grand Jamboree, engraved Best Supporting Entrepreneurship, High School',
        href: 'igem', hash: 'ig-2022', link: 'See the 2022 project',
      },
      {
        date: '2022.03', tag: 'Sustainability',
        title: 'The\u00a0Earth\u00a0Prize 2022: team Big\u00a0GEMS among the runners-up',
        icon: 'leaf',
      },
      {
        date: '2022',
        tag: 'Outreach',
        title: 'An online infographic exhibition, held by eight teams',
        photo: 'wk-info22', alt: 'An infographic about Panama disease in bananas',
        p: 'The teams came from Taiwan, Germany, Thailand and Norway.',
      },
      {
        date: '2021',
        tag: 'iGEM',
        title: 'iGEM 2021: a gold\u00a0medal the first time',
        photo: 'igem21-class-talk', alt: 'In 2021, a team member presenting on vitamin D to a class',
        p: 'The team, KCIS_NewTaipei, worked on the absorption of vitamin D.',
        awards: [['Gold Medal']],
        href: 'igem',
        hash: 'ig-2021',
        link: 'See the 2021 project',
      },
    ],
    close: {
      h2: 'Want to know about our courses?',
      p: 'Start by telling us your child’s grade and interests.',
    },
  },
};
