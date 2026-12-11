/**
 * One colour per service, used for solid card fills across the site:
 *   purple = AI and automation, green = software and web,
 *   pink = digital marketing, yellow = branding and design.
 * Card fills are the soft --tint-* tokens (app/globals.css); text on them stays
 * ink / ink-muted / brand-*-text, which pass WCAG AA in both themes.
 */
import type { ServiceKey } from "@/lib/i18n";

export type Tone = "purple" | "green" | "pink" | "yellow";

/** The four services in display order, each with its colour. */
export const serviceOrder: ServiceKey[] = ["ai", "software", "marketing", "branding"];
export const serviceTone: Record<ServiceKey, Tone> = {
  ai: "purple",
  software: "green",
  marketing: "pink",
  branding: "yellow",
};

export const tones: Record<
  Tone,
  {
    /** Solid soft card background. */
    card: string;
    /** Solid icon tile with readable icon/text colour. */
    tile: string;
    /** Accent text (labels, small headings) on surfaces or the card fill. */
    text: string;
    /** Hairline ring that matches the card fill. */
    ring: string;
    /** Raw colour for SVG strokes, dots and illustrations. */
    hex: string;
  }
> = {
  purple: {
    card: "bg-tint-purple",
    tile: "bg-brand-purple-strong text-white",
    text: "text-brand-purple-text",
    ring: "ring-[#7A54BE]/20 dark:ring-[#CDBDF2]/15",
    hex: "#7A54BE",
  },
  green: {
    card: "bg-tint-green",
    tile: "bg-[#0E7A3A] text-white",
    text: "text-brand-green-text",
    ring: "ring-[#0E7A3A]/20 dark:ring-[#6EE794]/15",
    hex: "#15AD41",
  },
  pink: {
    card: "bg-tint-pink",
    tile: "bg-[#C2455C] text-white",
    text: "text-brand-pink-text",
    ring: "ring-[#C2455C]/20 dark:ring-[#FF8EA4]/15",
    hex: "#FC5A78",
  },
  yellow: {
    card: "bg-tint-yellow",
    tile: "bg-brand-yellow text-[#18181B]",
    text: "text-brand-yellow-text",
    ring: "ring-[#8A6F00]/25 dark:ring-[#FBCA00]/15",
    hex: "#FBCA00",
  },
};
