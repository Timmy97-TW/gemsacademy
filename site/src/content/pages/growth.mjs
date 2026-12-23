// 點・線・面（首頁 #portfolio）的照片。2026-12-23 業主：照片要一眼看出一個學生的特點和成長歷程；「面」要和諧，不要凌亂。
//   點：主角是一位學生，把整份步驟抄在實驗衣背上；旁邊四個圓是「探索與扎根」的四項基本功，實驗操作那張是同一件實驗衣的袖子。
//   線：五個圓縮成線頭的珠子，線往上接到長期研究、期刊發表、學科競賽、iGEM。數據科學的酵素變體就是那篇論文的題目。
//   面：四欄五列的格子，格子一樣大、間距一樣；第一列依年份 2021、2022、2023、2024，2025 接在第二列右邊。
//       key 的兩張（主角與 iGEM）保留原色，其餘統一成同一個青綠色調，由顏色分出主次。
// 規則：學生只用背影、手或遠景；paper-title 裁掉期刊名稱（期刊名只在消息頁與 iGEM 頁出現）；iGEM 官方照片要標 © iGEM Foundation。
// role：dot（點，第一張是主角）、stop（線上的一站）、沒有的只在「面」出現。pos 是裁切時保留的位置。
const tiles = [
  { slug: 'coat-protocol', role: 'dot', key: true, pos: '50% 48%' },
  { slug: 'coat-sleeve-pipette', role: 'dot', pos: '9% 50%' },
  { slug: 'res-notebook-hands', role: 'dot', pos: '58% 40%' },
  { slug: 'protein-variant', role: 'dot', pos: '50% 50%' },
  { slug: 'small-class-table', role: 'dot', pos: '42% 40%' },
  { slug: 'cabinet-over-shoulder', role: 'stop', pos: '60% 50%' },
  { slug: 'paper-title', role: 'stop', pos: '0% 0%' },
  { slug: 'prog-calc-back', role: 'stop', pos: '50% 50%' },
  { slug: 'jam-cheer-backs', role: 'stop', key: true, pos: '40% 60%' },
  { slug: 'igem21-gel', pos: '50% 50%' },
  { slug: 'tbri-plantlets', pos: '50% 50%' },
  { slug: 'igem23-beach-cleanup', pos: '50% 60%' },
  { slug: 'igem-grand-prize-brick', pos: '50% 50%' },
  { slug: 'igem25-clothes', pos: '50% 60%' },
];

// 「面」的格子：[欄, 列, 佔幾欄, 佔幾列]，從 0 算起。side 是電腦版（文字右邊，頂到底），phone 是平板與手機（文字下面）；
// phone 放不下的照片在那個寬度不出現。
const planes = {
  side: { cols: 4, rows: 5, at: {
    'igem21-gel': [0, 0], 'tbri-plantlets': [1, 0], 'igem23-beach-cleanup': [2, 0], 'igem-grand-prize-brick': [3, 0],
    'coat-protocol': [0, 1, 2, 3], 'protein-variant': [2, 1], 'igem25-clothes': [3, 1],
    'coat-sleeve-pipette': [2, 2], 'res-notebook-hands': [2, 3], 'jam-cheer-backs': [3, 2, 1, 2],
    'small-class-table': [0, 4], 'cabinet-over-shoulder': [1, 4], 'paper-title': [2, 4], 'prog-calc-back': [3, 4],
  } },
  phone: { cols: 3, rows: 4, at: {
    'igem21-gel': [0, 0], 'igem23-beach-cleanup': [1, 0], 'igem-grand-prize-brick': [2, 0],
    'coat-protocol': [0, 1, 2, 2], 'jam-cheer-backs': [2, 1, 1, 2],
    'protein-variant': [0, 3], 'cabinet-over-shoulder': [1, 3], 'igem25-clothes': [2, 3],
  } },
};

// [alt, 圓或線上的一個詞]
const zh = {
  'coat-protocol': ['學生的背影，白色實驗衣背後手寫著一整份質體萃取步驟', '把步驟抄在實驗衣上'],
  'coat-sleeve-pipette': ['戴手套的手拿微量吸管，實驗衣袖子上有手畫的太陽和手寫的步驟', '實驗操作'],
  'res-notebook-hands': ['木桌上，學生在記錄本上寫字，只看得到手', '研究方法'],
  'protein-variant': ['2025 年隊伍設計的酵素變體結構，紅色標出要改動的位置', '數據科學'],
  'small-class-table': ['小教室裡，幾位學生圍著長桌上課，白板上畫著經濟學的供需曲線', '學科先修'],
  'cabinet-over-shoulder': ['從學生肩後看進生物安全櫃：戴手套的手用鑷子處理培養盤', '長期研究'],
  'paper-title': ['GEMS 學生發表的論文首頁，看得到標題與摘要開頭', '期刊發表'],
  'prog-calc-back': ['從身後看，學生坐在木桌前按計算機，手邊是寫著筆記的紙', '學術競賽'],
  'jam-cheer-backs': ['巴黎 Grand Jamboree 觀眾席裡，穿隊服的團隊站起來高舉雙手，背對鏡頭', 'iGEM'],
  'igem21-gel': ['2021 年的電泳膠，黃光下排著一道道條帶'],
  'tbri-plantlets': ['2022 年參訪台灣香蕉研究所，層架上一排排的香蕉苗'],
  'igem23-beach-cleanup': ['2023 年淨灘，學生在海邊的遠景合照'],
  'igem-grand-prize-brick': ['2024 年 iGEM 總冠軍的積木獎座，雙手捧著'],
  'igem25-clothes': ['2025 年，學生背對鏡頭站在堆成山的舊衣前'],
};
const en = {
  'coat-protocol': ['A student seen from behind, a full plasmid extraction protocol handwritten on the back of the lab coat', 'A protocol on the coat'],
  'coat-sleeve-pipette': ['Gloved hands with a pipette, the coat sleeve covered in a hand-drawn sun and handwritten steps', 'Lab technique'],
  'res-notebook-hands': ['A student’s hands writing in a notebook on a wooden table', 'Research methods'],
  'protein-variant': ['The structure of an enzyme variant designed by the 2025 team, the changed positions in red', 'Data science'],
  'small-class-table': ['Students around a long table in a small classroom, economics curves drawn on the whiteboard', 'Advanced coursework'],
  'cabinet-over-shoulder': ['Over a student’s shoulder into the biosafety cabinet: gloved hands with tweezers at a plate', 'Research'],
  'paper-title': ['The first page of a paper published by GEMS students: its title and the start of the abstract', 'Publication'],
  'prog-calc-back': ['Seen from behind, a student at a wooden table uses a calculator beside a sheet of handwritten notes', 'Competitions'],
  'jam-cheer-backs': ['The team in the Grand Jamboree audience in Paris, on their feet with arms raised, seen from behind', 'iGEM'],
  'igem21-gel': ['A gel from 2021, its bands in amber light'],
  'tbri-plantlets': ['Shelves of banana plantlets on a 2022 visit to the Taiwan Banana Research Institute'],
  'igem23-beach-cleanup': ['Students on the shore after a beach clean-up in 2023, from a distance'],
  'igem-grand-prize-brick': ['Two hands holding the 2024 iGEM Grand Prize brick'],
  'igem25-clothes': ['A student, seen from behind, in front of a mountain of used clothes in 2025'],
};

const join = words => tiles.map(x => ({ ...x, alt: words[x.slug][0], word: words[x.slug][1] || '' }));

export default {
  zh: { tiles: join(zh), planes, stage: '2021 到 2026 年，GEMS 學生上課、做研究與參加比賽的照片' },
  en: { tiles: join(en), planes, stage: 'GEMS students in class, in research and at competitions, 2021 to 2026' },
};
