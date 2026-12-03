"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Sparkles } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-300 bg-violet-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
              About GOGO Digital Labs
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl lg:leading-[1.08]">
              Building tomorrow&apos;s businesses, today.
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg">
              <p>
                We are a Sri Lankan technology company driven by the belief that every business deserves access to exceptional technology.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                We combine modern software engineering, business understanding, thoughtful design and artificial intelligence to create solutions that solve real problems and deliver meaningful impact.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                Our ambition is to redefine how businesses operate, grow and interact with technology.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: Compass,
                title: "Grounded in Real Operations",
                text: "Every interface and workflow is shaped around how owners, finance leads, storekeepers, and field teams work on the ground.",
              },
              {
                icon: Layers,
                title: "Precision Over Complexity",
                text: "Enterprise-grade control does not require cluttered legacy screens. We engineer clarity, speed, and reliability into every screen.",
              },
              {
                icon: Sparkles,
                title: "Built in Sri Lanka for Ambitious Enterprises",
                text: "Committed to raising the benchmark of local business technology—from modern retail counters to multi-branch operations.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-5 dark:border-white/10 dark:bg-[#0a0a10]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-[#8A64D6] dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
