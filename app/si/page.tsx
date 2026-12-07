import React from "react";
import type { Metadata } from "next";
import { HomeExperience } from "@/components/pages/home-experience";

export const metadata: Metadata = {
  title: "GOGO Digital Labs — සිංහල | ව්‍යාපාරයේ අනාගතය ඉංජිනේරුකරණය",
  description:
    "ඒකාබද්ධ මෘදුකාංග, නවීන වෙබ් අඩවි, AI විසඳුම් සහ සන්නාම නිර්මාණ — ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා.",
  openGraph: {
    locale: "si_LK",
  },
};

export default function SinhalaHomePage() {
  return <HomeExperience />;
}
