import React from "react";
import { ScrollTriDotsJourney } from "@/components/ui/scroll-tridots-journey";
import { HeroSection } from "@/components/sections/hero-section";
import { GogoSimulatorSection } from "@/components/sections/gogo-simulator";
import { WhatWeDoSection } from "@/components/sections/what-we-do-section";
import { DailyBriefingSection } from "@/components/sections/daily-briefing";
import { RoiCalculatorSection } from "@/components/sections/roi-calculator";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { ProcessSection } from "@/components/sections/process-section";
import { WhoWeAreSection } from "@/components/sections/who-we-are-section";
import { AssessmentSection } from "@/components/sections/assessment-section";
import { FinalCtaSection } from "@/components/sections/final-cta";

/**
 * Home page, in the order of brief 4.1. Each section carries the id the menu
 * links to (lib/navigation.ts sectionIds).
 *
 * Left out on purpose: products-section, industries-section and bi-command-center
 * (hidden while features.productPages / features.industryPages are false), and
 * ai-section, signature-features, technology-section, transformation-section,
 * our-approach, why-choose-us, about-section.
 */
export function HomeExperience() {
  return (
    <>
      <ScrollTriDotsJourney />
      <HeroSection />
      <GogoSimulatorSection />
      <WhatWeDoSection />
      <DailyBriefingSection />
      <RoiCalculatorSection />
      <SelectedWorkSection />
      <ProcessSection />
      <WhoWeAreSection />
      <AssessmentSection />
      <FinalCtaSection />
    </>
  );
}
