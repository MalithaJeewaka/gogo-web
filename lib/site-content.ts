import type { WorkCaseId } from "@/lib/i18n";
import type { Tone } from "@/lib/tones";

/**
 * Structure for "Our work". Copy lives in lib/i18n.ts (dictionary.work.cases);
 * each case's interactive cover lives in components/ui/work-covers.tsx.
 * Source posters for every project are in /Projects.
 *
 * - accent: the project's own brand colour (from its poster), used for the
 *   category dot on the card.
 * - tone: the GOGO service colour of the card glow (lib/tones.ts).
 * - stack: tech chips on the card. Names, not translated.
 *
 * Order here is the display order. The home page shows the first
 * `featuredWorkCount`; /work shows them all (see lib/portfolio.ts).
 */
export interface WorkCase {
  id: WorkCaseId;
  accent: string;
  tone: Tone;
  stack: string[];
}

export const workCases: WorkCase[] = [
  {
    id: "gogo-studio",
    accent: "#E3DC00",
    tone: "green",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
  {
    id: "edu-stream",
    accent: "#2F6BF2",
    tone: "green",
    stack: ["React", "Node.js", "MongoDB", "Redis", "Stripe", "Docker"],
  },
  {
    id: "code-shield",
    accent: "#F26B21",
    tone: "purple",
    stack: ["LangGraph", "RAG", "Semgrep", "FastAPI", "Next.js"],
  },
  {
    id: "jk-photography",
    accent: "#9B4DFF",
    tone: "green",
    stack: ["Next.js", "CMS", "E-commerce", "UX/UI"],
  },
  {
    id: "aura-chain",
    accent: "#5B2DB0",
    tone: "purple",
    stack: ["Smart contracts", "ZK proofs", "IPFS", "NestJS", "Next.js"],
  },
];

/** How many projects the home page "Selected work" section shows. */
export const featuredWorkCount = 3;
