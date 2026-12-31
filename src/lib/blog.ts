import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; rows?: [string, string][] }[];
  links: { label: string; href: string }[];
};

const text = (value: unknown) => typeof value === "string" && value.trim().length > 0;
const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function valid(value: unknown): value is Article {
  return (
    record(value) &&
    typeof value.slug === "string" &&
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.slug) &&
    [value.title, value.description, value.intro].every(text) &&
    typeof value.published === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.published) &&
    new Date(value.published).toISOString().slice(0, 10) === value.published &&
    Array.isArray(value.sections) &&
    value.sections.length > 0 &&
    value.sections.every(
      (s) =>
        record(s) &&
        text(s.heading) &&
        Array.isArray(s.paragraphs) &&
        s.paragraphs.length > 0 &&
        s.paragraphs.every(text) &&
        (s.rows === undefined ||
          (Array.isArray(s.rows) &&
            s.rows.every((row) => Array.isArray(row) && row.length === 2 && row.every(text)))),
    ) &&
    Array.isArray(value.links) &&
    value.links.length > 0 &&
    value.links.every(
      (link) =>
        record(link) &&
        text(link.label) &&
        typeof link.href === "string" &&
        /^(?:\/(?:[a-z0-9-]+\/)*(?:#[a-z0-9-]+)?|https:\/\/[a-z0-9.-]+\/\S*)$/.test(link.href),
    )
  );
}

const directory = join(process.cwd(), "content/blog");
export const articles = readdirSync(directory)
  .filter((name) => name.endsWith(".json") && !name.startsWith("."))
  .map((name) => {
    const data: unknown = JSON.parse(readFileSync(join(directory, name), "utf8"));
    if (!valid(data) || name !== data.slug + ".json") throw Error("Invalid blog article: " + name);
    return data;
  })
  .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));

export const articlePath = (a: Article) => "/blog/" + a.slug + "/";
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("de-CH", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
