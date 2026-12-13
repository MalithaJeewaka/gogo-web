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
} as const;
