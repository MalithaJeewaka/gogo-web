import type { Metadata } from "next";
import { PortfolioPage } from "@/components/pages/portfolio-page";
import { dictionaries } from "@/lib/i18n";

const p = dictionaries.en.portfolio;

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: {
    canonical: "/work",
    languages: { en: "/work", si: "/si/work" },
  },
};

export default function Page() {
  return <PortfolioPage />;
}
