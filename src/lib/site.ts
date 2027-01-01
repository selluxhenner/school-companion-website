/**
 * ─────────────────────────────────────────────────────────────────
 *  SITE CONFIG — every placeholder you need to fill lives here.
 *  Search for "TODO" to find them all.
 * ─────────────────────────────────────────────────────────────────
 */

export const APP_NAME = "School Companion";

// Production domain (no trailing slash).
// Used for canonical URLs, Open Graph, sitemap and robots.txt.
export const SITE_URL = "https://schoolcompanion.ch";

// The home page H1. Main keyword of the home page: "Schulplaner-App (Schweiz)".
// The calculators and /notenrechner/ each own their own keyword; keep them apart.
export const APP_ONE_LINER = "Die Schulplaner-App für die Schweiz";

// Keyword-bearing <title> for search results: main keyword first, brand last (~60 chars).
export const SEO_TITLE = "Schulplaner-App Schweiz: Stundenplan & Noten | School Companion";

// Home meta description (~155 chars): what the app gives, in the words people search.
export const SEO_DESCRIPTION =
  "Schulplaner für Sek, Berufsschule und Kanti. Organisiere Prüfungen und Stundenplan in der App oder berechne Noten und Zeugnisschnitt gratis im Browser.";

// TODO: APP_DESCRIPTION — 2–3 sentence paragraph of what the app does.
export const APP_DESCRIPTION =
  "School Companion vereint Stundenplan, Prüfungen und Noten in einer App – mit Pomodoro-Timer und smarten Lernsessions. Gemacht für Schweizer Schülerinnen und Schüler. Kostenlos für iOS und Android – kein Abo, keine versteckten Kosten.";

// Store listing URLs.
export const APP_STORE_URL =
  "https://apps.apple.com/ch/app/school-companion-production/id6760979206";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=app.school_companion";

// TODO: CONTACT_EMAIL — support email for the store listings & privacy page.
// (Email only — no phone number or address anywhere on this site.)
export const CONTACT_EMAIL = "info@serviweb.ch";

// /feedback/ posts here; the admin dashboard stores it and lists it for admins.
// Its CORS allows only schoolcompanion.ch, www and localhost:3000/3001 (`npm run dev`).
export const FEEDBACK_ENDPOINT = "https://admin.schoolcompanion.ch/api/feedback";

/**
 * TODO: FEATURES — adjust titles/lines to match your store listing.
 * Icons are keys resolved in src/components/Features.tsx.
 */

export const FEATURES = [
  {
    icon: "calendar",
    title: "Dein Stundenplan, immer aktuell",
    line: "Farbcodierte Tages-, Wochen- und Monatsansicht mit Lehrpersonen, Zimmern und Pausen.",
  },
  {
    icon: "exam",
    title: "Keine Prüfung mehr verpassen",
    line: "Behalte jede Prüfung im Blick – mit Countdown und Erinnerungen.",
  },
  {
    icon: "grades",
    title: "Noten mit Insights",
    line: "Durchschnitte, Notenziele und ein integrierter Matura-Rechner zeigen dir, wo du stehst.",
    href: "/matura/",
    cta: "Matura-Rechner im Browser ausprobieren",
  },
  {
    icon: "timer",
    title: "Fokus, wenn es zählt",
    line: "Pomodoro-Timer und smarte Lernsessions organisieren dein Lernen.",
  },
  {
    icon: "social",
    title: "Gemeinsam lernen – bald",
    line: "Freundescode und Lerngruppen sind in Arbeit und kommen mit einem späteren Update.",
  },
  {
    icon: "sync",
    title: "Überall synchron",
    line: "Dein Account hält alle Geräte aktuell – funktioniert auch offline.",
  },
] as const;

/**
 * FAQ section — concise, self-contained answers so search and answer
 * engines (Google, AI Overviews, ChatGPT, Perplexity) can quote them.
 * Also emitted as FAQPage JSON-LD on the page that shows them.
 * Questions are worded the way students type them into Google; the first sentence answers.
 * An optional `link` is shown under the answer (not part of the JSON-LD text).
 */
export type FaqItem = {
  readonly q: string;
  readonly a: string;
  readonly link?: { readonly href: string; readonly label: string };
};

export const FAQS: readonly FaqItem[] = [
  {
    q: "Gibt es eine kostenlose Schulplaner-App für Schülerinnen und Schüler in der Schweiz?",
    a: "Ja. School Companion ist eine kostenlose Schulplaner-App für iOS und Android, gemacht für Schülerinnen und Schüler in der Schweiz. Sie vereint Stundenplan, Prüfungen und Noten in einer App, dazu kommen ein Pomodoro-Timer und Lernsessions. Es gibt kein Abo und keine versteckten Kosten.",
  },
  {
    q: "Kann ich Stundenplan, Prüfungen und Noten in einer einzigen App verwalten?",
    a: "Ja, genau dafür ist School Companion gebaut. Den Stundenplan siehst du farbcodiert als Tag, Woche oder Monat, mit Lehrpersonen, Zimmern und Pausen. Prüfungen bekommen einen Countdown und Erinnerungen. Noten erfasst du pro Fach mit Gewichtung; den Durchschnitt rechnet die App selbst, dazu kommen Notenziele und ein Matura-Rechner.",
  },
  {
    q: "Kann ich meinen Stundenplan aus Untis in die Schulplaner-App übernehmen?",
    a: "Ja, über den PDF-Import. Lade deinen Stundenplan im Schulportal als PDF aus Untis herunter, öffne in der App «Einstellungen → Stundenpläne» und tippe auf «PDF importieren». Dann wählst du deine Klasse und bei geteilten Lektionen deine Kurse. Ein Scan oder Foto funktioniert nicht; dann erstellst du den Stundenplan von Hand.",
    link: { href: "/support/", label: "Anleitung in der Hilfe" },
  },
  {
    q: "Gibt es eine Stundenplan-App mit Widget auf dem Startbildschirm?",
    a: "Auf Android ja. Das Widget von School Companion zeigt die aktuelle und die nächste Lektion, Farben, Design und Schriftgrösse stellst du in der App ein. Tippst du darauf, öffnet sich die App. Auf dem iPhone gibt es noch kein Widget.",
  },
  {
    q: "Eignet sich die App für Sek, Gymnasium und Berufsschule?",
    a: "Ja. School Companion ist für Schülerinnen und Schüler in der Schweiz gemacht, von der Sekundarschule über das Gymnasium bis zur Berufsschule. Stundenplan, Prüfungen und Noten funktionieren in jedem Schultyp gleich. Der Matura-Rechner richtet sich an Gymnasiastinnen und Gymnasiasten.",
  },
  {
    q: "Wie kann ich meinen Notendurchschnitt ausrechnen, ohne eine App zu installieren?",
    a: "Mit dem kostenlosen Notenrechner auf dieser Website. Du trägst deine Noten und ihre Gewichtung ein und siehst sofort den Durchschnitt, die auf eine halbe Note gerundete Zeugnisnote und welche Note du an der nächsten Prüfung für dein Ziel brauchst. Alles läuft im Browser, nichts wird hochgeladen.",
    link: { href: "/notenrechner/", label: "Zum Notenrechner" },
  },
  {
    q: "Ist School Companion wirklich kostenlos?",
    a: "Ja. School Companion ist gratis im App Store und bei Google Play erhältlich, ohne Abo und ohne versteckte Kosten. Auch die Rechner auf dieser Website, der Notenrechner, der Matura-Rechner und der Promotion-Rechner, kosten nichts und brauchen kein Login.",
  },
  {
    q: "Auf welchen Geräten funktioniert School Companion, und geht es auch offline?",
    a: "Die App gibt es für iOS und Android. Dein Account synchronisiert alle Geräte automatisch, und die App funktioniert auch offline. Deinen Stundenplan und die nächsten Prüfungen siehst du also auch ohne Netz.",
  },
  {
    q: "Kann ich zusammen mit Freunden lernen?",
    a: "Noch nicht. Freundescode und Lerngruppen werden gerade überarbeitet und sind vorübergehend nicht verfügbar. Sie kommen mit einem späteren Update.",
  },
];

/** Screenshots shown in the showcase section (files in /public/screenshots). */
export const SCREENSHOTS = [
  {
    src: "/screenshots/schedule.jpeg",
    alt: "Stundenplan-Ansicht mit farbcodierten Lektionen, Zimmern und Pausen, umschaltbar zwischen Tag, Woche und Monat",
    caption: "Tag, Woche oder Monat – dein Stundenplan, farbcodiert.",
  },
  {
    src: "/screenshots/grades.jpeg",
    alt: "Noten-Ansicht mit aktuellem Durchschnitt, Notenziel sowie Notenziel- und Matura-Rechner",
    caption: "Durchschnitt, Notenziele und Matura-Rechner inklusive.",
  },
  {
    src: "/screenshots/study.jpeg",
    alt: "Study-Ansicht mit automatisch generierten Lernsessions und Prüfungsübersicht",
    caption: "Smarte Lernsessions und Prüfungs-Tracking.",
  },
  {
    src: "/screenshots/social.jpeg",
    alt: "Profil-Ansicht mit Schülerprofil; Freundescode und Lerngruppen folgen mit einem späteren Update",
    caption: "Dein Profil – Freundescode und Lerngruppen folgen bald.",
  },
] as const;

/**
 * /matura/ — the public Matura-Rechner. Copy is Swiss German (ss, du-form), like the app.
 * Main keyword: "Matura-Rechner" / "Maturanote berechnen".
 */
export const MATURA_PATH = "/matura/";

export const MATURA_TITLE = "Matura-Rechner St. Gallen für die Kanti Wil";

export const MATURA_DESCRIPTION =
  "Berechne deine Maturanoten nach den St. Galler Regeln. Sieh, welche Prüfungsnoten du an der Kanti Wil noch brauchst. Gratis und ohne Anmeldung.";

export const MATURA_FAQS: readonly FaqItem[] = [
  {
    q: "Wie viele ungenügende Noten darf man im Maturazeugnis haben?",
    a: "Höchstens vier. Das schreibt die eidgenössische Maturitätsanerkennungsverordnung vor (Art. 26 MAV), es gilt also in allen Kantonen. Zusätzlich muss der Saldo stimmen: Die doppelte Summe aller Abweichungen unter 4 darf nicht grösser sein als die Summe der Abweichungen über 4. Wer vier Mal eine 3.5 hat, braucht deshalb mindestens vier Punkte über 4, zum Beispiel vier Fünfer.",
  },
  {
    q: "Wie wird die Maturanote in der Schweiz berechnet?",
    a: "In Fächern mit Prüfung zählen das letzte Unterrichtsjahr und die Prüfung je zur Hälfte (Art. 25 MAV). Im Kanton St.Gallen ist die Erfahrungsnote die letzte Jahresnote, die Prüfungsnote der Durchschnitt aus schriftlicher und mündlicher Prüfung auf eine Dezimale. Die Maturanote ist der Durchschnitt aus beiden, gerundet auf eine halbe Note (Art. 15). In Fächern ohne Prüfung gilt die Erfahrungsnote.",
  },
  {
    q: "Kann ich mit einer 3 in Mathematik die Matura trotzdem bestehen?",
    a: "Ja, wenn du sie ausgleichst. Eine 3 liegt einen Punkt unter 4, und Abweichungen nach unten zählen doppelt: Sie kostet dich 2 Punkte. Die holst du mit einer 6 oder mit zwei Fünfern in anderen Fächern zurück. Gleichzeitig dürfen höchstens vier Maturanoten unter 4 liegen. Ob es bei dir reicht, zeigt der Rechner oben mit deinen Noten.",
  },
  {
    q: "Was passiert, wenn man die Matura nicht besteht?",
    a: "Du darfst sie einmal wiederholen: Für das Maturitätszeugnis sind zwei Versuche zugelassen (Art. 26 MAV). Im Kanton St.Gallen wiederholst du das letzte Schuljahr und trittst nach einem Jahr ein zweites Mal an. Als Erfahrungsnoten zählen dann die Noten des wiederholten Jahres, die Vormatura-Noten bleiben gültig und die Maturaarbeit darfst du wiederholen. Eine dritte Prüfung ist ausgeschlossen (Art. 20).",
  },
  {
    q: "Welche Fächer werden an der Matura im Kanton St.Gallen geprüft?",
    a: "Schriftlich und mündlich: Deutsch, Französisch oder Italienisch, Englisch oder Griechisch, Mathematik und das Schwerpunktfach. Nur mündlich, bereits zu Beginn der 4. Klasse (Vormatura): ein Fach aus Biologie, Chemie, Physik und ein Fach aus Geschichte, Geografie. Ist eine Naturwissenschaft dein Schwerpunktfach, kannst du sie nicht als Vormatura-Fach wählen (Art. 6 und 7).",
  },
  {
    q: "Zählt die Maturaarbeit für das Bestehen der Matura?",
    a: "Ja. Die Maturaarbeit ist eines der 13 Fächer, die im Kanton St.Gallen für die Matura zählen, und auch die eidgenössische Verordnung führt sie als Maturitätsnote (Art. 25 MAV). Ihre Note geht direkt in Saldo und Zählung ein. Sport, Religion oder Philosophie und Freifächer stehen zwar im Zeugnis, zählen aber nicht.",
  },
  {
    q: "Gilt der Matura-Rechner für jede Kantonsschule?",
    a: "Die beiden Bestehensregeln, Saldo und höchstens vier ungenügende Noten, gelten schweizweit (Art. 26 MAV). Welche Fächer geprüft werden und aus welchem Jahr die Erfahrungsnote stammt, regelt jeder Kanton. Der Rechner setzt das Maturitätsprüfungsreglement des Kantons St.Gallen um und ist am Beispiel der Kantonsschule Wil geprüft. Nach der neuen Verordnung (MAV 2023) zählen zusätzlich Informatik und Wirtschaft und Recht als Maturafächer.",
  },
  {
    q: "Kann ich ein Ziel setzen und Szenarien vergleichen?",
    a: "Ja. Als Ziel wählst du «Bestehen» oder einen Mindestschnitt, zum Beispiel 5.0. Für jede offene Prüfung kannst du eine realistische und eine Best-Case-Note schätzen. Der Rechner zeigt drei Szenarien nebeneinander: Minimum, Realistisch und Sehr gut, jeweils mit Saldo, Anzahl ungenügender Noten, Schnitt und ob das Ziel erreicht ist.",
  },
  {
    q: "Wo werden meine Noten gespeichert?",
    a: "Der Rechner verarbeitet deine Noten lokal im Browser. Er übermittelt die Noten nicht und speichert sie beim Neuladen nicht dauerhaft. Löschst du die Website-Daten oder tippst auf Zurücksetzen, sind sie weg.",
  },
];

/**
 * /promotion/ — the public Promotion-Rechner. Rules: Promotionsreglement des Gymnasiums,
 * Kanton St.Gallen (3.2.101), both the 1998 text and the 2026 "Gymnasium der Zukunft" one.
 * Main keyword: "Promotion Gymnasium" / "Promotion-Rechner".
 */
export const PROMOTION_PATH = "/promotion/";

export const PROMOTION_TITLE = "Promotionsrechner fürs Gymnasium St. Gallen";

export const PROMOTION_DESCRIPTION =
  "Reichen deine Pluspunkte für die Promotion? Berechne deinen Saldo nach den St. Galler Regeln. Vergleiche die Bedingungen in Zürich, Bern, Aargau und Luzern.";

export const PROMOTION_FAQS: readonly FaqItem[] = [
  {
    q: "Wann werde ich am Gymnasium im Kanton St.Gallen promoviert?",
    a: "Wenn die doppelte Summe deiner Notenabweichungen unter 4 nicht grösser ist als die Summe der Abweichungen über 4 (Art. 2 Promotionsreglement des Gymnasiums). Anders gesagt: Der Saldo muss mindestens 0 sein. Eine 5 bringt +1, eine 3.5 kostet 1 Punkt, eine 3 kostet 2 Punkte.",
  },
  {
    q: "Wie viele ungenügende Noten darf man am Gymnasium haben?",
    a: "Das hängt vom Kanton ab. Im Kanton St.Gallen gibt es keine Höchstzahl, entscheidend ist allein der Saldo. In Zürich dürfen höchstens drei Noten unter 4 liegen, in Bern und im Aargau höchstens vier, jeweils zusätzlich zur Saldo-Regel. Luzern rechnet anders: Schnitt mindestens 4.0 und höchstens 1.5 Mangelpunkte, oder Schnitt mindestens 4.3 und höchstens 2 Mangelpunkte.",
  },
  {
    q: "Was passiert, wenn man an der Kanti nicht promoviert wird?",
    a: "Im Kanton St.Gallen wiederholst du die vorangehende Klasse (Art. 4 Abs. 2). Wer schon einmal nicht promoviert wurde und die Bedingungen erneut nicht erfüllt, wird ausgeschlossen (Art. 5). Oft kommt vorher eine provisorische Promotion: Du darfst weitermachen und wirst nach dem nächsten Semester noch einmal beurteilt. In anderen Kantonen sind die Folgen ähnlich, aber nicht gleich geregelt.",
  },
  {
    q: "Welche Note brauche ich, um eine 3 auszugleichen?",
    a: "Eine 3 kostet 2 Punkte, weil Abweichungen unter 4 doppelt zählen. Ausgleichen kannst du sie mit zusammen 2 Punkten über 4: einer 6, zwei Fünfern oder vier Mal 4.5. Eine 3.5 kostet 1 Punkt und braucht eine 5 oder zwei Mal 4.5. Im Kanton Zürich und anderswo zählt zusätzlich, wie viele Noten unter 4 du hast.",
  },
  {
    q: "Wie funktioniert die Probezeit am Gymnasium im Kanton St.Gallen?",
    a: "Am Ende der Probezeit gilt dieselbe Saldo-Regel wie bei der Promotion. Erfüllst du sie, wirst du definitiv aufgenommen, sonst abgewiesen (Art. 8bis). Liegt dein Saldo nicht tiefer als −1.0, kann die Promotionskonferenz dich provisorisch ins zweite Semester promovieren. Erfüllst du die Regel danach wieder nicht, wirst du ausgeschlossen.",
  },
  {
    q: "Was heisst «provisorisch promoviert»?",
    a: "Reicht der Saldo am Ende des ersten Schuljahrs nicht, wirst du zunächst provisorisch promoviert und danach noch einmal beurteilt. Wer als provisorisch Promovierter erneut nicht genügt, wird nicht promoviert oder ausgeschlossen. Was genau passiert, zeigt dir der Rechner für den gewählten Zeitpunkt.",
  },
  {
    q: "Wie wird die Promotionsnote gerundet?",
    a: "Im Zeugnis stehen nur ganze und halbe Noten (Art. 14 Mittelschulverordnung). Ergibt eine Rechnung genau einen Viertel, wird aufgerundet: 3.75 zählt als 4.0, 4.25 als 4.5 (Verwaltungsgericht St.Gallen, B 2012/89). Du kannst deshalb deinen aktuellen Durchschnitt eintragen, der Rechner zeigt dir, zu welcher Note er gerundet wird.",
  },
  {
    q: "Welches Promotionsreglement gilt für mich?",
    a: "Wer bis August 2025 ins Gymnasium eingetreten ist, wird nach dem bisherigen Promotionsreglement von 1998 beurteilt. Für Schülerinnen und Schüler, die ab dem 1. August 2026 in die 1. Klasse eintreten, gilt das neue Reglement vom 17. Juni 2026 (Gymnasium der Zukunft). Die Saldo-Regel ist in beiden dieselbe; Fächer und Zeitpunkte unterscheiden sich. Der Rechner kennt beide.",
  },
  {
    q: "Gilt der Promotion-Rechner für jede Kantonsschule?",
    a: "Er setzt das Promotionsreglement des Gymnasiums des Kantons St.Gallen um (Anhang 1: Heerbrugg, Sargans, Wil; neues Reglement: Burggraben St.Gallen, Sargans, Wil, ab 2027 auch Heerbrugg und Wattwil). Nicht berücksichtigt sind der Ermessensspielraum der Promotionskonferenz, Absenzen, Sportklassen und IB-Klassen. Angaben ohne Gewähr, es zählt der Entscheid deiner Schule.",
  },
];

/**
 * /notenrechner/ — weighted average on the Swiss 1–6 scale, the grade still needed, and
 * points to grade. Main keyword: "Notenrechner Schweiz" / "Notendurchschnitt berechnen".
 */
export const SCALE_PATH = "/notenschluessel/";
export const PLUS_PATH = "/pluspunkterechner/";
export const ZEUGNIS_PATH = "/zeugnisrechner/";
export const NOTENRECHNER_PATH = "/notenrechner/";

export const NOTENRECHNER_TITLE = "Notenrechner Schweiz mit Gewichtung und Punkten";

export const NOTENRECHNER_DESCRIPTION =
  "Berechne deinen Notendurchschnitt, die nächste nötige Note und deine Prüfungsnote aus Punkten. Mit Gewichtung und wählbarer Rundung, gratis ohne Anmeldung.";

export const NOTENRECHNER_FAQS: readonly FaqItem[] = [
  {
    q: "Wie berechne ich meinen Notendurchschnitt mit unterschiedlicher Gewichtung?",
    a: "Multipliziere jede Note mit ihrem Gewicht, zähle alles zusammen und teile durch die Summe der Gewichte. Beispiel: eine doppelt gewichtete 5, eine 4 und eine 4.5 ergeben (10 + 4 + 4.5) / 4 = 4.625. Eine doppelt gewichtete Prüfung zählt also wie zwei Noten. Der Rechner oben macht das für beliebig viele Noten.",
  },
  {
    q: "Welche Note brauche ich an der nächsten Prüfung, um auf einen Vierer-Schnitt zu kommen?",
    a: "Rechne so: Zielschnitt mal Summe aller Gewichte inklusive der nächsten Prüfung, minus die Summe deiner bisherigen gewichteten Noten, geteilt durch das Gewicht der nächsten Prüfung. Mit einer 3.5 und einer 4 brauchst du bei gleichem Gewicht eine 4.5, denn (3.5 + 4 + 4.5) / 3 = 4. Liegt das Ergebnis über 6, reicht eine Prüfung allein nicht mehr.",
  },
  {
    q: "Wie rechnet man Punkte in eine Note um in der Schweiz?",
    a: "Eine lineare Formel ist Note = erreichte Punkte / maximale Punkte × 5 + 1. Mit 36 von 48 Punkten ergibt das 36 / 48 × 5 + 1 = 4.75. Die 4 liegt dabei genau bei 60 Prozent der Punkte. Eine schweizweite Vorschrift ist das nicht: Deine Lehrperson legt die Skala fest, manche setzen die 4 bei einem anderen Prozentsatz.",
  },
  {
    q: "Wie viele Punkte brauche ich für eine 4 bei 50 Punkten?",
    a: "Auf der linearen Skala von 1 bis 6 ergeben 30 von 50 Punkten genau eine 4. Rundet deine Lehrperson auf halbe Noten und bei einem Viertel auf, reichen 27.5 Punkte für die gerundete 4. Bei ganzen Punkten brauchst du dann mindestens 28.",
  },
  {
    q: "Wie wird der Notendurchschnitt im Zeugnis gerundet?",
    a: "Im Zeugnis stehen in der Regel nur ganze und halbe Noten, zum Beispiel an den St.Galler Mittelschulen (Art. 14 Mittelschulverordnung). Liegt ein Durchschnitt genau auf einem Viertel, wird dort, wo es geregelt ist, aufgerundet: 3.75 gibt 4, 4.25 gibt 4.5. Wie die Zeugnisnote genau gebildet wird, bestimmen Kanton, Schule und Lehrperson.",
  },
  {
    q: "Welche Noten sind in der Schweiz genügend und welche ungenügend?",
    a: "Die Skala geht von 6, der besten Note, bis 1, der schlechtesten. Noten ab 4 sind genügend, Noten unter 4 ungenügend. So steht es in der eidgenössischen Maturitätsanerkennungsverordnung (Art. 26 MAV) und zum Beispiel in der St.Galler Mittelschulverordnung (Art. 14). Eine 4 ist also knapp genügend, nicht durchschnittlich.",
  },
  {
    q: "Werden meine Noten im Notenrechner gespeichert?",
    a: "Der Rechner verarbeitet deine Noten lokal im Browser. Er übermittelt die Noten nicht und speichert sie beim Neuladen nicht dauerhaft. Wer seine Noten über das ganze Semester festhalten will, kann sie in der School Companion App erfassen: pro Fach, mit Gewichtung, und den Durchschnitt rechnet die App selbst.",
  },
];
