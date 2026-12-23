// English copy. Voice: a teacher's letter. Report what students did, with dates; no superlatives
// except the award names themselves.
export default {
  cta: 'Book a consultation',
  talk: 'Talk to us first',
  ctaShort: 'Book', // the nav's button on a 320px phone, where the whole label would push the menu button off the screen
  meta: {
    title: 'GEMS Academy: research, lab courses, competitions and school subjects for Grades 5 to 12 in Neihu, Taipei',
    description: 'Research, lab courses, academic competitions and admissions tests for Grades 5 to 12 in Neihu, Taipei. GEMS teams have won iGEM gold six years running.',
  },
  nav: {
    skip: 'Skip to content', aria: 'Main', menu: 'Menu', expand: 'Show %s links',
    // 2026-12-10 restructure: the site stands on three pillars. About = who we are; Research = the work
    // (iGEM folded in, first); Programs, FAQ and the consultation button = getting started.
    // Collaboration, joining a team and checking the results live in the footer.
    contact: 'Contact us', contactShort: 'Contact', courses: 'Tests & subjects', home: 'Home',
    items: [
      { href: 'about', label: 'About', cols: [
        { id: 'about', href: 'about', title: 'GEMS', line: 'What we believe and how we do research.' },
        { id: 'admissions', href: 'admissions', title: 'Admissions & competitions', line: 'University admissions and academic competition results.' },
        { id: 'team', href: 'about/team', title: 'GEMS team', line: 'The teachers who lead research, and the staff here every day.' },
        { id: 'join', href: 'join', title: 'Join us', line: 'Researchers, teachers, competition coaches, administrators and admissions advisers.' },
      ] },
      { href: 'research', label: 'Research', cols: [
        { id: 'igem', href: 'igem', title: 'Six years of iGEM', line: 'Six projects and six gold medals, 2021 to 2026.' },
        { id: 'works', href: 'works', title: 'Research output', line: 'Six years of papers, devices, software and teaching materials.' },
        { id: 'collaborate', href: 'collaborate', title: 'Collaborations', line: 'The universities, institutes, companies and farmers the teams have consulted and visited.' },
      ] },
      { href: 'programs', label: 'Programmes' },
      { href: 'news', label: 'GEMS News' },
      { href: 'faq', label: 'FAQ' },
    ],
  },
  a11y: { pause: 'Pause the photographs', play: 'Play the photographs', prev: 'Previous photograph', next: 'Next photograph' },
  hero: {
    kicker: 'Neihu, Taipei', // 2026-12-16 (Lika, WEB-005 item 2): no founding year
    record: { date: '2026.11', label: 'iGEM Grand Jamboree, Paris: three High School awards' },
    // 2026-12-16 (Lika, WEB-005 item 1): all four kinds of programme, not research alone; was 'A Science Research Incubator'
    h1: 'Research, Labs,\nCompetitions &\u00a0Subjects', // the no-break space keeps “&” on the line with “Subjects”
    lead: 'Students from different schools do research, take lab courses, prepare for academic competitions, and keep up with tests and school subjects.',
    alt: 'Three students in lab coats working together with beakers at the lab bench',
    altWide: 'Ten students around the bench running a gel, the steps on the screen',
    float: { label: 'iGEM 2021–2026', title: 'Six years, six gold medals' },
    stripLabel: 'The lab, the field and the presentations at GEMS',
    strip: [
      { slug: 'cabinet-over-shoulder', alt: 'Over a student’s shoulder: gloved hands handling a culture plate with tweezers' },
      { slug: 'plate-seedlings-hand', alt: 'A hand holding a round plate covered in green seedlings' },
      { slug: 'field-woods-backs', alt: 'Students in team shirts walking in a line down a path into the trees, seen from behind' },
      { slug: 'lab-plate-draw', alt: 'Gloved hands spreading bacteria on a culture plate with a glass rod' },
      { slug: 'jam-cheer-fists', alt: 'In the audience at the awards ceremony in Paris, students in team shirts on their feet, fists raised, seen from behind' },
      { slug: 'pipette-hands', alt: 'Gloved hands holding a micropipette, spotting a sample onto a test strip' },
      { slug: 'seedling-roots', alt: 'A gloved hand lifting a seedling with long roots with tweezers' },
      { slug: 'field-kneel-soil', alt: 'A student in a team shirt kneeling in a field, both hands in the turned soil' },
      { slug: 'incubator-two-backs', alt: 'Two students in lab coats seen from behind, reaching together for tubes glowing green' },
      { slug: 'plantlets-hand', alt: 'A hand holding a culture dish of newly sprouted seedlings' },
      { slug: 'plate-two-heads', alt: 'Two students in lab coats with their heads bowed, picking seeds from the same plate' },
      { slug: 'data-map-hands', alt: 'A hand wiring a white model in the shape of Taiwan, tools on the bench' },
    ],
  },
  programmes: {
    h2: 'Four kinds of programme',
    p: 'From research to tests and school subjects: start with what suits your child’s grade and interests.', // 2026-12-16 (Lika, WEB-005 item 6): the four weigh the same
    link: 'See all programmes and grades',
    rows: [
      { key: 'research', name: 'Research & projects', line: 'Reading papers, running experiments, then writing up and presenting the results.', photo: 'lab-bench-backs', alt: 'Students in lab coats working along the bench in the lab' },
      { key: 'lab', name: 'Lab courses', line: 'Lab technique, observation and record-keeping.', photo: 'pipette-hands', alt: 'A gloved hand holding a micropipette, spotting a sample onto a test strip' },
      { key: 'clubs', name: 'Academic competitions', line: 'GEMS Clubs: biology, physics, chemistry, economics and data science.', photo: 'class-lesson', alt: 'A class in session in the large classroom, students at wooden desks seen from behind' },
      { key: 'tests', name: 'Tests & school subjects', line: 'SAT, AP and IB, and GPA in international curriculum subjects.', photo: 'class-lecture-wide', alt: 'A full classroom, students at wooden desks with their laptops open' },
    ],
  },
  lab: {
    h2: 'A university\u2011level research lab', // 2026-12-16 (Lika, WEB-005 item 4): was 'Our own biology lab in Neihu'; a no-break hyphen, so phones never split “university-level”
    photos: [
      { slug: 'bench-tubes', alt: 'A small centrifuge on the bench, a row of tubes with handwritten labels, and a micropipette', lead: true },
      { slug: 'cabinet-pipette-back', alt: 'A student seen from behind, adding a sample with a micropipette' },
      { slug: 'notebook-bluelight', alt: 'A student bent over samples under blue light, a filled lab notebook in the foreground' },
      { slug: 'tubing-hands', alt: 'Gloved hands connecting tubing above a measuring cylinder' },
    ],
  },
  field: {
    h2: 'Outside the lab',
    p2: 'After one full project, students know whether they prefer lab work, coding or talking with farmers.',
    rows: [
      [
        { photo: 'field-farmer-kneel', where: 'In the field', alt: 'A farmer kneeling at the edge of a field, pointing at seedlings as two students crouch beside her' },
        { photo: 'out-nchu-poster', where: 'Academia', alt: 'At a symposium, a student seen from behind pointing at a poster for two professors' },
        { photo: 'out-chbio-showroom', where: 'Industry', alt: 'Two students in team shirts, seen from behind, looking at products in a company showroom' },
      ],
      [
        { photo: 'out-forum-dadaocheng-wide', where: 'Public forums', alt: 'A panel talk: a full audience seen from behind, facing the speaker and the screen' },
        { photo: 'out-school-yonghe', where: 'Wider impact', alt: 'A junior high classroom: two team members presenting at the board, students seen from behind' },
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
    p: 'Years of work, from first foundations to university applications, joined from single points into the whole\u00a0picture.',
    steps: [
      { mark: 'Point', h3: 'Foundations', p: 'Lab technique, research methods, data science and advanced coursework, taught step by step.', note: 'Each piece of hands-on work is a chance to find an interest.' },
      { mark: 'Line', h3: 'Projects & competitions', p: 'Separate skills become one direction: long-term research, journal publication, iGEM and international academic competitions.', note: 'Students prepare together in GEMS Clubs and help lead others.' },
      { mark: 'Whole picture', h3: 'Applications', p: 'Years of research and competitions, with SAT and AP preparation, brought together in one personal portfolio.', note: 'Photographs from 2021 to 2026.' },
    ],
    // a filled-in application form (2026-12-23); the form's own wording and fields are in home.mjs
    form: {
      h2: 'Years of work, in one application',
      p: 'What they did, in which years and in what role: it is all in the portfolio.',
      label: 'The activities part of a university application, filled in with sample content',
      note: 'Sample content, not a real student’s record',
      photos: [
        { slug: 'grow-pot-june', alt: 'Hands around a red pot, planting small seedlings in soil' },
        { slug: 'grow-stakes-aug', alt: 'Two hands staking tall, flowering Arabidopsis plants' },
      ],
    },
  },
  // the home page's three plain entries into the research pages (2026-12-10)
  paths: {
    h2: 'Students’ research',
    items: [
      { to: 'igem', name: 'Six years of iGEM', line: 'One project a year, worked on all year. Six gold medals in six years.', photo: 'good-igem24-stage', alt: 'The 2024 Grand Jamboree stage, the team presenting in front of the large screen' },
      { to: 'works', name: 'Research output', line: 'Papers, devices, software and teaching materials made by students.', photo: 'lpa-incubator-green', alt: 'The light plate the 2026 team built, in an incubator, its tubes glowing green' },
      { to: 'collaborate', name: 'Collaborations', line: 'The universities, institutes, companies and farmers the teams have consulted.', photo: 'textile-visit', alt: 'The 2025 team visiting a textile recycler, members in team shirts seen from behind' },
    ],
    paper: { h3: 'Student research, published', title: 'Engineering <i>Thermobifida fusca</i> cutinase variants for the sustainable recycling of PET from cotton-blended textiles', p: 'The 2025 project, with nearly six more months of experiments and two rounds of review, in an international journal.', link: 'Read the paper', out: ' (opens in a new tab)', url: 'https://www.frontiersin.org/journals/systems-biology/articles/10.3389/fsysb.2026.1914536/full' },
  },
  admit: {
    h2: 'Where GEMS students were admitted',
    p: '',
    link: 'See all {n} universities and the competition awards',
    wall: 'Crests of {k} of the {n} universities that have admitted GEMS students; all are on the admissions page',
  },
  faq: {
    h2: 'Questions parents ask',
    p: 'Anything not listed here, ask us at the consultation.',
    items: [
      { q: 'Is GEMS a cram school?', a: 'Not a traditional one. We teach school subjects and admissions tests too, and we have a university-level research lab where students run experiments and projects.' },
      { q: 'New to lab work. Is that fine?', a: 'Yes. Choose “Not sure, please advise” and we find a starting point together.' },
      { q: 'Do schools and grades mix in one research project?', a: 'Yes. Students in different grades and from different schools work on the same research.' },
      { q: 'Where are the programme details and fees?', a: 'Fees and times depend on programme and grade; we go through all of it at the consultation.' },
    ],
  },
  door: {
    h2: 'How a consultation works',
    p: 'Tell us a little about your child first, so that when we get in touch, we can get straight to it.',
    steps: ['Fill in a short form.', 'We prepare for your child’s grade and interests, then set a time.', 'We talk about your child, then you decide whether to start.'],
    formTitle: 'Start with two questions',
    next: 'Continue',
    // 第六十二批: used while the form has no address (form.endpoint); nothing here mentions a form
    off: {
      p: 'Tell us your child’s grade and areas of interest, so we can get straight to the point when we talk.',
      steps: ['Message us on LINE, or call.', 'We prepare for your child’s grade and interests, then set a time.', 'We talk about your child, then you decide whether to start.'],
      next: 'Contact us',
    },
    photo: 'hallway-gems-board',
    alt: 'The glass board in the hallway, with GEMS Academy written on it by hand',
  },
  close: {
    h2: 'Every child is a gemstone, shaped one facet at a time',
    p: 'It is fine not to be sure yet. Tell us what your child enjoys.',
  },
  redirect: { title: 'This page has moved | GEMS Academy', line: 'This page is now part of Programmes.', link: 'Go to Programmes',
    teachers: { title: 'This page has been removed | GEMS Academy', line: 'This page has been removed. Taking you to Collaborations.', link: 'Go to Collaborations' },
    outreach: { title: 'This page has been removed | GEMS Academy', line: 'This page has been removed. Taking you to Collaborations.', link: 'Go to Collaborations' },
    safety: { title: 'This page has been removed | GEMS Academy', line: 'This page has been removed. Taking you to the home page.', link: 'Go to the home page' },
  },
  footer: {
    lede: 'Research and school subjects for Grades 5 to 12 in Neihu, Taipei',
    who: 'Who we are', what: 'The research', start: 'Getting started', contact: 'Contact', privacy: 'Privacy',
    about: 'GEMS', research: 'Research process',
    share: 'Share on LINE', motto: 'Passion · Vision · Mission',
  },

  // 2026-12-11：iGEM 頁的文案搬到 src/content/pages/igem.mjs（建置時整塊取代 t.igem），原本這裡的整段刪除。

  // 2026-12-10 架構調整：/courses/ 與 /clubs/ 併進 /programs/（src/content/pages/programs.mjs 的 tests、clubs 兩段），
  // 原本這裡的兩整段文案隨之刪除；舊網址留成轉址頁（src/pages/redirect.mjs）。

  // ───────────── About (/about/) ─────────────
  // The enquiry form (/enquire/). 2026-12-11 (owner): two steps. Step 1: school (a text field with suggestions), grade,
  // interests. Step 2: name, mobile, anything to tell us first (optional), one line of consent.
  form: {
    title: 'Book a consultation | GEMS Academy',
    description: 'Book a consultation with GEMS Academy in two steps: tell us about your child, then how to reach you. No school reports needed.',
    h1: 'Book a consultation',
    intro: 'No school reports needed.',
    reach: { title: 'Reach us directly', line: 'LINE ID', phone: 'Phone', address: 'Address', map: 'Open in Google Maps' },
    // 第六十二批: while the form has no address, this page is a message ready to send on LINE, with the LINE ID, phone and address
    off: {
      description: 'Book a consultation with GEMS Academy in Neihu, Taipei: message us on LINE, or call. No school reports needed.',
      lead: 'Message us on LINE, or call.',
      way: 'Getting to GEMS', alt: 'A paper cup with the GEMS logo on a wooden classroom table',
      msgLabel: 'LINE message', copyMsg: 'Copy message', copyId: 'Copy', copyIdLabel: 'Copy LINE ID', copied: 'Copied', copyFailed: 'Could not copy. Please select the text instead.',
      msg: { hello: 'Hello. ', grade: 'My child is in G{g}. ', want: 'We would like to know more about {list}.', join: ', ', lower: true, advise: 'We are not sure which area to choose yet and would like to talk first.', none: 'We would like to book a consultation.' },
    },
    privacyLink: 'privacy notice',
    progress: 'Step {n} of 2',
    optional: 'Optional', multi: 'Choose any', optionalMulti: 'Optional',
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
    interests: { label: 'Areas of interest', error: 'Please choose at least one.',
      options: [['research', 'Research & projects'], ['lab', 'Lab courses'], ['competition', 'Academic competitions'], ['tests', 'Tests & school subjects'], ['advise', 'Not sure yet']] },
    parentName: { label: 'What should we call you', error: 'Please write a name we can use.' },
    phone: { label: 'Mobile', error: 'Please enter a 10-digit number starting 09, or add a country code.' },
    times: { label: 'Good times to reach you', options: [['weekday-day', 'Weekdays'], ['weekday-eve', 'Evenings'], ['weekend', 'Weekends']] },
    message: { label: 'Anything you would like us to know first' },
    more: 'Add a note (optional)',
    use: 'Used only to contact you, arrange the consultation and keep internal counts.',
    consent: { pre: 'I have read the ', post: ' and agree to be contacted about this enquiry.', error: 'Please tick the consent box.' },
    fix: 'Please check the fields marked below ({n}).',
    sending: 'Sending…',
    failed: 'It was not sent. Your answers are still here; please try again.',
    unsure: 'We did not get a confirmation, so it may not have arrived. Your answers are still here. Please press “Send request” again; it will not be recorded twice.',
    invalid: 'It was not sent. One of the answers could not be read; please check the grade, mobile number and other fields, then try again.',
    failReach: 'You can also copy your answers and send them to us on LINE, or call us.',
    copyForm: 'Copy my answers',
    copyText: { hello: 'Hello. We would like to book a consultation.', child: 'Child: G{grade}, {school}', interests: 'Interested in: {v}', name: 'Name: {v}', phone: 'Mobile: {v}', times: 'Good times to reach me: {v}', message: 'Message: {v}', join: ', ' },
    preview: 'Preview mode: nothing was actually sent this time.',
    done: {
      h2: 'Thank you, we have it',
      next: 'We will call the mobile you left and find a time for the consultation together.',
      nextDays: 'We will call the mobile you left within {n} working days and find a time for the consultation together.',
      another: 'Book for another child',
      heard: { label: 'How did you hear about GEMS', thanks: 'Thank you, noted.', failed: 'This answer was not saved. Your booking is not affected.',
        options: [['friend', 'Friend or family'], ['school', 'School or teacher'], ['search', 'Web search'], ['social', 'Social media'], ['event', 'Event or forum'], ['other', 'Other']] },
    },
  },

  // 第三十二批：dist/404.html, beside the Chinese text (zh.mjs notFound)
  notFound: {
    title: 'Page not found | GEMS Academy',
    description: 'There is no page at this address.',
    h1: 'Page not found',
    line: 'The address may be mistyped, or the page may have moved.',
    home: 'Back to the home page',
  },
  privacy: {
    title: 'Privacy policy and data notice | GEMS Academy',
    description: 'How GEMS Academy collects, uses and protects the personal data you give in the consultation form.',
    h1: 'Privacy policy and data notice',
    updated: 'Version {v}',
    intro: 'What you write in the consultation form is used only to answer this enquiry, arrange a conversation and keep internal counts. This notice follows Article 8 of Taiwan’s Personal Data Protection Act.',
    sections: [
      { h: 'Who collects it', p: ['{entity} (“we”), {district}.'] },
      { h: 'Why', p: ['To answer your enquiry, arrange a conversation and follow up on this enquiry, and to count enquiries internally (for example, how many for each grade or area).'] },
      { h: 'What we collect', p: ['The name you would like us to call you, your mobile number and good times to reach you (optional); the student’s school and grade; the areas of interest you chose and your message (optional); how you heard of us (optional); and the record needed to handle the enquiry: the time sent, the language used and the version of this notice you agreed to. The seconds spent filling in the form are used only to stop bots and are not kept.', 'The form does not ask for ID numbers, transcripts or health information; please do not add them to your message.'] },
      { h: 'How long, where, by whom and how', p: ['Period: we keep it from the day you send it, with no set end date; you may ask us to delete it at any time, as described under “Your rights” below. For enrolled students, the enrolment documents apply.', 'Place and people: the data is used in Taiwan. It is kept in the Google cloud services we use (their servers may be outside Taiwan), and each enquiry is also emailed to our company mailbox; only the staff who handle enquiries and teaching can see it. We do not sell it or pass it to third parties for marketing.', 'How: we contact you on the mobile number you left.'] },
      { h: 'Your rights', p: ['Under Article 3 of the Act you may ask us to let you see your data, give you a copy, add to or correct it, stop collecting, processing or using it, and delete it. {contact}'] },
      { h: 'If you leave a field empty', p: ['If a field not marked “Optional” is left empty, we cannot contact you or arrange a consultation.'] },
      { h: 'Students under 18', p: ['A student who fills in the form should fill in the contact details together with a parent. We contact the parent first, say where the details came from, and arrange anything further only with the parent’s agreement.'] },
      { h: 'Photographs on this site', p: ['Every photograph on this site is a real record of GEMS students and teachers in courses and activities. Some of the iGEM competition photographs are official ones published by iGEM; in the others, students are mostly shown from behind, in profile or with their faces blurred. If you or your child appear in one and would like it taken down, please contact us.'] },
      { h: 'Cookies and third-party services', p: ['This site uses no advertising or tracking cookies. A half-finished form is kept only on your own device (the browser’s local storage) and is removed when you send it or press “Clear and start again”. After you send it, your name, mobile number and good times to reach you stay in this browser tab so you can book for another child; closing the tab clears them.', 'Web fonts are served by Google Fonts; loading them connects your browser to Google’s servers.'] },
    ],
    contactSet: 'Write to {email}; we answer within the period the law sets.',
    contactUnset: 'Tell us when we contact you; we answer within the period the law sets.',
    back: 'Back to the home page',
  },
};
