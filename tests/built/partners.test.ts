import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/partners.html", "utf8");
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const plain = text(html);

test("hero H1 and subhead", () => {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
  assert.equal(text(h1), "A referral program for elder law attorneys, CPAs, and community banks");
  assert.match(plain, /Protect the clients who trust you, and grow the relationship while you do it\./);
  assert.match(html, /<a [^>]*href="#partners-get"[^>]*>\s*See what partners get/);
});

test("banned phrases are absent", () => {
  for (const phrase of ["certified", "fraud-protected", "fraction of the time"]) {
    assert.ok(!plain.toLowerCase().includes(phrase), phrase);
  }
});

test("bank track and credibility copy", () => {
  assert.match(plain, /Payouts settle by bank transfer to the account your member chooses\./);
  assert.match(plain, /Every transfer comes with an exportable record for the annual accounting\./);
  assert.match(plain, /Payments processed by Stripe/);
  const items = html.match(/<ul class="cred-list">([\s\S]*?)<\/ul>/)?.[1] ?? "";
  assert.equal([...items.matchAll(/<li>/g)].length, 5);
});

test("Become a partner is a real link to the inline form", () => {
  assert.match(html, /<a [^>]*href="#partner-form"[^>]*>\s*Become a partner/);
  assert.equal([...html.matchAll(/id="partner-form"/g)].length, 1);
  assert.doesNotMatch(html, /<button[^>]*>\s*Become a partner/);
});

test("partner form fields are required and selects exist", () => {
  const form = html.match(/<form class="partner-form"[\s\S]*?<\/form>/)?.[0] ?? "";
  assert.ok(form, "form present");
  for (const name of ["name", "company", "role", "state", "email", "phone", "tos"]) {
    const tag = form.match(new RegExp(`<(?:input|select)[^>]*name="${name}"[^>]*>`))?.[0] ?? "";
    assert.ok(tag, `${name} field`);
    assert.match(tag, /\brequired=""/, `${name} required`);
    assert.match(tag, /aria-required="true"/, `${name} aria-required`);
  }
  assert.match(form, /<select[^>]*name="role"/);
  assert.match(form, /<select[^>]*name="state"/);
  assert.match(form, /<select[^>]*name="clients"/);
  assert.match(form, /Elder law attorney/);
  assert.match(form, /District of Columbia/);
  assert.match(form, /Over 1,000/);
});
