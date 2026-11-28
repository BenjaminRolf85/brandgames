// The events page (events.html): our events as a calendar by month, with registration for our
// own online events (signup-form.js, lists of netlify/functions/signup.mjs) and a calendar file
// (.ics) for each. The events live in events-data.js; past ones move to their own, folded list.
// The page follows the look of our website, echomotion.ai (.page--echo in tokens.css), not the
// Christmas edition of the landing page.
import { t, L, getLang, setLang, onLangChange } from './i18n.js';
import { EVENTS } from './events-data.js';
import { signupForm } from './signup-form.js';

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const q = new URLSearchParams(location.search);
if (q.get('l') === 'de' || q.get('l') === 'en') setLang(q.get('l'));
const locale = () => (getLang() === 'de' ? 'de-DE' : 'en-GB');
const TZ = 'Europe/Berlin';
const fmt = (date, opts) => new Intl.DateTimeFormat(locale(), { timeZone: TZ, ...opts }).format(date);
const startOf = (e) => new Date(e.allDay ? `${e.start}T00:00:00+01:00` : e.start);
const endOf = (e) => new Date(e.allDay ? `${e.end}T23:59:59+01:00` : e.end);
const open = new Set(); // events whose registration form is unfolded

function when(e) {
  const a = startOf(e);
  const b = endOf(e);
  if (e.allDay) return `${fmt(a, { day: 'numeric', month: 'long' })} ${t('eventsTo')} ${fmt(b, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const day = fmt(a, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = (d) => fmt(d, { hour: '2-digit', minute: '2-digit' });
  return e.program ? day : `${day}, ${t('eventsTime', { from: time(a), to: time(b) })}`;
}

// ----- a calendar file for one event -----
const pad = (n) => String(n).padStart(2, '0');
const utc = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
function ics(e) {
  const day = (iso, plus = 0) => { const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + plus); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`; };
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Echomotion//Events//DE', 'BEGIN:VEVENT',
    `UID:${e.id}@brandgame.echomotion.ai`, `DTSTAMP:${utc(new Date())}`,
    ...(e.allDay ? [`DTSTART;VALUE=DATE:${day(e.start)}`, `DTEND;VALUE=DATE:${day(e.end, 1)}`] : [`DTSTART:${utc(startOf(e))}`, `DTEND:${utc(endOf(e))}`]),
    `SUMMARY:${esc(`${L(e.title)}${e.subtitle ? `: ${L(e.subtitle)}` : ''}`)}`, `LOCATION:${esc(L(e.place))}`,
    `DESCRIPTION:${esc(`Echomotion · ${new URL('events.html', location.href).href}`)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `echomotion-${e.id}.ics` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ----- one event -----
function card(e, past) {
  const a = startOf(e);
  const li = el('li', `event${past ? ' event--past' : ''}`);
  li.id = `event-${e.id}`;
  const date = el('div', 'event__date');
  date.setAttribute('aria-hidden', 'true');
  date.append(el('span', 'event__weekday', fmt(a, { weekday: 'short' })), el('span', 'event__day', e.allDay ? `${fmt(a, { day: 'numeric' })}–${fmt(endOf(e), { day: 'numeric' })}` : fmt(a, { day: 'numeric' })), el('span', 'event__month', fmt(a, { month: 'short' })));

  const body = el('div', 'event__body');
  const chips = el('p', 'event__chips');
  chips.append(el('span', 'event__chip event__chip--kind', L(e.category)), el('span', 'event__chip', L(e.place)));
  const title = el('h3', 'event__title', L(e.title));
  body.append(chips, title);
  if (e.subtitle) body.append(el('p', 'event__subtitle', L(e.subtitle)));
  const facts = el('dl', 'event__facts');
  const fact = (label, value) => { const row = el('div', 'event__fact'); row.append(el('dt', '', label), el('dd', '', value)); facts.append(row); };
  fact(t('eventsWhen'), when(e));
  if (e.speakers) fact(t('eventsWith'), L(e.speakers));
  if (e.audience) fact(t('eventsFor'), L(e.audience));
  body.append(facts);
  if (e.program) {
    const plan = el('ul', 'event__plan');
    for (const step of e.program) { const row = el('li', 'event__step'); row.append(el('span', 'event__time', L(step.time)), el('span', '', L(step.what))); plan.append(row); }
    body.append(plan);
  }
  if (e.text) body.append(el('p', 'event__text', L(e.text)));
  if (e.sections) {
    const more = el('details', 'event__more');
    more.append(el('summary', '', t('eventsProgram')));
    for (const s of e.sections) {
      const part = el('div', 'event__section');
      part.append(el('h4', 'event__section-title', L(s.title)));
      if (s.by) part.append(el('p', 'event__by', L(s.by)));
      if (s.text) part.append(el('p', 'event__text', L(s.text)));
      if (s.items) { const ul = el('ul', 'event__list'); for (const i of s.items) ul.append(el('li', '', L(i))); part.append(ul); }
      more.append(part);
    }
    body.append(more);
  }
  if (e.note) body.append(el('p', 'event__note', L(e.note)));

  const actions = el('div', 'event__actions');
  let panel = null;
  if (e.signup && !past) {
    const toggle = Object.assign(el('button', 'btn btn--primary', t('eventsSignup')), { type: 'button' });
    panel = el('div', 'event__signup');
    panel.id = `signup-${e.id}`;
    panel.hidden = !open.has(e.id);
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
    const fill = () => panel.replaceChildren(signupForm({
      api: '/api/signup', list: e.signup, id: `event-${e.id}`, doneKey: `kiar.signup.${e.signup}`,
      text: { consent: 'eventsConsent', submit: 'eventsSubmit', done: 'eventsDone', doneText: e.online ? 'eventsDoneOnline' : 'eventsDoneText', closed: 'eventsClosed', closedText: 'eventsClosedText', early: 'signupErrNet' },
    }));
    if (!panel.hidden) fill();
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute('aria-expanded', String(!panel.hidden));
      if (panel.hidden) { open.delete(e.id); return; }
      open.add(e.id);
      fill();
      panel.querySelector('input')?.focus();
    });
    actions.append(toggle);
  }
  if (e.link) {
    const ext = /^https?:/.test(e.link.href);
    actions.append(Object.assign(el('a', 'btn btn--secondary', L(e.link.label)), { href: e.link.href, ...(ext ? { target: '_blank', rel: 'noopener' } : {}) }));
  }
  if (!past) {
    const cal = Object.assign(el('button', 'btn btn--secondary', t('eventsCalendar')), { type: 'button' });
    cal.addEventListener('click', () => ics(e));
    actions.append(cal);
  }
  body.append(actions);
  if (panel) body.append(panel);
  li.append(date, body);
  return li;
}

function months(list, past) {
  const frag = document.createDocumentFragment();
  let key = '';
  let ul = null;
  for (const e of list) {
    const k = fmt(startOf(e), { month: 'long', year: 'numeric' });
    if (k !== key) { key = k; frag.append(el('h2', 'events-month', k)); ul = el('ul', 'events-list'); frag.append(ul); }
    ul.append(card(e, past));
  }
  return frag;
}

function render() {
  const now = Date.now();
  const sorted = [...EVENTS].sort((a, b) => startOf(a) - startOf(b));
  const coming = sorted.filter((e) => endOf(e) >= now);
  const past = sorted.filter((e) => endOf(e) < now).reverse();
  const root = document.getElementById('events');
  root.replaceChildren(coming.length ? months(coming, false) : el('p', 'events-empty', t('eventsEmpty')));
  if (past.length) {
    const fold = el('details', 'events-past');
    fold.append(el('summary', '', t('eventsPast')), months(past, true));
    root.append(fold);
  }
}

function texts() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = `${t('eventsTitle')} | Echomotion`;
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-lang]').forEach((n) => n.setAttribute('aria-pressed', String(n.dataset.lang === lang)));
  render();
}

document.querySelectorAll('[data-lang]').forEach((n) => n.addEventListener('click', () => setLang(n.dataset.lang)));
onLangChange(texts);
texts();
// A link to one event (events.html#event-webinar) lands on it once the list is drawn.
if (location.hash.startsWith('#event-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
