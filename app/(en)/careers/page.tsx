import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/careers-page";
import { CareersJsonLd } from "@/components/pages/careers-json-ld";
import { dictionaries } from "@/lib/i18n";

const c = dictionaries.en.careers;

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: {
    canonical: "/careers",
    languages: { en: "/careers", si: "/si/careers" },
  },
};

export default function Page() {
  return (
    <>
      <CareersJsonLd />
      <CareersPage />
    </>
  );
}
