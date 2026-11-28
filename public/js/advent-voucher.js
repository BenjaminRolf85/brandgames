// The MultiMate voucher in the advent calendar (doors 6, 13 and 20): 200 Talks on our AI
// platform. People register with the sign-up form (signup-form.js, list "voucher" of
// netlify/functions/signup.mjs); the server reserves a code for them and we send it by e-mail.
// The codes themselves are never part of the page.
import { t } from './i18n.js';
import { signupForm } from './signup-form.js';

export const MULTIMATE_URL = 'https://multimate.app/';
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

/** The voucher card for the dialog of a voucher door. */
export function voucherCard() {
  const card = el('section', 'advent-raffle advent-voucher');
  const title = el('h3', 'advent-raffle__title', t('adventVoucherTitle'));
  title.id = 'advent-voucher-title';
  card.setAttribute('aria-labelledby', title.id);
  const about = el('p', 'advent-voucher__text', `${t('adventVoucherText')} `);
  about.append(Object.assign(el('a', 'signup__link', t('adventVoucherLink')), { href: MULTIMATE_URL, target: '_blank', rel: 'noopener' }));
  const form = signupForm({
    api: '/api/signup', list: 'voucher', id: 'voucher', doneKey: 'kiar.signup.voucher',
    text: { consent: 'adventVoucherConsent', submit: 'adventVoucherSubmit', done: 'adventVoucherDone', doneText: 'adventVoucherDoneText', closed: 'adventVoucherClosed', closedText: 'adventVoucherClosedText', early: 'adventVoucherErrEarly', gone: 'adventVoucherGone', goneText: 'adventVoucherGoneText', goneLater: 'adventVoucherGoneLater' },
  });
  card.append(el('p', 'advent-dialog__eyebrow', t('adventVoucherEyebrow')), title, about, form);
  return card;
}
