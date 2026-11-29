import type { GateId } from "@/content/gated";

export interface HomeFaqItem {
  id: string;
  question: string;
  answerGate: GateId;
  /** Key questions render expanded; the rest are disclosures. */
  key: boolean;
  /** Shown after the answer, only when the answer itself is approved. */
  link?: { href: string; label: string; live: boolean };
}

export const HOME_FAQ: ReadonlyArray<HomeFaqItem> = [
  { id: "bank", question: "Is Fidura a bank?", answerGate: "faqIsBank", key: true },
  { id: "holds", question: "Who holds my money?", answerGate: "faqWhoHolds", key: true },
  {
    id: "cost",
    question: "What does it cost?",
    answerGate: "faqCost",
    key: true,
    link: { href: "/pricing", label: "See every fee", live: true },
  },
  {
    id: "recipient",
    question: "What does the person I pay have to do?",
    answerGate: "faqRecipient",
    key: true,
    link: { href: "/receive", label: "How receiving works", live: false },
  },
  { id: "id", question: "Why does Fidura need my ID?", answerGate: "faqWhyId", key: false },
  { id: "lost", question: "What if a check is lost or never cashed?", answerGate: "faqLostOrUncashed", key: false },
  { id: "family", question: "Can family members approve payments?", answerGate: "faqFamilyApprovals", key: false },
  { id: "group", question: "Is Fidura related to CURO Group?", answerGate: "faqCuroGroup", key: false },
];
