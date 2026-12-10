// Site-wide facts in one place. Anything set to null is not known yet and is simply not shown:
// the site never prints an address, phone number or reply time the academy has not confirmed.
// Fill these in, run `node build.mjs`, and every page picks them up.
export default {
  name: 'GEMS Academy',
  // Set once the domain is known (no trailing slash), e.g. 'https://www.example.com'. Adds canonical + hreflang links.
  origin: null,

  langs: [
    { code: 'zh', htmlLang: 'zh-Hant-TW', og: 'zh_TW', prefix: '', label: '中文', short: '中', name: '中文' },
    { code: 'en', htmlLang: 'en', og: 'en_US', prefix: 'en', label: 'EN', name: 'English' },
  ],

  contact: {
    district: { zh: '台北市內湖區', en: 'Neihu, Taipei' },
    address: null,   // { zh: '…路…號…樓', en: '…' }
    mapUrl: null,    // a Google Maps link to the door
    phone: null,     // '02-xxxx-xxxx'
    email: null,     // 'hello@…'
    lineId: null,    // LINE Official Account ID with the @, e.g. '@gemsacademy'
    hours: null,     // { zh: '週二至週日 10:00–20:00', en: 'Tue–Sun 10:00–20:00' }
    replyDays: null, // working days until the first reply, e.g. 2 — only shown when set
    instagram: null,
    facebook: null,
  },

  form: {
    // The Google Apps Script web-app URL (see ops/apps-script/README.md). While this is empty the
    // form cannot send: it says so plainly and never shows a success message.
    endpoint: '',
    consentVersion: '2026-12',
    // A submission faster than this many seconds after the page loaded is treated as a bot.
    minSeconds: 4,
  },

  legal: {
    entity: null,        // the registered name of the organisation that collects the data
    // the number a parent can look up on a government register, written as it should appear,
    // e.g. '立案字號：北市教…字第…號' or '統一編號 12345678'. Shown beside the name in the footer and the privacy notice.
    registration: null,
    privacyContact: null // who to write to about personal data (defaults to contact.email)
  },
};
