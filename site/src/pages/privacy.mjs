// Privacy policy and the Personal Data Protection Act (Taiwan) Article 8 notice.
import { esc, arrow } from '../lib/h.mjs';
import { layout, footer } from '../lib/layout.mjs';

export function render(ctx) {
  const { t, config, lang } = ctx; const p = t.privacy; const c = config.contact;
  const email = config.legal.privacyContact || c.email;
  const fill = s => s
    .replace('{entity}', (config.legal.entity || 'GEMS Academy') + (config.legal.registration ? (lang.code === 'zh' ? `（${config.legal.registration}）` : ` (${config.legal.registration})`) : ''))
    .replace('{district}', c.address?.[lang.code] || c.district[lang.code])
    .replace('{contact}', email ? p.contactSet.replace('{email}', email) : p.contactUnset);
  const mail = s => email ? s.replace(email, `<a class="mailto" href="mailto:${email}">${email}</a>`) : s;
  const main = `<main id="top" class="page page--text">
  <section class="section section--flow" aria-labelledby="privacy-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 enq__side">
          <h1 id="privacy-h">${esc(p.h1)}</h1>
          <p class="t-lead">${esc(p.intro)}</p>
          <p class="t-small muted">${esc(p.updated.replace('{v}', config.form.consentVersion))}</p>
          <p><a class="link" href="${ctx.href('')}">${esc(p.back)}${arrow}</a></p>
        </div>
        <div class="span-6 start-7 prose">
          ${p.sections.map(s => `<section><h2>${esc(s.h)}</h2>${s.p.map(x => `<p>${mail(esc(fill(x)))}</p>`).join('')}</section>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>
</main>`;
  return layout(ctx, { title: p.title, description: p.description, main, foot: footer(ctx), bodyClass: 'is-inner' });
}
