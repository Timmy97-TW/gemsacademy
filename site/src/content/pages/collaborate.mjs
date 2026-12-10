// Academic and industry collaboration (/collaborate/). Written for the researchers who get our letters, the
// professors who visit, and the companies we approach. It answers, in this order: who we are, how far the
// students actually get, what we would ask of you, what happens to what you tell them, who has already said
// yes, and how to reach us. The English is the primary version: its reader is a researcher reading a letter
// in English, so it is written as one research group writing to another, not as a translation of the Chinese.
//
// Sources, section by section:
//   who.facts        六年成績、各年名冊人數 → ops/verify/附錄-iGEM與Earth Prize 事實查核.md（問題 1、問題 5）
//   level            六個面向與四級成熟度 → 業主提供的 2026 GEMS Lab Technique 簡報（2026-12-10）
//   level.p2         684 筆實驗記錄、七個月 → 2026 wiki notebook 頁（共用筆記 new-pages-wiki-2025-2026.md）
//   ask.entries      種子由教授提供 → 2026 wiki（3 月 27 日那場）；產業現場 → 2026 wiki 的企業與農場參訪
//   how.facts        五位專家見了兩次以上、有機農場不能用 → 2026 wiki human-practices（共用筆記同上）
//   past.entries     各機構 → site/src/content/pages/outreach.mjs（原始出處是各年隊伍的公開 wiki）
//                    2026-12-10 第二階段驗收逐一核對，五個原本在 outreach 找不到的單位都有來源，沒有刪任何一個，
//                    並已補進 outreach 對應段落：
//                      東海大學       2026 wiki human-practices，6/18、9/4（wiki 記的是東海大學／成功大學的教授）
//                      史丹佛大學     2026 wiki human-practices，6/27、9/12
//                      亞蔬—世界蔬菜中心 2026 wiki human-practices，5/22（World Vegetable Center）
//                      源鮮智慧農場   2026 wiki human-practices，8/11（Yes Health iFarm）
//                      香蕉研究所     2022 wiki description 頁（本來就在 outreach 的「學者與研究機構」段）
//                      法國在台協會   2026 wiki human-practices＋milestones，10/20；正式中文名稱，Bureau français
//                                     de Taipei，/research/ 原本寫「法國在台辦事處」已一併改掉
//   past.pipe        五個方向的談話次數與起訖日 → 2026 wiki human-practices 自己印出的 pipeline 計數
//   contact          site/src/site.config.mjs
//
// Rules kept here: lab ability is written only as six areas and four maturity levels — no individual technique
// items, reagents, equipment, brands, specifications or conditions. People we consulted are named only down to
// the institution. No student is named. Nothing is written that the sources above do not state; where there is
// no answer (what the letters actually ask for, who to address a reply to, whether a professor's name may be
// published, the 2027 problem) the copy goes around it instead of inventing one — see
// ops/new-pages/需要您提供的資料.md questions 18 to 21.
export default {
  zh: {
    navLabel: '學術與產業合作',
    meta: {
      title: '學術與產業合作｜GEMS Academy',
      description: '台北內湖的高中生研究隊伍：六年六面 iGEM 金牌，每一年的數據都公開。這一頁寫給學者與產業單位：學生在實驗室裡自己能做到哪裡、我們想請您給的是一次談話，以及過去和哪些大學、研究機構、企業與農民談過。',
    },
    kicker: '給學者與產業單位',
    h1: '和一群|高中生|一起做研究',
    lead: 'GEMS 的學生每年組一支隊伍，花一整年走完一輪研究：選題、設計、實驗、修正，再對外發表。過程全部公開，包含做不出來的部分。這一頁寫給收到我們來信的學者，以及我們接觸過的產業單位。',
    jump: '本頁段落',
    jumps: [['#who', '我們是誰'], ['#level', '實驗室裡'], ['#ask', '想請您做什麼'], ['#how', '您的意見'], ['#past', '合作紀錄'], ['#reach', '聯絡']],
    hero: { slug: 'out-nchu-poster', alt: '研討會上，一位學生的背影指著海報，向兩位教授說明', cap: '2026 年 9 月，中興大學的國際研討會。海報是受該校教授邀請發表的。' },
    who: {
      h2: '我們是誰',
      p: '台北內湖的學生科學研究機構，有自己的生物實驗室。學生來自不同學校，課外時間在這裡做研究。',
      facts: [
        { k: '一年一支隊伍', v: '每年組一支隊伍參加 iGEM 高中組，從選題、設計、實驗一路走到對外答辯。' },
        { k: '六年的紀錄', v: '2021 到 2026 年六年都拿到金牌，2024 年是高中組總冠軍，2023 年起連續四年進入 Top 10。每一項都查得到，在 iGEM 官方的成績頁上。' },
        { k: '全部公開', v: '每一年的設計、數據、失敗與修正都寫成公開的 wiki，六年都還在線上。' },
        { k: '隊伍規模', v: '2023 年起每屆 21 到 31 位學生，另有指導老師與顧問。2026 年的隊伍是 31 位學生。' },
      ],
      links: [['works', '六年的研究成果']],
    },
    level: {
      h2: '學生|做到什麼程度',
      p: '這是我們最常被問的第一個問題，誠實的答案是不平均。下面是目前的隊伍在實驗室裡自己能走到哪裡，分成六個面向，每一項標出成熟度。',
      note: '這裡只寫面向與成熟度。個別的方法與條件，請直接問我們。',
      legendH: '成熟度',
      legend: [
        { id: 'ind', k: '可獨立操作', v: '隊伍自己從頭做到尾，結果可信。' },
        { id: 'tune', k: '需要調整', v: '做得出來，條件還在收斂。' },
        { id: 'poc', k: '概念驗證', v: '試過一次，走通了。' },
        { id: 'ext', k: '需外部協助', v: '目前靠合作單位，或是委外。' },
      ],
      entries: [
        { k: '宿主系統', h3: '常用的模式生物', marks: ['ind', 'tune'], p: '兩種微生物宿主與一種模式植物。微生物的部分可獨立操作，植物的部分還在調整。' },
        { k: '分子選殖', h3: '構築與轉形', marks: ['ind'], p: '幾種主流的組裝方式，學生自己從頭做到尾。' },
        { k: '基因線路', h3: '表現的調控', marks: ['ind', 'poc'], p: '常見的誘導系統可獨立操作；以光控制的線路做到概念驗證。' },
        { k: '蛋白質生產', h3: '表現、純化與分泌', marks: ['ind', 'poc'], p: '表現、純化與分泌型表現都可獨立操作；無染色體的表現系統做到概念驗證。' },
        { k: '功能分析', h3: '活性與定量', marks: ['ind', 'ext'], p: '蛋白質的分離與偵測、幾種酵素活性與受質定量、動力學分析，都可獨立操作。部分儀器分析需要外部協助。' },
        { k: '生物檢定', h3: '培養與植物試驗', marks: ['ind', 'tune'], p: '抑菌試驗、平板培養與生長曲線可獨立操作；水耕系統還在調整。' },
      ],
      p2: '每一年的題目不同，會往這六個面向的不同角落走。2026 年隊伍的實驗記錄本，七個月裡留下 684 筆。',
      photos: [
        { slug: 'incubator-two-backs', alt: '兩位穿實驗衣的學生背對鏡頭，一起伸手拿發著綠光的試管' },
        { slug: 'pipette-hands', alt: '戴手套的手拿著微量吸管，把樣本點到試紙上' },
        { slug: 'seedling-transplant', alt: '兩隻手用鑷子把幼苗移進水耕盒，桌上排著由小到大的幼苗' },
      ],
    },
    ask: {
      h2: '我們|想請您做什麼',
      p: '通常是一次談話。學生會先把問題寫下來再來，談完把您說的話寫進紀錄，並說明因此改了什麼。',
      entries: [
        { k: '一次談話', h3: '線上，或到您的研究室，約一小時', p: '學生帶著具體的問題來：設計哪裡站不住、數據該怎麼解釋、哪一條路不值得走。' },
        { k: '看一次數據', h3: '在關鍵的時間點給一次回饋', p: '通常是第一批結果出來的時候，或是要決定方向的時候。' },
        { k: '材料或菌株', h3: '在合理範圍內的提供', p: '過去有教授提供實驗用的種子，也有教授給了一盤菌。都依貴單位自己的規定辦理。' },
        { k: '到實驗室看一次', h3: '來內湖，看學生實際在做什麼', p: '也歡迎您帶自己的學生一起來。' },
        { k: '產業現場', h3: '讓學生到現場看一次、問一輪', p: '學生想弄清楚的是真實的限制：成本、既有流程、法規，以及使用者實際上會不會用。' },
      ],
      p2: '不會請您做的事：掛名、代寫、代做實驗。研究必須是學生自己做的。這是比賽的規則，也是我們的做法。',
    },
    how: {
      h2: '您說的話|會怎麼被對待',
      p: '這是我們能給的回報之一：學生會認真對待您的意見，並且留下紀錄。',
      facts: [
        { k: '寫進公開紀錄', v: '每一次談話都會寫進當年的 wiki：談了什麼、因此改了什麼。' },
        { k: '姓名由您決定', v: '預設只寫到機構，這一頁與 wiki 都是。要不要寫出您的姓名與職稱，由您決定。' },
        { k: '學生會回來', v: '2026 年有五位專家在同一年裡見了隊伍兩次以上，因為學生帶著改過的設計與新數據回去找他們。' },
        { k: '不中聽的也寫', v: '2026 年 9 月的農民論壇上，有人問這套方法會不會影響有機認證。隊伍在 wiki 上寫下它不能用在有機農場。' },
        { k: '照片與影像', v: '會先徵詢同意再使用。' },
      ],
    },
    past: {
      h2: '以前|和誰談過',
      p: '大學的研究室、國家級研究機構、政府單位、農場與企業。下面是幾個例子，每一個單位是哪一年、哪一天談的，都寫在「走出實驗室」。',
      entries: [
        { k: '大學', h3: '台灣大學、中興大學、東海大學、史丹佛大學', p: '請教植物與逆境生物學、蛋白質的表現與分泌、反應器的設計，以及怎麼把結果講清楚。2026 年的研討會海報也是受中興大學的教授邀請發表的。' },
        { k: '研究機構', h3: '中央研究院、亞蔬—世界蔬菜中心、紡織產業綜合研究所、工業技術研究院、香蕉研究所', p: '從植物的逆境反應，到紡織品回收的產業標準。' },
        { k: '政府', h3: '農業部苗栗區農業改良場、環境部資源循環署、法國在台協會', p: '請教法規、成本與推廣的現實。2026 年因此換掉了目標作物。' },
        { k: '產業', h3: '正瀚生技、源鮮智慧農場、舊衣回收廠、農業感測與智慧農業的業者', p: '談施用方式、成本估算、感測器與灌溉系統的整合。' },
        { k: '農場與農民', h3: '有機小農、自然農法農場、友善耕作的產銷合作社', p: '2026 年訪問了三十多位市集裡的小農，並受邀到一座農場幫忙。' },
      ],
      pipe: {
        h3: '一年的樣子',
        p: '2026 年的隊伍把請教過的人按題目方向整理成五條線。這是那一年的樣子。',
        rows: [
          ['植物與逆境生物學', '9 次談話', '3/19 – 8/28'],
          ['保護蛋白的設計', '6 次談話', '4/3 – 9/12'],
          ['基因線路與選殖', '3 次談話', '4/18 – 8/6'],
          ['反應器與硬體', '10 次談話', '4/10 – 10/15'],
          ['落地與推廣', '12 次談話', '2/1 – 10/20'],
        ],
        note: '次數照 2026 年 wiki 自己印出的數字；同一場談話可能同時算進兩條線。那一年二月到十月之間，總共請教了 31 位專家與單位。',
      },
      link: '看逐年的紀錄',
      photos: [
        { slug: 'out-chbio-showroom', alt: '兩位穿隊服的學生背影，看著企業展示區的產品', cap: '2026 年 7 月，正瀚生技。' },
        { slug: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看，背對鏡頭', cap: '農民在田邊指給隊員看。' },
        { slug: 'igem25-recycler', alt: '隊員站在回收廠裡，身後是堆成小山的舊衣', cap: '2025 年，舊衣回收廠。' },
      ],
    },
    contact: {
      h2: '聯絡',
      p: '來電或留下聯絡方式都可以。若您是回覆我們的邀請信，直接回信最快。',
      facts: [
        { k: '電話', kind: 'tel', v: '02-8792-4755', note: '請說明是學術或產業合作，會轉給負責的老師。' },
        { k: 'LINE', kind: 'line', v: 'ID 0931050195', note: '' },
        { k: '地點', v: '台北市內湖區成功路三段174巷15號2樓之1', note: '歡迎安排時間到實驗室看一次。' },
        { k: '語言', v: '中文或英文都可以', note: '' },
      ],
      link: '用表單留下聯絡方式',
    },
    close: { h2: '學生準備好|問題了', p: '給他們一小時，|他們會把您說的話|用在設計上。' },
  },

  en: {
    navLabel: 'Collaborate with us',
    meta: {
      title: 'Academic and industry collaboration | GEMS Academy',
      description: 'A high-school research team in Neihu, Taipei: six consecutive iGEM gold medals, and every year of data published. What the students can run in the lab on their own, what we would ask of a collaborator — one conversation, never your name on their work — and which universities, institutes, companies and farmers have already talked to them.',
    },
    kicker: 'For researchers and industry',
    h1: 'Working with a high-school research team',
    lead: 'GEMS students form one team a year and spend that year on a full research cycle: choosing a problem, designing, bench work, revision, and defending the result in public. All of it is published, the parts that did not work included. This page is for the researchers who receive our letters, and for the organisations we approach.',
    jump: 'On this page',
    jumps: [['#who', 'Who we are'], ['#level', 'In the lab'], ['#ask', 'What we ask'], ['#how', 'Your input'], ['#past', 'Track record'], ['#reach', 'Contact']],
    hero: { slug: 'out-nchu-poster', alt: 'At a symposium, a student seen from behind points at a poster and explains it to two professors', cap: 'An international symposium at National Chung Hsing University, September 2026. The poster was presented at the invitation of a professor there.' },
    who: {
      h2: 'Who we are',
      p: 'A student science research centre in Neihu, Taipei, with a biology lab of its own. The students come from different schools and do their research here outside school hours.',
      facts: [
        { k: 'One team a year', v: 'Each year a team enters the high-school division of iGEM and goes through the whole cycle, from choosing the problem to defending the work in front of judges.' },
        { k: 'Six years on record', v: 'Gold in all six years from 2021 to 2026, the high-school Grand Prize in 2024, and a place in the Top 10 four years running since 2023. Every one of those is on iGEM’s own results pages, where you can check it.' },
        { k: 'Published in full', v: 'Each year’s design, data, failures and revisions are written up as a public wiki. All six are still online.' },
        { k: 'Team size', v: 'Between 21 and 31 students a year since 2023, with teachers and advisors alongside them. The 2026 team was 31 students.' },
      ],
      links: [['works', 'Six years of research output']],
    },
    level: {
      h2: 'How far the students get',
      p: 'This is the first thing we are asked, and the honest answer is uneven. Below is how far the current team gets in the lab on its own, across six areas, each marked for maturity.',
      note: 'Areas and maturity only. For particular methods and conditions, ask us.',
      legendH: 'Maturity',
      legend: [
        { id: 'ind', k: 'Independent', v: 'The team runs it end to end, and the result can be trusted.' },
        { id: 'tune', k: 'Being tuned', v: 'It works; the conditions are still being narrowed down.' },
        { id: 'poc', k: 'Proof of concept', v: 'Tried once, and it worked.' },
        { id: 'ext', k: 'Outside help', v: 'Done with a partner, or sent out.' },
      ],
      entries: [
        { k: 'Hosts', h3: 'Standard model organisms', marks: ['ind', 'tune'], p: 'Two microbial hosts and one model plant. The microbial work is independent; the plant side is still being tuned.' },
        { k: 'Cloning', h3: 'Constructs and transformation', marks: ['ind'], p: 'Several mainstream assembly approaches, run end to end by the students.' },
        { k: 'Circuits', h3: 'Control of expression', marks: ['ind', 'poc'], p: 'Common inducible systems are independent; a light-controlled circuit has reached proof of concept.' },
        { k: 'Protein', h3: 'Expression, purification, secretion', marks: ['ind', 'poc'], p: 'Expression, purification and secreted expression are all independent; a chromosome-free expression system has reached proof of concept.' },
        { k: 'Assays', h3: 'Activity and quantification', marks: ['ind', 'ext'], p: 'Protein separation and detection, several enzyme-activity and substrate assays, and kinetics are all independent. Some instrumental analysis needs outside help.' },
        { k: 'Bioassays', h3: 'Culture and plant tests', marks: ['ind', 'tune'], p: 'Inhibition assays, plate culture and growth curves are independent; the hydroponic set-up is still being tuned.' },
      ],
      p2: 'Each year’s problem takes the team into a different corner of these six areas. The 2026 team’s wet-lab notebook runs to 684 entries over seven months.',
      photos: [
        { slug: 'incubator-two-backs', alt: 'Two students in lab coats, seen from behind, reaching together for tubes glowing green' },
        { slug: 'pipette-hands', alt: 'Gloved hands holding a micropipette, spotting a sample onto a test strip' },
        { slug: 'seedling-transplant', alt: 'Two hands moving a seedling into a hydroponic box with tweezers, seedlings laid out from small to large' },
      ],
    },
    ask: {
      h2: 'What we would ask of you',
      p: 'Usually one conversation. The students write their questions down beforehand, and afterwards they record what you said and what they changed because of it.',
      entries: [
        { k: 'Conversation', h3: 'Online, or in your office; about an hour', p: 'The students come with specific questions: where the design does not hold, how to read the data, which route is not worth taking.' },
        { k: 'Data', h3: 'Feedback at one decisive moment', p: 'Usually when the first results are in, or when a direction has to be chosen.' },
        { k: 'Materials', h3: 'A strain or some seed, if that is reasonable', p: 'Professors have given past teams seed for their experiments, and one gave them a plate of bacteria. Always under your own institution’s rules.' },
        { k: 'Lab visit', h3: 'Come to Neihu and see what the students are doing', p: 'You are welcome to bring your own students.' },
        { k: 'Site visit', h3: 'Let the students see a real operation and ask their questions', p: 'What they are trying to understand is the real constraints: cost, existing process, regulation, and whether anyone would actually use the thing.' },
      ],
      p2: 'What we would not ask: for your name without the work, for you to write for the students, or for you to run their experiments. The research has to be theirs. That is the competition’s rule, and it is ours.',
    },
    how: {
      h2: 'What happens to what you say',
      p: 'This is part of what we can offer in return: the students take your answer seriously, and they leave a record of it.',
      facts: [
        { k: 'Into the record', v: 'Every conversation goes into that year’s public wiki: what was discussed, and what changed because of it.' },
        { k: 'Your name, your call', v: 'By default we name the institution only, both here and on the wiki. Whether your name and title appear is yours to decide.' },
        { k: 'They come back', v: 'Five of the experts the 2026 team consulted met them more than once in the same year, because the students went back with the revised design and the new data.' },
        { k: 'Unwelcome answers', v: 'At a farmers’ forum in September 2026 the question was whether the method would break organic certification. The team’s wiki states that it cannot be used on organic farms.' },
        { k: 'Photographs', v: 'Used only with your consent.' },
      ],
    },
    past: {
      h2: 'Who has already said yes',
      p: 'University labs, national research institutes, government agencies, farms and companies. A few examples follow; the year and the date for each of them is on Outside the lab.',
      entries: [
        { k: 'Universities', h3: 'National Taiwan University, National Chung Hsing University, Tunghai University, Stanford University', p: 'On plant and stress biology, protein expression and secretion, reactor design, and how to present a result so it holds up. The 2026 symposium poster was presented at the invitation of a professor at NCHU.' },
        { k: 'Institutes', h3: 'Academia Sinica, the World Vegetable Center, Taiwan Textile Research Institute, ITRI, the banana research institute', p: 'From plant stress responses to the industry benchmarks for textile recycling.' },
        { k: 'Government', h3: 'Miaoli District Agricultural Research and Extension Station, the Resource Circulation Administration, the Bureau français de Taipei', p: 'On regulation, cost and the realities of adoption. In 2026 this is why the target crop changed.' },
        { k: 'Industry', h3: 'CH Biotech, Yes Health iFarm, a used-clothing recycling plant, agricultural sensing and smart-farming companies', p: 'On application methods, cost estimates, and integrating sensors with irrigation.' },
        { k: 'Farms and farmers', h3: 'Organic smallholders, a natural-farming farm, a friendly-farming cooperative', p: 'In 2026 the team interviewed more than thirty smallholders at a market, and was invited to work on one farm.' },
      ],
      pipe: {
        h3: 'What one year looks like',
        p: 'The 2026 team sorted the people it consulted into five lines of enquiry. This is the shape of that year.',
        rows: [
          ['Plant and stress biology', '9 conversations', '19 Mar – 28 Aug'],
          ['Protectant design', '6 conversations', '3 Apr – 12 Sep'],
          ['Gene circuits and cloning', '3 conversations', '18 Apr – 6 Aug'],
          ['Bioreactor and hardware', '10 conversations', '10 Apr – 15 Oct'],
          ['Deployment and adoption', '12 conversations', '1 Feb – 20 Oct'],
        ],
        note: 'Counts as the 2026 wiki prints them; one conversation can fall under more than one line. Thirty-one experts and organisations in all, between February and October of that year.',
      },
      link: 'The year-by-year record',
      photos: [
        { slug: 'out-chbio-showroom', alt: 'Two students in team shirts, seen from behind, looking at products in a company showroom', cap: 'CH Biotech, July 2026.' },
        { slug: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field pointing at seedlings, two students crouched beside, seen from behind', cap: 'A farmer showing the team the soil.' },
        { slug: 'igem25-recycler', alt: 'Team members standing in a recycling plant in front of a hill of used clothes', cap: 'A used-clothing recycling plant, 2025.' },
      ],
    },
    contact: {
      h2: 'Contact',
      p: 'Call, or leave your details and we will write back. If you are replying to a letter from us, replying to it directly is quickest.',
      facts: [
        { k: 'Phone', kind: 'tel', v: '+886 2 8792 4755', note: 'Say that it is about academic or industry collaboration and you will be put through to the teacher responsible.' },
        { k: 'LINE', kind: 'line', v: 'ID 0931050195', note: '' },
        { k: 'Address', v: '2F-1, No. 15, Ln. 174, Sec. 3, Chenggong Rd., Neihu Dist., Taipei', note: 'You are welcome to arrange a visit to the lab.' },
        { k: 'Language', v: 'Chinese or English', note: '' },
      ],
      link: 'Leave your details on the form',
    },
    close: { h2: 'The students have their questions ready', p: 'Give them an hour, and they will put your answer to work.' },
  },
};
