// Home hero copy variants (FE-133). Swap ACTIVE_HERO_VARIANT, or wire an
// experiment tool to getHeroVariant(id), without touching components.
import { GATED_PHRASES as G, type CopyParts } from "@/content/gated";

export type HeroVariantId = "A" | "B" | "C" | "D";

export interface HeroVariant {
  id: HeroVariantId;
  h1: CopyParts;
  subhead: CopyParts;
}

export const HERO_VARIANTS: Record<HeroVariantId, HeroVariant> = {
  A: {
    id: "A",
    h1: ["Write a check online."],
    subhead: [
      "Send it online or print and mail it yourself. The person you pay scans a code to get paid. They don’t need a Fidura account.",
      G.privacySentence,
    ],
  },
  B: {
    id: "B",
    h1: ["Write a check online. Receiver can deposit it", G.inSeconds, "."],
    subhead: [
      "Print and mail it yourself or send it online",
      G.instantly,
      ". They scan a QR code with no Fidura account needed",
      G.privacyClause,
      ".",
    ],
  },
  C: {
    id: "C",
    h1: ["Write a check online.", G.privacyOnIt],
    subhead: [
      "Print and mail it yourself or send it online",
      G.instantly,
      ". The person you pay scans a QR code to deposit it, with no Fidura account needed.",
    ],
  },
  D: {
    id: "D",
    h1: ["Checks, without the checkbook. Write one online and send it", G.inSeconds, "."],
    subhead: ["Or print and mail it yourself. ", G.privacyAndPerson, " you pay doesn't need a Fidura account."],
  },
};

export const HERO_CONTROL: HeroVariantId = "A";
export const ACTIVE_HERO_VARIANT: HeroVariantId = HERO_CONTROL;

export function getHeroVariant(id?: string): HeroVariant {
  return (id && Object.hasOwn(HERO_VARIANTS, id) ? HERO_VARIANTS[id as HeroVariantId] : HERO_VARIANTS[ACTIVE_HERO_VARIANT]);
}

// FE-135 visual split test. Control is the Fidura check.
export type HeroVisualId = "fidura-check" | "comparison";
export const HERO_VISUALS: ReadonlyArray<HeroVisualId> = ["fidura-check", "comparison"];
export const HERO_VISUAL_CONTROL: HeroVisualId = "fidura-check";
export const ACTIVE_HERO_VISUAL: HeroVisualId = HERO_VISUAL_CONTROL;
