// 預約諮詢頁，表單網址還沒接上時（pages/enquire.mjs 的 off()）。寫進頁面裡，在第一次畫出來之前就跑完，畫面不跳。
//  - 年級與方向兩題：和首頁那兩題同一份，只存在這台裝置（localStorage），不送出、不進網址
//  - 依選擇組一段可以直接傳 LINE 的訊息；「複製訊息」與 LINE ID 的「複製」按了之後按鈕字換成「已複製」
const KEY = 'gems.enquiry.v2'; // the same key as js/site.js and js/wizard.js
const panel = document.querySelector('[data-enquire]');
if (panel) {
  const T = JSON.parse(document.getElementById('enquire-i18n').textContent);
  const out = panel.querySelector('[data-msg]');
  const status = document.querySelector('[data-copy-status]');
  const all = name => [...panel.querySelectorAll(`input[name="${name}"]`)];
  const picked = name => all(name).filter(i => i.checked).map(i => i.value);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const write = () => {
    try {
      const d = read();
      localStorage.setItem(KEY, JSON.stringify({ ...d, values: { ...(d.values || {}), grade: picked('grade')[0] || '', interests: picked('interests') }, ts: Date.now() }));
    } catch { /* private mode: the choices simply last for this visit */ }
  };
  const compose = () => {
    const m = T.msg, g = picked('grade')[0], ints = picked('interests');
    const list = ints.filter(v => v !== 'advise').map(v => m.lower ? T.labels[v].toLowerCase() : T.labels[v]).join(m.join);
    out.textContent = m.hello + (g ? m.grade.replace('{g}', g) : '') + (ints.includes('advise') ? m.advise : list ? m.want.replace('{list}', list) : m.none);
  };

  const saved = read().values || {};
  for (const name of ['grade', 'interests']) {
    const want = [].concat(saved[name] || []);
    all(name).forEach(el => { el.checked = want.includes(el.value); });
  }
  compose();
  panel.hidden = false;

  panel.addEventListener('change', e => {
    const t = e.target; if (!t.name) return;
    // 「還不確定」單獨成立，和首頁一樣：選了它就取消其他，反過來也是
    if (t.type === 'checkbox' && t.checked) all(t.name).forEach(i => { if ((t.value === 'advise') !== (i.value === 'advise')) i.checked = false; });
    write(); compose();
  });

  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* older browsers, or no permission */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* nothing more to try */ }
    ta.remove(); return ok;
  };
  const wire = (btn, text) => {
    if (!btn) return; let timer;
    const label = btn.querySelector('[data-copy-label]'); // 只換這個 span 的字：主按鈕裡還有玻璃效果的 canvas
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      const ok = await copy(text());
      status.textContent = ''; // said again even when the same button is pressed twice
      label.textContent = ok ? T.copied : btn.dataset.label; btn.classList.toggle('is-copied', ok);
      setTimeout(() => { status.textContent = ok ? T.copied : T.copyFailed; status.toggleAttribute('data-failed', !ok); }, 60); // 失敗那句看得到，成功只念給讀屏（按鈕字已經換了）
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = btn.dataset.label; btn.classList.remove('is-copied'); }, 2400);
    });
  };
  wire(panel.querySelector('[data-copy-msg]'), () => out.textContent);
  const id = document.querySelector('[data-line-id]');
  wire(document.querySelector('[data-copy-id]'), () => id ? id.textContent : '');
}
