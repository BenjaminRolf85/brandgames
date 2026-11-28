// One short sign-up form (name, company, e-mail, consent) for everything people can register
// for: the raffle behind door 24 (/api/raffle), the MultiMate voucher in the advent calendar and
// our events (/api/signup with a list). What is typed survives a language switch and is offered
// again in the next form; after a successful entry the device only remembers "took part" per
// list (no personal data in the browser).
// Colors come from the --signup-* tokens: the page's own by default, the dialog's inside a door.
import { t, getLang } from './i18n.js';

export const PRIVACY_URL = 'https://www.echomotion.ai/datenschutz/';
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;.]{2,}$/;
const draft = { name: '', company: '', email: '' }; // shared by all forms on the page
const consent = new Map(); // per list
const closed = new Set(); // forms whose list the server called closed (that never changes back)

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const isDone = (key) => { try { return localStorage.getItem(key) === '1'; } catch { return false; } };
const setDone = (key) => { try { localStorage.setItem(key, '1'); } catch { /* private mode */ } };

function note(title, text) {
  const box = el('div', 'signup__note');
  box.setAttribute('role', 'status');
  box.append(el('p', 'signup__note-title', title), el('p', 'signup__note-text', text));
  return box;
}

/**
 * The form, or the note that stands in for it (took part, over, all gone).
 * @param {{ api: string, list?: string, id: string, doneKey: string, text: Record<string, string> }} o
 *   text: i18n keys for consent, submit, done, doneText, closed, closedText, early and, for
 *   lists with a stock, gone, goneText, goneLater.
 */
export function signupForm({ api, list = '', id, doneKey, text }) {
  const slot = el('div', 'signup__slot');
  const statusUrl = list ? `${api}?list=${encodeURIComponent(list)}` : api;
  // "Closed" is final and remembered. "All gone" is not: the next voucher day, a deleted entry
  // or new codes bring stock back, so every new form asks the server again.
  const end = (kind) => {
    if (kind === 'closed') { closed.add(id); slot.replaceChildren(note(t(text.closed), t(text.closedText))); }
    else slot.replaceChildren(note(t(text.gone), t(kind === 'gone-later' ? text.goneLater : text.goneText)));
  };
  if (isDone(doneKey)) { slot.append(note(t(text.done), t(text.doneText))); return slot; }
  if (closed.has(id)) { end('closed'); return slot; }

  const f = el('form', 'signup');
  f.noValidate = true;
  const field = (key, label, type, autocomplete, max) => {
    const wrap = el('label', 'signup__field');
    const input = Object.assign(el('input', 'signup__input'), { id: `${id}-${key}`, name: key, type, autocomplete, maxLength: max, required: true, value: draft[key] });
    if (type === 'email') { input.inputMode = 'email'; input.autocapitalize = 'off'; input.spellcheck = false; }
    input.addEventListener('input', () => { draft[key] = input.value; input.removeAttribute('aria-invalid'); });
    wrap.append(el('span', 'signup__label', label), input);
    return { wrap, input };
  };
  const name = field('name', t('signupName'), 'text', 'name', 60);
  const company = field('company', t('signupCompany'), 'text', 'organization', 80);
  const email = field('email', t('signupEmail'), 'email', 'email', 120);
  // A field people never see; form robots fill it in and the server drops the entry.
  const trap = Object.assign(el('input', 'signup__trap'), { name: 'website', type: 'text', tabIndex: -1, autocomplete: 'off' });
  trap.setAttribute('aria-hidden', 'true');

  const check = el('label', 'signup__check');
  const box = Object.assign(el('input', 'signup__box'), { id: `${id}-consent`, type: 'checkbox', checked: consent.get(id) === true, required: true });
  box.addEventListener('change', () => { consent.set(id, box.checked); box.removeAttribute('aria-invalid'); });
  const words = el('span', 'signup__check-text', `${t(text.consent)} `);
  words.append(Object.assign(el('a', 'signup__link', t('signupPrivacy')), { href: PRIVACY_URL, target: '_blank', rel: 'noopener' }));
  check.append(box, words);

  const status = el('p', 'signup__status');
  status.setAttribute('role', 'alert');
  const send = Object.assign(el('button', 'btn btn--primary', t(text.submit)), { type: 'submit' });
  const fail = (key, input) => {
    status.textContent = t(key);
    if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
  };

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    const data = { ...(list ? { list } : {}), name: draft.name.trim(), company: draft.company.trim(), email: draft.email.trim(), consent: box.checked, lang: getLang(), website: trap.value };
    if (data.name.length < 2) return fail('signupErrName', name.input);
    if (data.company.length < 2) return fail('signupErrCompany', company.input);
    if (!EMAIL_RE.test(data.email)) return fail('signupErrEmail', email.input);
    if (!data.consent) return fail('signupErrConsent', box);
    send.disabled = true;
    send.textContent = t('signupSending');
    try {
      const res = await fetch(api, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (res.ok) {
        setDone(doneKey);
        consent.delete(id);
        slot.replaceChildren(note(t(text.done), t(text.doneText)));
        return;
      }
      if (out.error === 'closed') return end('closed');
      if (out.error === 'gone') return end(out.later ? 'gone-later' : 'gone');
      fail({ early: text.early, 'invalid name': 'signupErrName', 'invalid company': 'signupErrCompany', 'invalid email': 'signupErrEmail', 'consent required': 'signupErrConsent' }[out.error] ?? 'signupErrNet',
        { 'invalid name': name.input, 'invalid company': company.input, 'invalid email': email.input }[out.error]);
    } catch {
      fail('signupErrNet');
    }
    send.disabled = false;
    send.textContent = t(text.submit);
  });

  f.append(name.wrap, company.wrap, email.wrap, trap, check, status, send);
  slot.append(f);
  // Over, or nothing left: the form gives way to a short note.
  fetch(statusUrl, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((s) => {
    if (!s || !slot.isConnected || !slot.contains(f)) return;
    if (s.open === false && Date.now() >= s.until) end('closed');
    else if (s.open && s.left === 0) end(s.later ? 'gone-later' : 'gone');
  }).catch(() => {});
  return slot;
}
