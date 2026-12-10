// 合作紀錄（/collaborate/）。2026-12-11 大改：業主要這一頁從「求合作」變成「合作與請教過的單位」。
// 拿掉的：四條長條的能力表（level）、想請您做什麼（ask）、您的意見會怎麼被對待（how）。
//   能力表的中英原文備份在 ops/research/collab/能力表-備份.md，內容出自業主的 2026 GEMS Lab Technique 簡報，別處查不到。
// 2026-12-11 第二輪（manager 依 ops/scout/合作頁參考.md 的六點）：
//   1 排序改成 首屏 → 數字 → 三件具體的事 → 單位牆 → 一年的樣子 → 聯絡；三件事各配一張現場照片。
//   2 名單的依據寫進首屏導言，不再只放在牆下面的小字。
//   3 開頭的三個數字改成這一頁才有的（年數、單位數、其中大學與研究機構數），由 pages/collaborate.mjs 照
//     下面的清單實算，不手寫；標［待核］的單位不在清單裡，所以不會被算進去。
//   4 只線上請教過一次的國外大學不上牆，收在 wall.also 一行字裡（史丹佛三次，留在牆上）。
//
// 每一筆單位的欄位：
//   slug  標誌檔名（site/src/static/partners/<slug>.svg|png|webp，或 crests/<slug>），沒有檔案就只出現名稱
//   name  單位全名（替代文字也用全名，不寫「logo」）     yrs 年份
//   k     標誌的縮放係數，預設 1；某個標誌看起來過大或過小時只調這一筆（例：k: 0.8）
//   off   設成 true 就整筆消失（被要求撤下時用），牆上不出現、開頭的數字也不會算它
// 一組裡只要有一個單位沒有標誌檔，整組就一起用文字排（見 pages/collaborate.mjs 的 wall()），不會一組裡有圖有字。
//
// 來源，逐段：
//   record     年數與單位數 → 下面的清單實算；清單出處見 ops/research/collab/合作單位.md
//   cases      中興大學的菌株與研討會海報 → 2026 wiki human-practices、milestones；香蕉研究所 → 2022 wiki human-practices
//   wall       每一個單位的年份與性質 → ops/research/collab/合作單位.md（原始出處是各年隊伍的公開 wiki，
//              逐條附網址；2021 年讀的是 2021.igem.org/Team:KCIS_NewTaipei 的 Attributions 與 Collaborations）
//   year       五條線的談話次數與起訖日 → 2026 wiki human-practices 自己印出的 pipeline 計數
//   contact    site/src/site.config.mjs
//
// 規則：這些單位絕大多數是接受隊伍請教或接待隊伍參訪，不是合作夥伴，也沒有為 GEMS 背書，所以分組標題照事實寫，
//   首屏導言先講清楚依據，牆下面再寫一次；中英文都不寫「夥伴」「策略聯盟」「支持單位」。不寫學生姓名。
//   工業技術研究院（2025）暫時不列在牆上：/outreach/ 寫得出來，但 2026-12-11 重讀 2025 wiki 沒有在逐字段落找到，
//   查到再補。China Medical University 那一條因為該年 wiki 的全名與縮寫對不起來，也先不列。
export default {
  zh: {
    navLabel: '合作紀錄',
    meta: {
      title: '合作紀錄｜GEMS Academy',
      description: '2021 到 2026 年，GEMS 的學生隊伍請教過、到訪過、一起做過事的單位：大學與研究機構、企業與產業現場、政府單位，以及各國的 iGEM 隊伍。每一個都附年份，出處是各年隊伍自己公開的 wiki。',
    },
    kicker: '合作與請教・2021–2026',
    h1: '這六年，|學生走進了|這些地方',
    lead: '每一年的隊伍都帶著自己的題目出門：到大學的研究室，到工廠與田裡，到寫規則的機關。這裡列的，是隊伍請教過、或接待過隊伍的單位；哪一年、當天談了什麼，都寫在「走出實驗室」那一頁。',
    jump: '本頁段落',
    jumps: [['#cases', '三件具體的事'], ['#wall', '走過的單位'], ['#year', '一年的樣子'], ['#reach', '聯絡']],
    hero: {
      slug: 'vertical-farm',
      alt: '四位學生站在發著紫光的垂直農場層架前，多數是背影',
      cap: '2026 年，到一座植物工廠參訪。',
    },
    record: {
      h2: '這六年',
      facts: [
        { k: '六年', v: '2021 到 2026，每一年一支隊伍、一個題目。' },
        { count: 'orgs', unit: '個單位', v: '接受過隊伍的請教，或接待過隊伍到場。' },
        { count: 'unis', unit: '個是大學或研究機構', v: '其餘是企業與產業現場，以及政府單位。' },
      ],
      link: ['igem', '看 iGEM 的六年'],
    },
    cases: {
      h2: '三件|具體的事',
      p: '下面每一個名字，背後都是這樣的一件事。',
      entries: [
        {
          k: '2026', h3: '一株菌',
          p: '中興大學的實驗室給了隊伍一株枯草桿菌，那一年的反應器就是用它跑的。',
          slug: 'out-nchu-museum',
          alt: '中興大學的教授帶著學生看生命科學院的標本陳列，學生都是背影',
          cap: '2026 年 8 月，中興大學。',
        },
        {
          k: '2026', h3: '一張海報',
          p: '同年九月，隊伍受該校教授邀請，在校內的國際研討會上發表海報。',
          slug: 'out-nchu-poster',
          alt: '研討會上，一位學生的背影指著海報，向兩位教授說明',
          cap: '2026 年 9 月，中興大學的國際研討會。',
        },
        {
          k: '2022', h3: '一天的園區',
          p: '隊伍到台灣香蕉研究所待了一天，先線上請教，再到園區看。',
          slug: 'igem22-tbri-visit',
          alt: '參訪香蕉研究所時，隊員一行人在園區的草地上合影',
          cap: '2022 年，台灣香蕉研究所。',
        },
      ],
    },
    wall: {
      h2: '走過的|單位',
      p: '分組照的是實際發生的事：請教過的、接待過隊伍的、一起做過事的。',
      // 整格是連結，但一格一個箭頭會太吵，所以用這一句說點了會到哪裡
      hint: '每一格都是連結。點名字，到「走出實驗室」看那一類的紀錄。',
      groups: [
        {
          id: 'uni',
          to: 'academics',
          h3: '請教過的大學與研究機構',
          p: '隊伍帶著設計去問，問完把聽到的話寫進公開紀錄。',
          items: [
            { slug: 'ntu', name: '國立臺灣大學', yrs: '2021・2022・2023・2026' },
            { slug: 'nchu', name: '國立中興大學', yrs: '2026' },
            { slug: 'thu', name: '東海大學', yrs: '2026' },
            { slug: 'ncku', name: '國立成功大學', yrs: '2022・2026' },
            { slug: 'nycu', name: '國立陽明交通大學', yrs: '2026' },
            { slug: 'sinica', name: '中央研究院', yrs: '2023・2026' },
            { slug: 'worldveg', name: '亞蔬—世界蔬菜中心', yrs: '2026' },
            { slug: 'tbri', name: '台灣香蕉研究所', yrs: '2022' },
            { slug: 'ttri', name: '紡織產業綜合研究所', yrs: '2025' },
            { slug: 'nmmst', name: '國立海洋科技博物館', yrs: '2023' },
            { slug: 'stanford', name: '史丹佛大學', yrs: '2026' },
          ],
        },
        {
          id: 'biz',
          to: 'industry',
          h3: '企業與產業現場',
          p: '到工廠、農場與展示區看真實的限制：成本、既有流程、現場實際怎麼做。Story Wear、繭裹子與信義房屋是 2025 年大稻埕永續市集一起辦市集、一起擺攤的單位。',
          items: [
            { slug: 'chbio', name: '正瀚生技', note: '農業生技公司', yrs: '2026' },
            { slug: 'yeshealth', name: '源鮮智慧農場', note: '室內垂直水耕農場', yrs: '2026' },
            { slug: 'agriweather', name: 'Agriweather', note: '微氣候資料', yrs: '2026' },
            { slug: 'owllab', name: 'Owl Lab', yrs: '2026' },
            { slug: 'kingwhale', name: 'Kingwhale', note: '從布到成衣的紡織公司', yrs: '2025' },
            { slug: 'jiutai', name: 'Jiutai', note: '舊衣回收廠', yrs: '2025' },
            { slug: 'inblooom', name: 'inBlooom', note: '大稻埕的設計品牌', yrs: '2025' },
            { slug: 'twine', name: '繭裹子', note: '永續時尚品牌', yrs: '2025' },
            { slug: 'storywear', name: 'Story Wear', note: '把舊布料改製成新衣的品牌', yrs: '2025' },
            { slug: 'sinyi', name: '信義房屋', note: '大稻埕永續市集的合辦單位', yrs: '2025' },
          ],
        },
        {
          id: 'gov',
          to: 'academics',
          h3: '公部門與代表處',
          p: '問的是法規、推廣與產業標準。法國在台協會那一次，是對方在辦事處接待隊伍。',
          items: [
            { slug: 'moa-miaoli', name: '農業部苗栗區農業改良場', yrs: '2026' },
            { slug: 'reca', name: '環境部資源循環署', yrs: '2025' },
            { slug: 'oca', name: '海洋保育署', yrs: '2023' },
            { slug: 'bft', name: '法國在台協會', yrs: '2026' },
          ],
        },
        {
          id: 'igem',
          h3: '一起做過事的 iGEM 隊伍',
          p: '互譯衛教手冊、共辦工作坊、互相看對方的設計。',
          items: [
            { slug: 'tas', name: 'TAS_Taipei', yrs: '2021' },
            { slug: 'asij', name: 'ASIJ_Tokyo', yrs: '2021' },
            { slug: 'koreahs', name: 'Korea_HS', yrs: '2021・2022' },
            { slug: 'mingdao', name: 'MingDao', yrs: '2021' },
            { slug: 'stonybrook', name: 'Stony_Brook', yrs: '2021・2022' },
            { slug: 'thailandris', name: 'Thailand_RIS', yrs: '2022' },
            { slug: 'uioslo', name: 'UiOslo_Norway', yrs: '2022' },
            { slug: 'nycuformosa', name: 'NYCU_Formosa', yrs: '2022' },
            { slug: 'ccu', name: 'CCU_Taiwan', yrs: '2022' },
            { slug: 'nchutaichung', name: 'NCHU_Taichung', yrs: '2022' },
            { slug: 'kcisxiugang', name: 'KCIS_Xiugang_Taipei', yrs: '2022' },
          ],
        },
      ],
      // note：家長看名字看不出是什麼的那幾個，加一句說明。每一句只寫得出 wiki 原文的，形容詞不自己加。
//   正瀚生技＝農業生技公司（2026 HP：“specializes in agricultural biotechnological products”）
//   源鮮智慧農場＝室內垂直水耕農場（2026 HP：“grows leafy vegetables, herbs, and microgreens indoors
//     using stacked vertical hydroponic systems”。2026-12-11 把「層架」改成「垂直」，兩個都在原文裡，
//     取和原文逐字對得上的那一個）
//   Agriweather＝微氣候資料（2026 milestones：“Lu An-Bang of Agriweather on microclimate data”。
//     原本寫「田間微氣候資料」，「田間」原文沒有，拿掉）
//   Kingwhale＝從布到成衣的紡織公司（2025 HP：“a Taiwan textile and garment company that manages the
//     entire process from making fabrics to dyeing and producing finished clothing”）
//   Jiutai＝舊衣回收廠（2025 HP 的 Jiutai 段：“Jiutai, a textile recycling company in Taiwan that
//     recycles over hundred tons of used clothing every month”，同段還有 “old clothes”、
//     “waste clothes factories”。2026-12-11 一度改成「布料回收廠」，是因為先只讀到摘要段的
//     “Jiu Tai recycler… using fabrics”；找到本段原句後改回，與 /outreach/ 一致）
//   inBlooom＝大稻埕的設計品牌（2025 HP：“Founded in 2008 by three women in Taipei's historic Dadaocheng
//     district, inBlooom is a Taiwanese brand known for its modern designs rooted in local culture”。
//     原本寫「布品品牌」，原文沒有布，改成設計）
//   繭裹子＝永續時尚品牌（2025 HP：“sustainable fashion showcased by brands like Story Wear and Twine”）
//   Story Wear＝把舊布料改製成新衣的品牌（2025 HP：“a Taiwan-based circular fashion brand that upcycles
//     discarded textiles into new clothing”）
//   信義房屋＝大稻埕永續市集的合辦單位（2025 education：“In collaboration with Story Wear, Twine, and
//     Xinyi Realty…”）
//   Owl Lab 在 wiki 上只有名字與日期，找不到說明就不加（規則三）。
// 只在線上請教過一次的國外大學：牆上每一個名字後面都要撐得起一段紀錄，這幾所收成一行字。
      also: {
        h: '也線上請教過一次：',
        names: ['加州大學柏克萊分校（2021）', '波士頓大學（2021）', '昆士蘭大學（2022）', '詹姆士庫克大學（2023）', '薩塞克斯大學（2024）'],
      },
      note: '這些單位接受過隊伍的請教，或接待過隊伍到場，沒有為 GEMS 背書。哪一年、談了什麼、因此改了什麼，寫在「走出實驗室」那一頁。',
      link: ['outreach', '看逐年的紀錄'],
    },
    year: {
      h2: '一年的|樣子',
      p: '2026 年的隊伍把請教過的人按題目方向整理成五條線。這是那一年的樣子。',
      rows: [
        ['植物與逆境生物學', '9 次談話'],
        ['保護蛋白的設計', '6 次談話'],
        ['基因線路與選殖', '3 次談話'],
        ['反應器與硬體', '10 次談話'],
        ['實際應用與推廣', '12 次談話'],
      ],
      note: '次數照 2026 年 wiki 自己印出的數字；同一場談話可能同時算進兩條線。那一年二月到十月之間，總共請教過 31 組受訪者：農民、業界、學者與公部門。',
    },
    contact: {
      h2: '聯絡',
      p: '想談談，或想讓學生到您的研究室看一次，打電話或留 LINE 都可以。',
      facts: [
        { k: '電話', kind: 'tel', v: '02-8792-4755', note: '請說明是學術或產業合作，會轉給負責的老師。' },
        { k: 'LINE', kind: 'line', v: 'ID 0931050195', note: '' },
        { k: '地點', v: '台北市內湖區成功路三段174巷15號2樓之1', note: '歡迎安排時間到實驗室看一次。' },
        { k: '語言', v: '中文或英文都可以', note: '' },
      ],
      link: '用表單留下聯絡方式',
    },
    close: { h2: '每一次談話，|都寫進了|公開紀錄', p: '談了什麼、因此改了什麼，|都在各年的 wiki 上，|六年都還在線上。' },
  },

  en: {
    navLabel: 'Collaborations',
    meta: {
      title: 'Collaborations | GEMS Academy',
      description: 'From 2021 to 2026, the organisations GEMS student teams have consulted, visited and worked with: universities and research institutes, companies and industrial sites, government bodies, and iGEM teams around the world. Each entry carries a year, and the source is each year’s own public wiki.',
    },
    kicker: 'Consultations and collaborations, 2021–2026',
    h1: 'Six years, and the doors that opened',
    lead: 'Each year’s team takes its own problem out of the building: to university labs, to factories and fields, to the agencies that write the rules. Listed here are the organisations the teams consulted, or that hosted a visit; the year and what was said that day are on the “Outside the lab” page.',
    jump: 'On this page',
    jumps: [['#cases', 'Three concrete things'], ['#wall', 'Where the teams went'], ['#year', 'One year of it'], ['#reach', 'Contact']],
    hero: {
      slug: 'vertical-farm',
      alt: 'Four students in front of the purple-lit racks of a vertical farm, mostly seen from behind',
      cap: 'A visit to a vertical farm, 2026.',
    },
    record: {
      h2: 'Six years',
      facts: [
        { k: 'Six years', v: 'One team and one problem in every year from 2021 to 2026.' },
        { count: 'orgs', unit: 'organisations', v: 'gave the teams their time, or hosted a visit.' },
        { count: 'unis', unit: 'of them', v: 'are universities or research institutes. The rest are companies, industrial sites and government bodies.' },
      ],
      link: ['igem', 'Six years of iGEM'],
    },
    cases: {
      h2: 'Three concrete things',
      p: 'Behind every name below is something of this kind.',
      entries: [
        {
          k: '2026', h3: 'A strain',
          p: 'A lab at National Chung Hsing University gave the team a Bacillus subtilis strain, and that year’s reactor ran on it.',
          slug: 'out-nchu-museum',
          alt: 'A professor at National Chung Hsing University showing students the life-science specimen cases, the students seen from behind',
          cap: 'National Chung Hsing University, August 2026.',
        },
        {
          k: '2026', h3: 'A poster',
          p: 'That September the team presented a poster at an international symposium there, at a professor’s invitation.',
          slug: 'out-nchu-poster',
          alt: 'At a symposium, a student seen from behind points at a poster and explains it to two professors',
          cap: 'An international symposium at National Chung Hsing University, September 2026.',
        },
        {
          k: '2022', h3: 'A day on site',
          p: 'The team spent a day at the Taiwan Banana Research Institute: first an online consultation, then a visit.',
          slug: 'igem22-tbri-visit',
          alt: 'On a visit to the banana research institute, the team photographed together on the lawn',
          cap: 'Taiwan Banana Research Institute, 2022.',
        },
      ],
    },
    wall: {
      h2: 'Where the teams went',
      p: 'The groups describe what actually happened: who was consulted, who hosted a visit, who worked alongside the team.',
      hint: 'Every name is a link. It opens that part of the record on Outside the lab.',
      groups: [
        {
          id: 'uni',
          to: 'academics',
          h3: 'Universities and research institutes consulted',
          p: 'The students brought their design and their questions; what they heard went into the public record.',
          items: [
            { slug: 'ntu', name: 'National Taiwan University', yrs: '2021 · 2022 · 2023 · 2026' },
            { slug: 'nchu', name: 'National Chung Hsing University', yrs: '2026' },
            { slug: 'thu', name: 'Tunghai University', yrs: '2026' },
            { slug: 'ncku', name: 'National Cheng Kung University', yrs: '2022 · 2026' },
            { slug: 'nycu', name: 'National Yang Ming Chiao Tung University', yrs: '2026' },
            { slug: 'sinica', name: 'Academia Sinica', yrs: '2023 · 2026' },
            { slug: 'worldveg', name: 'World Vegetable Center', yrs: '2026' },
            { slug: 'tbri', name: 'Taiwan Banana Research Institute', yrs: '2022' },
            { slug: 'ttri', name: 'Taiwan Textile Research Institute', yrs: '2025' },
            { slug: 'nmmst', name: 'National Museum of Marine Science and Technology', yrs: '2023' },
            { slug: 'stanford', name: 'Stanford University', yrs: '2026' },
          ],
        },
        {
          id: 'biz',
          to: 'industry',
          h3: 'Companies and industrial sites',
          p: 'Factories, farms and showrooms, for the limits that matter: cost, existing process, how it is really done. Story Wear, Twine and Xinyi Realty ran and shared a stall with the team at the 2025 Dadaocheng sustainability market.',
          items: [
            { slug: 'chbio', name: 'CH Biotech', note: 'agricultural biotechnology', yrs: '2026' },
            { slug: 'yeshealth', name: 'YesHealth iFarm', note: 'indoor vertical hydroponic farm', yrs: '2026' },
            { slug: 'agriweather', name: 'Agriweather', note: 'microclimate data', yrs: '2026' },
            { slug: 'owllab', name: 'Owl Lab', yrs: '2026' },
            { slug: 'kingwhale', name: 'Kingwhale', note: 'fabric to finished garments', yrs: '2025' },
            { slug: 'jiutai', name: 'Jiutai', note: 'a used-clothing recycler', yrs: '2025' },
            { slug: 'inblooom', name: 'inBlooom', note: 'a Dadaocheng design brand', yrs: '2025' },
            { slug: 'twine', name: 'Twine', note: 'sustainable fashion brand', yrs: '2025' },
            { slug: 'storywear', name: 'Story Wear', note: 'upcycles discarded textiles', yrs: '2025' },
            { slug: 'sinyi', name: 'Xinyi Realty', note: 'co-host of the Dadaocheng market', yrs: '2025' },
          ],
        },
        {
          id: 'gov',
          to: 'academics',
          h3: 'Public bodies and offices',
          p: 'Questions about regulation, extension work and industry standards. The Bureau Français de Taipei received the team at its office.',
          items: [
            { slug: 'moa-miaoli', name: 'Miaoli District Agricultural Research and Extension Station', yrs: '2026' },
            { slug: 'reca', name: 'Resource Circulation Administration, Ministry of Environment', yrs: '2025' },
            { slug: 'oca', name: 'Ocean Conservation Administration', yrs: '2023' },
            { slug: 'bft', name: 'Bureau Français de Taipei', yrs: '2026' },
          ],
        },
        {
          id: 'igem',
          h3: 'iGEM teams we worked with',
          p: 'Translating each other’s leaflets, co-hosting workshops, reading each other’s designs.',
          items: [
            { slug: 'tas', name: 'TAS_Taipei', yrs: '2021' },
            { slug: 'asij', name: 'ASIJ_Tokyo', yrs: '2021' },
            { slug: 'koreahs', name: 'Korea_HS', yrs: '2021 · 2022' },
            { slug: 'mingdao', name: 'MingDao', yrs: '2021' },
            { slug: 'stonybrook', name: 'Stony_Brook', yrs: '2021 · 2022' },
            { slug: 'thailandris', name: 'Thailand_RIS', yrs: '2022' },
            { slug: 'uioslo', name: 'UiOslo_Norway', yrs: '2022' },
            { slug: 'nycuformosa', name: 'NYCU_Formosa', yrs: '2022' },
            { slug: 'ccu', name: 'CCU_Taiwan', yrs: '2022' },
            { slug: 'nchutaichung', name: 'NCHU_Taichung', yrs: '2022' },
            { slug: 'kcisxiugang', name: 'KCIS_Xiugang_Taipei', yrs: '2022' },
          ],
        },
      ],
      also: {
        h: 'Also consulted online, once each:',
        names: ['University of California, Berkeley (2021)', 'Boston University (2021)', 'University of Queensland (2022)', 'James Cook University (2023)', 'University of Sussex (2024)'],
      },
      note: 'These organisations gave the teams their time, or hosted a visit; none of them endorses GEMS. The year, what was said, and what changed because of it are on the “Outside the lab” page.',
      link: ['outreach', 'The record, year by year'],
    },
    year: {
      h2: 'One year of it',
      p: 'The 2026 team sorted everyone it had consulted into five lines of enquiry. This is what one year looks like.',
      rows: [
        ['Plant and stress biology', '9 conversations'],
        ['Designing the protective protein', '6 conversations'],
        ['Circuits and cloning', '3 conversations'],
        ['Reactor and hardware', '10 conversations'],
        ['Getting it into the field', '12 conversations'],
      ],
      note: 'The counts are the ones the 2026 wiki prints itself; one conversation can be counted on two lines. Between February and October that year the team consulted 31 people and organisations in all: farmers, industry, academics and the public sector.',
    },
    contact: {
      h2: 'Contact',
      p: 'If you would like to talk, or to have the students visit your lab, the phone and LINE below both reach us.',
      facts: [
        { k: 'Phone', kind: 'tel', v: '+886 2 8792 4755', note: 'Say it is about academic or industry collaboration and you will be put through to the teacher responsible.' },
        { k: 'LINE', kind: 'line', v: 'ID 0931050195', note: '' },
        { k: 'Address', v: '2F-1, No. 15, Lane 174, Section 3, Chenggong Road, Neihu District, Taipei', note: 'You are welcome to arrange a visit to the lab.' },
        { k: 'Language', v: 'Chinese or English', note: '' },
      ],
      link: 'Leave your details on the form',
    },
    close: { h2: 'Every conversation went into the public record', p: 'What was said, and what changed because of it, is on each year’s wiki. All six are still online.' },
  },
};
