import type { PortfolioCategory, WorkCaseId } from "@/lib/i18n";
import { serviceOrder, serviceTone, type Tone } from "@/lib/tones";

/**
 * The "Our work" page (/work and /si/work).
 *
 * How to add a project:
 *  1. Add its copy to lib/i18n.ts under work.cases (both "en" and "si"), its
 *     structure to lib/site-content.ts (workCases), and its cover to
 *     components/ui/work-covers.tsx.
 *  2. Add { kind: "case", id: "<your-case-id>", category: "<category>" } below,
 *     before the placeholders.
 * Placeholder slots are shown as "New project coming soon". Remove them once
 * real projects fill the page.
 */
export type PortfolioEntry =
  | { kind: "case"; id: WorkCaseId; category: PortfolioCategory }
  | { kind: "placeholder"; key: string; category: PortfolioCategory };

export const portfolioEntries: PortfolioEntry[] = [
  { kind: "case", id: "gogo-studio", category: "software" },
  { kind: "case", id: "edu-stream", category: "software" },
  { kind: "case", id: "code-shield", category: "ai" },
  { kind: "case", id: "jk-photography", category: "software" },
  { kind: "case", id: "aura-chain", category: "ai" },
  { kind: "placeholder", key: "slot-marketing", category: "marketing" },
  { kind: "placeholder", key: "slot-ai", category: "ai" },
  { kind: "placeholder", key: "slot-software", category: "software" },
];

/** Same order as the services everywhere else on the site. */
export const portfolioCategories: PortfolioCategory[] = serviceOrder;

export const categoryTone: Record<PortfolioCategory, Tone> = serviceTone;
