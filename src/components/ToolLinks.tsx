import Link from "next/link";
import { MATURA_PATH, NOTENRECHNER_PATH, PROMOTION_PATH } from "@/lib/site";

const TOOLS = [
  {
    href: NOTENRECHNER_PATH,
    name: "Notenrechner",
    line: "Notendurchschnitt mit Gewichtung, gerundete Zeugnisnote, die Note für dein Ziel und Punkte in Noten.",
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

/**
 * The three free browser calculators as a plain list with rule lines. On a calculator page
 * the current one is left out.
 */
export default function ToolLinks({
  current,
  title = "Kostenlose Rechner im Browser",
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
          Ohne App und ohne Login. Deine Noten bleiben auf deinem Gerät.
        </p>
        <ul className="mt-8 border-t border-line">
          {tools.map((t) => (
            <li key={t.href} className="border-b border-line">
              <Link href={t.href} className="group grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <span className="text-lg font-semibold text-brand-dark group-hover:underline">{t.name}</span>
                <span className="leading-relaxed text-slate-600">{t.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
