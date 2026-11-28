// Sign-ups that are not the raffle: the MultiMate voucher in the advent calendar (doors 6, 13
// and 20) and our own events on the events page (events.html).
//   POST   /api/signup  { list, name, company, email, consent: true, lang }  one entry per e-mail address and list
//   GET    /api/signup?list=<list>                                           { open, from, until } (voucher: also left, later)
//   GET    /api/signup?list=<list> + "authorization: Bearer <RAFFLE_KEY>"    { entries, count } for the organizer
//   PUT    /api/signup?list=voucher + the same header, body { codes: [...] } stores the voucher codes
//   DELETE /api/signup?list=<list>&id=<entry id> + the same header           removes one entry (frees its code)
// Stored per entry: name, company, e-mail, language, time. No IP address, no cookie.
// The voucher codes are never part of the repository or the page: the organizer uploads them
// with the key, they live in the store, and only the organizer's list shows which code belongs
// to whom (the codes are sent by e-mail by hand). The codes are released in three equal parts,
// one on each voucher day, so the last door still has some.
// Who holds which code is one fact in one place: the claim "claim/voucher/<number>" holds the
// id of its entry, written create-only, so two people can never get the same code. An entry is
// placed first, then its claim. If a request dies in between, the entry is simply one without
// a claim: the person's next try, or the next time the organizer opens the list, completes it.
import { getStore } from '@netlify/blobs';
import { createHash, timingSafeEqual } from 'node:crypto';

// German time in winter is UTC+1: midnight there is 23:00 UTC of the day before.
const at = (iso) => Date.parse(iso);
export const VOUCHER_DAYS = [at('2026-12-05T23:00:00Z'), at('2026-12-12T23:00:00Z'), at('2026-12-19T23:00:00Z')]; // 6, 13, 20 Dec 2026, 00:00
export const LISTS = {
  voucher: { from: VOUCHER_DAYS[0], until: at('2027-01-15T23:00:00Z'), codes: true }, // until 15 Jan 2027, 24:00
  // Events: sign-up until the event starts.
  kickoff: { from: 0, until: at('2027-01-13T16:30:00Z') }, // 13 Jan 2027, 17:30
  webinar: { from: 0, until: at('2027-02-10T16:00:00Z') }, // 10 Feb 2027, 17:00
  launch: { from: 0, until: at('2027-03-03T16:00:00Z') }, // 3 Mar 2027, 17:00
};
const MAX_ENTRIES = 5000;
const MAX_CODES = 500;
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;.]{2,}$/;
const TEXT_RE = /^[^\p{C}<>]*$/u; // no control characters, no markup
const CODE_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{2,63}$/;

const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const clean = (v) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ') : '');
const entryId = (email) => createHash('sha256').update(email).digest('hex').slice(0, 32);
const slotKey = (list, i) => `claim/${list}/${String(i).padStart(4, '0')}`;

function isOrganizer(req, secret) {
  if (!secret) return false;
  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(secret).digest();
  return timingSafeEqual(a, b);
}

/** How many of `total` codes are out at `now`: a third more on every voucher day. */
export function released(total, now) {
  const days = VOUCHER_DAYS.filter((d) => now >= d).length;
  return Math.min(total, Math.ceil((total * days) / VOUCHER_DAYS.length));
}

const SETTLE_MS = 30_000; // an entry this young may still be getting its claim from the request that placed it

/** Who holds which code: Map of code number to entry id (reads every claim; a few dozen at most). */
async function holders(store, list) {
  const { blobs } = await store.list({ prefix: `claim/${list}/` });
  const pairs = await Promise.all(blobs.map(async ({ key }) => [Number(key.slice(-4)), await store.get(key)]));
  return new Map(pairs.filter(([, id]) => id).sort((a, b) => a[0] - b[0]));
}

/** Reserves the first free code for an entry; false when every released code is taken. */
async function claim(store, list, id, s) {
  for (let i = 0; i < s.out; i++) {
    if (s.taken.has(slotKey(list, i))) continue;
    if ((await store.set(slotKey(list, i), id, { onlyIfNew: true })).modified) return true;
  }
  return false;
}

async function codeState(store, list, now) {
  const codes = (await store.get(`codes/${list}`, { type: 'json' })) ?? [];
  const { blobs } = await store.list({ prefix: `claim/${list}/` });
  const taken = new Set(blobs.map((b) => b.key));
  const out = released(codes.length, now);
  return { codes, taken, out, left: Math.max(0, out - [...taken].filter((k) => Number(k.slice(-4)) < out).length), later: out < codes.length };
}

export async function handle(req, store, { now = Date.now(), secret = '' } = {}) {
  const url = new URL(req.url);
  const organizer = isOrganizer(req, secret);
  const asksAsOrganizer = req.headers.has('authorization');
  const guard = () => (!secret ? json({ error: 'not configured' }, 503) : !organizer ? json({ error: 'forbidden' }, 403) : null);

  if (req.method === 'GET') {
    const name = url.searchParams.get('list') ?? '';
    const list = Object.hasOwn(LISTS, name) ? LISTS[name] : null;
    if (!list) return json({ error: 'invalid list' }, 400);
    if (!asksAsOrganizer) {
      const status = { list: name, open: now >= list.from && now < list.until, from: list.from, until: list.until };
      if (list.codes) { const s = await codeState(store, name, now); status.left = s.left; status.later = s.later; }
      return json(status);
    }
    const no = guard();
    if (no) return no;
    const { blobs } = await store.list({ prefix: `entry/${name}/` });
    const entries = (await Promise.all(blobs.map(async ({ key }) => {
      const e = await store.get(key, { type: 'json' });
      return e ? { id: key.slice(key.lastIndexOf('/') + 1), ...e } : null;
    }))).filter(Boolean).sort((a, b) => a.date - b.date);
    const body = { list: name, count: entries.length, from: list.from, until: list.until, entries };
    if (list.codes) {
      const ids = new Set(entries.map((e) => e.id));
      const slotOf = new Map(); // entry id -> its code number (the lowest, should a retry have taken two)
      for (const [slot, id] of await holders(store, name)) {
        if (ids.has(id) && !slotOf.has(id)) slotOf.set(id, slot);
        else await store.delete(slotKey(name, slot)); // a claim without an entry, or a second one for the same entry
      }
      // Entries whose request died before the claim: give them a code now, if one is free.
      let s = await codeState(store, name, now);
      for (const e of entries) {
        if (slotOf.has(e.id) || now - e.date < SETTLE_MS) continue;
        if (!(await claim(store, name, e.id, s))) break;
        s = await codeState(store, name, now);
        for (const [slot, id] of await holders(store, name)) if (id === e.id && !slotOf.has(id)) slotOf.set(id, slot);
      }
      for (const e of entries) if (slotOf.has(e.id)) e.code = s.codes[slotOf.get(e.id)];
      body.codes = { total: s.codes.length, released: s.out, taken: s.taken.size };
    }
    return json(body);
  }

  if (req.method === 'PUT') {
    const no = guard();
    if (no) return no;
    const name = url.searchParams.get('list') ?? '';
    if (!Object.hasOwn(LISTS, name) || !LISTS[name].codes) return json({ error: 'invalid list' }, 400);
    let body;
    try { body = await req.json(); } catch { return json({ error: 'invalid json' }, 400); }
    const codes = Array.isArray(body?.codes) ? body.codes.map(clean) : null;
    if (!codes || codes.length < 1 || codes.length > MAX_CODES || codes.some((c) => !CODE_RE.test(c)) || new Set(codes).size !== codes.length) return json({ error: 'invalid codes' }, 400);
    // Codes that are already reserved keep their place: the new list may only add to the old one.
    const old = (await store.get(`codes/${name}`, { type: 'json' })) ?? [];
    if (old.some((c, i) => codes[i] !== c)) return json({ error: 'must extend the stored list' }, 409);
    await store.setJSON(`codes/${name}`, codes);
    return json({ ok: true, total: codes.length });
  }

  if (req.method === 'DELETE') {
    const no = guard();
    if (no) return no;
    const name = url.searchParams.get('list') ?? '';
    const id = url.searchParams.get('id') ?? '';
    if (!Object.hasOwn(LISTS, name)) return json({ error: 'invalid list' }, 400);
    if (!/^[0-9a-f]{32}$/.test(id)) return json({ error: 'invalid id' }, 400);
    // The claim goes first: should this stop halfway, an entry without a code is left (and can
    // be deleted again), never a code that nobody holds.
    if (LISTS[name].codes) for (const [slot, holder] of await holders(store, name)) if (holder === id) await store.delete(slotKey(name, slot));
    await store.delete(`entry/${name}/${id}`);
    return json({ ok: true });
  }

  if (req.method === 'POST') {
    const text = await req.text();
    if (text.length > 2000) return json({ error: 'too large' }, 413);
    let body;
    try { body = JSON.parse(text); } catch { return json({ error: 'invalid json' }, 400); }
    const listName = typeof body?.list === 'string' ? body.list : '';
    const list = Object.hasOwn(LISTS, listName) ? LISTS[listName] : null;
    if (!list) return json({ error: 'invalid list' }, 400);
    if (!organizer) {
      if (now < list.from) return json({ error: 'early', from: list.from }, 403);
      if (now >= list.until) return json({ error: 'closed', until: list.until }, 403);
    }
    // A field people never see: filled in means a form robot. Answer as if it had worked.
    if (clean(body?.website)) return json({ ok: true }, 201);
    const name = clean(body?.name);
    const company = clean(body?.company);
    const email = clean(body?.email).toLowerCase();
    if (name.length < 2 || name.length > 60 || !TEXT_RE.test(name)) return json({ error: 'invalid name' }, 400);
    if (company.length < 2 || company.length > 80 || !TEXT_RE.test(company)) return json({ error: 'invalid company' }, 400);
    if (email.length > 120 || !EMAIL_RE.test(email)) return json({ error: 'invalid email' }, 400);
    if (body?.consent !== true) return json({ error: 'consent required' }, 400);

    const id = entryId(email);
    const key = `entry/${listName}/${id}`;
    // One entry per address and list, and the first one stays (nobody can prove here that an
    // address is theirs). The answer is the same either way.
    const before = await store.get(key, { type: 'json' });
    if (before && !list.codes) return json({ ok: true }, 201);
    const entry = { name, company, email, lang: body?.lang === 'en' ? 'en' : 'de', date: now, ...(organizer ? { test: true } : {}) };
    if (!before) {
      const { blobs } = await store.list({ prefix: `entry/${listName}/` });
      if (blobs.length >= MAX_ENTRIES) return json({ error: 'full' }, 503);
    }
    if (!list.codes) {
      await store.setJSON(key, entry, { onlyIfNew: true });
      return json({ ok: true }, 201);
    }
    // The voucher: the entry first, then its claim on a code (see the top of this file).
    if (before) {
      // Already entered. Done if it holds a code, or if it is so young that the request that
      // placed it is still at work. Otherwise that request died: finish its job now.
      if (now - before.date < SETTLE_MS) return json({ ok: true }, 201);
      if ([...(await holders(store, listName)).values()].includes(id)) return json({ ok: true }, 201);
    }
    const s = await codeState(store, listName, now);
    if (s.left < 1) {
      if (before) await store.delete(key); // an entry that never got a code and cannot get one now
      return json({ error: 'gone', later: s.later }, 409);
    }
    if (!before && !(await store.setJSON(key, entry, { onlyIfNew: true })).modified) return json({ ok: true }, 201);
    if (await claim(store, listName, id, s)) return json({ ok: true }, 201);
    await store.delete(key); // every code went while we were asking
    return json({ error: 'gone', later: s.later }, 409);
  }
  return json({ error: 'method not allowed' }, 405);
}

export default async (req) => handle(req, getStore({ name: 'signup', consistency: 'strong' }), { secret: Netlify.env.get('RAFFLE_KEY') ?? '' });

export const config = {
  path: '/api/signup',
  method: ['GET', 'POST', 'PUT', 'DELETE'],
  // Generous on purpose: a whole company or an event network shares one address.
  rateLimit: { windowLimit: 240, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
