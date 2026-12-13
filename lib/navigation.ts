import type { Locale } from "@/lib/i18n";

/** Stable ids of the home page sections, in page order. The navigation and footer link to these. */
export const sectionIds = {
  top: "top",
  beforeAfter: "before-after",
  whatWeFix: "what-we-fix",
  morningMessage: "morning-message",
  savings: "savings",
  ourWork: "our-work",
  howWeWork: "how-we-work",
  whyUs: "why-us",
  freeCheck: "free-check",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export function homeHref(locale: Locale): "/" | "/si" {
  return locale === "si" ? "/si" : "/";
}

/** Link to a home page section from any page, e.g. "/#our-work" or "/si#our-work". */
export function homeSectionHref(locale: Locale, id: string): string {
  return `${homeHref(locale)}#${id}`;
}

/** A page that exists in both languages, e.g. pageHref("si", "/careers") -> "/si/careers". */
export function pageHref(locale: Locale, path: "/careers" | "/work"): string {
  return locale === "si" ? `/si${path}` : path;
}

/** Pages that exist in both languages. Others fall back to the other language's home page. */
const BILINGUAL_PATHS = ["/", "/careers", "/work"];

export function switchLocaleHref(pathname: string, target: Locale): string {
  const base = pathname.startsWith("/si") ? pathname.slice(3) || "/" : pathname;
  if (!BILINGUAL_PATHS.includes(base)) return homeHref(target);
  if (target === "en") return base;
  return base === "/" ? "/si" : `/si${base}`;
}

/**
 * Menu structure (brief 4.6). Labels and descriptions live in lib/i18n.ts under
 * nav.groups / nav.items. "Home" is the logo.
 */
export const navGroups = [
  {
    key: "whatWeFix",
    items: [
      { key: "beforeAfter", id: sectionIds.beforeAfter, icon: "SplitSquareHorizontal" },
      { key: "fourThings", id: sectionIds.whatWeFix, icon: "Wrench" },
      { key: "morningMessage", id: sectionIds.morningMessage, icon: "Sunrise" },
    ],
  },
  {
    key: "results",
    items: [
      { key: "savings", id: sectionIds.savings, icon: "Calculator" },
      { key: "ourWork", id: sectionIds.ourWork, icon: "BadgeCheck" },
    ],
  },
] as const;

export type NavGroupKey = (typeof navGroups)[number]["key"];
export type NavItemKey = (typeof navGroups)[number]["items"][number]["key"];
