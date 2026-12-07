import React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { GogoSimulatorSection } from "@/components/sections/gogo-simulator";
import { BiCommandCenter } from "@/components/sections/bi-command-center";
import { ProductsSection } from "@/components/sections/products-section";
import { DailyBriefingSection } from "@/components/sections/daily-briefing";
import { IndustriesSection } from "@/components/sections/industries-section";
import { RoiCalculatorSection } from "@/components/sections/roi-calculator";
import { AssessmentSection } from "@/components/sections/assessment-section";
import { FinalCtaSection } from "@/components/sections/final-cta";

export function HomeExperience() {
  return (
    <>
      <HeroSection />
      <GogoSimulatorSection />
      <BiCommandCenter />
      <ProductsSection />
      <DailyBriefingSection />
      <IndustriesSection />
      <RoiCalculatorSection />
      <AssessmentSection />
      <FinalCtaSection />
    </>
  );
}
