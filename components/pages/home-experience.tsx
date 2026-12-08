import React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { GogoSimulatorSection } from "@/components/sections/gogo-simulator";
import { WhatWeDoSection } from "@/components/sections/what-we-do-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { WhoWeAreSection } from "@/components/sections/who-we-are-section";
import { ProcessSection } from "@/components/sections/process-section";
import { FinalCtaSection } from "@/components/sections/final-cta";

export function HomeExperience() {
  return (
    <>
      <HeroSection />
      <GogoSimulatorSection />
      <WhatWeDoSection />
      <SelectedWorkSection />
      <div className="relative overflow-hidden bg-[#FAFAFC] dark:bg-[#060609]">
        <WhoWeAreSection />
        <ProcessSection />
      </div>
      <FinalCtaSection />
    </>
  );
}
