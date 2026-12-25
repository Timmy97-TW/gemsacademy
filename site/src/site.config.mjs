// Site-wide facts in one place. Anything set to null is not known yet and is simply not shown:
// the site never prints an address, phone number or reply time the academy has not confirmed.
// Fill these in, run `node build.mjs`, and every page picks them up.
export default {
  name: 'GEMS Academy',
  // Set once the domain is known (no trailing slash), e.g. 'https://www.example.com'. Adds canonical + hreflang links.
  origin: 'https://www.gems.com.tw',
  // the path the site is served under (第三十二批): GitHub Pages project site → '/gemsacademy/'. Only 404.html uses it,
  // because that page is shown at any depth of address; every other page links relatively. Change it with the domain.
  base: '/',

  langs: [
    { code: 'zh', htmlLang: 'zh-Hant-TW', og: 'zh_TW', prefix: '', label: '中文', short: '中', name: '中文' },
    { code: 'en', htmlLang: 'en', og: 'en_US', prefix: 'en', label: 'EN', name: 'English' },
  ],

  contact: {
    district: { zh: '台北市內湖區', en: 'Neihu, Taipei' },
    address: { zh: '台北市內湖區成功路三段174巷15號2樓之1', en: '2F-1, No. 15, Ln. 174, Sec. 3, Chenggong Rd., Neihu\u00a0Dist.,\u00a0Taipei' },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('台北市內湖區成功路三段174巷15號'),
    phone: '02-8792-4755',
    email: null,     // 'hello@…'
    // the academy's LINE ID (2026-12-10: a personal ID, the mobile number on the printed flyer). An ID that starts
    // with @ is an Official Account; any other is a personal ID, opened with line.me/ti/p/~<id>.
    lineId: '0931050195',
    hours: null,     // { zh: '週二至週日 10:00–20:00', en: 'Tue–Sun 10:00–20:00' }
    replyDays: null, // working days until the first reply, e.g. 2 — only shown when set
    // 2026-12-22（Jason WEB-006）：頁尾的社群連結
    social: [
      { icon: 'fb', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100083182389754' },
      { icon: 'ig', label: 'Instagram', url: 'https://www.instagram.com/gems.academy_/' },
      { icon: 'ig', label: 'iGEM Instagram', url: 'https://www.instagram.com/gems_taiwan/' },
    ],
  },

  form: {
    // The Google Apps Script web-app URL (see ops/apps-script/README.md). While this is empty the
    // form cannot send: it says so plainly and never shows a success message.
    endpoint: 'https://script.google.com/macros/s/AKfycbyvePim3p4w6EajmakbadanuTcj7QhppLBQefyEMtIxQX66mJ0x_0SG0novuHuWWV46/exec',
    consentVersion: '2026-12-25',
    // A submission faster than this many seconds after the page loaded is treated as a bot.
    minSeconds: 4,
  },

  legal: {
    entity: null,        // the registered name of the organisation that collects the data
    // the number a parent can look up on a government register, written as it should appear,
    // e.g. '立案字號：北市教…字第…號' or '統一編號 12345678'. Shown beside the name in the footer and the privacy notice.
    registration: null,
    privacyContact: 'jason.wang@gems.com.tw' // who to write to about personal data; shown on the privacy page only
  },
};
