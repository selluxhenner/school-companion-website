import DownloadCta from "@/components/DownloadCta";
import type { Metadata } from "next";
import Link from "next/link";
import Logo from "./Logo";
import Footer from "./Footer";
import ToolLinks from "./ToolLinks";
import { APP_NAME, SITE_URL } from "@/lib/site";

type Tool = { path: string; title: string; description: string; name: string };
export function scoreMetadata({ path, title, description }: Tool): Metadata {
  return {
    title: { absolute: title + " | " + APP_NAME },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: APP_NAME, locale: "de_CH" },
    twitter: { card: "summary", title, description },
  };
}

export default function ScorePage({ tool, children }: { tool: Tool; children: React.ReactNode }) {
  const { name, description, path } = tool;
  const url = SITE_URL + path;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        description,
        url,
        inLanguage: "de-CH",
        applicationCategory: "EducationApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: APP_NAME, item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 print:hidden">
        <Link href="/" className="inline-block" aria-label="School Companion Startseite">
          <Logo />
        </Link>
      </header>
      <main className="mx-auto max-w-5xl px-4 sm:px-6 [&_input]:caret-brand-600 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-brand-600 [&_a]:underline-offset-4 selection:bg-brand-soft">
        <h1 className="mt-7 text-[clamp(1.6rem,6.6vw,3rem)] font-extrabold leading-tight tracking-tight">{name}</h1>
        {children}
      </main>
      <div className="print:hidden">
        <div className="print:hidden"><DownloadCta source={path === "/notenschluessel/" ? "notenschluessel" : "pluspunkterechner"} title="Deine Noten immer dabei" text="Behalte deine Noten und die nächsten Prüfungen mit School Companion im Blick." /></div>
        <ToolLinks current={path} ground="bg-slate-50" title="Weitere Tools für die Schule" />
        <Footer />
      </div>
    </>
  );
}
