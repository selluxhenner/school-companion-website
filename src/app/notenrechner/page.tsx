import type { Metadata } from "next";
import Link from "next/link";
import NotenRechner from "@/components/notenrechner/NotenRechner";
import NotenGuide from "@/components/notenrechner/NotenGuide";
import ToolLinks from "@/components/ToolLinks";
import Faq from "@/components/Faq";
import DownloadCta from "@/components/DownloadCta";
import TrackedLink from "@/components/TrackedLink";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import {
  APP_NAME,
  NOTENRECHNER_DESCRIPTION,
  NOTENRECHNER_FAQS,
  NOTENRECHNER_PATH,
  NOTENRECHNER_TITLE,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${NOTENRECHNER_TITLE} | ${APP_NAME}` },
  description: NOTENRECHNER_DESCRIPTION,
  alternates: { canonical: NOTENRECHNER_PATH },
  openGraph: {
    type: "website",
    locale: "de_CH",
    siteName: APP_NAME,
    title: NOTENRECHNER_TITLE,
    description: NOTENRECHNER_DESCRIPTION,
    url: NOTENRECHNER_PATH,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${APP_NAME} app preview` }],
  },
  twitter: { card: "summary_large_image", title: NOTENRECHNER_TITLE, description: NOTENRECHNER_DESCRIPTION, images: ["/og.png"] },
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Notenrechner",
  alternateName: "Notendurchschnitt-Rechner Schweiz",
  description: NOTENRECHNER_DESCRIPTION,
  url: `${SITE_URL}${NOTENRECHNER_PATH}`,
  applicationCategory: "EducationApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  inLanguage: "de-CH",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
  author: { "@type": "Organization", name: APP_NAME, url: SITE_URL },
  areaServed: { "@type": "Country", name: "Schweiz" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: NOTENRECHNER_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: APP_NAME, item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Notenrechner", item: `${SITE_URL}${NOTENRECHNER_PATH}` },
  ],
};

export default function NotenrechnerPage() {
  return (
    <>
      {[appJsonLd, faqJsonLd, breadcrumbJsonLd].map((jsonLd, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      ))}

      <header className="bg-gradient-to-b from-brand-soft to-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 sm:px-6">
          <Link href="/" aria-label={`${APP_NAME} – Startseite`}>
            <Logo />
          </Link>
          <TrackedLink href="/#download-heading" event="header_app_click" data={{ page: "notenrechner" }} className="-m-3 p-3 text-sm font-semibold text-brand-dark hover:underline">
            Zur App
          </TrackedLink>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-5 pt-6 sm:px-6 sm:pb-12 sm:pt-14">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Notenrechner: Notendurchschnitt berechnen
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-2 sm:mt-4 sm:text-lg">
            Für die Schweizer Notenskala von 1 bis 6. Trag deine Noten mit Gewichtung ein und sieh deinen Durchschnitt,
            die gerundete Zeugnisnote und welche Note du an der nächsten Prüfung brauchst. Nichts wird hochgeladen.
          </p>
        </div>
      </header>

      <main className="bg-ground">
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-4 sm:px-6 sm:py-10">
          <NotenRechner />
        </div>

        <NotenGuide />

        <DownloadCta
          source="notenrechner"
          title="Deine Noten das ganze Semester im Blick."
          text="In der App trägst du jede Prüfung einmal ein. Der Durchschnitt pro Fach und dein Notenziel sind dann immer aktuell. Kostenlos, kein Abo."
        />

        <Faq items={NOTENRECHNER_FAQS} />

        <ToolLinks current={NOTENRECHNER_PATH} title="Weitere Rechner" />
      </main>
      <Footer />
    </>
  );
}
