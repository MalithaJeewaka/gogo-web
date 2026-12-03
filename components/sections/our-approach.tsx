"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const approachSteps = [
  {
    num: "01",
    title: "Discover",
    description:
      "Understand the client's business, workflows and operational challenges.",
    deliverable: "Operational audit, bottleneck map & process baseline",
  },
  {
    num: "02",
    title: "Design",
    description:
      "Design a solution focused on measurable business outcomes.",
    deliverable: "System architecture, UX prototypes & control rules",
  },
  {
    num: "03",
    title: "Engineer",
    description:
      "Develop secure, scalable and carefully crafted software.",
    deliverable: "Production codebase, automated testing & security hardening",
  },
  {
    num: "04",
    title: "Integrate",
    description:
      "Connect the solution with existing business operations.",
    deliverable: "Data migration, hardware setup & team onboarding",
  },
  {
    num: "05",
    title: "Optimise",
    description:
      "Continuously improve performance and functionality.",
    deliverable: "Telemetry tuning, workflow refinements & user feedback loops",
  },
  {
    num: "06",
    title: "Evolve",
    description:
      "Introduce advanced automation and intelligence as the business grows.",
    deliverable: "New branch rollouts, automation rules & applied intelligence",
  },
];

export function OurApproachSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="our-approach"
      className="relative border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Engineering Process"
          title="From business challenges to engineered solutions."
          description="A disciplined six-phase delivery methodology built to move your organisation from fragmented workflows to resilient digital operations."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {approachSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <motion.button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={cn(
                  "group relative flex flex-col justify-between rounded-3xl border p-6 text-left transition-all cursor-pointer",
                  isActive
                    ? "border-[#8A64D6] bg-gradient-to-b from-violet-50/80 to-white shadow-[0_18px_45px_rgba(138,100,214,0.12)] dark:border-violet-500/45 dark:bg-gradient-to-b dark:from-violet-500/[0.1] dark:to-[#0b0b12] dark:shadow-[0_18px_50px_rgba(139,92,246,0.12)]"
                    : "border-zinc-200 bg-[#FAFAFC] hover:border-zinc-300 dark:border-white/10 dark:bg-[#0a0a10] dark:hover:border-white/25"
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold tracking-widest",
                        isActive
                          ? "text-[#8A64D6] dark:text-violet-300"
                          : "text-zinc-500"
                      )}
                    >
                      {step.num} — {step.title.toUpperCase()}
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isActive
                          ? "bg-[#8A64D6] dark:bg-violet-400"
                          : "bg-zinc-300 group-hover:bg-zinc-400 dark:bg-zinc-700 dark:group-hover:bg-zinc-500"
                      )}
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-zinc-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-200/80 dark:border-white/8 pt-3 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                  <span className="font-semibold text-[#8A64D6] dark:text-violet-300">Focus:</span>{" "}
                  {step.deliverable}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
