// The enquiry wizard: two short steps (2026-12-11, owner): the child first, all of it tapped except the school,
// then how to reach the parent. Everything the staff need to route a lead arrives structured (see ops/apps-script).
// Works from the keyboard and a screen reader; nothing is sent until the visitor presses the last button, and a
// success message is only ever shown after the endpoint has answered. Each step fits one screen at 375×812 and
// 1440×900, from "Step N of 2" to its button.
import { esc, ph, img, arrow, lineUrl } from '../lib/h.mjs';
import { layout, footer } from '../lib/layout.mjs';
import fs from 'node:fs';

// The wizard's script is written into the page: it restores a saved draft before the first paint, so nothing
// jumps under the finger a few seconds later (a module script on a slow connection arrived long after the form did).
const wizardJs = () => fs.readFileSync(new URL('../js/wizard.js', import.meta.url), 'utf8');

// only the optional questions carry a tag; a required one has none (most questions are required)
const opt = f => `<span class="opt">${esc(f.optional)}</span>`;
const line = (id, def) => `<p class="field__line" id="${id}-line" data-hint="" data-error="${esc(def.error || '')}"></p>`;

function chips(f, name, def, { type = 'radio', required = false, options = def.options } = {}) {
  const id = `f-${name}`;
  return `<fieldset class="chips" id="${id}" data-field="${name}" data-kind="${type}"${required ? ' data-required' : ''} role="${type === 'radio' ? 'radiogroup' : 'group'}" aria-describedby="${id}-line">
            <legend>${esc(def.label)}${type === 'checkbox' ? `<span class="opt">${esc(f.multi)}</span>` : ''}</legend>
            <div class="chips__row${name === 'grade' ? ' chips__row--grades' : ''}">${options.map(([v, l]) => `<label class="chip"><input type="${type}" name="${name}" value="${v}"><span>${esc(l)}</span></label>`).join('')}</div>
            ${line(id, def)}
          </fieldset>`;
}

function text(f, name, def, { type = 'text', required = false, autocomplete = 'off', inputmode = '', enterkeyhint = 'next', textarea = false, maxlength = 120, attrs = '' } = {}) {
  const id = `f-${name}`;
  const common = `id="${id}" name="${name}" ${required ? 'required ' : ''}autocomplete="${autocomplete}"${inputmode ? ` inputmode="${inputmode}"` : ''} enterkeyhint="${enterkeyhint}" maxlength="${maxlength}"${attrs ? ' ' + attrs : ''} aria-describedby="${id}-line"`;
  return `<div class="field field--line" data-field="${name}" data-kind="text"${required ? ' data-required' : ''}>
            <label for="${id}">${esc(def.label)}${required ? '' : opt(f)}</label>
            ${textarea ? `<textarea ${common} rows="2"></textarea>` : `<input type="${type}" ${common}>`}
            ${line(id, def)}
          </div>`;
}

// 第六十二批：表單網址還沒接上時的預約諮詢頁。右邊（手機在中間）是年級與方向兩題，選了就組成一段可以直接傳 LINE 的訊息，
// 按鈕複製；左邊是 LINE ID（可複製）、電話與地址。選擇只留在這台裝置（和首頁那兩題同一份），不送出、不進網址。
// 沒有 JavaScript 時訊息那一塊不出現（它要靠程式組字與複製），LINE ID、電話、地址照樣看得到。
// LINE ID 只寫出來、不做連結：這個 ID 能不能用網址加好友沒有確認過。
const enquireJs = () => fs.readFileSync(new URL('../js/enquire.js', import.meta.url), 'utf8');
function off(ctx) {
  const { t, config, lang } = ctx; const f = t.form; const o = f.off; const c = config.contact;
  const chip = (name, [value, label], type = 'radio') => `<label class="chip"><input type="${type}" name="${name}" value="${value}"><span>${esc(label)}</span></label>`;
  const where = c.address?.[lang.code];
  const i18n = { msg: o.msg, labels: Object.fromEntries(f.interests.options), copied: o.copied, copyFailed: o.copyFailed };
  return `<main id="top" class="page page--enquire page--enquire-off">
  <section class="section section--flow enqo-sec" aria-labelledby="enq-h">
    <div class="enqo__pic">${img(ctx, 'enquire-cup', { alt: o.alt, sizes: '(min-width:1280px) 530px, (min-width:1024px) 430px, (min-width:640px) 330px, 230px', eager: true, lqip: false })}</div>
    <div class="wrap">
      <div class="enqo">
        <div class="enqo__head">
          <h1 id="enq-h">${esc(f.h1)}</h1>
          <p class="t-lead">${esc(o.lead)}</p>
        </div>
        <div class="enqo__panel" role="group" aria-labelledby="enqo-msg-h" data-enquire hidden>
          <fieldset class="chips"><legend>${esc(f.grade.label)}</legend>
            <div class="chips__row chips__row--grades">${[5, 6, 7, 8, 9, 10, 11, 12].map(g => chip('grade', [String(g), 'G' + g])).join('')}</div>
          </fieldset>
          <fieldset class="chips"><legend>${esc(f.interests.label)}<span class="opt">${esc(f.multi)}</span></legend>
            <div class="chips__row">${f.interests.options.map(x => chip('interests', x, 'checkbox')).join('')}</div>
          </fieldset>
          <div class="enqo__msg">
            <h2 class="t-label muted" id="enqo-msg-h">${esc(o.msgLabel)}</h2>
            <p class="enqo__text" data-msg>${esc(o.msg.hello + o.msg.none)}</p>
            <div class="enqo__go">
              <button class="btn btn--primary" type="button" data-copy-msg data-label="${esc(o.copyMsg)}"><span data-copy-label>${esc(o.copyMsg)}</span></button>
            </div>
          </div>
        </div>
        <div class="enqo__reach" id="reach">
          <h2 class="t-label muted">${esc(f.reach.title)}</h2>
          <dl class="reach">
            ${c.lineId ? `<div><dt>${esc(f.reach.line)}</dt><dd><span data-line-id>${esc(c.lineId)}</span> <button class="linklike enqo__copy" type="button" data-copy-id data-label="${esc(o.copyId)}" aria-label="${esc(o.copyIdLabel)}" hidden><span data-copy-label>${esc(o.copyId)}</span></button></dd></div>` : ''}
            ${c.phone ? `<div><dt>${esc(f.reach.phone)}</dt><dd><a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a></dd></div>` : ''}
            ${where ? `<div><dt>${esc(f.reach.address)}</dt><dd>${lang.code === 'zh' ? ph(where.replace(/(區|段)(?=.)/g, '$1|')) : esc(where)}<br><a class="link" href="${ctx.href('faq')}#way">${esc(o.way)}${arrow}</a></dd></div>` : ''}
          </dl>
        </div>
        <p class="sr-only" role="status" data-copy-status></p>
      </div>
    </div>
  </section>
</main>
<script type="application/json" id="enquire-i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>
<script>(function(){${enquireJs().replace(/<\/script/gi, '<\\/script')}})()</script>`;
}

export function render(ctx) {
  const { t, config, lang } = ctx; const f = t.form; const c = config.contact;
  const grades = { ...f.grade, options: [5, 6, 7, 8, 9, 10, 11, 12].map(g => [String(g), 'G' + g]) };
  const i18n = {
    progress: f.progress, fix: f.fix, optional: f.optional, clear: f.clear, clearConfirm: f.clearConfirm, sending: f.sending, failed: f.failed, notConnected: f.notConnected, preview: f.preview,
    lineText: f.done.lineText, heardThanks: f.done.heard.thanks,
    summary: f.summary, steps: f.steps.map(s => s.title),
    labels: { interests: Object.fromEntries(f.interests.options) },
  };
  const done = f.done;
  // "or contact us directly" is only said when there is a way to: whatever the academy has confirmed
  const reach = [c.phone, c.email, c.lineId && `LINE ${c.lineId}`].filter(Boolean).join(' · ');
  // 第三十四批：還沒有表單網址（form.endpoint）時，這一頁不放表單：一句說明，接著 LINE 與電話。
  // 在建置時判斷（不在網頁載入後才換，畫面不會跳）；網址一填、重新建置，就是原本的表單頁。
  // 本機要看表單時：GEMS_FORM_PREVIEW=1 node build.mjs（表單照舊，送出只在本機假裝成功），
  // 或 GEMS_FORM_ENDPOINT=<網址> node build.mjs（build.mjs 讀這兩個環境變數）。
  const ready = Boolean(String(config.form.endpoint || '').trim()) || Boolean(config.form.preview);
  const reachBlock = (c.phone || c.lineId) ? `<div class="enq__reach" id="reach">
            <h2 class="t-label muted">${esc(f.reach.title)}</h2>
            <dl class="reach">
              ${c.lineId ? `<div><dt>${esc(f.reach.line)}</dt><dd><a href="${lineUrl(c.lineId)}" target="_blank" rel="noopener">${esc(c.lineId)}</a></dd></div>` : ''}
              ${c.phone ? `<div><dt>${esc(f.reach.phone)}</dt><dd><a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a></dd></div>` : ''}
            </dl>
          </div>` : '';
  if (!ready) return layout(ctx, { title: f.title, description: f.off.description, bodyClass: 'is-inner', foot: footer(ctx), main: off(ctx) });
  const main =`<main id="top" class="page page--enquire">
  <section class="section section--flow" aria-labelledby="enq-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 enq__side">
          <h1 id="enq-h">${esc(f.h1)}</h1>
          <p class="t-lead">${ph(f.intro)}</p>
          ${reachBlock}
        </div>

        <div class="span-6 start-7 enq__main">
          <noscript><p class="wizard__noscript">${esc(f.noscript)}${reach ? ' ' + esc(f.noscriptContact.replace('{contact}', reach)) : ''}</p></noscript>
          <form class="wizard" data-wizard novalidate
                data-endpoint="${esc(config.form.endpoint)}" data-line-id="${esc(c.lineId || '')}" data-min-seconds="${config.form.minSeconds}"
                data-consent-version="${esc(config.form.consentVersion)}" data-lang="${lang.code}">
            <div class="wizard__top">
              <p class="wizard__progress" data-progress>${esc(f.progress.replace('{n}', '1'))}</p>
              <div class="wizard__bar" aria-hidden="true"><i data-bar></i></div>
            </div>
            <p class="wizard__saved" data-saved hidden>${esc(f.saved)} · <button type="button" class="linklike" data-clear>${esc(f.clear)}</button></p>

            <section class="wizard__step is-current" data-step="1" aria-labelledby="s1-h">
              <h2 id="s1-h" tabindex="-1">${esc(f.steps[0].title)}</h2>
              ${text(f, 'school', f.school, { required: true, maxlength: 80, attrs: 'list="school-list" spellcheck="false"' })}
              <datalist id="school-list">${f.school.suggest.map(s => `<option value="${esc(s)}">`).join('')}</datalist>
              ${chips(f, 'grade', grades, { required: true })}
              ${chips(f, 'interests', f.interests, { type: 'checkbox', required: true })}
              <div class="wizard__actions">
                <button class="btn btn--primary" type="button" data-next>${esc(f.steps[0].next)}${arrow}</button>
              </div>
            </section>

            <section class="wizard__step" data-step="2" aria-labelledby="s2-h">
              <h2 id="s2-h" tabindex="-1">${esc(f.steps[1].title)}</h2>
              <div class="wizard__pair">
                ${text(f, 'parent_name', f.parentName, { required: true, autocomplete: 'name', maxlength: 80 })}
                ${text(f, 'phone', f.phone, { type: 'tel', required: true, autocomplete: 'tel', inputmode: 'tel', maxlength: 20 })}
              </div>
              ${text(f, 'message', f.message, { textarea: true, maxlength: 1000, enterkeyhint: 'enter' })}
              <div class="wizard__consent" data-field="consent" data-kind="check" data-required>
                <label class="check"><input type="checkbox" name="consent" value="yes" aria-describedby="f-consent-line"><span>${esc(f.consent.pre)}<a href="${ctx.href('privacy')}" target="_blank" rel="noopener">${esc(f.privacyLink)}</a>${esc(f.consent.post)}</span></label>
                <p class="field__line" id="f-consent-line" data-hint="" data-error="${esc(f.consent.error)}"></p>
              </div>
              <div class="wizard__hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
              <div class="wizard__actions">
                <button class="btn btn--secondary" type="button" data-back>${esc(f.back)}</button>
                <button class="btn btn--primary wizard__send" type="submit" data-send><span data-send-label>${esc(f.steps[1].next)}</span><span data-send-busy aria-hidden="true">${esc(f.sending)}</span></button>
              </div>
            </section>

            <p class="form__status wizard__status" role="status" data-status></p>
          </form>

          <div class="wizard__done" data-done hidden>
            <p class="wizard__preview" data-preview hidden>${esc(f.preview)}</p>
            <h2 id="done-h" tabindex="-1">${esc(done.h2)}</h2>
            <p class="done__next">${esc(c.replyDays ? done.nextDays.replace('{n}', c.replyDays) : done.next)}</p>
            ${c.lineId ? `<div class="done__line"><p>${esc(done.line.replace('{id}', c.lineId))}</p><a class="btn btn--primary" data-line href="${lineUrl(c.lineId)}" target="_blank" rel="noopener">${esc(done.lineBtn)}${arrow}</a></div>` : ''}
            <div class="done__more">
              <button class="btn btn--secondary" type="button" data-another>${esc(done.another)}</button>
            </div>
            <fieldset class="chips done__heard" data-heard>
              <legend>${esc(done.heard.label)}${opt(f)}</legend>
              <div class="chips__row">${done.heard.options.map(([v, l]) => `<label class="chip"><input type="radio" name="heard" value="${v}"><span>${esc(l)}</span></label>`).join('')}</div>
              <p class="field__line" data-heard-line>${esc(done.heard.hint)}</p>
            </fieldset>
            <p><a class="link" href="${ctx.href('')}">${esc(done.home)}</a></p>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
<script type="application/json" id="wizard-i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>
<script>(function(){${wizardJs().replace(/<\/script/gi, '<\\/script')}})()</script>`;
  return layout(ctx, { title: f.title, description: f.description, main, foot: footer(ctx), bodyClass: 'is-inner' });
}
