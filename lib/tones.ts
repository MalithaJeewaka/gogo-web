/**
 * Brand service tones derived strictly from assets/brand-source/Gogo Logo Puple.png:
 *   purple = #8B67CE (Speech-bubble violet — AI & Automation)
 *   green  = #6A67CE (Tri-dot Indigo — Software & Web; kept under key "green" for route compatibility)
 *   pink   = #FC636B (Tri-dot Coral — Digital Marketing & Growth)
 *   yellow = #FBBC05 (Tri-dot Solar Gold — Branding & Design)
 */
import type { ServiceKey } from "@/lib/i18n";

export type Tone = "purple" | "green" | "pink" | "yellow";

/** The four services in display order, each paired with one exact logo accent. */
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
    /** Clean architectural card surface with subtle tint accent. */
    card: string;
    /** Solid icon badge with accessible contrast. */
    tile: string;
    /** Accessible accent label colour. */
    text: string;
    /** Crisp hairline border/ring. */
    ring: string;
    /** Raw logo hex for SVG strokes, glowing nodes, and spectrum accents. */
    hex: string;
    /** Soft translucent glow rgba for interactive hover spotlights. */
    glow: string;
  }
> = {
  purple: {
    card: "bg-surface-raised",
    tile: "bg-[#8B67CE] text-white",
    text: "text-brand-purple-text",
    ring: "ring-[#8B67CE]/22 dark:ring-[#8B67CE]/30",
    hex: "#8B67CE",
    glow: "rgba(139, 103, 206, 0.22)",
  },
  green: {
    card: "bg-surface-raised",
    tile: "bg-[#6A67CE] text-white",
    text: "text-brand-indigo-text",
    ring: "ring-[#6A67CE]/22 dark:ring-[#6A67CE]/30",
    hex: "#6A67CE",
    glow: "rgba(139, 103, 206, 0.22)",
  },
  pink: {
    card: "bg-surface-raised",
    tile: "bg-[#FC636B] text-[#1B1B1B]",
    text: "text-brand-pink-text",
    ring: "ring-[#FC636B]/24 dark:ring-[#FC636B]/30",
    hex: "#FC636B",
    glow: "rgba(139, 103, 206, 0.22)",
  },
  yellow: {
    card: "bg-surface-raised",
    tile: "bg-[#FBBC05] text-[#1B1B1B]",
    text: "text-brand-yellow-text",
    ring: "ring-[#FBBC05]/28 dark:ring-[#FBBC05]/30",
    hex: "#FBBC05",
    glow: "rgba(139, 103, 206, 0.22)",
  },
};
