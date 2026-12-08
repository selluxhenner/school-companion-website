import Link from "next/link";
import { Ext, Formula, Guide, List, P, Part, Sources, Table } from "@/components/guide/Guide";
import { PROMOTION_PATH } from "@/lib/site";

const MAV = "https://www.fedlex.admin.ch/eli/cc/2023/373/de";
const SG_MPR =
  "https://www.sg.ch/content/dam/sgch/bildung-sport/mittelschule/handbuch-ms/4-abschlusspr%C3%BCfungen/4.103%20Maturit%C3%A4tspr%C3%BCfungsreglement%20des%20Gymnasiums.pdf";

// A worked example: 13 Maturanoten, three below 4, Saldo +3.5. Checked by hand against Art. 16.
const EXAMPLE: Array<[string, number]> = [
  ["Deutsch", 4.5],
  ["Französisch", 3.5],
  ["Englisch", 5],
  ["Mathematik", 3],
  ["Biologie", 4.5],
  ["Chemie", 4],
  ["Physik", 3.5],
  ["Geschichte", 5],
  ["Geografie", 4.5],
  ["Bildnerisches Gestalten", 5.5],
  ["Schwerpunktfach", 4.5],
  ["Ergänzungsfach", 5],
  ["Maturaarbeit", 5],
];
const counts = (n: number) => (n >= 4 ? n - 4 : 2 * (n - 4));
const signed = (n: number) => (n > 0 ? `+${n.toFixed(1)}` : n < 0 ? `−${Math.abs(n).toFixed(1)}` : "0");
const saldo = EXAMPLE.reduce((a, [, n]) => a + counts(n), 0);

export default function MaturaGuide() {
  return (
    <Guide id="guide-heading" title="So wird die Maturanote berechnet">
      <Part title="Erfahrungsnote, Prüfungsnote, Maturanote">
        <P>
          Die eidgenössische Maturitätsanerkennungsverordnung (MAV) legt fest: In Fächern mit Prüfung zählen das
          letzte Unterrichtsjahr und die Prüfung je zur Hälfte (Art. 25). Wie das genau gerechnet wird, regelt der
          Kanton. Im Kanton St.Gallen gilt Art. 15 des Maturitätsprüfungsreglements:
        </P>
        <List
          items={[
            <><strong className="font-semibold text-ink">Erfahrungsnote:</strong> die letzte Jahresnote im Fach.</>,
            <><strong className="font-semibold text-ink">Prüfungsnote:</strong> der Durchschnitt aus schriftlicher und mündlicher Prüfung, auf eine Dezimale. Schriftliche Prüfungen werden in Zehnteln benotet, mündliche in halben Noten (Art. 14).</>,
            <><strong className="font-semibold text-ink">Maturanote:</strong> der Durchschnitt aus Erfahrungsnote und Prüfungsnote, gerundet auf eine halbe Note.</>,
            <><strong className="font-semibold text-ink">Fächer ohne Prüfung:</strong> Die Maturanote ist die Erfahrungsnote.</>,
          ]}
        />
        <P>
          Ein Beispiel aus Mathematik: Erfahrungsnote 3.5, schriftliche Prüfung 3.7, mündliche Prüfung 4.5.
        </P>
        <Formula>
          Prüfungsnote (3.7 + 4.5) / 2 = 4.1 → Maturanote (3.5 + 4.1) / 2 = 3.8, gerundet 4
        </Formula>
        <P>Eine ungenügende Jahresnote lässt sich mit einer guten Prüfung also noch auf eine 4 heben.</P>
      </Part>

      <Part title="Wann ist die Matura bestanden?">
        <P>
          Zwei Bedingungen müssen beide erfüllt sein. Sie stehen in der eidgenössischen Verordnung (Art. 26 MAV) und
          gelten deshalb an jedem Gymnasium der Schweiz:
        </P>
        <List
          items={[
            <><strong className="font-semibold text-ink">Saldo mindestens 0:</strong> Die doppelte Summe aller Abweichungen unter 4 ist nicht grösser als die Summe aller Abweichungen über 4.</>,
            <><strong className="font-semibold text-ink">Höchstens vier Maturanoten unter 4.</strong></>,
          ]}
        />
        <P>
          Praktisch rechnest du für jede Maturanote den Abstand zu 4. Über 4 zählt er einfach, unter 4 doppelt. Eine
          5.5 bringt +1.5, eine 3.5 kostet 1 Punkt, eine 3 kostet 2 Punkte. Die Summe über alle Maturanoten ist der
          Saldo.
        </P>
      </Part>

      <Part title="Rechenbeispiel mit 13 Maturanoten">
        <Table
          caption="Erfundene Beispielnoten"
          head={["Fach", "Maturanote", "zählt"]}
          numeric={[1, 2]}
          rows={EXAMPLE.map(([name, n]) => [name, n.toFixed(1), signed(counts(n))])}
          foot={["Saldo", "", signed(saldo)]}
        />
        <P>
          Drei Noten liegen unter 4, der Saldo ist +3.5: bestanden. Fiele Chemie auf 3.5, wären es vier ungenügende
          Noten und ein Saldo von +2.5, immer noch bestanden. Eine fünfte Note unter 4 würde die Matura kosten, auch
          wenn der Saldo positiv bliebe.
        </P>
      </Part>

      <Part title="Was je nach Kanton und Reglement anders ist">
        <P>Die beiden Bestehensregeln sind schweizweit gleich. Unterschiedlich geregelt sind:</P>
        <List
          items={[
            <>Welche Fächer geprüft werden. Die MAV verlangt Prüfungen mindestens in der Unterrichtssprache, der zweiten Landessprache, Mathematik, dem Schwerpunktfach und einem weiteren Fach (Art. 24).</>,
            <>Aus welchem Jahr die Erfahrungsnote stammt und wie Prüfungs- und Maturanote gerundet werden.</>,
            <>Wie viele Fächer zählen. Nach der neuen MAV, in Kraft seit 1. August 2024, sind auch Informatik und Wirtschaft und Recht Grundlagenfächer und damit Maturanoten (Art. 11 und 25). Die Kantone stellen ihre Lehrgänge schrittweise um; welche Fassung für deine Klasse gilt, sagt dir deine Schule.</>,
          ]}
        />
        <P>
          Der Rechner oben bildet die 13 Maturafächer des St.Galler Reglements ab und ist am Beispiel der
          Kantonsschule Wil geprüft. Die Prüfungskonferenz kann zudem in Würdigung der Persönlichkeit eine einzelne
          Note um höchstens einen halben Punkt anheben (Art. 18). Das kann kein Rechner vorhersagen. Geht es bei dir
          noch um das Weiterkommen in die nächste Klasse, hilft der{" "}
          <Link href={PROMOTION_PATH} className="font-semibold text-brand-dark hover:underline">
            Promotion-Rechner fürs Gymnasium
          </Link>
          .
        </P>
      </Part>

      <Sources>
        Quellen: <Ext href={MAV}>Maturitätsanerkennungsverordnung (MAV) vom 28. Juni 2023, SR 413.11</Ext>, Art. 11,
        24, 25, 26; <Ext href={SG_MPR}>Maturitätsprüfungsreglement des Gymnasiums, Kanton St.Gallen (Handbuch
        Mittelschulen 4.103)</Ext>, Art. 14, 15, 16, 18, 20. Angaben ohne Gewähr, es zählt der Entscheid deiner
        Schule.
      </Sources>
    </Guide>
  );
}
