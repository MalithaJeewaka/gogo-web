/**
 * Site-wide switches. The client asked (11 December 2026) to hide the product
 * and industry pages for now without deleting them.
 *
 * To bring them back: set the flag to true, then search the repo for
 * "Hidden while features.productPages is false" / "...industryPages is false"
 * and restore the links at each marked place.
 */
export const features = {
  productPages: false,
  industryPages: false,
  /**
   * Hides the EN/සිං language toggle (navbar + footer link) while the Sinhala
   * copy is being reworked (16 December 2026). The /si routes still exist.
   */
  languageSwitch: false,
} as const;
