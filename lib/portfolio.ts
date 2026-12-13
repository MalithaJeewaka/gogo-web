import type { PortfolioCategory, WorkCaseId } from "@/lib/i18n";
import { serviceOrder, serviceTone, type Tone } from "@/lib/tones";

/**
 * The "Our work" page (/work and /si/work).
 *
 * How to add a project:
 *  1. Add its copy to lib/i18n.ts under work.cases (both "en" and "si"), and its
 *     structure to lib/site-content.ts (workCases), with a real photo or
 *     screenshot in /public as `image` if you have one.
 *  2. Replace one of the { kind: "placeholder" } slots below with
 *     { kind: "case", id: "<your-case-id>", category: "<category>" }.
 * Placeholder slots are shown as "New project coming soon". Remove them once
 * real projects fill the page.
 */
export type PortfolioEntry =
  | { kind: "case"; id: WorkCaseId; category: PortfolioCategory }
  | { kind: "placeholder"; key: string; category: PortfolioCategory };

export const portfolioEntries: PortfolioEntry[] = [
  { kind: "case", id: "ceylon-mart", category: "software" },
  { kind: "case", id: "serendib-direct", category: "ai" },
  { kind: "case", id: "kandy-craft", category: "branding" },
  { kind: "placeholder", key: "slot-marketing", category: "marketing" },
  { kind: "placeholder", key: "slot-ai", category: "ai" },
  { kind: "placeholder", key: "slot-software", category: "software" },
];

/** Same order as the services everywhere else on the site. */
export const portfolioCategories: PortfolioCategory[] = serviceOrder;

export const categoryTone: Record<PortfolioCategory, Tone> = serviceTone;
