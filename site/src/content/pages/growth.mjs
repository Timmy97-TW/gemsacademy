// 點・線・面（首頁與研究頁的 #portfolio）的照片與日期。
// 日期取自照片原始檔名（tools/photos.json 的 src：20260517_…、W31 7_5-7_12/20260707_…、20260911 Symposium/…）。
// 「面」只標月份：巴黎觀眾席那張（202611170103_DSC02036）跨午夜、時區不明，日子不寫，月份確定是 11 月。
// 全站規則（2026-12-10）：不用以設備或實驗台配置為主體的照片，不用看得清楚課表、教材、白板規劃內容的照片
// （白板上畫系統設計那張因此不收）；學生的成果（培養盤、植株、海報、作品）可以。
// 首頁照片只用背影和手：看得到學生正臉的（圍著實驗桌的合照、舞台上的正面、低頭挑種子的側臉）都不收。
// 研討會那張用 poster-professor-2（教授的背影，海報作者列已模糊）；poster-backs 讀得出學生姓名、有學生正臉，全站停用。
// stop：一項研究的五個日期（線），第一個就是那一個點。順序就是日期順序。
// at／atm：「面」的格線位置 [欄, 列, 跨欄, 跨列]，at 是 4 欄 × 4 列（桌機、平板），atm 是 3 欄 × 5 列（手機）；
//          沒有 atm 的照片手機上不出現，沒有 at 的桌機上不出現。直幅照片給直的格子（反應器占 1×2），不硬切成橫的。cap：主角照片上的一行字。pos：裁切時保留的位置。
const tiles = [
  // 2026-12-10：「點」由使用者改選老師指導學生的照片（原本是 notebook-page）。這張是 6 月 28 日拍的，比下一張電泳（6 月 10 日）晚，
  // 仍排第一是因為它是「點」；線上不顯示日期，「面」的月份照它自己的日期寫 6 月。
  { slug: 'mentor-shows-plate', date: '2026-06-28', stop: true, at: [0, 0, 2, 2], atm: [0, 0, 2, 2], cap: true, pos: '45% 30%' },
  { slug: 'gel-bluelight', date: '2026-06-10', stop: true, at: [2, 0, 1, 1], atm: [2, 0, 1, 1], pos: '45% 75%' },
  { slug: 'cabinet-over-shoulder', date: '2026-07-07', stop: true, at: [3, 0, 1, 1], atm: [2, 1, 1, 1] },
  { slug: 'field-farmer-kneel', date: '2026-07-21', stop: true, at: [2, 1, 1, 1], atm: [0, 2, 1, 1], pos: '85% 50%' },
  { slug: 'seedling-plate', date: '2026-08-14', at: [3, 1, 1, 1], atm: [1, 2, 1, 1] },
  { slug: 'plant-stakes', date: '2026-08-22', atm: [2, 2, 1, 1], pos: '50% 85%' },
  { slug: 'poster-professor-2', date: '2026-09-11', stop: true, at: [0, 2, 1, 1], atm: [0, 3, 1, 1], pos: '50% 38%' },
  { slug: 'booth-explain-backs', date: '2026-11-14', at: [0, 3, 1, 1], atm: [0, 4, 1, 1], pos: '30% 50%' },
  { slug: 'reactor-booth', date: '2026-11-14', at: [1, 2, 1, 2] },
  { slug: 'jam-cheer-backs', date: '2026-11-17', at: [2, 2, 2, 2], atm: [1, 3, 2, 2], cap: true, pos: '25% 50%' },
];

// [alt, 線上的一個詞或主角照片上的一行字]
const zh = {
  'mentor-shows-plate': ['實驗室裡，老師舉起培養盒，教背對鏡頭的學生怎麼看裡面的植株', '老師帶', '老師帶著看結果'],
  'gel-bluelight': ['藍光下的電泳膠，戴手套的手在旁邊', '電泳'],
  'cabinet-over-shoulder': ['從學生肩後看進生物安全櫃：戴手套的手用鑷子處理培養盤', '動手'],
  'field-farmer-kneel': ['農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看', '問農民'],
  'seedling-plate': ['方形培養盤裡長滿黃綠色的阿拉伯芥幼苗'],
  'plant-stakes': ['兩隻手為開花的阿拉伯芥綁上竹籤支架'],
  'poster-professor-2': ['研討會上，一位教授托著下巴細讀學生的研究海報，從身後拍', '報告'],
  'booth-explain-backs': ['Grand Jamboree 攤位上，戴斗笠的學生背對鏡頭，在螢幕前向圍著的人解說'],
  'reactor-booth': ['Grand Jamboree 攤位上，學生做的生物反應器發著綠光'],
  'jam-cheer-backs': ['Grand Jamboree 觀眾席裡，穿隊服的團隊站起來高舉雙手，背對鏡頭', '', '巴黎 Grand Jamboree'],
};

const en = {
  'mentor-shows-plate': ['In the lab, a mentor holding up a culture box and showing a student, seen from behind, how to read the plants', 'Mentor', 'Reading results with a mentor'],
  'gel-bluelight': ['A gel under blue light, a gloved hand beside it', 'Gel'],
  'cabinet-over-shoulder': ['Over a student’s shoulder into the biosafety cabinet: gloved hands with tweezers at a plate', 'Bench'],
  'field-farmer-kneel': ['A farmer kneeling at the edge of a field, pointing at seedlings, two students crouched beside her', 'Farm'],
  'seedling-plate': ['A square plate full of yellow-green Arabidopsis seedlings'],
  'plant-stakes': ['Two hands staking a flowering Arabidopsis plant'],
  'poster-professor-2': ['At the symposium, a professor reading the students’ research poster, chin in hand, seen from behind', 'Poster'],
  'booth-explain-backs': ['At the Grand Jamboree booth, a student in a bamboo hat, seen from behind, explaining at the screen to a ring of visitors'],
  'reactor-booth': ['The students’ bioreactor glowing green at the Grand Jamboree booth'],
  'jam-cheer-backs': ['The team in the Grand Jamboree audience, on their feet with arms raised, seen from behind', '', 'Grand Jamboree, Paris'],
};

// 2026-12-11（polish 巡檢第 2 條，manager 派工）：「面」不再切成等大的格子，每張照片照自己的比例拼起來，不裁切。
// wall／wallm 是拼法：'H' 是一列（同高，寬度照比例），'V' 是一欄（同寬，高度照比例），葉子是照片。位置和 at／atm 一樣
// （主角照片在左上與右下、研究的五張在原來的位置），只是格子大小照照片比例算。wall 給桌機與平板，wallm 給手機。
// 照片、順序與段落都沒有變；整面牆放在原本那面格子牆的範圍裡（太高就整面等比縮小、左右置中），所以段落高度不變。
// at／atm 仍決定哪張照片在哪種螢幕出現（沒有 at 的桌機不出現，沒有 atm 的手機不出現）。
const wall = ['V',
  ['H', 'mentor-shows-plate', ['V', ['H', 'gel-bluelight', 'cabinet-over-shoulder'], ['H', 'field-farmer-kneel', 'seedling-plate']]],
  ['H', ['V', 'poster-professor-2', 'booth-explain-backs'], 'reactor-booth', 'jam-cheer-backs'],
];
const wallm = ['V',
  ['H', 'mentor-shows-plate', ['V', 'gel-bluelight', 'cabinet-over-shoulder']],
  ['H', 'field-farmer-kneel', 'seedling-plate', 'plant-stakes'],
  ['H', ['V', 'poster-professor-2', 'booth-explain-backs'], 'jam-cheer-backs'],
];

const join = words => tiles.map(x => ({ ...x, alt: words[x.slug][0], stop: x.stop ? words[x.slug][1] : '', cap: x.cap ? words[x.slug][2] : '' }));

export default {
  zh: {
    tiles: join(zh), wall, wallm,
    stage: '2026 年 5 月到 11 月的照片，依日期排列',
    // {n} is the number of dates the stage shows at that step
    legend: ['一個日期', '一項研究，{n} 個日期', '一整年'],
    key: '同一項研究',
    month: m => `${m} 月`,
  },
  en: {
    tiles: join(en), wall, wallm,
    stage: 'Photographs from May to November 2026, in date order',
    legend: ['One date', 'One study, {n} dates', 'One year'],
    key: 'The same study',
    month: m => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1],
  },
};
