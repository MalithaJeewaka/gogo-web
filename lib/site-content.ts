import type { WorkCaseId } from "@/lib/i18n";
import type { Tone } from "@/lib/tones";

/**
 * Structure for "Our work". Copy lives in lib/i18n.ts (dictionary.work.cases).
 *
 * - kind "concept": something we built to show what's possible. Shows
 *   "What it would do", never results or figures.
 * - verified: set to true only after the client confirms the figures and
 *   allows us to name them. Until then the card shows a plain sentence.
 * - image: a real photo / screenshot under /public, or null. While null,
 *   the card shows an illustration built from the case's icon.
 * - tone: the service colour of the card (lib/tones.ts).
 */
export interface WorkCase {
  id: WorkCaseId;
  kind: "client" | "concept";
  verified: boolean;
  image: string | null;
  icon: "Store" | "MessageCircle" | "Palette";
  tone: Tone;
}

export const workCases: WorkCase[] = [
  {
    id: "ceylon-mart",
    kind: "client",
    verified: false,
    image: null,
    icon: "Store",
    tone: "green",
  },
  {
    id: "serendib-direct",
    kind: "concept",
    verified: false,
    image: null,
    icon: "MessageCircle",
    tone: "purple",
  },
  {
    id: "kandy-craft",
    kind: "client",
    verified: false,
    image: null,
    icon: "Palette",
    tone: "yellow",
  },
];
