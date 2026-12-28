import React from "react";
import type { Metadata } from "next";
import { HomeExperience } from "@/components/pages/home-experience";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", si: "/si" },
  },
};

export default function HomePage() {
  return <HomeExperience />;
}
