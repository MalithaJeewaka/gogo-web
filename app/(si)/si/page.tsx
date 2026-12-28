import React from "react";
import type { Metadata } from "next";
import { HomeExperience } from "@/components/pages/home-experience";

// Title, description and Open Graph locale come from app/(si)/layout.tsx.
export const metadata: Metadata = {
  alternates: {
    canonical: "/si",
    languages: { en: "/", si: "/si" },
  },
};

export default function SinhalaHomePage() {
  return <HomeExperience />;
}
