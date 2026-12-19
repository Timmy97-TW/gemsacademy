// 加入我們頁的 LINE 訊息：依選擇組一段文字，按鈕複製。不送出、不儲存；重新整理就清空。
const panel = document.querySelector('[data-jn-panel]');
if (panel) {
  const T = JSON.parse(document.getElementById('join-i18n').textContent), M = T.msg;
  const out = panel.querySelector('[data-jn-msg]'), status = document.querySelector('[data-jn-status]');
  const all = name => [...panel.querySelectorAll(`input[name="${name}"]`)];
  const picked = name => all(name).filter(i => i.checked).map(i => i.value);
  const list = a => a.length > 1 ? a.slice(0, -1).join(M.join) + M.last + a[a.length - 1] : a[0];
  const compose = () => {
    const who = M.whos[picked('who')[0]], r = picked('role');
    out.textContent = M.hello + (who ? M.who.replace('{w}', who) : '') + (r.includes('unsure') ? M.unsure : r.length ? M.want.replace('{list}', list(r.map(v => M.roles[v]))) : M.none);
  };
  const clean = t => { if (t.name === 'role' && t.checked) all('role').forEach(i => { if ((t.value === 'unsure') !== (i.value === 'unsure')) i.checked = false; }); };

  all('role').concat(all('who')).forEach(i => { i.checked = false; });
  compose();
  panel.hidden = false;
  document.querySelector('[data-jn-needs]').hidden = false;
  panel.addEventListener('change', e => { clean(e.target); compose(); });
  // 從上面四塊照片點下來：先選好那個角色
  document.querySelectorAll('[data-jn-role]').forEach(a => a.addEventListener('click', () => {
    all('role').forEach(i => { i.checked = i.value === a.dataset.jnRole; }); compose();
  }));

  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* older browsers, or no permission */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* nothing more to try */ }
    ta.remove(); return ok;
  };
  const wire = (btn, text) => {
    if (!btn) return; let timer; const label = btn.querySelector('[data-copy-label]');
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      const ok = await copy(text());
      status.textContent = ''; label.textContent = ok ? T.copied : btn.dataset.label;
      setTimeout(() => { status.textContent = ok ? T.copied : T.copyFailed; status.classList.toggle('sr-only', ok); }, 60);
      clearTimeout(timer); timer = setTimeout(() => { label.textContent = btn.dataset.label; }, 2400);
    });
  };
  wire(panel.querySelector('[data-jn-copy]'), () => out.textContent);
  const id = document.querySelector('[data-jn-line]');
  wire(document.querySelector('[data-jn-copyid]'), () => id ? id.textContent : '');
}
