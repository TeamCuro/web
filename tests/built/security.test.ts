import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SECURITY_LINE } from "../../lib/trust.ts";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "../../lib/contact.ts";

const html = readFileSync(".next/server/app/security.html", "utf8");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const plain = text(html);
const IDS = ["who-holds-your-money", "account-number", "qr-code", "identity", "never-ask", "verify-messages", "report-fraud"];

test("title and single h1", () => {
  assert.match(html, /<title>How Fidura Keeps Your Money Safe \| Fidura<\/title>/);
  const h1s = html.match(/<h1\b[\s\S]*?<\/h1>/g) ?? [];
  assert.equal(h1s.length, 1);
  assert.equal(text(h1s[0]), "How Fidura keeps money safe");
});

test("seven section ids and on-this-page nav links to each", () => {
  assert.match(html, /<nav[^>]*aria-label="On this page"/);
  for (const id of IDS) {
    assert.match(html, new RegExp(`<section[^>]*\\bid="${id}"`), `section ${id}`);
    assert.ok(html.includes(`href="#${id}"`), `nav ${id}`);
  }
});

test("key copy", () => {
  assert.match(plain, /Fidura is not a bank/);
  assert.match(plain, /Stripe/);
  assert.match(plain, /fidurapay\.com/);
  assert.ok(plain.includes(SECURITY_LINE));
});

test("phone and support email links", () => {
  assert.ok(main.includes(`href="${SUPPORT_PHONE.href}"`));
  assert.ok(main.includes(`href="${SUPPORT_EMAIL.href}"`));
});

test("footer links to /security", () => {
  assert.match(html, /<footer[\s\S]*href="\/security"/);
});
