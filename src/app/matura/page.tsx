import type { Metadata } from "next";
import Link from "next/link";
import MaturaRechner from "@/components/matura/MaturaRechner";
import MaturaRules from "@/components/matura/MaturaRules";
import MaturaGuide from "@/components/matura/MaturaGuide";
import ToolLinks from "@/components/ToolLinks";
import Faq from "@/components/Faq";
import DownloadCta from "@/components/DownloadCta";
import TrackedLink from "@/components/TrackedLink";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import {
  APP_NAME,
  MATURA_DESCRIPTION,
  MATURA_FAQS,
  MATURA_PATH,
  MATURA_TITLE,
  PROMOTION_PATH,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${MATURA_TITLE} | ${APP_NAME}` },
  description: MATURA_DESCRIPTION,
  alternates: { canonical: MATURA_PATH },
  openGraph: {
    type: "website",
    locale: "de_CH",
    siteName: APP_NAME,
    title: MATURA_TITLE,
    description: MATURA_DESCRIPTION,
    url: MATURA_PATH,
    images: [{ url: `${MATURA_PATH}og.png`, width: 1200, height: 630, alt: "Bestehst du die Matura? Kostenloser Matura-Rechner" }],
  },
  twitter: { card: "summary_large_image", title: MATURA_TITLE, description: MATURA_DESCRIPTION, images: [`${MATURA_PATH}og.png`] },
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Matura-Rechner",
  alternateName: "Matura Notenrechner",
  description: MATURA_DESCRIPTION,
  url: `${SITE_URL}${MATURA_PATH}`,
  applicationCategory: "EducationApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  inLanguage: "de-CH",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
  author: { "@type": "Organization", name: APP_NAME, url: SITE_URL },
  areaServed: { "@type": "AdministrativeArea", name: "Kanton St.Gallen" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MATURA_FAQS.map((faq) => ({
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
    { "@type": "ListItem", position: 2, name: "Matura-Rechner", item: `${SITE_URL}${MATURA_PATH}` },
  ],
};

export default function MaturaPage() {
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
          <TrackedLink href="/#download-heading" event="header_app_click" data={{ page: "matura" }} className="-m-3 p-3 text-sm font-semibold text-brand-dark hover:underline">
            Zur App
          </TrackedLink>
        </div>
        {/* Kept short on a phone, so the first grade fields are on the first screen. */}
        <div className="mx-auto max-w-6xl px-5 pb-5 pt-6 sm:px-6 sm:pb-12 sm:pt-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4px] text-ink-3">
            Kantonsschule Wil · Kanton St.Gallen · Bestehensnormen
          </p>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight sm:mt-3 sm:text-6xl">Matura-Rechner</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-2 sm:mt-4 sm:text-lg">
            Bestehst du die Matura? Trag deine Noten ein, der Rechner berechnet deine Maturanoten und zeigt dir, wo du
            stehst und was du in den offenen Prüfungen noch brauchst. Nichts wird hochgeladen, alles bleibt auf deinem
            Gerät.
          </p>
          <p className="mt-3 max-w-xl text-sm text-ink-2">
            Geht es um die Promotion statt um die Matura?{" "}
            <Link href={PROMOTION_PATH} className="font-semibold text-brand-dark underline-offset-2 hover:underline">
              Zum Promotion-Rechner.
            </Link>
          </p>
        </div>
      </header>

      <main className="bg-ground">
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-4 sm:px-6 sm:py-10">
          <MaturaRechner rules={<MaturaRules />} />
        </div>

        <MaturaGuide />

        <DownloadCta
          source="matura"
          title="Verfolge das über zwei Jahre statt nur heute."
          text="In der App kommen die Erfahrungsnoten aus deinen Semestern, die Prognose aktualisiert sich nach jeder Prüfung, und du bekommst Bescheid, wenn das Ergebnis kippt. Kostenlos, kein Abo."
        />

        <Faq items={MATURA_FAQS} />

        <ToolLinks current={MATURA_PATH} title="Weitere Tools für die Schule" />
      </main>
      <Footer />
    </>
  );
}
