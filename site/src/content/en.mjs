// English copy. Voice: a teacher's letter. Report what students did, with dates; no superlatives
// except the award names themselves.
import programs from './pages/programs.mjs';

const cols = programs.en.groups.map(g => ({ id: g.hash ? '' : g.href, href: g.href, hash: g.hash, title: g.title, line: g.line, items: g.items.map(i => ({ label: i.label, grades: i.grades })) }));

export default {
  cta: 'Book a consultation',
  ctaShort: 'Book', // the nav's button on a 320px phone, where the whole label would push the menu button off the screen
  meta: {
    title: 'GEMS Academy: a student science research incubator in Neihu, Taipei',
    description: 'GEMS Academy in Neihu, Taipei: G5–G12 students from different schools do real research in our own biology lab. Three High School awards at iGEM 2026.',
  },
  nav: {
    skip: 'Skip to content', aria: 'Main', menu: 'Menu',
    // the owner's menu (2026-12-10): About opens two pages; Programs opens the four groups of the flyer
    contact: 'Contact us', contactShort: 'Contact', courses: 'Tests & subjects', home: 'Home',
    items: [
      { href: 'about', label: 'About', cols: [
        { id: 'about', href: 'about', title: 'GEMS', line: 'What we believe, and our founder.' },
        { id: 'team', href: 'about/team', title: 'Research team', line: 'The teachers who lead research, and the staff here every day.' },
      ] },
      { href: 'programs', label: 'Programs', cols },
      { href: 'igem', label: 'iGEM' },
      { href: 'research', label: 'Research' },
      { href: 'news', label: 'News' },
      { href: 'blog', label: 'Blog' },
    ],
  },
  a11y: { pause: 'Pause the photographs', play: 'Play the photographs' },
  hero: {
    kicker: 'Neihu, Taipei · nearly ten years',
    record: { date: '2026.11', label: 'iGEM Grand Jamboree, Paris: three High School awards' },
    h1: 'A science research incubator for G5\u2060–\u2060G12 students', // word joiners: the grade range never breaks at its dash,
    lead: 'Students from different schools do real research together in our own biology lab, and present it outside GEMS.',
    alt: 'Three students in lab coats working together with beakers at the lab bench',
    altWide: 'Ten students around the bench running a gel, the steps on the screen',
    float: { label: 'iGEM competition, Paris 2026', title: 'Three High School awards' },
    stripLabel: 'The lab, the field and the presentations at GEMS',
    strip: [
      { slug: 'write-whiteboard', alt: 'A hand writing on a whiteboard with a marker' },
      { slug: 'pipette-hands', alt: 'A gloved hand with a micropipette putting a sample on a test strip' },
      { slug: 'lightplate-glow', alt: 'The light plate inside the incubator, its tubes glowing green and red' },
      { slug: 'incubator-two-backs', alt: 'Two students in lab coats, seen from behind, reaching together for tubes glowing green' },
      { slug: 'seedling-roots', alt: 'A gloved hand lifting a long-rooted seedling with tweezers' },
      { slug: 'field-line-walk', alt: 'Students in team shirts walking in a line along a field path, seen from behind' },
      { slug: 'bench-rig-laptop', alt: 'A reactor and wiring the students built on a wooden desk, a laptop showing its readings' },
      { slug: 'reactor-incubator', alt: 'The bioreactor prototype wired up inside an incubator, a peristaltic pump on top' },
      { slug: 'bench-tubes', alt: 'A small centrifuge, a row of hand-labelled tubes and a micropipette on the bench' },
      { slug: 'plates-colonies', alt: 'Two plates of colonies on a black bench, hand-labelled on the lids' },
      { slug: 'plant-stakes', alt: 'Two hands staking a flowering potted plant' },
      { slug: 'trophies-table', alt: 'Three iGEM 2026 trophies on a table' },
    ],
  },
  programmes: {
    h2: 'Four groups of programs',
    p: 'Research is the centre; we look after lab skills, competitions and tests too.',
    link: 'See every program and its grades',
    rows: [
      { key: 'research', name: 'Research & projects', line: 'iGEM, Innovation Project, research methods and Data Science, through to journal publication.', photo: 'whiteboard-system', alt: 'A whiteboard covered in system design and research workflow' },
      { key: 'lab', name: 'Lab courses', line: 'In our own biology lab: learn the methods first.', photo: 'cabinet-over-shoulder', alt: 'Over a student\'s shoulder into the biosafety cabinet: gloved hands working on a plate with tweezers' },
      { key: 'clubs', name: 'Academic competitions', line: 'GEMS Clubs: biology, chemistry, physics, math, humanities, economics, one subject in depth.', photo: 'notebook-page', alt: 'A hand writing in a full grid-paper notebook' },
      { key: 'tests', name: 'Tests & school subjects', line: 'AP / IB / IGCSE, SAT, TOEFL, IELTS, SSAT, and schoolwork.', photo: 'classroom-lecture', alt: 'Students in class seen from behind, wooden desks and a plant by the window' },
    ],
  },
  lab: {
    h2: 'Our own biology lab in Neihu',
    p: 'Students from different schools work at the lab bench together, with a mentor beside them.',
    photos: [
      { slug: 'cabinet-pipette-back', alt: 'Seen from behind, a student pipetting inside the biosafety cabinet' },
      { slug: 'notebook-bluelight', alt: 'A student marking a sample over a blue-light box, a full lab notebook in front' },
      { slug: 'tubing-hands', alt: 'Gloved hands fitting tubing above a measuring cylinder' },
    ],
  },
  field: {
    h2: 'Field research with farmers',
    p: 'Students walk the fields, sit in a farmer’s kitchen, and visit research and government institutions. Listening is research too.',
    p2: 'After one round, a student knows whether they like the bench, the code, or talking with farmers.',
    photo: 'field-farmer-kneel',
    alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside her',
  },
  proof: {
    h2: 'Three trophies from Paris, 2026',
    p: 'iGEM is the international synthetic biology competition that began at MIT. Teams present their work at its Grand Jamboree each year.',
    ledger: [
      { date: '2026.09', title: 'Academic symposium', note: 'Research poster, presented to professors' },
      { date: '2026.11', title: 'iGEM Grand Jamboree, Paris', note: 'Three High School awards', awards: [['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']] },
    ],
    awards: [['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']],
    verify: 'Check on the official iGEM site',
    photos: [
      { slug: 'reactor-booth', alt: 'The students’ bioreactor glowing green at their Grand Jamboree booth' },
      { slug: 'trophies-table', alt: 'Three iGEM 2026 trophies on a table' },
      { slug: 'jam-audience-blue', alt: 'The Grand Jamboree audience from behind, students in team shirts watching the stage' },
    ],
  },
  portfolio: {
    link: 'Start with a first experiment',
    h2: 'One portfolio per student',
    p: 'We record each student’s growth: a dot, then a line, then a plane.',
    steps: [
      { mark: 'Dot', h3: 'One lab experiment', p: 'One experiment, one page of notes, written down that day.', note: 'In a lab coat, following the protocol, with a teacher beside them.' },
      { mark: 'Line', h3: 'One research study', p: 'Results link up into one study, on one poster.', note: 'From a design drawn on a whiteboard in May to a poster at a symposium in September.' },
      { mark: 'Plane', h3: 'A year of research', p: 'A year of experiments, talks and competitions: the student’s own portfolio.', note: 'April to November: the lab, the field, a symposium, then the stage in Paris. Every photograph carries its date.' },
    ],
  },
  faq: {
    h2: 'Questions parents ask',
    p: 'Anything not listed here, ask us at the consultation.',
    items: [
      { q: 'Is GEMS a cram school?', a: 'Not a traditional one. We teach subjects and tests, but lab research is the centre.' },
      { q: 'New to lab work. Is that fine?', a: 'Yes. Choose “Not sure, please advise” and we find a starting point together.' },
      { q: 'Do schools and grades mix in one research project?', a: 'Yes. Students in grades 5 to 12, from different schools, work on the same research.' },
      { q: 'Where are the programme details and fees?', a: 'Fees and times depend on programme and grade; we go through all of it at the consultation.' },
    ],
  },
  door: {
    h2: 'How a consultation works',
    p: 'Tell us a little about your child, and our first conversation can start right where it matters.',
    steps: ['Fill in a short form.', 'We prepare by grade and programme, then set a time.', 'We talk, then you decide.'],
    formTitle: 'Start with two questions',
    next: 'Continue',
    note: 'About three minutes. If you stop halfway, your answers wait for you.',
    photo: 'window-monstera',
    alt: 'A monstera by the classroom window, city buildings outside',
  },
  close: {
    h2: 'Every child is a gem, polished layer by layer',
    p: 'Not sure yet is fine. Start with what your child likes now.',
  },
  footer: {
    lede: 'A student science research incubator in Neihu, Taipei',
    site: 'Site', contact: 'Contact', more: 'More', privacy: 'Privacy',
    share: 'Share on LINE', motto: 'Vision · Passion · Mission',
  },

  // ───────────── the iGEM years (/en/igem/) ─────────────
  // Facts come from the teams' own public wikis, 2021-2026 (each year's row links to its page).
  igem: {
    meta: {
      title: 'iGEM 2021–2026: six years at GEMS Academy',
      description: 'From crop stress in 2026 back to vitamin D in 2021: GEMS students build a team every year, pick a real problem and work on it for a year, writing all of it up as a public wiki. Three High School awards in 2026.',
    },
    navLabel: 'iGEM',
    hero: {
      kicker: 'GEMS Academy, 2021–2026',
      h1: 'Six years of iGEM, six problems',
      lead: 'Each year a team of students picks one problem they care about. They work on it for a year: reading, designing, running the lab, talking to the people it affects, and presenting it in the end.',
      alt: 'In the Grand Jamboree audience, students in team shirts on their feet, arms up, backs to the camera',
      record: { date: '2026.11', label: 'Grand Jamboree, Paris: three High School awards' },
    },
    what: {
      h2: 'What iGEM is',
      p: 'The international synthetic biology competition that began at MIT. A team spends a year designing a biological system. The design, the data, the failures and the fixes go into a public wiki, and the team presents it at the Grand Jamboree.',
      p2: 'Every one of those wikis is still online; the links below go straight to the pages the students wrote.',
      alt: 'The main hall of the iGEM venue in Paris, empty',
      facts: [
        { k: 'A whole year', v: 'From picking the question to the stage, a team goes through one full research cycle.' },
        { k: 'In the open', v: 'The design, the data and the corrections are all in the wiki, for anyone to read.' },
        { k: 'High School', v: 'The 2021 team entered as KCIS_NewTaipei; from 2022 the team has entered as GEMS-Taiwan.' },
      ],
    },
    qLabel: 'Problem',
    dLabel: 'What they built',
    now: {
      year: '2026', team: 'GEMS-Taiwan',
      h2: '2026: ReLEAF',
      q: 'Heat and salt hurt a crop before the damage shows. A small farm is the least able to catch it early, or to pay for a biological product.',
      d: 'Bacteria under a green-light switch secrete an enzyme that lowers the plant’s stress signal. The bacteria stay inside a hollow-fibre reactor and only the protectant flows out. Sensors in the field and a model decide the dose for the day. The design was rebuilt after visiting farms and holding a public forum.',
      tags: ['optogenetic switch', 'ACC deaminase', 'perfusion bioreactor', 'field sensors'],
      link: 'Read the 2026 wiki',
      url: 'https://2026.igem.wiki/gems-taiwan/description',
      photos: [
        { slug: 'field-line-walk', alt: 'Students in ReLEAF team shirts walking in a line along a field path, seen from behind' },
        { slug: 'bench-rig-laptop', alt: 'A reactor and wiring the students built on a wooden desk, a laptop showing its readings' },
        { slug: 'seedling-transplant', alt: 'Two hands moving a seedling into a hydroponic box with tweezers, seedlings laid out from small to large' },
      ],
    },
    awards: {
      h2: 'Three awards in Paris',
      p: 'The sixth team took three awards in the High School section of the Grand Jamboree: measurement, hardware, and the one for tying the research to the people it is for.',
      list: [['Best Measurement', ''], ['Best Hardware', ''], ['Best Integrated Human Practices', '']],
      date: '2026.11',
      photos: [
        { slug: 'reactor-booth', alt: 'The students’ bioreactor glowing green at their Grand Jamboree booth' },
        { slug: 'trophies-table', alt: 'Three iGEM 2026 trophies on a table' },
        { slug: 'jam-audience-blue', alt: 'The Grand Jamboree audience from behind, students in team shirts watching the stage' },
      ],
    },
    years: {
      h2: 'And five years before that',
      p: 'The students picked every one of these — the problem of that year, and what they built for it.',
      link: 'Read the wiki',
      note: 'Each year’s photographs are on that year’s wiki.',
      items: [
        {
          year: '2025', team: 'GEMS-Taiwan', name: 'Recycling blended textiles',
          q: 'Clothes blend cotton and polyester; recycling cannot handle the mix.',
          d: 'Engineered enzymes cut the polyester, three of six faster than the original; cellulases take the cotton.',
          tags: ['PET-degrading enzyme', 'cellulases', 'blended textiles'],
          url: 'https://2025.igem.wiki/gems-taiwan/description',
        },
        {
          year: '2024', team: 'GEMS-Taiwan', name: 'The dengue mosquito',
          q: 'Dengue control leans on insecticides the mosquitoes have evolved resistance to.',
          d: 'Aimed at the mosquito’s life cycle: larvicidal proteins, a beetroot-peel attractant, a sticky egg trap.',
          tags: ['larvicidal proteins', 'beetroot-peel attractant', 'sticky ovitrap'],
          url: 'https://2024.igem.wiki/gems-taiwan/',
        },
        {
          year: '2023', team: 'GEMS-Taiwan', name: 'Probiotics for coral',
          q: 'Bleaching outruns reef restoration, and probiotics will not stay on coral.',
          d: 'A biofilm glues the probiotics into the coral’s mucus, times itself out, and an underwater sprayer delivers them.',
          tags: ['coral probiotics', 'biofilm', 'kill switch', 'underwater hardware'],
          url: 'https://2023.igem.wiki/gems-taiwan/description',
        },
        {
          year: '2022', team: 'GEMS-Taiwan', name: 'Fusarium wilt in bananas',
          q: 'TR4 comes from the soil, and exported bananas are nearly all one cultivar.',
          d: 'Soil bacteria secrete a chitinase that breaks the fungus’s wall, and die once they leave the root zone.',
          tags: ['Bacillus subtilis', 'chitinase', 'root-zone switch'],
          url: 'https://2022.igem.wiki/gems-taiwan/description',
        },
        {
          year: '2021', team: 'KCIS_NewTaipei', name: 'Taking up vitamin D',
          q: 'Vitamin D deficiency is worldwide; supplements work only if taken.',
          d: 'Probiotics make butyrate, which raises a cell’s vitamin D receptors, so the body uses the vitamin D it has.',
          tags: ['probiotics', 'butyrate', 'vitamin D receptor'],
          url: 'https://2021.igem.org/Team:KCIS_NewTaipei/Description',
        },
      ],
    },
    shape: {
      h2: 'How a year goes',
      p: 'Every year takes the same path: find the problem, turn it into something you can test, then explain it to someone else.',
      steps: [
        { n: '01', h3: 'The question, and the reading', p: 'It starts with something the student cares about, and the reading runs until they can state the problem clearly.', photo: 'whiteboard-system', alt: 'Two students filling a whiteboard with a system design' },
        { n: '02', h3: 'Design and experiment', p: 'They work in our own lab; when it does not work, the design changes and they run it again.', photo: 'plantlets-hand', alt: 'Seedlings on a plate held in one hand' },
        { n: '03', h3: 'Out to the people', p: 'Farmers, researchers and government offices; what they hear goes back into the design.', photo: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside' },
        { n: '04', h3: 'On the stage', p: 'The year is written up as a wiki, then presented to teams from every country at the Grand Jamboree.', photo: 'jam-stage-talk', alt: 'The team presenting on a Grand Jamboree stage, their bioreactor on the screen behind them' },
      ],
    },
    close: {
      h2: 'The next problem is not taken yet',
      p: 'To find out whether it suits your child, start with what they like now.',
    },
  },


  // ───────────── Courses and tests (/en/courses/) ─────────────
  // Only what the owner has given (the home page's "school subjects" and "standardised tests"):
  // AP, IB and IGCSE coursework, and SAT, TOEFL and the rest of what an application asks for.
  // No timetable, no hours, no prices, and no promise about a score.
  courses: {
    meta: {
      title: 'Courses and tests | GEMS Academy',
      description: 'Coursework and tests at GEMS Academy: AP, IB and IGCSE subjects, and the SAT, TOEFL and other tests an application asks for. Research is the centre; schoolwork and tests are kept up alongside it.',
    },
    navLabel: 'Courses and tests',
    hero: {
      kicker: 'GEMS Academy, G5–G12',
      h1: 'AP, IB, IGCSE, and the tests you apply with',
      lead: 'Research is the centre, and we look after school grades and application tests too.',
      alt: 'Students in class seen from behind, wooden desks and a plant by the window',
    },
    why: {
      h2: 'Why it sits in the same place',
      p: 'A child has only so many hours in a week. Research in one place, schoolwork in a second and test practice in a third, and a good part of the week goes on the journey.',
      p2: 'There is a second reason. In one place you can see which subject is costing the child this term, instead of finding out when the report card comes.',
      alt: 'A monstera by the classroom window, city buildings outside',
      link: 'Start with where your child is now',
    },
    subjects: {
      h2: 'School subjects',
      p: 'AP, IB and IGCSE coursework. A term in a textbook stops being only a term once the child has measured the thing themselves.',
      marks: ['AP', 'IB', 'IGCSE'],
      note: 'Which subjects to take on, we look at together when we meet.',
      alt: 'A gloved hand with a micropipette putting a sample on a test strip',
    },
    tests: {
      h2: 'Standardised tests',
      p: 'The SAT, TOEFL and the rest of what an application asks for. The papers have to be sat and the words learned. There is no short way through it.',
      alt: 'The empty classroom: wooden desks, a whiteboard and the window into the lab',
      facts: [
        { k: 'For the application', v: 'Each test is prepared with the application it serves in mind.' },
        { k: 'In order', v: 'Which test first, and which can wait, follows the application dates.' },
        { k: 'Alongside', v: 'We work through the practice with them, one problem at a time.' },
      ],
      note: 'How often, and where to start, we plan together when we meet.',
    },
    close: {
      h2: 'Start with where your child is now',
      p: 'Tell us their year, their system, and what feels hard right now.',
    },
  },

  // ───────────── Academic competitions (/en/clubs/) ─────────────
  // The owner asked that no competition be named on the site. So this page carries why a child goes
  // deep and how that goes, and no competition name, year or placing. Anything a parent can check is
  // pointed back at the iGEM page.
  clubs: {
    meta: {
      title: 'Academic competitions | GEMS Academy',
      description: 'GEMS Clubs: for a student who wants to go deep in one subject and to compete internationally once. Which competition suits your child, we look at together by subject and grade.',
    },
    navLabel: 'Academic competitions',
    hero: {
      kicker: 'Academic competitions',
      h1: 'GEMS Clubs, for the ones who go deep in one subject',
      foot: 'G5–G12, Neihu, Taipei, nearly ten years of teaching',
      lead: 'Some children are taken with one subject in particular. GEMS Clubs is for them: go deep in that subject, then compete once at an international level.',
      alt: 'Three students from behind, practising answers at the wall screen, a teacher beside them',
    },
    what: {
      h2: 'One subject, a small group',
      p: 'One subject, taken past the textbook: reading original papers, working hard problems, explaining it to each other until it is clear.',
      alt: 'Two students from behind, heads together over a laptop',
      facts: [
        { k: 'Deep', v: 'One subject first, taken further step by step.' },
        { k: 'Together', v: 'Children taken with the same subject sit together, and push each other along.' },
        { k: 'Somewhere to take it', v: 'At the end of it, they compete once; what comes back goes into their portfolio.' },
      ],
    },
    path: {
      h2: 'What going deep looks like',
      p: 'Every subject is different. The order is much the same.',
      chapters: [
        { n: '01', h3: 'Fill the holes first', p: 'Whatever the course expects, first. A hole left in it stops them later.', photo: 'notebook-page', alt: 'A hand writing on in a squared notebook that is already full' },
        { n: '02', h3: 'Past the textbook', p: 'The original papers, the hard problems; when something will not go in, they stop and read until it does.', photo: 'study-alone', alt: 'A student seen from behind, alone in the classroom in front of a full whiteboard' },
        { n: '03', h3: 'Explain it to someone', p: 'Knowing it and saying it clearly are two things. One attempt shows what is still empty.', photo: 'poster-backs', alt: 'Three students from behind at a poster, one pointing at a chart' },
        { n: '04', h3: 'Compete', p: 'They go and compete once. What they bring back is written into their own record.', photo: 'forum-hall', alt: 'A lecture hall from the back rows, students presenting at the front' },
      ],
    },
    quiet: {
      h2: 'Which competition suits them, we look at together',
      p: 'It depends on the subject, the year and where they are now.',
      p2: 'Results anyone can check are on the iGEM page.',
      link: 'Read the six years of iGEM',
      alt: 'A student explaining a research poster to a professor at a symposium',
    },
    close: {
      h2: 'Which subject can they not put down?',
      p: 'Start there, and we will talk about what comes next.',
    },
  },

  // ───────────── About (/about/) ─────────────
  form: {
    title: 'Book a consultation: GEMS Academy',
    description: 'Book a consultation with GEMS Academy in three steps: about the student, what you are looking for, how to reach you. ',
    h1: 'Book a consultation',
    intro: 'Three short steps, about three minutes. Tell us about your child, and our first conversation can start right where it matters.',
    after: { title: 'After you send it', steps: ['We prepare by grade and programme.', 'We find a time that suits you.', 'We talk, then you decide.'] },
    reach: { title: 'Reach us directly', line: 'LINE ID', phone: 'Phone', address: 'Address' },
    privacyLine: 'Used only to answer this enquiry and arrange a conversation.',
    privacyLink: 'Privacy notice',
    progress: 'Step {n} of 3',
    required: 'Required', optional: 'Optional',
    back: 'Back',
    saved: 'Your earlier answers are still here',
    clear: 'Clear and start again', clearConfirm: 'Tap again to clear everything',
    noscript: 'This form needs JavaScript. Please turn it on and try again.',
    noscriptContact: 'Or contact us directly: {contact}',
    steps: [
      { title: 'About the student', next: 'Next: your interests' },
      { title: 'What you are looking for', next: 'Next: contact details' },
      { title: 'How to reach you', next: 'Send request' },
    ],
    role: { label: 'Who is filling this in', options: [['parent', 'Parent'], ['student', 'The student'], ['other', 'Someone else']], error: 'Please choose one.' },
    grade: { label: 'Your child’s current grade', labelStudent: 'Your current grade', error: 'Please choose a grade.' },
    school: { label: 'School', error: 'Please choose your child’s school.',
      groups: [
        { label: 'Taipei · New Taipei', options: [['tas', 'TAS'], ['tes', 'TES'], ['kcis-xiugang', 'KCIS Xiugang'], ['kcis-linkou', 'KCIS Linkou'], ['kcis-qingshan', 'KCIS Qingshan'], ['aaia', 'AAIA'], ['dis', 'DIS'], ['fhjh', 'FHJH (Fuhsing)'], ['wego', 'WEGO'], ['tsaihsing', 'Tsai Hsing'], ['chingshin', 'Chingshin'], ['lihjen', 'Lih-Jen'], ['kss', 'Kuei Shan (KSS)'], ['gca', 'GCA'], ['morrison', 'Morrison'], ['nanshan', 'Nanshan']] },
        { label: 'Hsinchu', options: [['kcis-hsinchu', 'KCIS Hsinchu'], ['ibsh', 'IBSH'], ['nehs', 'NEHS'], ['pas', 'PAS'], ['his', 'HIS'], ['hcas', 'HCAS']] },
        { label: 'Other', options: [['public', 'Public junior / senior high'], ['overseas', 'Overseas (online classes)'], ['homeschool', 'Homeschool'], ['other', 'Other (type it)']] },
      ] },
    schoolOther: { label: 'School name', error: 'Please type the school’s name.' },
    curriculum: { label: 'School curriculum',
      options: [['ap', 'AP'], ['ib', 'IB'], ['igcse', 'IGCSE / A-Level'], ['tw108', 'Taiwan curriculum (108)'], ['other', 'Other / not sure']] },
    interests: { label: 'What would you like to know about', hint: 'Choose any.', error: 'Please choose at least one.',
      options: [['research', 'Research & projects (incl. iGEM)'], ['lab', 'Lab courses'], ['competition', 'Academic competitions (GEMS Clubs)'], ['tests', 'Tests for applications'], ['subjects', 'School subjects & English'], ['advise', 'Not sure, please advise']] },
    competition: { label: 'Which subject to compete in', hint: 'Choose any.', options: [['biology', 'Biology'], ['chemistry', 'Chemistry'], ['physics', 'Physics'], ['math', 'Math'], ['humanities', 'Humanities'], ['economics', 'Economics']] },
    tests: { label: 'Which test', hint: 'Choose any.', options: [['ap', 'AP'], ['ib', 'IB'], ['igcse', 'IGCSE / A-Level'], ['sat', 'SAT'], ['psat', 'PSAT'], ['toefl', 'TOEFL'], ['ielts', 'IELTS'], ['ssat', 'SSAT'], ['isee', 'ISEE']] },
    subjects: { label: 'Which subjects', hint: 'Choose any.', options: [['math', 'Math'], ['science', 'Science'], ['social', 'Social studies'], ['english', 'English reading and writing']] },
    topic: { label: 'A topic your child would like to research', hint: 'None yet is fine.' },
    start: { label: 'When would you like to start', error: 'Please choose a time.',
      options: [['asap', 'As soon as possible'], ['month', 'Within a month'], ['term', 'Next term'], ['summer', 'Summer'], ['exploring', 'Still exploring']] },
    message: { label: 'Anything else we should know first', hint: 'Their interests, or anything they find hard right now.' },
    parentName: { label: 'Parent’s name', labelOther: 'Contact name', hint: 'A surname is enough.', error: 'Write the contact person’s name.' },
    studentName: { label: 'Student’s name or nickname' },
    phone: { label: 'Mobile', error: 'Please enter a 10-digit number starting 09, or add a country code.' },
    email: { label: 'Email', error: 'Please enter the full email address.' },
    channel: { label: 'How should we contact you', hintLine: 'If you choose LINE, just add us after you send the form.', error: 'Choose one way to contact you.', options: [['line', 'LINE'], ['phone', 'Phone'], ['email', 'Email']] },
    times: { label: 'Good times for a call', hint: 'Choose any.', options: [['weekday-day', 'Weekday daytime'], ['weekday-eve', 'Weekday evening'], ['weekend', 'Weekend']] },
    consent: { label: 'I have read the privacy notice and agree that GEMS Academy may contact me to answer this enquiry.', labelStudent: 'My parent has read the privacy notice and agrees that GEMS Academy may contact them to answer this enquiry.', error: 'Please tick the consent box.' },
    marketing: { label: 'Send me news of GEMS events and courses (optional).' },
    studentNote: 'Please fill in this step with a parent; we contact your parent first.',
    fix: '{n} fields need another look.',
    sending: 'Sending…',
    failed: 'The connection dropped, so it was not sent. Your answers are still here; please try again.',
    notConnected: 'The form cannot send just now. Your answers are kept for you.',
    preview: 'Preview mode: nothing was actually sent this time.',
    done: {
      h2: 'Thank you, we have it',
      next: 'We will contact you the way you chose and find a time for the consultation together.',
      nextDays: 'We will contact you within {n} working days, the way you chose, and find a time for the consultation together.',
      another: 'Book for another child',
      line: 'For a quicker reply, you can also add us on LINE (ID: {id}).',
      lineChosen: 'Press the button below to add us on LINE (ID: {id}); we will reply there.',
      nextLine: 'If we do not hear from you on LINE, we will call the mobile you left.',
      lineBtn: 'Add us on LINE',
      lineText: 'Hello, I have just filled in the GEMS Academy consultation form ({summary}).',
      heard: { label: 'How did you hear about GEMS', hint: '', thanks: 'Thank you, noted.',
        options: [['friend', 'Friend or family'], ['school', 'School or teacher'], ['search', 'Web search'], ['social', 'Social media'], ['event', 'Event or forum'], ['other', 'Other']] },
      home: 'Back to the home page',
    },
    summary: { grade: 'G{g}', sep: ' · ', join: ', ', interests: 'Interested in: ' },
  },

  privacy: {
    title: 'Privacy policy and data notice: GEMS Academy',
    description: 'How GEMS Academy collects, uses and protects the personal data you give in the consultation form.',
    h1: 'Privacy policy and data notice',
    updated: 'Version {v}',
    intro: 'What you write in the consultation form is used only to answer this enquiry and arrange a conversation; news of events is sent only if you tick that box. This notice follows Article 8 of Taiwan’s Personal Data Protection Act.',
    sections: [
      { h: 'Who collects it', p: ['{entity} (“we”), {district}.'] },
      { h: 'Why', p: ['To answer your enquiry, arrange a conversation and follow up on this enquiry; and, only if you tick the separate box, to send news of events and courses.'] },
      { h: 'What we collect', p: ['The contact person’s name, a mobile number or an email address (whichever way you chose to be contacted) and good times to reach you (optional); the student’s grade, type of school and curriculum, and a name or nickname (optional); the directions you chose and your message; how you heard of us (optional); and the technical record needed to handle the enquiry: the time sent, the page language, the page you came from and the seconds spent filling in the form (used to stop bots).', 'The form does not ask for ID numbers, transcripts or health information; please do not add them to your message.'] },
      { h: 'How long, where, by whom and how', p: ['Period: from the day you send it until the purpose of this enquiry is complete; you may ask us to delete it sooner at any time. For enrolled students, the enrolment documents apply.', 'Place and people: the data is used in Taiwan. It is kept in the Google cloud services we use (their servers may be outside Taiwan), and each enquiry is also emailed to the work mailbox of the staff who handle it; only the staff who handle enquiries and teaching can see it. We do not sell it or pass it to third parties for marketing.', 'How: we contact you the way you chose in the form.'] },
      { h: 'Your rights', p: ['Under Article 3 of the Act you may ask us to let you see your data, give you a copy, add to or correct it, stop collecting, processing or using it, and delete it; if you ticked the news box, you may ask us to stop at any time. {contact}'] },
      { h: 'If you leave a field empty', p: ['Without the fields marked “Required” we cannot contact you or arrange a consultation.'] },
      { h: 'Students under 18', p: ['A student who fills in the form should fill in the contact details together with a parent. We contact the parent first, say where the details came from, and arrange anything further only with the parent’s agreement.'] },
      { h: 'Photographs on this site', p: ['Every photograph on this site is a real record of GEMS students and teachers in courses and activities. If you or your child appear in one and would like it taken down, please contact us.'] },
      { h: 'Cookies and third-party services', p: ['This site uses no advertising or tracking cookies. A half-finished form is kept only on your own device (the browser’s local storage) and is removed when you send it or press “Clear and start again”.', 'Web fonts are served by Google Fonts; loading them connects your browser to Google’s servers.'] },
    ],
    contactSet: 'Write to {email}; we answer within the period the law sets.',
    contactUnset: 'Tell us when we contact you; we answer within the period the law sets.',
    back: 'Back to the home page',
  },
};
