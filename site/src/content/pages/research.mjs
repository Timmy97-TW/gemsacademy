// 研究（/research/）。這一頁回答一個問題：孩子在這裡做研究，實際上會經歷什麼？用 2026 年的 ReLEAF 當例子
// 走完一輪：從一個問題開始、在實驗桌上動手、走出去問農民、回來改設計、講給校外的人聽。
// 每一步的事實都查得到，來源是 2026 年隊伍自己寫的 wiki（human-practices、results、jamboree 三頁）。
// 六年的成績不在這一頁，結尾連到 /igem/。首頁原本的實驗室、田野、成長檔案三段已從這一頁移除。
// 2026-12-10 稱呼統一（和 /collaborate/ 宣告的原則一致）：預設只寫到機構與身分；農友是私人，一律不寫姓名；
//   教授若該年 wiki 已公開具名，最多寫到「姓＋教授」（鄭教授＝台灣大學、陳教授＝2026 wiki 的 Prof. Chen, Wen-Liang）。
//   法國單位的正式中文名稱是「法國在台協會」（Bureau français de Taipei），全站統一用這個。
export default {
  zh: {
    meta: {
      title: '高中生怎麼做研究：一個題目，從二月到十一月｜GEMS Academy',
      description: '孩子在 GEMS 做研究會經歷什麼：用 2026 年的 ReLEAF 走一輪，從一個問題開始，動手做、走出去問農民、回來改設計，最後講給校外的人聽。',
    },
    hero: {
      kicker: '研究・G5–G12',
      h1: '從一個問題，|做到|一場報告',
      lead: '不同學校的學生|在同一個研究裡：|提問、動手、|走出去問人，|再講給校外的人聽。',
      foot: '台北內湖・自己的生物實驗室',
      alt: '穿著隊服的學生排成一列走在田埂上，背對鏡頭',
    },
    story: {
      kicker: '2026 年的一個題目',
      h2: '一個題目，|從二月做到十一月',
      p: '這一年的第一個問題來自迦納的農民：氣候的逆境，真的在傷害作物嗎？題目叫 ReLEAF。高溫與鹽分讓作物在看得出來之前就先受傷，而小農最難即時察覺。下面五步是這一年真正發生的事，寫在隊伍自己的 wiki 上。',
      facts: [
        { k: '九個月', v: '二月定題，十一月在巴黎報告。' },
        { k: '三十一位學生', v: '題目從一位學生的提案開始，最後有三十一位學生投入。' },
        { k: '三十一組受訪者', v: '農民、學者、企業與公部門，九個月裡一組一組談過來。' },
      ],
      labels: { did: '他們做的', turn: '遇到什麼', got: '結果' },
      steps: [
        {
          n: '01',
          h3: '從一個問題開始',
          span: '二月到四月',
          did: '學生先找上在迦納協助花生農的社會企業 Ubuntu Social Enterprise Ghana，向他們求證那個問題，再去問三位研究植物逆境的學者。',
          turn: '原本的構想是讓改造過的枯草桿菌直接住在土裡，一次對付高溫、鹽分、乾旱與滲透壓四種逆境。問過之後，題目被削窄了。',
          got: '目標植物換成阿拉伯芥，滲透壓從目標裡拿掉，方向從補給保護物質改成順著植物自己的反應走。台灣大學的鄭教授給了他們種子。',
          photos: [
            { slug: 'field-walk-in', alt: '學生走進樹林之間的田地，背對鏡頭' },
            { slug: 'plantlets-hand', alt: '一隻手拿著培養皿，裡面是阿拉伯芥幼苗' },
          ],
        },
        {
          n: '02',
          h3: '在實驗桌上動手',
          span: '四月到十月',
          did: '他們改造枯草桿菌，讓它分泌三種保護蛋白，用綠光當開關；蛋白要到得了植物身邊，菌又不能跑出去，所以菌養在中空纖維膜的後面。同時種阿拉伯芥、跑電泳、送定序、連續量菌的生長。',
          turn: '四月，陳教授直接說不要把改造過的菌放進土裡。整套設計從「把菌灑到田裡」改成「菌留在容器裡，保護劑流出去」。',
          got: '他們在運轉之前先寫下對生長速率的預測，後來真的量到的值落在自己寫的區間裡。另一次運轉十小時就中斷，這一次沒有算進去。',
          link: { text: '基因構築、生長速率與感測器的完整數字', url: 'https://2026.igem.wiki/gems-taiwan/results' },
          photos: [
            { slug: 'seedling-roots', alt: '戴手套的手用鑷子夾起一株帶著長根的幼苗，旁邊排著量測用的幼苗' },
            { slug: 'membrane-tray', alt: '從上方看戴手套的雙手在紅色托盤裡處理轉漬膜' },
          ],
        },
        {
          n: '03',
          h3: '走出去問農民',
          span: '五月到九月',
          did: '五月在台北花博農民市集，訪了三十多位有機小農；七月到淡水的自然農法農場跟著農友下田；九月和綠媒體合辦「田野對話：氣候變遷的農業解方」論壇，五十多人到場，同一天在水花園有機農夫市集擺攤，來了一百六十多位訪客。',
          turn: '農民最常提到的是病蟲害，不是高溫。自然農法的農友說，給太多反而會讓作物失去自己活下去的能力。也有農友當場問：這套東西會不會違反有機認證？',
          got: '目標從非生物逆境擴大到也處理生物逆境。學生回頭查了有機農業的法規，自己寫下結論：這套系統不能用在有機農場。',
          photos: [
            { slug: 'field-farmer-kneel', alt: '農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看，背對鏡頭' },
            { slug: 'forum-hall', alt: '論壇講廳裡聽眾的背影，台上投影著 ReLEAF 的簡報' },
          ],
        },
        {
          n: '04',
          h3: '回來改設計',
          span: '七月到十月',
          did: '聽到的話一句一句變成設計上的決定。農友擔心野外的容器會被動物或天災弄壞，裡面的菌跑出來；也提到颱風過後，種子常常就沒了。',
          turn: '自然農法的農友反對「多給就是好」，而學生自己算過，作物被氣候逆境打壞的速度，比植物自己適應的速度快。',
          got: '他們做了一個數學模型，把田裡的狀況換算成逆境指數，只在需要的時候放適量的保護劑；容器改成放室內，感測器留在戶外；另外做了一個種子交換平台，讓種子的來源可以追。',
          photos: [
            { slug: 'seedling-transplant', alt: '兩隻手用鑷子把幼苗移進水耕盒，桌上排著四株由小到大的幼苗' },
            { slug: 'plant-stakes', alt: '兩隻手為盆栽裡開花的阿拉伯芥綁上竹籤支架' },
          ],
        },
        {
          n: '05',
          h3: '講給校外的人聽',
          span: '七月到十一月',
          did: '七月的 BIO Asia-Taiwan 生技展、九月的台灣智慧農業週與中興大學 Living Systems Design Research 國際研討會、十月的法國在台協會。十一月在巴黎的 Grand Jamboree，他們把自己做的容器推進會場，向停下來的人和評審解釋這一年。',
          turn: '研討會上的教授要他們把實驗數據和酵素的機制講得更清楚。在智慧農業週，他們發現會停下來看的多是年輕農民，年紀大的農友還需要別的說法。',
          got: '他們回去補上數據的解讀，把整個敘述改成從農民的問題講起。在巴黎，這一年的工作拿到金牌、進入 Top 10，並拿下三個單項獎。',
          photos: [
            { slug: 'write-whiteboard', alt: '一隻手拿白板筆在白板上寫字' },
            { slug: 'jam-cheer-backs', alt: 'Grand Jamboree 的觀眾席裡，穿隊服的學生站起來高舉雙手，背對鏡頭' },
          ],
        },
      ],
      src: '這五步的事實，都寫在 2026 年隊伍自己的 wiki 上。',
      srcLink: '看 ReLEAF 的 wiki',
      srcUrl: 'https://2026.igem.wiki/gems-taiwan/human-practices',
    },
    // 2026-12-10：出自 0618 簡報「Shaping Change-Makers for a Lifetime」（第 30、33 頁），使用者說明這一段是 Pak 的分享。
    // 原文是英文的條列，中文是翻譯，原文並列。
    voice: {
      kicker: '指導教授的話',
      quotes: [
        { text: '從吸收知識，|走到創造知識：|做真的研究、|解決問題、|做出新的東西。', orig: 'From consuming knowledge to creating it — conducting authentic research, solving problems, and innovating.' },
        { text: '題目是為了|對在地與全球的社群有用|而設計的，|不只是為了得獎。', orig: 'Projects designed to benefit local and global communities, not just win awards.' },
      ],
      by: 'Pak，GEMS 指導教授。出自 2026 年 6 月的分享「Shaping Change-Makers for a Lifetime」。',
    },
    record: {
      h2: '其他年份的題目，|在 iGEM 那一頁',
      p: '2021 到 2026，六年六個題目。每一年都連到學生自己寫的 wiki。',
      link: '看 iGEM 的六年',
      more: [
        { to: 'join', text: '怎麼加入下一年的隊伍' },
        { to: 'safety', text: '改造過的菌是怎麼管的' },
      ],
      alt: '桌上三座 iGEM 2026 獎座',
    },
    close: {
      h2: '孩子的|第一個問題，|會是什麼？',
      p: '先聊聊他|現在對什麼好奇。',
    },
  },
  en: {
    meta: {
      title: 'How high-school students do research: one problem, February to November | GEMS Academy',
      description: 'What a student actually goes through here: one project, ReLEAF in 2026, from the first question to building it, asking farmers, changing the design, and presenting it to people outside the lab.',
    },
    hero: {
      kicker: 'Research · Grades 5–12',
      h1: 'From one question to one talk',
      lead: 'Students from different schools work on the same study: they ask, build, go out and listen, then present it to people outside the lab.',
      foot: 'Neihu, Taipei · our own biology lab',
      alt: 'Students in team shirts walking in a line along a field path, seen from behind',
    },
    story: {
      kicker: 'One project, 2026',
      h2: 'One project, from February to November',
      p: 'The first question of that year came from farmers in Ghana: are climate stresses really hurting our crops? The project was called ReLEAF. Heat and salt hurt a crop before anyone can see it, and a smallholder is the least likely to catch it in time. The five steps below are what actually happened that year, as the students wrote it on their own wiki.',
      facts: [
        { k: 'Nine months', v: 'The question was set in February; the talk was given in Paris in November.' },
        { k: 'Thirty-one students', v: 'It started as one student’s pitch and ended as the work of thirty-one.' },
        { k: 'Thirty-one people and organisations', v: 'Farmers, researchers, companies and public bodies, interviewed one by one over those nine months.' },
      ],
      labels: { did: 'What they did', turn: 'What they ran into', got: 'Result' },
      steps: [
        {
          n: '01',
          h3: 'It starts with a question',
          span: 'February to April',
          did: 'The students put that question to Ubuntu Social Enterprise Ghana, a social enterprise that works with peanut farmers there, and then to three researchers who study plant stress.',
          turn: 'The original idea was to let engineered Bacillus subtilis live in the soil and handle heat, salt, drought and osmotic stress all at once. After those conversations the project got narrower.',
          got: 'The model plant became Arabidopsis, osmotic stress was dropped, and the aim shifted from supplying protective compounds to working with the plant’s own response. Prof. Cheng at National Taiwan University gave them the seeds.',
          photos: [
            { slug: 'field-walk-in', alt: 'Students walking into a field between trees, seen from behind' },
            { slug: 'plantlets-hand', alt: 'A hand holding a petri dish of Arabidopsis seedlings' },
          ],
        },
        {
          n: '02',
          h3: 'Building it at the bench',
          span: 'April to October',
          did: 'They engineered the bacteria to secrete three protective proteins, with green light as the switch. The proteins had to reach the plant while the bacteria stayed put, so the culture was kept behind a hollow-fibre membrane. Alongside that: growing Arabidopsis, running gels, sending constructs for sequencing, and monitoring growth continuously.',
          turn: 'In April Prof. Chen told them plainly not to release modified bacteria into soil. The whole design moved from spreading bacteria on a field to keeping them inside a bioreactor and letting the protectant out.',
          got: 'Before a run they wrote down what they expected the growth rate to be, and the value they went on to measure fell inside their own interval. Another run broke down after ten hours, and that one was left out.',
          link: { text: 'The constructs, the growth rates and the sensor readings in full', url: 'https://2026.igem.wiki/gems-taiwan/results' },
          photos: [
            { slug: 'seedling-roots', alt: 'Gloved hands lifting a long-rooted seedling with tweezers, measured seedlings laid out beside it' },
            { slug: 'membrane-tray', alt: 'Gloved hands handling a blotting membrane in a red tray, seen from above' },
          ],
        },
        {
          n: '03',
          h3: 'Going out to ask farmers',
          span: 'May to September',
          did: 'In May they interviewed more than thirty organic smallholders at the Taipei Expo Farmers Market; in July they spent a day working alongside a natural-farming grower in Tamsui; in September they co-hosted a public forum with Green Media, “Field Dialogue: Agricultural Solutions to Climate Change”, with more than fifty people, and their booth at the Water Garden organic market drew more than 160 visitors the same day.',
          turn: 'Farmers brought up pests and disease more often than heat. The natural-farming growers said that giving a crop too much takes away its own ability to cope. One asked on the spot whether this would break organic certification.',
          got: 'Biotic stress was added to the targets. The students went back to the organic farming regulations and wrote down their own conclusion: this system cannot be used on a certified organic farm.',
          photos: [
            { slug: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field pointing at seedlings in the soil, two students crouching beside him, seen from behind' },
            { slug: 'forum-hall', alt: 'The back of an audience in a lecture hall, the ReLEAF slides on the screen' },
          ],
        },
        {
          n: '04',
          h3: 'Changing the design',
          span: 'July to October',
          did: 'What they heard turned into decisions one by one. Farmers were worried that a reactor left in a field would be wrecked by animals or a typhoon and the bacteria released, and that seeds are often lost after a storm.',
          turn: 'The natural-farming growers argued against giving crops more, while the students’ own reading was that climate stress damages a crop faster than the plant adapts.',
          got: 'They built a mathematical model that turns field conditions into a stress index and releases only as much protectant as the moment needs; the reactor moved indoors with the sensor left outside; and they built a seed exchange platform that keeps track of whose seeds are whose.',
          photos: [
            { slug: 'seedling-transplant', alt: 'Two hands moving a seedling into a hydroponic box with tweezers, four seedlings laid out by size' },
            { slug: 'plant-stakes', alt: 'Two hands tying a bamboo stake to a flowering Arabidopsis plant' },
          ],
        },
        {
          n: '05',
          h3: 'Presenting it outside',
          span: 'July to November',
          did: 'BIO Asia-Taiwan in July; Taiwan SMART Agriweek and the Living Systems Design Research symposium at National Chung Hsing University in September; the Bureau français de Taipei in October. In November, at the Grand Jamboree in Paris, they wheeled their own reactor into the hall and explained the year to the judges and to everyone who stopped at the booth.',
          turn: 'Professors at the symposium asked them to explain their data and the enzyme’s mechanism more clearly. At Agriweek they found that the people who stopped were mostly young farmers, and that older growers would need a different pitch.',
          got: 'They went back and added an explanation of how to read the data, and retold the whole project starting from the farmers’ problem. In Paris the year’s work took a Gold Medal, a Top 10 place and three awards.',
          photos: [
            { slug: 'write-whiteboard', alt: 'A hand writing on a whiteboard with a marker' },
            { slug: 'jam-cheer-backs', alt: 'Students in team shirts standing up with their arms raised in the Grand Jamboree audience, seen from behind' },
          ],
        },
      ],
      src: 'Every fact in these five steps is on the wiki the 2026 team wrote themselves.',
      srcLink: 'Read the ReLEAF wiki',
      srcUrl: 'https://2026.igem.wiki/gems-taiwan/human-practices',
    },
    voice: {
      kicker: 'From our advising professor',
      quotes: [
        { text: 'From consuming knowledge to creating it — conducting authentic research, solving problems, and innovating.' },
        { text: 'Projects designed to benefit local and global communities, not just win awards.' },
      ],
      by: 'Pak, advising professor at GEMS. From the talk “Shaping Change-Makers for a Lifetime”, June 2026.',
    },
    record: {
      h2: 'The other years are on the iGEM page',
      p: 'Six years, six projects, 2021 to 2026. Each year links to the wiki the students wrote themselves.',
      link: 'See six years of iGEM',
      more: [
        { to: 'join', text: 'How to join next year’s team' },
        { to: 'safety', text: 'How the modified bacteria are kept in check' },
      ],
      alt: 'Three iGEM 2026 trophies on a table',
    },
    close: {
      h2: 'What will their first question be?',
      p: 'Start by telling us what they are curious about now.',
    },
  },
};
