// Advent calendar on the landing page (Christmas edition, advent.js): 24 doors, one per day in
// December. Every door holds an AI use case from our projects; 14 doors also hold a game (the
// clients' games first, then the others), each next to the use case it belongs to. The game
// doors are spread unevenly (1, 3, 4, 6, 8, 9, 11, 13, 14, 16, 18, 20, 21, 23), so that they form
// no rows, columns or blocks with 8, 6 or 4 doors per row. The use case texts are copied from our use case
// registry (usecase.echomotion.ai), German and English; no client is named. If a text changes
// there, change it here too.
// Door 24 is special (special: 'finale'): a Christmas greeting and the leaderboard of the advent.
export const ADVENT_YEAR = 2026;
export const USE_CASES_URL = 'https://usecase.echomotion.ai/';
export const USE_CASES_TOTAL = 53;

/** status in the registry: live (in use), poc (pilot), concept */
export const DOORS = [
  {
    day: 1, game: "bike", status: "live",
    industry: { de: "Automobilwirtschaft", en: "Automotive" },
    title: { de: "KI-Reifenberater", en: "AI tyre advisor" },
    situation: { de: "Kundinnen und Kunden finden im Onlineshop unter tausenden Reifenmodellen, Dimensionen und Labelwerten nicht den passenden Reifen. Viele brechen den Kauf ab oder rufen die Hotline an.", en: "Customers cannot find the right tyre among thousands of models, sizes and label values in the online shop. Many abandon the purchase or call the hotline." },
    solution: { de: "Ein KI-Berater fragt Fahrzeug, Fahrprofil und Prioritäten im Dialog ab, gleicht sie mit Produktdaten, Testergebnissen und Verfügbarkeit ab und empfiehlt passende Reifen mit Begründung, inklusive Montagetermin.", en: "An AI advisor asks about vehicle, driving profile and priorities in a conversation, matches them with product data, test results and availability and recommends suitable tyres with reasons, including a fitting appointment." },
    impact: { de: "Höhere Conversion im Shop, weniger Beratungsanrufe, größere Warenkörbe durch passende Zusatzleistungen.", en: "Higher shop conversion, fewer advice calls, larger baskets through matching add-on services." },
  },
  {
    day: 2, game: null, status: "live",
    industry: { de: "Beratung & Dienstleistung", en: "Consulting & services" },
    title: { de: "Automatisierte Präsentationen", en: "Automated presentations" },
    situation: { de: "Reportings, Angebotspräsentationen und Projektstatus werden jede Woche von Hand aus Tabellen und Notizen in Folien übertragen.", en: "Reports, pitch decks and project status updates are copied by hand from spreadsheets and notes into slides every week." },
    solution: { de: "KI erstellt aus Daten, Briefings und Vorlagen fertige Präsentationen im Corporate Design, inklusive Diagrammen und Kernaussagen. Mitarbeitende prüfen und verfeinern.", en: "AI builds finished presentations in the corporate design from data, briefings and templates, including charts and key messages. Staff review and refine them." },
    impact: { de: "Erstellungszeit pro Präsentation −60 bis −80 %, einheitliches Erscheinungsbild.", en: "Time per presentation −60 to −80 %, consistent look and feel." },
  },
  {
    day: 3, game: "roast", status: "live",
    industry: { de: "Handel & E-Commerce", en: "Retail & e-commerce" },
    title: { de: "Optimierung von Produkttexten im Onlineshop", en: "Product description optimisation for the online shop" },
    situation: { de: "Tausende Artikel haben nur Herstellertexte oder gar keine Beschreibung. Das schadet Sichtbarkeit und Conversion.", en: "Thousands of items carry only manufacturer copy or no description at all, which hurts visibility and conversion." },
    solution: { de: "KI erstellt aus Produktattributen und Markenrichtlinien suchmaschinenoptimierte Texte in mehreren Sprachen. Die Redaktion prüft Stichproben.", en: "AI writes search-optimised copy in several languages from product attributes and brand guidelines. Editors review samples." },
    impact: { de: "Sortiment in Wochen statt Monaten vollständig beschrieben, organischer Traffic steigt.", en: "Full catalogue described in weeks instead of months, organic traffic grows." },
  },
  {
    day: 4, game: "bricks", status: "live",
    industry: { de: "Banken", en: "Banking" },
    title: { de: "Gesprächszusammenfassung im Kundenservice", en: "Call summarisation in customer service" },
    situation: { de: "Nach jedem Telefonat dokumentieren Beraterinnen und Berater das Gespräch manuell im CRM. Die Nachbearbeitung dauert mehrere Minuten.", en: "After every call, advisers document the conversation by hand in the CRM. Wrap-up takes several minutes." },
    solution: { de: "KI transkribiert das Gespräch, fasst Anliegen und Vereinbarungen zusammen und schreibt sie strukturiert ins CRM.", en: "AI transcribes the call, summarises the request and agreements and writes them into the CRM in a structured way." },
    impact: { de: "Nachbearbeitungszeit −50 %, vollständigere Kundenhistorie.", en: "After-call work −50 %, more complete customer history." },
  },
  {
    day: 5, game: null, status: "live",
    industry: { de: "Bauwirtschaft", en: "Construction" },
    title: { de: "Automatisierte Eingangsrechnungsverarbeitung", en: "Automated accounts payable invoice processing" },
    situation: { de: "Nachunternehmer- und Lieferantenrechnungen werden abgetippt und manuell mit Bestellungen und Aufmaßen abgeglichen.", en: "Subcontractor and supplier invoices are retyped and matched by hand against orders and site measurements." },
    solution: { de: "KI liest Rechnungen aus, prüft sie gegen Bestellung und Leistungsnachweis und bereitet die Buchung in der Finanzsoftware vor.", en: "AI reads invoices, checks them against purchase order and proof of delivery and prepares the posting in the finance system." },
    impact: { de: "Bearbeitungskosten pro Rechnung −60 %, Skonto nahezu vollständig gezogen.", en: "Processing cost per invoice −60 %, early-payment discounts almost always captured." },
  },
  {
    day: 6, game: "green", status: "concept",
    industry: { de: "Energie", en: "Energy" },
    title: { de: "Vorausschauende Wartung von Windenergieanlagen", en: "Predictive maintenance for wind turbines" },
    situation: { de: "Wartung erfolgt in festen Intervallen. Ungeplante Getriebeschäden verursachen lange Stillstände und hohe Ertragsausfälle.", en: "Maintenance follows fixed intervals. Unplanned gearbox failures cause long downtime and high yield losses." },
    solution: { de: "Modelle werten Vibrations-, Temperatur- und SCADA-Daten aus, erkennen Anomalien Wochen im Voraus und priorisieren Einsätze.", en: "Models analyse vibration, temperature and SCADA data, detect anomalies weeks in advance and prioritise service jobs." },
    impact: { de: "Ungeplante Stillstände −25 bis −35 %, bessere Planbarkeit von Ersatzteilen und Kranen.", en: "Unplanned downtime −25 to −35 %, better planning of spare parts and cranes." },
  },
  {
    day: 7, game: null, status: "live",
    industry: { de: "Handel & E-Commerce", en: "Retail & e-commerce" },
    title: { de: "KI-gestützte Kampagnenerstellung in Google Ads, Meta Ads und ChatGPT Ads", en: "AI-assisted campaign creation in Google Ads, Meta Ads and ChatGPT Ads" },
    situation: { de: "Kampagnen, Zielgruppen und Anzeigentexte werden für jede Plattform einzeln von Hand aufgesetzt. Neue Sortimente gehen verzögert online, neue Werbeformate wie Anzeigen in ChatGPT bleiben ungenutzt.", en: "Campaigns, audiences and ad copy are set up by hand for each platform separately. New product ranges go live with a delay, and new formats such as ads in ChatGPT go unused." },
    solution: { de: "KI leitet aus Produktdaten und Landingpages Keyword-Cluster, Zielgruppen und Botschaften ab, schreibt Anzeigentexte und Creative-Briefings je Plattform in Varianten und schlägt Gebotsstrategien vor.", en: "AI derives keyword clusters, audiences and messages from product data and landing pages, writes ad copy and creative briefs per platform in variants and proposes bidding strategies." },
    impact: { de: "Setup-Zeit pro Kampagne −70 %, mehr Anzeigenvarianten im Test, schneller Einstieg in neue Werbekanäle.", en: "Setup time per campaign −70 %, more ad variants in testing, faster entry into new ad channels." },
  },
  {
    day: 8, game: "dock", status: "live",
    industry: { de: "Industrie & Maschinenbau", en: "Manufacturing & engineering" },
    title: { de: "F&E-Agent", en: "R&D agent" },
    situation: { de: "Entwicklungsteams recherchieren Patente, Fachliteratur, Normen und frühere Versuchsergebnisse von Hand. Wissen aus abgeschlossenen Projekten wird kaum wiederverwendet.", en: "Development teams research patents, literature, standards and past test results by hand. Knowledge from completed projects is rarely reused." },
    solution: { de: "Ein Agent durchsucht Patentdatenbanken, Publikationen und interne Versuchsberichte, fasst den Stand der Technik zusammen, zeigt Lücken und Schutzrechtsrisiken auf und schlägt Versuchsansätze vor.", en: "An agent searches patent databases, publications and internal test reports, summarises the state of the art, points out gaps and IP risks and proposes experimental approaches." },
    impact: { de: "Rechercheaufwand −50 %, weniger Doppelentwicklungen, früher erkannte Patentkonflikte.", en: "Research effort −50 %, fewer duplicate developments, patent conflicts spotted earlier." },
  },
  {
    day: 9, game: "pinball", status: "live",
    industry: { de: "Konsumgüter", en: "Consumer goods" },
    title: { de: "Marketing-Kanaloptimierung", en: "Marketing channel optimisation" },
    situation: { de: "Mediabudgets werden nach Vorjahreswerten auf Search, Social, Display und TV verteilt. Der Beitrag einzelner Kanäle zum Umsatz ist unklar.", en: "Media budgets are split across search, social, display and TV based on last year's figures. Each channel's contribution to revenue is unclear." },
    solution: { de: "Ein Marketing-Mix-Modell misst den Wertbeitrag je Kanal. Ein Optimierer schlägt wöchentlich Budgetverschiebungen innerhalb der Kostenvorgaben vor.", en: "A marketing mix model measures each channel's contribution. An optimiser proposes weekly budget shifts within cost limits." },
    impact: { de: "10 bis 20 % mehr Umsatz bei gleichem Budget oder gleiches Ergebnis zu geringeren Kosten.", en: "10 to 20 % more revenue on the same budget, or the same result at lower cost." },
  },
  {
    day: 10, game: null, status: "live",
    industry: { de: "Software & IT", en: "Software & IT" },
    title: { de: "Requirement-Agent", en: "Requirements agent" },
    situation: { de: "Anforderungen entstehen in Workshops, E-Mails und Meetings und werden lückenhaft dokumentiert. Unklare User Stories führen zu Rückfragen und Nacharbeit in der Entwicklung.", en: "Requirements come out of workshops, emails and meetings and are documented incompletely. Unclear user stories cause follow-up questions and rework in development." },
    solution: { de: "Ein Agent wertet Workshop-Transkripte und Dokumente aus, formuliert Epics, User Stories und Akzeptanzkriterien, prüft sie auf Lücken und Widersprüche und legt sie im Ticketsystem an.", en: "An agent analyses workshop transcripts and documents, writes epics, user stories and acceptance criteria, checks them for gaps and contradictions and creates them in the ticket system." },
    impact: { de: "Zeit für die Anforderungsdokumentation −50 %, deutlich weniger Rückfragen im Sprint.", en: "Time for requirements documentation −50 %, far fewer follow-up questions during sprints." },
  },
  {
    day: 11, game: "summit", status: "live",
    industry: { de: "Industrie & Maschinenbau", en: "Manufacturing & engineering" },
    title: { de: "KI-gestütztes Lead Management", en: "AI-assisted lead management" },
    situation: { de: "Leads aus Website, Messen und Kampagnen kommen in unterschiedlichen Formaten an, werden unvollständig erfasst und erreichen den Vertrieb verspätet.", en: "Leads from the website, trade fairs and campaigns arrive in different formats, are captured incompletely and reach sales late." },
    solution: { de: "KI erfasst Leads aus allen Kanälen, reichert sie mit Firmendaten an, qualifiziert sie nach Bedarf und Budget, leitet sie an den zuständigen Vertrieb weiter und startet passende Nurturing-Strecken.", en: "AI captures leads from all channels, enriches them with company data, qualifies them by need and budget, routes them to the right sales rep and starts matching nurturing journeys." },
    impact: { de: "Zeit bis zum Erstkontakt von Tagen auf Stunden, keine verlorenen Messekontakte.", en: "Time to first contact from days to hours, no lost trade fair contacts." },
  },
  {
    day: 12, game: null, status: "live",
    industry: { de: "SaaS, Software & Professional Services", en: "SaaS, software & professional services" },
    title: { de: "RFP-Analyse und Angebotsvorbereitung", en: "RFP analysis and proposal preparation" },
    situation: { de: "Ausschreibungen und RFPs umfassen oft hunderte Seiten mit Anforderungen, Fristen und Bewertungskriterien. Das Durcharbeiten bindet Vertrieb, Presales und Fachexperten über Tage, und die Go/No-Go-Entscheidung fällt oft aus dem Bauch.", en: "Tenders and RFPs often run to hundreds of pages of requirements, deadlines and evaluation criteria. Working through them ties up sales, presales and subject-matter experts for days, and the go/no-go decision is often made on gut feeling." },
    solution: { de: "KI liest die RFP-Dokumente aus, extrahiert Anforderungen, Fristen, Ausschlusskriterien und Bewertungsmatrix und gleicht sie mit dem eigenen Produkt- und Leistungsportfolio ab. Sie liefert eine Erfüllungsmatrix mit Lücken und Risiken, eine Go/No-Go-Empfehlung und Antwortentwürfe aus früheren Angeboten.", en: "AI reads the RFP documents, extracts requirements, deadlines, exclusion criteria and the evaluation matrix and matches them against the company's own product and service portfolio. It delivers a compliance matrix with gaps and risks, a go/no-go recommendation and draft answers from previous proposals." },
    impact: { de: "Erste Bewertung in Stunden statt Tagen, fundiertere Go/No-Go-Entscheidungen, mehr Zeit für die inhaltliche Ausarbeitung.", en: "First assessment in hours instead of days, better-founded go/no-go decisions, more time for working out the content." },
  },
  {
    day: 13, game: "lineage", status: "live",
    industry: { de: "Branchenübergreifend", en: "Cross-industry" },
    title: { de: "KI-Governance-Agent", en: "AI governance agent" },
    situation: { de: "Im Unternehmen entstehen immer mehr KI-Anwendungen. Wer welche Systeme nutzt, welche Daten verarbeitet werden und welche Pflichten aus dem EU AI Act folgen, ist nirgends vollständig dokumentiert.", en: "More and more AI applications appear across the company. Nobody has a complete record of who uses which systems, which data is processed and which obligations follow from the EU AI Act." },
    solution: { de: "Ein Agent führt das KI-Register, erfasst neue Anwendungen in einem geführten Dialog, nimmt die Risikoklassifizierung vor, prüft gegen interne Richtlinien und erinnert an fällige Prüfungen und Schulungen.", en: "An agent maintains the AI register, records new applications through a guided dialogue, classifies their risk, checks them against internal policies and sends reminders for due reviews and training." },
    impact: { de: "Vollständiges KI-Inventar, Prüfaufwand pro Anwendung −60 %, nachweisbare Compliance.", en: "Complete AI inventory, review effort per application −60 %, demonstrable compliance." },
  },
  {
    day: 14, game: "cars", status: "live",
    industry: { de: "Automobilwirtschaft", en: "Automotive" },
    title: { de: "Dynamische Preisgestaltung für Gebrauchtfahrzeuge", en: "Dynamic pricing for used vehicles" },
    situation: { de: "Händler bepreisen Gebrauchtwagen nach Erfahrung und Stichproben in Online-Börsen. Zu hohe Preise verlängern die Standzeit, zu niedrige kosten Marge.", en: "Dealers price used cars by experience and spot checks on online marketplaces. Prices set too high extend days in stock, prices set too low cost margin." },
    solution: { de: "Ein Modell bewertet jedes Fahrzeug anhand von Ausstattung, Zustand, Laufleistung, regionaler Nachfrage und Wettbewerbsangeboten und passt Preise abhängig von der Standzeit laufend an.", en: "A model values each vehicle based on equipment, condition, mileage, regional demand and competing offers and adjusts prices continuously according to days in stock." },
    impact: { de: "Standzeit −15 bis −25 %, höhere Bruttomarge pro Fahrzeug.", en: "Days in stock −15 to −25 %, higher gross margin per vehicle." },
  },
  {
    day: 15, game: null, status: "live",
    industry: { de: "Logistik", en: "Logistics" },
    title: { de: "Automatisierte Reportings", en: "Automated reporting" },
    situation: { de: "Wöchentliche und monatliche Berichte werden aus mehreren Systemen per Export und Tabellenkalkulation zusammengestellt. Das bindet Analysten und erzeugt Fehler.", en: "Weekly and monthly reports are compiled from several systems via exports and spreadsheets. This ties up analysts and causes errors." },
    solution: { de: "KI zieht Kennzahlen automatisch aus den Quellsystemen, prüft sie auf Auffälligkeiten, kommentiert die Entwicklungen und verschickt die Berichte an die Empfänger.", en: "AI pulls metrics from source systems automatically, checks them for anomalies, comments on developments and sends the reports to recipients." },
    impact: { de: "Erstellungsaufwand −70 bis −90 %, Berichte pünktlich und einheitlich.", en: "Preparation effort −70 to −90 %, reports on time and consistent." },
  },
  {
    day: 16, game: "parkour", status: "live",
    industry: { de: "Software & IT", en: "Software & IT" },
    title: { de: "Coding Agenten in der Softwareentwicklung", en: "Coding agents in software development" },
    situation: { de: "Entwicklungsteams verbringen viel Zeit mit Routinearbeit wie Tests, Refactoring, Fehlerbehebung und Dokumentation. Der Backlog wächst schneller als die Kapazität.", en: "Development teams spend a lot of time on routine work such as tests, refactoring, bug fixing and documentation. The backlog grows faster than capacity." },
    solution: { de: "KI-Agenten setzen Tickets eigenständig um, schreiben Tests, schlagen Code-Änderungen als Pull Request vor und dokumentieren sie. Entwicklerinnen und Entwickler prüfen und geben frei.", en: "AI agents implement tickets on their own, write tests, propose code changes as pull requests and document them. Developers review and approve." },
    impact: { de: "Durchlaufzeit pro Ticket −30 bis −50 %, höhere Testabdeckung.", en: "Cycle time per ticket −30 to −50 %, higher test coverage." },
  },
  {
    day: 17, game: null, status: "live",
    industry: { de: "Beratung & Dienstleistung", en: "Consulting & services" },
    title: { de: "Recherche-Agent für die Unternehmensbewertung", en: "Research agent for company valuation" },
    situation: { de: "Für Bewertungen und Due-Diligence-Prüfungen tragen Analysten Finanzzahlen, Marktdaten, Vergleichsunternehmen und Nachrichten aus vielen Quellen von Hand zusammen. Ein erstes Profil dauert mehrere Tage.", en: "For valuations and due diligence, analysts compile financials, market data, peer companies and news from many sources by hand. A first profile takes several days." },
    solution: { de: "Ein Agent recherchiert Jahresabschlüsse, Registerdaten, Marktberichte und Presse, identifiziert Vergleichsunternehmen und Transaktionen, bereitet Kennzahlen für Multiplikator- und DCF-Verfahren auf und erstellt ein Unternehmensprofil mit Quellenangaben.", en: "An agent researches annual accounts, register data, market reports and press coverage, identifies peer companies and transactions, prepares metrics for multiples and DCF methods and produces a company profile with sources." },
    impact: { de: "Erstes Bewertungsprofil in Stunden statt Tagen, breitere Vergleichsgruppe, nachvollziehbare Quellen.", en: "First valuation profile in hours instead of days, broader peer group, traceable sources." },
  },
  {
    day: 18, game: "pong", status: "live",
    industry: { de: "Telekommunikation", en: "Telecommunications" },
    title: { de: "Kündigerprävention mit Churn-Prognose", en: "Churn prevention with churn prediction" },
    situation: { de: "Kündigungen werden erst bemerkt, wenn sie eingehen. Rückgewinnung ist teuer und selten erfolgreich.", en: "Cancellations are only noticed once they arrive. Win-back is expensive and rarely works." },
    solution: { de: "Ein Modell erkennt Abwanderungssignale aus Nutzung, Tarif und Servicekontakten. Gefährdete Kunden erhalten passgenaue Angebote.", en: "A model detects churn signals from usage, tariff and service contacts. At-risk customers receive tailored offers." },
    impact: { de: "Churn-Rate in Zielsegmenten −10 bis −15 %.", en: "Churn rate in target segments −10 to −15 %." },
  },
  {
    day: 19, game: null, status: "live",
    industry: { de: "Öffentliche Verwaltung", en: "Public sector" },
    title: { de: "Modernisierung von Altanwendungen mit KI", en: "AI-assisted modernisation of legacy applications" },
    situation: { de: "Fachverfahren laufen auf jahrzehntealtem Code. Das Wissen darüber liegt bei wenigen Personen kurz vor dem Ruhestand.", en: "Core applications run on decades-old code. Knowledge of it rests with a few people close to retirement." },
    solution: { de: "KI analysiert den Altcode, dokumentiert Geschäftsregeln, erzeugt Tests und unterstützt die schrittweise Migration in eine moderne Sprache.", en: "AI analyses the legacy code, documents business rules, generates tests and supports step-by-step migration to a modern language." },
    impact: { de: "Analyse- und Dokumentationsaufwand −40 %, geringeres Wissensrisiko.", en: "Analysis and documentation effort −40 %, lower knowledge risk." },
  },
  {
    day: 20, game: "quiz", status: "live",
    industry: { de: "Industrie & Maschinenbau", en: "Manufacturing & engineering" },
    title: { de: "Wissensassistent für die IT", en: "Knowledge assistant for IT" },
    situation: { de: "Lösungen für wiederkehrende IT-Probleme stecken in Tickets, Wiki-Seiten und Handbüchern. Der Service Desk sucht lange, die Fachbereiche warten.", en: "Fixes for recurring IT issues are buried in tickets, wiki pages and manuals. The service desk spends a long time searching while business teams wait." },
    solution: { de: "Ein Assistent durchsucht Ticket-Historie, Wiki und Systemdokumentation per Retrieval Augmented Generation und liefert Lösungsschritte mit Quellenangabe, für den Service Desk und für Mitarbeitende im Self-Service.", en: "An assistant searches ticket history, wiki and system documentation using retrieval-augmented generation and returns fix steps with citations, for the service desk and for employees via self-service." },
    impact: { de: "Lösungszeit für Standardtickets −30 %, rund 20 % der Anfragen im Self-Service gelöst.", en: "Resolution time for standard tickets −30 %, around 20 % of requests solved via self-service." },
  },
  {
    day: 21, game: "fight", status: "live",
    industry: { de: "Finanzdienstleister & Krypto", en: "Financial services & crypto" },
    title: { de: "Kundendatenanalyse und Mustererkennung", en: "Customer data analysis and pattern recognition" },
    situation: { de: "Kundendaten aus Onboarding, Transaktionen, App-Nutzung und Support liegen in getrennten Systemen. Abwanderungssignale, Auffälligkeiten im Handelsverhalten und Potenziale für weitere Produkte werden spät oder gar nicht erkannt.", en: "Customer data from onboarding, transactions, app usage and support sits in separate systems. Churn signals, anomalies in trading behaviour and potential for further products are spotted late or not at all." },
    solution: { de: "KI führt die Kundendaten pseudonymisiert zusammen, bildet Segmente nach Handels- und Nutzungsverhalten und erkennt Muster wie sinkende Aktivität, ungewöhnliche Transaktionen oder typische Verläufe vor einem Upgrade. Die Hinweise gehen gezielt an Marketing, Kundenbetreuung und Compliance.", en: "AI combines customer data in pseudonymised form, builds segments by trading and usage behaviour and detects patterns such as declining activity, unusual transactions or typical paths before an upgrade. The signals go directly to marketing, customer care and compliance." },
    impact: { de: "Abwanderungsrisiken und Auffälligkeiten werden früher sichtbar, Kampagnen erreichen gezielt die passenden Segmente.", en: "Churn risks and anomalies become visible earlier, campaigns reach the right segments in a targeted way." },
  },
  {
    day: 22, game: null, status: "live",
    industry: { de: "Branchenübergreifend", en: "Cross-industry" },
    title: { de: "Konzeption und Aufbau eines KI-Hubs", en: "Design and build of an AI hub" },
    situation: { de: "KI-Initiativen entstehen verstreut in einzelnen Fachbereichen. Tools, Daten, Know-how und Budgets werden doppelt aufgebaut, erfolgreiche Lösungen nicht übertragen.", en: "AI initiatives emerge scattered across departments. Tools, data, know-how and budgets are built twice, and successful solutions are not transferred." },
    solution: { de: "Ein zentraler KI-Hub bündelt Strategie, Use-Case-Portfolio, technische Plattform, Governance und Qualifizierung. Er bewertet neue Ideen, stellt wiederverwendbare Bausteine bereit und begleitet die Fachbereiche bis in den Betrieb.", en: "A central AI hub brings together strategy, use case portfolio, technical platform, governance and training. It assesses new ideas, provides reusable building blocks and supports departments through to operations." },
    impact: { de: "Klare Priorisierung aller KI-Vorhaben, kürzere Zeit von der Idee bis zum Go-live, gemeinsame Plattform statt Insellösungen.", en: "Clear prioritisation of all AI projects, shorter time from idea to go-live, a shared platform instead of isolated solutions." },
  },
  {
    day: 23, game: "dataflight", status: "live",
    industry: { de: "Versicherung", en: "Insurance" },
    title: { de: "Intelligente Dokumentenverarbeitung im Posteingang", en: "Intelligent document processing for incoming mail" },
    situation: { de: "Täglich gehen tausende Briefe, PDFs und E-Mails ein. Sie werden manuell gesichtet, verschlagwortet und Vorgängen zugeordnet.", en: "Thousands of letters, PDFs and emails arrive every day. They are reviewed, tagged and assigned to cases by hand." },
    solution: { de: "KI klassifiziert Dokumente, extrahiert Kernfelder wie Vertragsnummer und Datum und legt sie im Dokumentenmanagementsystem am richtigen Vorgang ab.", en: "AI classifies documents, extracts key fields such as policy number and date and files them to the right case in the document management system." },
    impact: { de: "Dunkelverarbeitungsquote 60 bis 70 %, Durchlaufzeit von 2 Tagen auf unter 2 Stunden.", en: "Straight-through rate of 60 to 70 %, turnaround from 2 days to under 2 hours." },
  },
  {
    day: 24, game: null, status: "live", special: "finale", // Christmas Eve: greeting and the advent leaderboard
    industry: { de: "Branchenübergreifend", en: "Cross-industry" },
    title: { de: "KI-Reifegradanalyse", en: "AI maturity assessment" },
    situation: { de: "Viele Unternehmen wissen nicht genau, wo sie beim Thema KI stehen. Einzelne Teams testen Tools, Daten liegen verstreut, Zuständigkeiten und Regeln fehlen. Investitionen werden ohne klare Prioritäten verteilt.", en: "Many companies do not know exactly where they stand on AI. Individual teams try out tools, data is scattered, and responsibilities and rules are missing. Investments are spread without clear priorities." },
    solution: { de: "Eine strukturierte Analyse bewertet den Reifegrad entlang Strategie, Daten, Prozesse, Technologie, Kompetenzen und Governance inklusive EU AI Act. KI wertet Befragungen, Interviews und die Systemlandschaft aus, vergleicht mit Benchmarks und leitet eine Roadmap mit priorisierten Use Cases ab.", en: "A structured assessment rates maturity across strategy, data, processes, technology, skills and governance, including the EU AI Act. AI evaluates surveys, interviews and the system landscape, compares against benchmarks and derives a roadmap with prioritised use cases." },
    impact: { de: "Klares Bild des Ist-Stands in wenigen Wochen, priorisierte Roadmap, Budget fließt in die Use Cases mit dem größten Hebel.", en: "Clear picture of the current state within a few weeks, a prioritised roadmap, budget flows into the use cases with the biggest leverage." },
  }
];
