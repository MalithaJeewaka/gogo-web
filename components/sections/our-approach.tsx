"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { cn } from "@/lib/utils";

const approachSteps = [
  {
    num: "01",
    title: "Discover",
    description:
      "Understand the client's business, workflows and operational challenges.",
    deliverable: "Operational audit & bottleneck map",
  },
  {
    num: "02",
    title: "Design",
    description:
      "Design a solution focused on measurable business outcomes.",
    deliverable: "System architecture & UX prototypes",
  },
  {
    num: "03",
    title: "Engineer",
    description:
      "Develop secure, scalable and carefully crafted software.",
    deliverable: "Production build & security hardening",
  },
  {
    num: "04",
    title: "Integrate",
    description:
      "Connect the solution with existing business operations.",
    deliverable: "Data migration, hardware & training",
  },
  {
    num: "05",
    title: "Optimise",
    description:
      "Continuously improve performance and functionality.",
    deliverable: "Telemetry tuning & workflow refinement",
  },
  {
    num: "06",
    title: "Evolve",
    description:
      "Introduce advanced automation and intelligence as the business grows.",
    deliverable: "Branch rollouts & applied AI modules",
  },
];

export function OurApproachSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = approachSteps[activeStep];

  return (
    <section
      id="our-approach"
      className="relative border-t border-zinc-200/80 bg-[#171722] dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Engineering Process"
          title="From business challenges to engineered solutions."
          description="Follow the six-stage progression from discovery to continuous evolution."
          align="center"
        />

        {/* Interactive 6-Node Horizontal Stepper Rail */}
        <div className="mt-12 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {approachSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "relative rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                  isActive
                    ? "border-[#8A64D6] bg-[#8A64D6] text-white shadow-[0_12px_32px_rgba(138,100,214,0.28)]"
                    : "border-zinc-200 bg-[#FAFAFC] text-zinc-300 hover:border-zinc-300 dark:border-white/10 dark:bg-[#0a0a10] dark:text-zinc-300 dark:hover:border-white/25"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-semibold",
                    isActive ? "text-violet-100" : "text-[#8A64D6] dark:text-violet-300"
                  )}
                >
                  {step.num}
                </span>
                <p className="mt-1 text-sm font-semibold">{step.title}</p>
              </button>
            );
          })}
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-[#8A64D6] to-amber-400"
            animate={{ width: `${((activeStep + 1) / approachSteps.length) * 100}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
          />
        </div>

        {/* Focused 3D Stage Card for Active Step */}
        <div className="mt-8">
          <TiltCard3D intensity={4} className="group">
            <div className="rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6 sm:p-10 shadow-sm dark:border-white/12 dark:bg-[#0a0a11]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-3 max-w-2xl">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                      Phase {current.num} · {current.title}
                    </span>
                    <h3 className="text-2xl font-semibold text-zinc-950 dark:text-white sm:text-3xl">
                      {current.description}
                    </h3>
                    <p className="font-mono text-xs text-zinc-400 dark:text-zinc-400">
                      Key Output: <span className="text-zinc-950 dark:text-white">{current.deliverable}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep((prev) => (prev + 1) % approachSteps.length)
                    }
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-zinc-200 bg-[#171722] px-5 py-3 text-xs font-semibold text-zinc-950 shadow-sm transition-all hover:border-[#8A64D6] hover:text-[#8A64D6] dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:hover:border-violet-400 cursor-pointer"
                  >
                    Next Stage
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
