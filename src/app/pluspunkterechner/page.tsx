import Link from "next/link";
import ScorePage, { scoreMetadata } from "@/components/ScorePage";
import { PLUS_PATH, PROMOTION_PATH, ZEUGNIS_PATH } from "@/lib/site";
import Plus from "./Plus";

const tool = {
  path: PLUS_PATH,
  name: "Pluspunkterechner",
  title: "Pluspunkterechner Schweiz für Plus- und Minuspunkte",
  description:
    "Berechne Pluspunkte, Minuspunkte und deinen Notensaldo an der Kanti. Vergleiche einfachen und doppelten Abzug und sieh, wie viel dir zum Ausgleich fehlt.",
};
export const metadata = scoreMetadata(tool);
export default function Page() {
  return (
    <ScorePage tool={tool}>
      <p className="mt-3 max-w-2xl leading-relaxed">
        Reichen deine Pluspunkte zum Ausgleich? Trag pro Fach die zählende Zeugnisnote ein. Die 4 ist neutral, die
        Fächer zählen gleich viel.
      </p>
      <Plus />
      <section className="my-12 max-w-2xl space-y-4 leading-relaxed">
        <h2 className="text-2xl font-bold">Wie berechne ich Pluspunkte und Minuspunkte?</h2>
        <p>
          Zieh von jeder Note die 4 ab. Eine 5 bringt einen Pluspunkt, eine 4.5 einen halben. Bei doppeltem Abzug kostet
          dich eine 3.5 einen ganzen Punkt. Mit diesen drei Noten bleiben dir 0.5 Pluspunkte.
        </p>
        <h3 className="pt-4 text-xl font-bold">Welche Note gleicht eine 3 aus?</h3>
        <p>
          Bei doppeltem Abzug fehlen dir zwei Punkte. Eine 6, zwei Fünfer oder vier Noten von 4.5 gleichen sie aus. Bei
          einfachem Abzug reicht eine 5.
        </p>
        <h3 className="pt-4 text-xl font-bold">Bedeutet ein Saldo von null, dass ich promoviert werde?</h3>
        <p>
          Null bedeutet, dass sich Plus und Minus ausgleichen. Je nach Schule zählen bestimmte Fächer, die Anzahl
          ungenügender Noten oder weitere Bedingungen. Der doppelte Abzug orientiert sich an{" "}
          <a
            className="font-semibold text-brand-600 underline"
            href="https://www.sg.ch/content/dam/sgch/bildung-sport/mittelschule/handbuch-ms/3-2-promotion/3.2.101%20Promotionsreglement%20des%20Gymnasiums.pdf#page=1"
          >
            Art. 2 des St. Galler Promotionsreglements
          </a>
          .
        </p>
        <p>
          Für die Fächerauswahl nach Schuljahr nutze den{" "}
          <Link className="font-semibold text-brand-600 underline" href={PROMOTION_PATH}>
            Promotionsrechner für St. Gallen
          </Link>
          . Den gewichteten Schnitt für Schule oder Berufsschule findest du im{" "}
          <Link href={ZEUGNIS_PATH} className="font-semibold text-brand-600 underline">
            Zeugnisrechner
          </Link>
          .
        </p>
      </section>
    </ScorePage>
  );
}
