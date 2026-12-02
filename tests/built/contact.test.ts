import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/contact.html", "utf8");
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const plain = text(html);

function field(tag: string, name: string): string {
  const m = html.match(new RegExp(`<${tag}\\b[^>]*\\bname="${name}"[^>]*>`));
  assert.ok(m, `${tag} ${name} present`);
  return m[0];
}

test("four required fields carry required, aria-required and a visible marker", () => {
  const fields: [string, string][] = [
    ["input", "name"],
    ["input", "email"],
    ["select", "topic"],
    ["textarea", "message"],
  ];
  for (const [tag, name] of fields) {
    const el = field(tag, name);
    assert.match(el, /\brequired=""/, `${name} required`);
    assert.match(el, /aria-required="true"/, `${name} aria-required`);
    const id = el.match(/\bid="([^"]+)"/)![1];
    const label = html.match(new RegExp(`<label[^>]*for="${id.replace(/[:]/g, "\\$&")}"[^>]*>([\\s\\S]*?)</label>`));
    assert.ok(label, `${name} label`);
    assert.match(text(label[1]), /Required$/, `${name} Required marker`);
  }
});

test("message textarea has rows >= 4, minLength and helper text", () => {
  const el = field("textarea", "message");
  assert.ok(Number(el.match(/\brows="(\d+)"/)?.[1]) >= 4);
  assert.match(el, /minLength="10"/);
  assert.match(el, /aria-describedby="/);
  assert.match(plain, /At least 10 characters\. The more detail, the faster we can help\./);
});

test("topic options use 'and'", () => {
  for (const t of ["General question", "Billing and payments", "Accessibility help"]) {
    assert.ok(html.includes(`>${t}</option>`), t);
  }
  const sel = html.match(/<select\b[\s\S]*?<\/select>/)?.[0] ?? "";
  assert.ok(sel && !sel.includes("&amp;"), "no ampersand in options");
});

test("verification line links to /security", () => {
  assert.match(html, /<a [^>]*href="\/security#verify-messages"[^>]*>Here(?:&#x27;|&#39;|'|’)s how to check<\/a>/);
  assert.match(plain, /We will never ask for your password or verification code\./);
});

test("three support promises appear", () => {
  assert.match(plain, /A real person answers\./);
  assert.match(plain, /We reply within one business day\./);
  assert.match(plain, /Accessibility help \(choose it as your topic\)/);
});

test("home and seniors say A real person answers", () => {
  for (const f of ["index", "seniors"]) {
    const page = readFileSync(`.next/server/app/${f}.html`, "utf8");
    const main = page.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "";
    assert.ok(main, `${f} main present`);
    const t = text(main);
    assert.match(t, /A real person answers/, f);
  }
});
