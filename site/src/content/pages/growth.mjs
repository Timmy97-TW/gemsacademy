// 點・線・面（首頁與研究頁的 #portfolio）的照片與日期。
// 日期取自照片原始檔名（tools/photos.json 的 src：20260517_…、W31 7_5-7_12/20260707_…、20260911 Symposium/…），
// 只收檔名裡有完整年月日、且與所在週資料夾一致的照片。巴黎的兩張取 Booth days 資料夾（11-14）與相機檔名
// （202611152147_DSC01635）；觀眾席那張（202611170014）跨午夜、時區不明，不收。
// stop：一項研究的五個日期（線），第一個就是那一個點。順序就是日期順序。
const tiles = [
  { slug: 'lab-mentor-cabinet', date: '2026-04-06' },
  { slug: 'lab-team-gel', date: '2026-05-09' },
  { slug: 'notebook-page', date: '2026-05-17', stop: true },
  { slug: 'whiteboard-system', date: '2026-05-18', stop: true },
  { slug: 'pair-laptop-backs', date: '2026-05-28' },
  { slug: 'plate-photo-box', date: '2026-05-31' },
  { slug: 'gel-bluelight', date: '2026-06-10' },
  { slug: 'notes-bigscreen', date: '2026-07-02' },
  { slug: 'cabinet-over-shoulder', date: '2026-07-07', stop: true },
  { slug: 'field-farmer-kneel', date: '2026-07-21', stop: true },
  { slug: 'reactor-whiteboard', date: '2026-08-08' },
  { slug: 'plate-two-heads', date: '2026-08-09' },
  { slug: 'seedling-plate', date: '2026-08-14' },
  { slug: 'plant-stakes', date: '2026-08-22' },
  { slug: 'poster-backs', date: '2026-09-11', stop: true },
  { slug: 'labcoats-wall', date: '2026-09-12' },
  { slug: 'cabinet-pipette-back', date: '2026-09-29' },
  { slug: 'seedling-rack', date: '2026-10-16' },
  { slug: 'reactor-booth', date: '2026-11-14' },
  { slug: 'jam-stage-talk', date: '2026-11-15' },
];

const zh = {
  'lab-mentor-cabinet': ['指導老師在生物安全櫃前向一群學生講解'],
  'lab-team-gel': ['十位學生圍著實驗桌做電泳實驗'],
  'notebook-page': ['一隻手拿筆，在寫滿的方格實驗記錄本上繼續寫', '記錄'],
  'whiteboard-system': ['兩位學生在白板上畫滿系統設計與研究流程', '設計'],
  'pair-laptop-backs': ['兩位學生的背影，一人拿著零件，一人看筆電上的程式'],
  'plate-photo-box': ['一隻手拿手機，在攝影箱上方拍培養盤'],
  'gel-bluelight': ['藍光箱上的電泳膠，戴手套的手在旁邊'],
  'notes-bigscreen': ['學生與老師的背影，一起看大螢幕上的手寫筆記'],
  'cabinet-over-shoulder': ['從學生肩後看進生物安全櫃：戴手套的手用鑷子處理培養盤', '動手'],
  'field-farmer-kneel': ['農民跪在田邊指著土裡的幼苗，兩位學生蹲在一旁看', '問農民'],
  'reactor-whiteboard': ['組裝完成的生物反應器、光度計，和顯示生長曲線的筆電'],
  'plate-two-heads': ['兩位學生低頭在同一個培養盤上挑種子'],
  'seedling-plate': ['方形培養盤裡長滿黃綠色的阿拉伯芥幼苗'],
  'plant-stakes': ['兩隻手為開花的阿拉伯芥綁上竹籤支架'],
  'poster-backs': ['三位學生的背影站在研究海報前，一人指著圖表', '報告'],
  'labcoats-wall': ['牆上掛著一排實驗衣，有些寫著字'],
  'cabinet-pipette-back': ['學生在生物安全櫃裡用微量吸管操作，從身後拍'],
  'seedling-rack': ['藍色育苗架上一排排阿拉伯芥幼苗'],
  'reactor-booth': ['Grand Jamboree 攤位上，學生做的生物反應器發著綠光'],
  'jam-stage-talk': ['團隊在 Grand Jamboree 的舞台上報告，螢幕上是生物反應器'],
};

const en = {
  'lab-mentor-cabinet': ['A mentor explaining the biosafety cabinet to a group of students'],
  'lab-team-gel': ['Ten students around a bench, running a gel'],
  'notebook-page': ['A hand with a pen, writing on a full page of a squared lab notebook', 'Notes'],
  'whiteboard-system': ['Two students filling a whiteboard with a system design and the steps of the study', 'Design'],
  'pair-laptop-backs': ['Two students from behind, one holding a part, one reading code on a laptop'],
  'plate-photo-box': ['A phone held over a photo box, photographing a plate'],
  'gel-bluelight': ['A gel on a blue-light box, a gloved hand beside it'],
  'notes-bigscreen': ['A student and a teacher from behind, reading handwritten notes on a big screen'],
  'cabinet-over-shoulder': ['Over a student’s shoulder into the biosafety cabinet: gloved hands with tweezers at a plate', 'Bench'],
  'field-farmer-kneel': ['A farmer kneeling at the edge of a field, pointing at seedlings, two students crouched beside her', 'Farm'],
  'reactor-whiteboard': ['The assembled bioreactor, a photometer and a laptop showing a growth curve'],
  'plate-two-heads': ['Two students bent over one plate, picking seeds'],
  'seedling-plate': ['A square plate full of yellow-green Arabidopsis seedlings'],
  'plant-stakes': ['Two hands staking a flowering Arabidopsis plant'],
  'poster-backs': ['Three students from behind at their research poster, one pointing at a chart', 'Poster'],
  'labcoats-wall': ['A row of lab coats on the wall, some written on'],
  'cabinet-pipette-back': ['A student pipetting in the biosafety cabinet, seen from behind'],
  'seedling-rack': ['Rows of Arabidopsis seedlings on a blue rack'],
  'reactor-booth': ['The students’ bioreactor glowing green at the Grand Jamboree booth'],
  'jam-stage-talk': ['The team presenting on the Grand Jamboree stage, the bioreactor on the screen'],
};

const join = words => tiles.map(x => ({ ...x, alt: words[x.slug][0], stop: x.stop ? words[x.slug][1] : '' }));

export default {
  zh: {
    tiles: join(zh),
    stage: '2026 年 4 月到 11 月的照片，依日期排列',
    // {n} is the number of dates the stage shows at that step
    legend: ['一個日期', '一項研究，{n} 個日期', '一整年，{n} 個日期'],
  },
  en: {
    tiles: join(en),
    stage: 'Photographs from April to November 2026, in date order',
    legend: ['One date', 'One study, {n} dates', 'One year, {n} dates'],
  },
};
