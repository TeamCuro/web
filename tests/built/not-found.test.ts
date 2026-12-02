import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SUPPORT_PHONE } from "../../lib/contact.ts";

const html = readFileSync(".next/server/app/_not-found.html", "utf8");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

test("title, noindex, no canonical", () => {
  assert.match(html, /<title>Page not found \| Fidura<\/title>/);
  assert.match(html, /<meta name="robots" content="noindex/);
  assert.doesNotMatch(html, /rel="canonical"/);
});

test("single h1", () => {
  const h1s = html.match(/<h1\b[\s\S]*?<\/h1>/g) ?? [];
  assert.equal(h1s.length, 1);
  assert.equal(text(h1s[0]).replace("&#x27;", "'"), "We can't find that page");
});

test("helpful links and phone", () => {
  for (const r of ["/", "/caregivers", "/seniors", "/pricing", "/contact"]) {
    assert.ok(main.includes(`href="${r}"`), r);
  }
  assert.ok(main.includes(`href="${SUPPORT_PHONE.href}"`));
});
