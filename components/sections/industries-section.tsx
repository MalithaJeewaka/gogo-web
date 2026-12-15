"use client";

import React, { useState } from "react";
import Link from "next/link";
import { features } from "@/lib/features";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Factory,
  Globe,
  GraduationCap,
  HardHat,
  Leaf,
  Navigation,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { industriesData } from "@/lib/industries-data";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { cn } from "@/lib/utils";

const industryIcons = {
  ShoppingBag,
  Truck,
  Building2,
  Factory,
  HardHat,
  UtensilsCrossed,
  Navigation,
  Globe,
  GraduationCap,
  Wrench,
  Leaf,
  Briefcase,
};

export function IndustriesSection() {
  const { t } = useLocaleCurrency();
  const [selectedSlug, setSelectedSlug] = useState(industriesData[0].slug);
  const activeIndustry =
    industriesData.find((i) => i.slug === selectedSlug) ?? industriesData[0];
  const ActiveIcon = industryIcons[activeIndustry.iconName];

  return (
    <section id="industries" className="relative bg-[#060609] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.industries.eyebrow}
          title={t.industries.title}
          description={t.industries.subtitle}
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {industriesData.map((industry) => {
            const Icon = industryIcons[industry.iconName];
            const isSelected = industry.slug === selectedSlug;
            return (
              <button
                key={industry.slug}
                type="button"
                onClick={() => setSelectedSlug(industry.slug)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#8C67CE] text-white shadow-[0_8px_22px_rgba(140,103,206,0.28)]"
                    : "bg-[#0F0F16] text-zinc-300 hover:bg-[#1C1C28]"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{industry.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <TiltCard3D intensity={4} className="group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-[32px] bg-[#0F0F16] p-6 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#171722] text-[#B79CF0] shadow-xs">
                        <ActiveIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B79CF0]">
                          {activeIndustry.name}
                        </span>
                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                          {activeIndustry.headline}
                        </h3>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FC5A78]">
                          Friction Solved
                        </p>
                        <p className="mt-1.5 text-xs text-zinc-300">
                          {activeIndustry.problems[0]}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15AD41]">
                          Outcome
                        </p>
                        <p className="mt-1.5 flex items-start gap-2 text-xs text-zinc-200">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15AD41]" />
                          <span>{activeIndustry.outcomes[0]}</span>
                        </p>
                      </div>
                    </div>

                    {/* Hidden while features.industryPages is false */}
                    {features.industryPages && (
                      <Button variant="primary" size="md" asChild>
                        <Link href={`/industries/${activeIndustry.slug}`}>
                          {t.industries.openBlueprint}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-[#171722] p-5 shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between pb-2">
                      <span className="font-mono text-[11px] text-zinc-500">
                        {activeIndustry.previewMetricLabel}
                      </span>
                      <span className="rounded-full bg-[#8C67CE]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#B79CF0]">
                        {activeIndustry.previewMetricValue}
                      </span>
                    </div>

                    {activeIndustry.previewModules.map((mod, i) => (
                      <div
                        key={mod}
                        className="flex items-center justify-between rounded-xl bg-[#0F0F16] px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-semibold text-white">{mod}</span>
                        <span className="font-mono text-[10px] font-semibold text-[#B79CF0]">
                          0{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
