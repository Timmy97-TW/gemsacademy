// 加入研究隊伍（/join/）。寫給學生：隊伍裡有哪些分工、2026 年那一隊的一年怎麼過、怎麼開始。
// 來源：2026 年隊伍的公開 wiki（team、milestones、notebook、jamboree 頁，2026-12-10 讀取，整理在共用筆記
//   new-pages-wiki-2025-2026.md）；「八所學校」出自粉專 2026-11-30 貼文（ops/fb-news/貼文清單.md 第 1 則）。
// 沒有資料所以不寫：招募月份、面試方式、適合年級的正式說法、每週投入的時間（見 ops/new-pages/提案.md）。
// 一年的紀錄只寫到月份，是已經結束的那一隊在 wiki 上公開的紀錄，不是課表。
export default {
  zh: {
    navLabel: '加入研究隊伍',
    meta: {
      title: '加入研究隊伍｜GEMS Academy',
      description: '寫給想加入 GEMS 研究隊伍的學生：iGEM 隊伍裡有哪些分工、2026 年那支 31 人的隊伍一年怎麼過，以及怎麼開始。',
    },
    kicker: '給學生',
    h1: '想加入|研究隊伍',
    lead: '這一頁寫給學生。GEMS 每年組一支 iGEM 隊伍，下面是隊伍裡的分工、2026 年那一隊的一年，以及怎麼開始。',
    hero: { slug: 'igem26-group-prizes', alt: '2026 年巴黎頒獎典禮後，全隊在會場舉著獎座合影', cap: '2026 年，巴黎。頒獎典禮後的全隊。' },
    roles: {
      h2: '隊伍裡|有三組人',
      p: '2026 年的隊伍分成三組，另外有人負責 wiki、美術、影片與攝影。你不必什麼都會。',
      link: '看 Human Practices 六年做了什麼',
      entries: [
        { k: 'Wet Lab', h3: '在實驗室動手的人', p: '做實驗，也寫實驗記錄。2026 年的隊伍七個月寫了 684 筆。' },
        { k: 'Dry Lab', h3: '做硬體、模型與程式的人', p: '把設計做成一台真的會動的機器，用數學模型預測它，也處理地圖資料。' },
        { k: 'Human Practices', h3: '出門問人的人', p: '訪談農民與專家、到學校上課、辦對外活動，也研究法規和這項技術怎麼推出去。' },
        { k: '其他分工', h3: '把研究講清楚的人', p: '寫 wiki、畫圖、拍影片、攝影。評審和大眾看到的研究，是這些人做出來的。' },
      ],
    },
    year: {
      h2: '2026 年那一隊|的一年',
      p: '這是已經結束的一屆，紀錄都在他們自己寫的 wiki 上。每一年的題目不同，走法也會不同。',
      counts: [['31', '位學生'], ['8', '所學校'], ['684', '筆實驗記錄']],
      wiki: '看 2026 年隊伍的完整紀錄',
      url: 'https://2026.igem.wiki/gems-taiwan/milestones',
      entries: [
        { k: '2025 年 12 月', h3: '第一次開會', p: '月底，隊員各自向指導老師提出題目的構想。' },
        { k: '1 月至 2 月', h3: '五個構想收成一個', p: '2 月有了第一場對外訪談和第一版規劃。' },
        { k: '3 月', h3: '實驗室安全課', p: '同一個月拜訪大學的實驗室，帶回第一批種子。' },
        { k: '4 月至 8 月', h3: '實驗、硬體與訪談一起走', p: '5 月去農民市集，6 月起到學校上課，7、8 月拜訪企業、農場與大學。' },
        { k: '9 月', h3: '論壇與研討會', p: '9 月 5 日辦公開論壇，9 月 11 日在國際研討會發表海報。' },
        { k: '10 月', h3: '寫 wiki', p: '月中集中幾天，把一整年寫完。' },
        { k: '之後', h3: '巴黎的 Grand Jamboree', p: '擺攤、回答評審的問題、上台報告。這一年有十位隊員的家長同行。' },
      ],
    },
    start: {
      h2: '怎麼開始',
      p: '先和我們談一次。',
      facts: [
        { k: '第一步', v: '和家長一起填諮詢表單。學生自己填也可以，我們會先聯絡家長。' },
        { k: '年級還沒到', v: 'iGEM 隊伍參加的是高中組。年級還沒到，可以先進實驗室，把方法學穩。' },
        { k: '不知道選哪一組', v: '不用先決定。先告訴我們你現在喜歡什麼。' },
        { k: '招募的時間', v: '每一屆的招募時間與方式，請直接問我們。' },
      ],
      link: '填諮詢表單', faq: '看常見問題',
    },
    photos: [
      { slug: 'incubator-two-backs', alt: '兩位穿實驗衣的學生背對鏡頭，一起伸手拿發著綠光的試管', cap: 'Wet Lab' },
      { slug: 'pair-laptop-backs', alt: '兩位學生的背影，一人拿著零件、一人看筆電上的程式', cap: 'Dry Lab' },
      { slug: 'field-line-walk', alt: '穿著隊服的學生排成一列走在田埂上，背對鏡頭', cap: 'Human Practices' },
    ],
    close: { h2: '你想解決|什麼問題？', p: '先告訴我們|你現在對什麼好奇。' },
  },

  en: {
    navLabel: 'Joining a research team',
    meta: {
      title: 'Joining a research team | GEMS Academy',
      description: 'For students who want to join a GEMS research team: the roles on an iGEM team, what the year looked like for the 31 students of the 2026 team, and how to start.',
    },
    kicker: 'For students',
    h1: 'Joining a research team',
    lead: 'This page is for students. GEMS fields one iGEM team a year. Below: the roles on a team, the 2026 team’s year, and how to start.',
    hero: { slug: 'igem26-group-prizes', alt: 'After the 2026 awards ceremony in Paris, the whole team in the hall holding their trophies', cap: 'Paris, 2026. The whole team after the awards ceremony.' },
    roles: {
      h2: 'Three groups on a team',
      p: 'The 2026 team worked in three groups, with others responsible for the wiki, art, video and photography. You do not have to be good at everything.',
      link: 'Six years of Human Practices',
      entries: [
        { k: 'Wet Lab', h3: 'The people at the bench', p: 'They run the experiments and keep the lab notebook. The 2026 team wrote 684 entries in seven months.' },
        { k: 'Dry Lab', h3: 'Hardware, models and code', p: 'They turn the design into a machine that runs, predict it with a mathematical model, and work with map data.' },
        { k: 'Human Practices', h3: 'The people who go and ask', p: 'They interview farmers and experts, teach in schools, run public events, and study regulation and how the technology could reach users.' },
        { k: 'Other roles', h3: 'Making the research clear', p: 'Writing the wiki, drawing, filming, photography. What judges and the public see of the research is their work.' },
      ],
    },
    year: {
      h2: 'The 2026 team’s year',
      p: 'This team has finished, and the record is on the wiki they wrote. Each year has a different topic and will run differently.',
      counts: [['31', 'students'], ['8', 'schools'], ['684', 'notebook entries']],
      wiki: 'The 2026 team’s full record',
      url: 'https://2026.igem.wiki/gems-taiwan/milestones',
      entries: [
        { k: 'December 2025', h3: 'The first meeting', p: 'At the end of the month, members each pitched a project idea to the advisors.' },
        { k: 'January–February', h3: 'Five ideas become one', p: 'February brought the first outside interview and the first roadmap.' },
        { k: 'March', h3: 'Lab safety class', p: 'The same month they visited a university lab and came back with their first seeds.' },
        { k: 'April–August', h3: 'Experiments, hardware and interviews together', p: 'A farmers’ market in May, school lessons from June, companies, farms and universities in July and August.' },
        { k: 'September', h3: 'A forum and a symposium', p: 'A public forum on 5 September and a poster at an international symposium on 11 September.' },
        { k: 'October', h3: 'Writing the wiki', p: 'Several days in the middle of the month to write up the whole year.' },
        { k: 'Then', h3: 'The Grand Jamboree in Paris', p: 'A booth, the judges’ questions and a talk on stage. The parents of ten team members travelled with them.' },
      ],
    },
    start: {
      h2: 'How to start',
      p: 'Talk to us first.',
      facts: [
        { k: 'First step', v: 'Fill in the enquiry form with a parent. You can fill it in yourself; we contact your parent first.' },
        { k: 'Not in high school yet', v: 'The iGEM team competes in the high-school division. Until then you can work in the lab and learn the methods properly.' },
        { k: 'Not sure which group', v: 'No need to decide. Tell us what you like doing now.' },
        { k: 'When teams recruit', v: 'Please ask us about the timing and the process for each team.' },
      ],
      link: 'Open the enquiry form', faq: 'Read the FAQ',
    },
    photos: [
      { slug: 'incubator-two-backs', alt: 'Two students in lab coats, seen from behind, reaching together for tubes glowing green', cap: 'Wet Lab' },
      { slug: 'pair-laptop-backs', alt: 'Two students seen from behind, one holding a part, one reading code on a laptop', cap: 'Dry Lab' },
      { slug: 'field-line-walk', alt: 'Students in team shirts walking in a line along a field path, seen from behind', cap: 'Human Practices' },
    ],
    close: { h2: 'What problem do you want to solve?', p: 'Start by telling us what you are curious about.' },
  },
};
