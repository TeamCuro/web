// Copy for the /caregivers and /seniors pages. Edit strings here, not in page code.

// TODO(scheduler): WEB 07.7-07.9, replace with the scheduler URL; staffing open (Billy)
export const WALKTHROUGH_HREF = "/contact";

// TODO(ops): flip to true once assisted setup is staffed. Copy: "Call us and we'll set it up with you".
export const ASSISTED_SETUP_STAFFED = false;

export const CAREGIVERS = {
  hero: {
    eyebrow: "For caregivers and fiduciaries",
    h1: "Pay bills and move money for someone else, with proof and control.",
    trigger:
      "Just became trustee or POA, have a first annual accounting coming up, or tired of texting your brother every time you pay the home aide? Start here.",
    dignity: "Your mom keeps paying her own bills. You keep sign off on the big ones.",
    bodyBefore:
      "Fidura is built for trustees, POAs, and caregivers who pay bills on someone else's behalf and have to account for every dollar. See how it ",
    compareLabel: "compares to paper checks and payment apps",
    bodyMiddle: ", or ",
    pricingLabel: "see what it costs",
    bodyAfter: ".",
    photoPlaceholder: "Photo coming (WEB 11.1)",
    photoAria: "Placeholder for a photo to come (WEB 11.1).",
    cardPill: "Sample data",
    cardTitle: "Approval needed · Mom's household",
    cardText: "Maria wants to send $1,250 to Sunrise Home Care. Approve or decline?",
    cardApprove: "Approve",
    cardDecline: "Decline",
    cardAria:
      "Sample data. Approval needed for Mom's household: Maria wants to send $1,250 to Sunrise Home Care. Approve or decline?",
    walkthroughLabel: "Book a 15 minute walkthrough",
  },
  safety: {
    label: "What we do",
    // COUNSEL: Terms 3.2 (sender identity verification wording)
    idItem: "Every sender shows a photo ID and Social Security number before sending.",
    // COUNSEL: C03 (Stripe processing wording)
    stripeItem: "Payments are processed by Stripe.",
    // COUNSEL: export record claim
    // TODO(product): confirm export format and contents
    recordItem: "Every payment has a record you can export for your attorney and CPA.",
    recordTodo: "export format and contents to confirm",
    // TODO(ops): staffed phone hours confirmation
    phoneBefore: "A real person answers at ",
    phoneAfter: ", ",
    phoneEnd: ".",
  },
  closing: {
    // TODO(product): confirm mailed-check fee (Epic 05) before keeping "$0"
    price: "$0 to send from your bank. No monthly fees.",
    body: "Get the controls and the record in one account you can share with the people who need to see it.",
  },
} as const;

export const SENIORS = {} as const;
