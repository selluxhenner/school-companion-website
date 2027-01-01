import DownloadCta from "@/components/DownloadCta";
import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import ToolLinks from "@/components/ToolLinks";
import { Guide, Part, P, Formula, Ext } from "@/components/guide/Guide";
import { APP_NAME, NOTENRECHNER_PATH, SITE_URL, ZEUGNIS_PATH } from "@/lib/site";
import Rechner from "./Rechner";

const title = "Zeugnisrechner Schweiz für Schule und Berufsschule";
const description =
  "Berechne deinen Zeugnisdurchschnitt mit Fachnoten oder deinen Modulschnitt mit Prozenten. Sieh, was du für eine 4 noch brauchst. Gratis ohne Login.";
export const metadata: Metadata = {
  title: { absolute: title + " | " + APP_NAME },
  description,
  alternates: { canonical: ZEUGNIS_PATH },
  openGraph: { title, description, url: ZEUGNIS_PATH, siteName: APP_NAME, type: "website", locale: "de_CH" },
  twitter: { card: "summary", title, description },
};
const data = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: title,
  description,
  url: SITE_URL + ZEUGNIS_PATH,
  inLanguage: "de-CH",
  applicationCategory: "EducationApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
};
export default function ZeugnisPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <header className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
        <Link href="/" className="inline-block" aria-label="School Companion Startseite">
          <Logo />
        </Link>
        <h1 className="mt-7 text-3xl font-extrabold tracking-tight sm:text-5xl">Zeugnisrechner Schweiz</h1>
        <p className="mb-4 mt-3 max-w-2xl leading-relaxed">
          Berechne deinen Schnitt aus Fachnoten oder den Modulen deiner Berufsschule. Deine Eingaben bleiben bis zum
          Neuladen im Browser.
        </p>
      </header>
      <main>
        <Rechner />
        <div className="border-t border-line">
          <Guide id="zeugnis-hilfe" title="Welche Noten zählen für den Schnitt?">
            <Part title="Fachnoten in der Primarschule und Sek">
              <P>
                Für den Zeugnisschnitt trägst du pro Fach eine Note ein. Zählt jedes Fach gleich viel, lässt du alle
                Gewichte auf 1. Mit einer 5 in Deutsch, einer 4 in Mathe und einer 4.5 in Englisch ergibt sich folgender
                Schnitt.
              </P>
              <Formula>(5 + 4 + 4.5) / 3 = 4.5</Formula>
              <P>
                Du hast erst einzelne Prüfungsnoten? Berechne im{" "}
                <Link href={NOTENRECHNER_PATH} className="font-semibold text-brand-600 underline">
                  Notenrechner
                </Link>{" "}
                den Schnitt für jedes Fach einzeln. Sonst hätte ein Fach mit acht Tests automatisch doppelt so viel
                Einfluss wie eines mit vier.
              </P>
            </Part>
            <Part title="Modulnoten an der Berufsfachschule">
              <P>
                Ein Beispiel mit frei gewählten Anteilen. Das erste Modul zählt 40 % mit Note 4.5, das zweite 30 % mit
                Note 3.5. Für die restlichen 30 % suchst du die Note, mit der du genau einen Schnitt von 4 erreichst.
              </P>
              <Formula>(4 × 100 − 4.5 × 40 − 3.5 × 30) / 30 ≈ 3.83</Formula>
              <P>
                Auf Hundertstel brauchst du mindestens 3.84, bei Zehntelnoten 3.9. Der Rechner verwendet für das Ziel
                den ungerundeten Schnitt. Übernimm die Anteile aus deinem eigenen Bewertungsplan.
              </P>
            </Part>
            <Part title="Ist das meine Erfahrungsnote für das EFZ oder EBA?">
              <P>
                Der Modulschnitt allein reicht dafür nicht immer aus. Welche Leistungen aus Berufsfachschule, Betrieb
                und überbetrieblichen Kursen zählen, regelt die Bildungsverordnung deines Berufs. Eine Übersicht bietet
                das <Ext href="https://www.berufsbildung.ch/de/lexikon/noten">Lexikon der Berufsbildung</Ext>. Der
                Rechner prüft keine Bestehensregeln des Qualifikationsverfahrens.
              </P>
            </Part>
          </Guide>
        </div>
        <div className="print:hidden"><DownloadCta source="zeugnis" title="Deine Noten immer dabei" text="Behalte deine Noten und die nächsten Prüfungen mit School Companion im Blick." /></div>
        <ToolLinks current={ZEUGNIS_PATH} title="Weitere Tools für die Schule" ground="bg-slate-50" />
      </main>
      <Footer />
    </>
  );
}
