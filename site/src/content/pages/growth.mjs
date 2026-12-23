// 點・線・面（首頁 #portfolio）的照片。2026-12-23 業主：照片要一眼看出一個學生的特點和成長歷程；「面」用照片原本的顏色，要和諧，選片要全面（要有硬體）。
//   點：主角是一位學生的背影，在培養箱前接反應器的管線（業主 2026-12-23 指定）；旁邊四個圓是「探索與扎根」的四項基本功。
//   線：五個圓縮成線頭的珠子，線往上接到長期研究、期刊發表、學術競賽，最後是全隊站上國際競賽的頒獎台（業主指定的照片，螢幕上寫著 GEMS-Taiwan）。
//   面：四欄六列，格子一樣大、間距一樣，不加任何濾色；主角在左上、得獎在右下，各佔一大塊，其餘照顏色相近的排在一起：
//       第一列依年份 2021 到 2024；綠色（田間、蛋白質）與光照板排在主角右邊，白色的實驗照接到得獎的藍，木桌的課堂照在主角下面。
// 規則：學生只用背影、手或遠景；paper-title 裁掉期刊名稱（期刊名只在消息頁與 iGEM 頁出現）；iGEM 官方照片要標 © iGEM Foundation。
// role：dot（點，第一張是主角）、stop（線上的一站）、沒有的只在「面」出現。pos 是裁切時保留的位置。
// ar：線上那一站改用這個長寬比裁切（「面」照格子裁）。
const tiles = [
  { slug: 'grow-reactor-first', role: 'dot', pos: '50% 50%' },
  { slug: 'tube-pipette-hand', role: 'dot', pos: '50% 32%' },
  { slug: 'res-notebook-hands', role: 'dot', pos: '58% 40%' },
  { slug: 'protein-variant', role: 'dot', pos: '50% 50%' },
  { slug: 'small-class-table', role: 'dot', pos: '42% 60%' },
  { slug: 'cabinet-over-shoulder', role: 'stop', pos: '60% 50%' },
  { slug: 'paper-title', role: 'stop', pos: '0% 0%' },
  { slug: 'prog-calc-back', role: 'stop', pos: '50% 50%' },
  { slug: 'jam-winners-screen', role: 'stop', pos: '0% 25%', ar: 1.6 },
  { slug: 'igem21-class-talk', pos: '80% 50%' },
  { slug: 'tbri-plantlets', pos: '50% 50%' },
  { slug: 'igem23-beach-cleanup', pos: '50% 60%' },
  { slug: 'igem-grand-prize-brick', pos: '50% 50%' },
  { slug: 'field-okra-light', pos: '60% 50%' },
  { slug: 'lpa-first-light', pos: '88% 40%' },
];

// 「面」的格子：[欄, 列, 佔幾欄, 佔幾列]，從 0 算起。side 是電腦版（文字右邊，頂到底），phone 是平板與手機（文字下面）；
// phone 放不下的照片在那個寬度不出現。
const planes = {
  side: { cols: 4, rows: 6, at: {
    'igem21-class-talk': [0, 0], 'tbri-plantlets': [1, 0], 'igem23-beach-cleanup': [2, 0], 'igem-grand-prize-brick': [3, 0],
    'grow-reactor-first': [0, 1, 2, 3], 'field-okra-light': [2, 1], 'protein-variant': [2, 2], 'lpa-first-light': [3, 1, 1, 2],
    'cabinet-over-shoulder': [2, 3], 'tube-pipette-hand': [3, 3],
    'res-notebook-hands': [0, 4], 'prog-calc-back': [1, 4], 'small-class-table': [0, 5], 'paper-title': [1, 5],
    'jam-winners-screen': [2, 4, 2, 2],
  } },
  phone: { cols: 3, rows: 4, at: {
    'igem21-class-talk': [0, 0], 'igem23-beach-cleanup': [1, 0], 'igem-grand-prize-brick': [2, 0],
    'grow-reactor-first': [0, 1, 2, 2], 'lpa-first-light': [2, 1], 'field-okra-light': [2, 2],
    'cabinet-over-shoulder': [0, 3], 'jam-winners-screen': [1, 3, 2, 1],
  } },
};

// [alt, 圓或線上的一個詞]
const zh = {
  'grow-reactor-first': ['學生的背影：穿實驗衣、戴手套，在打開的培養箱前接好反應器的管線，瓶裡是黃色的菌液', '在反應器裡養菌'],
  'tube-pipette-hand': ['戴手套的手把藍色的液體吸進微量離心管，前面是一盒藍色的吸管尖', '實驗操作'],
  'res-notebook-hands': ['木桌上，學生在記錄本上寫字，只看得到手', '研究方法'],
  'protein-variant': ['2025 年隊伍設計的酵素變體結構，紅色標出要改動的位置', '數據科學'],
  'small-class-table': ['小教室裡，幾位學生圍著長桌上課，白板上畫著經濟學的供需曲線', '學科先修'],
  'cabinet-over-shoulder': ['從學生肩後看進生物安全櫃：戴手套的手用鑷子處理培養盤', '長期研究'],
  'paper-title': ['GEMS 學生發表的論文首頁，看得到標題與摘要開頭', '期刊發表'],
  'prog-calc-back': ['從身後看，學生坐在木桌前按計算機，手邊是寫著筆記的紙', '學術競賽'],
  'jam-winners-screen': ['2026 年巴黎 Grand Jamboree 的頒獎台，大螢幕寫著 Best Integrated Human Practices，高中組得主是 GEMS-Taiwan，隊伍站在台上', '國際競賽得獎'],
  'igem21-class-talk': ['2021 年，學生站在教室前面，對著投影片向同學講解'],
  'tbri-plantlets': ['2022 年參訪台灣香蕉研究所，層架上一排排的香蕉苗'],
  'igem23-beach-cleanup': ['2023 年淨灘，學生在海邊的遠景合照'],
  'igem-grand-prize-brick': ['2024 年 iGEM 總冠軍的積木獎座，雙手捧著'],
  'field-okra-light': ['陽光斜照的菜園裡，兩位學生走在齊腰的作物之間'],
  'lpa-first-light': ['學生做的光照裝置：一排排紅色與綠色的 LED 亮起，電線接到麵包板上'],
};
const en = {
  'grow-reactor-first': ['A student seen from behind in a lab coat and gloves, connecting the tubing of a bioreactor in an open incubator, a yellow culture in the bottle', 'Running a bioreactor'],
  'tube-pipette-hand': ['A gloved hand pipetting blue liquid into a small tube, a box of blue tips in front', 'Lab technique'],
  'res-notebook-hands': ['A student’s hands writing in a notebook on a wooden table', 'Research methods'],
  'protein-variant': ['The structure of an enzyme variant designed by the 2025 team, the changed positions in red', 'Data science'],
  'small-class-table': ['Students around a long table in a small classroom, economics curves drawn on the whiteboard', 'Advanced coursework'],
  'cabinet-over-shoulder': ['Over a student’s shoulder into the biosafety cabinet: gloved hands with tweezers at a plate', 'Research'],
  'paper-title': ['The first page of a paper published by GEMS students: its title and the start of the abstract', 'Publication'],
  'prog-calc-back': ['Seen from behind, a student at a wooden table uses a calculator beside a sheet of handwritten notes', 'Competitions'],
  'jam-winners-screen': ['The awards stage at the 2026 Grand Jamboree in Paris: the screen names GEMS-Taiwan the high school winner of Best Integrated Human Practices, the team on stage below', 'International awards'],
  'igem21-class-talk': ['A student at the front of a classroom in 2021, presenting to the class from slides'],
  'tbri-plantlets': ['Shelves of banana plantlets on a 2022 visit to the Taiwan Banana Research Institute'],
  'igem23-beach-cleanup': ['Students on the shore after a beach clean-up in 2023, from a distance'],
  'igem-grand-prize-brick': ['Two hands holding the 2024 iGEM Grand Prize brick'],
  'field-okra-light': ['Two students among waist-high crops in a sunlit vegetable garden'],
  'lpa-first-light': ['A light device built by students: rows of red and green LEDs lit, wired to a breadboard'],
};

const join = words => tiles.map(x => ({ ...x, alt: words[x.slug][0], word: words[x.slug][1] || '' }));

export default {
  zh: { tiles: join(zh), planes, stage: '2021 到 2026 年，GEMS 學生上課、做研究與參加比賽的照片' },
  en: { tiles: join(en), planes, stage: 'GEMS students in class, in research and at competitions, 2021 to 2026' },
};
