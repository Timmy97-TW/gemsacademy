// 實驗安全與研究倫理（/safety/）。2026-12-11 新增（提案 ops/scout/提案.md 的 S1）。
// 讀者有兩種：家長想知道「孩子碰細菌和基因改造安不安全」，學者想看這群高中生懂不懂規矩。
// 每一句的出處記在 ops/about/safety-來源.md（不進 git）：iGEM 官方的安全政策頁、各年隊伍自己的公開 wiki、本站已有內容。
// 這個檔案要守的規則：
// ・只寫原則與把關方式，不寫設備名稱、實驗室配置、操作流程（業主規則 1）。各年用的菌株名稱查得到，
//   但這裡只寫「常見的大腸桿菌」與風險等級，不列清單。
// ・不寫學生姓名。
// ・查不到來源的一律不寫：誰在 GEMS 的場地監督、師生比、保險、意外處理、家長同意書、場地的生物安全等級登記，
//   都還沒有來源，列在 ops/about/safety-來源.md 第四節等業主。
// ・2024 年沒有列：2026-12-11 用瀏覽器把該年 wiki 的頁面列過一遍（awards、description、engineering、hardware、
//   human-practices、Model），沒有安全專頁，其他頁也只有顧問提到生物安全這類一句話，不足以當成那一年的做法。
//   頁上用一句小字交代，不讓讀者以為是漏掉。
// ・2026 連的是該年的 Safety and Security 頁（原本誤連 human-practices，2026-12-11 改正）。
const RULES = 'https://responsibility.igem.org/safety-policies';
const YEARS = [
  ['2021', 'https://2021.igem.org/Team:KCIS_NewTaipei/Safety'],
  ['2022', 'https://2022.igem.wiki/gems-taiwan/safety'],
  ['2023', 'https://2023.igem.wiki/gems-taiwan/safety'],
  ['2025', 'https://2025.igem.wiki/gems-taiwan/safety-and-security'],
  ['2026', 'https://2026.igem.wiki/gems-taiwan/safety-and-security'],
];

export default {
  zh: {
    navLabel: '實驗安全與研究倫理',
    meta: {
      title: '實驗安全與研究倫理｜GEMS Academy',
      description: 'GEMS 的學生在大學的生物安全第一等級實驗室做實驗，遵守 iGEM 對每支隊伍訂的安全規定。這一頁寫競賽的規矩、歷年隊伍自己公開留下的做法，以及出去問人時怎麼對待對方的話。',
    },
    kicker: '實驗安全與研究倫理',
    h1: '孩子碰的是什麼，|規矩是誰訂的',
    lead: '這一頁只寫查得到的事：|競賽訂的規矩，|和歷年隊伍自己|公開寫下的做法。',
    alt: '穿實驗衣、戴手套的學生背對鏡頭，雙手捧著一盒透明培養盤，送進玻璃門的櫃子',
    rules: {
      id: 'rules',
      h2: '競賽訂的規矩',
      p: 'GEMS 的隊伍每年參加 iGEM。iGEM 對所有隊伍訂了安全規定，隊伍要在安全表單上具結遵守。',
      facts: [
        { k: '不帶出實驗室', v: '基因改造的生物不能放到實驗室外面。要把任何合成生物學的產物帶出實驗室，必須先向大會提出申請。' },
        { k: '不用在人身上', v: '不能拿人體做實驗，包括隊員自己。改造過的菌不可以直接接觸人。' },
        { k: '只用清單上有的', v: '用的生物與元件，要在大會事先核可的清單上，不在清單上的要先提出申請。風險等級分四級，數字越大越危險；第三、第四級的生物不能用，提出申請也不行。' },
        { k: '問卷與訪談', v: '問卷、訪談與公眾參與要遵守當地的法規與機構規定，隊伍要在安全表單上具結。' },
      ],
      link: '看 iGEM 的安全規定', linkUrl: RULES,
    },
    years: {
      id: 'records',  // 2026-12-11：原本是 years，撞到 site.css 給 iGEM 頁 #years 的兩倍螢幕高規則
      h2: '隊伍自己|留下的紀錄',
      p: '每一年的做法都寫在當年的公開 wiki 上，誰都查得到。以下是其中幾項。',
      rows: [
        { y: '2021', v: '在大學的生物安全第一等級實驗室做實驗，實驗室有專人監督。用的是實驗室常用的大腸桿菌品系，屬於風險等級第一級：這一級的生物不會讓健康的成年人生病。' },
        { y: '2022', v: '研究生與受過訓練的技術人員全程在場，實驗計畫先經指導老師審過。原本想做的一種植物病原菌，因為風險而放棄。' },
        { y: '2023', v: '隊員完成線上的安全訓練。為了不讓改造過的菌活在該在的地方以外，設計了自毀開關。' },
        { y: '2025', v: '隊員都簽了同意書，並完成兩個月的生物安全與實驗室安全訓練。' },
        { y: '2026', v: '因為生物安全的考量，把改造過的菌留在封閉的反應器裡。' },
      ],
      notes: ['實驗用過的菌，會先用高溫或藥劑殺死，才離開實驗室。', '2024 年沒有列在上面：那一年的 wiki 沒有安全專頁。'],
      yearsLabel: '各年的安全紀錄：', years: YEARS, yearAria: '年的安全紀錄（另開視窗）',
    },
    ethics: {
      id: 'ethics',
      h2: '走出實驗室|問人的時候',
      p: '學生每年都去問農民、業界與學者。對方的話怎麼被對待，這幾年的做法是下面三條。',
      facts: [
        { k: '姓名由您決定', v: '預設只寫到機構。要不要寫出姓名與職稱，由受訪的人自己決定。' },
        { k: '照片先問過', v: '照片與影像會先徵詢同意再使用。' },
        { k: '不中聽的也寫', v: '被問倒、被否定的意見一樣寫進公開紀錄，並寫出因此改了什麼。' },
      ],
      link: '看學生見了誰', href: 'outreach',
    },
    models: {
      h2: '安全本身，|也是學生做的研究',
      p: '2022 年的自毀開關模型、2023 年的生物安全模型，都是隊伍自己算出來的。',
      link: '看研究成果', href: 'works',
    },
    close: { h2: '安全上|還有想問的？', p: '見面時可以直接問，|知道的就說，|不知道的不猜。' },
  },

  en: {
    navLabel: 'Safety & research ethics',
    meta: {
      title: 'Safety & research ethics | GEMS Academy',
      description: 'GEMS students work in a Biosafety Level 1 university lab and follow the safety rules iGEM sets for every team. This page covers the competition rules, what each year’s team recorded in public, and how people they interview are treated.',
    },
    kicker: 'Safety & research ethics',
    h1: 'What students work with, and who sets the rules',
    lead: 'Only what can be checked: the rules the competition sets, and what each year’s team wrote down in public.',
    alt: 'A student in a lab coat and gloves, seen from behind, lifting a clear tray of plates into a glass-doored cabinet',
    rules: {
      id: 'rules',
      h2: 'The rules the competition sets',
      p: 'GEMS teams enter iGEM every year. iGEM sets safety rules for every team, and teams attest on a safety form that they followed them.',
      facts: [
        { k: 'Nothing leaves the lab', v: 'Genetically modified organisms may not be released outside the lab. Taking any product of synthetic biology out of the lab needs approval first.' },
        { k: 'Never tested on people', v: 'Testing a project on humans, the team members included, is prohibited. Bacteria the team has modified must never come into direct contact with people.' },
        { k: 'Only what is on the approved list', v: 'Organisms and parts must be on the list iGEM approves in advance, its White List; anything else needs approval first. Risk groups run from 1 to 4, and the higher the number the more dangerous; organisms in groups 3 and 4 are not allowed at all.' },
        { k: 'Surveys and interviews', v: 'Surveys, interviews and public engagement must follow local laws and institutional rules, and teams attest to this on the safety form.' },
      ],
      link: 'Read the iGEM safety policies', linkUrl: RULES,
    },
    years: {
      id: 'records',  // 2026-12-11：原本是 years，撞到 site.css 給 iGEM 頁 #years 的兩倍螢幕高規則
      h2: 'What each year’s team recorded',
      p: 'Every year’s practice is written on that year’s public wiki, where anyone can read it. A few of them:',
      rows: [
        { y: '2021', v: 'Work took place in a Biosafety Level 1 university lab under the supervision of lab staff, with E. coli strains common in laboratories. They are Risk Group 1: organisms in that group do not cause disease in healthy adults.' },
        { y: '2022', v: 'Graduate students and trained technicians were present throughout, and the instructors reviewed the plans. A plant pathogen the team had considered was dropped because of the hazard.' },
        { y: '2023', v: 'The team completed online safety training, and designed a kill switch so the modified bacteria would not survive outside the place they belong.' },
        { y: '2025', v: 'Every student member signed a consent form and completed two months of biosafety and lab safety training.' },
        { y: '2026', v: 'Out of biosafety concerns, the modified bacteria were kept inside a contained bioreactor.' },
      ],
      notes: ['Bacteria used in experiments are killed, by heat or chemical disinfection, before they leave the lab.', '2024 is not listed above: that year’s wiki has no safety page.'],
      yearsLabel: 'Each year’s safety record:', years: YEARS, yearAria: 'safety record (opens in a new window)',
    },
    ethics: {
      id: 'ethics',
      h2: 'When students go out and ask',
      p: 'Every year students go to farmers, industry and researchers. How what they say is handled comes down to three things.',
      facts: [
        { k: 'Your name is your call', v: 'By default only the institution is named. Whether a name and title appear is for the person to decide.' },
        { k: 'Photographs are asked for', v: 'Photographs and recordings are used only with consent.' },
        { k: 'The hard answers too', v: 'Objections and refusals go into the public record as well, along with what changed because of them.' },
      ],
      link: 'Who the students met', href: 'outreach',
    },
    models: {
      h2: 'Safety is research the students do',
      p: 'The kill switch model in 2022 and the biosafety model in 2023 were worked out by the teams themselves.',
      link: 'See the research', href: 'works',
    },
    close: { h2: 'More you want to ask about safety?', p: 'Ask us when we meet. We answer what we know and guess at nothing.' },
  },
};
