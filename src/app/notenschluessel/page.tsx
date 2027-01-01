import Link from "next/link";
import ScorePage, { scoreMetadata } from "@/components/ScorePage";
import { NOTENRECHNER_PATH, SCALE_PATH } from "@/lib/site";
import Scale from "./Scale";

const tool = {
  path: SCALE_PATH,
  name: "Notenschlüssel Schweiz",
  title: "Notenschlüssel Schweiz – Notenskala von 1 bis 6",
  description:
    "Erstelle eine Notentabelle für deine Prüfung. Wähle die Maximalpunktzahl, die Grenze für die 4 und die Rundung. Gratis als PDF drucken.",
};
export const metadata = scoreMetadata(tool);

export default function Page() {
  return (
    <ScorePage tool={tool}>
      <p className="mt-3 max-w-2xl leading-relaxed print:hidden">
        Wie viele Punkte brauchst du für eine 4 oder eine 5? Gib das Punktemaximum ein und lies deine Note direkt in der
        Tabelle ab.
      </p>
      <Scale />
      <section className="my-12 max-w-2xl space-y-4 leading-relaxed print:hidden">
        <h2 className="text-2xl font-bold">Wie entsteht die Schweizer Notenskala?</h2>
        <p>
          Bei einer linearen Skala rechnest du mit der Formel{" "}
          <strong>Note = 1 + 5 × erreichte Punkte / maximale Punkte</strong>. So ergeben 36 von 50 Punkten eine 4.6. Auf
          halbe Noten gerundet ist das eine 4.5.
        </p>
        <h3 className="pt-4 text-xl font-bold">Warum reichen manchmal 28 von 50 Punkten für eine 4?</h3>
        <p>
          Bei 60 % liegt die ungerundete 4 bei 30 Punkten. Mit 28 Punkten erreichst du 3.8. Auf die nächste halbe Note
          gerundet wird daraus eine 4. Bei 27 Punkten wären es 3.7 und gerundet 3.5.
        </p>
        <h3 className="pt-4 text-xl font-bold">Was gilt bei einer anderen Grenze?</h3>
        <p>
          Wenn du die Grenze verschiebst, verbindet der Rechner die Noten 1, 4 und 6 mit zwei geraden Linien. Bei 50 %
          ergeben beispielsweise 25 von 50 Punkten eine 4. Die Skala deiner Lehrperson kann abweichen.
        </p>
        <p>
          Ein Beispiel für die lineare Formel findest du in der{" "}
          <a
            className="font-semibold text-brand-600 underline"
            href="https://www.sbfi.admin.ch/dam/de/sd-web/EyHvfGwIxjKm/wegleitung-la_d.pdf#page=10"
          >
            Wegleitung des SBFI auf Seite 10
          </a>
          . Für den Schnitt aus mehreren Prüfungen nutze den{" "}
          <Link className="font-semibold text-brand-600 underline" href={NOTENRECHNER_PATH}>
            Notenrechner mit Gewichtung
          </Link>
          .
        </p>
      </section>
    </ScorePage>
  );
}
