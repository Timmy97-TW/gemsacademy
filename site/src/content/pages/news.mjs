// 最新消息（/news/）。只記有日期、查得到的事：首頁「成果」那份紀錄（2026.09 學術研討會、2026.11 iGEM Grand Jamboree）
// 與 iGEM 頁寫過的事（2026 年的公開論壇）。2021–2025 各年的題目沿用 iGEM 頁的內容（t.igem.years）。
// 要加一則消息：在 items 最前面加一筆（date 寫 'YYYY.MM'），中英各一份。不要寫業主沒給過的事。
export default {
  zh: {
    meta: {
      title: '最新消息｜GEMS Academy',
      description: 'GEMS Academy 的消息與紀錄：2026 年 iGEM Grand Jamboree 高中組三個獎項、學術研討會的研究海報，以及 2021 年以來每一年的 iGEM 題目。',
    },
    kicker: '最新消息',
    h1: '有日期、|查得到的事',
    lead: '比賽、報告與活動，|發生過的記在這一頁。',
    items: [
      {
        date: '2026.11', tag: 'iGEM',
        title: 'iGEM Grand Jamboree・巴黎：|高中組三個獎項',
        p: '第六年的隊伍在 Grand Jamboree 高中組拿下三個獎項：量測、硬體，以及把研究和人連起來的整合人類實踐。',
        awards: [['Best Measurement', '最佳量測'], ['Best Hardware', '最佳硬體'], ['Best Integrated Human Practices', '最佳整合人類實踐']],
        photo: 'jam-stage-award', alt: '學生站在 Grand Jamboree 的舞台上，高舉獎盃',
        href: 'igem', link: '看 iGEM 的六年',
      },
      {
        date: '2026.09', tag: '研討會',
        title: '學術研討會：|研究海報，向教授報告',
        p: '學生把研究做成一張海報，在學術研討會上向教授報告。',
        photo: 'poster-professor-1', alt: '學生在研討會上向教授講解研究海報',
        href: 'research', link: '看研究怎麼做',
      },
      {
        date: '2026', tag: '論壇',
        title: '在 GEMS 的教室，|一場公開論壇',
        p: '2026 年的隊伍辦了一場公開論壇。他們的設計，是在拜訪農民、辦過論壇之後改出來的。',
        photo: 'forum-audience', alt: 'GEMS 教室裡坐滿聽眾的公開論壇',
        href: 'igem', link: '看 2026 的題目',
      },
    ],
    archive: {
      h2: '更早的紀錄',
      p: '2021 到 2025，每一年一支隊伍、一個題目。',
      link: '看 wiki', all: '看 iGEM 的六年',
    },
    close: {
      h2: '下一則消息，|也許有|您的孩子',
      p: '先聊聊他|現在喜歡什麼。',
    },
  },
  en: {
    meta: {
      title: 'News | GEMS Academy',
      description: 'News and the record at GEMS Academy: three High School awards at the 2026 iGEM Grand Jamboree, research posters at an academic symposium, and every iGEM project since 2021.',
    },
    kicker: 'News',
    h1: 'Things with a date, that can be checked',
    lead: 'Competitions, talks and events: what has happened is kept on this page.',
    items: [
      {
        date: '2026.11', tag: 'iGEM',
        title: 'iGEM Grand Jamboree, Paris: three High School awards',
        p: 'The sixth-year team took three High School awards at the Grand Jamboree: measurement, hardware, and integrated human practices, the award for tying research to people.',
        awards: [['Best Measurement'], ['Best Hardware'], ['Best Integrated Human Practices']],
        photo: 'jam-stage-award', alt: 'Students on the Grand Jamboree stage, holding a trophy up',
        href: 'igem', link: 'See six years of iGEM',
      },
      {
        date: '2026.09', tag: 'Symposium',
        title: 'Academic symposium: research posters, presented to professors',
        p: 'Students turned their research into a poster and presented it to professors at an academic symposium.',
        photo: 'poster-professor-1', alt: 'A student explaining a research poster to a professor',
        href: 'research', link: 'See how research is done',
      },
      {
        date: '2026', tag: 'Forum',
        title: 'A public forum in the GEMS classroom',
        p: 'The 2026 team held a public forum. Their design was revised after visiting farmers and after that forum.',
        photo: 'forum-audience', alt: 'A public forum in the GEMS classroom, every seat taken',
        href: 'igem', link: 'See the 2026 project',
      },
    ],
    archive: {
      h2: 'Earlier years',
      p: 'From 2021 to 2025: one team and one project each year.',
      link: 'Read the wiki', all: 'See six years of iGEM',
    },
    close: {
      h2: 'The next entry may be your child’s',
      p: 'Start by telling us what they like now.',
    },
  },
};
