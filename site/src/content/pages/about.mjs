// 關於（/about/ 與 /about/team/）。2026-12-10 業主的四點：兩頁各自獨立、不用分頁籤；創辦人 Jason 在第二格；
// 加一段「探究與實作」說明研究做得紮實；整頁要有溫度。方案與每句話的出處在 ops/about/方案.md。
// 這裡不替任何人編一句話：
// ・創辦人那一格先放查得到的事。Jason 自己的話到了，填進 founder.letter（一段一個字串）；簽名的照片登記後填 founder.sign。
// ・探究那七行與相簿裡的兩張字卡，出自 2026 年團隊 wiki（Milestones、Human Practices、Wet Lab Notebook、Education、Jamboree），2026-12-10 對過原文。
// ・相簿照片的說明只寫照片裡看得到的事，加上檔名裡的日期。
// ・團隊頁只有稱呼與職稱。每個人自己寫的一句話到了，填進 people[].line；全部到齊再填。
const WIKI = 'https://2026.igem.wiki/gems-taiwan/';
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
      title: '關於 GEMS｜GEMS Academy',
      description: 'GEMS Academy 在台北內湖，有自己的生物實驗室。我們把研究放在中心：不同學校的學生在這裡提問、動手，再把做出來的東西講給外面的人聽。',
    },
    hero: {
      kicker: '關於 GEMS',
      h1: 'GEMS Academy，|把研究|放在中心',
      lead: '一間自己的生物實驗室。|不同學校的孩子|在這裡提問、動手，|再把做出來的東西|講給外面的人聽。',
      foot: 'G5–G12・台北內湖・深耕教育近十年',
      alt: '兩位穿實驗衣的學生背對鏡頭，一起伸手到櫃子裡拿發著綠光的試管',
    },
    founder: {
      kicker: '創辦人',
      h2: 'Jason',
      role: 'GEMS Academy 創辦人',
      p: 'GEMS Academy 想帶給學生的，是 Vision、Passion 和 Mission。每個孩子都像一顆寶石，要一層一層細細琢磨才會成形。我們順著每個孩子的特質安排課程與環境，在學習的路上陪著他們、鼓勵他們。孩子重新感受到自己做得到，有了自信，就能盡情發揮，各自發亮。',
      letter: null,
      sign: null, signAlt: 'Jason 的簽名',
      caption: '2026 年 9 月，GEMS 學生主辦的公開論壇，Jason 開場。',
      link: '認識整個團隊',
      alt: 'Jason 站在投影幕前，拿著麥克風說話',
    },
    belief: {
      kicker: '我們相信什麼',
      h2: '研究，|不是履歷上的一行',
      p: '很多地方把研究當成加分項目。對我們，它是孩子認識世界、也認識自己的方式。',
      p2: '一個問題問出來，|做不出來就改，|改到做出來，|再講給別人聽。|這一輪走完，|孩子看自己的眼光|會不一樣。',
      link: '看研究怎麼做',
    },
    inquiry: {
      kicker: '探究與實作',
      h2: '一個題目，|做滿一年',
      p: '以 2026 年的題目 ReLEAF 為例。|每一行都出自|學生自己寫的公開紀錄。',
      alt: '一隻手扶著小盆，另一隻手用湯匙把土裝進去',
      caption: '2026 年 6 月 13 日，把土一匙一匙裝進小盆。',
      rows: [
        { n: '5', u: '→ 1', k: '五個點子，收成一個題目', v: '2025 年 12 月第一次見面，隊員各自提案。到隔年 2 月，五個點子收成一個。' },
        { n: '31', u: '位', k: '走出去，問了 31 個人', v: '農民、業界、學者與公部門。學生帶著自己的問題去，把聽到的話帶回實驗室。' },
        { n: '改', u: '', k: '被問倒了，就改', v: '3 月和台大的老師談完，換了目標植物，也把測試改到幼苗階段。5 月在花博的農民市集，農民說病蟲害才是最大的問題，題目於是把它也納進來。' },
        { n: '5', u: '位', k: '同一位老師，回去問第二次', v: '有五位學者，學生見了不只一次：帶著新的原型和新的數據回去，再被問一輪。' },
        { n: '684', u: '筆', k: '每一次實驗都留下紀錄', v: '七個月裡，實驗紀錄寫了 684 筆，做成功的和做失敗的都在裡面。' },
        { n: '140', u: '位', k: '學會了，去教別人', v: '到 5 所學校，把自己弄懂的東西教給 140 位國小到高中的學生。' },
        { n: '9.11', u: '', k: '站到校外的人面前', v: '在中興大學的國際研討會貼出海報。教授們說，對自己的實驗數據還要懂得更深。學生把這句話寫進了公開紀錄。' },
      ],
      src: '以上出自 2026 年團隊的公開 wiki', srcUrl: WIKI + 'human-practices',
      yearsLabel: '六年，六個題目，每一年的紀錄都公開：', years: YEARS, yearAria: '年的 wiki（另開視窗）',
    },
    motto: {
      h2: 'Passion · Vision · Mission',
      p: '這三個詞跟著 GEMS 很多年了。在這裡，它們是三件每天在做的事。',
      facts: [
        { k: 'Passion', v: '先讓孩子找到自己真的想問的那個問題。', slug: 'whiteboard-student-list', alt: '一位學生側身站在白板前，舉手寫下一條條待辦的清單' },
        { k: 'Vision', v: '走出去：到田裡、到研究與政府機構，也上國際的舞台。', slug: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看' },
        { k: 'Mission', v: '老師把這件事當成自己的事，一步一步示範給孩子看。', slug: 'lab-mentor-cabinet', alt: '老師站在實驗室裡，對圍成一圈的學生講解' },
      ],
      note: '孩子每做完一輪研究，就要對外報告一次。',
      alt: '講廳裡聽眾的背影，台上的學生正在報告',
    },
    days: {
      kicker: '在這裡的日子',
      h2: '實驗室裡的|小事',
      p: '成績放在別的頁面。|這裡是學生|平常的樣子。',
      items: [
        { at: 'a', slug: 'lab-stretch', alt: '一位學生趴在實驗桌邊，另一位在後面繼續操作，都看不到臉' },
        { at: 'b', slug: 'about-hallway-alone', alt: '昏暗的走廊盡頭，一個人戴著耳機坐在椅子上看手機' },
        { at: 'c', slug: 'about-floor-chess', alt: '從上往下看，兩個人趴在地板和懶骨頭上下棋' },
        { at: 'g', slug: 'write-whiteboard', alt: '一隻手拿白板筆在白板上寫字，長髮遮住了臉' },
        { at: 'f', slug: 'about-team-shirt', alt: '隊服背後 ReLEAF 2026 圖案的特寫' },
      ],
    },
    who: {
      h2: '誰適合|來這裡',
      p: '不同學校、不同年級的孩子，在同一個研究裡一起做。',
      facts: [
        { k: 'G5–G12', v: '小學五年級到高中三年級。' },
        { k: '不同學校', v: '台北、新北、新竹的學校，也有在海外線上上課的學生。' },
        { k: '還不確定', v: '沒做過實驗、還不知道喜歡什麼，也可以。' },
      ],
      note: '細節見面時，依孩子的情況慢慢說。',
    },
    next: { kicker: '研究團隊', p: '帶研究的人，|和每天在這裡的人。', link: '認識研究團隊' },
    close: {
      h2: '想知道|適不適合|您的孩子？',
      p: '先說說孩子|現在喜歡什麼。',
    },
    team: {
      meta: {
        title: '研究團隊｜GEMS Academy',
        description: 'GEMS Academy 的團隊：創辦人、專案總監、指導教授、研究員，與每天在這裡的行政同仁。',
      },
      kicker: '研究團隊',
      h1: '帶研究的人，|和每天|在這裡的人',
      lead: '孩子在 GEMS 遇到的，就是這些人。',
      alt: '牆上掛著一排實驗衣',
      caption: '牆上掛著大家的實驗衣。',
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
      back: { kicker: '關於 GEMS', p: 'GEMS 相信什麼，|怎麼做研究。', link: '看關於 GEMS' },
      close: { h2: '想和我們|聊聊？', p: '填表單、打電話|或傳 LINE 都可以。' },
    },
  },
  en: {
    meta: {
      title: 'About GEMS | GEMS Academy',
      description: 'GEMS Academy is in Neihu, Taipei, with its own biology lab. Research is at the centre: students from different schools ask, build, and present their work to people outside.',
    },
    hero: {
      kicker: 'About GEMS',
      h1: 'GEMS Academy puts research at the centre',
      lead: 'A biology lab of our own. Students from different schools ask questions here, work with their hands, and present what they made to people outside.',
      foot: 'G5–G12 · Neihu, Taipei · close to ten years of teaching',
      alt: 'Two students in lab coats, seen from behind, reaching together into a cabinet for tubes that glow green',
    },
    founder: {
      kicker: 'Founder',
      h2: 'Jason',
      role: 'Founder, GEMS Academy',
      p: 'What GEMS Academy wants to pass on to students is Vision, Passion and Mission. Every child is like a gemstone, shaped by patient cutting, one facet at a time. We plan courses and surroundings around each child’s character, and stay beside them and encourage them as they learn. A child who feels again what they are capable of gains confidence, gives it everything, and shines in their own way.',
      letter: null,
      sign: null, signAlt: 'Jason’s signature',
      caption: 'September 2026: Jason opening the public forum the students hosted.',
      link: 'Meet the whole team',
      alt: 'Jason standing in front of a projection screen, speaking into a microphone',
    },
    belief: {
      kicker: 'What we believe',
      h2: 'Research is not a line on a résumé',
      p: 'Many places treat research as extra credit. For us it is how a young person gets to know the world, and themselves.',
      p2: 'A question is asked. It does not work, so it is changed, until it does, and then it is explained to someone else. After one full round, they see themselves differently.',
      link: 'See how research is done',
    },
    inquiry: {
      kicker: 'Inquiry and practice',
      h2: 'One question, a full year',
      p: 'The 2026 project, ReLEAF, as the example. Every line comes from the public record the students wrote themselves.',
      alt: 'One hand steadies a small pot while the other spoons soil into it',
      caption: '13 June 2026: filling small pots with soil, a spoonful at a time.',
      rows: [
        { n: '5', u: '→ 1', k: 'Five ideas became one question', v: 'The team first met in December 2025 and each member pitched an idea. By February, five had become one.' },
        { n: '31', u: 'people', k: 'They went out and asked 31 people', v: 'Farmers, industry, researchers and the public sector. Students brought their own questions and took the answers back to the lab.' },
        { n: 'Redo', u: '', k: 'When the answer was no, they changed it', v: 'After talking with a researcher at National Taiwan University in March, they changed the target plant and moved testing to the seedling stage. At a farmers’ market in May, farmers said pests and disease were the bigger problem, so the project took that in too.' },
        { n: '5', u: 'mentors', k: 'Back to the same professor a second time', v: 'Five researchers saw the students more than once: they came back with a new prototype and new data, and were questioned again.' },
        { n: '684', u: 'entries', k: 'Every experiment was written down', v: 'Over seven months the lab notebook reached 684 entries, the ones that worked and the ones that did not.' },
        { n: '140', u: 'pupils', k: 'What they learned, they taught', v: 'They went to 5 schools and taught 140 pupils, from primary to senior high, what they had worked out.' },
        { n: '9.11', u: '', k: 'In front of people from outside', v: 'They presented a poster at an international symposium at National Chung Hsing University. The professors said they needed a deeper understanding of their own data. The students put that in the public record.' },
      ],
      src: 'All of the above is from the 2026 team’s public wiki', srcUrl: WIKI + 'human-practices',
      yearsLabel: 'Six years, six questions, each year’s record public:', years: YEARS, yearAria: 'wiki (opens in a new window)',
    },
    motto: {
      h2: 'Passion · Vision · Mission',
      p: 'These three words have been with GEMS for years. Here they are three things done every day.',
      facts: [
        { k: 'Passion', v: 'First, help a student find the question they really want to ask.', slug: 'whiteboard-student-list', alt: 'A student standing side-on at a whiteboard, writing out a checklist' },
        { k: 'Vision', v: 'Going out: to the fields, to research and government institutions, and onto international stages.', slug: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field pointing at a seedling while two students crouch beside her' },
        { k: 'Mission', v: 'The teachers treat this as their own work, and show each step to the students themselves.', slug: 'lab-mentor-cabinet', alt: 'A teacher in the lab explaining to a circle of students' },
      ],
      note: 'After every round of research, students report to people outside.',
      alt: 'A lecture hall from the back rows, students presenting at the front',
    },
    days: {
      kicker: 'Days here',
      h2: 'Small things in the lab',
      p: 'The results are on other pages. This is what the students are like on an ordinary day.',
      items: [
        { at: 'a', slug: 'lab-stretch', alt: 'A student slumped over the edge of a lab bench while another keeps working behind; no faces visible' },
        { at: 'b', slug: 'about-hallway-alone', alt: 'At the end of a dim corridor, someone in headphones sits on a chair looking at a phone' },
        { at: 'c', slug: 'about-floor-chess', alt: 'Seen from above, two people lying on the floor and a beanbag playing chess' },
        { at: 'g', slug: 'write-whiteboard', alt: 'A hand writing on a whiteboard with a marker, long hair hiding the face' },
        { at: 'f', slug: 'about-team-shirt', alt: 'Close-up of the ReLEAF 2026 design on the back of a team shirt' },
      ],
    },
    who: {
      h2: 'Who this is for',
      p: 'Students from different schools and grades, working on the same research.',
      facts: [
        { k: 'G5–G12', v: 'Grade 5 to grade 12.' },
        { k: 'Different schools', v: 'Schools across Taipei, New Taipei and Hsinchu, and students overseas who join online.' },
        { k: 'Not sure yet', v: 'No lab experience, or no idea yet what they like: that is fine.' },
      ],
      note: 'The details we go through when we meet, for your child.',
    },
    next: { kicker: 'Research team', p: 'The people who lead research, and the people here every day.', link: 'Meet the research team' },
    close: {
      h2: 'Wondering if it suits your child?',
      p: 'Start by telling us what they like now.',
    },
    team: {
      meta: {
        title: 'Research team | GEMS Academy',
        description: 'The GEMS Academy team: founder, program director, advising professor, researchers, and the staff who are here every day.',
      },
      kicker: 'Research team',
      h1: 'The people who lead research, and the people here every day',
      lead: 'These are the people your child meets at GEMS.',
      alt: 'A row of lab coats hanging on a wall',
      caption: 'Everyone’s lab coat, on the wall.',
      groups: [
        { h2: 'Direction and planning', p: 'Where GEMS is going, and how each year of research is planned.', people: [
          { name: 'Jason', role: 'Founder' },
          { name: 'Lika', role: 'Head of Administration' },
          { name: 'Timmy', role: 'Program Director' },
        ] },
        { h2: 'Research mentors', p: 'They plan the courses, run the lab, and finish the research alongside students.', people: [
          { name: 'Pak', role: 'Advising Professor' },
          { name: 'Chars', role: 'Researcher' },
          { name: 'Gabriel', role: 'Researcher' },
          { name: 'Gina', role: 'Researcher' },
        ] },
        { h2: 'Administration', p: 'Scheduling, contact and everything day to day. When you call or message on LINE, they are the ones who reply.', people: [
          { name: 'Akie', role: 'Administration' },
          { name: 'Vivian', role: 'Administration' },
          { name: 'Mona', role: 'Administration' },
          { name: 'Winnie', role: 'Administration' },
          { name: 'Elyeen', role: 'Administration' },
        ] },
      ],
      back: { kicker: 'About GEMS', p: 'What GEMS believes, and how research is done here.', link: 'Read about GEMS' },
      close: { h2: 'Want to talk with us?', p: 'The form, a phone call or LINE all work.' },
    },
  },
};
