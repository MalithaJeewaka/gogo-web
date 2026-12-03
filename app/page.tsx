import React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { TransformationSection } from "@/components/sections/transformation-section";
import { ProductsSection } from "@/components/sections/products-section";
import { BiCommandCenter } from "@/components/sections/bi-command-center";
import { SignatureFeaturesSection } from "@/components/sections/signature-features";
import { DailyBriefingSection } from "@/components/sections/daily-briefing";
import { IndustriesSection } from "@/components/sections/industries-section";
import { AiSection } from "@/components/sections/ai-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us";
import { RoiCalculatorSection } from "@/components/sections/roi-calculator";
import { OurApproachSection } from "@/components/sections/our-approach";
import { TechnologySection } from "@/components/sections/technology-section";
import { AboutSection } from "@/components/sections/about-section";
import { AssessmentSection } from "@/components/sections/assessment-section";
import { FinalCtaSection } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TransformationSection />
      <ProductsSection />
      <BiCommandCenter />
      <SignatureFeaturesSection />
      <DailyBriefingSection />
      <IndustriesSection />
      <AiSection />
      <WhyChooseUsSection />
      <RoiCalculatorSection />
      <OurApproachSection />
      <TechnologySection />
      <AboutSection />
      <AssessmentSection />
      <FinalCtaSection />
    </>
  );
}
