import Link from "next/link";
import { Ext, Guide, List, P, Part, Sources, Table } from "@/components/guide/Guide";
import { PLUS_PATH, MATURA_PATH, NOTENRECHNER_PATH } from "@/lib/site";

const SG_OLD =
  "https://www.sg.ch/bildung-sport/mittelschule/information-fuer-lehrpersonen-und-kommissionen/handbuch-mittelschulen/3-2-promotion.html";
const ZH = "https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-413_251_1-1998_03_10-2011_08_22-117.html";
const BE = "https://www.belex.sites.be.ch/app/de/texts_of_law/433.121.1";
const AG = "https://gesetzessammlungen.ag.ch/app/de/texts_of_law/423.152";
const LU = "https://srl.lu.ch/app/de/texts_of_law/502";

const counts = (n: number) => (n >= 4 ? n - 4 : 2 * (n - 4));
const signed = (n: number) => (n > 0 ? `+${n.toFixed(1)}` : n < 0 ? `−${Math.abs(n).toFixed(1)}` : "0");

const SCALE = [6, 5.5, 5, 4.5, 4, 3.5, 3, 2.5, 2];

// Eleven Promotionsnoten, three below 4, Saldo +1.0. Checked by hand against Art. 2.
const EXAMPLE: Array<[string, number]> = [
  ["Deutsch", 4.5],
  ["Französisch", 3.5],
  ["Englisch", 5],
  ["Mathematik", 3],
  ["Biologie", 4],
  ["Chemie", 4.5],
  ["Physik", 5],
  ["Geschichte", 4],
  ["Geografie", 3.5],
  ["Wirtschaft und Recht", 5.5],
  ["Schwerpunktfach", 4.5],
];
const saldo = EXAMPLE.reduce((a, [, n]) => a + counts(n), 0);

export default function PromotionGuide() {
  return (
    <Guide id="guide-heading" title="So funktioniert die Promotion am Gymnasium">
      <Part title="Die Saldo-Regel">
        <P>
          Wenn du deine Fächer selbst wählen möchtest, kannst du im{" "}
          <Link href={PLUS_PATH} className="font-semibold text-brand-600 underline">Pluspunkterechner</Link>{" "}
          den einfachen mit dem doppelten Abzug vergleichen.
        </P>
        <P>
          Am Ende eines Semesters oder Schuljahrs entscheidet die Promotionskonferenz, ob du in die nächste Klasse
          kommst. Im Kanton St.Gallen zählt dafür eine Regel: Die doppelte Summe der Abweichungen unter 4 darf nicht
          grösser sein als die Summe der Abweichungen über 4 (Art. 2 Promotionsreglement des Gymnasiums). Eine
          Höchstzahl ungenügender Noten gibt es nicht. So viel zählt jede Note:
        </P>
        <Table
          head={["Note", "zählt"]}
          numeric={[0, 1]}
          rows={SCALE.map((n) => [n.toFixed(1), signed(counts(n))])}
        />
        <P>
          Eine 3 kostet also gleich viel, wie eine 6 bringt. Wer eine ungenügende Note hat, gewinnt am meisten, wenn
          er genau dieses Fach um eine halbe Note hebt: Das bringt 1 Punkt statt 0.5.
        </P>
      </Part>

      <Part title="Rechenbeispiel mit elf Promotionsfächern">
        <Table
          caption="Erfundene Beispielnoten"
          head={["Fach", "Note", "zählt"]}
          numeric={[1, 2]}
          rows={EXAMPLE.map(([name, n]) => [name, n.toFixed(1), signed(counts(n))])}
          foot={["Saldo", "", signed(saldo)]}
        />
        <P>
          Drei Noten liegen unter 4, der Saldo ist +1.0: promoviert, in St.Gallen wie in Zürich. Fällt zusätzlich
          Geschichte auf 3.5, sinkt der Saldo auf 0, und vier Noten liegen unter 4. In St.Gallen reicht das knapp,
          weil der Saldo nicht negativ ist. In Zürich wäre es keine Promotion, dort dürfen höchstens drei Noten unter 4
          liegen. In Bern und im Aargau sind vier Noten unter 4 noch erlaubt.
        </P>
      </Part>

      <Part title="Probezeit, provisorische Promotion und Nichtpromotion in St.Gallen">
        <List
          items={[
            <><strong className="font-semibold text-ink">Probezeit:</strong> Wer danach die Saldo-Regel erfüllt, wird definitiv aufgenommen, sonst abgewiesen. Bei einem Saldo bis −1.0 kann die Promotionskonferenz provisorisch ins zweite Semester promovieren (Art. 8bis).</>,
            <><strong className="font-semibold text-ink">Provisorische Promotion:</strong> Wer die Regel nach dem zweiten Semester des ersten Schuljahrs oder nach dem ersten Semester des zweiten Schuljahrs nicht erfüllt, wird provisorisch promoviert (Art. 3).</>,
            <><strong className="font-semibold text-ink">Nichtpromotion:</strong> Wer danach wieder nicht genügt, wird nicht promoviert und wiederholt die Klasse (Art. 4).</>,
            <><strong className="font-semibold text-ink">Ausschluss:</strong> Wer schon einmal nicht promoviert wurde und die Regel erneut verfehlt, wird ausgeschlossen (Art. 5).</>,
          ]}
        />
        <P>
          Das gilt nach dem bisherigen Reglement von 1998. Im neuen Reglement (Gymnasium der Zukunft, ab Eintritt
          2026) ist die Saldo-Regel dieselbe, Zeitpunkte und Folgen sind teils anders geregelt. Der Rechner oben
          kennt beide.
        </P>
      </Part>

      <Part title="Promotionsregeln in anderen Kantonen">
        <Table
          head={["Kanton", "Promoviert wird, wer …", "Grundlage"]}
          rows={[
            ["St.Gallen", "Saldo mindestens 0. Keine Höchstzahl ungenügender Noten.", "Promotionsreglement des Gymnasiums, Art. 2"],
            ["Zürich", "Saldo mindestens 0 und höchstens drei Noten unter 4.", <Ext key="zh" href={ZH}>Promotionsreglement für die Gymnasien, § 9</Ext>],
            ["Bern", "Saldo mindestens 0 und höchstens vier Noten unter 4.", <Ext key="be" href={BE}>Mittelschuldirektionsverordnung, Art. 50</Ext>],
            ["Aargau", "Saldo mindestens 0 und höchstens vier Noten unter 4 (Lehrgang für Leistungssport: drei).", <Ext key="ag" href={AG}>Verordnung über die Promotion und die Maturität am Gymnasium, § 6</Ext>],
            ["Luzern", "Schnitt mindestens 4.00 und höchstens 1.5 Mangelpunkte, oder Schnitt mindestens 4.30 und höchstens 2 Mangelpunkte. Ein Mangelpunkt ist der Abstand einer Note unter 4.", <Ext key="lu" href={LU}>Gymnasialbildungsverordnung, § 33</Ext>],
          ]}
        />
        <P>
          Welche Fächer zählen, wann promoviert wird und welche Ausnahmen gelten, regelt jeder Kanton selbst. Der
          Rechner oben rechnet nach den St.Galler Regeln. Den Saldo kannst du damit auch in Zürich, Bern oder im
          Aargau ausrechnen; die Höchstzahl ungenügender Noten prüfst du dann selbst. Für einen einfachen
          Notendurchschnitt pro Fach gibt es den{" "}
          <Link href={NOTENRECHNER_PATH} className="font-semibold text-brand-dark hover:underline">
            Notenrechner mit Gewichtung
          </Link>
          , für das Ende der Kanti den{" "}
          <Link href={MATURA_PATH} className="font-semibold text-brand-dark hover:underline">
            Matura-Rechner
          </Link>
          .
        </P>
      </Part>

      <Sources>
        Quellen: <Ext href={SG_OLD}>Promotionsreglement des Gymnasiums, Kanton St.Gallen, vom 24. Juni 1998 und vom
        17. Juni 2026 (Handbuch Mittelschulen 3.2.101)</Ext>; Promotionsreglement für die Gymnasien des Kantons Zürich
        (LS 413.251.1); Mittelschuldirektionsverordnung Bern (BSG 433.121.1); Verordnung über die Promotion und die
        Maturität am Gymnasium Aargau (SAR 423.152); Verordnung zum Gesetz über die Gymnasialbildung Luzern (SRL 502).
        Stand Dezember 2026. Angaben ohne Gewähr, es zählt der Entscheid deiner Schule.
      </Sources>
    </Guide>
  );
}
