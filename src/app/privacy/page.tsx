import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { APP_NAME, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Wie ${APP_NAME} deine Daten erhebt, nutzt und schützt – Datenschutzerklärung nach Schweizer Datenschutzgesetz (revDSG).`,
  alternates: { canonical: "/privacy/" },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-3 space-y-4 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-10">
        <Link href="/" aria-label={`Zurück zur ${APP_NAME} Startseite`}>
          <Logo />
        </Link>

        <article className="mt-10">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Datenschutzerklärung
          </h1>
          <p className="mt-2 text-sm text-slate-500">Stand: 31. Dezember 2026</p>

          <section className="mt-8 space-y-4 leading-relaxed text-slate-700">
            <p>
              Diese Datenschutzerklärung informiert darüber, wie {APP_NAME} (&laquo;die
              App&raquo;, &laquo;wir&raquo;, &laquo;uns&raquo;) Personendaten bearbeitet, wenn
              du die {APP_NAME} Mobile-App für iOS und Android oder diese Website nutzt. Wir
              bearbeiten Personendaten nach den Grundsätzen des Schweizer Bundesgesetzes über
              den Datenschutz (DSG) und, soweit anwendbar, der EU-Datenschutz-Grundverordnung
              (DSGVO).
            </p>
          </section>

          <Section title="1. Verantwortlicher">
            <p>
              Verantwortlich für die Datenbearbeitung ist:
              <br />
              Serviweb, Kevin Schmid, Ostschweiz, Schweiz
              <br />
              E-Mail:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-dark underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </Section>

          <Section title="2. Welche Daten wir bearbeiten">
            <p>
              <strong>Start ohne Konto:</strong> Du kannst die App ohne Anmeldung nutzen. Beim
              Start erhält deine App eine zufällige technische Kennung. Unter ihr speichern
              wir auf unseren Servern alles, was du einträgst, sowie die Nutzungsstatistik.
              Name und E-Mail-Adresse brauchen wir dafür nicht.
            </p>
            <p>
              <strong>Kontodaten:</strong> Sicherst du deine Daten mit einem Konto, speichern
              wir deine E-Mail-Adresse und, falls vorhanden, deinen Namen. Je nach Anmeldung
              erhalten wir sie von dir, von Apple oder von Google (Abschnitt 5).
            </p>
            <p>
              <strong>Inhaltsdaten:</strong> Die App speichert die Schuldaten, die du selbst
              erfasst – Stundenplan (Fächer, Zimmer, Namen von Lehrpersonen), Prüfungen,
              Hausaufgaben, Aufgaben, Noten, Lernsessions und Notizen sowie freiwillige
              Profilangaben wie Schule, Klasse, Klassenlehrperson oder Schwerpunktfach.
            </p>
            <p>
              <strong>Stundenplan aus einem PDF:</strong> Die App liest dein PDF auf deinem
              Gerät. Die Datei selbst wird nicht hochgeladen. Gespeichert wird nur der
              Stundenplan, den du daraus übernimmst. Das Programm zum Lesen des PDF lädt die
              App vom Dienst cdnjs (Cloudflare). Dabei wird deine IP-Adresse an Cloudflare
              übermittelt, der Inhalt deines PDF nicht.
            </p>
            <p>
              <strong>Technische Daten:</strong> Beim Betrieb der App können technisch
              notwendige Daten anfallen (z.&nbsp;B. Geräte-Token für Push-Benachrichtigungen,
              Protokolldaten zur Fehlerbehebung). Wir erheben weder deinen Standort noch
              deine Kontakte oder Werbe-Identifikatoren und zeigen keine Werbung von Dritten.
            </p>
            <p>
              <strong>Nutzungsdaten:</strong> Damit wir verstehen, welche Funktionen genutzt
              werden und wo die App besser werden muss, erfasst die App, <em>was</em> du
              verwendest &ndash; nicht, <em>was</em> du eingibst. Einzelheiten und die
              Möglichkeit, dies auszuschalten, stehen in Abschnitt 7.
            </p>
            <p>
              <strong>Feedback-Formular:</strong> Wenn du auf{" "}
              <Link href="/feedback/" className="font-medium text-brand-dark underline">
                schoolcompanion.ch/feedback
              </Link>{" "}
              eine Meldung sendest, speichern wir deinen Text, deine freiwilligen Angaben
              (App-Version, Gerät, E-Mail-Adresse) und den Zeitpunkt. Wir nutzen sie nur, um
              Fehler zu beheben, Ideen zu prüfen und dir zu antworten. Nur berechtigte
              Administratoren sehen die Meldungen; wir geben sie nicht weiter. Zum Schutz vor
              Missbrauch zählt der Server die Anfragen pro IP-Adresse kurzzeitig im
              Arbeitsspeicher; die IP-Adresse wird mit deiner Meldung nicht gespeichert.
              Bitte schreib keine Passwörter oder besonders sensible Angaben in die Meldung.
              Meldungen werden nach 12 Monaten gelöscht, auf Wunsch früher (Abschnitt 9).
            </p>
          </Section>

          <Section title="3. Zwecke der Bearbeitung">
            <p>
              Wir bearbeiten deine Daten, um die Funktionen der App bereitzustellen: Anzeige
              deines Stundenplans, Erinnerungen an Prüfungen, Berechnung von
              Notendurchschnitten, Organisation von Lernsessions, Betrieb der Social-Funktionen
              sowie die Synchronisierung zwischen deinen Geräten (Cloud-Sync) inklusive
              Offline-Verfügbarkeit. Zusätzlich werten wir die Nutzung der App aus, um sie zu
              verbessern und stabil zu betreiben (Abschnitt 7). Wir verkaufen keine
              Personendaten und nutzen sie nicht für Werbung.
            </p>
          </Section>

          <Section title="4. Social-Funktionen">
            <p>
              Die App enthält optionale Social-Funktionen: Über deinen persönlichen Code
              können dich Freundinnen und Freunde finden; in Lerngruppen sind die von dir
              geteilten Informationen (z.&nbsp;B. Anzeigename und Lernaktivität) für die
              Gruppenmitglieder sichtbar. Du entscheidest selbst, ob und was du teilst –
              diese Funktionen sind freiwillig und lassen sich jederzeit in der App
              deaktivieren.
            </p>
            <p>
              Hinweis: Freundescode und Lerngruppen sind derzeit vorübergehend nicht
              verfügbar, weil wir sie technisch überarbeiten. Die Angaben in diesem Abschnitt
              gelten, sobald sie wieder aktiv sind.
            </p>
          </Section>

          <Section title="5. Anmeldung und Konto">
            <p>
              Ein Konto ist freiwillig. Du kannst dich mit Google, mit einem Code per E-Mail
              und auf dem iPhone auch mit Apple anmelden. Ältere Konten mit Passwort
              funktionieren weiterhin. Die Anmeldung läuft über Firebase Authentication von
              Google. Dieser Dienst bearbeitet Anmeldedaten, darunter E-Mail-Adresse,
              IP-Adresse und Angaben zum Gerät, in den USA.
            </p>
            <p>
              <strong>Mit Google:</strong> Google LLC verarbeitet deine Anmeldedaten gemäss
              eigener Datenschutzerklärung (
              <a
                href="https://policies.google.com/privacy"
                className="font-medium text-brand-dark underline"
              >
                policies.google.com/privacy
              </a>
              ). Wir erhalten nur die für das Konto nötigen Angaben (E-Mail-Adresse, Name),
              aber keinen Zugriff auf dein Google-Passwort.
            </p>
            <p>
              <strong>Mit Apple:</strong> Apple verarbeitet deine Anmeldedaten gemäss eigener
              Datenschutzerklärung (
              <a
                href="https://www.apple.com/legal/privacy/"
                className="font-medium text-brand-dark underline"
              >
                apple.com/legal/privacy
              </a>
              ). Wir erhalten deine E-Mail-Adresse und bei der ersten Anmeldung deinen Namen.
              Wählst du bei Apple &laquo;E-Mail-Adresse verbergen&raquo;, erhalten wir nur
              eine Weiterleitungsadresse von Apple. Dein Apple-Passwort sehen wir nie.
            </p>
            <p>
              <strong>Mit einem Code per E-Mail:</strong> Wir senden dir einen sechsstelligen
              Code, der zehn Minuten gültig ist. Der Versand läuft über den Mailanbieter
              Forward Email. Zum Schutz vor Missbrauch speichern wir den Code und deine
              IP-Adresse nur als Prüfwert (Hash), zusammen mit der Anzahl Anfragen und deren
              Zeitpunkt. So begrenzen wir, wie viele Codes angefordert werden können.
            </p>
          </Section>

          <Section title="6. Weitergabe an Dritte">
            <p>
              Wir geben deine Personendaten nicht an Dritte weiter, ausser dies ist für den
              Betrieb der App technisch erforderlich oder wir sind gesetzlich dazu verpflichtet. Für den Betrieb setzen wir diese
              Dienste ein:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Google (Firebase):</strong> Anmeldung, Speicherung deiner Daten und
                Serverfunktionen. Die Datenbank liegt in Europa, die Anmeldung läuft in den
                USA.
              </li>
              <li>
                <strong>Expo (650 Industries, Inc.):</strong> Versand von
                Push-Mitteilungen, die wir verschicken. Expo erhält dafür das Geräte-Token
                und den Text der Mitteilung und gibt beides an Google oder Apple weiter.
                Erinnerungen an deine Prüfungen plant die App direkt auf deinem Gerät.
              </li>
              <li>
                <strong>Forward Email:</strong> Versand der Codes per E-Mail. Der Anbieter
                erhält dafür deine E-Mail-Adresse und den Text der E-Mail.
              </li>
              <li>
                <strong>Cloudflare (cdnjs):</strong> liefert das Programm, mit dem die App
                dein PDF liest, und sieht dabei deine IP-Adresse.
              </li>
            </ul>
            <p>
              Einige dieser Dienste können Daten auch ausserhalb der Schweiz und der EU
              bearbeiten, insbesondere in den USA.
            </p>
          </Section>

          <Section title="7. Nutzungsstatistik">
            <p>
              Die App erfasst, wie sie genutzt wird. So können wir zum Beispiel zählen, wie
              viele Personen die App an einem Tag öffnen, welche Bereiche gebraucht werden und
              ob Funktionen verständlich sind. Diese Angaben sind deinem Konto zugeordnet und
              damit Personendaten.
            </p>
            <p>
              <strong>Was erfasst wird:</strong> wann die App geöffnet und geschlossen wird
              und wie lange; welche Bildschirme du aufrufst und wie lange du dort bleibst;
              welche Funktionen du verwendest (z.&nbsp;B. &laquo;Prüfung hinzugefügt&raquo;,
              &laquo;Pomodoro gestartet&raquo;, &laquo;Stundenplan aus PDF importiert&raquo;);
              die App-Version, das Betriebssystem (iOS oder Android), die App-Sprache sowie
              einige Einstellungen (z.&nbsp;B. ob Benachrichtigungen oder das Widget aktiv
              sind und welche Stundenplan-Ansicht du bevorzugst).
            </p>
            <p>
              <strong>Was nicht erfasst wird:</strong> deine Inhalte. Wir erfahren nie
              Notenwerte, Fächer, Prüfungsthemen, Namen, Notizen oder Nachrichten, auch keinen
              Standort, keine Kontakte und keine Werbe-Identifikatoren. Erfasst wird, dass
              etwas getan wurde, höchstens ergänzt um eine grobe Kategorie (z.&nbsp;B. die
              Art einer Prüfung).
            </p>
            <p>
              <strong>Zuordnung und Zugriff:</strong> Die Daten sind einer technischen
              Konto-Kennung zugeordnet, damit jede Person pro Tag nur einmal gezählt wird. Im
              Verwaltungsbereich der App sehen nur berechtigte Administratoren die Auswertung;
              sie besteht überwiegend aus Summen, für einzelne Konten gibt es eine
              Zusammenfassung zur Fehlersuche und zum Support. Wir geben diese Daten nicht
              weiter und nutzen sie weder für Werbung noch für Entscheidungen über einzelne
              Personen.
            </p>
            <p>
              <strong>Wo und wie lange:</strong> Die Daten liegen im selben Firebase-Projekt
              (Google Cloud, Region Europa) wie deine übrigen Daten. Wir setzen dafür kein
              zusätzliches Analyse-Tool eines Drittanbieters und kein Werbenetzwerk ein. Die
              einzelnen Ereignisse (Rohdaten) werden nach 90 Tagen gelöscht. Die daraus
              berechneten Tageswerte und die Zusammenfassung pro Konto bleiben, solange dein
              Konto besteht, und werden bei der Kontolöschung (Abschnitt 9) entfernt.
            </p>
            <p>
              <strong>Du entscheidest:</strong> Du kannst die Nutzungsstatistik jederzeit in
              der App unter &laquo;Einstellungen &rarr; Privatsphäre &amp; Sicherheit &rarr;
              Nutzungsstatistik teilen&raquo; ausschalten. Danach wird nichts mehr erfasst,
              und noch nicht gesendete Daten werden verworfen. Rechtsgrundlage ist unser
              berechtigtes Interesse, die App zu verbessern. Möchtest du, dass bereits
              übermittelte Daten gelöscht werden, schreib uns an{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-dark underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </Section>

          <Section title="8. Datenspeicherung und Sicherheit">
            <p>
              Deine Daten werden auf gesicherten Servern gespeichert und bei der Übertragung
              verschlüsselt (TLS). Der Zugriff ist auf das für Betrieb und Support notwendige
              Minimum beschränkt. Lokale Daten auf deinem Gerät unterliegen zusätzlich den
              Schutzmechanismen deines Betriebssystems.
            </p>
          </Section>

          <Section title="9. Aufbewahrung und Löschung">
            <p>
              Wir bewahren deine Daten auf, solange dein Konto besteht. Einzelne Inhalte
              (z.&nbsp;B. Prüfungen, Noten, Lektionen) kannst du jederzeit direkt in der App
              löschen. Löschst du dein Konto, werden deine Personendaten innert 30 Tagen von
              unseren Servern entfernt, soweit keine gesetzliche Aufbewahrungspflicht
              besteht.
            </p>
            <p>
              <strong>Ohne Konto:</strong> Deine Daten bleiben auf unseren Servern gespeichert,
              auch wenn du die App löschst oder dich abmeldest. Danach können wir sie dir
              nicht mehr zuordnen. Möchtest du sie löschen lassen, sichere sie zuerst in der
              App mit einem Konto und beantrage dann die Löschung.
            </p>
            <p>
              <strong>Konto und alle Daten löschen:</strong> Du kannst die Löschung jederzeit
              auf der Seite{" "}
              <Link href="/delete-account/" className="font-medium text-brand-dark underline">
                Konto und Daten löschen
              </Link>{" "}
              beantragen. Dort steht Schritt für Schritt, was gelöscht wird, was bleibt und
              wie lange es dauert. Der Antrag erfolgt per E-Mail an{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-dark underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              von der Adresse, mit der du dich registriert hast. Eine Löschfunktion direkt in
              der App ist geplant.
            </p>
          </Section>

          <Section title="10. Deine Rechte">
            <p>
              Nach dem Schweizer DSG (und ggf. der DSGVO) hast du insbesondere das Recht auf
              Auskunft über die zu deiner Person bearbeiteten Daten, auf Berichtigung
              unrichtiger Daten, auf Löschung sowie auf Herausgabe bzw. Übertragung deiner
              Daten in einem gängigen Format. Für die Löschung gibt es die Seite{" "}
              <Link href="/delete-account/" className="font-medium text-brand-dark underline">
                Konto und Daten löschen
              </Link>
              ; für alle anderen Anliegen wende dich an{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-dark underline"
              >
                {CONTACT_EMAIL}
              </a>
              . Du hast zudem das Recht, dich bei der zuständigen Aufsichtsbehörde zu
              beschweren; in der Schweiz ist dies der Eidgenössische Datenschutz- und
              Öffentlichkeitsbeauftragte (EDÖB).
            </p>
          </Section>

          <Section title="11. Datenschutz von Kindern und Jugendlichen">
            <p>
              {APP_NAME} ist ein Schulplaner und richtet sich an Schülerinnen und Schüler,
              auch unter 16 Jahren. Die App verlangt keine persönlichen Angaben über das
              hinaus, was für das Konto nötig ist und was du selbst erfasst; sie zeigt keine
              Werbung von Dritten und verkauft keine Daten. Wenn du als Elternteil oder
              erziehungsberechtigte Person glaubst, dass dein Kind Personendaten angegeben
              hat, die entfernt werden sollen, kontaktiere uns – wir löschen die Daten
              umgehend.
            </p>
          </Section>

          <Section title="12. Diese Website">
            <p>
              Diese Website ist eine rein statische Informationsseite. Sie verwendet keine
              Cookies und kein Tracking über mehrere Websites hinweg. Beim Aufruf fallen
              lediglich die technisch üblichen Server-Logdaten an (z.&nbsp;B. IP-Adresse,
              Zeitpunkt des Zugriffs), die vom Hosting-Anbieter zur Gewährleistung des
              Betriebs kurzzeitig gespeichert werden.
            </p>
            <p>
              Zur Verbesserung der Website zählen wir Seitenaufrufe und einige wenige
              Ereignisse, etwa dass ein Rechner benutzt, ein Ergebnis geteilt oder ein
              Button wie «Laden im App Store» angetippt wurde, und von wo ein Besuch kommt
              (zum Beispiel von Instagram, TikTok oder einer Suchmaschine). Dafür
              setzen wir Umami ein, eine datenschutzfreundliche Analyse-Software, die auf
              einem eigenen Server von Serviweb läuft. Sie arbeitet ohne Cookies und ohne
              Profilbildung und erfasst nie die Noten, die du eingibst.
            </p>
            <p>
              Der Matura-Rechner und der Promotion-Rechner speichern deine eingegebenen Noten
              ausschliesslich in deinem Browser (localStorage). Es wird nichts an einen Server
              übertragen. Wenn du die Website-Daten in deinem Browser löschst oder auf
              «Zurücksetzen» tippst, sind die Noten weg.
            </p>
          </Section>

          <Section title="13. Änderungen dieser Erklärung">
            <p>
              Wir können diese Datenschutzerklärung anpassen, etwa wenn sich die App oder
              die Rechtslage ändert. Es gilt die jeweils aktuelle, auf dieser Seite
              veröffentlichte Fassung.
            </p>
          </Section>

          <Section title="14. Kontakt">
            <p>
              Fragen zum Datenschutz oder zu deinen Daten:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-dark underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </Section>
        </article>
      </div>
      <Footer />
    </>
  );
}
