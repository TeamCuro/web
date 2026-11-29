// Home hero copy variants (FE-133). Swap ACTIVE_HERO_VARIANT, or wire an
// experiment tool to getHeroVariant(id), without touching components.
import { GATED_PHRASES as G, type CopyParts } from "@/content/gated";

export type HeroVariantId = "A" | "B" | "C" | "D";

export interface HeroVariant {
  id: HeroVariantId;
  eyebrow: CopyParts;
  h1: CopyParts;
  subhead: CopyParts;
}

export const HERO_VARIANTS: Record<HeroVariantId, HeroVariant> = {
  A: {
    id: "A",
    eyebrow: ["Online checks for everyday payments"],
    h1: ["Write a check online. Print, mail, or send it", G.instantly, "."],
    subhead: [G.privacyAndPerson, " you pay doesn't need a Fidura account to deposit it."],
  },
  B: {
    id: "B",
    eyebrow: [G.fastForPayee],
    h1: ["Write a check online. Receiver can deposit it", G.inSeconds, "."],
    subhead: [
      "Print, mail, or send it",
      G.instantly,
      ". They scan a QR code with no Fidura account needed",
      G.privacyClause,
      ".",
    ],
  },
  C: {
    id: "C",
    eyebrow: ["Keep your bank details private"],
    h1: ["Write a check online.", G.privacyOnIt],
    subhead: [
      "Print, mail, or send it",
      G.instantly,
      ". The person you pay scans a QR code to deposit it, with no Fidura account needed.",
    ],
  },
  D: {
    id: "D",
    eyebrow: ["Still pay by check?"],
    h1: ["Checks, without the checkbook. Write one online and send it", G.inSeconds, "."],
    subhead: ["Or print and mail it. ", G.privacyAndPerson, " you pay doesn't need a Fidura account."],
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
