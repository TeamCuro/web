import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ROUTES = ["about", "help", "security", "receive", "accessibility"];
const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'").replace(/&rsquo;/g, "’");
const read = (r: string) => readFileSync(`.next/server/app/${r}.html`, "utf8");
const title = (h: string) => decode(h.match(/<title>([\s\S]*?)<\/title>/)![1]);
const desc = (h: string) => decode(h.match(/<meta name="description" content="([^"]*)"/)![1]);

test("new pages: title, description, canonical, unique titles", () => {
  const titles = new Set<string>();
  for (const r of ROUTES) {
    const h = read(r);
    assert.ok(title(h).length <= 60, `${r} title ${title(h).length}`);
    assert.ok(desc(h).length <= 160, `${r} description ${desc(h).length}`);
    assert.ok(h.includes(`<link rel="canonical" href="https://www.fidurapay.com/${r}"`), `${r} canonical`);
    titles.add(title(h));
  }
  assert.equal(titles.size, ROUTES.length);
});

test("footer on home: no headings, help and trust links, fact line", () => {
  const h = read("index");
  const f = h.slice(h.indexOf("<footer"), h.indexOf("</footer>"));
  assert.ok(f.length > 0);
  assert.doesNotMatch(f, /<h[1-6]/);
  for (const r of ROUTES.concat([])) assert.match(f, new RegExp(`href="/${r}"`));
  assert.match(f, /Curo Co LLC/);
});

test("sitemap lists new pages with distinct lastmod", () => {
  const x = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
  const mods: string[] = [];
  for (const r of ROUTES) {
    const m = x.match(new RegExp(`<url>\\s*<loc>https://www\\.fidurapay\\.com/${r}</loc>\\s*<lastmod>([^<]+)</lastmod>`));
    assert.ok(m, `${r} in sitemap`);
    mods.push(m[1]);
  }
  assert.equal(new Set(mods).size, ROUTES.length);
});

test("contact links to /help and /security with new text", () => {
  const h = read("contact");
  assert.match(h, /href="\/security#verify-messages"[^>]*>Check here/);
  assert.match(h, /href="\/help"[^>]*>Help (&amp;|&) FAQs/);
});
