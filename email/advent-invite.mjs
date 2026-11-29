// The invitation e-mail for the advent calendar, in the look of the landing page ("gold paper"):
// fir green bands, gold, cream paper, a serif for the headings.
//   node email/advent-invite.mjs                 writes public/mail/adventskalender-einladung.html
//   node email/advent-invite.mjs --base=URL --out=FILE   the same with images from another address (preview)
// Made to be opened in the browser, selected, copied and pasted into Gmail, and to hold up in
// Outlook: tables only, every style inline (Gmail drops <style> on paste), no flex, grid or web
// fonts, PNG and JPEG images with width attributes, buttons as colored table cells.
// No width in a style is ever a percentage: when the page is copied, the browser writes every
// width it finds in a style as the pixels it had on screen (100% of a wide window becomes
// width:1440px, and a phone then zooms the mail out). Percentages live in width attributes,
// which are copied as they are, and sizes are capped with max-width (copied as written). The
// 600px column is a div with max-width:600px; images have their size as an attribute and
// max-width:100%, so they shrink with the column on a phone. Classic Outlook for Windows ignores
// max-width: for it a 600px table sits around the column in an Outlook-only comment. That helps
// when the HTML itself is sent (a newsletter tool, Apple Mail, Outlook); a copy through the browser
// into Gmail drops comments, so there Outlook for Windows shows the column at the window's width.
// Colors come from the palette of the design tokens (public/css/tokens.css), named here once as
// the e-mail's own semantic tokens; sizes and spaces are tokens too.
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const SITE = 'https://brandgame.echomotion.ai';
const BASE = arg('base', SITE).replace(/\/$/, '');
const OUT = arg('out', join(root, 'public', 'mail', 'adventskalender-einladung.html'));

// ----- tokens -----
const css = await readFile(join(root, 'public', 'css', 'tokens.css'), 'utf8');
const P = Object.fromEntries([...css.matchAll(/--(p-[a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2].toLowerCase()]));
const need = (k) => { if (!P[k]) throw new Error(`missing token --${k}`); return P[k]; };
const C = {
  page: need('p-cream-200'), // behind everything
  paper: need('p-cream-50'), // the letter
  soft: need('p-cream-100'), // boxes on the letter
  line: need('p-cream-400'),
  band: need('p-fir-850'), // the green bands
  bandDeep: need('p-fir-950'),
  onBand: need('p-cream-100'),
  onBandMuted: need('p-sage-200'),
  gold: need('p-gold-300'),
  goldDeep: need('p-gold-500'),
  goldEdge: need('p-gold-600'),
  goldInk: need('p-gold-800'), // gold text on paper
  heading: need('p-fir-850'),
  text: need('p-fir-ink-900'),
  muted: need('p-fir-ink-600'),
  link: need('p-wine-700'),
  buttonText: need('p-fir-ink-900'),
};
const F = {
  body: "Inter, Arial, Helvetica, sans-serif",
  display: "Fraunces, Georgia, 'Times New Roman', serif",
};
const S = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32 }; // spaces in px
const W = { mail: 600, inner: 552, coin: 88, logo: 32, art: 300 };
const R = { band: 16, box: 12, pill: 999 };

// ----- the names of the clients' games, from the German texts of the site -----
const i18n = await readFile(join(root, 'public', 'js', 'i18n.js'), 'utf8');
const de = i18n.slice(0, i18n.indexOf('\n  en: {') > 0 ? i18n.indexOf('\n  en: {') : i18n.length);
const gameName = (key) => de.match(new RegExp(`\\b${key}Name: '([^']+)'`))?.[1] ?? key;
const GAMES = ['bike', 'roast', 'bricks', 'green', 'dock', 'pinball', 'summit', 'lineage', 'cars'];
// Where the long names may break on a narrow phone (soft hyphens; the alt texts keep the plain names).
const BREAKS = { Gipfelgespräch: 'Gipfel&shy;gespräch', Röstmeister: 'Röst&shy;meister', Portfolio: 'Port&shy;folio', Pannenfrei: 'Pannen&shy;frei', Datenspur: 'Daten&shy;spur', Kampagnen: 'Kampa&shy;gnen' };
const breakable = (name) => name.replace(/[\p{L}]+/gu, (w) => BREAKS[w] ?? w);

// ----- building blocks -----
const LINKS = {
  calendar: `${SITE}/`,
  games: `${SITE}/#clients`,
  events: `${SITE}/events`,
  multimate: 'https://multimate.app/',
  site: 'https://www.echomotion.ai',
  imprint: 'https://www.echomotion.ai/impressum/',
  privacy: 'https://www.echomotion.ai/datenschutz/',
};
// Every image address carries a short hash of the file: a changed picture gets a new address, so
// browsers and Gmail's image proxy (which keeps pictures for a long time) cannot show an old one.
const IMG_DIR = join(root, 'public', 'mail', 'img');
const versions = new Map();
for (const f of ['logo.png', 'lights.png', 'doors.jpg', 'greeting.png', ...GAMES.map((k) => `coin-${k}.png`)]) {
  versions.set(f, createHash('sha256').update(await readFile(join(IMG_DIR, f))).digest('hex').slice(0, 10));
}
const img = (file) => {
  if (!versions.has(file)) throw new Error(`unknown image ${file}`);
  return `${BASE}/mail/img/${file}?v=${versions.get(file)}`;
};
const table = (inner, style = '') => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;${style}">${inner}</table>`;
const p = (html, style = '') => `<p style="margin:0 0 ${S[4]}px;font-family:${F.body};font-size:16px;line-height:1.6;color:${C.text};${style}">${html}</p>`;
const h2 = (text, style = '') => `<h2 style="margin:0 0 ${S[3]}px;font-family:${F.display};font-size:22px;line-height:1.25;font-weight:bold;color:${C.heading};${style}">${text}</h2>`;
const a = (href, text, style = '') => `<a href="${href}" style="color:${C.link};font-weight:bold;text-decoration:underline;${style}">${text}</a>`;
function button(href, label, { fill = C.gold, edge = C.goldEdge, ink = C.buttonText } = {}) {
  // the colored cell carries the padding, so Outlook (which ignores padding on links) shows a real button
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr>
<td align="center" bgcolor="${fill}" style="background-color:${fill};border:1px solid ${edge};border-radius:${R.pill}px;padding:${S[3] + 2}px ${S[5] + 4}px;">
<a href="${href}" style="font-family:${F.body};font-size:16px;line-height:1.2;font-weight:bold;color:${ink};text-decoration:none;display:inline-block;">${label}</a>
</td></tr></table>`;
}

function coins() {
  const cell = (key) => `<td width="33%" align="center" valign="top" style="padding:${S[2]}px 2px;">
<a href="${LINKS.games}" style="text-decoration:none;">
<img src="${img(`coin-${key}.png`)}" width="${W.coin}" height="${W.coin}" alt="${gameName(key)}" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;outline:none;">
<span style="display:block;margin-top:${S[2]}px;font-family:${F.display};font-size:14px;line-height:1.25;font-weight:bold;color:${C.heading};">${breakable(gameName(key))}</span>
</a></td>`;
  const rows = [];
  for (let i = 0; i < GAMES.length; i += 3) rows.push(`<tr>${GAMES.slice(i, i + 3).map(cell).join('')}</tr>`);
  return table(rows.join(''));
}

// ----- the letter -----
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<meta name="robots" content="noindex, nofollow">
<title>Einladung: Unser Adventskalender</title>
</head>
<body style="margin:0;padding:0;background-color:${C.page};font-family:${F.body};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="border-collapse:collapse;background-color:${C.page};">
<tr><td align="center" style="padding:${S[5]}px ${S[2]}px;">

<!--[if mso]><table role="presentation" width="${W.mail}" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td width="${W.mail}"><![endif]-->
<div style="max-width:${W.mail}px;margin:0 auto;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">

<!-- top: the logo alone, without text, so that the greeting is the first text of the mail (the
     inbox preview starts there; a hidden preheader would not survive the copy into Gmail). The name
     is in the sender and in the green band below. -->
<tr><td style="padding:0 ${S[1]}px ${S[3]}px;">
<a href="${LINKS.site}"><img src="${img('logo.png')}" width="${W.logo}" height="${W.logo}" alt="" style="display:block;width:${W.logo}px;height:${W.logo}px;border:0;"></a>
</td></tr>

<!-- the opening of the letter: the greeting and the thanks come first (also in the inbox preview) -->
<tr><td bgcolor="${C.paper}" style="background-color:${C.paper};padding:${S[6]}px ${S[4] + 4}px ${S[3]}px;border:1px solid ${C.line};border-bottom:0;border-radius:${R.band}px ${R.band}px 0 0;">
${p('Hallo [Vorname],')}
${p('ein besonderes Jahr geht zu Ende, und wir möchten Danke sagen: für euer Vertrauen und die großartige Partnerschaft.')}
${p('Deshalb haben wir uns etwas ausgedacht: einen digitalen Adventskalender, vollständig entwickelt von unseren MultiMate KI-Agenten.')}
</td></tr>

<!-- the green band: lights, title, button, the doors -->
<tr><td bgcolor="${C.band}" style="background-color:${C.band};">
<img src="${img('lights.png')}" width="${W.mail}" alt="" style="display:block;max-width:100%;height:auto;border:0;">
${table(`<tr><td style="padding:${S[2]}px ${S[5]}px 0;">
<p style="margin:0 0 ${S[2]}px;font-family:${F.display};font-size:18px;line-height:1.4;font-style:italic;color:${C.gold};">Frohe Weihnachten von Echomotion</p>
<h1 style="margin:0 0 ${S[3]}px;font-family:${F.display};font-size:32px;line-height:1.12;font-weight:bold;color:${C.onBand};">Unser Adventskalender</h1>
<p style="margin:0 0 ${S[5]}px;font-family:${F.body};font-size:17px;line-height:1.55;color:${C.onBandMuted};">24 Türchen voller Überraschungen.</p>
${button(LINKS.calendar, 'Zum Adventskalender')}
</td></tr>
<tr><td style="padding:${S[5]}px ${S[5]}px ${S[5] + 4}px;">
<a href="${LINKS.calendar}"><img src="${img('doors.jpg')}" width="${W.inner}" alt="Die 24 Türchen unseres Adventskalenders, noch alle geschlossen" style="display:block;max-width:100%;height:auto;border:0;border-radius:${R.box}px;font-family:${F.body};font-size:14px;color:${C.onBandMuted};"></a>
</td></tr>`)}
</td></tr>

<!-- the letter on cream paper -->
<tr><td bgcolor="${C.paper}" style="background-color:${C.paper};padding:${S[6]}px ${S[4] + 4}px ${S[5]}px;border-left:1px solid ${C.line};border-right:1px solid ${C.line};">
${h2('Ab dem 1. Dezember öffnet jeden Tag ein Türchen')}
${p('Auf euch warten Überraschungen, Spiele, Gutscheine und ein Gewinnspiel. Viel Spaß!', `margin-bottom:${S[5]}px;`)}

<!-- the riddle -->
${table(`<tr><td bgcolor="${C.soft}" style="background-color:${C.soft};border:1px solid ${C.goldDeep};border-radius:${R.box}px;padding:${S[5]}px ${S[2]}px ${S[4]}px;">
${h2('Ein kleines Rätsel nur für euch', 'text-align:center;')}
${p('Für unsere treusten Kunden haben wir jeweils ein eigenes Spiel gebaut. Eines davon gehört zu euch. Findet ihr heraus, welches?', 'text-align:center;')}
${coins()}
</td></tr>`, `margin:0 0 ${S[5]}px;`)}

${table(`<tr><td align="center" style="padding:0 0 ${S[3]}px;">${button(LINKS.calendar, 'Zum Adventskalender')}</td></tr>
<tr><td align="center" style="padding:0 0 ${S[5]}px;font-family:${F.body};font-size:14px;line-height:1.5;color:${C.muted};">Wer nicht bis zum ersten Türchen warten möchte: Alle Spiele lassen sich schon jetzt mit einem Klick spielen.</td></tr>`)}

<!-- MultiMate -->
${table(`<tr><td bgcolor="${C.soft}" style="background-color:${C.soft};border-left:4px solid ${C.link};border-radius:${R.box}px;padding:${S[5]}px;">
${h2('Noch etwas, auf das wir uns sehr freuen')}
${p('Unsere KI-Plattform MultiMate haben wir das ganze Jahr über stetig weiterentwickelt, und am <strong>3. März 2027</strong> ist der große Launch. Wer weiß, vielleicht versteckt sich dazu ja schon etwas im Adventskalender ... Augen offen halten!')}
${button(LINKS.multimate, 'MultiMate ansehen', { fill: C.band, edge: C.band, ink: C.onBand })}
</td></tr>`, `margin:0 0 ${S[5]}px;`)}

${p(`Unsere Termine für 2027 (Webinare, MultiMate-Launch, FinARCH) findet ihr hier: ${a(LINKS.events, 'Zu unseren Events')}`)}
${p('Danke für die gute Zusammenarbeit in diesem Jahr. Wir freuen uns auf alles, was wir 2027 gemeinsam vorhaben.')}
${p('Frohe Weihnachten und einen guten Start ins neue Jahr!')}
${p(`Herzliche Grüße<br>[Name]<br><span style="font-family:${F.display};font-style:italic;color:${C.goldInk};">Euer Echomotion-Team</span>`, 'margin-bottom:0;')}
</td></tr>

<!-- the green band at the end: the Christmas greeting and the small print -->
<tr><td align="center" bgcolor="${C.band}" style="background-color:${C.band};border-radius:0 0 ${R.band}px ${R.band}px;padding:${S[5]}px ${S[5]}px ${S[6]}px;">
<img src="${img('greeting.png')}" width="${W.art}" alt="Echo, der Weihnachtsmann und ein Weihnachtsbaum" style="display:block;max-width:100%;height:auto;margin:0 auto ${S[3]}px;border:0;font-family:${F.body};font-size:14px;color:${C.onBandMuted};">
<p style="margin:0 0 ${S[4]}px;font-family:${F.display};font-size:18px;line-height:1.4;font-style:italic;color:${C.gold};">Frohe Weihnachten von Echomotion</p>
<p style="margin:0;font-family:${F.body};font-size:13px;line-height:1.6;color:${C.onBandMuted};">
<a href="${LINKS.site}" style="color:${C.onBandMuted};text-decoration:underline;">www.echomotion.ai</a>
&nbsp;&middot;&nbsp; <a href="${LINKS.imprint}" style="color:${C.onBandMuted};text-decoration:underline;">Impressum</a>
&nbsp;&middot;&nbsp; <a href="${LINKS.privacy}" style="color:${C.onBandMuted};text-decoration:underline;">Datenschutz</a>
</p>
</td></tr>

</table>
</div>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>
`;
await writeFile(OUT, html);
console.log(`${OUT}: ${Math.round(Buffer.byteLength(html) / 1024)} KB`);
