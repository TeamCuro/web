import { GATED } from "@/content/gated";

// Feature flags. Static so builds are deterministic; flip by editing this file.
export const FLAGS = {
  /** "Fidura is not a bank" line under TrustRow. Derived from content/gated.ts (single source). */
  notABankDisclosure: GATED.notABank.approved,
  /** Identity checks live? While false, TrustRow says "Every sender's ID verified at launch". */
  identityChecksLive: false,
  /** Approval step available to senders? While false, the Approved stage is hidden in the check timeline. */
  approvalsEnabled: false,
  /** /compare: four placeholder slots for artifact images (WEB 11.2) above the table. */
  compareArtifactSlots: true,
} as const;
