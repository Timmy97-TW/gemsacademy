/**
 * GEMS Academy — 諮詢表單後台（Google Apps Script，綁在一份 Google 試算表上）
 *
 * 網站的諮詢表單把一筆 JSON 送到這支程式的網址；這支程式負責：
 *   1. 檢查資料（必填、長度、同意個資、擋機器人），不合格就不寫入
 *   2. 寫進「諮詢」工作表，一筆一列，欄位已換成中文，OP 不用再整理
 *   3. 自動加上「標籤」「優先度」「建議負責人」（依「分派規則」工作表）
 *   4. 找出重複送出（30 天內同一支手機或同一個 Email），標在「重複於」欄
 *   5. 寄一封通知信給 OP（主旨一行就看得出年級、方向、急不急）
 *   6. 每個上班日早上寄「還沒處理」清單（選用，執行一次 installTriggers 才會開始）
 *
 * 安裝步驟見同資料夾的 README.md。第一次請先執行 setup()。
 */

// ------------------------------------------------------------------ 設定
const SHEET = '諮詢';
const RULES = '分派規則';
const TZ = 'Asia/Taipei';
const DUP_DAYS = 30;          // 幾天內同手機／Email 視為重複
const STALE_HOURS = 24;       // 超過幾小時還是「新進」就列進每日提醒
const MAX_PER_HOUR = 60;      // 每小時最多收幾筆，超過視為被灌水，先擋下來
const STATUSES = ['新進', '未接通', '已聯絡', '已約談', '已報名', '暫緩', '無效'];
const OPEN = ['新進', '未接通'];   // 還沒聯絡上的：會列進每日提醒

// 欄位：[程式用的名字, 試算表上的標題, 欄寬]
const COLS = [
  ['ref_id', '預約編號', 150], ['submitted_at', '送出時間', 140], ['status', '狀態', 80], ['tries', '已聯絡幾次', 80],
  ['owner', '負責人', 90], ['urgency', '優先度', 70], ['tags', '標籤', 200], ['summary', '一行摘要', 260],
  ['student_name', '學生', 90], ['grade', '年級', 60], ['school_type', '學校', 150], ['curriculum', '課程體系', 100],
  ['interests', '想了解的方向', 220], ['research_topic', '想研究的主題', 200], ['competition', '競賽學科', 120],
  ['test_target', '考試', 110], ['subjects', '學科', 130], ['start_when', '希望開始', 90], ['message', '留言', 260],
  ['filler_role', '填表人', 80], ['parent_name', '聯絡人姓名', 100], ['phone', '手機', 120], ['email', 'Email', 200],
  ['contact_channel', '希望聯絡方式', 100], ['contact_times', '方便時段', 130],
  ['heard_from', '怎麼知道 GEMS', 110], ['dup_of', '重複於', 150], ['staff_notes', '內部備註', 260],
  ['marketing_opt_in', '願收活動消息', 90], ['consent_at', '同意個資時間', 150], ['consent_version', '告知版本', 80],
  ['lang', '語言', 50], ['utm_source', '來源代碼', 90], ['page_url', '送出頁面', 160], ['elapsed_s', '填寫秒數', 70],
];
const KEYS = COLS.map(c => c[0]);
const col = key => KEYS.indexOf(key) + 1;

// 表單選項 → 試算表上顯示的中文。網站改了選項，這裡要跟著改。
const L = {
  role: { parent: '家長', student: '學生本人', other: '其他' },
  // 學校選擇題（2026-12-10）。網站的選項在 site/src/content/zh.mjs 的 form.school.groups，兩邊代碼要一致。
  // 選「其他」時，家長打的校名在 d.school_other，寫進同一欄。
  school: {
    tas: 'TAS', tes: 'TES', 'kcis-xiugang': 'KCIS 秀岡', 'kcis-linkou': 'KCIS 林口', 'kcis-qingshan': 'KCIS 青山', aaia: 'AAIA', dis: 'DIS', fhjh: 'FHJH 復興', wego: 'WEGO 薇閣',
    tsaihsing: '再興', chingshin: '靜心', lihjen: '立人', kss: '奎山 KSS', gca: 'GCA 恩慈', morrison: 'Morrison', nanshan: '南山',
    'kcis-hsinchu': 'KCIS 新竹', ibsh: 'IBSH', nehs: 'NEHS 竹科實中', pas: 'PAS', his: 'HIS', hcas: 'HCAS',
    public: '公立國中／高中', overseas: '海外（線上）', homeschool: '自學', other: '其他',
  },
  curriculum: { ap: 'AP', ib: 'IB', igcse: 'IGCSE／A-Level', tw108: '108 課綱', other: '其他／不確定' },
  interests: { research: '研究與專題', lab: '實驗課程', competition: '學科競賽', tests: '升學考試', subjects: '學校學科與英文', advise: '請給建議' },
  competition: { biology: '生物', chemistry: '化學', physics: '物理', math: '數學', humanities: '人文', economics: '經濟' },
  tests: { ap: 'AP', ib: 'IB', igcse: 'IGCSE／A-Level', sat: 'SAT', psat: 'PSAT', toefl: 'TOEFL', ielts: 'IELTS', ssat: 'SSAT', isee: 'ISEE' },
  subjects: { math: '數學', science: '自然', social: '社會', english: '英文閱讀與寫作' },
  start: { asap: '盡快', month: '一個月內', term: '下學期', summer: '暑假', exploring: '還在了解' },
  channel: { line: 'LINE', phone: '電話', email: 'Email' },
  times: { 'weekday-day': '平日白天', 'weekday-eve': '平日晚上', weekend: '週末' },
  heard: { friend: '親友介紹', school: '學校或老師', search: '網路搜尋', social: '社群媒體', event: '活動或論壇', other: '其他' },
};

// ------------------------------------------------------------------ 網址入口
function doGet() {
  return json({ ok: true, service: 'gems-enquiry' });
}

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'bad_json' }); }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (data.action === 'heard') return json(saveHeard(data));
    if (data.action === 'enquiry') return json(saveEnquiry(data));
    return json({ ok: false, error: 'unknown_action' });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server' });
  } finally {
    try { lock.releaseLock(); } catch (err) { /* 沒拿到鎖 */ }
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ------------------------------------------------------------------ 寫入一筆諮詢
function saveEnquiry(d) {
  // 機器人：隱藏欄位有填。回 ok 但不寫入（對方不會知道被擋）
  if (clean(d.website)) return { ok: true };

  const one = (map, v) => map[v] || '';
  const many = (map, arr) => (Array.isArray(arr) ? arr : []).map(v => map[v]).filter(Boolean).join('、');

  const grade = String(d.grade || '').replace(/\D/g, '');
  const phone = normalPhone(d.phone);
  const email = clean(d.email, 120).normalize('NFKC').toLowerCase();
  const errors = [];
  if (!/^GEMS-\d{6}-[A-Z2-9]{4}$/.test(String(d.ref_id || ''))) errors.push('ref_id');
  if (!L.role[d.role]) errors.push('role');
  if (!/^(4|5|6|7|8|9|10|11|12)$/.test(grade)) errors.push('grade');
  if (!L.school[d.school]) errors.push('school');
  const schoolName = d.school === 'other' ? clean(d.school_other, 80) : one(L.school, d.school);
  if (d.school === 'other' && !schoolName) errors.push('school_other');
  if (!many(L.interests, d.interests)) errors.push('interests');
  if (!L.start[d.start]) errors.push('start');
  if (!clean(d.parent_name)) errors.push('parent_name');
  // 聯絡資料跟著家長選的方式走：選 Email 只需要 Email；選 LINE 或電話只需要手機。另一項有填才檢查格式。
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!L.channel[d.channel]) errors.push('channel');
  if (d.channel === 'email') {
    if (!emailOk) errors.push('email');
    if (clean(d.phone) && !phone) errors.push('phone');
  } else {
    if (!phone) errors.push('phone');
    if (email && !emailOk) errors.push('email');
  }
  if (d.consent !== 'yes') errors.push('consent');
  if (errors.length) return { ok: false, error: 'invalid', fields: errors };

  const sh = sheet();
  if (tooMany(sh)) return { ok: false, error: 'busy' };

  // 同一個編號送兩次（使用者連按、網路重送）：當作成功，不重複寫
  if (findRow(sh, d.ref_id)) return { ok: true, ref_id: d.ref_id, duplicate_submit: true };

  const interests = Array.isArray(d.interests) ? d.interests : [];
  const tests = Array.isArray(d.tests) ? d.tests : [];
  // 同一位家長 30 天內送過：同年級＝重複；不同年級＝另一個孩子（手足），不算重複
  const seen = findDuplicate(sh, phone, email, 'G' + grade);
  const dupOf = seen.dup;
  const tags = makeTags(grade, d, interests);
  if (dupOf) tags.push('重複');
  if (seen.sibling) tags.push('手足');
  const owner = suggestOwner(grade, interests);
  const urgency = makeUrgency(grade, d.start, interests, tests);
  const summary = ['G' + grade, schoolName, many(L.interests, interests), one(L.start, d.start)].filter(Boolean).join('・');

  const row = {
    ref_id: d.ref_id,
    submitted_at: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'),
    status: STATUSES[0],
    tries: '',
    owner: owner.name,
    urgency: urgency,
    tags: tags.join('、'),
    summary: summary,
    student_name: clean(d.student_name, 60),
    grade: 'G' + grade,
    school_type: schoolName,
    curriculum: one(L.curriculum, d.curriculum),
    interests: many(L.interests, interests),
    research_topic: clean(d.topic, 300),
    competition: many(L.competition, d.competition),
    test_target: many(L.tests, tests),
    subjects: many(L.subjects, d.subjects),
    start_when: one(L.start, d.start),
    message: clean(d.message, 1500),
    filler_role: one(L.role, d.role),
    parent_name: clean(d.parent_name, 60),
    phone: phone,
    email: email,
    contact_channel: one(L.channel, d.channel),
    contact_times: many(L.times, d.times),
    heard_from: '',
    dup_of: dupOf,
    staff_notes: '',
    marketing_opt_in: d.marketing ? '是' : '否',
    consent_at: clean(d.consent_at, 40),
    consent_version: clean(d.consent_version, 20),
    lang: d.lang === 'en' ? 'EN' : '中文',
    utm_source: clean(d.utm_source, 60),
    page_url: clean(d.page_url, 200),
    elapsed_s: Number(d.elapsed_s) || '',
  };
  // 新的一筆插在第 2 列：最新的永遠在最上面
  sh.insertRowBefore(2);
  sh.getRange(2, 1, 1, KEYS.length).setValues([KEYS.map(k => safeCell(row[k]))]);
  notify(row, owner.email, seen.sibling);
  return { ok: true, ref_id: d.ref_id };
}

// 送出後才回答的「怎麼知道 GEMS」：補在同一列
function saveHeard(d) {
  const label = L.heard[d.heard_from];
  if (!label) return { ok: false, error: 'invalid' };
  const sh = sheet();
  const r = findRow(sh, d.ref_id);
  if (!r) return { ok: false, error: 'not_found' };
  sh.getRange(r, col('heard_from')).setValue(label);
  return { ok: true };
}

// ------------------------------------------------------------------ 自動整理
function makeTags(grade, d, interests) {
  const g = Number(grade);
  const tags = [g <= 6 ? '國小' : g <= 8 ? '國中' : '高中'];
  interests.forEach(i => { if (L.interests[i]) tags.push(L.interests[i]); });
  if (d.role === 'student') tags.push('學生自己填');
  if (d.role === 'other') tags.push('非家長填');
  if (clean(d.topic)) tags.push('有研究主題');
  if (d.school === 'overseas') tags.push('海外');
  if (d.lang === 'en') tags.push('英文溝通');
  return tags;
}

// 優先度：高＝想盡快開始，或 G11–G12 要準備考試／競賽；低＝還在了解；其餘中
function makeUrgency(grade, start, interests, tests) {
  const g = Number(grade);
  if (start === 'asap') return '高';
  if (g >= 11 && (interests.indexOf('tests') > -1 || interests.indexOf('competition') > -1 || tests.length)) return '高';
  if (start === 'exploring') return '低';
  return '中';
}

// 依「分派規則」工作表決定建議負責人：由上往下，第一條符合的規則勝出
// 欄位：方向（可留空＝不限）｜最低年級｜最高年級｜負責人｜通知信箱（選填：填了，這位負責人也會收到通知信）
function suggestOwner(grade, interests) {
  const none = { name: '', email: '' };
  const sh = SpreadsheetApp.getActive().getSheetByName(RULES);
  if (!sh || sh.getLastRow() < 2) return none;
  const g = Number(grade);
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 5).getValues();
  const names = interests.map(i => L.interests[i]);
  for (let i = 0; i < rows.length; i++) {
    const want = String(rows[i][0]).trim(), min = Number(rows[i][1]) || 5, max = Number(rows[i][2]) || 12, owner = String(rows[i][3]).trim();
    if (!owner) continue;
    if (g < min || g > max) continue;
    if (want && names.indexOf(want) === -1) continue;
    const mail = String(rows[i][4] || '').trim();
    return { name: owner, email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail) ? mail : '' };
  }
  return none;
}

function findDuplicate(sh, phone, email, grade) {
  const out = { dup: '', sibling: '' };
  const last = sh.getLastRow();
  if (last < 2) return out;
  const n = Math.min(last - 1, 500); // 只看最近 500 筆
  const refs = sh.getRange(2, col('ref_id'), n, 1).getValues();
  const whens = sh.getRange(2, col('submitted_at'), n, 1).getDisplayValues();
  const phones = sh.getRange(2, col('phone'), n, 1).getDisplayValues();
  const emails = sh.getRange(2, col('email'), n, 1).getDisplayValues();
  const grades = sh.getRange(2, col('grade'), n, 1).getDisplayValues();
  const since = Date.now() - DUP_DAYS * 864e5;
  for (let i = 0; i < n; i++) {
    const t = Date.parse(String(whens[i][0]).replace(' ', 'T') + ':00+08:00');
    if (t && t < since) break; // 最新在上，往下都更舊
    // 空白不算相同：手機或 Email 其中一項可以沒填
    const samePhone = digits(phone) && digits(phones[i][0]) === digits(phone);
    const sameEmail = email && String(emails[i][0]).toLowerCase() === email;
    if (!(samePhone || sameEmail)) continue;
    if (String(grades[i][0]) === grade) { out.dup = String(refs[i][0]); return out; }
    if (!out.sibling) out.sibling = String(refs[i][0]);
  }
  return out;
}

function tooMany(sh) {
  const last = sh.getLastRow();
  if (last < MAX_PER_HOUR + 1) return false;
  const when = sh.getRange(MAX_PER_HOUR + 1, col('submitted_at')).getDisplayValue();
  const t = Date.parse(String(when).replace(' ', 'T') + ':00+08:00');
  return !!t && Date.now() - t < 3600e3;
}

function findRow(sh, ref) {
  if (!ref || sh.getLastRow() < 2) return 0;
  const hit = sh.getRange(2, col('ref_id'), sh.getLastRow() - 1, 1).createTextFinder(String(ref)).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : 0;
}

// ------------------------------------------------------------------ 通知
function notifyTo() {
  return (PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || '').trim();
}

function notify(row, ownerEmail, siblingOf) {
  // 收件人：NOTIFY_EMAIL，加上分派規則裡這位負責人的通知信箱（有填才加）
  const to = [notifyTo(), ownerEmail].filter(Boolean).join(',');
  if (!to) return; // 沒設定收件人就不寄
  const url = SpreadsheetApp.getActive().getUrl();
  const subject = '[GEMS 諮詢] ' + (row.urgency === '高' ? '【優先】' : '') + row.summary + '｜' + row.ref_id;
  const blocks = [
    [
      '學生：' + (row.student_name || '（沒留名字）') + '（' + row.grade + '，' + row.school_type + (row.curriculum ? '，' + row.curriculum : '') + '）',
      '想了解：' + row.interests,
      row.research_topic ? '想研究的主題：' + row.research_topic : '',
      row.competition ? '競賽學科：' + row.competition : '',
      row.test_target ? '考試：' + row.test_target : '',
      row.subjects ? '學科：' + row.subjects : '',
      '希望開始：' + row.start_when,
      row.message ? '留言：' + row.message : '',
    ],
    [
      '聯絡人：' + row.parent_name + '（' + row.filler_role + '）',
      '希望用 ' + row.contact_channel + ' 聯絡' + (row.contact_times ? '，方便時段：' + row.contact_times : ''),
      [row.phone ? '手機：' + row.phone : '', row.email ? 'Email：' + row.email : ''].filter(Boolean).join('　'),
      // LINE 官方帳號不能先傳訊息給家長：家長要在確認畫面按 LINE 按鈕，把編號傳進對話
      row.contact_channel === 'LINE' ? '家長選 LINE：先看 LINE 官方帳號有沒有收到這組編號；沒有收到，就改打手機。' : '',
    ],
    [
      row.owner ? '建議負責人：' + row.owner : '',
      row.dup_of ? '注意：' + DUP_DAYS + ' 天內送過一次，上一筆編號 ' + row.dup_of : '',
      siblingOf ? '同一位家長 ' + DUP_DAYS + ' 天內為另一個孩子送過：' + siblingOf : '',
      row.filler_role === '學生本人' ? '學生自己填的：先聯絡家長，並告訴家長這份資料是孩子填的。' : '',
      '標籤：' + row.tags,
    ],
    ['聯絡時請先報出預約編號 ' + row.ref_id + '（網站已告訴家長我們會這樣做）。', '打開試算表：' + url],
  ];
  const lines = blocks.map(b => b.filter(Boolean).join('\n'));
  MailApp.sendEmail({ to: to, subject: subject, body: lines.join('\n\n') });
}

// 每個上班日早上：還停在「新進」超過 24 小時的清單
function dailyDigest() {
  const to = notifyTo();
  if (!to) return;
  const day = Number(Utilities.formatDate(new Date(), TZ, 'u')); // 1＝週一 … 7＝週日
  if (day > 5) return;
  const sh = sheet();
  const last = sh.getLastRow();
  if (last < 2) return;
  const rows = sh.getRange(2, 1, last - 1, KEYS.length).getDisplayValues();
  const stale = rows.filter(r => {
    if (OPEN.indexOf(r[col('status') - 1]) === -1) return false;
    const t = Date.parse(String(r[col('submitted_at') - 1]).replace(' ', 'T') + ':00+08:00');
    return t && Date.now() - t > STALE_HOURS * 3600e3;
  });
  if (!stale.length) return;
  const body = stale.map(r => '・' + (r[col('status') - 1] === '未接通' ? '［未接通' + (r[col('tries') - 1] ? ' ' + r[col('tries') - 1] + ' 次' : '') + '］' : '') + r[col('submitted_at') - 1] + '　' + r[col('summary') - 1] + '　' + r[col('parent_name') - 1] + '　' + r[col('ref_id') - 1] + (r[col('owner') - 1] ? '　→ ' + r[col('owner') - 1] : '')).join('\n');
  MailApp.sendEmail({ to: to, subject: '[GEMS 諮詢] 還有 ' + stale.length + ' 筆超過 ' + STALE_HOURS + ' 小時還沒聯絡上', body: body + '\n\n打開試算表：' + SpreadsheetApp.getActive().getUrl() });
}

// ------------------------------------------------------------------ 小工具
function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
}
function digits(v) { return String(v || '').replace(/\D/g, '').replace(/^886/, '0'); }
function normalPhone(v) {
  // 全形數字、長破折號、00886 或 886 開頭，都整理成同一種寫法
  const s = clean(v, 30).normalize('NFKC').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/^\s*00/, '+').replace(/[\s\-().]/g, '').replace(/^886(?=9\d{8}$)/, '+886');
  if (/^09\d{8}$/.test(s)) return s.slice(0, 4) + '-' + s.slice(4, 7) + '-' + s.slice(7);
  if (/^\+\d{8,15}$/.test(s)) return s;
  return '';
}
// 以 = + - @ 開頭的文字，試算表會當成公式；前面加單引號，讓它只是文字
function safeCell(v) {
  if (typeof v !== 'string') return v == null ? '' : v;
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}
function sheet() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  if (!sh) throw new Error('找不到「' + SHEET + '」工作表，請先執行 setup()');
  return sh;
}

// ------------------------------------------------------------------ 第一次安裝：執行一次
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);
  let sh = ss.getSheetByName(SHEET);
  if (!sh) sh = ss.insertSheet(SHEET, 0);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS.map(c => c[1])]).setFontWeight('bold').setBackground('#201c20').setFontColor('#f7f5f0');
    sh.setFrozenRows(1);
    sh.setFrozenColumns(col('status'));
    COLS.forEach((c, i) => sh.setColumnWidth(i + 1, c[2]));
    const rows = sh.getMaxRows() - 1;
    // 文字欄一律當文字（手機開頭的 0、編號都不會被改掉）
    sh.getRange(2, 1, rows, COLS.length).setNumberFormat('@').setVerticalAlignment('top');
    ['message', 'staff_notes', 'research_topic', 'tags', 'summary'].forEach(k => sh.getRange(2, col(k), rows, 1).setWrap(true));
    // 狀態、優先度用下拉選單
    sh.getRange(2, col('status'), rows, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
    sh.getRange(2, col('urgency'), rows, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['高', '中', '低'], true).build());
    // 顏色：新進＝黃，高優先＝紅字，無效／暫緩＝灰，重複＝橘
    const all = sh.getRange(2, 1, rows, COLS.length);
    const A = n => sh.getRange(1, n).getA1Notation().replace(/\d+/, '');
    const rule = (formula, bg, fg) => { const b = SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(formula).setRanges([all]); if (bg) b.setBackground(bg); if (fg) b.setFontColor(fg); return b.build(); };
    sh.setConditionalFormatRules([
      rule('=OR($' + A(col('status')) + '2="無效",$' + A(col('status')) + '2="暫緩")', '#eeeeee', '#888888'),
      rule('=AND($' + A(col('status')) + '2="新進",$' + A(col('urgency')) + '2="高")', '#fde2df', null),
      rule('=$' + A(col('status')) + '2="新進"', '#fff6d6', null),
      rule('=$' + A(col('status')) + '2="未接通"', '#ffe9cc', null),
      rule('=$' + A(col('status')) + '2="已報名"', '#dff3ea', null),
    ]);
    sh.getRange(1, 1, sh.getMaxRows(), COLS.length).createFilter();
  }
  let rules = ss.getSheetByName(RULES);
  if (!rules) {
    rules = ss.insertSheet(RULES);
    rules.getRange(1, 1, 1, 5).setValues([['方向（留空＝不限）', '最低年級', '最高年級', '負責人', '通知信箱（選填）']]).setFontWeight('bold');
    rules.getRange(2, 1, 6, 5).setValues([
      ['研究專案', 5, 12, '', ''], ['實驗與研究課程', 5, 12, '', ''], ['國際學科競賽', 5, 12, '', ''],
      ['標準化測驗', 5, 12, '', ''], ['學校學科', 5, 12, '', ''], ['', 5, 12, '', ''],
    ]);
    rules.getRange(9, 1).setValue('說明：在「負責人」欄填名字就會生效；「通知信箱」填了，這位負責人也會直接收到通知信（請填工作信箱）。由上往下比對，第一條符合的規則決定建議負責人；最後一列方向留空，當作其他情況的預設。');
    rules.setColumnWidths(1, 5, 160);
    rules.setFrozenRows(1);
  }
}

// 選用：開啟每個上班日早上 9 點的「還沒處理」提醒。執行一次即可
function installTriggers() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'dailyDigest').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailyDigest').timeBased().everyDays(1).atHour(9).inTimezone(TZ).create();
}

// 選用：自己測一筆（不經過網站），確認試算表和通知信都正常。測完把那一列刪掉
function testOnce() {
  const out = saveEnquiry({
    action: 'enquiry', ref_id: 'GEMS-000000-TEST', lang: 'zh', role: 'parent', grade: '9', school: 'tas', curriculum: 'ib',
    interests: ['research', 'tests'], tests: ['sat'], topic: '（測試）', start: 'month', message: '這是一筆測試資料，可以刪除。',
    parent_name: '測試家長', student_name: '測試學生', phone: '0900000000', email: 'test@example.com', channel: 'email',
    consent: 'yes', consent_version: 'test', consent_at: new Date().toISOString(), elapsed_s: 99, website: '',
  });
  console.log(JSON.stringify(out));
}
