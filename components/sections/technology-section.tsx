"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const techDomains = [
  {
    layer: "Core Platforms",
    items: [
      {
        name: "Enterprise software architecture",
        detail: "Modular domain-driven cores engineered for multi-branch consistency and high availability.",
        icon: Layers,
      },
      {
        name: "Cloud computing",
        detail: "Resilient, auto-scaling cloud deployments with automated backups and failover discipline.",
        icon: Cloud,
      },
      {
        name: "Full-stack engineering",
        detail: "Cohesive web applications uniting responsive interfaces with high-integrity backends.",
        icon: Code2,
      },
      {
        name: "Mobile applications",
        detail: "Field sales, executive approval, and delivery companion apps built for daily reliability.",
        icon: Smartphone,
      },
    ],
  },
  {
    layer: "Connectivity & Security",
    items: [
      {
        name: "API integrations",
        detail: "Seamless bridges linking banks, payment gateways, courier fleets, and existing ERPs.",
        icon: Network,
      },
      {
        name: "IoT and connected systems",
        detail: "Direct telemetry from weighbridges, barcode terminals, thermal printers, and store sensors.",
        icon: Radio,
      },
      {
        name: "Data engineering",
        detail: "Clean operational data pipelines ensuring fast, trustworthy reporting across millions of rows.",
        icon: Database,
      },
      {
        name: "Cybersecurity",
        detail: "Zero-trust access controls, encryption, immutable audit trails, and role governance.",
        icon: Shield,
      },
    ],
  },
  {
    layer: "Automation & Intelligence",
    items: [
      {
        name: "Business process automation",
        detail: "Event-driven rules that route approvals, dispatch alerts, and eliminate repetitive admin.",
        icon: Workflow,
      },
      {
        name: "Artificial intelligence",
        detail: "Applied language and reasoning workflows designed around measurable operational tasks.",
        icon: Brain,
      },
      {
        name: "Machine learning",
        detail: "Forecasting demand, stock velocity, and anomaly patterns on historical enterprise datasets.",
        icon: Cpu,
      },
      {
        name: "Computer vision",
        detail: "Visual document parsing, shelf checks, and automated quality inspection pipelines.",
        icon: Eye,
      },
    ],
  },
];

export function TechnologySection() {
  const [selectedLayer, setSelectedLayer] = useState(0);

  return (
    <section
      id="technology"
      className="relative border-t border-zinc-200/80 bg-[#FAFAFC] dark:border-white/8 dark:bg-[#06060a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Technology Ecosystem"
            title="Engineered for what's next."
            description="Rather than chasing passing tool trends, we combine proven systems architecture with modern automation and applied intelligence."
          />

          <div className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            {techDomains.map((domain, idx) => (
              <button
                key={domain.layer}
                type="button"
                onClick={() => setSelectedLayer(idx)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  selectedLayer === idx
                    ? "bg-[#0B0B10] text-white dark:bg-white dark:text-[#050507]"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                )}
              >
                {domain.layer}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {techDomains.map((domain, layerIdx) => {
            const isHighlighted = selectedLayer === layerIdx;
            return (
              <div
                key={domain.layer}
                onMouseEnter={() => setSelectedLayer(layerIdx)}
                className={cn(
                  "rounded-3xl border p-6 transition-all duration-300",
                  isHighlighted
                    ? "border-[#8A64D6] bg-gradient-to-b from-violet-50/70 to-white shadow-sm dark:border-violet-500/40 dark:bg-gradient-to-b dark:from-violet-500/[0.08] dark:to-[#0a0a11]"
                    : "border-zinc-200 bg-white dark:border-white/10 dark:bg-[#09090f]"
                )}
              >
                <div className="flex items-center justify-between border-b border-zinc-200/80 dark:border-white/8 pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                    Layer 0{layerIdx + 1} · {domain.layer}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#8A64D6] dark:bg-violet-400" />
                </div>

                <div className="mt-5 space-y-3">
                  {domain.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="rounded-2xl border border-zinc-200/80 bg-[#FAFAFC] p-4 transition-colors hover:border-zinc-300 dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-white/20"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                            <Icon className="h-4 w-4" />
                          </div>
                          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                            {item.name}
                          </h3>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
