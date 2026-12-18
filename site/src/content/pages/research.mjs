// 研究（/research/）。這一頁回答一個問題：孩子在這裡做研究，實際上會經歷什麼？五步各一句做法，
// 加一句 2026 年 ReLEAF 的例子：從一個問題開始、在實驗桌上動手、走出去請教、回來改設計、講給校外的人聽。
// 每一步的事實都查得到，來源是 2026 年隊伍自己寫的 wiki（human-practices、results、jamboree 三頁）。
// 六年的成績不在這一頁；結尾連到 /igem/ 的那一段 12-12 刪掉（業主評 🔴）。首頁原本的實驗室、田野、成長檔案三段已從這一頁移除。
// 2026-12-10 稱呼統一（和 /collaborate/ 宣告的原則一致）：預設只寫到機構與身分；農友是私人，一律不寫姓名；
//   教授若該年 wiki 已公開具名，最多寫到「姓＋教授」（鄭教授＝台灣大學、陳教授＝2026 wiki 的 Prof. Chen, Wen-Liang）。
//   法國單位的正式中文名稱是「法國在台協會」（Bureau français de Taipei），全站統一用這個。
export default {
  zh: {
    meta: {
      title: '高中生怎麼做研究：從提問到發表的五個步驟｜GEMS Academy',
      description: '學生在 GEMS 做研究的五個步驟：從一個問題開始、在實驗桌上動手、走出去請教、回來改設計、講給校外的人聽。每一步附 2026 年的例子。',
    },
    hero: {
      kicker: '研究・G5–G12',
      h1: '從一個問題，|做到|一場報告',
      lead: '不同學校的學生|一起做一個題目：|提問、實驗、請教、|修改，再對外發表。',
      foot: '大學等級的科研實驗室', // 2026-12-16（第四十批）：原為「台北內湖・自己的生物實驗室」
      alt: '穿著隊服的學生排成一列走在田埂上，背對鏡頭',
    },
    // 第七十七批（2026-12-18）：依業主偏好改短、改客觀。每一步一句通用的做法（換年度也成立），加一句 2026 年的例子；
    // 原本「他們做的／遇到什麼／結果」三段的細節拿掉（請教前後的設計在 /collaborate/#changes）。原文與出處在 git 歷史 4b5c431。
    story: {
      label: '研究的五個步驟',
      steps: [
        {
          n: '01',
          h: '從一個問題開始',
          p: '讀文獻，|請教學者與相關單位，|確認問題存在，|再縮小研究範圍。',
          when: '2026 年 2–4 月',
          ex: '向迦納的社會企業與研究植物逆境的學者求證後，移除滲透壓一項，實驗植物改用阿拉伯芥。',
          photos: [
            { slug: 'seedling-rack', alt: '藍色育苗架上一排排阿拉伯芥幼苗，從上往下拍' },
            { slug: 'root-plate', alt: '影像箱裡直立的方形培養盤，一排幼苗的根往下長' },
          ],
        },
        {
          n: '02',
          h: '在實驗桌上動手',
          p: '設計實驗、動手操作，|把每一次的結果|寫進記錄，|包括失敗的。',
          when: '2026 年 4–10 月',
          ex: '改造枯草桿菌，分泌三種保護蛋白。運轉反應器之前先寫下生長速率的預測，量到的值落在預測區間內；另一次運轉十小時中斷，未列入。',
          photos: [
            { slug: 'plate-tray-cabinet', alt: '穿實驗衣的學生背對鏡頭，雙手把一盒培養盤送進櫃子' },
            { slug: 'membrane-tray', alt: '從上方看戴手套的雙手在紅色托盤裡處理轉漬膜' },
          ],
        },
        {
          n: '03',
          h: '走出去請教',
          p: '把設計拿給會用到的人看，|用他們的意見|檢查原本的假設。',
          when: '2026 年 5–9 月',
          ex: '在花博農民市集訪問三十多位有機小農。農民最常提到病蟲害，隊伍因此把生物逆境列入目標。',
          photos: [
            { slug: 'good-farm-trellis', alt: '農場的瓜棚邊，隊員背對鏡頭，跟著農友採收' },
            { slug: 'about-okra-basket', alt: '淡水的農場裡，一隻手提著一籃剛採的秋葵' },
          ],
        },
        {
          n: '04',
          h: '回來改設計',
          p: '依請教與實驗的結果|修改設計，|再做一次。',
          when: '2026 年 7–10 月',
          ex: '反應器由田間移到室內，感測器留在戶外；以數學模型換算逆境指數，決定保護劑的用量。',
          photos: [
            { slug: 'pair-laptop-backs', alt: '兩位學生的背影，一人拿著零件，一人看筆電上的程式' },
            { slug: 'reactor-case-hands', alt: '兩隻手把擋板裝進黑色的機殼' },
          ],
        },
        {
          n: '05',
          h: '講給校外的人聽',
          p: '以海報、攤位與簡報發表，|回答教授、評審|和民眾的提問。',
          when: '2026 年 7–11 月',
          ex: '先後在生技展、智慧農業週、中興大學國際研討會與巴黎的 Grand Jamboree 發表，並依教授的意見補上數據的說明。',
          photos: [
            { slug: 'forum-stall-backs', alt: '戶外的攤位上，三位穿 ReLEAF 隊服的學生背對鏡頭，面向來逛的民眾' },
            { slug: 'out-nchu-poster', alt: '中興大學的研討會上，學生背對鏡頭指著海報，向兩位教授說明' },
          ],
        },
      ],
      src: '例子出自 2026 年隊伍公開 wiki 的 human-practices、results、jamboree 三頁。',
    },
    // 2026-12-10：出自 0618 簡報「Shaping Change-Makers for a Lifetime」（第 30、33 頁），使用者說明這一段是 Pak 的分享。
    // 原文是英文的條列，中文是翻譯，原文並列。
    voice: {
      kicker: '指導教授的話',
      quotes: [
        { text: '從吸收知識，|走到創造知識：|做真的研究、|解決問題、|做出新的東西。' },
        { text: '題目是為了|對在地與全球的社群有用|而設計的，|不只是為了得獎。' },
      ],
      by: 'Pak，GEMS 指導教授。2026 年 6 月的分享「Shaping Change-Makers for a Lifetime」，原文為英文。',
    },
    close: {
      h2: '孩子的|第一個問題，|會是什麼？',
      p: '先聊聊他|現在對什麼好奇。',
    },
  },
  en: {
    meta: {
      title: 'How high-school students do research: five steps from question to talk | GEMS Academy',
      description: 'The five steps of a research project at GEMS: start with a question, work at the bench, go out and ask, revise the design, and present it outside. Each step has an example from 2026.',
    },
    hero: {
      kicker: 'Research · Grades 5–12',
      h1: 'From one question to one talk',
      lead: 'Students from different schools work on one project together: they ask, experiment, seek advice, revise, and present it outside.',
      foot: 'A university-level research lab', // 2026-12-16 (batch 40): was 'Neihu, Taipei · our own biology lab'
      alt: 'Students in team shirts walking in a line along a field path, seen from behind',
    },
    story: {
      label: 'The five steps of a research project',
      steps: [
        {
          n: '01',
          h: 'Start with a question',
          p: 'Read the literature, ask researchers and the people involved, confirm the problem is real, then narrow the scope.',
          when: 'February–April 2026',
          ex: 'After checking with a social enterprise in Ghana and plant-stress researchers, the team dropped osmotic stress and chose Arabidopsis as the test plant.',
          photos: [
            { slug: 'seedling-rack', alt: 'Rows of Arabidopsis seedlings in a blue rack, seen from above' },
            { slug: 'root-plate', alt: 'A square plate standing upright in an imaging box, a row of seedlings sending roots down' },
          ],
        },
        {
          n: '02',
          h: 'Work at the bench',
          p: 'Design the experiment, run it, and write down every result, including the failures.',
          when: 'April–October 2026',
          ex: 'The team engineered Bacillus subtilis to secrete three protective proteins. Before running the bioreactor they wrote down a predicted growth rate, and the measured value fell inside the interval. Another run stopped after ten hours and was left out.',
          photos: [
            { slug: 'plate-tray-cabinet', alt: 'A student in a lab coat, seen from behind, placing a box of culture plates into a cabinet' },
            { slug: 'membrane-tray', alt: 'Gloved hands handling a blotting membrane in a red tray, seen from above' },
          ],
        },
        {
          n: '03',
          h: 'Go out and ask',
          p: 'Show the design to the people who would use it, and test the original assumptions against what they say.',
          when: 'May–September 2026',
          ex: 'The team interviewed more than thirty organic smallholders at the Taipei Expo Farmers Market. Pests and disease came up most often, so biotic stress was added to the targets.',
          photos: [
            { slug: 'good-farm-trellis', alt: 'Beside a trellis on the farm, team members seen from behind harvesting with the farmer' },
            { slug: 'about-okra-basket', alt: 'A hand holding a basket of freshly picked okra on the farm in Tamsui' },
          ],
        },
        {
          n: '04',
          h: 'Revise the design',
          p: 'Change the design according to the advice and the results, then try again.',
          when: 'July–October 2026',
          ex: 'The bioreactor moved indoors and the sensors stayed outside. A mathematical model turns field conditions into a stress index that sets how much protectant to release.',
          photos: [
            { slug: 'pair-laptop-backs', alt: 'Two students seen from behind, one holding a component, the other reading code on a laptop' },
            { slug: 'reactor-case-hands', alt: 'Two hands fitting a panel into a black case' },
          ],
        },
        {
          n: '05',
          h: 'Present it outside',
          p: 'Present with posters, booths and talks, and answer questions from professors, judges and the public.',
          when: 'July–November 2026',
          ex: 'The team presented at BIO Asia-Taiwan, Taiwan SMART Agriweek, a symposium at National Chung Hsing University and the Grand Jamboree in Paris, and added an explanation of the data on the professors’ advice.',
          photos: [
            { slug: 'forum-stall-backs', alt: 'At an outdoor stall, three students in ReLEAF shirts seen from behind, facing the visitors' },
            { slug: 'out-nchu-poster', alt: 'At the symposium at National Chung Hsing University, a student seen from behind points to the poster for two professors' },
          ],
        },
      ],
      src: 'Examples are from the human-practices, results and jamboree pages of the 2026 team’s public wiki.',
    },
    voice: {
      kicker: 'From our advising professor',
      quotes: [
        { text: 'From consuming knowledge to creating it — conducting authentic research, solving problems, and innovating.' },
        { text: 'Projects designed to benefit local and global communities, not just win awards.' },
      ],
      by: 'Pak, advising professor at GEMS. From the talk “Shaping Change-Makers for a Lifetime”, June 2026.',
    },
    close: {
      h2: 'What will their first question be?',
      p: 'Start by telling us what they are curious about now.',
    },
  },
};
