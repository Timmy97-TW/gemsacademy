/**
 * GEMS Academy 預約諮詢表單：收件程式（Google Apps Script，綁在一份 Google 試算表上）
 *
 * 網站的表單把一筆資料送到這支程式的網址，這支程式會：
 *   1. 檢查資料，不合格就不寫入，並回報給網站（網站會告訴家長沒有送出）
 *   2. 寫進「諮詢回覆」分頁，一筆一列，最新的在最下面
 *   3. 寄一封通知信
 * 「統計」分頁用公式計算，不必更新。
 *
 * 安裝步驟見同資料夾的 README.md。第一次請先執行 setup()。
 *
 * 下面這一行讓程式只能碰它所在的這一份試算表，看不到帳號裡的其他檔案。
 * @OnlyCurrentDoc
 */

const SHEET = '諮詢回覆';
const STATS = '統計';
const TZ = 'Asia/Taipei';
const DUP_DAYS = 30;       // 幾天內同一支手機算「同一位家長的前一筆」
const MAX_PER_HOUR = 60;   // 每小時最多收幾筆，超過就先擋下來
const MIN_SECONDS = 4;     // 開頁不到幾秒就送出，視為機器人（網站的表單會等滿才送）
const STATUSES = ['新進', '未接通', '已聯絡', '已約諮詢', '已諮詢', '已報名', '暫緩', '無效'];

// 欄位：[程式用的名字, 試算表標題, 欄寬]。順序就是試算表的欄位順序；開始收件後不要改順序
const COLS = [
  ['ref_id', '編號', 150], ['submitted_at', '送出時間', 130],
  ['status', '處理狀態', 90], ['owner', '負責人', 90], ['consult_at', '諮詢時間', 130], ['notes', '內部備註', 240],
  ['grade', '年級', 60], ['school', '學校', 160], ['interests', '想了解的方向', 220], ['message', '留言', 260],
  ['parent_name', '家長稱呼', 100], ['phone', '手機', 120], ['contact_times', '方便聯絡的時間', 150],
  ['heard_from', '怎麼知道 GEMS', 120], ['previous', '同一位家長的前一筆', 220], ['lang', '填寫語言', 80], ['consent', '同意個資告知（版本）', 150],
];
const KEYS = COLS.map(c => c[0]);
const DATES = ['submitted_at', 'consult_at'];
const col = key => KEYS.indexOf(key) + 1;
const letter = key => String.fromCharCode(64 + col(key)); // 欄數在 26 以內

// 表單選項 → 試算表上的中文。網站改了選項（zh.mjs、en.mjs 的 form），這裡要跟著改
const LABELS = {
  interests: { research: '研究與專題', lab: '實驗課程', competition: '學科競賽', tests: '升學考試與學科', advise: '還不確定' },
  times: { 'weekday-day': '平日白天', 'weekday-eve': '平日晚上', weekend: '週末' },
  heard: { friend: '親友介紹', school: '學校或老師', search: '網路搜尋', social: '社群媒體', event: '活動或論壇', other: '其他' },
};
const label = (map, v) => (typeof v === 'string' && Object.prototype.hasOwnProperty.call(map, v) ? map[v] : '');
const labels = (map, arr) => Object.keys(map).filter(k => Array.isArray(arr) && arr.indexOf(k) > -1).map(k => map[k]).join('、');

// ------------------------------------------------------------------ 網址入口
function doGet() {
  return json({ ok: true, service: 'gems-enquiry' });
}

function doPost(e) {
  const raw = (e && e.postData && e.postData.contents) || '';
  if (raw.length > 20000) return json({ ok: false, error: 'too_big' });
  let data;
  try { data = JSON.parse(raw); } catch (err) { return json({ ok: false, error: 'bad_json' }); }
  if (!data || typeof data !== 'object') return json({ ok: false, error: 'bad_json' });
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (data.action === 'enquiry') return json(saveEnquiry(data));
    if (data.action === 'heard') return json(saveHeard(data));
    return json({ ok: false, error: 'unknown_action' });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ------------------------------------------------------------------ 寫入一筆
function saveEnquiry(d) {
  // 機器人：看不見的欄位有填，或送得太快。照實回報沒有收，萬一是真人，網站會請他改用 LINE 或電話
  if (clean(d.website) || !(Number(d.elapsed_s) >= MIN_SECONDS)) return { ok: false, error: 'blocked' };

  const grade = String(d.grade || '');
  const row = {
    ref_id: String(d.ref_id || ''),
    submitted_at: new Date(),
    status: STATUSES[0],
    grade: 'G' + grade,
    school: clean(d.school, 80),
    interests: labels(LABELS.interests, d.interests),
    message: clean(d.message, 1000),
    parent_name: clean(d.parent_name, 60),
    phone: normalPhone(d.phone),
    contact_times: labels(LABELS.times, d.contact_times),
    lang: d.lang === 'en' ? '英文' : '中文',
    consent: '已同意（' + clean(d.consent_version, 20) + '）',
  };
  const errors = [];
  if (!/^GEMS-\d{6}-[A-Z2-9]{4}$/.test(row.ref_id)) errors.push('ref_id');
  if (!/^(5|6|7|8|9|10|11|12)$/.test(grade)) errors.push('grade');
  ['school', 'interests', 'parent_name', 'phone'].forEach(k => { if (!row[k]) errors.push(k); });
  if (d.consent !== 'yes') errors.push('consent');
  if (errors.length) return { ok: false, error: 'invalid', fields: errors };

  const sh = sheet();
  // 同一筆送兩次（連線不穩、家長再按一次）：已經在表上了，回報收到，不重複寫
  if (findRow(sh, row.ref_id)) return { ok: true, ref_id: row.ref_id };
  if (tooMany()) return { ok: false, error: 'busy' };

  row.previous = findPrevious(sh, row.phone, row.grade);
  const r = sh.getLastRow() + 1;
  if (r > sh.getMaxRows()) {
    sh.insertRowsAfter(sh.getMaxRows(), 200);
    formatRows(sh, r, 200);
  }
  sh.getRange(r, 1, 1, KEYS.length).setValues([KEYS.map(k => safeCell(row[k]))]);
  SpreadsheetApp.flush();
  // 資料已經寫好。通知信寄不出去（例如超過當天額度）不能讓家長以為沒送出，改在備註留話
  try { notify(row, sh, r); } catch (err) {
    console.error(err);
    sh.getRange(r, col('notes')).setValue('（通知信沒有寄出）');
  }
  return { ok: true, ref_id: row.ref_id };
}

// 送出之後才問的「怎麼知道 GEMS」：補在同一列
function saveHeard(d) {
  const text = label(LABELS.heard, d.heard_from);
  if (!text) return { ok: false, error: 'invalid' };
  const sh = sheet();
  const r = findRow(sh, String(d.ref_id || ''));
  if (!r) return { ok: false, error: 'not_found' };
  sh.getRange(r, col('heard_from')).setValue(text);
  return { ok: true, ref_id: d.ref_id };
}

function findRow(sh, ref) {
  const last = sh.getLastRow();
  if (!ref || last < 2) return 0;
  const i = sh.getRange(2, col('ref_id'), last - 1, 1).getValues().findIndex(v => String(v[0]) === ref);
  return i < 0 ? 0 : i + 2;
}

// 同一支手機 30 天內送過：同年級多半是重複，不同年級多半是兄弟姊妹
function findPrevious(sh, phone, grade) {
  const last = sh.getLastRow();
  if (last < 2) return '';
  const rows = sh.getRange(2, 1, last - 1, KEYS.length).getValues();
  const since = Date.now() - DUP_DAYS * 864e5;
  const same = rows.filter(v => {
    const t = v[col('submitted_at') - 1];
    return digits(v[col('phone') - 1]) === digits(phone) && t && t.getTime && t.getTime() >= since;
  });
  if (!same.length) return '';
  const hit = same.filter(v => v[col('grade') - 1] === grade).pop();
  return hit ? hit[col('ref_id') - 1] + '（同年級，可能重複）' : same[same.length - 1][col('ref_id') - 1] + '（不同年級）';
}

function tooMany() {
  const cache = CacheService.getScriptCache();
  const key = 'count-' + Math.floor(Date.now() / 3600e3);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 7200);
  return n > MAX_PER_HOUR;
}

// ------------------------------------------------------------------ 通知信
function notifyTo() {
  return (PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || '').trim();
}

function notify(row, sh, r) {
  const to = notifyTo();
  if (!to) throw new Error('沒有設定 NOTIFY_EMAIL');
  const url = SpreadsheetApp.getActive().getUrl().replace(/#.*$/, '') + '#gid=' + sh.getSheetId() + '&range=A' + r;
  const one = s => String(s).replace(/\s+/g, ' ');
  const body = [
    ['年級：' + row.grade, '學校：' + one(row.school), '想了解：' + row.interests, row.message ? '留言：' + row.message : ''],
    ['家長稱呼：' + one(row.parent_name), '手機：' + row.phone, '方便聯絡的時間：' + (row.contact_times || '沒有填'), row.lang === '英文' ? '填的是英文版表單' : ''],
    [row.previous ? '同一位家長的前一筆：' + row.previous : ''],
    ['在試算表看這一筆：\n' + url, '編號：' + row.ref_id],
  ].map(b => b.filter(Boolean).join('\n')).filter(Boolean).join('\n\n');
  MailApp.sendEmail({ to: to, name: 'GEMS 預約諮詢', subject: '[預約諮詢] ' + row.grade + '・' + row.interests + '・' + one(row.school), body: body });
}

// ------------------------------------------------------------------ 小工具
function clean(v, max) {
  return (typeof v === 'string' ? v : '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, ' ').trim().slice(0, max || 200);
}
function digits(v) { return String(v || '').replace(/\D/g, '').replace(/^886/, '0'); }
function normalPhone(v) {
  // 全形數字、長破折號、00886 或 886 開頭，都整理成同一種寫法
  const s = clean(v, 30).normalize('NFKC').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/^\s*00/, '+').replace(/[\s\-().]/g, '').replace(/^886(?=9\d{8}$)/, '+886').replace(/^\+8860?(?=9\d{8}$)/, '0');
  if (/^09\d{8}$/.test(s)) return s.slice(0, 4) + '-' + s.slice(4, 7) + '-' + s.slice(7);
  return /^\+\d{8,15}$/.test(s) ? s : '';
}
// 以 = + - @ 開頭的文字，試算表會當成公式；前面加單引號，讓它只是文字
function safeCell(v) {
  if (v == null) return '';
  return typeof v === 'string' && /^\s*[=+\-@＝＋－＠]/.test(v) ? "'" + v : v;
}
function sheet() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  if (!sh) throw new Error('找不到「' + SHEET + '」分頁，請先執行 setup()');
  return sh;
}

// ------------------------------------------------------------------ 第一次安裝：執行一次。重複執行不會動到已經收到的資料
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET, 0);
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS.map(c => c[1])]).setFontWeight('bold').setBackground('#102c3a').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    COLS.forEach((c, i) => sh.setColumnWidth(i + 1, c[2]));
    formatRows(sh, 2, sh.getMaxRows() - 1);
    sh.getRange(1, 1, sh.getMaxRows(), COLS.length).createFilter();
    const all = sh.getRange('A2:' + letter(KEYS[KEYS.length - 1]));
    const st = '$' + letter('status') + '2';
    const rule = (formula, bg, fg) => SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(formula).setBackground(bg).setFontColor(fg).setRanges([all]).build();
    sh.setConditionalFormatRules([
      rule('=' + st + '="新進"', '#fff6d6', '#201c20'),
      rule('=' + st + '="未接通"', '#ffe9cc', '#201c20'),
      rule('=' + st + '="已報名"', '#dff3ea', '#201c20'),
      rule('=OR(' + st + '="暫緩",' + st + '="無效")', '#eeeeee', '#777777'),
    ]);
  }
  if (!ss.getSheetByName(STATS)) buildStats(ss.insertSheet(STATS, 1));
  // 通知信預設寄到執行安裝的這個帳號；要改收件人，到「專案設定 → 指令碼屬性」改 NOTIFY_EMAIL（多位用逗號分開）
  if (!notifyTo()) PropertiesService.getScriptProperties().setProperty('NOTIFY_EMAIL', Session.getEffectiveUser().getEmail());
  console.log('安裝完成。通知信會寄到：' + notifyTo());
}

function formatRows(sh, from, n) {
  // 一律當文字（手機開頭的 0 不會被吃掉），時間兩欄除外
  sh.getRange(from, 1, n, KEYS.length).setNumberFormat('@').setVerticalAlignment('top').setWrap(true);
  DATES.forEach(k => sh.getRange(from, col(k), n, 1).setNumberFormat('yyyy-mm-dd hh:mm'));
  sh.getRange(from, col('status'), n, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  sh.getRange(from, col('consult_at'), n, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).setHelpText('請填日期與時間，例如 2027-01-09 14:00').build());
}

// 「統計」分頁：全部是公式。用整欄（A:A）當範圍，新增、排序、刪除列都不會算錯；「無效」不計入
function statBlocks() {
  const R = key => "'" + SHEET + "'!$" + letter(key) + ':$' + letter(key);
  const count = (...more) => '=COUNTIFS(' + [R('ref_id'), '"GEMS-*"', R('status'), '"<>無效"'].concat(more).join(',') + ')';
  const by = (key, list, wild) => list.map(v => [v, count(R(key), wild ? '"*' + v + '*"' : '"' + v + '"')]);
  const status = v => '=COUNTIFS(' + R('ref_id') + ',"GEMS-*",' + R('status') + ',"' + v + '")';
  const heard = Object.keys(LABELS.heard).map(k => LABELS.heard[k]);
  const months = [];
  for (let i = 0; i < 24; i++) {
    const c = 'P' + (i + 4);
    months.push([i ? '=EDATE(P' + (i + 3) + ',-1)' : '=DATE(YEAR(TODAY()),MONTH(TODAY()),1)', count(R('submitted_at'), '">="&' + c, R('submitted_at'), '"<"&EDATE(' + c + ',1)')]);
  }
  return [
    { at: 1, title: '總覽', rows: [['全部', count()], ['還沒聯絡上（新進＋未接通）', status('新進') + '+' + status('未接通').slice(1)]] },
    { at: 4, title: '處理狀態', rows: STATUSES.map(v => [v, status(v)]) },
    { at: 7, title: '年級', rows: by('grade', ['G5', 'G6', 'G7', 'G8', 'G9', 'G10', 'G11', 'G12']) },
    { at: 10, title: '想了解的方向（可複選）', rows: by('interests', Object.keys(LABELS.interests).map(k => LABELS.interests[k]), true) },
    { at: 13, title: '怎麼知道 GEMS', rows: by('heard_from', heard).concat([['沒有填', '=B4-SUM(N4:N' + (3 + heard.length) + ')']]) },
    { at: 16, title: '每月件數', rows: months },
  ];
}

function buildStats(st) {
  st.getRange(1, 1).setValue('這一頁自動計算，不用填。標為「無效」的不計入（「處理狀態」那一格除外）；方向可以複選，加起來會比總件數多。');
  statBlocks().forEach(b => {
    st.getRange(3, b.at, 1, 2).setValues([[b.title, '件數']]).setFontWeight('bold').setBackground('#eef3f4');
    st.getRange(4, b.at, b.rows.length, 2).setValues(b.rows);
    st.setColumnWidth(b.at, 190);
    st.setColumnWidth(b.at + 1, 60);
    st.setColumnWidth(b.at + 2, 30);
  });
  st.getRange(4, 16, 24, 1).setNumberFormat('yyyy-mm').setHorizontalAlignment('left');
  st.setFrozenRows(3);
}

// 安裝後自己測一筆（不經過網站）：「諮詢回覆」會多一列，信箱會收到一封信。看完把那一列刪掉
function testOnce() {
  const out = saveEnquiry({
    ref_id: 'GEMS-000000-TEST', lang: 'zh', grade: '9', school: '測試學校', interests: ['research', 'tests'],
    parent_name: '測試家長', phone: '0900000000', contact_times: ['weekend'], message: '=1+1（這是測試，這一格應該看得到等號，不是數字 2）',
    consent: 'yes', consent_version: '測試', elapsed_s: 99, website: '',
  });
  console.log(JSON.stringify(out));
}
