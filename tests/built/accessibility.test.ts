import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "../../lib/contact.ts";

const html = readFileSync(".next/server/app/accessibility.html", "utf8");
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const plain = text(html);

test("title and single h1", () => {
  assert.match(html, /<title>Accessibility Statement \| Fidura<\/title>/);
  const h1s = html.match(/<h1\b[\s\S]*?<\/h1>/g) ?? [];
  assert.equal(h1s.length, 1);
  assert.equal(text(h1s[0]), "Accessibility statement");
});

test("target and last reviewed", () => {
  assert.match(plain, /WCAG\) 2\.2/);
  assert.match(plain, /level AA/);
  assert.match(plain, /Last reviewed/);
  assert.match(html, /<time datetime="2026-12-02"/i); // prerender emits dateTime; HTML attrs are case-insensitive
});

test("help contacts", () => {
  assert.ok(html.includes(`href="${SUPPORT_PHONE.href}"`));
  assert.ok(html.includes(SUPPORT_EMAIL.address));
  assert.ok(html.includes('href="/contact"'));
  assert.match(plain, /Accessibility help/);
  assert.ok(plain.includes("We reply within one business day."));
});

test("contact form still offers the Accessibility help topic", () => {
  const contact = readFileSync(".next/server/app/contact.html", "utf8");
  assert.ok(contact.includes(">Accessibility help</option>"));
});
