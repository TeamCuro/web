// Partner resource pages: HTML, not PDFs. Not in lib/routes.ts, so not in the sitemap or footer.
export interface PartnerResource {
  slug: string;
  href: string;
  title: string;
  intro: string;
}

function resource(slug: string, title: string, intro: string): PartnerResource {
  return { slug, href: `/partners/resources/${slug}`, title, intro };
}

export const PARTNER_RESOURCES: PartnerResource[] = [
  resource(
    "approvals",
    "How approvals work, for attorneys",
    "Fidura gives you configurable, multi-level approvals. You set the approval rules, and every payment has a record you can review in the audit trail.",
  ),
  resource(
    "annual-accounting",
    "Records for an annual accounting",
    "Every transfer comes with an exportable record for the annual accounting.",
  ),
  resource(
    "bank-staff",
    "A guide for bank and credit union staff",
    "Your client\u2019s account number never appears on a Fidura check. Payouts settle by bank transfer to the account your member chooses.",
  ),
];
