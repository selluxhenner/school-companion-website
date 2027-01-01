import Link from "next/link";
import { Ext, Formula, Guide, List, P, Part, Sources, Table } from "@/components/guide/Guide";
import { SCALE_PATH, MATURA_PATH, PROMOTION_PATH } from "@/lib/site";

const SG_MSV = "https://www.gesetzessammlung.sg.ch/app/de/texts_of_law/215.11";
const ZH = "https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-413_251_1-1998_03_10-2011_08_22-117.html";
const AG = "https://gesetzessammlungen.ag.ch/app/de/texts_of_law/423.152";
const MAV = "https://www.fedlex.admin.ch/eli/cc/2023/373/de";

export default function NotenGuide() {
  return (
    <Guide id="guide-heading" title="So berechnest du deinen Notendurchschnitt">
      <Part title="Durchschnitt ohne und mit Gewichtung">
        <P>
          Ohne Gewichtung zählst du alle Noten zusammen und teilst durch ihre Anzahl. Aus 4.5, 5 und 3.5 wird
          13 / 3 = 4.33.
        </P>
        <P>
          Zählen Prüfungen unterschiedlich viel, multiplizierst du jede Note mit ihrem Gewicht und teilst durch die
          Summe der Gewichte. Eine Semesterprüfung zählt doppelt und ergibt eine 5, dazu kommen zwei Tests mit 4 und
          4.5:
        </P>
        <Formula>(5 × 2 + 4 + 4.5) / (2 + 1 + 1) = 18.5 / 4 = 4.625</Formula>
        <P>
          Auf der Schweizer Skala ist 6 die beste und 1 die schlechteste Note. Ab 4 ist eine Leistung genügend, unter
          4 ungenügend (zum Beispiel Art. 26 MAV für die Matura).
        </P>
      </Part>

      <Part title="Welche Note brauche ich an der nächsten Prüfung?">
        <Formula>
          benötigte Note = (Zielschnitt × alle Gewichte inkl. nächster Prüfung − Summe der gewichteten Noten) / Gewicht
          der nächsten Prüfung
        </Formula>
        <P>
          Du hast eine 3.5 und eine 4 und willst auf einen Schnitt von 4. Zählt die nächste Prüfung gleich viel,
          brauchst du (4 × 3 − 7.5) / 1 = 4.5. Zählt sie doppelt, reicht eine 4.25, denn (4 × 4 − 7.5) / 2 = 4.25.
        </P>
        <P>
          Geht es um die gerundete Zeugnisnote, reicht für eine 4 oft schon ein Schnitt von 3.75. Im Rechner stellst
          du das mit dem Häkchen unter dem Zielschnitt ein. Liegt das Ergebnis über 6, schaffst du das Ziel mit einer
          einzigen Prüfung nicht mehr.
        </P>
      </Part>

      <Part title="Punkte in eine Note umrechnen">
        <Formula>Note = erreichte Punkte / maximale Punkte × 5 + 1</Formula>
        <P>
          Mit 36 von 48 Punkten ergibt das 36 / 48 × 5 + 1 = 4.75. Bei dieser linearen Formel gibt es für 0 Punkte
          eine 1, für alle Punkte eine 6, und die 4 liegt genau bei 60 Prozent. Sie ist weit verbreitet, aber keine
          schweizweite Vorschrift. Manche Lehrpersonen arbeiten mit einem Knick bei der 4: Die Skala ist dann unter
          und über der 4 unterschiedlich steil. Welche Skala gilt, muss dir deine Lehrperson sagen können.
        </P>
      </Part>

      <Part title="Wie viele Punkte brauche ich für eine 4?">
        <P>
          Bei einer Prüfung mit 50 Punkten ergibt jeder Punkt eine Zehntelnote mehr.
          Die Tabelle zeigt, wie die Rundung bei der linearen Skala den Unterschied machen kann.
          Genau in der Mitte runden wir auf.
        </P>
        <Table
          head={["Von 50 Punkten", "Ungerundet", "Auf halbe Noten"]}
          numeric={[0, 1, 2]}
          rows={[27, 27.5, 28, 30, 35, 40, 45, 50].map((points) => {
            const grade = 1 + points / 10;
            return [points, grade.toFixed(2), (Math.round(grade * 2) / 2).toFixed(1)];
          })}
        />
        <P>
          Bei 27.5 Punkten erreichst du genau 3.75. Zählt deine Lehrperson nur ganze Punkte,
          brauchst du für die gerundete 4 mindestens 28. Mit einem anderen Maximum kannst du die Grenze
          im <a className="font-semibold text-brand-600 underline" href="#punkte">Punkterechner</a> bestimmen.
        </P>
      </Part>

      <P>
        Alle Punktebereiche für deine Prüfung findest du im{" "}
        <Link href={SCALE_PATH} className="font-semibold text-brand-600 underline">Notenschlüssel zum Ausdrucken</Link>.
      </P>
      <Part title="Wie die Zeugnisnote gerundet wird">
        <P>
          Im Zeugnis stehen in der Regel ganze und halbe Noten, bei einzelnen Prüfungen oft auch Zehntel. Liegt ein
          Durchschnitt genau auf einem Viertel, wird dort, wo es geregelt ist, aufgerundet:
        </P>
        <List
          items={[
            <>Kanton St.Gallen, Mittelschulen: Im Zeugnis sind ganze und halbe Noten zulässig (<Ext href={SG_MSV}>Art. 14 Mittelschulverordnung</Ext>). Ergibt eine Promotionsnote einen Viertel, wird aufgerundet (Verwaltungsgericht St.Gallen, B 2012/89).</>,
            <>Kanton Zürich, Gymnasien: Ein gewichtetes Mittel, das einen Viertel ergibt, wird auf die nächste ganze oder halbe Note aufgerundet. So steht es für das zusammengesetzte Schwerpunktfach Philosophie/Pädagogik/Psychologie (<Ext href={ZH}>§ 3 Abs. 4 Promotionsreglement</Ext>).</>,
            <>Kanton Aargau, Gymnasium: Maturanoten werden auf halbe oder ganze Noten gerundet, ein exakter Viertel nach oben (<Ext href={AG}>§ 23 Abs. 5</Ext>).</>,
          ]}
        />
        <P>
          Wie deine Lehrperson aus den Einzelnoten die Zeugnisnote bildet, ob gewichtet und wie gerundet, regeln
          Kanton und Schule. Die gerundete Note im Rechner ist eine Orientierung.
        </P>
      </Part>

      <Part title="Matura und Promotion rechnen anders">
        <P>
          Bei der Promotion am St. Galler Gymnasium zählt der Notensaldo. Eine 3.5 kostet einen ganzen Punkt, eine 4.5 gleicht einen halben Punkt aus. Für die jeweiligen Regeln gibt es den{" "}
          <Link href={MATURA_PATH} className="font-semibold text-brand-600 hover:underline">
            Matura-Rechner
          </Link>{" "}
          und den{" "}
          <Link href={PROMOTION_PATH} className="font-semibold text-brand-600 hover:underline">
            Promotion-Rechner
          </Link>
          .
        </P>
      </Part>

      <Sources>
        Quellen: <Ext href={MAV}>Maturitätsanerkennungsverordnung (MAV), SR 413.11</Ext>, Art. 26; Mittelschulverordnung
        St.Gallen (sGS 215.11), Art. 14; Verwaltungsgericht St.Gallen, Urteil B 2012/89 vom 24. Januar 2013;
        Promotionsreglement für die Gymnasien des Kantons Zürich (LS 413.251.1), § 3; Verordnung über die Promotion und
        die Maturität am Gymnasium Aargau (SAR 423.152), § 23. Stand Dezember 2026.
      </Sources>
    </Guide>
  );
}
