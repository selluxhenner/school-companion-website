import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, articlePath, formatDate } from "@/lib/blog";
import { APP_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

async function articleFor({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const a = await articleFor(props);
  const url = articlePath(a);
  const meta = { title: a.title, description: a.description, images: ["/og.png"] };
  return {
    ...meta,
    title: { absolute: a.title + " | " + APP_NAME },
    alternates: { canonical: url },
    openGraph: { ...meta, url, type: "article", publishedTime: a.published, locale: "de_CH" },
    twitter: { ...meta, card: "summary_large_image" },
  };
}

export default async function Post(props: Props) {
  const a = await articleFor(props);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    inLanguage: "de-CH",
    mainEntityOfPage: SITE_URL + articlePath(a),
    image: SITE_URL + "/og.png",
    author: { "@type": "Organization", name: APP_NAME, url: SITE_URL },
  };
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">{a.title}</h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed">{a.intro}</p>
      <div className="mt-12 grid gap-10 border-t border-line-2 pt-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="Im Artikel" className="hidden lg:block">
          <ol className="sticky top-8 space-y-4">
            {a.sections.map((s, i) => (
              <li key={i}>
                <a className="text-sm font-medium text-brand-600 hover:underline" href={"#teil-" + i}>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 max-w-2xl space-y-12">
          {a.sections.map((s, i) => (
            <section key={i} id={"teil-" + i} className="scroll-mt-8 space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{s.heading}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-lg leading-8">
                  {p}
                </p>
              ))}
              {s.rows && (
                <table aria-label={s.heading} className="w-full text-left text-base leading-6">
                  <tbody>
                    {s.rows.map(([label, detail], j) => (
                      <tr key={j} className="border-b border-line-2 align-top">
                        <th
                          scope="row"
                          className="w-1/3 bg-brand-soft px-3 py-4 font-semibold text-brand-600"
                        >
                          {label}
                        </th>
                        <td className="py-4 pl-4">{detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          ))}
          <footer className="border-t border-line-2 pt-6">
            <h2 className="text-xl font-bold">Weiterführende Links</h2>
            <ul className="mt-3 space-y-2">
              {a.links.map((l) => (
                <li key={l.href}>
                  <a className="font-semibold text-brand-600 underline underline-offset-4" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-slate-600">
              {APP_NAME}, <time dateTime={a.published}>{formatDate(a.published)}</time>
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
}
