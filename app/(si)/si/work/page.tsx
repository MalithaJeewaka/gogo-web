import type { Metadata } from "next";
import { PortfolioPage } from "@/components/pages/portfolio-page";
import { dictionaries } from "@/lib/i18n";

const p = dictionaries.si.portfolio;

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: {
    canonical: "/si/work",
    languages: { en: "/work", si: "/si/work" },
  },
};

export default function Page() {
  return <PortfolioPage />;
}
