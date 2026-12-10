// The enquiry wizard: three short steps, tap-first, contact details last. Everything the staff need
// to route a lead arrives structured (see ops/apps-script). Works from the keyboard and a screen
// reader; nothing is sent until the visitor presses the last button, and a success message is only
// ever shown after the endpoint has answered.
import { esc, ph, arrow, lineUrl } from '../lib/h.mjs';
import { layout, footer } from '../lib/layout.mjs';
import fs from 'node:fs';

// The wizard's script is written into the page: it restores a saved draft before the first paint, so nothing
// jumps under the finger a few seconds later (a module script on a slow connection arrived long after the form did).
const wizardJs = () => fs.readFileSync(new URL('../js/wizard.js', import.meta.url), 'utf8');

const req = f => `<span class="req">${esc(f.required)}</span>`;
const opt = f => `<span class="opt">${esc(f.optional)}</span>`;

function chips(f, name, def, { type = 'radio', required = false, optional = false, cls = '', hidden = false, options = def.options } = {}) {
  const id = `f-${name}`;
  return `<fieldset class="chips ${cls}" id="${id}" data-field="${name}" data-kind="${type}"${required ? ' data-required' : ''}${hidden ? ' hidden' : ''} role="${type === 'radio' ? 'radiogroup' : 'group'}" aria-describedby="${id}-line">
            <legend>${esc(def.label)}${required ? req(f) : optional ? opt(f) : ''}</legend>
            <div class="chips__row${name === 'grade' ? ' chips__row--grades' : ''}">${options.map(([v, l]) => `<label class="chip"><input type="${type}" name="${name}" value="${v}"><span>${esc(l)}</span></label>`).join('')}</div>
            <p class="field__line" id="${id}-line" data-hint="${esc(def.hint || '')}" data-error="${esc(def.error || '')}">${esc(def.hint || '')}</p>
          </fieldset>`;
}

function text(f, name, def, { type = 'text', required = false, optional = false, autocomplete = 'off', inputmode = '', enterkeyhint = 'next', textarea = false, maxlength = 120, hidden = false, cls = '', attrs = '' } = {}) {
  const id = `f-${name}`;
  const common = `id="${id}" name="${name}" ${required ? 'required ' : ''}autocomplete="${autocomplete}"${inputmode ? ` inputmode="${inputmode}"` : ''} enterkeyhint="${enterkeyhint}" maxlength="${maxlength}"${attrs ? ' ' + attrs : ''} aria-describedby="${id}-line"`;
  return `<div class="field field--line ${cls}" data-field="${name}" data-kind="text"${required ? ' data-required' : ''}${hidden ? ' hidden' : ''}>
            <label for="${id}">${esc(def.label)}${required ? req(f) : optional ? opt(f) : ''}</label>
            ${textarea ? `<textarea ${common} rows="3"></textarea>` : `<input type="${type}" ${common}>`}
            <p class="field__line" id="${id}-line" data-hint="${esc(def.hint || '')}" data-error="${esc(def.error || '')}">${esc(def.hint || '')}</p>
          </div>`;
}

// The school question: one choice among named schools, set in groups by where they are, with "other" last
// (it opens a line to type the name). One fieldset, one radio group: the wizard reads it like any chips field.
function schools(f, def) {
  const id = 'f-school';
  return `<fieldset class="chips chips--groups" id="${id}" data-field="school" data-kind="radio" data-required role="radiogroup" aria-describedby="${id}-line">
            <legend>${esc(def.label)}${req(f)}</legend>
            ${def.groups.map(g => `<div class="chips__group"><p class="chips__sub">${esc(g.label)}</p>
              <div class="chips__row">${g.options.map(([v, l]) => `<label class="chip"><input type="radio" name="school" value="${v}"><span>${esc(l)}</span></label>`).join('')}</div></div>`).join('\n            ')}
            <p class="field__line" id="${id}-line" data-hint="${esc(def.hint || '')}" data-error="${esc(def.error || '')}">${esc(def.hint || '')}</p>
          </fieldset>`;
}

export function render(ctx) {
  const { t, config, lang } = ctx; const f = t.form; const c = config.contact;
  const grades = { ...f.grade, options: [4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => [String(g), 'G' + g]) };
  const i18n = {
    progress: f.progress, fix: f.fix, consent: f.consent.label, consentStudent: f.consent.labelStudent, keepText: f.done.keepText, required: f.required, optional: f.optional, clear: f.clear, clearConfirm: f.clearConfirm, sending: f.sending, failed: f.failed, notConnected: f.notConnected, preview: f.preview,
    copied: f.done.copied, copy: f.done.copy, lineText: f.done.lineText, lineChosen: f.done.lineChosen.replace('{id}', c.lineId || ''), nextLine: f.done.nextLine, heardThanks: f.done.heard.thanks,
    gradeLabel: f.grade.label, gradeLabelStudent: f.grade.labelStudent, parentLabel: f.parentName.label, parentLabelOther: f.parentName.labelOther,
    summary: f.summary, steps: f.steps.map(s => s.title),
    labels: { school: Object.fromEntries(f.school.groups.flatMap(g => g.options)), ...Object.fromEntries(['interests', 'start', 'channel'].map(k => [k, Object.fromEntries(f[k].options)])) },
  };
  const done = f.done;
  // LINE is offered only when the academy has an Official Account to open: it cannot message a parent first,
  // so without the account's button on the confirmation screen the choice would be a promise nobody can keep
  const channel = c.lineId ? { ...f.channel, hint: f.channel.hintLine } : { ...f.channel, options: f.channel.options.filter(([v]) => v !== 'line') };
  // "or contact us directly" is only said when there is a way to: whatever the academy has confirmed
  const reach = [c.phone, c.email, c.lineId && `LINE ${c.lineId}`].filter(Boolean).join(' · ');
  const main =`<main id="top" class="page page--enquire">
  <section class="section section--flow" aria-labelledby="enq-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 enq__side">
          <h1 id="enq-h">${esc(f.h1)}</h1>
          <p class="t-lead">${ph(f.intro)}</p>
          <div class="enq__after">
            <h2 class="t-label muted">${esc(f.after.title)}</h2>
            <ol class="door__steps">
              ${f.after.steps.map((s, i) => `<li><span class="step-num" aria-hidden="true">${i + 1}</span><span>${esc(s)}</span></li>`).join('\n              ')}
            </ol>
          </div>
          <p class="t-small muted">${esc(f.privacyLine)} <a href="${ctx.href('privacy')}">${esc(f.privacyLink)}</a></p>
          ${(c.phone || c.lineId || c.address) ? `<div class="enq__reach">
            <h2 class="t-label muted">${esc(f.reach.title)}</h2>
            <dl class="reach">
              ${c.lineId ? `<div><dt>${esc(f.reach.line)}</dt><dd><a href="${lineUrl(c.lineId)}" target="_blank" rel="noopener">${esc(c.lineId)}</a></dd></div>` : ''}
              ${c.phone ? `<div><dt>${esc(f.reach.phone)}</dt><dd><a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a></dd></div>` : ''}
              ${c.address?.[lang.code] ? `<div><dt>${esc(f.reach.address)}</dt><dd>${c.mapUrl ? `<a href="${esc(c.mapUrl)}" target="_blank" rel="noopener">${esc(c.address[lang.code])}</a>` : esc(c.address[lang.code])}</dd></div>` : ''}
            </dl>
          </div>` : ''}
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
              ${chips(f, 'role', f.role, { required: true })}
              ${chips(f, 'grade', grades, { required: true })}
              ${schools(f, f.school)}
              ${text(f, 'school_other', f.schoolOther, { required: true, hidden: true, cls: 'is-follow', maxlength: 80, autocomplete: 'organization' })}
              ${chips(f, 'curriculum', f.curriculum, { optional: true, hidden: true, cls: 'is-follow' })}
              <div class="wizard__actions">
                <button class="btn btn--primary" type="button" data-next>${esc(f.steps[0].next)}${arrow}</button>
              </div>
            </section>

            <section class="wizard__step" data-step="2" aria-labelledby="s2-h">
              <h2 id="s2-h" tabindex="-1">${esc(f.steps[1].title)}</h2>
              ${chips(f, 'interests', f.interests, { type: 'checkbox', required: true })}
              ${text(f, 'topic', f.topic, { optional: true, hidden: true, cls: 'is-follow', maxlength: 200 })}
              ${chips(f, 'competition', f.competition, { type: 'checkbox', optional: true, hidden: true, cls: 'is-follow' })}
              ${chips(f, 'tests', f.tests, { type: 'checkbox', optional: true, hidden: true, cls: 'is-follow' })}
              ${chips(f, 'subjects', f.subjects, { type: 'checkbox', optional: true, hidden: true, cls: 'is-follow' })}
              ${chips(f, 'start', f.start, { required: true })}
              ${text(f, 'message', f.message, { optional: true, textarea: true, maxlength: 1000, enterkeyhint: 'enter' })}
              <div class="wizard__actions">
                <button class="btn btn--secondary" type="button" data-back>${esc(f.back)}</button>
                <button class="btn btn--primary" type="button" data-next>${esc(f.steps[1].next)}${arrow}</button>
              </div>
            </section>

            <section class="wizard__step" data-step="3" aria-labelledby="s3-h">
              <h2 id="s3-h" tabindex="-1">${esc(f.steps[2].title)}</h2>
              <p class="wizard__note" data-student-note hidden>${esc(f.studentNote)}</p>
              <div class="wizard__pair">
                ${text(f, 'parent_name', f.parentName, { required: true, autocomplete: 'name', maxlength: 80 })}
                ${text(f, 'student_name', f.studentName, { optional: true, maxlength: 80 })}
              </div>
              ${chips(f, 'channel', channel, { required: true })}
              <div class="wizard__pair">
                ${text(f, 'phone', f.phone, { type: 'tel', required: true, autocomplete: 'tel', inputmode: 'tel', maxlength: 20 })}
                ${text(f, 'email', f.email, { type: 'email', optional: true, autocomplete: 'email', inputmode: 'email', maxlength: 120 })}
              </div>
              ${chips(f, 'times', f.times, { type: 'checkbox', optional: true, hidden: true, cls: 'is-follow' })}
              <div class="wizard__consent" data-field="consent" data-kind="check" data-required>
                <label class="check"><input type="checkbox" name="consent" value="yes" aria-describedby="f-consent-line"><span>${esc(f.consent.label)} <a href="${ctx.href('privacy')}" target="_blank" rel="noopener">${esc(f.privacyLink)}</a></span></label>
                <p class="field__line" id="f-consent-line" data-hint="" data-error="${esc(f.consent.error)}"></p>
                <label class="check"><input type="checkbox" name="marketing" value="yes"><span>${esc(f.marketing.label)}</span></label>
              </div>
              <div class="wizard__hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
              <div class="wizard__actions">
                <button class="btn btn--secondary" type="button" data-back>${esc(f.back)}</button>
                <button class="btn btn--primary wizard__send" type="submit" data-send><span data-send-label>${esc(f.steps[2].next)}</span><span data-send-busy aria-hidden="true">${esc(f.sending)}</span></button>
              </div>
            </section>

            <p class="form__status wizard__status" role="status" data-status></p>
          </form>

          <div class="wizard__done" data-done hidden>
            <p class="wizard__preview" data-preview hidden>${esc(f.preview)}</p>
            <h2 id="done-h" tabindex="-1">${esc(done.h2)}</h2>
            <div class="ref">
              <span class="ref__label">${esc(done.ref)}</span>
              <span class="ref__code" data-ref></span>
              <button class="btn btn--secondary btn--sm ref__copy" type="button" data-copy><span>${esc(done.copy)}</span></button>
            </div>
            <p class="done__next">${esc(c.replyDays ? done.nextDays.replace('{n}', c.replyDays) : done.next)}</p>
            ${c.lineId ? `<div class="done__line"><p>${esc(done.line.replace('{id}', c.lineId))}</p><a class="btn btn--primary" data-line href="${lineUrl(c.lineId)}" target="_blank" rel="noopener">${esc(done.lineBtn)}${arrow}</a></div>` : ''}
            <div class="done__more">
              ${c.lineId ? '' : `<a class="btn btn--primary" data-keep href="https://line.me/R/share" target="_blank" rel="noopener">${esc(done.keep)}</a>`}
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
