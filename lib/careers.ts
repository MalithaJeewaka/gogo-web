/**
 * Careers page data (app/(en)/careers, app/(si)/si/careers).
 * The client fills this in. Never invent roles, salaries or hiring steps.
 */
export type Role = {
  slug: string;
  title: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  location: string; // e.g. "Colombo (on-site)", "Remote (Sri Lanka)"
  summary: string; // one or two sentences
  youWill: string[]; // what the person will do
  youHave: string[]; // what they need
  /** ISO date the role was published, e.g. "2027-01-15". Used for search engines. */
  datePosted?: string;
};

export const openRoles: Role[] = []; // the client fills this in. Never invent roles.

/** What happens after someone applies. Shown only when the client supplies it. */
export const hiringSteps: string[] | null = null;
