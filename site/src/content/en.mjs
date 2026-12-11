// English copy. Voice: a teacher's letter. Report what students did, with dates; no superlatives
// except the award names themselves.
export default {
  cta: 'Book a consultation',
  talk: 'Talk with us first',
  ctaShort: 'Book', // the nav's button on a 320px phone, where the whole label would push the menu button off the screen
  meta: {
    title: 'GEMS Academy: a student science research incubator in Neihu, Taipei',
    description: 'GEMS Academy in Neihu, Taipei, has its own biology lab; students in Grades 5 to 12 come from different schools. Four kinds of programme: research and projects, lab courses, academic competitions, and tests and school subjects. A gold medal at iGEM in each of six years, 2021 to 2026; the universities students were admitted to and their awards in international subject competitions are on the site too.',
  },
  nav: {
    skip: 'Skip to content', aria: 'Main', menu: 'Menu', expand: 'Show %s links',
    // 2026-12-10 restructure: the site stands on three pillars. About = who we are; Research = the work
    // (iGEM folded in, first); Programs, FAQ and the consultation button = getting started.
    // Collaboration, joining a team and checking the results live in the footer.
    contact: 'Contact us', contactShort: 'Contact', courses: 'Tests & subjects', home: 'Home',
    items: [
      { href: 'about', label: 'About', cols: [
        { id: 'team', href: 'about/team', title: 'Research team', line: 'The teachers who lead research, and the staff here every day.' },
        { id: 'admissions', href: 'admissions', title: 'Admissions & competitions', line: 'Where students were admitted, and their subject competition results.' },
      ] },
      { href: 'research', label: 'Research', cols: [
        { id: 'igem', href: 'igem', title: 'Six years of iGEM', line: 'Six problems and six gold medals, 2021 to 2026.' },
        { id: 'works', href: 'works', title: 'Research output', line: 'What six years of teams left behind, all of it public.' },
        { id: 'outreach', href: 'outreach', title: 'Outside the lab', line: 'Who the students went to see, and what changed because of it.' },
        { id: 'collaborate', href: 'collaborate', title: 'Collaborations', line: 'The universities, institutes, companies and farmers the teams have consulted and visited.' },
      ] },
      { href: 'programs', label: 'Programmes' },
      { href: 'news', label: 'GEMS News' },
      { href: 'faq', label: 'FAQ' },
    ],
  },
  a11y: { pause: 'Pause the photographs', play: 'Play the photographs' },
  hero: {
    kicker: 'Neihu, Taipei · Established 2019',
    record: { date: '2026.11', label: 'iGEM Grand Jamboree, Paris: three High School awards' },
    h1: 'A Science\nResearch Incubator', // word joiners: the grade range never breaks at its dash,
    lead: 'Students from different schools do real research together in our own biology lab, and present it outside GEMS.',
    alt: 'Three students in lab coats working together with beakers at the lab bench',
    altWide: 'Ten students around the bench running a gel, the steps on the screen',
    float: { label: 'iGEM 2021–2026', title: 'Six years, six gold medals' },
    stripLabel: 'The lab, the field and the presentations at GEMS',
    strip: [
      { slug: 'cabinet-over-shoulder', alt: 'Over a student’s shoulder: gloved hands handling a culture plate with tweezers' },
      { slug: 'plate-seedlings-hand', alt: 'A hand holding a round plate covered in green seedlings' },
      { slug: 'field-line-walk', alt: 'Students in team shirts walking in a line along a field path, seen from behind' },
      { slug: 'trophies-table', alt: 'Three iGEM 2026 trophies on a table' },
      { slug: 'jam-cheer-fists', alt: 'In the audience at the awards ceremony in Paris, students in team shirts on their feet, fists raised, seen from behind' },
      { slug: 'pipette-hands', alt: 'Gloved hands holding a micropipette, spotting a sample onto a test strip' },
      { slug: 'seedling-roots', alt: 'A gloved hand lifting a seedling with long roots with tweezers' },
      { slug: 'field-trellis-backs', alt: 'Students in team shirts seen from behind at a bamboo trellis in a field' },
      { slug: 'incubator-two-backs', alt: 'Two students in lab coats seen from behind, reaching together for tubes glowing green' },
      { slug: 'plantlets-hand', alt: 'A hand holding a culture dish of newly sprouted seedlings' },
      { slug: 'plate-backlit-hand', alt: 'A gloved hand holding a culture dish up to the light' },
      { slug: 'seedling-transplant', alt: 'Two hands moving a seedling into a hydroponic box with tweezers' },
    ],
  },
  programmes: {
    h2: 'Four kinds of programmes',
    p: 'Research is the centre; we look after lab skills, competitions and tests too.',
    link: 'See every programme and the grades it suits',
    rows: [
      { key: 'research', name: 'Research & projects', line: 'From reading papers and bench work to writing up the results and presenting them.', photo: 'lab-bench-backs', alt: 'Students in lab coats working along the bench in the lab' },
      { key: 'lab', name: 'Lab courses', line: 'Into the lab, starting with steady hands and sound basics.', photo: 'lab-student-bench', alt: 'A student in a lab coat and gloves working at the bench, a beaker and stirrer in front of them' },
      { key: 'clubs', name: 'Academic competitions', line: 'GEMS Clubs: going deep in one subject.', photo: 'class-student-talk', alt: 'A student presenting to classmates in front of the screen in the large classroom' },
      { key: 'tests', name: 'Tests & school subjects', line: 'The tests university applications require, and school subjects.', photo: 'class-lecture-wide', alt: 'A full classroom, students at wooden desks with their laptops open' },
    ],
  },
  lab: {
    h2: 'Our own biology lab in Neihu',
    photos: [
      { slug: 'cabinet-pipette-back', alt: 'A student seen from behind, adding a sample with a micropipette' },
      { slug: 'notebook-bluelight', alt: 'A student bent over samples under blue light, a filled lab notebook in the foreground' },
      { slug: 'tubing-hands', alt: 'Gloved hands connecting tubing above a measuring cylinder' },
    ],
  },
  field: {
    h2: 'Outside the lab',
    p2: 'After one full project, a student knows whether they like the bench, the code, or talking with farmers.',
    rows: [
      [
        { photo: 'field-farmer-kneel', where: 'In the field', alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside her' },
        { photo: 'out-nchu-poster', where: 'Academia', alt: 'At a symposium, a student seen from behind pointing at a poster for two professors' },
        { photo: 'out-chbio-showroom', where: 'Industry', alt: 'Two students in team shirts, seen from behind, looking at products in a company showroom' },
      ],
      [
        { photo: 'out-forum-dadaocheng-wide', where: 'Public forums', alt: 'A panel talk: a full audience seen from behind, facing the speaker and the screen' },
        { photo: 'out-school-luzhou', where: 'Teaching', alt: 'An elementary classroom: team members presenting at the front, pupils seen from behind' },
      ],
    ],
  },

  proof: {
    h2: 'Six years of iGEM, six gold medals',
    p: 'iGEM is the international synthetic biology competition that began at MIT. Teams present their work at its Grand Jamboree each year. GEMS students have entered a team every year since 2021.',
    shot: { slug: 'igem24-grand-prize', cap: '2024 · Grand Jamboree · Paris', title: 'Grand Prize Winner', alt: 'On stage at the 2024 Grand Jamboree: the screen names GEMS-Taiwan as High School Grand Prize winner, the whole team below it' },
    medal: 'Gold Medal',
    years: [
      { y: '2021' },
      { y: '2022', more: [['Best Model'], ['Best Supporting Entrepreneurship']] },
      { y: '2023', top: true, more: [['iGEMers Prize']] },
      { y: '2024', top: true, lead: 'Grand Prize Winner', more: [['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']] },
      { y: '2025', top: true },
      { y: '2026', top: true, more: [['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']] },
    ],
    awards: [['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']],
    verify: 'Check on the official iGEM site',
    photos: [
      { slug: 'trophies-table', alt: 'Three iGEM 2026 trophies on a table' },
      { slug: 'jam-cheer-backs', alt: 'In the Grand Jamboree audience, students in team shirts standing with their arms raised, seen from behind' },
      { slug: 'jam-audience-blue', alt: 'The Grand Jamboree audience from behind, students in team shirts watching the stage' },
    ],
  },
  portfolio: {
    h2: 'One portfolio per student',
    p: 'We record each student’s growth: first a point, then a line, then the whole picture.',
    steps: [
      { mark: 'Point', h3: 'One lab experiment', p: 'One experiment, one page of notes, written down that day.', note: 'In a lab coat, following the protocol, with a teacher beside them.' },
      { mark: 'Line', h3: 'One research study', p: 'Results link up into one study, on one poster.', note: 'From a first page of lab notes in May to a poster at a symposium in September.' },
      { mark: 'Whole picture', h3: 'A year of research', p: 'A year of experiments, talks and competitions: the student’s own portfolio.' },
    ],
  },
  // the home page's three plain entries into the research pages (2026-12-10)
  paths: {
    h2: 'The research students have done',
    items: [
      { to: 'igem', name: 'Six years of iGEM', line: 'One problem each year, worked on for a year. Six years, six gold medals.', photo: 'igem24-grand-prize', alt: 'On stage at the 2024 Grand Jamboree: the screen names GEMS-Taiwan as High School Grand Prize winner, the whole team below it' },
      { to: 'works', name: 'What they made', line: 'Papers, devices, software and teaching material made by students.', photo: 'wk-spectro25', alt: 'The spectrometer the 2025 team built, on a lab bench' },
      { to: 'outreach', name: 'Outside the lab', line: 'To fields, universities, companies and schools, explaining the research to others.', photo: 'wk-datamap26', alt: 'At a 2026 exhibition, visitors gathered at a stand around a raised map' },
    ],
  },
  admit: {
    h2: 'Where students were admitted',
    p: 'The admissions page lists {n} of the universities that have admitted GEMS students.',
    link: 'See all {n}, and competition awards',
    wall: 'Crests of {k} of the {n} universities that have admitted GEMS students; all are on the admissions page',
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
    steps: ['Fill in a short form.', 'We prepare for your child’s grade and interests, then set a time.', 'We talk, then you decide.'],
    formTitle: 'Start with two questions',
    next: 'Continue',
    photo: 'hallway-gems-board',
    alt: 'The glass board in the hallway, with GEMS Academy written on it by hand',
  },
  close: {
    h2: 'Every child is a gem, polished layer by layer',
    p: 'Not sure yet is fine. Start with what your child likes now.',
  },
  redirect: { title: 'This page has moved | GEMS Academy', line: 'This page is now part of Programmes.', link: 'Go to Programmes',
    teachers: { title: 'This page has been removed | GEMS Academy', line: 'This page has been removed. Taking you to Outside the lab.', link: 'Go to Outside the lab' },
    join: { title: 'This page has been removed | GEMS Academy', line: 'This page has been removed. Taking you to Book a consultation.', link: 'Go to Book a consultation' },
    safety: { title: 'This page has been removed | GEMS Academy', line: 'This page has been removed. Taking you to the home page.', link: 'Go to the home page' },
  },
  footer: {
    lede: 'A student science research incubator in Neihu, Taipei',
    who: 'Who we are', what: 'The research', start: 'Getting started', contact: 'Contact', privacy: 'Privacy',
    about: 'GEMS', research: 'How research runs',
    share: 'Share on LINE', motto: 'Passion · Vision · Mission',
  },

  // ───────────── the iGEM years (/en/igem/) ─────────────
  // Facts come from the teams' own public wikis, 2021-2026 (each year's row links to its page).
  igem: {
    meta: {
      title: 'iGEM 2021–2026: six years at GEMS Academy',
      description: 'From crop stress in 2026 back to vitamin D in 2021: GEMS students build a team every year and work on one real problem for a year, writing all of it up as a public wiki. A gold medal every year; Grand Prize Winner in 2024.',
    },
    navLabel: 'iGEM',
    hero: {
      kicker: 'GEMS Academy, 2021–2026',
      h1: 'Six years of iGEM, six problems',
      lead: 'Each year a team of students works on one problem for a year: reading, designing, running the lab, talking to the people it affects, and presenting it in the end.',
      alt: 'In the Grand Jamboree audience, students in team shirts on their feet, arms up, backs to the camera',
      record: { date: '2026.11', label: 'Grand Jamboree, Paris: three High School awards' },
    },
    what: {
      photo: { slug: 'igem-venue', alt: 'The entrance to the Grand Jamboree: a glowing green iGEM sign, people in team shirts walking past' },
      h2: 'What iGEM is',
      p: 'The international synthetic biology competition that began at MIT. A team spends a year designing a biological system. The design, the data, the failures and the fixes go into a public wiki, and the team presents it at the Grand Jamboree.',
      p2: 'Every one of those wikis is still online; the links below go straight to the pages the students wrote.',
      alt: 'The main hall of the iGEM venue in Paris, empty',
      facts: [
        { k: 'A whole year', v: 'From picking the question to the stage, a team goes through one full research cycle.' },
        { k: 'In the open', v: 'The design, the data and the corrections are all in the wiki, for anyone to read.' },
        { k: 'High School', v: 'The team names in iGEM’s official records: KCIS_NewTaipei in 2021, GEMS_Taiwan in 2022, GEMS-Taiwan from 2023.' },
      ],
    },
    qLabel: 'Problem',
    aLabel: 'Results',
    nLabel: 'Nominated',
    dLabel: 'What they built',
    uLabel: 'Designed for',
    now: {
      year: '2026', team: 'GEMS-Taiwan',
      name: 'ReLEAF: heat and salt stress in crops',
      h2: '2026: ReLEAF',
      q: 'Heat and salt hurt a crop before the damage shows. A small farm is the least able to catch it early, or to pay for a biological product.',
      d: 'Bacteria under a green-light switch secrete several protective proteins that lower the plant’s stress signal. The bacteria stay inside a hollow-fibre reactor and only the protectant flows out. Sensors in the field and a model decide the dose for the day. The design was rebuilt after visiting farms and holding a public forum.',
      u: 'Crops in the field. The bacteria stay in the reactor and the protectant flows out to the plants.',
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
      h2: 'Gold and the Top 10 in Paris',
      p: 'The sixth team won a gold medal, made the Top 10, and took three awards in the High School section of the Grand Jamboree: measurement, hardware, and the one for tying the research to the people it is for.',
      list: [['Gold Medal', ''], ['Top 10', ''], ['Best Measurement', ''], ['Best Hardware', ''], ['Best Integrated Human Practices', '']],
      noms: ['Best Village Project', 'Best Wiki', 'Best Presentation'],
      date: '2026.11',
      photos: [
        { slug: 'reactor-booth', alt: 'The students’ bioreactor glowing green at their Grand Jamboree booth' },
        { slug: 'trophies-table', alt: 'Three iGEM 2026 trophies on a table' },
        { slug: 'jam-audience-blue', alt: 'The Grand Jamboree audience from behind, students in team shirts watching the stage' },
      ],
    },
    years: {
      h2: 'And five years before that',
      p: 'From 2025 back to 2021.',
      link: 'Read the wiki',
      note: 'Each year’s photographs are on that year’s wiki.',
      items: [
        {
          year: '2025', team: 'GEMS-Taiwan', name: 'Recycling blended textiles',
          q: 'Most clothes blend cotton and polyester, and recyclers cannot separate the two.',
          d: 'Engineered enzymes cut the polyester, three of six faster than the original; cellulases break down the cotton.',
          u: 'Recycling worn-out and blended fabric, with the polyester and the cotton handled separately.',
          tags: ['PET-degrading enzyme', 'cellulases', 'blended textiles'],
          url: 'https://2025.igem.wiki/gems-taiwan/description',
          awards: [['Gold Medal'], ['Top 10']],
          noms: ['Best Village Project', 'Best Wiki', 'Best Education', 'Best Model', 'Best Measurement'],
        },
        {
          year: '2024', team: 'GEMS-Taiwan', name: 'The dengue mosquito',
          q: 'Dengue control leans on insecticides the mosquitoes have evolved resistance to.',
          d: 'Aimed at the mosquito’s life cycle: larvicidal proteins, a beetroot-peel attractant, a sticky egg trap.',
          u: 'Catching mosquitoes as they lay: a sticky trap, with an attractant made from beetroot peel.',
          tags: ['larvicidal proteins', 'beetroot-peel attractant', 'sticky ovitrap'],
          url: 'https://2024.igem.wiki/gems-taiwan/',
          awards: [['Grand Prize Winner'], ['Finalist'], ['Top 10'], ['Gold Medal'], ['Best Wiki'], ['Best Project Promotion Video'], ['Best New Basic Part']],
          noms: ['Best Presentation', 'Best Education', 'Best Model'],
        },
        {
          year: '2023', team: 'GEMS-Taiwan', name: 'Probiotics for coral',
          q: 'Bleaching outruns reef restoration, and probiotics will not stay on coral.',
          d: 'A biofilm acts as a temporary glue, holding the probiotics in the coral’s mucus; its production switches itself off after a set time, and an underwater sprayer delivers them.',
          u: 'Coral. An underwater device that carries the probiotics onto the coral.',
          tags: ['coral probiotics', 'biofilm', 'kill switch', 'underwater hardware'],
          url: 'https://2023.igem.wiki/gems-taiwan/description',
          awards: [['Gold Medal'], ['Top 10'], ['iGEMers Prize']],
        },
        {
          year: '2022', team: 'GEMS_Taiwan', name: 'Fusarium wilt in bananas',
          q: 'Panama disease (TR4) lives in the soil, and nearly all exported bananas are a single cultivar.',
          d: 'Soil bacteria secrete a chitinase that breaks the fungus’s wall, and die once they leave the root zone.',
          u: 'Banana farmers. A pourable bottle of inoculant, and an injector that attaches to existing drip irrigation.',
          tags: ['Bacillus subtilis', 'chitinase', 'root-zone switch'],
          url: 'https://2022.igem.wiki/gems-taiwan/description',
          awards: [['Gold Medal'], ['Best Supporting Entrepreneurship'], ['Best Model']],
          noms: ['Safety and Security Award', 'Best Wiki', 'Best Education'],
        },
        {
          year: '2021', team: 'KCIS_NewTaipei', name: 'Taking up vitamin D',
          q: 'More than a billion people are short of vitamin D, and a supplement only works while it is taken. The pandemic kept people indoors.',
          d: 'Probiotics engineered to make butyrate, which increases the number of vitamin D receptors on cells, so the body makes use of the vitamin D it already has, then put into fermented food under the name D-licious. With schools closed, the talks moved online in three versions: advanced, general and Chinese.',
          u: 'The home kitchen. A kit for fermenting food, with a recipe book.',
          tags: ['probiotics', 'butyrate', 'vitamin D receptor', 'fermented food'],
          url: 'https://2021.igem.org/Team:KCIS_NewTaipei/Description',
          awards: [['Gold Medal']],
        },
      ],
    },
    // 2026-12-10 redesign: the six years in order, each with photographs, the problem, the results and its wiki.
    story: {
      kicker: 'GEMS Academy, 2021–2026',
      h1: 'Six years of iGEM, six problems',
      lead: 'Each year a team of students works on one problem for a year. Every team has won a gold medal. The 2024 team took the Grand Prize in the High School track, and the team has been in the Top 10 four years running since 2023.',
      sum: {
        team: 'GEMS-Taiwan · High School',
        gp: '2024 · High School', gold: ['gold medals', '2021–2026, every year'], top: '2023–2026, four years running', noms: ['nominations', '2022–2026'],
        // 2026-12-10: checked against iGEM's own results (competition.igem.org/results/2023–2026). Scoped to these
        // four years on purpose: the High School Top 10 only exists from 2021, and a scoped claim needs no upkeep.
        topNote: 'No other Taiwanese high-school team made the Top 10 in those four years.',
        prizes: 'special prizes',
        facts: [['Competition', 'iGEM, the international synthetic biology competition that began at MIT'], ['Presented', 'Each autumn at the Grand Jamboree'], ['Team', 'GEMS-Taiwan, High School, one team a year']],
      },
      tiles: [
        { n: '6', k: 'gold medals', v: 'Every year, 2021–2026' },
        { n: 'Grand Prize', k: 'Winner', v: '2024, High School' },
        { n: 'Top 10', k: 'four years running', v: '2023–2026' },
      ],
      heroPhoto: { slug: 'igem26-group-prizes', alt: 'The whole team holding their trophies in the venue after the 2026 awards ceremony in Paris' },
      h2: 'From 2026 back to 2021, one problem a year',
      p: 'Each year below says what the problem was, who the work was designed for, what the students did, and what the team won.',
      jump: 'The six questions',
      jumpH: 'Six questions',
      threads: {
        h2: 'Three things that came back every year',
        items: [
          { p: 'Every question came from outside the lab: a crop in the field, worn-out clothes, the mosquitoes that carry dengue, a coral reef.', to: 'research', text: 'How a question becomes a project' },
          { p: 'Three of the six years worked on the same thing in different ways: keeping the modified bacteria out of anywhere they do not belong. In 2022 they self-destruct once they leave the root zone, in 2023 once they leave the group, and in 2026 they stay inside a closed reactor altogether.', to: 'faq', text: 'Parents’ questions on safety' },
          { p: 'From 2022 on, every year turned what it had learned into teaching material and took it into schools.', to: 'outreach', text: 'The record outside the lab' },
        ],
      },
      // The row of outside links under each year. Each official results page was opened in a browser on
      // 2026-12-11 and the team's name confirmed on it; in 2021 the team was registered as KCIS_NewTaipei,
      // so that year's link says so.
      links: {
        wiki: 'The wiki for that year',
        res: team => team ? `iGEM’s official results (${team})` : 'iGEM’s official results',
        works: n => `The work from that year (${n})`,
      },
      marks: {
        2021: 'The first gold medal',
        2022: 'The first special prizes',
        2023: 'The first Top 10',
        2024: 'Grand Prize Winner',
        2025: 'Top 10 for the third year running',
        2026: 'Gold, Top 10 and three special prizes',
      },
      photos: {
        2021: [
          { slug: 'igem21-meet', alt: 'A 2021 online lesson: a slide about vitamin D, with the video tiles of the class down the right' },
          { slug: 'igem21-gel', alt: 'The 2021 team’s gel: colony PCR results, most lanes with a bright band at the same position' },
        ],
        2022: [
          { slug: 'igem22-stage', alt: 'Four team members presenting either side of a screen on a Plaza stage at the 2022 Grand Jamboree' },
          { slug: 'igem22-prize', alt: 'Two masked team members in the audience holding the 2022 trophy together' },
        ],
        2023: [
          { slug: 'igem23-professor', alt: 'A professor at a projection screen pointing at a diagram of coral, three team members listening with their backs to the camera' },
          { slug: 'igem23-coral-model', alt: 'A crocheted coral reef and coral models on a table, a teacher and two team members looking down at them' },
        ],
        2024: [
          { slug: 'igem24-grand-prize', alt: 'On stage at the 2024 Grand Jamboree, the screen reads Grand Prize, High School, Winner: GEMS-Taiwan, with the whole team below it' },
          { slug: 'igem24-talk', alt: 'A full classroom seen from the back, team members presenting beside the projection screen' },
          { slug: 'igem24-stage-talk', alt: 'The team presenting to a full hall at the 2024 Grand Jamboree, the egg-laying results on the screen' },
        ],
        2025: [
          { slug: 'igem25-clothes', alt: 'A team member seen from behind in a Textile Fighters shirt, facing a hill of used clothes at a recycling plant' },
          { slug: 'igem25-game', alt: 'The team’s board game, Genetic Match: Textile Fighters, its box standing on a wooden tray' },
          { slug: 'igem25-school-class', alt: 'A primary school classroom: team members teaching beside the screen, pupils in yellow uniforms seated with their backs to the camera' },
        ],
        2026: [
          { slug: 'jam-winners-screen', pos: '18% 50%', alt: 'On the awards stage in Paris, the screen reads Best Integrated Human Practices, High School, GEMS-Taiwan, with the team on stage' },
          { slug: 'reactor-booth', alt: 'The ReLEAF bioreactor glowing green at the team’s booth in Paris' },
          { slug: 'igem26-booth-crowd', alt: 'A crowd around the screen at the ReLEAF booth in the Paris venue' },
          { slug: 'seedling-rack', alt: 'Rows of Arabidopsis seedlings in a blue propagation tray, seen from directly above' },
        ],
      },
    },
    shape: {
      h2: 'How a year goes',
      p: 'Every year takes the same path: find the problem, turn it into something you can test, then explain it to someone else.',
      steps: [
        { n: '01', h3: 'The question, and the reading', p: 'The reading runs until the problem can be stated clearly.', photo: 'whiteboard-system', alt: 'Two students filling a whiteboard with a system design' },
        { n: '02', h3: 'Design and experiment', p: 'They work in our own lab; when it does not work, the design changes and they run it again.', photo: 'plantlets-hand', alt: 'Seedlings on a plate held in one hand' },
        { n: '03', h3: 'Out to the people', p: 'Farmers, researchers and government offices; what they hear goes back into the design.', photo: 'field-farmer-kneel', alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside' },
        { n: '04', h3: 'On the stage', p: 'The year is written up as a wiki, then presented to teams from every country at the Grand Jamboree.', photo: 'jam-stage-talk', alt: 'The team presenting on a Grand Jamboree stage, their bioreactor on the screen behind them' },
      ],
    },
    close: {
      photo: { slug: 'class-lesson', alt: 'A class in session, students at wooden desks seen from behind' },
      h2: 'The next problem is not taken yet',
      p: 'To find out whether it suits your child, start with what they like now.',
    },
  },


  // 2026-12-10 架構調整：/courses/ 與 /clubs/ 併進 /programs/（src/content/pages/programs.mjs 的 tests、clubs 兩段），
  // 原本這裡的兩整段文案隨之刪除；舊網址留成轉址頁（src/pages/redirect.mjs）。

  // ───────────── About (/about/) ─────────────
  // The enquiry form (/enquire/). 2026-12-11 (owner): two steps. Step 1: school (a text field with suggestions), grade,
  // interests. Step 2: name, mobile, anything to tell us first (optional), one line of consent.
  form: {
    title: 'Book a consultation | GEMS Academy',
    description: 'Book a consultation with GEMS Academy in two steps: tell us about your child, then how to reach you. No school reports needed.',
    h1: 'Book a consultation',
    intro: 'Tell us about your child, then how to reach you. No school reports needed, and it is fine not to know yet what your child likes.',
    reach: { title: 'Reach us directly', line: 'LINE ID', phone: 'Phone' },
    privacyLink: 'privacy notice',
    progress: 'Step {n} of 2',
    optional: 'Optional', multi: 'Choose any',
    back: 'Back',
    saved: 'Your earlier answers are still here',
    clear: 'Clear and start again', clearConfirm: 'Tap again to clear everything',
    noscript: 'This form needs JavaScript. Please turn it on and try again.',
    noscriptContact: 'Or contact us directly: {contact}',
    steps: [
      { title: 'About your child', next: 'Next' },
      { title: 'How to reach you', next: 'Send request' },
    ],
    school: { label: 'School', error: 'Please write your child’s school.',
      suggest: ['TAS', 'TES', 'KCIS Xiugang', 'KCIS Linkou', 'KCIS Qingshan', 'AAIA', 'DIS', 'FHJH (Fuhsing)', 'WEGO', 'Tsai Hsing', 'Chingshin', 'Lih-Jen', 'Kuei Shan (KSS)', 'GCA', 'Morrison', 'Nanshan', 'KCIS Hsinchu', 'IBSH', 'NEHS', 'PAS', 'HIS', 'HCAS', 'Public junior / senior high', 'Homeschool'] },
    grade: { label: 'Your child’s current grade', error: 'Please choose a grade.' },
    interests: { label: 'What interests you', error: 'Please choose at least one.',
      options: [['research', 'Research & projects'], ['lab', 'Lab courses'], ['competition', 'Academic competitions'], ['tests', 'Tests & school subjects'], ['advise', 'Not sure yet']] },
    parentName: { label: 'What should we call you', error: 'Please write a name we can use.' },
    phone: { label: 'Mobile', error: 'Please enter a 10-digit number starting 09, or add a country code.' },
    message: { label: 'Anything you would like us to know first' },
    consent: { pre: 'I have read the ', post: ' and agree to be contacted about this enquiry.', error: 'Please tick the consent box.' },
    fix: '{n} fields need another look.',
    sending: 'Sending…',
    failed: 'The connection dropped, so it was not sent. Your answers are still here; please try again.',
    notConnected: 'The form cannot send just now. Your answers are kept for you.',
    preview: 'Preview mode: nothing was actually sent this time.',
    done: {
      h2: 'Thank you, we have it',
      next: 'We will call the mobile you left and find a time for the consultation together.',
      nextDays: 'We will call the mobile you left within {n} working days and find a time for the consultation together.',
      another: 'Book for another child',
      line: 'For a quicker reply, you can also add us on LINE (ID: {id}).',
      lineBtn: 'Add us on LINE',
      lineText: 'Hello, I have just filled in the GEMS Academy consultation form ({summary}).',
      heard: { label: 'How did you hear about GEMS', hint: '', thanks: 'Thank you, noted.',
        options: [['friend', 'Friend or family'], ['school', 'School or teacher'], ['search', 'Web search'], ['social', 'Social media'], ['event', 'Event or forum'], ['other', 'Other']] },
      home: 'Back to the home page',
    },
    summary: { grade: 'G{g}', sep: ' · ', join: ', ', interests: 'Interested in: ' },
  },

  privacy: {
    title: 'Privacy policy and data notice | GEMS Academy',
    description: 'How GEMS Academy collects, uses and protects the personal data you give in the consultation form.',
    h1: 'Privacy policy and data notice',
    updated: 'Version {v}',
    intro: 'What you write in the consultation form is used only to answer this enquiry and arrange a conversation. This notice follows Article 8 of Taiwan’s Personal Data Protection Act.',
    sections: [
      { h: 'Who collects it', p: ['{entity} (“we”), {district}.'] },
      { h: 'Why', p: ['To answer your enquiry, arrange a conversation and follow up on this enquiry.'] },
      { h: 'What we collect', p: ['The name you would like us to call you and your mobile number; the student’s school and grade; the directions you chose and your message (optional); how you heard of us (optional); and the technical record needed to handle the enquiry: the time sent, the page language, the page you came from and the seconds spent filling in the form (used to stop bots).', 'The form does not ask for ID numbers, transcripts or health information; please do not add them to your message.'] },
      { h: 'How long, where, by whom and how', p: ['Period: from the day you send it until the purpose of this enquiry is complete; you may ask us to delete it sooner at any time. For enrolled students, the enrolment documents apply.', 'Place and people: the data is used in Taiwan. It is kept in the Google cloud services we use (their servers may be outside Taiwan), and each enquiry is also emailed to the work mailbox of the staff who handle it; only the staff who handle enquiries and teaching can see it. We do not sell it or pass it to third parties for marketing.', 'How: we contact you the way you chose in the form.'] },
      { h: 'Your rights', p: ['Under Article 3 of the Act you may ask us to let you see your data, give you a copy, add to or correct it, stop collecting, processing or using it, and delete it. {contact}'] },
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
