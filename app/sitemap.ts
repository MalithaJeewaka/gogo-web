import type { MetadataRoute } from "next";
import { features } from "@/lib/features";
import { industriesData } from "@/lib/industries-data";
import { productsData } from "@/lib/products-data";
import { siteMetadataBase } from "@/lib/site-metadata";

const url = (path: string) => new URL(path, siteMetadataBase).toString();

/** Pages that exist in English and Sinhala, listed with hreflang alternates. */
const bilingualPaths = ["/", "/work", "/careers"];

/** English-only pages. */
const englishOnlyPaths = ["/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of bilingualPaths) {
    const siPath = path === "/" ? "/si" : `/si${path}`;
    const alternates = { languages: { en: url(path), si: url(siPath) } };
    const isHome = path === "/";
    entries.push({ url: url(path), changeFrequency: "monthly", priority: isHome ? 1 : 0.8, alternates });
    entries.push({ url: url(siPath), changeFrequency: "monthly", priority: isHome ? 0.9 : 0.7, alternates });
  }

  for (const path of englishOnlyPaths) {
    entries.push({ url: url(path), changeFrequency: "yearly", priority: 0.3 });
  }

  // Hidden while features.productPages / features.industryPages is false
  if (features.productPages) {
    for (const p of productsData) {
      entries.push({ url: url(`/products/${p.slug}`), changeFrequency: "monthly", priority: 0.7 });
    }
  }
  if (features.industryPages) {
    for (const i of industriesData) {
      entries.push({ url: url(`/industries/${i.slug}`), changeFrequency: "monthly", priority: 0.7 });
    }
  }

  return entries;
}
