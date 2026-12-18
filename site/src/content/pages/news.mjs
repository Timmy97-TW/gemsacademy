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
        p: '第六年的隊伍拿到金牌、進入全球高中組前十名（Top 10），並在總決賽 Grand Jamboree 的高中組拿下三個獎項：量測、硬體，以及把研究和人連起來的整合人類實踐。隊伍由八所學校的高中生組成，題目 ReLEAF 處理作物的高溫與鹽害：細菌留在反應器裡做出保護蛋白，田裡的感測器和數學模型決定給多少。過程中的受訪者有 31 組，包括農民、業界、學者與公部門。另有三項提名：Best Presentation、Best Wiki、Best Village Project。',
        awards: [['Gold Medal', '金牌'], ['Top 10'], ['Best Measurement', '最佳量測'], ['Best Hardware', '最佳硬體'], ['Best Integrated Human Practices', '最佳整合人類實踐']],
        photo: 'trophies-close', alt: '三座 iGEM 2026 獎座的近照',
        href: 'igem', hash: 'ig-2026', link: '看 2026 年的成績',
      },
      {
        date: '2026.09', tag: '研討會',
        title: '中興大學的國際研討會：|研究海報，向教授報告',
        p: '學生把研究做成一張海報，在中興大學的 Living Systems Design Research 國際研討會上向教授報告。',
        photo: 'poster-professor-2', alt: '研討會上，一位教授從身後看學生的研究海報',
        href: 'research', link: '看研究怎麼做',
      },
      // 2026-12-14 第二十三批：出處 2026 wiki human-practices 頁 Public engagement 段 "On September 5, 2026, our team organized an event at
      //   Taipei Water Garden Organic Farmers' Market."、"we co-hosted a public forum "Field Dialogue: Agricultural Solutions to Climate Change"
      //   with Green Media"、"engaged more than 50 participants"。原標題「在 GEMS 的教室」是跟著舊照片 forum-audience 寫的，wiki 沒有。
      {
        date: '2026.09', tag: '論壇',
        title: '和綠媒體合辦，|一場公開論壇',
        p: '9 月 5 日，隊伍和綠媒體在台北水花園有機農夫市集合辦公開論壇「田野對話：氣候變遷的農業解方」，五十多人參加。',
        photo: 'forum-hall', alt: '講廳裡聽眾的背影，台上的學生正在報告',
        href: 'igem', hash: 'ig-2026', link: '看 2026 的題目',
      },
      {
        date: '2026', tag: '校外交流',
        title: '到五所學校上課：|三所國小、一所國中、一所高中',
        // 第六十三批（w2）：測驗結果那幾句（最後一輪分數最高、鹼基配對 0 到三成）連同限制一起拿掉，家長讀不下去；出處留著備查。
        // 第二十六批（manager 裁示，方案 A）：量到的結果與因此的判斷，出處是 2026 education 頁 https://2026.igem.wiki/gems-taiwan/education （2026-12-14 實測 200）：
        //   "we separated the five lessons we held into four different trials: Preliminary trial (June 24th, 2026), Trial 1 (June 25th - 26th, 2026), Trial 2 (June 29th, 2026), and Trial 3 (July 14th, 2026)."
        //   "Knowledge scores generally improved after lessons, and scores were highest in Trial 3, which is consistent with our changes helping, though the classes also differed."
        //   （國中 Junior High Analysis）"DNA base-pairing remained the toughest concept to land: despite a meaningful jump from a 0% pre-test baseline to 30% post-test accuracy, … signaling that this topic needs a more hands-on teaching method rather than passive explanation alone."
        //   「最後一輪」＝Trial 3（時間上是第四場，所以不寫「第三輪」）。
        //   同類的 2025 原文（這次沒用，方案 B 不做）：https://2025.igem.wiki/gems-taiwan/education （200）"The outreach session at Xisong High School had a moderate overall impact. … Attitude changes were minimal, as students already held positive views, …"
        p: '6 月到 9 月，隊伍到五所學校上課，共 140 位學生。每上完一場，就依學生的提問、問卷和老師的回饋，改下一場的內容。',
      },
      {
        date: '2026.05', tag: '校外交流',
        title: '花博農民市集：|向三十多位有機小農請教',
        p: '隊伍到花博農民市集訪問三十多位有機小農。農民最常提到的是病蟲害，隊伍因此把病蟲害也放進考量。',
      },
      // 2026-12-11（polish iGEM 用法第 5 條）：學科競賽。事實只取自 admissions 頁（2026 生物、物理、化學；經濟 2024、2025），
      // 只寫年份與學科，不寫獎名（中譯名還沒和業主對過）
      {
        date: '2026', tag: '學科競賽',
        title: '國際學科競賽：|生物、物理與化學',
        p: '學生在生物、物理與化學的國際學科競賽得獎。經濟的國際學科競賽，2024 與 2025 年也有學生得獎。',
        href: 'admissions', hash: 'awards', link: '看學科競賽的獎項',
      },
      {
        // 第六十三批（w2）：官方公告 28–31 October, 2025（https://jamboree.igem.org/2025/home ，2026-12-18 查）
        date: '2025.10', tag: 'iGEM',
        title: 'iGEM 2025：|金牌、Top\u00a010 |與五項提名',
        p: 'GEMS-Taiwan 拿到金牌並進入全球高中組 Top 10，這是連續第三年進入 Top 10、連續第五年金牌。另有五項提名：Best Model、Best Measurement、Best Education、Best Wiki、Best Village Project。',
        awards: [['Gold Medal', '金牌'], ['Top 10']],
        photo: 'igem25-clothes', alt: '隊員穿著 Textile Fighters 隊服的背影，面前是回收廠裡堆成小山的舊衣',
        href: 'igem', hash: 'ig-2025', link: '看 2025 年的題目',
      },
      {
        // 第六十三批（w2）：官方公告 23–26 October, 2024（https://jamboree.igem.org/2023/home ，2026-12-18 查）
        date: '2024.10', tag: 'iGEM',
        title: 'iGEM 2024：|高中組 Grand\u00a0Prize',
        p: 'GEMS-Taiwan 在 10 月進入決賽前二，最後拿下 iGEM 2024 高中組的 Grand Prize。另有三項提名：Best Model、Best Education、Best Presentation。',
        awards: [['Grand Prize Winner'], ['Top 10'], ['Gold Medal', '金牌'], ['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']],
        photo: 'igem24-grand-prize', alt: '2024 Grand Jamboree 的舞台，螢幕顯示高中組 Grand Prize 得主 GEMS-Taiwan，全隊在台上',
        href: 'igem', hash: 'ig-2024', link: '看 2024 年的題目',
      },
      {
        date: '2024', tag: '永續競賽',
        title: 'The\u00a0Earth\u00a0Prize 2024：|EcoFruitFlow 隊入選 Scholars',
        p: 'GEMS 的 EcoFruitFlow 隊入選 The Earth Prize 2024 Scholars。',
      },
      {
        date: '2023.11', tag: 'iGEM',
        title: 'iGEM 2023：|金牌、Top\u00a010 |與 iGEMers\u00a0Prize',
        p: '11 月 5 日的 Grand Jamboree，GEMS-Taiwan 拿到金牌、全球高中組 Top 10 與 iGEMers Prize。這一年的隊員來自六所學校。',
        awards: [['Gold Medal', '金牌'], ['Top 10'], ['iGEMers Prize']],
        href: 'igem', hash: 'ig-2023', link: '看 2023 年的題目',
      },
      {
        // 第六十三批（w2）：獎座刻 October 26–28, 2022
        date: '2022.10', tag: 'iGEM',
        title: 'iGEM 2022：|金牌與兩個高中組獎項',
        p: '2022 年 10 月在巴黎的 Grand Jamboree，GEMS-Taiwan 拿到金牌，以及高中組的 Best Supporting Entrepreneurship 與 Best Model。',
        awards: [['Gold Medal', '金牌'], ['Best Supporting Entrepreneurship'], ['Best Model']],
        photo: 'fb-igem22-trophy', alt: '2022 Grand Jamboree 的玻璃獎座，刻著 Best Supporting Entrepreneurship, High School',
        href: 'igem', hash: 'ig-2022', link: '看 2022 年的題目',
      },
      {
        date: '2022.03', tag: '永續競賽',
        title: 'The\u00a0Earth\u00a0Prize 2022：|Big\u00a0GEMS 隊拿到 Runners\u2011up',
        p: 'Big GEMS 隊在 2022 年 3 月的 The Earth Prize 2022 拿到 Runners-up。',
      },
    ],
    // 結尾兩個連結：iGEM 是研究與專題的成績，學科競賽的獎項在升學與競賽成果頁
    archive: { links: [{ href: 'igem', label: '看 iGEM 的六年' }, { href: 'admissions', label: '看升學與競賽成果' }] },
    close: {
      h2: '下一則消息，|也許有|您的孩子',
      p: '先聊聊他|現在喜歡什麼。',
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
        p: 'The sixth-year team won a gold medal, made the Top 10, and took three High School awards at the Grand Jamboree: measurement, hardware, and integrated human practices, the award for tying research to people. The team drew high-school students from eight schools; their project, ReLEAF, takes on heat and salt stress in crops: bacteria make protective proteins inside a bioreactor, and sensors in the field and a model decide the dose. Along the way they interviewed 31 people and organisations: farmers, industry, academics and government. It was also nominated for Best Presentation, Best Wiki and Best Village Project.',
        awards: [['Gold Medal'], ['Top 10'], ['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']],
        photo: 'trophies-close', alt: 'A close view of three iGEM 2026 trophies',
        href: 'igem', hash: 'ig-2026', link: 'See the 2026 results',
      },
      {
        date: '2026.09', tag: 'Symposium',
        title: 'A symposium at National\u00a0Chung\u00a0Hsing\u00a0University: research posters, presented to professors',
        p: 'Students turned their research into a poster and presented it to professors at the Living Systems Design Research symposium at National Chung Hsing University.',
        photo: 'poster-professor-2', alt: 'At the symposium, a professor reading a student research poster, seen from behind',
        href: 'research', link: 'See how research is done',
      },
      {
        date: '2026.09', tag: 'Forum',
        title: 'Co-hosted with Green\u00a0Media: a public forum',
        p: 'On 5 September the team and Green Media co-hosted a public forum, “Field Dialogue: Agricultural Solutions to Climate Change”, at the Taipei Water Garden Organic Farmers’ Market. More than fifty people took part.',
        photo: 'forum-hall', alt: 'A lecture hall from the back rows, students presenting at the front',
        href: 'igem', hash: 'ig-2026', link: 'See the 2026 project',
      },
      {
        date: '2026', tag: 'Outreach',
        title: 'Lessons in five schools: three primary, one junior high, one high school',
        // Batch 26 (plan A): sources are the 2026 education page quoted on the Chinese item above.
        p: 'From June to September the team taught in five schools, 140 students in all. After each session the next one was revised from the students’ questions, the surveys and the teachers’ feedback.',
      },
      {
        date: '2026.05', tag: 'Outreach',
        title: 'Taipei\u00a0Expo Farmers Market: asking more than thirty organic smallholders',
        p: 'The team interviewed more than thirty organic smallholders at the Taipei Expo Farmers Market. Pests and disease came up most often, so the team took them into account as well.',
      },
      {
        date: '2026', tag: 'Subject competitions',
        title: 'International subject competitions: biology, physics and chemistry',
        p: 'Students won awards in international biology, physics and chemistry competitions. In economics, students also won awards in 2024 and 2025.',
        href: 'admissions', hash: 'awards', link: 'Awards in subject competitions',
      },
      {
        // 第六十三批（w2）：官方公告 28–31 October, 2025（https://jamboree.igem.org/2025/home ，2026-12-18 查）
        date: '2025.10', tag: 'iGEM',
        title: 'iGEM 2025: Gold\u00a0Medal, Top\u00a010 and five nominations',
        p: 'GEMS-Taiwan won a gold medal and made the High School Top 10: the third Top 10 in a row and the fifth gold medal in a row. The team was also nominated for Best Model, Best Measurement, Best Education, Best Wiki and Best Village Project.',
        awards: [['Gold Medal'], ['Top 10']],
        photo: 'igem25-clothes', alt: 'A team member seen from behind in a Textile Fighters shirt, facing a hill of used clothes at a recycling plant',
        href: 'igem', hash: 'ig-2025', link: 'See the 2025 project',
      },
      {
        // 第六十三批（w2）：官方公告 23–26 October, 2024（https://jamboree.igem.org/2023/home ，2026-12-18 查）
        date: '2024.10', tag: 'iGEM',
        title: 'iGEM 2024: the High\u00a0School Grand\u00a0Prize',
        p: 'GEMS-Taiwan reached the final two in October and went on to win the High School Grand Prize at iGEM 2024. The team was also nominated for Best Model, Best Education and Best Presentation.',
        awards: [['Grand Prize Winner'], ['Top 10'], ['Gold Medal'], ['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']],
        photo: 'igem24-grand-prize', alt: 'The 2024 Grand Jamboree stage, the screen naming GEMS-Taiwan as High School Grand Prize winner, the team on stage',
        href: 'igem', hash: 'ig-2024', link: 'See the 2024 project',
      },
      {
        date: '2024', tag: 'Sustainability',
        title: 'The\u00a0Earth\u00a0Prize 2024: team EcoFruitFlow named a Scholar team',
        p: 'Team EcoFruitFlow from GEMS was named a Scholar team in The Earth Prize 2024.',
      },
      {
        date: '2023.11', tag: 'iGEM',
        title: 'iGEM 2023: Gold\u00a0Medal, Top\u00a010 and the iGEMers\u00a0Prize',
        p: 'At the Grand Jamboree on 5 November, GEMS-Taiwan won a gold medal, a place in the High School Top 10 and the iGEMers Prize. That year’s team came from six schools.',
        awards: [['Gold Medal'], ['Top 10'], ['iGEMers Prize']],
        href: 'igem', hash: 'ig-2023', link: 'See the 2023 project',
      },
      {
        // 第六十三批（w2）：獎座刻 October 26–28, 2022
        date: '2022.10', tag: 'iGEM',
        title: 'iGEM 2022: Gold\u00a0Medal and two High\u00a0School awards',
        p: 'At the Grand Jamboree in Paris in October 2022, GEMS-Taiwan won a gold medal and the High School awards for Best Supporting Entrepreneurship and Best Model.',
        awards: [['Gold Medal'], ['Best Supporting Entrepreneurship'], ['Best Model']],
        photo: 'fb-igem22-trophy', alt: 'The glass trophy from the 2022 Grand Jamboree, engraved Best Supporting Entrepreneurship, High School',
        href: 'igem', hash: 'ig-2022', link: 'See the 2022 project',
      },
      {
        date: '2022.03', tag: 'Sustainability',
        title: 'The\u00a0Earth\u00a0Prize 2022: team Big\u00a0GEMS among the runners-up',
        p: 'In March 2022, team Big GEMS was named a runner-up in The Earth Prize.',
      },
    ],
    archive: { links: [{ href: 'igem', label: 'See six years of iGEM' }, { href: 'admissions', label: 'Admissions and competition results' }] },
    close: {
      h2: 'The next entry may be your child’s',
      p: 'Start by telling us what they like now.',
    },
  },
};
