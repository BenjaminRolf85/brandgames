// Our events for the events page (events.html, events-page.js), in German and English.
// start/end are local German time with their offset; `allDay` events give dates only (end is
// the last day). `signup` is the list of netlify/functions/signup.mjs people register on (keep
// its closing time there in step with `start` here). Events without it link elsewhere or need
// no registration.
// The FinARCH texts come from our conference material; the co-speakers are named as in the
// public conference program.
export const EVENTS = [
  {
    id: 'kickoff', signup: 'kickoff',
    start: '2027-01-13T17:30:00+01:00', end: '2027-01-13T18:30:00+01:00',
    category: { de: 'Strategie', en: 'Strategy' },
    place: { de: 'Online', en: 'Online' }, online: true,
    title: { de: 'Jahresauftakt: KI-Strategie 2027', en: 'Kick-off: AI strategy 2027' },
    subtitle: { de: '3 Entscheidungen, die du als C-Level jetzt treffen musst', en: '3 decisions you have to make now as a C-level executive' },
    audience: { de: 'C-Level und Geschäftsführung', en: 'C-level and managing directors' },
    speakers: { de: 'Benjamin Lange, CEO Echomotion', en: 'Benjamin Lange, CEO Echomotion' },
  },
  {
    id: 'webinar', signup: 'webinar',
    start: '2027-02-10T17:00:00+01:00', end: '2027-02-10T18:00:00+01:00',
    category: { de: 'Deeptech', en: 'Deep tech' },
    place: { de: 'Online', en: 'Online' }, online: true,
    title: { de: 'Webinar: KI-Plattform-Architektur', en: 'Webinar: AI platform architecture' },
    subtitle: { de: 'Wie eine KI-Plattform aufgebaut ist', en: 'How an AI platform is built' },
    audience: { de: 'CIO, Head of IT, IT-Teamleitung', en: 'CIO, head of IT, IT team leads' },
    speakers: { de: 'Juan, Echomotion', en: 'Juan, Echomotion' },
  },
  {
    id: 'launch', signup: 'launch',
    start: '2027-03-03T17:00:00+01:00', end: '2027-03-03T18:00:00+01:00',
    category: { de: 'Launch', en: 'Launch' },
    place: { de: 'Online', en: 'Online' }, online: true,
    title: { de: 'Launch Event: MultiMate', en: 'Launch event: MultiMate' },
    subtitle: { de: 'Eine Plattform für alle KI-Agenten', en: 'One platform for all AI agents' },
    note: { de: 'Mit Launch-Voucher für alle, die dabei sind.', en: 'With a launch voucher for everyone who joins.' },
    link: { href: 'https://multimate.app/', label: { de: 'MultiMate ansehen', en: 'Have a look at MultiMate' } },
  },
  {
    id: 'ai-event',
    start: '2027-03-15T16:00:00+01:00', end: '2027-03-15T22:00:00+01:00',
    category: { de: 'Live', en: 'Live' },
    place: { de: 'Frankfurt am Main', en: 'Frankfurt am Main' },
    title: { de: 'AI Event: VR trifft KI', en: 'AI event: VR meets AI' },
    subtitle: { de: 'Live Experience und Dinner am Vorabend der FinARCH', en: 'Live experience and dinner on the eve of FinARCH' },
    program: [
      { time: { de: 'ab 16:00 Uhr', en: 'from 4:00 pm' }, what: { de: 'VR trifft KI: Live Experience für alle Teilnehmenden', en: 'VR meets AI: live experience for all participants' } },
      { time: { de: 'ab 18:30 Uhr', en: 'from 6:30 pm' }, what: { de: 'Dinner im Sterne-Restaurant und Ausklang', en: 'Dinner at a Michelin-starred restaurant and a relaxed finish' } },
    ],
    note: { de: 'Auf Einladung. Plätze verlosen wir an Heiligabend in Türchen 24 unseres Adventskalenders.', en: 'By invitation. We raffle places on Christmas Eve behind door 24 of our advent calendar.' },
    link: { href: './#advent', label: { de: 'Zum Adventskalender', en: 'To the advent calendar' } },
  },
  {
    id: 'finarch', allDay: true,
    start: '2027-03-16', end: '2027-03-18',
    category: { de: 'Konferenz', en: 'Conference' },
    place: { de: 'Frankfurt am Main', en: 'Frankfurt am Main' },
    title: { de: 'FinARCH 2027', en: 'FinARCH 2027' },
    subtitle: { de: 'Echomotion mit Stand, zwei Vorträgen und Roundtable', en: 'Echomotion with a stand, two talks and a roundtable' },
    text: {
      de: 'Echomotion entwickelt KI-Lösungen, die im Arbeitsalltag konkrete Aufgaben übernehmen. Wir verbinden Strategie, Prozessoptimierung und technische Umsetzung, von der ersten Idee bis zum produktiven KI-Agenten. Für Banken, Versicherer und Finanzdienstleister schaffen wir Anwendungen für Service, Dokumentenverarbeitung und Backoffice. Im Mittelpunkt stehen nachvollziehbare Abläufe, klare Freigaben und die Zusammenarbeit von Mensch und KI.',
      en: 'Echomotion builds AI solutions that take over concrete tasks in everyday work. We combine strategy, process optimization and technical delivery, from the first idea to the productive AI agent. For banks, insurers and financial service providers we create applications for service, document processing and back office. The focus is on traceable processes, clear approvals and the cooperation of people and AI.',
    },
    sections: [
      {
        title: { de: 'An unserem Stand', en: 'At our stand' },
        items: [
          { de: 'AR Experience: KI und Daten zum virtuellen Anfassen', en: 'AR experience: AI and data you can virtually touch' },
          { de: 'Demos und Infos auf zwei Bildschirmen', en: 'Demos and information on two screens' },
          { de: 'Kaffee-Shots und Give-aways', en: 'Coffee shots and giveaways' },
          { de: 'Gewinnspiel, verbunden mit der AR Experience', en: 'A prize draw, tied to the AR experience' },
        ],
      },
      {
        title: { de: 'Vortrag: Von der KI-Strategie zur praktischen Umsetzung', en: 'Talk: From AI strategy to practical implementation' },
        by: { de: 'Mit Kristin Seyboth (CIO Bausparkasse Schwäbisch Hall) und Benjamin Lange (CEO Echomotion)', en: 'With Kristin Seyboth (CIO Bausparkasse Schwäbisch Hall) and Benjamin Lange (CEO Echomotion)' },
        text: { de: 'Wie die Bausparkasse Schwäbisch Hall gemeinsam mit Echomotion KI von der Strategie in den Arbeitsalltag einführt.', en: 'How Bausparkasse Schwäbisch Hall, together with Echomotion, brings AI from strategy into everyday work.' },
        items: [
          { de: 'Hub-and-Spoke-Modell erklärt: Was wir nach 12 Monaten gelernt haben und nun anders machen', en: 'The hub-and-spoke model explained: what we learned after 12 months and now do differently' },
          { de: 'Was 2027 wichtig wird, um Theorien und Ideen in praktikable Lösungen mit KI zu überführen', en: 'What matters in 2027 to turn theories and ideas into workable solutions with AI' },
        ],
      },
      {
        title: { de: 'Vortrag: KI entlang des Software-Entwicklungsprozesses. Make with AI or Buy', en: 'Talk: AI along the software development process. Make with AI or buy' },
        by: { de: 'Mit Marco Brändle (Manager KI und Cloud Transformation), Dirk Brenner (Bereichsleiter IT) und Benjamin Lange (CEO Echomotion)', en: 'With Marco Brändle (manager AI and cloud transformation), Dirk Brenner (head of IT division) and Benjamin Lange (CEO Echomotion)' },
        text: { de: 'Ein Praxiseinblick in den Einsatz künstlicher Intelligenz bei der Bausparkasse Schwäbisch Hall.', en: 'A look at how artificial intelligence is used in practice at Bausparkasse Schwäbisch Hall.' },
        items: [
          { de: 'Wie KI-Agenten den gesamten Softwareentwicklungsprozess von der initialen Idee über Anforderungserhebung und Lösungsdesign bis hin zu Programmierung, Testautomatisierung und Deployment effizient unterstützen', en: 'How AI agents efficiently support the whole software development process, from the initial idea through requirements and solution design to programming, test automation and deployment' },
          { de: 'Welche frühen Erkenntnisse wir gewonnen haben', en: 'Which early insights we have gained' },
        ],
      },
      {
        title: { de: 'Roundtable: Beyond Hype. Was klappt wirklich?', en: 'Roundtable: Beyond hype. What really works?' },
        text: { de: 'Praktische Beispiele.', en: 'Practical examples.' },
      },
    ],
  },
];
