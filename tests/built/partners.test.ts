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

test("What partners get section with four benefits", () => {
  assert.match(html, /<section[^>]*id="partners-get"/);
  assert.match(plain, /What partners get/);
  assert.match(plain, /Everything you need to refer a client/);
  for (const t of ["A co-branded link", "A printed hand-off card", "A co-marketing kit", "Clear referral terms"]) {
    assert.ok(plain.includes(t), t);
  }
  assert.match(plain, /TODO\(product\): hand-off card art from WEB 11\.2/);
  assert.match(plain, /TODO\(partner\): referral terms, Billy to confirm/);
  assert.match(plain, /TODO\(partner\): named partner contact and phone/);
});

test("suggested language and attorney vocabulary", () => {
  assert.match(plain, /For paying your mother’s bills, I recommend Fidura\. You set approval rules, every payment has a record I can review, and her account number never appears on the check\./);
  assert.match(plain, /Configurable, multi-level approvals and an audit trail/);
});

const resources: [string, string][] = [
  ["approvals", "How approvals work, for attorneys"],
  ["annual-accounting", "Records for an annual accounting"],
  ["bank-staff", "A guide for bank and credit union staff"],
];

for (const [slug, title] of resources) {
  test(`resource page ${slug} exists, is linked, and is noindex`, () => {
    assert.match(html, new RegExp(`<a [^>]*href="/partners/resources/${slug}"`));
    assert.ok(plain.includes(title), "listed on /partners");
    const page = readFileSync(`.next/server/app/partners/resources/${slug}.html`, "utf8");
    const h1 = page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
    assert.equal(text(h1), title);
    assert.match(page, /<meta name="robots" content="noindex/);
    assert.match(text(page), /TODO\(partner\): full copy pending/);
    assert.match(page, /<a [^>]*href="\/partners#partner-form"[^>]*>\s*Become a partner/);
    assert.ok(!/Web pages, not PDFs/.test(page));
  });
}

test("resource pages are not in the sitemap", () => {
  const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
  assert.ok(!sitemap.includes("/partners/resources"));
});
