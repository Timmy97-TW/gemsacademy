// 加入研究隊伍（/join/）。寫給學生：隊伍裡有哪些分工、怎麼開始。
// 2026-12-10 架構調整：原本的「2026 年那一隊的一年」和 /research/ 的「一個題目，從二月做到十一月」重複，整段刪除，
//   改成連到 /research/；那一段的數字（31 位學生、8 所學校、684 筆實驗記錄）與 wiki 連結留在「分工」段。
// 來源：2026 年隊伍的公開 wiki（team、milestones、notebook、jamboree 頁，2026-12-10 讀取，整理在共用筆記
//   new-pages-wiki-2025-2026.md）；「八所學校」出自粉專 2026-11-30 貼文（ops/fb-news/貼文清單.md 第 1 則）。
// 2026-12-11：首圖由全隊正面合照（team-green-jackets）換成走進會場的背影（jam-walk-in-backs，備用 #148）；
//   「你不必什麼都會」提到首屏；首屏按鈕改成「先和我們談一次」（btn）。
// 沒有資料所以不寫：招募月份、面試方式、適合年級的正式說法、每週投入的時間（見 ops/new-pages/提案.md）。
export default {
  zh: {
    navLabel: '加入研究隊伍',
    meta: {
      title: '加入研究隊伍：給想參加 iGEM 的學生｜GEMS Academy',
      description: '寫給想加入 GEMS 研究隊伍的學生：iGEM 隊伍裡有哪些分工、2026 年那支 31 人的隊伍長什麼樣，以及怎麼開始。一年怎麼過，寫在研究歷程那一頁。',
    },
    kicker: '給學生',
    h1: '想加入|研究隊伍',
    lead: '這一頁寫給學生。你不必什麼都會。GEMS 每年組一支 iGEM 隊伍，下面是隊伍裡的分工，以及怎麼開始。一年怎麼過，寫在研究歷程那一頁。',
    hero: { slug: 'jam-walk-in-backs', alt: '一整支隊伍背對鏡頭走進展場，中間那位的隊服背後印著 ReLEAF', cap: '2026 年 11 月，巴黎。隊伍走進 Grand Jamboree 的會場。' },
    btn: '先和我們談一次',
    roles: {
      h2: '隊伍裡|有三組人',
      p: '2026 年的隊伍分成三組，另外有人負責 wiki、美術、影片與攝影。',
      counts: [['31', '位學生（2026）'], ['8', '所學校（隊員來自）'], ['684', '筆實驗記錄']],
      research: '看一個題目從二月做到十一月',
      link: '看 Human Practices 這五年做了什麼',
      wiki: '看 2026 年隊伍的完整紀錄',
      url: 'https://2026.igem.wiki/gems-taiwan/milestones',
      entries: [
        { k: 'Wet Lab', h3: '在實驗室動手的人', p: '做實驗，也寫實驗記錄。2026 年的隊伍七個月寫了 684 筆。' },
        { k: 'Dry Lab', h3: '做硬體、模型與程式的人', p: '把設計做成一台真的會動的機器，用數學模型預測它，也處理地圖資料。' },
        { k: 'Human Practices', h3: '出門問人的人', p: '訪談農民與專家、到學校上課、辦對外活動，也研究法規和這項技術怎麼推出去。' },
        { k: '其他分工', h3: '把研究講清楚的人', p: '寫 wiki、畫圖、拍影片、攝影。評審和大眾看到的研究，是這些人做出來的。' },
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
      { slug: 'whiteboard-system', alt: '兩位學生站在白板前，白板上畫滿系統設計與流程，兩人都是背影', cap: 'Dry Lab' },
      { slug: 'field-line-walk', alt: '穿著隊服的學生排成一列走在田埂上，背對鏡頭', cap: 'Human Practices' },
    ],
    close: { h2: '你想解決|什麼問題？', p: '先告訴我們|你現在對什麼好奇。' },
  },

  en: {
    navLabel: 'Joining a research team',
    meta: {
      title: 'Joining a research team: for students who want to take part in iGEM | GEMS Academy',
      description: 'For students who want to join a GEMS research team: the roles on an iGEM team, what the 31 students of the 2026 team looked like, and how to start. How a year runs is on the research page.',
    },
    kicker: 'For students',
    h1: 'Joining a research team',
    lead: 'This page is for students. You do not have to be good at everything. GEMS fields one iGEM team a year. Below: the roles on a team, and how to start. How a year runs is on the research page.',
    hero: { slug: 'jam-walk-in-backs', alt: 'A whole team seen from behind, walking into the exhibition hall; the shirt in the middle reads ReLEAF', cap: 'November 2026, Paris. The team walks into the Grand Jamboree hall.' },
    btn: 'Talk to us first',
    roles: {
      h2: 'Three groups on a team',
      p: 'The 2026 team worked in three groups, with others responsible for the wiki, art, video and photography.',
      counts: [['31', 'students (2026)'], ['8', 'schools they come from'], ['684', 'notebook entries']],
      research: 'One project, February to November',
      link: 'Five years of Human Practices',
      wiki: 'The 2026 team’s full record',
      url: 'https://2026.igem.wiki/gems-taiwan/milestones',
      entries: [
        { k: 'Wet Lab', h3: 'The people at the bench', p: 'They run the experiments and keep the lab notebook. The 2026 team wrote 684 entries in seven months.' },
        { k: 'Dry Lab', h3: 'Hardware, models and code', p: 'They turn the design into a machine that runs, predict it with a mathematical model, and work with map data.' },
        { k: 'Human Practices', h3: 'The people who go and ask', p: 'They interview farmers and experts, teach in schools, run public events, and study regulation and how the technology could reach users.' },
        { k: 'Other roles', h3: 'Making the research clear', p: 'Writing the wiki, drawing, filming, photography. What judges and the public see of the research is their work.' },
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
      { slug: 'whiteboard-system', alt: 'Two students at a whiteboard covered in system diagrams and flow charts, both seen from behind', cap: 'Dry Lab' },
      { slug: 'field-line-walk', alt: 'Students in team shirts walking in a line along a field path, seen from behind', cap: 'Human Practices' },
    ],
    close: { h2: 'What problem do you want to solve?', p: 'Start by telling us what you are curious about.' },
  },
};
