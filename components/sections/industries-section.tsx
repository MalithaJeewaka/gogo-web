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
          description="Select an industry below to inspect operational bottlenecks, engineered software modules, and dedicated solution blueprints."
        />

        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {industriesData.map((industry) => {
            const Icon = industryIcons[industry.iconName];
            const isSelected = industry.slug === selectedSlug;
            return (
              <button
                key={industry.slug}
                type="button"
                onClick={() => setSelectedSlug(industry.slug)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all cursor-pointer",
                  isSelected
                    ? "border-[#8A64D6] bg-violet-50/80 text-zinc-950 shadow-[0_8px_24px_rgba(138,100,214,0.12)] dark:border-violet-500/50 dark:bg-violet-500/[0.11] dark:text-white dark:shadow-[0_8px_28px_rgba(139,92,246,0.12)]"
                    : "border-zinc-200 bg-[#FAFAFC] text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/8 dark:bg-white/[0.02] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-100"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                    isSelected
                      ? "border-[#8A64D6] bg-[#8A64D6] text-white dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-violet-200"
                      : "border-zinc-200 bg-white text-zinc-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium leading-tight">
                  {industry.shortName}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-8 rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50/50 via-white to-amber-50/30 p-6 sm:p-8 lg:p-10 shadow-sm dark:border-white/12 dark:bg-gradient-to-br dark:from-[#0d0d16] dark:via-[#09090f] dark:to-[#060609]"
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

                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {activeIndustry.tagline}
                </p>

                <div className="grid gap-4 sm:grid-cols-2 pt-1">
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-500/20 dark:bg-rose-500/[0.03]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                      Common Operational Friction
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {activeIndustry.problems.slice(0, 2).map((prob) => (
                        <li key={prob} className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                          • {prob}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/[0.03]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      Engineered Outcomes
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {activeIndustry.outcomes.slice(0, 2).map((out) => (
                        <li
                          key={out}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <Button variant="primary" size="md" asChild>
                    <Link href={`/industries/${activeIndustry.slug}`}>
                      Open {activeIndustry.shortName} Solution Page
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

                  <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Core Software Modules
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {activeIndustry.previewModules.map((mod, i) => (
                      <div
                        key={mod}
                        className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-[#FAFAFC] px-3.5 py-2.5 text-xs dark:border-white/8 dark:bg-white/[0.03]"
                      >
                        <span className="font-medium text-zinc-950 dark:text-white">{mod}</span>
                        <span className="font-mono text-[10px] font-medium text-[#8A64D6] dark:text-violet-300">
                          MODULE 0{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Key Capabilities
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeIndustry.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="text-xs text-zinc-700 dark:text-zinc-300">
                        → {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
