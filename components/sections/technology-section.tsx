"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  Layers,
  Network,
  Radio,
  Shield,
  Smartphone,
  Workflow,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { cn } from "@/lib/utils";

const techDomains = [
  {
    layer: "Core Platforms",
    subtitle: "Resilient web, mobile, and multi-branch foundations",
    items: [
      { name: "Enterprise software architecture", tag: "Domain-Driven", icon: Layers },
      { name: "Cloud computing", tag: "High Availability", icon: Cloud },
      { name: "Full-stack engineering", tag: "Unified Web", icon: Code2 },
      { name: "Mobile applications", tag: "Field & Exec", icon: Smartphone },
    ],
  },
  {
    layer: "Connectivity & Security",
    subtitle: "Hardware telemetry, clean pipelines, and zero-trust governance",
    items: [
      { name: "API integrations", tag: "Banks & ERPs", icon: Network },
      { name: "IoT and connected systems", tag: "Scales & POS", icon: Radio },
      { name: "Data engineering", tag: "Live Telemetry", icon: Database },
      { name: "Cybersecurity", tag: "RBAC & Audit", icon: Shield },
    ],
  },
  {
    layer: "Automation & Intelligence",
    subtitle: "Rule-driven workflows and applied intelligence pipelines",
    items: [
      { name: "Business process automation", tag: "Zero Manual", icon: Workflow },
      { name: "Artificial intelligence", tag: "Applied AI", icon: Brain },
      { name: "Machine learning", tag: "Forecasting", icon: Cpu },
      { name: "Computer vision", tag: "Visual QA", icon: Eye },
    ],
  },
];

export function TechnologySection() {
  const [selectedLayer, setSelectedLayer] = useState(0);
  const current = techDomains[selectedLayer];

  return (
    <section
      id="technology"
      className="relative border-t border-zinc-200/80 bg-[#FAFAFC] dark:border-white/8 dark:bg-[#06060a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Technology Ecosystem"
            title="Engineered for what's next."
            description="Three architectural layers uniting reliability, hardware connectivity, and intelligence."
          />

          <div className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-200 bg-[#171722] p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            {techDomains.map((domain, idx) => (
              <button
                key={domain.layer}
                type="button"
                onClick={() => setSelectedLayer(idx)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  selectedLayer === idx
                    ? "bg-[#0B0B10] text-white dark:bg-[#171722] dark:text-[#050507]"
                    : "text-zinc-400 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                )}
              >
                0{idx + 1} · {domain.layer}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <TiltCard3D intensity={4} className="group">
            <div className="rounded-3xl border border-zinc-200 bg-[#171722] p-6 sm:p-8 shadow-sm dark:border-white/12 dark:bg-[#0a0a11]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.layer}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 dark:border-white/8 pb-4">
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                        Layer 0{selectedLayer + 1} · {current.layer}
                      </span>
                      <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-400">
                        {current.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-400">
                      12 CORE DISCIPLINES
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {current.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-5 transition-colors hover:border-[#8A64D6] dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-violet-400/50"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-[#171722] text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="rounded-full bg-violet-100 px-2.5 py-0.5 font-mono text-[10px] font-medium text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                              {item.tag}
                            </span>
                          </div>
                          <h3 className="mt-4 text-sm font-semibold text-zinc-950 dark:text-white">
                            {item.name}
                          </h3>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
