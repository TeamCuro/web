import { GATED } from "@/content/gated";

// Feature flags. Static so builds are deterministic; flip by editing this file.
export const FLAGS = {
  /** "Fidura is not a bank" line under TrustRow. Derived from content/gated.ts (single source). */
  notABankDisclosure: GATED.notABank.approved,
  /** Identity checks live? While false, TrustRow says "Every sender's ID verified at launch". */
  identityChecksLive: false,
  /** Family approvals available to senders? While false, the homepage approval examples stay hidden. */
  approvalsEnabled: false,
  /** /compare: illustrated payment examples below the comparison matrix (WEB 11.2). */
  compareArtifactSlots: true,
} as const;
