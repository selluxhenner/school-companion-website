import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";

const read = (file) => readFileSync(file, "utf8");
const index = read("out/blog/index.html");
const sitemap = read("out/sitemap.xml");
assert.match(read("out/index.html"), /href="\/blog\/"/);
assert.ok(index.includes('rel="canonical" href="https://schoolcompanion.ch/blog/"'));
const files = readdirSync("content/blog").filter((f) => !f.startsWith(".") && f.endsWith(".json"));
assert.ok(files.length);
for (const file of files) {
  const post = JSON.parse(read("content/blog/" + file));
  const path = "/blog/" + post.slug + "/";
  const url = "https://schoolcompanion.ch" + path;
  const html = read("out" + path + "index.html");
  assert.ok(index.includes('href="' + path + '"'), path);
  assert.ok(sitemap.includes("<loc>" + url + "</loc>"), path);
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1);
  const schema = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1] ?? "null",
  );
  assert.equal(schema?.mainEntityOfPage, url);
  assert.equal(schema?.headline, post.title);
  for (const { href } of post.links) {
    if (!href.startsWith("/")) continue;
    const [target, anchor] = href.split("#");
    const page = "out" + target + "index.html";
    assert.ok(existsSync(page), href);
    if (anchor) assert.ok(read(page).includes('id="' + anchor + '"'), href);
  }
}
console.log("Verified blog pages:", files.length);
