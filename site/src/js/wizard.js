// The enquiry wizard. Plain DOM, no framework.
//  - two steps (2026-12-11); each is checked when its "next" is pressed, then field by field as it is corrected
//  - answers are saved on this device as they are typed and restored on return (cleared after sending)
//  - the home page's two questions (grade, interests) are written to the same draft and arrive filled in
//  - sends one JSON document to the configured endpoint; success is shown only after it confirms this very enquiry
//  - when that confirmation does not come, the page says so and offers the answers to copy, the LINE ID and the phone
//  - a hidden field and a minimum time on the page stop most bots without a CAPTCHA (the endpoint checks both again)
const KEY = 'gems.enquiry.v2'; // v1 was the three-step form (2026-12-10); its drafts are not read
const form = document.querySelector('[data-wizard]');
if (form) { init(); form.hidden = false; }

function init() {
  const T = JSON.parse(document.getElementById('wizard-i18n').textContent);
  const cfg = form.dataset;
  const loadedAt = Date.now();
  const steps = [...form.querySelectorAll('.wizard__step')];
  const fail = form.querySelector('[data-fail]'), copyText = form.querySelector('[data-copy-text]');
  const hideFail = () => { fail.hidden = true; copyText.hidden = true; };
  const done = document.querySelector('[data-done]');
  const status = form.querySelector('[data-status]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let step = 1, tried = new Set();

  // ------------------------------------------------------------ values
  const fieldEls = name => [...form.querySelectorAll(`[name="${name}"]`)];
  function get(name) {
    const els = fieldEls(name); if (!els.length) return '';
    if (els[0].type === 'radio') return els.find(e => e.checked)?.value || '';
    if (els[0].type === 'checkbox') return els.length > 1 || els[0].closest('.chips') ? els.filter(e => e.checked).map(e => e.value) : (els[0].checked ? 'yes' : '');
    return els[0].value.trim();
  }
  function set(name, v) {
    const els = fieldEls(name); if (!els.length || v == null) return;
    if (els[0].type === 'radio' || els[0].type === 'checkbox') { const a = [].concat(v); els.forEach(e => { e.checked = a.includes(e.value); }); }
    else els[0].value = v;
  }
  // what the form sends (ops/apps-script/Code.gs reads the same names)
  const NAMES = ['school', 'grade', 'interests', 'parent_name', 'phone', 'contact_times', 'message'];
  const values = () => Object.fromEntries(NAMES.map(n => [n, get(n)]));

  // ------------------------------------------------------------ autosave (consent is never restored)
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ values: values(), step, ts: Date.now() })); } catch {} }
  let savedStep = 1;
  function restore() {
    let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch {}
    if (!d?.values) return false;
    if (Date.now() - (d.ts || 0) > 30 * 864e5) { try { localStorage.removeItem(KEY); } catch {} return false; }
    let any = false;
    for (const n of NAMES) { const v = d.values[n]; if (v && (!Array.isArray(v) || v.length)) { set(n, v); any = true; } }
    savedStep = steps.map((_, i) => i + 1).includes(d.step) ? d.step : 1;
    // the home page's two answers alone are not "your earlier answers": the note shows only for what was typed here
    return any && ['school', 'parent_name', 'phone', 'contact_times', 'message'].some(n => d.values[n]?.length);
  }
  const savedNote = form.querySelector('[data-saved]');
  // the message is folded away until it is asked for: one thing less to look at for most parents
  const more = form.querySelector('[data-more]'), moreBox = form.querySelector('[data-more-box]');
  function unfold(open) { more.hidden = open; more.setAttribute('aria-expanded', String(open)); moreBox.hidden = !open; }
  more.addEventListener('click', () => { unfold(true); moreBox.querySelector('textarea').focus(); });
  if (restore()) savedNote.hidden = false;
  if (get('message')) unfold(true);
  const clearBtn = form.querySelector('[data-clear]');
  clearBtn.addEventListener('click', () => {
    // the first tap asks, the second clears: one slip of the thumb must not empty the form
    if (!clearBtn.dataset.armed) {
      clearBtn.dataset.armed = '1'; clearBtn.textContent = T.clearConfirm;
      setTimeout(() => { delete clearBtn.dataset.armed; clearBtn.textContent = T.clear; }, 4000);
      return;
    }
    delete clearBtn.dataset.armed; clearBtn.textContent = T.clear;
    try { localStorage.removeItem(KEY); } catch {}
    form.reset(); tried.clear(); savedNote.hidden = true; hideFail(); unfold(false);
    form.querySelectorAll('[aria-invalid]').forEach(e => e.removeAttribute('aria-invalid'));
    form.querySelectorAll('.field__line').forEach(l => { l.textContent = l.dataset.hint || ''; l.classList.remove('is-error'); });
    go(1, -1);
    steps[0].querySelector('h2').focus({ preventScroll: true });
  });

  // ------------------------------------------------------------ fields
  // (2026-12-11: no follow-up questions and no choice of channel any more, so nothing appears or changes its wording)
  const wrap = name => form.querySelector(`[data-field="${name}"]`);

  // ------------------------------------------------------------ validation
  // numbers as people really type them: full-width digits, long dashes, 00886 or 886 for +886
  const tidyPhone = s => s.normalize('NFKC').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/^\s*00/, '+').replace(/[\s\-().]/g, '').replace(/^886(?=9\d{8}$)/, '+886');
  const phoneOk = s => { const d = tidyPhone(s); return /^09\d{8}$/.test(d) || /^\+\d{8,15}$/.test(d); };
  function valid(name) {
    const el = wrap(name); if (!el || el.hidden) return true;
    const v = name === 'consent' ? (form.querySelector('[name="consent"]').checked ? 'yes' : '') : get(name);
    const empty = Array.isArray(v) ? !v.length : !v;
    if (empty) return !el.hasAttribute('data-required');
    if (name === 'phone') return phoneOk(v);
    return true;
  }
  function mark(name) {
    const el = wrap(name); if (!el) return true;
    const ok = valid(name);
    const line = el.querySelector('.field__line');
    const target = el.dataset.kind === 'text' ? el.querySelector('input, textarea') : el;
    if (ok) target.removeAttribute('aria-invalid'); else target.setAttribute('aria-invalid', 'true');
    if (line) { line.textContent = ok ? (line.dataset.hint || '') : (line.dataset.error || ''); line.classList.toggle('is-error', !ok); }
    return ok;
  }
  const namesIn = n => [...steps[n - 1].querySelectorAll('[data-field]')].map(e => e.dataset.field);
  function checkStep(n) {
    const bad = namesIn(n).filter(name => { tried.add(name); return !mark(name); });
    if (bad.length) {
      status.dataset.kind = 'fix';
      status.textContent = T.fix.replace('{n}', bad.length);
      const first = wrap(bad[0]); (first.querySelector('input, textarea') || first).focus({ preventScroll: true });
      first.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      return false;
    }
    status.textContent = ''; delete status.dataset.kind; return true;
  }
  // the count under the buttons follows the corrections as they are made
  function recount() {
    if (status.dataset.kind !== 'fix') return;
    const n = namesIn(step).filter(x => tried.has(x) && !valid(x)).length;
    status.textContent = n ? T.fix.replace('{n}', n) : ''; if (!n) delete status.dataset.kind;
  }
  // a keyboard user gets the result at once: no slide, no fade (motion is for the pointer and the thumb)
  let keys = false;
  form.addEventListener('keydown', () => { keys = true; }, true);
  form.addEventListener('pointerdown', () => { keys = false; }, true);

  form.addEventListener('input', e => { const n = e.target.closest('[data-field]')?.dataset.field; if (n && tried.has(n)) mark(n); recount(); save(); });
  form.addEventListener('change', e => {
    const n = e.target.closest('[data-field]')?.dataset.field;
    // "not sure, please advise" stands alone: picking it clears the others, and the other way round
    if (e.target.name === 'interests' && e.target.checked) {
      fieldEls('interests').forEach(i => { if ((e.target.value === 'advise') !== (i.value === 'advise')) i.checked = false; });
    }
    if (n && tried.has(n)) mark(n); recount(); save();
  });
  form.addEventListener('focusout', e => {
    const f = e.target.closest('[data-field][data-kind="text"]'); if (!f) return;
    const n = f.dataset.field; if (get(n)) later(() => { tried.add(n); mark(n); });
  });
  // leaving a field by pressing a button: the error line waits until the press is over. Shown at once it would push
  // the button away from under the finger, and the press would land on nothing
  let pressed = false;
  document.addEventListener('pointerdown', () => { pressed = true; }, true);
  for (const type of ['pointerup', 'pointercancel']) document.addEventListener(type, () => { pressed = false; }, true);
  function later(fn) { setTimeout(() => (pressed ? later(fn) : fn()), 250); }

  // ------------------------------------------------------------ steps
  const progress = form.querySelector('[data-progress]'), bar = form.querySelector('[data-bar]');
  let anim = null;
  // the one status line ("2 fields to fix", "could not send") sits just above the current step's buttons, where the eye is after a press
  const place = s => s.querySelector('.wizard__actions')?.before(status);
  function go(n, dir = 1, { quiet = false, push = true } = {}) {
    if (n === step && steps[n - 1].classList.contains('is-current')) return;
    step = n;
    // each step is a place in the browser's history, so Back (and Android's back button) goes one step back, not off the page
    if (push && !quiet) { try { history.pushState({ step: n }, ''); } catch {} }
    steps.forEach((s, i) => s.classList.toggle('is-current', i === n - 1));
    progress.textContent = T.progress.replace('{n}', n);
    bar.style.transform = `scaleX(${n / steps.length})`;
    status.textContent = ''; delete status.dataset.kind; hideFail();
    const s = steps[n - 1];
    place(s);
    anim?.cancel();
    if (quiet) return;
    save();
    if (!reduce && !keys) anim = s.animate([{ opacity: .4, transform: `translateX(${dir * 12}px)` }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.22,1,.36,1)' });
    // focus goes to the step's heading (not its first input: on a phone that would raise the keyboard)
    const h = s.querySelector('h2'); h.focus({ preventScroll: true });
    const top = form.getBoundingClientRect().top;
    if (top < 72 || top > window.innerHeight * 0.5) window.scrollTo({ top: window.scrollY + top - 96, behavior: 'auto' });
  }
  form.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) { if (checkStep(step)) go(step + 1, 1); }
    else if (e.target.closest('[data-back]')) go(step - 1, -1);
  });
  // back and forward in the browser move between the steps (never past a step that is not filled in yet)
  const firstOpen = () => steps.map((_, i) => i + 1).find(n => namesIn(n).some(x => !valid(x))) || steps.length;
  try { history.replaceState({ step: 1 }, ''); } catch {}
  window.addEventListener('popstate', e => {
    if (form.hidden) return;
    const n = Math.min(e.state?.step || 1, firstOpen());
    go(n, n < step ? -1 : 1, { push: false });
  });
  // a reload opens the step the visitor was on (or the first one that still needs an answer)
  if (savedStep > 1) { const n = Math.min(savedStep, firstOpen()); if (n > 1) { go(n, 1, { quiet: true }); try { history.replaceState({ step: n }, ''); } catch {} } }
  // Enter in a text field or on a chip moves on instead of submitting half a form
  form.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || e.isComposing) return;
    if (step < steps.length) { e.preventDefault(); if (checkStep(step)) go(step + 1, 1); return; }
    // the last step: the keyboard's "next" goes to the next blank to fill, then to the consent box, then to Send.
    // It never sends a half-filled form (four red fields for pressing "next" once)
    if (e.target.closest('.chips')) { e.preventDefault(); return; } // Enter on a chip would press Send
    if (e.target.type === 'checkbox' || e.target.type === 'radio') return;
    e.preventDefault();
    const f = lastStepInputs(), nx = f[f.indexOf(e.target) + 1];
    const consent = form.querySelector('[name="consent"]');
    (nx || (consent.checked ? sendBtn : consent)).focus();
  });
  const lastStepInputs = () => [...steps[steps.length - 1].querySelectorAll('.field input')].filter(i => !i.closest('[hidden]'));
  // the key on a phone's keyboard says what it will do: "next" until the last blank, then "done"
  function hints() { const f = lastStepInputs(); f.forEach((i, k) => { i.enterKeyHint = k === f.length - 1 ? 'done' : 'next'; }); }
  hints(); form.addEventListener('change', hints);

  // ------------------------------------------------------------ send
  const sendBtn = form.querySelector('[data-send]');
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I
  function refCode() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    const r = crypto.getRandomValues(new Uint8Array(4));
    return `GEMS-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${[...r].map(b => ALPHA[b % ALPHA.length]).join('')}`;
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // The endpoint answers { ok: true, ref_id } once the row is written. Anything else (an error page, a time-out, an
  // answer about something else) is not a success. "rejected": it said no. "unsure": nobody said yes.
  async function post(body, ms) {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ms);
    let out;
    try {
      // text/plain keeps this a "simple" request, which a Google Apps Script web app accepts cross-origin
      const res = await fetch(cfg.endpoint.trim(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow', signal: stop.signal });
      out = await res.json();
    } catch { throw new Error('unsure'); } finally { clearTimeout(timer); }
    if (out?.ok === true && out.ref_id === body.ref_id) return out;
    throw new Error(out?.ok === false ? (out.error === 'invalid' ? 'invalid' : 'rejected') : 'unsure');
  }
  // the same answers sent again keep their code, so the endpoint can tell a second try from a second enquiry
  let last = { ref: '', key: '' };
  let sending = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    for (let n = 1; n <= steps.length; n++) { if (!checkStep(n)) { if (n !== step) { go(n, -1); checkStep(n); } return; } }
    const v = values();
    v.phone = tidyPhone(v.phone);
    const key = JSON.stringify(v);
    if (key !== last.key) last = { ref: refCode(), key };
    const ref = last.ref;
    sending = true; sendBtn.disabled = true; sendBtn.setAttribute('aria-busy', 'true'); status.textContent = ''; hideFail();
    try {
      // faster than a person fills it in (or a saved draft sent at once): hold it for the rest of the minimum time
      const early = Number(cfg.minSeconds || 0) * 1000 - (Date.now() - loadedAt);
      if (early > 0) await wait(early);
      const preview = !cfg.endpoint.trim();
      if (preview) await wait(500); // built with GEMS_FORM_PREVIEW: nothing is sent, and the next screen says so
      else await post({
        action: 'enquiry', ref_id: ref, lang: cfg.lang, ...v, consent: 'yes', consent_version: cfg.consentVersion,
        elapsed_s: Math.round((Date.now() - loadedAt) / 1000), website: form.querySelector('[name="website"]').value,
      }, 45000);
      try { localStorage.removeItem(KEY); } catch {}
      finish(ref, { parent_name: v.parent_name, phone: v.phone, contact_times: v.contact_times }, preview);
    } catch (err) {
      fail.querySelector('[data-fail-text]').textContent = err.message === 'invalid' ? T.invalid : err.message === 'rejected' ? T.failed : T.unsure;
      fail.hidden = false;
      fail.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    } finally {
      sending = false; sendBtn.disabled = false; sendBtn.removeAttribute('aria-busy');
    }
  });

  // ------------------------------------------------------------ copying (the answers, when sending failed; the LINE ID)
  const copyStatus = document.querySelector('[data-copy-status]');
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* older browsers, or no permission */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* nothing more to try */ }
    ta.remove(); return ok;
  }
  function wireCopy(btn, text, failed) {
    if (!btn) return; let timer;
    const label = btn.querySelector('[data-copy-label]');
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      const ok = await copy(text());
      if (!ok) failed?.();
      label.textContent = ok ? T.copied : btn.dataset.label;
      copyStatus.textContent = '';
      setTimeout(() => { copyStatus.textContent = ok ? T.copied : T.copyFailed; copyStatus.toggleAttribute('data-failed', !ok); }, 60);
      clearTimeout(timer); timer = setTimeout(() => { label.textContent = btn.dataset.label; }, 2400);
    });
  }
  function answers() {
    const v = values(), M = T.message, names = n => v[n].map(x => T.labels[n][x]).join(M.join);
    const put = (line, x) => x ? line.replace('{v}', () => x) : '';
    return [M.hello, M.child.replace('{grade}', v.grade).replace('{school}', () => v.school), put(M.interests, names('interests')), put(M.name, v.parent_name),
      put(M.phone, v.phone), put(M.times, names('contact_times')), put(M.message, v.message)].filter(Boolean).join('\n');
  }
  wireCopy(form.querySelector('[data-copy-form]'), answers, () => { copyText.textContent = answers(); copyText.hidden = false; });
  wireCopy(document.querySelector('[data-copy-id]'), () => document.querySelector('[data-line-id]').textContent);

  place(steps[step - 1]);

  // ------------------------------------------------------------ confirmation
  const DONE = 'gems.enquiry.done';
  function finish(ref, contact, preview, again = false) {
    // a reload of this screen shows it again (kept for this tab only). The ref is internal: it keys the
    // spreadsheet row and the "how did you hear of us" answer, and is never shown to the parent (owner, 2026-12-10).
    // `contact` is what a second child's form starts from: who is asking and how to reach them, nothing about the first child
    if (!again) { try { sessionStorage.setItem(DONE, JSON.stringify({ ref, preview, contact })); } catch {} }
    form.hidden = true; done.hidden = false;
    // the page's opening line ("tell us about your child, then how to reach you") is over once the form is sent
    document.querySelector('[data-intro]')?.setAttribute('hidden', '');
    done.querySelector('[data-preview]').hidden = !preview;
    if (!reduce && !again) [...done.children].forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: Math.min(i, 3) * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
    done.querySelector('h2').focus({ preventScroll: true });
    window.scrollTo({ top: Math.max(0, window.scrollY + done.getBoundingClientRect().top - 96), behavior: 'auto' });

    done.querySelector('[data-another]').addEventListener('click', () => {
      try { localStorage.setItem(KEY, JSON.stringify({ values: contact, step: 1, ts: Date.now() })); sessionStorage.removeItem(DONE); } catch {}
      location.assign(location.pathname);
    });
    // "how did you hear of us" is asked after sending, so it never holds up the form; thanks only once it is noted
    const heardLine = done.querySelector('[data-heard-line]');
    done.querySelector('[data-heard]').addEventListener('change', async e => {
      heardLine.textContent = ''; const picked = e.target.value;
      let ok = true;
      if (!preview) { try { await post({ action: 'heard', ref_id: ref, heard_from: picked }, 45000); } catch { ok = false; } }
      if (done.querySelector('[name="heard"]:checked')?.value === picked) heardLine.textContent = ok ? T.heardThanks : T.heardFailed;
    });
  }
  // reloading the confirmation shows it again; arriving any other way starts a fresh form
  try {
    const kept = JSON.parse(sessionStorage.getItem(DONE) || 'null');
    const nav = performance.getEntriesByType('navigation')[0]?.type;
    if (kept?.ref && (nav === 'reload' || nav === 'back_forward')) finish(kept.ref, kept.contact || {}, !!kept.preview, true);
    else sessionStorage.removeItem(DONE);
  } catch {}
}
