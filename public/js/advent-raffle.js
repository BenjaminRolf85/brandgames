// The raffle behind door 24 of the advent calendar: places at our AI event in Frankfurt
// (Monday, 15 March 2027), with the program and the sign-up form (signup-form.js) that posts to
// netlify/functions/raffle.mjs.
// All colors and sizes are design tokens (tokens.css, --advent-* and --color-advent-*).
import { t } from './i18n.js';
import { signupForm } from './signup-form.js';

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

/** The raffle card for the dialog of door 24: the event, its program and the entry form. */
export function raffleCard() {
  const card = el('section', 'advent-raffle');
  const title = el('h3', 'advent-raffle__title', t('adventRaffleTitle'));
  title.id = 'advent-raffle-title';
  card.setAttribute('aria-labelledby', title.id);
  const plan = el('ul', 'advent-raffle__plan');
  for (const n of [1, 2]) {
    const li = el('li', 'advent-raffle__step');
    li.append(el('span', 'advent-raffle__time', t(`adventRaffleTime${n}`)), el('span', 'advent-raffle__what', t(`adventRaffleSlot${n}`)));
    plan.append(li);
  }
  const form = signupForm({
    api: '/api/raffle', id: 'raffle', doneKey: 'kiar.raffle',
    text: { consent: 'adventRaffleConsent', submit: 'adventRaffleSubmit', done: 'adventRaffleDone', doneText: 'adventRaffleDoneText', closed: 'adventRaffleClosed', closedText: 'adventRaffleClosedText', early: 'adventRaffleErrEarly' },
  });
  const terms = el('details', 'advent-case__more advent-raffle__terms');
  terms.append(el('summary', '', t('adventRaffleTerms')), el('p', 'advent-raffle__terms-text', t('adventRaffleTermsText')));
  card.append(el('p', 'advent-dialog__eyebrow', t('adventRaffleEyebrow')), title, el('p', 'advent-raffle__when', t('adventRaffleWhen')), plan, form, terms);
  return card;
}
