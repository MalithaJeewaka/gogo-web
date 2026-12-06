"use client";

import React, { useState } from "react";
import Link from "next/link";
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
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { industriesData } from "@/lib/industries-data";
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
  const [selectedSlug, setSelectedSlug] = useState(industriesData[0].slug);
  const activeIndustry =
    industriesData.find((i) => i.slug === selectedSlug) ?? industriesData[0];
  const ActiveIcon = industryIcons[activeIndustry.iconName];

  return (
    <section
      id="industries"
      className="relative border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industry Verticals"
          title="Different industries. One standard of excellence."
          description="Choose a sector to preview tailored modules and outcomes."
        />

        {/* Compact 12-Industry Pill Selector */}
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
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer",
                  isSelected
                    ? "border-[#8A64D6] bg-[#8A64D6] text-white shadow-[0_8px_22px_rgba(138,100,214,0.25)]"
                    : "border-zinc-200 bg-[#FAFAFC] text-zinc-700 hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/25"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{industry.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Tilted Concise Industry Snapshot */}
        <div className="mt-8">
          <TiltCard3D intensity={4} className="group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50/50 via-white to-amber-50/30 p-6 sm:p-8 lg:p-10 shadow-sm dark:border-white/12 dark:bg-gradient-to-br dark:from-[#0d0d16] dark:via-[#09090f] dark:to-[#060609]"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300 bg-violet-100 text-[#8A64D6] dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200">
                        <ActiveIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                          {activeIndustry.name}
                        </span>
                        <h3 className="text-xl font-semibold text-zinc-950 dark:text-white sm:text-2xl">
                          {activeIndustry.headline}
                        </h3>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-500/20 dark:bg-rose-500/[0.03]">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                          Key Challenge Solved
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                          {activeIndustry.problems[0]}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/[0.03]">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          Target Outcome
                        </p>
                        <p className="mt-1.5 flex items-start gap-2 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{activeIndustry.outcomes[0]}</span>
                        </p>
                      </div>
                    </div>

                    <div>
                      <Button variant="primary" size="md" asChild>
                        <Link href={`/industries/${activeIndustry.slug}`}>
                          Open {activeIndustry.shortName} Blueprint
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-black/50">
                      <div className="flex items-center justify-between border-b border-zinc-200/80 dark:border-white/8 pb-3">
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {activeIndustry.previewMetricLabel}
                        </span>
                        <span className="rounded-full bg-violet-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                          {activeIndustry.previewMetricValue}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2">
                        {activeIndustry.previewModules.map((mod, i) => (
                          <div
                            key={mod}
                            className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-[#FAFAFC] px-3.5 py-2.5 text-xs dark:border-white/8 dark:bg-white/[0.03]"
                          >
                            <span className="font-medium text-zinc-950 dark:text-white">{mod}</span>
                            <span className="font-mono text-[10px] font-medium text-[#8A64D6] dark:text-violet-300">
                              0{i + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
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
