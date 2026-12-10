// 常見問題完整版（/faq/）。首頁的 #faq 只有四題，這一頁把家長與學生會問的事分成五組。
// 每一題的答案都只用網站其他頁面已經寫過、或 site.config.mjs 裡已確認的事實（來源見 ops/new-pages/提案.md）。
// 地址、電話、LINE 由頁面從 site.config.mjs 讀，不寫死在這裡：{address}、{phone}、{line}。
// 不寫費用、時數、課表、師資學歷；答不出來的事（回覆天數、諮詢是現場或線上）不寫。
export default {
  zh: {
    navLabel: '常見問題',
    homeLink: '看全部問題',
    meta: {
      title: '常見問題：國高中生做研究、iGEM 與學校課業｜GEMS Academy',
      description: '家長與學生最常問 GEMS Academy 的問題：幾年級可以來、沒做過實驗行不行、iGEM 是什麼、成績哪裡查得到、研究和學校課業怎麼兼顧、諮詢怎麼進行。',
    },
    kicker: '常見問題',
    h1: '家長和學生|最常問的事',
    lead: '分成五組，共二十五題。沒列到的，諮詢時直接問我們。',
    alt: '兩位學生的背影站在窗邊，看著窗外的城市',
    jump: '問題分組',
    groups: [
      {
        id: 'gems', h2: '認識 GEMS',
        items: [
          { q: 'GEMS 是補習班嗎？', a: ['和傳統補習班不同。我們也教學校學科與升學考試，但重心是在自己的生物實驗室做研究：學生提問、做實驗，再把結果講給校外的人聽。'] },
          { q: 'GEMS 在哪裡？', a: ['{address}。實驗室和教室在同一個地方。'], map: '在 Google 地圖上看' },
          { q: 'GEMS 教哪些東西？', a: ['四類：研究與專題、實驗課程、學科競賽、升學考試與學科。研究是重心，其他三類一起顧。'], href: 'programs', link: '看四類課程' },
          { q: '孩子在這裡會遇到哪些人？', a: ['創辦人、專案總監、指導教授、研究員，和負責排課與聯絡的行政同仁。您打電話或傳 LINE，回覆的就是行政同仁。'], href: 'about/team', link: '看研究團隊' },
        ],
      },
      {
        id: 'fit', h2: '孩子適不適合',
        photo: 'microscope-hair', alt: '一位學生彎腰看顯微鏡，長髮遮住了臉',
        items: [
          { q: '幾年級可以來？', a: ['G5 到 G12，也就是小學五年級到高中三年級。'] },
          { q: '孩子沒做過實驗，可以來嗎？', a: ['可以。還不知道自己喜歡什麼也沒關係，我們一起找起點。'], href: 'safety', link: '看實驗安全與研究倫理' },
          // 2026-12-11（回看第十輪）：只用 safety/ 已有的事；「去活化」照回看建議寫成「先殺死」
          { q: '孩子會碰到細菌嗎？安全嗎？', a: ['實驗會用到細菌，但改造過的菌不可以直接接觸人。用的生物要在大會事先核可的清單上，風險等級第三、第四級的不能用；實驗用過的菌，要先殺死才會離開實驗室。這些規矩是 iGEM 訂的，歷年隊伍怎麼做，也都寫在各年公開的 wiki 上。'], href: 'safety', link: '看實驗安全與研究倫理' },
          { q: '不同學校、不同年級的學生會一起做研究嗎？', a: ['會。2026 年的 iGEM 隊伍由八所學校的高中生組成，2023 年的隊員來自六所學校。'] },
          { q: '學生都來自哪些學校？', a: ['台北、新北、新竹的學校都有，也有人在海外、線上上課。'] },
          { q: '孩子人在海外，可以參加嗎？', a: ['有學生在海外線上上課。哪些內容可以線上、哪些要進實驗室，諮詢時依孩子的方向說明。'] },
        ],
      },
      {
        id: 'research', h2: '研究與 iGEM',
        photo: 'seedling-phone', alt: '一位學生的背影，戴著手套，用手機拍桌上一排種著小苗的小盆',
        items: [
          { q: 'iGEM 是什麼？', a: ['合成生物學，是替細菌這一類微生物加上一種新的能力，讓它去做一件有用的事。例如 2022 年的隊伍，讓土裡的枯草桿菌分泌一種酵素（幾丁質酶），分解造成香蕉黃葉病的真菌的細胞壁。', 'iGEM 是源自美國麻省理工學院（MIT）的國際合成生物學競賽。各國隊伍用一年設計一套生物系統，把設計、實驗與修正寫成公開的 wiki（隊伍自己的公開網站），最後在秋天的總決賽 Grand Jamboree 發表。GEMS 的學生從 2021 年起每年組隊參加高中組。'], href: 'igem', link: '看 iGEM 的六年' },
          { q: '網站上寫的成績，哪裡查得到？', a: ['每一年的隊伍都把整個研究寫成公開的 wiki，iGEM 那一頁逐年附了連結。2021 年的隊名是 KCIS_NewTaipei，2022 年起是 GEMS-Taiwan，在 iGEM 官方網站用隊名可以查到各年的獎項。'], href: 'igem', link: '到 iGEM 頁看各年的 wiki' },
          { q: '研究題目是誰決定的？', a: ['學生自己挑。六年的題目是維生素 D 的吸收、香蕉黃葉病、珊瑚礁的益生菌、登革熱的病媒蚊、混紡衣料的回收，以及作物的高溫與鹽害。'] },
          { q: '一年的研究大概怎麼走？', a: ['四個階段：選題與讀文獻、設計與實驗、走出去問人、上台報告。實驗做不出來就改設計再做，最後把一整年寫成 wiki。'], href: 'join', link: '看 2026 年那一隊的一年' },
          { q: '孩子做到一半卡住了怎麼辦？', a: ['實驗做不出來，就改設計再做。老師把孩子的研究當成自己的事，陪到做完。'], href: 'research', link: '看一個題目怎麼走完' },
          { q: '研究只待在實驗室裡嗎？', a: ['不是。學生到田裡向農民請教，也拜訪大學、企業與政府機構，再到中小學教課。聽到的意見會帶回去改設計。'], href: 'outreach', link: '看六年走出去的紀錄' },
          { q: '年紀還小，離參加 iGEM 還有幾年，現在能做什麼？', a: ['G5 起就可以進實驗室動手，先把方法學穩，也可以從學科競賽或一個小的專題開始。適合從哪裡起步，諮詢時依孩子的年級一起看。'] },
        ],
      },
      {
        id: 'time', h2: '課業與時間',
        photo: 'window-monstera', alt: '教室窗邊的一盆龜背芋，窗外是城市的樓房',
        items: [
          { q: '做研究會不會影響學校成績？', a: ['我們也教學校的學科，以及國際課程與申請用的測驗。研究、課內與考試在同一個地方，哪一科這學期比較吃力，我們會比較早知道。'], href: 'programs', hash: 'tests', link: '看升學考試與學科' },
          { q: '一週要來幾次？', a: ['網站上不列。一週幾次依課程和年級而定，諮詢時依孩子的情況一起排，談完再決定要不要開始。'] },
          { q: '費用怎麼算？', a: ['網站上不列費用。費用依課程和年級而定，諮詢時會依孩子的情況一次說清楚，聽完再決定要不要開始。'] },
        ],
      },
      {
        id: 'enquire', h2: '諮詢與聯絡',
        items: [
          { q: '諮詢怎麼進行？', a: ['三步：您填一份約三分鐘的表單；我們依年級與方向準備，再和您約時間；見面時一起談孩子的狀況，再決定要不要開始。'], href: 'enquire', link: '填諮詢表單' },
          { q: '可以不填表，直接聯絡嗎？', a: ['可以。{reach}'] },
          { q: '學生可以自己填表嗎？', a: ['可以。聯絡方式那一步請和家長一起填，我們會先聯絡家長，取得同意後才安排後續。'] },
          { q: '表單上的資料會怎麼用？', a: ['只用來回覆這次諮詢與安排說明。活動消息要您另外勾選才會寄。表單不收身分證字號、成績單或健康資料。'], href: 'privacy', link: '看個資告知全文' },
          { q: '網站照片裡|有我的孩子，|想撤下可以嗎？', a: ['可以。照片中的當事人或家長希望撤下某張照片，請直接和我們聯絡。'] },
        ],
      },
    ],
    reach: { line: 'LINE ID {id}', phone: '電話 {n}', join: '，', lead: '', tail: '。' },
    close: { h2: '還有|沒列到的問題？', p: '諮詢時直接問，|我們當面回答。' },
  },

  en: {
    navLabel: 'FAQ',
    homeLink: 'All questions',
    meta: {
      title: 'Questions parents ask: research, iGEM and schoolwork | GEMS Academy',
      description: 'What parents and students most often ask GEMS Academy: which grades, whether a child needs lab experience, what iGEM is, where the results can be checked, how research fits with school, and how a consultation works.',
    },
    kicker: 'FAQ',
    h1: 'What parents and students ask most',
    lead: 'Twenty-five questions in five groups. If yours is not here, ask us at the consultation.',
    alt: 'Two students seen from behind at a window, looking out over the city',
    jump: 'Question groups',
    groups: [
      {
        id: 'gems', h2: 'About GEMS',
        items: [
          { q: 'Is GEMS a cram school?', a: ['It is different from a traditional cram school. We do teach school subjects and admissions tests, but the centre of GEMS is research in our own biology lab: students ask a question, run the experiments and present the result to people outside the school.'] },
          { q: 'Where is GEMS?', a: ['{address}. The lab and the classrooms are in the same place.'], map: 'Open in Google Maps' },
          { q: 'What does GEMS teach?', a: ['Four kinds of programme: research and projects, lab courses, academic competitions, and admissions tests and school subjects. Research is the centre; the other three are looked after alongside it.'], href: 'programs', link: 'See the four programmes' },
          { q: 'Who will my child meet here?', a: ['The founder, the project director, the supervising professor, the researchers, and the administrative staff who handle scheduling and contact. When you call or send a LINE message, the administrative staff reply.'], href: 'about/team', link: 'Meet the team' },
        ],
      },
      {
        id: 'fit', h2: 'Is it right for my child',
        photo: 'microscope-hair', alt: 'A student bends over a microscope, long hair hiding the face',
        items: [
          { q: 'Which grades do you take?', a: ['Grades 5 to 12.'] },
          { q: 'My child has never done an experiment. Is that all right?', a: ['Yes. Not knowing yet what they like is fine too; we find a starting point together.'], href: 'safety', link: 'Read about safety and research ethics' },
          { q: 'Will my child handle bacteria? Is it safe?', a: ['The experiments use bacteria, but engineered organisms must never come into direct contact with people. The organisms used must be on a list the competition approves in advance, and Risk Group 3 and 4 organisms are not allowed at all; bacteria used in an experiment are killed before they leave the lab. iGEM sets these rules, and how each year’s team followed them is written on that year’s public wiki.'], href: 'safety', link: 'Read about safety and research ethics' },
          { q: 'Do students from different schools and grades work together?', a: ['Yes. The 2026 iGEM team was made up of high-school students from eight schools; the 2023 team came from six.'] },
          { q: 'Which schools do the students come from?', a: ['Schools in Taipei, New Taipei and Hsinchu, and some students who are overseas and join online.'] },
          { q: 'We live overseas. Can my child take part?', a: ['Some students join online from overseas. What can be done online and what needs the lab depends on the programme; we explain it at the consultation.'] },
        ],
      },
      {
        id: 'research', h2: 'Research and iGEM',
        photo: 'seedling-phone', alt: 'A student seen from behind, wearing gloves, photographing a row of small pots of seedlings on a table with a phone',
        items: [
          { q: 'What is iGEM?', a: ['Synthetic biology gives a microbe such as a bacterium a new ability, so that it does something useful. In 2022, for example, the team had a soil bacterium, Bacillus subtilis, secrete an enzyme (chitinase) that breaks down the cell wall of the fungus behind Fusarium wilt in bananas.', 'iGEM is an international synthetic biology competition that began at MIT. Teams spend a year designing a biological system, write the design, experiments and revisions into a public wiki, and present at the Grand Jamboree. GEMS students have entered a high-school team every year since 2021.'], href: 'igem', link: 'Six years of iGEM' },
          { q: 'Where can I check the results on this site?', a: ['Each year’s team wrote its whole project into a public wiki, and the iGEM page links to every one. The 2021 team was named KCIS_NewTaipei; from 2022 the team is GEMS-Taiwan. Searching those names on the official iGEM site shows each year’s awards.'], href: 'igem', link: 'Find each year’s wiki on the iGEM page' },
          { q: 'Who chooses the research topic?', a: ['The students. The six topics so far: vitamin D uptake, Panama disease in bananas, probiotics for coral reefs, the dengue mosquito, recycling blended textiles, and heat and salt stress in crops.'] },
          { q: 'What does a year of research look like?', a: ['Four stages: choosing a topic and reading the literature, design and experiments, going out to ask people, and presenting. When an experiment fails, the design is changed and run again; at the end the whole year is written into the wiki.'], href: 'join', link: 'The 2026 team’s year' },
          { q: 'What if my child gets stuck halfway?', a: ['When an experiment does not work, the design is changed and it is run again. The teachers care about a student’s research as if it were their own, and stay with it until it is finished.'], href: 'research', link: 'How one problem is seen through' },
          { q: 'Does the research stay inside the lab?', a: ['No. Students ask farmers in the field, visit universities, companies and government offices, and teach in primary and secondary schools. What they hear goes back into the design.'], href: 'outreach', link: 'Six years outside the lab' },
          { q: 'My child is years away from iGEM. What can they do now?', a: ['From Grade 5 a student can work in the lab and learn the methods properly, or begin with an academic competition or a small project. Where to start depends on the grade your child is in; we look at it together at the consultation.'] },
        ],
      },
      {
        id: 'time', h2: 'Schoolwork and time',
        photo: 'window-monstera', alt: 'A monstera by a classroom window, with city buildings outside',
        items: [
          { q: 'Will research hurt their marks at school?', a: ['We also teach school subjects, the international curricula and the tests university applications require. With research, schoolwork and tests in one place, we tend to notice early which subject is becoming hard this term.'], href: 'programs', hash: 'tests', link: 'Tests and school subjects' },
          { q: 'How many times a week?', a: ['The site does not list this. It depends on the programme and your child’s grade; we plan it around your child at the consultation, and you decide after that whether to start.'] },
          { q: 'What does it cost?', a: ['Fees are not listed on the site. They depend on the programme and your child’s grade; we go through them with you at the consultation, and you decide after that whether to start.'] },
        ],
      },
      {
        id: 'enquire', h2: 'Consultation and contact',
        items: [
          { q: 'How does a consultation work?', a: ['Three steps: you fill in a form that takes about three minutes; we prepare for your child’s grade and interests and arrange a time with you; we talk about your child together, and then you decide whether to start.'], href: 'enquire', link: 'Open the enquiry form' },
          { q: 'Can I contact you without the form?', a: ['Yes. {reach}'] },
          { q: 'Can a student fill in the form?', a: ['Yes. Please fill in the contact step together with a parent. We contact the parent first and arrange the next step only with their consent.'] },
          { q: 'How is the information on the form used?', a: ['Only to reply to this enquiry and arrange a consultation. News about events is sent only if you tick that box. The form does not collect ID numbers, school reports or health information.'], href: 'privacy', link: 'Read the full privacy notice' },
          { q: 'My child is in a photograph on the site. Can it be taken down?', a: ['Yes. If a person in a photograph, or their parent, would like it removed, please contact us.'] },
        ],
      },
    ],
    reach: { line: 'LINE ID {id}', phone: 'phone {n}', join: ', or ', lead: 'Reach us on ', tail: '.' },
    close: { h2: 'A question we did not list?', p: 'Ask at the consultation and we will answer in person.' },
  },
};
