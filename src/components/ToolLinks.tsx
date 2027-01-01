import Link from "next/link";
import { SCALE_PATH, PLUS_PATH, MATURA_PATH, NOTENRECHNER_PATH, PROMOTION_PATH, ZEUGNIS_PATH } from "@/lib/site";

const TOOLS = [
  {
    href: NOTENRECHNER_PATH,
    name: "Notenrechner Schweiz",
    line: "Berechne deinen Notendurchschnitt mit Gewichtung oder rechne Prüfungspunkte in eine Note um.",
  },
  {
    href: ZEUGNIS_PATH,
    name: "Zeugnisrechner",
    line: "Berechne den Schnitt deiner Schulfächer oder gewichte Module der Berufsschule in Prozent.",
  },
  {
    href: SCALE_PATH,
    name: "Notenschlüssel",
    line: "Erstelle eine Notentabelle für deine Prüfung und drucke sie mit der passenden Rundung aus.",
  },
  {
    href: PLUS_PATH,
    name: "Pluspunkterechner",
    line: "Vergleiche Pluspunkte und Minuspunkte und sieh, welche Note deinen Saldo ausgleicht.",
  },
  {
    href: MATURA_PATH,
    name: "Matura-Rechner",
    line: "Maturanote berechnen und sehen, ob du bestehst und was du in den offenen Prüfungen noch brauchst.",
  },
  {
    href: PROMOTION_PATH,
    name: "Promotion-Rechner",
    line: "Saldo am Gymnasium ausrechnen und sehen, ob du promoviert wirst und welche Noten dir fehlen.",
  },
] as const;

export default function ToolLinks({
  current,
  title = "Kostenlose Tools für die Schule",
  ground = "bg-white",
}: {
  current?: string;
  title?: string;
  /** Background, so the section alternates with its neighbours. */
  ground?: "bg-white" | "bg-slate-50";
}) {
  const tools = TOOLS.filter((t) => t.href !== current);
  return (
    <section aria-labelledby="tools-heading" className={ground}>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 id="tools-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">
          Ohne App und ohne Login. Deine Eingaben bleiben auf deinem Gerät.
        </p>
        <ul className="mt-8 border-t border-line">
          {tools.map((t) => (
            <li key={t.href} className="border-b border-line">
              <Link href={t.href} className="group grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <span className="text-lg font-semibold text-brand-600 group-hover:underline">{t.name}</span>
                <span className="leading-relaxed text-slate-600">{t.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
