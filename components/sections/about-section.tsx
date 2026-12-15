"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Sparkles } from "@/components/ui/icons";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-zinc-200/80 bg-[#171722] dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-300 bg-violet-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
              About GOGO Digital Labs
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl lg:leading-[1.08]">
              Building tomorrow&apos;s businesses, today.
            </h2>

            <p className="text-base leading-relaxed text-zinc-300 dark:text-zinc-300 sm:text-lg">
              We are a Sri Lankan technology company combining modern software engineering, commercial insight, thoughtful design, and artificial intelligence to redefine how businesses operate and grow.
            </p>
          </motion.div>

          <div className="lg:col-span-5 grid gap-3">
            {[
              {
                icon: Compass,
                title: "Grounded in Real Operations",
                micro: "Shaped around owners, stores, and field teams.",
              },
              {
                icon: Layers,
                title: "Precision Over Complexity",
                micro: "Enterprise control without cluttered legacy screens.",
              },
              {
                icon: Sparkles,
                title: "Built in Sri Lanka",
                micro: "Raising the benchmark for ambitious local businesses.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 dark:border-white/10 dark:bg-[#0a0a10]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-[#8A64D6] dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-zinc-400 dark:text-zinc-400">
                      {pillar.micro}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
