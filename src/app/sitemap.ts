import { articles, articlePath } from "@/lib/blog";
import type { MetadataRoute } from "next";
import { SCALE_PATH, PLUS_PATH, MATURA_PATH, NOTENRECHNER_PATH, PROMOTION_PATH, SITE_URL, ZEUGNIS_PATH } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL + "/blog/", lastModified: articles[0]?.published },
    ...articles.map(a => ({ url: SITE_URL + articlePath(a), lastModified: a.published })),
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}${MATURA_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}${PROMOTION_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}${NOTENRECHNER_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}${SCALE_PATH}`, lastModified },
    { url: `${SITE_URL}${PLUS_PATH}`, lastModified },
    { url: `${SITE_URL}${ZEUGNIS_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/support/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/feedback/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/delete-account/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
