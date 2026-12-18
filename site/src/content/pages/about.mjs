// 關於（/about/ 與 /about/team/）。2026-12-10 業主的四點：兩頁各自獨立、不用分頁籤；創辦人 Jason 在第二格；
// 加一段「探究與實作」說明研究做得紮實；整頁要有溫度。方案與每句話的出處在 ops/about/方案.md。
// 這裡不替任何人編一句話：
// ・創辦人那一格先放查得到的事。Jason 自己的話到了，填進 founder.letter（一段一個字串）；簽名的照片登記後填 founder.sign。
// ・「探究與實作」已收成三行（31、改、684），每一行的出處記在 ops/about/探究與實作-來源.md。
//   2026-12-11 業主：題目不一定是學生自己挑的（「我們有些題目也是我們訂的，也沒有不好」），
//   講學生自己選題的句子全站拿掉：inquiry 的「五個點子收成一個」、notdo 的「研究題目不替學生挑」、成績段的「題目，學生自己挑」。
//   這一段業主還沒決定要不要放，所以 pages/about.mjs 預設不顯示（本機預覽：SHOW_INQUIRY=1 node build.mjs）。
// ・探究那七行與相簿裡的兩張字卡，出自 2026 年團隊 wiki（Milestones、Human Practices、Wet Lab Notebook、Education、Jamboree），2026-12-10 對過原文。
// ・相簿照片的說明只寫照片裡看得到的事，加上檔名裡的日期。
// ・團隊頁只有稱呼與職稱。每個人自己寫的一句話到了，填進 people[].line；全部到齊再填。
const WIKI = 'https://2026.igem.wiki/gems-taiwan/';
// 2026-12-11 業主嫌連結太多：about 與 team 的 Attributions 連結列（2021、2022、2025）拿掉。要改回，
// 這三個網址是 2021.igem.org/Team:KCIS_NewTaipei/Attributions、2022 與 2025 的 igem.wiki/gems-taiwan/attributions。
const YEARS = [
  ['2021', 'https://2021.igem.org/Team:KCIS_NewTaipei/Description'],
  ['2022', 'https://2022.igem.wiki/gems-taiwan/description'],
  ['2023', 'https://2023.igem.wiki/gems-taiwan/description'],
  ['2024', 'https://2024.igem.wiki/gems-taiwan/'],
  ['2025', 'https://2025.igem.wiki/gems-taiwan/description'],
  ['2026', 'https://2026.igem.wiki/gems-taiwan/description'],
];

export default {
  zh: {
    meta: {
      // 2026-12-16（第四十批，對齊 Lika WEB-005 首頁第 1、4 點）：不再定位成科學研究孵化中心
      title: '關於 GEMS：台北內湖的研究、實驗、學科競賽與升學課程｜GEMS Academy',
      description: 'GEMS Academy 在台北內湖，課程分四類：研究與專題、實驗課程、學科競賽、升學考試與學科，上課用的是大學等級的科研實驗室。不同學校的學生在這裡提問、動手，再把做出來的東西講給外面的人聽。',
    },
    hero: {
      kicker: '關於 GEMS',
      // 2026-12-16（第四十批）：原為「GEMS Academy，|把研究|放在中心」；新句取自下面創辦人那段「順著每個孩子的特質安排課程」
      h1: 'GEMS Academy，|順著孩子的特質|安排學習',
      lead: '一間大學等級的|科研實驗室。|不同學校的孩子在這裡|做研究、上實驗課，|準備學科競賽|與升學考試。',
      alt: '一位穿實驗衣的學生在生物安全櫃前用微量吸管加樣，從身後拍',
    },
    founder: {
      kicker: '創辦人',
      h2: 'Jason',
      role: 'GEMS Academy 創辦人',
      p: 'GEMS Academy 想帶給學生的，是 Passion、Vision 和 Mission。每個孩子都像一顆寶石，要一層一層細細琢磨才會成形。我們順著每個孩子的特質安排課程與環境，在學習的路上陪著他們、鼓勵他們。孩子重新感受到自己做得到，有了自信，就能盡情發揮，各自發亮。',
      letter: null,
      sign: null, signAlt: 'Jason 的簽名',
      caption: '2026 年 9 月，GEMS 學生主辦的公開論壇，Jason 開場。',
      link: '認識整個團隊',
      alt: 'Jason 站在投影幕前，拿著麥克風說話',
    },
    // 「GEMS 的故事」：2026-12-11 業主說之後會給文字，位置在創辦人段後面。現在全部留空，頁面上不出現。
    // 要出現需要兩件事：paras 有內容（一段一個字串，可用 | 標斷行點），建置時加 SHOW_STORY=1。
    // photo 填 photos.json 的 slug（原比例，不裁切），alt 一起填；不填就只有文字。
    story: {
      kicker: '', h2: '',
      paras: [],
      photo: null, alt: '',
    },
    // 「有幾件事，我們不做」：四句全部用站上已有的話改寫，出處記在 ops/about/不做的事-出處.md。
    // 業主還沒看過，pages/about.mjs 預設不顯示（本機預覽：SHOW_NOTDO=1 node build.mjs）。
    notdo: {
      kicker: '說在前面',
      h2: '有幾件事，|我們不做',
      rows: [
        { k: '網站上不寫學生的名字', v: '錄取的學校和拿到的獎都列出來，但不綁到哪一個孩子。' },
        { k: '不知道的事不猜', v: '知道的就說，沒有紀錄的就空著。' },
        { k: '成績只寫查得到的', v: '每一項都連得到學生自己寫的頁面、公開的檔案，或 iGEM 官方的紀錄。' },
      ],
    },
    inquiry: {
      kicker: '探究與實作',
      h2: '一個題目，|做滿一年',
      p: '以 2026 年的題目 ReLEAF 為例。|每一行都出自|學生自己寫的公開紀錄。',
      alt: '一隻手扶著小盆，另一隻手用湯匙把土裝進去',
      caption: '2026 年 6 月 13 日，把土一匙一匙裝進小盆。',
      rows: [
        { n: '31', u: '組', k: '走出去，問了 31 組受訪者', v: '農民、業界、學者與公部門。學生帶著自己的問題去，把聽到的話帶回實驗室。' },
        { n: '改', u: '', k: '被問倒了，就改', v: '3 月和台大的老師談完，換了目標植物，也把測試改到幼苗階段。5 月在花博的農民市集，農民說病蟲害才是最大的問題，題目於是把它也納進來。' },
        { n: '684', u: '筆', k: '每一次實驗都留下紀錄', v: '七個月裡，實驗紀錄寫了 684 筆，做成功的和做失敗的都在裡面。' },
      ],
      // shot：這一段的照片。原本是 about-soil-scoop，檔案不在這台機器的圖庫裡，候選在 ops/about/探究與實作-來源.md；
      // 留空就只有文字，業主挑好填回來即可（alt 與 caption 也要跟著換）。
      shot: '',
      src: '以上出自 2026 年團隊的公開 wiki', srcUrl: WIKI + 'human-practices',
      yearsLabel: '六年，六個題目，每一年的紀錄都公開：', years: YEARS, yearAria: '年的 wiki（另開視窗）',
    },
    motto: {
      h2: 'Passion · Vision · Mission',
      facts: [
        { k: 'Passion', v: '先讓孩子找到自己想問的那個問題。', slug: 'whiteboard-student-list', alt: '一位學生側身站在白板前，舉手寫下一條條待辦的清單' },
        { k: 'Vision', v: '走出去，到田裡、到研究與政府機構，也上國際的舞台。', slug: 'field-walk-in', native: true, alt: '一群學生走進樹林間的田地，背對鏡頭' },
        { k: 'Mission', v: '老師把孩子的研究當成自己的事，陪到做完。', slug: 'lab-mentor-cabinet', alt: '老師站在實驗室裡，對圍成一圈的學生講解' },
      ],
      note: '孩子每做完一輪研究，就要對外報告一次。',
      alt: '講廳裡聽眾的背影，台上的學生正在報告',
    },
    // 2026-12-11 業主：不要只是炫耀成績，要藉 iGEM 六年寫出 GEMS 的做法。每一句的出處在 ops/about/成績段-草稿.md：
    // 標題與導言第一句、第 3、4 條出自業主 12-11 的話；第 1、2 條沿用隱藏段 inquiry 的兩行（2026 wiki）；
    // 第 3 條（打卡、貢獻紀錄）沒有公開資料，只寫到業主說的程度，待補的細節在 ops/about/成績段-待業主確認.md。
    // 業主 12-11 裁示刪掉「題目，學生自己挑」與「被問倒了，就改」兩條，剩四條。
    // 2026-12-18 第六十八批（業主：「找一些圖做好的 story telling，排版也要高級」）：四條做法改成照一年的順序走的四個畫面，
    // 最後一張是台下看著舞台的背影，壓上六屆的成績。文字沿用 12-11 業主核可的四條；數字提出來放大，說明裡不再重複。
    // n／unit：放大的數字（都出自 2026 年隊伍的公開 wiki，見 note）。照片都是背影或手，來源記在 ops/about/照片變更紀錄.md。
    results: {
      kicker: 'iGEM 的六年',
      h2: '想做研究，|在這裡找得到|自己的舞台',
      p: '有研究潛力或熱忱的學生，|在這裡不受學校成績|或框架限制。\n2021 年起，|他們每年組隊參加 iGEM。',
      scenes: [
        { slug: 'res-ask-farmer', alt: '稻田邊，一位提著竹籃的農友正在說話，三位隊員在旁邊聽', n: '31', unit: '組受訪者', k: '自己走出去問', v: '農民、業界、學者與公部門都有，|聽到的話帶回實驗室。' },
        { slug: 'res-record-laptop', alt: '學生坐在實驗桌前把紀錄打進筆電，手邊攤著記錄本，老師在對面', k: '來了打卡，|做了什麼都記下來', v: '每個人來實驗室都打卡，|每個人做了什麼，都有具體的紀錄。' },
        { slug: 'res-notebook-hands', alt: '一雙手在木桌上，往方格的實驗記錄本寫字', n: '684', unit: '筆實驗紀錄', k: '每一次實驗|都寫下來', v: '寫了七個月，|做失敗的也在裡面。' },
        { slug: 'res-push-reactor', alt: '三個人的背影推著一個黑色大箱子，走向巴黎會場的大門', k: '一起拼，|但不代做', v: '老師陪到做完；|動手和做決定的，是學生自己。' },
      ],
      finale: { slug: 'res-grand-prize', alt: '2024 年 Grand Jamboree 的舞台，螢幕寫著高中組 Grand Prize 得主 GEMS-Taiwan，全隊在台上合照', credit: '照片：iGEM Foundation' }, // 業主 12-18 指名；CC BY 2.0，要標出處
      note: '31 組與 684 筆出自 2026 年隊伍的公開 wiki。',
      record: '六屆都拿到金牌，|2024 年是 Grand\u00a0Prize\u00a0Winner|（高中組總冠軍）。', // 第三十五批：譯名照 content/pages/igem.mjs 的 ['Grand Prize Winner', '高中組總冠軍']；| 是斷行處，「高中組總冠軍」不從中間斷
      links: [{ href: 'igem', label: '看 iGEM 的六年' }],
    },
    days: {
      kicker: '在這裡的日子',
      h2: '實驗室裡的|小事',
      p: '', // 第五十九批：原為「這裡是學生平常的樣子。」
      items: [
        { slug: 'days-playing', alt: '教室裡，同學圍坐成一圈，看前面兩個人比手畫腳' },
        { slug: 'about-hallway-alone', alt: '昏暗的走廊盡頭，一個人戴著耳機坐在椅子上看手機' },
        { slug: 'about-floor-chess', alt: '從上往下看，兩個人趴在地板和懶骨頭上下棋' },
        { slug: 'days-arduino', alt: '燒壞的電路板和零件散在地板上' },
        { slug: 'lab-stretch', alt: '一位學生趴在實驗桌邊，另一位在後面繼續操作' },
        { slug: 'write-whiteboard', alt: '一隻手拿白板筆在白板上寫字，長髮遮住了臉' },
        { slug: 'about-team-shirt', alt: '隊服背後 ReLEAF 2026 圖案的特寫' },
      ],
    },
    close: {
      h2: '想知道|適不適合|您的孩子？',
      p: '先說說孩子|現在喜歡什麼。',
    },
    team: {
      meta: {
        title: '研究團隊：帶學生做研究的老師與同仁｜GEMS Academy',
        description: 'GEMS Academy 的團隊：創辦人、專案總監、指導教授、研究員，與每天在這裡的行政同仁。',
      },
      // 方案 A（ops/about/團隊頁-需要的資料.md）的欄位，業主給資料前一律留空：空的就不會出現在頁面上。
      // intro：整體介紹兩三句。photo／photoAlt：教職員合照（照原比例，不裁切；沒有就維持牆上實驗衣那張）。
      // 每個人的 bg：背景一行（例如「○○大學博士，在 GEMS 第 N 年」）。line：本人的一句話。
      // helpers：歷年協助的老師與單位，一行字加往 collaborate/ 的連結。
      // 三組的順序（研究指導要不要移到第一組）也待業主決定，現在維持原順序。
      intro: '', photo: '', photoAlt: '',
      helpers: null,
      kicker: '研究團隊',
      h1: '帶研究的人，|和每天|在這裡的人',
      lead: '', // 第五十九批：業主 12-18「這句完全不需要」，原為「孩子在 GEMS 遇到的，就是這些人。」
      alt: '牆上掛著一排實驗衣',
      caption: '',
      groups: [
        { h2: '經營與規劃', p: '決定 GEMS 往哪裡走，和每一年的研究怎麼排。', people: [
          { name: 'Jason', role: '創辦人' },
          { name: 'Lika', role: '行政主管' },
          { name: 'Timmy', role: '專案總監' },
        ] },
        { h2: '研究指導', p: '規劃課程、帶實驗，和學生一起把研究做完。', people: [
          { name: 'Pak', role: '指導教授' },
          { name: 'Chars', role: '研究員' },
          { name: 'Gabriel', role: '研究員' },
          { name: 'Gina', role: '研究員' },
        ] },
        { h2: '行政團隊', p: '排課、聯絡與日常大小事。您打電話或傳 LINE，回覆您的就是他們。', people: [
          { name: 'Akie', role: '行政人員' },
          { name: 'Vivian', role: '行政人員' },
          { name: 'Mona', role: '行政人員' },
          { name: 'Winnie', role: '行政人員' },
          { name: 'Elyeen', role: '行政人員' },
        ] },
      ],
      // 第三十七批：表單網址（form.endpoint）還沒接上時，結尾這句改用 pNoForm（只拿掉「填表單」），接上後自動用 p
      close: { h2: '想和我們|聊聊？', p: '填表單、打電話|或傳 LINE 都可以。', pNoForm: '打電話|或傳 LINE 都可以。' },
    },
  },
  en: {
    meta: {
      // 2026-12-16 (batch 40, in line with Lika's WEB-005 home-page items 1 and 4): no longer 'a science research incubator'
      title: 'About GEMS: research, lab courses, competitions and school subjects in Neihu, Taipei | GEMS Academy',
      description: 'GEMS Academy is in Neihu, Taipei. Four kinds of programme: research and projects, lab courses, academic competitions, and tests and school subjects, taught in a university-level research lab. Students from different schools ask, build, and present their work to people outside the lab.',
    },
    hero: {
      kicker: 'About GEMS',
      // 2026-12-16 (batch 40): was 'GEMS Academy puts research at the centre'; the new line follows the founder's paragraph below
      h1: 'GEMS Academy shapes learning around each child',
      lead: 'A university-level research lab. Students from different schools come here to do research, take lab courses, and prepare for subject competitions and admissions tests.',
      alt: 'A student in a lab coat pipetting inside a biosafety cabinet, seen from behind',
    },
    founder: {
      kicker: 'Founder',
      h2: 'Jason',
      role: 'Founder, GEMS Academy',
      p: 'GEMS Academy hopes to give students three things: passion, vision and a sense of mission. Every child is like a gemstone, shaped by patient cutting, one facet at a time. We shape the courses and the environment around each child’s character, and stay beside them and encourage them as they learn. A child who rediscovers what they can do gains confidence, gives it their all, and shines in their own way.',
      letter: null,
      sign: null, signAlt: 'Jason’s signature',
      caption: 'September 2026: Jason opening the public forum the students hosted.',
      link: 'Meet the whole team',
      alt: 'Jason standing in front of a projection screen, speaking into a microphone',
    },
    story: {
      kicker: '', h2: '',
      paras: [],
      photo: null, alt: '',
    },
    notdo: {
      kicker: 'Before anything else',
      h2: 'A few things we do not do',
      rows: [
        { k: 'We do not put students’ names on this site', v: 'The universities and the awards are listed; neither is tied to a particular child.' },
        { k: 'We do not guess', v: 'What we know, we say; where there is no record, we leave it blank.' },
        { k: 'We write down only results that can be checked', v: 'Each one links to a page the students wrote, a public file, or iGEM’s own record.' },
      ],
    },
    inquiry: {
      kicker: 'Inquiry and practice',
      h2: 'One question, a full year',
      p: 'The 2026 project, ReLEAF, as the example. Every line comes from the public record the students wrote themselves.',
      alt: 'One hand steadies a small pot while the other spoons soil into it',
      caption: '13 June 2026: filling small pots with soil, a spoonful at a time.',
      rows: [
        { n: '31', u: '', k: 'They went out and asked 31 people and organisations', v: 'Farmers, industry, academics and the public sector. Students brought their own questions and took the answers back to the lab.' },
        { n: 'Redo', u: '', k: 'When the answer was no, they changed it', v: 'After talking with a researcher at National Taiwan University in March, they changed the target plant and moved testing to the seedling stage. At a farmers’ market in May, farmers said pests and disease were the bigger problem, so the project took that in too.' },
        { n: '684', u: 'entries', k: 'Every experiment was written down', v: 'Over seven months the lab notebook reached 684 entries, the ones that worked and the ones that did not.' },
      ],
      // shot：這一段的照片。原本是 about-soil-scoop，檔案不在這台機器的圖庫裡，候選在 ops/about/探究與實作-來源.md；
      // 留空就只有文字，業主挑好填回來即可（alt 與 caption 也要跟著換）。
      shot: '',
      src: 'All of the above is from the 2026 team’s public wiki', srcUrl: WIKI + 'human-practices',
      yearsLabel: 'Six years, six questions, each year’s record public:', years: YEARS, yearAria: 'wiki (opens in a new window)',
    },
    motto: {
      h2: 'Passion · Vision · Mission',
      facts: [
        { k: 'Passion', v: 'First, help a student find the question they want to ask.', slug: 'whiteboard-student-list', alt: 'A student standing side-on at a whiteboard, writing out a checklist' },
        { k: 'Vision', v: 'Go out: to the fields, to research institutes and government offices, and onto an international stage.', slug: 'field-walk-in', native: true, alt: 'A group of students walking into a field between the trees, seen from behind' },
        { k: 'Mission', v: 'The teachers care about a student’s research as if it were their own, and stay with it until it is finished.', slug: 'lab-mentor-cabinet', alt: 'A teacher in the lab explaining to a circle of students' },
      ],
      note: 'After every round of research, students report to people outside the lab.',
      alt: 'A lecture hall from the back rows, students presenting at the front',
    },
    results: {
      kicker: 'Six years of iGEM',
      h2: 'Students who want to do research find their own stage here',
      p: 'Students with research potential or real enthusiasm are not held back here by school grades or by the way school usually works. Since 2021 they have entered iGEM as a team every year.',
      scenes: [
        { slug: 'res-ask-farmer', alt: 'Beside a rice field, a farmer with a basket is speaking while three team members listen', n: '31', unit: 'people and organisations', k: 'They go out and ask', v: 'Farmers, industry, academics and the public sector. What they heard came back to the lab.' },
        { slug: 'res-record-laptop', alt: 'A student at the lab bench typing up notes on a laptop, a notebook open beside it, a teacher across the bench', k: 'They check in, and what they do is written down', v: 'Everyone checks in at the lab, and what each person did is written down in detail.' },
        { slug: 'res-notebook-hands', alt: 'Two hands on a wooden table, writing in a squared lab notebook', n: '684', unit: 'notebook entries', k: 'Every experiment is written down', v: 'Seven months of work, the failures included.' },
        { slug: 'res-push-reactor', alt: 'Three people, seen from behind, pushing a large black case towards the Paris venue', k: 'We work hard alongside them, but never do it for them', v: 'Teachers stay with it until it is finished; the hands-on work and the decisions are the students’ own.' },
      ],
      finale: { slug: 'res-grand-prize', alt: 'The 2024 Grand Jamboree stage: the screen names GEMS-Taiwan winner of the High School Grand Prize, the whole team below it', credit: 'Photo: iGEM Foundation' },
      note: 'The 31 and the 684 come from the 2026 team’s public wiki.',
      record: 'A gold medal in all six years;|Grand\u00a0Prize\u00a0Winner in 2024.',
      links: [{ href: 'igem', label: 'Six years of iGEM' }],
    },
    days: {
      kicker: 'Days at GEMS',
      h2: 'Small things in the lab',
      p: '',
      items: [
        { slug: 'days-playing', alt: 'Classmates sit in a ring watching two people act something out' },
        { slug: 'about-hallway-alone', alt: 'At the end of a dim corridor, someone in headphones sits on a chair looking at a phone' },
        { slug: 'about-floor-chess', alt: 'Seen from above, two people lying on the floor and a beanbag playing chess' },
        { slug: 'days-arduino', alt: 'Burnt-out circuit boards and parts scattered on the floor' },
        { slug: 'lab-stretch', alt: 'A student slumped over the edge of a lab bench while another keeps working behind' },
        { slug: 'write-whiteboard', alt: 'A hand writing on a whiteboard with a marker, long hair hiding the face' },
        { slug: 'about-team-shirt', alt: 'Close-up of the ReLEAF 2026 design on the back of a team shirt' },
      ],
    },
    close: {
      h2: 'Wondering if it suits your child?',
      p: 'Start by telling us what they like now.',
    },
    team: {
      meta: {
        title: 'Research team: the teachers and staff behind the research | GEMS Academy',
        description: 'The GEMS Academy team: founder, programme director, advising professor, researchers, and the staff who are here every day.',
      },
      intro: '', photo: '', photoAlt: '',
      helpers: null,
      kicker: 'Research team',
      h1: 'The people who lead research, and the people here every day',
      lead: '',
      alt: 'A row of lab coats hanging on a wall',
      caption: '',
      groups: [
        { h2: 'Direction and planning', p: 'Where GEMS is going, and how each year of research is planned.', people: [
          { name: 'Jason', role: 'Founder' },
          { name: 'Lika', role: 'Head of Administration' },
          { name: 'Timmy', role: 'Programme Director' },
        ] },
        { h2: 'Research mentors', p: 'They plan the courses, run the lab, and finish the research alongside students.', people: [
          { name: 'Pak', role: 'Advising Professor' },
          { name: 'Chars', role: 'Researcher' },
          { name: 'Gabriel', role: 'Researcher' },
          { name: 'Gina', role: 'Researcher' },
        ] },
        { h2: 'Administration', p: 'Scheduling, communication and everything day to day. When you call or message on LINE, they are the ones who reply.', people: [
          { name: 'Akie', role: 'Administration' },
          { name: 'Vivian', role: 'Administration' },
          { name: 'Mona', role: 'Administration' },
          { name: 'Winnie', role: 'Administration' },
          { name: 'Elyeen', role: 'Administration' },
        ] },
      ],
      // 第三十七批: pNoForm is used while the form has no address (form.endpoint); only "The form" is dropped, and "all" becomes "both" for two
      close: { h2: 'Want to talk with us?', p: 'The form, a phone call or LINE all work.', pNoForm: 'A phone call or LINE both work.' },
    },
  },
};
