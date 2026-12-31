import type { Metadata } from "next";
import Link from "next/link";
import { articles, articlePath, formatDate } from "@/lib/blog";

const title = "Schule planen mit School Companion";
const description =
  "Artikel für Schülerinnen und Schüler in der Schweiz mit Beispielen zum Nachrechnen und Plänen für die nächste Prüfungswoche.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog/" },
  openGraph: { title, description, url: "/blog/", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function Blog() {
  return (
    <>
      <h1 className="mb-12 max-w-xl text-4xl font-bold tracking-tight sm:text-6xl">
        Schule planen mit School Companion
      </h1>
      <ul>
        {articles.map((a) => (
          <li key={a.slug} className="border-t border-line-2 py-8">
            <Link href={articlePath(a)} className="group grid gap-3 sm:grid-cols-[12rem_1fr]">
              <time className="text-sm text-slate-600 sm:pt-1" dateTime={a.published}>
                {formatDate(a.published)}
              </time>
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-brand-600 underline-offset-4 group-hover:underline sm:text-3xl">
                  {a.title}
                </h2>
                <p className="mt-3 text-lg leading-relaxed">{a.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
