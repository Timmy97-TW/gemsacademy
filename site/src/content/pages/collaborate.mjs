// 合作紀錄（/collaborate/）。2026-12-11 大改：業主要這一頁從「求合作」變成「合作與請教過的單位」。
// 2026-12-11 第三輪（業主親自要求）：首屏改成「走出教室，走進真實的世界」，「三件具體的事」的照片併進首屏右邊；
//   拿掉段落導覽、「這六年」三個數字；「走過的單位」改成標誌集合（資料 collab-atlas.mjs）；新增交流次數、對象分類與世界地圖。
//   下面第二輪的說明留作紀錄，其中 record、cases、wall.groups、also 已經不在這個檔裡。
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
    kicker: '合作與交流・2021–2026',
    h1: '走出教室，|走進真實的世界',
    lead: '大學的研究室、企業與田間、制定規則的機關，都是這裡的課堂。外部的學術與實務經驗一起投入教學，學生在真實的問題裡找到熱情，也看見更遠的方向。',
    // 首屏右邊四張現場照片（2026-12-11 業主要求：原本的「三件具體的事」併進首屏）。照片原比例、不裁切。
    // 說明的出處：植物工廠＝2026 HP；中興大學的菌株與海報＝2026 wiki human-practices、milestones；香蕉研究所＝2022 wiki human-practices。
    shots: [
      { slug: 'vertical-farm', alt: '四位學生站在發著紫光的垂直農場層架前，多數是背影', y: '2026', cap: '參訪一座室內垂直農場' },
      { slug: 'out-nchu-croc', alt: '中興大學生命科學院裡，教授在標本桌旁講解，穿隊服的學生背對鏡頭圍著聽', y: '2026', cap: '中興大學給了隊伍一株枯草桿菌，那一年的反應器就用它' },
      { slug: 'out-nchu-poster', alt: '研討會上，一位學生的背影指著海報，向兩位教授說明', y: '2026', cap: '受邀在中興大學的國際研討會發表海報' },
      { slug: 'igem22-tbri-visit', alt: '參訪香蕉研究所時，隊員一行人在園區的草地上合影', y: '2022', cap: '在台灣香蕉研究所待了一天' },
    ],
    wall: {
      h2: '走過的|單位',
      p: '2021 到 2026 年，隊伍請教過、拜訪過、一起做過事的單位。',
      // 標誌與清單由 collab-atlas.mjs 產生（出自業主整理的 GEMS_Stakeholder，見 ops/research/collab/atlas.mjs）；
      // 下面 extra 是那份資料沒有、但原本這一頁已經查證過的單位（出處見 ops/research/collab/合作單位.md）。
      groups: { uni: '大學與研究機構', biz: '企業與產業', gov: '公部門、醫院與國際組織', school: '中小學與教育單位', ngo: '協會、基金會與媒體', igem: '一起做過事的 iGEM 隊伍' },
      extra: [
        { g: 'uni', name: '東海大學', yrs: ['2026'], cc: 'TW' },
        { g: 'uni', name: '加州大學柏克萊分校', yrs: ['2021'], cc: 'US', logo: 'crests/berkeley.webp' },
        { g: 'uni', name: '波士頓大學', yrs: ['2021'], cc: 'US' },
        { g: 'biz', name: 'Agriweather', yrs: ['2026'] },
        { g: 'biz', name: 'Owl Lab', yrs: ['2026'] },
        { g: 'gov', name: '法國在台協會', yrs: ['2026'], cc: 'TW' },
        { g: 'igem', name: 'TAS_Taipei', yrs: ['2021'], cc: 'TW' },
        { g: 'igem', name: 'ASIJ_Tokyo', yrs: ['2021'], cc: 'JP' },
      ],
      count: (n, c) => `${n} 個單位，分布在 ${c} 個國家與地區`,
      note: '標誌只用來標示單位。每一次談了什麼、因此改了什麼，寫在「走出實驗室」那一頁。',
      link: ['outreach', '看逐年的紀錄'],
    },
    exchange: {
      h2: '交流的|次數與地方',
      p: n => `2022 到 2026 年，各年隊伍在 wiki 上逐筆記下的 ${n} 次交流。`,
      years: '每年交流數',
      cats: '我們和誰交流',
      map: '交流對象在哪裡',
      labels: { uni: '大學與研究機構', biz: '企業與產業', school: '中小學與教育', ngo: '協會、基金會與媒體', igem: 'iGEM 隊伍', people: '農友與民眾', gov: '公部門與國際組織' },
      unit: '次', who: '個',
      note: n26 => `同一個人或單位跨年只算一個交流對象，個人不列名字。長條圖只算逐筆整理得出來的紀錄，所以 2026 年是 ${n26} 筆，和那一年 wiki 自己印的 31 組受訪者不同。地圖另外含 2021 年交流過的單位；2021 年的交流沒有逐筆整理，不在兩張長條圖裡。`,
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
    kicker: 'Collaboration and exchange, 2021–2026',
    h1: 'Out of the classroom, into the real world',
    lead: 'University labs, companies, farms and the offices that write the rules are all classrooms here. Academic and practical experience from outside goes into the teaching, and in real problems the students find what they care about and how far it can go.',
    shots: [
      { slug: 'vertical-farm', alt: 'Four students in front of the purple-lit racks of a vertical farm, mostly seen from behind', y: '2026', cap: 'A visit to an indoor vertical farm' },
      { slug: 'out-nchu-croc', alt: 'At National Chung Hsing University’s life-science museum, a professor explains at a specimen table while students in team shirts listen, seen from behind', y: '2026', cap: 'National Chung Hsing University gave the team the Bacillus subtilis strain its reactor ran on' },
      { slug: 'out-nchu-poster', alt: 'At a symposium, a student seen from behind points at a poster and explains it to two professors', y: '2026', cap: 'A poster at an international symposium at NCHU, by invitation' },
      { slug: 'igem22-tbri-visit', alt: 'On a visit to the banana research institute, the team photographed together on the lawn', y: '2022', cap: 'A day at the Taiwan Banana Research Institute' },
    ],
    wall: {
      h2: 'Where the teams went',
      p: 'The organisations the teams consulted, visited or worked with, 2021 to 2026.',
      groups: { uni: 'Universities and research institutes', biz: 'Companies and industry', gov: 'Government, hospitals and international bodies', school: 'Schools', ngo: 'Associations, foundations and media', igem: 'iGEM teams we worked with' },
      extra: [
        { g: 'uni', name: 'Tunghai University', yrs: ['2026'], cc: 'TW' },
        { g: 'uni', name: 'University of California, Berkeley', yrs: ['2021'], cc: 'US', logo: 'crests/berkeley.webp' },
        { g: 'uni', name: 'Boston University', yrs: ['2021'], cc: 'US' },
        { g: 'biz', name: 'Agriweather', yrs: ['2026'] },
        { g: 'biz', name: 'Owl Lab', yrs: ['2026'] },
        { g: 'gov', name: 'Bureau Français de Taipei', yrs: ['2026'], cc: 'TW' },
        { g: 'igem', name: 'TAS_Taipei', yrs: ['2021'], cc: 'TW' },
        { g: 'igem', name: 'ASIJ_Tokyo', yrs: ['2021'], cc: 'JP' },
      ],
      count: (n, c) => `${n} organisations in ${c} countries and regions`,
      note: 'Logos identify the organisations only. What was said each time, and what changed because of it, is on the “Outside the lab” page.',
      link: ['outreach', 'The record, year by year'],
    },
    exchange: {
      h2: 'How often, and where',
      p: n => `The ${n} exchanges the teams recorded one by one on their wikis, 2022 to 2026.`,
      years: 'Exchanges per year',
      cats: 'Who we talked with',
      map: 'Where they are',
      labels: { uni: 'Universities and research', biz: 'Companies and industry', school: 'Schools', ngo: 'Associations, foundations, media', igem: 'iGEM teams', people: 'Farmers and the public', gov: 'Government and international bodies' },
      unit: '', who: '',
      note: n26 => `A person or organisation met in several years counts once, and no individual is named. The bars count only exchanges that could be recorded one by one, so 2026 shows ${n26}, not the 31 people and organisations that year’s wiki prints. The map also includes the organisations met in 2021; that year’s exchanges were not recorded one by one, so it is not in the two bar charts.`,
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
